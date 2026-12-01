import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { site, groups, projects, crew, contact, duo, shortUrl } from '../src/projects.js';
import { renderShell } from '../src/render.js';
import { launchUrl } from '../src/ask/actions.js';

const mods = projects.filter(p => p.group === 'mods');
const rmc = projects.find(p => p.cmd === 'rmc');
const RMC_ZIP = 'https://rmc-download.dexedrne.workers.dev/roxasmaycry-1.3.0.zip';
const fmc = projects.find(p => p.cmd === 'fmc');
const FMC_PLAYTEST = 'https://vyvanse.beer/downloads/friends-may-cry-playtest.zip';
const FMC_ZIP = 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.5-openkh.zip';
const FMC_NATIVE_ZIP = 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.0-arena-pack.zip';
const FMC_SOURCE_ZIP = 'https://vyvanse.beer/downloads/friends-may-cry-v0.1.0-source.zip';
const html = renderShell({ site, groups, projects, crew, contact, duo });
const panel = html.match(/<section class="panel panel--mods"[^]*?<\/section>/)?.[0];
// a WebP's pixel size, from its VP8 (lossy) header
const sizeOf = (file) => {
  const b = readFileSync(file);
  assert.equal(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 16), 'RIFFWEBPVP8 ', file);
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
};

test('KH mods is its own group and tab, between Code and Contact, laid out like a site', () => {
  assert.deepEqual(groups.map(g => g.id), ['games', 'sites', 'code', 'mods']);
  const group = groups.find(g => g.id === 'mods');
  assert.equal(group.title, 'Kingdom Hearts mods');
  assert.match(group.line, /free/i);
  assert.match(group.line, /Roxas May Cry is a ready-to-install zip/);
  assert.match(group.line, /your own copy of the game/);
  assert.deepEqual([...html.matchAll(/data-tab="(\w+)"/g)].map(m => m[1]), ['games', 'crew', 'sites', 'code', 'mods', 'contact']);
  assert.match(html, /id="tab-mods"[^>]*>[^]*?KH mods/);
  assert.match(readFileSync('index.html', 'utf8'), /<symbol id="i-mods"/);
  assert.ok(panel);
  assert.match(panel, /<h2 class="vh">Kingdom Hearts mods<\/h2>/);
  assert.match(panel, /class="carts carts--sites carts--mods"/);
  assert.match(panel, /roxas may cry is a ready-to-install zip/);
  assert.doesNotMatch(html, /no game files are hosted/i);
  assert.deepEqual([...panel.matchAll(/<article class="item item--site" id="([\w-]+)"/g)].map(m => m[1]), mods.map(p => p.slug));
  for (const other of ['sites', 'code']) {
    const section = html.match(new RegExp(`<section class="panel panel--${other}"[^]*?</section>`))[0];
    for (const p of mods) assert.doesNotMatch(section, new RegExp(`id="${p.slug}"`));
  }
});

test('the KH mods have their download or repository page as their main link', () => {
  assert.deepEqual(mods.map(p => [p.cmd, p.slug, p.url]), [
    ['rmc', 'roxas-may-cry', RMC_ZIP],
    ['fmc', 'friends-may-cry', FMC_ZIP],
    ['nmc', 'nmc-fixed', 'https://github.com/dexedrne/NMC-Fixed'],
    ['recomp', 'nmc-recomp', 'https://github.com/dexedrne/nmc-recomp'],
    ['kh2save', 'kh2fm-save-converter', 'https://github.com/dexedrne/kh2fm-save-converter'],
    ['flags', 'kh2-progress-flag-compiler', 'https://github.com/dexedrne/KH2-Progress-Flag-Compiler'],
    ['days', 'days-iphone', 'https://github.com/dexedrne/khdays-port/tree/ios'],
  ]);
  assert.match(rmc.kind + rmc.blurb, /1\.3\.0/);
  assert.match(rmc.blurb, /Critical and Less Than Nothing/);
  assert.match(rmc.blurb, /as Roxas or unhooded KH3 Xion/);
  assert.ok(!projects.some(p => p.cmd === 'xion' || p.slug === 'xion-always-cries'), 'no separate Xion card');
  assert.deepEqual(rmc.links, [
    { label: 'Download 1.3.0 (544 MiB)', href: RMC_ZIP },
    { label: 'Install steps on GitHub', href: 'https://github.com/dexedrne/roxas-may-cry#download' },
    { label: 'OpenKH on GitHub', href: 'https://github.com/OpenKH/OpenKh' },
  ]);
  assert.match(rmc.blurb, /Import the ZIP in the OpenKH Mods Manager, select KH2 PC, enable Roxas May Cry, then build and launch with Panacea/);
  assert.match(rmc.blurb, /Steam KH 1\.5\+2\.5 collection/);
  assert.match(rmc.blurb, /Title art and logos by dexedrne/);
  assert.match(rmc.blurb, /Both looks use Roxas’s moveset/);
  for (const key of ['name', 'kind', 'kindPhone', 'boot', 'blurb']) {
    assert.doesNotMatch(rmc[key], /Nobody May Cry|Xion Always Cries/, key);
    assert.doesNotMatch(rmc[key], /\b(drew|draws|drawn|painted|paints)\b/i, key);
  }
  assert.equal(projects.find(p => p.cmd === 'recomp').name, 'KH2 iOS Port (mod friendly)');
  assert.deepEqual(mods.map(p => shortUrl(p.url)).slice(-2), ['github.com/dexedrne/KH2-Progress-Flag-Compiler', 'github.com/dexedrne/khdays-port']);
  assert.match(rmc.blurb, /OpenKH Mods Manager/);
  assert.match(projects.find(p => p.cmd === 'days').kind, /work in progress/);
  assert.match(projects.find(p => p.cmd === 'recomp').kind, /iPhone, macOS, Linux/);
  for (const p of mods) {
    assert.equal(p.frame, false, p.cmd);
    assert.equal(p.links[0].href, p.url, p.cmd);
    for (const key of ['kind', 'kindPhone', 'boot', 'blurb', 'accent']) assert.ok(p[key], `${p.cmd} ${key}`);
    assert.ok(p.boot.length <= 20, `${p.cmd} boot is short`);
    assert.match(panel, new RegExp(`<article class="item item--site" id="${p.slug}"`));
  }
});

test('mod cards use GitHub pages and their named release archives', () => {
  for (const p of mods) {
    for (const href of [p.url, ...p.links.map(l => l.href)]) {
      if (p === rmc && href === RMC_ZIP) continue;
      if (p === fmc && [FMC_ZIP, FMC_PLAYTEST, FMC_NATIVE_ZIP, FMC_SOURCE_ZIP].includes(href)) continue;
      const u = new URL(href);
      assert.equal(u.protocol + u.host, 'https:github.com', href);
      assert.doesNotMatch(u.pathname, /\.(zip|7z|rar|iso|exe|ipa|dll|bin|png|pkg|hed|nds|tar|gz)$/i, href);
      assert.doesNotMatch(u.pathname, /\/(releases\/download|archive|raw|zipball|tarball)\//, href);
    }
  }
  // Each archive belongs to its own card.
  const zip = new URL(RMC_ZIP);
  assert.equal(zip.protocol + zip.host, 'https:rmc-download.dexedrne.workers.dev');
  assert.equal(rmc.url, RMC_ZIP);
  assert.equal(rmc.links[0].href, RMC_ZIP);
  for (const p of mods) if (p !== rmc) assert.ok(![p.url, ...p.links.map(l => l.href)].some(h => new URL(h).host === zip.host), p.cmd);
  const hrefs = [...panel.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  assert.ok(hrefs.length >= mods.length);
  for (const href of hrefs) {
    if ([RMC_ZIP, FMC_ZIP, FMC_PLAYTEST, FMC_NATIVE_ZIP, FMC_SOURCE_ZIP].includes(href)) continue;
    assert.match(href, /^(https:\/\/github\.com\/[\w.-]+\/[\w.-]+([/#][\w./#-]*)?|#[\w-]+)$/, href);
  }
  assert.ok(hrefs.includes(RMC_ZIP));
  assert.ok(hrefs.includes(FMC_ZIP));
  assert.ok(hrefs.includes(FMC_PLAYTEST));
  assert.ok(hrefs.includes(FMC_NATIVE_ZIP));
  assert.ok(hrefs.includes(FMC_SOURCE_ZIP));
  assert.ok(existsSync(`public${new URL(FMC_SOURCE_ZIP).pathname}`));
  const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const playtest = redirects.find(r => r.source === new URL(FMC_PLAYTEST).pathname);
  assert.ok(playtest && !playtest.permanent);
  assert.match(playtest.destination, /^https:\/\/github\.com\/dexedrne\/friends-may-cry\/releases\/download\/(v\d+\.\d+\.\d+-preview\.\d+)\/friends-may-cry-\1-openkh\.zip$/);
  for (const fmcZip of [FMC_ZIP, FMC_NATIVE_ZIP]) {
    assert.ok(redirects.some(redirect =>
      redirect.source === new URL(fmcZip).pathname &&
      redirect.destination === `https://${zip.host}/${redirect.source.split("/").at(-1)}`));
  }
  assert.match(fmc.blurb, /OpenKH preview for Steam KH2 Final Mix/);
  const cardOf = slug => panel.match(new RegExp(`<article class="item item--site" id="${slug}"[^]*?</article>`))?.[0];
  assert.match(cardOf(rmc.slug), /\bDownload\b/);
  assert.match(cardOf(fmc.slug), /Download OpenKH 0\.1\.5/);
  assert.match(cardOf(fmc.slug), /Download source ZIP/);
  let rest = panel;
  for (const p of mods) {
    const card = cardOf(p.slug);
    assert.ok(card, p.slug);
    if (p !== rmc && p !== fmc) assert.doesNotMatch(card, /\bdownload\b/i, p.cmd);
    rest = rest.replace(card, '');
  }
  assert.doesNotMatch(rest, /\bdownload\b/i);
  for (const p of mods) if (p !== rmc) for (const key of ['kind', 'kindPhone', 'boot', 'blurb']) assert.doesNotMatch(p[key], /\bdownload\b/i, `${p.cmd} ${key}`);
});

test('mod names in the terminal are unique and collide with nothing', () => {
  const names = projects.flatMap(p => [p.cmd, ...(p.aliases || [])]);
  assert.equal(new Set(names).size, names.length, 'a cmd or alias is used twice');
  const slugs = [...projects.map(p => p.slug), ...crew.members.map(m => m.slug), ...crew.assets.packs.map(p => p.slug)];
  assert.equal(new Set(slugs).size, slugs.length, 'a slug is used twice');
  const taken = new Set(['games', 'crew', 'sites', 'code', 'mods', 'contact', 'assets', 'tip', 'play',
    ...site.links.map(l => l.cmd), ...crew.members.map(m => m.num), ...crew.assets.packs.map(p => p.id)]);
  for (const p of mods) for (const n of [p.cmd, ...p.aliases, p.slug]) {
    assert.ok(!taken.has(n), n);
    assert.match(n, /^[a-z0-9-]+$/, n);
  }
});

test('mod card art is cut from the paintings at the sizes TXRA uses', () => {
  for (const p of mods) {
    assert.deepEqual([p.image.src, p.phoneImage, p.thumb], [`/img/art/${p.slug}.webp`, `/img/${p.slug}-phone.webp`, `/img/thumb/${p.slug}.webp`]);
    for (const src of [p.image.src, p.thumb, p.phoneImage]) assert.ok(existsSync(`public${src}`), src);
    assert.deepEqual([p.image.width, p.image.height], [1600, 840]);
    assert.deepEqual(sizeOf(`public${p.image.src}`), [1600, 840]);
    assert.deepEqual(sizeOf(`public${p.phoneImage}`), [800, 760]);
    assert.deepEqual(sizeOf(`public${p.thumb}`), [480, 320]);
    assert.ok(readFileSync(`public${p.image.src}`).length < 230_000, `${p.image.src} is small enough to load fast`);
    assert.match(p.image.alt, /^A painting/, p.cmd);
    assert.doesNotMatch(p.image.alt, /screenshot|in-game|gameplay/i);
  }
  assert.equal(new Set(mods.map(p => p.image.src)).size, mods.length);
});

test('a mod’s repository opens as itself on a phone, without the games’ device flag', () => {
  const phone = { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X)' };
  for (const p of mods) assert.equal(launchUrl(p, undefined, phone), p.url);
});

// Only the terminal's DOM boundary is stubbed; command parsing and output stay real (as in code-group.test.js).
class Element {
  children = [];
  attributes = {};
  className = '';
  constructor(tag = '') { this.tag = tag; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  append(...kids) { this.children.push(...kids); }
  addEventListener() {}
  get textContent() { return this.children.map(c => c instanceof Element ? c.textContent : c).join(''); }
}
globalThis.Node = Element;
globalThis.matchMedia = () => ({ matches: false });
globalThis.document = { createElement: tag => new Element(tag), createTextNode: text => text };
const opened = [];
globalThis.window = { open: url => (opened.push(url), {}) };
const { createCommands } = await import('../src/os/commands.js');
const nodes = el => el instanceof Element ? [el, ...el.children.flatMap(nodes)] : [];

test('the terminal lists, describes, opens and goes to KH mods', () => {
  const output = [], shell = [];
  const commands = createCommands({ site, groups, projects, crew, contact,
    term: { print: el => output.push(el) },
    shell: { reveal: slug => shell.push(`reveal ${slug}`), go: tab => shell.push(`go ${tab}`), canPlay: () => true, play: () => shell.push('play') }, close() {} });
  const text = () => output.map(el => el.textContent).join(' ');
  commands.run('ls mods');
  assert.match(text(), /mods\/[^]*rmc[^]*Roxas May Cry[^]*nmc[^]*recomp[^]*KH2 iOS Port \(mod friendly\)[^]*kh2save[^]*flags[^]*days[^]*358\/2 Days on iPhone/);
  assert.doesNotMatch(text(), /Xion Always Cries|Nobody May Cry: Recompiled/);
  assert.doesNotMatch(text(), /txra/);
  for (const p of mods) {
    output.length = 0;
    commands.run(`info ${p.cmd}`);
    assert.ok(text().includes(p.name) && text().includes(p.blurb), p.cmd);
    assert.deepEqual(output.flatMap(nodes).filter(el => el.tag === 'a').map(a => a.attributes.href), p.links.map(l => l.href));
    assert.match(text(), new RegExp(`open ${p.cmd}\\s+opens in a new tab`));
    for (const alias of p.aliases) {
      opened.length = 0;
      commands.run(`open ${alias}`);
      assert.deepEqual(opened, [p.url], alias);
    }
  }
  output.length = 0;
  commands.run('info roxas may cry');
  assert.match(text(), /Roxas May Cry[^]*download 1\.3\.0 \(544 mib\)[^]*install steps on github/);
  assert.ok(!shell.includes('play'));
  shell.length = 0;
  commands.run('cd mods');
  assert.deepEqual(shell, ['go mods']);
});
