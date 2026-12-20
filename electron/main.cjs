const { app, BrowserWindow } = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const { spawn } = require('node:child_process');
const { getPortCandidates, savePort } = require('./server-port.cjs');

// The "Бій проти ботів" mode reuses the LAN lobby (host-authoritative battle
// relay on :8080) for the bot AI + simulation. Play-Windows.bat starts it for
// the Chrome path; here we also start it from the desktop .exe so the bot mode
// works even when the game is launched directly as an executable.
let lobbyProc = null;

function ensureLobbyServer() {
  const probe = net.connect(8080, '127.0.0.1');
  let settled = false;
  const finish = (alreadyUp) => {
    if (settled) return;
    settled = true;
    try { probe.destroy(); } catch {}
    if (alreadyUp) return; // someone else (e.g. Play-Windows.bat) already runs it
    const lobbyDir = path.join(__dirname, '..', 'LAN-Lobby');
    const exe = process.platform === 'win32' ? 'node.exe' : 'node';
    try {
      lobbyProc = spawn(exe, ['server.mjs'], { cwd: lobbyDir, stdio: 'ignore', windowsHide: true });
      lobbyProc.on('error', () => { lobbyProc = null; });
    } catch { lobbyProc = null; }
  };
  probe.once('connect', () => finish(true));
  probe.once('error', () => finish(false));
  probe.setTimeout(800);
  probe.once('timeout', () => finish(false));
}

function stopLobbyServer() {
  if (lobbyProc) { try { lobbyProc.kill(); } catch {} lobbyProc = null; }
}

const appDir = path.join(__dirname, '..', 'app');
const gameDir = path.join(__dirname, '..');
let selfUpdate;
try { ({ applyUpdateFromUrl: selfUpdate } = require('./updater.cjs')); } catch { selfUpdate = null; }
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

let server = null;

function startEmbeddedServer() {
  return new Promise((resolve, reject) => {
    server = http.createServer((req, res) => {
      let urlPath;
      try { urlPath = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname); }
      catch { res.writeHead(400); res.end('Bad request'); return; }
      // POST /api/self-update: download a release zip and replace the game files.
      if (req.method === 'POST' && urlPath === '/api/self-update') {
        let body = '';
        req.on('data', c => { body += c; if (body.length > 4096) req.destroy(); });
        req.on('end', async () => {
          if (!selfUpdate) {
            res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ ok: false, error: 'Self-update module missing.' }));
            return;
          }
          let url;
          try { url = JSON.parse(body || '{}').url; } catch { url = null; }
          if (typeof url !== 'string' || !url) {
            res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ ok: false, error: 'Missing update url.' }));
            return;
          }
          try {
            await selfUpdate(url, gameDir);
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ ok: true }));
            // Relaunch so the fresh files are loaded from disk.
            setTimeout(() => { try { app.relaunch(); } catch {} app.exit(0); }, 600);
          } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ ok: false, error: String((err && err.message) || err) }));
          }
        });
        return;
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return;
      }
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const full = path.resolve(appDir, rel);
      const relative = path.relative(appDir, full);
      if (path.isAbsolute(relative) || relative === '..' || relative.startsWith(`..${path.sep}`)) {
        res.writeHead(404); res.end('Not found'); return;
      }
      let real;
      try { real = fs.realpathSync(full); } catch { res.writeHead(404); res.end('Not found'); return; }
      const realRelative = path.relative(appDir, real);
      if (path.isAbsolute(realRelative) || realRelative === '..' || realRelative.startsWith(`..${path.sep}`) || !fs.statSync(real).isFile()) {
        res.writeHead(404); res.end('Not found'); return;
      }
      const ext = path.extname(real).toLowerCase();
      // No extra caching: every load fetches fresh assets (the bundle is also
      // versioned with ?rev= query strings) so a new build never serves stale files.
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      if (req.method === 'HEAD') return res.end();
      fs.createReadStream(real).on('error', () => { if (!res.headersSent) res.writeHead(500); res.destroy(); }).pipe(res);
    });
    let settled = false;
    let nextPortIndex = 0;
    let triedEphemeralPort = false;
    const candidates = getPortCandidates(app.getPath('userData'));
    server.on('error', error => {
      if (!settled && error.code === 'EADDRINUSE' && nextPortIndex < candidates.length) {
        server.listen(candidates[nextPortIndex++], '127.0.0.1');
        return;
      }
      if (!settled && error.code === 'EADDRINUSE' && !triedEphemeralPort) {
        triedEphemeralPort = true;
        server.listen(0, '127.0.0.1');
        return;
      }
      console.error('[embedded-server] server error:', error);
      if (!settled) { settled = true; reject(error); }
    });
    server.once('listening', () => {
      const port = server.address().port;
      try { savePort(app.getPath('userData'), port); }
      catch (error) { console.error('[embedded-server] could not persist local port:', error); }
      settled = true;
      resolve(port);
    });
    if (candidates.length) server.listen(candidates[nextPortIndex++], '127.0.0.1');
    else server.listen(0, '127.0.0.1');
  });
}

async function createWindow() {
  const port = await startEmbeddedServer();
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    title: 'Generals 3D RTS — Степовий Рубіж',
    autoHideMenuBar: true,
    backgroundColor: '#0d1316',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.setFullScreen(true);
  win.loadURL(`http://127.0.0.1:${port}/`);
  ensureLobbyServer();
}

process.on('uncaughtException', error => {
  console.error('[electron] fatal uncaught exception:', error);
  try { app.exit(1); } catch { process.exit(1); }
});
process.on('unhandledRejection', reason => {
  console.error('[electron] fatal unhandled rejection:', reason);
  try { app.exit(1); } catch { process.exit(1); }
});

app.whenReady().then(createWindow).catch(error => {
  console.error('[electron] failed to create game window:', error);
  app.exit(1);
});
app.on('window-all-closed', () => {
  if (server) server.close();
  stopLobbyServer();
  if (process.platform !== 'darwin') app.quit();
});
