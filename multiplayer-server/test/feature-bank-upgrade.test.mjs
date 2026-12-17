import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const code = await readFile(new URL('../../Generals-3D-RTS-Windows/app/assets/battle-net.js', import.meta.url), 'utf8');
const net = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

function fakeBattle() {
  const units = { units: [], nextId: 1, stats: { playerLost: 0, enemyDestroyed: 0 } };
  const buildings = { buildings: [], nextId: 1, economy: { player: 2500, enemy: 2400 }, loanCooldown: { player: 0, enemy: 0 } };
  const state = { matchTime: 3.5, paused: false, ended: false, ready: true };
  return { units, buildings, state, mapSize: 598 };
}

test('replication view carries bank level and bank research and validates them', () => {
  const battle = fakeBattle();
  const view = net.createReplicationView({
    units: battle.units,
    buildings: battle.buildings,
    state: battle.state,
    seq: 1,
    mapSize: battle.mapSize,
    teamBankLevel: { player: 3, enemy: 1 },
    teamBankResearch: { player: { factory: { id: 5 }, level: 4, remaining: 120.4, cost: 13000 }, enemy: null },
  });
  assert.deepEqual(view.bl, [3, 1]);
  assert.deepEqual(view.br, [{ f: 5, l: 4, r: 120.4, c: 13000 }, null]);
  assert.ok(net.validateReplicationView(view));
});

test('replication view always emits bank fields, defaulting to level 0 and no research', () => {
  const battle = fakeBattle();
  const view = net.createReplicationView({
    units: battle.units, buildings: battle.buildings, state: battle.state, seq: 1, mapSize: battle.mapSize,
  });
  assert.deepEqual(view.bl, [0, 0]);
  assert.deepEqual(view.br, [null, null]);
  assert.ok(net.validateReplicationView(view));
});

test('replication view rejects malformed bank level and research', () => {
  const battle = fakeBattle();
  const base = net.createReplicationView({
    units: battle.units, buildings: battle.buildings, state: battle.state, seq: 1, mapSize: battle.mapSize,
  });
  assert.ok(!net.validateReplicationView({ ...base, bl: [0, 0, 0] }));
  assert.ok(!net.validateReplicationView({ ...base, bl: [0, 6] }));
  assert.ok(!net.validateReplicationView({ ...base, br: [null] }));
});

test('checkpoint carries bank level and bank research and validates them', () => {
  const battle = fakeBattle();
  const ck = net.createCheckpoint({
    units: battle.units, buildings: battle.buildings, state: battle.state, mapSize: battle.mapSize,
    teamBankLevel: { player: 2, enemy: 0 },
    teamBankResearch: { player: null, enemy: { factory: { id: 9 }, level: 1, remaining: 30, cost: 5000 } },
  });
  assert.deepEqual(ck.bankLevel, { player: 2, enemy: 0 });
  assert.deepEqual(ck.bankResearch, { player: null, enemy: { f: 9, l: 1, r: 30, c: 5000 } });
  assert.ok(net.validateCheckpoint(ck));
});

test('checkpoint rejects out-of-range bank level', () => {
  const battle = fakeBattle();
  const ck = net.createCheckpoint({
    units: battle.units, buildings: battle.buildings, state: battle.state, mapSize: battle.mapSize,
    teamBankLevel: { player: 6, enemy: 0 },
  });
  assert.ok(!net.validateCheckpoint(ck));
});
