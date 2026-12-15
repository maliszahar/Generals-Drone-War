import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';
import { fileURLToPath } from 'node:url';
import { networkInterfaces } from 'node:os';

// Lobby foundation only: explicitly refuses starting a match until synchronization exists.
export function createLobbyServer({ maxRooms = 128, reconnectMs = 120000, allowExperimentalBridge = false } = {}) {
  const rooms = new Map();
  const colors = ['blue','red','green','yellow','purple','orange'];
  const members = room => [...room.players.values(), ...room.bots.values()];
  const clearReady = room => { for (const p of room.players.values()) p.ready = false; };
  const freeColor = room => colors.find(c => !members(room).some(p => p.color === c));
  const server = createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ service: 'steppe-lobby', onlineMatches: false }));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  });
  const wss = new WebSocketServer({ server, path: '/lobby', maxPayload: allowExperimentalBridge ? 131072 : 1024, perMessageDeflate: false });
  const send = (ws, message) => { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message)); };
  const error = (ws, code, message) => send(ws, { type: 'error', code, message });
  const publish = (room) => {
    const snapshot = { type: 'room', code: room.code, host: room.host,
      players: [...room.players.values()].map(p => ({ id: p.id, name: p.name, position: p.position, team: p.team, army: p.army, color: p.color, ready: p.ready, connected: !!p.ws })),
      bots: [...room.bots.values()].map(b => ({...b})),
      maxPlayers: 6, maxBots: 4, positionsAvailable: 3, mode: 'free-for-all', gameplayAvailable: false };
    for (const player of room.players.values()) send(player.ws, snapshot);
  };
  const removePlayer = (room, player) => {
    if (player.expiryTimer) { clearTimeout(player.expiryTimer); player.expiryTimer = null; }
    room.players.delete(player.id); clearReady(room);
    if (room.players.size === 0) { rooms.delete(room.code); return; }
    if (room.host === player.id) room.host = room.players.keys().next().value;
    publish(room);
  };
  const detach = (ws, reserve = false) => {
    const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
    ws.roomCode = null;
    if (!player || player.ws !== ws) return;
    if (room.debugBridge) { room.debugBridge = null; for (const p of room.players.values()) send(p.ws, {type:'debug_bridge_closed'}); }
    if (!reserve || reconnectMs <= 0) { removePlayer(room, player); return; }
    player.ws = null; player.ready = false; clearReady(room);
    player.expiresAt = Date.now() + reconnectMs;
    player.expiryTimer = setTimeout(() => { if (!player.ws) removePlayer(room, player); }, reconnectMs);
    player.expiryTimer.unref(); publish(room);
  };
  const generateCode = () => {
    let code; do { code = randomBytes(4).toString('hex').toUpperCase(); } while (rooms.has(code));
    return code;
  };
  wss.on('connection', ws => {
    ws.playerId = randomBytes(8).toString('hex');
    ws.roomCode = null;
    ws.isAlive = true;
    ws.on('pong', () => { ws.isAlive = true; });
    let windowStart = Date.now(), count = 0;
    ws.on('message', (data, binary) => {
      const now = Date.now();
      if (now - windowStart >= 10000) { windowStart = now; count = 0; }
      if (++count > 40) { ws.close(1008, 'Rate limit'); return; }
      if (binary) { error(ws, 'BAD_MESSAGE', 'Очікується текстове повідомлення.'); return; }
      let msg;
      try { msg = JSON.parse(data.toString()); } catch { error(ws, 'BAD_MESSAGE', 'Невірний формат.'); return; }
      if (!msg || typeof msg !== 'object' || Array.isArray(msg) || typeof msg.type !== 'string') {
        error(ws, 'BAD_MESSAGE', 'Невірний формат.'); return;
      }
      if (msg.type === 'leave') { detach(ws); send(ws, { type: 'left' }); return; }
      if (msg.type === 'resume') {
        if (ws.roomCode) { error(ws, 'ALREADY_IN_ROOM', 'Спочатку залиште кімнату.'); return; }
        const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
        const room = rooms.get(code), token = typeof msg.token === 'string' ? msg.token : '';
        const player = room && /^[a-f0-9]{64}$/.test(token) ? [...room.players.values()].find(p => p.resumeToken === token) : null;
        if (!player) { error(ws, 'RESUME_NOT_FOUND', 'Кімнату або збережене місце не знайдено.'); return; }
        if (player.ws) { error(ws, 'RESUME_ACTIVE', 'Гравець ще підключений. Спробуйте за кілька секунд.'); return; }
        if (Date.now() >= player.expiresAt) { removePlayer(room, player); error(ws, 'RESUME_EXPIRED', 'Час повернення минув.'); return; }
        clearTimeout(player.expiryTimer); player.expiryTimer=null; player.expiresAt=null; player.ws=ws;
        ws.playerId=player.id; ws.roomCode=room.code; clearReady(room);
        const addresses = room.host === player.id ? [...new Set(Object.values(networkInterfaces()).flat().filter(info => info && info.family === 'IPv4' && !info.internal).map(info => info.address))] : undefined;
        send(ws, {type:'joined', id:player.id, code:room.code, resumeToken:player.resumeToken, resumed:true, passwordProtected:!!room.password, ...(addresses ? { addresses } : {})}); publish(room); return;
      }

      // Isolated test transport only. The packaged server never enables this flag;
      // it is not a game mode, does not authenticate untrusted internet users, and
      // deliberately does not use the real start button.
      if (msg.type.startsWith('debug_bridge_')) {
        if (!allowExperimentalBridge) { error(ws, 'UNKNOWN_TYPE', 'Невідома команда.'); return; }
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!player || player.ws !== ws) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (msg.type === 'debug_bridge_begin') {
          const online = [...room.players.values()].filter(p => p.ws);
          if (room.host !== player.id) { error(ws, 'NOT_HOST', 'Лише власник може почати тест.'); return; }
          if (room.debugBridge || room.bots.size || online.length !== 2 || room.players.size !== 2) { error(ws, 'BAD_TEST_ROOM', 'Для тесту потрібні дві людини без ботів.'); return; }
          const guest = online.find(p => p.id !== player.id);
          room.debugBridge = {host:player.id, guest:guest.id};
          send(player.ws,{type:'debug_bridge_ready',role:'host'}); send(guest.ws,{type:'debug_bridge_ready',role:'guest'}); return;
        }
        const bridge = room.debugBridge;
        if (!bridge) { error(ws, 'NO_TEST_BRIDGE', 'Тестове з’єднання не працює.'); return; }
        if (msg.type === 'debug_bridge_snapshot') {
          if (player.id !== bridge.host) { error(ws, 'NOT_HOST', 'Тільки власник може передати стан.'); return; }
          const snapshot=msg.snapshot;
          if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot) || snapshot.version !== 1 || snapshot.purpose !== 'local-diagnostics-only' || !Array.isArray(snapshot.units) || !Array.isArray(snapshot.buildings) || snapshot.units.length > 512 || snapshot.buildings.length > 256) { error(ws,'BAD_SNAPSHOT','Невірний тестовий стан.'); return; }
          send(room.players.get(bridge.guest)?.ws,{type:'debug_bridge_snapshot',snapshot}); return;
        }
        if (msg.type === 'debug_bridge_command') {
          if (player.id !== bridge.guest) { error(ws, 'NOT_GUEST', 'Лише другий учасник може надіслати тестовий наказ.'); return; }
          const c=msg.command;
          if (!c || typeof c !== 'object' || Array.isArray(c) || !['move','attack','stop'].includes(c.type) || !Array.isArray(c.units) || c.units.length < 1 || c.units.length > 32 || new Set(c.units).size !== c.units.length || c.units.some(id=>typeof id !== 'string' || !/^unit:[1-9][0-9]{0,14}$/.test(id)) || (c.type==='move' && (!Number.isFinite(c.x)||!Number.isFinite(c.z))) || (c.type==='attack' && (typeof c.target!=='string'||!/^(unit|building):[1-9][0-9]{0,14}$/.test(c.target)))) { error(ws,'BAD_COMMAND','Невірний тестовий наказ.'); return; }
          const command={type:c.type,units:c.units.slice()};if(c.type==='move'){command.x=c.x;command.z=c.z;command.attackMove=c.attackMove===true}if(c.type==='attack')command.target=c.target;
          send(room.players.get(bridge.host)?.ws,{type:'debug_bridge_command',role:'enemy',command}); return;
        }
        error(ws,'UNKNOWN_TYPE','Невідома команда.'); return;
      }
      if (msg.type === 'configure') {
        const room = rooms.get(ws.roomCode), player = room?.players.get(ws.playerId);
        if (!player) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (msg.position !== undefined && msg.position !== null && (!Number.isInteger(msg.position) || msg.position < 1 || msg.position > 3)) { error(ws, 'BAD_POSITION', 'Виберіть місце від 1 до 3.'); return; }
        if (msg.team !== undefined && (!Number.isInteger(msg.team) || msg.team < 1 || msg.team > 6)) { error(ws, 'BAD_TEAM', 'Номер команди має бути від 1 до 6.'); return; }
        if (msg.army !== undefined && msg.army !== 'ukraine') { error(ws, 'BAD_ARMY', 'Поки доступна лише Україна.'); return; }
        if (msg.position != null && members(room).some(p => p.id !== player.id && p.position === msg.position)) { error(ws, 'POSITION_TAKEN', 'Це місце вже зайняте. Оберіть вільне.'); publish(room); return; }
        if (msg.color !== undefined && (!colors.includes(msg.color) || members(room).some(p => p.id !== player.id && p.color === msg.color))) { error(ws, 'BAD_COLOR', 'Колір недоступний або вже зайнятий.'); publish(room); return; }
        if (msg.ready !== undefined && typeof msg.ready !== 'boolean') { error(ws, 'BAD_READY', 'Невірний стан готовності.'); return; }
        if (msg.position !== undefined || msg.team !== undefined || msg.army !== undefined || msg.color !== undefined) clearReady(room);
        if (msg.color !== undefined) player.color = msg.color;
        if (msg.ready !== undefined) player.ready = msg.ready;
        if (msg.position !== undefined) player.position = msg.position;
        if (msg.team !== undefined) player.team = msg.team;
        if (msg.army !== undefined) player.army = msg.army;
        publish(room); return;
      }

      if (msg.type === 'bot_add' || msg.type === 'bot_configure' || msg.type === 'bot_remove') {
        const room = rooms.get(ws.roomCode);
        if (!room) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (room.host !== ws.playerId) { error(ws, 'NOT_HOST', 'Керувати ботами може лише власник.'); return; }
        if (msg.type === 'bot_add') {
          if (room.bots.size >= 4) { error(ws, 'BOT_LIMIT', 'Максимум чотири боти.'); return; }
          if (members(room).length >= 6) { error(ws, 'FULL', 'У кімнаті немає вільних місць.'); return; }
          const id = randomBytes(8).toString('hex');
          const used = new Set(members(room).map(p => p.position));
          const team = [1,2,3,4,5,6].find(n => !members(room).some(p => p.team === n));
          room.bots.set(id, { id, name: 'Бот', position: [1,2,3].find(n => !used.has(n)) ?? null, team, army: 'ukraine', color: freeColor(room), difficulty:'normal' });
        } else {
          const bot = room.bots.get(msg.id);
          if (!bot) { error(ws, 'BAD_BOT', 'Бота не знайдено.'); return; }
          if (msg.type === 'bot_remove') room.bots.delete(msg.id);
          else {
            if (msg.position !== undefined && msg.position !== null && (!Number.isInteger(msg.position) || msg.position < 1 || msg.position > 3)) { error(ws, 'BAD_POSITION', 'Виберіть місце від 1 до 3.'); return; }
            if (msg.position != null && members(room).some(p => p.id !== bot.id && p.position === msg.position)) { error(ws, 'POSITION_TAKEN', 'Це місце вже зайняте.'); publish(room); return; }
            if (msg.team !== undefined && (!Number.isInteger(msg.team) || msg.team < 1 || msg.team > 6)) { error(ws, 'BAD_TEAM', 'Номер команди має бути від 1 до 6.'); return; }
            if (msg.army !== undefined && msg.army !== 'ukraine') { error(ws, 'BAD_ARMY', 'Поки доступна лише Україна.'); return; }
            if (msg.difficulty !== undefined && !['easy','normal','hard'].includes(msg.difficulty)) { error(ws, 'BAD_DIFFICULTY', 'Невірна складність.'); return; }
            if (msg.color !== undefined && (!colors.includes(msg.color) || members(room).some(p => p.id !== bot.id && p.color === msg.color))) { error(ws, 'BAD_COLOR', 'Колір уже зайнятий.'); publish(room); return; }
            for (const key of ['position','team','difficulty','color','army']) if (msg[key] !== undefined) bot[key] = msg[key];
          }
        }
        clearReady(room); publish(room); return;
      }
      if (msg.type === 'start') {
        const room = rooms.get(ws.roomCode);
        if (!room) { error(ws, 'NOT_IN_ROOM', 'Спочатку приєднайтесь до кімнати.'); return; }
        if (room.host !== ws.playerId) { error(ws, 'NOT_HOST', 'Запустити може лише власник кімнати.'); return; }
        if (room.players.size !== 3) { error(ws, 'NEED_THREE', 'Потрібно рівно три гравці.'); return; }
        error(ws, 'GAMEPLAY_NOT_READY', 'Мережевий бій і синхронізація ще не реалізовані.'); return;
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
        const code = generateCode(); room = { code, host: ws.playerId, password, players: new Map(), bots: new Map() }; rooms.set(code, room);
      } else {
        const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
        if (!/^[0-9A-F]{8}$/.test(code) || !(room = rooms.get(code))) { error(ws, 'NOT_FOUND', 'Кімнату не знайдено.'); return; }
        if (members(room).length >= 6) { error(ws, 'FULL', 'Кімната вже заповнена.'); return; }
        if (room.password && password !== room.password) { error(ws, 'PASSWORD_REQUIRED', password ? 'Неправильний пароль кімнати.' : 'Для цієї кімнати потрібен пароль.'); return; }
      }
      clearReady(room); ws.roomCode = room.code; const resumeToken = randomBytes(32).toString('hex'); room.players.set(ws.playerId, { id: ws.playerId, name, ws, position: null, team: [1,2,3,4,5,6].find(n => !members(room).some(p => p.team === n)) ?? 1, army: 'ukraine', color: freeColor(room), ready: false, resumeToken, expiresAt: null, expiryTimer: null });
      const addresses = msg.type === 'create' ? [...new Set(Object.values(networkInterfaces()).flat().filter(info => info && info.family === 'IPv4' && !info.internal).map(info => info.address))] : undefined;
      send(ws, { type: 'joined', id: ws.playerId, code: room.code, resumeToken, passwordProtected: !!room.password, ...(addresses ? { addresses } : {}) }); publish(room);
    });
    ws.on('close', () => detach(ws, true));
    ws.on('error', () => {});
    send(ws, { type: 'hello', protocol: 1, gameplayAvailable: false });
  });
  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.isAlive) { ws.terminate(); continue; }
      ws.isAlive = false; ws.ping();
    }
  }, 30000);
  heartbeat.unref();
  server.on('close', () => clearInterval(heartbeat));
  return { server, wss, rooms, close: async () => {
    clearInterval(heartbeat);
    for (const room of rooms.values()) for (const p of room.players.values()) if (p.expiryTimer) clearTimeout(p.expiryTimer);
    for (const ws of wss.clients) { ws.roomCode = null; ws.terminate(); }
    await new Promise(resolve => wss.close(resolve));
    if (server.listening) await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.env.PORT || 8080), host = process.env.HOST || '0.0.0.0';
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  const { server } = createLobbyServer();
  server.listen(port, host, () => console.log(`Experimental lobby on ${host}:${port}; multiplayer gameplay is not implemented.`));
}
