import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
// Resolve the WebSocket library: normal npm install first, then the copy bundled
// in ./vendor/ws so the server also starts without an internet connection.
let WebSocketServer, WebSocket;
try {
  ({ WebSocketServer, WebSocket } = await import('ws'));
} catch {
  ({ WebSocketServer, WebSocket } = await import('./vendor/ws/wrapper.mjs'));
}
import { fileURLToPath } from 'node:url';
import { networkInterfaces } from 'node:os';
import fs from 'node:fs';
import path from 'node:path';

// LAN lobby + host-authoritative match relay.
// The server never simulates the battle. The room owner ("host") runs the real
// local game simulation, uploads compact view snapshots for the other players
// and checkpoints for its own reconnect. The server assigns each participant a
// side (0 = host's team, 1 = the opposing team), relays commands to the host
// and reserves seats for reconnectMs (at least 2 minutes) after a disconnect.

const MAX_LOBBY_PAYLOAD = 1024;
const MAX_BATTLE_PAYLOAD = 524288;
const MATCH_VIEW_LIMIT = 140000; // serialized JSON characters
const MATCH_CHECKPOINT_LIMIT = 600000;
const COMMAND_LIMIT = 16000;
const POSITIONS_AVAILABLE = 3;
// Map registry: how many bots fit depends on the map. "Три рубежі" has 3 base
// sites, so 1 player can face up to 2 bots (each with its own base). The planned
// 6-player map raises these limits to 5 bots automatically.
const CURRENT_MAP = { id: 'tri-rubizhi', name: 'Три рубежі', positions: POSITIONS_AVAILABLE };
const MAX_BOTS_FOR_MAP = Math.max(1, CURRENT_MAP.positions - 1);

export function createLobbyServer({
  maxRooms = 128,
  reconnectMs = 120000,
  allowExperimentalBridge = false,
  persistPath = null,
} = {}) {
  if (!Number.isFinite(reconnectMs) || reconnectMs < 1) throw new TypeError('reconnectMs must be positive');
  const effectiveReconnectMs = Math.max(reconnectMs, 1);
  const rooms = new Map();
  const colors = ['blue', 'red', 'green', 'yellow', 'purple', 'orange'];
  const members = room => [...room.players.values(), ...room.bots.values()];
  const clearReady = room => { for (const p of room.players.values()) p.ready = false; };
  const freeColor = room => colors.find(c => !members(room).some(p => p.color === c));
  const hostAddresses = () => [...new Set(Object.values(networkInterfaces()).flat()
    .filter(info => info && info.family === 'IPv4' && !info.internal)
    .map(info => info.address))];

  // ---------------------------------------------------------------------------
  // Optional disk persistence (rooms, reserved seats, active match checkpoints).
  // Written atomically with a small debounce. Password is intentionally not
  // persisted; it is only needed to join a lobby room before a match starts.
  // ---------------------------------------------------------------------------
  let persistTimer = null;
  function serializeState() {
    return {
      v: 1,
      playerStats: [...playerStats.entries()],
      rooms: [...rooms.values()].map(room => ({
        code: room.code,
        host: room.host,
        players: [...room.players.values()].map(p => ({
          id: p.id, name: p.name, position: p.position, team: p.team, army: p.army,
          color: p.color, resumeToken: p.resumeToken,
          connected: !!p.ws, expiresAt: p.ws ? null : p.expiresAt,
        })),
        bots: [...room.bots.values()],
        match: room.match ? {
          id: room.match.id, startedAt: room.match.startedAt,
          sides: room.match.sides, participants: [...room.match.participants],
          lastView: room.match.lastView, lastViewSeq: room.match.lastViewSeq,
          checkpoint: room.match.checkpoint, checkpointSeq: room.match.checkpointSeq,
        } : null,
      })),
    };
  }
  function writePersistedNow() {
    if (!persistPath) return;
    try {
      const tmp = `${persistPath}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(serializeState()));
      fs.renameSync(tmp, persistPath);
    } catch (err) {
      console.error('Could not persist lobby state:', err.message);
    }
  }
  // T21: per-player statistics (aggregated on the server) + rematch flow
  const playerStats = new Map();
  const REMATCH_WINDOW_MS = 30000;
  const getStat = (name) => { let st = playerStats.get(name); if (!st) { st = { played: 0, won: 0, lost: 0, vsWins: 0 }; playerStats.set(name, st); } return st; };
  function clearRematch(room) {
    if (room.rematch) {
      if (room.rematch.timer) { clearTimeout(room.rematch.timer); room.rematch.timer = null; }
      room.rematch = null;
    }
  }
  function rematchJoiners(room) {
    const rm = room.rematch;
    return rm ? [...rm.joined].map(id => { const p = room.players.get(id); return p ? { id: p.id, name: p.name || '' } : null; }).filter(Boolean) : [];
  }
  function checkRematchEarly(room) {
    const rm = room.rematch;
    if (!rm) return;
    const others = [...room.players.values()].filter(p => p.id !== rm.initiator);
    if (others.length === 0 || others.every(p => rm.joined.has(p.id) || rm.declined.has(p.id))) finishRematch(room);
  }
  function finishRematch(room) {
    const rm = room.rematch;
    if (!rm) return;
    const joiners = [...rm.joined].filter(id => room.players.has(id));
    const initiator = rm.initiator;
    clearRematch(room);
    if (joiners.length < 2) {
      for (const p of room.players.values()) send(p.ws, { type: 'rematch_cancelled', reason: 'NO_JOINERS' });
      return;
    }
    const humans = joiners.map(id => room.players.get(id)).filter(Boolean);
    const bots = [...room.bots.values()];
    const newHost = humans.find(p => p.id === initiator) || humans[0];
    if (room.host !== newHost.id) room.host = newHost.id;
    for (const p of room.players.values()) p.ready = false;
    const built = buildBotMatch(room, humans, bots, newHost);
    if (built.error) {
      for (const p of room.players.values()) send(p.ws, { type: 'rematch_cancelled', reason: built.error[0], message: built.error[1] });
      return;
    }
    room.match = built.match;
    const publicM = publicMatch(room);
    for (const p of room.players.values()) {
      if (joiners.includes(p.id)) {
        send(p.ws, {
          type: 'rematch_start', match: publicM,
          youHost: p.id === room.host,
          youSide: room.match.participants.get(p.id) ?? 0,
          joiners: joiners.map(id => { const q = room.players.get(id); return { id, name: (q && q.name) || '' }; }),
        });
      } else {
        send(p.ws, { type: 'rematch_missed' });
      }
    }
    publish(room);
    schedulePersist();
  }
  function recordMatchStats(room, msg) {
    try {
      const results = msg.stats && Array.isArray(msg.stats.results) ? msg.stats.results : [];
      if (!results.length) return;
      const match = room.match;
      for (const r of results) {
        if (!r || typeof r.id !== 'string') continue;
        const p = room.players.get(r.id);
        const name = ((p && p.name) || (typeof r.name === 'string' ? r.name : '')).slice(0, 24);
        if (!name) continue;
        const st = getStat(name);
        st.played++;
        if (r.won) {
          st.won++;
          const sideIdx = Number.isSafeInteger(r.side) ? r.side : -1;
          const humanOpponent = match && sideIdx >= 0 && [...match.participants.entries()].some(([pid, sidx]) => pid !== r.id && sidx !== sideIdx && room.players.has(pid));
          if (humanOpponent) st.vsWins++;
        } else st.lost++;
      }
      schedulePersist();
    } catch (err) { console.error('recordMatchStats:', err.message); }
  }
  function schedulePersist() {
    if (!persistPath || persistTimer) return;
    persistTimer = setTimeout(() => { persistTimer = null; writePersistedNow(); }, 300);
    persistTimer.unref?.();
  }
  function scheduleExpiry(room, player) {
    if (player.expiryTimer) clearTimeout(player.expiryTimer);
    const remaining = Math.max(0, (player.expiresAt || 0) - Date.now());
    player.expiryTimer = setTimeout(() => {
      if (!player.ws) expirePlayer(room, player);
    }, remaining);
    player.expiryTimer.unref?.();
  }
  function restorePersisted() {
    if (!persistPath || !fs.existsSync(persistPath)) return;
    let data;
    try { data = JSON.parse(fs.readFileSync(persistPath, 'utf8')); } catch { return; }
    if (!data || data.v !== 1 || !Array.isArray(data.rooms)) return;
    if (Array.isArray(data.playerStats)) {
      for (const entry of data.playerStats) {
        if (!Array.isArray(entry) || typeof entry[0] !== 'string' || !entry[0] || !entry[1] || typeof entry[1] !== 'object') continue;
        const v = entry[1];
        playerStats.set(entry[0].slice(0, 24), {
          played: Number.isFinite(v.played) ? v.played : 0,
          won: Number.isFinite(v.won) ? v.won : 0,
          lost: Number.isFinite(v.lost) ? v.lost : 0,
          vsWins: Number.isFinite(v.vsWins) ? v.vsWins : 0,
        });
      }
    }
    const now = Date.now();
    for (const src of data.rooms) {
      if (!src || typeof src.code !== 'string' || !isValidCode(src.code)) continue;
      const room = { code: src.code, host: src.host, password: '', players: new Map(), bots: new Map(), match: null };
      for (const b of Array.isArray(src.bots) ? src.bots : []) {
        if (b && typeof b.id === 'string') room.bots.set(b.id, { ...b });
      }
      if (src.match && typeof src.match.id === 'string' && Array.isArray(src.match.sides)) {
        room.match = {
          id: src.match.id, startedAt: src.match.startedAt || now,
          sides: src.match.sides,
          participants: new Map(Array.isArray(src.match.participants) ? src.match.participants : []),
          lastView: src.match.lastView || null, lastViewSeq: src.match.lastViewSeq || 0,
          checkpoint: src.match.checkpoint || null, checkpointSeq: src.match.checkpointSeq || 0,
        };
      }
      let alive = 0;
      for (const p of Array.isArray(src.players) ? src.players : []) {
        if (!p || typeof p.id !== 'string' || typeof p.resumeToken !== 'string') continue;
        // Everyone is offline after a server restart. Give each player a fresh
        // reconnect window instead of dropping their seat immediately.
        const expiresAt = now + effectiveReconnectMs;
        const player = {
          id: p.id, name: String(p.name || 'Гравець').slice(0, 24), ws: null,
          position: p.position ?? null, team: Number.isInteger(p.team) ? p.team : 1,
          army: 'ukraine', color: colors.includes(p.color) ? p.color : 'blue',
          ready: false, resumeToken: p.resumeToken, expiresAt, expiryTimer: null,
        };
        room.players.set(player.id, player);
        scheduleExpiry(room, player);
        alive++;
      }
      if (room.host && !room.players.has(room.host) && room.players.size > 0) {
        room.host = room.players.keys().next().value;
      }
      if (!alive) continue;
      if (room.match) {
        // Drop participants whose seats already vanished.
        for (const [id] of room.match.participants) if (!room.players.has(id)) room.match.participants.delete(id);
      }
      rooms.set(room.code, room);
    }
  }

  // Simple browser diagnostics page so the host can verify the LAN server from
  // another PC without digging through firewall dialogs.
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const lanAddresses = () => {
    const all = hostAddresses();
    return all.length ? all : ['127.0.0.1'];
  };
  const startedAt = Date.now();
  function diagnosticsPage(req) {
    const lan = lanAddresses();
    const host = req.headers.host || '';
    const ipMatch = /^([0-9]{1,3}(?:\.[0-9]{1,3}){3})(?::([0-9]{1,5}))?$/.exec(host);
    const seenPort = ipMatch && ipMatch[2] ? Number(ipMatch[2]) : 8080;
    const shown = ipMatch && ipMatch[1] ? [ipMatch[1]] : lan;
    const links = shown.map(ip => `<li><a href="http://${escapeHtml(ip)}:${seenPort}/health">http://${escapeHtml(ip)}:${seenPort}/health</a>${ip === '127.0.0.1' ? '' : ' <span class="ok">← для другого ПК</span>'}</li>`).join('');
    return `<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Generals LAN server — перевірка</title>
<style>body{font:16px/1.55 system-ui,sans-serif;background:#0e1613;color:#eef2ea;margin:0;padding:24px;max-width:760px}
h1{font-size:1.3rem;margin:0 0 10px}.ok{background:#1d4a2c;color:#b6f5c8;padding:2px 8px;border-radius:999px;font-size:.85rem}
.bad{background:#5a1c16;color:#ffc4bb;padding:2px 8px;border-radius:999px;font-size:.85rem}
code{background:#172420;padding:1px 5px;border-radius:4px}li{margin:4px 0}a{color:#8fd3a6}
.card{background:#132019;border:1px solid #2b4235;border-radius:10px;padding:14px 16px;margin:12px 0}</style></head><body>
<h1>Generals 3D RTS — LAN-сервер працює <span class="ok">OK</span></h1>
<p>Цю сторінку відкрито з адресою <code>${escapeHtml(host)}</code>. Якщо ви бачите її <b>з другого ПК</b> — мережа й брандмауер налаштовані правильно, можна запускати гру.</p>
<div class="card"><b>Перевірка з другого ПК:</b><ul>${links}</ul></div>
<div class="card"><b>Кімнати зараз:</b> ${rooms.size} · <b>Гравців онлайн:</b> ${[...rooms.values()].reduce((n, room) => n + [...room.players.values()].filter(p => p.ws).length, 0)}<br>
<b>Сервер працює вже:</b> ${Math.round((Date.now() - startedAt) / 1000)} с · <b>Запитів до сервера:</b> ${accessLog.hits} · <b>Пристроїв у мережі:</b> ${accessLog.remoteSeen.size ? [...accessLog.remoteSeen].join(', ') : 'поки лише цей ПК'}</div>
<div class="card"><b>Якщо сторінка НЕ відкривається з другого ПК:</b>
<ol><li>Перевірте, що обидва ПК в одній Wi‑Fi/мережі (той самий роутер, не гостьова мережа).</li>
<li>На ПК-власника в Admin PowerShell: <code>netsh advfirewall firewall show rule name="Generals LAN 8080"</code> — має бути Enabled Yes, Profiles Private, LocalPort 8080, Action Allow.</li>
<li>Профіль мережі: <code>Get-NetConnectionProfile</code> — має бути <code>NetworkCategory : Private</code>. Якщо Public — перемкніть Wi‑Fi на Private (Параметри → Мережа → Wi‑Fi → ваша мережа) або запустіть <code>Allow-LAN-Firewall.bat</code> і погодьтеся на Public.</li>
<li>Перевірте, що в рядку вище показано саме той IP, який ви вводите (у вікні сервера — рядок <code>IPv4</code> з <code>ipconfig</code>).</li></ol></div>
</body></html>`;
  }
  // Lightweight diagnostics: the console shows whether ANY other PC reaches this server.
  const accessLog = { startedAt: Date.now(), hits: 0, last: null, remoteSeen: new Set() };
  const logAccess = req => {
    const addr = (req.socket && req.socket.remoteAddress) || '?';
    const clean = addr.replace(/^::ffff:/, '');
    const loopback = clean === '127.0.0.1' || clean === '::1' || clean === 'localhost';
    accessLog.hits += 1;
    if (accessLog.remoteSeen.has(clean)) return;
    accessLog.remoteSeen.add(clean);
    if (!loopback) {
      console.log(`[LAN] Connection from another device ${clean} at ${new Date().toLocaleTimeString()} — the network path works!`);
    }
  };
  const server = createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    logAccess(req);
    if (req.method === 'GET' && urlPath === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({
        service: 'steppe-lobby',
        onlineMatches: true,
        mode: 'lan-host-authoritative',
        maxUnitsPerCommand: 32,
      }));
    } else if (req.method === 'GET' && (urlPath === '/' || urlPath === '/status' || urlPath === '/lan')) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(diagnosticsPage(req));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  });
  const wss = new WebSocketServer({
    server,
    path: '/lobby',
    maxPayload: Math.max(MAX_BATTLE_PAYLOAD, 1048576),
    perMessageDeflate: false,
  });
  const send = (ws, message) => { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message)); };
  const error = (ws, code, message) => send(ws, { type: 'error', code, message });
  const publicMatch = room => room.match ? {
    id: room.match.id,
    startedAt: room.match.startedAt,
    host: room.host,
    sides: room.match.sides,
    participants: [...room.match.participants].map(([id, side]) => ({ id, side })),
    reconnectMs: effectiveReconnectMs,
  } : null;
  const publish = (room) => {
    const snapshot = {
      type: 'room', code: room.code, host: room.host,
      players: [...room.players.values()].map(p => ({
        id: p.id, name: p.name, position: p.position, team: p.team, army: p.army,
        color: p.color, ready: p.ready, connected: !!p.ws,
      })),
      bots: [...room.bots.values()].map(b => ({ ...b })),
      maxPlayers: 6, maxBots: MAX_BOTS_FOR_MAP, positionsAvailable: POSITIONS_AVAILABLE,
      map: room.mapMeta || null,
      map: CURRENT_MAP.name,
      mode: 'lan-host-authoritative', gameplayAvailable: true,
      match: publicMatch(room),
    };
    for (const player of room.players.values()) send(player.ws, snapshot);
  };
  const notifyMatch = (room, message, exceptId = null) => {
    if (!room.match) return;
    for (const p of room.players.values()) {
      if (p.id !== exceptId && room.match.participants.has(p.id)) send(p.ws, message);
    }
  };
  const abortMatch = (room, reason) => {
    if (!room.match) return;
    room.match = null;
    clearReady(room);
    for (const p of room.players.values()) send(p.ws, { type: 'match_aborted', reason });
    publish(room);
    schedulePersist();
  };
  function expirePlayer(room, player) {
    if (room.match) {
      const wasHost = room.host === player.id;
      const side = room.match.participants.get(player.id);
      if (wasHost) {
        removePlayer(room, player, { keepMatch: true });
        abortMatch(room, 'HOST_TIMEOUT');
        return;
      }
      if (side !== undefined) {
        removePlayer(room, player, { keepMatch: true });
        notifyMatch(room, { type: 'participant_expired', id: player.id, side });
        schedulePersist();
        return;
      }
    }
    removePlayer(room, player);
  }
  const removePlayer = (room, player, { keepMatch = false } = {}) => {
    if (player.expiryTimer) { clearTimeout(player.expiryTimer); player.expiryTimer = null; }
    room.players.delete(player.id);
    if (room.match) {
      room.match.participants.delete(player.id);
      for (const side of room.match.sides) {
        if (Array.isArray(side.members)) side.members = side.members.filter(id => id !== player.id);
      }
    }
    clearReady(room);
    if (room.players.size === 0) {
      rooms.delete(room.code);
      schedulePersist();
      return;
    }
    if (room.host === player.id) {
      if (room.match && !keepMatch) {
        room.host = room.players.keys().next().value;
        abortMatch(room, 'HOST_LEFT');
        return;
      }
      room.host = room.players.keys().next().value;
    }
    publish(room);
    schedulePersist();
  };
  const detach = (ws, reserve = false) => {
    const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
    ws.roomCode = null;
    if (!player || player.ws !== ws) return;
    if (room.debugBridge) { room.debugBridge = null; for (const p of room.players.values()) send(p.ws, { type: 'debug_bridge_closed' }); }
    if (!reserve || effectiveReconnectMs <= 0) {
      // Explicit leave: cancel any lobby seat or match seat for that player.
      const inMatch = !!room.match && room.match.participants.has(player.id);
      const wasHost = room.host === player.id;
      removePlayer(room, player, { keepMatch: true });
      if (inMatch) {
        if (wasHost) abortMatch(room, 'HOST_LEFT');
        else notifyMatch(room, { type: 'participant_left', id: player.id });
      }
      return;
    }
    player.ws = null; player.ready = false; clearReady(room);
    player.expiresAt = Date.now() + effectiveReconnectMs;
    player.expiryTimer = setTimeout(() => { if (!player.ws) expirePlayer(room, player); }, effectiveReconnectMs);
    player.expiryTimer.unref?.();
    if (room.match && room.match.participants.has(player.id)) {
      notifyMatch(room, { type: 'participant_disconnected', id: player.id, expiresAt: player.expiresAt });
    }
    publish(room);
    schedulePersist();
  };
  // Short, easy-to-dictate room codes: a short three-letter word plus two
  // digits (e.g. KOT47). Old 8-hex codes stay valid.
  const CODE_WORDS = [
    'KIT', 'PES', 'LIS', 'DIM', 'SAD', 'MED', 'LID', 'SIR', 'SOK', 'DUB',
    'MAK', 'RAK', 'BYK', 'VOL', 'SOM', 'SYR', 'HAI', 'ROB', 'RIF', 'SON',
    'NIZ', 'DAN', 'RIK', 'BAR', 'VAR', 'DOM', 'KIN', 'SIL', 'PIL', 'KAS',
    'BIR', 'LUX', 'MIR', 'TOR', 'LUH', 'BOR', 'SUD', 'YAR', 'TIK', 'SIV',
  ];
  const generateCode = () => {
    let code;
    do {
      const bytes = randomBytes(3);
      code = CODE_WORDS[bytes[0] % CODE_WORDS.length] + String(10 + (bytes[1] % 90));
    } while (rooms.has(code));
    return code;
  };
  const isValidCode = code => /^[A-Z0-9]{4,8}$/.test(code);
  const newMatchId = () => randomBytes(8).toString('hex');

  // Solo host + bots: one army per lobby team (host team first). Each bot gets
  // its own base site; bots may share teams or join the host team as allies.
  function buildBotMatch(room, humans, bots, host) {
    const teams = [...new Set([...humans, ...bots].map(m => m.team))].sort((a, b) => a - b);
    const humansPerTeam = new Map();
    for (const p of humans) humansPerTeam.set(p.team, (humansPerTeam.get(p.team) || 0) + 1);
    if ([...humansPerTeam.values()].some(c => c > 1)) {
      return { error: ['SHARED_ARMY', 'Двоє гравців в одній команді керуватимуть однією армією. Призначте різні команди.'] };
    }
    if (teams.length < 2) {
      return { error: ['NEED_OPPONENT', 'Потрібен супротивник — другий гравець або бот на іншій команді (наприклад 2 або 3).'] };
    }
    if (teams.length > POSITIONS_AVAILABLE) {
      return { error: ['TOO_MANY_TEAMS', `Карта «${CURRENT_MAP.name}» має ${POSITIONS_AVAILABLE} місця — не більше ${POSITIONS_AVAILABLE} різних команд (кожен за себе).`] };
    }
    const totalBases = humans.length + bots.length;
    if (totalBases > POSITIONS_AVAILABLE) {
      return { error: ['MAP_FULL', `На карті «${CURRENT_MAP.name}» (${POSITIONS_AVAILABLE} місця) вміщується не більше ${POSITIONS_AVAILABLE} армій — у кожного бота власна база.`] };
    }
    const validPositions = new Set(Array.from({ length: POSITIONS_AVAILABLE }, (_, i) => i + 1));
    const usedSites = new Set();
    const pickAvailable = (preferred) => {
      const candidates = Array.isArray(preferred) ? preferred : [preferred];
      for (const n of candidates) if (validPositions.has(n) && !usedSites.has(n)) { usedSites.add(n); return n; }
      const free = [...validPositions].find(n => !usedSites.has(n));
      if (free) { usedSites.add(free); return free; }
      return 1;
    };
    const sidesByTeam = [];
    for (const team of teams) {
      const members = humans.filter(p => p.team === team);
      const teamBots = bots.filter(b => b.team === team);
      const preferred = members.length ? members.map(p => p.position) : teamBots.map(b => b.position);
      const botList = [];
      let mainSite = null;
      if (members.length > 0 || teamBots.length === 0) {
        mainSite = pickAvailable(preferred);
      }
      for (const b of teamBots) {
        const site = pickAvailable(b.position ?? null);
        botList.push({ id: b.id, name: b.name, difficulty: b.difficulty, color: b.color, site });
      }
      sidesByTeam.push({
        team,
        site: mainSite ?? botList[0].site,
        ai: members.length === 0,
        difficulty: members.length === 0 ? (teamBots.find(b => (typeof b.difficulty === 'number') || ['easy', 'normal', 'hard'].includes(b.difficulty))?.difficulty ?? 'normal') : null,
        color: (members[0] && members[0].color) || (teamBots[0] && teamBots[0].color) || null,
        members: members.map(p => p.id),
        memberNames: Object.fromEntries(members.map(p => [p.id, p.name || ''])),
        bots: botList,
      });
    }
    sidesByTeam.sort((a, b) => (a.team === host.team ? -1 : b.team === host.team ? 1 : a.team - b.team));
    sidesByTeam.forEach((s, i) => { s.index = i; });
    const participants = new Map();
    sidesByTeam.forEach((s, i) => { for (const id of s.members) participants.set(id, i); });
    return {
      match: {
        id: newMatchId(), startedAt: Date.now(), sides: sidesByTeam, participants,
        lastView: null, lastViewSeq: 0, checkpoint: null, checkpointSeq: 0,
      },
      side1IsAi: sidesByTeam.slice(1).every(s => s.ai),
    };
  }

  // ---------------------------------------------------------------------------
  // Match start: map lobby teams onto the two sides supported by the compiled
  // game (side 0 = host's team, side 1 = the opposing team).
  // ---------------------------------------------------------------------------
  function buildMatch(room) {
    const humans = [...room.players.values()];
    const online = humans.filter(p => p.ws);
    const hasOpponent = humans.length >= 2 || room.bots.size >= 1;
    if (humans.length < 1) return { error: ['NEED_PLAYERS', 'Потрібен хоча б один гравець у кімнаті.'] };
    if (!hasOpponent) return { error: ['NEED_OPPONENT', 'Потрібен супротивник — другий гравець або бот на іншій команді.'] };
    if (online.length !== humans.length) return { error: ['PLAYER_OFFLINE', 'Дочекайтеся повернення всіх гравців.'] };
    if (!humans.every(p => p.ready)) return { error: ['NEED_READY', 'Усі гравці мають підтвердити готовність.'] };
    const host = room.players.get(room.host);
    const bots = [...room.bots.values()];
    // Flexible teams — every lobby team is its own army (host team first,
    // then 'enemy', 'enemy2', ...): humans, bots or both may fill the armies.
    return buildBotMatch(room, humans, bots, host);
  }

  // Validate and execute host-reported match traffic carefully. The host still
  // validates commands itself against its authoritative simulation.
  const isFiniteCoord = n => typeof n === 'number' && Number.isFinite(n) && Math.abs(n) <= 10000;
  const validIdList = list => Array.isArray(list) && list.length >= 1 && list.length <= 32
    && new Set(list).size === list.length
    && list.every(id => Number.isSafeInteger(id) && id >= 1);
  const validEntityRef = ref => typeof ref === 'string' && /^(unit|building):[1-9][0-9]{0,14}$/.test(ref);

  wss.on('connection', (ws, req) => {
    try {
      const remote = ((req && req.socket && req.socket.remoteAddress) || '').replace(/^::ffff:/, '');
      if (remote && remote !== '127.0.0.1' && remote !== '::1') {
        console.log(`[LAN] Game client connected from ${remote} at ${new Date().toLocaleTimeString()}`);
      }
    } catch { }
    ws.playerId = randomBytes(8).toString('hex');
    ws.roomCode = null;
    ws.isAlive = true;
    ws.on('pong', () => { ws.isAlive = true; });
    const rate = { lobby: { start: Date.now(), count: 0 }, match: { start: Date.now(), count: 0 } };
    const checkRate = (ws, key, limit) => {
      const now = Date.now();
      const bucket = rate[key];
      if (now - bucket.start >= 10000) { bucket.start = now; bucket.count = 0; }
      return ++bucket.count > limit;
    };
    ws.on('message', (data, binary) => {
      if (binary) { error(ws, 'BAD_MESSAGE', 'Очікується текстове повідомлення.'); return; }
      let msg;
      try { msg = JSON.parse(data.toString()); } catch { error(ws, 'BAD_MESSAGE', 'Невірний формат.'); return; }
      if (!msg || typeof msg !== 'object' || Array.isArray(msg) || typeof msg.type !== 'string') {
        error(ws, 'BAD_MESSAGE', 'Невірний формат.'); return;
      }
      const isMatchMessage = msg.type.startsWith('match_') || msg.type.startsWith('rematch_');
      if (checkRate(ws, isMatchMessage ? 'match' : 'lobby', isMatchMessage ? 400 : 40)) {
        ws.close(1008, 'Rate limit'); return;
      }
      if (msg.type === 'ping') { send(ws, { type: 'pong', t: msg.t }); return; }
      if (msg.type === 'top_players') {
        try {
          const rows = [...playerStats.entries()]
            .map(([name, st]) => ({ name, played: st.played || 0, won: st.won || 0, lost: st.lost || 0, vsWins: st.vsWins || 0 }))
            .sort((a, b) => (b.vsWins - a.vsWins) || (b.won - a.won) || (b.played - a.played) || a.name.localeCompare(b.name))
            .slice(0, 100);
          send(ws, { type: 'top_players', rows });
        } catch { send(ws, { type: 'top_players', rows: [] }); }
        return;
      }
      if (msg.type === 'leave') { detach(ws); send(ws, { type: 'left' }); return; }
      if (msg.type === 'resume') {
        if (ws.roomCode) { error(ws, 'ALREADY_IN_ROOM', 'Спочатку залиште кімнату.'); return; }
        const code = typeof msg.code === 'string' ? msg.code.replace(/\s+/g, '').toUpperCase() : '';
        const room = rooms.get(code), token = typeof msg.token === 'string' ? msg.token : '';
        const player = room && /^[a-f0-9]{64}$/.test(token) ? [...room.players.values()].find(p => p.resumeToken === token) : null;
        if (!player) { error(ws, 'RESUME_NOT_FOUND', 'Кімнату або збережене місце не знайдено.'); return; }
        if (player.ws) { error(ws, 'RESUME_ACTIVE', 'Гравець ще підключений. Спробуйте за кілька секунд.'); return; }
        if (Date.now() >= player.expiresAt) { expirePlayer(room, player); error(ws, 'RESUME_EXPIRED', 'Час повернення минув.'); return; }
        clearTimeout(player.expiryTimer); player.expiryTimer = null; player.expiresAt = null; player.ws = ws;
        ws.playerId = player.id; ws.roomCode = room.code; clearReady(room);
        const addresses = room.host === player.id ? hostAddresses() : undefined;
        const match = publicMatch(room);
        send(ws, {
          type: 'joined', id: player.id, code: room.code, resumeToken: player.resumeToken,
          resumed: true, passwordProtected: !!room.password,
          ...(addresses ? { addresses } : {}),
          ...(match ? { match } : {}),
        });
        if (match) {
          const side = room.match.participants.get(player.id) ?? 0;
          const isHost = room.host === player.id;
          send(ws, {
            type: 'match_resumed', match, side,
            lastView: isHost ? null : (room.match.lastView || null),
            lastViewSeq: room.match.lastViewSeq || 0,
            checkpoint: isHost ? (room.match.checkpoint || null) : null,
            checkpointSeq: room.match.checkpointSeq || 0,
          });
          for (const p of room.players.values()) {
            if (p.id !== player.id && room.match.participants.has(p.id)) {
              send(p.ws, { type: 'participant_resumed', id: player.id, side });
            }
          }
        }
        publish(room);
        return;
      }

      // Isolated test transport only. The packaged server never enables this flag;
      // it is not a game mode and does not use the real match messages.
      if (msg.type.startsWith('debug_bridge_')) {
        if (!allowExperimentalBridge) { error(ws, 'UNKNOWN_TYPE', 'Невідома команда.'); return; }
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!player || player.ws !== ws) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (msg.type === 'debug_bridge_begin') {
          const online = [...room.players.values()].filter(p => p.ws);
          if (room.host !== player.id) { error(ws, 'NOT_HOST', 'Лише власник може почати тест.'); return; }
          if (room.debugBridge || room.bots.size || online.length !== 2 || room.players.size !== 2) { error(ws, 'BAD_TEST_ROOM', 'Для тесту потрібні дві людини без ботів.'); return; }
          const guest = online.find(p => p.id !== player.id);
          room.debugBridge = { host: player.id, guest: guest.id };
          send(player.ws, { type: 'debug_bridge_ready', role: 'host' }); send(guest.ws, { type: 'debug_bridge_ready', role: 'guest' }); return;
        }
        const bridge = room.debugBridge;
        if (!bridge) { error(ws, 'NO_TEST_BRIDGE', 'Тестове з’єднання не працює.'); return; }
        if (msg.type === 'debug_bridge_snapshot') {
          if (player.id !== bridge.host) { error(ws, 'NOT_HOST', 'Тільки власник може передати стан.'); return; }
          const snapshot = msg.snapshot;
          if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot) || snapshot.version !== 1 || snapshot.purpose !== 'local-diagnostics-only' || !Array.isArray(snapshot.units) || !Array.isArray(snapshot.buildings) || snapshot.units.length > 512 || snapshot.buildings.length > 256) { error(ws, 'BAD_SNAPSHOT', 'Невірний тестовий стан.'); return; }
          send(room.players.get(bridge.guest)?.ws, { type: 'debug_bridge_snapshot', snapshot }); return;
        }
        if (msg.type === 'debug_bridge_command') {
          if (player.id !== bridge.guest) { error(ws, 'NOT_GUEST', 'Лише другий учасник може надіслати тестовий наказ.'); return; }
          const c = msg.command;
          if (!c || typeof c !== 'object' || Array.isArray(c) || !['move', 'attack', 'stop'].includes(c.type) || !Array.isArray(c.units) || c.units.length < 1 || c.units.length > 32 || new Set(c.units).size !== c.units.length || c.units.some(id => typeof id !== 'string' || !/^unit:[1-9][0-9]{0,14}$/.test(id)) || (c.type === 'move' && (!Number.isFinite(c.x) || !Number.isFinite(c.z))) || (c.type === 'attack' && (typeof c.target !== 'string' || !/^(unit|building):[1-9][0-9]{0,14}$/.test(c.target)))) { error(ws, 'BAD_COMMAND', 'Невірний тестовий наказ.'); return; }
          const command = { type: c.type, units: c.units.slice() }; if (c.type === 'move') { command.x = c.x; command.z = c.z; command.attackMove = c.attackMove === true; } if (c.type === 'attack') command.target = c.target;
          send(room.players.get(bridge.host)?.ws, { type: 'debug_bridge_command', role: 'enemy', command }); return;
        }
        error(ws, 'UNKNOWN_TYPE', 'Невідома команда.'); return;
      }

      // -----------------------------------------------------------------------
      // Real match relay messages
      // -----------------------------------------------------------------------
      if (isMatchMessage) {
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!player || player.ws !== ws) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        const match = room.match;
        if (msg.type === 'match_restart') {
          if (room.match && player.id !== room.host) { error(ws, 'NOT_HOST', 'Лише власник може перезапустити бій.'); return; }
          const built = buildMatch(room);
          if (built.error) { error(ws, built.error[0], built.error[1]); publish(room); return; }
          room.match = built.match;
          for (const p of room.players.values()) p.ready = false;
          const restartMessage = { type: 'match_restart', match: publicMatch(room) };
          for (const p of room.players.values()) send(p.ws, restartMessage);
          publish(room);
          schedulePersist();
          return;
        }
        if (msg.type === 'rematch_request' || msg.type === 'rematch_join' || msg.type === 'rematch_decline') {
          if (msg.type === 'rematch_request') {
            if (room.match) { error(ws, 'MATCH_RUNNING', 'Бій уже триває.'); return; }
            if (room.rematch) { error(ws, 'REMATCH_ACTIVE', 'Реванш уже запропоновано.'); return; }
            const others = [...room.players.values()].filter(p => p.id !== player.id);
            if (others.length < 1) { error(ws, 'NO_PLAYERS', 'Немає інших гравців для реваншу.'); return; }
            room.rematch = { initiator: player.id, deadline: Date.now() + REMATCH_WINDOW_MS, joined: new Set([player.id]), declined: new Set(), timer: null };
            room.rematch.timer = setTimeout(() => { try { finishRematch(room); } catch (err) { console.error('rematch timer:', err.message); } }, REMATCH_WINDOW_MS);
            room.rematch.timer.unref?.();
            for (const p of room.players.values()) {
              if (p.id === player.id) send(p.ws, { type: 'rematch_joined', joiners: rematchJoiners(room) });
              else send(p.ws, { type: 'rematch_offer', fromName: player.name || 'Гравець', deadline: room.rematch.deadline });
            }
            return;
          }
          const rm = room.rematch;
          if (!rm) return;
          if (msg.type === 'rematch_join') {
            rm.joined.add(player.id);
            rm.declined.delete(player.id);
            for (const p of room.players.values()) send(p.ws, { type: 'rematch_joined', joiners: rematchJoiners(room) });
            checkRematchEarly(room);
            return;
          }
          if (player.id === rm.initiator) {
            clearRematch(room);
            for (const p of room.players.values()) send(p.ws, { type: 'rematch_cancelled', reason: 'CANCELLED' });
            return;
          }
          rm.declined.add(player.id);
          rm.joined.delete(player.id);
          checkRematchEarly(room);
          return;
        }
        if (msg.type === 'match_result') {
          if (player.id !== room.host) { error(ws, 'NOT_HOST', 'Лише власник симуляції може надсилати стан.'); return; }
          if (!match) { error(ws, 'NO_MATCH', 'Матч не запущено.'); return; }
          if (msg.matchId !== undefined && msg.matchId !== match.id) { error(ws, 'BAD_MATCH', 'Невідомий матч.'); return; }
          const target = room.players.get(msg.target);
          if (!target || !match.participants.has(target.id)) return;
          send(target.ws, {
            type: 'match_command_result', requestId: msg.requestId,
            ok: msg.ok === true, code: typeof msg.code === 'string' ? msg.code.slice(0, 40) : '',
          });
          return;
        }
        if (msg.type === 'match_state' || msg.type === 'match_checkpoint' || msg.type === 'match_end') {
          if (player.id !== room.host) { error(ws, 'NOT_HOST', 'Лише власник симуляції може надсилати стан.'); return; }
          if (!match) { error(ws, 'NO_MATCH', 'Матч не запущено.'); return; }
          if (msg.matchId !== match.id) { error(ws, 'BAD_MATCH', 'Невідомий матч.'); return; }
          if (msg.type === 'match_state') {
            const view = msg.view;
            if (!view || typeof view !== 'object' || Array.isArray(view) || view.v !== 1 || !Array.isArray(view.u) || !Array.isArray(view.b) || view.u.length > 1024 || view.b.length > 512 || !Number.isSafeInteger(msg.seq)) { error(ws, 'BAD_STATE', 'Невірний стан матчу.'); return; }
            if (JSON.stringify(view).length > MATCH_VIEW_LIMIT) { error(ws, 'STATE_TOO_LARGE', 'Стан матчу завеликий.'); return; }
            match.lastView = view; match.lastViewSeq = msg.seq;
            const relay = { type: 'match_state', matchId: match.id, seq: msg.seq, view };
            for (const p of room.players.values()) {
              if (p.id !== room.host && match.participants.has(p.id)) send(p.ws, relay);
            }
            return;
          }
          if (msg.type === 'match_checkpoint') {
            const ck = msg.checkpoint;
            if (!ck || typeof ck !== 'object' || Array.isArray(ck) || ck.v !== 1 || !Array.isArray(ck.units) || !Array.isArray(ck.buildings) || ck.units.length > 1024 || ck.buildings.length > 512) { error(ws, 'BAD_CHECKPOINT', 'Невірна контрольна точка.'); return; }
            if (JSON.stringify(ck).length > MATCH_CHECKPOINT_LIMIT) { error(ws, 'CHECKPOINT_TOO_LARGE', 'Контрольна точка завелика.'); return; }
            match.checkpoint = ck; match.checkpointSeq = Number.isSafeInteger(msg.seq) ? msg.seq : match.checkpointSeq + 1;
            schedulePersist();
            return;
          }
          if (msg.type === 'match_end') {
            if (!Number.isSafeInteger(msg.winnerSide) || msg.winnerSide < 0 || msg.winnerSide >= (match.sides ? match.sides.length : 2)) { error(ws, 'BAD_RESULT', 'Невідомий результат.'); return; }
            const stats = msg.stats && typeof msg.stats === 'object' ? {
              playerLost: Number.isFinite(msg.stats.playerLost) ? msg.stats.playerLost : 0,
              enemyDestroyed: Number.isFinite(msg.stats.enemyDestroyed) ? msg.stats.enemyDestroyed : 0,
              time: Number.isFinite(msg.stats.time) ? msg.stats.time : 0,
            } : { playerLost: 0, enemyDestroyed: 0, time: 0 };
            if (msg.stats && Array.isArray(msg.stats.rows)) {
              stats.rows = msg.stats.rows.slice(0, 12).map(r => r && typeof r === 'object' ? {
                name: String(r.name || '').slice(0, 24), isBot: !!r.isBot,
                builtT: +r.builtT || 0, builtP: +r.builtP || 0, builtB: +r.builtB || 0,
                killT: +r.killT || 0, killP: +r.killP || 0, killB: +r.killB || 0,
                lost: +r.lost || 0, earned: Math.round(+r.earned || 0), survived: Math.round(+r.survived || 0),
              } : null).filter(Boolean);
            }
            recordMatchStats(room, msg);
            const endMessage = { type: 'match_end', matchId: match.id, winnerSide: msg.winnerSide, stats };
            room.match = null;
            clearReady(room);
            for (const p of room.players.values()) send(p.ws, endMessage);
            writePersistedNow();
            publish(room);
            return;
          }
        }
        if (msg.type === 'match_command') {
          if (!match) { error(ws, 'NO_MATCH', 'Матч не запущено.'); return; }
          if (msg.matchId !== match.id) { error(ws, 'BAD_MATCH', 'Невідомий матч.'); return; }
          const side = match.participants.get(player.id);
          if (side === undefined) { error(ws, 'NOT_IN_MATCH', 'Ви не є учасником цього бою.'); return; }
          if (player.id === room.host) { error(ws, 'HOST_LOCAL', 'Власник застосовує свої накази локально.'); return; }
          const c = msg.command;
          const raw = JSON.stringify(c ?? null);
          const requestId = Number.isSafeInteger(msg.requestId) ? msg.requestId : null;
          if (!c || typeof c !== 'object' || Array.isArray(c) || typeof c.type !== 'string' || raw.length > COMMAND_LIMIT) {
            send(ws, { type: 'match_command_result', requestId, ok: false, code: 'BAD_COMMAND' });
            return;
          }
          const hostWs = room.players.get(room.host)?.ws;
          if (!hostWs) {
            send(ws, { type: 'match_command_result', requestId, ok: false, code: 'HOST_OFFLINE' });
            return;
          }
          // Basic structural validation; the host validates ownership against its
          // authoritative simulation before applying anything.
          const okSchema = (() => {
            switch (c.type) {
              case 'move': return validIdList(c.units) && isFiniteCoord(c.x) && isFiniteCoord(c.z) && (c.attackMove === undefined || typeof c.attackMove === 'boolean');
              case 'attack': return validIdList(c.units) && validEntityRef(c.target);
              case 'stop': return validIdList(c.units);
              case 'queue_tank': return ['t64bv', 't80bv', 'bulat'].includes(c.kind);
              case 'queue_crane': return true;
              case 'queue_infantry': return ['akm', 'pkm', 'rpg7', 'javelin'].includes(c.kind);
              case 'research': return c.factory === null || c.factory === undefined || (Number.isSafeInteger(c.factory) && c.factory >= 1);
              case 'build': return ['war_factory', 'barracks', 'bank', 'pillbox_bunker'].includes(c.buildingType)
                && isFiniteCoord(c.x) && isFiniteCoord(c.z) && isFiniteCoord(c.yaw)
                && (c.cranes === undefined || (Array.isArray(c.cranes) && c.cranes.length <= 8 && c.cranes.every(id => Number.isSafeInteger(id) && id >= 1)));
              case 'sell': case 'loan': return Number.isSafeInteger(c.building) && c.building >= 1;
              case 'bank_upgrade': return Number.isSafeInteger(c.building) && c.building >= 1;
              case 'upgrade_unit': return Number.isSafeInteger(c.unit) && c.unit >= 1;
              case 'rally': return Number.isSafeInteger(c.building) && c.building >= 1 && isFiniteCoord(c.x) && isFiniteCoord(c.z);
              case 'assign_build': case 'assign_repair': return Array.isArray(c.cranes) && c.cranes.length >= 1 && c.cranes.length <= 8
                && c.cranes.every(id => Number.isSafeInteger(id) && id >= 1) && Number.isSafeInteger(c.building) && c.building >= 1;
              case 'ability': {
                if (!['t64-ammo', 'rpg-ammo', 't64-smoke', 't80-boost'].includes(c.kind) || !validIdList(c.units)) return false;
                if (c.kind === 't64-ammo') return c.mode === 'bps' || c.mode === 'kombat';
                if (c.kind === 'rpg-ammo') return c.mode === 'heat' || c.mode === 'thermobaric';
                return true;
              }
              default: return false;
            }
          })();
          if (!okSchema) { send(ws, { type: 'match_command_result', requestId, ok: false, code: 'BAD_COMMAND' }); return; }
          send(hostWs, { type: 'match_command', from: player.id, side, requestId, command: c });
          return;
        }
        error(ws, 'UNKNOWN_TYPE', 'Невідома команда.'); return;
      }

      if (msg.type === 'configure') {
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!player) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (room.match) { error(ws, 'MATCH_IN_PROGRESS', 'Матч уже триває.'); return; }
        if (msg.position !== undefined && msg.position !== null && (!Number.isInteger(msg.position) || msg.position < 1 || msg.position > POSITIONS_AVAILABLE)) { error(ws, 'BAD_POSITION', 'Виберіть місце від 1 до 3.'); return; }
        if (msg.team !== undefined && (!Number.isInteger(msg.team) || msg.team < 1 || msg.team > 6)) { error(ws, 'BAD_TEAM', 'Номер команди має бути від 1 до 6.'); return; }
        if (msg.army !== undefined && msg.army !== 'ukraine') { error(ws, 'BAD_ARMY', 'Поки доступна лише Україна.'); return; }
        if (msg.position != null && members(room).some(p => p.id !== player.id && p.position === msg.position)) {
          const occupant = members(room).find(p => p.id !== player.id && p.position === msg.position);
          const occupantIsBot = occupant && room.bots.has(occupant.id);
          if (msg.displaceBot && occupantIsBot) {
            // Clicked a bot's spot: the bot steps aside to the next free place.
            const used = new Set(members(room).filter(p => p.id !== occupant.id && p.id !== player.id).map(p => p.position).filter(v => v != null));
            used.add(msg.position);
            occupant.position = [1, 2, 3].find(n => !used.has(n)) ?? null;
          } else {
            error(ws, 'POSITION_TAKEN', 'Це місце вже зайняте. Оберіть вільне.'); publish(room); return;
          }
        }
        if (msg.color !== undefined && (!colors.includes(msg.color) || members(room).some(p => p.id !== player.id && p.color === msg.color))) { error(ws, 'BAD_COLOR', 'Колір недоступний або вже зайнятий.'); publish(room); return; }
        if (msg.ready !== undefined && typeof msg.ready !== 'boolean') { error(ws, 'BAD_READY', 'Невірний стан готовності.'); return; }

        if (msg.mapMeta !== undefined) {
          if (room.host !== player.id) { error(ws, 'NOT_HOST', 'Карту кімнати задає лише власник.'); return; }
          if (msg.mapMeta === null) { room.mapMeta = null; }
          else {
            const m = msg.mapMeta;
            const validSpawns = m && (m.spawns === undefined || (Array.isArray(m.spawns) && m.spawns.length <= 3 && m.spawns.every(p => p && typeof p === 'object' && Number.isFinite(p.x) && Number.isFinite(p.z) && Math.abs(p.x) <= 10000 && Math.abs(p.z) <= 10000)));
            const okMeta = m && typeof m === 'object'
              && typeof m.name === 'string' && [...m.name].length >= 1 && [...m.name].length <= 40
              && (!m.thumb || (typeof m.thumb === 'string' && m.thumb.length <= 90000))
              && (!m.hash || (typeof m.hash === 'string' && m.hash.length <= 32))
              && (!m.players || (Number.isInteger(m.players) && m.players >= 2 && m.players <= 6))
              && validSpawns;
            if (!okMeta) { error(ws, 'BAD_MAP_META', 'Невірні дані карти.'); return; }
            room.mapMeta = { name: m.name, players: m.players || 2, size: Number(m.size) || 0, hash: m.hash || '', thumb: m.thumb || '', spawns: Array.isArray(m.spawns) ? m.spawns.map(p => ({ x: p.x, z: p.z })) : [] };
          }
          clearReady(room);
          publish(room); schedulePersist(); return;
        }

        if (msg.position !== undefined || msg.team !== undefined) clearReady(room);
        if (msg.color !== undefined) player.color = msg.color;
        if (msg.ready !== undefined) player.ready = msg.ready;
        if (msg.position !== undefined) player.position = msg.position;
        if (msg.team !== undefined) player.team = msg.team;
        if (msg.army !== undefined) player.army = msg.army;
        publish(room); schedulePersist(); return;
      }

      if (msg.type === 'bot_add' || msg.type === 'bot_configure' || msg.type === 'bot_remove') {
        const room = rooms.get(ws.roomCode);
        if (!room) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (room.match) { error(ws, 'MATCH_IN_PROGRESS', 'Матч уже триває.'); return; }
        if (room.host !== ws.playerId) { error(ws, 'NOT_HOST', 'Керувати ботами може лише власник.'); return; }
        if (msg.type === 'bot_add') {
          if (room.bots.size >= MAX_BOTS_FOR_MAP) { error(ws, 'BOT_LIMIT', `На карті «${CURRENT_MAP.name}» (${CURRENT_MAP.positions} місця) — максимум ${MAX_BOTS_FOR_MAP} боти. Карта на 6 гравців дозволить до 5.`); return; }
          if (members(room).length >= 6) { error(ws, 'FULL', 'У кімнаті немає вільних місць.'); return; }
          const id = randomBytes(8).toString('hex');
          const used = new Set(members(room).map(p => p.position));
          const hostTeam = room.players.get(room.host)?.team ?? 1;
          // Each new bot defaults to its own free team (free-for-all); set the
          // team manually to make it an ally or to group bots together.
          const usedTeams = new Set([...room.players.values(), ...room.bots.values()].map(p => p.team));
          const team = [1, 2, 3, 4, 5, 6].find(n => n !== hostTeam && !usedTeams.has(n))
            ?? [1, 2, 3, 4, 5, 6].find(n => !usedTeams.has(n)) ?? hostTeam;
          room.bots.set(id, { id, name: 'Бот', position: [1, 2, 3].find(n => !used.has(n)) ?? null, team, army: 'ukraine', color: freeColor(room), difficulty: 'normal' });
        } else {
          const bot = room.bots.get(msg.id);
          if (!bot) { error(ws, 'BAD_BOT', 'Бота не знайдено.'); return; }
          if (msg.type === 'bot_remove') room.bots.delete(msg.id);
          else {
            if (msg.position !== undefined && msg.position !== null && (!Number.isInteger(msg.position) || msg.position < 1 || msg.position > POSITIONS_AVAILABLE)) { error(ws, 'BAD_POSITION', 'Виберіть місце від 1 до 3.'); return; }
            if (msg.position != null && members(room).some(p => p.id !== bot.id && p.position === msg.position)) { error(ws, 'POSITION_TAKEN', 'Це місце вже зайняте.'); publish(room); return; }
            if (msg.team !== undefined && (!Number.isInteger(msg.team) || msg.team < 1 || msg.team > 6)) { error(ws, 'BAD_TEAM', 'Номер команди має бути від 1 до 6.'); return; }
            if (msg.army !== undefined && msg.army !== 'ukraine') { error(ws, 'BAD_ARMY', 'Поки доступна лише Україна.'); return; }
            if (msg.difficulty !== undefined && !(typeof msg.difficulty === 'number' && Number.isInteger(msg.difficulty) && msg.difficulty >= 1 && msg.difficulty <= 6) && !['easy', 'normal', 'hard'].includes(msg.difficulty)) { error(ws, 'BAD_DIFFICULTY', 'Складність: зірки 1-6 або легкий/середній/важкий.'); return; }
            if (msg.color !== undefined && (!colors.includes(msg.color) || members(room).some(p => p.id !== bot.id && p.color === msg.color))) { error(ws, 'BAD_COLOR', 'Колір уже зайнятий.'); publish(room); return; }
            for (const key of ['position', 'team', 'difficulty', 'color', 'army']) if (msg[key] !== undefined) bot[key] = msg[key];
          }
        }
        if (msg.type !== 'bot_configure' || msg.team !== undefined || msg.position !== undefined) clearReady(room);
        publish(room); schedulePersist(); return;
      }
      if (msg.type === 'map_req') {
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!room || !player) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        const host = room.players.get(room.host);
        if (!host || !host.ws) { error(ws, 'NO_HOST', 'Власник кімнати не в мережі.'); return; }
        send(host.ws, { type: 'map_req', from: player.id });
        return;
      }
      if (msg.type === 'map_data') {
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!room || !player) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (room.host !== player.id) { error(ws, 'NOT_HOST', 'Карту надсилає лише власник кімнати.'); return; }
        const target = room.players.get(typeof msg.to === 'string' ? msg.to : '');
        if (!target || !target.ws) { error(ws, 'NO_PLAYER', 'Гравця не знайдено.'); return; }
        const map = msg.map;
        const okDoc = map && typeof map === 'object' && map.doc && typeof map.doc === 'object' && map.doc.v === 1
          && Array.isArray(map.doc.hills) && Array.isArray(map.doc.lakes) && Array.isArray(map.doc.forests)
          && Array.isArray(map.doc.rocks) && Array.isArray(map.doc.paint) && Array.isArray(map.doc.resources);
        if (!okDoc) { error(ws, 'BAD_MAP', 'Невірні дані карти.'); return; }
        let raw = '';
        try { raw = JSON.stringify(map.doc); } catch { raw = ''; }
        if (!raw || raw.length > 900000) { error(ws, 'MAP_TOO_BIG', 'Карта завелика для передачі.'); return; }
        send(target.ws, { type: 'map_data', map: { name: typeof map.name === 'string' ? map.name.slice(0, 40) : 'Карта власника', hash: typeof map.hash === 'string' ? map.hash.slice(0, 32) : '', doc: map.doc } });
        return;
      }
      if (msg.type === 'start') {
        const room = rooms.get(ws.roomCode);
        if (!room) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (room.host !== ws.playerId) { error(ws, 'NOT_HOST', 'Запустити може лише власник кімнати.'); return; }
        if (room.match) { error(ws, 'MATCH_IN_PROGRESS', 'Матч уже триває.'); return; }
        const built = buildMatch(room);
        if (built.error) {
          error(ws, built.error[0], built.error[1]);
          // Make the validation result visible to the host who pressed start.
          publish(room);
          return;
        }
        room.match = built.match;
        for (const p of room.players.values()) p.ready = false;
        const matchMessage = {
          type: 'match_start', match: publicMatch(room),
        };
        for (const p of room.players.values()) send(p.ws, matchMessage);
        publish(room);
        schedulePersist();
        return;
      }
      if (msg.type !== 'create' && msg.type !== 'join') { error(ws, 'UNKNOWN_TYPE', 'Невідома команда.'); return; }
      if (ws.roomCode) { error(ws, 'ALREADY_IN_ROOM', 'Спочатку залиште поточну кімнату.'); return; }
      const name = typeof msg.name === 'string' ? msg.name.trim() : '';
      if (!name || [...name].length > 24 || /[\u0000-\u001f\u007f]/.test(name)) {
        error(ws, 'BAD_NAME', 'Ім’я має містити від 1 до 24 символів.'); return;
      }
      const password = msg.password === undefined ? '' : msg.password;
      if (typeof password !== 'string' || [...password].length > 64 || /[\u0000-\u001f\u007f]/.test(password)) { error(ws, 'BAD_PASSWORD', 'Пароль має містити не більше 64 символів.'); return; }
      let room;
      if (msg.type === 'create') {
        if (rooms.size >= maxRooms) { error(ws, 'CAPACITY', 'Забагато кімнат.'); return; }
        const code = generateCode(); room = { code, host: ws.playerId, password, players: new Map(), bots: new Map(), match: null, mapMeta: null }; rooms.set(code, room);
      } else {
        const code = typeof msg.code === 'string' ? msg.code.replace(/\s+/g, '').toUpperCase() : '';
        if (!isValidCode(code) || !(room = rooms.get(code))) { error(ws, 'NOT_FOUND', 'Кімнату не знайдено. Перевірте код (3 літери + 2 цифри, наприклад KOT47) та IP власника.'); return; }
        if (room.match) { error(ws, 'MATCH_IN_PROGRESS', 'У цій кімнаті вже триває бій. Дочекайтеся його завершення.'); return; }
        if (members(room).length >= 6) { error(ws, 'FULL', 'Кімната вже заповнена.'); return; }
        if (room.password && password !== room.password) { error(ws, 'PASSWORD_REQUIRED', password ? 'Неправильний пароль кімнати.' : 'Для цієї кімнати потрібен пароль.'); return; }
      }
      clearReady(room); ws.roomCode = room.code;
      const resumeToken = randomBytes(32).toString('hex');
      room.players.set(ws.playerId, {
        id: ws.playerId, name, ws, position: null,
        team: [1, 2, 3, 4, 5, 6].find(n => !members(room).some(p => p.team === n)) ?? 1,
        army: 'ukraine', color: freeColor(room), ready: false,
        resumeToken, expiresAt: null, expiryTimer: null,
      });
      const addresses = msg.type === 'create' ? hostAddresses() : undefined;
      send(ws, { type: 'joined', id: ws.playerId, code: room.code, resumeToken, passwordProtected: !!room.password, ...(addresses ? { addresses } : {}) });
      publish(room); schedulePersist();
    });
    ws.on('close', () => detach(ws, true));
    ws.on('error', () => {});
    send(ws, { type: 'hello', protocol: 2, gameplayAvailable: true, mode: 'lan-host-authoritative', maxBattlePayload: MAX_BATTLE_PAYLOAD });
  });
  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.isAlive) { ws.terminate(); continue; }
      ws.isAlive = false; ws.ping();
    }
  }, 30000);
  heartbeat.unref();
  server.on('close', () => clearInterval(heartbeat));
  restorePersisted();
  return {
    server, wss, rooms, flushPersistence: writePersistedNow,
    close: async () => {
      clearInterval(heartbeat);
      if (persistTimer) { clearTimeout(persistTimer); persistTimer = null; writePersistedNow(); }
      for (const room of rooms.values()) {
        for (const p of room.players.values()) {
          if (p.expiryTimer) clearTimeout(p.expiryTimer);
          p.expiryTimer = null;
        }
      }
      for (const ws of wss.clients) { ws.roomCode = null; ws.terminate(); }
      await new Promise(resolve => wss.close(resolve));
      if (server.listening) await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
    },
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.env.PORT || 8080), host = process.env.HOST || '0.0.0.0';
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  const stateFile = process.env.LOBBY_STATE_FILE || path.join(path.dirname(fileURLToPath(import.meta.url)), 'lobby-state.json');
  const { server } = createLobbyServer({ persistPath: stateFile });
  process.on('uncaughtException', error => {
    console.error('[lobby] fatal uncaught exception:', error);
    server.close(() => process.exit(1));
    setTimeout(() => process.exit(1), 2000).unref();
  });
  process.on('unhandledRejection', reason => {
    console.error('[lobby] fatal unhandled rejection:', reason);
    server.close(() => process.exit(1));
    setTimeout(() => process.exit(1), 2000).unref();
  });
  server.listen(port, host, () => {
    console.log(`LAN lobby and host-authoritative battle relay on ${host}:${port}`);
    console.log(`State file: ${stateFile}`);
    console.log('The host game client runs the real simulation; keep this window open during the match.');
    const lanIps = [...new Set(Object.values(networkInterfaces()).flat()
      .filter(info => info && info.family === 'IPv4' && !info.internal)
      .map(info => info.address))];
    if (lanIps.length) {
      console.log('Open on the SECOND PC (browser) to test the connection:');
      for (const ip of lanIps) console.log(`   http://${ip}:${port}/`);
      console.log('When the second PC connects, this window prints "[LAN] Connection from another device ...".');
      console.log('No such line = the request never reached this PC (router/powerline/firewall blocks it).');
    } else {
      console.log('No LAN IPv4 address found on this PC. Connect it to the same router as the second PC.');
    }
  });
  server.on('error', err => {
    if (err && err.code === 'EADDRINUSE') console.log('ERROR: port 8080 is already in use. Close the other server window and run Start-LAN-Lobby.bat again.');
    else if (err && err.code === 'EACCES') console.log('ERROR: permission denied for port 8080. Run Allow-LAN-Firewall.bat, then start the server again.');
    else console.log('ERROR: server failed: ' + (err && err.message ? err.message : String(err)));
  });
}
