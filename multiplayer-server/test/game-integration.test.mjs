import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../../Generals-3D-RTS-Windows/app/', import.meta.url);
const bundle = await readFile(new URL('assets/index-GQjWxLJN.js', root), 'utf8');
const client = await readFile(new URL('assets/battle-net-client.js', root), 'utf8');
const menu = await readFile(new URL('assets/start-menu.js', root), 'utf8');
const html = await readFile(new URL('index.html', root), 'utf8');
const androidBundle = await readFile(new URL('../../Generals-3D-RTS-Android-APK/www/assets/index-GQjWxLJN.js', import.meta.url), 'utf8');
const androidClient = await readFile(new URL('../../Generals-3D-RTS-Android-APK/www/assets/battle-net-client.js', import.meta.url), 'utf8');

test('compiled game imports and wires the LAN battle client without HTML changes', () => {
  assert.ok(bundle.includes('from "./battle-net-client.js?rev=1"'));
  assert.ok(bundle.includes('installBattleNetwork({getUnits:()=>we'));
  assert.ok(bundle.includes('battleNet.isGuest()'));
  assert.ok(bundle.includes('battleNet.hostEnded(0)'));
  assert.ok(bundle.includes('battleNet.siteForTeam("player")'));
  // Existing diagnostics still opt-in and untouched in signature.
  assert.ok(bundle.includes('window.__localBattleDiagnostics=Object.freeze'));
  assert.ok(html.includes('./assets/index-GQjWxLJN.js'));
  assert.equal(androidBundle, bundle, 'Android copy of compiled game must match Windows copy');
  assert.equal(androidClient, client, 'Android copy of battle-net-client must match Windows copy');
});

test('battle-net-client exposes the hooks referenced by the compiled bundle', () => {
  const hooks = [...bundle.matchAll(/battleNet\.([A-Za-z]+)/g)].map(m => m[1]).filter((v, i, a) => a.indexOf(v) === i);
  assert.ok(hooks.length >= 8);
  for (const hook of hooks) {
    assert.ok(new RegExp(`\\b${hook}\\b`).test(client), `missing battleNet.${hook} in client`);
  }
  assert.ok(client.includes('export function installBattleNetwork'));
  assert.ok(client.includes("type: 'match_command'"));
  assert.ok(client.includes("type: 'match_state'"));
  assert.ok(client.includes("type: 'resume'"));
  assert.ok(menu.includes("type === 'match_start'"));
  assert.ok(menu.includes("type === 'match_resumed'"));
  assert.ok(menu.includes("data-action=\"lan-start\""));
  // A visible reason explains why LAN · СТАРТ is blocked, and a match launch
  // requested before the engine finishes loading is queued until steppe-ready.
  assert.ok(menu.includes('id=\"lan-start-reason\"'));
  assert.ok(menu.includes('function launchNetworkMatch'));
  assert.ok(menu.includes('pendingStart'));
  assert.ok(menu.includes('Гра ще завантажується'));
  // Reconnect + LAN setup help stay available in the start menu.
  assert.ok(menu.includes('Автоматичне перепідключення'));
  assert.ok(menu.includes('Як увімкнути LAN-бій'));
  assert.ok(menu.includes('http://IP-власника:8080/'));
  assert.ok(client.includes("msg.type === 'pong'"));
  assert.ok(client.includes('function startKeepalive'));
});
