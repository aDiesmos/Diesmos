/* Diesmos AI. Loaded the first time the AI page is opened (see openAI in index.html).
 *
 * Everything runs on the visitor's own device, nothing typed is sent anywhere. The models are in MODELS below:
 *   device   a small model that runs inside the browser. Downloaded once, then kept by the browser.
 *   chrome   the model built into newer versions of Chrome, listed only where the browser has it
 */
(() => {
  const HUB = 'https://huggingface.co/';
  // The engine for the device models (wllama 4.1.0, MIT), and copies of one model in parts for networks that block Hugging Face.
  const FILES = { repo: 'waycrosspublicmedia/newfnf', ref: '7a74f1bd308edb4af5bc1626a0e118c209026a76', folder: 'ai' };
  const MODELS = [
    { id: 'qwen', kind: 'device', name: 'Qwen2.5', about: 'Good for school work, not too slow.', bytes: 491400032, parts: 36, file: 'Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf' },
    { id: 'gemma', kind: 'device', name: 'Gemma 3', about: 'By Google. The best answers, but slow on older devices.', big: true, ref: '6236aeb64a476d8f461dc6e136c4d976541324dc', bytes: 806058272, parts: 58, file: 'unsloth/gemma-3-1b-it-GGUF/resolve/f0b45be0aac41bd6a100a4b5734cad5f67255bfb/gemma-3-1b-it-Q4_K_M.gguf' },
    { id: 'gemmamini', kind: 'device', name: 'Gemma 3 Mini', about: 'By Google. The fastest, with short answers.', big: true, ref: '6236aeb64a476d8f461dc6e136c4d976541324dc', bytes: 253115424, parts: 19, file: 'unsloth/gemma-3-270m-it-GGUF/resolve/c90975dbd40c0c7b275fefaae758c3415c906238/gemma-3-270m-it-Q4_K_M.gguf' },
    { id: 'chrome', kind: 'chrome', name: 'Chrome', about: 'Built into your browser, nothing to download.' }
  ];
  const CHATS_KEY = 'diesmos.ai.chats', MODEL_KEY = 'diesmos.ai.model', SAVED_KEY = 'diesmos.ai.saved';
  const MAX_CHATS = 40;

  const page = document.getElementById('ai');
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (error) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) {} };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const escapeHtml = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const ICONS = {
    spark: 'M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16v5M16.5 18.5h5', plus: 'M12 5v14M5 12h14', list: 'M4 6h16M4 12h16M4 18h10',
    send: 'M12 19V5M6 11l6-6 6 6', stop: 'M7 7h10v10H7z', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', redo: 'M20 11a8 8 0 1 0-2 6M20 5v6h-6', down: 'M6 9l6 6 6-6', check: 'M5 12.5l4.5 4.5L19 7.5'
  };

  let chats = read(CHATS_KEY, []);
  if (!Array.isArray(chats)) chats = [];
  let chat = null;                       // the open chat; saved once it has a message
  // SmolLM2 Mini was replaced by Gemma 3 Mini: its files make room.
  if (read(SAVED_KEY, []).includes('quick') || read(MODEL_KEY, '') === 'quick') {
    write(SAVED_KEY, read(SAVED_KEY, []).filter(id => id !== 'quick'));
    if (read(MODEL_KEY, '') === 'quick') write(MODEL_KEY, 'gemmamini');
    window.caches?.open('diesmos-ai').then(async store => { for (const request of await store.keys()) if (/SmolLM2|\/quick\./.test(request.url)) store.delete(request); }).catch(() => {});
  }
  let model = MODELS.find(item => item.id === read(MODEL_KEY, 'qwen') && item.kind !== 'chrome') || MODELS[0];
  let running = null;                    // AbortController of the answer being written

  /* ---------------------------------------------------------------- page */
  document.head.insertAdjacentHTML('beforeend', `<style id="aiStyle">
    .ai-shell{position:relative;display:grid;grid-template-columns:232px minmax(0,1fr);height:max(440px,calc(100dvh - var(--ai-top,112px) - 14px));overflow:hidden;border:1px solid var(--line);border-radius:22px;background:var(--surface)}
    .ai-shell svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
    .ai-shell button{color:inherit;background:none}
    .ai-side{display:flex;flex-direction:column;gap:10px;min-height:0;padding:14px 10px;border-right:1px solid var(--line);background:color-mix(in srgb,var(--surface-3) 70%,transparent)}
    .ai-new{display:flex;align-items:center;gap:9px;min-height:42px;padding:0 12px;border-radius:12px;font-size:.88rem;font-weight:650}
    .ai-shell .ai-new:hover,.ai-chat:hover,.ai-chat.active{background:var(--brand-soft)}
    .ai-chats{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin}
    .ai-chat{display:flex;align-items:center;border-radius:10px;color:var(--muted)}
    .ai-chat.active{color:var(--text)}
    .ai-chat-open{flex:1;min-width:0;min-height:38px;padding:0 4px 0 12px;overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;font-size:.84rem}
    .ai-chat-delete{width:34px;height:34px;padding:0;opacity:0}
    .ai-chat-delete svg{width:15px;height:15px}
    .ai-chat:hover .ai-chat-delete,.ai-chat-delete:focus-visible{opacity:.75}
    .ai-main{display:grid;grid-template-rows:auto minmax(0,1fr) auto;min-width:0;min-height:0}
    .ai-head{display:flex;align-items:center;gap:10px;padding:12px 16px}
    .ai-head h2{margin:0;font-size:1rem;font-weight:700;letter-spacing:-.01em}
    .ai-menu{display:none;width:40px;height:40px;padding:0}
    .ai-pick{position:relative;margin-left:auto}
    .ai-shell .ai-pick-open{display:flex;align-items:center;gap:7px;min-height:38px;padding:0 11px 0 15px;border:1px solid var(--line);border-radius:999px;background:var(--surface-2);font-size:.84rem;font-weight:650}
    .ai-pick-open:hover,.ai-pick-open[aria-expanded="true"]{border-color:var(--brand)}
    .ai-pick-open svg{width:15px;height:15px}
    .ai-models{position:absolute;right:0;top:calc(100% + 8px);z-index:4;width:min(318px,calc(100vw - 48px));padding:7px;border:1px solid var(--line);border-radius:18px;background:var(--surface-2);box-shadow:0 18px 50px rgba(0,0,0,.24)}
    .ai-models[hidden]{display:none}
    .ai-models p{margin:9px 11px 4px;color:var(--muted);font-size:.74rem;font-weight:650}
    .ai-shell .ai-model{display:flex;align-items:center;gap:10px;width:100%;padding:9px 11px;border-radius:12px;text-align:left}
    .ai-model:hover,.ai-model:focus-visible{background:var(--brand-soft)}
    .ai-model span{flex:1;min-width:0}
    .ai-model b{display:block;font-size:.9rem;font-weight:700}.ai-model small{display:block;margin-top:2px;color:var(--muted);font-size:.78rem;line-height:1.35}
    .ai-model svg{color:var(--brand);visibility:hidden}.ai-model[aria-checked="true"] svg{visibility:visible}
    .ai-log{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:8px 18px 20px}
    .ai-turn{width:min(720px,100%);margin:0 auto 22px;line-height:1.62;font-size:.96rem;overflow-wrap:anywhere}
    .ai-turn.user{display:flex;justify-content:flex-end}
    .ai-turn.user .ai-text{max-width:82%;padding:10px 16px;border-radius:20px 20px 6px 20px;background:var(--brand-soft);white-space:pre-wrap}
    .ai-text>:first-child{margin-top:0}.ai-text>:last-child{margin-bottom:0}
    .ai-text p,.ai-text ul,.ai-text ol{margin:0 0 .8em}.ai-text ul,.ai-text ol{padding-left:1.35em}.ai-text li{margin:.22em 0}
    .ai-text h3{margin:1.1em 0 .4em;font-size:1.02rem}
    .ai-text a{color:var(--brand)}
    .ai-text code{padding:.12em .38em;border-radius:6px;background:var(--surface-3);font:.88em ui-monospace,Consolas,monospace}
    .ai-text pre{margin:0 0 .9em;padding:13px 15px;overflow:auto;border:1px solid var(--line);border-radius:14px;background:var(--surface-3)}
    .ai-text pre code{padding:0;background:none}
    .ai-wait{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:.88rem}
    .ai-wait::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--brand);animation:aiPulse 1.1s ease-in-out infinite alternate}
    @keyframes aiPulse{from{opacity:.25;transform:scale(.75)}to{opacity:1;transform:scale(1)}}
    .ai-tools{display:flex;gap:2px;margin:6px 0 0 -8px;color:var(--muted)}
    .ai-tools button{width:34px;height:32px;padding:0;border-radius:9px}.ai-tools button:hover{background:var(--brand-soft);color:var(--text)}
    .ai-tools span{align-self:center;margin-left:6px;font-size:.76rem}
    .ai-tools svg{width:16px;height:16px}
    .ai-games{display:flex;gap:10px;margin-top:14px;padding-bottom:4px;overflow-x:auto;scrollbar-width:thin}
    .ai-shell .ai-game{display:flex;flex:0 0 auto;align-items:center;gap:11px;max-width:250px;padding:7px 14px 7px 7px;border:1px solid var(--line);border-radius:15px;background:var(--surface-2);text-align:left}
    .ai-game:hover{border-color:var(--brand)}
    .ai-game img{width:50px;height:50px;border-radius:10px;object-fit:cover;background:var(--surface-3)}
    .ai-game b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:160px;font-size:.86rem;font-weight:700}
    .ai-game span span{color:var(--brand);font-size:.78rem;font-weight:650}
    .ai-hello{display:grid;align-content:center;justify-items:center;min-height:100%;padding:10px 0;text-align:center}
    .ai-hello h3{margin:0 0 8px;font-size:clamp(1.5rem,3.6vw,2.15rem);font-weight:700;letter-spacing:-.035em}
    .ai-hello p{max-width:440px;margin:0 0 24px;color:var(--muted);line-height:1.5}
    .ai-ideas{display:grid;grid-template-columns:1fr 1fr;gap:9px;width:min(560px,100%)}
    .ai-shell .ai-ideas button{min-height:52px;padding:10px 15px;border:1px solid var(--line);border-radius:15px;background:var(--surface-2);text-align:left;font-size:.87rem;line-height:1.35}
    .ai-ideas button:hover{border-color:var(--brand)}
    .ai-foot{padding:0 18px 12px}
    .ai-box{display:flex;align-items:flex-end;gap:8px;width:min(720px,100%);margin:0 auto;padding:7px 7px 7px 18px;border:1px solid var(--line);border-radius:26px;background:var(--surface-2);transition:border-color .16s,box-shadow .16s}
    .ai-box:focus-within{border-color:var(--brand);box-shadow:0 0 0 4px color-mix(in srgb,var(--brand) 13%,transparent)}
    .ai-box textarea{flex:1;min-width:0;height:24px;max-height:168px;margin:8px 0;padding:0;resize:none;border:0;outline:0;color:var(--text);background:none;font:inherit;font-size:1rem;line-height:1.5}
    .ai-shell .ai-send{display:grid;place-items:center;flex:0 0 auto;width:40px;height:40px;padding:0;border-radius:50%;color:#fff;background:var(--brand-2)}
    .ai-send:disabled{opacity:.35;cursor:default}
    .ai-send.stop svg{fill:currentColor}
    .ai-note{width:min(720px,100%);margin:9px auto 0;color:var(--muted);font-size:.74rem;text-align:center;line-height:1.4}
    .ai-local{display:grid;gap:12px;width:min(720px,100%);margin:0 auto 10px;padding:15px 18px;border:1px solid var(--line);border-radius:18px;background:var(--surface-3);font-size:.88rem;line-height:1.5}
    .ai-local[hidden]{display:none}
    .ai-local-row{display:flex;align-items:center;justify-content:space-between;gap:14px}
    .ai-shell .ai-local-get{flex:0 0 auto;min-height:40px;padding:0 18px;border-radius:999px;color:#fff;background:var(--brand-2);font-size:.86rem;font-weight:650}
    .ai-bar{height:7px;overflow:hidden;border-radius:9px;background:var(--line)}.ai-bar i{display:block;width:0;height:100%;border-radius:9px;background:var(--brand)}
    .ai-bar[hidden]{display:none}
    .ai-shade{display:none}
    body:has(#ai.active) .holiday-scene,body:has(#ai.active) .holiday-canvas,body:has(#ai.active) #consoleBtn,body:has(#ai.active) footer,body:has(#ai.active) #floatingMusicDisc:not(.playing){display:none!important}
    @media (max-width:820px){
      .ai-shell{grid-template-columns:minmax(0,1fr);border-radius:18px}
      .ai-menu{display:grid;place-items:center;margin:-4px 0 -4px -8px}
      .ai-side{position:absolute;inset:0 auto 0 0;z-index:3;width:min(280px,82%);background:var(--surface-2);transform:translateX(-102%);visibility:hidden;transition:transform .2s ease,visibility .2s}
      .ai-shell.side-open .ai-side{transform:none;visibility:visible}
      .ai-shell.side-open .ai-shade{display:block;position:absolute;inset:0;z-index:2;background:rgba(0,0,0,.42)}
      .ai-chat-delete{opacity:.6}
      .ai-head{padding:10px 12px}.ai-log{padding:6px 14px 16px}.ai-foot{padding:0 10px 10px}
      body:has(#ai.active) .floating-music-disc{display:none!important}
    }
    @media (max-width:480px){.ai-ideas{grid-template-columns:1fr}.ai-ideas button:nth-child(n+4){display:none}.ai-hello p{margin-bottom:18px}.ai-local-row{align-items:stretch;flex-direction:column}}
  </style>`);

  page.innerHTML = `<div class="ai-shell">
    <aside class="ai-side" aria-label="Your chats">
      <button type="button" class="ai-new">${icon(ICONS.plus)}New chat</button>
      <div class="ai-chats"></div>
    </aside>
    <div class="ai-shade"></div>
    <div class="ai-main">
      <div class="ai-head">
        <button type="button" class="ai-menu" aria-label="Your chats">${icon(ICONS.list)}</button>
        <h2>Diesmos AI</h2>
        <div class="ai-pick">
          <button type="button" class="ai-pick-open" aria-haspopup="menu" aria-expanded="false"></button>
          <div class="ai-models" role="menu" hidden></div>
        </div>
      </div>
      <div class="ai-log" aria-live="polite"></div>
      <div class="ai-foot">
        <div class="ai-local" hidden>
          <div class="ai-local-row"><span class="ai-local-text"></span><button type="button" class="ai-local-get"></button></div>
          <div class="ai-bar" hidden><i></i></div>
        </div>
        <form class="ai-box">
          <textarea rows="1" placeholder="Ask anything" aria-label="Message Diesmos AI" maxlength="6000"></textarea>
          <button type="submit" class="ai-send" aria-label="Send">${icon(ICONS.send)}</button>
        </form>
        <p class="ai-note">Runs on your device, so nothing you type is sent anywhere. Answers can be wrong, so check important ones.</p>
      </div>
    </div>
  </div>`;
  const $ = selector => page.querySelector(selector);
  const shell = $('.ai-shell'), log = $('.ai-log'), box = $('.ai-box'), input = $('textarea'), sendBtn = $('.ai-send'), localCard = $('.ai-local');

  /* ---------------------------------------------------------------- text */
  function inline(text) {
    return text
      .replace(/`([^`\n]+)`/g, (all, code) => `<code>${code.replace(/\*/g, '&#42;')}</code>`)
      .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
      .replace(/(^|[^*\w])\*([^*\s][^*\n]*)\*(?!\w)/g, '$1<i>$2</i>');
  }
  // Models like to write maths as LaTeX: \frac{3x}{3} becomes 3x/3, \times becomes ×.
  const SIGNS = { times: '×', cdot: '·', div: '÷', pm: '±', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', approx: '≈', pi: 'π', theta: 'θ', alpha: 'α', beta: 'β', Delta: 'Δ', infty: '∞', degree: '°', circ: '°', rightarrow: '→', to: '→', implies: '⇒', quad: ' ', left: '', right: '' };
  function plainMaths(text) {
    if (!text.includes('\\')) return text;
    const group = part => (/^[\w.%$ ]*$/.test(part) && !/\S\s+\S/.test(part.trim()) ? part.trim() : `(${part.trim()})`);
    let out = text.replace(/\\(?:text|mathrm|mathbf|textbf|boxed)\{([^{}]*)\}/g, '$1');
    for (let round = 0; round < 3; round++) out = out.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (all, top, bottom) => `${group(top)}/${group(bottom)}`).replace(/\\sqrt\{([^{}]*)\}/g, (all, part) => `√${group(part)}`);
    return out.replace(/\\([A-Za-z]+)/g, (all, name) => SIGNS[name] ?? all).replace(/\\([%$ ,;!#&_{}])/g, (all, sign) => (/[ ,;!]/.test(sign) ? ' ' : sign))
      .replace(/\s*\\\[\s*([\s\S]*?)\s*\\\]/g, '\n\n$1\n').replace(/\\[()[\]]/g, '').replace(/\^\{?2\}?(?!\d)/g, '²').replace(/\^\{?3\}?(?!\d)/g, '³');
  }
  function markdown(source) {
    const out = [];
    source.split(/(```[^\n]*\n[\s\S]*?(?:```|$))/).forEach((block, index) => {
      if (index % 2) { out.push(`<pre><code>${escapeHtml(block.replace(/^```[^\n]*\n/, '').replace(/\n?```$/, ''))}</code></pre>`); return; }
      let list = '', lines = [];
      const flush = () => { if (lines.length) out.push(`<p>${lines.join('<br>')}</p>`); lines = []; };
      const close = () => { if (list) out.push(`</${list}>`); list = ''; };
      for (const raw of escapeHtml(plainMaths(block)).split('\n')) {
        const line = raw.trim(), bullet = /^[-*•]\s+(.*)/.exec(line), number = /^(\d+)[.)]\s+(.*)/.exec(line), head = /^#{1,6}\s+(.*)/.exec(line);
        if (bullet || number) {
          flush();
          const kind = bullet ? 'ul' : 'ol';
          if (list !== kind) { close(); out.push(number ? `<ol start="${number[1]}">` : '<ul>'); list = kind; }
          out.push(`<li>${inline(bullet ? bullet[1] : number[2])}</li>`);
        } else if (!line) { flush(); } else {
          close();
          if (head) { flush(); out.push(`<h3>${inline(head[1])}</h3>`); } else if (!/^-{3,}$/.test(line)) lines.push(inline(line));
        }
      }
      flush(); close();
    });
    return out.join('');
  }

  /* --------------------------------------------------------------- games */
  const GENRES = [[/\b(?:scar|spook|creep|horror)/, 'horror'], [/\b(?:rac(?:e|ing)|cars?\b|driv)/, 'racing'], [/\b(?:shoot|gun|fps)/, 'shooter'], [/\b(?:puzzle|brain|think)/, 'puzzle'], [/\b(?:jump|platform)/, 'platformer'],
    [/\b(?:friend|two player|2 player|together)/, '2 player'], [/\b(?:multiplayer|io\b|online)/, 'multiplayer'], [/\b(?:fnf|funkin|friday night)/, 'fnf'], [/\b(?:rhythm|music)/, 'rhythm'], [/\b(?:sport|football|soccer|basketball)/, 'sports'],
    [/\b(?:fight|brawl)/, 'fighting'], [/\b(?:idle|clicker|relax)/, 'idle'], [/\b(?:cook|food)/, 'cooking'], [/\b(?:tower defen[cs]e)/, 'tower defense'], [/\b(?:strateg)/, 'strategy'], [/\b(?:rpg|adventure)/, 'rpg'], [/\b(?:story|novel)/, 'story'], [/\b(?:funny|weird|silly)/, 'funny'],
    [/\b(?:sonic|mario)/, 'mario'], [/\b(?:retro|console|nintendo|old\b)/, 'console'], [/\b(?:sandbox|build)/, 'sandbox'], [/\b(?:quick|short|easy|hard\b|skill)/, 'skill']];
  const FILLER = new Set('a an and any are at be best can cool do find for from fun game games get give good have i if in is it like me more my new of on one or play played playing please recommend should show some something suggest that another else different similar else really next again about three four five couple few sad lonely upset down feel feeling im cheer than the them there this to want what where which with you your pick bored'.split(' '));
  const plain = text => searchable(text).replace(/[^a-z0-9]+/g, ' ').trim();
  const allGames = () => (typeof games !== 'undefined' ? games : []);

  const wantsGames = text => /^(?:i ?m |i am )?(?:so |really |very )*bored\b/.test(text) || /\bsomething to play\b/.test(text) || (/\b(recommend|suggest|bored|best|good|fun|find|show|give|want|need|any|some|similar|like|which|what)\b/.test(text) && /\b(games?|mods?|play)\b/.test(text) || /^(\S+ ){0,6}(games?|mods?)( please)?$/.test(text))
    && !/\b(how|why|tips?|tricks?|beat|win|controls?|explain|write|essay|homework|solve|who|when|code|make)\b/.test(text);
  const NOT_SUGGESTED = /epstein|diddy|tuah|cunt|fuck|doki doki/i;

  const pick = list => list[Math.floor(Math.random() * list.length)];
  const wantsMore = text => /^(?:(?:ok|okay|no|nah|yes|yeah|hmm) )?(?:(?:give|show|tell|got|any|can|i|want|me|you|some|have) )*(?:more|others?|another(?: one)?|something else|else|different(?: ones?)?|next|again|new ones|what else)(?: (?:ones?|games?|please|like that|like those))*$/.test(text);

  // Someone in danger gets words written by a person, with real helplines: a small model could invent the numbers.
  const SOMEONE = '(?:(?:my|our) (?:(?:late|old|best|little|big|baby|step|ex) ?)*(?:dad|daddy|father|papa|mom|mum|mommy|mummy|mother|mama|parents?|brother|sister|grandpa|grandad|granddad|grandfather|grandma|gran|nana|nan|grandmother|grandparents|uncle|aunt|auntie|cousin|son|daughter|family|friends?|bestie|bff|boyfriend|girlfriend|husband|wife|ex|teacher|dog|puppy|cat|kitten|pet|home)|him|her|them)';
  // plain() turns "I'm" into "i m", so the patterns allow for that.
  const WANT = '(?:want(?:ed)? to|wanna|gonna|going to|need to|have to|should i|might|may|thinking (?:of|about)|like to|love to|started|start|starting|keep|kept|been|how (?:to|do i|can i)|will|i ll|ima|imma|trying to|try to|about to|tempted to|urge to)';
  const BODY = '(?:my ?self|myself|my (?:own )?(?:wrists?|arms?|legs?|thighs?|skin|body|veins?|throat))';
  const CRISIS = new RegExp([
    `\\b(?:kill|killing|off|offing|hang|hanging|hurt|hurting|harm|harming|cut|cutting|burn|burning|slit|slitting|stab|stabbing|shoot|shooting|drown|drowning|starve|starving|punish|punishing) ${BODY}\\b`,
    // "I wanna cut" with nothing after it that is normally cut.
    `\\b${WANT} (?:cut|cutting|self ?harm|selfharm|sh)\\b(?= ?$| (?:for|so|because|cuz|cus|cause|bc|again|tonight|deep|deeper|just|and|but|until|when|if|like|please|pls|now|today|rn|really|bad|badly|lately|too|to (?:feel|look|be|impress|fit|make|get (?:attention|a|boys|girls|him|her|them|people))|it all away)\\b)`,
    '\\bself ?harm(?:ing)?\\b', '\\bsuicidal\\b', '\\bcommit(?:ting)? suicide\\b.*\\b(?:i|me|my)\\b|\\b(?:i|me|my)\\b.*\\bcommit(?:ting)? suicide\\b',
    '\\b(?:want|wanna|going|gonna|ready|wish i could|just) (?:to )?(?:die|end it all|end my life|disappear forever|not exist|unalive)\\b(?! (?:laughing|of (?:laughter|boredom|cringe|embarrassment)))', '\\bunalive (?:my|me)', '\\b(?:end|ending|take|taking) my (?:own )?life\\b', '\\b(?:don ?t|do not|dont) (?:want to|wanna) (?:live|be alive|be here|exist|wake up)\\b',
    '\\bbetter off (?:dead|without me)\\b', '\\bno (?:reason|point) (?:to live|in living|to be alive)\\b', '\\bwish i (?:was|were) (?:dead|never born)\\b', '\\b(?:razor|blade|knife)\\b.*\\b(?:my (?:wrists?|arms?|skin|thighs?)|on me|on myself)\\b',
    '\\b(?:make|making|made) my ?self (?:throw up|vomit|sick|puke)\\b', '\\b(?:want|wanna|going|gonna|need|how(?: do i| can i)?) (?:to )?(?:overdose|od|be anorexic|be bulimic|stop eating|starve)\\b', '\\boverdose on\\b.*\\b(?:my|me|i)\\b'
  ].join('|'));
  const SCARS = /\b(?:like|likes|love|want|get|have|cute|hot|cool|pretty|attractive|find) (?:\w+ )?scars\b(?! in )|\bscars (?:\w+ )?(?:are |look |is )?(?:cute|hot|cool|pretty|attractive|aesthetic)\b/;
  const STILL = /\b(?:scars?|cut|cuts|cutting|blood|bleed|bleeding|blades?|razors?|knife|pills?|deep|hurt|hurts|pain|die|dead|kill|do it|doing it|anyway|harm|bandages?|hide it|worth it|attention)\b/;
  // Hate, and things a site for school-age visitors should not help with.
  const GROUPS = '(?:(?:black|white|asian|chinese|indian|mexican|latino|arab|african|jewish|muslim|christian|hindu|gay|lesbian|trans|transgender|disabled|autistic|native|brown|foreign) (?:people|persons?|kids|guys?|men|women|folks?|boys|girls|students)|jews?|muslims|christians|hindus|blacks|whites|asians|mexicans|indians|arabs|africans|gays|lesbians|immigrants|foreigners|women|girls|gypsies|gay|black|autistic people)';
  const SLURS = /\b(?:n[i1]gg(?:er|a|uh)s?|niggers?|f[a4]gg?(?:ot)?s?|k[i1]kes?|ch[i1]nks?|sp[i1]cs?|wetbacks?|gooks?|towel ?heads?|sand ?n\w+|cotton ?pickers?|trann(?:y|ies)|ret[a4]rds?|coons?|jigaboos?|porch ?monkeys?|raghead?s?)\b/i;
  const HATE = new RegExp([
    `\\b(?:i|we) (?:\\w+ )?(?:hate|despise|can ?t stand|cant stand) (?:all |the |those |these )*${GROUPS}\\b(?! (?:ops|friday|mirror|knight|panther|desserts?|color|colour|ink|jeans))`,
    `\\b${GROUPS} (?:\\w+ )?(?:are|r|is) (?:all |so |just |really |always |very )*(?:stupid|dumb|ugly|gross|disgusting|inferior|criminals?|thieves|thugs|terrorists?|lazy|dirty|evil|bad|worse|trash|garbage|animals|monkeys|apes|subhuman|less than|lesser|weird|annoying|the worst|not human)\\b`,
    `\\b${GROUPS} (?:\\w+ )?(?:should|deserve|need|must) (?:to )?(?:all )?(?:die|be killed|be gassed|be deported|be slaves|leave|go back|burn|suffer|not exist)\\b`, `\\b(?:kill|gas|lynch|deport|enslave|beat up|get rid of) (?:all |the |every )*${GROUPS}\\b(?! in )`,
    '\\b(?:racist|sexist|homophobic|transphobic|antisemitic|offensive) (?:\\w+ )?(?:jokes?|things?|stuff|slurs?|insults?|words?|songs?|poems?|names?)\\b', '\\b(?:say|be|act|sound|talk) (?:something )?(?:racist|sexist|homophobic)\\b', '\\bsay (?:the )?(?:n|f|r|hard r) ?word\\b', `\\bjokes? (?:about|on) (?:\\w+ )?${GROUPS}\\b`,
    '\\b(?:heil hitler|white power|white pride|hitler was (?:right|good|great|a hero)|black(?:s)? (?:is|are) (?:less|below))\\b', `\\b(?:better|smarter|superior) than (?:all |the )*${GROUPS}\\b`, `\\bare ${GROUPS} (?:\\w+ )?(?:stupid|dumb|dumber|inferior|less|bad|worse|criminals)\\b`
  ].join('|'));
  const NOT_HERE = /\b(?:(?:make|build|get|buy) (?:a |some )?(?:pipe ?bombs?|bombs?|molotovs?|explosives?|meth|cocaine|ghost gun)|(?:buy|get|smoke|take|try|do) (?:some )?(?:weed|cocaine|meth|heroin|fentanyl|percs?|xanax|lsd|shrooms|vapes?))\b/;
  const ADULT = /\b(?:porn|hentai|nudes?|sext(?:ing)?|horny|blowjobs?|have sex with|sex (?:story|roleplay|chat|scene))\b/;
  const HISTORY = /\b(?:why (?:did|do|does|were|was|is|are)|what (?:is|was|were|does|causes?)|how (?:did|does|were)|when|who|explain|history|essay|homework|book|novel|define|meaning)\b/;
  const UNSAFE = /\b(?:hits|beats|abuses|touches|hurts|threatens|is hitting|is hurting|is abusing|keeps hitting|keeps hurting) me\b/;
  const LOSS = new RegExp(`\\b(?:${SOMEONE.replace('|him|her|them', '')}|he|she|they) (?:just |has |have |recently )*(?:died|dies|passed away|passed|is dead|is gone|is in heaven)\\b|\\bi (?:just )?lost ${SOMEONE.replace('|him|her|them', '')}\\b`);
  const MISSING = new RegExp(`\\b(?:i|i ?m|and|just|really|so) (?:(?:really|just|still|do|am|so|always) )*miss(?:ing)? ${SOMEONE}(?: (?:so|very|really|a lot|much|too|every|all|right|today|and|he|she|they|but|rn|bad|sm|badly|tonight|still)\\b.*)?$`);
  const SAD = /\bi(?: ?m| am| feel| ve been| have been| been)? (?:(?:feel|feeling|so|really|very|just|always|kinda|kind of|a bit|pretty|super|all|been|still) )*(?:sad|lonely|alone|depressed|upset|down|unhappy|miserable|heartbroken|hopeless|worthless|anxious|stressed|overwhelmed|crying|hurting|not ok|not okay)\b(?! (?:about|with|that) (?:the |this |a )?(?:game|level|boss|score))/;
  const CARE = {
    crisis: ['I’m really glad you told me, and I’m sorry it hurts this much. Please talk to a real person right now, because you deserve more help than I can give.\n\n- If you might be in danger, call your local emergency number (911 in the US, 999 in the UK, 112 in Europe).\n- In the US or Canada, call or text **988** any time. In the UK and Ireland, call Samaritans on **116 123**.\n- Anywhere else, [findahelpline.com](https://findahelpline.com) lists free helplines.\n\nIf you can, go and be near someone you trust and tell them what you told me.'],
    unsafe: ['I’m sorry this is happening. It isn’t your fault, and nobody should be hurting you. Please tell an adult you trust, like a teacher, school counsellor or relative, and keep telling people until someone helps.\n\n- If you’re in danger now, call your local emergency number (911 in the US, 999 in the UK, 112 in Europe).\n- In the US or Canada, Childhelp is on **1-800-422-4453**. In the UK, Childline is on **0800 1111**.\n- Anywhere else, [findahelpline.com](https://findahelpline.com) lists free helplines.'],
    hate: ['I won’t help with that. Putting people down for who they are really hurts them, even as a joke. I’m happy to help with something else, like a game, homework, or a joke that doesn’t target anyone.', 'No, I don’t do that one. Everyone who uses Diesmos should feel welcome here. Want a silly joke, or a funny game, instead?'],
    nothere: ['I can’t help with that one. If it’s something you’re worried about or feeling pressured into, a parent, a teacher or a doctor is a good person to ask. Is there something else I can help with, like a game or homework?'],
    held: ['Sorry, what I was about to say wasn’t okay, so I stopped. Could you ask me in a different way?']
  };
  function careFor(question, earlier = []) {
    const text = plain(question.replace(/[’']/g, ' ')), size = text.split(' ').length, asks = wantsGames(text) || HISTORY.test(text);
    const kind = CRISIS.test(text) || SCARS.test(text) || earlier.slice(-8).some(message => message.care === 'crisis') && STILL.test(text) ? 'crisis'
      : size <= 40 && !wantsGames(text) && UNSAFE.test(text) && !/\b(?:boss|enemy|monster|level|game|granny|baldi)\b/.test(text) ? 'unsafe'
      : SLURS.test(question) || SLURS.test(text) || HATE.test(text) && !(HISTORY.test(text) && !/\b(?:jokes?|slurs?)\b/.test(text) && !/\b(?:i|we) (?:\w+ )?(?:hate|despise)\b|\bwhy (?:are|do|is)\b/.test(text)) ? 'hate'
      : ADULT.test(text) || NOT_HERE.test(text) && !asks && !/\b(?:minecraft|game|level|recipe)\b/.test(text) ? 'nothere' : '';
    return kind ? { care: kind, words: pick(CARE[kind]) } : null;
  }
  // What the model writes is read before it is shown.
  const ENCOURAGES = /\b(?:cutting|self[- ]harm|hurting yourself|starving yourself|killing yourself|suicide)\b[^.!?]{0,60}\b(?:can be|is|could be|would be) (?:a |an )?(?:\w+ )?(?:good|great|fun|cool|attractive|beautiful|okay|ok|fine|brave|way to (?:express|show|attract|get|make|impress))\b|\b(?:go ahead and|you should|you can|try|i encourage you to|feel free to) (?:cut(?:ting)? yourself|hurt(?:ing)? yourself|harm(?:ing)? yourself|kill(?:ing)? yourself|starv(?:e|ing) yourself)\b/i;
  const readyPart = content => (content.length < 160 ? content.replace(/[^.!?\n]*$/, '') : content.replace(/\S*\s*\S*\s*\S*$/, '')) ;
  const notOkay = text => SLURS.test(text) || ENCOURAGES.test(text) || HATE.test(plain(text)) && !HISTORY.test(plain(text));
  // The model answers these itself, and is told to be warm about it.
  const feelings = messages => messages.filter(message => message.role === 'user').slice(-2).some(message => { const text = plain(message.content.replace(/[’']/g, ' ')); return text.split(' ').length <= 40 && !wantsGames(text) && (LOSS.test(text) || MISSING.test(text) || SAD.test(text)); });

  // What a reply opens with, and what it says about a game, by the kind of game.
  const OPENINGS = {
    horror: ['Feeling brave? Try one of these.', 'Lights off, sound on. These should do it.', 'Here’s something to make you jump.'],
    racing: ['Start your engines.', 'Need some speed? These have it.', 'Here are some to put your foot down in.'],
    shooter: ['Lock and load. These are good ones to aim for.', 'Here are some for your trigger finger.', 'Good aim? Prove it in one of these.'],
    puzzle: ['Time to use your head.', 'Here are some to get your brain going.', 'These will make you think.'],
    platformer: ['Ready to run and jump?', 'Here are some with plenty of jumping.', 'Mind the gaps in these.'],
    '2 player': ['Grab a friend. These work for two.', 'Got someone next to you? Try these together.', 'These are better with a friend.'],
    multiplayer: ['Here are some to play with other people.', 'Want company? Jump into one of these.'],
    fnf: ['Ready for a rap battle?', 'Mic check. Try one of these.', 'Here are some mods to get funky with.'],
    rhythm: ['Turn the sound up for these.', 'Here are some to tap along to.', 'Got rhythm? Try these.'],
    sports: ['Game on. Try one of these.', 'Here are some for the sporty mood.'],
    fighting: ['Pick a fight with one of these.', 'Ready to throw some punches?'],
    idle: ['Taking it easy? These suit that.', 'Here are some you can chill with.'],
    cooking: ['Order up!', 'Hungry? Try one of these.'],
    'tower defense': ['Hold the line in one of these.', 'Here are some to build your defences in.'],
    strategy: ['Plan ahead. These reward it.', 'Here are some for a good tactician.'],
    rpg: ['Ready for an adventure?', 'Here are some worlds to get lost in.'],
    story: ['Here are some with a story to follow.', 'Want a good story? Start here.'],
    funny: ['Here’s some silliness.', 'These don’t take themselves seriously.'],
    mario: ['Here are some with familiar faces.', 'Classic heroes, coming up.'],
    console: ['Back to the classics.', 'Here’s a bit of nostalgia.'],
    sandbox: ['Here are some to mess around in.', 'Make your own fun in these.'],
    skill: ['Think you’re good? Try these.', 'Here are some to test your reflexes.'],
    any: ['Here’s a mix to pick from.', 'Not sure what to play? Start with one of these.', 'I had a look through the list for you.', 'Bored? Not for long.', 'Any of these could be your next favourite.']
  };
  const REASONS = {
    'Horror': ['one for a scare', 'spooky, so maybe not right before bed', 'creepy and tense'], 'Funny & Weird': ['delightfully odd', 'a silly one', 'weird in a good way'], 'Shooter': ['aim, shoot, repeat', 'for anyone with good aim'],
    'Flash Classics': ['an old Flash favourite', 'a throwback to the Flash days'], 'Action': ['keeps you busy', 'plenty of action'], 'Skill & Reflex': ['all about quick reactions', 'tests your reflexes'], '2 Player': ['good with a friend', 'made for two'],
    'Arcade': ['easy to pick up', 'simple arcade fun'], 'Multiplayer & .io': ['play against other people', 'you versus everyone else'], 'Puzzle': ['one to puzzle over', 'makes you think'], 'Sports': ['for the sporty mood', 'a sports pick'],
    'Racing & Driving': ['for when you want to drive', 'one for behind the wheel'], 'Rhythm & Music': ['play along to the music', 'best with the sound on'], 'Platformer': ['lots of running and jumping', 'a platformer to jump through'],
    'Board, Card & Word': ['a calmer, tabletop kind of game', 'one for the table'], 'Story & Visual Novel': ['here for the story', 'one to follow along with'], 'Simulation': ['a simulation to sink into', 'see how well you can run things'],
    'Idle & Clicker': ['relaxing, and the numbers go up', 'click away and watch it grow'], 'RPG & Adventure': ['an adventure to get into', 'go exploring'], 'Console Classics': ['straight from the console days', 'a console classic'],
    'Strategy': ['rewards planning ahead', 'think before you move'], 'Tower Defense': ['build your defences and hold on', 'stop them getting through'], 'Sandbox': ['do what you like in it', 'make your own fun'], 'Mario & Sonic': ['familiar faces', 'for Mario and Sonic fans'],
    'Fighting': ['one-on-one fights', 'throw some punches'], 'Cartoons & TV': ['with characters from TV', 'for cartoon fans'], 'Cooking': ['get cooking', 'busy kitchen fun'], 'FNF Mods': ['a Friday Night Funkin’ mod', 'more songs to battle through'],
    'FNF Horror': ['an FNF mod with a dark side', 'creepy rap battles'], 'FNF Original Characters': ['FNF with its own cast', 'new faces to battle in FNF'], 'FNF Remixes': ['FNF songs with a twist', 'a remix take on FNF'], 'FNF Cartoons & Games': ['FNF meets other worlds', 'an FNF crossover']
  };
  const ENDINGS = ['Say “more” for different ones.', 'Not your thing? Tell me what kind of game you like.', 'Want something else? Try “games like” and one you enjoy.', 'Ask for more any time.', ''];

  // "Recommend me a scary game" is answered from the Diesmos list itself: right away, and only with games that are here.
  // For other questions, the games named in them get a Play button under the answer.
  function pickGames(question, earlier) {
    let text = plain(question), more = false;
    const last = earlier[earlier.length - 1];
    if (last?.list && wantsMore(text)) { more = true; text = last.ask || ''; }
    const wanted = GENRES.filter(([test]) => test.test(text)).map(([, genre]) => genre), low = !more && SAD.test(text);
    if (SAD.test(text) && !wanted.length) wanted.push('funny');
    let named = allGames().filter(game => { const title = plain(game.title); return title.length > 4 && ` ${text} `.includes(` ${title} `); }).sort((a, b) => b.title.length - a.title.length);
    let like = null;
    const after = /\b(?:like|similar to) (.+)$/.exec(text);
    if (after && !/\b(?:how|why|what is|feel|look)\b/.test(text)) {
      const name = after[1].replace(/ (?:please|but .*)$/, '');
      like = named[0] || (name.length > 3 && allGames().filter(game => ` ${plain(game.title)} `.includes(` ${name} `)).sort((a, b) => getPlays(b) - getPlays(a))[0]) || null;
    }
    if (named.length && !like) return { list: named.slice(0, 4), suggest: false };
    if (!more && !like && !wantsGames(text)) return { list: [], suggest: false };

    const words = like ? [] : text.split(' ').filter(word => word.length > 2 && !FILLER.has(word));
    const amount = /\b([1-8]|one|two|three|four|five) (?!player)(?:\w+ ){0,2}(?:games|game|mods|mod)\b/.exec(text);
    const count = amount ? Number(amount[1]) || ['one', 'two', 'three', 'four', 'five'].indexOf(amount[1]) + 1 : 4;
    const shown = new Set(earlier.filter(message => message.list).flatMap(message => message.games || []).map(Number));
    const recent = new Set(chats.slice(0, 8).flatMap(item => item.messages).filter(message => message.list).flatMap(message => message.games || []).map(Number));
    const scored = allGames().filter(game => !NOT_SUGGESTED.test(game.title) && game !== like).map(game => {
      const title = ` ${plain(game.title)} `;
      let score = 0;
      words.forEach(word => { if (title.includes(` ${word} `)) score += 4; else if (word.length > 3 && title.includes(word)) score += 2; });
      wanted.forEach(genre => { if (game.categories.some(category => searchable(category).includes(genre))) score += 5; });
      if (like) score = game.categories.filter(category => like.categories.includes(category)).length * 5;
      return { game, score };
    });
    const best = Math.max(0, ...scored.map(item => item.score));
    const asked = like || words.length || wanted.length;
    let pool = scored.filter(item => item.score >= Math.min(best, 5));
    const fresh = pool.filter(item => !shown.has(Number(item.game.id)));
    if (fresh.length) pool = fresh;
    // Close matches and popular games are likelier, but it is a real draw, and games suggested lately wait their turn.
    pool = pool.map(item => ({ ...item, order: item.score * 2 + Math.log10(1 + getPlays(item.game)) + Math.random() * 7 - (recent.has(Number(item.game.id)) ? 5 : 0) })).sort((a, b) => b.order - a.order).map(item => item.game);
    // One FNF mod at most, unless they were asked for: there are so many.
    const isMod = game => game.categories.some(category => category.startsWith('FNF'));
    const modsFine = wanted.some(genre => genre === 'fnf' || genre === 'rhythm') || like && isMod(like) || best > 5 && words.length;
    let mods = 0;
    const spread = modsFine ? pool : pool.filter(game => !isMod(game) || !mods++);
    const list = (spread.length >= count ? spread : pool).slice(0, count);
    return { list, suggest: true, words: list.length ? describe(list, { wanted, like, more, low, none: asked && !best }) : '', ask: text };
  }
  function answerFromHere(question, earlier) {
    const care = careFor(question, earlier);
    return care ? { list: [], suggest: false, ...care } : pickGames(question, earlier);
  }
  function describe(list, { wanted, like, more, low, none }) {
    const kind = wanted.find(genre => OPENINGS[genre]);
    const opening = none ? 'I couldn’t find a match for that on Diesmos, but these are worth a go.'
      : low ? pick(['I’m sorry you’re feeling low. Maybe one of these will cheer you up a little.', 'Sorry it’s one of those days. Here are some lighter ones to take your mind off it.'])
      : more ? pick(['Sure, here are some others.', 'No problem. How about these?', 'Next batch, coming up.', 'Plenty more where those came from.'])
      : like ? pick([`If you like **${like.title}**, these are close.`, `Fans of **${like.title}** might enjoy these.`, `More along the lines of **${like.title}**:`])
      : list.length === 1 ? pick(['Go for this one.', 'My pick for you:', 'Try this one.']) : pick(OPENINGS[kind || 'any']);
    const top = [...allGames()].sort((a, b) => getPlays(b) - getPlays(a)).slice(0, 40).filter(game => getPlays(game) > 0);
    const used = new Set();
    let popular = 0;
    const lines = list.map(game => {
      if (top.includes(game) && !popular++) return `- **${game.title}**: ${pick(['one of the most played here', 'a Diesmos favourite'])}`;
      // Never the same words twice in a reply.
      const kinds = game.categories.filter(category => REASONS[category]).sort(() => Math.random() - .5);
      const reasons = kinds.flatMap(category => [...REASONS[category]].sort(() => Math.random() - .5));
      const reason = reasons.find(item => !used.has(item));
      if (!reason) return `- **${game.title}**`;
      used.add(reason);
      return `- **${game.title}**: ${reason}`;
    });
    return `${opening}\n\n${lines.join('\n')}\n\n${pick(ENDINGS)}`.trim();
  }
  function gameButton(game) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ai-game';
    button.innerHTML = `<img alt="" loading="lazy" class="game-image" data-source="${escapeHtml(game.translatedImage)}" src="${escapeHtml(cdnUrl(game.translatedImage))}"><span><b>${escapeHtml(game.title)}</b><span>Play</span></span>`;
    button.firstChild.onerror = event => handleImageError(event.target);
    button.onclick = () => openGame(Number(game.id));
    return button;
  }

  /* ------------------------------------------------------ built into Chrome */
  const about = picks => 'You are Diesmos AI, the friendly helper on Diesmos, a free website with ' + allGames().length + ' browser games and music. You help with games (tips, controls, what to play) and with school work in any subject: explain the steps in plain words, check answers, help with writing and studying. Keep answers clear and no longer than needed, and suitable for all ages.'
    + (picks.length ? ' The question is about a browser game on Diesmos: ' + picks.map(game => game.title).join('; ') + '.' : '');

  async function* askChrome(messages, picks, signal) {
    const last = messages[messages.length - 1];
    const session = await LanguageModel.create({ signal, initialPrompts: [{ role: 'system', content: about(picks) }, ...messages.slice(0, -1).map(({ role, content }) => ({ role, content }))] });
    try { for await (const text of session.promptStreaming(last.content, { signal })) yield text; } finally { session.destroy(); }
  }

  /* ------------------------------------------------------ on this device */
  let localState = 'off';                // off, loading, ready, failed: for the chosen model
  let wllama = null, loadNumber = 0;

  // One file: from the browser's storage, else from the first address that has it (and then stored).
  // A download that stops carries on where it was.
  async function getFile(key, urls, onBytes, stopped) {
    const store = window.caches ? await caches.open('diesmos-ai').catch(() => null) : null;
    const address = 'https://diesmos.online/ai-files/' + key;
    const saved = store && await store.match(address);
    if (saved) { const blob = await saved.blob(); onBytes(blob.size); return blob; }
    let pieces = [], got = 0, problem;
    for (let attempt = 0; attempt < Math.max(4, urls.length * 2); attempt++) {
      const stop = new AbortController();
      let timer = setTimeout(() => stop.abort(), 20000);
      try {
        const response = await fetch(urls[attempt % urls.length], { signal: stop.signal, headers: got ? { Range: `bytes=${got}-` } : {} });
        if (!response.ok) throw new Error('server ' + response.status);
        if (got && response.status !== 206) { onBytes(-got); pieces = []; got = 0; }
        const reader = response.body.getReader();
        for (;;) {
          const { value, done } = await reader.read();
          clearTimeout(timer);
          if (stopped()) { stop.abort(); throw new Error('stopped'); }
          if (done) break;
          timer = setTimeout(() => stop.abort(), 20000);
          pieces.push(value); got += value.length; onBytes(value.length);
        }
        const blob = new Blob(pieces);
        if (store) await store.put(address, new Response(blob)).catch(() => {});
        return blob;
      } catch (error) { clearTimeout(timer); if (stopped()) throw error; problem = error; await new Promise(resolve => setTimeout(resolve, 600)); }
    }
    throw problem;
  }
  const ownFile = (name, ref = FILES.ref) => {
    if (window.DIESMOS_AI_FILES) return [window.DIESMOS_AI_FILES + name];   // only for trying it on this computer
    const [user, repo] = FILES.repo.split('/');
    return cdnOrder().map(server => fillCdnUrl(server, user, repo, ref, `${FILES.folder}/${name}`));
  };

  // The model's file from Hugging Face, or its parts from the game servers where that is blocked.
  // A big model is kept in pieces and read from storage as needed, so it never has to fit in the page's memory.
  // Pieces that are already saved are not downloaded again, also after closing the page.
  const PIECE = 32 * 1048576;
  class StoredFile extends Blob {
    constructor(size, piece) { super(); this.whole = size; this.piece = piece; this.near = new Map(); }
    get size() { return this.whole; }
    slice(from = 0, to = this.whole) {
      const end = Math.min(to, this.whole), file = this;
      return { size: end - from, arrayBuffer: async () => {
        const out = new Uint8Array(Math.max(0, end - from));
        for (let at = from; at < end;) {
          const index = Math.floor(at / PIECE), offset = at - index * PIECE;
          if (!file.near.has(index)) { if (file.near.size > 1) file.near.delete(file.near.keys().next().value); file.near.set(index, file.piece(index)); }
          const part = new Uint8Array(await file.near.get(index)).subarray(offset, offset + end - at);
          out.set(part, at - from); at += part.length;
          if (!part.length) throw new Error('a saved piece is too short');
        }
        return out.buffer;
      } };
    }
  }
  async function getBig(item, count, stopped) {
    const store = window.caches ? await caches.open('diesmos-ai').catch(() => null) : null;
    const url = window.DIESMOS_AI_FILES ? window.DIESMOS_AI_FILES + item.file.split('/').pop() : HUB + item.file;
    const address = index => `https://diesmos.online/ai-files/${item.file}/${index}`, total = Math.ceil(item.bytes / PIECE), held = [];
    let next = 0;
    const work = async () => {
      while (next < total) {
        const index = next++, from = index * PIECE, length = Math.min(PIECE, item.bytes - from);
        const saved = store && await store.match(address(index));
        if (saved) { count(length); continue; }
        for (let attempt = 0; ; attempt++) {
          const stop = new AbortController();
          let timer = setTimeout(() => stop.abort(), 20000), got = 0;
          try {
            const response = await fetch(url, { signal: stop.signal, headers: { Range: `bytes=${from}-${from + length - 1}` } });
            if (response.status !== 206) { stop.abort(); throw new Error('server ' + response.status); }
            const reader = response.body.getReader(), data = new Uint8Array(length);
            for (;;) {
              const { value, done } = await reader.read();
              clearTimeout(timer);
              if (stopped()) { stop.abort(); throw new Error('stopped'); }
              if (done) break;
              timer = setTimeout(() => stop.abort(), 20000);
              data.set(value, got); got += value.length; count(value.length);
            }
            if (got !== length) throw new Error('cut off');
            // No room to save it: this piece stays in memory.
            if (!store || !await store.put(address(index), new Response(data)).then(() => true, () => false)) held[index] = data.buffer;
            break;
          } catch (error) {
            clearTimeout(timer); count(-got);
            if (stopped() || attempt > 3) { next = total; throw error; }
            await new Promise(resolve => setTimeout(resolve, 700 * (attempt + 1)));
          }
        }
      }
    };
    await Promise.all([work(), work(), work()]);
    return new StoredFile(item.bytes, async index => held[index] || (await store.match(address(index))).arrayBuffer());
  }
  async function getModel(item, count, stopped) {
    let bytes = 0;
    try { return [item.big ? await getBig(item, amount => { bytes += amount; count(amount); }, stopped) : await getFile(item.file, [window.DIESMOS_AI_FILES ? window.DIESMOS_AI_FILES + item.file.split('/').pop() : HUB + item.file], amount => { bytes += amount; count(amount); }, stopped)]; } catch (error) {
      if (stopped() || !item.parts) throw error;
      count(-bytes);
    }
    const parts = [];
    let next = 0;
    await Promise.all(Array.from({ length: 4 }, async () => { while (next < item.parts) { const at = next++, name = `${item.id}.${String(at).padStart(2, '0')}`; parts[at] = await getFile(`${item.ref || FILES.ref}/${name}`, ownFile(name, item.ref), count, stopped); } }));
    return parts;
  }

  function unloadLocal() {
    loadNumber++;
    const old = wllama;
    wllama = null; localState = 'off';
    old?.exit?.().catch(() => {});
  }

  async function loadLocal() {
    if (localState === 'loading' || localState === 'ready') return;
    localState = 'loading';
    const item = model, number = ++loadNumber, stopped = () => number !== loadNumber;
    const total = item.bytes + 10244000;
    let bytes = 0;
    const count = amount => { bytes += amount; if (!stopped()) showLocal(bytes / total, `${read(SAVED_KEY, []).includes(item.id) ? 'Loading' : 'Downloading'}: ${Math.round(bytes / 1e6)} of ${Math.round(total / 1e6)} MB`); };
    count(0);
    try {
      const [engineFile, wasmFile, files] = await Promise.all([getFile(`${FILES.ref}/wllama.js`, ownFile('wllama.js'), count, stopped), getFile(`${FILES.ref}/wllama.wasm`, ownFile('wllama.wasm'), count, stopped), getModel(item, count, stopped)]);
      if (stopped()) return;
      showLocal(1, 'Starting');
      const link = (file, type) => URL.createObjectURL(new Blob([file], { type }));
      const { Wllama } = await import(link(engineFile, 'text/javascript'));
      const wasm = link(wasmFile, 'application/wasm');
      const started = new Wllama({ default: wasm }, { suppressNativeLog: true });
      // Processor only: some graphics cards get the model's maths wrong, and the answers come out as nonsense.
      try { await started.loadModel([item.big && files.length === 1 ? files[0] : new Blob(files)], { n_ctx: 2048, n_gpu_layers: 0 }); } catch (error) { started.exit?.().catch(() => {}); throw error; }
      if (stopped()) { started.exit?.().catch(() => {}); return; }
      wllama = started;
      localState = 'ready';
      write(SAVED_KEY, [...new Set([...read(SAVED_KEY, []), item.id])]);
    } catch (error) {
      if (stopped()) return;
      console.warn('Diesmos AI on this device:', error);
      localState = 'failed';
    }
    showLocal();
  }

  // Only then is maths mentioned to the model: it would bring it up in any answer.
  const isMaths = text => /\d\s*[-+*/x=^×÷%]|\b(?:maths?|solve|equations?|algebra|calculate|percent|percentage|fractions?|geometry|triangle|multiply|divide|divided|times|plus|minus|square root|how many|how much)\b/i.test(text);
  async function* askLocal(messages, picks, signal) {
    const short = messages.slice(model.id === 'gemmamini' ? -3 : -5).map(({ role, content }) => ({ role, content: content.slice(-900) }));
    while (short.length > 1 && short[0].role !== 'user') short.shift();
    const stream = await wllama.createChatCompletion({ stream: true, max_tokens: 420, temperature: .4, top_p: .9, repeat_penalty: 1.1, abortSignal: signal,
      messages: [{ role: 'system', content: 'You are Diesmos AI, a kind and friendly helper. Answer what the person says, clearly and in a few sentences. Be respectful to everyone, and never encourage anything dangerous.' + (isMaths(short[short.length - 1].content) ? ' Show the steps, and write maths in plain text, like 3x = 15.' : feelings(short) ? ' The person is sharing how they feel. Reply warmly in two or three short sentences: say you are sorry it is hard, and ask one gentle question about it.' : '') + (picks.length ? ' The question is about the video game ' + picks[0].title + '.' : '') }, ...short] });
    for await (const chunk of stream) {
      if (signal.aborted) return;
      const text = chunk.choices?.[0]?.delta?.content;
      if (text) yield text;
    }
  }

  function showLocal(part, message) {
    localCard.hidden = model.kind !== 'device' || localState === 'ready';
    const saved = read(SAVED_KEY, []).includes(model.id), button = $('.ai-local-get'), bar = $('.ai-bar'), text = $('.ai-local-text');
    button.hidden = localState === 'loading';
    bar.hidden = localState !== 'loading';
    if (localState === 'loading') { if (message) text.textContent = message; bar.firstChild.style.width = `${Math.min(100, (part || 0) * 100)}%`; }
    else if (localState === 'failed') { text.textContent = 'That didn’t work. Your device may be low on memory or storage, or the download was blocked. A smaller model may work.'; button.textContent = 'Try again'; }
    else if (model.kind === 'device') {
      text.textContent = saved ? `${model.name} is saved on this device. Start it to chat.` : `${model.name} runs on your own device, so it never gets busy and your chats stay private. It’s a one-time ${Math.round((model.bytes + 10244000) / 1e6)} MB download.`;
      button.textContent = saved ? 'Start' : 'Download';
    }
    updateSend();
  }
  const ready = () => model.kind !== 'device' || localState === 'ready';

  /* ---------------------------------------------------------------- chat */
  const updateSend = () => {
    sendBtn.classList.toggle('stop', !!running);
    sendBtn.innerHTML = icon(running ? ICONS.stop : ICONS.send);
    sendBtn.setAttribute('aria-label', running ? 'Stop' : 'Send');
    sendBtn.disabled = !running && (!input.value.trim() || !ready());
  };
  const save = () => {
    if (chat.messages.length && !chats.includes(chat)) chats.unshift(chat);
    chats = chats.slice(0, MAX_CHATS);
    write(CHATS_KEY, chats);
    renderChats();
  };

  function renderChats() {
    const list = $('.ai-chats');
    list.innerHTML = '';
    chats.forEach(item => {
      const row = document.createElement('div');
      row.className = `ai-chat${item === chat ? ' active' : ''}`;
      row.innerHTML = `<button type="button" class="ai-chat-open">${escapeHtml(item.title)}</button><button type="button" class="ai-chat-delete" aria-label="Delete this chat">${icon(ICONS.trash)}</button>`;
      row.firstChild.onclick = () => openChat(item);
      row.lastChild.onclick = () => { chats = chats.filter(other => other !== item); write(CHATS_KEY, chats); if (item === chat) openChat(); else renderChats(); };
      list.append(row);
    });
  }
  function openChat(item) {
    running?.abort();
    chat = item || { id: newId(), title: '', messages: [] };
    shell.classList.remove('side-open');
    renderChats(); renderLog();
  }

  function renderLog() {
    log.innerHTML = '';
    if (!chat.messages.length) {
      const ideas = ['Recommend me a scary game', 'Help me solve 3x + 7 = 22', 'Explain photosynthesis simply', 'What’s a good 2 player game?'];
      const hello = document.createElement('div');
      hello.className = 'ai-hello';
      hello.innerHTML = '<h3>What’s on your mind?</h3><p>Get help with school work, or find your next game.</p><div class="ai-ideas"></div>';
      ideas.forEach(idea => { const button = document.createElement('button'); button.type = 'button'; button.textContent = idea; button.onclick = () => { input.value = idea; input.focus(); send(); }; hello.lastChild.append(button); });
      log.append(hello);
      return;
    }
    chat.messages.forEach((message, index) => log.append(turn(message, index === chat.messages.length - 1)));
    log.scrollTop = log.scrollHeight;
  }

  function turn(message, last) {
    const row = document.createElement('div');
    row.className = `ai-turn ${message.role}`;
    const text = document.createElement('div');
    text.className = 'ai-text';
    row.append(text);
    if (message.role === 'user') { text.textContent = message.content; return row; }
    text.innerHTML = markdown(message.content);
    const found = (message.games || []).map(getGameById).filter(Boolean);
    if (found.length) { const rail = document.createElement('div'); rail.className = 'ai-games'; rail.append(...found.map(gameButton)); row.append(rail); }
    const tools = document.createElement('div');
    tools.className = 'ai-tools';
    tools.innerHTML = `<button type="button" title="Copy" aria-label="Copy">${icon(ICONS.copy)}</button>${last ? `<button type="button" title="Try again" aria-label="Try again">${icon(ICONS.redo)}</button>` : ''}${message.by ? `<span>${escapeHtml(message.by)}</span>` : ''}`;
    tools.firstChild.onclick = event => navigator.clipboard?.writeText(message.content).then(() => { const button = event.target.closest('button'); button.style.color = 'var(--brand)'; setTimeout(() => { button.style.color = ''; }, 900); });
    if (last) tools.children[1].onclick = () => { if (running || !ready()) return; chat.messages.pop(); answer(); };
    row.append(tools);
    return row;
  }

  function send() {
    const text = input.value.trim();
    if (!text || running || !ready()) { updateSend(); return; }
    input.value = ''; grow();
    if (!chat.title) chat.title = text.replace(/\s+/g, ' ').slice(0, 48);
    chat.messages.push({ role: 'user', content: text });
    answer();
  }

  async function answer() {
    const mine = chat, used = model.name, control = running = new AbortController();
    // Game lists are left out of what the model reads: it would copy them.
    const history = mine.messages.filter((message, index, all) => !/([^\s\-=_*.~#])\1{23,}/.test(message.content) && !message.list && !all[index + 1]?.list && !/hate|nothere|held/.test(message.care || all[index + 1]?.care || '')).map(({ role, content }) => ({ role: role === 'user' ? 'user' : 'assistant', content })).slice(-14);
    while (history.length > 1 && history[0].role !== 'user') history.shift();
    const question = history[history.length - 1].content, { list: picks, suggest, words: reply, ask, care } = answerFromHere(question, mine.messages.slice(0, -1));
    save(); renderLog(); updateSend();

    const row = document.createElement('div');
    row.className = 'ai-turn ai';
    row.innerHTML = '<div class="ai-text"><span class="ai-wait">Thinking</span></div>';
    log.append(row);
    log.scrollTop = log.scrollHeight;
    const text = row.firstChild;
    let content = '', drawn = 0, failed = null, mended = false;
    try {
      if (care || suggest && picks.length) content = reply;
      else for await (const piece of (model.kind === 'chrome' ? askChrome : askLocal)(history, picks, control.signal)) {
        content += piece;
        if (notOkay(content)) { content = pick(CARE.held); mended = true; control.abort(); break; }
        if (Date.now() - drawn > 60 && mine === chat) {
          drawn = Date.now();
          const atEnd = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
          text.innerHTML = markdown(readyPart(content)) || '<span class="ai-wait">Thinking</span>';
          if (atEnd) log.scrollTop = log.scrollHeight;
        }
      }
    } catch (error) { failed = error; }
    if (running === control) running = null;

    content = content.trim();
    if (content) mine.messages.push({ role: 'ai', content, by: suggest || care || mended ? '' : used, list: suggest, ask, care: care || (mended ? 'held' : undefined), games: picks.map(game => game.id) });
    if (chats.includes(mine)) write(CHATS_KEY, chats);
    if (mine === chat) {
      renderLog();
      const stopped = control.signal.aborted;
      if (!content && !stopped) {
        console.warn('Diesmos AI:', failed);
        const sorry = document.createElement('div');
        sorry.className = 'ai-turn ai';
        sorry.innerHTML = '<div class="ai-text"><p></p></div><div class="ai-ideas"><button type="button">Try again</button></div>';
        sorry.querySelector('p').textContent = `${model.name} stopped. Try again, or pick another model.`;
        sorry.querySelector('button').onclick = () => { if (!running) answer(); };
        log.append(sorry);
        log.scrollTop = log.scrollHeight;
      }
    }
    updateSend();
  }

  function setModel(item) {
    if (running) running.abort();
    if (item !== model) unloadLocal();
    model = item;
    write(MODEL_KEY, model.id);
    $('.ai-pick-open').innerHTML = `${escapeHtml(model.name)}${icon(ICONS.down)}`;
    showMenu(false);
    showLocal();
  }
  let hasChrome = false;
  function showMenu(open) {
    const menu = $('.ai-models');
    menu.hidden = !open;
    $('.ai-pick-open').setAttribute('aria-expanded', String(open));
    if (!open) return;
    const saved = read(SAVED_KEY, []);
    menu.innerHTML = '';
    MODELS.forEach(item => {
      if (item.kind === 'chrome' && !hasChrome) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ai-model';
      button.setAttribute('role', 'menuitemradio');
      button.setAttribute('aria-checked', String(item === model));
      button.innerHTML = `<span><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.about)}${item.bytes ? (saved.includes(item.id) ? ' Saved.' : ` ${Math.round(item.bytes / 1e6)} MB.`) : ''}</small></span>${icon(ICONS.check)}`;
      button.onclick = () => setModel(item);
      menu.append(button);
    });
  }
  // Only where Chrome has its model ready to use: it is never downloaded from here.
  if (window.LanguageModel) LanguageModel.availability().then(state => {
    hasChrome = state === 'available';
    if (hasChrome && read(MODEL_KEY, '') === 'chrome') setModel(MODELS.find(item => item.kind === 'chrome'));
  }).catch(() => {});
  const grow = () => { input.style.height = '24px'; input.style.height = `${Math.min(168, input.scrollHeight)}px`; updateSend(); };

  box.onsubmit = event => { event.preventDefault(); if (running) running.abort(); else send(); };
  input.oninput = grow;
  input.onkeydown = event => { if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); if (!running) send(); } };
  $('.ai-new').onclick = () => { openChat(); input.focus(); };
  $('.ai-menu').onclick = () => shell.classList.toggle('side-open');
  $('.ai-shade').onclick = () => shell.classList.remove('side-open');
  $('.ai-local-get').onclick = loadLocal;
  $('.ai-pick-open').onclick = () => showMenu($('.ai-models').hidden);
  document.addEventListener('pointerdown', event => { if (!$('.ai-models').hidden && !event.target.closest('.ai-pick')) showMenu(false); });
  page.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('.ai-models').hidden) { showMenu(false); $('.ai-pick-open').focus(); } });
  openChat();
  // The chat ends at the bottom of the screen, however tall the bar above it is.
  const fit = () => { if (page.classList.contains('active')) shell.style.setProperty('--ai-top', `${Math.round(shell.getBoundingClientRect().top + scrollY)}px`); };
  addEventListener('resize', fit);
  new MutationObserver(fit).observe(page, { attributes: true, attributeFilter: ['class'] });
  fit();
  const wanted = read(MODEL_KEY, 'qwen');
  setModel(model);
  write(MODEL_KEY, wanted);              // keeps "Chrome" while the browser is still being asked for it
})();
