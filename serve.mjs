import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));
const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/about.html', ['about.html', 'text/html; charset=utf-8']],
  ['/services.html', ['services.html', 'text/html; charset=utf-8']],
  ['/contact.html', ['contact.html', 'text/html; charset=utf-8']],
  ['/Mmadinare_Kitsong_Homepage.html', ['Mmadinare_Kitsong_Homepage.html', 'text/html; charset=utf-8']],
  ['/Mmadinare_Kitsong_About.html', ['Mmadinare_Kitsong_About.html', 'text/html; charset=utf-8']],
  ['/Mmadinare_Kitsong_Services.html', ['Mmadinare_Kitsong_Services.html', 'text/html; charset=utf-8']],
  ['/Mmadinare_Kitsong_Contact.html', ['Mmadinare_Kitsong_Contact.html', 'text/html; charset=utf-8']],
  ['/tailwind.css', ['tailwind.css', 'text/css; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']],
  ['/photos/centre-exterior.jpg', ['photos/centre-exterior.jpg', 'image/jpeg']],
  ['/photos/centre-workspace.jpg', ['photos/centre-workspace.jpg', 'image/jpeg']],
  ['/photos/centre-team.jpg', ['photos/centre-team.jpg', 'image/jpeg']],
  ['/photos/services-counter.jpg', ['photos/services-counter.jpg', 'image/jpeg']],
  ['/photos/services-print-work.jpg', ['photos/services-print-work.jpg', 'image/jpeg']],
  ['/photos/services-digital-workspace.jpg', ['photos/services-digital-workspace.jpg', 'image/jpeg']],
  ['/photos/contact-entrance.jpg', ['photos/contact-entrance.jpg', 'image/jpeg']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']]
]);
http.createServer(async (request, response) => {
  try {
    const asset = assets.get(new URL(request.url, 'http://127.0.0.1').pathname);
    if (!asset) { response.writeHead(404).end('Not found'); return; }
    const data = await fs.readFile(path.join(directory, asset[0]));
    response.writeHead(200, { 'Content-Type': asset[1], 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch (error) {
    if (error.code === 'ENOENT') { response.writeHead(404).end('Not found'); return; }
    response.writeHead(500).end('Could not load this file.');
  }
}).listen(4187, '127.0.0.1', () => console.log('Kitsong preview: http://127.0.0.1:4187/'));
