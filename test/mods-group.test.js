import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { site, groups, projects, crew, contact, duo, shortUrl } from '../src/projects.js';
import { renderShell } from '../src/render.js';
import { launchUrl } from '../src/ask/actions.js';

const mods = projects.filter(p => p.group === 'mods');
const rmc = projects.find(p => p.cmd === 'rmc');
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
  assert.match(group.line, /no game files are hosted/i);
  assert.match(group.line, /your own copy of the game/);
  assert.deepEqual([...html.matchAll(/data-tab="(\w+)"/g)].map(m => m[1]), ['games', 'crew', 'sites', 'code', 'mods', 'contact']);
  assert.match(html, /id="tab-mods"[^>]*>[^]*?KH mods/);
  assert.match(readFileSync('index.html', 'utf8'), /<symbol id="i-mods"/);
  assert.ok(panel);
  assert.match(panel, /<h2 class="vh">Kingdom Hearts mods<\/h2>/);
  assert.match(panel, /class="carts carts--sites carts--mods"/);
  assert.match(panel, /no game files are hosted/);
  assert.deepEqual([...panel.matchAll(/<article class="item item--site" id="([\w-]+)"/g)].map(m => m[1]), mods.map(p => p.slug));
  for (const other of ['sites', 'code']) {
    const section = html.match(new RegExp(`<section class="panel panel--${other}"[^]*?</section>`))[0];
    for (const p of mods) assert.doesNotMatch(section, new RegExp(`id="${p.slug}"`));
  }
});

test('the seven mods, in order, each with a repository page as its main link', () => {
  assert.deepEqual(mods.map(p => [p.cmd, p.slug, p.url]), [
    ['rmc', 'roxas-may-cry', 'https://github.com/dexedrne/roxas-may-cry'],
    ['xion', 'xion-always-cries', 'https://github.com/dexedrne/roxas-may-cry#optional-hd-xion'],
    ['nmc', 'nmc-fixed', 'https://github.com/dexedrne/NMC-Fixed'],
    ['recomp', 'nmc-recomp', 'https://github.com/dexedrne/nmc-recomp'],
    ['kh2save', 'kh2fm-save-converter', 'https://github.com/dexedrne/kh2fm-save-converter'],
    ['flags', 'kh2-progress-flag-compiler', 'https://github.com/dexedrne/KH2-Progress-Flag-Compiler'],
    ['days', 'days-iphone', 'https://github.com/dexedrne/khdays-port/tree/ios'],
  ]);
  assert.match(rmc.kind + rmc.blurb, /1\.2\.3/);
  assert.match(rmc.blurb, /four difficulties: Beginner, Standard, Critical and Less Than Nothing/);
  assert.match(rmc.blurb, /optional HD Xion pack adds two more modes, Xion Knows Best and Xion Always Cries/);
  assert.match(projects.find(p => p.cmd === 'xion').kind, /optional pack/);
  assert.deepEqual(mods.map(p => shortUrl(p.url)).slice(-2), ['github.com/dexedrne/KH2-Progress-Flag-Compiler', 'github.com/dexedrne/khdays-port']);
  assert.match(rmc.blurb, /OpenKH mods manager/);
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

test('a mod links pages on GitHub only: never a file, an archive or a release download', () => {
  for (const p of mods) {
    for (const href of [p.url, ...p.links.map(l => l.href)]) {
      const u = new URL(href);
      assert.equal(u.protocol + u.host, 'https:github.com', href);
      assert.doesNotMatch(u.pathname, /\.(zip|7z|rar|iso|exe|ipa|dll|bin|png|pkg|hed|nds|tar|gz)$/i, href);
      assert.doesNotMatch(u.pathname, /\/(releases\/download|archive|raw|zipball|tarball)\//, href);
    }
  }
  const hrefs = [...panel.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  assert.ok(hrefs.length >= mods.length);
  for (const href of hrefs) assert.match(href, /^(https:\/\/github\.com\/[\w.-]+\/[\w.-]+([/#][\w./#-]*)?|#[\w-]+)$/, href);
  assert.doesNotMatch(panel, /\bdownload\b/);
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
  assert.match(text(), /mods\/[^]*rmc[^]*Roxas May Cry[^]*xion[^]*nmc[^]*recomp[^]*kh2save[^]*flags[^]*days[^]*358\/2 Days on iPhone/);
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
  assert.match(text(), /Roxas May Cry[^]*builder on github/);
  assert.ok(!shell.includes('play'));
  shell.length = 0;
  commands.run('cd mods');
  assert.deepEqual(shell, ['go mods']);
});
