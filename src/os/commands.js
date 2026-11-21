// Terminal commands. Each entry: { usage, desc, run(args, ctx), args?() , hidden? }.
// `help` lists every entry that isn't hidden, in this order.

import { h } from '../dom.js';
import { shortUrl, playsIn } from '../projects.js';
import { neofetch } from './fetch.js';
import { openTip } from '../tip/open.js';
import { BY_ID, actionOf, plainAction, runAction, launchUrl } from '../ask/actions.js';
import { requestAsk } from '../ask/client.js';

const norm = (s) => s.toLowerCase().replace(/^[#$]+/, '').trim();

// Output building blocks.
const line = (...kids) => h('div', { class: 't-line' }, ...kids);
const muted = (...kids) => h('span', { class: 't-muted' }, ...kids);
const strong = (...kids) => h('span', { class: 't-strong' }, ...kids);
const err = (...kids) => h('div', { class: 't-line t-err' }, ...kids);
const run = (cmd, label = cmd) => h('button', { class: 't-cmd', type: 'button', 'data-cmd': cmd }, label);
const fill = (text, label) => h('button', { class: 't-cmd', type: 'button', 'data-fill': text }, label);
const link = (href, label = shortUrl(href), rel = 'noopener') =>
  h('a', { href, target: '_blank', rel }, label, h('span', { class: 'vh' }, ' (opens in a new tab)'));
const grid = (...cells) => h('div', { class: 't-grid' }, ...cells);

export function openTab(url) {
  const w = window.open(url, '_blank');
  if (w) w.opener = null;
  return !!w;
}

// `open` flags: --tab / -t for a new tab even when it could play here. (--window is still
// understood, from the days of in-page windows: it means "here" now.)
const TAB_FLAGS = ['--tab', '-t'];
const HERE_FLAGS = ['--window', '-w', '--win', '--here'];
function parseOpen(args, want = null) {
  const names = [];
  for (const a of args) {
    const f = a.toLowerCase();
    if (TAB_FLAGS.includes(f)) want = 'tab';
    else if (HERE_FLAGS.includes(f)) want = 'here';
    else names.push(a);
  }
  return { names, want };
}

// Where a project opens: here in the player when it allows framing, unless a tab was asked for.
const howFor = (p, want) => (p.frame && want !== 'tab' ? 'here' : 'tab');

export function createCommands({ site, groups, projects, crew, contact, term, shell, close }) {
  const byName = new Map();
  for (const p of projects) for (const n of [p.cmd, ...(p.aliases || [])]) byName.set(n, p);
  const findProject = (args) => byName.get(norm(args.join('-')));
  const findBro = (args) => {
    const n = norm(args.join('')).replace(/^(radbro|retardio)-?/, '').replace(/^#/, '');
    return crew.members.find((b) => b.num === n);
  };
  const assets = crew.assets;
  const packs = assets.packs;
  const findPack = args => packs.find(p => p.id === norm(args.join('-')));
  const sections = [...groups.map((g) => g.id), 'crew', 'assets'];
  // `cd` also goes to the contact section, which `ls` has nothing to list in.
  const places = contact ? [...sections, 'contact'] : sections;
  const playIn = projects.find((p) => p.cmd === crew.playIn);

  // Games (and sites) that allow framing play right here, in the player; the rest get a new tab.
  function launch(p, ctx, want = null, as) {
    if (shell.canPlay?.() === false) return;
    if (howFor(p, want) === 'here') {
      term.print(line('loading ', strong(p.name), muted(` (${shortUrl(p.url)}). hold esc, or view + menu on a pad, to come back.`)));
      setTimeout(() => shell.play(p, { as }), ctx.source === 'terminal' ? 350 : 0);
      return;
    }
    const url = launchUrl(p, as);
    const ok = openTab(url);
    if (!ok) term.print(line('your browser blocked the new tab. open it here: ', link(url)));
    else if (want === 'here') term.print(line(strong(p.name), p.tabNote ? ` opened in a new tab: ${p.tabNote}.` : ` opened in a new tab. ${shortUrl(p.url)} doesn't allow embedding, so it can't play here.`));
    else term.print(line('opened ', strong(p.name), ' in a new tab ', muted(`(${shortUrl(p.url)})`)));
  }

  function describe(p) {
    const rows = p.links.flatMap((l) => [muted(l.label.toLowerCase()), link(l.href)]);
    term.print(
      h(
        'div',
        { class: 't-block' },
        line(strong(p.name)),
        line(muted(p.kind)),
        line(p.blurb),
        grid(...rows),
        p.credit ? line(muted(`${p.credit.before} `), link(p.credit.href, p.credit.label), muted(` ${p.credit.after}`)) : null,
        p.note ? line(muted(p.note)) : null,
        p.frame
          ? grid(run(`open ${p.cmd}`), muted('plays here'), run(`open ${p.cmd} --tab`), muted('in a new tab'))
          : line(run(`open ${p.cmd}`), muted(`  opens in a new tab${p.tabNote ? `: ${p.tabNote}` : ''}`)),
      ),
    );
    shell.reveal(p.slug);
  }

  function describeBro(b) {
    const plays = playsIn(projects, b.num);
    term.print(
      h(
        'div',
        { class: 't-block t-bro-card' },
        h('img', { src: b.image.src, alt: b.image.alt, width: b.image.width, height: b.image.height }),
        h(
          'div',
          {},
          line(strong(b.name), b.featured ? muted('  the mascot') : null),
          line(muted(b.line)),
          plays.length ? line('playable in ', ...plays.flatMap((g, i) => [i ? ' ' : '', run(`open ${g.cmd}`, g.cmd)])) : line(muted('not in a game yet')),
          b.download ? line(muted('3d model  '), link(b.download.href, `${b.download.label} (${b.download.size})`)) : null,
          crew.repo && b.repo !== false ? line(muted('free to use  '), link(crew.repo.href), muted(` (${crew.repo.license.label})`)) : null,
          crew.repo && b.repo === false ? line(muted('free to use  '), link(crew.repo.license.href, crew.repo.license.label)) : null,
        ),
      ),
    );
    shell.reveal(b.slug);
  }

  const getPack = p => h('a', { href: p.download.href, download: true }, '[get]');
  const packCredit = p => p?.licenseText ? line(p.licenseText) : line('Artwork is free to use under the ', link(crew.repo.license.href, crew.repo.license.label),
    '. Credit ', link(assets.credit.href, assets.credit.label), ' when you post it. Car models retain their source licence terms in the ZIP README.');

  function describePack(p) {
    term.print(h('div', { class: 't-block t-bro-card' },
      h('img', { src: p.cover.src, alt: p.cover.alt, width: p.cover.width, height: p.cover.height }),
      h('div', {}, line(strong(p.title)), line(muted(p.kind)), line(p.line),
        h('ul', { class: 'manifest manifest--all', 'aria-label': 'Contents' }, p.contents.filter(c => !c.sum).map(c =>
          h('li', {}, h('b', {}, c.path), h('span', {}, c.what)))),
        line(getPack(p), ' ', link(p.download.href, `${p.download.label} (${p.download.size})`)),
        line(muted(`${p.download.size}, ${p.download.files} files, ${p.download.formats}`)),
        packCredit(p))));
    shell.reveal(p.slug);
  }

  const table = {
    help: {
      desc: 'this list',
      run() {
        const rows = [];
        for (const [name, c] of Object.entries(table)) {
          if (c.hidden) continue;
          const usage = c.usage || name;
          rows.push(c.usage && c.usage.includes('<') ? fill(`${name} `, usage) : run(name, usage), muted(c.desc));
        }
        term.print(line(strong('commands')));
        term.print(grid(...rows));
        term.print(line(muted('tab completes, ↑ and ↓ walk history, / or ` opens radbro os from the menu, esc closes it.')));
      },
    },
    ls: {
      usage: 'ls [section]',
      desc: 'list games, crew, assets, sites, code or mods',
      args: () => sections,
      run(args) {
        const want = args[0] ? norm(args[0]).replace(/\/$/, '') : null;
        if (want && !sections.includes(want) && want !== '~' && want !== '.') {
          term.print(err(`ls: no such section: ${args[0]}`));
          term.print(line(muted('sections: '), ...sections.flatMap((s, i) => [i ? ' ' : '', run(`ls ${s}`, s)])));
          return;
        }
        const show = (id) => !want || want === '~' || want === '.' || want === id;
        for (const g of groups) {
          if (!show(g.id)) continue;
          term.print(h('div', { class: 't-dir' }, `${g.id}/`));
          const rows = projects
            .filter((p) => p.group === g.id)
            .flatMap((p) => [
              run(`open ${p.cmd}`, p.cmd),
              h('span', { class: 't-ell' }, p.name, muted(`  ${p.kind}`)),
            ]);
          term.print(grid(...rows));
          // The crew is listed right after the games, same as on the page.
          if (g.id === 'games' && show('crew')) printCrewDir();
        }
        if (want === 'crew') printCrewDir();
        if (want === 'assets') table.assets.run();
        if (!want) term.print(line(muted('click a name to open it, or try '), 'info <name>'));
      },
    },
    open: {
      usage: 'open <name>',
      desc: 'play a game here, or open a site or a repo',
      args: (parts) => (parts.length > 2 ? ['--tab'] : projects.map((p) => p.cmd)),
      run(rawArgs, ctx) {
        const { names: args, want } = parseOpen(rawArgs, ctx.want);
        if (!args.length) {
          term.print(line('usage: open <name> [--tab]. try ', run('ls'), ' to see names.'));
          return;
        }
        const a = BY_ID.get(plainAction(args.join(' ')));
        const p = a?.kind === 'play' ? projects.find(p => p.cmd === a.project) : findProject(args);
        if (p) return launch(p, ctx, want, a?.as);
        const social = site.links.find((l) => l.cmd === norm(args[0]));
        if (social) return table[social.cmd].run([], ctx);
        const bro = findBro(args);
        if (bro) {
          term.print(line('crew models have their own cards. try ', run(`info ${bro.num}`), '.'));
          return;
        }
        term.print(err(`open: no such project: ${args.join(' ')}`));
        term.print(line('try ', run('ls'), '.'));
      },
    },
    win: {
      hidden: true,
      args: () => projects.filter((p) => p.frame).map((p) => p.cmd),
      run(args, ctx) {
        table.open.run(args, { ...ctx, want: 'here' });
      },
    },
    play: {
      usage: 'play <name> [as <number>]',
      desc: 'play a game or edition as a crew member',
      args: () => projects.map(p => p.cmd),
      run: (args, ctx) => table.open.run(args, ctx),
    },
    music: {
      usage: 'music <on|off>',
      desc: 'set the background music',
      args: () => ['on', 'off'],
      run(args) { shell.music(args[0] === 'on'); term.print(line(`music ${args[0]}`)); },
    },
    info: {
      usage: 'info <name>',
      desc: 'details and links',
      args: () => [...projects.map((p) => p.cmd), ...crew.members.map((b) => b.num), ...packs.map(p => p.id)],
      run(args) {
        if (!args.length) {
          term.print(line('usage: info <name>. names are in ', run('ls'), '.'));
          return;
        }
        const p = findProject(args);
        if (p) return describe(p);
        const b = findBro(args);
        if (b) return describeBro(b);
        const pack = findPack(args);
        if (pack) return describePack(pack);
        term.print(err(`info: nothing called ${args.join(' ')}`));
      },
    },
    crew: {
      desc: 'meet the Radbros and Retardios',
      run() {
        term.print(line(strong('the crew'), muted(`  ${crew.line}`)));
        term.print(
          h(
            'div',
            { class: 't-crew' },
            crew.members.map((b) =>
              h(
                'button',
                { class: 't-bro', type: 'button', 'data-cmd': `info ${b.num}`, 'aria-label': `${b.name}: ${b.line}` },
                h('img', { src: b.image.src, alt: '', width: b.image.width, height: b.image.height }),
                h('span', {}, `#${b.num}`),
              ),
            ),
          ),
        );
        if (playIn) term.print(line('play: ', run(`open ${playIn.cmd}`)));
        if (crew.repo) term.print(line('free to use: ', link(crew.repo.href), muted(` (${crew.repo.license.label})`)));
        shell.reveal('crew');
      },
    },
    assets: {
      desc: 'free art packs from the games',
      run() {
        term.print(line(strong(assets.title), muted(`  ${assets.line}`)));
        term.print(grid(...packs.flatMap(p => [run(`info ${p.id}`, p.id),
          line(muted(`${p.download.size}, ${p.download.files} files  `), p.title, ' ', getPack(p), ' ', run(`info ${p.id}`))])));
        term.print(line(h('a', { href: assets.all.href, download: true }, `${assets.all.label} (${assets.all.size})`)));
        term.print(packCredit());
      },
    },
    wave: {
      desc: 'make whoever is on the water wave',
      run() {
        const how = shell.wave();
        if (how === 'ok') term.print(line('gm. ', muted('click them on the water to make one wave.')));
        else if (how === 'loading') term.print(line(muted("they're still warming up. try again in a second.")));
        else if (how === 'none') term.print(line(muted('nobody is on the water here. try it on games, crew or contact.')))
        else term.print(line(muted("they're pictures right now (no 3d in this browser), so they can't wave.")));
      },
    },
    cd: {
      usage: 'cd <section>',
      desc: 'go to games, crew, assets, sites, code, mods or contact',
      args: () => places,
      run(args) {
        const to = args[0] ? norm(args[0]).replace(/\/$/, '') : '~';
        if (to === '~' || to === '/' || to === '') return shell.go('games');
        if (to === '..') return term.print(line(muted("you're already at the top. there's nothing above vyvanse.beer.")));
        if (!places.includes(to)) return term.print(err(`cd: no such section: ${args[0]}`));
        if (to === 'assets') return shell.reveal(packs[0].slug);
        shell.go(to);
      },
    },
    whoami: {
      desc: 'who makes this',
      run() {
        term.print(line(strong(site.handle)));
        term.print(line('makes browser games and 3D radbros, and builds websites for other people’s projects.'));
        term.print(grid(...site.links.flatMap((l) => [muted(l.label.toLowerCase()), link(l.href, shortUrl(l.href), 'me noopener')])));
      },
    },
    contact: {
      desc: 'how to reach me',
      run() {
        term.print(line('dms are open on x: ', link(contact.dm.href, shortUrl(contact.dm.href), 'me noopener'), muted(`  ${contact.dm.handle}`)));
        term.print(line(muted('code and models: '), link(contact.code.href, shortUrl(contact.code.href), 'me noopener')));
        if (contact.remilia) term.print(line(muted('remilia: '), link(contact.remilia.href, shortUrl(contact.remilia.href), 'me noopener')));
        if (contact.axiom) term.print(line(muted('trade on axiom: '), link(contact.axiom.href, shortUrl(contact.axiom.href), 'noopener'), muted(`  ${contact.axiom.note}`)));
        if (contact.pumpfun) term.print(line(muted('pump.fun: '), link(contact.pumpfun.href, shortUrl(contact.pumpfun.href), 'noopener'), muted(`  ${contact.pumpfun.note}`)));
        shell.reveal('contact');
      },
    },
    tip: {
      desc: 'tip jar: sol or eth',
      run() {
        term.print(line('sol to ', strong('vyvanse.sol'), ', or eth on ethereum, arbitrum and robinhood chain. thank you!'));
        openTip();
      },
    },
    neofetch: {
      desc: 'radbro os system info',
      run() {
        term.print(neofetch({ site, projects, crew }));
      },
    },
    links: {
      desc: 'GitHub and X',
      run() {
        term.print(grid(...site.links.flatMap((l) => [muted(l.label.toLowerCase()), link(l.href, shortUrl(l.href), 'me noopener')])));
      },
    },
    ...Object.fromEntries(
      site.links.map((l) => [
        l.cmd,
        {
          desc: `open ${l.label} in a new tab`,
          run() {
            if (openTab(l.href)) term.print(line(`opening ${shortUrl(l.href)} in a new tab`));
            else term.print(line('your browser blocked the new tab. here: ', link(l.href, shortUrl(l.href), 'me noopener')));
          },
        },
      ]),
    ),
    ps: {
      desc: "what's playing",
      run() {
        const p = shell.playing();
        if (!p) return term.print(line(muted('nothing playing. try '), run('open spidertag')));
        term.print(grid(strong(p.cmd), muted(`playing (${shortUrl(p.url)})`)));
      },
    },
    close: {
      desc: 'stop the game and come back',
      run() {
        if (!shell.playing()) return term.print(line(muted('nothing playing.')));
        shell.stop();
      },
    },
    history: {
      desc: 'what you typed',
      run() {
        const hs = term.history();
        if (!hs.length) return term.print(line(muted('nothing yet.')));
        term.print(grid(...hs.slice(-20).flatMap((c, i) => [muted(String(hs.length - Math.min(20, hs.length) + i + 1)), run(c)])));
      },
    },
    clear: {
      desc: 'clear the screen',
      run() {
        term.clear();
      },
    },

    // Small things that don't need to be in help.
    pwd: { hidden: true, run: () => term.print(line('/srv/vyvanse.beer')) },
    echo: { hidden: true, run: (args) => term.print(line(args.join(' '))) },
    exit: {
      hidden: true,
      run() {
        term.print(line(muted('logging out of radbro os. / brings it back.')));
        setTimeout(() => close(), 450);
      },
    },
    packs: { hidden: true, run: () => table.assets.run() },
    radbros: { hidden: true, run: (a, c) => table.crew.run(a, c) },
    radbrofetch: { hidden: true, run: (a, c) => table.neofetch.run(a, c) },
    fetch: { hidden: true, run: (a, c) => table.neofetch.run(a, c) },
    windows: { hidden: true, run: (a, c) => table.ps.run(a, c) },
    spin: { hidden: true, run: (a, c) => table.wave.run(a, c) },
    dm: { hidden: true, run: (a, c) => table.contact.run(a, c) },
    donate: { hidden: true, run: (a, c) => table.tip.run(a, c) },
    man: { hidden: true, run: (a, c) => table.help.run(a, c) },

    // Easter eggs.
    beer: {
      hidden: true,
      run() {
        term.print(
          h(
            'pre',
            { class: 't-pint', 'aria-label': 'A pint of beer drawn in text' },
            '   .-~~~~~~~-.\n  (~ ~ ~ ~ ~ ~)\n   |  °   °  |__\n   |    °    |  \\\n   | °   °   |  |\n   |    °  ° |__/\n   |  °      |\n   \'---------\'',
          ),
        );
        term.print(line(muted("not a brewery. not a pharmacy. this one's a root beer.")));
      },
    },
    sudo: {
      hidden: true,
      run(args) {
        term.print(line(muted('[sudo] password for guest:')));
        term.print(err(`guest is not in the sudoers file. ${args.length ? `"${args.join(' ')}" was` : 'this incident will be'} reported.`));
      },
    },
    rug: {
      hidden: true,
      run() {
        term.rug();
        term.print(line('the rug has been pulled. your bag is somewhere on the rooftops.'));
        term.print(line('go get it: ', run('open spidertag')));
      },
    },
  };

  function printCrewDir() {
    term.print(h('div', { class: 't-dir' }, 'crew/'));
    term.print(line(...crew.members.flatMap((b, i) => [i ? '  ' : '', run(`info ${b.num}`, `#${b.num}`)])));
    term.print(h('div', { class: 't-dir' }, 'assets/'));
    term.print(line(...packs.flatMap((p, i) => [i ? '  ' : '', run(`info ${p.id}`, p.id)])));
  }

  const names = Object.keys(table);
  let pending;
  function cancel() { pending?.abort(); pending = null; }

  function exact(name, args) {
    if (['open', 'play', 'win'].includes(name)) {
      if (!args.length) return true;
      const { names } = parseOpen(args);
      return !!findProject(names) || BY_ID.get(plainAction(names.join(' ')))?.kind === 'play'
        || (names.length === 1 && (!!site.links.find(l => l.cmd === norm(names[0])) || !!findBro(names)));
    }
    if (name === 'info') return !args.length || !!findProject(args) || !!findBro(args) || !!findPack(args);
    if (name === 'music') return args.length === 1 && ['on', 'off'].includes(args[0]);
    if (name === 'cd' || name === 'ls') return args.length <= 1
      && (!args.length || [...(name === 'cd' ? places : sections), '~', '.', '/', '..'].includes(norm(args[0]).replace(/\/$/, '')));
    if (name === 'echo' || name === 'sudo') return true;
    return !args.length;
  }

  async function understand(raw) {
    const request = new AbortController();
    pending = request;
    term.print(line(muted('one moment…')));
    const result = await requestAsk(raw, { signal: request.signal });
    if (pending !== request) return;
    pending = null;
    term.print(line(result.line));
    if (result.action && result.action !== 'none') runAction(result.action, shell);
    else if (result.suggestions) term.print(line(...result.suggestions.map(s =>
      h('button', { type: 'button', class: 't-cmd', 'data-action': s.action }, BY_ID.get(s.action).label))));
  }

  return {
    names,
    cancel,
    action(id) {
      cancel();
      const a = actionOf(id);
      if (!a) return;
      term.print(line(a.line));
      runAction(id, shell);
    },
    run(raw, ctx = {}) {
      cancel();
      const [first, ...args] = raw.trim().split(/\s+/);
      if (!first) return;
      const name = first.toLowerCase();
      const c = Object.hasOwn(table, name) ? table[name] : null;
      if (c && exact(name, args)) return c.run(args, ctx);
      // A bare project name opens it.
      const { names: bare, want } = parseOpen([first, ...args]);
      const p = bare.length ? findProject(bare) : null;
      if (p) return launch(p, ctx, want);
      return understand(raw);
    },
    // Tab completion: returns { value, options }.
    complete(value) {
      const parts = value.replace(/^\s+/, '').split(/\s+/);
      let pool;
      if (parts.length <= 1) pool = [...names.filter((n) => !table[n].hidden), ...projects.map((p) => p.cmd)];
      else pool = table[parts[0].toLowerCase()]?.args?.(parts) || [];
      const word = parts[parts.length - 1].toLowerCase();
      const hits = [...new Set(pool)].filter((o) => o.startsWith(word)).sort();
      if (!hits.length) return { value, options: [] };
      let common = hits[0];
      for (const hit of hits) while (!hit.startsWith(common)) common = common.slice(0, -1);
      const head = parts.slice(0, -1).join(' ');
      const done = hits.length === 1 ? `${hits[0]} ` : common;
      return { value: (head ? `${head} ` : '') + done, options: hits.length > 1 && common === word ? hits : [] };
    },
  };
}
