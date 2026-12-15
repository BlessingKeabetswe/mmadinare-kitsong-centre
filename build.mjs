import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/postcss';
const require = createRequire(import.meta.url);
const pluginRequire = createRequire(require.resolve('@tailwindcss/postcss'));
const postcss = pluginRequire('postcss');
const directory = path.dirname(fileURLToPath(import.meta.url));
const from = path.join(directory, 'tailwind.input.css');
const to = path.join(directory, 'tailwind.css');
const result = await postcss([tailwindcss({ base: directory, optimize: true })])
 .process(await fs.readFile(from, 'utf8'), { from, to, map: false });
await fs.writeFile(to, result.css, 'utf8');
const script = await fs.readFile(path.join(directory, 'script.js'), 'utf8');
const favicon = Buffer.from(await fs.readFile(path.join(directory, 'favicon.svg'))).toString('base64');
for (const [source, output] of [
  ['index.html', 'Mmadinare_Kitsong_Homepage.html'],
  ['about.html', 'Mmadinare_Kitsong_About.html'],
  ['services.html', 'Mmadinare_Kitsong_Services.html'],
  ['contact.html', 'Mmadinare_Kitsong_Contact.html']
]) {
  let html = await fs.readFile(path.join(directory, source), 'utf8');
  html = html.replace('<link rel="stylesheet" href="tailwind.css">', () => `<style>${result.css}</style>`)
   .replace('<script src="script.js" defer></script>', '')
   .replace('</body>', () => `<script>${script}</script></body>`)
   .replace('href="favicon.svg"', () => `href="data:image/svg+xml;base64,${favicon}"`);
  await fs.writeFile(path.join(directory, output), html, 'utf8');
}
console.log(`Compiled Tailwind: ${Buffer.byteLength(result.css)} bytes. Standalone Home, About, Services and Contact pages generated.`);
