// Host-authoritative LAN battle helpers shared by the host game client, guest
// game clients and Node tests. Pure data transformation only: no DOM, no
// Three.js, no network code. The host client owns the real local simulation;
// guests render a replica built from the host's replication view.

export const NET_BATTLE_VIEW_VERSION = 1;
export const NET_CHECKPOINT_VERSION = 1;

const numberOrNull = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
const round = (value, digits = 2) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  const p = 10 ** digits;
  return Math.round(value * p) / p;
};
const point = value => value && Number.isFinite(value.x) && Number.isFinite(value.z)
  ? { x: round(value.x), z: round(value.z) } : null;
const entityRef = value => value && Number.isSafeInteger(value.id) && (value.kind === 'building' || typeof value.isCrane === 'boolean')
  ? `${value.kind === 'building' ? 'building' : 'unit'}:${value.id}` : null;

const UNIT_KINDS = new Set(['t64bv', 't80bv', 'bulat', 'crane', 'akm', 'pkm', 'rpg7', 'javelin', 'hacker']);
const BUILDING_TYPES = new Set(['command_center', 'war_factory', 'bank', 'barracks', 'pillbox_bunker', 'coal_mine', 'oil_well', 'gas_station']);
const UNIT_AMMO_MODES = new Set(['bps', 'kombat']);
const RPG_AMMO_MODES = new Set(['heat', 'thermobaric']);

function encodeUnit(u, sideOf) {
  const record = {
    i: u.id, s: sideOf(u.team), k: u.kind,
    bo: (u.botTag === null || u.botTag === undefined || u.botTag === '') ? null : String(u.botTag).slice(0, 24),
    x: round(u.x), z: round(u.z), h: round(u.heading, 3),
    hp: numberOrNull(u.hp), mh: numberOrNull(u.maxHp),
    fc: round(u.fireCooldown ?? 0, 2),
    era: u.eraCharges ?? 0, mera: u.maxEraCharges ?? 0,
    aa: u.t64AmmoMode === 'kombat' ? 'kombat' : 'bps',
    rpg: u.rpgAmmoMode === 'thermobaric' ? 'thermobaric' : 'heat',
    smk: round(u.smokeCooldown ?? 0, 1),
    ovr: round(u.overdriveTimer ?? 0, 2),
    bt: round(u.breakthroughTimer ?? 0, 2),
    bc: round(u.breakthroughCooldown ?? 0, 2),
    am: u.attackMove ? 1 : 0,
    ft: u.forcedTarget ? 1 : 0,
    dep: u.isDeployingCrane ? 1 : 0,
    inc: u.inCover ? 1 : 0,
    tgt: entityRef(u.target),
    btg: u.buildTarget && Number.isSafeInteger(u.buildTarget.id) ? u.buildTarget.id : 0,
    rtg: u.repairTarget && Number.isSafeInteger(u.repairTarget.id) ? u.repairTarget.id : 0,
  };
  if (numberOrNull(u.t64Level) !== null) record.lv = u.t64Level;
  else if (numberOrNull(u.t80Level) !== null) record.lv = u.t80Level;
  return record;
}

function encodeBuilding(b, sideOf) {
  return {
    i: b.id, s: sideOf(b.team), ty: b.type,
    bo: (b.botTag === null || b.botTag === undefined || b.botTag === '') ? null : String(b.botTag).slice(0, 24),
    x: round(b.x), z: round(b.z), r: round(b.rotationY, 3),
    hp: numberOrNull(b.hp), mh: numberOrNull(b.maxHp),
    uc: b.isUnderConstruction ? 1 : 0,
    cp: round(b.constructProgress ?? 1, 3),
    q: Array.isArray(b.queueList) ? b.queueList.filter(v => typeof v === 'string').slice(0, 8) : [],
    bp: round(b.buildProgress ?? 0, 3),
    qn: Math.max(0, Math.min(99, b.queue ?? 0)),
    rp: point(b.rallyPoint),
    mn: b.isMine ? 1 : 0,
    ow: b.isMine ? (b.team === 'neutral' ? null : sideOf(b.team)) : undefined,
  };
}

const encodeResearch = r => r ? {
  f: r.factoryId ?? (r.factory && Number.isSafeInteger(r.factory.id) ? r.factory.id : null),
  l: r.level, r: round(r.remaining, 2), c: r.cost ?? 0,
} : null;

// Compact replication view sent by the host at ~10 Hz. Only living entities are
// included; guests remove local copies that disappear from the view.
export function createReplicationView({ units, buildings, state, seq, mapSize, teamTech = {}, teamResearch = {}, teamBankLevel = {}, teamBankResearch = {}, sideOf }) {
  if (!units || !buildings || !state || !Array.isArray(units.units) || !Array.isArray(buildings.buildings)) throw new TypeError('Local battle is not ready');
  const sOf = typeof sideOf === 'function' ? sideOf : (t => t === 'player' ? 0 : 1);
  const view = {
    v: NET_BATTLE_VIEW_VERSION,
    seq: Number.isSafeInteger(seq) ? seq : 0,
    mapSize: numberOrNull(mapSize),
    t: round(state.matchTime ?? 0, 2),
    p: state.paused ? 1 : 0,
    e: [round(buildings.economy?.player ?? 0, 1), round(buildings.economy?.enemy ?? 0, 1)],
    lc: [round(buildings.loanCooldown?.player ?? 0, 1), round(buildings.loanCooldown?.enemy ?? 0, 1)],
    tech: [Number.isInteger(teamTech.player) ? teamTech.player : 0, Number.isInteger(teamTech.enemy) ? teamTech.enemy : 0],
    res: [encodeResearch(teamResearch.player), encodeResearch(teamResearch.enemy)],
    bl: [Number.isInteger(teamBankLevel.player) ? teamBankLevel.player : 0, Number.isInteger(teamBankLevel.enemy) ? teamBankLevel.enemy : 0],
    br: [encodeResearch(teamBankResearch.player), encodeResearch(teamBankResearch.enemy)],
    u: units.units.filter(u => u.alive).map(u => encodeUnit(u, sOf)),
    b: buildings.buildings.filter(b => b.alive).map(b => encodeBuilding(b, sOf)),
  };
  return view;
}

export function validateReplicationView(view) {
  if (!view || typeof view !== 'object' || Array.isArray(view)) return false;
  if (view.v !== NET_BATTLE_VIEW_VERSION) return false;
  if (!Array.isArray(view.u) || !Array.isArray(view.b)) return false;
  if (view.u.length > 1024 || view.b.length > 512) return false;
  if (!Array.isArray(view.e) || view.e.length !== 2 || !view.e.every(Number.isFinite)) return false;
  if (!Array.isArray(view.lc) || view.lc.length !== 2 || !view.lc.every(Number.isFinite)) return false;
  if (!Array.isArray(view.tech) || view.tech.length !== 2) return false;
  if (!Array.isArray(view.res) || view.res.length !== 2) return false;
  if (view.bl !== undefined && (!Array.isArray(view.bl) || view.bl.length !== 2 || !view.bl.every(n => Number.isInteger(n) && n >= 0 && n <= 5))) return false;
  if (view.br !== undefined && (!Array.isArray(view.br) || view.br.length !== 2)) return false;  if (!Number.isFinite(view.t) || (view.p !== undefined && view.p !== 0 && view.p !== 1)) return false;
  for (const unit of view.u) {
    if (!unit || typeof unit !== 'object' || !Number.isSafeInteger(unit.i) || unit.i < 1) return false;
    if (!Number.isInteger(unit.s) || unit.s < 0 || unit.s > 5) return false;
    if (unit.bo !== undefined && unit.bo !== null && (typeof unit.bo !== 'string' || unit.bo.length > 24)) return false;
    if (!UNIT_KINDS.has(unit.k)) return false;
    if (![unit.x, unit.z, unit.h, unit.hp, unit.mh].every(Number.isFinite)) return false;
    if (unit.lv !== undefined && (!Number.isInteger(unit.lv) || unit.lv < 0 || unit.lv > 5)) return false;
    if (!UNIT_AMMO_MODES.has(unit.aa) || !RPG_AMMO_MODES.has(unit.rpg)) return false;
    if (unit.tgt !== null && unit.tgt !== undefined && !/^(unit|building):[1-9][0-9]{0,14}$/.test(unit.tgt)) return false;
  }
  for (const b of view.b) {
    if (!b || typeof b !== 'object' || !Number.isSafeInteger(b.i) || b.i < 1) return false;
    if (!Number.isInteger(b.s) || b.s < 0 || b.s > 5) return false;
    if (b.bo !== undefined && b.bo !== null && (typeof b.bo !== 'string' || b.bo.length > 24)) return false;
    if (b.mn !== undefined && b.mn !== 0 && b.mn !== 1) return false;
    if (b.ow !== undefined && b.ow !== null && (!Number.isInteger(b.ow) || b.ow < 0 || b.ow > 5)) return false;
    if (!BUILDING_TYPES.has(b.ty)) return false;
    if (![b.x, b.z, b.r, b.hp, b.mh].every(Number.isFinite)) return false;
    if (b.uc !== 0 && b.uc !== 1) return false;
    if (!Array.isArray(b.q) || b.q.length > 8) return false;
  }
  return true;
}

const decodePoint = p => p && Number.isFinite(p.x) && Number.isFinite(p.z) ? { x: p.x, z: p.z } : null;

const decodeUnit = record => ({
  id: record.i,
  hostSide: record.s,
  botTag: record.bo || null,
  kind: record.k,
  x: record.x, z: record.z, heading: record.h,
  hp: record.hp, maxHp: record.mh,
  level: Number.isInteger(record.lv) ? record.lv : null,
  fireCooldown: record.fc,
  eraCharges: record.era, maxEraCharges: record.mera,
  t64AmmoMode: record.aa, rpgAmmoMode: record.rpg,
  smokeCooldown: record.smk, overdriveTimer: record.ovr,
  breakthroughTimer: record.bt, breakthroughCooldown: record.bc,
  attackMove: record.am === 1, forcedTarget: record.ft === 1,
  isDeployingCrane: record.dep === 1, inCover: record.inc === 1,
  targetRef: record.tgt || null, buildTargetId: record.btg || 0, repairTargetId: record.rtg || 0,
});

const decodeBuilding = record => ({
  id: record.i,
  hostSide: record.s,
  botTag: record.bo || null,
  mine: record.mn === 1,
  ownerSide: record.ow === undefined ? null : record.ow,
  type: record.ty,
  x: record.x, z: record.z, rotationY: record.r,
  hp: record.hp, maxHp: record.mh,
  isUnderConstruction: record.uc === 1,
  constructProgress: record.cp,
  queueList: record.q.slice(),
  buildProgress: record.bp,
  queue: record.qn,
  rallyPoint: decodePoint(record.rp),
});

export function localTeamForHostSide(hostSide, guestSide) {
  const base = s => s === 0 ? 'player' : (s === 1 ? 'enemy' : 'enemy' + s);
  if (hostSide === guestSide) return 'player';
  const other = base(hostSide);
  return other === 'player' ? base(guestSide) : other;
}

// Guest-side replica. Handlers create/update/remove real game entities (or test
// fixtures). Returns the local entity maps for inspection/tests.
export function createGuestReplica({
  guestSide,
  spawnUnit, updateUnit, removeUnit,
  spawnBuilding, updateBuilding, removeBuilding,
  setMeta,
}) {
  if (!Number.isInteger(guestSide) || guestSide < 0 || guestSide > 5) throw new TypeError('Invalid guest side');
  if ([spawnUnit, updateUnit, removeUnit, spawnBuilding, updateBuilding, removeBuilding, setMeta].some(fn => typeof fn !== 'function')) throw new TypeError('Handlers are required');
  const units = new Map();
  const buildings = new Map();
  let lastSeq = -1;
  function reset() {
    for (const entity of buildings.values()) removeBuilding(entity);
    for (const entity of units.values()) removeUnit(entity);
    buildings.clear(); units.clear(); lastSeq = -1;
  }
  function apply(view) {
    if (!validateReplicationView(view)) throw new TypeError('Invalid replication view');
    if (view.seq <= lastSeq) return false;
    lastSeq = view.seq;
    const seenBuildings = new Set();
    for (const record of view.b) {
      seenBuildings.add(record.i);
      const localTeam = record.mn === 1
        ? (record.ow == null ? 'neutral' : localTeamForHostSide(record.ow, guestSide))
        : localTeamForHostSide(record.s, guestSide);
      const decoded = decodeBuilding(record);
      let entity = buildings.get(record.i);
      if (!entity) {
        entity = spawnBuilding(decoded, localTeam);
        buildings.set(record.i, entity);
      } else updateBuilding(entity, decoded, localTeam);
    }
    for (const [id, entity] of [...buildings]) {
      if (!seenBuildings.has(id)) { removeBuilding(entity); buildings.delete(id); }
    }
    const seenUnits = new Set();
    for (const record of view.u) {
      seenUnits.add(record.i);
      const localTeam = localTeamForHostSide(record.s, guestSide);
      const decoded = decodeUnit(record);
      let entity = units.get(record.i);
      if (!entity) {
        entity = spawnUnit(decoded, localTeam);
        units.set(record.i, entity);
      }
      updateUnit(entity, decoded, localTeam);
    }
    for (const [id, entity] of [...units]) {
      if (!seenUnits.has(id)) { removeUnit(entity); units.delete(id); }
    }
    const research = side => {
      const entry = view.res[side];
      if (!entry) return null;
      const factory = Number.isSafeInteger(entry.f) ? buildings.get(entry.f) || null : null;
      return { factory, factoryId: entry.f ?? null, level: entry.l, remaining: entry.r, cost: entry.c };
    };
    const otherSide = 1 - guestSide;
    const bankResearch = side => {
      const entry = view.br ? view.br[side] : null;
      if (!entry) return null;
      const factory = Number.isSafeInteger(entry.f) ? buildings.get(entry.f) || null : null;
      return { factory, factoryId: entry.f ?? null, level: entry.l, remaining: entry.r, cost: entry.c };
    };
    setMeta({
      time: view.t,
      paused: view.p === 1,
      economy: { player: view.e[guestSide], enemy: view.e[otherSide] },
      loanCooldown: { player: view.lc[guestSide], enemy: view.lc[otherSide] },
      tech: { player: view.tech[guestSide] ?? 0, enemy: view.tech[otherSide] ?? 0 },
      research: { player: research(guestSide), enemy: research(otherSide) },
      bankLevel: { player: view.bl ? (view.bl[guestSide] ?? 0) : 0, enemy: view.bl ? (view.bl[otherSide] ?? 0) : 0 },
      bankResearch: { player: bankResearch(guestSide), enemy: bankResearch(otherSide) },
    }, { units, buildings });
    return true;
  }
  return { apply, reset, units, buildings, get lastSeq() { return lastSeq; } };
}

// --- Checkpoint (host save/restore of its authoritative local simulation) ---

function encodeCheckpointUnit(u) {
  return {
    id: u.id, team: u.team, kind: u.kind,
    x: round(u.x), z: round(u.z), heading: round(u.heading, 4),
    hp: numberOrNull(u.hp), maxHp: numberOrNull(u.maxHp),
    level: Number.isInteger(u.t64Level) ? u.t64Level : null,
    t80Level: Number.isInteger(u.t80Level) ? u.t80Level : null,
    fireCooldown: round(u.fireCooldown ?? 0, 3),
    eraCharges: u.eraCharges ?? 0, maxEraCharges: u.maxEraCharges ?? 0,
    eraRechargeTimer: round(u.eraRechargeTimer ?? 0, 3),
    t64AmmoMode: u.t64AmmoMode === 'kombat' ? 'kombat' : 'bps',
    smokeCooldown: round(u.smokeCooldown ?? 0, 2),
    overdriveTimer: round(u.overdriveTimer ?? 0, 2),
    breakthroughTimer: round(u.breakthroughTimer ?? 0, 2),
    breakthroughCooldown: round(u.breakthroughCooldown ?? 0, 2),
    rpgAmmoMode: u.rpgAmmoMode === 'thermobaric' ? 'thermobaric' : 'heat',
    attackMove: !!u.attackMove,
    attackMoveDest: point(u.attackMoveDest),
    forcedTarget: !!u.forcedTarget,
    target: entityRef(u.target),
    path: Array.isArray(u.path) ? u.path.map(point).filter(Boolean) : [],
    repathTimer: round(u.repathTimer ?? 0, 2),
    buildTargetId: u.buildTarget && Number.isSafeInteger(u.buildTarget.id) ? u.buildTarget.id : 0,
    repairTargetId: u.repairTarget && Number.isSafeInteger(u.repairTarget.id) ? u.repairTarget.id : 0,
    guardAnchor: point(u.guardAnchor),
    ignoreBuildingId: Number.isSafeInteger(u.ignoreBuildingId) ? u.ignoreBuildingId : -1,
    ignoreBuildingTimer: round(u.ignoreBuildingTimer ?? 0, 2),
    autoScanTimer: round(u.autoScanTimer ?? 0, 2),
    isDeployingCrane: !!u.isDeployingCrane,
    inCover: !!u.inCover,
  };
}

function encodeCheckpointBuilding(b) {
  return {
    id: b.id, type: b.type, team: b.team,
    x: round(b.x), z: round(b.z), rotationY: round(b.rotationY, 4),
    hp: numberOrNull(b.hp), maxHp: numberOrNull(b.maxHp),
    isUnderConstruction: !!b.isUnderConstruction,
    constructProgress: round(b.constructProgress ?? 1, 4),
    queueList: Array.isArray(b.queueList) ? b.queueList.filter(v => typeof v === 'string').slice(0, 8) : [],
    queue: Math.max(0, Math.min(99, b.queue ?? 0)),
    buildProgress: round(b.buildProgress ?? 0, 4),
    spawnCounter: Math.max(0, Math.min(9999, b.spawnCounter ?? 0)),
    rallyPoint: point(b.rallyPoint),
    turretCooldown: round(b.turretCooldown ?? 0, 3),
    sentryCooldown: round(b.sentryCooldown ?? 0, 3),
  };
}

// Full host-only checkpoint (never sent to guests; uploaded to the trusted LAN
// server and returned to the host after reconnect).
export function createCheckpoint({ units, buildings, state, mapSize, teamTech = {}, teamResearch = {}, teamBankLevel = {}, teamBankResearch = {}, extra = {} }) {
  if (!units || !buildings || !state || !Array.isArray(units.units) || !Array.isArray(buildings.buildings)) throw new TypeError('Local battle is not ready');
  return {
    v: NET_CHECKPOINT_VERSION,
    mapSize: numberOrNull(mapSize),
    time: round(state.matchTime ?? 0, 3),
    economy: { player: round(buildings.economy?.player ?? 0, 2), enemy: round(buildings.economy?.enemy ?? 0, 2) },
    loanCooldown: { player: round(buildings.loanCooldown?.player ?? 0, 2), enemy: round(buildings.loanCooldown?.enemy ?? 0, 2) },
    tech: { player: teamTech.player ?? 0, enemy: teamTech.enemy ?? 0 },
    research: { player: encodeResearch(teamResearch.player), enemy: encodeResearch(teamResearch.enemy) },
    bankLevel: { player: Number.isInteger(teamBankLevel.player) ? teamBankLevel.player : 0, enemy: Number.isInteger(teamBankLevel.enemy) ? teamBankLevel.enemy : 0 },
    bankResearch: { player: encodeResearch(teamBankResearch.player), enemy: encodeResearch(teamBankResearch.enemy) },
    nextUnitId: units.nextId, nextBuildingId: buildings.nextId,
    stats: { playerLost: units.stats?.playerLost ?? 0, enemyDestroyed: units.stats?.enemyDestroyed ?? 0 },
    units: units.units.filter(u => u.alive).map(encodeCheckpointUnit),
    buildings: buildings.buildings.filter(b => b.alive).map(encodeCheckpointBuilding),
    extra: extra && typeof extra === 'object' ? JSON.parse(JSON.stringify(extra)) : {},
  };
}

export function validateCheckpoint(ck) {
  if (!ck || typeof ck !== 'object' || Array.isArray(ck)) return false;
  if (ck.v !== NET_CHECKPOINT_VERSION) return false;
  if (!Array.isArray(ck.units) || !Array.isArray(ck.buildings)) return false;
  if (ck.units.length > 1024 || ck.buildings.length > 512) return false;
  if (!ck.economy || !ck.loanCooldown || !Number.isFinite(ck.economy.player) || !Number.isFinite(ck.economy.enemy)) return false;
  if (!Number.isFinite(ck.time)) return false;
  if (ck.bankLevel !== undefined) {
    if (!ck.bankLevel || !['player', 'enemy'].every(t => Number.isInteger(ck.bankLevel[t]) && ck.bankLevel[t] >= 0 && ck.bankLevel[t] <= 5)) return false;
  }
  if (ck.bankResearch !== undefined && (!ck.bankResearch || typeof ck.bankResearch !== 'object' || Array.isArray(ck.bankResearch))) return false;
  for (const u of ck.units) {
    if (!u || !Number.isSafeInteger(u.id) || u.id < 1) return false;
    if (u.team !== 'player' && u.team !== 'enemy') return false;
    if (!UNIT_KINDS.has(u.kind)) return false;
    if (![u.x, u.z, u.heading, u.hp, u.maxHp].every(Number.isFinite)) return false;
    if (u.level !== null && u.level !== undefined && (!Number.isInteger(u.level) || u.level < 0 || u.level > 5)) return false;
    if (u.t80Level !== null && u.t80Level !== undefined && (!Number.isInteger(u.t80Level) || u.t80Level < 0 || u.t80Level > 3)) return false;
    if (!Array.isArray(u.path)) return false;
    if (u.target !== null && u.target !== undefined && !/^(unit|building):[1-9][0-9]{0,14}$/.test(u.target)) return false;
  }
  for (const b of ck.buildings) {
    if (!b || !Number.isSafeInteger(b.id) || b.id < 1) return false;
    if (b.team !== 'player' && b.team !== 'enemy' && b.team !== 'neutral') return false;
    if (!BUILDING_TYPES.has(b.type)) return false;
    if (![b.x, b.z, b.rotationY, b.hp, b.maxHp].every(Number.isFinite)) return false;
    if (!Array.isArray(b.queueList)) return false;
  }
  return true;
}

// Guest command helpers -------------------------------------------------------

export function chunkUnits(units, limit = 32) {
  const chunks = [];
  for (let i = 0; i < units.length; i += limit) chunks.push(units.slice(i, i + limit));
  return chunks;
}

export function refToTarget(ref) {
  if (typeof ref !== 'string') return null;
  const match = /^(unit|building):([1-9][0-9]{0,14})$/.exec(ref);
  if (!match) return null;
  return { kind: match[1], id: Number(match[2]) };
}

export const NET_COMMAND_ERRORS = Object.freeze({
  BAD_COMMAND: 'Невірний наказ.',
  BAD_UNITS: 'Невірний вибір підрозділів.',
  BAD_DESTINATION: 'Недосяжна точка.',
  BAD_TARGET: 'Ціль недоступна.',
  NOT_OWNER: 'Це не ваші підрозділи.',
  NO_COMPATIBLE_WEAPONS: 'Немає зброї проти цієї цілі.',
  NOT_PLAYING: 'Бій зараз не активний.',
  NOT_ENOUGH_RESOURCES: 'Недостатньо коштів.',
  NOT_AVAILABLE: 'Зараз недоступно.',
  HOST_OFFLINE: 'Власник гри тимчасово відсутній.',
  NO_MATCH: 'Бій неактивний.',
  TIMEOUT: 'Немає відповіді від власника гри.',
});
