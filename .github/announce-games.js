// Tells Discord which games a Diesmos update added or updated.
//   node announce-games.js make <old commit> <new commit> <file>   writes the message (no file if nothing changed)
//   node announce-games.js send <file>                             posts it to the DISCORD_WEBHOOK address
const fs = require('fs');
const vm = require('vm');
const { createHash } = require('crypto');
const { execFileSync } = require('child_process');

const SHOW = 8; // names listed before "...and N more"
const SITE = 'https://diesmos.online/';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });

// Cuts one top-level piece of code: from its first line to the closing bracket at the same indentation.
function cut(source, start, end) {
  const lines = source.split(/\r?\n/);
  const first = lines.findIndex(line => start.test(line));
  if (first < 0) return null;
  const close = lines[first].match(/^\s*/)[0] + end;
  const last = lines.findIndex((line, i) => i > first && line.startsWith(close));
  return last < 0 ? null : lines.slice(first, last + 1).join('\n');
}

// The games a visitor sees at that commit: the list in test.js plus what index.html adds to it.
function gamesAt(commit) {
  const page = git('show', `${commit}:index.html`);
  const version = page.match(/DIESMOS_VERSION\s*=\s*['"]([0-9a-f]{7,40})['"]/)?.[1];
  if (!version) throw new Error(`No DIESMOS_VERSION in index.html at ${commit}`);
  const catalog = git('show', `${version}:test.js`);
  const list = cut(catalog, /^(const|let|var) games\s*=\s*\[/, ']');
  if (!list) throw new Error(`No game list in test.js at ${version}`);
  const covers = catalog.match(/^const COVERS\s*=.*$/m)?.[0] || '';
  const extra = page.match(/DIESMOS_VERSION,\s*'test\.js',\s*(\w+)\s*\)/)?.[1];
  const add = extra && cut(page, new RegExp(`^\\s*function ${extra}\\(`), '}');
  if (extra && !add) throw new Error(`Could not read ${extra}() in index.html at ${commit}`);
  const code = `${covers}\n${list}\nfunction startDiesmos() {}\n${add ? `${add}\n${extra}();` : ''}\nJSON.stringify(games)`;
  return JSON.parse(vm.runInNewContext(code, {}, { timeout: 10000 })).filter(game => !game.isHidden);
}

function compare(before, after) {
  const key = game => game.title.trim().toLowerCase();
  const ids = new Map(before.map(game => [game.id, game]));
  const titles = new Map(before.map(game => [key(game), game]));
  const added = [], updated = [];
  for (const game of after) {
    const old = ids.get(game.id) || titles.get(key(game));
    if (!old) added.push(game);
    else if (game.isUpdated && !old.isUpdated) updated.push(game); // only when the tag is new, so nothing is announced twice
  }
  return { added, updated };
}

function message({ added, updated }) {
  if (!added.length && !updated.length) return null;
  const count = n => `${n} game${n === 1 ? '' : 's'}`;
  const clean = title => title.replace(/([\\*_~`|<>[\]#])/g, '\\$1');
  // Every game has the same chance of being named, whatever its category; the draw is the same each run.
  const draw = game => createHash('md5').update(String(game.id)).digest('hex');
  const names = games => {
    const shown = [...games].sort((a, b) => draw(a) < draw(b) ? -1 : 1).slice(0, SHOW);
    const lines = shown.sort((a, b) => a.title.localeCompare(b.title)).map(game => `• ${clean(game.title)}`);
    if (games.length > SHOW) lines.push(`...and ${games.length - SHOW} more`);
    return lines.join('\n');
  };
  const title = added.length && updated.length ? `${count(added.length)} added, ${updated.length} updated`
    : added.length ? `${count(added.length)} added` : `${count(updated.length)} updated`;
  const fields = [];
  if (added.length) fields.push({ name: 'New', value: names(added) });
  if (updated.length) fields.push({ name: 'Updated', value: names(updated) });
  return { username: 'Diesmos', content: '@everyone', embeds: [{ title, url: SITE, color: 0x5833b5, fields }], allowed_mentions: { parse: ['everyone'] } };
}

async function send(file) {
  if (!process.env.DISCORD_WEBHOOK) throw new Error('Add the DISCORD_WEBHOOK secret to this repository first.');
  const body = fs.readFileSync(file, 'utf8');
  for (let tries = 1; ; tries++) {
    const reply = await fetch(process.env.DISCORD_WEBHOOK.trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    if (reply.ok) return console.log('Posted to Discord.');
    if (tries === 4 || (reply.status !== 429 && reply.status < 500)) throw new Error(`Discord answered ${reply.status}`);
    await new Promise(done => setTimeout(done, 1000 * (Number(reply.headers.get('retry-after')) || tries * 2)));
  }
}

const [mode, ...args] = process.argv.slice(2);
if (mode === 'make') {
  const result = message(compare(gamesAt(args[0]), gamesAt(args[1])));
  console.log(result ? JSON.stringify(result.embeds[0], null, 1) : 'No games added or updated.');
  if (result && args[2]) fs.writeFileSync(args[2], JSON.stringify(result));
} else if (mode === 'send') {
  send(args[0]).catch(error => { console.error(error.message); process.exitCode = 1; });
}
