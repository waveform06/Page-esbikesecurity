// Production server for hosts that run `npm start`.
// Serves the static build in ./dist on $PORT. No dependencies.
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json',
};
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

async function isFile(p) { try { return (await stat(p)).isFile(); } catch { return false; } }
async function isDir(p) { try { return (await stat(p)).isDirectory(); } catch { return false; } }

function send(req, res, status, file, extra = {}) {
  const type = TYPES[extname(file).toLowerCase()] || 'application/octet-stream';
  const cache = file.includes(`${sep}_astro${sep}`) ? 'public, max-age=31536000, immutable'
    : type.startsWith('text/html') ? 'public, max-age=0, must-revalidate' : 'public, max-age=3600';
  stat(file).then((s) => {
    res.writeHead(status, { ...SECURITY, 'Content-Type': type, 'Content-Length': s.size, 'Cache-Control': cache, ...extra });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).on('error', () => res.destroy()).pipe(res);
  }, () => { res.writeHead(500); res.end(); });
}

async function notFound(req, res) {
  const page = join(ROOT, '404.html');
  if (await isFile(page)) return send(req, res, 404, page);
  res.writeHead(404, { ...SECURITY, 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Not found');
}

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...SECURITY, Allow: 'GET, HEAD' }); return res.end();
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  if (pathname.includes('\0')) { res.writeHead(400); return res.end(); }
  if (pathname === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }

  const target = normalize(join(ROOT, pathname));
  if (target !== ROOT && !target.startsWith(ROOT + sep)) return notFound(req, res); // no escaping dist

  if (pathname.endsWith('/')) {
    const index = join(target, 'index.html');
    return (await isFile(index)) ? send(req, res, 200, index) : notFound(req, res);
  }
  if (await isFile(target)) return send(req, res, 200, target);
  // The site uses trailing slashes: /about -> /about/
  if (await isDir(target) && await isFile(join(target, 'index.html'))) {
    const q = req.url.indexOf('?');
    res.writeHead(301, { ...SECURITY, Location: pathname + '/' + (q >= 0 ? req.url.slice(q) : '') });
    return res.end();
  }
  return notFound(req, res);
});

server.listen(PORT, HOST, () => console.log(`ebikesecurity.co.uk serving ${ROOT} on http://${HOST}:${PORT}`));
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => server.close(() => process.exit(0)));
