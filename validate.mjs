import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const directory = path.dirname(fileURLToPath(import.meta.url));
const names = (await fs.readdir(directory)).filter(name => name.endsWith('.html'));
const script = await fs.readFile(path.join(directory, 'script.js'), 'utf8');
new vm.Script(script);
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
const pages = new Map();
for (const name of names) {
  const raw = await fs.readFile(path.join(directory, name), 'utf8');
  const html = raw.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs: ${name}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Expected one main heading: ${name}`);
  if (name.startsWith('Mmadinare_')) assert(raw.includes(`<script>${script}</script>`), `Stale preview script: ${name}`);
  else assert(raw.includes('<script src="script.js" defer></script>'), `Missing shared script: ${name}`);
  pages.set(name, { html, ids: new Set(ids) });
}

let references = 0;
let buttons = 0;
let enquiries = 0;
for (const [name, page] of pages) {
  for (const [, attribute, value] of page.html.matchAll(/\b(href|src)="([^"]*)"/g)) {
    const reference = decode(value);
    assert(reference && reference !== '#', `Empty link or asset: ${name}`);
    if (reference.startsWith('data:')) continue;
    const url = new URL(reference, `https://local.test/${name}`);
    if (['mailto:', 'tel:'].includes(url.protocol)) {
      assert(url.pathname.length > 0, `Empty contact action: ${name}`);
      continue;
    }
    assert(['http:', 'https:'].includes(url.protocol), `Unexpected protocol: ${reference}`);
    if (url.origin !== 'https://local.test') continue;
    const target = decodeURIComponent(url.pathname.slice(1));
    assert(!path.isAbsolute(target) && !target.split('/').includes('..'), `Unsafe asset path: ${reference}`);
    await fs.access(path.join(directory, target));
    if (url.hash && target.endsWith('.html')) assert(pages.get(target)?.ids.has(url.hash.slice(1)), `Missing anchor: ${name} -> ${reference}`);
    if (url.searchParams.has('service')) {
      const options = [...pages.get(target).html.matchAll(/<option(?:[^>]*)>([^<]+)<\/option>/g)].map(match => decode(match[1]));
      assert(options.includes(url.searchParams.get('service')), `Unknown service: ${reference}`);
      enquiries++;
    }
    if (url.searchParams.has('category')) assert(pages.get(target).html.includes(`data-filter="${url.searchParams.get('category')}"`), `Unknown category: ${reference}`);
    references++;
  }
  for (const [, controls] of page.html.matchAll(/\b(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)) {
    for (const id of controls.split(/\s+/)) assert(page.ids.has(id), `Missing labelled/control target ${id}: ${name}`);
  }
  for (const [, attributes] of page.html.matchAll(/<button\b([^>]*)>/g)) {
    const known = /\bid="(?:motion-toggle|menu-toggle|copy-enquiry|download-enquiry)"/.test(attributes)
      || /\bdata-(?:filter|scene|enquiry-submit)(?:=|\s|$)/.test(attributes);
    assert(known, `Unaccounted-for button: ${name}: ${attributes}`);
    assert(/\btype="button"/.test(attributes), `Unexpected native submission: ${name}`);
    buttons++;
  }
  for (const [, attributes] of page.html.matchAll(/<a\b([^>]*)>/g)) {
    if (attributes.includes('target="_blank"')) assert(attributes.includes('noopener'), `Missing new-tab protection: ${name}`);
  }
}
assert.equal(names.length, 8, 'Expected four source pages and four self-contained previews');
assert.equal(enquiries, 14, 'Expected seven service-enquiry links in both Services versions');
console.log(`PASS: ${names.length} HTML pages, ${references} local references, ${buttons} mapped buttons and ${enquiries} service-enquiry links.`);
console.log('All anchors, assets, labels and category destinations resolve. Preview scripts match the shared source.');
