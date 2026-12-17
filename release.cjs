#!/usr/bin/env node
/**
 * Автоматичний реліз: бампить версію, дописує запис у історію оновлень (changelog),
 * перебудовує обидва zip і пушить у гілку.
 *
 * Використання: node release.cjs "текст змін"
 *   - якщо текст починається з «Виправлено» → запис типу fix («Виправлено помилку.» без деталей)
 *   - інакше → запис типу feature («Додано: …»)
 *
 * Це реалізує вимогу «кожна зміна — нове оновлення»:
 * гравці бачать «Що нового» у Налаштуваннях → Оновлення і отримують зміни кнопкою «Оновити зараз».
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const win = (p) => path.join(ROOT, p);
const BRANCH = 'arena/d263f0c9-generals-drone-war';
const RELEASE_DATE = '2026-12-17';
const MAX_ENTRIES = 8;

function classify(note) {
  return /^виправлено/i.test(note || '') ? 'fix' : 'feature';
}

function bumpVersion(note) {
  const v = JSON.parse(fs.readFileSync(win('version.json'), 'utf8'));
  let [maj, min, patch] = v.version.split('.').map(Number);
  patch += 1;
  const nv = `${maj}.${min}.${patch}`;
  const clean = note || `Автоматичний реліз ${nv}`;
  const type = classify(clean);
  for (const f of ['version.json', 'Generals-3D-RTS-Windows/version.json', 'Generals-3D-RTS-Android-APK/version.json']) {
    const d = JSON.parse(fs.readFileSync(win(f), 'utf8'));
    d.version = nv;
    d.date = RELEASE_DATE;
    d.notes = clean;
    if (!Array.isArray(d.changelog)) d.changelog = [];
    d.changelog.unshift({ version: nv, date: RELEASE_DATE, type, notes: clean });
    if (d.changelog.length > MAX_ENTRIES) d.changelog.length = MAX_ENTRIES;
    fs.writeFileSync(win(f), JSON.stringify(d, null, 2) + '\n', 'utf8');
  }
  for (const f of ['Generals-3D-RTS-Windows/app/assets/start-menu.js', 'Generals-3D-RTS-Android-APK/www/assets/start-menu.js']) {
    let s = fs.readFileSync(win(f), 'utf8');
    s = s.replace(/const GAME_VERSION = '[^']*';/, `const GAME_VERSION = '${nv}';`);
    fs.writeFileSync(win(f), s, 'utf8');
  }
  return nv;
}

function rebuild() {
  const pairs = [
    ['Generals-3D-RTS-Windows', 'Generals-3D-RTS-Windows.zip'],
    ['Generals-3D-RTS-Android-APK', 'Generals-3D-RTS-Android-APK.zip'],
  ];
  for (const [d, z] of pairs) {
    if (fs.existsSync(win(z))) fs.unlinkSync(win(z));
    execSync(`zip -r -q -X "${z}" "${d}" --exclude "*.git*" --exclude "__pycache__/*"`, { cwd: ROOT, stdio: 'inherit' });
  }
}

const note = process.argv[2];
if (!note) { console.error('Вкажи опис змін: node release.cjs "текст"'); process.exit(1); }
const nv = bumpVersion(note);
rebuild();
execSync('git add -A', { cwd: ROOT, stdio: 'inherit' });
execSync(`git commit -q -m "Реліз ${nv}: ${note}"`, { cwd: ROOT, stdio: 'inherit' });
execSync(`git push origin ${BRANCH}`, { cwd: ROOT, stdio: 'inherit' });
console.log(`Released ${nv} -> ${BRANCH}`);
