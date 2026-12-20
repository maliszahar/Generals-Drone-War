// Self-update helper for the desktop app (used by POST /api/self-update).
// Downloads a release zip from a trusted GitHub host, unpacks it and copies the
// game files over the current install. CommonJS so electron/main.cjs can use it.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const https = require('node:https');
const { spawn, execFile } = require('node:child_process');

const TRUSTED_HOSTS = new Set([
  'raw.githubusercontent.com',
  'github.com',
  'codeload.github.com',
  'objects.githubusercontent.com',
]);

function downloadWithNode(url, dest, redirectsLeft = 4) {
  return new Promise((resolve, reject) => {
    let parsed;
    try { parsed = new URL(url); } catch { reject(new Error('Некоректне посилання оновлення.')); return; }
    if (parsed.protocol !== 'https:' || !TRUSTED_HOSTS.has(parsed.hostname)) {
      reject(new Error('Недозволене джерело оновлення.')); return;
    }
    const req = https.get(parsed, { headers: { 'User-Agent': 'Generals-3D-RTS-Updater' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        if (redirectsLeft <= 0) { reject(new Error('Забагато перенаправлень під час оновлення.')); return; }
        const next = new URL(res.headers.location, parsed).href;
        resolve(downloadFile(next, dest, redirectsLeft - 1));
        return;
      }
      if (res.statusCode !== 200) { res.resume(); reject(new Error(`Завантаження оновлення: HTTP ${res.statusCode}`)); return; }
      const length = Number(res.headers['content-length'] || 0);
      if (length > 512 * 1024 * 1024) { res.resume(); reject(new Error('Архів оновлення завеликий.')); return; }
      const out = fs.createWriteStream(dest);
      let received = 0;
      res.on('data', chunk => {
        received += chunk.length;
        if (received > 512 * 1024 * 1024) { req.destroy(new Error('Архів оновлення завеликий.')); }
      });
      res.pipe(out);
      out.on('finish', () => out.close(resolve));
      out.on('error', reject);
      res.on('error', reject);
    });
    req.on('error', reject);
    req.setTimeout(60000, () => { req.destroy(new Error('Тайм-аут завантаження оновлення.')); });
  });
}

const TLS_ERRORS = new Set([
  'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED',
  'SELF_SIGNED_CERT_IN_CHAIN', 'DEPTH_ZERO_SELF_SIGNED_CERT',
]);

function downloadWithSystemCurl(url, dest) {
  return new Promise((resolve, reject) => {
    const curl = process.platform === 'win32' ? 'curl.exe' : 'curl';
    const args = [
      '--fail', '--silent', '--show-error', '--location', '--max-redirs', '4',
      '--max-time', '120', '--max-filesize', String(512 * 1024 * 1024),
      '--proto', '=https', '--proto-redir', '=https', '--output', dest, url,
    ];
    execFile(curl, args, { windowsHide: true, timeout: 125000 }, error => {
      if (error) { try { fs.rmSync(dest, { force: true }); } catch {} reject(error); return; }
      try {
        const size = fs.statSync(dest).size;
        if (size <= 0 || size > 512 * 1024 * 1024) throw new Error('Архів оновлення має некоректний розмір.');
        resolve();
      } catch (err) { try { fs.rmSync(dest, { force: true }); } catch {} reject(err); }
    });
  });
}

function downloadFile(url, dest, redirectsLeft = 4) {
  return downloadWithNode(url, dest, redirectsLeft).catch(error => {
    if (!TLS_ERRORS.has(error.code)) throw error;
    // If Node does not trust a locally installed antivirus/proxy certificate,
    // retry with the OS trust store (curl uses Schannel on Windows). TLS checks
    // remain enabled, and redirects are restricted to HTTPS.
    try { fs.rmSync(dest, { force: true }); } catch {}
    return downloadWithSystemCurl(url, dest);
  });
}

function isOfficialRepositoryUrl(parsed) {
  if (parsed.protocol !== 'https:') return false;
  const pathname = parsed.pathname;
  if (parsed.hostname === 'github.com') {
    return pathname === '/maliszahar/Generals-Drone-War/archive/refs/heads/main.zip';
  }
  if (parsed.hostname === 'codeload.github.com') {
    return pathname === '/maliszahar/Generals-Drone-War/zip/refs/heads/main';
  }
  if (parsed.hostname === 'raw.githubusercontent.com') {
    return /^\/maliszahar\/Generals-Drone-War\/main\//i.test(pathname);
  }
  return false;
}

function extractZip(zipPath, destDir) {
  return new Promise((resolve, reject) => {
    const win = process.platform === 'win32';
    const script = `Expand-Archive -LiteralPath '${zipPath.replace(/'/g, "''")}' -DestinationPath '${destDir.replace(/'/g, "''")}' -Force`;
    const child = win
      ? spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { stdio: 'ignore', windowsHide: true })
      : spawn('unzip', ['-o', '-q', zipPath, '-d', destDir], { stdio: 'ignore', windowsHide: true });
    child.on('error', reject);
    child.on('exit', code => (code === 0 ? resolve() : reject(new Error('Не вдалося розпакувати архів оновлення.'))));
  });
}

function findArchiveRoot(unpackedDir) {
  const entries = fs.readdirSync(unpackedDir).filter(name => name !== '__MACOSX');
  if (entries.length === 1 && fs.statSync(path.join(unpackedDir, entries[0])).isDirectory()) {
    return path.join(unpackedDir, entries[0]);
  }
  return unpackedDir;
}

// Unpack a release zip and mirror its files over `gameDir`.
// Skips node_modules so a running desktop runtime is never overwritten.
async function applyUpdateZip(zipPath, gameDir) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'generals-update-'));
  try {
    const unpacked = path.join(tmp, 'unpacked');
    fs.mkdirSync(unpacked);
    await extractZip(zipPath, unpacked);
    const root = findArchiveRoot(unpacked);
    if (!fs.existsSync(path.join(root, 'app', 'index.html'))) {
      throw new Error('Архів оновлення має неочікуваний вигляд.');
    }
    fs.cpSync(root, gameDir, {
      recursive: true,
      force: true,
      filter: src => !src.split(path.sep).includes('node_modules'),
    });
    return true;
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* best effort */ }
  }
}

// Download `url` (a release zip) and apply it over `gameDir`.
async function applyUpdateFromUrl(url, gameDir) {
  let parsed;
  try { parsed = new URL(url); } catch { throw new Error('Некоректне посилання оновлення.'); }
  if (parsed.protocol !== 'https:' || !TRUSTED_HOSTS.has(parsed.hostname) || !isOfficialRepositoryUrl(parsed)) {
    throw new Error('Оновлення дозволено лише з офіційного репозиторію Generals-Drone-War на GitHub.');
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'generals-update-'));
  try {
    const zipPath = path.join(tmp, 'update.zip');
    await downloadFile(parsed.href, zipPath);
    await applyUpdateZip(zipPath, gameDir);
    return true;
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* best effort */ }
  }
}

module.exports = { applyUpdateFromUrl, applyUpdateZip, TRUSTED_HOSTS, isOfficialRepositoryUrl };
