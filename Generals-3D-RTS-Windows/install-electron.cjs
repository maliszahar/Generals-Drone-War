#!/usr/bin/env node
// Generals 3D RTS — стійкий завантажувач Electron-рантайму (запасний шлях).
// Пробує кілька джерел із повторами та відновленням завантаження, розпаковує у
// node_modules/electron/dist і створює path.txt так само, як офіційний install.js.
// Кожне завантаження звіряється з SHA-256 із checksums.json офіційного пакета
// electron (той самий захист, що й в офіційного install.js).
'use strict';

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

// Щоб український текст виводився коректно у консолі Windows.
try {
  if (process.platform === 'win32') execFileSync('chcp', ['65001'], { stdio: 'ignore' });
} catch (_) { /* не критично */ }

const ROOT = __dirname;
const ELECTRON_DIR = path.join(ROOT, 'node_modules', 'electron');
const CACHE_DIR = path.join(ROOT, 'electron-runtime-cache');

function fail(lines) {
  for (const l of [].concat(lines)) console.error(l);
  console.error('');
  console.error('Поради:');
  console.error('  - Перевірте інтернет-з’єднання та запустіть Play-Windows.bat ще раз');
  console.error('    (завантаження продовжиться з місця зупинки).');
  console.error('  - Якщо антивірус видалив файли — додайте цю папку до винятків');
  console.error('    і запустіть Play-Windows.bat знову.');
  console.error('  - Якщо помилка повторюється — зробіть фото вікна та надішліть його.');
  process.exit(1);
}

// --- версія Electron зі встановленого npm-пакета ---
let electronPkg;
try {
  electronPkg = JSON.parse(fs.readFileSync(path.join(ELECTRON_DIR, 'package.json'), 'utf8'));
} catch (_) {
  fail([
    'Не знайдено node_modules/electron — спершу потрібен npm install.',
    'Запустіть Play-Windows.bat: він сам встановить залежності.',
  ]);
}
const VER = electronPkg.version;
const platform = process.env.npm_config_platform || process.platform;
const arch = process.env.npm_config_arch || process.arch;
const exeName = platform === 'win32' ? 'electron.exe' : 'electron';
const ZIP_NAME = `electron-v${VER}-${platform}-${arch}.zip`;

// Очікуваний SHA-256 з офіційного checksums.json (якщо є).
let expectedSha = null;
try {
  const sums = JSON.parse(fs.readFileSync(path.join(ELECTRON_DIR, 'checksums.json'), 'utf8'));
  if (sums && typeof sums[ZIP_NAME] === 'string') expectedSha = sums[ZIP_NAME].toLowerCase();
} catch (_) {}

function isInstalled() {
  try {
    const v = fs.readFileSync(path.join(ELECTRON_DIR, 'dist', 'version'), 'utf8').replace(/^v/, '');
    const p = fs.readFileSync(path.join(ELECTRON_DIR, 'path.txt'), 'utf8');
    return v === VER && p === exeName && fs.existsSync(path.join(ELECTRON_DIR, 'dist', exeName));
  } catch (_) {
    return false;
  }
}

if (isInstalled()) {
  console.log(`Electron runtime ${VER} вже встановлено.`);
  process.exit(0);
}

// --- джерела завантаження (офіційне + дзеркала) ---
const sources = [];
if (process.env.ELECTRON_MIRROR) {
  sources.push(process.env.ELECTRON_MIRROR.replace(/\/?$/, '/') + `v${VER}/${ZIP_NAME}`);
}
sources.push(
  `https://github.com/electron/electron/releases/download/v${VER}/${ZIP_NAME}`,
  `https://npmmirror.com/mirrors/electron/v${VER}/${ZIP_NAME}`,
  `https://registry.npmmirror.com/-/binary/electron/v${VER}/${ZIP_NAME}`
);
const uniqueSources = [...new Set(sources)];

fs.mkdirSync(CACHE_DIR, { recursive: true });
const zipPath = path.join(CACHE_DIR, ZIP_NAME);

function httpGet(url, headers, insecure, redirects = 6) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    const opts = { headers };
    if (insecure && mod === https) opts.rejectUnauthorized = false;
    const req = mod.get(url, opts, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
        res.resume();
        if (redirects <= 0) return reject(new Error('забагато перенаправлень'));
        const next = new URL(res.headers.location, url).toString();
        return resolve(httpGet(next, headers, insecure, redirects - 1));
      }
      resolve(res);
    });
    req.on('error', reject);
    req.setTimeout(30000, () => req.destroy(new Error('тайм-аут з’єднання (30 с без даних)')));
  });
}

function sha256File(file) {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash('sha256');
    const s = fs.createReadStream(file);
    s.on('data', (c) => h.update(c));
    s.on('error', reject);
    s.on('end', () => resolve(h.digest('hex')));
  });
}

function downloadOnce(url, insecure) {
  return new Promise(async (resolve, reject) => {
    try {
      let have = 0;
      try { have = fs.statSync(zipPath).size; } catch (_) {}
      const headers = { 'User-Agent': 'Generals-3D-RTS-Installer', Accept: '*/*' };
      if (have > 0) headers.Range = `bytes=${have}-`;
      const res = await httpGet(url, headers, insecure);
      if (res.statusCode === 416) {
        // Частковий файл завершено або пошкоджено — починаємо спочатку.
        res.resume();
        try { fs.unlinkSync(zipPath); } catch (_) {}
        return reject(new Error('діапазон недоступний (416) — повтор'));
      }
      if (res.statusCode !== 200 && res.statusCode !== 206) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      const append = res.statusCode === 206 && have > 0;
      const out = fs.createWriteStream(zipPath, { flags: append ? 'a' : 'w' });
      let total = append ? have : 0;
      let lastLog = total;
      res.on('data', (chunk) => {
        total += chunk.length;
        if (total - lastLog >= 20 * 1024 * 1024) {
          lastLog = total;
          console.log(`  … завантажено ${(total / 1048576).toFixed(0)} МБ`);
        }
      });
      res.on('error', (e) => { out.destroy(); reject(e); });
      out.on('error', (e) => { res.destroy(); reject(e); });
      out.on('finish', () => {
        out.close(async () => {
          try {
            const size = fs.statSync(zipPath).size;
            if (expectedSha) {
              const got = await sha256File(zipPath);
              if (got !== expectedSha) {
                try { fs.unlinkSync(zipPath); } catch (_) {}
                return reject(new Error('SHA-256 не збігся — файл видалено, повтор'));
              }
              console.log(`  Завершено: ${(size / 1048576).toFixed(1)} МБ, SHA-256 підтверджено`);
            } else {
              console.log(`  Завершено: ${(size / 1048576).toFixed(1)} МБ`);
            }
            resolve(size);
          } catch (e) {
            reject(e);
          }
        });
      });
      res.pipe(out);
    } catch (e) {
      reject(e);
    }
  });
}

function extractZip(zip, dest) {
  if (process.platform === 'win32') {
    const q = (s) => s.replace(/'/g, "''");
    const ps = `Expand-Archive -LiteralPath '${q(zip)}' -DestinationPath '${q(dest)}' -Force`;
    execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', ps], { stdio: 'inherit' });
  } else {
    execFileSync('unzip', ['-o', '-q', zip, '-d', dest], { stdio: 'inherit' });
  }
}

(async () => {
  console.log(`Встановлення Electron runtime ${VER} (${platform}-${arch})…`);
  if (expectedSha) console.log('SHA-256 для перевірки: ' + expectedSha.slice(0, 16) + '…');

  // Фаза 1: звичайне HTTPS-з’єднання. Фаза 2 (лише якщо є контрольна сума):
  // обхід TLS-перехоплення (антивірус/проксі) з обов’язковою перевіркою SHA-256.
  const phases = expectedSha ? [[false, 'HTTPS'], [true, 'HTTPS (обхід TLS-перехоплення, з перевіркою SHA-256)']] : [[false, 'HTTPS']];
  let downloaded = false;
  for (const [insecure, label] of phases) {
    if (downloaded) break;
    for (const url of uniqueSources) {
      for (let attempt = 1; attempt <= 3 && !downloaded; attempt++) {
        console.log(`[${label}] спроба ${attempt}/3: ${url}`);
        try {
          await downloadOnce(url, insecure);
          downloaded = true;
        } catch (e) {
          console.log(`  Не вдалося: ${e.message}`);
          if (!downloaded && attempt < 3) await new Promise((r) => setTimeout(r, 2000 * attempt));
        }
      }
      if (downloaded) break;
    }
  }
  if (!downloaded) {
    fail([
      'Не вдалося завантажити Electron runtime з жодного джерела.',
      `Файл: ${ZIP_NAME}`,
    ]);
  }

  const distDir = path.join(ELECTRON_DIR, 'dist');
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });
  console.log('Розпакування…');
  try {
    extractZip(zipPath, distDir);
  } catch (e) {
    fail(['Не вдалося розпакувати архів: ' + e.message]);
  }

  // Те саме, що робить офіційний install.js: path.txt (+ electron.d.ts догори).
  fs.writeFileSync(path.join(ELECTRON_DIR, 'path.txt'), exeName);
  const srcDts = path.join(distDir, 'electron.d.ts');
  const dstDts = path.join(ELECTRON_DIR, 'electron.d.ts');
  if (fs.existsSync(srcDts)) {
    try { fs.renameSync(srcDts, dstDts); } catch (_) {}
  }

  if (!fs.existsSync(path.join(distDir, exeName))) {
    fail([
      'Архів розпаковано, але ' + exeName + ' не знайдено.',
      'Ймовірно, антивірус видалив файл після розпакування.',
    ]);
  }

  // Можна прибрати завантажений архів — він уже не потрібен.
  try { fs.unlinkSync(zipPath); } catch (_) {}

  console.log('');
  console.log(`Готово: Electron runtime ${VER} встановлено.`);
  console.log('Запустіть Play-Windows.bat — гра стартує.');
})().catch((e) => fail(['Внутрішня помилка завантажувача: ' + (e && e.message ? e.message : e)]));
