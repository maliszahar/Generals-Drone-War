#!/usr/bin/env node
/**
 * Автоматичний реліз: бампить версію, перебудовує обидва zip і пушить у гілку.
 * Використання: node release.mjs "короткий опис змін"
 *
 * Це реалізує вимогу «кожна зміна — нове оновлення»:
 * гравці отримують зміни через «Перевірити оновлення» / «Оновити зараз» у грі.
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const win = (p) => path.join(ROOT, p);
const BRANCH = 'arena/d263f0c9-generals-drone-war';

function bumpVersion(note) {
  const v = JSON.parse(fs.readFileSync(win('version.json'), 'utf8'));
  let [maj, min, patch] = v.version.split('.').map(Number);
  patch += 1;
  const nv = `${maj}.${min}.${patch}`;
  const date = new Date().toISOString().slice(0, 10);
  const notes = note || `Автоматичний реліз ${nv}`;
  for (const f of ['version.json', 'Generals-3D-RTS-Windows/version.json', 'Generals-3D-RTS-Android-APK/version.json']) {
    const d = JSON.parse(fs.readFileSync(win(f), 'utf8'));
    d.version = nv; d.date = date; d.notes = notes;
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
const nv = bumpVersion(note);
rebuild();
execSync('git add -A', { cwd: ROOT, stdio: 'inherit' });
execSync(`git commit -q -m "Реліз ${nv}: ${note || 'автоматичне оновлення'}"`, { cwd: ROOT, stdio: 'inherit' });
execSync(`git push origin ${BRANCH}`, { cwd: ROOT, stdio: 'inherit' });
console.log(`Released ${nv} -> ${BRANCH}`);
