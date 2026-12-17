const { app, BrowserWindow } = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const { spawn } = require('node:child_process');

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
  return new Promise((resolve) => {
    server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const full = path.join(appDir, rel);
      if (!full.startsWith(appDir) || !fs.existsSync(full)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(full).toLowerCase();
      // No extra caching: every load fetches fresh assets (the bundle is also
      // versioned with ?rev= query strings) so a new build never serves stale files.
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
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

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (server) server.close();
  stopLobbyServer();
  if (process.platform !== 'darwin') app.quit();
});
