/**
 * Experimental, isolated authoritative simulation core.
 * Not connected to the shipped Three.js game or lobby; not a playable mode.
 * All distances, combat statistics and spawns here are test fixtures only.
 * A single owner advances fixed ticks and broadcasts snapshots. No wall clock,
 * random numbers, browser objects, network credentials or client data are stored.
 */
const LIMIT = 160 * Math.sqrt(14) / 2 - 8;
const STEP = 0.1;
const MAX_UNITS = 128;
const ARCHETYPES = Object.freeze({
  scout: Object.freeze({ health: 100, speed: 12, range: 24, damage: 20, cooldown: 10 }),
  tank: Object.freeze({ health: 240, speed: 6, range: 28, damage: 30, cooldown: 15 }),
});
const finiteCoordinate = n => typeof n === 'number' && Number.isFinite(n) && Math.abs(n) <= LIMIT;
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,40}$/.test(id);

export function createBattleCore({ players, units }) {
  if (!Array.isArray(players) || players.length < 2 || players.length > 3 || !Array.isArray(units) || units.length > MAX_UNITS) throw new TypeError('Invalid test battle');
  const teams = new Map();
  for (const p of players) {
    if (!p || !validId(p.id) || teams.has(p.id) || !Number.isInteger(p.team) || p.team < 1 || p.team > 6) throw new TypeError('Invalid player');
    teams.set(p.id, p.team);
  }
  const entities = new Map();
  for (const input of units) {
    const spec = input && Object.hasOwn(ARCHETYPES, input.type) ? ARCHETYPES[input.type] : null;
    if (!spec || !validId(input.id) || entities.has(input.id) || !teams.has(input.owner) || !finiteCoordinate(input.x) || !finiteCoordinate(input.z)) throw new TypeError('Invalid unit');
    entities.set(input.id, { id: input.id, owner: input.owner, type: input.type, x: input.x, z: input.z, hp: spec.health, cooldown: 0, order: null });
  }
  let tick = 0;
  const result = (ok, code) => ({ ok, code });
  function command(actor, data) {
    if (!teams.has(actor)) return result(false, 'UNKNOWN_PLAYER');
    if (!data || typeof data !== 'object' || Array.isArray(data) || !['move', 'attack', 'stop'].includes(data.type)) return result(false, 'BAD_COMMAND');
    if (!Array.isArray(data.units) || data.units.length < 1 || data.units.length > 32 || new Set(data.units).size !== data.units.length) return result(false, 'BAD_UNITS');
    const selected = data.units.map(id => entities.get(id));
    if (selected.some(u => !u || u.hp <= 0 || u.owner !== actor)) return result(false, 'NOT_OWNER');
    let order = null;
    if (data.type === 'move') {
      if (!finiteCoordinate(data.x) || !finiteCoordinate(data.z)) return result(false, 'BAD_DESTINATION');
      order = { type: 'move', x: data.x, z: data.z };
    } else if (data.type === 'attack') {
      const target = entities.get(data.target);
      if (!target || target.hp <= 0 || teams.get(target.owner) === teams.get(actor)) return result(false, 'BAD_TARGET');
      order = { type: 'attack', target: target.id };
    }
    // Validate the entire command first: never partially apply a mixed selection.
    for (const u of selected) u.order = order && { ...order };
    return result(true, 'ACCEPTED');
  }
  function advance() {
    tick++;
    // Collect simultaneous damage to avoid iteration-order advantages.
    const damage = new Map();
    for (const unit of entities.values()) {
      if (unit.hp <= 0) continue;
      const spec = ARCHETYPES[unit.type];
      if (unit.cooldown > 0) unit.cooldown--;
      if (!unit.order) continue;
      let destination = unit.order;
      if (unit.order.type === 'attack') {
        const target = entities.get(unit.order.target);
        if (!target || target.hp <= 0 || teams.get(target.owner) === teams.get(unit.owner)) { unit.order = null; continue; }
        const distance = Math.hypot(target.x - unit.x, target.z - unit.z);
        if (distance <= spec.range) {
          if (unit.cooldown === 0) { damage.set(target.id, (damage.get(target.id) || 0) + spec.damage); unit.cooldown = spec.cooldown; }
          continue;
        }
        destination = target;
      }
      const dx = destination.x - unit.x, dz = destination.z - unit.z, distance = Math.hypot(dx, dz);
      const travel = Math.min(distance, spec.speed * STEP);
      if (distance > 0) { unit.x += dx / distance * travel; unit.z += dz / distance * travel; }
      if (unit.order.type === 'move' && distance <= spec.speed * STEP) unit.order = null;
    }
    for (const [id, amount] of damage) { const u = entities.get(id); u.hp = Math.max(0, u.hp - amount); if (u.hp === 0) u.order = null; }
  }
  function snapshot() {
    // No object returned here aliases mutable simulation state.
    return { tick, players: [...teams].map(([id, team]) => ({ id, team })), units: [...entities.values()].map(u => ({ ...u, order: u.order && { ...u.order } })) };
  }
  return Object.freeze({ command, advance, snapshot });
}
