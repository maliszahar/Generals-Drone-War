import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { applyUpdateFromUrl } = require('./electron/updater.cjs');
const gameRoot = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.join(gameRoot, 'app');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.webmanifest': 'application/manifest+json',
};
const MAX_UPDATE_BODY = 4096;

function isInside(root, candidate) {
  const relative = path.relative(root, candidate);
  return relative === '' || (!path.isAbsolute(relative) && relative !== '..' && !relative.startsWith(`..${path.sep}`));
}

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
}

async function readJsonBody(req, maxBytes) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw Object.assign(new Error('Request body too large.'), { statusCode: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); }
  catch { throw Object.assign(new Error('Invalid JSON body.'), { statusCode: 400 }); }
}

const server = http.createServer(async (req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname); }
  catch { res.writeHead(400); res.end('Bad request'); return; }

  if (req.method === 'POST' && pathname === '/api/self-update') {
    try {
      const body = await readJsonBody(req, MAX_UPDATE_BODY);
      if (typeof body.url !== 'string') return sendJson(res, 400, { ok: false, error: 'Missing update URL.' });
      await applyUpdateFromUrl(body.url, gameRoot);
      return sendJson(res, 200, { ok: true });
    } catch (error) {
      const status = error.statusCode || 400;
      return sendJson(res, status, { ok: false, error: String(error.message || error) });
    }
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return;
  }
  const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const full = path.resolve(appRoot, rel);
  if (!isInside(appRoot, full)) { res.writeHead(404); res.end('Not found'); return; }

  let real;
  try { real = await fs.promises.realpath(full); }
  catch { res.writeHead(404); res.end('Not found'); return; }
  if (!isInside(appRoot, real)) { res.writeHead(404); res.end('Not found'); return; }
  let stat;
  try { stat = await fs.promises.stat(real); }
  catch { res.writeHead(404); res.end('Not found'); return; }
  if (!stat.isFile()) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, {
    'Content-Type': mime[path.extname(real).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-store',
    'Content-Length': stat.size,
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(real).on('error', () => { if (!res.headersSent) res.writeHead(500); res.destroy(); }).pipe(res);
});

server.on('error', error => console.error('[game-server] server error:', error));
process.on('uncaughtException', error => {
  console.error('[game-server] fatal uncaught exception:', error);
  process.exit(1);
});
process.on('unhandledRejection', reason => {
  console.error('[game-server] fatal unhandled rejection:', reason);
  process.exit(1);
});
server.listen(48512, '127.0.0.1', () => {
  console.log('Generals 3D RTS running at http://127.0.0.1:48512');
});
