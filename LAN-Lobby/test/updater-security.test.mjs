import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { applyUpdateFromUrl, isOfficialRepositoryUrl } = require('../../electron/updater.cjs');
const { BASE_PORT, getPortCandidates, savePort } = require('../../electron/server-port.cjs');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('only official Generals-Drone-War GitHub URLs qualify as update sources', () => {
  const accepted = [
    'https://github.com/maliszahar/Generals-Drone-War/archive/refs/heads/main.zip',
    'https://codeload.github.com/maliszahar/Generals-Drone-War/zip/refs/heads/main',
    'https://raw.githubusercontent.com/maliszahar/Generals-Drone-War/main/version.json',
  ];
  const rejected = [
    'http://github.com/maliszahar/Generals-Drone-War/archive/main.zip',
    'https://github.com/attacker/Generals-Drone-War/archive/main.zip',
    'https://github.com/maliszahar/another-repo/archive/main.zip',
    'https://github.com/maliszahar/Generals-Drone-War/archive/refs/heads/untrusted.zip',
    'https://raw.githubusercontent.com/maliszahar/Generals-Drone-War/arena/branch/payload.zip',
    'https://example.com/maliszahar/Generals-Drone-War.zip',
    'file:///etc/passwd',
  ];
  for (const url of accepted) assert.equal(isOfficialRepositoryUrl(new URL(url)), true, url);
  for (const url of rejected) assert.equal(isOfficialRepositoryUrl(new URL(url)), false, url);
});

test('custom map is universal by default; only an explicit LAN map sync overrides it', () => {
  const bundle = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/index-GQjWxLJN.js'), 'utf8');
  const start = bundle.indexOf('function customMapDoc(){');
  const end = bundle.indexOf('function applyCustomMapDoc(){', start);
  assert.ok(start >= 0 && end > start, 'custom-map loader exists in game bundle');
  const custom = { v: 1, hills: [{ x: 10, z: 20 }] };
  const network = { v: 1, hills: [{ x: 300, z: 400 }] };
  const makeLoader = ({ mode = null, networkPriority = false } = {}) => {
    const storage = new Map([
      ['generals-custom-map-v1', JSON.stringify(custom)],
      ['generals-match-map-v1', JSON.stringify(network)],
      ...(networkPriority ? [['generals-network-map-priority', '1']] : []),
    ]);
    const result = vm.runInNewContext(`${bundle.slice(start, end)}; customMapDoc()`, {
      localStorage: { getItem: key => storage.get(key) ?? null, removeItem: key => storage.delete(key) },
      sessionStorage: { getItem: key => key === 'steppe-map-mode' ? mode : null },
    });
    return { result, storage };
  };
  assert.equal(makeLoader({ mode: 'bots' }).result.hills[0].x, 10);
  assert.equal(makeLoader({ mode: 'online' }).result.hills[0].x, 10, 'stale LAN data does not replace the selected map in other modes');
  const synced = makeLoader({ mode: 'online', networkPriority: true });
  assert.equal(synced.result.hills[0].x, 300, 'a newly synchronized LAN host map still takes priority');
  assert.equal(synced.storage.has('generals-network-map-priority'), false, 'LAN priority is consumed once at engine load');
  assert.equal(makeLoader({ mode: 'online' }).storage.has('generals-network-map-priority'), false);
});

test('choosing a different map inside the bots lobby forces a priority reload and restores that lobby', () => {
  const menu = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/start-menu.js'), 'utf8');
  const helperStart = menu.indexOf('function prepareBotsMapReload() {');
  const helperEnd = menu.indexOf('function startMapPreview() {', helperStart);
  const pickerStart = menu.indexOf('function chooseMap(id, askReload) {');
  const pickerEnd = menu.indexOf('function openLobbyMapPicker() {', pickerStart);
  assert.ok(helperStart >= 0 && helperEnd > helperStart && pickerStart >= 0 && pickerEnd > pickerStart);
  const values = new Map();
  const sessionStorage = { setItem: (k, v) => values.set(k, v), removeItem: k => values.delete(k) };
  const localStorage = { setItem: (k, v) => values.set(k, v), removeItem: k => values.delete(k) };
  vm.runInNewContext(`${menu.slice(helperStart, helperEnd)}; prepareBotsMapReload()`, { sessionStorage, localStorage });
  assert.equal(values.get('steppe-map-mode'), 'bots');
  assert.equal(values.get('steppe-map-sync'), '1');
  assert.equal(values.get('steppe-resume-bots-after-map-reload'), '1');
  assert.equal(values.get('generals-bots-map-priority'), '1');
  assert.ok(menu.slice(pickerStart, pickerEnd).includes('if (vsBots) prepareBotsMapReload()'), 'map picker uses the same safe reload path');
});

test('engine honors a one-shot bot-map priority even if the deferred session flag was cleared', () => {
  const engine = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/index-GQjWxLJN.js'), 'utf8');
  const start = engine.indexOf('function customMapDoc(){');
  const end = engine.indexOf('function applyCustomMapDoc(){', start);
  assert.ok(start >= 0 && end > start, 'custom map loader exists');
  const source = `${engine.slice(start, end)}; customMapDoc()`;
  const storage = new Map([
    ['generals-custom-map-v1', JSON.stringify({ v: 1, hills: [{ x: 123 }] })],
    ['generals-match-map-v1', JSON.stringify({ v: 1, hills: [{ x: 456 }] })],
    ['generals-bots-map-priority', '1'],
  ]);
  const localStorage = { getItem: key => storage.get(key) ?? null, removeItem: key => storage.delete(key) };
  const sessionStorage = { getItem: () => null };
  const result = vm.runInNewContext(source, { localStorage, sessionStorage });
  assert.equal(result.hills[0].x, 123, 'selected custom map wins over stale room map without sessionStorage mode');
  assert.equal(storage.has('generals-bots-map-priority'), false, 'priority marker is consumed once');
});

test('bot launch writes the selected map before checking and resumes after a required reload', () => {
  const menu = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/start-menu.js'), 'utf8');
  const start = menu.indexOf("if (button.dataset.action === 'lan-start'");
  const end = menu.indexOf("if (button.dataset.action === 'lan-leave'", start);
  const launch = menu.slice(start, end);
  assert.ok(start >= 0 && end > start, 'lobby start handler exists');
  assert.ok(launch.includes('localStorage.setItem(ed.KEY, JSON.stringify(doc))'), 'selected document is explicitly copied to the engine map key');
  assert.ok(launch.includes('if (ed && ed.clearNet) ed.clearNet()'), 'stale downloaded room map is cleared');
  assert.ok(launch.includes("sessionStorage.setItem('steppe-map-mode', 'bots')"), 'engine is told to prefer the selected map');
  assert.ok(launch.includes("sessionStorage.setItem('steppe-resume-bots-after-map-reload', '1')"), 'a map reload returns to the bots lobby');
  assert.ok(launch.indexOf('localStorage.setItem(ed.KEY, JSON.stringify(doc))') < launch.indexOf('got = (window.__steppeMapInfo'), 'copy happens before checking which map the game loaded');
});

test('bots matches are labelled as bots instead of LAN in the in-game banner', () => {
  const client = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/battle-net-client.js'), 'utf8');
  const start = client.indexOf('function refreshSessionBanner() {');
  const end = client.indexOf('function startKeepalive() {', start);
  assert.ok(start >= 0 && end > start);
  let shown = null;
  const state = { fatal: false, ended: false, connected: true, handshaking: false, role: 'host', sessionStartedAt: Date.now(), armyBases: [], botAgents: [] };
  vm.runInNewContext(`${client.slice(start, end)}; refreshSessionBanner()`, {
    state, window: { __steppeLastMode: 'bots' }, Date, setBanner: text => { shown = text; },
  });
  assert.equal(shown, 'Бій проти ботів');
});

test('lobby player and bot positions map onto the custom engine sites', () => {
  const client = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/battle-net-client.js'), 'utf8');
  const start = client.indexOf('function ensureLaunchFromWindow() {');
  const end = client.indexOf('const isHost =', start);
  assert.ok(start >= 0 && end > start, 'match launch site-mapping function exists');
  const mapSites = { 1: { x: -80, z: 25 }, 2: { x: 40, z: -60 }, 3: { x: 90, z: 35 } };
  const match = {
    id: 'test', host: 'host',
    sides: [
      { index: 0, team: 1, site: 2, color: 'blue', members: [{ id: 'host', name: 'Host' }], bots: [] },
      { index: 1, team: 2, site: 1, color: 'red', members: [], bots: [{ id: 'bot-a', site: 3, color: 'red', difficulty: 3 }] },
    ],
  };
  const state = {};
  const window = { __steppeMatchLaunch: { match, side: 0, isHost: true } };
  vm.runInNewContext(`${client.slice(start, end)}; ensureLaunchFromWindow()`, {
    state, window, buildSites: () => mapSites, localTeamForHostSide: index => index ? 'enemy' : 'player',
    localName: () => 'Host', _diffStars: () => '★★★',
  });
  assert.deepEqual(JSON.parse(JSON.stringify(state.armyBases.map(b => [b.site.x, b.site.z]))), [
    [40, -60], [90, 35],
  ]);
  assert.equal(state.armyBases[1].botTag, 'bot_bot-a');
});

test('lobby map preview places seats at the custom spawn points', () => {
  const menu = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/start-menu.js'), 'utf8');
  const start = menu.indexOf('function mapPreviewSites(meta) {');
  const end = menu.indexOf('function updateLobbyMap(map) {', start);
  assert.ok(start >= 0 && end > start, 'custom map preview coordinate helper exists');
  const result = vm.runInNewContext(`${menu.slice(start, end)}; mapPreviewSites(meta)`, {
    meta: { size: 400, spawns: [{ x: -100, z: 50 }, { x: 60, z: -120 }, { x: 0, z: 0 }] },
  });
  assert.deepEqual(JSON.parse(JSON.stringify(result)), [
    { position: 1, left: '25%', top: '62.5%' },
    { position: 2, left: '65%', top: '20%' },
    { position: 3, left: '50%', top: '50%' },
  ]);
});

test('map editor preserves and bounds custom player spawn points', () => {
  const editor = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/map-editor.js'), 'utf8');
  const start = editor.indexOf('function validate(d) {');
  const end = editor.indexOf('/* ---------- бібліотека карт ---------- */', start);
  assert.ok(start >= 0 && end > start, 'map document validator exists');
  const baseSize = 160 * Math.sqrt(14);
  const doc = { v: 1, players: 3, size: baseSize, hills: [], spawns: [{ x: 25, z: -31 }, { x: 9999, z: -9999 }] };
  const result = vm.runInNewContext(`${editor.slice(start, end)}; validate(input)`, {
    input: doc, BASE_SIZE: baseSize, PLAYER_SIZES: [{ p: 2, k: 1 }, { p: 3, k: 1.12 }],
    clamp: (x, low, high) => Math.max(low, Math.min(high, x)),
  });
  const spawns = JSON.parse(JSON.stringify(result.spawns));
  assert.equal(spawns.length, 2);
  assert.deepEqual(spawns[0], { x: 25, z: -31 });
  assert.ok(Math.abs(spawns[1].x) < baseSize / 2);
  assert.ok(Math.abs(spawns[1].z) < baseSize / 2);
});

test('engine places the three base sites at custom map spawn coordinates', () => {
  const bundle = fs.readFileSync(path.join(import.meta.dirname, '../../app/assets/index-GQjWxLJN.js'), 'utf8');
  const start = bundle.indexOf('function customMapDoc(){');
  const end = bundle.indexOf('function an(', start);
  assert.ok(start >= 0 && end > start, 'custom-map apply functions exist in game bundle');
  const doc = {
    v: 1, players: 3, size: 160 * Math.sqrt(14), hills: [], lakes: [], forests: [], rocks: [], paint: [], resources: [],
    spawns: [{ x: 36, z: -48 }, { x: 64, z: 20 }, { x: -70, z: 30 }],
  };
  const storage = new Map([['generals-custom-map-v1', JSON.stringify(doc)]]);
  const baseRadius = 147 * Math.sqrt(2);
  const state = {
    localStorage: { getItem: key => storage.get(key) ?? null },
    sessionStorage: { getItem: () => null },
    window: {},
    jt: 160 * Math.sqrt(14), ht: 160 * Math.sqrt(14) / 2, baseRadius,
    da: { x: 0, z: -baseRadius }, ci: { x: baseRadius * Math.sqrt(3) / 2, z: baseRadius / 2 },
    thirdBaseSite: { x: -baseRadius * Math.sqrt(3) / 2, z: baseRadius / 2 },
    mapBaseSites: [], mapGeo: {}, Kx: [],
  };
  const result = vm.runInNewContext(`${bundle.slice(start, end)}; applyCustomMapDoc(); applyMapRoadScale(); ({ sites: [da, ci, thirdBaseSite], info: window.__steppeMapInfo, roadCount: Kx.length })`, state);
  assert.deepEqual(Array.from(result.sites, p => [p.x, p.z]), doc.spawns.map(p => [p.x, p.z]));
  assert.equal(typeof result.info.hash, 'string'); // hash is a compact checksum, not the document object
  assert.equal(result.info.players, 3);
  assert.equal(result.roadCount, 6, 'custom roads are regenerated between custom starts and map center');
});

test('embedded game server reuses a stable port across launches', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gdw-port-test-'));
  try {
    const first = getPortCandidates(dir);
    assert.equal(first[0], BASE_PORT);
    savePort(dir, first[0]);
    const nextLaunch = getPortCandidates(dir);
    assert.equal(nextLaunch[0], first[0]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('self-update rejects untrusted URLs before attempting network access', async () => {
  await assert.rejects(
    applyUpdateFromUrl('https://example.com/evil.zip', process.cwd()),
    /офіційного репозиторію/i,
  );
});
