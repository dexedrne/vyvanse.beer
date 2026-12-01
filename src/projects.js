// Single source of truth for the game-select screen and the terminal.
//
// The screen (games, crew, sites, code, KH mods, contact) is rendered into index.html at build time from this
// file (see src/render.js), so every game, model download and link is plain HTML before any JS
// runs. The menu (src/main.js) and Radbro OS (src/os/) read the same data at runtime.
//
// Project fields:
//   cmd       terminal name: `open <cmd>`, `info <cmd>`. Lowercase, no spaces.
//   aliases   optional extra names the terminal accepts
//   slug      anchor id on the page (vyvanse.beer/#slug)
//   group     'games', 'sites', 'code' or 'mods' (see `groups`); a code project or a mod is laid out like a site
//   name      display name
//   twoLines  games only: true for a two-word name too long for one line. The
//             menu's wordmark then sets it on two balanced lines, still fitted to its column, instead
//             of shrinking it onto one; a phone shorter than 760px keeps one line, so PLAY stays clear
//             of the wheel
//   cartName  games only: a shorter name for the cartridge's one line of plastic under the label
//             (a long name is otherwise shrunk to fit it); the button still reads the full name
//   kind      one line saying what it is
//   kindPhone shorter panel kindline on phones; blurbPhone: approved phone-only copy
//   phone     phone art position, keeping the desktop image.position
//   blurb     plain-text description
//   url       what `open` launches (also the card's main link)
//   frame     true if the site allows being shown in an iframe: PLAY then runs it inside this
//             page, full screen, in the player (src/player.js). false = it sends
//             X-Frame-Options / frame-ancestors, so it opens in a new tab (and says so).
//             Check with: curl -sI <url> | grep -iE 'x-frame-options|frame-ancestors'
//   tabNote   with frame: false on a site that could be framed: why it opens in its own tab instead,
//             said on its status line, in the terminal and when a new tab is blocked
//             (SankoSurvivors keeps its saves per web address, so a framed copy would start over)
//   orientation games only: 'landscape' by default; 'any' permits portrait without a lock or hint
//   links     [{ label, href }]; the first one is the main action and should match `url`
//   image     optional { src, width, height, alt } in public/img/: a game's key art (it fills
//             the screen behind the menu) or a site's 800x420 screenshot (its preview monitor)
//   thumb     optional cartridge label in public/img/thumb/ (textless, safe for a centred 4:3 crop)
//   shell     the cartridge's plastic colour; accent: its glow and the wordmark's shadow
//   section   games only: drive, shoot, fight, arcade or worlds; editions inherit their case
//   cast      games only: which of the crew (by `num`) you can play as; drives "in" on Crew
//   featured  games only, on one game: the menu starts on it and its art is painted first
//   asParam   true only when the game supports ?as=<crew num> for character preselection
//   of        games only: the cmd of the game this is an edition of. An edition is its own site,
//             with its own entry here (name, blurb, url, art…), but it shares that game's
//             cartridge: the switch under the wordmark flips between them (RetardioPayne is
//             RadPayne's Retardios edition)
//   edition   a game with editions, on each of them: { label, face } for that switch, `face`
//             being the crew `num` whose face is on its pill
//   credit    optional { before, label, href, after } rendered as one line
//   note      optional plain-text line

export const site = {
  name: 'vyvanse.beer',
  handle: 'dexedrne',
  tagline: 'Games, 3D Radbros and websites by dexedrne.',
  links: [
    { cmd: 'github', label: 'GitHub', href: 'https://github.com/dexedrne' },
    { cmd: 'x', label: 'X', href: 'https://x.com/dexedrne' },
  ],
};

export const groups = [
  { id: 'games', title: 'Games', line: 'Games I make. Free, in the browser, keyboard or controller.' },
  { id: 'sites', title: 'Sites I built', line: 'Websites I made: my own Solscape, and sites for other people’s projects.' },
  { id: 'code', title: 'Code', line: 'Reverse engineering and tools.' },
  { id: 'mods', title: 'Kingdom Hearts mods', line: 'Free Kingdom Hearts mods and tools. Roxas May Cry is a ready-to-install zip; the other mods and tools work from your own copy of the game.' },
];

const MAIN_CAST = ['4764', '652', '3704', '3710'];
// The runner and shooters' Crew cards; RadPayne's Retardios are in its own edition.
const RADBROS = [...MAIN_CAST, '723', '2564'];
const ALL = [...RADBROS, '555', '85', '2214']; // current game casts; #268 is Crew only

export const sections = [
  { id: 'drive', label: 'Drive' },
  { id: 'shoot', label: 'Shoot' },
  { id: 'fight', label: 'Fight' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'worlds', label: 'Worlds' },
];

export const projects = [
  {
    cmd: 'shitbox',
    featured: true, // the flagship: the menu opens on it
    boot: '40+ cars, free drive with friends and street takeovers', // the hero's boot log line
    aliases: ['beater', 'car'],
    slug: 'shitbox',
    group: 'games',
    section: 'drive',
    name: 'SHITBOX',
    kind: 'Odd jobs in a tired old four-door with a real manual',
    kindPhone: "Odd jobs in a tired old four-door",
    blurbPhone: "Deliveries, rides, towing and the crew on the phone, in a car with a real manual. Keep it running, keep it fuelled, keep the lights on.",
    blurb:
      'A tired 1993 four-door with a real five-speed and over forty cars to keep running. Take odd jobs, tune cars through three upgrade stages per family, or join friends for online free drive, street takeovers and police pursuits. Five cinematic views, including roadside, helicopter, wheel and drift cameras. Play as Retardio Cousin Classic #85 in the career or pick a crew driver online. The shops have dressed interiors, and LINE NOISE on Court St rents terminals by the half hour. Keyboard or controller.',
    url: 'https://shitbox.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://shitbox.vyvanse.beer' }],
    thumb: '/img/thumb/shitbox.webp',
    shell: '#3a1418',
    accent: '#ffb12a',
    cast: ALL,
    phone: '50% 40%',
    image: {
      src: '/img/art/shitbox.webp',
      width: 1600,
      height: 900,
      alt: 'SHITBOX: a faded red 1993 four-door with a primer-grey fender parked at a mountain lookout over the town lights at night, Radbro #4764 leaning on the fender and Retardio #85 sitting on the bonnet with a coffee.',
    },
  },
  {
    cmd: 'saloon',
    boot: 'poker at a western saloon table, play with friends', // the hero's boot log line
    // 'pokerbros' is its name from before SALOON: old links, saved orders and commands land here
    aliases: ['pokerbros', 'poker', 'holdem'],
    slug: 'saloon',
    group: 'games',
    section: 'arcade',
    name: 'SALOON',
    kind: 'Poker at a western saloon table',
    kindPhone: 'Poker at a western saloon table',
    blurbPhone: 'A poker game at a western saloon table. Play with friends.',
    blurb: 'A poker game at a western saloon table. Play with friends.',
    url: 'https://saloon.cards',
    frame: true,
    orientation: 'any',
    links: [{ label: 'Play', href: 'https://saloon.cards' }],
    thumb: '/img/thumb/saloon.webp',
    shell: '#16251c',
    accent: '#e8c27a',
    cast: [...MAIN_CAST, '555', '85', '723', '2214'],
    phone: '50% 35%',
    image: {
      src: '/img/art/saloon.webp',
      width: 1600,
      height: 900,
      alt: 'SALOON: violet-haired #4764 with glasses, brown-haired #652, yellow-haired #3704, green-haired #3710, long-haired #555, black-haired #85 and cowboy #723 play poker round a green felt table in a warm western saloon, with a wooden bar, bottles and glowing oil lamps.',
    },
  },
  {
    // a fan game for the Sanko community, made with the SankoQuest team's permission
    cmd: 'sanko',
    boot: 'fifteen minutes in Greentown, the horde closing in', // the hero's boot log line
    // `survivors` alone stays RADBONK's, as it was before this one
    aliases: ['sankoquest', 'sankosurvivors', 'sankoquest-survivors', 'sanko-survivors'],
    slug: 'sanko',
    group: 'games',
    section: 'arcade',
    name: 'SankoSurvivors',
    kind: 'Fan game: survive the horde in the SankoQuest world',
    kindPhone: 'Survive the SankoQuest horde',
    blurb:
      'A fan game made for the Sanko community, with the SankoQuest team’s permission. Survive fifteen minutes in Greentown, on SankoQuest’s own map, against monsters from its bestiary while your weapons attack on their own. Eight weapons level up through SankoQuest’s tiers and evolve with the right item; four bosses lead up to the Dragon. Reward caskets hold real SankoQuest gear you keep and wear between runs, and there are quests, a leaderboard for each map and new maps to open as you clear them. Keyboard, controller or touch.',
    url: 'https://sankosurvivors.quest',
    // its site sends X-Frame-Options: DENY (and frame-ancestors 'none'), and its saves live with its own web address
    frame: false,
    tabNote: 'it keeps your saves on its own site',
    links: [
      { label: 'Play', href: 'https://sankosurvivors.quest' },
      { label: 'Play SankoQuest (referral link)', href: 'https://sigma.sankoquest.com/?ref=@dexedrne' },
    ],
    thumb: '/img/thumb/sanko.webp',
    shell: '#2f251b',
    accent: '#ff981f',
    cast: [], // you play its own adventurers, none of the crew
    phone: '50% 42%', // the adventurer in the gold ring
    image: {
      src: '/img/art/sanko.webp',
      width: 1600,
      height: 900,
      alt: 'SankoSurvivors: an adventurer stands in a gold ring on the green in Greentown, surrounded by a horde of chickens, goblins, cows and skeletons, between a stone house, wooden fences and a big tree, with air shards on the grass.',
    },
  },
  {
    cmd: 'radpayne',
    boot: 'bullet-time noir shooter', // the hero's boot log line
    aliases: ['rad-payne', 'payne'],
    slug: 'radpayne',
    group: 'games',
    section: 'shoot',
    name: 'RadPayne',
    kind: 'Bullet-time noir shooter',
    blurb:
      "They took the bag. Follow the crew from a rainy night through a rave and up to Madame Pockit, told in rhyming noir comic panels. The first two chapters play start to finish; chapter two's art and voices are still in progress. Dual pistols, shotguns, a sniper, a kill cam, time slowed down, and #4764's katana that blocks bullets and sends them back. Hold the frag button to see where it lands, let go to throw. Keyboard and mouse or a controller.",
    url: 'https://radpayne.vyvanse.beer',
    frame: true,
    links: [
      { label: 'Play', href: 'https://radpayne.vyvanse.beer' },
      { label: 'Source', href: 'https://github.com/dexedrne/radpayne' },
    ],
    thumb: '/img/thumb/radpayne-square.webp',
    shell: '#1e2a3b',
    accent: '#7cc4ff',
    cast: RADBROS,
    edition: { label: 'Radbros', face: '4764' },
    phone: '50% 24%',
    image: {
      src: '/img/art/radpayne-cast2.webp',
      width: 1600,
      height: 900,
      alt: 'RadPayne: #4764, #652, yellow-haired #3704 and green-haired #3710 dive through neon rain in bullet time, pistols blazing as the Milady gang shoots back.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth. Pockit Miladys by prnth.',
    },
  },
  {
    cmd: 'retardiopayne',
    boot: 'the harder cut, Retardios only', // the hero's boot log line
    aliases: ['retardio-payne', 'rpayne'],
    slug: 'retardiopayne',
    group: 'games',
    section: 'shoot',
    of: 'radpayne',
    edition: { label: 'Retardios', face: '85' },
    name: 'RetardioPayne',
    kind: 'Bullet-time noir shooter, the harder cut',
    kindPhone: "Noir shooter, the harder cut",
    blurbPhone: "The harder cut: Retardios only, the same bullet-time noir, meaner rooms.",
    blurb:
      'They took the bag. They went back for it. The harder cut of RadPayne, with only the Retardio boys #555, #85 and #2214 to play: the same rainy night in rhyming noir comic panels, but the gang aim better, react faster, hit harder and come three at a time, and the bosses take more to put down. Keyboard and mouse or a controller.',
    url: 'https://retardiopayne.vyvanse.beer',
    frame: true,
    links: [
      { label: 'Play', href: 'https://retardiopayne.vyvanse.beer' },
      { label: 'Source', href: 'https://github.com/dexedrne/radpayne' },
    ],
    thumb: '/img/thumb/retardiopayne.webp',
    shell: '#1f2a44',
    accent: '#ff7ab6',
    cast: ['555', '85', '2214'],
    phone: '50% 22%',
    image: {
      src: '/img/art/retardiopayne.webp',
      width: 1600,
      height: 900,
      alt: 'RetardioPayne, the harder cut: Retardio #85 and Retardio #555 dive through the rain in bullet time outside a neon nightclub, pistols blazing, shell casings in the air.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth. Pockit Miladys by prnth.',
    },
  },
  {
    cmd: 'radops',
    edition: { label: 'Team deathmatch', face: '4764' },
    boot: 'team deathmatch, 5v5 online', // the hero's boot log line
    slug: 'radops',
    group: 'games',
    section: 'shoot',
    name: 'RadOps',
    kind: 'First-person team deathmatch, early preview',
    kindPhone: "Team deathmatch, early preview",
    blurb:
      'Radbros vs Radbros, 4v4 or 5v5 online with quick play, bots filling any empty seats. Team Deathmatch in a sun-bleached cul-de-sac: first team to 50. Six Radbros and three Retardios, a gun picked at every spawn, frags you hold to see where they land. Keyboard and mouse (remap any key, side buttons too) or a controller.',
    url: 'https://radops.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://radops.vyvanse.beer' }],
    thumb: '/img/thumb/radops-square.webp',
    shell: '#1d4746',
    accent: '#ff8fb1',
    cast: ALL,
    phone: '50% 22%',
    image: {
      src: '/img/art/radops-cast2.webp',
      width: 1600,
      height: 900,
      alt: 'RadOps: #4764, #652, yellow-haired #3704 and green-haired #3710 trade fire across a pastel cul-de-sac, with #555 and #85 behind, a school bus, a roadster and the cowboy\'s truck.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth. Gun models by Quaternius.',
    },
  },
  {
    cmd: 'rbgo',
    of: 'radops',
    edition: { label: 'Bomb defusal', face: '3704' },
    boot: 'plant or defuse the bomb, 2v2 online', // the hero's boot log line
    aliases: ['rb-go'],
    slug: 'rbgo',
    group: 'games',
    section: 'shoot',
    name: 'RBGO',
    kind: 'First-person bomb-defusal shooter, early preview',
    kindPhone: "Bomb-defusal shooter, early preview",
    blurb:
      'Radbros vs Radbros, 2v2 online (quick play or a friend\'s room) or up to 5 a side with bots. Plant the bomb or defuse it in a desert bazaar, a round at a time. Six Radbros and three Retardios, a gun picked each round, frags you hold to see where they land. Keyboard and mouse (remap any key, side buttons too) or a controller.',
    url: 'https://rbgo.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://rbgo.vyvanse.beer' }],
    thumb: '/img/thumb/rbgo-square.webp',
    shell: '#5c4228',
    accent: '#f2b45c',
    cast: ALL,
    phone: '50% 20%',
    image: {
      src: '/img/art/rbgo-cast2.webp',
      width: 1600,
      height: 900,
      alt: 'RBGO: #4764, #652, yellow-haired #3704 and green-haired #3710 plant and defend the bomb in a sunlit bazaar, with #555 by a red roadster and the cowboy by his truck behind.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth. Gun models by Quaternius.',
    },
  },
  {
    cmd: 'radzombies',
    boot: 'radbros vs the dead, co-op, leaderboards', // the hero's boot log line
    slug: 'radzombies',
    group: 'games',
    section: 'shoot',
    name: 'RadZombies',
    kind: 'First-person zombies survival, early preview',
    kindPhone: "Zombies survival, early preview",
    blurb:
      'Radbros vs the dead: board up the windows, buy doors and guns, and see how many rounds you last. Four maps: a derelict picture palace; nine rooms on one loop with power, perks, traps and secrets; a sandbagged bunker with a crash-site yard and cellar; and Radcension, a launch base that starts black and white until you find the power. Each map has its own leaderboard and a way out at first light for anyone who lasts. Solo, with bots, up to four online (quick play or a room code), or two on split screen with two controllers. Keyboard and mouse or a controller.',
    url: 'https://radzombies.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://radzombies.vyvanse.beer' }],
    thumb: '/img/thumb/radzombies-square.webp',
    shell: '#3c1838',
    accent: '#ff8a3d',
    cast: ALL,
    edition: { label: 'Radbros', face: '4764' },
    phone: '50% 22%',
    image: {
      src: '/img/art/radzombies-cast2.webp',
      width: 1600,
      height: 900,
      alt: 'RadZombies: #4764, #652, yellow-haired #3704 and green-haired #3710 stand back to back in a derelict neon picture palace, zombies closing in, their guns crackling orange, blue and violet.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth. Gun models by Quaternius.',
    },
  },
  {
    cmd: 'zombietardio',
    boot: 'retardios vs the dead, their own boards', // the hero's boot log line
    slug: 'zombietardio',
    group: 'games',
    section: 'shoot',
    of: 'radzombies',
    edition: { label: 'Retardios', face: '85' },
    name: 'ZombieTardio',
    kind: 'First-person zombies, Retardios only',
    blurb:
      'The same zombies game, all four maps and everything in them, played as the Retardios. Retardio Cousin Classic #85 leads, solo with a bot teammate, two on split screen or in an online room; Retardio Cousin #555 and Retardio Cousin Classic #2214 join as the third and fourth players online. Its own leaderboards and its own online rooms. Keyboard and mouse or a controller.',
    url: 'https://zombietardio.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://zombietardio.vyvanse.beer' }],
    thumb: '/img/thumb/zombietardio.webp',
    shell: '#2a1c3c',
    accent: '#f2899a',
    cast: ['555', '85', '2214'],
    image: {
      src: '/img/art/zombietardio.webp',
      width: 1600,
      height: 900,
      alt: 'ZombieTardio: Retardio Cousin #555 and Retardio Cousin Classic #85 back to back in the auditorium of a derelict neon picture palace, holding off zombie Radbros with a fire gun and a lightning gun.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth. Gun models by Quaternius.',
    },
  },
  {
    cmd: 'radbrawl',
    boot: 'platform fighter, up to four locally across two stages', // the hero's boot log line
    aliases: ['brawl', 'fight', 'smash'],
    slug: 'radbrawl',
    group: 'games',
    section: 'fight',
    name: 'RADBRAWL',
    kind: 'Platform fighter, up to four on one screen',
    kindPhone: "Platform fighter, four on one screen",
    blurb:
      'A platform fighter with the crew on a wet neon rooftop. Up to four on one screen, any mix of keyboards, controllers and CPUs. Damage percent and stocks, launches off the edge, ledges, shields and dodges. #4764 with a katana, #85 with his fists, #723 with a revolver and a lasso, #652, red-haired #2214, yellow-haired #3704 with a launcher and green-haired #3710 with fan gusts. Training has an input display.',
    url: 'https://radbrawl.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://radbrawl.vyvanse.beer' }],
    thumb: '/img/thumb/radbrawl.webp',
    shell: '#2a1e3a',
    accent: '#ff5f9e',
    cast: ['4764', '85', '723', '652', '3704', '3710', '2214'],
    edition: { label: 'Platform', face: '723' },
    phone: '50% 22%',
    image: {
      src: '/img/art/radbrawl.webp',
      width: 1600,
      height: 900,
      alt: 'RADBRAWL: Radbro #4764 swings his katana as Retardio #85 throws a punch, sparks where they meet, on a rain-wet neon rooftop at night.',
    },
  },
  {
    cmd: 'radfighter',
    boot: 'one on one on a wet roof', // the hero's boot log line
    aliases: ['fighter', 'rad-fighter'],
    slug: 'radfighter',
    group: 'games',
    section: 'fight',
    of: 'radbrawl',
    edition: { label: 'One on one', face: '4764' },
    name: 'RAD FIGHTER',
    kind: 'Anime fighting game, one on one, early build',
    blurb:
      'The first fighter: one on one on a rain-wet rooftop, drawn like an anime fighter. #4764 with the katana and a slash he can throw, #85 up close with a command grab, and red-haired #2214. Six buttons, chains, launchers and air combos, supers, best of three, a CPU on three levels and training with frame data. Keyboard or controller.',
    url: 'https://radfighter.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://radfighter.vyvanse.beer' }],
    thumb: '/img/thumb/radfighter.webp',
    shell: '#1e2240',
    accent: '#5fd0ea',
    cast: ['4764', '85', '2214'],
    image: {
      src: '/img/art/radfighter.webp',
      width: 1600,
      height: 900,
      alt: 'RAD FIGHTER: in the game, Radbro #4764 raises his katana and sends a crescent of light at Retardio #85 on a rain-wet rooftop under the moon.',
    },
  },
  {
    cmd: 'spidertag',
    boot: 'swing, tag and chase the crew across the rooftops', // the hero's boot log line
    aliases: ['radrun', 'rad-run', 'rug-run', 'rugrun'],
    slug: 'spidertag',
    group: 'games',
    section: 'arcade',
    name: 'SPIDERTAG',
    kind: 'Web-slinger tag across the rooftops',
    kindPhone: "Rooftop web-slinger tag",
    blurb:
      'Swing the neon rooftops on webs: play best-of-three TAG with a friend or bots, or chase down the Radbro who swiped your bag in 90 seconds. Pick from the main four, cowboy #723, ghost #2564 or the three Retardios. Runs in the browser, keyboard or controller, nothing to install.',
    url: 'https://spidertag.vyvanse.beer',
    frame: true,
    links: [
      { label: 'Play', href: 'https://spidertag.vyvanse.beer' },
      { label: '$SPIDERTAG token', href: 'https://token.spidertag.vyvanse.beer' },
      { label: 'Source', href: 'https://github.com/dexedrne/radrun' },
    ],
    thumb: '/img/thumb/radrun-square.webp',
    shell: '#3d2263',
    accent: '#ff5fd2',
    cast: ALL,
    phone: '50% 18%',
    image: {
      src: '/img/art/radrun-cast2.webp',
      width: 1600,
      height: 900,
      alt: 'SPIDERTAG: violet-haired #4764, brown-haired #652, yellow-haired #3704 and green-haired #3710 swing over neon rooftops, with a roadster and cowboy #723 by his truck below.',
    },
    credit: {
      before: 'Built on',
      label: 'react-three-game',
      href: 'https://prnth.com/react-three-game/',
      after: 'by prnth.',
    },
  },
  {
    cmd: 'radtap',
    boot: 'four lanes or seven, the crew on stage', // the hero's boot log line
    aliases: ['rhythm'],
    slug: 'radtap',
    group: 'games',
    section: 'arcade',
    name: 'RADTAP',
    kind: 'Rhythm game, four lanes or seven',
    blurb:
      'Notes fall, you hit them on the line, and the crew plays behind the lanes on a real stage. Eight original songs, from lo-fi and jungle to guitar rock, shoegaze and an 8-bit level theme, charted on the beat from Easy to Expert, in four lanes or seven, or two thumbs on a phone. Mods, practice loops for the hard parts, bests and a few achievements. Keyboard, controller or touch.',
    url: 'https://radtap.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://radtap.vyvanse.beer' }],
    thumb: '/img/thumb/radtap.webp',
    shell: '#23163f',
    accent: '#b98cff',
    cast: [...MAIN_CAST, '555', '85', '723', '2564', '2214'],
    image: {
      src: '/img/art/radtap.webp',
      width: 1600,
      height: 900,
      alt: 'RADTAP: violet-haired #4764, brown-haired #652, yellow-haired #3704 and green-haired #3710 lead the band on a neon stage, with #555, #85 and cowboy #723 supporting behind four glowing note lanes.',
    },
  },
  {
    cmd: 'radbonk',
    boot: 'fifteen minutes against the horde', // the hero's boot log line
    aliases: ['bonk', 'survivors'],
    slug: 'radbonk',
    group: 'games',
    section: 'arcade',
    name: 'RADBONK',
    kind: 'Survival romp, the crew against a cute monster horde',
    kindPhone: 'Survival romp against the horde',
    blurb:
      'Fifteen minutes on a bright hilltop against a horde of cute monsters. Pick a Radbro or Retardio, keep moving, grab the gems and stack your weapons until they evolve. A new map every run, three bosses, chill music that picks up as it gets wild.',
    url: 'https://radbonk.vyvanse.beer',
    frame: true,
    links: [{ label: 'Play', href: 'https://radbonk.vyvanse.beer' }],
    thumb: '/img/thumb/radbonk.webp',
    shell: '#1d2a3a',
    accent: '#7be08a',
    cast: ['3710', '3704', '4764', '85', '723', '652', '2214'],
    image: {
      src: '/img/art/radbonk.webp',
      width: 1600,
      height: 900,
      alt: 'RADBONK: Radbro #3710 swings a stone hammer and #3704 fires a launcher on a sunny hilltop, surrounded by cute skeletons, ghosts, slimes, bats, gems and an open treasure chest.',
    },
  },
  {
    cmd: 'radquest', aliases: ['quest'], slug: 'radquest', group: 'games', section: 'worlds',
    name: 'RadQuest', kind: '3D RPG in a lantern-lit kingdom', kindPhone: '3D medieval RPG',
    boot: 'a lantern, a blade and the road out of the village',
    blurb: 'A village RPG in 3D, starring #652. Rad Hamlet at dusk, villagers with work for you, dungeons with their bosses and the Long Road out to Fallowmere. Skills to train and a companion to bring along. An early preview. Keyboard or controller.',
    url: 'https://radquest.vyvanse.beer', frame: true,
    links: [{ label: 'Play', href: 'https://radquest.vyvanse.beer' }],
    thumb: '/img/thumb/radquest.webp', shell: '#33200f', accent: '#ff9a52', cast: ['652'],
    phone: '50% 100%',
    image: { src: '/img/art/radquest.webp', width: 1600, height: 900, position: '50% 100%', alt: 'RadQuest: brown-haired #652 holds up a balisong and carries a lantern on a cobbled village lane at dusk, a small companion in a green frog hood beside him, timber houses and street lamps behind.' },
  },
  {
    cmd: 'radcraft', aliases: ['craft'], slug: 'radcraft', group: 'games', section: 'worlds',
    name: 'RADCRAFT', kind: 'Voxel sandbox: dig, build, keep the lights on', kindPhone: 'Voxel sandbox',
    boot: 'dig down, build up, mind the night',
    blurb: 'A block world to dig into and build on. Mine, craft, farm and put a roof up before dark, when the radcats go feral. Pick one of six Radbros. Single player for now. An early preview. Keyboard or controller.',
    url: 'https://radcraft.vyvanse.beer', frame: true,
    links: [{ label: 'Play', href: 'https://radcraft.vyvanse.beer' }],
    thumb: '/img/thumb/radcraft.webp', shell: '#27421f', accent: '#bdf05a', cast: RADBROS,
    phone: '50% 100%',
    image: { src: '/img/art/radcraft.webp', width: 1600, height: 900, position: '50% 100%', alt: 'RADCRAFT: green-haired #3710 with a pickaxe over his shoulder on a grassy block cliff, a small companion in a frog hood beside him, with waterfalls, a half-built timber frame and castles across a block valley at sunset.' },
  },
  {
    cmd: 'brogate', aliases: ['gate'], slug: 'brogate', group: 'games', section: 'worlds',
    name: 'BROGATE', kind: 'Party RPG: four of the crew at the gate', kindPhone: 'Party RPG at the gate',
    boot: 'one stuck gate, a lamp-lit ward, dice on every try',
    blurb: 'A turn-based party RPG in Tallow, in a lamp-lit ward behind a gate that has stopped opening. Lead #85, #4764 and #652, with #723 joining at the notice board. Talk, tinker, sneak or brawl, with dice on every try. An early preview. Keyboard or controller.',
    url: 'https://brogate.vyvanse.beer', frame: true,
    links: [{ label: 'Play', href: 'https://brogate.vyvanse.beer' }],
    thumb: '/img/thumb/brogate.webp', shell: '#1c1b33', accent: '#f0b445', cast: ['85', '2214', '4764', '652', '723'],
    phone: '50% 100%',
    image: { src: '/img/art/brogate.webp', width: 1600, height: 900, position: '50% 100%', alt: 'BROGATE: violet-haired #4764 casting a spell, brown-haired #652 with a sword and shield, yellow-haired #3704 in a hood with a dagger and green-haired #3710 holding up a lantern, on wet cobbles in a lamp-lit street at night.' },
  },
  {
    cmd: 'solscape',
    boot: 'rev254 server on Solana', // the hero's boot log line
    slug: 'solscape',
    group: 'sites',
    name: 'Solscape',
    kind: 'My open-source, copyright-free rev254 private server, on Solana',
    kindPhone: "Open-source rev254 server on Solana",
    blurb:
      'An open-source, copyright-free rev254 private server with a Solana twist. Create an account, train skills, take on quests and explore with other players.',
    url: 'https://play.solscape.fun',
    // its sign-in and wallets want a tab of their own, and solscape.fun refuses framing
    frame: false,
    links: [
      { label: 'Play', href: 'https://play.solscape.fun' },
      { label: 'Site', href: 'https://www.solscape.fun' },
      { label: '$XP on pump.fun', href: 'https://pump.fun/coin/9spN3Lrz4tnFXaXfR9QzKdiMd2hE4AUbAJntui21pump' },
    ],
    thumb: '/img/thumb/solscape.webp',
    shell: '#262046',
    accent: '#5fe3d0',
    phone: '50% 42%',
    phoneImage: '/img/solscape.webp',
    image: {
      src: '/img/art/solscape.webp',
      width: 1600,
      height: 840,
      alt: 'Solscape login screen: the glowing Solscape logo over a harbor town at dusk, with Create account and Existing User buttons.',
    },
  },
  {
    cmd: 'bitcorn',
    slug: 'bitcorn',
    group: 'sites',
    name: 'bitcorn',
    kind: 'Project site with a 3D corn maze and a pixel farm',
    blurb: 'Run Cornelius’s 3D corn maze, find Husk, chat by the fence, and grow a pixel farm.',
    url: 'https://bitcorn.lol/maze',
    frame: false,
    links: [
      { label: 'Run the maze', href: 'https://bitcorn.lol/maze' },
      { label: 'Site', href: 'https://bitcorn.lol' },
    ],
    thumb: '/img/thumb/bitcorn.webp',
    accent: '#f4c84a',
    image: {
      src: '/img/bitcorn.webp',
      width: 800,
      height: 420,
      alt: 'The bitcorn home page: “Welcome to corn country” over a pixel-art cornfield with a red barn.',
    },
  },
  {
    cmd: 'bulk',
    aliases: ['bulkos', 'bulk-os'],
    slug: 'bulk-os',
    group: 'sites',
    name: 'bulk',
    kind: 'Project site, web desktop and sprite games',
    blurb:
      'A web “OS” packed with games and toys, from back when every asset was made separately and hand-edited into sprites in GIMP.',
    url: 'https://www.bulked.lol/os',
    frame: true,
    links: [
      { label: 'Open', href: 'https://www.bulked.lol/os' },
      { label: 'Site', href: 'https://www.bulked.lol' },
    ],
    thumb: '/img/thumb/bulk.webp',
    accent: '#b07cff',
    image: {
      src: '/img/bulk.webp',
      width: 800,
      height: 420,
      alt: 'The bulk web desktop at night: a column of app icons, a big moon over a city skyline, and an open Games window with purple pixel-art cards for Bulk Runner, Super Bulk Bros, Flappy Bulk, Bulk Climb and Bulkagachi.',
    },
  },
  {
    cmd: 'bulkagachi',
    aliases: ['bulk-pet'],
    slug: 'bulkagachi',
    group: 'sites',
    name: 'bulkagachi',
    kind: 'Pixel virtual pet for the BULK project',
    blurb: 'Hatch your Bulk, then feed it, play with it, clean it and put it to bed by the fire.',
    url: 'https://www.bulked.lol/games/bulkagachi',
    frame: true,
    links: [{ label: 'Play', href: 'https://www.bulked.lol/games/bulkagachi' }],
    thumb: '/img/thumb/bulkagachi.webp',
    accent: '#e08bff',
    image: {
      src: '/img/bulkagachi.webp',
      width: 800,
      height: 420,
      alt: 'Bulkagachi: a purple egg on a rug in a pixel-art log cabin with a stone fireplace, a sleeping cat and toys, under the Bulkagachi title bar.',
    },
  },
  {
    cmd: 'sanic',
    slug: 'sanic',
    group: 'sites',
    name: 'sanic',
    kind: 'Project site with a playable WebGL ring runner',
    blurb:
      'Run the trenches, stack rings, and go irresponsibly fast. The runner plays right on the landing page.',
    url: 'https://www.sanic.fun',
    frame: false,
    links: [{ label: 'Play', href: 'https://www.sanic.fun' }],
    thumb: '/img/thumb/sanic.webp',
    accent: '#4f8dff',
    image: {
      src: '/img/sanic.webp',
      width: 800,
      height: 420,
      alt: 'The sanic ring runner landing page, with its retro blue title panel and yellow Press Start button on the left, and the 3D WebGL runner on the right: a blue hedgehog running down a dirt road through low-poly trees with gold rings floating ahead.',
    },
  },
  {
    cmd: 'hog',
    aliases: ['hogrider', 'hog-rider'],
    slug: 'hog',
    group: 'sites',
    name: 'hog rider 3d',
    kind: 'Handlebar-view highway runner for the HOG project',
    blurb: 'Weave through traffic on a sunset highway, dodge left and right, boost with space.',
    url: 'https://www.crankmyhog.lol/assets/hog-rider-3d/index.html',
    frame: true,
    links: [{ label: 'Ride', href: 'https://www.crankmyhog.lol/assets/hog-rider-3d/index.html' }],
    thumb: '/img/thumb/hog.webp',
    accent: '#ff9d5c',
    image: {
      src: '/img/hog.webp',
      width: 800,
      height: 420,
      alt: 'Hog rider 3d mid-ride: the view over chrome motorcycle handlebars down a highway, a purple car ahead, pine trees, low-poly mountains and a blue sky, with the score and hearts at the top.',
    },
  },
  {
    cmd: 'sassy',
    aliases: ['sassysol', 'sassy-camp', 'sasquatch'],
    slug: 'sassy',
    group: 'sites',
    name: 'Sassy',
    kind: 'Sassy the Sasquatch: a chill 3D camping game and fan site',
    blurb:
      'Sassy Camp is a chill 3D camping game: fire, fishing, canoe, hammock, garden, skate park, guitar and stargazing. There is a meme maker too. Free in the browser, keyboard, touch or controller.',
    url: 'https://sassysol.lol/camp/',
    frame: false,
    links: [
      { label: 'Play Sassy Camp', href: 'https://sassysol.lol/camp/' },
      { label: 'Site', href: 'https://sassysol.lol' },
    ],
    thumb: '/img/thumb/sassy.webp',
    accent: '#ffb81c',
    image: {
      src: '/img/sassy.webp',
      width: 800,
      height: 420,
      alt: 'Sassy the Sasquatch in a red beanie stands by a campfire on a lakeside dock, with an orange tent, a guitar and mountains behind, under the title $SASSY.',
    },
  },
  {
    cmd: 'txra',
    aliases: ['decomp', 'tokyo'],
    slug: 'txra',
    group: 'code',
    name: 'TXRA',
    kind: 'A matching decompilation of Tokyo Xtreme Racer Advance (GBA)',
    kindPhone: 'Matching decompilation of a GBA racer',
    boot: 'GBA decompilation', // phones: the short line on its monitor and caption (the long one widens the monitor)
    blurb:
      'A complete matching decompilation of Tokyo Xtreme Racer Advance for the Game Boy Advance. All 228 entries in the function map are done: 194 functions are C that compiles byte for byte (92.9% of the mapped code), and 31 assembly routines are documented. The whole cartridge rebuilds byte for byte, checked by SHA-1. A static recompiler also turns it into native Windows, Linux and iPhone programs, checked frame by frame against recorded runs. No ROM or game data is included: you supply your own cartridge dump.',
    url: 'https://github.com/dexedrne/txra-decomp',
    // github.com refuses framing
    frame: false,
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/dexedrne/txra-decomp' },
      { label: 'Windows and Linux builds', href: 'https://github.com/dexedrne/txra-decomp/releases/tag/v1.1.0' },
      { label: 'iPhone build (sideload)', href: 'https://github.com/dexedrne/txra-decomp/releases/tag/v1.2.0' },
    ],
    thumb: '/img/thumb/txra.webp',
    accent: '#7bd34f',
    phoneImage: '/img/txra-phone.webp',
    image: {
      src: '/img/art/txra.webp',
      width: 1600,
      height: 840,
      alt: 'Two screens from the native PC build of Tokyo Xtreme Racer Advance: the title screen, with the green Xtreme Racer logo over two cars, and the start of a battle on a night highway, a purple car behind the rival White Shark.',
    },
  },
  // KH mods link to their projects and the named release archives.
  {
    cmd: 'rmc',
    aliases: ['roxas', 'roxas-may-cry', 'roxasmaycry'],
    slug: 'roxas-may-cry',
    group: 'mods',
    name: 'Roxas May Cry',
    kind: 'Roxas’s KH2 campaign as Roxas or unhooded Xion · v1.3.0 (PC)',
    kindPhone: 'Roxas’s campaign, two looks',
    boot: 'Roxas May Cry 1.3.0', // phones: the short line on its monitor and caption (the long one widens the monitor)
    blurb:
      'Play Roxas’s campaign in the Steam edition of Kingdom Hearts II Final Mix as Roxas or unhooded KH3 Xion. Both looks use Roxas’s moveset. Switch at save points or in the cheats menu. The late game, ending, postgame, and Holo-Missions are included. Critical and Less Than Nothing are available for both looks. Import the ZIP in the OpenKH Mods Manager, select KH2 PC, enable Roxas May Cry, then build and launch with Panacea. It needs the Steam KH 1.5+2.5 collection. Title art and logos by dexedrne.',
    url: 'https://rmc-download.dexedrne.workers.dev/roxasmaycry-1.3.0.zip',
    // a file download, and github.com refuses framing: never inside the page
    frame: false,
    links: [
      { label: 'Download 1.3.0 (544 MiB)', href: 'https://rmc-download.dexedrne.workers.dev/roxasmaycry-1.3.0.zip' },
      { label: 'Install steps on GitHub', href: 'https://github.com/dexedrne/roxas-may-cry#download' },
      { label: 'OpenKH on GitHub', href: 'https://github.com/OpenKH/OpenKh' },
    ],
    thumb: '/img/thumb/roxas-may-cry.webp',
    accent: '#f2a65a',
    phoneImage: '/img/roxas-may-cry-phone.webp',
    image: {
      src: '/img/art/roxas-may-cry.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of two pale blue ice cream bars on a napkin on a stone ledge, over a hillside town of terracotta roofs at sunset, with the title Roxas May Cry lettered across the purple sky.',
    },
  },
  {
    cmd: 'fmc',
    aliases: ['friends-may-cry', 'friendsmaycry'],
    slug: 'friends-may-cry',
    group: 'mods',
    name: 'Friends May Cry',
    kind: 'KH2 campaign and Arena Practice · OpenKH preview',
    kindPhone: 'KH2 OpenKH preview',
    boot: 'FMC OpenKH',
    blurb: 'OpenKH preview for Steam KH2 Final Mix. Play Friends Are Everything as Roxas, Xion, or Axel. Open Arena from the title screen for Combo Dummy or CPU Practice across 20 fighter selections. The native-runtime Arena Pack carries the newer Arena modes.',
    url: 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.5-openkh.zip',
    frame: false,
    links: [
      { label: 'Download OpenKH 0.1.5', href: 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.5-openkh.zip' },
      { label: 'Download Arena playtest', href: 'https://vyvanse.beer/downloads/friends-may-cry-playtest.zip' },
      { label: 'Install guide on GitHub', href: 'https://github.com/dexedrne/friends-may-cry#install-with-openkh' },
      { label: 'Native Arena Pack', href: 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.0-arena-pack.zip' },
      { label: 'Download source ZIP', href: 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.0-source.zip' },
    ],
    thumb: '/img/thumb/friends-may-cry.webp',
    accent: '#b55766',
    phoneImage: '/img/friends-may-cry-phone.webp',
    image: {
      src: '/img/art/friends-may-cry.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of Roxas, Xion and Axel standing in shallow water beside the Friends May Cry logo.',
    },
  },
  {
    cmd: 'nmc',
    aliases: ['nmc-fixed', 'nmcfixed', 'nobody-may-cry'],
    slug: 'nmc-fixed',
    group: 'mods',
    name: 'NMC Fixed',
    kind: 'The original Nobody May Cry mod, repaired to the end (PC)',
    kindPhone: 'Nobody May Cry, repaired',
    boot: 'KH2 mod, repaired',
    blurb:
      'NMC Fixed 1.2 is the original Nobody May Cry mod for the Steam edition of Kingdom Hearts II Final Mix, with repairs from the story campaign through the ending and the postgame. The Summit duel in Land of Dragons gives you control, the late game and the castle ascent are repaired, the castle encounters get their PS2 rules back, and the postgame’s Cavern of Remembrance, Absent Silhouette books, Data Marluxia and Mushroom XIII encounters are fixed. It plays as Roxas on Beginner, Standard, Critical or Less Than Nothing, with a settings menu for cheats and EXP and drop rates. Add the repository in the OpenKH mods manager, then run its builder once against your own copy of the game.',
    url: 'https://github.com/dexedrne/NMC-Fixed',
    frame: false,
    links: [
      { label: 'NMC Fixed on GitHub', href: 'https://github.com/dexedrne/NMC-Fixed' },
      { label: 'Install steps', href: 'https://github.com/dexedrne/NMC-Fixed#install' },
    ],
    thumb: '/img/thumb/nmc-fixed.webp',
    accent: '#9db8ee',
    phoneImage: '/img/nmc-fixed-phone.webp',
    image: {
      src: '/img/art/nmc-fixed.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of a folded black coat on a rain-soaked rooftop ledge at night, with tall pale skyscrapers and a full moon behind the rain.',
    },
  },
  {
    cmd: 'recomp',
    aliases: ['nmc-recomp', 'recompiled', 'khnmc'],
    slug: 'nmc-recomp',
    group: 'mods',
    name: 'KH2 iOS Port (mod friendly)',
    kind: 'KH2 and Nobody May Cry, recompiled: iPhone, macOS, Linux',
    kindPhone: 'KH2 and Nobody May Cry, recompiled',
    boot: 'iPhone, macOS, Linux',
    blurb:
      'Kingdom Hearts II Final Mix with the Nobody May Cry mod, statically recompiled from the PC executable to run natively on iPhone, macOS and Linux, with no emulator and no Windows. The executable is lifted to C function by function, 38,242 of them, and runs on a hand-written runtime that stands in for Windows. The mod is ported into it: 40 function hooks, 87 static edits, 114 added script calls and the four difficulties. On iPhone it is playable with a controller at 60 fps, with sound. Nothing from the game or the mod is in the repository: the lifted code and the data are made locally from your own copies.',
    url: 'https://github.com/dexedrne/nmc-recomp',
    frame: false,
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/dexedrne/nmc-recomp' },
      { label: 'Where it stands', href: 'https://github.com/dexedrne/nmc-recomp#where-it-stands' },
      { label: 'How it works', href: 'https://github.com/dexedrne/nmc-recomp#how-it-works' },
    ],
    thumb: '/img/thumb/nmc-recomp.webp',
    accent: '#c9a8f0',
    phoneImage: '/img/nmc-recomp-phone.webp',
    image: {
      src: '/img/art/nmc-recomp.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of a misty underground cavern: old stone pillars and arches, glowing pale crystals by still water, and a stone stair leading up into warm light.',
    },
  },
  {
    cmd: 'kh2save',
    aliases: ['save-converter', 'saveconverter', 'kh2fm-save-converter'],
    slug: 'kh2fm-save-converter',
    group: 'mods',
    name: 'kh2fm-save-converter',
    kind: 'Bring a PS2 (PCSX2) Final Mix save to Steam',
    kindPhone: 'PS2 save to Steam, KH2 Final Mix',
    boot: 'PS2 save to Steam',
    blurb:
      'Brings one Kingdom Hearts II Final Mix campaign from a PCSX2 memory card into a Load Game slot on Steam. It needs Python 3.9 or newer, a Japanese Final Mix memory card and an existing Steam save, and everything runs locally with the Python standard library. The campaign carries its recorded progress, inventory and stats. The Steam system file and the other slots are kept, and a timestamped backup is written beside the Steam file before saving. One option migrates a known checkpoint from the PS2 version of Nobody May Cry.',
    url: 'https://github.com/dexedrne/kh2fm-save-converter',
    frame: false,
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/dexedrne/kh2fm-save-converter' },
      { label: 'Windows quick start', href: 'https://github.com/dexedrne/kh2fm-save-converter#windows-quick-start' },
      { label: 'FAQ', href: 'https://github.com/dexedrne/kh2fm-save-converter#faq' },
    ],
    thumb: '/img/thumb/kh2fm-save-converter.webp',
    accent: '#f58f7c',
    phoneImage: '/img/kh2fm-save-converter-phone.webp',
    image: {
      src: '/img/art/kh2fm-save-converter.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of an empty beach at sunset: gentle waves, a seashell and two bare wooden ice cream sticks in the sand, and one palm tree far off.',
    },
  },
  {
    cmd: 'flags',
    aliases: ['flag-compiler', 'progress-flags', 'kh2-progress-flag-compiler'],
    slug: 'kh2-progress-flag-compiler',
    group: 'mods',
    name: 'KH2 Progress Flag Compiler',
    kind: 'KH2 progress flags as readable scripts, and back',
    kindPhone: 'KH2 progress flags as text',
    boot: 'Flags as text',
    blurb:
      'A Python script that compiles a Progress Flag Script, a plain text file, into the hex format Kingdom Hearts II Final Mix reads, and decompiles one back. It can also take a whole 00progress.bin apart into a folder of scripts and build it again, so you can extract, edit the scripts in a text editor, and build. Decompiling a file and compiling the result gives back the same file, byte for byte, and the tool checks that itself every time. It needs Python 3.9 or newer and nothing else. The compiler comes from the Nobody May Cry project; this fork adds decompiling and the whole-file extract and build.',
    url: 'https://github.com/dexedrne/KH2-Progress-Flag-Compiler',
    frame: false,
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/dexedrne/KH2-Progress-Flag-Compiler' },
      { label: 'Commands', href: 'https://github.com/dexedrne/KH2-Progress-Flag-Compiler#commands' },
      { label: 'The round-trip guarantee', href: 'https://github.com/dexedrne/KH2-Progress-Flag-Compiler#the-round-trip-guarantee' },
    ],
    thumb: '/img/thumb/kh2-progress-flag-compiler.webp',
    accent: '#dba843',
    phoneImage: '/img/kh2-progress-flag-compiler-phone.webp',
    image: {
      src: '/img/art/kh2-progress-flag-compiler.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of the inside of a clock tower at sunset: large brass gears beside the back of a glowing glass clock face, and an open notebook with pencil sketches of gears on a wooden beam.',
    },
  },
  {
    cmd: 'days',
    aliases: ['khdays', 'days-iphone', 'khdays-port'],
    slug: 'days-iphone',
    group: 'mods',
    name: '358/2 Days on iPhone',
    kind: 'Kingdom Hearts 358/2 Days on iPhone (work in progress)',
    kindPhone: 'Days port for iPhone, in progress',
    boot: 'Work in progress',
    blurb:
      'Work in progress: an iPhone and iPad build of the native port of Kingdom Hearts 358/2 Days, where the game is the decompilation’s C compiled natively. The branch adds SDL for iOS, the two DS screens stacked or side by side, touch on the bottom screen, on-screen controls when no controller is connected, and MFi, Switch Pro and DualSense controllers. It reaches the title screen on Linux, and the iPhone build is being tested. The repository has no ROM and no game assets: you need your own European copy of the game.',
    url: 'https://github.com/dexedrne/khdays-port/tree/ios',
    frame: false,
    links: [
      { label: 'iOS branch on GitHub', href: 'https://github.com/dexedrne/khdays-port/tree/ios' },
      { label: 'Build steps', href: 'https://github.com/dexedrne/khdays-port/blob/ios/tools/ios/MAC-STEPS.md' },
    ],
    thumb: '/img/thumb/days-iphone.webp',
    accent: '#ffb85c',
    phoneImage: '/img/days-iphone-phone.webp',
    image: {
      src: '/img/art/days-iphone.webp',
      width: 1600,
      height: 840,
      alt: 'A painting of a smartphone with a blank, softly glowing screen and a game controller on a stone ledge at sunset, with a town and its clock tower in the distance.',
    },
  },
];

const REL = 'https://github.com/dexedrne/vyvanse.beer/releases/download/assets';

export const crew = {
  assets: {
    title: 'Assets',
    // the no-JS panel line, the terminal's `assets` header and the ask payload
    line: 'Art from the games, free for the Radbro community. Use it, remix it, credit @dexedrne on X.',
    credit: { label: '@dexedrne on X', href: 'https://x.com/dexedrne' },
    all: { href: `${REL}/vyvanse-assets-all-2026-10-29-r2.zip`, label: 'every pack, one .zip', size: '736 MB' },
    packs: [
      {
        id: 'saloon-card-pack', // hash #crew/saloon-card-pack, terminal `info saloon-card-pack`, ask `pack:saloon-card-pack`
        slug: 'pack-saloon-card-pack', // DOM id; never collides with radbro-*/retardio-* or a project slug
        kind: 'SALOON · card pack', // kindline
        name: 'Radbro Deck', // wordmark: short, one line at 116px (≤ 12 characters)
        title: 'SALOON Card Pack: The Radbro Deck', // full name: aria, terminal, toast, ask
        line: 'The 52-card Radbro deck from SALOON, with alternate fronts, two jokers and four card backs.',
        big: '52', // the outlined number behind the cover
        accent: '#e8c27a', // SALOON's: the wordmark's offset shadow and the pack's foil
        shell: '#16251c', // SALOON's: the tile's wrapper colour
        games: ['saloon'], // "from" spines (project cmds)
        crew: ['4764', '652', '3704', '3710', '723', '555', '85'], // "with" mugs (crew nums)
        contents: [
          { path: 'deck/', what: '52 cards, ace to king' },
          { path: 'deck/alt/', what: 'alternate card fronts' },
          { path: 'jokers/ backs/', what: 'two jokers and four backs' },
          { path: 'webp/', what: 'the cards and backs as WebP' },
        ],
        tile: '/img/packs/saloon-card-pack-tile.webp', // 144x240
        cover: {
          src: '/img/packs/saloon-card-pack.webp',
          width: 960,
          height: 720,
          phone: '/img/packs/saloon-card-pack-phone.webp', // 540x720, phones held upright
          alt: 'A poker hand fanned out: a violet skull card back, the seven of hearts, the queen of diamonds with #652, the #85 joker and the king of spades with #4764 on top.',
        },
        backdrop: '/img/art/saloon.webp', // soft-blurred behind the panel while the pack is picked
        download: { href: `${REL}/saloon-card-fronts-backs.zip`, label: 'card pack .zip', size: '81 MB', files: 126, formats: 'png, webp and svg' },
      },
      {
        id: 'wallpapers',
        slug: 'pack-wallpapers',
        kind: 'Games · wallpaper pack',
        name: 'Wallpapers',
        title: 'Wallpapers',
        line: 'Game key art, phone posters and rainy-night scenes in one pack. Desktop, phone and extra backgrounds from across the games.',
        big: '105',
        accent: '#b98cff',
        shell: '#23163f',
        games: ['saloon', 'shitbox', 'radtap', 'radbrawl', 'radbonk', 'spidertag', 'rbgo', 'radpayne', 'retardiopayne', 'radops', 'radzombies'],
        crew: ['4764', '652', '3704', '3710', '2564', '723', '555', '85', '268'],
        contents: [
          { path: 'game-key-art/', what: 'desktop, phone and extra backgrounds' },
          { path: 'moody-nights/3840x2160/', what: 'eight rainy-night wallpapers' },
          { path: 'moody-nights/2560x1440/', what: 'the same eight, smaller' },
        ],
        tile: '/img/packs/wallpapers-tile.webp',
        cover: {
          src: '/img/packs/wallpapers.webp',
          width: 960,
          height: 720,
          phone: '/img/packs/wallpapers-phone.webp',
          alt: 'Four game wallpapers fanned out as cards: a neon rooftop chase, a poker game, a rainy roadster and the crew in a music venue.',
        },
        backdrop: '/img/art/shitbox.webp',
        download: { href: `${REL}/wallpapers.zip`, label: 'wallpaper pack .zip', size: '132 MB', files: 105, formats: 'png, webp and jpg' },
      },
      {
        id: 'retardio-sticker-pack',
        slug: 'pack-retardio-sticker-pack',
        kind: 'Retardio · sticker pack',
        name: 'Stickers',
        title: 'Retardio Sticker Pack',
        line: '94 stickers of #85 and his cousin #268, ready for Telegram or anywhere.',
        big: '94',
        accent: '#ff7ab6',
        shell: '#1f2a44',
        games: [],
        crew: ['85', '268'],
        contents: [
          { path: 'telegram-png-512/', what: 'ready to upload to Telegram' },
          { path: 'webp-512/', what: 'the same stickers, as webp' },
          { path: 'preview.png', what: 'contact sheet' },
          { path: 'README.md LICENSE', what: 'credits and licence' },
        ],
        tile: '/img/packs/retardio-sticker-pack-tile.webp',
        cover: {
          src: '/img/packs/retardio-sticker-pack.webp',
          width: 960,
          height: 720,
          phone: '/img/packs/retardio-sticker-pack-phone.webp', // 540x720, phones held upright
          alt: 'Five die-cut stickers of Retardio #85 in a heap: it’s over, laughing and crying, a thumbs up, unbothered and a poker face.',
        },
        backdrop: '/img/art/retardiopayne.webp',
        download: { href: `${REL}/retardio-sticker-pack.zip`, label: 'sticker pack .zip', size: '54 MB', files: 193, formats: 'png and webp' },
      },
      {
        id: 'radbro-sticker-pack',
        slug: 'pack-radbro-sticker-pack',
        kind: 'Radbro · sticker pack',
        name: 'Stickers',
        title: 'Radbro Sticker Pack',
        line: '92 stickers: the six crew Radbros plus SALOON, SHITBOX and Sanko designs. Ready for Telegram or anywhere.',
        big: '92',
        accent: '#9d8cff',
        shell: '#1f2a44',
        games: [],
        crew: ['4764', '652', '723', '3704', '3710', '2564'],
        contents: [
          { path: 'telegram-png-512/', what: 'ready to upload to Telegram' },
          { path: 'webp-512/', what: 'the same stickers, as webp' },
          { path: 'preview.png', what: 'contact sheet' },
          { path: 'README.md LICENSE', what: 'credits and licence' },
        ],
        tile: '/img/packs/radbro-sticker-pack-tile.webp',
        cover: {
          src: '/img/packs/radbro-sticker-pack.webp',
          width: 960,
          height: 720,
          phone: '/img/packs/radbro-sticker-pack-phone.webp', // 540x720, phones held upright
          alt: 'Five die-cut Radbro stickers in a heap: #652 saying WTF, #4764 holding CASH MONEY, #723 tipping his hat with HOWDY, #652 locked in on a laptop and #2564 playing ONE MORE GAME.',
        },
        backdrop: '/img/art/radrun-cast2.webp',
        download: { href: `${REL}/radbro-sticker-pack-v2.zip`, label: 'sticker pack .zip', size: '60 MB', files: 189, formats: 'png and webp' },
      },
      {
        id: 'shitbox-garage-pack',
        slug: 'pack-shitbox-garage-pack',
        kind: 'SHITBOX · art pack',
        name: 'Garage',
        title: 'SHITBOX Garage Pack',
        line: 'Original SHITBOX art: the intro comic, the crew’s story paintings, made-up licence plates and bumper stickers, loading screens, HUD icons and painted world maps.',
        big: '185',
        accent: '#ffb12a',
        shell: '#3a1418',
        games: ['shitbox'],
        crew: ['4764', '652', '3704', '3710', '2564', '723', '555', '85'],
        contents: [
          { path: '01-intro-comic/', what: 'eight pages and a cover' },
          { path: '02-story-paintings/', what: 'the crew’s story paintings' },
          { path: '03-license-plates/', what: 'made-up licence plates' },
          { path: '04 … 08/', what: 'stickers, loading screens, icons, maps', sum: true }, // a summary line: hidden once the full list shows
          { path: '04-bumper-stickers/', what: 'bumper stickers', more: true },
          { path: '05-loading-screens/', what: 'eight loading screens', more: true },
          { path: '06-menu-backgrounds/', what: 'menu backgrounds', more: true },
          { path: '07-icons/', what: 'phone, HUD and map icons', more: true },
          { path: '08-world-paintings/', what: 'painted world maps', more: true },
        ],
        tile: '/img/packs/shitbox-garage-pack-tile.webp',
        cover: {
          src: '/img/packs/shitbox-garage-pack.webp',
          width: 960,
          height: 720,
          phone: '/img/packs/shitbox-garage-pack-phone.webp', // 540x720, phones held upright
          alt: 'A SHITBOX comic page of #85 driving at sunset over a story painting of #4764’s lockup, with an HXP 193 licence plate and PUDDLE CLUB and RUST BUDGET bumper stickers in front.',
        },
        backdrop: '/img/art/shitbox.webp',
        download: { href: `${REL}/shitbox-garage-pack.zip`, label: 'garage pack .zip', size: '204 MB', files: 187, formats: 'png' },
        // a second, smaller link under the status line (p.lite): the same 185 images as webp
        lite: { href: `${REL}/shitbox-garage-pack-lite.zip`, label: 'same art as webp, one .zip', size: '25 MB', files: 187, formats: 'webp' },
      },
      {
        id: 'cars',
        slug: 'pack-cars',
        kind: 'SHITBOX · 3D models',
        name: 'Cars',
        title: 'SHITBOX Cars',
        line: '45 released SHITBOX road vehicles as individual stock GLB models, including the newer cars, vans, pickups and buses. CARS.csv maps the real and in-game names; the README preserves source credits, licence terms and exclusions.',
        big: '45',
        accent: '#ffb12a',
        shell: '#3a1418',
        games: ['shitbox'],
        crew: [],
        licenseText: 'Owner permission granted to redistribute. Source credits and original licence terms are in the zip README.',
        contents: [
          { path: 'cars/', what: '45 stock GLB models named after the real vehicles' },
          { path: 'CARS.csv', what: 'file, real car, in-game name, year and credit' },
          { path: 'README.md', what: 'credits, licence terms and exclusions' },
          { path: 'MANIFEST.json', what: 'source revision and per-model hashes' },
        ],
        tile: '/img/packs/gallery/cars/nissan-180sx-1990.webp',
        cover: {
          src: '/img/packs/gallery/cars/nissan-180sx-1990.webp',
          width: 1000,
          height: 750,
          phone: '/img/packs/gallery/cars/nissan-180sx-1990.webp',
          alt: 'The newly added Nissan 180SX liftback in its factory red paint, rendered in a neutral studio.',
        },
        backdrop: '/img/art/shitbox.webp',
        download: { href: `${REL}/cars-all-2026-10-29-materials-r3.zip`, label: 'car models .zip', size: '204 MB', files: 48, formats: 'GLB' },
      },
    ],
  },

  title: 'The crew',
  line: 'The main four: #4764, #652, yellow-haired #3704 and green-haired #3710. With Retardio Cousin #555 and his Miata, Retardio Cousin Classic #85 and his cousin #268, red-haired Retardio Cousin Classic #2214, truck guy #723 and rare ghost #2564. All ten built in 3D, rigged and animated.',
  playIn: 'spidertag',
  downloadAll: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/crew-3d-all-ten.zip', label: 'all ten, one .zip', size: '300.8 MB' },
  // Where the models live for anyone to use. `license` is the one line shown with it.
  repo: {
    href: 'https://github.com/dexedrne/radbros-3d',
    label: 'Free to use: models on GitHub',
    license: { label: 'Viral Public License', href: 'https://viralpubliclicense.org/VPL.txt' },
    line: 'Six Radbros in the repo; the four Retardios are built on the Radbro rig. Rigged and animated. Use them, remix them, put them in your game.',
  },
  members: [
    {
      num: '652',
      slug: 'radbro-652',
      kind: 'Radbro',
      face: '/img/faces/radbro-652.webp', // 200x200 crop for the character-select tile
      model: '/models/radbro652-hero.glb',
      name: 'Radbro #652',
      line: 'Brown mop, big blue eyes, the Nobody sweatshirt.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro652-3d-model-v3.zip', label: '3D model .zip', size: '27 MB' },
      image: {
        src: '/img/radbros/radbro-652.webp',
        width: 267,
        height: 500,
        alt: 'Radbro #652 in 3D: shaggy brown hair, big blue anime eyes under thick angled brows, a black Nobody sweatshirt, brown trousers and boots, one arm raised in a cheer.',
      },
    },
    {
      num: '4764',
      slug: 'radbro-4764',
      kind: 'Radbro',
      face: '/img/faces/radbro-4764.webp', // 200x200 crop for the character-select tile
      model: '/models/radbro4764-hero.glb',
      name: 'Radbro #4764',
      line: 'Skull shades, scribble hoodie, katana at his left hip.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro4764-3d-model-v3.zip', label: '3D model .zip', size: '29 MB' },
      featured: true,
      image: {
        src: '/img/radbros/radbro-4764.webp',
        width: 285,
        height: 500,
        alt: 'Radbro #4764 in 3D: violet bob, black sunglasses with skull-print lenses, a nosebleed, a white hoodie covered in blue graffiti scribbles, black jeans and sneakers, and a long katana sheathed at his left hip.',
      },
    },
    {
      num: '3704',
      slug: 'radbro-3704',
      kind: 'Radbro',
      face: '/img/faces/radbro-3704.webp',
      model: '/models/radbro3704-hero.glb',
      name: 'Radbro #3704',
      line: 'Golden yellow hair, amber eyes, green rings on a black tee and olive cargo trousers.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro3704-3d-model.zip', label: '3D model .zip', size: '50 MB' },
      image: {
        src: '/img/radbros/radbro-3704.webp', width: 295, height: 500,
        alt: 'Radbro #3704 in 3D: golden yellow bob, amber eyes, a black green-ring tee, olive cargo trousers and black boots, waving hello.',
      },
    },
    {
      num: '3710',
      slug: 'radbro-3710',
      kind: 'Radbro',
      face: '/img/faces/radbro-3710.webp',
      model: '/models/radbro3710-hero.glb',
      name: 'Radbro #3710',
      line: 'Mint green hair, amber eyes, the Nobody picture tee and dark trousers.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro3710-3d-model.zip', label: '3D model .zip', size: '33 MB' },
      image: {
        src: '/img/radbros/radbro-3710.webp', width: 307, height: 500,
        alt: 'Radbro #3710 in 3D: mint green bob, amber eyes, a black Nobody picture tee, blue jeans and white sneakers, waving hello.',
      },
    },
    {
      num: '96',
      slug: 'radbro-96',
      kind: 'Radbro',
      face: '/img/faces/radbro-96.webp', // 200x200 crop for the character-select tile
      model: '/models/radbro96-hero.glb',
      name: 'Radbro #96',
      line: 'Chestnut hair, a BLVCK CEILING trucker cap and the Nobody picture tee.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro96-3d-model.zip', label: '3D model .zip', size: '9 MB' },
      image: {
        src: '/img/radbros/radbro-96.webp', width: 307, height: 500,
        alt: 'Radbro #96 in 3D: chestnut hair under a black BLVCK CEILING trucker cap, olive-brown eyes, a black Nobody picture tee, blue jeans and white sneakers, waving hello.',
      },
    },
    {
      num: '2564',
      slug: 'radbro-2564',
      kind: 'Radbro',
      face: '/img/faces/radbro-2564.webp', // 200x200 crop for the character-select tile
      model: '/models/radbro2564-hero.glb',
      name: 'Radbro #2564',
      line: 'The rare ghost. Foil hat, aviators, RAD RESPONSE vest.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro2564-3d-model.zip', label: '3D model .zip', size: '29 MB' },
      image: {
        src: '/img/radbros/radbro-2564.webp',
        width: 265,
        height: 500,
        alt: 'Radbro #2564, the ghost, in 3D: white face, pale lavender hair under a crumpled tin-foil hat and white kufi, black aviators, and a RAD RESPONSE plate carrier, one arm held out.',
      },
    },
    {
      num: '723',
      slug: 'radbro-723',
      kind: 'Radbro',
      face: '/img/faces/radbro-723.webp', // 200x200 crop for the character-select tile
      model: '/models/radbro723-hero.glb',
      name: 'Radbro #723',
      line: 'The truck guy. Cowboy hat, a wink, a black vest and an old pickup.',
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/radbro723-3d-model.zip', label: '3D model .zip', size: '30 MB' },
      image: {
        src: '/img/radbros/radbro-723.webp',
        width: 336,
        height: 500,
        alt: 'Radbro #723 in 3D, tipping his hat: a brown wide-brim cowboy hat over shaggy brown hair, one big amber anime eye open and the other winking, and a black plate carrier with a HOT TOPIC BRO name patch and a TempleOS patch over a black shirt, dark jeans and brown boots.',
      },
    },
    // The Retardios (Retardio Cousin #555, the original collection, now Candy Labs' programmable one; and
    // Retardio Cousin Classic #85, the original artist's true-to-the-original relaunch, with his cousin #268
    // and Retardio Cousin Classic #2214): built on the Radbro rig, not part of the radbros-3d repo
    // (`repo: false`). Their download is a package like the Radbros' (static, rigged and animated .glb, a
    // preview, README and the license) on the same radbros-3d release. Owner's order: #85 first, #555 last.
    {
      num: '85',
      slug: 'retardio-85',
      kind: 'Retardio Cousin Classic',
      face: '/img/faces/retardio-85.webp', // 200x200 crop for the character-select tile
      model: '/models/retardio85-hero.glb',
      name: 'Retardio Cousin Classic #85',
      line: 'Retardio Cousin Classic: the original artist’s true-to-the-original relaunch. Long black hair, face paint, NEED MONEY FOR PORSCHE tee.',
      repo: false,
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/retardio85-3d-model.zip', label: '3D model .zip', size: '20 MB' },
      image: {
        src: '/img/retardios/retardio-85.webp',
        width: 186,
        height: 500,
        alt: 'Retardio #85 in 3D, both arms up in a cheer: long black hair with blunt bangs, blue eyes with pink paint around his right eye and blue around his left, purple freckles, a white NEED MONEY FOR PORSCHE tee, black jeans and black sneakers.',
      },
    },
    {
      num: '268',
      slug: 'retardio-268',
      kind: 'Retardio Classic',
      face: '/img/faces/retardio-268.webp',
      model: '/models/retardio268-hero.glb',
      name: 'Retardio Classic #268',
      line: '#85’s cousin. He keeps a FREE MITCH poster.',
      repo: false,
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/retardio268-3d-model.zip', label: '3D model .zip', size: '31 MB' },
      image: {
        src: '/img/retardios/retardio-268.webp',
        width: 310,
        height: 500,
        alt: 'Retardio Classic #268 in 3D, waving hello: black hair with blunt bangs, olive green eyes with blue tears, a lit cigarette, a white NEED MONEY FOR PORSCHE tee, black trousers and black sneakers with white soles.',
      },
    },
    {
      num: '2214',
      slug: 'retardio-2214',
      kind: 'Retardio Cousin Classic',
      face: '/img/faces/retardio-2214.webp',
      model: '/models/retardio2214-hero.glb',
      name: 'Retardio Cousin Classic #2214',
      line: 'Long straight red hair with blunt bangs, red eyes, a small w mouth and a black TUNA tank with a red fish.',
      repo: false,
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/retardio2214-3d-model.zip', label: '3D model .zip', size: '31 MB' },
      image: {
        src: '/img/retardios/retardio-2214.webp',
        width: 306,
        height: 500,
        alt: 'Retardio Cousin Classic #2214 in 3D, waving hello: long straight red hair with blunt bangs, red eyes with dark eyeshadow, a small black w mouth, a black tank top with a red fish and the word TUNA, bare arms, black trousers and black sneakers.',
      },
    },
    {
      num: '555',
      slug: 'retardio-555',
      kind: 'Retardio Cousin',
      face: '/img/faces/retardio-555.webp', // 200x200 crop for the character-select tile
      model: '/models/retardio555-hero.glb',
      name: 'Retardio Cousin #555',
      line: 'The original Retardio Cousins, now part of Candy Labs: programmable NFTs with swappable traits. Long brown hair, heart blush, BRITISH FOOD tee, and a red Miata.',
      repo: false,
      download: { href: 'https://github.com/dexedrne/vyvanse.beer/releases/download/radbros-3d/retardio555-3d-model.zip', label: '3D model .zip', size: '21 MB' },
      image: {
        src: '/img/retardios/retardio-555.webp',
        width: 312,
        height: 500,
        alt: 'Retardio #555 in 3D, waving: long straight brown hair, grey-green anime eyes, a double ring piercing at the end of his right brow, pink heart blush, a :3 mouth, a white BRITISH FOOD tee with a vomiting emoji, light-blue jeans and white sneakers.',
      },
    },
  ],
  npcs: [
    {
      num: 'chudjak',
      label: 'Chak',
      slug: 'chak',
      kind: 'Owner character · NPC',
      npcOnly: true,
      face: '/img/chak-face.webp',
      model: '/models/chak.glb',
      download: { href: '/models/chak-rigged.glb', label: 'rigged and animated .glb', size: '20.4 MB', rigged: true },
      name: 'Chak',
      line: 'Chak appears as an NPC in RadQuest (Rad Hamlet), RADBONK, SHITBOX, RadZombies and ZombieTardio, and is playable as CHUD in World of Radcraft. Download his rigged and animated 3D model for your own projects.',
      image: { src: '/img/chak.webp', width: 800, height: 1000, alt: 'Chak in 3D: glasses, a white T-shirt and blue jeans.' },
    },
    {
      num: 'ophelia',
      label: 'Ophelia',
      slug: 'ophelia',
      kind: 'SHITBOX guide · NPC',
      npcOnly: true,
      face: '/img/faces/ophelia.webp',
      model: '/models/ophelia.glb',
      name: 'Ophelia',
      line: 'The SHITBOX guide joins the crew. Long black hair, amber eyes and a black tank top. Say hello and she waves back.',
      image: { src: '/img/ophelia.webp', width: 800, height: 1000, alt: 'Ophelia in 3D: long black hair, amber eyes, a black tank top, dark trousers and boots.' },
    },
  ],
};

// The Contact section at the end of the page, and `contact` / `dm` in the terminal.
export const contact = {
  title: 'Contact',
  line: 'DMs are open on X. Questions about the models, a site for your project, or anything else.',
  dm: { label: 'DM me on X', href: 'https://x.com/dexedrne', handle: '@dexedrne' },
  code: { label: 'GitHub', href: 'https://github.com/dexedrne' },
  remilia: { label: 'Remilia', href: 'https://www.remilia.net/~dexedrne', note: 'my page on remilia.net' },
  axiom: { label: 'Axiom', href: 'https://axiom.trade/@vyvanse', note: 'trade with my referral' },
  pumpfun: { label: 'pump.fun', href: 'https://pump.fun/join/vyvanse', note: 'join with my referral' },
};

// #4764 and #85 stand on the puddle together on Games and Contact, live in 3D (src/duo.js).
// Their renders are the poster pair until the models load (and all there is without WebGL).
export const duo = ['4764', '85'];

// #4764's big render: the share card's alt and the terminal's neofetch use it.
export const mascot = {
  src: '/img/radbros/radbro-4764-hero.webp',
  width: 719,
  height: 1100,
  alt: 'Radbro #4764 in 3D, waving hello: violet bob, black sunglasses with skull-print lenses, a white hoodie covered in blue graffiti scribbles, black jeans, and a long katana sheathed at his left hip.',
  model: '/models/radbro4764-hero.glb',
};

// The games as the menu shows them: one cartridge per game, each the list of its editions (the
// game's own entry first, then every entry whose `of` is its cmd; most games have just the one).
export function shelf(projects) {
  const games = projects.filter((p) => p.group === 'games');
  return games.filter((g) => !g.of).map((g) => [g, ...games.filter((e) => e.of === g.cmd)]);
}

// The games one of the crew is in, one per game: of a game's editions, the one made for him (the
// smallest cast he's in). Retardios #85 and #2214 are in RetardioPayne and ZombieTardio, Radbro #4764 in
// RadPayne and RadZombies.
export function playsIn(projects, num) {
  return shelf(projects)
    .map((eds) => eds.filter((e) => e.cast?.includes(num)).sort((a, b) => a.cast.length - b.cast.length)[0])
    .filter(Boolean);
}

// Host shown in lists and window title bars: "radrun.vyvanse.beer", "bulked.lol/os".
export function shortUrl(href) {
  const u = new URL(href);
  const parts = u.pathname.replace(/\/index\.html?$/, '').split('/').filter(Boolean);
  // A branch or file page of a GitHub repository reads as the repository: "github.com/owner/repo".
  if (u.host === 'github.com' && /^(tree|blob)$/.test(parts[2] || '')) parts.length = 2;
  // Deep links read as host/…/last-segment so the card line stays short.
  const path = parts.length > 2 ? `/…/${parts[parts.length - 1]}` : parts.map((p) => `/${p}`).join('');
  return u.host.replace(/^www\./, '') + path;
}
