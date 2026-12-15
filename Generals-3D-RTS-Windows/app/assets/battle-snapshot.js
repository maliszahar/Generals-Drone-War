// Read-only, opt-in diagnostics for the current LOCAL game's state.
// This does not apply state, send data, or enable multiplayer.
const numberOrNull = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
const point = value => value && Number.isFinite(value.x) && Number.isFinite(value.z) ? { x: value.x, z: value.z } : null;
const entityRef = value => value && Number.isSafeInteger(value.id) && (value.kind === 'building' || typeof value.isCrane === 'boolean')
  ? `${value.kind === 'building' ? 'building' : 'unit'}:${value.id}` : null;

export function createLocalBattleSnapshot({ units, buildings, state, mapSize }) {
  if (!units || !buildings || !state || !Array.isArray(units.units) || !Array.isArray(buildings.buildings)) throw new TypeError('Local battle is not ready');
  const snapshot = {
    version: 1,
    purpose: 'local-diagnostics-only',
    mapSize: numberOrNull(mapSize),
    time: numberOrNull(state.matchTime),
    paused: !!state.paused,
    ended: !!state.ended,
    // These keys are the two sides of the existing local game, not multiplayer slots.
    economy: { player: numberOrNull(buildings.economy?.player), enemy: numberOrNull(buildings.economy?.enemy) },
    loanCooldown: { player: numberOrNull(buildings.loanCooldown?.player), enemy: numberOrNull(buildings.loanCooldown?.enemy) },
    t64TechLevel: numberOrNull(buildings.t64TechLevel),
    units: units.units.map(u => ({
      id: `unit:${u.id}`, team: u.team, type: u.kind,
      x: numberOrNull(u.x), z: numberOrNull(u.z), heading: numberOrNull(u.heading),
      hp: numberOrNull(u.hp), maxHp: numberOrNull(u.maxHp), alive: !!u.alive,
      target: entityRef(u.target), path: Array.isArray(u.path) ? u.path.map(point).filter(Boolean) : [],
      attackMove: !!u.attackMove, attackMoveDest: point(u.attackMoveDest),
      level: numberOrNull(u.t64Level), cooldown: numberOrNull(u.fireCooldown),
    })),
    buildings: buildings.buildings.map(b => ({
      id: `building:${b.id}`, team: b.team, type: b.type,
      x: numberOrNull(b.x), z: numberOrNull(b.z), heading: numberOrNull(b.rotationY),
      hp: numberOrNull(b.hp), maxHp: numberOrNull(b.maxHp), alive: !!b.alive,
      underConstruction: !!b.isUnderConstruction, constructProgress: numberOrNull(b.constructProgress),
      queue: Array.isArray(b.queueList) ? b.queueList.filter(v => typeof v === 'string').slice() : [],
      buildProgress: numberOrNull(b.buildProgress), rallyPoint: point(b.rallyPoint),
    })),
  };
  return snapshot;
}
