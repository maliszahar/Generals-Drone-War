// LAN battle client glue for the compiled game.
// Host: keeps the real local simulation authoritative and streams compact
// replication views plus checkpoints to the trusted LAN server.
// Guest: renders a replica of the host simulation and relays UI commands back.
// Offline local battle never enters this code path.
import {
  createReplicationView, validateReplicationView, createGuestReplica,
  createCheckpoint, validateCheckpoint, chunkUnits, NET_COMMAND_ERRORS,
  localTeamForHostSide,
} from './battle-net.js?rev=3';

const RESUME_KEY = 'generals-lobby-resume-v1';

const state = {
  ctx: null,
  role: null,
  mode: null,
  side: 0,
  match: null,
  matchId: null,
  code: null,
  token: null,
  url: null,
  socket: null,
  connected: false,
  handshaking: false,
  ended: false,
  fatal: false,
  sites: { player: null, enemy: null },
  side1IsAi: false,
  side1Human: false,
  matchHostId: null,
  seq: 0,
  lastView: null,
  lastViewSeq: 0,
  replica: null,
  guestMeta: null,
  hostLive: false,
  hostPaused: false,
  awaitingHost: false,
  opponentStatus: null,
  reconnectTimer: null,
  attemptSocket: null,
  viewTimer: null,
  checkpointTimer: null,
  requestId: 1,
  pending: new Map(),
  toastTimer: null,
  wrappersInstalled: false,
  resumeInfo: null,
  launch: null,
  keepaliveTimer: null,
  lastPingSentAt: 0,
  lastPongAt: 0,
  lastViewAt: 0,
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const normAngle = a => {
  a = a % (Math.PI * 2);
  if (a > Math.PI) a -= Math.PI * 2;
  if (a < -Math.PI) a += Math.PI * 2;
  return a;
};
const hostSideTeam = side => (side === 0 ? 'player' : 'enemy');
const buildSites = () => state.ctx.getSites();

// Team-specific T-64 research/tech helpers. The compiled simulation only tracks
// the local player's tech; the host adds an equivalent record for local enemy.
function getTech(it, team) {
  return team === 'player' ? (it.t64TechLevel || 0) : (it._netEnemyTech || 0);
}
function setTech(it, team, level) {
  if (team === 'player') it.t64TechLevel = level;
  else it._netEnemyTech = level;
}
function getResearch(it, team) {
  return team === 'player' ? (it.t64Research || null) : (it._netEnemyResearch || null);
}
function setResearch(it, team, research) {
  if (team === 'player') it.t64Research = research;
  else it._netEnemyResearch = research;
}

// ---------------------------------------------------------------------------
// Banner + toast
// ---------------------------------------------------------------------------
function dom() {
  if (typeof document === 'undefined') return {};
  if (!dom.banner) {
    const banner = document.createElement('div');
    banner.id = 'steppe-net-banner';
    banner.style.cssText = 'position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:400;display:none;align-items:center;gap:10px;padding:8px 14px;border-radius:6px;background:rgba(12,22,23,.94);border:1px solid #c9bd8c;color:#f2f2e8;font:600 13px system-ui,sans-serif;box-shadow:0 8px 24px #0008;max-width:92vw;text-align:center';
    const text = document.createElement('span');
    text.id = 'steppe-net-banner-text';
    const button = document.createElement('button');
    button.type = 'button';
    button.style.cssText = 'display:none;padding:4px 10px;border:1px solid #c5b77e;background:#34473a;color:#fff;border-radius:4px;cursor:pointer;font:700 12px system-ui,sans-serif';
    button.addEventListener('click', () => { window.location.reload(); });
    banner.append(text, button);
    document.body.append(banner);
    const toast = document.createElement('div');
    toast.id = 'steppe-net-toast';
    toast.style.cssText = 'position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:401;display:none;padding:8px 16px;border-radius:6px;background:rgba(120,30,24,.94);border:1px solid #ff9a8a;color:#fff;font:600 13px system-ui,sans-serif;max-width:88vw;text-align:center';
    document.body.append(toast);
    dom.banner = banner; dom.bannerText = text; dom.bannerButton = button; dom.toast = toast;
  }
  return dom;
}

function setBanner(message, { button = null, tone = 'info' } = {}) {
  if (typeof document === 'undefined') return;
  const d = dom();
  if (!message) { d.banner.style.display = 'none'; return; }
  d.banner.style.display = 'flex';
  d.banner.style.borderColor = tone === 'warn' ? '#e0a34a' : tone === 'error' ? '#ff7f70' : '#c9bd8c';
  d.bannerText.textContent = message;
  d.bannerButton.style.display = button ? 'inline-block' : 'none';
  if (button) d.bannerButton.textContent = button;
}

function showToast(message, ms = 3200) {
  if (typeof document === 'undefined') return;
  const d = dom();
  if (!d.toast) return;
  d.toast.textContent = message;
  d.toast.style.display = 'block';
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { d.toast.style.display = 'none'; }, ms);
}

function refreshSessionBanner() {
  if (state.fatal || state.ended) { setBanner(null); return; }
  if (!state.connected && (state.handshaking || state.reconnectTimer)) {
    setBanner('З’єднання втрачено. Перепідключення… Якщо IP власника змінився — кнопка «У меню».', { tone: 'warn', button: 'У меню' });
    return;
  }
  if (state.role === 'guest' && state.hostPaused) {
    setBanner('Гра призупинена власником гри', { tone: 'info' });
    return;
  }
  if (state.opponentStatus) {
    const left = Math.max(0, Math.ceil((state.opponentStatus.expiresAt - Date.now()) / 1000));
    const mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, '0');
    setBanner(`${state.opponentStatus.label} — очікуємо повернення (${mm}:${ss})`, { tone: 'warn' });
    return;
  }
  if (state.role === 'guest' && state.awaitingHost) {
    setBanner('Очікуємо, поки власник гри відновить бій…', { tone: 'warn', button: 'У меню' });
    return;
  }
  const infoFresh = state.sessionStartedAt && (Date.now() - state.sessionStartedAt < 6000);
  const botsMatch = typeof window !== 'undefined' && window.__steppeLastMode === 'bots';
  if (state.role === 'host') {
    const teamsNow = new Set((state.armyBases || []).map(b => b.team));
    const alliesNow = (state.botAgents || []).filter(a => a.team === 'player').length;
    setBanner(infoFresh
      ? botsMatch ? 'Бій проти ботів'
      : (teamsNow.size > 2
      ? 'Вільна сутичка · кожен за себе · команд: ' + teamsNow.size
      : alliesNow > 0 ? 'Бій · на вашій стороні союзний бот'
      : state.side1Human ? 'LAN-бій · ви власник симуляції' : 'LAN-бій · ви власник, протилежна сторона — бот')
      : null, { tone: 'info' });
  } else {
    setBanner(infoFresh ? (botsMatch ? 'Бій проти ботів' : 'LAN-бій · ваша сторона підключена') : null, { tone: 'info' });
  }
}

function startKeepalive() {
  if (state.keepaliveTimer) return;
  state.keepaliveTimer = setInterval(() => {
    if (!state.mode || state.ended || state.fatal) return;
    const now = Date.now();
    if (!state.connected || !state.socket || state.socket.readyState !== 1) return;
    if (state.lastPingSentAt && state.lastPongAt < state.lastPingSentAt && now - state.lastPingSentAt > 9000) {
      // No answer to the last keepalive: treat the link as dead and reconnect.
      state.lastPingSentAt = 0;
      try { state.socket.close(); } catch { /* close handler schedules reconnect */ }
      return;
    }
    if (state.lastPingSentAt && state.lastPongAt < state.lastPingSentAt) return;
    try {
      state.socket.send(JSON.stringify({ type: 'ping', t: now }));
      state.lastPingSentAt = now;
    } catch { /* close handler takes over */ }
    if (state.role === 'guest' && state.lastViewAt && performance.now() - state.lastViewAt > 8000 && !state.awaitingHost) {
      // Host stopped sending state (its PC slept or the link dropped) without a close event.
      try { state.socket.close(); } catch { /* ignore */ }
    }
  }, 4000);
}

function installBannerTicker() {
  if (installBannerTicker.started) return;
  installBannerTicker.started = true;
  setInterval(() => { if (state.mode && state.ctx) refreshSessionBanner(); }, 1000);
}

// ---------------------------------------------------------------------------
// Launch context
// ---------------------------------------------------------------------------
function ensureLaunchFromWindow() {
  if (state.mode) return;
  const launch = typeof window !== 'undefined' ? window.__steppeMatchLaunch : null;
  if (!launch || !launch.match) return;
  window.__steppeMatchLaunch = null;
  const match = launch.match;
  const sites = buildSites();
  const side0 = match.sides.find(s => s.index === 0) || match.sides[0];
  const side1 = match.sides.find(s => s.index === 1) || match.sides[1];
  const role = launch.isHost ? 'host' : 'guest';
  const side = Number.isInteger(launch.side) ? Math.max(0, Math.min(5, launch.side)) : 0;
  state.role = role;
  state.mode = role;
  state.side = side;
  state.match = match;
  state.matchId = match.id;
  state.matchHostId = match.host;
  state.code = launch.code || null;
  state.token = launch.token || null;
  state.url = launch.url || null;
  state.side1IsAi = !!side1.ai;
  state.side1Human = Array.isArray(side1.members) && side1.members.length > 0;
  state.launch = launch;
  state.resumeInfo = launch.resumed ? launch : null;
  if (Number.isSafeInteger(launch.lastViewSeq)) state.seq = Math.max(state.seq, launch.lastViewSeq);
  if (role === 'host') {
    state.sites = { player: sites[side0.site] || sites[1], enemy: sites[side1.site] || sites[2] };
  } else {
    const ownSite = side === 0 ? side0.site : side1.site;
    const otherSite = side === 0 ? side1.site : side0.site;
    state.sites = { player: sites[ownSite] || sites[1], enemy: sites[otherSite] || sites[2] };
  }
  // Army palette: every lobby participant picked a unique color in the room.
  // Key the map by the LOCAL engine team names (same mapping as the replica)
  // plus per-bot army keys, so units render in their army's color.
  try {
    const PAL = { blue: '#2574cc', red: '#bc3939', green: '#3c9752', yellow: '#b99520', purple: '#884eb2', orange: '#cd6c26' };
    const FALLBACKS = ['#2574cc', '#bc3939', '#3c9752', '#b99520', '#884eb2', '#cd6c26'];
    const colors = {};
    for (const s2 of match.sides) {
      const localName = localTeamForHostSide(s2.index, side);
      const idx = Number.isInteger(s2.index) ? s2.index : 0;
      colors[localName] = PAL[s2.color] || s2.color || FALLBACKS[idx % FALLBACKS.length];
      for (const bot of (Array.isArray(s2.bots) ? s2.bots : [])) {
        colors['bot_' + bot.id] = PAL[bot.color] || bot.color || colors[localName];
      }
    }
    if (!colors.player) colors.player = '#2574cc';
    state.armyColors = colors;
    if (typeof window !== 'undefined') window.__steppeArmyColors = colors;
  } catch { /* palette is cosmetic */ }
  // Flexible battles (host runs the simulation): every lobby team becomes its
  // own army ('player' = host team, 'enemy', 'enemy2', ... for the others).
  // Every bot gets its own base and commands only its own units (botTag), so
  // bots on the host team fight as allies with separate bases and free-for-all
  // works with one army per team.
  if (role === 'host') {
    const takenSites = new Set();
    const validPos = [1, 2, 3, 4, 5, 6].filter(n => sites[n]);
    const pickSite = (preferred) => {
      const candidates = Array.isArray(preferred) ? preferred : [preferred];
      for (const n of candidates) if (Number.isInteger(n) && sites[n] && !takenSites.has(n)) return n;
      return validPos.find(n => !takenSites.has(n)) ?? validPos[0] ?? 1;
    };
    const sortedSides = [...match.sides].sort((a, b) => (a.team === side0.team ? -1 : b.team === side0.team ? 1 : a.index - b.index));
    const armyBases = [];
    const botAgents = [];
    const sitesByTeam = {};
    const sideIndexByTeam = {};
    let enemyIdx = 0;
    for (const s of sortedSides) {
      const engineTeam = s.team === side0.team ? 'player' : (enemyIdx === 0 ? 'enemy' : 'enemy' + (enemyIdx + 1));
      if (engineTeam !== 'player') enemyIdx++;
      sideIndexByTeam[engineTeam] = s.index;
      const sBots = Array.isArray(s.bots) ? s.bots : [];
      const sHumans = Array.isArray(s.members) ? s.members : [];
      let mainSite = null;
      if (sHumans.length > 0 || sBots.length === 0) {
        mainSite = pickSite(s.site);
        armyBases.push({ team: engineTeam, site: sites[mainSite], botTag: null, difficulty: null, name: (sHumans.map(m => (m && m.name) || (typeof m === 'string' && s.memberNames && s.memberNames[m]) || '').filter(Boolean).join(' + ')) || (engineTeam === 'player' ? (localName() || 'Ви') : 'Гравець') });
        sitesByTeam[engineTeam] = sites[mainSite];
      }
      for (const bot of sBots) {
        const bsite = pickSite(bot && bot.site);
        armyBases.push({ team: engineTeam, site: sites[bsite], botTag: 'bot_' + bot.id, difficulty: bot.difficulty || 'normal', name: (bot.name || 'Бот') + ' (' + _diffStars(bot.difficulty) + ')' });
        botAgents.push({ key: 'bot_' + bot.id, team: engineTeam, botTag: 'bot_' + bot.id, difficulty: bot.difficulty || 'normal' });
        if (sitesByTeam[engineTeam] == null) sitesByTeam[engineTeam] = sites[bsite];
      }
    }
    state.sitesByTeam = sitesByTeam;
    state.sideIndexByTeam = sideIndexByTeam;
    state.armyBases = armyBases;
    state.botAgents = botAgents;
    if (sitesByTeam.player) state.sites.player = sitesByTeam.player;
    if (sitesByTeam.enemy) state.sites.enemy = sitesByTeam.enemy;
  }
  state.enemyExtraSites = [];
}

const isHost = () => state.mode === 'host' && state.role === 'host';
const isGuest = () => state.mode === 'guest';

function siteForTeam(team) {
  ensureLaunchFromWindow();
  const local = buildSites();
  if (state.mode && state.sitesByTeam && state.sitesByTeam[team]) return state.sitesByTeam[team];
  if (!state.mode) return team === 'player' ? local[1] : local[2];
  return state.sites[team === 'player' ? 'player' : 'enemy'] || (team === 'player' ? local[1] : local[2]);
}
function cameraStart() {
  ensureLaunchFromWindow();
  if (!state.mode) return buildSites()[1];
  return state.sites.player;
}
function teamGetsCrane(team) {
  ensureLaunchFromWindow();
  if (team === 'player') return true;
  return state.mode === 'host' && state.side1Human;
}
function teamHasExtras(team) {
  ensureLaunchFromWindow();
  if (team === 'player') return true;
  if (state.mode === 'host') return state.side1Human;
  if (state.mode === 'guest') return true;
  return false;
}
function enemyAutoTarget() {
  ensureLaunchFromWindow();
  if (isGuest()) return false;
  if (state.mode === 'host') return state.side1IsAi || (Array.isArray(state.botAgents) && state.botAgents.length > 0);
  return true;
}
// In a LAN battle with a human on the opposing side, units of the local enemy
// team still have to defend themselves when shot (same as a human player's
// units do in the offline game). The AI wave/attack behaviour stays off.
function enemyRetaliates() {
  ensureLaunchFromWindow();
  return state.mode === 'host' && !state.side1IsAi;
}
function aiBase() {
  ensureLaunchFromWindow();
  const local = buildSites();
  if (state.mode === 'host' && state.sites.enemy) return state.sites.enemy;
  return local[2];
}
function aiEnabled() {
  ensureLaunchFromWindow();
  if (isGuest()) return false;
  if (state.mode === 'host') return state.side1IsAi || (Array.isArray(state.botAgents) && state.botAgents.length > 0);
  return true;
}
function guestSideHuman() {
  ensureLaunchFromWindow();
  return state.mode === 'host' && state.side1Human;
}
function enemyExtraSites() {
  ensureLaunchFromWindow();
  return Array.isArray(state.enemyExtraSites) ? state.enemyExtraSites : [];
}  const _diffLabel = { easy: 'легкий', normal: 'нормальний', hard: 'важкий' };
  const _diffStars = d => { const n = (typeof d === 'number' && d >= 1 && d <= 6) ? d : ({ easy: 1, normal: 3, hard: 5, strateg: 6 }[d] ?? 3); return '\u2605'.repeat(n); };
  function localName() {
    try { return (window.localStorage.getItem('generals-player-name-v1') || '').trim().slice(0, 24); } catch { return ''; }
  }
  function participantName(team, botTag) {
    ensureLaunchFromWindow();
    const list = state.armyBases || [];
    const hit = list.find(b => b.team === team && (b.botTag || null) === (botTag || null));
    if (hit && hit.name) return hit.name;
    return botTag ? 'Бот' : (team === 'player' ? (localName() || 'Ви') : ('Ворог' + (team === 'enemy' ? '' : ' ' + String(team).replace('enemy', ''))));
  }
  function armyBases() {
  ensureLaunchFromWindow();
  if (state.mode && Array.isArray(state.armyBases) && state.armyBases.length) return state.armyBases;
  return [
    { team: 'player', site: siteForTeam('player'), botTag: null, difficulty: null, name: localName() || 'Ви' },
    { team: 'enemy', site: siteForTeam('enemy'), botTag: null, difficulty: null, name: 'Ворог' },
  ];
}
function aiAgents() {
  ensureLaunchFromWindow();
  // Star difficulty (1..5): higher stars = bigger tank cap, faster tempo and
  // more tactic-switching layers of the _v AI (В1 time phases, В3 random
  // rotation, В2 balance reaction, В4 counter-play, В5 objective queue).
  // Legacy strings map to stars: easy=1★, normal=3★, hard=5★.
  const starsOf = d => (typeof d === 'number' && d >= 1 && d <= 6) ? d
    : ({ easy: 1, normal: 3, hard: 5, strateg: 6 }[d] ?? 3);
  const maxFor = s => [0, 7, 9, 10, 12, 15, 18][s] ?? 10;
  const scaleFor = s => [0, 0.72, 0.85, 1, 1.2, 1.4, 1.55][s] ?? 1;
  const decorate = list => {
    const perTeam = {};
    for (const a of list) perTeam[a.team] = (perTeam[a.team] || 0) + 1;
    return list.map(a => {
      const s = starsOf(a.difficulty);
      return { ...a, maxTanks: maxFor(s) + (perTeam[a.team] - 1) * 4, scale: scaleFor(s), layers: s, stars: s, strateg: s >= 6 };
    });
  };
  if (state.mode && Array.isArray(state.botAgents) && state.botAgents.length) return decorate(state.botAgents);
  return decorate([{ key: 'enemy', team: 'enemy', botTag: null, difficulty: 'normal' }]);
}

// ---------------------------------------------------------------------------
// Session start
// ---------------------------------------------------------------------------
function onSteppeStart() {
  ensureLaunchFromWindow();
  if (!state.mode) return;
  setTimeout(() => { startNetworkSession(); }, 0);
}

function startNetworkSession() {
  if (!state.mode || state.__sessionStarted) return;
  state.__sessionStarted = true;
  installBannerTicker();
  startKeepalive();
  state.ended = false;
  state.fatal = false;
  state.sessionStartedAt = Date.now();
  const launch = state.launch || {};
  state.seq = Math.max(state.seq, Number.isSafeInteger(launch.lastViewSeq) ? launch.lastViewSeq : 0);
  const ctx = state.ctx;
  const it = ctx.getBuildings(), we = ctx.getUnits(), Q = ctx.getState();
  if (state.role === 'host') {
    state.hostLive = true;
    wrapHostManager();
    if (it._netEnemyTech === undefined) it._netEnemyTech = 0;
    if (it._netEnemyResearch === undefined) it._netEnemyResearch = null;
    if (launch.resumed && launch.checkpoint && validateCheckpoint(launch.checkpoint)) {
      try { restoreCheckpoint(launch.checkpoint); }
      catch (err) { console.error('Checkpoint restore failed:', err); showToast('Не вдалося повністю відновити бій.'); }
    }
    applyAiDifficulty();
    overrideRestartCallback();
    if (!state.url) {
      const saved = readSavedLobby();
      if (saved) { state.url = saved.url; state.code = saved.code; state.token = saved.token; }
    }
    if (launch.socket) bindSocket(launch.socket);
    else if (state.url && state.code && state.token) scheduleReconnect();
    else { state.connected = false; showToast('Немає з’єднання з кімнатою.'); }
    startHostTimers();
    if (state.connected) { sendHostCheckpoint(); sendHostView(); }
    refreshSessionBanner();
  } else {
    we.clearAll(); it.clearAll(); ctx.getAI().reset(); ctx.getVfx().clearAll();
    it.economy.player = 0; it.economy.enemy = 0;
    it.loanCooldown.player = 0; it.loanCooldown.enemy = 0;
    it.t64TechLevel = 0; it.t64Research = null; it._netEnemyTech = 0; it._netEnemyResearch = null;
    if (it.bankLevel) { it.bankLevel.player = 0; it.bankLevel.enemy = 0; }
    if (it.bankResearch) { it.bankResearch.player = null; it.bankResearch.enemy = null; }
    it.nextId = 1; we.nextId = 1;
    Q.matchTime = 0; Q.ended = false; Q.paused = false;
    Q.guardZone = null; Q.attackMoveMode = false;
    hideGuestUnsupportedUi();
    overrideRestartCallback();
    setupGuestReplica();
    installGuestWrappers();
    if (launch.socket) {
      bindSocket(launch.socket);
      if (launch.lastView && validateReplicationView(launch.lastView)) applyGuestView(launch.lastView);
      if (!launch.lastView) state.awaitingHost = true;
    } else if (state.url && state.code && state.token) {
      scheduleReconnect();
    } else {
      state.connected = false;
      showToast('Немає з’єднання з кімнатою.');
    }
    refreshSessionBanner();
  }
  if (!window.__steppePreviewMode) Q.paused = false;
}

function applyAiDifficulty() {
  const ai = state.ctx && state.ctx.getAI ? state.ctx.getAI() : null;
  if (!ai) return;
  if (typeof ai.configureAgents === 'function') {
    ai.configureAgents(aiAgents());
    return;
  }
  if (!state.side1IsAi) return;
  const side1 = state.match.sides.find(s => s.index === 1);
  const difficulty = side1 && side1.difficulty;
  const scale = difficulty === 'easy' ? 0.72 : difficulty === 'hard' ? 1.4 : 1;
  ai.maxTanks = difficulty === 'easy' ? 7 : difficulty === 'hard' ? 13 : 10;
  if (!ai.__netWrapped) {
    const orig = ai.update.bind(ai);
    ai.update = dt => orig(dt * scale);
    ai.__netWrapped = true;
  }
}

function wrapHostManager() {
  const it = state.ctx.getBuildings();
  if (it.__netTickWrapped) return;
  const origUpdate = it.update;
  it.update = function (dt, units) {
    origUpdate.call(this, dt, units);
    if (!isHost()) return;
    const research = getResearch(this, 'enemy');
    if (!research) return;
    const factory = research.factory;
    if (!factory || !factory.alive || factory.isUnderConstruction || !this.buildings.includes(factory)) {
      this.economy.enemy += research.cost || 0;
      setResearch(this, 'enemy', null);
      return;
    }
    research.remaining = Math.max(0, research.remaining - dt);
    if (research.remaining === 0) {
      setTech(this, 'enemy', research.level);
      setResearch(this, 'enemy', null);
    }
  };
  it.__netTickWrapped = true;
}

function overrideRestartCallback() {
  const callbacks = state.ctx.getHud().callbacks;
  if (callbacks.onRestart && !state.originalRestart) state.originalRestart = callbacks.onRestart;
  callbacks.onRestart = () => {
    if (state.ended) { requestRematch(); return; }
    leaveMatch({ confirmMessage: 'Покинути мережевий бій? Місце в кімнаті буде звільнено.' });
  };
}

function requestRematch() {
  let humansInMatch = 0;
  try {
    for (const sd of (state.match && Array.isArray(state.match.sides) ? state.match.sides : [])) {
      if (Array.isArray(sd.members)) humansInMatch += sd.members.length;
    }
  } catch { /* ignore */ }
  if (!state.socket || state.socket.readyState !== 1 || humansInMatch <= 1) {
    try {
      if (state.originalRestart) {
        state.originalRestart();
        try { const we = state.ctx.getUnits(); we.stats.playerLost = 0; we.stats.enemyDestroyed = 0; } catch { /* ignore */ }
        const hud0 = state.ctx && state.ctx.getHud ? state.ctx.getHud() : null;
        if (hud0 && hud0.setEndgameRematch) hud0.setEndgameRematch('');
        showToast('Новий бій проти ботів розпочинається.');
        return;
      }
    } catch { /* ignore */ }
    showToast('Немає з’єднання з кімнатою.');
    return;
  }
  try {
    state.socket.send(JSON.stringify({ type: 'rematch_request', matchId: state.matchId }));
    state.rematchState = { initiator: true, joined: 1, deadline: Date.now() + 30000 };
    if (!state.rematchTicker) state.rematchTicker = setInterval(() => {
      if (!state.rematchState) { clearInterval(state.rematchTicker); state.rematchTicker = null; return; }
      updateEndgameRematchUI();
    }, 1000);
    updateEndgameRematchUI();
    showToast('Запит на реванш надіслано. Очікування інших гравців…');
  } catch { showToast('Не вдалося надіслати запит на реванш.'); }
}

function escHtml(v) {
  return String(v == null ? '' : v).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]));
}

function showRematchPrompt(fromName, deadline) {
  if (typeof document === 'undefined') return;
  hideRematchPrompt();
  const el = document.createElement('div');
  el.className = 'rematch-prompt';
  el.id = 'rematch-prompt';
  el.innerHTML = '<h3>Реванш</h3><p>Гравець <strong>' + escHtml(fromName) + '</strong> хоче ще зіграти.<br>Підтвердіть участь — новий бій стартує автоматично через 30 с.</p><div class="rp-actions"><button id="rp-yes">Приєднатись</button><button id="rp-no" class="rp-no">Відмовитись</button></div>';
  document.body.appendChild(el);
  el.querySelector('#rp-yes').addEventListener('click', () => {
    try { if (state.socket && state.socket.readyState === 1) state.socket.send(JSON.stringify({ type: 'rematch_join', matchId: state.matchId })); } catch { /* ignore */ }
    state.rematchState = Object.assign(state.rematchState || {}, { initiator: false, pending: true, deadline });
    if (!state.rematchTicker) state.rematchTicker = setInterval(() => {
      if (!state.rematchState) { clearInterval(state.rematchTicker); state.rematchTicker = null; return; }
      updateEndgameRematchUI();
    }, 1000);
    hideRematchPrompt();
    updateEndgameRematchUI();
  });
  el.querySelector('#rp-no').addEventListener('click', () => {
    try { if (state.socket && state.socket.readyState === 1) state.socket.send(JSON.stringify({ type: 'rematch_decline', matchId: state.matchId })); } catch { /* ignore */ }
    hideRematchPrompt();
  });
}

function hideRematchPrompt() {
  if (typeof document === 'undefined') return;
  const el = document.getElementById('rematch-prompt');
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

function updateEndgameRematchUI() {
  try {
    const hud = state.ctx && state.ctx.getHud ? state.ctx.getHud() : null;
    if (!hud || !hud.setEndgameRematch) return;
    const rs = state.rematchState;
    if (!rs) { hud.setEndgameRematch(''); return; }
    if (rs.initiator) {
      const left = Math.max(0, Math.ceil(((rs.deadline || 0) - Date.now()) / 1000));
      hud.setEndgameRematch('Реванш: очікування інших гравців… приєдналися: ' + (rs.joined || 1) + '. Автостарт через ' + left + ' с.');
    } else if (rs.pending) {
      const left = Math.max(0, Math.ceil(((rs.deadline || 0) - Date.now()) / 1000));
      hud.setEndgameRematch('Ви приєдналися до реваншу. Старт через ' + left + ' с (якщо хтось ще приєднається).');
    }
  } catch { /* ignore */ }
}

function handleRematchMessage(msg) {
  switch (msg.type) {
    case 'rematch_offer': {
      state.rematchState = { initiator: false, joined: 0, deadline: msg.deadline || (Date.now() + 30000) };
      updateEndgameRematchUI();
      showRematchPrompt(msg.fromName || 'Інший гравець', state.rematchState.deadline);
      return true;
    }
    case 'rematch_joined': {
      state.rematchState = state.rematchState || {};
      state.rematchState.joined = Array.isArray(msg.joiners) ? msg.joiners.length : (msg.joined || state.rematchState.joined);
      if (Array.isArray(msg.joiners)) state.rematchState.joiners = msg.joiners;
      updateEndgameRematchUI();
      return true;
    }
    case 'rematch_declined':
      return true;
    case 'rematch_start': {
      hideRematchPrompt();
      state.rematchState = null;
      try { if (state.rematchTicker) { clearInterval(state.rematchTicker); state.rematchTicker = null; } } catch { /* ignore */ }
      try { const hud = state.ctx && state.ctx.getHud ? state.ctx.getHud() : null; if (hud && hud.setEndgameRematch) hud.setEndgameRematch(''); } catch { /* ignore */ }
      try {
        if (typeof window !== 'undefined' && msg && msg.match) {
          window.__steppeMatchLaunch = {
            match: msg.match, side: msg.youSide, isHost: !!msg.youHost,
            code: state.code, token: state.token, url: state.url, resumed: false,
          };
          state.mode = null;
          state.armyBases = null;
          state.botAgents = null;
          state.sites = {};
        }
      } catch { /* ignore */ }
      handleMatchRestart(msg);
      return true;
    }
    case 'rematch_missed': {
      hideRematchPrompt();
      state.rematchState = null;
      try { const hud = state.ctx && state.ctx.getHud ? state.ctx.getHud() : null; if (hud && hud.setEndgameRematch) hud.setEndgameRematch('Новий бій розпочався без вас.'); } catch { /* ignore */ }
      showToast('Новий бій розпочався без вас.');
      return true;
    }
    case 'rematch_cancelled': {
      hideRematchPrompt();
      state.rematchState = null;
      try { if (state.rematchTicker) { clearInterval(state.rematchTicker); state.rematchTicker = null; } } catch { /* ignore */ }
      try { const hud = state.ctx && state.ctx.getHud ? state.ctx.getHud() : null; if (hud && hud.setEndgameRematch) hud.setEndgameRematch('Ніхто не приєднався — реванш скасовано.'); } catch { /* ignore */ }
      showToast('Ніхто не приєднався — реванш скасовано.');
      return true;
    }
  }
  return false;
}

function handleMatchRestart(msg) {
  if (msg && msg.match) { state.match = msg.match; if (msg.match.id) state.matchId = msg.match.id; }
  if (msg && typeof msg.youHost === 'boolean') state.role = msg.youHost ? 'host' : 'guest';
  if (msg && Number.isSafeInteger(msg.youSide)) state.side = Math.max(0, Math.min(5, msg.youSide));
  if (msg && msg.match) {
    try {
      const sides = Array.isArray(msg.match.sides) ? msg.match.sides : [];
      const findSide = idx => sides.find(x => x.index === idx) || sides[idx] || {};
      const side1 = findSide(state.side === 0 ? 1 : 0);
      state.side1IsAi = !!side1.ai;
      state.side1Human = Array.isArray(side1.members) && side1.members.length > 0;
    } catch { /* ignore */ }
  }
  ensureLaunchFromWindow();
  state.ended = false;
  state.awaitingHost = false;
  state.opponentStatus = null;
  state.sessionStartedAt = Date.now();
  if (state.role === 'host') {
    try { if (state.originalRestart) state.originalRestart(); } catch { /* ignore */ }
    try {
      const we = state.ctx.getUnits();
      we.stats.playerLost = 0; we.stats.enemyDestroyed = 0;
    } catch { /* ignore */ }
    startHostTimers();
    if (state.connected) { sendHostCheckpoint(); sendHostView(); }
  } else {
    const ctx = state.ctx;
    const it = ctx.getBuildings(), we = ctx.getUnits(), Q = ctx.getState();
    we.clearAll(); it.clearAll();
    try { ctx.getAI().reset(); } catch { /* ignore */ }
    try { ctx.getVfx().clearAll(); } catch { /* ignore */ }
    it.economy.player = 0; it.economy.enemy = 0;
    it.loanCooldown.player = 0; it.loanCooldown.enemy = 0;
    it.t64TechLevel = 0; it.t64Research = null; it._netEnemyTech = 0; it._netEnemyResearch = null;
    if (it.bankLevel) { it.bankLevel.player = 0; it.bankLevel.enemy = 0; }
    if (it.bankResearch) { it.bankResearch.player = null; it.bankResearch.enemy = null; }
    it.nextId = 1; we.nextId = 1;
    we.stats.playerLost = 0; we.stats.enemyDestroyed = 0;
    Q.matchTime = 0; Q.ended = false; Q.paused = false;
    Q.guardZone = null; Q.attackMoveMode = false;
    state.lastViewSeq = 0;
    setupGuestReplica();
    try { ctx.getHud().hideEndGame(); ctx.getHud().hideSellModal(); } catch { /* ignore */ }
  }
  refreshSessionBanner();
}

// ---------------------------------------------------------------------------
// Host replication and checkpoints
// ---------------------------------------------------------------------------
function startHostTimers() {
  stopHostTimers();
  state.viewTimer = setInterval(() => { if (isHost() && !state.ended) sendHostView(); }, 70);
  state.checkpointTimer = setInterval(() => { if (isHost() && !state.ended) sendHostCheckpoint(); }, 2000);
}
function stopHostTimers() {
  if (state.viewTimer) { clearInterval(state.viewTimer); state.viewTimer = null; }
  if (state.checkpointTimer) { clearInterval(state.checkpointTimer); state.checkpointTimer = null; }
}

function hostSnapshotSource() {
  const ctx = state.ctx;
  const it = ctx.getBuildings(), we = ctx.getUnits(), Q = ctx.getState();
  return {
    units: we, buildings: it, state: Q, mapSize: ctx.mapSize,
    sideOf: (team) => {
      const m = state.sideIndexByTeam;
      if (m && Number.isInteger(m[team])) return m[team];
      return team === 'player' ? 0 : 1;
    },
    teamTech: { player: getTech(it, 'player'), enemy: getTech(it, 'enemy') },
    teamResearch: { player: getResearch(it, 'player'), enemy: getResearch(it, 'enemy') },
    teamBankLevel: { player: (it.bankLevel && it.bankLevel.player) || 0, enemy: (it.bankLevel && it.bankLevel.enemy) || 0 },
    teamBankResearch: { player: (it.bankResearch && it.bankResearch.player) || null, enemy: (it.bankResearch && it.bankResearch.enemy) || null },
  };
}

function sendHostView() {
  if (!state.connected || !state.socket || state.socket.readyState !== 1) return;
  try {
    state.seq++;
    const view = createReplicationView({ ...hostSnapshotSource(), seq: state.seq });
    state.socket.send(JSON.stringify({ type: 'match_state', matchId: state.matchId, seq: state.seq, view }));
  } catch (err) { console.error('Replication failed:', err); }
}

function sendHostCheckpoint() {
  if (!state.connected || !state.socket || state.socket.readyState !== 1) return;
  try {
    const Q = state.ctx.getState();
    const checkpoint = createCheckpoint({ ...hostSnapshotSource(), extra: { armyStance: Q.armyStance } });
    state.socket.send(JSON.stringify({ type: 'match_checkpoint', matchId: state.matchId, seq: state.seq, checkpoint }));
  } catch (err) { console.error('Checkpoint failed:', err); }
}

function hostEnded(winnerSide) {
  if (state.ended) return;
  state.ended = true;
  stopHostTimers();
  const we = state.ctx.getUnits(), Q = state.ctx.getState();
  let winSide = winnerSide === 0 ? 0 : 1;
  if (winnerSide !== 0 && state.sideIndexByTeam) {
    try {
      const it = state.ctx.getBuildings();
      const alive = it.buildings.find(b => b.alive && b.team !== 'player');
      if (alive && Number.isSafeInteger(state.sideIndexByTeam[alive.team])) winSide = state.sideIndexByTeam[alive.team];
    } catch { /* ignore */ }
  }
  const stats = { playerLost: we.stats.playerLost, enemyDestroyed: we.stats.enemyDestroyed, time: Q.matchTime };
  try { if (typeof window !== 'undefined' && window.__steppeMatchRows) stats.rows = window.__steppeMatchRows(); } catch { /* ignore */ }
  try {
    const results = [];
    if (state.match && Array.isArray(state.match.sides)) {
      for (const sd of state.match.sides) {
        const wonSide = (sd.index === winSide);
        for (const m of (Array.isArray(sd.members) ? sd.members : [])) {
          const mid = (m && m.id) || (typeof m === 'string' ? m : '');
          const mname = (m && m.name) || (sd.memberNames && mid && sd.memberNames[mid]) || '';
          if (mid) results.push({ id: mid, name: mname, won: wonSide, side: sd.index });
        }
      }
    }
    stats.results = results;
  } catch { /* ignore */ }
  if (state.socket && state.socket.readyState === 1 && isHost()) {
    try { state.socket.send(JSON.stringify({ type: 'match_end', matchId: state.matchId, winnerSide: winSide, stats })); } catch { /* ignore */ }
  }
  refreshSessionBanner();
}

// ---------------------------------------------------------------------------
// Guest replica
// ---------------------------------------------------------------------------
function setupGuestReplica() {
  const ctx = state.ctx;
  const it = ctx.getBuildings(), we = ctx.getUnits(), Q = ctx.getState();
  state.replica = createGuestReplica({
    guestSide: state.side,
    spawnUnit(decoded, localTeam) {
      let entity;
      if (decoded.kind === 'crane') entity = we.spawnCrane(localTeam, decoded.x, decoded.z, decoded.heading);
      else if (decoded.kind === 't80bv') entity = we.spawnT80BV(localTeam, decoded.x, decoded.z, decoded.heading);
      else if (decoded.kind === 'bulat') entity = decoded.level != null
        ? we.spawnT64Level(localTeam, decoded.x, decoded.z, decoded.heading, decoded.level)
        : we.spawnBulat(localTeam, decoded.x, decoded.z, decoded.heading);
      else if (decoded.kind === 'akm' || decoded.kind === 'pkm' || decoded.kind === 'rpg7' || decoded.kind === 'javelin')
        entity = we.spawnInfantry(decoded.kind, localTeam, decoded.x, decoded.z, decoded.heading);
      else entity = we.spawnT64Level(localTeam, decoded.x, decoded.z, decoded.heading, decoded.level ?? 0);
      if (entity && decoded.botTag) entity.botTag = decoded.botTag;
      if (!entity) return null;
      entity.id = decoded.id;
      if (decoded.id >= we.nextId) we.nextId = decoded.id + 1;
      applyGuestUnit(entity, decoded, true);
      return entity;
    },
    updateUnit(entity, decoded) { if (entity && entity.alive) applyGuestUnit(entity, decoded, false); },
    removeUnit(entity) {
      if (!entity) return;
      const index = we.units.indexOf(entity);
      if (index >= 0) we.units.splice(index, 1);
      try {
        if (entity.alive) {
          const p = ctx.makeVector(entity.x, entity.y + (entity.isInfantry ? 0.4 : 0.9), entity.z);
          ctx.getVfx().spawnExplosion(p, entity.isInfantry ? 0.55 : 1.35);
          if (!entity.isInfantry) ctx.getVfx().spawnCrater(entity.x, entity.z, 3);
        }
      } catch { /* cosmetic only */ }
      try { entity.dispose(ctx.getScene()); } catch { /* ignore */ }
    },
    spawnBuilding(decoded, localTeam) {
      const building = it._add(decoded.type, localTeam, decoded.x, decoded.z, decoded.rotationY, it.templates[decoded.type], decoded.isUnderConstruction);
      if (building && decoded.botTag) building.botTag = decoded.botTag;
      building.id = decoded.id;
      if (decoded.id >= it.nextId) it.nextId = decoded.id + 1;
      applyGuestBuilding(building, decoded);
      return building;
    },
    updateBuilding(building, decoded, localTeam) {
      if (building && building.alive) {
        if (building.isMine && localTeam && building.team !== localTeam) {
          building.team = localTeam;
          try { window.__steppePaintArmy && window.__steppePaintArmy(building); } catch {}
        }
        applyGuestBuilding(building, decoded);
      }
    },
    removeBuilding(building) {
      if (!building) return;
      try {
        if (building.alive) {
          const p = ctx.makeVector(building.x, building.y + 1.5, building.z);
          ctx.getVfx().spawnExplosion(p, 2.2);
          ctx.getVfx().spawnExplosion(ctx.makeVector(building.x + 2, building.y + 0.8, building.z - 1.6), 1.4);
          ctx.getVfx().spawnCrater(building.x, building.z, building.radius * 1.1);
        }
      } catch { /* cosmetic only */ }
      try { building.dispose(ctx.getScene()); } catch { /* ignore */ }
      const index = it.buildings.indexOf(building);
      if (index >= 0) it.buildings.splice(index, 1);
    },
    setMeta(meta) {
      state.guestMeta = meta;
      it.economy.player = meta.economy.player;
      it.economy.enemy = meta.economy.enemy;
      it.loanCooldown.player = meta.loanCooldown.player;
      it.loanCooldown.enemy = meta.loanCooldown.enemy;
      it.t64TechLevel = meta.tech.player;
      it._netEnemyTech = meta.tech.enemy;
      it.t64Research = meta.research.player;
      it._netEnemyResearch = meta.research.enemy;
      if (it.bankLevel) { it.bankLevel.player = meta.bankLevel?.player ?? 0; it.bankLevel.enemy = meta.bankLevel?.enemy ?? 0; }
      if (it.bankResearch) { it.bankResearch.player = meta.bankResearch?.player || null; it.bankResearch.enemy = meta.bankResearch?.enemy || null; }
      state.hostPaused = !!meta.paused;
      Q.paused = !!meta.paused;
    },
  });
}

function applyGuestUnit(entity, d, initial) {
  entity.maxHp = d.maxHp;
  entity.hp = Math.min(d.hp, d.maxHp);
  entity.eraCharges = d.eraCharges;
  entity.maxEraCharges = Math.max(entity.maxEraCharges || 0, d.maxEraCharges || 0);
  entity.t64AmmoMode = d.t64AmmoMode;
  entity.rpgAmmoMode = d.rpgAmmoMode;
  const unitsManager = state.ctx ? state.ctx.getUnits() : null;
  if (unitsManager) {
    try {
      if (d.kind === 't80bv' && Number.isInteger(d.level) && (entity.t80Level ?? 0) !== d.level) unitsManager.applyT80Level(entity, d.level);
      else if ((d.kind === 't64bv' || d.kind === 'bulat') && Number.isInteger(d.level) && (entity.t64Level ?? 0) !== d.level) unitsManager.applyT64Level(entity, d.level);
    } catch { /* ignore visual rebuild failure */ }
  }
  entity.smokeCooldown = d.smokeCooldown;
  entity.overdriveTimer = d.overdriveTimer;
  entity.breakthroughTimer = d.breakthroughTimer;
  entity.breakthroughCooldown = d.breakthroughCooldown;
  entity.attackMove = d.attackMove;
  entity.forcedTarget = d.forcedTarget;
  entity.isDeployingCrane = d.isDeployingCrane;
  entity.inCover = d.inCover;
  if (entity.coverBadge) entity.coverBadge.sprite.visible = !!d.inCover;
  if (entity.__netPrevCooldown === undefined) entity.__netPrevCooldown = d.fireCooldown;
  entity.fireCooldown = d.fireCooldown;
  entity.__netTarget = { x: d.x, z: d.z, heading: d.heading };
  entity.__netTargetRef = d.targetRef;
  entity.__netBuildTargetId = d.buildTargetId;
  entity.__netRepairTargetId = d.repairTargetId;
  if (initial) {
    entity.x = d.x; entity.z = d.z; entity.heading = d.heading;
    entity.turretYaw = 0;
    entity.container.position.set(entity.x, entity.y, entity.z);
    entity.selected = false;
  }
  // Selection is local UI state on the guest: keep it across host views so the
  // selection ring and HUD do not vanish ten times per second.
  entity._refreshHPBar();
}

function applyGuestBuilding(building, d) {
  building.maxHp = d.maxHp;
  building.hp = Math.min(d.hp, d.maxHp);
  if (building.isUnderConstruction !== d.isUnderConstruction) {
    building.isUnderConstruction = d.isUnderConstruction;
    if (!d.isUnderConstruction) {
      building.visual.scale.y = 1;
      building.constructProgress = 1;
      if (building.scaffold) { building.container.remove(building.scaffold); building.scaffold = null; }
    }
  }
  if (building.isUnderConstruction) {
    building.constructProgress = d.constructProgress;
    building.visual.scale.y = 0.08 + 0.92 * clamp(d.constructProgress, 0, 1);
  }
  building.queueList = d.queueList.slice();
  building.queue = d.queue;
  building.buildProgress = d.buildProgress;
  if (building.loanMarker) {
    const cooldown = building.team === 'enemy' ? (state.guestMeta?.loanCooldown?.enemy ?? 0) : (state.guestMeta?.loanCooldown?.player ?? 0);
    building.loanMarker.sprite.visible = building.team !== 'player' || cooldown <= 0;
  }
  if (d.rallyPoint && building.rallyPoint) {
    if (Math.abs(building.rallyPoint.x - d.rallyPoint.x) > 0.01 || Math.abs(building.rallyPoint.z - d.rallyPoint.z) > 0.01) {
      building.rallyPoint.x = d.rallyPoint.x;
      building.rallyPoint.z = d.rallyPoint.z;
      if (typeof building._syncRallyVisuals === 'function') building._syncRallyVisuals();
    }
  }
  building._refreshHPBar();
}

function resolveGuestRefs() {
  const we = state.ctx.getUnits(), it = state.ctx.getBuildings();
  const findUnit = id => we.units.find(u => u.id === id && u.alive) || null;
  const findBuilding = id => it.buildings.find(b => b.id === id && b.alive) || null;
  for (const unit of we.units) {
    if (!unit.alive) continue;
    const ref = unit.__netTargetRef;
    let target = null;
    if (ref) {
      const [kind, idText] = ref.split(':');
      const id = Number(idText);
      target = kind === 'building' ? findBuilding(id) : findUnit(id);
    }
    unit.target = target;
    unit.buildTarget = unit.__netBuildTargetId ? findBuilding(unit.__netBuildTargetId) : null;
    unit.repairTarget = unit.__netRepairTargetId ? findBuilding(unit.__netRepairTargetId) : null;
  }
}

function applyGuestView(view) {
  if (!state.replica || state.ended) return;
  if (!validateReplicationView(view)) { showToast('Отримано некоректний стан бою.'); return; }
  if (!state.replica.apply(view)) return;
  state.lastView = view;
  state.lastViewSeq = view.seq;
  state.lastViewAt = performance.now();
  state.awaitingHost = false;
  const Q = state.ctx.getState();
  // The guest ticks its own match clock between views; snap to the host's
  // authoritative battle time when it drifts (e.g. after resume or a stall).
  if (Math.abs(Q.matchTime - view.t) > 2) Q.matchTime = view.t;
  resolveGuestRefs();
  refreshSessionBanner();
}

function guestTick(dt) {
  const ctx = state.ctx;
  const we = ctx.getUnits(), vfx = ctx.getVfx();
  const f = 1 - Math.exp(-12 * dt);
  const meta = state.guestMeta;
  if (meta) {
    const it = ctx.getBuildings();
    const myLoanReady = (meta.loanCooldown?.player ?? 0) <= 0;
    for (const b of it.buildings) {
      if (b.loanMarker && b.team === 'player') b.loanMarker.sprite.visible = b.alive && !b.isUnderConstruction && myLoanReady;
    }
  }
  for (const unit of we.units) {
    if (!unit.alive) continue;
    const targetPos = unit.__netTarget;
    if (targetPos) {
      const dx = targetPos.x - unit.x, dz = targetPos.z - unit.z;
      const distance = Math.hypot(dx, dz);
      if (distance > 14) { unit.x = targetPos.x; unit.z = targetPos.z; }
      else if (distance > 0.03) { unit.x += dx * f; unit.z += dz * f; }
      unit.heading += normAngle(targetPos.heading - unit.heading) * f;
    }
    const target = unit.target;
    if (!unit.isCrane) {
      if (target && target.alive) {
        const angle = Math.atan2(target.x - unit.x, target.z - unit.z);
        const desired = normAngle(angle - unit.heading);
        unit.turretYaw += normAngle(desired - unit.turretYaw) * f;
      } else if (unit.turretNode) {
        unit.turretYaw += normAngle(0 - unit.turretYaw) * f;
      }
    }
    unit._syncSlopeOrientation(1 - Math.exp(-10 * dt));
    unit.container.position.set(unit.x, unit.y, unit.z);
    if (unit.isInfantry) {
      const moving = targetPos ? Math.hypot(targetPos.x - unit.x, targetPos.z - unit.z) > 0.4 : false;
      if (moving) unit.runPhase += dt * 10.2;
      unit._applyInfantryPose(moving ? 1 : 0, unit.crouchBlend);
    } else if (unit.isCrane) {
      unit.applyCraneRig();
    } else {
      if (unit.turretNode) unit.turretNode.rotation.y = unit.turretYaw;
      unit.recoil = Math.max(0, unit.recoil - dt * 4.5);
      if (unit.barrelNode) unit.barrelNode.position.z = unit.barrelRestZ - unit.recoil * 0.45;
      const previousCooldown = unit.__netPrevCooldown;
      if (previousCooldown !== undefined && unit.fireCooldown > previousCooldown + 0.05) {
        try {
          const pose = unit.getMuzzleWorldPose();
          vfx.spawnMuzzleFlash(pose.pos, pose.dir);
          if (target && target.alive) {
            const tp = ctx.makeVector(target.x, (target.y ?? 0) + (target.kind === 'building' ? 1.8 : 1.1), target.z);
            vfx.spawnTracerBullet(pose.pos.clone(), tp, () => {});
          }
        } catch { /* cosmetic */ }
      }
      unit.__netPrevCooldown = unit.fireCooldown;
    }
  }
  vfx.update(dt);
}

// ---------------------------------------------------------------------------
// Guest input wrappers
// ---------------------------------------------------------------------------
function canSendCommands() {
  ensureLaunchFromWindow();
  if (!isGuest() || state.ended || state.fatal) return false;
  if (!state.connected || !state.socket || state.socket.readyState !== 1) {
    showToast(NET_COMMAND_ERRORS.HOST_OFFLINE);
    return false;
  }
  return true;
}

function sendGuestCommand(command) {
  if (!canSendCommands()) return false;
  const requestId = state.requestId++;
  try {
    state.socket.send(JSON.stringify({ type: 'match_command', matchId: state.matchId, requestId, command }));
  } catch {
    showToast(NET_COMMAND_ERRORS.NOT_AVAILABLE);
    return false;
  }
  const timer = setTimeout(() => {
    if (state.pending.delete(requestId)) showToast(NET_COMMAND_ERRORS.TIMEOUT);
  }, 6000);
  state.pending.set(requestId, { command: command.type, timer });
  return true;
}

function sendUnitChunks(type, units, extra) {
  const ids = units.filter(u => u && u.alive).map(u => u.id);
  if (!ids.length) return false;
  let sent = false;
  for (const chunk of chunkUnits(ids, 32)) sent = sendGuestCommand({ type, units: chunk, ...extra }) || sent;
  return sent;
}

function installGuestWrappers() {
  const ctx = state.ctx;
  if (state.wrappersInstalled) return;
  state.wrappersInstalled = true;
  const we = ctx.getUnits(), it = ctx.getBuildings(), hud = ctx.getHud();

  we.issueMoveOrder = function (units, x, z, attackMove = false) {
    if (!units || !units.length) return;
    sendUnitChunks('move', units, { x, z, attackMove: !!attackMove });
  };
  we.issueAttackTarget = function (units, target) {
    if (!units || !units.length || !target || !target.alive) return;
    sendUnitChunks('attack', units, { target: `${target.kind === 'building' ? 'building' : 'unit'}:${target.id}` });
  };
  we.issueStopOrder = function (units) { sendUnitChunks('stop', units, {}); };
  we.assignBuildSite = function (crane, building) {
    if (!crane || !building || building.__netPending || building.team !== 'player') return;
    sendGuestCommand({ type: 'assign_build', cranes: [crane.id], building: building.id });
  };
  we.assignRepairTarget = function (crane, building) {
    if (!crane || !building || building.__netPending || building.team !== 'player') return;
    sendGuestCommand({ type: 'assign_repair', cranes: [crane.id], building: building.id });
  };
  we.triggerTuchaSmoke = function (unit) {
    if (!unit || !unit.alive || unit.team !== 'player' || unit.smokeCooldown > 0) return false;
    return sendGuestCommand({ type: 'ability', kind: 't64-smoke', units: [unit.id] });
  };

  it.queueTank = function (team, kind = 't64bv') {
    if (team !== 'player') return false;
    if (kind === 'tank') kind = 't64bv';
    return sendGuestCommand({ type: 'queue_tank', kind });
  };
  it.queueCrane = function (team) { return team === 'player' ? sendGuestCommand({ type: 'queue_crane' }) : false; };
  it.queueInfantry = function (kind, team = 'player') { return team === 'player' ? sendGuestCommand({ type: 'queue_infantry', kind }) : false; };
  it.startT64Research = function () {
    const factory = it.getSelectedBuildings().find(b => b.team === 'player' && b.type === 'war_factory' && !b.isUnderConstruction)
      || it.buildings.find(b => b.team === 'player' && b.type === 'war_factory' && b.alive && !b.isUnderConstruction);
    if (!factory) return false;
    return sendGuestCommand({ type: 'research', factory: factory.id });
  };
  it.startBankUpgrade = function (team = 'player', bankArg = null) {
    if (team !== 'player') return false;
    const bank = bankArg || it.getSelectedBuildings()[0];
    if (!bank || bank.type !== 'bank' || bank.team !== 'player' || !bank.alive || bank.isUnderConstruction) return false;
    if (it.bankResearch && it.bankResearch.player) return false;
    return sendGuestCommand({ type: 'bank_upgrade', building: bank.id });
  };
  we.applyT64Level = function (unit, level) {
    if (!unit || !unit.alive || unit.team !== 'player') return null;
    if (!sendGuestCommand({ type: 'upgrade_unit', unit: unit.id })) return null;
    return unit;
  };
  it.requestBankLoan = function () {
    const selected = it.getSelectedBuildings();
    if (selected.length !== 1) return false;
    const bank = selected[0];
    if (bank.type !== 'bank' || bank.team !== 'player' || !bank.alive || bank.isUnderConstruction || it.loanCooldown.player > 0) return false;
    return sendGuestCommand({ type: 'loan', building: bank.id });
  };
  it.sellBuilding = function (building) {
    if (!building || !building.alive || building.team !== 'player') return 0;
    const refund = it.getSellRefund(building);
    if (!sendGuestCommand({ type: 'sell', building: building.id })) return 0;
    return refund;
  };
  it.placeConstructionSite = function (type, team, x, z, yaw = Math.PI * 0.75) {
    if (team !== 'player') return null;
    const specs = ctx.constants();
    if (!type || type === 'supply_center' || !it.templates[type] || !specs.Tn[type]) return null;
    if (it.economy.player < specs.Tn[type].cost) return null;
    if (!it.canPlaceBuilding(type, x, z, 'player')) return null;
    const selectedCranes = we.getSelectedPlayerUnits().filter(o => o.isCrane);
    const cranes = selectedCranes.length > 0 ? selectedCranes : we.units.filter(o => o.alive && o.team === 'player' && o.isCrane).slice(0, 1);
    if (!sendGuestCommand({ type: 'build', buildingType: type, x, z, yaw, cranes: cranes.slice(0, 8).map(c => c.id) })) return null;
    return { __netPending: true, id: -1, kind: 'building', team: 'player', alive: true, isUnderConstruction: true, x, z, name: specs.Tn[type].label };
  };

  const callbacks = hud.callbacks;
  callbacks.onTogglePause = () => { showToast('Пауза доступна лише власнику гри.'); };
  // Buildings are plain objects created later, so the rally-point click is
  // routed through a hook in the bundle instead of wrapping a prototype.
  callbacks.onRallyBuildings = (buildings, x, z) => {
    for (const building of buildings) {
      if (!building || !building.alive || building.team !== 'player') continue;
      sendGuestCommand({ type: 'rally', building: building.id, x, z });
    }
  };
  callbacks.onToggleT64Ammo = () => {
    const units = we.getSelectedPlayerUnits().filter(u => u.isT64 && (u.t64Level == null || u.t64Level >= 2));
    if (!units.length) return;
    sendUnitChunks('ability', units, { kind: 't64-ammo', mode: units[0].t64AmmoMode === 'bps' ? 'kombat' : 'bps' });
  };
  callbacks.onToggleRpgAmmo = () => {
    const units = we.getSelectedPlayerUnits().filter(u => u.kind === 'rpg7');
    if (!units.length) return;
    sendUnitChunks('ability', units, { kind: 'rpg-ammo', mode: units[0].rpgAmmoMode === 'heat' ? 'thermobaric' : 'heat' });
  };
  callbacks.onBankUpgrade = () => {
    const selected = it.getSelectedBuildings();
    if (selected.length !== 1) return;
    it.startBankUpgrade('player', selected[0]);
  };
  callbacks.onUnitUpgrade = () => {
    const units = we.getSelectedPlayerUnits();
    if (units.length !== 1 || units[0].team !== 'player') return;
    sendGuestCommand({ type: 'upgrade_unit', unit: units[0].id });
  };
  callbacks.onT80Breakthrough = () => {
    const units = we.getSelectedPlayerUnits().filter(u => u.isT80 && u.breakthroughCooldown <= 0);
    if (!units.length) return;
    sendUnitChunks('ability', units, { kind: 't80-boost' });
  };
}

function hideGuestUnsupportedUi() {
  const stance = document.getElementById('army-stance');
  if (stance) stance.style.display = 'none';
  const pauseBtn = document.getElementById('btn-pause');
  if (pauseBtn) pauseBtn.title = 'Пауза доступна лише власнику гри';
}

function leaveMatch({ confirmMessage = null } = {}) {
  if (confirmMessage && !window.confirm(confirmMessage)) return;
  try {
    if (state.socket && state.socket.readyState === 1) state.socket.send(JSON.stringify({ type: 'leave' }));
  } catch { /* ignore */ }
  try { localStorage.removeItem(RESUME_KEY); } catch { /* ignore */ }
  setTimeout(() => window.location.reload(), 120);
}

// ---------------------------------------------------------------------------
// Host command application (server binds side; host validates ownership)
// ---------------------------------------------------------------------------
function resolveHostUnits(we, ids, team) {
  if (!Array.isArray(ids) || ids.length < 1 || ids.length > 32) return { error: 'BAD_UNITS' };
  const map = new Map(we.units.map(u => [u.id, u]));
  const selected = [];
  for (const id of ids) {
    const unit = map.get(id);
    if (!unit || !unit.alive) return { error: 'BAD_UNITS' };
    if (unit.team !== team) return { error: 'NOT_OWNER' };
    selected.push(unit);
  }
  return { units: selected };
}

function resolveHostBuilding(it, id, team) {
  const building = it.buildings.find(b => b.id === id);
  if (!building || !building.alive) return { error: 'BAD_TARGET' };
  if (building.team !== team) return { error: 'NOT_OWNER' };
  return { building };
}

function resolveHostTarget(we, it, ref, team) {
  if (typeof ref !== 'string') return null;
  const match = /^(unit|building):([1-9][0-9]{0,14})$/.exec(ref);
  if (!match) return null;
  const id = Number(match[2]);
  const target = match[1] === 'building' ? it.buildings.find(b => b.id === id) : we.units.find(u => u.id === id);
  if (!target || !target.alive || target.team === team) return null;
  return target;
}

function applyHostCommand(msg) {
  const ctx = state.ctx;
  const it = ctx.getBuildings(), we = ctx.getUnits(), Q = ctx.getState();
  const { ai, ol, Pi, Ci, T64_LEVELS, Tn } = ctx.constants();
  const result = (ok, code) => ({ ok, code });
  if (state.ended || Q.ended || Q.paused) return result(false, 'NOT_PLAYING');
  if (!msg || !msg.command || typeof msg.command !== 'object') return result(false, 'BAD_COMMAND');
  const team = hostSideTeam(msg.side);
  const c = msg.command;
  const halfMap = ctx.mapSize / 2 - 8;
  const validCoord = (x, z) => Number.isFinite(x) && Number.isFinite(z) && Math.abs(x) <= halfMap && Math.abs(z) <= halfMap;

  const pickQueueBuilding = (type, filter) => {
    const list = it.buildings.filter(b => b.alive && !b.isUnderConstruction && b.team === team && b.type === type && filter(b));
    if (!list.length) return null;
    list.sort((a, b) => (a.queueList.length - b.queueList.length) || (b.buildProgress - a.buildProgress));
    return list[0];
  };
  const resolveCranes = ids => {
    if (!Array.isArray(ids)) return { error: 'BAD_UNITS' };
    const cranes = [];
    for (const id of ids.slice(0, 8)) {
      const crane = we.units.find(u => u.id === id && u.alive && u.isCrane && u.team === team);
      if (!crane) return { error: 'NOT_OWNER' };
      cranes.push(crane);
    }
    return { cranes };
  };

  switch (c.type) {
    case 'move': {
      const { units, error } = resolveHostUnits(we, c.units, team);
      if (error) return result(false, error);
      if (!validCoord(c.x, c.z)) return result(false, 'BAD_DESTINATION');
      we.issueMoveOrder(units, c.x, c.z, c.attackMove === true);
      return result(true, 'ACCEPTED');
    }
    case 'attack': {
      const { units, error } = resolveHostUnits(we, c.units, team);
      if (error) return result(false, error);
      const target = resolveHostTarget(we, it, c.target, team);
      if (!target) return result(false, 'BAD_TARGET');
      if (units.every(u => u.isCrane || ((u.kind === 'rpg7' || u.kind === 'javelin') && target.isInfantry))) return result(false, 'NO_COMPATIBLE_WEAPONS');
      we.issueAttackTarget(units, target);
      return result(true, 'ACCEPTED');
    }
    case 'stop': {
      const { units, error } = resolveHostUnits(we, c.units, team);
      if (error) return result(false, error);
      we.issueStopOrder(units);
      return result(true, 'ACCEPTED');
    }
    case 'queue_tank': {
      let token = c.kind;
      if (token === 'tank') token = 't64bv';
      if (!['t64bv', 't80bv', 'bulat'].includes(token)) return result(false, 'BAD_COMMAND');
      if (token === 't64bv') token = 't64l' + getTech(it, team);
      const spec = Ci[token];
      if (!spec) return result(false, 'NOT_AVAILABLE');
      if (it.economy[team] < spec.cost) return result(false, 'NOT_ENOUGH_RESOURCES');
      const factory = pickQueueBuilding('war_factory', b => b.queueList.length < ai);
      if (!factory) return result(false, 'NOT_AVAILABLE');
      it.economy[team] -= spec.cost;
      factory.queueList.push(token);
      factory.queue = factory.queueList.length;
      return result(true, 'ACCEPTED');
    }
    case 'queue_crane': {
      if (it.economy[team] < ol) return result(false, 'NOT_ENOUGH_RESOURCES');
      const center = pickQueueBuilding('command_center', b => b.queue < ai);
      if (!center) return result(false, 'NOT_AVAILABLE');
      it.economy[team] -= ol;
      center.queue++;
      return result(true, 'ACCEPTED');
    }
    case 'queue_infantry': {
      const spec = Pi[c.kind];
      if (!spec) return result(false, 'BAD_COMMAND');
      const javelinCount = we.units.filter(u => u.alive && u.team === team && u.kind === 'javelin').length
        + it.buildings.filter(b => b.alive && b.team === team && b.type === 'barracks').reduce((sum, b) => sum + b.queueList.filter(k => k === 'javelin').length, 0);
      if (c.kind === 'javelin' && javelinCount >= 20) return result(false, 'NOT_AVAILABLE');
      if (it.economy[team] < spec.cost) return result(false, 'NOT_ENOUGH_RESOURCES');
      const barracks = pickQueueBuilding('barracks', b => b.queueList.length < ai);
      if (!barracks) return result(false, 'NOT_AVAILABLE');
      it.economy[team] -= spec.cost;
      barracks.queueList.push(c.kind);
      barracks.queue = barracks.queueList.length;
      return result(true, 'ACCEPTED');
    }
    case 'research': {
      if (getResearch(it, team) || getTech(it, team) >= 5) return result(false, 'NOT_AVAILABLE');
      const level = getTech(it, team) + 1;
      const spec = T64_LEVELS[level];
      let factory = Number.isSafeInteger(c.factory)
        ? it.buildings.find(b => b.id === c.factory && b.alive && b.team === team && b.type === 'war_factory' && !b.isUnderConstruction) || null
        : null;
      if (!factory) factory = it.buildings.find(b => b.alive && b.team === team && b.type === 'war_factory' && !b.isUnderConstruction) || null;
      if (!factory) return result(false, 'NOT_AVAILABLE');
      if (it.economy[team] < spec.researchCost) return result(false, 'NOT_ENOUGH_RESOURCES');
      it.economy[team] -= spec.researchCost;
      setResearch(it, team, { factory, level, remaining: spec.researchTime, cost: spec.researchCost });
      return result(true, 'ACCEPTED');
    }
    case 'build': {
      const type = c.buildingType;
      const spec = Tn[type];
      if (!spec || type === 'supply_center' || !it.templates[type]) return result(false, 'BAD_COMMAND');
      if (!validCoord(c.x, c.z) || !Number.isFinite(c.yaw)) return result(false, 'BAD_DESTINATION');
      if (it.economy[team] < spec.cost) return result(false, 'NOT_ENOUGH_RESOURCES');
      const { cranes, error } = resolveCranes(c.cranes || []);
      if (error) return result(false, error);
      const building = it.placeConstructionSite(type, team, c.x, c.z, c.yaw);
      if (!building) return result(false, 'NOT_AVAILABLE');
      for (const crane of cranes) we.assignBuildSite(crane, building);
      return result(true, 'ACCEPTED');
    }
    case 'sell': {
      const { building, error } = resolveHostBuilding(it, c.building, team);
      if (error) return result(false, error);
      const refund = it.sellBuilding(building, team);
      if (!refund) return result(false, 'NOT_AVAILABLE');
      return result(true, 'ACCEPTED');
    }
    case 'loan': {
      const { building, error } = resolveHostBuilding(it, c.building, team);
      if (error) return result(false, error);
      if (building.type !== 'bank' || building.isUnderConstruction) return result(false, 'BAD_TARGET');
      if (it.loanCooldown[team] > 0) return result(false, 'NOT_AVAILABLE');
      it.economy[team] += 3000;
      it.loanCooldown[team] = 300;
      if (building.loanMarker) building.loanMarker.sprite.visible = building.team !== 'player' || it.loanCooldown.player <= 0;
      return result(true, 'ACCEPTED');
    }
    case 'bank_upgrade': {
      const { building, error } = resolveHostBuilding(it, c.building, team);
      if (error) return result(false, error);
      if (building.type !== 'bank' || building.isUnderConstruction) return result(false, 'BAD_TARGET');
      if (it.bankResearch && it.bankResearch[team]) return result(false, 'NOT_AVAILABLE');
      const level = (it.bankLevel && it.bankLevel[team]) || 0;
      const bankLevels = ctx.constants().BANK_LEVELS;
      if (level >= 5 || !bankLevels || !bankLevels[level + 1]) return result(false, 'NOT_AVAILABLE');
      const spec = bankLevels[level + 1];
      if (it.economy[team] < spec.cost) return result(false, 'NOT_ENOUGH_RESOURCES');
      it.economy[team] -= spec.cost;
      if (!it.bankLevel) it.bankLevel = { player: 0, enemy: 0 };
      if (!it.bankResearch) it.bankResearch = { player: null, enemy: null };
      it.bankResearch[team] = { factory: building, level: level + 1, remaining: spec.time, cost: spec.cost };
      return result(true, 'ACCEPTED');
    }
    case 'upgrade_unit': {
      const { units, error } = resolveHostUnits(we, [c.unit], team);
      if (error) return result(false, error);
      const unit = units[0];
      const spec = typeof we.getUnitUpgrade === 'function' ? we.getUnitUpgrade(unit) : null;
      if (!spec) return result(false, 'NOT_AVAILABLE');
      if (it.economy[team] < spec.cost) return result(false, 'NOT_ENOUGH_RESOURCES');
      it.economy[team] -= spec.cost;
      if (spec.type === 't80') we.applyT80Level(unit, spec.nextLevel);
      else we.applyT64Level(unit, spec.nextLevel);
      return result(true, 'ACCEPTED');
    }
    case 'rally': {
      const { building, error } = resolveHostBuilding(it, c.building, team);
      if (error) return result(false, error);
      if (!validCoord(c.x, c.z)) return result(false, 'BAD_DESTINATION');
      if (typeof building.setRallyPoint !== 'function') return result(false, 'NOT_AVAILABLE');
      building.setRallyPoint(c.x, c.z);
      return result(true, 'ACCEPTED');
    }
    case 'assign_build': {
      const { building, error } = resolveHostBuilding(it, c.building, team);
      if (error) return result(false, error);
      if (!building.isUnderConstruction) return result(false, 'BAD_TARGET');
      const { cranes, error: craneError } = resolveCranes(c.cranes);
      if (craneError || !cranes.length) return result(false, craneError || 'BAD_UNITS');
      for (const crane of cranes) we.assignBuildSite(crane, building);
      return result(true, 'ACCEPTED');
    }
    case 'assign_repair': {
      const { building, error } = resolveHostBuilding(it, c.building, team);
      if (error) return result(false, error);
      if (building.isUnderConstruction || building.hp >= building.maxHp) return result(false, 'BAD_TARGET');
      const { cranes, error: craneError } = resolveCranes(c.cranes);
      if (craneError || !cranes.length) return result(false, craneError || 'BAD_UNITS');
      for (const crane of cranes) we.assignRepairTarget(crane, building);
      return result(true, 'ACCEPTED');
    }
    case 'ability': {
      const { units, error } = resolveHostUnits(we, c.units, team);
      if (error) return result(false, error);
      if (c.kind === 't64-ammo') {
        if (c.mode !== 'bps' && c.mode !== 'kombat') return result(false, 'BAD_COMMAND');
        const eligible = units.filter(u => u.isT64 && (u.t64Level == null || u.t64Level >= 2));
        if (!eligible.length) return result(false, 'NOT_AVAILABLE');
        for (const unit of eligible) unit.t64AmmoMode = c.mode;
        return result(true, 'ACCEPTED');
      }
      if (c.kind === 'rpg-ammo') {
        if (c.mode !== 'heat' && c.mode !== 'thermobaric') return result(false, 'BAD_COMMAND');
        const eligible = units.filter(u => u.kind === 'rpg7');
        if (!eligible.length) return result(false, 'NOT_AVAILABLE');
        for (const unit of eligible) unit.rpgAmmoMode = c.mode;
        return result(true, 'ACCEPTED');
      }
      if (c.kind === 't64-smoke') {
        let any = false;
        for (const unit of units) if (unit.isT64 && we.triggerTuchaSmoke(unit)) any = true;
        return any ? result(true, 'ACCEPTED') : result(false, 'NOT_AVAILABLE');
      }
      if (c.kind === 't80-boost') {
        let any = false;
        for (const unit of units) {
          if (unit.isT80 && unit.breakthroughCooldown <= 0 && ctx.isBoostOpen(unit)) {
            unit.breakthroughTimer = 5; unit.breakthroughCooldown = 25; any = true;
          }
        }
        return any ? result(true, 'ACCEPTED') : result(false, 'NOT_AVAILABLE');
      }
      return result(false, 'BAD_COMMAND');
    }
    default:
      return result(false, 'BAD_COMMAND');
  }
}

// ---------------------------------------------------------------------------
// Socket sessions
// ---------------------------------------------------------------------------
function readSavedLobby() {
  try {
    const value = JSON.parse(localStorage.getItem(RESUME_KEY));
    if (value && typeof value.url === 'string' && /^[A-Z0-9]{4,8}$/.test(value.code) && /^[a-f0-9]{64}$/.test(value.token)) return value;
  } catch { /* ignore */ }
  return null;
}

function bindSocket(socket) {
  if (state.socket && state.socket !== socket) {
    try { state.socket.removeEventListener('message', handleSocketMessage); } catch { /* ignore */ }
  }
  state.socket = socket;
  state.connected = socket.readyState === 1;
  state.lastPingSentAt = 0;
  state.lastPongAt = Date.now();
  if (state.role === 'host') state.lastViewAt = 0;
  socket.addEventListener('message', handleSocketMessage);
  socket.addEventListener('close', () => onSocketClosed(socket));
  refreshSessionBanner();
}

function handleSocketMessage(event) {
  let msg;
  try { msg = JSON.parse(typeof event.data === 'string' ? event.data : ''); } catch { return; }
  if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;
  if (!state.mode) return;
  if (msg.type === 'pong') { state.lastPongAt = Date.now(); return; }
  if (handleRematchMessage(msg)) return;
  if (state.role === 'host') handleHostMessage(msg);
  else handleGuestMessage(msg);
}

function handleHostMessage(msg) {
  switch (msg.type) {
    case 'match_restart': {
      handleMatchRestart(msg);
      return;
    }
    case 'match_command': {
      const outcome = applyHostCommand(msg);
      if (state.socket && state.socket.readyState === 1) {
        try {
          state.socket.send(JSON.stringify({ type: 'match_result', target: msg.from, requestId: msg.requestId, ok: outcome.ok, code: outcome.code }));
        } catch { /* ignore */ }
      }
      return;
    }
    case 'participant_disconnected': {
      if (msg.id === state.matchHostId) return;
      const player = state.match.participants.find(p => p.id === msg.id);
      if (!player) return;
      state.opponentStatus = {
        id: msg.id,
        expiresAt: msg.expiresAt || (Date.now() + (state.match.reconnectMs || 120000)),
        label: player.side === state.side ? 'Союзник тимчасово від’єднався' : 'Гравець тимчасово від’єднався',
      };
      sendHostCheckpoint();
      refreshSessionBanner();
      return;
    }
    case 'participant_resumed': {
      if (state.opponentStatus && state.opponentStatus.id === msg.id) state.opponentStatus = null;
      sendHostCheckpoint();
      sendHostView();
      refreshSessionBanner();
      return;
    }
    case 'participant_left':
    case 'participant_expired': {
      if (state.opponentStatus && state.opponentStatus.id === msg.id) state.opponentStatus = null;
      refreshSessionBanner();
      if (msg.type === 'participant_left') showToast('Гравець покинув бій.', 2500);
      if (msg.type === 'participant_expired') showToast('Гравець не повернувся. Бій триває.', 3000);
      return;
    }
    case 'match_end':
    case 'match_aborted':
      state.ended = true;
      stopHostTimers();
      refreshSessionBanner();
      return;
    default:
      return;
  }
}

function handleGuestMessage(msg) {
  switch (msg.type) {
    case 'match_restart': {
      handleMatchRestart(msg);
      return;
    }
    case 'match_state': {
      if (msg.matchId && msg.matchId !== state.matchId) return;
      applyGuestView(msg.view);
      return;
    }
    case 'match_command_result': {
      const pending = state.pending.get(msg.requestId);
      if (pending) { state.pending.delete(msg.requestId); clearTimeout(pending.timer); }
      if (!msg.ok) showToast(NET_COMMAND_ERRORS[msg.code] || `Наказ відхилено (${msg.code || '?'})`);
      return;
    }
    case 'match_end': {
      if (state.ended) return;
      state.ended = true; state.awaitingHost = false; state.opponentStatus = null;
      const ctx = state.ctx;
      const Q = ctx.getState(), we = ctx.getUnits();
      const raw = msg.stats || { playerLost: 0, enemyDestroyed: 0, time: Q.matchTime };
      const stats = state.side === 0 ? raw : { playerLost: raw.enemyDestroyed, enemyDestroyed: raw.playerLost, time: raw.time };
      const won = msg.winnerSide === state.side;
      Q.ended = true;
      Q.matchTime = stats.time || Q.matchTime;
      we.stats.playerLost = stats.playerLost;
      we.stats.enemyDestroyed = stats.enemyDestroyed;
      try {
        ctx.getAudio().updateEngineRumble(0);
        ctx.getAudio().playEndGame(won);
        ctx.getHud().showEndGame(won, stats, stats.time || Q.matchTime, stats.rows);
      } catch { /* ignore */ }
      refreshSessionBanner();
      return;
    }
    case 'match_aborted': {
      state.ended = true; state.awaitingHost = false; state.opponentStatus = null;
      stopReconnectTimer();
      const reason = msg.reason === 'HOST_TIMEOUT' ? 'Власник гри не повернувся вчасно' : 'Власник гри вийшов із бою';
      setBanner(`${reason}. Бій завершено.`, { button: 'У меню', tone: 'error' });
      try { state.ctx.getState().paused = true; } catch { /* ignore */ }
      return;
    }
    case 'participant_disconnected': {
      if (msg.id === state.matchHostId) {
        state.awaitingHost = true;
        state.opponentStatus = null;
        refreshSessionBanner();
        return;
      }
      const player = state.match.participants.find(p => p.id === msg.id);
      if (player) {
        state.opponentStatus = {
          id: msg.id, expiresAt: msg.expiresAt || Date.now() + (state.match.reconnectMs || 120000),
          label: player.side === state.side ? 'Союзник тимчасово від’єднався' : 'Гравець тимчасово від’єднався',
        };
      }
      refreshSessionBanner();
      return;
    }
    case 'participant_resumed': {
      if (msg.id === state.matchHostId) state.awaitingHost = false;
      if (state.opponentStatus && state.opponentStatus.id === msg.id) state.opponentStatus = null;
      refreshSessionBanner();
      return;
    }
    case 'participant_left':
    case 'participant_expired': {
      if (state.opponentStatus && state.opponentStatus.id === msg.id) state.opponentStatus = null;
      refreshSessionBanner();
      return;
    }
    default:
      return;
  }
}

function stopReconnectTimer() {
  if (state.reconnectTimer) { clearTimeout(state.reconnectTimer); state.reconnectTimer = null; }
}

function applyGuestResume(msg) {
  if (msg.lastView && validateReplicationView(msg.lastView)) {
    state.lastViewSeq = Math.max(state.lastViewSeq, msg.lastViewSeq || 0);
    applyGuestView(msg.lastView);
  }
  state.awaitingHost = false;
  refreshSessionBanner();
}

function onSocketClosed(socket) {
  if (state.socket !== socket) return;
  state.connected = false;
  if (state.ended || state.fatal) return;
  scheduleReconnect();
}

function scheduleReconnect() {
  if (state.reconnectTimer || state.handshaking) return;
  if (!state.url || !state.code || !state.token) {
    if (!state.fatal) {
      state.fatal = true;
      setBanner('Втрачено з’єднання з кімнатою.', { button: 'У меню', tone: 'error' });
    }
    return;
  }
  refreshSessionBanner();
  state.reconnectTimer = setTimeout(() => { state.reconnectTimer = null; attemptReconnect(); }, 700);
}

function attemptReconnect() {
  if (state.ended || state.fatal || state.handshaking) return;
  if (!state.url || !state.code || !state.token) { scheduleReconnect(); return; }
  let ws;
  try { ws = new WebSocket(state.url); } catch { scheduleReconnect(); return; }
  state.attemptSocket = ws;
  state.handshaking = true;
  refreshSessionBanner();
  let sawJoined = null, done = false;
  const retry = (delay = 1200) => {
    if (done) return;
    done = true;
    state.handshaking = false;
    try { ws.close(); } catch { /* ignore */ }
    if (state.attemptSocket === ws) state.attemptSocket = null;
    if (!state.fatal && !state.ended) {
      state.reconnectTimer = setTimeout(() => { state.reconnectTimer = null; attemptReconnect(); }, delay);
      refreshSessionBanner();
    }
  };
  const timer = setTimeout(() => retry(1500), 4000);
  const onMessage = event => {
    if (done) return;
    let msg;
    try { msg = JSON.parse(event.data); } catch { return; }
    if (msg.type === 'joined' && msg.resumed) {
      sawJoined = msg;
      if (!msg.match) { retry(300); return; }
      state.match = msg.match;
      state.matchId = msg.match.id;
      return;
    }
    if (msg.type === 'match_resumed' && sawJoined) {
      clearTimeout(timer);
      done = true;
      state.handshaking = false;
      state.attemptSocket = null;
      ws.removeEventListener('message', onMessage);
      if (state.socket && state.socket !== ws) {
        try { state.socket.removeEventListener('message', handleSocketMessage); } catch { /* ignore */ }
      }
      state.socket = ws;
      state.connected = true;
      state.lastPingSentAt = 0;
      state.lastPongAt = Date.now();
      state.lastViewAt = 0;
      ws.addEventListener('message', handleSocketMessage);
      ws.addEventListener('close', () => onSocketClosed(ws));
      if (state.role === 'host') {
        state.seq = Math.max(state.seq, msg.lastViewSeq || 0);
        sendHostCheckpoint();
        sendHostView();
        refreshSessionBanner();
      } else {
        applyGuestResume(msg);
      }
      return;
    }
    if (msg.type === 'error') {
      if (msg.code === 'RESUME_ACTIVE') { retry(1200); return; }
      if (msg.code === 'RESUME_EXPIRED' || msg.code === 'RESUME_NOT_FOUND') {
        clearTimeout(timer);
        done = true;
        state.handshaking = false;
        state.attemptSocket = null;
        state.connected = false;
        state.fatal = true;
        try { ws.close(); } catch { /* ignore */ }
        setBanner('Час повернення в бій минув. Місце в кімнаті звільнено.', { button: 'У меню', tone: 'error' });
        try { state.ctx.getState().paused = true; } catch { /* ignore */ }
      }
    }
  };
  ws.addEventListener('open', () => {
    try { ws.send(JSON.stringify({ type: 'resume', code: state.code, token: state.token })); }
    catch { retry(); }
  });
  ws.addEventListener('message', onMessage);
  ws.addEventListener('error', () => { /* close follows */ });
  ws.addEventListener('close', () => { if (!done) retry(1500); });
}

// ---------------------------------------------------------------------------
// Host checkpoint restore
// ---------------------------------------------------------------------------
function restoreCheckpoint(ck) {
  const ctx = state.ctx;
  const it = ctx.getBuildings(), we = ctx.getUnits(), Q = ctx.getState();
  we.clearAll(); it.clearAll(); ctx.getAI().reset(); ctx.getVfx().clearAll();
  it.economy.player = ck.economy.player;
  it.economy.enemy = ck.economy.enemy;
  it.loanCooldown.player = ck.loanCooldown.player;
  it.loanCooldown.enemy = ck.loanCooldown.enemy;
  it.t64TechLevel = ck.tech.player || 0;
  it.t64Research = null;
  if (it.bankLevel) { it.bankLevel.player = (ck.bankLevel && ck.bankLevel.player) || 0; it.bankLevel.enemy = (ck.bankLevel && ck.bankLevel.enemy) || 0; }
  if (it.bankResearch) { it.bankResearch.player = null; it.bankResearch.enemy = null; }
  it._netEnemyTech = ck.tech.enemy || 0;
  it._netEnemyResearch = null;
  it.nextId = 1; we.nextId = 1;

  const buildingMap = new Map();
  let maxBuildingId = 0;
  for (const rec of ck.buildings) {
    const template = it.templates[rec.type];
    if (!template) continue;
    const building = it._add(rec.type, rec.team, rec.x, rec.z, rec.rotationY, template, rec.isUnderConstruction);
    building.id = rec.id;
    maxBuildingId = Math.max(maxBuildingId, rec.id);
    building.hp = rec.hp;
    building.maxHp = rec.maxHp;
    building.isUnderConstruction = rec.isUnderConstruction;
    building.constructProgress = rec.constructProgress;
    building.visual.scale.y = rec.isUnderConstruction ? 0.08 + 0.92 * rec.constructProgress : 1;
    building.queueList = rec.queueList.slice();
    building.queue = rec.queue;
    building.buildProgress = rec.buildProgress;
    building.spawnCounter = rec.spawnCounter || 0;
    if (rec.rallyPoint) {
      building.rallyPoint.x = rec.rallyPoint.x;
      building.rallyPoint.z = rec.rallyPoint.z;
      if (typeof building._syncRallyVisuals === 'function') building._syncRallyVisuals();
    }
    building.turretCooldown = rec.turretCooldown || 0;
    building.sentryCooldown = rec.sentryCooldown || 0;
    building.alive = true;
    building._refreshHPBar();
    buildingMap.set(building.id, building);
  }
  it.nextId = Math.max(ck.nextBuildingId || 0, maxBuildingId + 1, it.nextId);

  const unitMap = new Map();
  let maxUnitId = 0;
  for (const rec of ck.units) {
    let unit;
    try {
      if (rec.kind === 'crane') unit = we.spawnCrane(rec.team, rec.x, rec.z, rec.heading);
      else if (rec.kind === 't80bv') { unit = we.spawnT80BV(rec.team, rec.x, rec.z, rec.heading); if (Number.isInteger(rec.t80Level) && rec.t80Level > 0) we.applyT80Level(unit, rec.t80Level); }
      else if (rec.kind === 'bulat') unit = rec.level != null
        ? we.spawnT64Level(rec.team, rec.x, rec.z, rec.heading, rec.level)
        : we.spawnBulat(rec.team, rec.x, rec.z, rec.heading);
      else if (rec.kind === 'akm' || rec.kind === 'pkm' || rec.kind === 'rpg7' || rec.kind === 'javelin')
        unit = we.spawnInfantry(rec.kind, rec.team, rec.x, rec.z, rec.heading);
      else unit = we.spawnT64Level(rec.team, rec.x, rec.z, rec.heading, rec.level ?? 0);
    } catch { continue; }
    if (!unit) continue;
    unit.id = rec.id;
    maxUnitId = Math.max(maxUnitId, rec.id);
    unit.hp = rec.hp;
    unit.maxHp = rec.maxHp;
    unit.x = rec.x; unit.z = rec.z; unit.heading = rec.heading;
    unit.container.position.set(unit.x, unit.y, unit.z);
    unit.fireCooldown = rec.fireCooldown;
    unit.eraCharges = rec.eraCharges;
    unit.maxEraCharges = rec.maxEraCharges;
    unit.eraRechargeTimer = rec.eraRechargeTimer;
    unit.t64AmmoMode = rec.t64AmmoMode;
    unit.smokeCooldown = rec.smokeCooldown;
    unit.overdriveTimer = rec.overdriveTimer;
    unit.breakthroughTimer = rec.breakthroughTimer;
    unit.breakthroughCooldown = rec.breakthroughCooldown;
    unit.rpgAmmoMode = rec.rpgAmmoMode;
    unit.attackMove = rec.attackMove;
    unit.attackMoveDest = rec.attackMoveDest;
    unit.forcedTarget = rec.forcedTarget;
    unit.path = Array.isArray(rec.path) ? rec.path.map(p => ({ x: p.x, z: p.z })) : [];
    unit.repathTimer = rec.repathTimer;
    unit.guardAnchor = rec.guardAnchor;
    unit.ignoreBuildingId = rec.ignoreBuildingId;
    unit.ignoreBuildingTimer = rec.ignoreBuildingTimer;
    unit.autoScanTimer = rec.autoScanTimer;
    unit.isDeployingCrane = rec.isDeployingCrane;
    unit.inCover = rec.inCover;
    unit.alive = true;
    unit.selected = false;
    unit._refreshHPBar();
    unitMap.set(unit.id, unit);
  }
  we.nextId = Math.max(ck.nextUnitId || 0, maxUnitId + 1, we.nextId);

  for (const rec of ck.units) {
    const unit = unitMap.get(rec.id);
    if (!unit) continue;
    if (rec.target) {
      const [kind, idText] = rec.target.split(':');
      const id = Number(idText);
      unit.target = kind === 'building' ? buildingMap.get(id) || null : unitMap.get(id) || null;
    }
    if (rec.buildTargetId) unit.buildTarget = buildingMap.get(rec.buildTargetId) || null;
    if (rec.repairTargetId) unit.repairTarget = buildingMap.get(rec.repairTargetId) || null;
  }
  const researchFromRecord = record => {
    if (!record) return null;
    const factory = record.f != null ? buildingMap.get(record.f) || null : null;
    if (!factory) return null;
    return { factory, level: record.l, remaining: record.r, cost: record.c };
  };
  it.t64Research = researchFromRecord(ck.research?.player);
  it._netEnemyResearch = researchFromRecord(ck.research?.enemy);
  if (it.bankResearch) {
    it.bankResearch.player = researchFromRecord(ck.bankResearch?.player);
    it.bankResearch.enemy = researchFromRecord(ck.bankResearch?.enemy);
  }
  we.stats.playerLost = ck.stats?.playerLost ?? 0;
  we.stats.enemyDestroyed = ck.stats?.enemyDestroyed ?? 0;
  Q.matchTime = ck.time || 0;
  if (ck.extra && typeof ck.extra.armyStance === 'string') Q.armyStance = ck.extra.armyStance;
  Q.ended = false;
  Q.paused = false;
  state.hostLive = true;
  for (const unit of we.units) unit._syncSlopeOrientation(1);
}

// ---------------------------------------------------------------------------
// Install entry point
// ---------------------------------------------------------------------------
export function installBattleNetwork(ctx) {
  state.ctx = ctx;
  window.addEventListener('steppe-start', onSteppeStart);
  if (new URLSearchParams(location.search).get('sync-diagnostics') === '1') {
    window.__steppeNetDebug = Object.freeze({
      status: () => ({
        mode: state.mode, role: state.role, side: state.side, connected: state.connected,
        handshaking: state.handshaking, ended: state.ended, fatal: state.fatal,
        matchId: state.matchId, seq: state.seq, lastViewSeq: state.lastViewSeq,
        hostPaused: state.hostPaused, awaitingHost: !!state.awaitingHost,
        opponent: state.opponentStatus ? { ...state.opponentStatus } : null,
        guestHasReplica: !!state.replica,
      }),
      // Diagnostic-only helpers used by automated two-client tests. They call
      // the same host command handler / guest command sender as the network path.
      hostApply: command => state.role === 'host'
        ? applyHostCommand({ side: state.side, command })
        : { ok: false, code: 'NOT_HOST' },
      guestSend: command => state.role === 'guest'
        ? { ok: sendGuestCommand(command), code: 'SENT' }
        : { ok: false, code: 'NOT_GUEST' },
      // Diagnostics-only: end the match from the host side (winnerSide 0/1).
      forceEnd: winnerSide => {
        if (state.role !== 'host' || state.ended) return false;
        const ctx = state.ctx, Q = ctx.getState(), we = ctx.getUnits();
        Q.ended = true;
        try {
          if (winnerSide === 0) { ctx.getAudio().playEndGame(true); ctx.getHud().showEndGame(true, we.stats, Q.matchTime); }
          else { ctx.getAudio().playEndGame(false); ctx.getHud().showEndGame(false, we.stats, Q.matchTime); }
        } catch { /* ignore */ }
        hostEnded(winnerSide);
        return true;
      },
    });
  }
}

export const battleNet = Object.freeze({
  siteForTeam, cameraStart, teamGetsCrane, teamHasExtras, enemyAutoTarget, enemyRetaliates, aiBase,
  aiEnabled, guestSideHuman, enemyExtraSites, armyBases, participantName, localName, aiAgents, isHost, isGuest, guestTick, hostEnded,
});
