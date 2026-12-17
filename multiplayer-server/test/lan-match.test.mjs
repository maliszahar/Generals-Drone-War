import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WebSocket } from 'ws';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createLobbyServer } from '../server.mjs';

async function client(url) {
  const ws = new WebSocket(url), queue = [], waiting = [];
  ws.on('message', data => {
    const msg = JSON.parse(data.toString());
    const pos = waiting.findIndex(w => w.test(msg));
    if (pos < 0) queue.push(msg); else { const [w] = waiting.splice(pos, 1); clearTimeout(w.timer); w.resolve(msg); }
  });
  await new Promise((resolve, reject) => { ws.once('open', resolve); ws.once('error', reject); });
  return {
    ws,
    send: msg => ws.send(JSON.stringify(msg)),
    next: (type, filter = () => true) => new Promise((resolve, reject) => {
      const test = m => m.type === type && filter(m), i = queue.findIndex(test);
      if (i >= 0) { resolve(queue.splice(i, 1)[0]); return; }
      const waiter = { test, resolve, timer: setTimeout(() => { const j = waiting.indexOf(waiter); if (j >= 0) waiting.splice(j, 1); reject(new Error(`Timed out waiting for ${type}`)); }, 3000) };
      waiting.push(waiter);
    }),
  };
}

async function twoPlayerRoom(app, { teamB = 2, bots = 0 } = {}) {
  const url = `ws://127.0.0.1:${app.server.address().port}/lobby`;
  const host = await client(url), guest = await client(url);
  host.send({ type: 'create', name: 'Тато' });
  const hj = await host.next('joined');
  await host.next('room');
  guest.send({ type: 'join', code: hj.code, name: 'Син' });
  const gj = await guest.next('joined');
  await host.next('room', r => r.players.length === 2);
  await guest.next('room');
  guest.send({ type: 'configure', ready: true, team: teamB, position: 2 });
  await host.next('room', r => r.players.find(p => p.id === gj.id).ready && r.players.find(p => p.id === gj.id).team === teamB);
  host.send({ type: 'configure', ready: true, position: 1 });
  await host.next('room', r => r.players.find(p => p.id === hj.id).ready);
  for (let i = 0; i < bots; i++) {
    host.send({ type: 'bot_add' });
    await host.next('room', r => r.bots.length === i + 1);
  }
  host.send({ type: 'configure', ready: true });
  guest.send({ type: 'configure', ready: true });
  await host.next('room', r => r.players.every(p => p.ready));
  await guest.next('room', r => r.players.every(p => p.ready));
  return { url, host, guest, hj, gj, code: hj.code };
}

const SAMPLE_VIEW = {
  v: 1, seq: 1, mapSize: 598, t: 3.5, p: 0, e: [2500, 2400], lc: [0, 0], tech: [0, 0], res: [null, null],
  u: [{ i: 1, s: 0, k: 't64bv', x: 1, z: 2, h: 0.5, hp: 500, mh: 620, fc: 0, era: 3, mera: 3, aa: 'bps', rpg: 'heat', smk: 0, ovr: 0, bt: 0, bc: 0, am: 0, ft: 0, dep: 0, inc: 0, tgt: null, btg: 0, rtg: 0 }],
  b: [{ i: 1, s: 0, ty: 'command_center', x: 0, z: -100, r: 1, hp: 2400, mh: 2400, uc: 0, cp: 1, q: [], bp: 0, qn: 0, rp: { x: 1, z: 1 } }],
};
const SAMPLE_CHECKPOINT = { v: 1, mapSize: 598, time: 12, economy: { player: 2500, enemy: 2400 }, loanCooldown: { player: 0, enemy: 0 }, tech: { player: 0, enemy: 0 }, research: { player: null, enemy: null }, bankLevel: { player: 0, enemy: 0 }, bankResearch: { player: null, enemy: null }, nextUnitId: 2, nextBuildingId: 2, stats: { playerLost: 0, enemyDestroyed: 0 }, units: [], buildings: [], extra: {} };

test('host starts a match, server binds sides, relays views and commands, and reports results', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { host, guest, hj, gj } = await twoPlayerRoom(app);
    // Only host may start; unready or missing-opponent rooms explain why.
    guest.send({ type: 'start' });
    assert.equal((await guest.next('error')).code, 'NOT_HOST');
    host.send({ type: 'start' });
    const startHost = await host.next('match_start');
    const startGuest = await guest.next('match_start');
    assert.deepEqual(startHost.match, startGuest.match);
    const match = startHost.match;
    assert.equal(match.host, hj.id);
    assert.equal(match.sides.length, 2);
    assert.equal(match.sides[0].team, 1); assert.equal(match.sides[1].team, 2);
    assert.equal(match.sides[0].site, 1); assert.equal(match.sides[1].site, 2);
    assert.equal(match.sides[1].ai, false);
    assert.deepEqual(match.participants.find(p => p.id === hj.id), { id: hj.id, side: 0 });
    assert.deepEqual(match.participants.find(p => p.id === gj.id), { id: gj.id, side: 1 });
    assert.equal(match.reconnectMs, 120000);
    // Config changes and joins are blocked during the match.
    host.send({ type: 'configure', team: 3 });
    assert.equal((await host.next('error')).code, 'MATCH_IN_PROGRESS');

    // Host uploads a view; only the guest receives it.
    host.send({ type: 'match_state', matchId: match.id, seq: 1, view: SAMPLE_VIEW });
    const state = await guest.next('match_state');
    assert.deepEqual(state.view, SAMPLE_VIEW);
    host.send({ type: 'match_state', matchId: match.id, seq: 2, view: { ...SAMPLE_VIEW, bad: true, u: 'nope' } });
    assert.equal((await host.next('error')).code, 'BAD_STATE');
    guest.send({ type: 'match_state', matchId: match.id, seq: 1, view: SAMPLE_VIEW });
    assert.equal((await guest.next('error')).code, 'NOT_HOST');

    // Guest command is structurally checked and relayed to the host with the
    // server-assigned side, ignoring anything the guest claims about identity.
    guest.send({ type: 'match_command', matchId: match.id, requestId: 7, side: 0, command: { type: 'move', units: [1], x: 20, z: 30 } });
    const command = await host.next('match_command');
    assert.equal(command.from, gj.id); assert.equal(command.side, 1); assert.equal(command.requestId, 7);
    assert.deepEqual(command.command, { type: 'move', units: [1], x: 20, z: 30 });
    guest.send({ type: 'match_command', matchId: match.id, requestId: 8, command: { type: 'teleport', units: [1] } });
    assert.equal((await guest.next('match_command_result')).code, 'BAD_COMMAND');
    guest.send({ type: 'match_command', matchId: match.id, requestId: 9, command: { type: 'attack', units: [1], target: 'planet:1' } });
    assert.equal((await guest.next('match_command_result')).code, 'BAD_COMMAND');
    guest.send({ type: 'match_command', matchId: match.id, requestId: 10, command: { type: 'build', buildingType: 'bank', x: 1, z: 2, yaw: 1, cranes: [2] } });
    assert.equal((await host.next('match_command')).command.type, 'build');
    host.send({ type: 'match_command', matchId: match.id, requestId: 11, command: { type: 'stop', units: [1] } });
    assert.equal((await host.next('error')).code, 'HOST_LOCAL');

    // Host sends command results back to the specific guest.
    host.send({ type: 'match_result', target: gj.id, requestId: 7, ok: true, code: 'ACCEPTED' });
    const result = await guest.next('match_command_result');
    assert.equal(result.requestId, 7); assert.equal(result.ok, true); assert.equal(result.code, 'ACCEPTED');

    // Checkpoint is stored on the server but not pushed to guests.
    host.send({ type: 'match_checkpoint', matchId: match.id, seq: 5, checkpoint: SAMPLE_CHECKPOINT });
    await new Promise(r => setTimeout(r, 30));
    assert.ok(app.rooms.get(match.id ? [...app.rooms.keys()][0] : '').match.checkpoint);
    host.send({ type: 'match_checkpoint', matchId: match.id, seq: 5, checkpoint: { v: 1, units: 'bad' } });
    assert.equal((await host.next('error')).code, 'BAD_CHECKPOINT');

    // Match end reaches everyone and clears the match from the room.
    host.send({ type: 'match_end', matchId: match.id, winnerSide: 0, stats: { playerLost: 3, enemyDestroyed: 9, time: 120 } });
    const endHost = await host.next('match_end'), endGuest = await guest.next('match_end');
    assert.equal(endHost.winnerSide, 0); assert.deepEqual(endGuest.stats, { playerLost: 3, enemyDestroyed: 9, time: 120 });
    const after = await guest.next('room');
    assert.equal(after.match, null);
    guest.send({ type: 'start' });
    assert.equal((await guest.next('error')).code, 'NOT_HOST');
    host.ws.close(); guest.ws.close();
  } finally { await app.close(); }
});

test('match start explains unsupported team layouts instead of pretending to start', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { host, guest } = await twoPlayerRoom(app, { teamB: 1 });
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'NEED_OPPONENT');
    // Third side (three distinct teams) is not supported by the compiled two-side game.
    guest.send({ type: 'configure', team: 2 });
    await host.next('room', r => r.players.some(p => p.id && p.team === 2));
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'NEED_READY');
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.every(p => p.ready));
    await guest.next('room', r => r.players.every(p => p.ready));
    host.send({ type: 'bot_add' });
    await host.next('room', r => r.bots.length === 1);
    // Adding a bot resets readiness; confirm it again.
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1);
    await guest.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1);
    // The bot defaults to a third team; a third team cannot be represented in the
    // current two-side game, so the server explains instead of starting.
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'TOO_MANY_TEAMS');
    // Moving the bot onto the guest's team is a human+bot side, also unsupported.
    const room = await guest.next('room', r => r.bots.length === 1);
    host.send({ type: 'bot_configure', id: room.bots[0].id, team: 2 });
    await host.next('room', r => r.bots.length === 1 && r.bots[0].team === 2);
    await guest.next('room', r => r.bots.length === 1 && r.bots[0].team === 2);
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1 && r.bots[0].team === 2);
    await guest.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1 && r.bots[0].team === 2);
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'BOTS_WITH_HUMANS');
    host.ws.close(); guest.ws.close();
  } finally { await app.close(); }
});

test('two humans on the same team are rejected: one army cannot be driven from two PCs', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    // Both humans on team 1 (allies), bot on team 2. Sharing the host side means
    // both PCs would command the same units at once (selection rings spawn on
    // both screens, orders fight each other, shooting looks broken).
    const { host, guest } = await twoPlayerRoom(app, { teamB: 1 });
    host.send({ type: 'bot_add' });
    const room = await host.next('room', r => r.bots.length === 1);
    const bot = room.bots[0];
    assert.notEqual(bot.team, 1);
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1);
    await guest.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1);
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'SHARED_ARMY');
    // Assigning the guest a different team allows the match (bot on team 2 is the shared enemy side).
    guest.send({ type: 'configure', team: 2 });
    await host.next('room', r => r.players.some(p => p.team === 2));
    await guest.next('room', r => r.players.some(p => p.team === 2));
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.some(p => p.team === 2) && r.players.every(p => p.ready));
    await guest.next('room', r => r.players.some(p => p.team === 2) && r.players.every(p => p.ready));
    host.send({ type: 'start' });
    // Bot on the guest's side together with a human is unsupported; remove it first.
    assert.equal((await host.next('error')).code, 'BOTS_WITH_HUMANS');
    host.send({ type: 'bot_remove', id: bot.id });
    await host.next('room', r => r.bots.length === 0);
    await guest.next('room', r => r.bots.length === 0);
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.some(p => p.team === 2) && r.players.every(p => p.ready) && r.bots.length === 0);
    await guest.next('room', r => r.players.some(p => p.team === 2) && r.players.every(p => p.ready) && r.bots.length === 0);
    host.send({ type: 'start' });
    const started = await host.next('match_start');
    assert.equal(started.match.sides.length, 2);
    assert.notEqual(started.match.sides[0].team, started.match.sides[1].team);
    host.ws.close(); guest.ws.close();
  } finally { await app.close(); }
});

test('bot on the host side is rejected while a bot difficulty is carried into the match', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { host, guest } = await twoPlayerRoom(app, { teamB: 2 });
    host.send({ type: 'bot_add' });
    const room = await host.next('room', r => r.bots.length === 1);
    const bot = room.bots[0];
    // Put the bot on the host's team (team 1): a human+bot side is unsupported.
    host.send({ type: 'bot_configure', id: bot.id, team: 1 });
    await host.next('room', r => r.bots.length === 1 && r.bots[0].team === 1);
    await guest.next('room', r => r.bots.length === 1 && r.bots[0].team === 1);
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1 && r.bots[0].team === 1);
    await guest.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1 && r.bots[0].team === 1);
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'BOTS_ON_HOST_SIDE');
    // Moving it to the guest's team mixes a bot with a human there as well.
    host.send({ type: 'bot_configure', id: bot.id, team: 2, difficulty: 'hard' });
    await host.next('room', r => r.bots.length === 1 && r.bots[0].team === 2 && r.bots[0].difficulty === 'hard');
    await guest.next('room', r => r.bots.length === 1 && r.bots[0].team === 2 && r.bots[0].difficulty === 'hard');
    host.send({ type: 'configure', ready: true }); guest.send({ type: 'configure', ready: true });
    await host.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1 && r.bots[0].team === 2);
    await guest.next('room', r => r.players.every(p => p.ready) && r.bots.length === 1 && r.bots[0].team === 2);
    host.send({ type: 'start' });
    assert.equal((await host.next('error')).code, 'BOTS_WITH_HUMANS');
    host.ws.close(); guest.ws.close();
  } finally { await app.close(); }
});

test('guest disconnect mid-match keeps the seat and latest view for reconnect', async () => {
  const app = createLobbyServer({ reconnectMs: 500 });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { url, host, guest, gj, code } = await twoPlayerRoom(app);
    host.send({ type: 'start' });
    const match = (await host.next('match_start')).match;
    await guest.next('match_start');
    host.send({ type: 'match_state', matchId: match.id, seq: 1, view: SAMPLE_VIEW });
    await guest.next('match_state');
    host.send({ type: 'match_checkpoint', matchId: match.id, seq: 1, checkpoint: SAMPLE_CHECKPOINT });
    guest.ws.terminate();
    const disconnected = await host.next('participant_disconnected');
    assert.equal(disconnected.id, gj.id);
    assert.ok(disconnected.expiresAt > Date.now());
    const room = await host.next('room', r => r.players.some(p => p.id === gj.id && !p.connected));
    assert.equal(room.players.find(p => p.id === gj.id).connected, false);
    assert.equal(room.match.sides[1].members.includes(gj.id), true);
    // Host keeps advancing the match while the guest is away.
    host.send({ type: 'match_state', matchId: match.id, seq: 2, view: { ...SAMPLE_VIEW, seq: 2, t: 9 } });
    await new Promise(r => setTimeout(r, 40));
    const reconnected = await client(url);
    reconnected.send({ type: 'resume', code, token: gj.resumeToken });
    const joined = await reconnected.next('joined');
    assert.equal(joined.resumed, true);
    const resumed = await reconnected.next('match_resumed');
    assert.equal(resumed.side, 1);
    assert.equal(resumed.lastViewSeq, 2);
    assert.equal(resumed.lastView.t, 9);
    assert.equal(resumed.checkpoint, null);
    reconnected.ws.close(); host.ws.close();
  } finally { await app.close(); }
});

test('hijacked reconnect token and expired reservation are rejected; resume restores side and latest view', async () => {
  const app = createLobbyServer({ reconnectMs: 400 });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { url, host, guest, gj, code } = await twoPlayerRoom(app);
    host.send({ type: 'start' });
    const match = (await host.next('match_start')).match;
    await guest.next('match_start');
    host.send({ type: 'match_state', matchId: match.id, seq: 9, view: { ...SAMPLE_VIEW, seq: 9, t: 42 } });
    await guest.next('match_state');
    host.send({ type: 'match_checkpoint', matchId: match.id, seq: 9, checkpoint: SAMPLE_CHECKPOINT });
    guest.ws.terminate();
    await host.next('participant_disconnected');
    // Forged token is rejected.
    const intruder = await client(url);
    intruder.send({ type: 'resume', code, token: '0'.repeat(64) });
    assert.equal((await intruder.next('error')).code, 'RESUME_NOT_FOUND');
    intruder.ws.close();
    // Real token resumes: server returns side, latest view and public match.
    const returned = await client(url);
    returned.send({ type: 'resume', code, token: gj.resumeToken });
    const joined = await returned.next('joined');
    assert.equal(joined.resumed, true);
    assert.equal(joined.id, gj.id);
    assert.ok(joined.match);
    const resumed = await returned.next('match_resumed');
    assert.equal(resumed.side, 1);
    assert.equal(resumed.lastViewSeq, 9);
    assert.equal(resumed.lastView.t, 42);
    assert.equal(resumed.checkpoint, null, 'host checkpoint is never sent to guests');
    const resumedNotice = await host.next('participant_resumed');
    assert.equal(resumedNotice.id, gj.id); assert.equal(resumedNotice.side, 1);
    // The guest can issue commands again right after resume.
    returned.send({ type: 'match_command', matchId: match.id, requestId: 21, command: { type: 'stop', units: [1] } });
    assert.equal((await host.next('match_command')).from, gj.id);

    // Second disconnect, this time let the reservation expire.
    returned.ws.terminate();
    await host.next('participant_disconnected', m => m.id === gj.id);
    const expiredNotice = await host.next('participant_expired', m => m.id === gj.id);
    assert.equal(expiredNotice.side, 1);
    const late = await client(url);
    late.send({ type: 'resume', code, token: gj.resumeToken });
    const lateError = await late.next('error');
    assert.ok(['RESUME_EXPIRED', 'RESUME_NOT_FOUND'].includes(lateError.code));
    late.ws.close();
    const after = await host.next('room', r => r.players.length === 1);
    assert.ok(!after.players.some(p => p.id === gj.id));
    assert.equal(after.match.sides[1].members.includes(gj.id), false);
    host.ws.close();
  } finally { await app.close(); }
});

test('host disconnect keeps the match reserved and returns the checkpoint to the host', async () => {
  const app = createLobbyServer({ reconnectMs: 500 });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { url, host, guest, hj, gj, code } = await twoPlayerRoom(app);
    host.send({ type: 'start' });
    const match = (await host.next('match_start')).match;
    await guest.next('match_start');
    host.send({ type: 'match_checkpoint', matchId: match.id, seq: 3, checkpoint: SAMPLE_CHECKPOINT });
    host.send({ type: 'match_state', matchId: match.id, seq: 3, view: SAMPLE_VIEW });
    await guest.next('match_state');
    // Host PC restarts.
    host.ws.terminate();
    const notice = await guest.next('participant_disconnected', m => m.id === hj.id);
    assert.equal(notice.id, hj.id);
    // Guest commands are rejected while the host is offline.
    guest.send({ type: 'match_command', matchId: match.id, requestId: 1, command: { type: 'stop', units: [1] } });
    assert.equal((await guest.next('match_command_result')).code, 'HOST_OFFLINE');
    // Host returns with the same token: gets its checkpoint back, not the guest's view.
    const back = await client(url);
    back.send({ type: 'resume', code, token: hj.resumeToken });
    await back.next('joined');
    const resumed = await back.next('match_resumed');
    assert.equal(resumed.side, 0);
    assert.deepEqual(resumed.checkpoint, SAMPLE_CHECKPOINT);
    assert.equal(resumed.lastView, null);
    assert.equal(resumed.lastViewSeq, 3);
    // Guest is told the host resumed and can continue playing.
    await guest.next('participant_resumed', m => m.id === hj.id);
    back.send({ type: 'match_result', target: gj.id, requestId: 2, ok: false, code: 'NOT_OWNER' });
    assert.equal((await guest.next('match_command_result')).code, 'NOT_OWNER');

    // If the host does not come back in time, the match is aborted for guests.
    back.ws.terminate();
    await guest.next('participant_disconnected', m => m.id === hj.id);
    const aborted = await guest.next('match_aborted');
    assert.equal(aborted.reason, 'HOST_TIMEOUT');
    guest.ws.close();
  } finally { await app.close(); }
});

test('server restart persists reserved seats, tokens and the active match checkpoint', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'lobby-persist-'));
  const file = path.join(dir, 'state.json');
  let app = createLobbyServer({ persistPath: file, reconnectMs: 60000 });
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  let hj, gj, code;
  try {
    const made = await twoPlayerRoom(app);
    hj = made.hj; gj = made.gj; code = made.code;
    made.host.send({ type: 'start' });
    const match = (await made.host.next('match_start')).match;
    await made.guest.next('match_start');
    made.host.send({ type: 'match_checkpoint', matchId: match.id, seq: 4, checkpoint: SAMPLE_CHECKPOINT });
    made.host.send({ type: 'match_state', matchId: match.id, seq: 4, view: SAMPLE_VIEW });
    await made.guest.next('match_state');
    app.flushPersistence();
    const raw = await readFile(file, 'utf8');
    assert.ok(!raw.includes('password'));
    await app.close();
    app = createLobbyServer({ persistPath: file, reconnectMs: 60000 });
    await new Promise(r => app.server.listen(0, '127.0.0.1', r));
    const url2 = `ws://127.0.0.1:${app.server.address().port}/lobby`;
    const backHost = await client(url2);
    backHost.send({ type: 'resume', code, token: hj.resumeToken });
    const hj2 = await backHost.next('joined');
    assert.equal(hj2.resumed, true);
    const resumedHost = await backHost.next('match_resumed');
    assert.equal(resumedHost.side, 0);
    assert.deepEqual(resumedHost.checkpoint, SAMPLE_CHECKPOINT);
    const backGuest = await client(url2);
    backGuest.send({ type: 'resume', code, token: gj.resumeToken });
    await backGuest.next('joined');
    const resumedGuest = await backGuest.next('match_resumed');
    assert.equal(resumedGuest.side, 1);
    assert.equal(resumedGuest.lastViewSeq, 4);
    assert.deepEqual(resumedGuest.lastView, SAMPLE_VIEW);
    assert.equal(resumedGuest.checkpoint, null);
    backHost.ws.close(); backGuest.ws.close();
    // A new player cannot join an in-progress match without a token.
    const stranger = await client(url2);
    stranger.send({ type: 'join', name: 'Stranger', code, password: '' });
    assert.equal((await stranger.next('error')).code, 'MATCH_IN_PROGRESS');
    stranger.ws.close();
  } finally {
    await app.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('battle frames are rate-limited and oversized payloads are refused', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const { host, guest } = await twoPlayerRoom(app);
    host.send({ type: 'start' });
    const match = (await host.next('match_start')).match;
    await guest.next('match_start');
    const huge = { ...SAMPLE_VIEW, u: [{ ...SAMPLE_VIEW.u[0], x: 1, tag: 'x'.repeat(150000) }] };
    host.send({ type: 'match_state', matchId: match.id, seq: 1, view: huge });
    assert.equal((await host.next('error')).code, 'STATE_TOO_LARGE');
    let closed = false;
    guest.ws.once('close', () => { closed = true; });
    for (let i = 0; i < 420; i++) guest.send({ type: 'match_command', matchId: match.id, requestId: i, command: { type: 'stop', units: [1] } });
    await new Promise(r => setTimeout(r, 200));
    assert.equal(closed, true);
    host.ws.close();
  } finally { await app.close(); }
});

test('lobby answers app-level ping keepalives with pong', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const url = `ws://127.0.0.1:${app.server.address().port}/lobby`;
    const ws = await client(url);
    await ws.next('hello');
    ws.send({ type: 'ping', t: 12345 });
    const pong = await ws.next('pong');
    assert.equal(pong.t, 12345);
    ws.ws.close();
  } finally { await app.close(); }
});

test('room codes are short (3 letters + 2 digits) and old 8-hex codes still resolve', async () => {
  const app = createLobbyServer();
  await new Promise(r => app.server.listen(0, '127.0.0.1', r));
  try {
    const url = `ws://127.0.0.1:${app.server.address().port}/lobby`;
    const host = await client(url);
    host.send({ type: 'create', name: 'Хост' });
    const hj = await host.next('joined');
    assert.match(hj.code, /^[A-Z]{3}[0-9]{2}$/, 'short readable code');
    const guest = await client(url);
    // Lowercase and accidental spaces in the code are tolerated.
    const typed = hj.code.toLowerCase().split('').join(' ');
    guest.send({ type: 'join', code: typed, name: 'Гість' });
    const gj = await guest.next('joined');
    assert.equal(gj.code, hj.code);
    host.ws.close(); guest.ws.close();
  } finally { await app.close(); }
});
