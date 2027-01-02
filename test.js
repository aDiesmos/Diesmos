/* ==================================================================== *
 *  DIESMOS SETTINGS: everything you may want to change is right here
 * ==================================================================== */

/* HOLIDAY THEMES
 *   enabled: false          turns every holiday theme off
 *   force: 'christmas'      shows that theme now, whatever the date ('' = go by the date)
 *   themes.xxx.on: false    turns just that one off
 *   from / to               first and last day, as MM-DD (Easter is worked out every year)
 *   Tip: add ?holiday=halloween to the address to preview one without editing anything. */
const HOLIDAY_SETTINGS = {
  enabled: true,
  force: '',
  particles: true,
  themes: {
    christmas:    { on: true, from: '12-01', to: '12-30' },
    newyear:      { on: true, from: '12-31', to: '01-02' },
    valentines:   { on: true, from: '02-10', to: '02-15' },
    stpatricks:   { on: true, from: '03-15', to: '03-17' },
    easter:       { on: true, daysBefore: 7, daysAfter: 1 },
    independence: { on: true, from: '07-02', to: '07-05' },
    halloween:    { on: true, from: '10-15', to: '10-31' },
    thanksgiving: { on: true, from: '11-20', to: '11-28' }
  }
};

/* GAME SERVERS: free CDNs that serve files from GitHub. Visitors can pick one; "Automatic"
 * goes down this list until one works. {ref} is a branch or commit. */
const CDN_SERVERS = [
  { id: 'testingcf', name: 'jsDelivr (Cloudflare)', url: 'https://testingcf.jsdelivr.net/gh/{user}/{repo}@{ref}/{path}' },
  { id: 'cdn',       name: 'jsDelivr (Main)',       url: 'https://cdn.jsdelivr.net/gh/{user}/{repo}@{ref}/{path}' },
  { id: 'fastly',    name: 'jsDelivr (Fastly)',     url: 'https://fastly.jsdelivr.net/gh/{user}/{repo}@{ref}/{path}' },
  { id: 'gcore',     name: 'jsDelivr (Gcore)',      url: 'https://gcore.jsdelivr.net/gh/{user}/{repo}@{ref}/{path}' },
  { id: 'quantil',   name: 'jsDelivr (Quantil)',    url: 'https://quantil.jsdelivr.net/gh/{user}/{repo}@{ref}/{path}' },
  { id: 'githack',   name: 'GitHack',               url: 'https://raw.githack.com/{user}/{repo}/{ref}/{path}' }
];

/* Repositories that no longer work on jsDelivr, and the copy to use instead: 'user/repo': 'user/repo@commit' */
const MOVED_REPOS = {
  'gn-math/assets': 'freebuisness/assets@e0615b8153f2c7884eb7b429934cf5e3c4f1837c',
  'gn-math/covers': 'freebuisness/covers@main',
  'gn-math/html': 'freebuisness/html@main'
};

/* Pages copied from GN-Math contain hidden scripts that open pop-up ads. true takes them out. */
const REMOVE_HIDDEN_ADS = true;

function translateImageUrl(oldUrl) {
  if (!oldUrl) return '';

  const url = String(oldUrl)
    .replace(/^https:\/\/cdn\.jsdelivr\.net\//i, 'https://testingcf.jsdelivr.net/');

  if (url.includes('https://testingcf.jsdelivr.net/gh/')) {
    return url;
  }

  if (url.includes('https://chicken.parmacitieschools.org/')) {
    const filename = url.split('/').pop().split('?')[0];
    return `https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/images@main/${filename}`;
  }

  const filename = url.split('/').pop().split('?')[0];
  return filename
    ? `https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/images@main/${filename}`
    : '';
}

function logToClicky(gameName) {
  if (typeof clicky !== "undefined") {
    clicky.log(gameName, "game_click");
  }
}

function translateGameUrl(oldUrl) {
  if (!oldUrl) return '';
  
  
  if (oldUrl.includes('/gba/player.html?game=')) {
    const gameMatch = oldUrl.match(/player\.html\?game=([^&]+)/);
    if (gameMatch && gameMatch[1]) {
      const gameName = gameMatch[1];
      
      return `https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/gba/player.html?game=${gameName}`;
    }
  }
  
  
  if (oldUrl.includes('player.html?game=')) {
    const urlMatch = oldUrl.match(/player\.html\?game=(.+)/);
    if (urlMatch && urlMatch[1]) {
      const gameUrl = decodeURIComponent(urlMatch[1]);
      return extractGamePath(gameUrl);
    }
  }
  
  
  return extractGamePath(oldUrl);
}

function extractGamePath(fullUrl) {
 
  if (fullUrl.includes('https://testingcf.jsdelivr.net/gh/')) {
    return fullUrl;
  }
  
  
  let path = fullUrl;
  
  
  if (path.includes('https://chicken.parmacitieschools.org/')) {
    path = path.replace('https://chicken.parmacitieschools.org/', '');
  }
  
  
  path = path.replace(/\/$/, '');
  
  
  const parts = path.split('/');
  if (parts.length < 1) return '';
  
 
  if (parts.length === 1) {
    const gameName = parts[0];
    return `https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/waycrosspublicmedia/${gameName}.html`;
  }
  
  const urlPath = parts.slice(0, -1).join('/');
  const gameName = parts.pop();
  
  
  return `https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/${urlPath}/${gameName}.html`;
}


/* The list of games. To add one, copy an entry, give it a new id, and pick from the category names below.
 *   isNew: true      shows the NEW tag          isUpdated: true   shows the UPDATED tag
 *   added: "2026-12-27"   the day the game was first added (year-month-day), shown on its card
 *   isHidden: true   leaves a game out (it no longer loads, or is listed twice)
 * Pictures live in the covers folder of waycrosspublicmedia/HTMLFILES; a full address works as well.
 */
const COVERS = 'https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/covers/';
const games = [
  {
    id: 2,
    title: "Bad Ice Cream 2",
    image: COVERS + "bad-ice-cream-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bad-ice-cream-2/",
    categories: ["Puzzle", "Arcade", "2 Player"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 3,
    title: "Bad Ice Cream 3",
    image: COVERS + "bad-ice-cream-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bad-ice-cream-3/",
    categories: ["Puzzle", "Arcade", "2 Player"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 4,
    title: "Bad Ice Cream",
    image: COVERS + "bad-ice-cream.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bad-ice-cream/",
    categories: ["Puzzle", "Arcade", "2 Player"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 6,
    title: "Cat Connection",
    image: COVERS + "cat-connection.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/catconnection/",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 7,
    title: "Douchebag Workout 2",
    image: COVERS + "douchebag-workout-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/douchebag-workout-2/",
    categories: ["Simulation", "Funny & Weird"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 9,
    title: "Gimme The Airpod",
    image: COVERS + "gimme-the-airpod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/gimme-the-airpod/",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 11,
    title: "Helios",
    image: COVERS + "helios.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/helios/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 12,
    title: "Matrix Rampage",
    image: COVERS + "matrix-rampage.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/matrixrampage/",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 13,
    title: "SpongeBob SquarePants: Bubble Blast",
    image: COVERS + "spongebob-squarepants-bubble-blast.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/bubble-blast/",
    categories: ["Cartoons & TV", "Puzzle"],
    isNew: false,
    added: "2025-09-28"
  },
  {
    id: 18,
    title: "Hoop Royale",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/hoop-royale.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/schol/HoopRoyale-gh-pages/",
    categories: ["Sports", "Arcade"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 20,
    title: "Bubble Tower 3D",
    image: COVERS + "bubble-tower-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/schol/bubbletower3d/",
    categories: ["Arcade"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 28,
    title: "Scarlet Shift",
    image: COVERS + "scarlet-shift.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/schol/scarletshift/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 29,
    title: "The Final Cat",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/the-final-cat.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/schol/finalcat/",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isHidden: true,
    isNew: false
  },
  {
    id: 30,
    title: "Renegade Rally",
    image: COVERS + "renegade-rally.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/schol/renegaderally/",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 33,
    title: "Wild Kratts: Creature Mobile",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/wild-kratts-creature-mobile.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/creature-mobile/",
    categories: ["Cartoons & TV", "Racing & Driving"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 35,
    title: "Yandere Simulator",
    image: COVERS + "yandere-simulator.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/yandere-simulator/",
    categories: ["Simulation", "Horror"],
    isNew: false,
    added: "2025-10-05"
  },
  {
    id: 36,
    title: "FNF: CN Lost Episodes",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-cn-lost-episodes.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/cnlost/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isHidden: true,
    isNew: false
  },
  {
    id: 37,
    title: "FNF: Sweet Licorice",
    image: COVERS + "fnf-sweet-licorice.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/licorice/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-07-24"
  },
  {
    id: 38,
    title: "FNF: Porifera Atoll",
    image: COVERS + "fnf-porifera-atoll.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/porifera/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-07-15"
  },
  {
    id: 39,
    title: "FNF: Tails Gets Trolled",
    image: COVERS + "fnf-tails-gets-trolled.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/tailstroll/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-08-23"
  },
  {
    id: 40,
    title: "FNF: ATROCITY 2025",
    image: COVERS + "fnf-atrocity-2025.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/atrocity/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-07-15"
  },
  {
    id: 42,
    title: "Wild Kratts: Monkey Mayhem",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/wild-kratts-monkey-mayhem.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/monkey-mayhem/",
    categories: ["Cartoons & TV", "Platformer"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 74,
    title: "The Amazing World of Gumball: Disc Duel",
    image: COVERS + "the-amazing-world-of-gumball-disc-duel.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/discduel/",
    categories: ["Cartoons & TV", "Fighting", "2 Player"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 75,
    title: "The Amazing World of Gumball: Swing Out",
    image: COVERS + "the-amazing-world-of-gumball-swing-out.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/swingout/",
    categories: ["Cartoons & TV", "Arcade"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 76,
    title: "The Amazing World of Gumball: Remote Fu",
    image: COVERS + "the-amazing-world-of-gumball-remote-fu.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/remotefu/",
    categories: ["Cartoons & TV", "Fighting"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 77,
    title: "The Amazing World of Gumball: Snow Stoppers",
    image: COVERS + "the-amazing-world-of-gumball-snow-stoppers.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/snowstoppers/",
    categories: ["Cartoons & TV", "Arcade"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 78,
    title: "The Amazing World of Gumball: Water Sons",
    image: COVERS + "the-amazing-world-of-gumball-water-sons.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/watersons/",
    categories: ["Cartoons & TV", "Arcade"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 80,
    title: "SpongeBob SquarePants: Sandy's Sponge Stacker",
    image: COVERS + "spongebob-squarepants-sandys-sponge-stacker.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/spongebob-stacker/",
    categories: ["Cartoons & TV", "Puzzle"],
    isNew: false,
    added: "2025-09-25"
  },
  {
    id: 84,
    title: "PortaBoy",
    image: COVERS + "portaboy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/portaboy/",
    categories: ["Horror", "Simulation"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 85,
    title: "Oshi Oshi Punch!",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/oshi-oshi-punch.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/oshi-oshi-punch/",
    categories: ["Fighting", "Rhythm & Music"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 86,
    title: "Bad Monday Simulator",
    image: COVERS + "bad-monday-simulator.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/bad-monday-simulator/",
    categories: ["Simulation", "Funny & Weird"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 87,
    title: "Human Expenditure Program (BLOODMONEY! 2)",
    image: COVERS + "human-expenditure-program-bloodmoney-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/human-expenditure-program/",
    categories: ["Horror", "Story & Visual Novel"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 88,
    title: "DOKI BOOM DASH!",
    image: COVERS + "doki-boom-dash.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/dokiboomdash/",
    categories: ["Story & Visual Novel", "Rhythm & Music"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 89,
    title: "kana.exe",
    image: COVERS + "kana-exe.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/kanaexe/",
    categories: ["RPG & Adventure", "Horror"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 90,
    title: "Neo Malta",
    image: COVERS + "neo-malta.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/neomalta/",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 91,
    title: "let's hide the body!♡ (tee-hee~)",
    image: COVERS + "lets-hide-the-body-tee-hee.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/hidethebody/",
    categories: ["Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2025-10-01"
  },
  {
    id: 92,
    title: "SpongeBob SquarePants: WereSquirrel",
    image: COVERS + "spongebob-squarepants-weresquirrel.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/spongebob-weresquirrel/",
    categories: ["Cartoons & TV", "Action"],
    isNew: false,
    added: "2025-09-25"
  },
  {
    id: 127,
    title: "Class of '09: The Re-Up",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/class-of-09-the-re-up.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gamepath/re-up/",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2025-10-06"
  },
  {
    id: 132,
    title: "Jelly Well",
    image: COVERS + "jelly-well.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/jellywell/",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2025-09-28"
  },
  {
    id: 133,
    title: "SpongeBob SquarePants: Marble Bash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/spongebob-squarepants-marble-bash.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/marble-bash/",
    categories: ["Cartoons & TV", "Arcade"],
    isNew: false,
    added: "2025-09-28"
  },
  {
    id: 134,
    title: "Sonic the Hedgehog 2: Community's Cut",
    image: COVERS + "sonic-the-hedgehog-2-communitys-cut.jpg",
    url: "https://chicken.parmacitieschools.org/assets/sonic2/",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2025-09-28"
  },
  {
    id: 136,
    title: "SpongeBob SquarePants: Monster Island",
    image: COVERS + "spongebob-squarepants-monster-island.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/spongebob-monster-island/",
    categories: ["Cartoons & TV", "Action"],
    isNew: false,
    added: "2025-09-28"
  },
  {
    id: 137,
    title: "SpongeBob SquarePants: Cardbored",
    image: COVERS + "spongebob-squarepants-cardbored.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/assets/spongebob-squarepants-cardbored/",
    categories: ["Cartoons & TV", "Puzzle"],
    isNew: false,
    added: "2025-09-28"
  },
  {
    id: 138,
    title: "Packabunchas",
    image: COVERS + "packabunchas.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/packabunchas/",
    categories: ["Puzzle", "Board, Card & Word"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 140,
    title: "Infernae",
    image: COVERS + "infernae.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/infernae/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 141,
    title: "Kart Kingdom Racing",
    image: COVERS + "kart-kingdom-racing.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/kartkingdom/",
    categories: ["Racing & Driving", "Multiplayer & .io"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 142,
    title: "I woke up next to you again.",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/i-woke-up-next-to-you-again.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/nextyou/",
    categories: ["Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 144,
    title: "Super Zombies Again",
    image: COVERS + "super-zombies-again.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/superzombie/",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 145,
    title: "UNDERWHEELS",
    image: COVERS + "underwheels.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/underwheels/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 147,
    title: "Space Company",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/space-company.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/space-company/",
    categories: ["Simulation", "Idle & Clicker"],
    isNew: false,
    added: "2025-09-04"
  },
  {
    id: 148,
    title: "Space Garden",
    image: COVERS + "space-garden.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/spacegarden/",
    categories: ["Simulation", "Arcade"],
    isNew: false,
    added: "2025-09-04"
  },
  {
    id: 149,
    title: "Stickman Epic Battle",
    image: COVERS + "stickman-epic-battle.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/stickman-epic-battle/",
    categories: ["Action", "Strategy"],
    isNew: false,
    added: "2025-09-04"
  },
  {
    id: 150,
    title: "Storm the House 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/storm-the-house-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/stormthehouse2/",
    categories: ["Shooter", "Tower Defense", "Flash Classics"],
    isNew: false,
    added: "2025-09-04"
  },
  {
    id: 151,
    title: "Tanuki Sunset",
    image: COVERS + "tanuki-sunset.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tanuki-sunset/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-09-04"
  },
  {
    id: 153,
    title: "Go! Go! K.O.!",
    image: COVERS + "go-go-k-o.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/gogoko/",
    categories: ["Fighting", "Arcade"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 154,
    title: "groon groon, babey!",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/groon-groon-babey.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/groongroon/",
    categories: ["Arcade", "Funny & Weird"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 156,
    title: "RigBMX 2",
    image: COVERS + "rigbmx-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/rigbmx2/",
    categories: ["Racing & Driving", "Sports", "Flash Classics"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 159,
    title: "Tricolor",
    image: COVERS + "tricolor.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tricolor/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 162,
    title: "Love Letters",
    image: COVERS + "love-letters.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/love-letters/",
    categories: ["Story & Visual Novel", "Puzzle"],
    isNew: false,
    added: "2025-08-30"
  },
  {
    id: 163,
    title: "Parking Lot Wars",
    image: COVERS + "parking-lot-wars.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/parkinglotwars/",
    categories: ["Strategy", "Funny & Weird"],
    isNew: false,
    added: "2025-08-30"
  },
  {
    id: 166,
    title: "Your Turn To Die",
    image: COVERS + "your-turn-to-die.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/yttd/",
    categories: ["Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2025-08-30"
  },
  {
    id: 169,
    title: "Generic Fishing Game",
    image: COVERS + "generic-fishing-game.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/generic-fishing-game/",
    categories: ["Simulation", "Arcade"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 170,
    title: "Geometry Jump Sketchy",
    image: COVERS + "geometry-jump-sketchy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/geometry_jump_sketchy/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 171,
    title: "Icy's Purple Head",
    image: COVERS + "icys-purple-head.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/icys-purple-head/",
    categories: ["Platformer", "Funny & Weird"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 172,
    title: "Interactive Buddy",
    image: COVERS + "interactive-buddy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/interactivebuddy/",
    categories: ["Sandbox", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 173,
    title: "Jimothy Piggerton",
    image: COVERS + "jimothy-piggerton.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/jimothy-piggerton/",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 175,
    title: "Swordfight",
    image: COVERS + "swordfight.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/swordfight.html",
    categories: ["Fighting", "Action"],
    isNew: false,
    added: "2025-08-28"
  },
  {
    id: 178,
    title: "Class of '09",
    image: COVERS + "class-of-09.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/class-of-09/",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2025-08-24"
  },
  {
    id: 182,
    title: "Hextris",
    image: COVERS + "hextris.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hxtrs/",
    categories: ["Puzzle", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-24"
  },
  {
    id: 183,
    title: "Chiikawa Puzzle",
    image: COVERS + "chiikawa-puzzle.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/chiipuz/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-08-24"
  },
  {
    id: 185,
    title: "Bubble Pop Adventures",
    image: COVERS + "bubble-pop-adventures.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bubblepopadventures/",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2025-08-27"
  },
  {
    id: 187,
    title: "3D Bowling",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/3d-bowling.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/3dbowling/",
    categories: ["Sports"],
    isNew: false,
    added: "2025-08-27"
  },
  {
    id: 189,
    title: "Block the Pig",
    image: COVERS + "block-the-pig.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/blockthepig/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-08-27"
  },
  {
    id: 190,
    title: "FNAF: Sister Location",
    image: COVERS + "fnaf-sister-location.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/fnaf5/",
    categories: ["Horror"],
    isNew: false,
    added: "2025-08-27"
  },
  {
    id: 192,
    title: "Temple Run 2",
    image: COVERS + "temple-run-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/temple-run-2/",
    categories: ["Action", "Skill & Reflex"],
    isNew: false,
    added: "2025-08-27"
  },
  {
    id: 193,
    title: "Winter Clash 3D",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/winter-clash-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/winter-clash-3d/",
    categories: ["Shooter", "Multiplayer & .io"],
    isNew: false,
    added: "2025-08-27"
  },
  {
    id: 197,
    title: "Pure CSS Stack",
    image: COVERS + "pure-css-stack.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/stck/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-24"
  },
  {
    id: 199,
    title: "Doki Doki Literature Club!",
    image: COVERS + "doki-doki-literature-club.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/dokidokiliteratureclub.html",
    categories: ["Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 200,
    title: "Undertale",
    image: COVERS + "undertale.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gamepath/undertale/",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2025-03-12"
  },
  {
    id: 201,
    title: "Deltarune",
    image: COVERS + "deltarune.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gamepath/deltarune/",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2025-08-25"
  },
  {
    id: 202,
    title: "FNF: an FNF Bocchi the Rock! mod (DEMO)",
    image: COVERS + "fnf-an-fnf-bocchi-the-rock-mod-demo.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/bocchi/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-07-19"
  },
  {
    id: 203,
    title: "FNF: Weekend 1: Girlfriend Mix",
    image: COVERS + "fnf-weekend-1-girlfriend-mix.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/gfmix/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-08-22"
  },
  {
    id: 204,
    title: "Lacey's Flash Games",
    image: COVERS + "laceys-flash-games.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gamepath/lacysflashgames/",
    categories: ["Story & Visual Novel", "Horror", "Flash Classics"],
    isNew: false,
    added: "2025-08-25"
  },
  {
    id: 205,
    title: "Do NOT Take This Cat Home",
    image: COVERS + "do-not-take-this-cat-home.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gamepath/donottakethiscathome/",
    categories: ["Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2025-08-25"
  },
  {
    id: 206,
    title: "Papa Louie",
    image: COVERS + "papa-louie.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/papalouie/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 207,
    title: "Papa Louie 2",
    image: COVERS + "papa-louie-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/papalouie2/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 208,
    title: "Papa Louie 3",
    image: COVERS + "papa-louie-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/papalouie3/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 209,
    title: "Quest For Bacon",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/quest-for-bacon.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bacon/",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2025-05-07"
  },
  {
    id: 210,
    title: "Get To The Top Although There Is No Top BFDI",
    image: COVERS + "get-to-the-top-although-there-is-no-top-bfdi.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/gettotopbfdi/",
    categories: ["Platformer", "Skill & Reflex", "Cartoons & TV"],
    isNew: false,
    added: "2025-05-07"
  },
  {
    id: 211,
    title: "Not So Special Stage",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/not-so-special-stage.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/notsospecialstage/",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2025-05-07"
  },
  {
    id: 212,
    title: "100ng",
    image: COVERS + "100ng.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/100ng/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-05-08"
  },
  {
    id: 213,
    title: "8 Ball Billiards Classic",
    image: COVERS + "8-ball-billiards-classic.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/8ball-billards-classic/",
    categories: ["Sports", "Board, Card & Word"],
    isNew: false,
    added: "2025-05-08"
  },
  {
    id: 214,
    title: "Snake",
    image: COVERS + "snake.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/google-snake/",
    categories: ["Arcade"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 217,
    title: "Black Hole Square",
    image: COVERS + "black-hole-square.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/blackholesquare/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-05-09"
  },
  {
    id: 218,
    title: "Black Knight",
    image: COVERS + "black-knight.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/blackknight/",
    categories: ["Action"],
    isNew: false,
    added: "2025-05-09"
  },
  {
    id: 219,
    title: "Bloons Tower Defense",
    image: COVERS + "bloons-tower-defense.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bloonstd/",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2025-05-09"
  },
  {
    id: 220,
    title: "Bloons Tower Defense 2",
    image: COVERS + "bloons-tower-defense-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bloonstd2/",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2025-05-09"
  },
  {
    id: 222,
    title: "Ascii Space",
    image: COVERS + "ascii-space.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/asciispace/",
    categories: ["Arcade", "Shooter"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 223,
    title: "Aspiring Artist",
    image: COVERS + "aspiring-artist.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/aspiring-artist/",
    categories: ["Simulation", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 224,
    title: "Cannon Basketball 4",
    image: COVERS + "cannon-basketball-4.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/cannon-basketball-4/",
    categories: ["Puzzle", "Arcade", "Flash Classics"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 225,
    title: "Crowd City 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/crowd-city-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/crowd-city-2/",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 226,
    title: "Defend The Tank",
    image: COVERS + "defend-the-tank.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/defend-the-tank/",
    categories: ["Shooter", "Tower Defense"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 227,
    title: "Doctor Acorn 2",
    image: COVERS + "doctor-acorn-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/doctor-acorn2/",
    categories: ["Simulation"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 229,
    title: "Dragon vs. Bricks",
    image: COVERS + "dragon-vs-bricks.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/dragon-vs-bricks/",
    categories: ["Arcade"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 230,
    title: "Grey Box Testing",
    image: COVERS + "grey-box-testing.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/greybox/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 231,
    title: "Protektor",
    image: COVERS + "protektor.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/protektor/",
    categories: ["Tower Defense", "Shooter"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 232,
    title: "Rocking Sky Trip",
    image: COVERS + "rocking-sky-trip.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/rocking-sky-trip/",
    categories: ["Arcade", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 233,
    title: "Smoking Barrels",
    image: COVERS + "smoking-barrels.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/smokingbarrels/",
    categories: ["Shooter", "Strategy"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 234,
    title: "Winter Falling: Price of Life",
    image: COVERS + "winter-falling-price-of-life.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/winter-falling-price/",
    categories: ["Story & Visual Novel", "Simulation"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 235,
    title: "Battle For Gondor",
    image: COVERS + "battle-for-gondor.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/battleforgondor/",
    categories: ["Strategy", "Action"],
    isNew: false,
    added: "2025-05-13"
  },
  {
    id: 236,
    title: "Connect 3",
    image: COVERS + "connect-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/connect3/",
    categories: ["Board, Card & Word", "Puzzle"],
    isNew: false,
    added: "2025-05-13"
  },
  {
    id: 238,
    title: "Doge Mining Simulator",
    image: COVERS + "doge-mining-simulator.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/doge-mining-simulator/",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2025-05-13"
  },
  {
    id: 239,
    title: "Flappy 2048",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/flappy-2048.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/flappy-2048/",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2025-05-13"
  },
  {
    id: 242,
    title: "Evil Glitch",
    image: COVERS + "evil-glitch.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/evil-glitch/",
    categories: ["Action", "Arcade"],
    isNew: false,
    added: "2025-05-13"
  },
  {
    id: 243,
    title: "Hobo",
    image: COVERS + "hobo.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 244,
    title: "Hobo 2",
    image: COVERS + "hobo-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo2/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 245,
    title: "Hobo 3",
    image: COVERS + "hobo-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo3/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 246,
    title: "Hobo 4",
    image: COVERS + "hobo-4.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo4/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 247,
    title: "Hobo 5",
    image: COVERS + "hobo-5.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo5/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 248,
    title: "Hobo 6",
    image: COVERS + "hobo-6.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo6/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 249,
    title: "Hobo 7",
    image: COVERS + "hobo-7.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hobo7/",
    categories: ["Action", "Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 250,
    title: "Rolling Forests",
    image: COVERS + "rolling-forests.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/rolling-forests/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-05-16"
  },
  {
    id: 251,
    title: "Shards",
    image: COVERS + "shards.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/shards/",
    categories: ["Arcade", "Puzzle"],
    isNew: false,
    added: "2025-05-27"
  },
  {
    id: 252,
    title: "Doge 2048",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/doge-2048.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/doge2048/",
    categories: ["Puzzle", "Funny & Weird"],
    isNew: false,
    added: "2025-06-01"
  },
  {
    id: 253,
    title: "Make It Meme",
    image: COVERS + "make-it-meme.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/makeitmeme/",
    categories: ["Board, Card & Word", "Funny & Weird", "Multiplayer & .io"],
    isHidden: true,
    isNew: false
  },
  {
    id: 254,
    title: "Klocki",
    image: COVERS + "klocki.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/klocki/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-06-01"
  },
  {
    id: 256,
    title: "Retro Haunt",
    image: COVERS + "retro-haunt.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/retrohaunt/",
    categories: ["Horror", "Action"],
    isNew: false,
    added: "2025-06-01"
  },
  {
    id: 257,
    title: "Backrooms",
    image: COVERS + "backrooms.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/backrooms/",
    categories: ["Horror"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 258,
    title: "Bounce Back",
    image: COVERS + "bounce-back.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bounceback/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-06-09"
  },
  {
    id: 259,
    title: "Color Switch 2 Challenges",
    image: COVERS + "color-switch-2-challenges.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/color-switch-2-challenges/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-06-09"
  },
  {
    id: 260,
    title: "Gun Spin",
    image: COVERS + "gun-spin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/gunspin/",
    categories: ["Skill & Reflex", "Shooter"],
    isNew: false,
    added: "2025-06-09"
  },
  {
    id: 261,
    title: "Shift Flash",
    image: COVERS + "shift-flash.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/shift-flash/",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2025-05-27"
  },
  {
    id: 262,
    title: "Shift Flash 2",
    image: COVERS + "shift-flash-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/shift-flash-2/",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2025-05-27"
  },
  {
    id: 263,
    title: "Sort The Court",
    image: COVERS + "sort-the-court.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/sort-the-court/",
    categories: ["Simulation", "Strategy"],
    isNew: false,
    added: "2025-05-27"
  },
  {
    id: 264,
    title: "Soundboard",
    image: COVERS + "soundboard.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/soundboard/",
    categories: ["Rhythm & Music", "Funny & Weird"],
    isNew: false,
    added: "2025-05-27"
  },
  {
    id: 265,
    title: "Space Huggers",
    image: COVERS + "space-huggers.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/spacehuggers/",
    categories: ["Shooter", "Platformer"],
    isNew: false,
    added: "2025-05-27"
  },
  {
    id: 267,
    title: "Tiny Fragments",
    image: COVERS + "tiny-fragments.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tiny-fragments/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-05-28"
  },
  {
    id: 268,
    title: "Tough Growth",
    image: COVERS + "tough-growth.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tough-growth/",
    categories: ["Puzzle", "Tower Defense"],
    isNew: false,
    added: "2025-05-28"
  },
  {
    id: 270,
    title: "You Are Bezos",
    image: COVERS + "you-are-bezos.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/you-are-bezos/",
    categories: ["Simulation", "Funny & Weird"],
    isNew: false,
    added: "2025-05-28"
  },
  {
    id: 271,
    title: "Rolly Vortex",
    image: COVERS + "rolly-vortex.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/rolly-vortex/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-05-16"
  },
  {
    id: 272,
    title: "The Little Giant",
    image: COVERS + "the-little-giant.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/the-little-giant/",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2025-05-16"
  },
  {
    id: 273,
    title: "Tiny Fishing",
    image: COVERS + "tiny-fishing.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tiny-fishing/",
    categories: ["Simulation", "Idle & Clicker"],
    isNew: false,
    added: "2025-05-16"
  },
  {
    id: 274,
    title: "Boxel Rebound",
    image: COVERS + "boxel-rebound.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/boxel-rebound/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-19"
  },
  {
    id: 275,
    title: "Canyon Defense",
    image: COVERS + "canyon-defense.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/canyondefense/",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2025-05-19"
  },
  {
    id: 276,
    title: "Captain Callisto",
    image: COVERS + "captain-callisto.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/captaincallisto/",
    categories: ["Platformer", "Action"],
    isNew: false,
    added: "2025-05-19"
  },
  {
    id: 277,
    title: "Duke Dashington Remastered",
    image: COVERS + "duke-dashington-remastered.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/duke-dashington-remastered/",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2025-05-19"
  },
  {
    id: 279,
    title: "GrindCraft",
    image: COVERS + "grindcraft.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/grindcraft/",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2025-05-19"
  },
  {
    id: 280,
    title: "Big Tower Tiny Square",
    image: COVERS + "big-tower-tiny-square.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bigtowertinysquare/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-21"
  },
  {
    id: 281,
    title: "Cupcake 2048",
    image: COVERS + "cupcake-2048.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/cupcake2048",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-05-21"
  },
  {
    id: 282,
    title: "Gopher Kart",
    image: COVERS + "gopher-kart.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/gopher/",
    categories: ["Action", "Arcade"],
    isNew: false,
    added: "2025-05-21"
  },
  {
    id: 284,
    title: "Kitten Cannon",
    image: COVERS + "kitten-cannon.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/kittencannon/",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2025-05-22"
  },
  {
    id: 285,
    title: "Basket Bros 2025",
    image: COVERS + "basket-bros-2025.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/basket-bros-io/",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2025-05-22"
  },
  {
    id: 286,
    title: "Basketball Legends 2020",
    image: COVERS + "basketball-legends-2020.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/basketball-legends-2020/",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2025-05-22"
  },
  {
    id: 287,
    title: "Meme 2048",
    image: COVERS + "meme-2048.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/meme2048",
    categories: ["Puzzle", "Funny & Weird"],
    isNew: false,
    added: "2025-05-22"
  },
  {
    id: 288,
    title: "Green",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/green.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/green/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-05-21"
  },
  {
    id: 289,
    title: "Hex Empire",
    image: COVERS + "hex-empire.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/hexempire/",
    categories: ["Strategy"],
    isNew: false,
    added: "2025-05-21"
  },
  {
    id: 290,
    title: "Minesweeper",
    image: COVERS + "minesweeper.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/minesweeper/",
    categories: ["Puzzle", "Board, Card & Word"],
    isNew: false,
    added: "2025-05-21"
  },
  {
    id: 292,
    title: "Marvin Spectrum",
    image: COVERS + "marvin-spectrum.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/marvinspectrum/",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2025-05-23"
  },
  {
    id: 293,
    title: "Pandemic 2",
    image: COVERS + "pandemic-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/pandemic2/",
    categories: ["Strategy", "Simulation"],
    isNew: false,
    added: "2025-05-23"
  },
  {
    id: 294,
    title: "Papa's Freezeria",
    image: COVERS + "papas-freezeria.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/papas-freezeria",
    categories: ["Cooking"],
    isNew: false,
    added: "2025-05-23"
  },
  {
    id: 295,
    title: "Papa's Hot Doggeria",
    image: COVERS + "papas-hot-doggeria.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/papas-hot-doggeria/",
    categories: ["Cooking"],
    isNew: false,
    added: "2025-05-23"
  },
  {
    id: 296,
    title: "Nitro Me Must Die",
    image: COVERS + "nitro-me-must-die.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/nitromemustdie/",
    categories: ["Shooter", "Arcade"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 298,
    title: "Cubefield",
    image: COVERS + "cubefield.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/cubefield/",
    categories: ["Skill & Reflex", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 299,
    title: "Cave Chaos",
    image: COVERS + "cave-chaos.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/cavechaos/",
    categories: ["Platformer", "Action"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 300,
    title: "Cactus McCoy",
    image: COVERS + "cactus-mccoy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/cactusmccoy/",
    categories: ["Platformer", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-25"
  },
  {
    id: 301,
    title: "Cactus McCoy 2",
    image: COVERS + "cactus-mccoy-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/cactusmccoy2/",
    categories: ["Platformer", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-25"
  },
  {
    id: 302,
    title: "Control Craft 2",
    image: COVERS + "control-craft-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/controlcraft2/",
    categories: ["Strategy"],
    isNew: false,
    added: "2025-04-25"
  },
  {
    id: 303,
    title: "Jetpack Joyride",
    image: COVERS + "jetpack-joyride.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/jetpack/",
    categories: ["Action", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-24"
  },
  {
    id: 304,
    title: "Epic Battle Fantasy",
    image: COVERS + "epic-battle-fantasy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/epicbattlefantasy/",
    categories: ["RPG & Adventure", "Flash Classics"],
    isNew: false,
    added: "2025-04-27"
  },
  {
    id: 305,
    title: "Epic Battle Fantasy 2",
    image: COVERS + "epic-battle-fantasy-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/epicbattlefantasy2/",
    categories: ["RPG & Adventure", "Flash Classics"],
    isNew: false,
    added: "2025-04-27"
  },
  {
    id: 306,
    title: "Epic Battle Fantasy 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/epic-battle-fantasy-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/epicbattlefantasy3/",
    categories: ["RPG & Adventure", "Flash Classics"],
    isNew: false,
    added: "2025-04-27"
  },
  {
    id: 307,
    title: "PickCrafter",
    image: COVERS + "pickcrafter.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/pickcrafter/",
    categories: ["Idle & Clicker", "Sandbox"],
    isNew: false,
    added: "2025-04-27"
  },
  {
    id: 309,
    title: "Watermelon Game",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/watermelon-game.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/watermelon-game.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-27"
  },
  {
    id: 310,
    title: "Wordle",
    image: COVERS + "wordle.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/wordle/",
    categories: ["Board, Card & Word"],
    isNew: false,
    added: "2025-04-27"
  },
  {
    id: 311,
    title: "Mario Kart 64",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/mario-kart-64.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/mariokart64/",
    categories: ["Racing & Driving", "Console Classics", "2 Player"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 312,
    title: "AdVenture Capitalist",
    image: COVERS + "adventure-capitalist.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/adventure-capitalist/",
    categories: ["Idle & Clicker"],
    isHidden: true,
    isNew: false
  },
  {
    id: 313,
    title: "Feed Me",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/feed-me.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/feedme/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 314,
    title: "Multitask",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/multitask.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/multitask/",
    categories: ["Skill & Reflex", "Puzzle"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 315,
    title: "Oodle Gobs",
    image: COVERS + "oodle-gobs.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/oodlegobs/",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 318,
    title: "Water Works",
    image: COVERS + "water-works.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/waterworks/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 319,
    title: "Chime Clicker",
    image: COVERS + "chime-clicker.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/chime/",
    categories: ["Idle & Clicker", "Rhythm & Music"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 321,
    title: "FNF: Friday Night Funkin'",
    image: COVERS + "fnf-friday-night-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfspag/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 326,
    title: "FNF: RTX On",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-rtx-on.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/rtx/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-26"
  },
  {
    id: 327,
    title: "FNF: Funkadelix",
    image: COVERS + "fnf-funkadelix.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/funkadelix/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-21"
  },
  {
    id: 328,
    title: "FNF: 3x3 Remixed",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-3x3-remixed.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/3x3/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 329,
    title: "FNF: B-Sides",
    image: COVERS + "fnf-b-sides.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/fnf-b-sides.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-08-14"
  },
  {
    id: 331,
    title: "FNF: Get Digging - Fries vs. Needle",
    image: COVERS + "fnf-get-digging-fries-vs-needle.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/digging/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-05-24"
  },
  {
    id: 332,
    title: "FNF: Let There Be Light",
    image: COVERS + "fnf-let-there-be-light.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ltbl/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-04-18"
  },
  {
    id: 333,
    title: "FNF: Gem Jam (Steven Universe)",
    image: COVERS + "fnf-gem-jam-steven-universe.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/gem/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 334,
    title: "FNF: Mistful Crimson Morning Reboot",
    image: COVERS + "fnf-mistful-crimson-morning-reboot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfmistful.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 335,
    title: "FNF: Untitled Femtanyl Mod",
    image: COVERS + "fnf-untitled-femtanyl-mod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/femtanyl/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-05-19"
  },
  {
    id: 336,
    title: "FNF: SUPXR",
    image: COVERS + "fnf-supxr.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/supxr/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-05-17"
  },
  {
    id: 337,
    title: "FNF: VS. Momo: Ubume",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-vs-momo-ubume.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/ubume/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-04-20"
  },
  {
    id: 338,
    title: "FNF: Spookyboo!",
    image: COVERS + "fnf-spookyboo.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/spookyboo/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 339,
    title: "FNF: Fancy Funkin'",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/covers/fnf-fancy-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/fancy/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 343,
    title: "FNF: Cool Pokémon Mod",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-cool-pokemon-mod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/pokemon/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 344,
    title: "FNF: AKAGE",
    image: COVERS + "fnf-akage.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/akage/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-05-16"
  },
  {
    id: 345,
    title: "FNF: Tabi Revival",
    image: COVERS + "fnf-tabi-revival.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/tabi/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-05-25"
  },
  {
    id: 349,
    title: "FNF: Friday Night Dashin'",
    image: COVERS + "fnf-friday-night-dashin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/Dashin/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-02-02"
  },
  {
    id: 350,
    title: "FNF: Plants vs. Rappers",
    image: COVERS + "fnf-plants-vs-rappers.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/plants/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-01-15"
  },
  {
    id: 351,
    title: "FNF: Mokey",
    image: COVERS + "fnf-mokey.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/mokey/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-01-15"
  },
  {
    id: 354,
    title: "FNF: Lovewrec'd",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-lovewrecd.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/lovewrecd/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-09-05"
  },
  {
    id: 355,
    title: "FNF: D-Sides",
    image: COVERS + "fnf-d-sides.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/dsides",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-24"
  },
  {
    id: 356,
    title: "FNF: Neo",
    image: COVERS + "fnf-neo.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/neo/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-09-21"
  },
  {
    id: 357,
    title: "FNF: Upside",
    image: COVERS + "fnf-upside.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/upside",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 358,
    title: "FNF: Beatstreets",
    image: COVERS + "fnf-beatstreets.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/beat/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-25"
  },
  {
    id: 359,
    title: "FNF: Friday Night Funkin' But Bad",
    image: COVERS + "fnf-friday-night-funkin-but-bad.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/badfnf/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 360,
    title: "FNF: Gooey Mix",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-gooey-mix.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gooey/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-02-18"
  },
  {
    id: 361,
    title: "FNF: Notice Me Senpai!",
    image: COVERS + "fnf-notice-me-senpai.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/cloud/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-22"
  },
  {
    id: 362,
    title: "FNF: Deep-Sea Date",
    image: COVERS + "fnf-deep-sea-date.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/seadate/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 363,
    title: "FNF: Hellbeats",
    image: COVERS + "fnf-hellbeats.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/hell",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 364,
    title: "FNF: Soft v1",
    image: COVERS + "fnf-soft-v1.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/soft/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 365,
    title: "FNF: Starcatcher",
    image: COVERS + "fnf-starcatcher.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/starcatcher",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 367,
    title: "FNF: FT. The Ex",
    image: COVERS + "fnf-ft-the-ex.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/ex/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-27"
  },
  {
    id: 368,
    title: "FNF: Cheater",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-cheater.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/cheater/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-10-27"
  },
  {
    id: 369,
    title: "FNF: Hotline 024",
    image: COVERS + "fnf-hotline-024.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/hotline/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-10-23"
  },
  {
    id: 370,
    title: "FNF: CG5 Edition",
    image: COVERS + "fnf-cg5-edition.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/cg5/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-04-30"
  },
  {
    id: 371,
    title: "FNF: Baddies",
    image: COVERS + "fnf-baddies.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/baddies/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-05-09"
  },
  {
    id: 372,
    title: "FNF: Kero",
    image: COVERS + "fnf-kero.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/Kero/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-01-14"
  },
  {
    id: 373,
    title: "FNF: Cyber Sensation",
    image: COVERS + "fnf-cyber-sensation.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/cyber/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-21"
  },
  {
    id: 374,
    title: "FNF: Dusttale",
    image: COVERS + "fnf-dusttale.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/dust/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-24"
  },
  {
    id: 375,
    title: "FNF: Lullaby",
    image: COVERS + "fnf-lullaby.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/lullaby/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 376,
    title: "FNF: Friday Night Fever",
    image: COVERS + "fnf-friday-night-fever.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/fever/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 377,
    title: "FNF: Friday Night Fever: Skelly Story",
    image: COVERS + "fnf-friday-night-fever-skelly-story.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fevers/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-11-24"
  },
  {
    id: 378,
    title: "FNF: Weekly: Tweakmas",
    image: COVERS + "fnf-weekly-tweakmas.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/tweakmas.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-03"
  },
  {
    id: 379,
    title: "FNF: Holo Night Funkin'",
    image: COVERS + "fnf-holo-night-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/holo/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 380,
    title: "FNF: Viernes Night Funkin'",
    image: COVERS + "fnf-viernes-night-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/viernes/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-24"
  },
  {
    id: 382,
    title: "FNF: Funkin' Aside",
    image: COVERS + "fnf-funkin-aside.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/funkinaside/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-05"
  },
  {
    id: 384,
    title: "FNF: Arrow Funk",
    image: COVERS + "fnf-arrow-funk.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/arrow/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-04"
  },
  {
    id: 385,
    title: "FNF: VS. Whitty",
    image: COVERS + "fnf-vs-whitty.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/whitty",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 386,
    title: "FNF: VS. Whitty Erect",
    image: COVERS + "fnf-vs-whitty-erect.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whitty/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 387,
    title: "FNF: VS. Claire",
    image: COVERS + "fnf-vs-claire.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/claire/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-01-22"
  },
  {
    id: 388,
    title: "FNF: Pico Night Punkin'",
    image: COVERS + "fnf-pico-night-punkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/test/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-29"
  },
  {
    id: 389,
    title: "FNF: VS. Neo Whitty",
    image: COVERS + "fnf-vs-neo-whitty.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/neowhitty/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-26"
  },
  {
    id: 390,
    title: "FNF: VS. Agoti",
    image: COVERS + "fnf-vs-agoti.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/agoti/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 392,
    title: "FNF: VS. Mami",
    image: COVERS + "fnf-vs-mami.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/mami/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-09-22"
  },
  {
    id: 393,
    title: "FNF: VS. Virus R",
    image: COVERS + "fnf-vs-virus-r.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/virusr/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-21"
  },
  {
    id: 394,
    title: "FNF: VS. Pico",
    image: COVERS + "fnf-vs-pico.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/pico/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-29"
  },
  {
    id: 395,
    title: "FNF: VS. Carol",
    image: COVERS + "fnf-vs-carol.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfcarol.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-05-11"
  },
  {
    id: 396,
    title: "FNF: VS. Retrospecter",
    image: COVERS + "fnf-vs-retrospecter.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/retro/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-10-15"
  },
  {
    id: 397,
    title: "FNF: VS. Darwi V2",
    image: COVERS + "fnf-vs-darwi-v2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/darwi/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-02-20"
  },
  {
    id: 398,
    title: "FNF: VS. Agoti Mic'd Up Engine",
    image: COVERS + "fnf-vs-agoti-micd-up-engine.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/agotitest/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-02-26"
  },
  {
    id: 401,
    title: "FNF: Sunday Night Suicide V2",
    image: COVERS + "fnf-sunday-night-suicide-v2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/smouse/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-03-01"
  },
  {
    id: 402,
    title: "FNF: VS. Black Betrayal",
    image: COVERS + "fnf-vs-black-betrayal.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/blackb/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-03-01"
  },
  {
    id: 403,
    title: "FNF: VS. Cheeky V3",
    image: COVERS + "fnf-vs-cheeky-v3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/cheeky/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-03-02"
  },
  {
    id: 404,
    title: "FNF: VS. Trollge V2",
    image: COVERS + "fnf-vs-trollge-v2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/physics/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-03-02"
  },
  {
    id: 405,
    title: "FNF: Doki Doki Bad Ending",
    image: COVERS + "fnf-doki-doki-bad-ending.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/badending/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-03-02"
  },
  {
    id: 406,
    title: "FNF: CN Takeover",
    image: COVERS + "fnf-cn-takeover.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/cntakeover/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-02"
  },
  {
    id: 407,
    title: "FNF: VS. Impostor",
    image: COVERS + "fnf-vs-impostor.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/impo",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 408,
    title: "FNF: VS. Big Brother",
    image: COVERS + "fnf-vs-big-brother.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/bigbro",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 409,
    title: "FNF: VS. Camellia",
    image: COVERS + "fnf-vs-camellia.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/camellia",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 410,
    title: "FNF: VS. Accelerant Hank, but all bullets",
    image: COVERS + "fnf-vs-accelerant-hank-but-all-bullets.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/hankgoeshard/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-09-26"
  },
  {
    id: 411,
    title: "FNF: VS. Annie",
    image: COVERS + "fnf-vs-annie.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/annie/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 412,
    title: "FNF: VS. Hatsune Miku",
    image: COVERS + "fnf-vs-hatsune-miku.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/miku",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 413,
    title: "FNF: VS. Chara",
    image: COVERS + "fnf-vs-chara.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/chara",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 414,
    title: "FNF: VS. K.K. Slider",
    image: COVERS + "fnf-vs-k-k-slider.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/vskk",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 415,
    title: "FNF: VS. Super Idol",
    image: COVERS + "fnf-vs-super-idol.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/idol",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-24"
  },
  {
    id: 416,
    title: "FNF: VS. FNAF 3",
    image: COVERS + "fnf-vs-fnaf-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/FNAF/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-05"
  },
  {
    id: 417,
    title: "FNF: VS. Sky",
    image: COVERS + "fnf-vs-sky.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/sky/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-08-14"
  },
  {
    id: 419,
    title: "FNF: VS. Lime Green Impostor (V5 April Fools Week)",
    image: COVERS + "fnf-vs-lime-green-impostor-v5-april-fools-week.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/lime/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-02-21"
  },
  {
    id: 420,
    title: "FNF: VS. Sonic.exe",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-vs-sonic-exe.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/sonic.exe/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-01-02"
  },
  {
    id: 422,
    title: "FNF: VS. Ron",
    image: COVERS + "fnf-vs-ron.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/Ron.3.0/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-10-23"
  },
  {
    id: 423,
    title: "FNF: VS. Rika",
    image: COVERS + "fnf-vs-rika.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/rika/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-10-22"
  },
  {
    id: 424,
    title: "FNF: VS. Speedrunner Mario",
    image: COVERS + "fnf-vs-speedrunner-mario.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/yas/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-09-27"
  },
  {
    id: 425,
    title: "FNF: VS. King",
    image: COVERS + "fnf-vs-king.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/king/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-04"
  },
  {
    id: 426,
    title: "FNF: VS. Hex",
    image: COVERS + "fnf-vs-hex.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/hex/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-04-30"
  },
  {
    id: 427,
    title: "FNF: VS. Slenderman",
    image: COVERS + "fnf-vs-slenderman.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/slenderman/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-11-26"
  },
  {
    id: 428,
    title: "FNF: VS. Sunday",
    image: COVERS + "fnf-vs-sunday.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/sunday/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 429,
    title: "FNF: VS. Corrupted Tankman",
    image: COVERS + "fnf-vs-corrupted-tankman.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/cn/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-10-06"
  },
  {
    id: 430,
    title: "FNF: VS. Shaggy",
    image: COVERS + "fnf-vs-shaggy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/shaggy/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 431,
    title: "FNF: VS. Nonsense",
    image: COVERS + "fnf-vs-nonsense.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/nonsence/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 432,
    title: "FNF: VS. Spong",
    image: COVERS + "fnf-vs-spong.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/spong/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-08-14"
  },
  {
    id: 433,
    title: "FNF: VS. Timmy",
    image: COVERS + "fnf-vs-timmy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/pwrhr/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 434,
    title: "FNF: VS. Tord",
    image: COVERS + "fnf-vs-tord.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/tord/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 435,
    title: "FNF: VS. Tabi",
    image: COVERS + "fnf-vs-tabi.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/tabi/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 436,
    title: "FNF: QT Rewired",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-qt-rewired.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/fnf/qt.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-02-15"
  },
  {
    id: 437,
    title: "FNF: VS. Doxxie",
    image: COVERS + "fnf-vs-doxxie.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/doxxie/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 438,
    title: "FNF: VS. Zardy",
    image: COVERS + "fnf-vs-zardy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/zardyupdate/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 440,
    title: "FNF: CORROSION V2",
    image: COVERS + "fnf-corrosion-v2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/corrosion/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-05-14"
  },
  {
    id: 441,
    title: "FNF: Twiddlefinger",
    image: COVERS + "fnf-twiddlefinger.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/twiddlefinger/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-04"
  },
  {
    id: 444,
    title: "FNF: Konton Boogie",
    image: COVERS + "fnf-konton-boogie.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/konton/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-03"
  },
  {
    id: 445,
    title: "FNF: Bob and Bosip: The EX Update",
    image: COVERS + "fnf-bob-and-bosip-the-ex-update.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/bob",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-21"
  },
  {
    id: 446,
    title: "FNF: Dave and Bambi Golden Apple",
    image: COVERS + "fnf-dave-and-bambi-golden-apple.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/GoldenApple/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-10-01"
  },
  {
    id: 447,
    title: "FNF: Nyaw Erect",
    image: COVERS + "fnf-nyaw-erect.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/nyaw/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-04-01"
  },
  {
    id: 448,
    title: "FNF: VS. Tabi: Pico Mix",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-vs-tabi-pico-mix.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/tabip/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-03-30"
  },
  {
    id: 449,
    title: "FNF: Silly Funkin'",
    image: COVERS + "fnf-silly-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/silly/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-28"
  },
  {
    id: 450,
    title: "FNF: Strident Crisis",
    image: COVERS + "fnf-strident-crisis.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/strident/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-04-01"
  },
  {
    id: 451,
    title: "FNF: Spooky's Saturday Scare",
    image: COVERS + "fnf-spookys-saturday-scare.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/spookyscare/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-04-01"
  },
  {
    id: 452,
    title: "FNF: Scratch Cat",
    image: COVERS + "fnf-scratch-cat.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/scratch/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-04-02"
  },
  {
    id: 453,
    title: "FNF: Aflac Remaster",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-aflac-remaster.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/aflac/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-04-02"
  },
  {
    id: 454,
    title: "FNF: Mario's Madness V2",
    image: COVERS + "fnf-marios-madness-v2.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/MM/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-09-27"
  },
  {
    id: 455,
    title: "FNF: Voiid Chronicles",
    image: COVERS + "fnf-voiid-chronicles.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfvoiid.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 456,
    title: "FNF: Yeah! - Internet Oneshot",
    image: COVERS + "fnf-yeah-internet-oneshot.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/yeah/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-10-31"
  },
  {
    id: 457,
    title: "FNF: Madness Incident: 0201A",
    image: COVERS + "fnf-madness-incident-0201a.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/madness/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-22"
  },
  {
    id: 458,
    title: "FNF: NuSky: Definitive Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@532c9a92d1000ed70c5c7919d84ffca1bf8c463c/covers/fnf-nusky.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@532c9a92d1000ed70c5c7919d84ffca1bf8c463c/2026uploads/fnfnusky.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    isUpdated: true,
    added: "2024-10-20"
  },
  {
    id: 459,
    title: "FNF: Graffiti Groovin'",
    image: COVERS + "fnf-graffiti-groovin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/grafitti/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-05"
  },
  {
    id: 460,
    title: "FNF: The Full-Ass Tricky Mod",
    image: COVERS + "fnf-the-full-ass-tricky-mod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/tricky",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-04-30"
  },
  {
    id: 461,
    title: "FNF: 17Bucks",
    image: COVERS + "fnf-17bucks.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/17bucks/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-01-22"
  },
  {
    id: 462,
    title: "FNF: Indie Cross",
    image: COVERS + "fnf-indie-cross.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/indie",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-09-21"
  },
  {
    id: 464,
    title: "FNF: 2Hot: BF Mix",
    image: COVERS + "fnf-2hot-bf-mix.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/2hotbf/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-02-21"
  },
  {
    id: 466,
    title: "FNF: Next Out of Robloxia",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-next-out-of-robloxia.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/roadblocks/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-05-11"
  },
  {
    id: 467,
    title: "FNF: Hatsune Miku: Project Funkin'",
    image: COVERS + "fnf-hatsune-miku-project-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/project/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-18"
  },
  {
    id: 471,
    title: "FNF: Pibby Corrupted",
    image: COVERS + "fnf-pibby-corrupted.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/pibby/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-09-22"
  },
  {
    id: 472,
    title: "FNF: Jeffy's Endless Aethos",
    image: COVERS + "fnf-jeffys-endless-aethos.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/aethos/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-18"
  },
  {
    id: 474,
    title: "FNF: Hazy River",
    image: COVERS + "fnf-hazy-river.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/hazy/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-09-29"
  },
  {
    id: 475,
    title: "FNF: Twinsomnia",
    image: COVERS + "fnf-twinsomnia.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/twin/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-10-23"
  },
  {
    id: 477,
    title: "FNF: Mid Fight Masses",
    image: COVERS + "fnf-mid-fight-masses.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/mfm/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-02-18"
  },
  {
    id: 479,
    title: "FNF: Sideline Blitz",
    image: COVERS + "fnf-sideline-blitz.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/sideline/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-10-22"
  },
  {
    id: 480,
    title: "FNF: The Date Week",
    image: COVERS + "fnf-the-date-week.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/date/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-24"
  },
  {
    id: 481,
    title: "FNF: Yeahman!",
    image: COVERS + "fnf-yeahman.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/yeahman/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-02-20"
  },
  {
    id: 482,
    title: "FNF: Steven Universe Mini Mod Pack",
    image: COVERS + "fnf-steven-universe-mini-mod-pack.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/steven/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-18"
  },
  {
    id: 485,
    title: "FNF: Chaos Nightmare",
    image: COVERS + "fnf-chaos-nightmare.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/phantasm/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-18"
  },
  {
    id: 486,
    title: "FNF: Sprunkin'",
    image: COVERS + "fnf-sprunkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/sprunki/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-01-02"
  },
  {
    id: 487,
    title: "FNF: Funkin' for Hire",
    image: COVERS + "fnf-funkin-for-hire.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/hire/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-02-02"
  },
  {
    id: 488,
    title: "FNF: Funkin' Peanuts",
    image: COVERS + "fnf-funkin-peanuts.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/snoopy/",
    categories: ["FNF Mods", "FNF Remixes", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-22"
  },
  {
    id: 489,
    title: "FNF: Another Atrocity Fanmod",
    image: COVERS + "fnf-another-atrocity-fanmod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/atrocity/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-05"
  },
  {
    id: 491,
    title: "FNF: The X-Event",
    image: COVERS + "fnf-the-x-event.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/x-event/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-26"
  },
  {
    id: 492,
    title: "FNF: Starving Artist",
    image: COVERS + "fnf-starving-artist.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/starve/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 493,
    title: "FNF: Flavor Rave",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-flavor-rave.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/flavor/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-08-14"
  },
  {
    id: 494,
    title: "FNF: RoFNF Funkin'",
    image: COVERS + "fnf-rofnf-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/rofnf/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-27"
  },
  {
    id: 495,
    title: "FNF: Baldi's Basics in Funkin'",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-baldis-basics-in-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/baldi/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-20"
  },
  {
    id: 496,
    title: "FNF: Deb8",
    image: COVERS + "fnf-deb8.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/deb8/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-09-05"
  },
  {
    id: 497,
    title: "FNF: Killshot",
    image: COVERS + "fnf-killshot.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/killshot/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-09-05"
  },
  {
    id: 498,
    title: "FNF: 13th Night Funk Blood",
    image: COVERS + "fnf-13th-night-funk-blood.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/funkblood/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-11-24"
  },
  {
    id: 499,
    title: "FNF: Lobotomy Dash Funkin'",
    image: COVERS + "fnf-lobotomy-dash-funkin.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/lobotomy/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-11-24"
  },
  {
    id: 500,
    title: "FNF: Gamblecore",
    image: COVERS + "fnf-gamblecore.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/gamblecore/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-09-05"
  },
  {
    id: 502,
    title: "FNF: OK K.O.! Let's Get Funky!",
    image: COVERS + "fnf-ok-k-o-lets-get-funky.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/K.O/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-03"
  },
  {
    id: 503,
    title: "FNF: Hell Allany",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-hell-allany.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/alany/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2025-03-08"
  },
  {
    id: 504,
    title: "FNF: Darkness Takeover vs. Pibby Family Guy",
    image: COVERS + "fnf-darkness-takeover-vs-pibby-family-guy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/darkness-takeover/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-11"
  },
  {
    id: 507,
    title: "FNF: VS. Bad Piggies (Ross V2)",
    image: COVERS + "fnf-vs-bad-piggies-ross-v2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/bad-pig/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-11"
  },
  {
    id: 508,
    title: "FNF: Funkin' In The Galaxy",
    image: COVERS + "fnf-funkin-in-the-galaxy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/in-the-gal/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2025-03-11"
  },
  {
    id: 509,
    title: "FNF: Funkin' Herobrine Reborn",
    image: COVERS + "fnf-funkin-herobrine-reborn.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/herob/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-12"
  },
  {
    id: 510,
    title: "FNF: Pibby Legacy",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-pibby-legacy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/pibby-legacy/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-12"
  },
  {
    id: 511,
    title: "FNF: VS. Undertale",
    image: COVERS + "fnf-vs-undertale.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/undertale/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-12"
  },
  {
    id: 512,
    title: "FNF: BFDI 26",
    image: COVERS + "fnf-bfdi-26.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/bdfi26/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-02-15"
  },
  {
    id: 513,
    title: "FNF: The Return Funkin' Whitty Demo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-the-return-funkin-whitty-demo.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/return/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-23"
  },
  {
    id: 514,
    title: "FNF: Bob's Onslaught",
    image: COVERS + "fnf-bobs-onslaught.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/bob/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-21"
  },
  {
    id: 515,
    title: "FNF: SMB Funk Mix DX",
    image: COVERS + "fnf-smb-funk-mix-dx.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/funk-mix/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-25"
  },
  {
    id: 516,
    title: "FNF: SMB Funk Mix DX Game Over",
    image: COVERS + "fnf-smb-funk-mix-dx-game-over.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/gameover/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-25"
  },
  {
    id: 517,
    title: "FNF: Salty's Sunday Night",
    image: COVERS + "fnf-saltys-sunday-night.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/salty",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 518,
    title: "FNF: Fuckin Funkin' with Koi",
    image: COVERS + "fnf-fuckin-funkin-with-koi.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/koi/",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-10-27"
  },
  {
    id: 519,
    title: "FNF: Doki Doki Takeover Plus!",
    image: COVERS + "fnf-doki-doki-takeover-plus.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/doki/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-03-01"
  },
  {
    id: 521,
    title: "FNF: Cartoon Clash",
    image: COVERS + "fnf-cartoon-clash.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/clash",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 522,
    title: "FNF: Silly Billy",
    image: COVERS + "fnf-silly-billy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/billy",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 523,
    title: "FNF: Secret Histories",
    image: COVERS + "fnf-secret-histories.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/secretSonic",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 524,
    title: "FNF: The Squidward Tricky Mod",
    image: COVERS + "fnf-the-squidward-tricky-mod.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/squidtricky",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-09-21"
  },
  {
    id: 525,
    title: "FNF: The Impossible Trio",
    image: COVERS + "fnf-the-impossible-trio.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/IT/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-09-26"
  },
  {
    id: 526,
    title: "FNF: Doubling Down",
    image: COVERS + "fnf-doubling-down.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/doubleingdown/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-01-14"
  },
  {
    id: 527,
    title: "FNF: MOB MOD",
    image: COVERS + "fnf-mob-mod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/mobmod/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-02-02"
  },
  {
    id: 528,
    title: "FNF: Digitalizing 2",
    image: COVERS + "fnf-digitalizing-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/digi/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2024-10-23"
  },
  {
    id: 529,
    title: "FNF: The Gacha Mod",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-the-gacha-mod.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/gacha",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 530,
    title: "FNF: Golf Minigame",
    image: COVERS + "fnf-golf-minigame.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/golf",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-06"
  },
  {
    id: 531,
    title: "FNF: Funkin' for a BFDI",
    image: COVERS + "fnf-funkin-for-a-bfdi.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/bfdi/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-22"
  },
  {
    id: 532,
    title: "FNF: Smoke 'Em Out Struggle",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-smoke-em-out-struggle.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/garcello/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-05-01"
  },
  {
    id: 533,
    title: "FNF: Wii Funkin' REV-MIX",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@ccc97012770005aba6f2b66adc4e3ab1884eee73/covers/fnf-wii-funkin-rev-mix.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/REV-MIX/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-10-05"
  },
  {
    id: 534,
    title: "FNF: Wii Funkin' B-Sides",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-wii-funkin-b-sides.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/mattbside/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-10-06"
  },
  {
    id: 535,
    title: "FNF: Wii Funkin' Wiik 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-wii-funkin-wiik-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/matt3/",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2025-02-02"
  },
  {
    id: 536,
    title: "FNF: Krusty Karoling",
    image: COVERS + "fnf-krusty-karoling.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/krusty/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 537,
    title: "FNF: Funk! Miss Nagatoro",
    image: COVERS + "fnf-funk-miss-nagatoro.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/funknaga/",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-05"
  },
  {
    id: 538,
    title: "FNF: Pibby Apocalypse",
    image: COVERS + "fnf-pibby-apocalypse.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/maths/pibby2",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-06-22"
  },
  {
    id: 539,
    title: "FNF: Corruption Invasion",
    image: COVERS + "fnf-corruption-invasion.jpg",
    url: "https://chicken.parmacitieschools.org/livediesmos/player.html?game=https://chicken.parmacitieschools.org/fnfmods/invadion/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-05"
  },
  {
    id: 540,
    title: "Fancy Pants World 1 Remix",
    image: COVERS + "fancy-pants-world-1-remix.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/fancypantsadventuresremix/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 541,
    title: "Tunnel Rush",
    image: COVERS + "tunnel-rush.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tunnelrush/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-29"
  },
  {
    id: 542,
    title: "3 Line",
    image: COVERS + "3-line.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/3line/",
    categories: ["Puzzle", "2 Player"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 544,
    title: "Big Red Button",
    image: COVERS + "big-red-button.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bigredbutton/",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 545,
    title: "Bike Champ",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/bike-champ.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bikechamp/",
    categories: ["Racing & Driving", "Sports"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 546,
    title: "Bubble Spinner",
    image: COVERS + "bubble-spinner.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/bubblespinner/",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 547,
    title: "Canopy",
    image: COVERS + "canopy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/canopy/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 548,
    title: "Celeste (PICO-8)",
    image: COVERS + "celeste-pico-8.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/celeste/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 549,
    title: "Chisel",
    image: COVERS + "chisel.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/chisel/",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 550,
    title: "Chisel 2",
    image: COVERS + "chisel-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/chisel2/",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 552,
    title: "Burger And Frights",
    image: COVERS + "burger-and-frights.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/burgerandfrights/",
    categories: ["Horror", "RPG & Adventure"],
    isNew: false,
    added: "2025-05-02"
  },
  {
    id: 554,
    title: "Geometry Dash Lite",
    image: COVERS + "geometry-dash-lite.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/gdlite/",
    categories: ["Platformer", "Skill & Reflex", "Rhythm & Music"],
    isNew: false,
    added: "2025-05-02"
  },
  {
    id: 555,
    title: "Geometry Dash (Fake)",
    image: COVERS + "geometry-dash-fake.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/geometrydash/",
    categories: ["Platformer", "Skill & Reflex", "Rhythm & Music"],
    isNew: false,
    added: "2025-05-02"
  },
  {
    id: 556,
    title: "Geometry Rash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/geometry-rash.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/geometryrash/",
    categories: ["Platformer", "Skill & Reflex", "Rhythm & Music"],
    isNew: false,
    added: "2025-05-02"
  },
  {
    id: 560,
    title: "Brave Explorers",
    image: COVERS + "brave-explorers.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/brave-explorers/",
    categories: ["Strategy", "Action"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 561,
    title: "Glass City",
    image: COVERS + "glass-city.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/glass-city/",
    categories: ["Puzzle", "Strategy"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 563,
    title: "Push Your Luck",
    image: COVERS + "push-your-luck.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/push-your-luck/",
    categories: ["Arcade", "Board, Card & Word"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 565,
    title: "Spelunky",
    image: COVERS + "spelunky.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/spelunky.html",
    categories: ["Platformer", "Action"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 566,
    title: "Swerve",
    image: COVERS + "swerve.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/swerve/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 567,
    title: "Synesthesia",
    image: COVERS + "synesthesia.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/synesthesia/",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 568,
    title: "Tactical Assassin 2",
    image: COVERS + "tactical-assassin-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/tacticalassasin2/",
    categories: ["Action", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2025-05-04"
  },
  {
    id: 569,
    title: "Adrenaline Challenge",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/adrenaline-challenge.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/adrenalinechallenge/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-06"
  },
  {
    id: 570,
    title: "Back Country",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/back-country.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/backcountry/",
    categories: ["Sports", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-06"
  },
  {
    id: 571,
    title: "Champion Archer",
    image: COVERS + "champion-archer.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/championarcher/",
    categories: ["Sports", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2025-05-06"
  },
  {
    id: 572,
    title: "Endless War 3",
    image: COVERS + "endless-war-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/endlesswar3/",
    categories: ["Shooter", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-05-06"
  },
  {
    id: 573,
    title: "Finn's Fantastic Food Machine",
    image: COVERS + "finns-fantastic-food-machine.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/finns-fantastic-food-machine/",
    categories: ["Simulation", "Cooking", "Flash Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 574,
    title: "10 Minutes Till Dawn",
    image: COVERS + "10-minutes-till-dawn.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/10-minutes-till-dawn/",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 575,
    title: "2048",
    image: COVERS + "2048.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/2048/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-02"
  },
  {
    id: 576,
    title: "2D Rocket League",
    image: COVERS + "2d-rocket-league.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/2drocketleague/",
    categories: ["Sports", "Racing & Driving", "2 Player"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 577,
    title: "A Dance of Fire and Ice",
    image: COVERS + "a-dance-of-fire-and-ice.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/adofai/",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 578,
    title: "A Dark Room",
    image: COVERS + "a-dark-room.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/adarkroom/",
    categories: ["Story & Visual Novel", "Simulation"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 579,
    title: "Achievement Unlocked",
    image: COVERS + "achievement-unlocked.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/achievementunlocked/",
    categories: ["Platformer", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 580,
    title: "Age of War",
    image: COVERS + "age-of-war.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ageofwar/",
    categories: ["Strategy", "Tower Defense", "Flash Classics"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 581,
    title: "Alien Hominid",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/alien-hominid.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/alienhominid/",
    categories: ["Shooter", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 582,
    title: "Amazing Rope Police",
    image: COVERS + "amazing-rope-police.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/amazing-rope-police/",
    categories: ["Action", "Sandbox"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 583,
    title: "Amorphous",
    image: COVERS + "amorphous.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/amorphous/",
    categories: ["Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 584,
    title: "Angry Birds",
    image: COVERS + "angry-birds.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/angry-birds.html",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 585,
    title: "Angry Birds Rio",
    image: COVERS + "angry-birds-rio.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/angry-birds-rio.html",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2024-12-19"
  },
  {
    id: 587,
    title: "Astray",
    image: COVERS + "astray.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/astray/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 588,
    title: "Avalanche",
    image: COVERS + "avalanche.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/avalanche/",
    categories: ["Skill & Reflex", "Platformer"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 589,
    title: "Backflip Dive 3D",
    image: COVERS + "backflip-dive-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/backflip-dive-3d/",
    categories: ["Sports", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 591,
    title: "Baldi's Basics",
    image: COVERS + "baldis-basics.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/baldis-basics/",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 592,
    title: "Basket Bros",
    image: COVERS + "basket-bros.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/basketbros/",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 594,
    title: "Basketball Stars",
    image: COVERS + "basketball-stars.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/basketball-stars/",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 595,
    title: "BFDIA 5b",
    image: COVERS + "bfdia-5b.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/bfdia/",
    categories: ["Platformer", "Puzzle", "Cartoons & TV"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 596,
    title: "The Binding of Isaac",
    image: COVERS + "the-binding-of-isaac.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/binding-of-isaac/",
    categories: ["Action", "RPG & Adventure"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 597,
    title: "Bit Planes",
    image: COVERS + "bit-planes.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/bit-planes/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 598,
    title: "BitLife",
    image: COVERS + "bitlife.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/bitlife/",
    categories: ["Simulation"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 600,
    title: "Blood Tournament",
    image: COVERS + "blood-tournament.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/bloodtournament/",
    categories: ["Action", "Fighting"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 601,
    title: "Bloons",
    image: COVERS + "bloons.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/bloons/",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2024-12-19"
  },
  {
    id: 602,
    title: "Bob the Robber 2",
    image: COVERS + "bob-the-robber-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/bobtherobber2/",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 603,
    title: "Boxing Physics 2",
    image: COVERS + "boxing-physics-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/boxingphysics2/",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 604,
    title: "Breaking the Bank",
    image: COVERS + "breaking-the-bank.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/breakingthebank/",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 605,
    title: "Breaklock",
    image: COVERS + "breaklock.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/breaklock/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 606,
    title: "Breakout",
    image: COVERS + "breakout.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/breakout/",
    categories: ["Arcade"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 607,
    title: "Candy Clicker by Jalen",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/images@main/candy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/candy/",
    categories: ["Idle & Clicker", "Cooking"],
    isHidden: true,
    isNew: false
  },
  {
    id: 608,
    title: "FNF: GUMMIBAR!",
    image: COVERS + "fnf-gummibar.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/gummi/",
    categories: ["FNF Mods", "FNF Remixes", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-08-23"
  },
  {
    id: 609,
    title: "Champion Island",
    image: COVERS + "champion-island.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/championisland/",
    categories: ["RPG & Adventure", "Sports"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 610,
    title: "Chess",
    image: COVERS + "chess.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/chess/",
    categories: ["Board, Card & Word", "2 Player"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 611,
    title: "Choose Your Weapon",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/choose-your-weapon.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/chooseyourweapon/",
    categories: ["Shooter", "Funny & Weird", "Flash Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 612,
    title: "Choose Your Weapon 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/choose-your-weapon-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/chooseyourweapon2/",
    categories: ["Shooter", "Funny & Weird", "Flash Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 613,
    title: "Choose Your Weapon 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/choose-your-weapon-3.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/chooseyourweapon3/",
    categories: ["Shooter", "Funny & Weird", "Flash Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 614,
    title: "Chrome Dino",
    image: COVERS + "chrome-dino.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/dino/",
    categories: ["Skill & Reflex", "Arcade"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 617,
    title: "Color Switch",
    image: COVERS + "color-switch.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/colorswitch/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 618,
    title: "Commodore Clicker",
    image: COVERS + "commodore-clicker.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/commodoreclicker/",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 619,
    title: "Cookie Clicker Classic",
    image: COVERS + "cookie-clicker-classic.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/cookieclicker.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 620,
    title: "Cooking Mama",
    image: COVERS + "cooking-mama.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/cookingmama.html",
    categories: ["Cooking", "Console Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 622,
    title: "Creative Kill Chamber",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/creative-kill-chamber.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/creativekillchamber/",
    categories: ["Action", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 623,
    title: "Crossy Road",
    image: COVERS + "crossy-road.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/crossy/",
    categories: ["Arcade", "Skill & Reflex"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 624,
    title: "CS:GO Clicker",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/cs-go-clicker.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/csgoclicker/",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 625,
    title: "Cut the Rope",
    image: COVERS + "cut-the-rope.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/rope/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 627,
    title: "Death Run 3D",
    image: COVERS + "death-run-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/death-run-3d/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 629,
    title: "Doge Miner",
    image: COVERS + "doge-miner.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/DogeMiner/",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 630,
    title: "Doodle Jump",
    image: COVERS + "doodle-jump.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/doodlejump/",
    categories: ["Arcade", "Platformer"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 631,
    title: "Dragon Ball Devolution",
    image: COVERS + "dragon-ball-devolution.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/dragonballdevolution/",
    categories: ["Fighting", "Flash Classics"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 633,
    title: "Drift Boss",
    image: COVERS + "drift-boss.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/drift-boss/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 634,
    title: "Drift Hunters",
    image: COVERS + "drift-hunters.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/drifthunters/",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 635,
    title: "Duck Life",
    image: COVERS + "duck-life.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ducklife/",
    categories: ["Simulation", "Sports", "Flash Classics"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 636,
    title: "Duck Life 2",
    image: COVERS + "duck-life-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ducklife2/",
    categories: ["Simulation", "Sports", "Flash Classics"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 637,
    title: "Duck Life 3",
    image: COVERS + "duck-life-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ducklife3/",
    categories: ["Simulation", "Sports", "Flash Classics"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 638,
    title: "Duck Life 4",
    image: COVERS + "duck-life-4.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ducklife4/",
    categories: ["Simulation", "Sports", "Flash Classics"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 640,
    title: "Dungeon Craft",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/dungeon-craft.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/dungeon-craft/",
    categories: ["RPG & Adventure", "Sandbox"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 641,
    title: "Electricman 2",
    image: COVERS + "electricman-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/electricman2/",
    categories: ["Fighting", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 642,
    title: "Escaping the Prison",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/escaping-the-prison.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/escapingtheprison/",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 644,
    title: "Factory Balls",
    image: COVERS + "factory-balls.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/factoryballs/",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 645,
    title: "Factory Balls Forever",
    image: COVERS + "factory-balls-forever.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/factory-balls-forever/",
    categories: ["Puzzle"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 646,
    title: "Fancy Pants Adventures",
    image: COVERS + "fancy-pants-adventures.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fancypantsadventures/",
    categories: ["Platformer", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 647,
    title: "Fancy Pants Adventures 2",
    image: COVERS + "fancy-pants-adventures-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fancypantsadventures2/",
    categories: ["Platformer", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 648,
    title: "Fancy Pants Adventures 3",
    image: COVERS + "fancy-pants-adventures-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fancypantsadvantures3/",
    categories: ["Platformer", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-15"
  },
  {
    id: 649,
    title: "Fireboy and Watergirl",
    image: COVERS + "fireboy-and-watergirl.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fireboywatergirl/",
    categories: ["Platformer", "Puzzle", "2 Player"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 650,
    title: "Fireboy and Watergirl 2",
    image: COVERS + "fireboy-and-watergirl-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fireboywatergirl2/",
    categories: ["Platformer", "Puzzle", "2 Player"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 651,
    title: "Fireboy and Watergirl 3",
    image: COVERS + "fireboy-and-watergirl-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fireboywatergirl3/",
    categories: ["Platformer", "Puzzle", "2 Player"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 652,
    title: "Fireboy and Watergirl 4",
    image: COVERS + "fireboy-and-watergirl-4.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fireboywatergirl4/",
    categories: ["Platformer", "Puzzle", "2 Player"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 653,
    title: "Flappy Bird",
    image: COVERS + "flappy-bird.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/flappybird/",
    categories: ["Skill & Reflex", "Arcade"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 655,
    title: "Flippy Fish",
    image: COVERS + "flippy-fish.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/flippy-fish/",
    categories: ["Skill & Reflex", "Arcade"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 656,
    title: "Flood Runner 2",
    image: COVERS + "flood-runner-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/floodrunner2/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 657,
    title: "Flood Runner 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/flood-runner-3.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/floodrunner3/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 658,
    title: "Fluid Sim",
    image: COVERS + "fluid-sim.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/fluidsim/",
    categories: ["Sandbox"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 660,
    title: "Free Rider 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/free-rider-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/free-rider-2/",
    categories: ["Racing & Driving", "Sandbox", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 661,
    title: "Frost Bite",
    image: COVERS + "frost-bite.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/frostbite/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 662,
    title: "Frost Bite 2",
    image: COVERS + "frost-bite-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/frostbite2/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 664,
    title: "Funny Ball Game",
    image: COVERS + "funny-ball-game.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/funnyballgame/",
    categories: ["Arcade", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 665,
    title: "Funny Mad Racing",
    image: COVERS + "funny-mad-racing.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/funnymadracing/",
    categories: ["Racing & Driving", "Skill & Reflex", "2 Player"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 668,
    title: "Game Maker",
    image: COVERS + "game-maker.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/gamemaker/",
    categories: ["Sandbox"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 669,
    title: "Getaway Shootout",
    image: COVERS + "getaway-shootout.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/getaway-shootout/",
    categories: ["Shooter", "2 Player"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 671,
    title: "Gun Mayhem",
    image: COVERS + "gun-mayhem.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/gunmayhem/",
    categories: ["Shooter", "Action", "2 Player", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 672,
    title: "Gun Mayhem 2",
    image: COVERS + "gun-mayhem-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/gunmayhem2/",
    categories: ["Shooter", "Action", "2 Player", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 673,
    title: "Hacker Typer",
    image: COVERS + "hacker-typer.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/hackertype/",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2025-04-10"
  },
  {
    id: 674,
    title: "Happy Hop",
    image: COVERS + "happy-hop.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/happy-hop/",
    categories: ["Skill & Reflex", "Arcade"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 675,
    title: "Happy Wheels",
    image: COVERS + "happy-wheels.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/happywheels/",
    categories: ["Funny & Weird", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 676,
    title: "Helicopter",
    image: COVERS + "helicopter.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/helicopter/",
    categories: ["Skill & Reflex", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 677,
    title: "Helix Jump",
    image: COVERS + "helix-jump.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/helixjump/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 678,
    title: "House of Hazards",
    image: COVERS + "house-of-hazards.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/house-of-hazards/",
    categories: ["Platformer", "2 Player", "Funny & Weird"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 679,
    title: "Idle Breakout",
    image: COVERS + "idle-breakout.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/idle-breakout/",
    categories: ["Idle & Clicker", "Arcade"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 680,
    title: "Idle Shark",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/idle-shark.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/idle-shark/",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 681,
    title: "Infinite Craft",
    image: COVERS + "infinite-craft.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/infinitecraft/",
    categories: ["Sandbox", "Puzzle"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 682,
    title: "Jelly Truck",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/jelly-truck.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/jelly-truck/",
    categories: ["Racing & Driving", "Puzzle"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 683,
    title: "Just One Boss",
    image: COVERS + "just-one-boss.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/just-one-boss/",
    categories: ["Action", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 684,
    title: "Knife Hit",
    image: COVERS + "knife-hit.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/knifehit/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 685,
    title: "Last Horizon",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/last-horizon.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/lasthorizon/",
    categories: ["Arcade", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 687,
    title: "Learn to Fly",
    image: COVERS + "learn-to-fly.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/learntofly/",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 688,
    title: "Learn to Fly 2",
    image: COVERS + "learn-to-fly-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/learntofly2/",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 689,
    title: "Learn to Fly 3",
    image: COVERS + "learn-to-fly-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/learntofly3/",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 690,
    title: "Line Rider",
    image: COVERS + "line-rider.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/linerider/",
    categories: ["Sandbox", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 698,
    title: "Microsoft Edge Surf",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/microsoft-edge-surf.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/surf/",
    categories: ["Arcade", "Skill & Reflex"],
    isHidden: true,
    isNew: false
  },
  {
    id: 699,
    title: "Minecraft 1.12.2",
    image: COVERS + "minecraft-1-12-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mc112.html",
    categories: ["Sandbox", "Action"],
    isHidden: true,
    isNew: false
  },
  {
    id: 700,
    title: "Minecraft 1.21.4",
    image: COVERS + "minecraft-1-21-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mc121.html",
    categories: ["Sandbox", "Action"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 701,
    title: "Monster Tracks",
    image: COVERS + "monster-tracks.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/livediesmos/monstertracks.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2025-04-15"
  },
  {
    id: 703,
    title: "Moto X3M",
    image: COVERS + "moto-x3m.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/motox3m/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 704,
    title: "Moto X3M 2",
    image: COVERS + "moto-x3m-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/moto-x3m-2/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 707,
    title: "Mutilate-a-Doll 2",
    image: COVERS + "mutilate-a-doll-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/mad2/",
    categories: ["Sandbox", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 709,
    title: "Neon Rider",
    image: COVERS + "neon-rider.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/neonrider/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 711,
    title: "OMORI",
    image: COVERS + "omori.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/omori/",
    categories: ["RPG & Adventure", "Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2025-04-15"
  },
  {
    id: 712,
    title: "One Screen Run",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/one-screen-run.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/one-screen-run/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 713,
    title: "One Screen Run 2",
    image: COVERS + "one-screen-run-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/one-screen-run-2/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 714,
    title: "osu!",
    image: COVERS + "osu.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/osu/",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 715,
    title: "osu!mania",
    image: COVERS + "osu-mania.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/osumania/",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 716,
    title: "OvO",
    image: COVERS + "ovo.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/ovo/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2024-12-19"
  },
  {
    id: 719,
    title: "Papa's Pancakeria",
    image: COVERS + "papas-pancakeria.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/papas-pancakeria/",
    categories: ["Cooking"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 721,
    title: "Papery Planes",
    image: COVERS + "papery-planes.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/papery-planes/",
    categories: ["Arcade"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 722,
    title: "Pizza Tower",
    image: COVERS + "pizza-tower.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/pizza-tower/",
    categories: ["Platformer", "Action", "Funny & Weird"],
    isNew: false,
    added: "2025-02-27"
  },
  {
    id: 723,
    title: "Plants vs. Zombies",
    image: COVERS + "plants-vs-zombies.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/pvz/",
    categories: ["Tower Defense", "Strategy"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 726,
    title: "Popcat Classic",
    image: COVERS + "popcat-classic.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/popcat-classic/",
    categories: ["Idle & Clicker", "Funny & Weird"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 727,
    title: "Portal: The Flash Version",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/portal-the-flash-version.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/portalflash/",
    categories: ["Puzzle", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 728,
    title: "Red Ball 3",
    image: COVERS + "red-ball-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/redball3/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 729,
    title: "Red Ball 4",
    image: COVERS + "red-ball-4.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/redball4/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 730,
    title: "Retro Bowl",
    image: COVERS + "retro-bowl.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/retro-bowl/",
    categories: ["Sports"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 731,
    title: "Rise of Neon Square",
    image: COVERS + "rise-of-neon-square.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/rise-of-neon-square/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 732,
    title: "Ristar",
    image: COVERS + "ristar.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/ristar/",
    categories: ["Platformer", "Console Classics"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 733,
    title: "Rocket Soccer Derby",
    image: COVERS + "rocket-soccer-derby.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/rocketleague/",
    categories: ["Sports", "Racing & Driving", "2 Player"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 734,
    title: "Rooftop Snipers",
    image: COVERS + "rooftop-snipers.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/rooftopsnipers/",
    categories: ["Shooter", "2 Player"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 735,
    title: "Rooftop Snipers 2",
    image: COVERS + "rooftop-snipers-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/rooftopsnipers2/",
    categories: ["Shooter", "2 Player"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 736,
    title: "Run",
    image: COVERS + "run.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/run/",
    categories: ["Skill & Reflex", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 737,
    title: "Run 2",
    image: COVERS + "run-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/run2/",
    categories: ["Skill & Reflex", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 738,
    title: "Sand Game",
    image: COVERS + "sand-game.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/sand-game/",
    categories: ["Sandbox", "Flash Classics"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 739,
    title: "Sandboxels",
    image: COVERS + "sandboxels.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/sandboxels/",
    categories: ["Sandbox"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 740,
    title: "Short Life 2",
    image: COVERS + "short-life-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/short-life-2/",
    categories: ["Funny & Weird", "Platformer"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 743,
    title: "Slope",
    image: COVERS + "slope.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/slope/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 744,
    title: "Super Mario 63",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/super-mario-63.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/sm63/",
    categories: ["Mario & Sonic", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 746,
    title: "Snow Rider 3D",
    image: COVERS + "snow-rider-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/rider/",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 750,
    title: "Sonic the Hedgehog",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sonic-the-hedgehog.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/sonic/",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2024-12-13"
  },
  {
    id: 751,
    title: "Space Invaders",
    image: COVERS + "space-invaders.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/spaceinvaders/",
    categories: ["Shooter", "Arcade"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 755,
    title: "Stack Bump 3D",
    image: COVERS + "stack-bump-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/stack-bump-3d/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 756,
    title: "Stealing the Diamond",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/stealing-the-diamond.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/stealingthediamond/",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 757,
    title: "Stickman Dismount",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/stickman-dismount.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/stickman-dismount/",
    categories: ["Funny & Weird", "Racing & Driving"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 758,
    title: "Stickman Hook",
    image: COVERS + "stickman-hook.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/stickman-hook/",
    categories: ["Skill & Reflex", "Arcade"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 760,
    title: "Subway Surfers",
    image: COVERS + "subway-surfers.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/subway/",
    categories: ["Skill & Reflex", "Action"],
    isNew: false,
    added: "2025-03-09"
  },
  {
    id: 762,
    title: "Super Mario 64",
    image: COVERS + "super-mario-64.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sm64.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2025-04-02"
  },
  {
    id: 767,
    title: "Super Mario Flash",
    image: COVERS + "super-mario-flash.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/supermarioflash/",
    categories: ["Mario & Sonic", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 768,
    title: "Super Mario Flash 2",
    image: COVERS + "super-mario-flash-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/supermarioflash2/",
    categories: ["Mario & Sonic", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 769,
    title: "Super Mario Maker",
    image: COVERS + "super-mario-maker.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/super-mario-maker-online/",
    categories: ["Mario & Sonic", "Platformer", "Sandbox"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 770,
    title: "Super Meat Boy",
    image: COVERS + "super-meat-boy.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/supermeatboy/",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 771,
    title: "Super Puffer Fish 3D",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/super-puffer-fish-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/super-puffer-fish-3d/",
    categories: ["Arcade"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 774,
    title: "Tetris",
    image: COVERS + "tetris.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/tetris/",
    categories: ["Puzzle", "Arcade"],
    isHidden: true,
    isNew: false
  },
  {
    id: 775,
    title: "The Backrooms",
    image: COVERS + "the-backrooms.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/backrooms/",
    categories: ["Horror"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 776,
    title: "The Final Earth",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/the-final-earth.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/the-final-earth/",
    categories: ["Strategy", "Simulation"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 777,
    title: "The Final Earth 2",
    image: COVERS + "the-final-earth-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/the-final-earth-2/",
    categories: ["Strategy", "Simulation"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 778,
    title: "The Impossible Game",
    image: COVERS + "the-impossible-game.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/theimpossiblegame/",
    categories: ["Skill & Reflex", "Rhythm & Music"],
    isNew: false,
    added: "2025-04-19"
  },
  {
    id: 779,
    title: "The Impossible Quiz",
    image: COVERS + "the-impossible-quiz.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/the-impossible-quiz/",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 780,
    title: "The Impossible Quiz 2",
    image: COVERS + "the-impossible-quiz-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/the-impossible-quiz-2/",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 782,
    title: "There Is No Game",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/there-is-no-game.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/there-is-no-game/",
    categories: ["Puzzle", "Funny & Weird"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 783,
    title: "This Is The Only Level",
    image: COVERS + "this-is-the-only-level.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/thisistheonlylevel/",
    categories: ["Platformer", "Puzzle", "Flash Classics"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 785,
    title: "Twinshot",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/twinshot.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/twinshot/",
    categories: ["Platformer", "Shooter"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 786,
    title: "Twinshot 2",
    image: COVERS + "twinshot-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/twinshot2/",
    categories: ["Platformer", "Shooter"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 787,
    title: "Ultimate Flash Sonic",
    image: COVERS + "ultimate-flash-sonic.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/ultimateflashsonic/",
    categories: ["Mario & Sonic", "Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 788,
    title: "Unfair Mario",
    image: COVERS + "unfair-mario.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/whatver/unfairmario/",
    categories: ["Mario & Sonic", "Platformer", "Funny & Weird"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 789,
    title: "Vex",
    image: COVERS + "vex.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 790,
    title: "Vex 2",
    image: COVERS + "vex-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex2/",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 791,
    title: "Vex 3",
    image: COVERS + "vex-3.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex3/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 792,
    title: "Vex 4",
    image: COVERS + "vex-4.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex4/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 793,
    title: "Vex 5",
    image: COVERS + "vex-5.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex5/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 794,
    title: "Vex 6",
    image: COVERS + "vex-6.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex6/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 795,
    title: "Vex 7",
    image: COVERS + "vex-7.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/vex7/",
    categories: ["Platformer"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 796,
    title: "Wolf 3D",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/wolf-3d.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/wolf3d/",
    categories: ["Shooter", "Console Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 797,
    title: "World's Hardest Game",
    image: COVERS + "worlds-hardest-game.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/worlds-hardest-game/",
    categories: ["Skill & Reflex", "Flash Classics"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 798,
    title: "World's Hardest Game 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/worlds-hardest-game-2.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/worlds-hardest-game-2/",
    categories: ["Skill & Reflex", "Flash Classics"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 799,
    title: "xx142-b2.exe",
    image: COVERS + "xx142-b2-exe.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/xx142-b2exe/",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-14"
  },
  {
    id: 800,
    title: "Zombocalypse",
    image: COVERS + "zombocalypse.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/livediesmos/zombocalypse/",
    categories: ["Shooter", "Action", "Flash Classics"],
    isNew: false,
    added: "2025-04-16"
  },
  {
    id: 801,
    title: "Zombotron",
    image: COVERS + "zombotron.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/zombotron/",
    categories: ["Platformer", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 802,
    title: "Zombotron 2",
    image: COVERS + "zombotron-2.jpg",
    url: "https://chicken.parmacitieschools.org/whatver/zombotron2/",
    categories: ["Platformer", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 803,
    title: "FNF: Heartbreak Havoc: VS. Sky Redux",
    image: COVERS + "fnf-heartbreak-havoc-vs-sky-redux.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnf/redux/",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-01-04"
  },
  {
    id: 804,
    title: "1v1.LOL",
    image: COVERS + "1v1-lol.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/1v1lol.html",
    categories: ["Shooter", "Multiplayer & .io"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 805,
    title: "Cave Story",
    image: COVERS + "cave-story.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/cavestory.html",
    categories: ["Platformer", "RPG & Adventure"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 806,
    title: "Peggle",
    image: COVERS + "peggle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/Peggle.html",
    categories: ["Arcade", "Puzzle"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 807,
    title: "Cooking Mama 2",
    image: COVERS + "cooking-mama-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/cookingmama2.html",
    categories: ["Cooking", "Console Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 808,
    title: "Cooking Mama 3",
    image: COVERS + "cooking-mama-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/cookingmama3.html",
    categories: ["Cooking", "Console Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 809,
    title: "Crazy Cattle 3D",
    image: COVERS + "crazy-cattle-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/crazycattle3d.html",
    categories: ["Racing & Driving", "Funny & Weird"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 810,
    title: "Dan the Man",
    image: COVERS + "dan-the-man.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dan-the-man.html",
    categories: ["Action", "Fighting"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 812,
    title: "Duck Life 8",
    image: COVERS + "duck-life-8.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/ducklife8.html",
    categories: ["Simulation", "Sports"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 813,
    title: "Endroll",
    image: COVERS + "endroll.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/endroll.html",
    categories: ["RPG & Adventure", "Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 815,
    title: "Fancy Pants Adventure 4 Part 1",
    image: COVERS + "fancy-pants-adventure-4-part-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fancypants4p1.html",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 816,
    title: "Fancy Pants Adventure 4 Part 2",
    image: COVERS + "fancy-pants-adventure-4-part-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fancypants4p2.html",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 817,
    title: "Get Yoked",
    image: COVERS + "get-yoked.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/getyoked.html",
    categories: ["Simulation", "Funny & Weird"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 820,
    title: "Gorilla Tag",
    image: COVERS + "gorilla-tag.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gtag.html",
    categories: ["Multiplayer & .io", "Action"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 821,
    title: "Milk Inside a Bag of Milk inside a Bag of Milk",
    image: COVERS + "milk-inside-a-bag-of-milk-inside-a-bag-of-milk.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/milkinside.html",
    categories: ["Story & Visual Novel", "Horror"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 822,
    title: "Celeste",
    image: COVERS + "celeste.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/celeste.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2025-05-01"
  },
  {
    id: 823,
    title: "Mindwave",
    image: COVERS + "mindwave.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mindwave.html",
    categories: ["Story & Visual Novel", "Funny & Weird"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 825,
    title: "OneShot",
    image: COVERS + "oneshot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/oneshot.html",
    categories: ["RPG & Adventure", "Story & Visual Novel", "Puzzle"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 826,
    title: "Papa's Pastaria",
    image: COVERS + "papas-pastaria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/papaspastaria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 827,
    title: "Pico's School",
    image: COVERS + "picos-school.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/picoschool.html",
    categories: ["Action", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 828,
    title: "Madness Combat: Project Nexus",
    image: COVERS + "madness-combat-project-nexus.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/projectnexus.html",
    categories: ["Action", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 829,
    title: "Plants vs. Zombies 2",
    image: COVERS + "plants-vs-zombies-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/pvz2.html",
    categories: ["Tower Defense", "Strategy"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 831,
    title: "Steal Brainrot Online",
    image: COVERS + "steal-brainrot-online.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/stealbrainrot.html",
    categories: ["Multiplayer & .io", "Sandbox"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 834,
    title: "We Become What We Behold",
    image: COVERS + "we-become-what-we-behold.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/behold.html",
    categories: ["Story & Visual Novel", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 837,
    title: "Slow Roads",
    image: COVERS + "slow-roads.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/slowroads.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-01-27"
  },
  {
    id: 838,
    title: "Phoenix Wright: Ace Attorney",
    image: COVERS + "phoenix-wright-ace-attorney.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/aceattorney.html",
    categories: ["Story & Visual Novel", "Puzzle", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 839,
    title: "Phoenix Wright: Justice for All",
    image: COVERS + "phoenix-wright-justice-for-all.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/phoenixjusticeforall.html",
    categories: ["Story & Visual Novel", "Puzzle", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 840,
    title: "Phoenix Wright: Trials and Tribulations",
    image: COVERS + "phoenix-wright-trials-and-tribulations.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/phoenixtrials.html",
    categories: ["Story & Visual Novel", "Puzzle", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 841,
    title: "Mario & Luigi: Partners in Time",
    image: COVERS + "mario-and-luigi-partners-in-time.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/partnersintime.html",
    categories: ["Mario & Sonic", "RPG & Adventure", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 842,
    title: "Mario & Luigi: Bowser's Inside Story",
    image: COVERS + "mario-and-luigi-bowsers-inside-story.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/insidestory.html",
    categories: ["Mario & Sonic", "RPG & Adventure", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 843,
    title: "Super Mario Bros.",
    image: COVERS + "super-mario-bros.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermariobros.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 844,
    title: "Super Mario Bros. 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/super-mario-bros-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermariobros2.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 845,
    title: "Super Mario Bros. 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/super-mario-bros-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermariobros3.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 846,
    title: "Scooby-Doo! Mystery Mayhem",
    image: COVERS + "scooby-doo-mystery-mayhem.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/scoobydoogba.html",
    categories: ["Cartoons & TV", "Action", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 847,
    title: "The SpongeBob SquarePants Movie",
    image: COVERS + "the-spongebob-squarepants-movie.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sbmoviegba.html",
    categories: ["Cartoons & TV", "Action", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 848,
    title: "Subway Surfers Berlin",
    image: COVERS + "subway-surfers-berlin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/subwaysurfersberlin.html",
    categories: ["Skill & Reflex", "Action"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 849,
    title: "Subway Surfers London",
    image: COVERS + "subway-surfers-london.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/subwaysurferslondon.html",
    categories: ["Skill & Reflex", "Action"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 850,
    title: "Subway Surfers Mexico",
    image: COVERS + "subway-surfers-mexico.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/subwaysurfersmexico.html",
    categories: ["Skill & Reflex", "Action"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 851,
    title: "Subway Surfers Beijing",
    image: COVERS + "subway-surfers-beijing.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/subwaysurfersbeijing.html",
    categories: ["Skill & Reflex", "Action"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 852,
    title: "Super Mario All-Stars",
    image: COVERS + "super-mario-all-stars.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermarioallstars.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 853,
    title: "Super Mario RPG",
    image: COVERS + "super-mario-rpg.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermariorpg.html",
    categories: ["Mario & Sonic", "RPG & Adventure", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 854,
    title: "Sonic Mega Mix",
    image: COVERS + "sonic-mega-mix.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicmegamix.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 855,
    title: "Sonic Classic Heroes",
    image: COVERS + "sonic-classic-heroes.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicclassicheroes.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 856,
    title: "Sonic Spinball",
    image: COVERS + "sonic-spinball.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicspinball.html",
    categories: ["Mario & Sonic", "Arcade", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 857,
    title: "Super Punch-Out!!",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/super-punch-out.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/superpunchout.html",
    categories: ["Fighting", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 858,
    title: "Big Ice Tower Tiny Square",
    image: COVERS + "big-ice-tower-tiny-square.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bigicetowertinysquare.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 859,
    title: "Big Neon Tower Tiny Square",
    image: COVERS + "big-neon-tower-tiny-square.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bigneontowertinysquare.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 860,
    title: "Big Tower Tiny Square 2",
    image: COVERS + "big-tower-tiny-square-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/big-tower-tiny-square-2.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 861,
    title: "FIFA 10",
    image: COVERS + "fifa-10.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fifa10.html",
    categories: ["Sports", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 862,
    title: "FIFA 11",
    image: COVERS + "fifa-11.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fifa11.html",
    categories: ["Sports", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 863,
    title: "Big City Battle",
    image: COVERS + "big-city-battle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bigcitybattle.html",
    categories: ["Tower Defense", "Action"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 865,
    title: "Puyo Pop Fever",
    image: COVERS + "puyo-pop-fever.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/puyopuyofever.html",
    categories: ["Puzzle", "Console Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 867,
    title: "Sprunki",
    image: COVERS + "sprunki.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sprunki.html",
    categories: ["Rhythm & Music", "Sandbox"],
    isNew: false,
    added: "2025-01-02"
  },
  {
    id: 870,
    title: "Whack the Creeps",
    image: COVERS + "whack-the-creeps.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/whackthecreeps.html",
    categories: ["Funny & Weird", "Action", "Flash Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 871,
    title: "Whack Your Boss",
    image: COVERS + "whack-your-boss.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/whackyourboss.html",
    categories: ["Funny & Weird", "Action", "Flash Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 872,
    title: "Whack Your Computer",
    image: COVERS + "whack-your-computer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/whackyourcomputer.html",
    categories: ["Funny & Weird", "Action", "Flash Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 873,
    title: "Whack Your Ex",
    image: COVERS + "whack-your-ex.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/whackyourex.html",
    categories: ["Funny & Weird", "Action", "Flash Classics"],
    isNew: false,
    added: "2026-01-29"
  },
  {
    id: 874,
    title: "Housebroken Hero",
    image: COVERS + "housebroken-hero.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/housebrokenhero.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-01-30"
  },
  {
    id: 875,
    title: "Animal Crossing: Wild World",
    image: COVERS + "animal-crossing-wild-world.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/animalcrossingwildworld.html",
    categories: ["Simulation", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 877,
    title: "The Amazing World of Gumball: Blindfooled",
    image: COVERS + "the-amazing-world-of-gumball-blindfooled.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/blindfooled.html",
    categories: ["Cartoons & TV", "Arcade"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 878,
    title: "SpongeBob SquarePants: Boo or Boom",
    image: COVERS + "spongebob-squarepants-boo-or-boom.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/booorboom.html",
    categories: ["Cartoons & TV", "Board, Card & Word"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 880,
    title: "Capybara Clicker",
    image: COVERS + "capybara-clicker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/capybaraclicker.html",
    categories: ["Idle & Clicker", "Funny & Weird"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 882,
    title: "SpongeBob SquarePants: Delivery Dilemma",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/spongebob-squarepants-delivery-dilemma.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/deliverydilemma.html",
    categories: ["Cartoons & TV", "Racing & Driving"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 884,
    title: "Donkey Kong Country",
    image: COVERS + "donkey-kong-country.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/donkeykongcountry.html",
    categories: ["Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 887,
    title: "Grand Action Simulator: New York",
    image: COVERS + "grand-action-simulator-new-york.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/grandactionsimulatorny.html",
    categories: ["Sandbox", "Racing & Driving"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 888,
    title: "GTA: Vice City",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/gta-vice-city.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gtavicecity.html",
    categories: ["Sandbox", "Racing & Driving", "Action"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 889,
    title: "Half-Life",
    image: COVERS + "half-life.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/halflife.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 890,
    title: "Nickelodeon: Hardest Game Ever",
    image: COVERS + "nickelodeon-hardest-game-ever.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/hardestgameever.html",
    categories: ["Cartoons & TV", "Skill & Reflex", "Funny & Weird"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 893,
    title: "Look Outside",
    image: COVERS + "look-outside.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/lookoutside.html",
    categories: ["Horror", "RPG & Adventure"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 894,
    title: "Mario Kart DS",
    image: COVERS + "mario-kart-ds.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mariokartds.html",
    categories: ["Racing & Driving", "Mario & Sonic", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 895,
    title: "Mario Party DS",
    image: COVERS + "mario-party-ds.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mariopartyds.html",
    categories: ["Mario & Sonic", "2 Player", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 896,
    title: "Nintendogs: Labrador & Friends",
    image: COVERS + "nintendogs-labrador-and-friends.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/nintendogslab.html",
    categories: ["Simulation", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 897,
    title: "Pizza Tower: Scoutdigo",
    image: COVERS + "pizza-tower-scoutdigo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/pizzatowerscoutdigo.html",
    categories: ["Platformer", "Action", "Funny & Weird"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 898,
    title: "SpongeBob SquarePants: Pyramid Peril",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/spongebob-squarepants-pyramid-peril.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/pyramidperil.html",
    categories: ["Cartoons & TV", "Platformer"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 899,
    title: "Sandtris",
    image: COVERS + "sandtris.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sandtris.html",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 900,
    title: "SpongeBob SquarePants: Sea Monster Smoosh",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/spongebob-squarepants-sea-monster-smoosh.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/seamonstersmoosh.html",
    categories: ["Cartoons & TV", "Arcade"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 902,
    title: "Sonic CD",
    image: COVERS + "sonic-cd.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/soniccd.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 903,
    title: "Sonic Colors",
    image: COVERS + "sonic-colors.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/soniccolors.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 904,
    title: "Sonic.exe",
    image: COVERS + "sonic-exe.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicexe.html",
    categories: ["Horror", "Mario & Sonic"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 905,
    title: "Sonic Mania",
    image: COVERS + "sonic-mania.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicmania.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 906,
    title: "Sonic Rush",
    image: COVERS + "sonic-rush.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicrush.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 907,
    title: "Super Mario World",
    image: COVERS + "super-mario-world.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermarioworld.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2025-04-21"
  },
  {
    id: 908,
    title: "Super Mario World 2",
    image: COVERS + "super-mario-world-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermarioworld2.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 909,
    title: "Super Princess Peach",
    image: COVERS + "super-princess-peach.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/superprincesspeach.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 910,
    title: "Traffic Rider",
    image: COVERS + "traffic-rider.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/traffic-rider.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 911,
    title: "FNF: Sonic Dash And Spin",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-sonic-dash-and-spin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/sonicdashandspin.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-02"
  },
  {
    id: 912,
    title: "FNF: CN Lost Episodes",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-cn-lost-episodes-912.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/cnlost.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2025-08-23"
  },
  {
    id: 913,
    title: "Choose Your Weapon",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/choose-your-weapon-913.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/whatver/chooseyourweapon.html",
    categories: ["Shooter", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 914,
    title: "Choose Your Weapon 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/choose-your-weapon-2-914.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/whatver/chooseyourweapon2.html",
    categories: ["Shooter", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 915,
    title: "Choose Your Weapon 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/choose-your-weapon-3-915.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/whatver/chooseyourweapon3.html",
    categories: ["Shooter", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 916,
    title: "FNF: VS. Jeffy",
    image: COVERS + "fnf-vs-jeffy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/jeffy.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-26"
  },
  {
    id: 917,
    title: "Wheely",
    image: COVERS + "wheely.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 918,
    title: "Wheely 2",
    image: COVERS + "wheely-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely2.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 919,
    title: "Wheely 3",
    image: COVERS + "wheely-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely3.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 920,
    title: "Wheely 4",
    image: COVERS + "wheely-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely4.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 921,
    title: "Wheely 5",
    image: COVERS + "wheely-5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely5.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 922,
    title: "Wheely 6",
    image: COVERS + "wheely-6.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely6.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 923,
    title: "Wheely 7",
    image: COVERS + "wheely-7.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely7.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 924,
    title: "Wheely 8",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/wheely-8.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wheely8.html",
    categories: ["Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 925,
    title: "Sonic Revert",
    image: COVERS + "sonic-revert.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicrevert.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 926,
    title: "Drive Mad",
    image: COVERS + "drive-mad.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/drivemad.html",
    categories: ["Racing & Driving", "Puzzle"],
    isHidden: true,
    isNew: false
  },
  {
    id: 927,
    title: "Papers.io Mania",
    image: COVERS + "papers-io-mania.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/paperiomania.html",
    categories: ["Multiplayer & .io", "Arcade"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 928,
    title: "Granny",
    image: COVERS + "granny.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/granny.html",
    categories: ["Horror"],
    isHidden: true,
    isNew: false
  },
  {
    id: 929,
    title: "FNAF",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnaf.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/FNAF.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 930,
    title: "FNAF 2",
    image: COVERS + "fnaf-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/FNAF2.html",
    categories: ["Horror"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 931,
    title: "FNAF 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnaf-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/FNAF3.html",
    categories: ["Horror"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 932,
    title: "FNAF 4",
    image: COVERS + "fnaf-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/FNAF4.html",
    categories: ["Horror"],
    isNew: false,
    added: "2025-04-11"
  },
  {
    id: 933,
    title: "PaRappa the Rapper",
    image: COVERS + "parappa-the-rapper.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/parappatherapper.html",
    categories: ["Rhythm & Music", "Console Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 934,
    title: "Omega Nugget Clicker",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/omega-nugget-clicker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/omeganuggetclicker.html",
    categories: ["Idle & Clicker", "Funny & Weird"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 935,
    title: "Room Clicker",
    image: COVERS + "room-clicker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/roomclicker.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 936,
    title: "Minecraft: Pocket Edition 0.6.1",
    image: COVERS + "minecraft-pocket-edition-0-6-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mcpe.html",
    categories: ["Sandbox", "Action"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 937,
    title: "FNF: CITYFUNK",
    image: COVERS + "fnf-cityfunk.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/cityfunk.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-01-30"
  },
  {
    id: 938,
    title: "FNF: Jeffy's Infinite Irida",
    image: COVERS + "fnf-jeffys-infinite-irida.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfirida.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-24"
  },
  {
    id: 939,
    title: "Antonblast",
    image: COVERS + "antonblast.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/antonblast.html",
    categories: ["Platformer", "Action"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 940,
    title: "Jumbo Mario",
    image: COVERS + "jumbo-mario.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/jumbomario.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 941,
    title: "Needy Streamer Overload",
    image: COVERS + "needy-streamer-overload.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/needystreameroverload.html",
    categories: ["Story & Visual Novel", "Simulation"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 942,
    title: "Bart Blast",
    image: COVERS + "bart-blast.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bartblast.html",
    categories: ["Cartoons & TV", "Funny & Weird"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 943,
    title: "Kirby ~ Soft and Wet",
    image: COVERS + "kirby-soft-and-wet.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/kirbysoftandwet.html",
    categories: ["Platformer", "Console Classics"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 944,
    title: "Tetris",
    image: COVERS + "tetris-944.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/tetris.html",
    categories: ["Puzzle", "Arcade"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 945,
    title: "Five Nights at Epstein's",
    image: COVERS + "five-nights-at-epsteins.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fivenightsatepsteins.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 947,
    title: "FNF: VS. Rewrite: Round 2",
    image: COVERS + "fnf-vs-rewrite-round-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/rewriteround2.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 948,
    title: "In Stars and Time",
    image: COVERS + "in-stars-and-time.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/instarsandtime.html",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 949,
    title: "FNF: VS. Impostor (2025): UPDOG",
    image: COVERS + "fnf-vs-impostor-2025-updog.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/updog.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-02"
  },
  {
    id: 950,
    title: "FNF: VS. Mouse: Rookies Edition (Disk 1)",
    image: COVERS + "fnf-vs-mouse-rookies-edition-disk-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mouse-rookies.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-02"
  },
  {
    id: 951,
    title: "FNF: Anemaniac: Bendy vs. Ollie",
    image: COVERS + "fnf-anemaniac-bendy-vs-ollie.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/anemaniac.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-02"
  },
  {
    id: 952,
    title: "FNF: Sky: REBORN",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-sky-reborn-v-slice.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/2026uploads/skyreborn.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-02-03"
  },
  {
    id: 953,
    title: "FNF: Funkin' on the Heights!",
    image: COVERS + "fnf-funkin-on-the-heights.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/funkinheights.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isHidden: true,
    isNew: false
  },
  {
    id: 954,
    title: "FNF: DOCAD: 2-shot Demo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-docad-2-shot-demo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/docad.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-02-02"
  },
  {
    id: 955,
    title: "FNF: Annoying Orange: The Amazing Grace V2",
    image: COVERS + "fnf-annoying-orange-the-amazing-grace-v2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/rottensmoothie.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-02-03"
  },
  {
    id: 956,
    title: "Awesome Calculator",
    image: COVERS + "awesome-calculator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/awesomecalculator.html",
    categories: ["Simulation", "Funny & Weird"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 958,
    title: "Crazy Chicken 3D",
    image: COVERS + "crazy-chicken-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/crazychicken3d.html",
    categories: ["Racing & Driving", "Funny & Weird"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 959,
    title: "Crazy Kitty 3D",
    image: COVERS + "crazy-kitty-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/crazykitty3d.html",
    categories: ["Racing & Driving", "Funny & Weird"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 960,
    title: "Getting Over It with Bennett Foddy",
    image: COVERS + "getting-over-it-with-bennett-foddy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gettingoverit.html",
    categories: ["Skill & Reflex", "Funny & Weird"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 961,
    title: "Hotline Miami",
    image: COVERS + "hotline-miami.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/hotlinemiami.html",
    categories: ["Action", "Shooter"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 962,
    title: "Minecraft 1.5.2",
    image: COVERS + "minecraft-1-5-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mc152.html",
    categories: ["Sandbox", "Action"],
    isHidden: true,
    isNew: false
  },
  {
    id: 963,
    title: "Minecraft Alpha 1.2.6",
    image: COVERS + "minecraft-alpha-1-2-6.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mcalpha126.html",
    categories: ["Sandbox", "Action"],
    isHidden: true,
    isNew: false
  },
  {
    id: 964,
    title: "Minecraft Beta 1.3",
    image: COVERS + "minecraft-beta-1-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/mcbeta13.html",
    categories: ["Sandbox", "Action"],
    isHidden: true,
    isNew: false
  },
  {
    id: 966,
    title: "Tomb of the Mask",
    image: COVERS + "tomb-of-the-mask.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/tombofthemask.html",
    categories: ["Arcade", "Skill & Reflex"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 967,
    title: "Toss the Turtle",
    image: COVERS + "toss-the-turtle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/tosstheturtle.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 969,
    title: "Undertale: Last Breath",
    image: COVERS + "undertale-last-breath.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/undertalelastbreath.html",
    categories: ["RPG & Adventure", "Fighting"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 970,
    title: "Balatro",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/balatro.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/balatro.html",
    categories: ["Board, Card & Word"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 971,
    title: "A Random Bee Swarm Simulator Knockoff",
    image: COVERS + "a-random-bee-swarm-simulator-knockoff.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bee.html",
    categories: ["Idle & Clicker", "Simulation"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 972,
    title: "Baseball Bros",
    image: COVERS + "baseball-bros.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/baseballbros.html",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 974,
    title: "Bloons 2",
    image: COVERS + "bloons-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloons2.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 975,
    title: "Bloons Tower Defense 3",
    image: COVERS + "bloons-tower-defense-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonsTD3.html",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 976,
    title: "Bloons Tower Defense 4",
    image: COVERS + "bloons-tower-defense-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonsTD4.html",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 977,
    title: "Bloons Tower Defense 5",
    image: COVERS + "bloons-tower-defense-5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonsTD5.html",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 978,
    title: "Bloons Player Pack 1",
    image: COVERS + "bloons-player-pack-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonspp1.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 979,
    title: "Bloons Player Pack 2",
    image: COVERS + "bloons-player-pack-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonspp2.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 980,
    title: "Bloons Player Pack 3",
    image: COVERS + "bloons-player-pack-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonspp3.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 981,
    title: "Bloons Player Pack 4",
    image: COVERS + "bloons-player-pack-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonspp4.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 982,
    title: "Bloons Player Pack 5",
    image: COVERS + "bloons-player-pack-5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonspp5.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 983,
    title: "Bowmasters",
    image: COVERS + "bowmasters.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bowmasters.html",
    categories: ["Shooter", "2 Player"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 984,
    title: "Candy Crush",
    image: COVERS + "candy-crush.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/candycrush.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 985,
    title: "Drift Cup Racing",
    image: COVERS + "drift-cup-racing.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/driftcupracing.html",
    categories: ["Racing & Driving", "Simulation"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 986,
    title: "Jacksmith",
    image: COVERS + "jacksmith.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/jacksmith.html",
    categories: ["Simulation", "Cooking"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 987,
    title: "Jungle Bubble",
    image: COVERS + "jungle-bubble.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/junglebubble.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 988,
    title: "Memo Matcher",
    image: COVERS + "memo-matcher.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/memomatcher.html",
    categories: ["Puzzle", "Board, Card & Word"],
    isNew: false,
    added: "2026-03-03"
  },
  {
    id: 989,
    title: "Papa's Bakeria",
    image: COVERS + "papas-bakeria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/papasbakeria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 990,
    title: "Papa's Cheeseria",
    image: COVERS + "papas-cheeseria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/papascheeseria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 991,
    title: "Papa's Donuteria",
    image: COVERS + "papas-donuteria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/papasdonuteria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 992,
    title: "Papa's Scooperia",
    image: COVERS + "papas-scooperia.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/papasscooperia.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-03-02"
  },
  {
    id: 993,
    title: "Papa's Taco Mia",
    image: COVERS + "papas-taco-mia.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/papastacomia.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 994,
    title: "Potatoman Seeks the Troof",
    image: COVERS + "potatoman-seeks-the-troof.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/potatomanseeksthetroof.html",
    categories: ["Platformer", "Funny & Weird"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 995,
    title: "Riddle School",
    image: COVERS + "riddle-school.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddleschool.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 996,
    title: "Riddle School 2",
    image: COVERS + "riddle-school-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddleschool2.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 997,
    title: "Riddle School 3",
    image: COVERS + "riddle-school-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddleschool3.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 998,
    title: "Riddle School 4",
    image: COVERS + "riddle-school-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddleschool4.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 999,
    title: "Riddle School 5",
    image: COVERS + "riddle-school-5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddleschool5.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1000,
    title: "Riddle Transfer",
    image: COVERS + "riddle-transfer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddletransfer.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1001,
    title: "Riddle Transfer 2",
    image: COVERS + "riddle-transfer-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/riddletransfer2.html",
    categories: ["Puzzle", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1002,
    title: "Solar Smash",
    image: COVERS + "solar-smash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/solarsmash.html",
    categories: ["Sandbox", "Simulation"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1003,
    title: "Awesome Tanks",
    image: COVERS + "awesome-tanks.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/awesometanks.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1004,
    title: "Awesome Tanks 2",
    image: COVERS + "awesome-tanks-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/awesometanks2.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1005,
    title: "Among Rampage",
    image: COVERS + "among-rampage.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/amongrampage.html",
    categories: ["Shooter", "Platformer"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1006,
    title: "Doom",
    image: COVERS + "doom.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/doom.html",
    categories: ["Shooter", "Console Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1007,
    title: "Doom II",
    image: COVERS + "doom-ii.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/doom2.html",
    categories: ["Shooter", "Console Classics"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1008,
    title: "Doom III",
    image: COVERS + "doom-iii.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/doom3.html",
    categories: ["Shooter", "Horror"],
    isHidden: true,
    isNew: false
  },
  {
    id: 1009,
    title: "Dumb Ways to Die",
    image: COVERS + "dumb-ways-to-die.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dumb-ways-to-die.html",
    categories: ["Funny & Weird", "Skill & Reflex"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1010,
    title: "Fallout",
    image: COVERS + "fallout.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fallout.html",
    categories: ["RPG & Adventure", "Shooter"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1012,
    title: "Kindergarten 2",
    image: COVERS + "kindergarten-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/kindergarten2.html",
    categories: ["Story & Visual Novel", "Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1013,
    title: "Kindergarten 3",
    image: COVERS + "kindergarten-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/kindergarten3.html",
    categories: ["Story & Visual Novel", "Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1014,
    title: "OFF",
    image: COVERS + "off.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/off.html",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1015,
    title: "Touhou Mother",
    image: COVERS + "touhou-mother.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/touhoumother.html",
    categories: ["RPG & Adventure", "Shooter"],
    isHidden: true,
    isNew: false
  },
  {
    id: 1016,
    title: "Trivia Crack",
    image: COVERS + "trivia-crack.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/triviacrack.html",
    categories: ["Board, Card & Word"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1017,
    title: "Gacha Life",
    image: COVERS + "gacha-life.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gachalife.html",
    categories: ["Simulation", "Story & Visual Novel"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1018,
    title: "Gachaverse",
    image: COVERS + "gachaverse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gachaverse.html",
    categories: ["Simulation", "Story & Visual Novel"],
    isNew: false,
    added: "2026-03-05"
  },
  {
    id: 1019,
    title: "FNF: VS. Forsaken: DEMO",
    image: COVERS + "fnf-vs-forsaken-demo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/forsaken.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-03-04"
  },
  {
    id: 1020,
    title: "FNF: Throwback",
    image: COVERS + "fnf-throwback.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/throwback.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-03-05"
  },
  {
    id: 1021,
    title: "Ace Attorney Investigations",
    image: COVERS + "ace-attorney-investigations.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/aceattorneyinvestigations.html",
    categories: ["Story & Visual Novel", "Puzzle", "Console Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1022,
    title: "Bloons Insanity Pack",
    image: COVERS + "bloons-insanity-pack.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/bloonsinsanitypack.html",
    categories: ["Arcade", "Flash Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1023,
    title: "Dad 'n Me",
    image: COVERS + "dad-n-me.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/dadnme.html",
    categories: ["Action", "Fighting", "Flash Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1024,
    title: "Gravity Duck",
    image: COVERS + "gravity-duck.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gravityduck.html",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1025,
    title: "Gravity Duck 2",
    image: COVERS + "gravity-duck-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gravityduck2.html",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1026,
    title: "Halloween Jam",
    image: COVERS + "halloween-jam.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/halloweenjam.html",
    categories: ["Arcade", "Funny & Weird"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1027,
    title: "NG's Finest",
    image: COVERS + "ngs-finest.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/ngsfinest.html",
    categories: ["Fighting", "Action"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1028,
    title: "Nyan Cat Lost in Space",
    image: COVERS + "nyan-cat-lost-in-space.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/nyancatlostinspace.html",
    categories: ["Arcade", "Funny & Weird"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1029,
    title: "Patapon Beat Camp",
    image: COVERS + "patapon-beat-camp.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/pataponbeatcamp.html",
    categories: ["Rhythm & Music", "Console Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1030,
    title: "Pet Zombie",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/pet-zombie.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/petzombie.html",
    categories: ["Simulation", "Idle & Clicker", "Flash Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1031,
    title: "Pico's School: Love Conquers All",
    image: COVERS + "picos-school-love-conquers-all.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/picosschoolloveconquersall.html",
    categories: ["Action", "Shooter", "Flash Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1032,
    title: "Pocket Emo",
    image: COVERS + "pocket-emo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/pocketemo.html",
    categories: ["Simulation", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1034,
    title: "Stick Figure Badminton 2",
    image: COVERS + "stick-figure-badminton-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/stickfigurebadminton2.html",
    categories: ["Sports", "2 Player", "Flash Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 1035,
    title: "Stick Figure Badminton 3",
    image: COVERS + "stick-figure-badminton-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/stickfigurebadminton3.html",
    categories: ["Sports", "2 Player", "Flash Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1036,
    title: "Strike Force Kitty",
    image: COVERS + "strike-force-kitty.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/strikeforcekitty.html",
    categories: ["Action", "Strategy"],
    isNew: false,
    added: "2026-02-01"
  },
  {
    id: 1037,
    title: "Strike Force Kitty 2",
    image: COVERS + "strike-force-kitty-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/strikeforcekitty2.html",
    categories: ["Action", "Strategy"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1038,
    title: "Strike Force Kitty Last Stand",
    image: COVERS + "strike-force-kitty-last-stand.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/strikeforcekittylaststand.html",
    categories: ["Action", "Strategy"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1039,
    title: "Super Monkey Ball 1/2",
    image: COVERS + "super-monkey-ball-1-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/supermonkeyball12.html",
    categories: ["Arcade", "Skill & Reflex", "Console Classics"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1040,
    title: "SpongeBob SquarePants: Trail of the Snail",
    image: COVERS + "spongebob-squarepants-trail-of-the-snail.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/trailofthesnail.html",
    categories: ["Cartoons & TV", "Racing & Driving"],
    isNew: false,
    added: "2026-03-06"
  },
  {
    id: 1041,
    title: "Geometry Dash: Subzero",
    image: COVERS + "geometry-dash-subzero.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gdsubzero.html",
    categories: ["Platformer", "Skill & Reflex", "Rhythm & Music"],
    isHidden: true,
    isNew: false
  },
  {
    id: 1042,
    title: "Hill Climb Racing Lite",
    image: COVERS + "hill-climb-racing-lite.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/hillclimbracinglite.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-03-05"
  },
  {
    id: 1043,
    title: "Huggy Wuggy Pixel Nights",
    image: COVERS + "huggy-wuggy-pixel-nights.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/huggywuggypixelnights.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-03-05"
  },
  {
    id: 1044,
    title: "RocketGoal.io",
    image: COVERS + "rocketgoal-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/rocketgoalio.html",
    categories: ["Sports", "Racing & Driving", "Multiplayer & .io"],
    isNew: false,
    added: "2026-03-05"
  },
  {
    id: 1045,
    title: "Stick With It",
    image: COVERS + "stick-with-it.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/stickwithit.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-03-05"
  },
  {
    id: 1046,
    title: "Wolfenstein 3D",
    image: COVERS + "wolfenstein-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/wolfenstein.html",
    categories: ["Shooter", "Console Classics"],
    isHidden: true,
    isNew: false
  },
  {
    id: 1047,
    title: "A Random Clicker by Jalen",
    image: COVERS + "a-random-clicker-by-jalen.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/arandomclicker.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-03-26"
  },
  {
    id: 1048,
    title: "Sonic Mania Plus",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sonic-mania-plus.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/sonicmaniaplus.html",
    categories: ["Mario & Sonic", "Platformer", "Console Classics"],
    isNew: false,
    added: "2026-04-24"
  },
  {
    id: 1049,
    title: "FNF: Remnants",
    image: COVERS + "fnf-remnants.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfremnants.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-04-24"
  },
  {
    id: 1050,
    title: "Jelly Mario",
    image: COVERS + "jelly-mario.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/jellymario.html",
    categories: ["Mario & Sonic", "Platformer", "Funny & Weird"],
    isNew: false,
    added: "2026-04-24"
  },
  {
    id: 1053,
    title: "CaseOh's Education and Learning",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/caseohs-education-and-learning.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/baldicaseoh.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-04-24"
  },
  {
    id: 490,
    title: "FNF: Mistful Crimson Morning",
    image: COVERS + "fnf-mistful-crimson-morning.jpg",
    url: "player.html?game=https://chicken.parmacitieschools.org/fnfmods/MCM/",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2024-10-05"
  },
  {
    id: 1077,
    title: "OvO 2",
    image: COVERS + "ovo-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ovo-2.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1078,
    title: "OvO 3 Dimensions",
    image: COVERS + "ovo-3-dimensions.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ovo-3-dimensions.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1079,
    title: "Gladihoppers",
    image: COVERS + "gladihoppers.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/gladihoppers.html",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1080,
    title: "Ice Dodo",
    image: COVERS + "ice-dodo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ice-dodo.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1081,
    title: "Block Blast",
    image: COVERS + "block-blast.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/block-blast.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1082,
    title: "Attack Hole",
    image: COVERS + "attack-hole.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/attack-hole.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1083,
    title: "Bridge Race",
    image: COVERS + "bridge-race.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bridge-race.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1084,
    title: "Stacky Dash",
    image: COVERS + "stacky-dash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stacky-dash.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1085,
    title: "Tall Man Run",
    image: COVERS + "tall-man-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tall-man-run.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1086,
    title: "Turbo Stars",
    image: COVERS + "turbo-stars.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/turbo-stars.html",
    categories: ["Sports", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1087,
    title: "Mob Control HTML5",
    image: COVERS + "mob-control-html5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/mob-control-html5.html",
    categories: ["Strategy"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1088,
    title: "Pou",
    image: COVERS + "pou.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/pou.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1089,
    title: "Basket Battle",
    image: COVERS + "basket-battle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/basket-battle.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1090,
    title: "Amaze",
    image: COVERS + "amaze.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/amaze.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1091,
    title: "Basketball Frvr",
    image: COVERS + "basketball-frvr.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/basketball-frvr.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1092,
    title: "Bazooka Boy",
    image: COVERS + "bazooka-boy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bazooka-boy.html",
    categories: ["Action", "Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1093,
    title: "Bottle Jump 3D",
    image: COVERS + "bottle-jump-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bottle-jump-3d.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1094,
    title: "Color Match",
    image: COVERS + "color-match.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/color-match.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1095,
    title: "Dig Deep",
    image: COVERS + "dig-deep.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dig-deep.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1096,
    title: "Retro Bowl College",
    image: COVERS + "retro-bowl-college.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/retro-bowl-college.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1097,
    title: "Gobble",
    image: COVERS + "gobble.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/gobble.html",
    categories: ["Arcade"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1098,
    title: "Road of Fury",
    image: COVERS + "road-of-fury.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/road-of-fury.html",
    categories: ["Racing & Driving", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1099,
    title: "Driven Wild",
    image: COVERS + "driven-wild.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/driven-wild.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1100,
    title: "Ragdoll Hit",
    image: COVERS + "ragdoll-hit.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ragdoll-hit.html",
    categories: ["Fighting", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1101,
    title: "Vex 3 XMAS",
    image: COVERS + "vex-3-xmas.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/vex-3-xmas.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1102,
    title: "Vex 8",
    image: COVERS + "vex-8.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/vex-8.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1103,
    title: "Vex Challenges",
    image: COVERS + "vex-challenges.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/vex-challenges.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1104,
    title: "Vex X3M",
    image: COVERS + "vex-x3m.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/vex-x3m.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1105,
    title: "Vex X3M 2",
    image: COVERS + "vex-x3m-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/vex-x3m-2.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1106,
    title: "Achievement Unlocked 2",
    image: COVERS + "achievement-unlocked-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/achievement-unlocked-2.html",
    categories: ["Platformer", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1107,
    title: "Achievement Unlocked 3",
    image: COVERS + "achievement-unlocked-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/achievement-unlocked-3.html",
    categories: ["Platformer", "Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1108,
    title: "Boxing Random",
    image: COVERS + "boxing-random.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/boxing-random.html",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 1109,
    title: "Burrito Bison: Launcha Libre",
    image: COVERS + "burrito-bison-launcha-libre.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/burrito-bison-launcha-libre.html",
    categories: ["Action", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1110,
    title: "Cannon Basketball 2",
    image: COVERS + "cannon-basketball-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/cannon-basketball-2.html",
    categories: ["Sports", "Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1111,
    title: "Coreball",
    image: COVERS + "coreball.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/coreball.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1112,
    title: "Draw Climber",
    image: COVERS + "draw-climber.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/draw-climber.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1113,
    title: "Highway Racer 2",
    image: COVERS + "highway-racer-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/highway-racer-2.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1114,
    title: "Johnny Trigger",
    image: COVERS + "johnny-trigger.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/johnny-trigger.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1115,
    title: "Journey Downhill",
    image: COVERS + "journey-downhill.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/journey-downhill.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1116,
    title: "Moto X3M 3",
    image: COVERS + "moto-x3m-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/moto-x3m-3.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1117,
    title: "Moto X3M Spooky",
    image: COVERS + "moto-x3m-spooky.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/moto-x3m-spooky.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 1118,
    title: "Moto X3M Winter",
    image: COVERS + "moto-x3m-winter.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/moto-x3m-winter.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1119,
    title: "Ninja vs EvilCorp",
    image: COVERS + "ninja-vs-evilcorp.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ninja-vs-evilcorp.html",
    categories: ["Action", "Shooter"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1120,
    title: "Paper.io 2",
    image: COVERS + "paper-io-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/paper-io-2.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1121,
    title: "The World's Hardest Game 3",
    image: COVERS + "the-worlds-hardest-game-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/the-worlds-hardest-game-3.html",
    categories: ["Skill & Reflex", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1122,
    title: "The World's Hardest Game 4",
    image: COVERS + "the-worlds-hardest-game-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/the-worlds-hardest-game-4.html",
    categories: ["Skill & Reflex", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1123,
    title: "This Is The Only Level 2",
    image: COVERS + "this-is-the-only-level-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/this-is-the-only-level-2.html",
    categories: ["Platformer", "Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1124,
    title: "Tube Jumpers",
    image: COVERS + "tube-jumpers.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tube-jumpers.html",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1125,
    title: "8 Ball Pool",
    image: COVERS + "8-ball-pool.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/8-ball-pool.html",
    categories: ["Sports", "Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1126,
    title: "Offroad Mountain Bike",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/offroad-mountain-bike.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/offroad-mountain-bike.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1127,
    title: "Space Waves",
    image: COVERS + "space-waves.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/space-waves.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1128,
    title: "Fortzone Battle Royale",
    image: COVERS + "fortzone-battle-royale.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/fortzone-battle-royale.html",
    categories: ["Shooter", "Multiplayer & .io"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1129,
    title: "Brawl Guys.io",
    image: COVERS + "brawl-guys-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/brawl-guys-io.html",
    categories: ["Fighting", "Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1130,
    title: "Poly Track",
    image: COVERS + "poly-track.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/poly-track.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1131,
    title: "Moto X3M Pool Party",
    image: COVERS + "moto-x3m-pool-party.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/moto-x3m-pool-party.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2025-04-09"
  },
  {
    id: 1132,
    title: "Fashion Battle",
    image: COVERS + "fashion-battle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/fashion-battle.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1133,
    title: "Slice it All",
    image: COVERS + "slice-it-all.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/slice-it-all.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1134,
    title: "Angry Birds Showdown",
    image: COVERS + "angry-birds-showdown.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/angry-birds-showdown.html",
    categories: ["Action", "Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1135,
    title: "Archery World Tour",
    image: COVERS + "archery-world-tour.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/archery-world-tour.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1136,
    title: "Ball Blast",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/ball-blast.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ball-blast.html",
    categories: ["Shooter", "Arcade"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1137,
    title: "Cannon Balls 3D",
    image: COVERS + "cannon-balls-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/cannon-balls-3d.html",
    categories: ["Shooter", "Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1138,
    title: "Draw the Line",
    image: COVERS + "draw-the-line.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/draw-the-line.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1139,
    title: "Flappy Dunk",
    image: COVERS + "flappy-dunk.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/flappy-dunk.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1140,
    title: "Fork n Sausage",
    image: COVERS + "fork-n-sausage.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/fork-n-sausage.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1141,
    title: "Guess Their Answer",
    image: COVERS + "guess-their-answer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/guess-their-answer.html",
    categories: ["Board, Card & Word"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1142,
    title: "Harvest.io",
    image: COVERS + "harvest-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/harvest-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1143,
    title: "Pac-Man Superfast",
    image: COVERS + "pac-man-superfast.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/pac-man-superfast.html",
    categories: ["Arcade"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1144,
    title: "Parking Rush",
    image: COVERS + "parking-rush.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/parking-rush.html",
    categories: ["Racing & Driving", "Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1145,
    title: "State.io",
    image: COVERS + "state-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/state-io.html",
    categories: ["Strategy"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1146,
    title: "Tower Crash 3D",
    image: COVERS + "tower-crash-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tower-crash-3d.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1147,
    title: "Cheese Chompers 3D",
    image: COVERS + "cheese-chompers-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/cheese-chompers-3d.html",
    categories: ["Funny & Weird", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1148,
    title: "Blade Ball",
    image: COVERS + "blade-ball.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/blade-ball.html",
    categories: ["Action", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1149,
    title: "Blocky Snakes",
    image: COVERS + "blocky-snakes.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/blocky-snakes.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1150,
    title: "Bloxorz",
    image: COVERS + "bloxorz.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bloxorz.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1151,
    title: "Run 1",
    image: COVERS + "run-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/run-1.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1152,
    title: "Swords and Souls",
    image: COVERS + "swords-and-souls.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/swords-and-souls.html",
    categories: ["RPG & Adventure", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1153,
    title: "n-gon",
    image: COVERS + "n-gon.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/n-gon.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1154,
    title: "Ragdoll Archers",
    image: COVERS + "ragdoll-archers.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ragdoll-archers.html",
    categories: ["Shooter", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1155,
    title: "Scrap Metal 3",
    image: COVERS + "scrap-metal-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/scrap-metal-3.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1156,
    title: "Elastic Man",
    image: COVERS + "elastic-man.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/elastic-man.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1157,
    title: "Time Shooter 1",
    image: COVERS + "time-shooter-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/time-shooter-1.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1158,
    title: "Carrom Clash",
    image: COVERS + "carrom-clash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/carrom-clash.html",
    categories: ["Board, Card & Word", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1159,
    title: "Five Nights at Winston's",
    image: COVERS + "five-nights-at-winstons.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/five-nights-at-winstons.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1160,
    title: "Snowbattle.io",
    image: COVERS + "snowbattle-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/snowbattle-io.html",
    categories: ["Multiplayer & .io", "Shooter"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1161,
    title: "Papa's Burgeria",
    image: COVERS + "papas-burgeria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/papas-burgeria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2025-10-02"
  },
  {
    id: 1162,
    title: "Papa's Cupcakeria",
    image: COVERS + "papas-cupcakeria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/papas-cupcakeria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1163,
    title: "Papa's Sushiria",
    image: COVERS + "papas-sushiria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/papas-sushiria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 1164,
    title: "Papa's Wingeria",
    image: COVERS + "papas-wingeria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/papas-wingeria.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2025-04-23"
  },
  {
    id: 1165,
    title: "Superhot",
    image: COVERS + "superhot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/superhot.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1166,
    title: "Duck Life 5",
    image: COVERS + "duck-life-5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/duck-life-5.html",
    categories: ["Simulation", "Sports", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1167,
    title: "Red Ball 2",
    image: COVERS + "red-ball-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/red-ball-2.html",
    categories: ["Platformer", "Puzzle", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1168,
    title: "Red Ball 4 Vol. 2",
    image: COVERS + "red-ball-4-vol-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/red-ball-4-vol-2.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1169,
    title: "Red Ball 4 Vol. 3",
    image: COVERS + "red-ball-4-vol-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/red-ball-4-vol-3.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1170,
    title: "Google Baseball",
    image: COVERS + "google-baseball.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/google-baseball.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1171,
    title: "Fruit Ninja",
    image: COVERS + "fruit-ninja.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/fruit-ninja.html",
    categories: ["Arcade", "Skill & Reflex"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1172,
    title: "Escape Road",
    image: COVERS + "escape-road.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/escape-road.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1173,
    title: "Escape Road 2",
    image: COVERS + "escape-road-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/escape-road-2.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1174,
    title: "Bacon May Die",
    image: COVERS + "bacon-may-die.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bacon-may-die.html",
    categories: ["Fighting", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1175,
    title: "BlockPost",
    image: COVERS + "blockpost.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/blockpost.html",
    categories: ["Shooter", "Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1176,
    title: "CircloO",
    image: COVERS + "circloo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/circloo.html",
    categories: ["Puzzle", "Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1177,
    title: "CircloO 2",
    image: COVERS + "circloo-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/circloo-2.html",
    categories: ["Puzzle", "Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1178,
    title: "Madalin Stunt Cars 2",
    image: COVERS + "madalin-stunt-cars-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/madalin-stunt-cars-2.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1179,
    title: "Madalin Stunt Cars 3",
    image: COVERS + "madalin-stunt-cars-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/madalin-stunt-cars-3.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1180,
    title: "Pixel Gun Survival",
    image: COVERS + "pixel-gun-survival.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/pixel-gun-survival.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1181,
    title: "War The Knights",
    image: COVERS + "war-the-knights.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/war-the-knights.html",
    categories: ["Strategy", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1182,
    title: "Idle Dice",
    image: COVERS + "idle-dice.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/idle-dice.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1183,
    title: "12 Mini Battles",
    image: COVERS + "12-mini-battles.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/12-mini-battles.html",
    categories: ["2 Player", "Arcade"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1184,
    title: "Little Runmo",
    image: COVERS + "little-runmo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/little-runmo.html",
    categories: ["Platformer", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1185,
    title: "Territorial.io",
    image: COVERS + "territorial-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/territorial-io.html",
    categories: ["Strategy", "Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1186,
    title: "Shipo.io",
    image: COVERS + "shipo-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/shipo-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1187,
    title: "Nazi Zombies: Portable",
    image: COVERS + "nazi-zombies-portable.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/nazi-zombies-portable.html",
    categories: ["Shooter", "Horror", "Console Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1188,
    title: "Minesweeper Mania",
    image: COVERS + "minesweeper-mania.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/minesweeper-mania.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1189,
    title: "Side Effects",
    image: COVERS + "side-effects.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/side-effects.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1190,
    title: "Build a Queen",
    image: COVERS + "build-a-queen.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/build-a-queen.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1191,
    title: "Sushi Roll",
    image: COVERS + "sushi-roll.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/sushi-roll.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1192,
    title: "Find the Alien",
    image: COVERS + "find-the-alien.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/find-the-alien.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1193,
    title: "Maze Speedrun",
    image: COVERS + "maze-speedrun.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/maze-speedrun.html",
    categories: ["Puzzle", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1194,
    title: "Kitchen Bazar",
    image: COVERS + "kitchen-bazar.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/kitchen-bazar.html",
    categories: ["Cooking", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1195,
    title: "Pokey Ball",
    image: COVERS + "pokey-ball.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/pokey-ball.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1196,
    title: "Slime.io",
    image: COVERS + "slime-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/slime-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1197,
    title: "Om Nom Run",
    image: COVERS + "om-nom-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/om-nom-run.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1198,
    title: "TileTopia",
    image: COVERS + "tiletopia.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tiletopia.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1199,
    title: "Crazy Cars",
    image: COVERS + "crazy-cars.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/crazy-cars.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1200,
    title: "Raft Wars",
    image: COVERS + "raft-wars.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/raft-wars.html",
    categories: ["Action", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1201,
    title: "Raft Wars 2",
    image: COVERS + "raft-wars-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/raft-wars-2.html",
    categories: ["Action", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1202,
    title: "They Are Coming",
    image: COVERS + "they-are-coming.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/they-are-coming.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1203,
    title: "Spiral Roll",
    image: COVERS + "spiral-roll.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/spiral-roll.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1204,
    title: "Dadish 2",
    image: COVERS + "dadish-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dadish-2.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1205,
    title: "Dadish 3",
    image: COVERS + "dadish-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dadish-3.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1206,
    title: "Dadish",
    image: COVERS + "dadish.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dadish.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1207,
    title: "Dadish 3D",
    image: COVERS + "dadish-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dadish-3d.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1208,
    title: "Daily Dadish",
    image: COVERS + "daily-dadish.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/daily-dadish.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1209,
    title: "EvoWars.io",
    image: COVERS + "evowars-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/evowars-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1210,
    title: "Google Feud",
    image: COVERS + "google-feud.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/google-feud.html",
    categories: ["Board, Card & Word"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1211,
    title: "Idle Lumber Inc",
    image: COVERS + "idle-lumber-inc.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/idle-lumber-inc.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1212,
    title: "Idle Mining Empire",
    image: COVERS + "idle-mining-empire.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/idle-mining-empire.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1213,
    title: "JustFall.lol",
    image: COVERS + "justfall-lol.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/justfall-lol.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1214,
    title: "Parking Fury 3D",
    image: COVERS + "parking-fury-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/parking-fury-3d.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1215,
    title: "Slope 2",
    image: COVERS + "slope-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/slope-2.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 1216,
    title: "Stickman Boost",
    image: COVERS + "stickman-boost.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-boost.html",
    categories: ["Racing & Driving", "Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1217,
    title: "Stickman Climb",
    image: COVERS + "stickman-climb.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-climb.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1218,
    title: "Stickman Golf",
    image: COVERS + "stickman-golf.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-golf.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1219,
    title: "Build a Big Army",
    image: COVERS + "build-a-big-army.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/build-a-big-army.html",
    categories: ["Strategy", "Idle & Clicker"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1220,
    title: "City Defense",
    image: COVERS + "city-defense.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/city-defense.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1221,
    title: "Cool Cars Run 3D",
    image: COVERS + "cool-cars-run-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/cool-cars-run-3d.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1222,
    title: "Diamond Seeker",
    image: COVERS + "diamond-seeker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/diamond-seeker.html",
    categories: ["Arcade", "Idle & Clicker"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1223,
    title: "Flick Goal",
    image: COVERS + "flick-goal.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/flick-goal.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1224,
    title: "Flip Master",
    image: COVERS + "flip-master.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/flip-master.html",
    categories: ["Skill & Reflex", "Sports"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1225,
    title: "Giant Wanted",
    image: COVERS + "giant-wanted.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/giant-wanted.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1226,
    title: "Gun Clone",
    image: COVERS + "gun-clone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/gun-clone.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1227,
    title: "Makeover Run",
    image: COVERS + "makeover-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/makeover-run.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1228,
    title: "Money Rush",
    image: COVERS + "money-rush.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/money-rush.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1229,
    title: "Robot Invasion",
    image: COVERS + "robot-invasion.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/robot-invasion.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1230,
    title: "Shooting Master",
    image: COVERS + "shooting-master.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/shooting-master.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1231,
    title: "Telekinesis Drive",
    image: COVERS + "telekinesis-drive.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/telekinesis-drive.html",
    categories: ["Racing & Driving", "Funny & Weird"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1232,
    title: "Tug of War with Cars",
    image: COVERS + "tug-of-war-with-cars.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tug-of-war-with-cars.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1233,
    title: "Weapon Craft Run",
    image: COVERS + "weapon-craft-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/weapon-craft-run.html",
    categories: ["Shooter", "Idle & Clicker"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1234,
    title: "Andy's Apple Farm",
    image: COVERS + "andys-apple-farm.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/andys-apple-farm.html",
    categories: ["Horror", "Story & Visual Novel"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1235,
    title: "99 Balls",
    image: COVERS + "99-balls.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/99-balls.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1236,
    title: "Yume Nikki",
    image: COVERS + "yume-nikki.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/yume-nikki.html",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2025-08-25"
  },
  {
    id: 1237,
    title: "Bouncemasters",
    image: COVERS + "bouncemasters.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bouncemasters.html",
    categories: ["Sports", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1238,
    title: "Bank Robbery 2",
    image: COVERS + "bank-robbery-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bank-robbery-2.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1239,
    title: "Kitty Toy",
    image: COVERS + "kitty-toy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/kitty-toy.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1240,
    title: "Infinimoes",
    image: COVERS + "infinimoes.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/infinimoes.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1241,
    title: "Adventure Drivers",
    image: COVERS + "adventure-drivers.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/adventure-drivers.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1242,
    title: "Ages of Conflict",
    image: COVERS + "ages-of-conflict.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/ages-of-conflict.html",
    categories: ["Strategy", "Sandbox"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1243,
    title: "Aquapark.io",
    image: COVERS + "aquapark-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/aquapark-io.html",
    categories: ["Racing & Driving", "Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1244,
    title: "Station 141",
    image: COVERS + "station-141.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/station-141.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1245,
    title: "Station Saturn",
    image: COVERS + "station-saturn.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/station-saturn.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1246,
    title: "BERGENTRUCK 201x",
    image: COVERS + "bergentruck-201x.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bergentruck-201x.html",
    categories: ["Horror", "Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1247,
    title: "The Man In The Window",
    image: COVERS + "the-man-in-the-window.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/the-man-in-the-window.html",
    categories: ["Horror", "Story & Visual Novel"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1248,
    title: "Slither.io",
    image: COVERS + "slither-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/slither-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1249,
    title: "Choppy Orc",
    image: COVERS + "choppy-orc.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/choppy-orc.html",
    categories: ["Platformer", "Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1250,
    title: "Bad Time Simulator",
    image: COVERS + "bad-time-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bad-time-simulator.html",
    categories: ["Fighting", "Funny & Weird"],
    isNew: false,
    added: "2025-04-12"
  },
  {
    id: 1251,
    title: "Spacebar Clicker",
    image: COVERS + "spacebar-clicker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/spacebar-clicker.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1252,
    title: "RigBMX",
    image: COVERS + "rigbmx.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/rigbmx.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2025-09-02"
  },
  {
    id: 1253,
    title: "PacMan (Horror)",
    image: COVERS + "pacman-horror.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/pacman-horror.html",
    categories: ["Horror", "Arcade"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1254,
    title: "Touhou: Luminous Strike",
    image: COVERS + "touhou-luminous-strike.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/touhou-luminous-strike.html",
    categories: ["Shooter", "Action"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1255,
    title: "Generic Fighter Maybe",
    image: COVERS + "generic-fighter-maybe.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/generic-fighter-maybe.html",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1256,
    title: "Bust a Loop",
    image: COVERS + "bust-a-loop.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bust-a-loop.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1257,
    title: "SpongeBob SquarePants: Land Ho!",
    image: COVERS + "spongebob-squarepants-land-ho.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/spongebob-squarepants-land-ho.html",
    categories: ["Cartoons & TV"],
    isNew: false,
    added: "2025-09-25"
  },
  {
    id: 1258,
    title: "SpongeBob SquarePants: SpongeBob Run",
    image: COVERS + "spongebob-squarepants-spongebob-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/spongebob-squarepants-spongebob-run.html",
    categories: ["Cartoons & TV", "Platformer"],
    isNew: false,
    added: "2025-09-25"
  },
  {
    id: 1259,
    title: "SpongeBob SquarePants: The Kah-Ray-Tay Squid",
    image: COVERS + "spongebob-squarepants-the-kah-ray-tay-squid.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/spongebob-squarepants-the-kah-ray-tay-squid.html",
    categories: ["Cartoons & TV", "Fighting"],
    isNew: false,
    added: "2025-09-25"
  },
  {
    id: 1260,
    title: "Teen Titans GO!: Jump Jousts",
    image: COVERS + "teen-titans-go-jump-jousts.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/teen-titans-go-jump-jousts.html",
    categories: ["Cartoons & TV", "Fighting"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1261,
    title: "myTeardrop",
    image: COVERS + "myteardrop.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/myteardrop.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1262,
    title: "Karlson",
    image: COVERS + "karlson.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/karlson.html",
    categories: ["Shooter", "Platformer"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1263,
    title: "Jelly Drift",
    image: COVERS + "jelly-drift.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/jelly-drift.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1264,
    title: "Clash Of Vikings",
    image: COVERS + "clash-of-vikings.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/clash-of-vikings.html",
    categories: ["Strategy"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1265,
    title: "Sonic the Hedgehog 3: Angel Island Remastered",
    image: COVERS + "sonic-the-hedgehog-3-angel-island-remastered.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/sonic-the-hedgehog-3-angel-island-remastered.html",
    categories: ["Platformer", "Mario & Sonic"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1266,
    title: "Rolling Sky",
    image: COVERS + "rolling-sky.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/rolling-sky.html",
    categories: ["Skill & Reflex", "Rhythm & Music"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1267,
    title: "Count Masters: Stickman Games",
    image: COVERS + "count-masters-stickman-games.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/count-masters-stickman-games.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1268,
    title: "Dalgona Candy Honeycomb Cookie",
    image: COVERS + "dalgona-candy-honeycomb-cookie.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dalgona-candy-honeycomb-cookie.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1269,
    title: "Highway Racer",
    image: COVERS + "highway-racer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/highway-racer.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1270,
    title: "Hula Hoop Race",
    image: COVERS + "hula-hoop-race.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/hula-hoop-race.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1271,
    title: "Layers Roll",
    image: COVERS + "layers-roll.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/layers-roll.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1272,
    title: "Lazy Jumper",
    image: COVERS + "lazy-jumper.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/lazy-jumper.html",
    categories: ["Platformer", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1273,
    title: "Man Runner 2048",
    image: COVERS + "man-runner-2048.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/man-runner-2048.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1274,
    title: "Pottery Master",
    image: COVERS + "pottery-master.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/pottery-master.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1275,
    title: "Sky Riders",
    image: COVERS + "sky-riders.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/sky-riders.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1276,
    title: "Stickman and Guns",
    image: COVERS + "stickman-and-guns.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-and-guns.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1277,
    title: "Super Star Car",
    image: COVERS + "super-star-car.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/super-star-car.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1278,
    title: "Newgrounds Rumble",
    image: COVERS + "newgrounds-rumble.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/newgrounds-rumble.html",
    categories: ["Fighting", "Flash Classics"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1279,
    title: "Shapez.io",
    image: COVERS + "shapez-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/shapez-io.html",
    categories: ["Strategy", "Sandbox"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1280,
    title: "Growden.io",
    image: COVERS + "growden-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/growden-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1281,
    title: "Minesweeper Plus",
    image: COVERS + "minesweeper-plus.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/minesweeper-plus.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1282,
    title: "Toy Rider",
    image: COVERS + "toy-rider.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/toy-rider.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1283,
    title: "Tag",
    image: COVERS + "tag.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tag.html",
    categories: ["Multiplayer & .io", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1284,
    title: "Space Funeral",
    image: COVERS + "space-funeral.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/space-funeral.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1285,
    title: "Rio Rex",
    image: COVERS + "rio-rex.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/rio-rex.html",
    categories: ["Action", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1286,
    title: "Arthur's Nightmare",
    image: COVERS + "arthurs-nightmare.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/arthurs-nightmare.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1287,
    title: "Super Smash Flash",
    image: COVERS + "super-smash-flash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/super-smash-flash.html",
    categories: ["Fighting", "Flash Classics"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1288,
    title: "Royal Towers: Medieval TD",
    image: COVERS + "royal-towers-medieval-td.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/royal-towers-medieval-td.html",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1289,
    title: "Tall.io",
    image: COVERS + "tall-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/tall-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1290,
    title: "Match Triple 3D",
    image: COVERS + "match-triple-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/match-triple-3d.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1291,
    title: "Stick War: Legacy",
    image: COVERS + "stick-war-legacy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stick-war-legacy.html",
    categories: ["Strategy"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1292,
    title: "Meatboy",
    image: COVERS + "meatboy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/meatboy.html",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1293,
    title: "Bank Robbery",
    image: COVERS + "bank-robbery.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bank-robbery.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1294,
    title: "Bank Robbery 3",
    image: COVERS + "bank-robbery-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/bank-robbery-3.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1295,
    title: "Stickman Destruction",
    image: COVERS + "stickman-destruction.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-destruction.html",
    categories: ["Sandbox", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1296,
    title: "Real Flight Simulator",
    image: COVERS + "real-flight-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/real-flight-simulator.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1297,
    title: "Traffic Racer",
    image: COVERS + "traffic-racer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/traffic-racer.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1298,
    title: "Survivor.io",
    image: COVERS + "survivor-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/survivor-io.html",
    categories: ["Action", "Shooter"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1299,
    title: "ShredSauce",
    image: COVERS + "shredsauce.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/shredsauce.html",
    categories: ["Fighting", "Rhythm & Music"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1300,
    title: "Dimension Incident",
    image: COVERS + "dimension-incident.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/dimension-incident.html",
    categories: ["Horror", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1301,
    title: "game inside a game inside a game inside a game inside a game inside a game",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/game-inside-a-game-inside-a-game-inside-a-game-inside-a-game-inside-a-game.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/game-inside-a-game-inside-a-game-inside-a-game-inside-a-game-inside-a-game.html",
    categories: ["Puzzle", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1302,
    title: "Cell Machine",
    image: COVERS + "cell-machine.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/cell-machine.html",
    categories: ["Puzzle", "Sandbox"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1303,
    title: "Soccer Random",
    image: COVERS + "soccer-random.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/soccer-random.html",
    categories: ["Sports", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1304,
    title: "Worst Time Simulator",
    image: COVERS + "worst-time-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/worst-time-simulator.html",
    categories: ["Fighting", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1305,
    title: "Witch's Heart",
    image: COVERS + "witchs-heart.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/witchs-heart.html",
    categories: ["RPG & Adventure", "Story & Visual Novel"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1306,
    title: "Stick Slasher",
    image: COVERS + "stick-slasher.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stick-slasher.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1307,
    title: "Stickman Kombat 2D",
    image: COVERS + "stickman-kombat-2d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-kombat-2d.html",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1308,
    title: "Stickman Duel",
    image: COVERS + "stickman-duel.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/stickman-duel.html",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1309,
    title: "Thing-Thing Arena 3",
    image: COVERS + "thing-thing-arena-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/thing-thing-arena-3.html",
    categories: ["Shooter", "Action", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1310,
    title: "Scratch Inc",
    image: COVERS + "scratch-inc.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/scratch-inc.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1311,
    title: "Scampton The Great",
    image: COVERS + "scampton-the-great.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/scampton-the-great.html",
    categories: ["Platformer", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1312,
    title: "Slendytubbies 2D",
    image: COVERS + "slendytubbies-2d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/slendytubbies-2d.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1313,
    title: "Five Nights at Frickbear's 3",
    image: COVERS + "five-nights-at-frickbears-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/five-nights-at-frickbears-3.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1314,
    title: "YoHoHo.io",
    image: COVERS + "yohoho-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/yohoho-io.html",
    categories: ["Multiplayer & .io", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1315,
    title: "Hammer 2: Reloaded",
    image: COVERS + "hammer-2-reloaded.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/hammer-2-reloaded.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1316,
    title: "Swords and Sandals 2",
    image: COVERS + "swords-and-sandals-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/swords-and-sandals-2.html",
    categories: ["Fighting", "RPG & Adventure", "Flash Classics"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1317,
    title: "SCP: Containment Breach",
    image: COVERS + "scp-containment-breach.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/scp-containment-breach.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1318,
    title: "Endacopia",
    image: COVERS + "endacopia.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/endacopia.html",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1319,
    title: "Sugary Spire Exhibition Night: Pizzano's Awesome Night Mod",
    image: COVERS + "sugary-spire-exhibition-night-pizzanos-awesome-night-mod.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/sugary-spire-exhibition-night-pizzanos-awesome-night-mod.html",
    categories: ["Platformer", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1320,
    title: "Iron Snout",
    image: COVERS + "iron-snout.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/gn/iron-snout.html",
    categories: ["Fighting", "Action"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1054,
    title: "FNF: Aethos Redux",
    image: COVERS + "fnf-aethos-redux.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfaethos.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1055,
    title: "FNF: BiSide",
    image: COVERS + "fnf-biside.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfbiside.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1056,
    title: "FNF: Funk a Brainrot",
    image: COVERS + "fnf-funk-a-brainrot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfbrainrot.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1057,
    title: "FNF: Hit Single Real",
    image: COVERS + "fnf-hit-single-real.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfcarti.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1058,
    title: "FNF: VS. Choclo",
    image: COVERS + "fnf-vs-choclo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfchoclo.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1059,
    title: "FNF: Continue V2",
    image: COVERS + "fnf-continue-v2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfcontinue.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1060,
    title: "FNF: VS. Cord",
    image: COVERS + "fnf-vs-cord.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfcord.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1061,
    title: "FNF: Dark Matter Eclipse",
    image: COVERS + "fnf-dark-matter-eclipse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfdarkmatter.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1062,
    title: "FNF: Friday Night Dustin'",
    image: COVERS + "fnf-friday-night-dustin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfdustin.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1063,
    title: "FNF: Elmore: Ending Pain",
    image: COVERS + "fnf-elmore-ending-pain.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfelmore.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1064,
    title: "FNF: Friday Night Fever Frenzy",
    image: COVERS + "fnf-friday-night-fever-frenzy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnffever.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1065,
    title: "FNF: Funkin' on the Heights",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/fnf-frights-on-the-heights.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/2026uploads/fnffrights.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-02-02"
  },
  {
    id: 1066,
    title: "FNF: The Grieving of Friday",
    image: COVERS + "fnf-the-grieving-of-friday.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfgrieving.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1067,
    title: "FNF: Befallen Brothers",
    image: COVERS + "fnf-befallen-brothers.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfgumball.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1068,
    title: "FNF: VS. Jason the Gamer",
    image: COVERS + "fnf-vs-jason-the-gamer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfjason.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1069,
    title: "FNF: Come Out To Play",
    image: COVERS + "fnf-come-out-to-play.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfmcx.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1070,
    title: "FNF: Nermal Nermal Nermallin",
    image: COVERS + "fnf-nermal-nermal-nermallin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfnermal.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1071,
    title: "FNF: Internet Oddities",
    image: COVERS + "fnf-internet-oddities.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfoddities.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1072,
    title: "FNF: Rotoploings",
    image: COVERS + "fnf-rotoploings.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfrotoploings.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1073,
    title: "FNF: Meet The Simpsons",
    image: COVERS + "fnf-meet-the-simpsons.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfsimpsons.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1074,
    title: "FNF: TH2L",
    image: COVERS + "fnf-th2l.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfth2l.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1075,
    title: "FNF: Vinyl Girl EP",
    image: COVERS + "fnf-vinyl-girl-ep.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfvinylgirl.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1076,
    title: "FNF: Winner Winner Chicken Dinner",
    image: COVERS + "fnf-winner-winner-chicken-dinner.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfwwcd.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1321,
    title: "FNF: hotchoc",
    image: COVERS + "fnf-hotchoc.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfhotchoc.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 167,
    title: "FNF: Kick Kick Funk!",
    image: COVERS + "fnf-kick-kick-funk.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/kick.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    added: "2025-08-23"
  },
  {
    id: 323,
    title: "FNF: Spooky Mix",
    image: COVERS + "fnf-spooky-mix.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/spooky.html",
    categories: ["FNF Mods", "FNF Remixes"],
    added: "2025-04-28"
  },
  {
    id: 340,
    title: "FNF: Tetonic - Vs. Teto",
    image: COVERS + "fnf-tetonic-vs-teto.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/tetonic.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    added: "2025-04-21"
  },
  {
    id: 341,
    title: "FNF: NONACCEPTANCE",
    image: COVERS + "fnf-nonacceptance.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/nonacceptance.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    added: "2025-04-22"
  },
  {
    id: 342,
    title: "FNF: Darkwing Funkin'",
    image: COVERS + "fnf-darkwing-funkin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/darkwing.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    added: "2025-04-23"
  },
  {
    id: 347,
    title: "FNF: EVIL NOOB",
    image: COVERS + "fnf-evil-noob.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/noob.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    added: "2025-05-25"
  },
  {
    id: 348,
    title: "FNF: Blueballed V2",
    image: COVERS + "fnf-blueballed-v2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/blueball.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    added: "2025-05-29"
  },
  {
    id: 1322,
    title: "FNF: Sonic Legacy",
    image: COVERS + "fnf-sonic-legacy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/legacy.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1323,
    title: "FNF: Sky's Awesome Mod of Cuteness",
    image: COVERS + "fnf-skys-awesome-mod-of-cuteness.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/fnf/sky.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1324,
    title: "FNF: Madness Achromatic",
    image: COVERS + "fnf-madness-achromatic.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfachromatic.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1325,
    title: "FNF: Pibby Comprehension",
    image: COVERS + "fnf-pibby-comprehension.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfcomprehension.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1326,
    title: "FNF: Due Debts (BF Mix)",
    image: COVERS + "fnf-due-debts-bf-mix.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfduedebts.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1327,
    title: "FNF: Hypno's Lullaby Reboot",
    image: COVERS + "fnf-hypnos-lullaby-reboot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfhypno.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1328,
    title: "FNF: Baddies Reloaded",
    image: COVERS + "fnf-baddies-reloaded.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfreloaded.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1329,
    title: "FNF: Shucks 3D",
    image: COVERS + "fnf-shucks-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfshucks3d.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1330,
    title: "FNF: Silly Hour",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@360329b2cd1fda8c6b0d6788a13656df631f42d7/covers/fnf-silly-hour.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfsillyhour.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-25"
  },
  {
    id: 1331,
    title: "FNF: Wednesday's Infidelity",
    image: COVERS + "fnf-wednesdays-infidelity.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfwednesday.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1332,
    title: "FNF: VS. Huggy Wuggy",
    image: COVERS + "fnf-vs-huggy-wuggy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfhuggy.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1333,
    title: "FNF: VS. CatNap V2",
    image: COVERS + "fnf-vs-catnap-v2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfcatnap.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1334,
    title: "FNF: VS. Flippy: Post-Traumatic Update",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/covers/fnf-vs-flippy-post-traumatic.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/fnf-vs-flippy-post-traumatic.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    isUpdated: true,
    added: "2026-12-26"
  },
  {
    id: 1335,
    title: "FNF: VS. Freddy Fazbear",
    image: COVERS + "fnf-vs-freddy-fazbear.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnffreddy.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1336,
    title: "FNF: VS. Sans",
    image: COVERS + "fnf-vs-sans.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnfsans.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1337,
    title: "FNF: VS. Stickman",
    image: COVERS + "fnf-vs-stickman.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfstickman.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1338,
    title: "FNF: VS. Starecrown",
    image: COVERS + "fnf-vs-starecrown.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnfstarecrown.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1339,
    title: "FNF: VS. Sketchy",
    image: COVERS + "fnf-vs-sketchy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnfsketchy.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1340,
    title: "FNF: VS. EddsWorld",
    image: COVERS + "fnf-vs-eddsworld.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnfeddsworld.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1341,
    title: "FNF: The Basement Show",
    image: COVERS + "fnf-the-basement-show.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfbasement.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1342,
    title: "FNF: VS. Matt: Boxing Match",
    image: COVERS + "fnf-vs-matt-boxing-match.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfmattboxing.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1343,
    title: "FNF: Minus Mod",
    image: COVERS + "fnf-minus-mod.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnfminus.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1344,
    title: "FNF: Foned In",
    image: COVERS + "fnf-foned-in.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnffonedin.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1345,
    title: "FNF: Friday Night Vibin'",
    image: COVERS + "fnf-friday-night-vibin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@274afaae5fbaefc98fa663013e72f07a27197bd5/2026uploads/fnfvibin.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1346,
    title: "FNF: HD",
    image: COVERS + "fnf-hd.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@275e73fceb5a08936c485546a0cb1b97c73893a3/2026uploads/fnfhd.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2024-06-11"
  },
  {
    id: 1347,
    title: "FNF: Starlight Mayhem",
    image: COVERS + "fnf-starlight-mayhem.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfstrlight.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2024-06-10"
  },
  {
    id: 1348,
    title: "FNF: VS. Mime and Dash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnf-vs-mime-and-dash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfmimeanddash.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1349,
    title: "FNF: VS. Mouse: Clubhouse Birthday Party",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnf-vs-mouse-clubhouse-birthday-party.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfmouse.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1350,
    title: "FNF: Minecraft: The Broken Engine",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnf-x-minecraft-the-broken-engine.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfminecraft.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1351,
    title: "FNF: SpongeBob SquarePants: Drop to the Deck (Rehydrated)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnf-x-spongebob-drop-to-the-deck.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfdropdeck.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1352,
    title: "FNF: Undertale: Raps of Mt. Ebott",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnf-x-undertale-raps-of-mt-ebott.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@main/2026uploads/fnfebott.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-26"
  },
  {
    id: 1353,
    title: "FNF: VS. Whitty X-Pansion",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-vs-whitty-x-pansion.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/2026uploads/fnfwhitty.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1354,
    title: "FNF: VS. Vamp",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-vs-vamp.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/2026uploads/fnfvamp.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1355,
    title: "FNF: Christmas Special: VS. Santa",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-christmas-special-vs-santa.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/2026uploads/fnfsanta.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1356,
    title: "FNF: VS. Allegro Re-Quantised",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-vs-allegro-re-quantised.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@8632b5a8bb69a0950f0e535ef28494f3910cf574/2026uploads/fnfallegro.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1357,
    title: "FNF: Goddess Reflux Funkin'",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-goddess-reflux-funkin.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/2026uploads/fnfgoddess.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1358,
    title: "FNF: One Shot Calamity: Christmas Special",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/covers/fnf-one-shot-calamity-christmas-special.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@ad488c1ebf407d7043fb6d5008339db16207b837/2026uploads/fnfoneshot.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1359,
    title: "007 Nightfire",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/007-nightfire.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/007-nightfire.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1360,
    title: "10 Bullets",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/10-bullets.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/10-bullets.html",
    categories: ["Shooter", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1361,
    title: "69420",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/69420.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/69420.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1362,
    title: "99 Nights In The Backrooms",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/99-nights-in-the-backrooms.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/99-nights-in-the-backrooms.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1363,
    title: "Action 52",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/action-52.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/action-52.html",
    categories: ["Console Classics", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1364,
    title: "Amy in An Ordinary Sonic ROM Hack",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/amy-in-an-ordinary-sonic-rom-hack.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/amy-in-an-ordinary-sonic-rom-hack.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1365,
    title: "Angry Birds Epic",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/angry-birds-epic.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/angry-birds-epic.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1366,
    title: "Antidisestablishmentarianism",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/antidisestablishmentarianism.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/antidisestablishmentarianism.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1367,
    title: "Baby Felix Halloween",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baby-felix-halloween.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baby-felix-halloween.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1368,
    title: "Baldi Balds the Universe: Classic",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/baldi-balds-the-universe-classic.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldi-balds-the-universe-classic.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1369,
    title: "Baldi Commits Homocide",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldi-commits-homocide.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldi-commits-homocide.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1370,
    title: "Baldi's Basics Birthday Bash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-birthday-bash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-birthday-bash.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1371,
    title: "Baldi's Basics Classic 1.4.2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-classic-1-4-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-classic-1-4-2.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1372,
    title: "Baldi's Basics Classic Remastered",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-classic-remastered.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-classic-remastered.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1373,
    title: "Baldi's Basics Field Trip Demo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-field-trip-demo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-field-trip-demo.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1374,
    title: "Baldi's Basics in Wonky Physics",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-in-wonky-physics.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-in-wonky-physics.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1375,
    title: "Baldi's Basics Plus v0.12.2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-plus-v0-12-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-plus-v0-12-2.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1376,
    title: "Baldi's Basics Plus v0.3.2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-plus-v0-3-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-plus-v0-3-2.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1377,
    title: "Baldi's Basics Squared Classic",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-squared-classic.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-squared-classic.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1378,
    title: "Baldi's Basics Squared Filler Demo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-squared-filler-demo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-squared-filler-demo.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1379,
    title: "Baldi's Basics The Ultra Decompile",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-the-ultra-decompile.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-the-ultra-decompile.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1380,
    title: "Baldi's Basics: Creepy Run",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-creepy-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-creepy-run.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1381,
    title: "Baldi's Basics: Development Build Recreation",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-development-build-recreation.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-development-build-recreation.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1382,
    title: "Baldi's Basics: PS1 Style",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-basics-ps1-style.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-basics-ps1-style.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1383,
    title: "Baldi's Fun New School Ultimate",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/baldis-fun-new-school-ultimate.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/baldis-fun-new-school-ultimate.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1384,
    title: "Beatblox V1: The Drawing Board",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/beatblox-v1-the-drawing-board.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/beatblox-v1-the-drawing-board.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1385,
    title: "Ben 10 Omniverse (DS)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/ben-10-omniverse-ds.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ben-10-omniverse-ds.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1386,
    title: "Bleach vs. Naruto",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/bleach-vs-naruto.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/bleach-vs-naruto.html",
    categories: ["Fighting"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1387,
    title: "Blobby.io",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/blobby-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/blobby-io.html",
    categories: ["Multiplayer & .io"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1388,
    title: "BLOODMONEY!",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/bloodmoney.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/bloodmoney.html",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1389,
    title: "Blue Vortex",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/blue-vortex.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/blue-vortex.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1390,
    title: "Breakdi's School",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/breakdis-school.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/breakdis-school.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1391,
    title: "Bubsy in Claws Encounters of the Furred Kind",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/bubsy-in-claws-encounters-of-the-furred-kind.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/bubsy-in-claws-encounters-of-the-furred-kind.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1392,
    title: "Can Your Pet",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/can-your-pet.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/can-your-pet.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1393,
    title: "Castlevania Aria of Sorrow",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/castlevania-aria-of-sorrow.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/castlevania-aria-of-sorrow.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1394,
    title: "Castlevania Circle of the Moon",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/castlevania-circle-of-the-moon.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/castlevania-circle-of-the-moon.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1395,
    title: "Castlevania Harmony of Dissonance",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/castlevania-harmony-of-dissonance.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/castlevania-harmony-of-dissonance.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1396,
    title: "Cat Ninja",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/cat-ninja.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/cat-ninja.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1397,
    title: "Christopher's Silly Mansion",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/christophers-silly-mansion.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/christophers-silly-mansion.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1398,
    title: "Cloudy Dream",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/cloudy-dream.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/cloudy-dream.html",
    categories: ["Rhythm & Music", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1399,
    title: "Cold Front",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/cold-front.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/cold-front.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1400,
    title: "Conker's Bad Fur Day",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/conkers-bad-fur-day.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/conkers-bad-fur-day.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1401,
    title: "Crash Bandicoot 2: Cortex Strikes Back",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/crash-bandicoot-2-cortex-strikes-back.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/crash-bandicoot-2-cortex-strikes-back.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1402,
    title: "Crash Bandicoot: The Huge Adventure",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/crash-bandicoot-the-huge-adventure.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/crash-bandicoot-the-huge-adventure.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1403,
    title: "Crazy Cattle 3D Plus",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/crazy-cattle-3d-plus.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/crazy-cattle-3d-plus.html",
    categories: ["Racing & Driving", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1404,
    title: "Crazy Taxi: Catch a Ride",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/crazy-taxi-catch-a-ride.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/crazy-taxi-catch-a-ride.html",
    categories: ["Racing & Driving", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1405,
    title: "Deltarune Yellow",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/deltarune-yellow.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/deltarune-yellow.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1406,
    title: "Deltarune: Frostveil",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/deltarune-frostveil.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/deltarune-frostveil.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1407,
    title: "Deltarune: Halloween Special",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/deltarune-halloween-special.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/deltarune-halloween-special.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1408,
    title: "Deltatraveler",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/deltatraveler.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/deltatraveler.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1409,
    title: "Demolition Derby Crash Racing",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/demolition-derby-crash-racing.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/demolition-derby-crash-racing.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1410,
    title: "Desert Bus in Sonic 1",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/desert-bus-in-sonic-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/desert-bus-in-sonic-1.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1411,
    title: "Doomori Eternal",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/doomori-eternal.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/doomori-eternal.html",
    categories: ["Horror", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1412,
    title: "Ecks vs. Sever",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/ecks-vs-sever.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ecks-vs-sever.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1413,
    title: "Exit the Backrooms: Level 0",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/exit-the-backrooms-level-0.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/exit-the-backrooms-level-0.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1414,
    title: "Exit the Backrooms: Level 37",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/exit-the-backrooms-level-37.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/exit-the-backrooms-level-37.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1415,
    title: "Exit the Backrooms: Level 94",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/exit-the-backrooms-level-94.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/exit-the-backrooms-level-94.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1416,
    title: "Experiment Groceries",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/experiment-groceries.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/experiment-groceries.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1417,
    title: "Fake GTA 6",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fake-gta-6.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fake-gta-6.html",
    categories: ["Action", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1418,
    title: "Famidash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/famidash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/famidash.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1419,
    title: "Famidash B-Sides",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/famidash-b-sides.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/famidash-b-sides.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1420,
    title: "Famidash C-Sides",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/famidash-c-sides.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/famidash-c-sides.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1421,
    title: "Famidash D-Sides",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/famidash-d-sides.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/famidash-d-sides.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1422,
    title: "Famidash E-Sides",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/famidash-e-sides.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/famidash-e-sides.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1423,
    title: "Fatal Fury: First Contact",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fatal-fury-first-contact.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fatal-fury-first-contact.html",
    categories: ["Fighting", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1424,
    title: "Final Fantasy",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/final-fantasy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/final-fantasy.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1425,
    title: "Final Fantasy 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/final-fantasy-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/final-fantasy-2.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1426,
    title: "Final Fantasy 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/final-fantasy-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/final-fantasy-3.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1427,
    title: "Fire Emblem",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fire-emblem.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fire-emblem.html",
    categories: ["Strategy", "Console Classics"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1428,
    title: "Five Nights in Warehouse",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/five-nights-in-warehouse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/five-nights-in-warehouse.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1429,
    title: "Fleur de Lis: Episode 1",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fleur-de-lis-episode-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fleur-de-lis-episode-1.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1430,
    title: "FNAF (GDevelop 5)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnaf-gdevelop-5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fnaf-gdevelop-5.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1431,
    title: "FNAF 3 Remaster",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnaf-3-remaster.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fnaf-3-remaster.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1432,
    title: "FNAF Remaster",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnaf-remaster.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fnaf-remaster.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1433,
    title: "FNAF: Abandoned Pizzeria",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnaf-abandoned-pizzeria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fnaf-abandoned-pizzeria.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1434,
    title: "FNAF: Escape from the Basement",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnaf-escape-from-the-basement.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fnaf-escape-from-the-basement.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1435,
    title: "FNAF: Freddy in The Backrooms",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/fnaf-freddy-in-the-backrooms.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/fnaf-freddy-in-the-backrooms.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1436,
    title: "Friendship: Sonic 2 Creepypasta DEMAKE",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/friendship-sonic-2-creepypasta-demake.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/friendship-sonic-2-creepypasta-demake.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1437,
    title: "Giovanni's Level Pack 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/giovannis-level-pack-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/giovannis-level-pack-2.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1438,
    title: "Granny 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/granny-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/granny-2.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1439,
    title: "Granny Creepy House",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/granny-creepy-house.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/granny-creepy-house.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1440,
    title: "Granny Prison Escape",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/granny-prison-escape.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/granny-prison-escape.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1441,
    title: "Granny: Escape from the Madhouse",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/granny-escape-from-the-madhouse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/granny-escape-from-the-madhouse.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1442,
    title: "Harry Potter and the Chamber of Secrets",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/harry-potter-and-the-chamber-of-secrets.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/harry-potter-and-the-chamber-of-secrets.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1443,
    title: "Harry Potter and the Philosopher's Stone",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/harry-potter-and-the-philosophers-stone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/harry-potter-and-the-philosophers-stone.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1444,
    title: "Heaven For Death",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/heaven-for-death.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/heaven-for-death.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1445,
    title: "Hexic HD",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/hexic-hd.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/hexic-hd.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1446,
    title: "Hinoriti Rhythm Game",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/hinoriti-rhythm-game.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/hinoriti-rhythm-game.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1447,
    title: "I Hate You",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/i-hate-you.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/i-hate-you.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1448,
    title: "I Wanna Be The Hedgehog",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/i-wanna-be-the-hedgehog.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/i-wanna-be-the-hedgehog.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1449,
    title: "i-Ready Games",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/i-ready-games.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/i-ready-games.html",
    categories: ["Puzzle", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1450,
    title: "Ice Nine",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/ice-nine.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ice-nine.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1451,
    title: "IncrediSwap SprunkSwap",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/incrediswap-sprunkswap.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/incrediswap-sprunkswap.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1452,
    title: "Iron Friend",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/iron-friend.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/iron-friend.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1453,
    title: "Is That a Gubby?",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/is-that-a-gubby.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/is-that-a-gubby.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1454,
    title: "Jazz Jackrabbit",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/jazz-jackrabbit.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/jazz-jackrabbit.html",
    categories: ["Platformer", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1455,
    title: "Jazz Jackrabbit 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/jazz-jackrabbit-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/jazz-jackrabbit-2.html",
    categories: ["Platformer", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1456,
    title: "Jet Grind Radio",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/jet-grind-radio.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/jet-grind-radio.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1457,
    title: "John K.'s Labyrinth Zone Challenge",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/john-k-s-labyrinth-zone-challenge.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/john-k-s-labyrinth-zone-challenge.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1458,
    title: "Jojorune: VS. Dio",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/jojorune-vs-dio.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/jojorune-vs-dio.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1459,
    title: "Kaizo Sonic 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/kaizo-sonic-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/kaizo-sonic-2.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1460,
    title: "Kaizo Sonic The Hedgehog",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/kaizo-sonic-the-hedgehog.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/kaizo-sonic-the-hedgehog.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1461,
    title: "Kalikan",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/kalikan.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/kalikan.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1462,
    title: "Karlson 2d",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/karlson-2d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/karlson-2d.html",
    categories: ["Shooter", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1463,
    title: "Kindergarten",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/kindergarten.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/kindergarten.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1464,
    title: "Knuckles Emerald Hunt",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/knuckles-emerald-hunt.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/knuckles-emerald-hunt.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1465,
    title: "Knuckles in An Ordinary Sonic ROM Hack",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/knuckles-in-an-ordinary-sonic-rom-hack.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/knuckles-in-an-ordinary-sonic-rom-hack.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1466,
    title: "Learn to Fly Idle",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/learn-to-fly-idle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/learn-to-fly-idle.html",
    categories: ["Idle & Clicker"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1467,
    title: "Lethal Ape",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/lethal-ape.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/lethal-ape.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1468,
    title: "Level Devil",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/level-devil.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/level-devil.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1469,
    title: "Lucid Dream 6",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/lucid-dream-6.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/lucid-dream-6.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1470,
    title: "Mantle.exe",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mantle-exe.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mantle-exe.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1471,
    title: "Marvel Super Heroes vs. Street Fighter",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/marvel-super-heroes-vs-street-fighter.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/marvel-super-heroes-vs-street-fighter.html",
    categories: ["Console Classics", "Fighting"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1472,
    title: "Marvel vs. Capcom: Clash of Super Heroes",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/marvel-vs-capcom-clash-of-super-heroes.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/marvel-vs-capcom-clash-of-super-heroes.html",
    categories: ["Fighting", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1473,
    title: "Mary Kate and Ashley: Get a Clue",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mary-kate-and-ashley-get-a-clue.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mary-kate-and-ashley-get-a-clue.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1474,
    title: "Mary Kate and Ashley: Girls Night Out",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mary-kate-and-ashley-girls-night-out.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mary-kate-and-ashley-girls-night-out.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1475,
    title: "Mat Hoffman's Pro BMX 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mat-hoffmans-pro-bmx-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mat-hoffmans-pro-bmx-2.html",
    categories: ["Console Classics", "Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1476,
    title: "Max Payne",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/max-payne.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/max-payne.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1477,
    title: "Mega Man",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1478,
    title: "Mega Man 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-2.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1479,
    title: "Mega Man 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-3.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1480,
    title: "Mega Man 4",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-4.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1481,
    title: "Mega Man 6",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-6.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-6.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1482,
    title: "Mega Man X",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-x.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-x.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1483,
    title: "Mega Man X2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-x2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-x2.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1484,
    title: "Mega Man X3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mega-man-x3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mega-man-x3.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1485,
    title: "Metal Slug: 1st Mission",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/metal-slug-1st-mission.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/metal-slug-1st-mission.html",
    categories: ["Shooter", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1486,
    title: "Minceraft I NotMine V6",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/minceraft-i-notmine-v6.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/minceraft-i-notmine-v6.html",
    categories: ["Sandbox", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1487,
    title: "Mobius Evolution",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/mobius-evolution.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/mobius-evolution.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1488,
    title: "Monkey Mart",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/monkey-mart.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/monkey-mart.html",
    categories: ["Idle & Clicker", "Simulation"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1489,
    title: "My Deltarune",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/my-deltarune.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/my-deltarune.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1490,
    title: "Nameless Sonic Hack",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/nameless-sonic-hack.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/nameless-sonic-hack.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1491,
    title: "NBA Jam: Tournament Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/nba-jam-tournament-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/nba-jam-tournament-edition.html",
    categories: ["Console Classics", "Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1492,
    title: "Nimrods",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/nimrods.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/nimrods.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1493,
    title: "Nowan's Bread Factory 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/nowans-bread-factory-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/nowans-bread-factory-2.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1494,
    title: "Odio el Chocolate",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/odio-el-chocolate.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/odio-el-chocolate.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1495,
    title: "Only Up (CLONE)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/only-up-clone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/only-up-clone.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1496,
    title: "Ovenless Brownies",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/ovenless-brownies.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ovenless-brownies.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1497,
    title: "Pac-Man Collection",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pac-man-collection.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pac-man-collection.html",
    categories: ["Console Classics", "Arcade"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1498,
    title: "Paint to Hide",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/paint-to-hide.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/paint-to-hide.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1499,
    title: "Papa's Pizzeria",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/papas-pizzeria.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/papas-pizzeria.html",
    categories: ["Cooking", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1500,
    title: "Penguin Diner",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/penguin-diner.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/penguin-diner.html",
    categories: ["Cooking", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1501,
    title: "Pet The Cat",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pet-the-cat.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pet-the-cat.html",
    categories: ["Sandbox"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1502,
    title: "Pink Tic-Tac-Toe",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pink-tic-tac-toe.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pink-tic-tac-toe.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1503,
    title: "Plants Vs Zombies: Fusion",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/plants-vs-zombies-fusion.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/plants-vs-zombies-fusion.html",
    categories: ["Tower Defense", "Strategy"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1504,
    title: "Pneumonoultramicroscopicsilicovolcanoconiosis",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pneumonoultramicroscopicsilicovolcanoconiosis.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pneumonoultramicroscopicsilicovolcanoconiosis.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1505,
    title: "Pokemon Emerald",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pokemon-emerald.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pokemon-emerald.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1506,
    title: "Pokemon Leaf Green",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pokemon-leaf-green.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pokemon-leaf-green.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-10-01"
  },
  {
    id: 1507,
    title: "Pom Gets Wi-Fi",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/pom-gets-wi-fi.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/pom-gets-wi-fi.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1508,
    title: "Poppy Playtime Chapter 1 (Clone)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/poppy-playtime-chapter-1-clone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/poppy-playtime-chapter-1-clone.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1509,
    title: "Puppet Hockey Battle",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/puppet-hockey-battle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/puppet-hockey-battle.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1510,
    title: "QWOP",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/qwop.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/qwop.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1511,
    title: "Ragdoll Soccer",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/ragdoll-soccer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ragdoll-soccer.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1512,
    title: "Reb Man Quest 2 - Attacks on DDD",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/reb-man-quest-2-attacks-on-ddd.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/reb-man-quest-2-attacks-on-ddd.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1513,
    title: "Robbie Horror: Escape from Capybara",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/robbie-horror-escape-from-capybara.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/robbie-horror-escape-from-capybara.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1514,
    title: "Robbie Horror: Granny in Backrooms",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/robbie-horror-granny-in-backrooms.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/robbie-horror-granny-in-backrooms.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1515,
    title: "Rooftop Run",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/rooftop-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/rooftop-run.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1516,
    title: "Rouge in Sonic 1",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/rouge-in-sonic-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/rouge-in-sonic-1.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1517,
    title: "Run from Withered Foxy",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/run-from-withered-foxy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/run-from-withered-foxy.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1518,
    title: "Sans in 3D",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sans-in-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sans-in-3d.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1519,
    title: "SCP-087: Into the Abyss",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/scp-087-into-the-abyss.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/scp-087-into-the-abyss.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1520,
    title: "Shantae",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/shantae.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/shantae.html",
    categories: ["Console Classics", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1521,
    title: "Slender: The 8 Pages",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/slender-the-8-pages.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/slender-the-8-pages.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1522,
    title: "Slendrina in Baldi's Basics",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/slendrina-in-baldis-basics.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/slendrina-in-baldis-basics.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1523,
    title: "Slendrina: The Cellar",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/slendrina-the-cellar.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/slendrina-the-cellar.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1524,
    title: "Slendytubbies 1",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/slendytubbies-1.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/slendytubbies-1.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1525,
    title: "Social Democracy: An Alternate History",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/social-democracy-an-alternate-history.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/social-democracy-an-alternate-history.html",
    categories: ["Strategy", "Story & Visual Novel"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1526,
    title: "Somari",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/somari.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/somari.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1527,
    title: "Sonic & Knuckles: Master Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-knuckles-master-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-knuckles-master-edition.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1528,
    title: "Sonic 1 Border Patrol Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-border-patrol-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-border-patrol-edition.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1529,
    title: "Sonic 1 Github Madness 4",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-github-madness-4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-github-madness-4.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1530,
    title: "Sonic 1 Master Edition 4 Final Phase",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-master-edition-4-final-phase.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-master-edition-4-final-phase.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1531,
    title: "Sonic 1 Mixed",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sonic-1-mixed.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-mixed.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1532,
    title: "Sonic 1 with St. Anger Drums (Metallica)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-with-st-anger-drums-metallica.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-with-st-anger-drums-metallica.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1533,
    title: "Sonic 1 XL",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sonic-1-xl.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-xl.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1534,
    title: "Sonic 1, but I Hate Green Hill Zone",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-but-i-hate-green-hill-zone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-but-i-hate-green-hill-zone.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1535,
    title: "Sonic 1, but Your Past Haunts You",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-but-your-past-haunts-you.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-but-your-past-haunts-you.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1536,
    title: "Sonic 1: Fishsticks",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-fishsticks.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-fishsticks.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1537,
    title: "Sonic 1: Higher Rings, Higher Pitch",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-higher-rings-higher-pitch.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-higher-rings-higher-pitch.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1538,
    title: "Sonic 1: The Naked Hedgehog",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-1-the-naked-hedgehog.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-1-the-naked-hedgehog.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1539,
    title: "Sonic 2 Kaizo 2K17",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-kaizo-2k17.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-kaizo-2k17.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1540,
    title: "Sonic 2 UMZ",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-umz.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-umz.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1541,
    title: "Sonic 2 XL",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-xl.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-xl.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1542,
    title: "Sonic 2, but Keep Tails or Else",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-but-keep-tails-or-else.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-but-keep-tails-or-else.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1543,
    title: "Sonic 2: Black Guy Singing Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-black-guy-singing-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-black-guy-singing-edition.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1544,
    title: "Sonic 2: Forces Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-forces-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-forces-edition.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1545,
    title: "Sonic 2: Return of Shadow",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-2-return-of-shadow.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-2-return-of-shadow.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1546,
    title: "Sonic 3 Resort Island",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-3-resort-island.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-3-resort-island.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1547,
    title: "Sonic 3: D.A. Garden Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-3-d-a-garden-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-3-d-a-garden-edition.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1548,
    title: "Sonic Boom",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-boom.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-boom.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1549,
    title: "Sonic CaDa",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-cada.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-cada.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1550,
    title: "Sonic Delta Origins",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-delta-origins.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-delta-origins.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1551,
    title: "Sonic Erazor",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-erazor.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-erazor.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1552,
    title: "Sonic Neon: The Trial",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sonic-neon-the-trial.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-neon-the-trial.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1553,
    title: "Sonic on Bird Hill Island",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-on-bird-hill-island.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-on-bird-hill-island.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1554,
    title: "Sonic Pocket Adventure",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-pocket-adventure.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-pocket-adventure.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1555,
    title: "Sonic Primo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-primo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-primo.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1556,
    title: "Sonic Rush Adventure",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-rush-adventure.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-rush-adventure.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1557,
    title: "Sonic Scorched Quest",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-scorched-quest.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-scorched-quest.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1558,
    title: "Sonic Sudoku",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-sudoku.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-sudoku.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1559,
    title: "Sonic the Hedgehog (GBA)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-the-hedgehog-gba.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-the-hedgehog-gba.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1560,
    title: "Sonic the Hedgehog: Cheap Imitation",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-the-hedgehog-cheap-imitation.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-the-hedgehog-cheap-imitation.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1561,
    title: "Sonic Time Twisted",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-time-twisted.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-time-twisted.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1562,
    title: "Sonic's Fun and Easy Adventure",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonics-fun-and-easy-adventure.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonics-fun-and-easy-adventure.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1563,
    title: "Sonic, but Jumping Randomizes the Level",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-but-jumping-randomizes-the-level.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-but-jumping-randomizes-the-level.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1564,
    title: "Sonic.SMD",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-smd.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-smd.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1565,
    title: "Sonic: Painful World Spikes Kaizo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-painful-world-spikes-kaizo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-painful-world-spikes-kaizo.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1566,
    title: "Sonic: The Return of Painful World Spikes Kaizo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sonic-the-return-of-painful-world-spikes-kaizo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonic-the-return-of-painful-world-spikes-kaizo.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1567,
    title: "Sonicu the Cubehog",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sonicu-the-cubehog.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sonicu-the-cubehog.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1568,
    title: "South Park 64",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/south-park-64.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/south-park-64.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1569,
    title: "Sprunki Bad Apple",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sprunki-bad-apple.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sprunki-bad-apple.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1570,
    title: "Sprunki Levan Polkka",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sprunki-levan-polkka.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sprunki-levan-polkka.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1571,
    title: "Sprunki Mesmerizer",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/sprunki-mesmerizer.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sprunki-mesmerizer.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1572,
    title: "Sprunki Plushies Treatment",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sprunki-plushies-treatment.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sprunki-plushies-treatment.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1573,
    title: "St Andrews: Eikou to Rekishi no Old Course",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/st-andrews-eikou-to-rekishi-no-old-course.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/st-andrews-eikou-to-rekishi-no-old-course.html",
    categories: ["Sports", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1574,
    title: "Starlight Street",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/starlight-street.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/starlight-street.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1575,
    title: "StickRPG Complete",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/stickrpg-complete.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/stickrpg-complete.html",
    categories: ["RPG & Adventure", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1576,
    title: "Striker Dummies",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/striker-dummies.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/striker-dummies.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1577,
    title: "Sugary Spire: UNHAM",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/sugary-spire-unham.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/sugary-spire-unham.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1578,
    title: "Switchblade",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/switchblade.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/switchblade.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1579,
    title: "T Cubed",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/t-cubed.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/t-cubed.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1580,
    title: "Tails in An Ordinary Sonic ROM Hack",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/tails-in-an-ordinary-sonic-rom-hack.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/tails-in-an-ordinary-sonic-rom-hack.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1581,
    title: "The Binding of Isaac: Wrath of the Lamb",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/the-binding-of-isaac-wrath-of-the-lamb.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/the-binding-of-isaac-wrath-of-the-lamb.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1582,
    title: "The Math Is Leaking",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/the-math-is-leaking.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/the-math-is-leaking.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1583,
    title: "The Peacekeeper",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/the-peacekeeper.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/the-peacekeeper.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1584,
    title: "The Sprinting Bear5",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/the-sprinting-bear5.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/the-sprinting-bear5.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1585,
    title: "THREE",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/three.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/three.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1586,
    title: "Tony Hawk's Pro Skater 2 (GBA)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/tony-hawks-pro-skater-2-gba.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/tony-hawks-pro-skater-2-gba.html",
    categories: ["Console Classics", "Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1587,
    title: "Tony Hawk's Pro Skater 4 (GBA)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/tony-hawks-pro-skater-4-gba.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/tony-hawks-pro-skater-4-gba.html",
    categories: ["Console Classics", "Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1588,
    title: "Tony Hawk's Pro Skater Underground (GBA)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/tony-hawks-pro-skater-underground-gba.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/tony-hawks-pro-skater-underground-gba.html",
    categories: ["Console Classics", "Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1589,
    title: "Touhou 2 Touhou-Fuumaroku",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/touhou-2-touhou-fuumaroku.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/touhou-2-touhou-fuumaroku.html",
    categories: ["Console Classics", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1590,
    title: "Touhou 3 Touhou-Yumejikuu",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/touhou-3-touhou-yumejikuu.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/touhou-3-touhou-yumejikuu.html",
    categories: ["Console Classics", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1591,
    title: "Touhou 4 Touhou-Gensokyou",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/touhou-4-touhou-gensokyou.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/touhou-4-touhou-gensokyou.html",
    categories: ["Console Classics", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1592,
    title: "Touhou 5 Touhou-Kaikidan",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/touhou-5-touhou-kaikidan.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/touhou-5-touhou-kaikidan.html",
    categories: ["Shooter", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1593,
    title: "TouhouBox Sprunki: Flowering Night",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/touhoubox-sprunki-flowering-night.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/touhoubox-sprunki-flowering-night.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1594,
    title: "Toy Story",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/toy-story.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/toy-story.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1595,
    title: "Treacherous Trials Plus",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/treacherous-trials-plus.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/treacherous-trials-plus.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1596,
    title: "Ultima I: The First Age of Darkness",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/ultima-i-the-first-age-of-darkness.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ultima-i-the-first-age-of-darkness.html",
    categories: ["RPG & Adventure", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1597,
    title: "Ultimate Mortal Kombat 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@9283800e6d122b036f41ce83c9b6156079ff1dcf/covers/ultimate-mortal-kombat-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/ultimate-mortal-kombat-3.html",
    categories: ["Console Classics", "Fighting"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1598,
    title: "Uncanny Cat Golf",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/uncanny-cat-golf.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/uncanny-cat-golf.html",
    categories: ["Sports", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1599,
    title: "Undertale 10th Anniversary",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/undertale-10th-anniversary.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/undertale-10th-anniversary.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1600,
    title: "Undertale Stronger Monster",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/undertale-stronger-monster.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/undertale-stronger-monster.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1601,
    title: "Undertale vs. Gojo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/undertale-vs-gojo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/undertale-vs-gojo.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1602,
    title: "Undyne the Undying [Hard mode]",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/undyne-the-undying-hard-mode.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/undyne-the-undying-hard-mode.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1603,
    title: "Volley Random",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/volley-random.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/volley-random.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1604,
    title: "Where's Baldi?",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/wheres-baldi.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/wheres-baldi.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1605,
    title: "Willy's Workplace",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/willys-workplace.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/willys-workplace.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1606,
    title: "Winx Club",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/winx-club.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/winx-club.html",
    categories: ["Cartoons & TV", "Console Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1607,
    title: "WitchCraft TD",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/witchcraft-td.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/witchcraft-td.html",
    categories: ["Tower Defense"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1608,
    title: "WWF No Mercy",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/covers/wwf-no-mercy.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@57038d55b4b3bfe5ba71d8946f8c1cca4e2ecd16/2026uploads/dk/wwf-no-mercy.html",
    categories: ["Console Classics", "Fighting"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1609,
    title: "-3 (Minus 3)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/3-minus-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/3-minus-3.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1610,
    title: "-3 Remastered (Minus 3 Remastered)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/3-remastered-minus-3-remastered.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/3-remastered-minus-3-remastered.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1611,
    title: "-b (Minus B)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/b-minus-b.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/b-minus-b.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1612,
    title: "1v1.LOL Reloaded",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/1v1-lol-reloaded.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/1v1-lol-reloaded.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1613,
    title: "3Dash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/3dash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/3dash.html",
    categories: ["Rhythm & Music", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1614,
    title: "60 Second Santa Run",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/60-second-santa-run.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/60-second-santa-run.html",
    categories: ["Funny & Weird", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1615,
    title: "99 Nights in The Forest",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/99-nights-in-the-forest.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/99-nights-in-the-forest.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1616,
    title: "Academytale",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/academytale.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/academytale.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1617,
    title: "Baby Sniper In Vietnam",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/baby-sniper-in-vietnam.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/baby-sniper-in-vietnam.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1618,
    title: "Baldi 2 Cracked",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/baldi-2-cracked.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/baldi-2-cracked.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1619,
    title: "Baldi's Basics Full Game Public Demo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/baldis-basics-full-game-public-demo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/baldis-basics-full-game-public-demo.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1620,
    title: "Baldi's Basics in Minigames 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/baldis-basics-in-minigames-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/baldis-basics-in-minigames-2.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1621,
    title: "Baldi's Basics: Teaching on Twos",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/baldis-basics-teaching-on-twos.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/baldis-basics-teaching-on-twos.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1622,
    title: "Basic'9 Re-Take",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/basic9-re-take.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/basic9-re-take.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1623,
    title: "Big Money!",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/big-money.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/big-money.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1624,
    title: "Bottle Flip 3D",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/bottle-flip-3d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/bottle-flip-3d.html",
    categories: ["Skill & Reflex"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1625,
    title: "Chain-Chillas",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/chain-chillas.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/chain-chillas.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1626,
    title: "Chargo Cubed Extend 6x9",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/chargo-cubed-extend-6x9.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/chargo-cubed-extend-6x9.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1627,
    title: "Dandy's World (Clone)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/dandys-world-clone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/dandys-world-clone.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1628,
    title: "DEAD PLATE",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/dead-plate.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/dead-plate.html",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1629,
    title: "Debut Sonic in GLP2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/debut-sonic-in-glp2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/debut-sonic-in-glp2.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1630,
    title: "DeltaBosses",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltabosses.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltabosses.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1631,
    title: "Deltarune: A Different Snowgrave",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-a-different-snowgrave.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-a-different-snowgrave.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1632,
    title: "Deltarune: Cat and Mouse",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-cat-and-mouse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-cat-and-mouse.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1633,
    title: "Deltarune: Family Guy over 7 Flowers",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-family-guy-over-7-flowers.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-family-guy-over-7-flowers.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1634,
    title: "Deltarune: Fight Simulator",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-fight-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-fight-simulator.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1635,
    title: "Deltarune: Free her",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-free-her.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-free-her.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1636,
    title: "Deltarune: Full Roaring Knight Remake",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-full-roaring-knight-remake.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-full-roaring-knight-remake.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1637,
    title: "Deltarune: Knight Rematch",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-knight-rematch.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-knight-rematch.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1638,
    title: "Deltarune: Mike's Big Showdown",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-mikes-big-showdown.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-mikes-big-showdown.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1639,
    title: "Deltarune: Ralsei Flirts With Kris",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-ralsei-flirts-with-kris.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-ralsei-flirts-with-kris.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1640,
    title: "Deltarune: Resolve",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-resolve.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-resolve.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1641,
    title: "Deltarune: VS. Susie (Normal)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-vs-susie-normal.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-vs-susie-normal.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1642,
    title: "Deltarune: VS. Susie (Weird)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/deltarune-vs-susie-weird.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/deltarune-vs-susie-weird.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1643,
    title: "Device Knight",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/device-knight.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/device-knight.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1644,
    title: "Doomori",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/doomori.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/doomori.html",
    categories: ["Horror", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1645,
    title: "Exit Path",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/exit-path.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/exit-path.html",
    categories: ["Platformer", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1646,
    title: "Exit the Backrooms: Level 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/exit-the-backrooms-level-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/exit-the-backrooms-level-2.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1647,
    title: "Exit the Backrooms: Level Fun",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/exit-the-backrooms-level-fun.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/exit-the-backrooms-level-fun.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1648,
    title: "Five Fights at Freddy's",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/five-fights-at-freddys.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/five-fights-at-freddys.html",
    categories: ["Fighting", "Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1649,
    title: "FNAF 6: Pizzeria Simulator",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnaf-6-pizzeria-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnaf-6-pizzeria-simulator.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1650,
    title: "FNAF 6: Salvage Room",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnaf-6-salvage-room.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnaf-6-salvage-room.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1651,
    title: "FNAF World",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnaf-world.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnaf-world.html",
    categories: ["RPG & Adventure"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1652,
    title: "FNAF: Escape from Bunker!",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnaf-escape-from-bunker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnaf-escape-from-bunker.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1653,
    title: "FNAF: Ultimate Custom Night",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnaf-ultimate-custom-night.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnaf-ultimate-custom-night.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1654,
    title: "FNF: Below the Depths",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-below-the-depths.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@5f6dfe920986ab622449d89bea91eec1bbfbd49e/fnf-below-the-depths.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1655,
    title: "FNF: Creepypasta JP",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-creepypasta-jp.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-creepypasta-jp.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1656,
    title: "FNF: Gumballs",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-gumballs.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-gumballs.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1657,
    title: "FNF: Rev-Mixed",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-rev-mixed.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-rev-mixed.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1658,
    title: "FNF: VS. BopCity",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-bopcity.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-bopcity.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1659,
    title: "FNF: VS. Henry Stickmin V4",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-henry-stickmin-v4.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-henry-stickmin-v4.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1660,
    title: "FNF: VS. Impostor B-Sides",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-impostor-b-sides.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-impostor-b-sides.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1661,
    title: "FNF: VS. Impostor: Alternated",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-impostor-alternated.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-impostor-alternated.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1662,
    title: "FNF: VS. Mario Ultra Rebooted",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-mario-ultra-rebooted.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-mario-ultra-rebooted.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1663,
    title: "FNF: VS. Seek's Cool Deltarune Mod",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-seeks-cool-deltarune-mod.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-seeks-cool-deltarune-mod.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1664,
    title: "FNF: VS. Shucks V2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-shucks-v2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-shucks-v2.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1665,
    title: "FNF: VS. Sonic.exe 3.0/4.0",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-sonic-exe-3-0-4-0.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-sonic-exe-3-0-4-0.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1666,
    title: "FNF: VS. Sunday Remastered HD",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fnf-vs-sunday-remastered-hd.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fnf-vs-sunday-remastered-hd.html",
    categories: ["FNF Mods", "FNF Remixes"],
    isHidden: true, // the same mod as "FNF: VS. Sunday"
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1667,
    title: "Fundamental Paper Novel",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/fundamental-paper-novel.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/fundamental-paper-novel.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1668,
    title: "Gabriel's Awesome Schoolhouse",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/gabriels-awesome-schoolhouse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/gabriels-awesome-schoolhouse.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1669,
    title: "Garten of Banban 2D",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/garten-of-banban-2d.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/garten-of-banban-2d.html",
    categories: ["Horror", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1670,
    title: "Geometry Dash Breeze",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/geometry-dash-breeze.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/geometry-dash-breeze.html",
    categories: ["Rhythm & Music", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1671,
    title: "Gilla (Clone)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/gilla-clone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/gilla-clone.html",
    categories: ["Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1672,
    title: "Hawk Tuah Breakout",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/hawk-tuah-breakout.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/hawk-tuah-breakout.html",
    categories: ["Arcade", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1673,
    title: "How to Date an Entity (and stay alive)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/how-to-date-an-entity-and-stay-alive.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/how-to-date-an-entity-and-stay-alive.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1674,
    title: "Hurricane Outbreak",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/hurricane-outbreak.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/hurricane-outbreak.html",
    categories: ["Horror", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1675,
    title: "Incredibox: Abgerny",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/incredibox-abgerny.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/incredibox-abgerny.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1676,
    title: "Incredibox: Brunki",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/incredibox-brunki.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/incredibox-brunki.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1677,
    title: "Incredibox: Kats",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/incredibox-kats.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/incredibox-kats.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1678,
    title: "INSOMNIARY",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/insomniary.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/insomniary.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1679,
    title: "Kat Basic 3D Remaster",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/kat-basic-3d-remaster.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/kat-basic-3d-remaster.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1680,
    title: "Little Chef",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/little-chef.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/little-chef.html",
    categories: ["Cooking"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1681,
    title: "Low Knight",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/low-knight.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/low-knight.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1682,
    title: "Madness Combat FPS: Fueled by Hotdogs",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/madness-combat-fps-fueled-by-hotdogs.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/madness-combat-fps-fueled-by-hotdogs.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1683,
    title: "MegaChess",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/megachess.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/megachess.html",
    categories: ["Board, Card & Word"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1684,
    title: "Nate Hand Gesture",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/nate-hand-gesture.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/nate-hand-gesture.html",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1685,
    title: "Neon Tide",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/neon-tide.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/neon-tide.html",
    categories: ["Racing & Driving"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1686,
    title: "Nightwatch Duties at Freddy's",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/nightwatch-duties-at-freddys.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/nightwatch-duties-at-freddys.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1687,
    title: "Parodybox Sprunki",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/parodybox-sprunki.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/parodybox-sprunki.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1688,
    title: "Princess Sakura's Eternal Battle",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/princess-sakuras-eternal-battle.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/princess-sakuras-eternal-battle.html",
    categories: ["Fighting"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1689,
    title: "Raldi's Crackhouse",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/raldis-crackhouse.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/raldis-crackhouse.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1690,
    title: "Ravenbase",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/ravenbase.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/ravenbase.html",
    categories: ["Horror", "Shooter"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1691,
    title: "ROAM0120.exe",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/roam0120-exe.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/roam0120-exe.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1692,
    title: "Robbie Horror: Herobrine's Maze",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/robbie-horror-herobrines-maze.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/robbie-horror-herobrines-maze.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1693,
    title: "Robbie vs Slender: Forest Escape",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/robbie-vs-slender-forest-escape.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/robbie-vs-slender-forest-escape.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1694,
    title: "Robotnik's Revenge",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/robotniks-revenge.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/robotniks-revenge.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1695,
    title: "Run 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/run-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/run-3.html",
    categories: ["Skill & Reflex", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1696,
    title: "Saihate Station",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/saihate-station.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/saihate-station.html",
    categories: ["Story & Visual Novel"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1697,
    title: "SCP: Survive",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/scp-survive.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/scp-survive.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1698,
    title: "Somniphobia Dusttale",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/somniphobia-dusttale.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/somniphobia-dusttale.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1699,
    title: "Sonic 1 DLCM Remaster",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-1-dlcm-remaster.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-1-dlcm-remaster.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1700,
    title: "Sonic Renovation - Gold Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-renovation-gold-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-renovation-gold-edition.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1701,
    title: "Sonic Vania",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-vania.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-vania.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1702,
    title: "Sonic Virtual Adventure",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-virtual-adventure.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-virtual-adventure.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1703,
    title: "Sonic VR",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-vr.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-vr.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1704,
    title: "Sonic Winter Adventures",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-winter-adventures.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-winter-adventures.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1705,
    title: "Sonic Worlds Next",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-worlds-next.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-worlds-next.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1706,
    title: "Sonic.exe (Original)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-exe-original.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-exe-original.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1707,
    title: "Sonic: Large Levels Tech Demo",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sonic-large-levels-tech-demo.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sonic-large-levels-tech-demo.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1708,
    title: "Sprunked",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunked.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunked.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1709,
    title: "Sprunki 1996",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-1996.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-1996.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1710,
    title: "Sprunki 5hifted",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-5hifted.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-5hifted.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1711,
    title: "Sprunki Girl A",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-girl-a.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-girl-a.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1712,
    title: "Sprunki Green Graveyard",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-green-graveyard.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-green-graveyard.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1713,
    title: "Sprunki Looping the Rooms",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-looping-the-rooms.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-looping-the-rooms.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1714,
    title: "Sprunki Night of Knights",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-night-of-knights.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-night-of-knights.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1715,
    title: "Sprunki Phase 3 - Remastered",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-phase-3-remastered.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-phase-3-remastered.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1716,
    title: "Sprunki Phase 3 DEFINITIVE",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-phase-3-definitive.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-phase-3-definitive.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1717,
    title: "Sprunki Phase 4 Out of The Box",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-phase-4-out-of-the-box.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-phase-4-out-of-the-box.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1718,
    title: "Sprunki Phase 6 Out of The Box",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-phase-6-out-of-the-box.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-phase-6-out-of-the-box.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1719,
    title: "Sprunki Retake",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-retake.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-retake.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1720,
    title: "Sprunki Retake Grey Update (Regretful)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-retake-grey-update-regretful.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-retake-grey-update-regretful.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1721,
    title: "Sprunki Sinner Edition",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-sinner-edition.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-sinner-edition.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1722,
    title: "Sprunki Swap Retextured",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-swap-retextured.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-swap-retextured.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1723,
    title: "Sprunki.msi",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-msi.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-msi.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1724,
    title: "Sprunki: Crazy's Realm Remake",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-crazys-realm-remake.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-crazys-realm-remake.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1725,
    title: "Sprunki: Durple Treatment",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/sprunki-durple-treatment.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/sprunki-durple-treatment.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1726,
    title: "Super Pickleball Adventure",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/super-pickleball-adventure.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/super-pickleball-adventure.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1727,
    title: "Tails: Cosmic Rush",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/tails-cosmic-rush.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/tails-cosmic-rush.html",
    categories: ["Mario & Sonic", "Flash Classics"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1728,
    title: "The Green Hill 8",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/the-green-hill-8.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/the-green-hill-8.html",
    categories: ["Mario & Sonic", "Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1729,
    title: "The One Fish",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/the-one-fish.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/the-one-fish.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1730,
    title: "Treacherous Trials",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/treacherous-trials.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/treacherous-trials.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1731,
    title: "Undertale 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undertale-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undertale-2.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1732,
    title: "Undertale Rejuvenation",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undertale-rejuvenation.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undertale-rejuvenation.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1733,
    title: "Undertale Ultra Sans",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undertale-ultra-sans.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undertale-ultra-sans.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1734,
    title: "Undertale Yellow",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undertale-yellow.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undertale-yellow.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1735,
    title: "Undertale: Last Breath Phase 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undertale-last-breath-phase-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undertale-last-breath-phase-3.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1736,
    title: "Undertale: Promised",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undertale-promised.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undertale-promised.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1737,
    title: "Undyne Simulator",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/undyne-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/undyne-simulator.html",
    categories: ["RPG & Adventure", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1738,
    title: "Uvuvwevwevwe Onyetenvewve Ugwemubwem Osas",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/uvuvwevwevwe-onyetenvewve-ugwemubwem-osas.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/uvuvwevwevwe-onyetenvewve-ugwemubwem-osas.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1739,
    title: "Vocaloidbox Sprunki Want To Be Cremated",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/vocaloidbox-sprunki-want-to-be-cremated.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/vocaloidbox-sprunki-want-to-be-cremated.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1740,
    title: "WebOsz",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/webosz.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/webosz.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1741,
    title: "Xor",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/xor.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/xor.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1742,
    title: "Yandere Simulator (Newer Version)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/covers/yandere-simulator-newer-version.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@b6f4e98951c01b1a8963a546e50a60921b5864b5/2026uploads/dk/yandere-simulator-newer-version.html",
    categories: ["Simulation"],
    isNew: false,
    added: "2026-12-27"
  },
  {
    id: 1743,
    title: "A Bite at Freddy's",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/a-bite-at-freddys.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/a-bite-at-freddys.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1744,
    title: "Abandoned",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/abandoned.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/abandoned.html",
    categories: ["Flash Classics", "Puzzle"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1745,
    title: "Achilles 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/achilles-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/achilles-2.html",
    categories: ["Flash Classics", "Fighting"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1746,
    title: "Age of War 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/age-of-war-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/age-of-war-2.html",
    categories: ["Flash Classics", "Strategy"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1747,
    title: "Apple Shooter",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/apple-shooter.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/apple-shooter.html",
    categories: ["Flash Classics", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1748,
    title: "Apple Worm",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/apple-worm.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/apple-worm.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1749,
    title: "Bart Bash",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/bart-bash.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/bart-bash.html",
    categories: ["Cartoons & TV", "Action"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1750,
    title: "Big Shot Boxing",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/big-shot-boxing.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/big-shot-boxing.html",
    categories: ["Sports", "Fighting"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1751,
    title: "Blumgi Rocket",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/blumgi-rocket.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@bd7efe086e853be0481eb08c1c7b8798a1fe6d5b/2026uploads/nt/blumgi-rocket.html",
    categories: ["Racing & Driving", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1752,
    title: "Boxing Live 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/boxing-live-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/boxing-live-2.html",
    categories: ["Sports", "Fighting"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1753,
    title: "Brawl Simulator",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/brawl-simulator.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/brawl-simulator.html",
    categories: ["Simulation", "Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1754,
    title: "Buster Jam",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/buster-jam.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/buster-jam.html",
    categories: ["Action"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1755,
    title: "Cheese Rolling",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/cheese-rolling.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/cheese-rolling.html",
    categories: ["Funny & Weird", "Racing & Driving"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1756,
    title: "Cleggy Car",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/cleggy-car.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/cleggy-car.html",
    categories: ["Racing & Driving", "Funny & Weird"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1757,
    title: "Customer Support",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/customer-support.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/customer-support.html",
    categories: ["Horror", "Simulation"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1758,
    title: "Deepest Sword",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/deepest-sword.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/deepest-sword.html",
    categories: ["Platformer", "Funny & Weird"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1759,
    title: "Dodge Ball",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/dodge-ball.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/dodge-ball.html",
    categories: ["Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1760,
    title: "Douchebag Life",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/douchebag-life.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/douchebag-life.html",
    categories: ["Flash Classics", "Funny & Weird"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1761,
    title: "Earn to Die",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/earn-to-die.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/earn-to-die.html",
    categories: ["Racing & Driving", "Flash Classics"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1762,
    title: "Earn to Die 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/earn-to-die-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/earn-to-die-2.html",
    categories: ["Racing & Driving", "Flash Classics"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1763,
    title: "Eat the Rich",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/eat-the-rich.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/eat-the-rich.html",
    categories: ["Funny & Weird", "Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1764,
    title: "Escape Road 3",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/escape-road-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/escape-road-3.html",
    categories: ["Racing & Driving", "Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1765,
    title: "Escape Road City 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/escape-road-city-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/escape-road-city-2.html",
    categories: ["Racing & Driving", "Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1766,
    title: "Fear Assessment",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/fear-assessment.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/fear-assessment.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1767,
    title: "Five Nights at Candy's",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/five-nights-at-candys.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/five-nights-at-candys.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1768,
    title: "Five Nights at Candy's 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/five-nights-at-candys-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/five-nights-at-candys-2.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1769,
    title: "Flying Gorilla",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/flying-gorilla.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/flying-gorilla.html",
    categories: ["Arcade", "Funny & Weird"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1770,
    title: "Going Balls",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/going-balls.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/going-balls.html",
    categories: ["Skill & Reflex", "Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1771,
    title: "Helltaker",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/helltaker.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/helltaker.html",
    categories: ["Puzzle", "Story & Visual Novel"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1772,
    title: "Hole.io",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/hole-io.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/hole-io.html",
    categories: ["Multiplayer & .io", "Arcade"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1773,
    title: "Horror Tale",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/horror-tale.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/horror-tale.html",
    categories: ["Horror"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1774,
    title: "Hypper Sandbox",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/hypper-sandbox.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/hypper-sandbox.html",
    categories: ["Sandbox"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1775,
    title: "Into Space 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/into-space-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/into-space-2.html",
    categories: ["Flash Classics", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1776,
    title: "La Madriguera",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/la-madriguera.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/la-madriguera.html",
    categories: ["Platformer"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1777,
    title: "Little Alchemy 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/little-alchemy-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/little-alchemy-2.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1778,
    title: "Madness Interactive",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/madness-interactive.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/madness-interactive.html",
    categories: ["Flash Classics", "Shooter"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1779,
    title: "NoomiClone",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/noomiclone.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/noomiclone.html",
    categories: ["Simulation", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1780,
    title: "Overburden",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/overburden.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/overburden.html",
    categories: ["Horror", "Simulation"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1781,
    title: "Recoil",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/recoil.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/recoil.html",
    categories: ["Shooter", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1782,
    title: "Running Fred",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/running-fred.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/running-fred.html",
    categories: ["Horror", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1783,
    title: "Scary Shawarma",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/scary-shawarma.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/scary-shawarma.html",
    categories: ["Horror", "Cooking"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1784,
    title: "Short Life",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/short-life.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/short-life.html",
    categories: ["Funny & Weird", "Platformer"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1785,
    title: "Sprinter",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/sprinter.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/sprinter.html",
    categories: ["Flash Classics", "Sports"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1786,
    title: "Stacktris",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/stacktris.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/stacktris.html",
    categories: ["Puzzle"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1787,
    title: "Stickman Fight Ragdoll",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/stickman-fight-ragdoll.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@bd7efe086e853be0481eb08c1c7b8798a1fe6d5b/2026uploads/nt/stickman-fight-ragdoll.html",
    categories: ["Fighting"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1788,
    title: "Super Falling Fred",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/super-falling-fred.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/super-falling-fred.html",
    categories: ["Horror", "Skill & Reflex"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1789,
    title: "Table Tennis World Tour",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/table-tennis-world-tour.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/table-tennis-world-tour.html",
    categories: ["Sports"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1790,
    title: "Tempoverdose",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/tempoverdose.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/tempoverdose.html",
    categories: ["Rhythm & Music"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1791,
    title: "Time Shooter 3: SWAT",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/time-shooter-3-swat.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/time-shooter-3-swat.html",
    categories: ["Shooter"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1792,
    title: "Tung Sahur Horror",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/tung-sahur-horror.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/tung-sahur-horror.html",
    categories: ["Horror", "Funny & Weird"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1793,
    title: "Wheelie Bike 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/wheelie-bike-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@bd7efe086e853be0481eb08c1c7b8798a1fe6d5b/2026uploads/nt/wheelie-bike-2.html",
    categories: ["Skill & Reflex", "Racing & Driving"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1794,
    title: "Wrassling",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/wrassling.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/wrassling.html",
    categories: ["Fighting", "2 Player"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1795,
    title: "Zombocalypse 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/covers/zombocalypse-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@02fe3516233d29926445e9817fc23dfb2ce24219/2026uploads/nt/zombocalypse-2.html",
    categories: ["Flash Classics", "Shooter"],
    isNew: false,
    added: "2026-12-28"
  },
  {
    id: 1796,
    title: "FNF: Crossed Out",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/covers/fnf-crossed-out.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-crossed-out.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1797,
    title: "FNF: Rush (Sonic vs. Blaze)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-rush-sonic-vs-blaze.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-rush-sonic-vs-blaze.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1798,
    title: "FNF: Sprunki Oneshot",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-sprunki-oneshot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-sprunki-oneshot.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1799,
    title: "FNF: VS. Jesus Christ: Funked Birth",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-vs-jesus-christ-funked-birth.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-vs-jesus-christ-funked-birth.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1800,
    title: "FNF: VS. John Doe Oneshot",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-vs-john-doe-oneshot.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-vs-john-doe-oneshot.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1806,
    title: "FNF: Apple 3.0.0.0.0",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/covers/fnf-apple-3.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-apple-3.html",
    categories: ["FNF Mods"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1807,
    title: "FNF: Saturday Morning Alive",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-saturday-morning-alive.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-saturday-morning-alive.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1808,
    title: "FNF: evil-b01-k1ll3r",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-evil-b01-k1ll3r.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@93083fb591994c7eaf9a430396154b85c28ccb6d/fnf-evil-b01-k1ll3r.html",
    categories: ["FNF Mods"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1809,
    title: "FNF: Golden Apple (Jayz Engine)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-golden-apple.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@d08016184e1b81dc992892bd6da8b373a9275287/fnf-golden-apple.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1810,
    title: "FNF: Fruit Ninja Mod (Cancelled Build)",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-fruit-ninja.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-fruit-ninja.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1811,
    title: "FNF: Identity Fraud V2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-identity-fraud.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-identity-fraud.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1812,
    title: "FNF: Ronezkj15 & Spurk Mod",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-ronezkj15-and-spurk.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-ronezkj15-and-spurk.html",
    categories: ["FNF Mods"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1813,
    title: "FNF: VS. Fly V1.5",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-vs-fly.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-vs-fly.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1814,
    title: "FNF: VS. Nonsense V2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-vs-nonsense-v2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-vs-nonsense-v2.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1815,
    title: "FNF: VS. Ronald McDonald: McMadness",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-vs-ronald-mcdonald.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-vs-ronald-mcdonald.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1816,
    title: "FNF: VS. Sonic.exe Unofficial",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-vs-sonic-exe-unofficial.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-vs-sonic-exe-unofficial.html",
    categories: ["FNF Mods", "FNF Horror", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1817,
    title: "FNF: Wednesday's Infidelity Part 2",
    image: "https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/HTMLFILES@c8dbd49cdaff1875ae3f7621c29544cac5f5204e/covers/fnf-wednesdays-infidelity-part-2.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@53b903ca802acb7823599588c807fda3127a60fe/fnf-wednesdays-infidelity-part-2.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1818,
    title: "FNF: Animation vs. Friday Night Funkin'",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@7928d4b1c2b0860335b66bea7de7a1a6635b4534/covers/fnf-animation-vs-fnf.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@7928d4b1c2b0860335b66bea7de7a1a6635b4534/fnf-animation-vs-fnf.html",
    categories: ["FNF Mods", "FNF Cartoons & Games"],
    isNew: true,
    added: "2026-12-30"
  },
  {
    id: 1819,
    title: "FNF: Dark Sheep with Modchart",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@3d5addd9411d949ab01ec3365e78b437e1742cec/covers/fnf-dark-sheep-with-modchart.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@3d5addd9411d949ab01ec3365e78b437e1742cec/fnf-dark-sheep-with-modchart.html",
    categories: ["FNF Mods"],
    isNew: true,
    added: "2026-12-31"
  },
  {
    id: 1820,
    title: "FNF: Dead Air",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/covers/fnf-dead-air.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/fnf-dead-air.html",
    categories: ["FNF Mods", "FNF Horror"],
    isNew: true,
    added: "2027-01-01"
  },
  {
    id: 1821,
    title: "FNF: Goodbye World",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/covers/fnf-goodbye-world.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/fnf-goodbye-world.html",
    categories: ["FNF Mods"],
    isNew: true,
    added: "2027-01-01"
  },
  {
    id: 1822,
    title: "FNF: Pico VS. Tankman: Familiar Encounters",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/covers/fnf-pico-vs-tankman-familiar-encounters.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/fnf-pico-vs-tankman-familiar-encounters.html",
    categories: ["FNF Mods"],
    isNew: true,
    added: "2027-01-01"
  },
  {
    id: 1823,
    title: "FNF: VS. Longest Solo Ever (LSE)",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/covers/fnf-vs-longest-solo-ever.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/fnf-vs-longest-solo-ever.html",
    categories: ["FNF Mods", "FNF Original Characters"],
    isNew: true,
    added: "2027-01-01"
  },
  {
    id: 1824,
    title: "FNF: VS. Peppa Pig: Muddy Puddles Funkin'",
    image: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/covers/fnf-vs-peppa-pig-muddy-puddles.jpg",
    url: "https://testingcf.jsdelivr.net/gh/aDiesmos/2027-games@1fb95bf0de755aecd00f6dc68bb172a9e929a3f1/fnf-vs-peppa-pig-muddy-puddles.html",
    categories: ["FNF Mods", "FNF Cartoons & Games", "FNF Horror"],
    isNew: true,
    added: "2027-01-01"
  }
].filter(game => !game.isHidden);

/* PLAY COUNTS: made by tools/diesmos-plays.py from jsDelivr downloads in 2025 and 2026. game id: plays.
 * Newer days are added in the visitor's browser, so this only needs a refresh about once a year. */
const PLAY_COUNTS_UNTIL = '2026-12-25';
const PLAY_COUNTS = {2:132,3:168,4:158,6:71,7:346,9:104,11:112,12:53,13:24,18:30,20:88,28:35,30:12,33:12,35:110,37:21,38:41,39:46,40:113,42:18,74:46,75:42,76:54,77:58,78:37,80:27,84:43,85:43,86:558,87:143,88:201,89:85,90:49,91:90,92:25,127:114,132:58,133:19,134:91,136:24,137:36,138:34,140:54,141:35,142:132,144:53,145:64,147:22,148:14,149:72,150:25,151:27,153:56,154:41,156:46,159:60,162:43,163:31,166:91,167:43,169:131,170:364,171:100,172:132,173:37,175:1,178:297,182:122,183:96,185:46,187:715,189:460,190:203,192:243,193:253,197:206,199:598,200:447,201:471,202:115,203:83,204:91,205:275,206:68,207:16,208:41,209:21,210:77,211:43,212:634,213:712,214:237,217:348,218:662,219:191,220:189,222:177,223:271,224:213,225:60,226:135,227:48,229:43,230:85,231:45,232:91,233:81,234:32,235:295,236:42,238:60,239:81,242:264,243:163,244:120,245:56,246:123,247:86,248:84,249:131,250:27,251:18,252:60,254:80,256:48,257:1244,258:78,259:162,260:370,261:64,262:33,263:113,264:472,265:62,267:15,268:70,270:232,271:219,272:80,273:163,274:393,275:44,276:70,277:50,279:169,280:442,281:43,282:11,284:27,285:1456,286:1122,287:33,288:30,289:39,290:73,292:23,293:67,294:185,295:125,296:51,298:175,299:28,300:110,301:57,302:135,303:196,304:30,305:27,306:25,307:31,309:1,310:73,311:128,313:40,314:60,315:40,318:34,319:148,321:513,323:2,326:50,327:61,328:37,331:81,332:34,333:27,334:11,335:65,336:44,337:11,338:28,339:69,340:54,341:84,342:38,343:70,344:140,345:92,347:40,348:473,349:215,350:111,351:165,354:30,355:241,356:86,357:109,358:92,359:91,360:45,361:69,362:50,363:78,364:64,365:27,367:40,368:70,369:70,370:99,371:179,372:67,373:24,374:111,375:64,376:38,377:56,378:72,379:21,380:28,382:74,384:101,385:173,386:23,387:46,388:27,389:50,390:169,392:36,393:63,394:68,395:1,396:46,397:57,398:78,401:105,402:101,403:33,404:55,405:155,406:131,407:104,408:37,409:53,410:86,411:33,412:71,413:33,414:36,415:32,416:90,417:57,419:79,420:163,422:80,423:25,424:88,425:30,426:109,427:77,428:66,429:86,430:169,431:75,432:104,433:45,434:73,435:91,436:45,437:15,438:53,440:41,441:101,444:58,445:162,446:155,447:138,448:45,449:35,450:187,451:23,452:54,453:90,454:238,455:9,456:88,457:86,458:153,459:63,460:125,461:159,462:201,464:241,466:182,467:83,471:43,472:74,474:33,475:75,477:186,479:37,480:30,481:53,482:33,485:455,486:60,487:49,488:150,489:135,490:110,491:49,492:26,493:181,494:20,495:149,496:35,497:82,498:252,499:104,500:94,502:29,503:15,504:246,507:96,508:47,509:120,510:58,511:89,512:172,513:24,514:289,515:66,516:104,517:36,518:23,519:130,521:214,522:195,523:79,524:67,525:87,526:258,527:136,528:106,529:31,530:44,531:63,532:70,533:33,534:28,535:36,536:69,537:127,538:119,539:145,540:52,541:173,542:605,544:826,545:436,546:54,547:40,548:92,549:17,550:31,552:351,554:1955,555:502,556:302,560:156,561:38,563:109,566:126,567:28,568:83,569:577,570:138,571:111,572:33,574:800,575:907,576:1812,577:1214,578:492,579:387,580:359,581:349,582:1448,583:312,584:926,585:452,587:442,588:330,589:1683,591:1122,592:1074,594:1486,595:184,596:573,597:798,598:1945,600:241,601:160,602:557,603:666,604:463,605:264,606:155,608:130,609:133,610:236,614:465,617:532,618:109,619:648,620:160,622:83,623:159,624:177,625:72,627:817,629:72,630:111,631:96,633:227,634:391,635:100,636:52,637:83,638:114,640:105,641:132,642:118,644:44,645:32,646:112,647:54,648:56,649:97,650:55,651:50,652:55,653:103,655:44,656:34,657:36,658:44,660:65,661:60,662:49,664:34,665:46,668:52,669:223,671:53,672:38,673:60,674:41,675:263,676:30,677:41,678:73,679:156,680:57,681:443,682:43,683:71,684:45,685:16,687:53,688:38,689:124,690:31,700:625,701:239,703:195,704:121,707:23,709:408,711:122,712:23,713:10,714:94,715:69,716:312,719:94,721:44,722:65,723:190,726:9,727:36,728:28,729:63,730:561,731:14,732:52,733:178,734:198,735:171,736:104,737:96,738:40,739:109,740:36,743:468,744:43,746:824,750:87,751:36,755:16,756:28,757:88,758:165,760:330,762:216,767:187,768:74,769:52,770:36,771:21,775:196,776:26,777:21,778:53,779:103,780:32,782:75,783:110,785:25,786:25,787:60,788:146,789:96,790:55,791:42,792:54,793:37,794:35,795:88,797:90,798:34,799:41,800:98,801:70,802:52,803:110,804:1663,805:50,806:78,807:65,808:68,809:365,812:175,813:79,815:75,816:55,817:477,820:382,821:51,822:232,823:43,825:129,826:102,827:145,828:118,829:285,831:516,834:298,837:248,838:71,839:38,840:25,841:39,842:63,843:245,844:96,845:164,846:42,847:90,848:269,849:320,850:352,851:443,852:102,853:39,854:75,855:64,856:50,857:136,858:332,859:408,860:1,861:147,862:243,863:514,865:18,867:81,870:222,871:298,872:141,873:214,874:52,875:365,877:135,878:34,880:385,882:35,884:407,887:217,888:595,889:183,890:70,893:78,894:312,895:97,896:73,897:88,898:24,899:227,900:20,902:132,903:83,904:181,905:144,906:67,907:211,908:74,909:37,911:60,912:77,913:151,914:82,915:105,916:109,917:61,918:22,919:18,920:17,921:19,922:15,923:25,924:31,925:145,927:136,929:494,930:390,931:251,932:330,933:51,934:210,935:181,936:389,937:252,938:10,939:143,940:117,941:117,942:734,943:46,944:113,945:801,947:138,948:42,949:203,950:88,951:193,952:121,953:81,954:62,955:209,956:692,958:266,959:235,960:421,961:139,966:248,967:133,969:172,970:620,971:930,972:1243,974:71,975:110,976:123,977:455,978:63,979:38,980:58,981:41,982:44,984:43,985:289,986:45,987:18,988:26,989:60,990:56,991:83,992:60,993:41,994:38,995:84,996:46,997:47,998:42,999:39,1000:24,1001:27,1002:236,1003:274,1004:332,1005:499,1006:204,1007:66,1010:87,1012:64,1013:46,1014:57,1016:46,1017:167,1018:70,1019:89,1020:94,1021:197,1022:85,1023:121,1024:63,1025:32,1026:44,1027:34,1028:103,1029:19,1030:30,1031:26,1032:55,1035:34,1036:22,1037:13,1038:25,1039:37,1040:31,1042:281,1043:69,1044:734,1045:75,1047:396,1048:89,1049:55,1050:129,1053:128,1054:5,1055:4,1056:3,1057:3,1058:2,1059:3,1060:3,1061:4,1062:7,1063:3,1064:3,1065:82,1066:2,1067:2,1068:2,1069:1,1070:3,1071:2,1072:2,1073:4,1074:2,1075:2,1076:3,1101:1,1129:1,1157:1,1158:7,1185:1,1190:1,1194:1,1200:1,1213:1,1241:1,1251:5,1259:1,1261:1,1264:1,1269:2,1297:1,1321:11,1322:3,1323:1,1324:1,1325:1,1326:2,1327:2,1328:3,1329:3,1330:2};

const gamesGrid = document.getElementById('gamesGrid');
const favoritesContainer = document.getElementById('favoritesContainer');
const gameCount = document.getElementById('gameCount');
const searchBar = document.getElementById('searchBar');
const gameFilters = document.getElementById('gameFilters');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');


const gameOverlay = document.getElementById('gameOverlay');
const gameIframe = document.getElementById('gameIframe');
const iframeContainer = document.getElementById('gameIframeContainer');
const overlayGameTitle = document.getElementById('overlayGameTitle');
const closeOverlayBtn = document.getElementById('closeOverlayBtn');
const gameLoading = document.getElementById('gameLoading');
const gameError = document.getElementById('gameError');
const retryBtn = document.getElementById('retryBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const downloadGameBtn = document.getElementById('downloadGameBtn');
const cookieFileInput = document.getElementById('cookieFileInput');
const musicAudio = document.getElementById('musicAudio');
const musicFilePicker = document.getElementById('musicFilePicker');
const musicPlayPauseBtn = document.getElementById('musicPlayPauseBtn');
const musicPrevBtn = document.getElementById('musicPrevBtn');
const musicNextBtn = document.getElementById('musicNextBtn');
const musicLoopBtn = document.getElementById('musicLoopBtn');
const musicUploadBtn = document.getElementById('musicUploadBtn');
const musicProgress = document.getElementById('musicProgress');
const musicCurrentTime = document.getElementById('musicCurrentTime');
const musicDuration = document.getElementById('musicDuration');
const musicPitchSlider = document.getElementById('musicPitchSlider');   // this is the Speed slider now
const musicSpeedValue  = document.getElementById('musicSpeedValue');
const musicVolumeSlider = document.getElementById('musicVolumeSlider');
const musicVolumeValue  = document.getElementById('musicVolumeValue');
const diesmosMusicArtists = document.getElementById('diesmosMusicArtists');
const diesmosMusicTracks = document.getElementById('diesmosMusicTracks');
const diesmosMusicStatus = document.getElementById('diesmosMusicStatus');
const musicTrackLabel = document.getElementById('musicTrackLabel');
const musicArtistLabel = document.getElementById('musicArtistLabel');
const musicAlbumLabel = document.getElementById('musicAlbumLabel');
const musicDetailsLabel = document.getElementById('musicDetailsLabel');
const musicStatus = document.getElementById('musicStatus');



let favorites = [];
let currentFilter = 'all';
let searchQuery = '';
let searchTimer = 0;
let currentGame = null;
let currentGameUrl = '';
let currentPage = 1;
const GAMES_PER_PAGE = 100;
let filteredGames = [];
let errorTimeout = null;
let lastError = null;
let iframeLoadTimeout = null;
let loadRequest = 0;
let previousBlobUrl = null;
let overlayCloseTimeout = null;
let activeTiltCard = null;
let musicAudioContext = null;
let musicAnalyser = null;
let musicSourceNode = null;
let visualizerFrame = null;
let currentMusicUrl = null;
let currentMusicMeta = null;
let currentCoverUrl = null;
let musicPitch = Number(localStorage.getItem('diesmos.music.pitch') || 0);
let isSeeking = false;
let diesmosMusicCatalog = { artists: [] };
let diesmosSelectedArtist = null;
let diesmosMusicQueue = [];
let diesmosMusicQueueIndex = -1;
let currentDiesmosHostedTrack = null;


const FAVORITES_STORAGE_KEY = 'favorites';
const LEGACY_FAVORITES_STORAGE_KEY = 'diesmosFavorites';
const DEFAULT_CD_ART = 'https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/diesmosmusic@main/blankcd.png';

function getFavorites() {
  try {
    const primary = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || 'null');
    if (Array.isArray(primary)) return primary.map(Number).filter(Number.isFinite);
    const legacy = JSON.parse(localStorage.getItem(LEGACY_FAVORITES_STORAGE_KEY) || '[]');
    if (Array.isArray(legacy)) {
      const normalized = legacy.map(Number).filter(Number.isFinite);
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    }
  } catch (error) {}
  return [];
}

function saveFavorites(nextFavorites) {
  const normalized=[...new Set((Array.isArray(nextFavorites)?nextFavorites:[]).map(Number).filter(Number.isFinite))];
  favorites=normalized;
  try { localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(normalized)); localStorage.removeItem(LEGACY_FAVORITES_STORAGE_KEY); } catch (error) {}
  renderHomeFavoriteRail();
}


function startDiesmos() {
  if (startDiesmos.done) return;
  startDiesmos.done = true;
  translateAllGameUrls();
  sortGamesAlphabetically();
  
  setupHoliday();
  setupSortPicker();
  setupCdnPickers();
  setupEventListeners();
  setupPagination();
  setupMusicPlayer();
setupMiniPlayer();
  if (window.DIESMOS_MUSIC_CATALOG) initDiesmosHostedMusic();
  else window.addEventListener('diesmos-music-ready', initDiesmosHostedMusic, { once: true });
  refreshGameViews();
  renderHomeRails();
  // Shortz init
  try { shortzAutoscrollEnabled = localStorage.getItem(SHORTZ_AUTOSCROLL_KEY) !== '0'; } catch (e) {}
  updateShortzAutoscrollButton();
  initShortzGestures();

  const shortzInput = document.getElementById('shortzInput');
  if (shortzInput) {
    shortzInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') { event.preventDefault(); searchShortz(); }
    });
  }
}

function openSiteInNewTab() {
  
  const newTab = window.open('about:blank', '_blank');
  if (!newTab) {
    alert('Popup blocked  Please allow popups for this site.');
    return;
  }

  
  const fullHtml = typeof freshPage === 'function' ? freshPage() : `<!DOCTYPE html>\n${document.documentElement.outerHTML}`;

  
  newTab.document.open();
  newTab.document.write(fullHtml);
  newTab.document.close();
}


function slugifyCategory(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// "Papas" finds "Papa's", "pokemon" finds "Pokémon".
function searchable(text) {
  return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '');
}

function translateAllGameUrls() {
  games.forEach(game => {
    game.translatedImage = translateImageUrl(game.image);
    game.translatedUrl = translateGameUrl(game.url);
    if (!Array.isArray(game.categories) || !game.categories.length) game.categories = ['Arcade'];
    game.categorySlugs = game.categories.map(slugifyCategory);
    game.searchText = searchable([game.title, ...game.categories].join(' '));
  });
}

function buildGameFilters(){
  if(!gameFilters)return;
  let categories=[];
  if(!gameFilters.children.length){
    const categoryMap=new Map();
    games.forEach(game=>game.categories.forEach(category=>categoryMap.set(category,(categoryMap.get(category)||0)+1)));
    const preferredOrder=['FNF Mods','FNF Remixes','FNF Horror','FNF Cartoons & Games','FNF Original Characters','Action','Platformer','Puzzle','Racing & Driving','Shooter','Horror','Mario & Sonic','Skill & Reflex','Sports','2 Player','Multiplayer & .io','Fighting','Strategy','Tower Defense','RPG & Adventure','Story & Visual Novel','Simulation','Sandbox','Cooking','Idle & Clicker','Rhythm & Music','Board, Card & Word','Arcade','Cartoons & TV','Funny & Weird','Flash Classics','Console Classics'];
    categories=Array.from(categoryMap.entries()).sort((a,b)=>{const ai=preferredOrder.indexOf(a[0]),bi=preferredOrder.indexOf(b[0]);return(ai===-1?999:ai)-(bi===-1?999:bi)||a[0].localeCompare(b[0]);});
  }
  if(!gameFilters.children.length)categories.forEach(([label,count])=>{const button=document.createElement('button');button.type='button';button.className=`filter-btn game-filter-btn${currentFilter===`category:${slugifyCategory(label)}`?' active':''}`;button.dataset.filter=`category:${slugifyCategory(label)}`;button.textContent=`${label} · ${count}`;gameFilters.appendChild(button);});
  gameFilters.querySelectorAll('.game-filter-btn').forEach(button=>button.classList.toggle('active',button.dataset.filter===currentFilter));
  const allButton=document.getElementById('allGamesFilter'),newButton=document.getElementById('newGamesFilter');
  if(allButton)allButton.classList.toggle('active',currentFilter==='all');
  if(newButton)newButton.classList.toggle('active',currentFilter==='new');
  const updatedButton=document.getElementById('updatedGamesFilter');
  if(updatedButton)updatedButton.classList.toggle('active',currentFilter==='updated');
}


const RECENT_GAMES_KEY = 'diesmos.recentGames';
const RECENT_GAMES_LIMIT = 12;

function getRecentGameIds() {
  try {
    const value = JSON.parse(localStorage.getItem(RECENT_GAMES_KEY) || '[]');
    return Array.isArray(value) ? value.map(Number).filter(Number.isFinite) : [];
  } catch (error) {
    return [];
  }
}

function saveRecentGame(gameId) {
  const ids = getRecentGameIds().filter(id => id !== Number(gameId));
  ids.unshift(Number(gameId));
  try {
    localStorage.setItem(RECENT_GAMES_KEY, JSON.stringify(ids.slice(0, RECENT_GAMES_LIMIT)));
  } catch (error) {}
}

let gamesById = null;
function getGameById(gameId) {
  if (!gamesById) gamesById = new Map(games.map(game => [Number(game.id), game]));
  return gamesById.get(Number(gameId));
}

function createHomeGameCard(game, metaText = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'game-rail-card';
  button.dataset.gameId = String(game.id);
  button.setAttribute('aria-label', `Play ${game.title}`);

  const img = document.createElement('img');
  img.className = 'game-image game-rail-image';
  img.dataset.source = game.translatedImage;
  img.src = cdnUrl(game.translatedImage);
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.onerror = () => handleImageError(img);

  const info = document.createElement('span');
  info.className = 'game-rail-info';
  const title = document.createElement('span');
  title.className = 'game-rail-title';
  title.textContent = game.title;
  const meta = document.createElement('span');
  meta.className = 'game-rail-meta';
  meta.textContent = metaText || (game.categories || []).slice(0, 2).join(' · ') || 'Game';
  info.append(title, meta);

  if (game.isNew || game.isUpdated) {
    const badge = document.createElement('span');
    badge.className = `game-rail-new${game.isUpdated ? ' updated' : ''}`;
    badge.textContent = game.isUpdated ? 'Updated' : 'New!';
    button.appendChild(badge);
  }
  button.append(img, info);
  button.addEventListener('click', () => openGame(Number(game.id)));
  return button;
}

/* ==================================================================== *
 *  Home page
 *  Rows of games: new and updated, recently played, favorites, categories, random picks.
 *  A row with nothing in it is hidden.
 * ==================================================================== */
const HOME_ROW_SIZE = 18;

function fillHomeRow(id, list) {
  const row = document.getElementById(id);
  if (!row) return;
  row.replaceChildren(...list.slice(0, HOME_ROW_SIZE).map(game => createHomeGameCard(game)));
  row.closest('.home-row').hidden = list.length === 0;
}

function renderHomeFavoriteRail() {
  fillHomeRow('homeFavoritesRail', getFavorites().map(getGameById).filter(Boolean));
}

function renderHomeRails() {
  fillHomeRow('recentGamesRail', getRecentGameIds().map(getGameById).filter(Boolean));
  renderHomeFavoriteRail();
  const random = document.getElementById('randomGamesRail');
  if (!random || random.childElementCount) return;   // the rest does not change while the page is open
  // Updated games, then new FNF mods, then other new games; the highest id is the newest.
  const rank = game => game.isUpdated ? 2 : game.categories.includes('FNF Mods') ? 1 : 0;
  const newest = games.filter(game => game.isUpdated || game.isNew).sort((a, b) => rank(b) - rank(a) || b.id - a.id);
  fillHomeRow('newGamesRail', newest);
  renderHomeMosaic();
  refreshHomeRecommendations();
  renderHomeCategories();
  const search = document.getElementById('homeSearch');
  if (search) search.placeholder = `Search ${games.length} games`;
  const total = document.getElementById('homeGameCount');
  if (total) total.textContent = games.length.toLocaleString('en-US');
}

function createCoverImage(game, lazy = false) {
  const img = document.createElement('img');
  img.className = 'game-image';
  if (lazy) img.loading = 'lazy';
  img.dataset.source = game.translatedImage;
  img.alt = '';
  img.decoding = 'async';
  img.onerror = () => handleImageError(img);
  img.src = cdnUrl(game.translatedImage);
  return img;
}

// One big and four small random games at the top, different on every visit.
function renderHomeMosaic() {
  const box = document.getElementById('homeMosaic');
  if (!box) return;
  const pool = games.filter(game => game.translatedImage);
  const picks = [];
  while (picks.length < 5 && pool.length) picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  box.replaceChildren(...picks.map(game => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'mosaic-tile';
    tile.title = game.title;
    tile.setAttribute('aria-label', `Play ${game.title}`);
    tile.append(createCoverImage(game), Object.assign(document.createElement('span'), { textContent: game.title }));
    tile.addEventListener('click', () => openGame(Number(game.id)));
    return tile;
  }));
}

function refreshHomeRecommendations() {
  const skip = new Set([...getRecentGameIds(), ...getFavorites()].map(Number));
  const pool = games.filter(game => !skip.has(Number(game.id)));
  const picks = [];
  while (picks.length < HOME_ROW_SIZE && pool.length) picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  fillHomeRow('randomGamesRail', picks);
}

const CATEGORY_COLORS = ['#c42f3d', '#1f63d0', '#1f7a3d', '#7440c8', '#b4530a', '#0f766e', '#b8307f'];

function renderHomeCategories() {
  const box = document.getElementById('homeCategories');
  if (!box) return;
  const counts = new Map();
  for (const game of games) for (const category of game.categories || []) counts.set(category, (counts.get(category) || 0) + 1);
  // Each card shows its most played game that no earlier card has used.
  const popular = games.filter(game => game.translatedImage).sort((a, b) => getPlays(b) - getPlays(a));
  const used = new Set();
  box.replaceChildren(...[...counts].sort((a, b) => b[1] - a[1]).map(([category, count], index) => {
    const inside = popular.filter(game => (game.categories || []).includes(category));
    const face = inside.find(game => !used.has(game)) || inside[0];
    used.add(face);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'home-category';
    button.style.setProperty('--card', CATEGORY_COLORS[index % CATEGORY_COLORS.length]);
    button.append(category, Object.assign(document.createElement('span'), { textContent: `${count} game${count === 1 ? '' : 's'}` }));
    if (face) button.append(createCoverImage(face, true));
    button.addEventListener('click', () => browseGames(`category:${slugifyCategory(category)}`));
    return button;
  }));
  layoutHomeCategories();
  if (!box.dataset.watched) {
    box.dataset.watched = 'true';
    let width = box.clientWidth;
    new ResizeObserver(() => {
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      layoutHomeCategories();
    }).observe(box);
  }
}

// The category cards start as two rows, however many fit across; the button shows the rest.
const CATEGORY_ROWS = 2;
let allCategoriesShown = false;

function layoutHomeCategories() {
  const box = document.getElementById('homeCategories');
  const toggle = document.getElementById('homeCategoriesToggle');
  if (!box || !toggle || !box.clientWidth) return;
  const limit = getComputedStyle(box).gridTemplateColumns.split(' ').length * CATEGORY_ROWS;
  [...box.children].forEach((card, index) => { card.hidden = !allCategoriesShown && index >= limit; });
  toggle.hidden = box.childElementCount <= limit;
  toggle.textContent = allCategoriesShown ? 'Show fewer categories' : `Show all ${box.childElementCount} categories`;
  toggle.setAttribute('aria-expanded', String(allCategoriesShown));
}

function toggleHomeCategories() {
  allCategoriesShown = !allCategoriesShown;
  layoutHomeCategories();
  // Closing a long list would otherwise leave the visitor far down the page.
  if (!allCategoriesShown) document.getElementById('homeCategories').closest('.home-row').scrollIntoView({ block: 'nearest' });
}

// Opens the library with a filter, a search, or both cleared.
function browseGames(filter = 'all', search = '') {
  currentFilter = filter;
  searchQuery = search;
  if (searchBar) searchBar.value = search;
  showPage('games');
  refreshGameViews();
  window.scrollTo({ top: 0 });
}

function openRandomGame() {
  const game = games[Math.floor(Math.random() * games.length)];
  if (game) openGame(Number(game.id));
}

function sortGamesAlphabetically() {
  games.sort((a, b) => a.title.localeCompare(b.title));
}

function gameMatchesFilter(game) {
  if (currentFilter === 'all') return true;
  if (currentFilter === 'new') return Boolean(game.isNew);
  if (currentFilter === 'updated') return Boolean(game.isUpdated);

  if (currentFilter.startsWith('category:')) {
    const categorySlug = currentFilter.slice('category:'.length);
    return (game.categorySlugs || []).includes(categorySlug);
  }

  return true;
}

function filterAndSortGames() {
  const query = searchable(searchQuery.trim());
  filteredGames = games.filter(game => gameMatchesFilter(game) && (!query || game.searchText.includes(query)));
  if (gameSort === 'newest' || gameSort === 'oldest') {
    const way = gameSort === 'oldest' ? 1 : -1;  // same day: stays in A to Z order
    filteredGames.sort((a, b) => way * (a.added || '').localeCompare(b.added || ''));
  } else if (gameSort !== 'az') {
    const way = gameSort === 'least' ? 1 : -1;   // equal counts stay in A to Z order
    filteredGames.sort((a, b) => way * (getPlays(a) - getPlays(b)));
  }
  currentPage = 1;
}

function refreshGameViews(options = {}) {
  const { preservePage = false } = options;
  const previousPage = currentPage;

  favorites = getFavorites();
  buildGameFilters();
  filterAndSortGames();

  if (preservePage) {
    currentPage = Math.min(previousPage, Math.max(getTotalPages(), 1));
  }

  renderGames();
  updateGameCount();
  renderFavorites();
}


function getGamesForCurrentPage() {
  const startIndex = (currentPage - 1) * GAMES_PER_PAGE;
  const endIndex = startIndex + GAMES_PER_PAGE;
  return filteredGames.slice(startIndex, endIndex);
}


function getTotalPages() {
  return Math.ceil(filteredGames.length / GAMES_PER_PAGE);
}

function createPaginationControls(extraClass = '') {
  const paginationContainer = document.createElement('div');
  paginationContainer.className = `pagination ${extraClass}`.trim();

  const prevBtn = document.createElement('button');
  prevBtn.className = 'filter-btn';
  prevBtn.innerHTML = '&larr; Previous';
  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderGames();
      updatePagination();
    }
  });

  const nextBtn = document.createElement('button');
  nextBtn.className = 'filter-btn';
  nextBtn.innerHTML = 'Next &rarr;';
  nextBtn.addEventListener('click', () => {
    if (currentPage < getTotalPages()) {
      currentPage++;
      renderGames();
      updatePagination();
    }
  });

  const pageInfo = document.createElement('span');
  pageInfo.className = 'page-info';

  paginationContainer.appendChild(prevBtn);
  paginationContainer.appendChild(pageInfo);
  paginationContainer.appendChild(nextBtn);

  return { container: paginationContainer, prevBtn, nextBtn, pageInfo };
}


function setupPagination() {
  const topHost = document.getElementById('topPagination');
  const topControls = createPaginationControls('pagination-top');
  const bottomControls = createPaginationControls();

  if (topHost) {
    topHost.innerHTML = '';
    topHost.appendChild(topControls.container);
  }

  gamesGrid.parentNode.appendChild(bottomControls.container);
  window.paginationElements = {
    groups: [topControls, bottomControls]
  };
  
  updatePagination();
}


function updatePagination() {
  if (!window.paginationElements) return;
  const totalPages = getTotalPages();

  window.paginationElements.groups.forEach(({ prevBtn, nextBtn, pageInfo, container }) => {
    pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
    container.style.display = 'flex';
  });
}


function renderGames() {
  if (!gamesGrid) return;
  gamesGrid.innerHTML = '';

  const pageGames = getGamesForCurrentPage();

  if (pageGames.length === 0) {
    gamesGrid.innerHTML = `
      <div class="empty-games" role="status">
        <strong>No games found</strong>
        <span>Try another search or category.</span>
      </div>
    `;
    updatePagination();
    return;
  }

  const fragment = document.createDocumentFragment();

  pageGames.forEach(game => {
    const gameCard = document.createElement('article');
    gameCard.className = `game-card${game.isNew || game.isUpdated ? ' new' : ''}`;
    gameCard.dataset.gameId = game.id;

    const categories = (game.categories || []).slice(0, 3)
      .map(category => `<span class="game-tag">${category}</span>`)
      .join('');

    gameCard.innerHTML = `
      <div class="game-card-visual">
        ${game.isUpdated ? '<span class="new-badge updated-badge">Updated</span>' : game.isNew ? '<span class="new-badge">New!</span>' : ''}
        <div class="game-image-wrap">
          <img src="${cdnUrl(game.translatedImage)}"
               data-source="${game.translatedImage}"
               alt="${game.title.replace(/"/g, '&quot;')}"
               class="game-image"
               loading="lazy"
               decoding="async"
               onerror="handleImageError(this)">
        </div>
        <div class="game-info">
          <div class="game-title" data-game-id="${game.id}" title="${game.title.replace(/"/g, '&quot;')}">${game.title}</div>
          <div class="game-actions">
            <button type="button" class="favorite-btn ${favorites.includes(game.id) ? 'favorited' : ''}" data-id="${game.id}" aria-label="${favorites.includes(game.id) ? 'Remove from favorites' : 'Add to favorites'}">
              ${favorites.includes(game.id) ? '♥' : '♡'}
            </button>
          </div>
        </div>
        <div class="game-tags"><span class="game-tag game-plays" title="${getPlays(game).toLocaleString()} plays">${formatPlays(getPlays(game))}</span>${formatAdded(game.added)}${categories}</div>
      </div>
    `;
    fragment.appendChild(gameCard);
  });

  gamesGrid.appendChild(fragment);
  updatePagination();
}

function updateGameCount() {
  const totalFilteredGames = filteredGames.length;
  const totalGames = games.length;
  const newGames = games.filter(game => game.isNew).length;

  let countText = `Showing ${totalFilteredGames} of ${totalGames} games`;

  if (currentFilter === 'new') {
    countText = `New games: ${newGames}`;
  } else if (currentFilter === 'updated') {
    countText = `Updated games: ${totalFilteredGames}`;
  } else if (currentFilter.startsWith('category:')) {
    const label = games
      .flatMap(game => game.categories || [])
      .find(category => slugifyCategory(category) === currentFilter.slice('category:'.length));
    if (label) countText = `${label}: ${totalFilteredGames}`;
  }

  if (searchQuery.trim()) countText += ` · Search: "${searchQuery.trim()}"`;

  if (totalFilteredGames > GAMES_PER_PAGE) {
    countText += ` · Page ${currentPage} of ${getTotalPages()}`;
  }

  if (gameCount) gameCount.textContent = countText;
}

function setupEventListeners() {
  const allGamesFilter = document.getElementById('allGamesFilter');
  const newGamesFilter = document.getElementById('newGamesFilter');

  [
    [allGamesFilter, 'all'],
    [newGamesFilter, 'new'],
    [document.getElementById('updatedGamesFilter'), 'updated']
  ].forEach(([button, filter]) => {
    if (!button) return;
    button.addEventListener('click', () => {
      currentFilter = filter;
      refreshGameViews();
    });
  });

  const categoryToggleBtn=document.getElementById('categoryToggleBtn');
  const categoryShelf=document.getElementById('categoryShelf');
  const categoryCloseBtn=document.getElementById('categoryCloseBtn');
  const setCategoryShelfOpen=(open)=>{if(!categoryShelf||!categoryToggleBtn)return;categoryShelf.hidden=!open;categoryToggleBtn.setAttribute('aria-expanded',open?'true':'false');const mark=categoryToggleBtn.querySelector('span');if(mark)mark.textContent=open?'−':'＋';};
  if(categoryToggleBtn)categoryToggleBtn.addEventListener('click',()=>setCategoryShelfOpen(Boolean(categoryShelf&&categoryShelf.hidden)));
  if(categoryCloseBtn)categoryCloseBtn.addEventListener('click',()=>setCategoryShelfOpen(false));
  if(gameFilters){
    gameFilters.addEventListener('click',(event)=>{
      const button=event.target.closest('.game-filter-btn');if(!button)return;
      gameFilters.querySelectorAll('.game-filter-btn').forEach(btn=>btn.classList.remove('active'));button.classList.add('active');
      currentFilter=button.dataset.filter||'all';setCategoryShelfOpen(false);refreshGameViews();
    });
  }

  
  if (searchBar) searchBar.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(refreshGameViews, 120);
  });

  
  if (mobileMenuBtn && navLinks) mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.favorite-btn');
    if (btn) {
      toggleFavorite(parseInt(btn.dataset.id));
      return;
    }

    const card = e.target.closest('.game-card');
    if (card) {
      const gameId = card.getAttribute('data-game-id');
      if (gameId) openGame(parseInt(gameId));
    }
  });

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointerenter', (e) => {
      const card = e.target.closest('.game-card');
      if (card) activeTiltCard = card;
    }, true);

    document.addEventListener('pointerleave', (e) => {
      const card = e.target.closest('.game-card');
      if (!card) return;
      resetCardTilt(card);
      if (activeTiltCard === card) activeTiltCard = null;
    }, true);
  }

  if (closeOverlayBtn) closeOverlayBtn.addEventListener('click', closeGameOverlay);
  if (retryBtn) retryBtn.addEventListener('click', retryGameLoad);
  if (downloadGameBtn) downloadGameBtn.addEventListener('click', downloadGame);

  
  if (fullscreenBtn && iframeContainer) {
    fullscreenBtn.addEventListener('click', () => {
      toggleFullscreen(iframeContainer);
    });
  }

  
  document.addEventListener('keydown', (e) => {
    const shortzPage = document.getElementById('shortz');
    if (e.key === 'Escape' && gameOverlay) {
      if (gameOverlay.classList.contains('active')) {
        closeGameOverlay();
        e.preventDefault();
        return;
      }
    }
    if (shortzPage && shortzPage.classList.contains('active')) {
      if (e.key === 'ArrowDown') { e.preventDefault(); nextShort(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); prevShort(); }
    }
  });

 
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  document.addEventListener('mozfullscreenchange', handleFullscreenChange);
  document.addEventListener('MSFullscreenChange', handleFullscreenChange);

  
  if (gameIframe) {
    gameIframe.addEventListener('load', handleIframeLoad);
    gameIframe.addEventListener('error', handleIframeError);
  }

  if (cookieFileInput) {
    cookieFileInput.addEventListener('change', handleCookieUpload);
  }

  window.addEventListener('storage', (event) => {
    if (event.key === FAVORITES_STORAGE_KEY || event.key === LEGACY_FAVORITES_STORAGE_KEY) {
      favorites = getFavorites();
      syncFavoriteButtons();
      renderHomeRails();
    }
  });

  return;
}
/* ==================================================================== *
 *  Game servers (CDN choice and automatic fallback)
 * ==================================================================== */
const CDN_STORAGE_KEY = 'diesmos.cdn';
const GH_URL = /^https:\/\/[\w-]+\.jsdelivr\.net\/gh\/([^/@]+)\/([^/@]+)(?:@([^/]+))?\/(.*)$/i;
const GH_PREFIX = /https:\/\/[\w-]+\.jsdelivr\.net\/gh\/([\w.-]+)\/([\w.-]+?)(?:@([\w.-]+))?\//gi;
const WIP_IMAGE = 'https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/whatver@main/wip.jpg';

let cdnChoice = 'auto';
try { cdnChoice = localStorage.getItem(CDN_STORAGE_KEY) || 'auto'; } catch (error) {}
if (!CDN_SERVERS.some(server => server.id === cdnChoice)) cdnChoice = 'auto';

function fillCdnUrl(server, user, repo, ref, path) {
  // GitHack has no "latest" or missing version: HEAD means the newest commit of the main branch.
  const version = (!ref || ref === 'latest') ? (server.id === 'githack' ? 'HEAD' : 'latest') : ref;
  return server.url.replace('{user}', user).replace('{repo}', repo).replace('{ref}', version).replace('{path}', () => path);
}

// The servers in the order to try: the visitor's choice first, then the others.
function cdnOrder() {
  const chosen = CDN_SERVERS.filter(server => server.id === cdnChoice);
  return chosen.concat(CDN_SERVERS.filter(server => server.id !== cdnChoice));
}

function cdnUrl(url, server = cdnOrder()[0]) {
  const match = GH_URL.exec(url || '');
  return match ? fillCdnUrl(server, match[1], match[2], match[3], match[4]) : url;
}

// Points every GitHub link inside a game page (its files, scripts, styles) at one server.
function useCdnInHtml(html, server) {
  return html.replace(GH_PREFIX, (all, user, repo, ref) => fillCdnUrl(server, user, repo, ref, ''));
}

async function fetchGamePage(url) {
  if (!GH_URL.test(url)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.text();
  }
  let reason = 'no server answered';
  for (const server of cdnOrder()) {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 9000);
    try {
      const response = await fetch(cdnUrl(url, server), { signal: stop.signal });
      if (response.ok) {
        const html = await response.text();
        if (html.trim()) return html;
        reason = 'the game page was empty';
      } else {
        reason = `HTTP ${response.status}`;
      }
    } catch (error) {
      reason = error.name === 'AbortError' ? 'the server took too long' : error.message;
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(`Every game server failed (${reason})`);
}

// Repositories that moved or were blocked are swapped for a working copy.
function followMovedRepos(html) {
  for (const [from, to] of Object.entries(MOVED_REPOS)) {
    const [user, repo] = from.split('/');
    html = html.replace(new RegExp(`(https?:)?//[\\w-]+\\.jsdelivr\\.net/gh/${user}/${repo}(@[\\w.-]+)?/`, 'gi'), `https://cdn.jsdelivr.net/gh/${to}/`)
      .replace(new RegExp(`https?://raw\\.githubusercontent\\.com/${user}/${repo}/(refs/heads/)?[\\w.-]+/`, 'gi'), `https://cdn.jsdelivr.net/gh/${to}/`);
  }
  return html;
}

// Pages copied from GN-Math can carry hidden scripts (marked data-r="...") that open pop-up ads,
// or a script that puts an advert column over each side of the game.
function removeHiddenAds(page) {
  return page
    .replace(/<script[^>]{0,200}\sdata-r="[0-9a-f]+"[^>]{0,200}>[\s\S]*?<\/script>/gi, '')
    .replace(/<div id="sidebarad[12]">[\s\S]{0,600}?<\/div>\s*<\/div>(?:\s*<script>\(function\(_0x[\s\S]*?<\/script>)?/gi, '');
}

function prepareGameHtml(page) {
  let html = followMovedRepos(REMOVE_HIDDEN_ADS ? removeHiddenAds(page) : page);
  if (cdnChoice !== 'auto') html = useCdnInHtml(html, cdnOrder()[0]);
  // Lets a game read its own style sheets (kana.exe stops without this).
  html = html.replace(/<link(?=[^>]{0,300}rel="stylesheet")(?=[^>]{0,300}href="(?!https?:|\/))(?![^>]{0,300}crossorigin)/gi, '<link crossorigin="anonymous"');
  return addFileRescue(html);
}

// A picture that fails is tried on the other servers, then replaced by the "coming soon" picture.
function handleImageError(img) {
  const source = img.dataset.source || '';
  const tried = Number(img.dataset.tried || 0) + 1;
  img.dataset.tried = String(tried);
  const next = GH_URL.test(source) ? cdnOrder()[tried] : null;
  if (next) {
    img.src = cdnUrl(source, next);
  } else {
    img.onerror = null;
    img.src = WIP_IMAGE;
  }
}

function setCdnChoice(id) {
  cdnChoice = CDN_SERVERS.some(server => server.id === id) ? id : 'auto';
  try { localStorage.setItem(CDN_STORAGE_KEY, cdnChoice); } catch (error) {}
  document.querySelectorAll('.cdn-select').forEach(select => { select.value = cdnChoice; });
  renderGames();
  renderHomeRails();
}

/* ==================================================================== *
 *  Play counts
 *  jsDelivr publishes how often every file is downloaded. PLAY_COUNTS (after the list of games) has the
 *  totals for 2025 and 2026; the days after that are asked from jsDelivr, at most twice a day per visitor.
 *  A repeat visit that uses the browser's saved copy, or another server than jsDelivr, is not counted.
 * ==================================================================== */
const PLAY_STATS_URL = 'https://data.jsdelivr.com/v1/stats/packages/gh/waycrosspublicmedia/HTMLFILES@';
const PLAYS_STORAGE_KEY = 'diesmos.newestPlays';
const SORT_STORAGE_KEY = 'diesmos.sort';
const GAME_SORTS = { az: 'A to Z', most: 'Most played', least: 'Least played', newest: 'Newest first', oldest: 'Oldest first' };

let gameSort = 'az';
try { gameSort = localStorage.getItem(SORT_STORAGE_KEY) || 'az'; } catch (error) {}
if (!Object.hasOwn(GAME_SORTS, gameSort)) gameSort = 'az';
let newestPlays = {};          // page in HTMLFILES: plays after PLAY_COUNTS_UNTIL
let newestPlaysAsked = false;

function getPlays(game) {
  if (game.pagePath === undefined) {
    const match = GH_URL.exec(game.translatedUrl || translateGameUrl(game.url));
    game.pagePath = match ? '/' + match[4].split('?')[0] : '';
  }
  return (PLAY_COUNTS[game.id] || 0) + (newestPlays[game.pagePath] || 0);
}

function formatAdded(added) {
  if (!added) return '';
  const day = new Date(`${added}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `<span class="game-tag game-added" title="Added to Diesmos on ${day}">Added ${day}</span>`;
}

function formatPlays(plays) {
  if (plays === 1) return '1 play';
  if (plays < 1000) return `${plays} plays`;
  const [size, letter] = plays < 999500 ? [1000, 'K'] : [1000000, 'M'];
  const short = plays / size;
  return `${short < 99.95 ? Number(short.toFixed(1)) : Math.round(short)}${letter} plays`;
}

function setupSortPicker() {
  const toolbar = document.querySelector('.filter-toolbar');
  if (!toolbar) return;
  const label = document.createElement('label');
  label.className = 'cdn-picker';
  label.append('Sort by ');
  const select = document.createElement('select');
  select.className = 'cdn-select sort-select';
  Object.entries(GAME_SORTS).forEach(([id, name]) => select.add(new Option(name, id)));
  select.value = gameSort;
  select.addEventListener('change', () => {
    gameSort = select.value;
    try { localStorage.setItem(SORT_STORAGE_KEY, gameSort); } catch (error) {}
    refreshGameViews();
  });
  label.append(select);
  toolbar.append(label);
}

async function fetchNewestPlays() {
  const age = (Date.now() - Date.parse(PLAY_COUNTS_UNTIL)) / 86400000;
  const period = age < 28 ? 'month' : age < 85 ? 'quarter' : 'year';
  const refs = new Set(games.map(game => GH_URL.exec(game.translatedUrl || translateGameUrl(game.url)))
    .filter(match => match && match[2] === 'HTMLFILES').map(match => match[3] || 'main'));
  const totals = {};
  const readPage = async (ref, page) => {
    const response = await fetch(`${PLAY_STATS_URL}${ref}/files?period=${period}&by=hits&limit=100&page=${page}`);
    if (response.status === 404) return 0;
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    for (const file of await response.json()) {
      if (!file.name.endsWith('.html')) continue;
      for (const [day, hits] of Object.entries(file.hits.dates)) {
        if (day > PLAY_COUNTS_UNTIL && hits) totals[file.name] = (totals[file.name] || 0) + hits;
      }
    }
    return Number(response.headers.get('X-Total-Pages')) || 1;
  };
  const left = [];
  for (const ref of refs) {
    const pages = await readPage(ref, 1);
    for (let page = 2; page <= pages; page++) left.push([ref, page]);
  }
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (left.length) await readPage(...left.shift());
  }));
  return totals;
}

async function addNewestPlays() {
  if (newestPlaysAsked) return;
  newestPlaysAsked = true;
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYS_STORAGE_KEY) || 'null');
    if (saved && saved.until === PLAY_COUNTS_UNTIL && Date.now() - saved.time < 12 * 3600000) {
      newestPlays = saved.plays;
    } else {
      newestPlays = await fetchNewestPlays();
      localStorage.setItem(PLAYS_STORAGE_KEY, JSON.stringify({ until: PLAY_COUNTS_UNTIL, time: Date.now(), plays: newestPlays }));
    }
  } catch (error) {}   // the saved totals are shown when jsDelivr's numbers cannot be reached
  document.querySelectorAll('.game-card').forEach(card => {
    const game = getGameById(card.dataset.gameId);
    const tag = card.querySelector('.game-plays');
    if (!game || !tag) return;
    tag.textContent = formatPlays(getPlays(game));
    tag.title = `${getPlays(game).toLocaleString()} plays`;
  });
}

function createCdnPicker(className, onChange) {
  const label = document.createElement('label');
  label.className = `cdn-picker ${className}`;
  label.append('Game server ');
  const select = document.createElement('select');
  select.className = 'cdn-select';
  select.add(new Option('Automatic', 'auto'));
  CDN_SERVERS.forEach(server => select.add(new Option(server.name, server.id)));
  select.value = cdnChoice;
  select.addEventListener('change', () => { setCdnChoice(select.value); if (onChange) onChange(); });
  label.append(select);
  return label;
}

function setupCdnPickers() {
  const toolbar = document.querySelector('.filter-toolbar');
  if (toolbar) toolbar.append(createCdnPicker('cdn-picker-library'));
  const overlayButtons = document.querySelector('.overlay-buttons');
  if (overlayButtons) overlayButtons.prepend(createCdnPicker('cdn-picker-game', retryGameLoad));
}

/* ==================================================================== *
 *  Rescue for files a server refuses
 *  jsDelivr answers "403" at random for repositories over 50 MB, and always for files over 20 MB.
 *  One missing file is enough to stop a game, so this runs inside the game page and gets such a
 *  file from the next server. A download that hangs is moved to the next server as well.
 *  Files that load normally are not touched.
 * ==================================================================== */
function rescueFailedFiles(servers) {
  const JSDELIVR = /^https?:\/\/[\w-]+\.jsdelivr\.net\/gh\/([^/@]+)\/([^/@]+)(?:@([^/]+))?\/(.*)$/;
  const OTHER = /^https?:\/\/(?:raw(?:cdn)?\.githack\.com|raw\.githubusercontent\.com)\/([^/]+)\/([^/]+)\/([^/]+)\/(.*)$/;
  const absolute = url => { try { return new URL(url, document.baseURI).href; } catch (error) { return ''; } };
  // The same file on every other server, best first.
  const others = url => {
    const full = absolute(url);
    const m = JSDELIVR.exec(full) || OTHER.exec(full);
    if (!m) return [];
    return servers.map(server => server.replace('{user}', m[1]).replace('{repo}', m[2]).replace('{ref}', !m[3] || m[3] === 'latest' ? 'HEAD' : m[3]).replace('{path}', () => m[4]))
      .filter(address => new URL(address).host !== new URL(full).host);
  };
  const refused = status => status === 403 || status === 429 || status === 451 || status >= 500;

  // Diesmos shows a game from memory (a "blob:" address). Some engines build file addresses from
  // the page address, or try to change it; both fail there without this.
  const RealURL = window.URL;
  const fileBase = base => {
    // The page address, then <base>, then the site itself: a "blob:" address cannot hold a file name.
    for (const address of [base, document.baseURI]) {
      try { new RealURL('x', address); return address; } catch (error) {}
    }
    return location.origin + '/';
  };
  window.URL = class URL extends RealURL {
    constructor(url, base) {
      if (base === undefined) super(url); else super(url, fileBase(base));
    }
  };
  // Browsers only start background scripts from the page's own address, so others are wrapped.
  const RealWorker = window.Worker;
  window.Worker = class Worker extends RealWorker {
    constructor(url, options) {
      const full = new RealURL(url, document.baseURI).href;
      if (/^https?:/.test(full) && new RealURL(full).origin !== location.origin) {
        const load = options && options.type === 'module' ? 'import ' : 'importScripts(';
        url = RealURL.createObjectURL(new Blob([load + JSON.stringify(full) + (load === 'import ' ? '' : ')')], { type: 'text/javascript' }));
      }
      super(url, options);
    }
  };
  for (const name of ['pushState', 'replaceState']) {
    const real = history[name];
    history[name] = function (state, title, url) {
      try { return real.call(this, state, title, url); } catch (error) { return real.call(this, state, title); }
    };
  }

  const STALL = 12000;   // a server that sends nothing for this long is given up on

  const realFetch = window.fetch;
  // Rejects when the server has not answered in time (the download itself may take longer).
  const fetchInTime = (self, input, options, hasOther) => {
    if (!hasOther) return realFetch.call(self, input, options);
    let timer;
    const late = new Promise((resolve, reject) => { timer = setTimeout(() => reject(new TypeError('The server took too long')), STALL); });
    return Promise.race([realFetch.call(self, input, options), late]).finally(() => clearTimeout(timer));
  };
  window.fetch = async function (input, options) {
    const url = input && input.url ? input.url : input;
    const method = (options && options.method) || (input && input.method) || 'GET';
    const queue = /^(GET|HEAD)$/i.test(method) ? others(url) : [];
    let response, failure;
    try { response = await fetchInTime(this, input, options, queue.length); } catch (error) { failure = error; }
    if ((response && !refused(response.status)) || (failure && failure.name === 'AbortError')) {
      if (failure) throw failure;
      return response;
    }
    while (queue.length) {
      try {
        const second = await fetchInTime(this, queue.shift(), input && input.url ? { method } : options, queue.length);
        if (second.ok) return second;
      } catch (error) { /* next server */ }
    }
    if (failure) throw failure;
    return response;
  };

  const RealXHR = window.XMLHttpRequest;
  window.XMLHttpRequest = class XMLHttpRequest extends RealXHR {
    constructor(...args) {
      super(...args);
      this.rescue = { queue: [], headers: [], busy: false };
      // Registered before any listener of the game, so a refused try stays invisible to it.
      for (const type of ['readystatechange', 'progress', 'abort', 'error', 'load', 'loadend']) {
        super.addEventListener(type, event => {
          const state = this.rescue;
          clearTimeout(state.timer);
          if (!state.queue.length) return;
          if (!state.async) { if (refused(this.status)) event.stopImmediatePropagation(); return; }
          if (this.readyState > 0 && this.readyState < 4) this.watchForStall();
          if (type === 'abort' && !state.stalled) { state.queue = []; return; }
          const failed = state.stalled || type === 'error' || (this.readyState >= 2 && refused(this.status)) || (this.readyState === 4 && this.status === 0);
          if (!failed && !state.busy) return;
          if (failed) state.busy = true;
          else if (this.readyState >= 2) { state.busy = false; return; }
          event.stopImmediatePropagation();
          if (type === 'loadend') { state.busy = true; this.tryNextServer(); }
        });
      }
    }
    open(method, url, async = true, ...rest) {
      const state = this.rescue;
      state.async = async !== false;
      state.busy = false;
      state.headers = [];
      state.queue = /^(GET|HEAD)$/i.test(method) ? others(url) : [];
      return super.open(method, url, async, ...rest);
    }
    setRequestHeader(name, value) {
      this.rescue.headers.push([name, value]);
      return super.setRequestHeader(name, value);
    }
    watchForStall() {
      const state = this.rescue;
      if (!state.async || !state.queue.length) return;
      clearTimeout(state.timer);
      state.timer = setTimeout(() => {
        state.stalled = true;
        super.abort();
        state.stalled = false;
      }, STALL);
    }
    abort() {
      clearTimeout(this.rescue.timer);
      this.rescue.queue = [];
      return super.abort();
    }
    tryNextServer() {
      const { queue, headers, async } = this.rescue;
      super.open('GET', queue.shift(), async);
      for (const [name, value] of headers) super.setRequestHeader(name, value);
      super.send();
      this.watchForStall();
    }
    send(body) {
      if (this.rescue.async) { super.send(body); this.watchForStall(); return; }
      let failure;
      try { super.send(body); } catch (error) { failure = error; }
      while ((failure || refused(this.status)) && this.rescue.queue.length) {
        failure = null;
        try { this.tryNextServer(); } catch (error) { failure = error; }
      }
      if (failure) throw failure;
    }
  };

  // Pictures, sounds, scripts and styles
  const onError = event => {
    const element = event.target;
    if (!element || !element.tagName || !/^(IMG|AUDIO|VIDEO|SOURCE|SCRIPT|LINK)$/.test(element.tagName) || element.rescueSeen === event) return;
    element.rescueSeen = event;
    const property = element.tagName === 'LINK' ? 'href' : 'src';
    if (!element.rescueQueue) element.rescueQueue = others(element[property]);
    const next = element.rescueQueue.shift();
    if (!next) return;
    event.stopImmediatePropagation();
    if (element.tagName !== 'SCRIPT') { element[property] = next; return; }
    if (element.parserMade && !element.async && !element.defer && element.type !== 'module') {
      // The page waits for this script, so it has to run before the ones after it.
      const request = new RealXHR();
      for (const address of [next, ...element.rescueQueue]) {
        try { request.open('GET', address, false); request.send(); } catch (error) { continue; }
        if (request.status !== 200) continue;
        (0, eval)(`${request.responseText}\n//# sourceURL=${address}`);
        element.dispatchEvent(new Event('load'));
        return;
      }
      return;
    }
    const copy = document.createElement('script');
    for (const { name, value } of element.attributes) if (name !== 'src') copy.setAttribute(name, value);
    copy.rescueQueue = element.rescueQueue;
    copy.async = element.async;
    copy.addEventListener('load', () => element.dispatchEvent(new Event('load')));
    copy.addEventListener('error', () => { if (!copy.rescueQueue.length) element.dispatchEvent(new Event('error')); });
    copy.src = next;
    (element.parentNode || document.head).append(copy);
  };
  window.addEventListener('error', event => {
    if (event.target && event.target.tagName === 'SCRIPT' && !event.target.scriptMade) event.target.parserMade = true;
    onError(event);
  }, true);
  // Without this mark, WebGL games may not use pictures or videos (cutscenes) from another server at all.
  for (const kind of [HTMLImageElement, HTMLMediaElement]) {
    const src = Object.getOwnPropertyDescriptor(kind.prototype, 'src');
    Object.defineProperty(kind.prototype, 'src', { ...src, set(value) {
      if (this.crossOrigin === null && others(value).length) this.crossOrigin = 'anonymous';
      src.set.call(this, value);
    } });
  }
  // Elements made by the game are often never put on the page, so they get their own listener.
  const watch = element => {
    if (/^(IMG|AUDIO|VIDEO|SCRIPT)$/.test(element.tagName)) {
      element.scriptMade = true;
      element.addEventListener('error', onError);
    }
    return element;
  };
  const create = Document.prototype.createElement;
  Document.prototype.createElement = function (...args) { return watch(create.apply(this, args)); };
  for (const name of ['Image', 'Audio']) {
    const Real = window[name];
    window[name] = function (...args) { return watch(new Real(...args)); };
    window[name].prototype = Real.prototype;
  }

  // Fonts: the browser gives no second chance, so a refused one is read again and added by hand.
  const plain = name => name.trim().replace(/^(["'])(.*)\1$/, '$2').toLowerCase();
  let fontRules;
  const readFontRules = async () => {
    const sheets = [...document.querySelectorAll('style')].map(style => [style.textContent, document.baseURI]);
    await Promise.all([...document.querySelectorAll('link[rel~="stylesheet"]')].map(async link => {
      try { sheets.push([await (await window.fetch(link.href)).text(), link.href]); } catch (error) { /* no fonts from there */ }
    }));
    return sheets.flatMap(([css, base]) => (css.match(/@font-face\s*{[^}]*}/gi) || []).map(rule => {
      const value = name => (new RegExp(`[{;\\s]${name}\\s*:\\s*([^;}]+)`, 'i').exec(rule) || [])[1];
      const file = /url\(\s*(["']?)(?!data:)(.*?)\1\s*\)/i.exec(rule);
      return { family: plain(value('font-family') || ''), url: file && new RealURL(file[2], base).href, style: (value('font-style') || 'normal').trim(), weight: (value('font-weight') || 'normal').trim() };
    })).filter(rule => rule.family && rule.url && others(rule.url).length);
  };
  const replaced = new Map();
  const replaceFont = async family => {
    const rules = (await (fontRules = fontRules || readFontRules())).filter(rule => rule.family === plain(family));
    await Promise.all(rules.map(rule => {
      if (!replaced.has(rule.url)) {
        replaced.set(rule.url, (async () => {
          const file = await window.fetch(rule.url);
          if (!file.ok) throw new Error(`Font not found: ${rule.url}`);
          const font = new FontFace(rule.family, await file.arrayBuffer(), { style: rule.style, weight: rule.weight });
          await font.load();
          document.fonts.add(font);
          return font;
        })());
      }
      return replaced.get(rule.url);
    }));
    return rules.length > 0;
  };
  const loadFont = FontFaceSet.prototype.load;
  FontFaceSet.prototype.load = async function (font, ...text) {
    try { return await loadFont.call(this, font, ...text); } catch (error) {
      const family = /(?:^|\s)[\d.]+(?:px|em|rem|pt|%)(?:\/\S+)?\s+(.+)$/i.exec(font);
      if (error.name !== 'NetworkError' || !family || !(await replaceFont(family[1].split(',')[0]).catch(() => false))) throw error;
      const rule = (await fontRules).find(item => item.family === plain(family[1].split(',')[0]));
      return [await replaced.get(rule.url)];
    }
  };
  document.fonts.addEventListener('loadingerror', event => {
    for (const face of event.fontfaces) replaceFont(face.family).catch(() => {});
  });
}

function addFileRescue(html) {
  const servers = [CDN_SERVERS.find(server => server.id === 'githack'), ...CDN_SERVERS.filter(server => server.id !== 'githack')].map(server => server.url);
  servers.splice(1, 0, 'https://raw.githubusercontent.com/{user}/{repo}/{ref}/{path}');
  const script = `<script>(${rescueFailedFiles})(${JSON.stringify(servers)})<\/script>`;
  return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, head => head + script) : script + html;
}

/* ==================================================================== *
 *  Holiday themes. Switches and dates are in HOLIDAY_SETTINGS at the top.
 * ==================================================================== */
const HOLIDAY_LOOKS = {
  christmas: {
    greeting: 'Merry Christmas!', particle: 'snow', bulbs: ['#ff4d4d', '#ffd34d', '#4dd67a', '#5ab8ff'], hat: 'santa', snowCaps: true, scene: 'winter',
    light: { bg: '#e6f1f8', bg2: '#cfe3ef', brand: '#c22f39', brand2: '#a3232d', soft: '#fbe4e5', line: '#cfdfe8', text: '#1b3140', muted: '#526b7a' },
    dark: { bg: '#0a1420', bg2: '#0e1f2f', brand: '#ff7b80', brand2: '#c22f39', soft: '#3a1a22', line: '#274058', text: '#eef6fc', muted: '#a5bccd' }
  },
  newyear: {
    greeting: 'Happy New Year!', particle: 'confetti', bulbs: ['#ffd34d', '#ffffff', '#c9a6ff', '#7fd4ff'], hat: 'party',
    light: { bg: '#f3f0fb', bg2: '#e2dcf5', brand: '#6a45c9', brand2: '#5634ad', soft: '#ebe4fb', line: '#dcd4ef', text: '#271c45', muted: '#655a80' },
    dark: { bg: '#0d0a1c', bg2: '#17112e', brand: '#ffd34d', brand2: '#7a55d6', soft: '#2b2150', line: '#392d61', text: '#f6f2ff', muted: '#b8aed4' }
  },
  valentines: {
    greeting: "Happy Valentine's Day!", particle: 'hearts', bulbs: ['#ff5c8a', '#ffffff', '#ff9fbd', '#e0315f'], hat: 'heart',
    light: { bg: '#fff0f4', bg2: '#ffdde7', brand: '#d63369', brand2: '#b32355', soft: '#ffe3ec', line: '#f5cfdb', text: '#4a1428', muted: '#865365' },
    dark: { bg: '#1c0a12', bg2: '#2b0f1b', brand: '#ff7fa8', brand2: '#c93466', soft: '#47192c', line: '#5a2a3c', text: '#ffeef3', muted: '#d3a5b5' }
  },
  stpatricks: {
    greeting: "Happy St. Patrick's Day!", particle: 'clovers', bulbs: ['#2fa84f', '#ffd34d', '#8be08b', '#ffffff'], hat: 'leprechaun',
    light: { bg: '#ecf8ec', bg2: '#d3edd3', brand: '#1f8a3c', brand2: '#17702f', soft: '#dcf3df', line: '#c6e3c8', text: '#12351b', muted: '#4f7056' },
    dark: { bg: '#07140b', bg2: '#0b2011', brand: '#63d67d', brand2: '#1f8a3c', soft: '#143a20', line: '#235032', text: '#eafbee', muted: '#a0c4a9' }
  },
  easter: {
    greeting: 'Happy Easter!', particle: 'petals', bulbs: ['#ffb3d1', '#b8e6a3', '#ffe58a', '#a9d8ff'], hat: 'bunny',
    light: { bg: '#f5fbee', bg2: '#fdeef5', brand: '#8a4fc0', brand2: '#733ca6', soft: '#f1e5fb', line: '#e2dcec', text: '#35234a', muted: '#6d5f7d' },
    dark: { bg: '#120f1c', bg2: '#1d172b', brand: '#d2a6ff', brand2: '#8a4fc0', soft: '#332549', line: '#42345a', text: '#f6f0fd', muted: '#bcaecd' }
  },
  independence: {
    greeting: 'Happy 4th of July!', particle: 'stars', bulbs: ['#e23a45', '#ffffff', '#3f6fe0', '#ffffff'], hat: 'unclesam',
    light: { bg: '#eff3fb', bg2: '#dde6f7', brand: '#2b55b8', brand2: '#1f4297', soft: '#e1e9fa', line: '#d0daee', text: '#17274d', muted: '#566588' },
    dark: { bg: '#080e1c', bg2: '#0e1830', brand: '#86a9ff', brand2: '#2b55b8', soft: '#1b2b52', line: '#2a3c66', text: '#eef3ff', muted: '#a8b6d6' }
  },
  halloween: {
    greeting: 'Happy Halloween!', particle: 'bats', bulbs: ['#ff8a1f', '#9b5de5', '#ffd166', '#6bd66b'], hat: 'witch', scene: 'spooky',
    light: { bg: '#fbf0e4', bg2: '#f1dcc6', brand: '#c9570a', brand2: '#a84706', soft: '#fde5cf', line: '#e8d2bb', text: '#3a2010', muted: '#795b45' },
    dark: { bg: '#110b16', bg2: '#1c1025', brand: '#ff9a3d', brand2: '#c9570a', soft: '#3a2214', line: '#42304f', text: '#fbf1e8', muted: '#c4aebf' }
  },
  thanksgiving: {
    greeting: 'Happy Thanksgiving!', particle: 'leaves', bulbs: ['#d9772b', '#ffd166', '#b5452c', '#8a9a3b'], hat: 'pilgrim',
    light: { bg: '#faf3e8', bg2: '#f0e0c8', brand: '#b2541d', brand2: '#924214', soft: '#f8e4d0', line: '#e4d3ba', text: '#3d2613', muted: '#776048' },
    dark: { bg: '#150e08', bg2: '#22170c', brand: '#f0a35a', brand2: '#b2541d', soft: '#3f2814', line: '#4d3822', text: '#fbf3e8', muted: '#c9b49b' }
  }
};

const HOLIDAY_HATS = {
  santa: '<path d="M6 40C8 20 22 6 40 8c10 1 16 8 18 16-7-3-10 0-10 5l1 11z" fill="#d8323c"/><circle cx="58" cy="27" r="7" fill="#fff"/><rect x="2" y="37" width="50" height="11" rx="5.5" fill="#fff"/>',
  party: '<path d="M30 4 50 47H10z" fill="#7a55d6"/><path d="M24 17l13 4 4 8-20-5zM16 34l28 6 3 7H10z" fill="#ffd34d"/><circle cx="30" cy="5" r="5" fill="#ff6b9a"/>',
  heart: '<path d="M30 44C4 27 12 8 23 10c4 1 6 4 7 7 1-3 3-6 7-7 11-2 19 17-7 34z" fill="#e8336d"/>',
  leprechaun: '<path d="M14 8h32l3 30H11z" fill="#1f8a3c"/><rect x="11" y="28" width="38" height="9" fill="#123c1c"/><rect x="24" y="26" width="12" height="13" rx="2" fill="none" stroke="#ffd34d" stroke-width="3"/><rect x="2" y="38" width="56" height="8" rx="4" fill="#1f8a3c"/>',
  bunny: '<path d="M22 47C10 34 10 4 18 3c9 0 11 25 10 44zM38 47C50 34 50 4 42 3c-9 0-11 25-10 44z" fill="#fff" stroke="#e3cfe0"/><path d="M22 40c-6-10-7-28-4-30 4 0 6 18 6 30zM38 40c6-10 7-28 4-30-4 0-6 18-6 30z" fill="#ffb3d1"/>',
  unclesam: '<path d="M14 6h32l2 32H12z" fill="#fff"/><path d="M14 6h7l-1 32h-8zM27 6h7v32h-7zM40 6h6l2 32h-7z" fill="#e23a45"/><rect x="12" y="27" width="36" height="11" fill="#2b55b8"/><rect x="2" y="38" width="56" height="8" rx="4" fill="#2b55b8"/>',
  witch: '<path d="M12 41 27 6c2-4 7-4 12 1l5 5-7 2 11 27z" fill="#4b2a6b"/><path d="M15 33h30l3 8H12z" fill="#ff8a1f"/><ellipse cx="30" cy="43" rx="29" ry="5" fill="#3a1f55"/>',
  pilgrim: '<path d="M17 7h26l5 32H12z" fill="#4a3527"/><rect x="12" y="29" width="36" height="9" fill="#2c1e15"/><rect x="24" y="27" width="12" height="13" fill="none" stroke="#ffd166" stroke-width="3"/><rect x="2" y="38" width="56" height="8" rx="4" fill="#4a3527"/>'
};

const HOLIDAY_SCENES = {
  winter: '<path d="M0 104C140 70 260 84 400 96s300-30 440-14 240 22 360 4v74H0z" fill="#fff" opacity=".55"/><g fill="#2c7a4b"><path d="M120 28l30 40h-14l24 32h-80l24-32H90z"/><path d="M212 52l20 27h-9l16 21h-54l16-21h-9z" opacity=".8"/><path d="M1010 20l34 46h-15l27 36h-92l27-36h-15z"/><path d="M1108 50l22 29h-10l17 22h-58l17-22h-10z" opacity=".8"/></g><path d="M120 28l12 16q-12 7-24 0zM1010 20l13 18q-13 8-26 0z" fill="#fff"/><g fill="#ffd34d"><circle cx="120" cy="25" r="5"/><circle cx="1010" cy="17" r="5"/></g><g><circle cx="108" cy="58" r="3" fill="#ff4d4d"/><circle cx="130" cy="72" r="3" fill="#ffd34d"/><circle cx="106" cy="88" r="3" fill="#5ab8ff"/><circle cx="998" cy="54" r="3" fill="#ffd34d"/><circle cx="1022" cy="70" r="3" fill="#ff4d4d"/><circle cx="996" cy="88" r="3" fill="#5ab8ff"/></g><g fill="#fff" stroke="#c4d8e4" stroke-width="2"><circle cx="880" cy="108" r="27"/><circle cx="880" cy="70" r="19"/><circle cx="880" cy="42" r="14"/></g><path d="M866 32h28v-3h-5V14h-18v15h-5z" fill="#26323b"/><path d="M880 43l16 3-16 3z" fill="#ff8a1f"/><circle cx="875" cy="39" r="2" fill="#26323b"/><circle cx="885" cy="39" r="2" fill="#26323b"/><path d="M866 54q14 7 28 0l1 6q-15 7-30 0z" fill="#d8323c"/><path d="M0 122c180-26 330-14 520-4s420-26 680 2v40H0z" fill="#fff"/>',
  spooky: '<path d="M0 116c180-40 320-10 520-16s420-34 680 8v52H0z" fill="#2a1638"/><g fill="#5b4a69"><path d="M150 112V78q0-20 18-20t18 20v34zM250 114V86q0-15 14-15t14 15v28zM1010 112V74q0-20 19-20t19 20v38z"/></g><g fill="#ff8a1f"><ellipse cx="420" cy="112" rx="30" ry="23"/><ellipse cx="860" cy="110" rx="36" ry="27"/></g><g fill="#2a1638"><path d="M406 106l7-9 7 9zM422 106l7-9 7 9zM403 116q17 13 34 0l-5 9q-12 6-24 0zM843 103l8-11 8 11zM863 103l8-11 8 11zM839 115q21 16 42 0l-6 11q-15 7-30 0z"/></g><path d="M417 90q0-9 7-11v11zM857 84q0-11 8-13v13z" fill="#4f7a35"/>'
};

function easterDate(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
  const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

function currentHoliday(now = new Date()) {
  const preview = new URLSearchParams(location.search).get('holiday');
  if (preview !== null) return HOLIDAY_LOOKS[preview] ? preview : '';
  if (!HOLIDAY_SETTINGS.enabled) return '';
  if (HOLIDAY_LOOKS[HOLIDAY_SETTINGS.force]) return HOLIDAY_SETTINGS.force;
  const today = (now.getMonth() + 1) * 100 + now.getDate();
  const number = value => Number(value.replace('-', ''));
  for (const [name, theme] of Object.entries(HOLIDAY_SETTINGS.themes)) {
    if (!theme.on || !HOLIDAY_LOOKS[name]) continue;
    if (name === 'easter') {
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const days = Math.round((midnight - easterDate(now.getFullYear())) / 86400000);
      if (days >= -theme.daysBefore && days <= theme.daysAfter) return name;
      continue;
    }
    const from = number(theme.from), to = number(theme.to);
    if (from <= to ? today >= from && today <= to : today >= from || today <= to) return name;
  }
  return '';
}

function svgImage(width, height, content) {
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>`)}")`;
}

function holidayColors(selector, colors) {
  return `${selector}{--bg:${colors.bg};--bg-2:${colors.bg2};--brand:${colors.brand};--brand-2:${colors.brand2};--brand-soft:${colors.soft};--line:${colors.line};--text:${colors.text};--muted:${colors.muted}}`;
}

function setupHoliday() {
  const name = currentHoliday();
  if (!name) return;
  const look = HOLIDAY_LOOKS[name];
  const root = document.documentElement;
  root.dataset.holiday = name;

  // A string of lights: the wire and unlit bulbs, plus two layers that glow in turn.
  const spots = [[20, 15], [60, 20], [100, 20], [140, 15]];
  const bulbs = pick => spots.map(([x, y], i) => pick(i) ? `<ellipse cx="${x}" cy="${y + 6}" rx="4.5" ry="7" fill="${look.bulbs[i]}"/>` : '').join('');
  const wire = '<path d="M0 6Q80 26 160 6" fill="none" stroke="#3b4a41" stroke-width="2"/>' + spots.map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="5" rx="1" fill="#3b4a41"/>`).join('');
  const glow = pick => spots.map(([x, y], i) => pick(i) ? `<circle cx="${x}" cy="${y + 6}" r="12" fill="${look.bulbs[i]}" opacity=".45"/><ellipse cx="${x}" cy="${y + 6}" rx="4.5" ry="7" fill="#fff" opacity=".55"/>` : '').join('');
  const snow = '<path d="M0 8Q6 0 18 3t22-1 26 1 24-2 30 6v4q-6 9-12 1-6-6-12 0-5 11-11 1-7-6-13 1-5 6-10-1-7-5-12 1-6 9-12 0-6-6-13 1-6 6-12 0-6-4-13 0z" fill="#fff"/>';

  const css = [
    holidayColors(`html[data-holiday="${name}"]`, look.light),
    holidayColors(`html[data-holiday="${name}"][data-theme="dark"]`, look.dark),
    `.holiday-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}
    .brand-bar,.page>.panel{position:relative}
    .brand-mark h1{position:relative;display:inline-block}
    .holiday-hat{position:absolute;left:-13px;top:-17px;width:30px;height:26px;transform:rotate(-14deg);pointer-events:none;overflow:visible}
    .holiday-lights,.holiday-lights::before,.holiday-lights::after{position:absolute;pointer-events:none;background-repeat:repeat-x;background-size:160px 40px;height:40px}
    .holiday-lights{left:18px;right:18px;bottom:-29px;z-index:3;background-image:${svgImage(160, 40, wire + bulbs(() => true))}}
    .holiday-lights::before,.holiday-lights::after{content:"";inset:0;opacity:.15;animation:holidayGlow 2.4s ease-in-out infinite alternate}
    .holiday-lights::before{background-image:${svgImage(160, 40, glow(i => i % 2 === 0))}}
    .holiday-lights::after{background-image:${svgImage(160, 40, glow(i => i % 2 === 1))};animation-delay:-2.4s}
    @keyframes holidayGlow{from{opacity:.1}to{opacity:1}}
    .main-nav{margin-top:26px}
    .holiday-greeting{color:var(--brand);font-weight:900}
    .holiday-scene{position:relative;z-index:0;height:160px;margin-top:10px;border-radius:0 0 var(--radius-lg) var(--radius-lg);background:center bottom/cover no-repeat;pointer-events:none}`,
    look.snowCaps ? `.brand-bar::before,.page>.panel::before{content:"";position:absolute;left:14px;right:14px;top:-7px;height:20px;border-radius:12px;pointer-events:none;background:${svgImage(120, 20, snow)} repeat-x;filter:drop-shadow(0 1px 1px rgba(40,80,110,.25))}` : '',
    look.scene ? `.holiday-scene{background-image:${svgImage(1200, 160, HOLIDAY_SCENES[look.scene])}}` : '',
    'body:has(#gameOverlay.active) .holiday-canvas{display:none}'
  ].join('\n');
  const style = document.createElement('style');
  style.id = 'holidayStyle';
  style.textContent = css;
  document.head.append(style);

  const title = document.querySelector('.brand-mark h1');
  if (title) title.insertAdjacentHTML('beforeend', `<svg class="holiday-hat" viewBox="0 0 64 50" aria-hidden="true">${HOLIDAY_HATS[look.hat]}</svg>`);
  const tagline = document.querySelector('.brand-mark p');
  if (tagline) {
    const greeting = document.createElement('span');
    greeting.className = 'holiday-greeting';
    greeting.textContent = ` ${look.greeting}`;
    tagline.append(greeting);
  }
  const bar = document.querySelector('.brand-bar');
  if (bar) bar.insertAdjacentHTML('beforeend', '<div class="holiday-lights" aria-hidden="true"></div>');
  const shell = document.querySelector('.site-shell');
  if (shell && look.scene) shell.insertAdjacentHTML('beforeend', '<div class="holiday-scene" aria-hidden="true"></div>');
  if (HOLIDAY_SETTINGS.particles) setupHolidayParticles(look);
}

// Small pictures drawn once, then only moved around, so the effect stays cheap.
function makeHolidaySprites(kind, colors) {
  const draw = (paint, size = 32) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.translate(size / 2, size / 2);
    paint(ctx);
    return canvas;
  };
  const shape = (path, color) => draw(ctx => { ctx.fillStyle = color; ctx.fill(new Path2D(path)); });
  switch (kind) {
    case 'snow': {
      const dot = draw(ctx => {
        const soft = ctx.createRadialGradient(0, 0, 2, 0, 0, 13);
        soft.addColorStop(0, '#fff'); soft.addColorStop(.6, 'rgba(255,255,255,.85)'); soft.addColorStop(1, 'rgba(190,215,235,0)');
        ctx.fillStyle = soft; ctx.arc(0, 0, 13, 0, 7); ctx.fill();
      });
      const flake = draw(ctx => {
        ctx.lineCap = 'round';
        for (const [color, width] of [['rgba(120,165,200,.55)', 4.5], ['#fff', 2.5]]) {
          ctx.strokeStyle = color; ctx.lineWidth = width;
          for (let arm = 0; arm < 6; arm++) {
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -13); ctx.moveTo(-4, -11); ctx.lineTo(0, -7); ctx.lineTo(4, -11); ctx.stroke();
            ctx.rotate(Math.PI / 3);
          }
        }
      });
      return [dot, dot, flake];
    }
    case 'hearts': return colors.map(color => shape('M0 11C-17 0-11-12-4-10c2 0 3 2 4 4 1-2 2-4 4-4C11-12 17 0 0 11z', color));
    case 'clovers': return ['#2fa84f', '#57c26d'].map(color => shape('M0 1C-13 6-13-9-4-6-9-15 9-15 4-6 13-9 13 6 0 1zM-1 0h2l3 12-3 1z', color));
    case 'petals': return ['#ffb3d1', '#ffd9e8', '#ffe58a', '#c8b6ff'].map(color => shape('M0 11C-9 3-8-8 0-12 8-8 9 3 0 11z', color));
    case 'stars': return colors.map(color => shape('M0-12 3-4 12-4 5 2 7 10 0 5-7 10-5 2-12-4-3-4z', color));
    case 'bats': return [shape('M0-3 2-7 3-3C7-8 12-8 15-4 11-5 10-1 10 2 7 0 5 1 4 4L0 8-4 4C-5 1-7 0-10 2-10-1-11-5-15-4-12-8-7-8-3-3L-2-7z', '#4b2a6b')];
    case 'leaves': return ['#d9772b', '#b5452c', '#d9a521'].map(color => shape('M0-13 3-7 9-9 7-3 13 0 6 4 7 8 1 7 1 14-1 14-1 7-7 8-6 4-13 0-7-3-9-9-3-7z', color));
    default: return colors.map(color => shape('M-6-3H6V3H-6z', color));
  }
}

function setupHolidayParticles(look) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.querySelector('.main-nav');
  const overlay = document.getElementById('gameOverlay');
  let wanted = true;
  try { wanted = localStorage.getItem('diesmos.effects') !== 'off'; } catch (error) {}

  const canvas = document.createElement('canvas');
  canvas.className = 'holiday-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  const sprites = makeHolidaySprites(look.particle, look.bulbs);
  let pieces = [], width = 0, height = 0, frame = 0, last = 0;

  const add = anywhere => ({
    sprite: sprites[Math.floor(Math.random() * sprites.length)],
    x: Math.random() * width, y: anywhere ? Math.random() * height : -20,
    size: 6 + Math.random() * 12, speed: 18 + Math.random() * 38, sway: 8 + Math.random() * 18,
    phase: Math.random() * 6.3, turn: Math.random() * 6.3, spin: (Math.random() - .5) * 1.2, alpha: .45 + Math.random() * .5
  });
  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.round(width * height / 17000));
    pieces = Array.from({ length: count }, () => add(true));
  };
  const draw = now => {
    frame = requestAnimationFrame(draw);
    if (now - last < 30) return;
    const step = Math.min(.1, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, width, height);
    for (const piece of pieces) {
      piece.y += piece.speed * step;
      piece.phase += step;
      piece.turn += piece.spin * step;
      if (piece.y > height + 20) Object.assign(piece, add(false));
      const x = piece.x + Math.sin(piece.phase) * piece.sway;
      const cos = Math.cos(piece.turn), sin = Math.sin(piece.turn);
      ctx.globalAlpha = piece.alpha;
      ctx.setTransform(cos, sin, -sin, cos, x, piece.y);
      ctx.drawImage(piece.sprite, -piece.size, -piece.size, piece.size * 2, piece.size * 2);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };
  const update = () => {
    const run = wanted && !calm.matches && !document.hidden && !(overlay && overlay.classList.contains('active'));
    if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
    if (!run && frame) { cancelAnimationFrame(frame); frame = 0; ctx.clearRect(0, 0, width, height); }
  };

  if (nav) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-btn';
    const label = () => { button.textContent = wanted ? 'Effects On' : 'Effects Off'; button.setAttribute('aria-pressed', String(wanted)); };
    button.addEventListener('click', () => {
      wanted = !wanted;
      try { localStorage.setItem('diesmos.effects', wanted ? 'on' : 'off'); } catch (error) {}
      label(); update();
    });
    label();
    nav.append(button);
  }
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (window.innerWidth !== width || window.innerHeight > height) resize(); }, 200); }, { passive: true });
  document.addEventListener('visibilitychange', update);
  if (overlay) new MutationObserver(update).observe(overlay, { attributes: true, attributeFilter: ['class'] });
  if (calm.addEventListener) calm.addEventListener('change', update);
  resize();
  update();
}

async function loadGameInIframe(gameUrl, gameTitle = 'this game') {
  if (!gameIframe) return false;

  try {
    currentGameUrl = gameUrl;
    currentGame = currentGame || null;
    hideError();
    showLoading();
    clearIframeLoadTimeout();
    gameIframe.src = 'about:blank';
    gameIframe.removeAttribute('srcdoc');
    const request = ++loadRequest;
    const html = await prepareGameHtml(await fetchGamePage(gameUrl));
    if (request !== loadRequest || !gameOverlay.classList.contains('active')) return false;   // closed meanwhile

    const blob = new Blob([html], { type: 'text/html' });
    const blobUrl = URL.createObjectURL(blob);

    if (previousBlobUrl) {
      URL.revokeObjectURL(previousBlobUrl);
    }

    previousBlobUrl = blobUrl;
    gameIframe.src = blobUrl;
    // Big games keep loading for a while and show their own progress, so the message steps aside.
    iframeLoadTimeout = window.setTimeout(hideLoading, 5000);
    lastError = null;
    return true;
  } catch (error) {
    if (gameUrl !== currentGameUrl) return false;
    clearIframeLoadTimeout();
    hideLoading();
    gameIframe.src = 'about:blank';
    showError(`Could not open ${gameTitle}.`, error.message);
    lastError = 'fatal_error';
    return false;
  }
}

function handleIframeLoad() {
  if (!gameIframe.src.startsWith('blob:')) return;   // the blank page shown in between
  clearIframeLoadTimeout();
  hideLoading();
  hideError();
  gameIframe.focus();   // so the keyboard works without clicking the game first
}

function handleIframeError() {
  clearIframeLoadTimeout();
  hideLoading();
  showError('The game did not load.', currentGameUrl || 'Unknown game URL');
  lastError = 'iframe_error';
}

function clearIframeLoadTimeout() {
  if (iframeLoadTimeout) {
    clearTimeout(iframeLoadTimeout);
    iframeLoadTimeout = null;
  }
}

function toggleFullscreen(element) {
  if (!element) return;

  const isFullscreen = document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement;

  if (!isFullscreen) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.mozRequestFullScreen) {
      element.mozRequestFullScreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
    return;
  }

  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  } else if (document.mozCancelFullScreen) {
    document.mozCancelFullScreen();
  } else if (document.msExitFullscreen) {
    document.msExitFullscreen();
  }
}

function handleFullscreenChange() {
  if (!fullscreenBtn) return;

  const isFullscreen = document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement;

  fullscreenBtn.textContent = isFullscreen ? 'Exit Fullscreen' : 'Fullscreen';
}

function resetCardTilt(card) {
  if (!card) return;

  const visual = card.querySelector('.game-card-visual');
  const image = card.querySelector('.game-image');
  if (visual) {
    visual.style.setProperty('--card-rotate-x', '0deg');
    visual.style.setProperty('--card-rotate-y', '0deg');
  }

  if (image) {
    image.style.setProperty('--image-rotate-x', '0deg');
    image.style.setProperty('--image-rotate-y', '0deg');
  }
}

function showPage(page) {
  const shortzPage = document.getElementById('shortz');
  if (shortzPage && shortzPage.classList.contains('active') && page !== 'shortz') {
    unloadShortz();
    fadeMusicForShortzExit();
  }
  document.querySelectorAll('.page').forEach((pageEl) => pageEl.classList.remove('active'));
  document.querySelectorAll('[data-page-link]').forEach((link) => link.classList.toggle('active', link.dataset.pageLink === page));
  const target = document.getElementById(page);
  if (target) target.classList.add('active');
  if (page === 'shortz' && !shortzHasLoaded) loadShortEmbed();
  if (page === 'games') addNewestPlays();
}
function showLoading() {
  if (!gameLoading) return;
  gameLoading.classList.add('active');
  gameLoading.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 2rem; margin-bottom: 1rem;"></div>
      <div>Getting your game ready...</div>
      <small>This might take a moment! ⏳</small>
      <div style="margin-top: 1rem; font-size: 0.8rem; color: #ff66b2;">
        If it takes too long, try the Retry button!
      </div>
    </div>
  `;
}

function hideLoading() {
  if (!gameLoading) return;
  gameLoading.classList.remove('active');
}


function showError(userMessage, technicalReason = 'Unknown error') {
  if (!gameError) return;
  gameError.innerHTML = `
    <div style="text-align:center;">
      <div style="font-size:2rem;margin-bottom:0.5rem;"></div>

      <div style="margin-bottom:0.75rem;">
        ${userMessage}
      </div>

      <details style="
        margin-top:0.5rem;
        text-align:left;
        background:rgba(0,0,0,0.4);
        padding:0.75rem;
        border-radius:6px;
        font-size:0.85rem;
      ">
        <summary style="cursor:pointer;color:#ff9ad5;">
          Advanced details
        </summary>

        <div style="margin-top:0.5rem;line-height:1.4;">
          <strong>Possible reason:</strong><br>
          ${technicalReason}<br><br>

          <strong>Game URL:</strong><br>
          <code style="word-break:break-all;">
            ${currentGameUrl || 'Unknown'}
          </code><br><br>

          <strong>Load method:</strong><br>
          Blob / iframe hybrid loader
        </div>
      </details>

      <button type="button" class="retry-btn" style="margin-top:.9rem" onclick="retryGameLoad()">Try again</button>
      <div style="margin-top:.6rem;font-size:.85rem">Still stuck? Pick another game server at the top.</div>
    </div>
  `;

  gameError.classList.add('active');
}


function hideError() {
  if (!gameError) return;
  gameError.classList.remove('active');
  if (errorTimeout) {
    clearTimeout(errorTimeout);
    errorTimeout = null;
  }
}


function retryGameLoad() {
  if (currentGame && currentGameUrl) {
    hideError();
    loadGameInIframe(currentGameUrl, currentGame.title || 'this game');
  }
}


function openGame(gameId) {
  const game = games.find(g => g.id === gameId);
  if (!game) return;
  logToClicky(game.title);
  
  if (overlayCloseTimeout) {
    clearTimeout(overlayCloseTimeout);
    overlayCloseTimeout = null;
  }

  currentGame = game;
  saveRecentGame(game.id);
  renderHomeRails();
  overlayGameTitle.textContent = `Playing: ${game.title} `;
  
  
  gameOverlay.classList.remove('closing');
  gameOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  
  const gameUrl = game.translatedUrl || game.url;
  
  loadGameInIframe(gameUrl, game.title);
}


function closeGameOverlay() {
  loadRequest++;
  if (!gameOverlay || !gameOverlay.classList.contains('active')) return;

  gameOverlay.classList.add('closing');
  gameOverlay.classList.remove('active');

  clearIframeLoadTimeout();

  if (overlayCloseTimeout) {
    clearTimeout(overlayCloseTimeout);
  }

  overlayCloseTimeout = window.setTimeout(() => {
    hideLoading();
    hideError();
    gameIframe.src = 'about:blank';

    if (previousBlobUrl) {
      URL.revokeObjectURL(previousBlobUrl);
      previousBlobUrl = null;
    }

    currentGame = null;
    currentGameUrl = '';
    lastError = null;
    document.body.style.overflow = '';
    gameOverlay.classList.remove('closing');
    overlayCloseTimeout = null;
  }, 220);

  if (document.fullscreenElement || 
      document.webkitFullscreenElement || 
      document.mozFullScreenElement || 
      document.msFullscreenElement) {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }
}


function downloadGame() {
  if (!currentGame) {
    alert('No game loaded to download! ');
    return;
  }
  
  try {
    
    const gameUrl = currentGame.translatedUrl || currentGame.url;
    
    
    fetchGamePage(gameUrl)
      .then(gameHtml => {
        
        if (!gameHtml.includes('<html') && !gameHtml.includes('<!DOCTYPE')) {
          throw new Error('Not valid HTML');
        }
        
        
        let modifiedHtml = gameHtml;
        
       
        const bodyStart = modifiedHtml.indexOf('<body');
        if (bodyStart !== -1) {
          const bodyEnd = modifiedHtml.indexOf('>', bodyStart) + 1;
          const watermark = `
            <div style="
              position: fixed;
              top: 10px;
              left: 10px;
              background: rgba(0,0,0,0.7);
              color: white;
              padding: 8px 12px;
              border-radius: 5px;
              font-family: Arial, sans-serif;
              font-size: 12px;
              z-index: 9999;
              border: 1px solid rgba(255,102,178,0.5);
            ">
              ${currentGame.title} - Downloaded from Diesmos 
            </div>
          `;
          modifiedHtml = modifiedHtml.slice(0, bodyEnd) + watermark + modifiedHtml.slice(bodyEnd);
        } else {
         
          modifiedHtml += `
            <div style="
              position: fixed;
              top: 10px;
              left: 10px;
              background: rgba(0,0,0,0.7);
              color: white;
              padding: 8px 12px;
              border-radius: 5px;
              font-family: Arial, sans-serif;
              font-size: 12px;
              z-index: 9999;
              border: 1px solid rgba(255,102,178,0.5);
            ">
              ${currentGame.title} - Downloaded from Diesmos 
            </div>
          `;
        }
        
        
        const blob = new Blob([modifiedHtml], { type: 'text/html' });
        
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        
        const cleanTitle = currentGame.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const filename = `diesmos_${cleanTitle}.html`;
        
        a.href = url;
        a.download = filename;
        
        
        document.body.appendChild(a);
        a.click();
        
        
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 100);
        
      })
      .catch(error => {
        
        const fallbackHtml = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>${currentGame.title}</title>
              <style>
                html, body {
                  margin: 0;
                  padding: 0;
                  width: 100%;
                  height: 100%;
                  overflow: hidden;
                  background: #000;
                }
                iframe {
                  width: 100%;
                  height: 100%;
                  border: none;
                }
                .game-info {
                  position: fixed;
                  top: 10px;
                  left: 10px;
                  background: rgba(0,0,0,0.7);
                  color: white;
                  padding: 10px;
                  border-radius: 5px;
                  font-family: Arial, sans-serif;
                  font-size: 12px;
                  z-index: 1000;
                  border: 1px solid rgba(255,102,178,0.5);
                }
              </style>
            </head>
            <body>
              <div class="game-info">
                ${currentGame.title} - Downloaded from Diesmos 
              </div>
              <iframe src="${gameUrl}" allowfullscreen></iframe>
            </body>
          </html>
        `;
        
        const blob = new Blob([fallbackHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        const cleanTitle = currentGame.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const filename = `diesmos_${cleanTitle}.html`;
        
        a.href = url;
        a.download = filename;
        
        document.body.appendChild(a);
        a.click();
        
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 100);
      });
    
  } catch (error) {
    alert('Oops! Could not download the game \nTry loading it first, then download!');
  }
}


function toggleFavorite(gameId){
  const id=Number(gameId);const next=getFavorites();const index=next.indexOf(id);const game=games.find(g=>Number(g.id)===id);
  if(index===-1){next.push(id);if(game)logToClicky(`${game.title} favorite_add`);}else{next.splice(index,1);if(game)logToClicky(`${game.title} favorite_remove`);}
  saveFavorites(next);syncFavoriteButtons();
}

function syncFavoriteButtons() {
  gamesGrid.querySelectorAll('.favorite-btn').forEach(button => {
    const saved = favorites.includes(Number(button.dataset.id));
    button.classList.toggle('favorited', saved);
    button.setAttribute('aria-label', saved ? 'Remove from favorites' : 'Add to favorites');
    button.textContent = saved ? '♥' : '♡';
  });
}


function renderFavorites() {
  renderHomeFavoriteRail();
}

function openSuggestions() {
  window.open(
    "https://docs.google.com/forms/d/e/1FAIpQLSfqTJRoaUQJ3YgpZALPIE85umsW12IBXtv6BaI9Y0fdB_XqzQ/viewform?fbzx=492301836448601508&pli=1",
    "_blank"
  );
}

function setupMusicPlayer() {
  if (!musicAudio) return;

  // Hosted audio is consumed by Web Audio for the visualizer, so request CORS
  // before any source is assigned. This prevents cross-origin tracks from
  // becoming silent when connected to MediaElementSource.
  musicAudio.crossOrigin = 'anonymous';
  musicAudio.loop = false;

  
  // If a cover URL 404s or fails to decode, fall back to blankcd.png instead
  // of showing a broken image. Guard with a flag so we don't loop on failure.
  document.querySelectorAll('.album-art').forEach((image) => {
    image.addEventListener('error', () => {
      if (image.dataset.fallbackApplied === 'true') return;
      image.dataset.fallbackApplied = 'true';
      image.src = DEFAULT_CD_ART;
    });
  });

  if (musicUploadBtn) musicUploadBtn.addEventListener('click', () => {
    if (musicFilePicker) { musicFilePicker.value = ''; musicFilePicker.click(); }
  });
  if (musicFilePicker) musicFilePicker.addEventListener('change', handleMusicFileSelect);

  if (musicPlayPauseBtn) musicPlayPauseBtn.addEventListener('click', async () => {
    if (!musicAudio.src) {
      musicFilePicker?.click();
      return;
    }
    if (musicAudio.paused) {
      try { await startMusicPlayback(); }
      catch (error) { musicStatus && (musicStatus.textContent = 'Could not start playback.'); }
    } else {
      musicAudio.pause();
    }
  });

  if (musicLoopBtn) musicLoopBtn.addEventListener('click', () => {
    musicAudio.loop = !musicAudio.loop;
    updateMusicUi();
  });

  const syncEffects = () => {
    const pitch = Number(musicPitchSlider?.value ?? musicPitch ?? 0);
    musicPitch = Math.max(-12, Math.min(12, pitch));
    localStorage.setItem('diesmos.music.pitch', String(musicPitch));
    const effectiveSpeed = Math.pow(2, musicPitch / 12);
    if (musicSpeedValue) musicSpeedValue.textContent = `${effectiveSpeed.toFixed(2)}×`;
    musicAudio.playbackRate = effectiveSpeed;
    if ('preservesPitch' in musicAudio) musicAudio.preservesPitch = false;
    else if ('mozPreservesPitch' in musicAudio) musicAudio.mozPreservesPitch = false;
    else if ('webkitPreservesPitch' in musicAudio) musicAudio.webkitPreservesPitch = false;
  };

  const syncVolume = () => {
    const v = Number(musicVolumeSlider?.value ?? 100);
    const normalized = Math.max(0, Math.min(100, v)) / 100;
    musicAudio.volume = normalized;
    if (musicVolumeValue) musicVolumeValue.textContent = `${Math.round(normalized * 100)}%`;
  };

  if (musicPitchSlider) {
    musicPitchSlider.value = String(musicPitch);
    musicPitchSlider.addEventListener('input', syncEffects);
  }
  if (musicVolumeSlider) {
    musicVolumeSlider.addEventListener('input', syncVolume);
  }
  syncEffects();
  syncVolume();

  // ---- Progress / seek bar ----
  const updateProgressUi = () => {
    if (!musicProgress) return;
    const duration = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
    const current = Number.isFinite(musicAudio.currentTime) ? musicAudio.currentTime : 0;
    if (!isSeeking) {
      musicProgress.value = duration > 0 ? String(Math.round((current / duration) * 1000)) : '0';
    }
    if (musicCurrentTime) musicCurrentTime.textContent = formatClock(current);
    if (musicDuration) musicDuration.textContent = formatClock(duration);
  };

  if (musicProgress) {
    musicProgress.addEventListener('input', () => {
      isSeeking = true;
      const duration = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
      const ratio = Number(musicProgress.value) / 1000;
      if (musicCurrentTime) musicCurrentTime.textContent = formatClock(ratio * duration);
    });
    const commitSeek = () => {
      const duration = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
      if (duration > 0) {
        const ratio = Number(musicProgress.value) / 1000;
        musicAudio.currentTime = ratio * duration;
      }
      isSeeking = false;
      updateProgressUi();
    };
    musicProgress.addEventListener('change', commitSeek);
    musicProgress.addEventListener('pointerup', commitSeek);
    musicProgress.addEventListener('keyup', commitSeek);
  }
  musicAudio.addEventListener('timeupdate', updateProgressUi);
  musicAudio.addEventListener('loadedmetadata', updateProgressUi);
  musicAudio.addEventListener('durationchange', updateProgressUi);
  musicAudio.addEventListener('seeked', updateProgressUi);
  musicAudio.addEventListener('ended', updateProgressUi);
  updateProgressUi();

  // ---- Skip buttons ----
  const playPreviousTrack = () => {
    // Restart current track if we're more than 3s in (standard media behaviour).
    if (Number.isFinite(musicAudio.currentTime) && musicAudio.currentTime > 3) {
      musicAudio.currentTime = 0;
      return;
    }
    if (diesmosMusicQueue.length && diesmosMusicQueueIndex > 0) {
      diesmosMusicQueueIndex -= 1;
      playDiesmosHostedTrack(diesmosMusicQueue[diesmosMusicQueueIndex], true);
    } else {
      musicAudio.currentTime = 0;
    }
  };
  const playNextTrack = () => {
    if (diesmosMusicQueue.length && diesmosMusicQueueIndex >= 0 && diesmosMusicQueueIndex < diesmosMusicQueue.length - 1) {
      diesmosMusicQueueIndex += 1;
      playDiesmosHostedTrack(diesmosMusicQueue[diesmosMusicQueueIndex], true);
    }
  };
  if (musicPrevBtn) musicPrevBtn.addEventListener('click', playPreviousTrack);
  if (musicNextBtn) musicNextBtn.addEventListener('click', playNextTrack);

  musicAudio.addEventListener('play', async () => {
    await ensureVisualizerGraph();
    updateMusicUi();
    startVisualizer();
  });
  musicAudio.addEventListener('pause', updateMusicUi);
  musicAudio.addEventListener('loadedmetadata', updateMusicUi);
  musicAudio.addEventListener('ended', () => {
    updateMusicUi();
    if (diesmosMusicQueue.length && diesmosMusicQueueIndex >= 0 && diesmosMusicQueueIndex < diesmosMusicQueue.length - 1) {
      diesmosMusicQueueIndex += 1;
      playDiesmosHostedTrack(diesmosMusicQueue[diesmosMusicQueueIndex], false);
    }
  });
  updateMusicUi();
  initBottomVisualizer();
}

async function handleMusicFileSelect(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !musicAudio) return;
  diesmosMusicQueue = [];
  diesmosMusicQueueIndex = -1;
  currentDiesmosHostedTrack = null;
  if (currentMusicUrl) URL.revokeObjectURL(currentMusicUrl);
  if (currentCoverUrl) { URL.revokeObjectURL(currentCoverUrl); currentCoverUrl = null; }
  currentMusicUrl = URL.createObjectURL(file);
  musicAudio.src = currentMusicUrl;
  currentMusicMeta = await extractAudioMetadata(file);
  applyMusicMetadata(currentMusicMeta);
  updateMusicUi();
  await startMusicPlayback();
}

async function startMusicPlayback() {
  if (!musicAudio) return;
  await ensureVisualizerGraph();
  musicAudio.playbackRate = Math.pow(2, musicPitch / 12);
  await musicAudio.play();
  updateMusicUi();
}

function buildHostedMusicUrl(path) {
  const cleanPath = String(path || '').replace(/^\/+/, '').split('/').filter(Boolean);
  return 'https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/diesmosmusic@main/' + cleanPath.map(part => encodeURIComponent(decodeURIComponent(part))).join('/');
}

// The catalog generator stores title/artist/album reversed to dodge an old
// filename-scanning limitation. Reverse them back before display. URLs and
// paths are untouched because those are opaque hashes.
function reverseCatalogString(value) {
  if (typeof value !== 'string' || value.length === 0) return value || '';
  // Array.from splits on code points so emoji / astral chars survive the flip.
  return Array.from(value).reverse().join('');
}

function normalizeDiesmosMusicCatalog(raw) {
  if (!raw || !Array.isArray(raw.artists)) return { artists: [] };
  return { artists: raw.artists.map(artist => ({
    name: reverseCatalogString(artist.name),
    albums: (artist.albums || []).map(album => ({
      name: reverseCatalogString(album.name),
      coverArtUrl: album.coverArtUrl || '',
      songs: (album.songs || []).map(song => ({
        ...song,
        title: reverseCatalogString(song.title),
        artist: reverseCatalogString(song.artist),
        album: reverseCatalogString(song.album),
        // URL / path stay verbatim — they're hashes and reversing breaks them.
        url: song.url || buildHostedMusicUrl(song.path || '')
      }))
    }))
  })) };
}

async function loadDiesmosMusicCatalog() {
  // The catalog is generated directly inside the diesmosmusic repository and
  // loaded by <script src="https://testingcf.jsdelivr.net/gh/waycrosspublicmedia/diesmosmusic@85c1ae44bec2f39cac2856855397ec5a3b881df7/diesmos-music-catalog.js">.
  // Do not hit the GitHub API from the website: the generated catalog is the
  // single source of truth for the hosted music library.
  if (window.DIESMOS_MUSIC_CATALOG) {
    return normalizeDiesmosMusicCatalog(window.DIESMOS_MUSIC_CATALOG);
  }

  throw new Error('Diesmos Music catalog script did not load. Make sure diesmos-music-catalog.js exists in the diesmosmusic repository.');
}
async function initDiesmosHostedMusic() {
  if (!diesmosMusicArtists || !diesmosMusicTracks) return;
  try {
    diesmosMusicCatalog = await loadDiesmosMusicCatalog();
    if (diesmosMusicStatus) diesmosMusicStatus.textContent = `${diesmosMusicCatalog.artists.length} artists`;
    renderDiesmosMusicArtists();
    if (diesmosMusicCatalog.artists[0]) selectDiesmosArtist(diesmosMusicCatalog.artists[0].name);
  } catch (error) {
    if (diesmosMusicStatus) diesmosMusicStatus.textContent = 'Hosted library unavailable';
    diesmosMusicTracks.innerHTML = '<div class="music-track-empty">Run the catalog generator to bundle a local copy of the Diesmos Music library.</div>';
  }
}

function renderDiesmosMusicArtists() {
  diesmosMusicArtists.innerHTML = diesmosMusicCatalog.artists.map(artist => `<button type="button" class="music-artist-chip" data-music-artist="${escapeHtml(artist.name)}">${escapeHtml(artist.name)}</button>`).join('');
  diesmosMusicArtists.querySelectorAll('[data-music-artist]').forEach(btn => btn.addEventListener('click', () => selectDiesmosArtist(btn.dataset.musicArtist)));
}

function selectDiesmosArtist(name) {
  diesmosSelectedArtist = diesmosMusicCatalog.artists.find(a => a.name === name) || null;
  diesmosMusicArtists?.querySelectorAll('.music-artist-chip').forEach(btn => btn.classList.toggle('active', btn.dataset.musicArtist === name));
  if (!diesmosSelectedArtist || !diesmosMusicTracks) return;

  diesmosMusicTracks.innerHTML = `<div class="music-artist-view">
    <div class="music-artist-view-head"><strong>${escapeHtml(diesmosSelectedArtist.name)}</strong></div>
    ${diesmosSelectedArtist.albums.map((album, albumIndex) => `
      <details class="music-album" ${albumIndex === -1 ? 'open' : ''}>
        <summary class="music-album-summary">
          <span class="music-album-name">${escapeHtml(album.name)}</span>
          <span class="music-album-count">${album.songs.length} ${album.songs.length === 1 ? 'song' : 'songs'}</span>
        </summary>
        <div class="music-album-actions">
          <button type="button" class="music-track-play-all" data-play-album="${escapeHtml(album.name)}">Play album</button>
        </div>
        <div class="music-track-list music-album-track-list">
          ${album.songs.map((song, index) => `<div class="music-track-row"><div class="music-track-number">${song.track < 9999 ? String(song.track).padStart(2,'0') : String(index+1).padStart(2,'0')}</div><div class="music-track-main"><div class="music-track-title">${escapeHtml(song.title)}</div><div class="music-track-sub">${escapeHtml(album.name)}</div></div><div class="music-track-actions"><button type="button" class="music-track-play" data-play-song="${escapeHtml(song.path)}">Play</button></div></div>`).join('')}
        </div>
      </details>
    `).join('')}
  </div>`;

  // Albums intentionally start collapsed.
  diesmosMusicTracks.querySelectorAll('details.music-album').forEach(details => { details.open = false; });
  diesmosMusicTracks.querySelectorAll('[data-play-song]').forEach(btn => btn.addEventListener('click', async () => {
    const song = findDiesmosSong(btn.dataset.playSong);
    if (song) { diesmosMusicQueue = []; diesmosMusicQueueIndex = -1; await playDiesmosHostedTrack(song, true); }
  }));
  diesmosMusicTracks.querySelectorAll('[data-play-album]').forEach(btn => btn.addEventListener('click', async () => {
    const album = diesmosSelectedArtist.albums.find(a => a.name === btn.dataset.playAlbum);
    if (!album || !album.songs.length) return;
    diesmosMusicQueue = album.songs.slice();
    diesmosMusicQueueIndex = 0;
    await playDiesmosHostedTrack(diesmosMusicQueue[0], true);
  }));
}

function findDiesmosSong(path) {
  for (const artist of diesmosMusicCatalog.artists) for (const album of artist.albums) for (const song of album.songs) if (song.path === path) return song;
  return null;
}
async function fetchEmbeddedCoverArt(url) {
  if (!url) return null;
  try {
    // ID3v2 is at the start of the file. 1 MB covers essentially all real-world
    // APIC frames; the server will return a 206 Partial Content response.
    const response = await fetch(url, { headers: { Range: 'bytes=0-1048575' } });
    if (!response.ok && response.status !== 206) return null;

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    if (bytes.length < 10 || readAscii(bytes, 0, 3) !== 'ID3') return null;

    const versionMajor = bytes[3];
    const tagSize = readSyncSafeInteger(bytes, 6);
    const tagEnd = Math.min(bytes.length, 10 + tagSize);
    let offset = 10;

    while (offset + 10 <= tagEnd) {
      const frameId = readAscii(bytes, offset, 4);
      if (!frameId.trim() || frameId === '\u0000\u0000\u0000\u0000') break;

      const frameSize = versionMajor === 4
        ? readSyncSafeInteger(bytes, offset + 4)
        : readBigEndianInteger(bytes, offset + 4, 4);

      if (!frameSize || offset + 10 + frameSize > tagEnd) break;

      if (frameId === 'APIC') {
        const frameData = bytes.slice(offset + 10, offset + 10 + frameSize);
        const picture = parseApicFrame(frameData);
        if (picture) {
          const blob = new Blob([picture.data], { type: picture.mime });
          return URL.createObjectURL(blob);
        }
      }

      offset += 10 + frameSize;
    }
  } catch (error) {
    console.warn('Could not read embedded cover art from stream:', error);
  }
  return null;
}
async function playDiesmosHostedTrack(song, autoPlay = true) {
  if (!song || !musicAudio) return;
  if (currentMusicUrl) { URL.revokeObjectURL(currentMusicUrl); currentMusicUrl = null; }
  if (currentCoverUrl) { URL.revokeObjectURL(currentCoverUrl); currentCoverUrl = null; }
  currentDiesmosHostedTrack = song;

  // 1. Prefer a cover already provided by the catalog.
  const artist = diesmosMusicCatalog.artists.find(a => a.name === song.artist);
  const album = artist?.albums.find(a => a.name === song.album);
  const catalogCover = song.coverArtUrl || album?.coverArtUrl || '';

  currentMusicMeta = {
    title: song.title,
    artist: song.artist || '',
    album: song.album || '',
    fileType: 'MP3',
    fileSize: '',
    durationText: '',
    coverArtUrl: catalogCover
  };

  // Hosted catalog tracks should start from the beginning and never inherit a
  // previous looping state.
  musicAudio.pause();
  musicAudio.loop = false;
  musicAudio.currentTime = 0;
  const streamUrl = song.url || buildHostedMusicUrl(song.path || '');
  musicAudio.src = streamUrl;
  musicAudio.load();
  applyMusicMetadata(currentMusicMeta);
  updateMusicUi();

  if (autoPlay !== false) {
    try {
      await startMusicPlayback();
    } catch (error) {
      console.error('Diesmos Music playback failed:', error, musicAudio.src);
      if (musicStatus) musicStatus.textContent = 'Could not play this hosted track.';
      updateMusicUi();
    }
  }

  // 2. If the catalog has no cover, try the file's own ID3 tag in the background.
  //    This never blocks playback; if it fails, blankcd.png stays visible.
  if (!catalogCover && streamUrl) {
    fetchEmbeddedCoverArt(streamUrl).then((embeddedUrl) => {
      if (!embeddedUrl) return;

      // A different track may have started while we were fetching.
      if (currentDiesmosHostedTrack !== song) {
        URL.revokeObjectURL(embeddedUrl);
        return;
      }

      if (currentCoverUrl) URL.revokeObjectURL(currentCoverUrl);
      currentCoverUrl = embeddedUrl;
      currentMusicMeta.coverArtUrl = embeddedUrl;
      applyMusicMetadata(currentMusicMeta);
    });
  }
}

async function ensureVisualizerGraph() {
  if (!musicAudio) return;

  if (!musicAudioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      musicStatus.textContent = 'Visualizer not supported in this browser.';
      return;
    }

    musicAudioContext = new AudioContextClass();
    musicAnalyser = musicAudioContext.createAnalyser();
    musicAnalyser.fftSize = 128;
    musicAnalyser.smoothingTimeConstant = 0.82;
    musicSourceNode = musicAudioContext.createMediaElementSource(musicAudio);
    musicSourceNode.connect(musicAnalyser);
    musicAnalyser.connect(musicAudioContext.destination);
  }

  if (musicAudioContext.state === 'suspended') {
    await musicAudioContext.resume();
  }
}

function updateMusicUi() {
  if (!musicAudio || !musicPlayPauseBtn || !musicStatus) return;

  const isPlaying = !musicAudio.paused && !musicAudio.ended && Boolean(musicAudio.src);
  const musicPlayerCard = document.getElementById('musicPlayerCard');
  const musicNowLabel = document.getElementById('musicNowLabel');
  if (musicPlayerCard) musicPlayerCard.classList.toggle('is-playing', isPlaying);
  if (musicNowLabel) musicNowLabel.textContent = isPlaying ? 'PLAYING' : (musicAudio.src ? 'PAUSED' : 'READY');
  const topState = document.getElementById('musicNowLabelTop');
  if (topState) topState.textContent = isPlaying ? 'PLAYING' : (musicAudio.src ? 'PAUSED' : 'READY');

  musicPlayPauseBtn.textContent = musicAudio.paused ? 'Play' : 'Pause';
  if (musicLoopBtn) {
    musicLoopBtn.textContent = musicAudio.loop ? 'Loop On' : 'Loop Off';
    musicLoopBtn.classList.toggle('active', musicAudio.loop);
  }

  if (!currentMusicMeta) {
    applyMusicMetadata(null);
  } else {
    applyMusicMetadata(currentMusicMeta);
  }

  if (!musicAudio.src) {
    musicStatus.textContent = 'Choose a song to start the visualizer.';
  } else if (musicAudio.paused) {
    musicStatus.textContent = 'Paused.';
  } else {
    musicStatus.textContent = 'Now playing.';
  }

  updateVisualizerVisibility();
syncMiniPlayer();
}

function startVisualizer() {
  if (visualizerFrame) return;
  visualizerFrame = requestAnimationFrame(drawVisualizerFrame);
}

function updateVisualizerVisibility() {
  if (!musicAudio) return;
  const playing = !musicAudio.paused && !musicAudio.ended && Boolean(musicAudio.src);

  document.querySelectorAll('.cd-disc, .floating-music-disc').forEach((disc) => {
    disc.classList.toggle('playing', playing);
    disc.classList.toggle('spinning', playing);
  });

  const bottomViz = document.getElementById('bottomVisualizer');
  if (bottomViz) bottomViz.classList.toggle('active', playing);

  const flashEl = document.getElementById('beatFlash');
  if (flashEl && !playing) flashEl.style.opacity = '0';

  syncMiniPlayer();
}
function drawVisualizerFrame(timestamp) {
  if (bottomVizCtx) drawBottomVisualizer(timestamp || performance.now());
  visualizerFrame = musicIsPlaying() ? requestAnimationFrame(drawVisualizerFrame) : null;
}

function applyMusicMetadata(meta) {
  const fallbackMeta = meta || getEmptyMusicMetadata();
  const art = fallbackMeta.coverArtUrl || DEFAULT_CD_ART;
  document.querySelectorAll('.album-art').forEach((image) => {
    // A fresh cover means the previous failure (if any) no longer applies.
    image.dataset.fallbackApplied = 'false';
    image.src = art;
    image.classList.add('active');
  });
  document.querySelectorAll('.cd-disc').forEach((disc) => disc.classList.toggle('has-art', Boolean(art)));
  const durationText = Number.isFinite(musicAudio.duration) ? formatDuration(musicAudio.duration) : fallbackMeta.durationText;
  const detailsParts = [fallbackMeta.fileType, fallbackMeta.fileSize, durationText].filter(Boolean);

  if (musicTrackLabel) {
    musicTrackLabel.textContent = fallbackMeta.title || 'No track loaded';
  }

  if (musicArtistLabel) {
    musicArtistLabel.textContent = fallbackMeta.artist || 'Unknown';
  }

  if (musicAlbumLabel) {
    musicAlbumLabel.textContent = fallbackMeta.album || 'Unknown';
  }

  if (musicDetailsLabel) {
    musicDetailsLabel.textContent = detailsParts.length ? detailsParts.join(' - ') : 'No file loaded';
  }
}

function getEmptyMusicMetadata() {
  return {
    title: '',
    artist: '',
    album: '',
    fileType: '',
    fileSize: '',
    durationText: '',
    coverArtUrl: ''
  };
}

async function extractAudioMetadata(file) {
  const fallback = buildFallbackMusicMetadata(file);

  try {
    if (file.type === 'audio/mpeg' || /\.mp3$/i.test(file.name)) {
      const id3Meta = await parseId3Metadata(file);
      return { ...fallback, ...id3Meta };
    }
  } catch (error) {
    console.warn('Could not read audio metadata:', error);
  }

  return fallback;
}

function buildFallbackMusicMetadata(file) {
  const baseName = file.name.replace(/\.[^.]+$/, '');
  const parts = baseName.split(/\s+-\s+/);
  const artist = parts.length > 1 ? parts.shift().trim() : '';
  const title = parts.length > 0 ? parts.join(' - ').trim() : baseName;

  return {
    title: title || 'Unknown Track',
    artist,
    album: '',
    fileType: (file.type || 'audio file').replace(/^audio\//i, '').toUpperCase(),
    fileSize: formatFileSize(file.size),
    durationText: '',
    coverArtUrl: ''
  };
}

async function parseId3Metadata(file) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (bytes.length < 10 || readAscii(bytes, 0, 3) !== 'ID3') {
    return {};
  }

  const versionMajor = bytes[3];
  const tagSize = readSyncSafeInteger(bytes, 6);
  const metadata = {};
  let offset = 10;
  const tagEnd = Math.min(bytes.length, 10 + tagSize);

  while (offset + 10 <= tagEnd) {
    const frameId = readAscii(bytes, offset, 4);
    if (!frameId.trim() || frameId === '\u0000\u0000\u0000\u0000') {
      break;
    }

    const frameSize = versionMajor === 4
      ? readSyncSafeInteger(bytes, offset + 4)
      : readBigEndianInteger(bytes, offset + 4, 4);

    if (!frameSize || offset + 10 + frameSize > tagEnd) {
      break;
    }

    const frameData = bytes.slice(offset + 10, offset + 10 + frameSize);

    if (frameId === 'APIC' && !metadata.coverArtUrl) {
      const picture = parseApicFrame(frameData);
      if (picture) {
        const blob = new Blob([picture.data], { type: picture.mime });
        metadata.coverArtUrl = URL.createObjectURL(blob);
      }
    }

    const decoded = decodeId3TextFrame(frameData);

    if (decoded) {
      if (frameId === 'TIT2') metadata.title = decoded;
      if (frameId === 'TPE1') metadata.artist = decoded;
      if (frameId === 'TALB') metadata.album = decoded;
    }

    offset += 10 + frameSize;
  }

  return metadata;
}

function parseApicFrame(frameData) {
  if (!frameData || frameData.length < 10) return null;
  const encoding = frameData[0];
  let offset = 1;
  let mimeEnd = offset;
  while (mimeEnd < frameData.length && frameData[mimeEnd] !== 0) mimeEnd++;
  let mime = readAscii(frameData, offset, mimeEnd - offset);
  offset = mimeEnd + 1;
  if (offset >= frameData.length) return null;
  offset += 1; // picture type

  // Description terminator depends on text encoding.
  let imageStart = offset;
  if (encoding === 1 || encoding === 2) {
    while (imageStart + 1 < frameData.length) {
      if (frameData[imageStart] === 0 && frameData[imageStart + 1] === 0) { imageStart += 2; break; }
      imageStart += 2;
    }
  } else {
    while (imageStart < frameData.length && frameData[imageStart] !== 0) imageStart++;
    imageStart += 1;
  }
  if (imageStart >= frameData.length) return null;
  if (!mime || mime === 'image/jpg') mime = 'image/jpeg';
  return { mime, data: frameData.slice(imageStart) };
}

function decodeId3TextFrame(frameData) {
  if (!frameData || frameData.length < 2) return '';

  const encoding = frameData[0];
  const content = frameData.slice(1);

  try {
    if (encoding === 0) {
      return new TextDecoder('iso-8859-1').decode(content).replace(/\u0000/g, '').trim();
    }

    if (encoding === 1 || encoding === 2) {
      const textBytes = content.length % 2 === 0 ? content : content.slice(0, -1);
      return new TextDecoder('utf-16').decode(textBytes).replace(/\u0000/g, '').trim();
    }

    if (encoding === 3) {
      return new TextDecoder('utf-8').decode(content).replace(/\u0000/g, '').trim();
    }
  } catch (error) {
    return '';
  }

  return '';
}

function readAscii(bytes, start, length) {
  let value = '';
  for (let i = 0; i < length; i++) {
    value += String.fromCharCode(bytes[start + i] || 0);
  }
  return value;
}

function readSyncSafeInteger(bytes, start) {
  return ((bytes[start] & 0x7f) << 21) |
         ((bytes[start + 1] & 0x7f) << 14) |
         ((bytes[start + 2] & 0x7f) << 7) |
         (bytes[start + 3] & 0x7f);
}

function readBigEndianInteger(bytes, start, length) {
  let value = 0;
  for (let i = 0; i < length; i++) {
    value = (value << 8) | (bytes[start + i] || 0);
  }
  return value;
}

function formatFileSize(size) {
  if (!Number.isFinite(size) || size <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = size;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex++;
  }

  const decimals = unitIndex === 0 ? 0 : 1;
  return `${value.toFixed(decimals)} ${units[unitIndex]}`;
}
function formatClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
/* ------------------------------------------------------------------ *
 *  Mini player (floating CD)
 * ------------------------------------------------------------------ */

let miniSeeking = false;

function syncMiniPlayer() {
  if (!musicAudio) return;
  const titleEl  = document.getElementById('miniTrackLabel');
  const artistEl = document.getElementById('miniArtistLabel');
  const playBtn  = document.getElementById('miniPlayPauseBtn');

  if (titleEl)  titleEl.textContent  = (currentMusicMeta && currentMusicMeta.title)  || 'No track loaded';
  if (artistEl) artistEl.textContent = (currentMusicMeta && currentMusicMeta.artist) || 'Unknown';
  if (playBtn)  playBtn.textContent  = musicAudio.paused ? 'Play' : 'Pause';

  // Cover art — reuse whatever the big player already resolves.
  const art = document.getElementById('floatingAlbumArt');
  if (art) {
    const cover = (currentMusicMeta && currentMusicMeta.coverArtUrl) || DEFAULT_CD_ART;
    if (art.getAttribute('src') !== cover) art.setAttribute('src', cover);
    art.classList.add('active');
  }
}

function updateMiniProgress() {
  if (!musicAudio) return;
  const bar = document.getElementById('miniProgress');
  const cur = document.getElementById('miniCurrentTime');
  const dur = document.getElementById('miniDuration');
  const buf = document.getElementById('miniBuffer');

  const duration = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
  const current  = Number.isFinite(musicAudio.currentTime) ? musicAudio.currentTime : 0;

  if (bar && !miniSeeking) {
    bar.value = duration > 0 ? String(Math.round((current / duration) * 1000)) : '0';
  }
  if (cur) cur.textContent = formatClock(current);
  if (dur) dur.textContent = formatClock(duration);

  if (buf) {
    if (duration > 0 && musicAudio.buffered && musicAudio.buffered.length) {
      const end = musicAudio.buffered.end(musicAudio.buffered.length - 1);
      buf.style.width = `${Math.min(100, (end / duration) * 100)}%`;
    } else {
      buf.style.width = '0%';
    }
  }
}

function setupMiniPlayer() {
  const disc = document.getElementById('floatingMusicDisc');
  const panel = document.getElementById('miniPlayer');
  if (!disc || !panel) return;

  const setOpen = (open) => {
    panel.classList.toggle('active', open);
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    disc.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  disc.addEventListener('click', (event) => {
    event.stopPropagation();
    setOpen(!panel.classList.contains('active'));
  });

  // Click anywhere outside closes the panel.
  document.addEventListener('click', (event) => {
    if (!panel.classList.contains('active')) return;
    if (panel.contains(event.target) || disc.contains(event.target)) return;
    setOpen(false);
  });

  const expand = document.getElementById('miniExpandBtn');
  if (expand) expand.addEventListener('click', () => { setOpen(false); openMusicTab(); });

  const playBtn = document.getElementById('miniPlayPauseBtn');
  if (playBtn) playBtn.addEventListener('click', async () => {
    if (!musicAudio.src) { musicFilePicker && musicFilePicker.click(); return; }
    if (musicAudio.paused) {
      try { await startMusicPlayback(); } catch (e) {}
    } else {
      musicAudio.pause();
    }
  });

  const prevBtn = document.getElementById('miniPrevBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (musicAudio.currentTime > 3) { musicAudio.currentTime = 0; return; }
    if (diesmosMusicQueue.length && diesmosMusicQueueIndex > 0) {
      diesmosMusicQueueIndex -= 1;
      playDiesmosHostedTrack(diesmosMusicQueue[diesmosMusicQueueIndex], true);
    } else {
      musicAudio.currentTime = 0;
    }
  });

  const nextBtn = document.getElementById('miniNextBtn');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (diesmosMusicQueue.length && diesmosMusicQueueIndex >= 0 && diesmosMusicQueueIndex < diesmosMusicQueue.length - 1) {
      diesmosMusicQueueIndex += 1;
      playDiesmosHostedTrack(diesmosMusicQueue[diesmosMusicQueueIndex], true);
    }
  });

  const bar = document.getElementById('miniProgress');
  if (bar) {
    bar.addEventListener('input', () => {
      miniSeeking = true;
      const duration = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
      const ratio = Number(bar.value) / 1000;
      const cur = document.getElementById('miniCurrentTime');
      if (cur) cur.textContent = formatClock(ratio * duration);
    });
    const commit = () => {
      const duration = Number.isFinite(musicAudio.duration) ? musicAudio.duration : 0;
      if (duration > 0) musicAudio.currentTime = (Number(bar.value) / 1000) * duration;
      miniSeeking = false;
      updateMiniProgress();
    };
    bar.addEventListener('change', commit);
    bar.addEventListener('pointerup', commit);
    bar.addEventListener('keyup', commit);
  }

  musicAudio.addEventListener('timeupdate', updateMiniProgress);
  musicAudio.addEventListener('progress', updateMiniProgress);
  musicAudio.addEventListener('loadedmetadata', updateMiniProgress);
  musicAudio.addEventListener('durationchange', updateMiniProgress);
  musicAudio.addEventListener('seeked', updateMiniProgress);
  musicAudio.addEventListener('ended', updateMiniProgress);

  updateMiniProgress();
  syncMiniPlayer();
}
function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '';
  const totalSeconds = Math.round(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

function exportCookies() {
  const payload = {
    exportedAt: new Date().toISOString(),
    cookies: document.cookie,
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'diesmos-cookies.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function importCookies() {
  if (!cookieFileInput) return;
  cookieFileInput.value = '';
  cookieFileInput.click();
}

function handleCookieUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);

      if (typeof payload.cookies === 'string' && payload.cookies.trim()) {
        payload.cookies.split(';').forEach(cookiePart => {
          const cookie = cookiePart.trim();
          if (cookie) {
            document.cookie = `${cookie}; path=/`;
          }
        });
      }

      if (Array.isArray(payload.favorites)) {
        localStorage.setItem('favorites', JSON.stringify(payload.favorites));
        favorites = payload.favorites;
        refreshGameViews({ preservePage: true });
      }

      alert('Cookies imported.');
    } catch (error) {
      alert(`Could not import cookies: ${error.message}`);
    }
  };

  reader.readAsText(file);
}


/* ------------------------------------------------------------------ *
 *  Bottom audio visualizer + beat flash
 * ------------------------------------------------------------------ */

let bottomVizCanvas = null;
let bottomVizCtx = null;

let beatBaseline = 0.28;   // slow-moving average of overall loudness
let beatFlash = 0;         // 0..1, drives the full-screen pulse
let beatCooldown = 0;      // frames left before another beat can trigger

function initBottomVisualizer() {
  bottomVizCanvas = document.getElementById('bottomVisualizer');
  if (bottomVizCanvas) bottomVizCtx = bottomVizCanvas.getContext('2d');
  resizeBottomVisualizer();
  window.addEventListener('resize', resizeBottomVisualizer, { passive: true });
}

function resizeBottomVisualizer() {
  if (!bottomVizCanvas) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const rect = bottomVizCanvas.getBoundingClientRect();
  bottomVizCanvas.width  = Math.max(1, Math.floor((rect.width  || window.innerWidth) * ratio));
  bottomVizCanvas.height = Math.max(1, Math.floor((rect.height || 140) * ratio));
}

function musicIsPlaying() {
  return Boolean(musicAudio && musicAudio.src && !musicAudio.paused && !musicAudio.ended);
}

function sampleAudioEnergy() {
  if (!musicAnalyser) return 0;
  const data = new Uint8Array(musicAnalyser.frequencyBinCount);
  musicAnalyser.getByteFrequencyData(data);
  let sum = 0;
  for (let i = 0; i < data.length; i++) sum += data[i];
  return sum / (data.length * 255);
}

let instantEnergy = 0;
let avgEnergy = 0.08;


function detectBeat(energy) {
  instantEnergy = energy;

  // Slow-moving baseline of "how loud is this track right now".
  avgEnergy = avgEnergy * 0.94 + energy * 0.06;

  // Peak = instant jumped meaningfully above the rolling average.
  if (beatCooldown > 0) {
    beatCooldown--;
  } else if (instantEnergy > avgEnergy * 1.18 && instantEnergy > 0.12) {
    beatFlash = Math.min(1, beatFlash + 0.8);
    beatCooldown = 5;
  }

  beatFlash *= 0.88;
  if (beatFlash < 0.004) beatFlash = 0;

  const flashEl = document.getElementById('beatFlash');
  if (flashEl) flashEl.style.opacity = beatFlash.toFixed(3);
}

/* Bottom-of-viewport mirrored audio bars. */
function drawBottomVisualizer(timestamp) {
  if (!bottomVizCtx || !bottomVizCanvas) return;
  const ctx = bottomVizCtx;
  const W = bottomVizCanvas.width;
  const H = bottomVizCanvas.height;
  if (!W || !H) return;

  ctx.clearRect(0, 0, W, H);
  if (!musicIsPlaying()) {
    const flashEl = document.getElementById('beatFlash');
    if (flashEl) flashEl.style.opacity = '0';
    beatFlash = 0;
    return;
  }

  const t = timestamp * 0.001;
  const barCount = 96;
  const barW = W / barCount;

  let data = null;
  if (musicAnalyser) {
    data = new Uint8Array(musicAnalyser.frequencyBinCount);
    musicAnalyser.getByteFrequencyData(data);
  }

  // Beat detection runs once per frame, not once per bar.
  detectBeat(sampleAudioEnergy());

  for (let i = 0; i < barCount; i++) {
    const half = barCount / 2;
    const distanceFromCenter = Math.abs(i - half) / half;
    const mirror = 1 - distanceFromCenter * 0.55;

    let value;
    if (data && data.length) {
      const src = Math.floor(Math.pow(i / barCount, 1.4) * data.length);
      value = (data[src] / 255) * mirror;
    } else {
      value = (Math.sin(i * 0.35 + t * 3) * 0.5 + 0.5) * 0.6 * mirror;
    }
    const wobble = (Math.sin(i * 0.8 + t * 4) * 0.5 + 0.5) * 0.08;
    value = Math.max(0, Math.min(1, value + wobble));

    const barH = Math.max(4, value * H * 0.9);
    const x = i * barW;
    const y = H - barH;

    const grad = ctx.createLinearGradient(0, y, 0, H);
    grad.addColorStop(0, `hsla(${108 + value * 45}, 88%, ${58 + value * 22}%, 0.95)`);
    grad.addColorStop(0.6, `hsla(${115 + value * 45}, 78%, 48%, 0.85)`);
    grad.addColorStop(1, `hsla(${122 + value * 45}, 70%, 32%, 0.35)`);
    ctx.fillStyle = grad;

    const r = Math.min(barW * 0.45, 3);
    ctx.beginPath();
    ctx.moveTo(x + 1, H);
    ctx.lineTo(x + 1, y + r);
    ctx.quadraticCurveTo(x + 1, y, x + 1 + r, y);
    ctx.lineTo(x + barW - 1 - r, y);
    ctx.quadraticCurveTo(x + barW - 1, y, x + barW - 1, y + r);
    ctx.lineTo(x + barW - 1, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `hsla(${110 + value * 45}, 95%, 88%, ${0.35 + value * 0.6})`;
    ctx.fillRect(x + 1, y, Math.max(1, barW - 2), 2);
  }

  const glow = ctx.createLinearGradient(0, H - 40, 0, H);
  glow.addColorStop(0, 'rgba(109, 209, 127, 0)');
  glow.addColorStop(1, 'rgba(109, 209, 127, 0.35)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, H - 40, W, 40);
}
/* ================================================================== *
 *  SHORTZ — YouTube Shorts viewer
 * ================================================================== */

const SHORTZ_API_HOSTS = [
  'https://invidious.f5.si',
  'https://inv.nadeko.net',
  'https://invidious.nerdvpn.de',
  'https://inv.thepixora.com',
  'https://yt.chocolatemoo53.com',
  'https://yewtu.be'
];
const SHORTZ_INSTANCE_DIRECTORY = 'https://api.invidious.io/instances.json?sort_by=health';
const SHORTZ_AUTOSCROLL_KEY = 'diesmos.shortz.autoscroll';
const SHORTZ_DEFAULT_DURATION_MS = 30000;
const SHORTZ_SWIPE_THRESHOLD = 50;
const SHORTZ_PREFETCH_THRESHOLD = 5;

const shortzFailedHosts = new Set();
let shortzApiHosts = null;
let shortzResults = [{ videoId: 'YiEcmWi4pNI', title: 'Featured short', author: 'YouTube', viewCount: 0 }];
let shortzIndex = 0;
let shortzHasLoaded = false;
let shortzSearchAvailable = true;
let shortzAutoscrollEnabled = true;
let shortzAutoscrollTimer = null;
let shortzTransitionDirection = 'next';
let shortzQuery = '';
let shortzNextPage = 2;
let shortzLoadingMore = false;
let shortzHasMore = true;

function makeShortzEmbedUrl(videoId) {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&controls=0`;
}

function makeShortzWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function unloadShortz() {
  const frame = document.getElementById('shortzFrame');
  clearShortzAutoscrollTimer();
  resetShortzProgress();
  if (frame) frame.src = 'about:blank';
  shortzHasLoaded = false;
}

function fadeMusicForShortzExit() {
  const audio = document.getElementById('musicAudio');
  const slider = document.getElementById('musicVolumeSlider');
  const value = document.getElementById('musicVolumeValue');
  if (!audio || audio.paused || audio.volume <= 0) return;
  const startingVolume = audio.volume;
  const startedAt = performance.now();
  const fade = (now) => {
    const progress = Math.min(1, (now - startedAt) / 1200);
    audio.volume = startingVolume * (1 - progress);
    if (slider) slider.value = String(Math.round(audio.volume * 100));
    if (value) value.textContent = `${Math.round(audio.volume * 100)}%`;
    if (progress < 1) requestAnimationFrame(fade);
  };
  requestAnimationFrame(fade);
}

function buildShortSubtitle(shortData, index, total) {
  const pieces = [];
  if (shortData.author) pieces.push(shortData.author);
  if (Number.isFinite(shortData.viewCount) && shortData.viewCount > 0)
    pieces.push(`${shortData.viewCount.toLocaleString()} views`);
  const totalLabel = shortzHasMore ? `${Math.max(total, 1)}+` : String(Math.max(total, 1));
  pieces.push(`Short ${index + 1} of ${totalLabel}`);
  return pieces.join(' - ');
}

function refreshShortzStatus() {
  const status = document.getElementById('shortzStatus');
  const shortData = shortzResults[shortzIndex];
  if (status && shortData) status.textContent = buildShortSubtitle(shortData, shortzIndex, shortzResults.length);
}

function mapShortzSearchItem(item) {
  return {
    videoId: item.videoId,
    title: item.title || 'Untitled short',
    author: item.author || '',
    viewCount: typeof item.viewCount === 'number' ? item.viewCount : 0,
    lengthSeconds: typeof item.lengthSeconds === 'number' ? item.lengthSeconds : 0
  };
}

function loadShortEmbed(result) {
  const frame = document.getElementById('shortzFrame');
  const status = document.getElementById('shortzStatus');
  const title = document.getElementById('shortzTitle');
  if (!frame || !status || !title) return;
  shortzHasLoaded = true;

  const shortData = result || shortzResults[shortzIndex];
  if (!shortData || !shortData.videoId) {
    title.textContent = 'Nothing loaded';
    status.textContent = 'No short is ready yet.';
    resetShortzProgress();
    updateShortzNavButtons();
    clearShortzAutoscrollTimer();
    return;
  }

  const wrap = document.getElementById('shortzFrameWrap');
  if (wrap) {
    wrap.classList.remove('shortz-slide-next', 'shortz-slide-previous');
    void wrap.offsetWidth;
    wrap.classList.add(shortzTransitionDirection === 'previous' ? 'shortz-slide-previous' : 'shortz-slide-next');
  }
  frame.style.display = 'block';
  frame.src = makeShortzEmbedUrl(shortData.videoId);

  title.textContent = shortData.title || 'Untitled short';
  status.textContent = buildShortSubtitle(shortData, shortzIndex, shortzResults.length);
  const likeButton = document.getElementById('shortzLikeBtn');
  const likeCount = document.getElementById('shortzLikeCount');
  if (likeButton) likeButton.classList.remove('liked');
  if (likeCount) likeCount.textContent = 'Like';
  updateShortzNavButtons();
  clearShortzAutoscrollTimer();
  startShortzProgress(shortData);
  scheduleShortzAutoscroll();
}

async function searchShortz() {
  const input = document.getElementById('shortzInput');
  const status = document.getElementById('shortzStatus');
  const title = document.getElementById('shortzTitle');
  if (!input || !status || !title) return;

  const query = input.value.trim();
  if (!query) { status.textContent = 'Type something to search for shorts.'; return; }

  title.textContent = 'Searching...';
  status.textContent = 'Looking for shorts...';

  try {
    shortzQuery = query;
    shortzNextPage = 2;
    shortzHasMore = true;
    shortzLoadingMore = false;
    const results = await fetchShortzResults(query);
    if (!results.length) { title.textContent = 'No shorts found'; status.textContent = 'Try a different search.'; return; }

    shortzResults = results;
    shortzIndex = 0;
    shortzSearchAvailable = true;
    loadShortEmbed();
    prefetchShortzPages();
  } catch (error) {
    shortzSearchAvailable = false;
    shortzQuery = '';
    shortzHasMore = false;
    shortzResults = [{ videoId: 'YiEcmWi4pNI', title: 'Featured video', author: 'YouTube', viewCount: 0 }];
    shortzIndex = 0;
    title.textContent = 'Search unavailable';
    status.textContent = 'Search hosts are down right now. The player still works with the featured video.';
    loadShortEmbed();
  }
}

async function fetchShortzResults(query) { return fetchShortzPage(query, 1); }

async function fetchShortzPage(query, page) {
  const searchQuery = encodeURIComponent(`type:video duration:short ${query}`);
  const candidateHosts = await getShortzApiHosts();
  const availableHosts = candidateHosts.filter((host) => !shortzFailedHosts.has(host));
  const hostsToTry = availableHosts.length ? availableHosts : candidateHosts;

  for (const host of hostsToTry) {
    try {
      const response = await fetch(`${host}/api/v1/search?q=${searchQuery}&page=${page}`, { headers: { Accept: 'application/json' } });
      if (!response.ok) { shortzFailedHosts.add(host); continue; }
      return mapShortzResults(await response.json());
    } catch (error) { shortzFailedHosts.add(host); }
  }
  throw new Error('No short search hosts available');
}

async function getShortzApiHosts() {
  if (shortzApiHosts) return shortzApiHosts;
  try {
    const response = await fetch(SHORTZ_INSTANCE_DIRECTORY, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Instance directory unavailable');
    const instances = await response.json();
    const discoveredHosts = (Array.isArray(instances) ? instances : [])
      .filter((instance) => Array.isArray(instance) && instance[1] && instance[1].api && instance[1].cors && instance[1].type === 'https')
      .map((instance) => `https://${instance[0]}`);
    shortzApiHosts = [...new Set([...discoveredHosts, ...SHORTZ_API_HOSTS])];
  } catch (error) { shortzApiHosts = SHORTZ_API_HOSTS; }
  return shortzApiHosts;
}

function mapShortzResults(data) {
  return (Array.isArray(data) ? data : [])
    .filter((item) => item && (item.type === 'video' || item.type === 'shortVideo' || item.videoId))
    .filter((item) => !item.lengthSeconds || item.lengthSeconds <= 180)
    .map(mapShortzSearchItem)
    .filter((item) => item.videoId);
}

async function loadMoreShortz() {
  if (!shortzQuery || shortzLoadingMore || !shortzHasMore || !shortzSearchAvailable) return false;
  shortzLoadingMore = true;
  try {
    const page = shortzNextPage;
    const newItems = await fetchShortzPage(shortzQuery, page);
    shortzNextPage = page + 1;

    if (!newItems.length) { shortzHasMore = false; updateShortzNavButtons(); refreshShortzStatus(); return false; }

    const seen = new Set(shortzResults.map((item) => item.videoId));
    const unique = newItems.filter((item) => item.videoId && !seen.has(item.videoId));

    if (!unique.length) {
      if (page >= 25) { shortzHasMore = false; updateShortzNavButtons(); refreshShortzStatus(); return false; }
      shortzLoadingMore = false;
      return loadMoreShortz();
    }

    shortzResults = shortzResults.concat(unique);
    updateShortzNavButtons();
    refreshShortzStatus();
    return true;
  } catch (error) {
    shortzHasMore = false; updateShortzNavButtons(); refreshShortzStatus(); return false;
  } finally { shortzLoadingMore = false; }
}

function maybeLoadMoreShortz() {
  if (!shortzQuery || !shortzHasMore || shortzLoadingMore) return;
  if (shortzIndex >= shortzResults.length - SHORTZ_PREFETCH_THRESHOLD) loadMoreShortz();
}

async function prefetchShortzPages() {
  while (shortzHasMore && shortzResults.length < 50) {
    const loaded = await loadMoreShortz();
    if (!loaded) break;
  }
}

async function nextShort() {
  if (!shortzResults.length) return;
  shortzTransitionDirection = 'next';

  if (shortzIndex < shortzResults.length - 1) {
    shortzIndex += 1; loadShortEmbed(); maybeLoadMoreShortz(); return;
  }

  if (!shortzHasMore) {
    if (shortzResults.length > 1) { shortzIndex = 0; loadShortEmbed(); }
    return;
  }

  clearShortzAutoscrollTimer();
  const status = document.getElementById('shortzStatus');
  if (status) status.textContent = 'Loading more shorts...';

  const loaded = await loadMoreShortz();
  if (loaded && shortzIndex < shortzResults.length - 1) {
    shortzIndex += 1; loadShortEmbed(); maybeLoadMoreShortz();
  } else if (!loaded && shortzResults.length > 1) {
    shortzIndex = 0; loadShortEmbed();
  } else { refreshShortzStatus(); }
}

function prevShort() {
  if (shortzIndex <= 0) return;
  shortzTransitionDirection = 'previous';
  shortzIndex -= 1;
  loadShortEmbed();
}

function updateShortzNavButtons() {
  const nextBtn = document.getElementById('shortzNextBtn');
  const prevBtn = document.getElementById('shortzPrevBtn');
  const atStart = shortzIndex <= 0;
  const atEnd = shortzIndex >= shortzResults.length - 1;
  if (prevBtn) prevBtn.disabled = atStart || !shortzResults.length;
  if (nextBtn) nextBtn.disabled = !shortzResults.length || (atEnd && !shortzHasMore && shortzResults.length <= 1);
}

function updateShortzAutoscrollButton() {
  const btn = document.getElementById('shortzAutoscrollBtn');
  if (!btn) return;
  btn.classList.toggle('active', shortzAutoscrollEnabled);
  btn.textContent = shortzAutoscrollEnabled ? 'Endless On' : 'Endless Off';
  btn.setAttribute('aria-pressed', shortzAutoscrollEnabled ? 'true' : 'false');
}

function clearShortzAutoscrollTimer() {
  if (shortzAutoscrollTimer) { clearTimeout(shortzAutoscrollTimer); shortzAutoscrollTimer = null; }
}

function getShortzDurationMs(shortData) {
  if (shortData && shortData.lengthSeconds > 0) return Math.min(shortData.lengthSeconds * 1000, 180000);
  return SHORTZ_DEFAULT_DURATION_MS;
}

function resetShortzProgress() {
  const bar = document.getElementById('shortzProgressBar');
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0';
}

function startShortzProgress(shortData) {
  const bar = document.getElementById('shortzProgressBar');
  if (!bar) return;
  resetShortzProgress();
  window.requestAnimationFrame(() => {
    bar.style.transition = `width ${getShortzDurationMs(shortData)}ms linear`;
    bar.style.width = '100%';
  });
}

function scheduleShortzAutoscroll() {
  if (!shortzAutoscrollEnabled || !shortzResults.length) return;
  const shortData = shortzResults[shortzIndex];
  shortzAutoscrollTimer = window.setTimeout(() => { shortzAutoscrollTimer = null; nextShort(); }, getShortzDurationMs(shortData));
}

function toggleShortzAutoscroll() {
  shortzAutoscrollEnabled = !shortzAutoscrollEnabled;
  try { localStorage.setItem(SHORTZ_AUTOSCROLL_KEY, shortzAutoscrollEnabled ? '1' : '0'); } catch (e) {}
  updateShortzAutoscrollButton();
  clearShortzAutoscrollTimer();
  scheduleShortzAutoscroll();
}

function initShortzGestures() {
  const wrap = document.getElementById('shortzFrameWrap');
  const layer = document.getElementById('shortzSwipeLayer');
  const shortzPage = document.getElementById('shortz');
  if (!wrap || !layer || !shortzPage) return;

  let touchStartY = null;
  let pointerStartY = null;
  let wheelLocked = false;

  const handleSwipe = (deltaY) => {
    const page = document.getElementById('shortz');
    if (!page || !page.classList.contains('active')) return;
    if (Math.abs(deltaY) < SHORTZ_SWIPE_THRESHOLD) return;
    if (deltaY < 0) nextShort(); else prevShort();
  };

  shortzPage.addEventListener('touchstart', (event) => {
    if (event.target.closest('button, input, label')) return;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });

  shortzPage.addEventListener('touchend', (event) => {
    if (event.target.closest('button, input, label')) return;
    if (touchStartY === null) return;
    handleSwipe(event.changedTouches[0].clientY - touchStartY);
    touchStartY = null;
  }, { passive: true });

  layer.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return;
    pointerStartY = event.clientY;
  });
  layer.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'touch') return;
    if (pointerStartY === null) return;
    handleSwipe(event.clientY - pointerStartY);
    pointerStartY = null;
  });

  wrap.addEventListener('wheel', (event) => {
    const page = document.getElementById('shortz');
    if (!page || !page.classList.contains('active')) return;
    if (wheelLocked || Math.abs(event.deltaY) < 20) return;
    event.preventDefault();
    wheelLocked = true;
    if (event.deltaY > 0) nextShort(); else prevShort();
    window.setTimeout(() => { wheelLocked = false; }, 400);
  }, { passive: false });
}

function openCurrentShort() {
  const shortData = shortzResults[shortzIndex];
  if (shortData && shortData.videoId) window.open(makeShortzWatchUrl(shortData.videoId), '_blank', 'noopener');
}

function toggleShortzLike() {
  const button = document.getElementById('shortzLikeBtn');
  const label = document.getElementById('shortzLikeCount');
  if (!button || !label) return;
  const liked = button.classList.toggle('liked');
  label.textContent = liked ? 'Liked' : 'Like';
  button.setAttribute('aria-pressed', liked ? 'true' : 'false');
}

async function shareCurrentShort() {
  const shortData = shortzResults[shortzIndex];
  if (!shortData || !shortData.videoId) return;
  const url = makeShortzWatchUrl(shortData.videoId);
  try {
    if (navigator.share) await navigator.share({ title: shortData.title || 'Shortz', url });
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      const status = document.getElementById('shortzStatus');
      if (status) status.textContent = 'Link copied to your clipboard.';
    } else window.open(url, '_blank', 'noopener');
  } catch (e) {}
}
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// The script can arrive before or after the page is ready.
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startDiesmos);
else startDiesmos();
