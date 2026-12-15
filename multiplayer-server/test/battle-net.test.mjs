import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const code = await readFile(new URL('../../Generals-3D-RTS-Windows/app/assets/battle-net.js', import.meta.url), 'utf8');
const net = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

function fakeBattle() {
  const units = { units: [], nextId: 1, stats: { playerLost: 0, enemyDestroyed: 2 } };
  const buildings = {
    buildings: [], nextId: 1, economy: { player: 2500, enemy: 2400 }, loanCooldown: { player: 0, enemy: 12 },
  };
  const state = { matchTime: 12.345, paused: false, ended: false, ready: true };
  return { units, buildings, state, mapSize: 598.66 };
}

function addUnit(battle, team, kind, extra = {}) {
  const unit = {
    id: battle.units.nextId++, team, kind, alive: true,
    x: 1.111, z: -2.222, heading: 0.5, hp: 500, maxHp: 620,
    fireCooldown: 0.4, eraCharges: 3, maxEraCharges: 3, t64AmmoMode: 'bps', rpgAmmoMode: 'heat',
    smokeCooldown: 0, overdriveTimer: 0, breakthroughTimer: 0, breakthroughCooldown: 0,
    attackMove: false, forcedTarget: false, isDeployingCrane: false, inCover: false,
    target: null, path: [], attackMoveDest: null, buildTarget: null, repairTarget: null,
    guardAnchor: null, repathTimer: 0, t64Level: kind === 't64bv' ? 0 : null,
    ...extra,
  };
  if (unit.isCrane === undefined) unit.isCrane = kind === 'crane';
  battle.units.units.push(unit);
  return unit;
}

function addBuilding(battle, team, type, extra = {}) {
  const building = {
    id: battle.buildings.nextId++, type, team, alive: true, kind: 'building',
    x: 10, z: -4, rotationY: 2.4, hp: 1200, maxHp: 2400,
    isUnderConstruction: false, constructProgress: 1, queueList: [], buildProgress: 0, queue: 0,
    spawnCounter: 0, rallyPoint: { x: 12, z: 8 }, turretCooldown: 0.3, sentryCooldown: 0,
    ...extra,
  };
  battle.buildings.buildings.push(building);
  return building;
}

test('replication view is compact, versioned, filters dead units and round-trips through the guest replica', () => {
  const battle = fakeBattle();
  const tank = addUnit(battle, 'player', 't64bv');
  const crane = addUnit(battle, 'player', 'crane');
  const dead = addUnit(battle, 'enemy', 't64bv', { alive: false });
  const enemyTank = addUnit(battle, 'enemy', 't64bv', { x: 100, z: 20, hp: 100 });
  const factory = addBuilding(battle, 'player', 'war_factory', { queueList: ['t64l0', 't80bv'], queue: 2, buildProgress: 0.35 });
  const hq = addBuilding(battle, 'enemy', 'command_center', { hp: 2100 });
  tank.target = enemyTank;
  crane.buildTarget = factory;
  addBuilding(battle, 'enemy', 'pillbox_bunker', { alive: false });

  const view = net.createReplicationView({
    units: battle.units, buildings: battle.buildings, state: battle.state, seq: 4, mapSize: battle.mapSize,
    teamTech: { player: 2, enemy: 0 }, teamResearch: { player: { factoryId: factory.id, level: 3, remaining: 7.2, cost: 700 }, enemy: null },
  });
  assert.equal(view.v, 1);
  assert.equal(view.seq, 4);
  assert.equal(view.u.length, 3);
  assert.equal(view.b.length, 2);
  assert.ok(!view.u.some(u => u.i === dead.id));
  assert.ok(!view.b.some(b => b.ty === 'pillbox_bunker'));
  assert.equal(view.u.find(u => u.i === tank.id).tgt, `unit:${enemyTank.id}`);
  assert.equal(view.u.find(u => u.i === crane.id).btg, factory.id);
  assert.deepEqual(view.b.find(b => b.i === factory.id).q, ['t64l0', 't80bv']);
  assert.ok(net.validateReplicationView(view));
  assert.ok(JSON.stringify(view).length < 4000);

  // Guest on side 1: host's 'player' entities become local 'enemy' and vice versa.
  const spawns = [], updates = [], removed = []; let meta = null;
  const replica = net.createGuestReplica({
    guestSide: 1,
    spawnUnit: (d, team) => { const e = { id: d.id, team, kind: d.kind }; spawns.push(['unit', d.id, team]); return e; },
    updateUnit: (e, d, team) => { e.team = team; e.x = d.x; updates.push(['unit', d.id, team]); },
    removeUnit: e => removed.push(['unit', e.id]),
    spawnBuilding: (d, team) => { const e = { id: d.id, team, type: d.type }; spawns.push(['building', d.id, team]); return e; },
    updateBuilding: (e, d, team) => { e.team = team; updates.push(['building', d.id, team]); },
    removeBuilding: e => removed.push(['building', e.id]),
    setMeta: value => { meta = value; },
  });
  assert.equal(replica.apply(view), true);
  assert.equal(replica.apply(view), false, 'stale seq ignored');
  assert.equal(replica.units.size, 3);
  assert.equal(replica.buildings.size, 2);
  assert.equal(replica.units.get(tank.id).team, 'enemy');
  assert.equal(replica.units.get(enemyTank.id).team, 'player');
  assert.equal(meta.economy.player, 2400);
  assert.equal(meta.economy.enemy, 2500);
  assert.equal(meta.tech.player, 0);
  assert.equal(meta.tech.enemy, 2);
  assert.equal(meta.research.enemy.factoryId, factory.id);
  assert.equal(meta.research.enemy.factory.team, 'enemy');
  assert.equal(meta.research.enemy.level, 3);
  assert.equal(meta.research.enemy.remaining, 7.2);
  assert.equal(meta.research.enemy.cost, 700);
  assert.equal(meta.research.player, null);
  assert.equal(meta.time, 12.35);

  // Host moves the tank; dead enemy disappears on the guest replica.
  tank.x = 50; enemyTank.alive = false; hq.alive = false;
  const next = net.createReplicationView({
    units: battle.units, buildings: battle.buildings, state: { ...battle.state, matchTime: 13, paused: true },
    seq: 5, mapSize: battle.mapSize, teamTech: { player: 2, enemy: 0 },
  });
  assert.equal(replica.apply(next), true);
  assert.equal(replica.units.get(tank.id).x, 50);
  assert.ok(!replica.units.has(enemyTank.id));
  assert.ok(!replica.buildings.has(hq.id));
  assert.ok(removed.some(([kind, id]) => kind === 'unit' && id === enemyTank.id));
  assert.equal(meta.paused, true);
  // Invalid views are rejected.
  assert.throws(() => replica.apply({ ...next, seq: 99, u: [{ i: 1, s: 0, k: 'hacked', x: 0, z: 0, h: 0, hp: 1, mh: 1, aa: 'bps', rpg: 'heat' }] }));
});

test('checkpoint captures the host simulation and validates malformed input', () => {
  const battle = fakeBattle();
  const tank = addUnit(battle, 'player', 't64bv', { path: [{ x: 1, z: 2 }, { x: 3, z: 4 }], attackMove: true, attackMoveDest: { x: 9, z: 9 } });
  const enemy = addUnit(battle, 'enemy', 'akm', { x: 30, z: 40 });
  const factory = addBuilding(battle, 'player', 'war_factory', { queueList: ['t64l1'], queue: 1, buildProgress: 0.5, spawnCounter: 4 });
  battle.units.stats.playerLost = 1;
  tank.target = enemy; tank.forcedTarget = true;
  const ck = net.createCheckpoint({
    units: battle.units, buildings: battle.buildings, state: battle.state, mapSize: battle.mapSize,
    teamTech: { player: 1, enemy: 0 },
    teamResearch: { player: { factoryId: factory.id, level: 2, remaining: 5, cost: 550 }, enemy: null },
    extra: { armyStance: 'attack' },
  });
  assert.equal(ck.v, 1);
  assert.equal(ck.nextUnitId, battle.units.nextId);
  assert.equal(ck.nextBuildingId, battle.buildings.nextId);
  assert.equal(ck.units.length, 2);
  assert.equal(ck.buildings.length, 1);
  assert.equal(ck.units.find(u => u.id === tank.id).target, `unit:${enemy.id}`);
  assert.deepEqual(ck.units.find(u => u.id === tank.id).path, [{ x: 1, z: 2 }, { x: 3, z: 4 }]);
  assert.deepEqual(ck.buildings[0].queueList, ['t64l1']);
  assert.equal(ck.buildings[0].spawnCounter, 4);
  assert.equal(ck.stats.enemyDestroyed, 2);
  assert.deepEqual(ck.extra, { armyStance: 'attack' });
  assert.ok(net.validateCheckpoint(ck));
  assert.ok(JSON.stringify(ck).length < 6000);
  assert.equal(net.validateCheckpoint({ ...ck, v: 2 }), false);
  assert.equal(net.validateCheckpoint({ ...ck, units: [{ bad: true }] }), false);
  assert.equal(net.validateCheckpoint({ ...ck, buildings: [{ id: 1, team: 'third', type: 'bank', x: 0, z: 0, rotationY: 0, hp: 1, maxHp: 1, queueList: [] }] }), false);
});

test('guest helper utilities bound commands and map references', () => {
  assert.deepEqual(net.chunkUnits([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(net.refToTarget('building:12'), { kind: 'building', id: 12 });
  assert.deepEqual(net.refToTarget('unit:1'), { kind: 'unit', id: 1 });
  assert.equal(net.refToTarget('unit:0'), null);
  assert.equal(net.refToTarget('unit:x'), null);
  assert.equal(net.refToTarget('tank:1'), null);
  assert.equal(net.localTeamForHostSide(0, 0), 'player');
  assert.equal(net.localTeamForHostSide(1, 0), 'enemy');
  assert.equal(net.localTeamForHostSide(0, 1), 'enemy');
  assert.equal(net.localTeamForHostSide(1, 1), 'player');
});
