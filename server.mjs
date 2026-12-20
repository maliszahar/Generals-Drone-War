import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'app');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.webmanifest': 'application/manifest+json',
};

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const proto = url.startsWith('https:') ? https : http;
    const file = fs.createWriteStream(dest);
    const onError = (err) => { try { file.close(); fs.unlink(dest, () => {}); } catch {} reject(err); };
    const req = proto.get(url, (res) => {
      if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        try { file.close(); fs.unlink(dest, () => {}); } catch {}
        const next = new URL(res.headers.location, url).href;
        return downloadFile(next, dest).then(resolve, reject);
      }
      if (!res.statusCode || res.statusCode !== 200) { onError(new Error('download failed: ' + res.statusCode)); return; }
      res.pipe(file);
      file.on('finish', () => file.close(() => resolve()));
    });
    req.on('error', onError);
  });
}

function extractZip(zipPath, destDir) {
  // Best-effort Windows self-update via built-in Expand-Archive (no extra deps).
  return new Promise((resolve, reject) => {
    const ps = `Expand-Archive -Path '${zipPath.replace(/'/g, "''")}' -DestinationPath '${destDir.replace(/'/g, "''")}' -Force`;
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', ps], { windowsHide: true }, (err, _, stderr) => {
      if (err) return reject(new Error(stderr || err.message));
      resolve();
    });
  });
}

function selfUpdate(platform, url) {
  return new Promise(async (resolve, reject) => {
    if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return reject(new Error('invalid url'));
    const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'generals-upd-'));
    const tmpExtract = path.join(tmpRoot, 'extract');
    const zipPath = path.join(tmpRoot, 'update.zip');
    try {
      await downloadFile(url, zipPath);
      fs.mkdirSync(tmpExtract, { recursive: true });
      await extractZip(zipPath, tmpExtract);
      const entries = fs.readdirSync(tmpExtract);
      if (!entries.length) throw new Error('empty archive');
      const srcRoot = path.join(tmpExtract, entries[0]); // e.g. .../extract/Generals-3D-RTS-Windows
      const gameRoot = path.dirname(dir);                // .../Generals-3D-RTS-Windows
      fs.cpSync(srcRoot, gameRoot, { recursive: true }); // overlay (overwrites existing files)
      resolve();
    } finally {
      try { fs.rmSync(tmpRoot, { recursive: true, force: true }); } catch {}
    }
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'POST' && urlPath === '/api/self-update') {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
    req.on('end', () => {
      (async () => {
        try {
          const { platform, url } = JSON.parse(body || '{}');
          await selfUpdate(platform, url);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true }));
        } catch (e) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: String(e && e.message || e) }));
        }
      })();
    });
    return;
  }

  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const full = path.join(dir, rel);
  if (!full.startsWith(dir) || !fs.existsSync(full)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(full).pipe(res);
});

server.listen(48512, '127.0.0.1', () => {
  console.log('Generals 3D RTS running at http://127.0.0.1:48512');
});
