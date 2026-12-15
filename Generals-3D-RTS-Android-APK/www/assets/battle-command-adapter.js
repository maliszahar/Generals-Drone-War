// Experimental local-game command adapter, not a network protocol or authorization service.
// The caller, not any incoming command, chooses the locally controlled side.
export function createLocalCommandAdapter({ units, buildings, state, team, mapSize }) {
  if (!units || !buildings || !state || !['player', 'enemy'].includes(team) || !Number.isFinite(mapSize) || mapSize <= 16) throw new TypeError('Invalid local command adapter');
  const outcome = (ok, code) => ({ ok, code });
  const getRef = (id, prefix, list) => {
    if (typeof id !== 'string' || !(new RegExp(`^${prefix}:[1-9][0-9]{0,14}$`)).test(id)) return null;
    return list.find(entity => Number.isSafeInteger(entity.id) && `${prefix}:${entity.id}` === id) || null;
  };
  const targetRef = id => getRef(id, 'unit', units.units) || getRef(id, 'building', buildings.buildings);
  const boundary = mapSize / 2 - 8;
  return Object.freeze({
    execute(command) {
      if (!state.ready || state.paused || state.ended) return outcome(false, 'NOT_PLAYING');
      if (!command || typeof command !== 'object' || Array.isArray(command) || !['move', 'attack', 'stop'].includes(command.type)) return outcome(false, 'BAD_COMMAND');
      if (!Array.isArray(command.units) || command.units.length < 1 || command.units.length > 32 || new Set(command.units).size !== command.units.length) return outcome(false, 'BAD_UNITS');
      const selected = command.units.map(id => getRef(id, 'unit', units.units));
      if (selected.some(unit => !unit || !unit.alive || unit.team !== team)) return outcome(false, 'NOT_OWNER');
      if (command.type === 'move') {
        if (!Number.isFinite(command.x) || !Number.isFinite(command.z) || Math.abs(command.x) > boundary || Math.abs(command.z) > boundary || (command.attackMove !== undefined && typeof command.attackMove !== 'boolean')) return outcome(false, 'BAD_DESTINATION');
        units.issueMoveOrder(selected, command.x, command.z, !!command.attackMove);
      } else if (command.type === 'attack') {
        const target = targetRef(command.target);
        if (!target || !target.alive || target.team === team) return outcome(false, 'BAD_TARGET');
        if (selected.every(unit => unit.isCrane || ((unit.kind === 'rpg7' || unit.kind === 'javelin') && target.isInfantry))) return outcome(false, 'NO_COMPATIBLE_WEAPONS');
        units.issueAttackTarget(selected, target);
      } else units.issueStopOrder(selected);
      return outcome(true, 'ACCEPTED');
    },
  });
}
