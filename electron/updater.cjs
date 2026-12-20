// Self-update helper for the desktop app (used by POST /api/self-update).
// Downloads a release zip from a trusted GitHub host, unpacks it and copies the
// game files over the current install. CommonJS so electron/main.cjs can use it.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const https = require('node:https');
const { spawn } = require('node:child_process');

const TRUSTED_HOSTS = new Set([
  'raw.githubusercontent.com',
  'github.com',
  'codeload.github.com',
  'objects.githubusercontent.com',
]);

function downloadFile(url, dest, redirectsLeft = 4) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Generals-3D-RTS-Updater' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirectsLeft > 0) {
        res.resume();
        resolve(downloadFile(new URL(res.headers.location, url).href, dest, redirectsLeft - 1));
        return;
      }
      if (res.statusCode !== 200) { res.resume(); reject(new Error(`Завантаження оновлення: HTTP ${res.statusCode}`)); return; }
      const out = fs.createWriteStream(dest);
      res.pipe(out);
      out.on('finish', () => out.close(resolve));
      out.on('error', reject);
    });
    req.on('error', reject);
    req.setTimeout(60000, () => { req.destroy(new Error('Тайм-аут завантаження оновлення.')); });
  });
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
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || !TRUSTED_HOSTS.has(parsed.hostname)) {
    throw new Error('Недозволене джерело оновлення.');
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

module.exports = { applyUpdateFromUrl, applyUpdateZip, TRUSTED_HOSTS };
