/* Генерали: Дрон Війна — редактор карт v2 (бібліотека карт з назвами)
   Відкривається з меню «Налаштування» → «Створити карту» / «Мої карти».
   Активна карта дублюється у localStorage під ключем generals-custom-map-v1 —
   саме його читає гра на старті бою. */
(() => {
  'use strict';
  const KEY = 'generals-custom-map-v1';          // те, що читає гра (активна карта)
  const NET_KEY = 'generals-match-map-v1';       // карта, завантажена з кімнати
  const LIB_KEY = 'generals-map-library-v1';     // бібліотека карт
  const NAME_KEY = 'generals-custom-map-name';   // назва активної карти (читає гра)
  const BASE_SIZE = 160 * Math.sqrt(14);
  const BASE_RADIUS = 147 * Math.sqrt(2);
  const DEFAULT_MAP = {hills:[{x:72,z:-58,h:14,r:44},{x:126,z:-4,h:22,r:58,ex:1.7},{x:40,z:-14,h:12,r:32},{x:150,z:-110,h:26,r:64},{x:60,z:60,h:18,r:48},{x:-40,z:-120,h:24,r:60,ez:1.6},{x:-150,z:-60,h:20,r:56},{x:-230,z:-10,h:30,r:70},{x:-100,z:160,h:16,r:44},{x:20,z:150,h:22,r:60},{x:110,z:150,h:12,r:36},{x:240,z:20,h:18,r:52,ex:1.8},{x:-90,z:-250,h:20,r:54},{x:230,z:-190,h:26,r:66},{x:-250,z:200,h:22,r:60},{x:170,z:220,h:14,r:40},{x:-60,z:60,h:10,r:28},{x:95,z:-70,h:10,r:26}],lakes:[{x:-108,z:-46,r:26,d:14},{x:210,z:-80,r:14,d:13},{x:-235,z:235,r:12,d:13}],forests:[{x:150,z:168,r:46,h:11,n:120},{x:-198,z:-138,r:44,h:12,n:110},{x:228,z:-60,r:38,h:10,n:85},{x:-150,z:186,r:36,h:10,n:80},{x:95,z:-255,r:38,h:11,n:85},{x:-260,z:-40,r:42,h:11,n:95},{x:270,z:170,r:34,h:10,n:72},{x:-120,z:-220,r:36,h:11,n:78},{x:-250,z:230,r:38,h:11,n:85},{x:30,z:250,r:34,h:10,n:75},{x:120,z:80,r:30,h:9,n:60},{x:-70,z:110,r:32,h:10,n:68},{x:200,z:-160,r:30,h:10,n:62},{x:-160,z:20,r:34,h:10,n:72},{x:80,z:-90,r:28,h:9,n:55},{x:-85,z:-195,r:28,h:10,n:58},{x:260,z:260,r:30,h:10,n:60},{x:-270,z:-220,r:32,h:11,n:66}],rocks:[{x:38,z:-88,r:6,s:2.6,n:14},{x:142,z:22,r:5,s:2.2,n:12},{x:-70,z:60,r:5.5,s:2.4,n:12},{x:-150,z:-96,r:5,s:2,n:12},{x:86,z:120,r:5,s:2.2,n:12},{x:-30,z:-150,r:5,s:2,n:12},{x:186,z:-42,r:5.5,s:2.4,n:13},{x:-216,z:96,r:5,s:2.1,n:11},{x:56,z:196,r:5,s:2.2,n:11},{x:-120,z:-30,r:4.5,s:1.9,n:10},{x:246,z:-140,r:5,s:2.2,n:11},{x:-190,z:150,r:4.5,s:2,n:10}]};

  const PLAYER_SIZES = [
    { p: 2, k: 1.00 },
    { p: 3, k: 1.12 },
    { p: 4, k: 1.24 },
    { p: 5, k: 1.36 },
    { p: 6, k: 1.50 },
  ];
  const TOOLS = [
    { id: 'hill', label: 'ГОРБ', icon: '⛰', mode: 'drag' },
    { id: 'river', label: 'РІЧКА', icon: '〰', mode: 'drag' },
    { id: 'lake', label: 'ОЗЕРО', icon: '💧', mode: 'drag' },
    { id: 'forest', label: 'ЛІС', icon: '🌲', mode: 'drag' },
    { id: 'oil', label: 'НАФТА', icon: '🛢', mode: 'click' },
    { id: 'gas', label: 'ГАЗ', icon: '⛽', mode: 'click' },
    { id: 'mine', label: 'КОПАЛЬНЯ', icon: '⛏', mode: 'click' },
    { id: 'bridge', label: 'МІСТ', icon: '🌉', mode: 'drag' },
    { id: 'spawn', label: 'СТАРТ ГРАВЦЯ', icon: '🚩', mode: 'click' },
  ];
  const TEXTURES = [
    { id: 'grass', label: 'ТРАВА', icon: '🌿' },
    { id: 'soil', label: 'ҐРУНТ', icon: '🟫' },
    { id: 'sand', label: 'ПІСОК', icon: '🟡' },
  ];
  const RES_KIND = { oil: 'oil_well', gas: 'gas_station', mine: 'coal_mine' };
  const RES_LABEL = { oil_well: '🛢', gas_station: '⛽', coal_mine: '⛏' };

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const playersFor = (k) => (PLAYER_SIZES.find(s => Math.abs(s.k - k) < 0.001) || { p: 2 }).p;
  const nowId = () => 'm' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);

  let doc = null;
  let docId = null;
  let docName = '';
  let tool = 'hill';
  let brush = 34;
  let eraser = 44;
  let canvas = null, ctx = null, overlay = null, statusEl = null, listEl = null, nameEl = null;
  let drawing = false, lastPt = null, cursorPt = null, raf = 0, activeSpawnIndex = -1;
  let onChange = null;
  let playHandler = null;

  /* ---------- валідація документа ---------- */
  function scaleNum(v, k) { return typeof v === 'number' ? v * k : v; }
  function scaleList(list, k, radiusKeys) {
    return (list || []).map(o => {
      const out = Object.assign({}, o, { x: scaleNum(o.x, k), z: scaleNum(o.z, k) });
      for (const rk of radiusKeys) if (typeof o[rk] === 'number') out[rk] = o[rk] * k;
      return out;
    });
  }
  function scaleDoc(d, k) {
    return Object.assign({}, d, {
      size: d.size * k,
      hills: scaleList(d.hills, k, ['r']),
      lakes: scaleList(d.lakes, k, ['r']),
      forests: scaleList(d.forests, k, ['r']),
      rocks: scaleList(d.rocks, k, ['r']),
      paint: scaleList(d.paint, k, ['r']),
      resources: scaleList(d.resources, k, []),
      ...(Array.isArray(d.spawns) ? { spawns: scaleList(d.spawns, k, []) } : {}),
    });
  }
  function seedDoc(k) {
    const mk = (list) => scaleList(list, k, ['r']);
    return {
      v: 1,
      players: playersFor(k),
      size: BASE_SIZE * k,
      hills: mk(DEFAULT_MAP.hills),
      lakes: mk(DEFAULT_MAP.lakes),
      forests: mk(DEFAULT_MAP.forests),
      rocks: mk(DEFAULT_MAP.rocks),
      paint: [],
      resources: [],
      spawns: [],
    };
  }
  function baseSites(size) {
    const k = size / BASE_SIZE, r = BASE_RADIUS * k;
    return [{ x: 0, z: -r }, { x: r * Math.sqrt(3) / 2, z: r / 2 }, { x: -r * Math.sqrt(3) / 2, z: r / 2 }];
  }
  function hashDoc(d) {
    const s = JSON.stringify(d);
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function validate(d) {
    if (!d || d.v !== 1 || !Array.isArray(d.hills)) return null;
    const out = {
      v: 1,
      players: clamp(Math.round(d.players || 2), 2, 6),
      size: clamp(Number(d.size) || BASE_SIZE, BASE_SIZE * 0.9, BASE_SIZE * 1.8),
      hills: [], lakes: [], forests: [], rocks: [], paint: [], resources: [],
    };
    if (Array.isArray(d.spawns)) {
      const lim = out.size / 2 - 30;
      out.spawns = d.spawns.slice(0, 3).map(s => ({ x: clamp(Number(s && s.x) || 0, -lim, lim), z: clamp(Number(s && s.z) || 0, -lim, lim) }));
    }
    const num = (v, f) => (typeof v === 'number' && isFinite(v) ? v : f);
    for (const h of (Array.isArray(d.hills) ? d.hills : []).slice(0, 400)) out.hills.push({ x: num(h.x, 0), z: num(h.z, 0), h: clamp(num(h.h, 12), -40, 60), r: clamp(num(h.r, 40), 4, 260), ex: clamp(num(h.ex, 1), 0.3, 3), ez: clamp(num(h.ez, 1), 0.3, 3) });
    for (const l of (Array.isArray(d.lakes) ? d.lakes : []).slice(0, 600)) out.lakes.push({ x: num(l.x, 0), z: num(l.z, 0), r: clamp(num(l.r, 20), 3, 240), d: clamp(num(l.d, 12), 0.5, 40) });
    for (const f of (Array.isArray(d.forests) ? d.forests : []).slice(0, 400)) out.forests.push({ x: num(f.x, 0), z: num(f.z, 0), r: clamp(num(f.r, 30), 6, 240), h: clamp(num(f.h, 8), 2, 30), n: clamp(Math.round(num(f.n, 60)), 4, 400) });
    for (const r of (Array.isArray(d.rocks) ? d.rocks : []).slice(0, 400)) out.rocks.push({ x: num(r.x, 0), z: num(r.z, 0), r: clamp(num(r.r, 4), 1, 40), s: clamp(num(r.s, 2), 0.3, 8), n: clamp(Math.round(num(r.n, 10)), 1, 60) });
    const COLORS = { grass: 1, soil: 1, sand: 1, bridge: 1 };
    for (const p of (Array.isArray(d.paint) ? d.paint : []).slice(0, 6000)) if (COLORS[p && p.t]) out.paint.push({ t: p.t, x: num(p.x, 0), z: num(p.z, 0), r: clamp(num(p.r, 20), 2, 200) });
    const KINDS = { oil_well: 1, gas_station: 1, coal_mine: 1 };
    const lim = out.size / 2 - 30;
    for (const r of (Array.isArray(d.resources) ? d.resources : []).slice(0, 30)) {
      if (!KINDS[r && r.t]) continue;
      out.resources.push({ t: r.t, x: clamp(num(r.x, 0), -lim, lim), z: clamp(num(r.z, 0), -lim, lim) });
    }
    return out;
  }

  /* ---------- бібліотека карт ---------- */
  function readJson(key) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch { return false; }
  }
  function loadLib() {
    const l = readJson(LIB_KEY);
    if (l && l.v === 1 && Array.isArray(l.maps)) {
      l.maps = l.maps.filter(m => m && m.id && m.doc).map(m => ({ id: m.id, name: String(m.name || 'Карта').slice(0, 40), created: m.created || 0, updated: m.updated || 0, doc: validate(m.doc) || seedDoc(1), thumb: typeof m.thumb === 'string' ? m.thumb : '' }));
      return l;
    }
    // міграція старої однієї карти
    const lib = { v: 1, active: null, maps: [] };
    const old = validate(readJson(KEY));
    if (old) {
      const id = nowId();
      lib.maps.push({ id, name: 'Моя карта', created: Date.now(), updated: Date.now(), doc: old, thumb: '' });
      lib.active = id;
      writeJson(LIB_KEY, lib);
    }
    return lib;
  }
  function saveLib(lib) { return writeJson(LIB_KEY, lib); }
  function mirrorActive(d, name) {
    try {
      if (d) { localStorage.setItem(KEY, JSON.stringify(d)); if (name) localStorage.setItem(NAME_KEY, String(name).slice(0, 40)); }
      else { localStorage.removeItem(KEY); localStorage.removeItem(NAME_KEY); }
    } catch {}
  }
  function setActive(id) {
    const lib = loadLib();
    const entry = lib.maps.find(m => m.id === id);
    lib.active = entry ? entry.id : null;
    saveLib(lib);
    mirrorActive(entry ? entry.doc : null);
    return lib;
  }
  function activeMap() {
    const lib = loadLib();
    let entry = lib.maps.find(m => m.id === lib.active) || null;
    if (!entry && !lib.active) {
      // активну карту загублено, але документ у сховищі є — вважаємо його активною
      const d = validate(readJson(KEY));
      if (d) {
        let nm = '';
        try { nm = localStorage.getItem(NAME_KEY) || ''; } catch {}
        entry = { id: null, name: nm || 'Моя карта', doc: d, thumb: '' };
      }
    }
    if (!entry) return null;
    return { id: entry.id, name: entry.name, players: entry.doc.players, size: Math.round(entry.doc.size), thumb: entry.thumb || '', hash: hashDoc(entry.doc), doc: entry.doc };
  }
  /* карта, яку завантажив гість із кімнати (записує start-menu.js) */
  function netMap() {
    const d = validate(readJson(NET_KEY));
    if (!d) return null;
    let name = 'Карта власника';
    try { name = localStorage.getItem(NET_KEY + '-name') || name; } catch {}
    return { name, hash: hashDoc(d), doc: d };
  }

  function applyDoc(d, id, name) {
    doc = d;
    docId = id || null;
    docName = name || 'Моя карта';
    if (nameEl) nameEl.value = docName;
    refreshList();
    updateCounters();
    render();
  }

  function newMap() {
    const lib = loadLib();
    let n = lib.maps.length + 1;
    let name = 'Моя карта ' + n;
    const names = new Set(lib.maps.map(m => m.name));
    while (names.has(name)) { n += 1; name = 'Моя карта ' + n; }
    applyDoc(seedDoc(1), null, name);
    if (onChange) onChange();
    toast('Нова карта: ' + name);
  }

  function saveCurrent(makeActive) {
    const d = validate(doc);
    if (!d) return false;
    const thumb = snapThumb();
    const lib = loadLib();
    const name = (docName || '').trim().slice(0, 40) || 'Моя карта';
    let entry = docId ? lib.maps.find(m => m.id === docId) : null;
    if (entry) {
      entry.name = name; entry.doc = d; entry.updated = Date.now();
      if (thumb) entry.thumb = thumb;
    } else {
      entry = { id: nowId(), name, created: Date.now(), updated: Date.now(), doc: d, thumb: thumb || '' };
      lib.maps.push(entry);
      docId = entry.id;
    }
    lib.active = entry.id;
    const wrote = saveLib(lib);
    mirrorActive(d, name);
    if (!wrote) { toast('Сховище недоступне — карту не збережено'); return false; }
    doc = d;
    docName = name;
    if (nameEl) nameEl.value = name;
    refreshList();
    if (onChange) onChange();
    return true;
  }

  function deleteCurrent() {
    if (!docId) { newMap(); return; }
    const lib = loadLib();
    const idx = lib.maps.findIndex(m => m.id === docId);
    if (idx < 0) return;
    lib.maps.splice(idx, 1);
    if (lib.active === docId) lib.active = lib.maps[0] ? lib.maps[0].id : null;
    saveLib(lib);
    const nxt = lib.maps.find(m => m.id === lib.active) || null;
    mirrorActive(nxt ? nxt.doc : null, nxt ? nxt.name : '');
    const next = lib.maps.find(m => m.id === lib.active);
    if (next) applyDoc(next.doc, next.id, next.name);
    else applyDoc(seedDoc(1), null, 'Моя карта 1');
    if (onChange) onChange();
    toast('Карту видалено');
  }

  function setActiveById(id) {
    const lib = loadLib();
    const entry = id ? lib.maps.find(m => m.id === id) : null;
    lib.active = entry ? entry.id : null;
    const ok = saveLib(lib);
    mirrorActive(entry ? entry.doc : null, entry ? entry.name : '');
    if (ok && entry && !lib.maps.some(m => m.id === lib.active)) { lib.active = null; saveLib(lib); mirrorActive(null); return false; }
    return ok;
  }

  /* ---------- вікно вибору карти (налаштування / лобі) ---------- */
  function openPicker(opts) {
    opts = opts || {};
    injectCss();
    const box = document.createElement('div');
    box.className = 'me-overlay';
    const draw = () => {
      const lib = loadLib();
      const rows = [];
      rows.push(rowHtml('', 'Стандартна карта', 'без змін · 3 бази · як у грі зараз', !lib.active, ''));
      for (const m of lib.maps) {
        const d = m.doc || {};
        rows.push(rowHtml(m.id, m.name, `${d.players || 2} гравці · ${(d.resources || []).length} ресурсів`, m.id === lib.active, m.thumb || ''));
      }
      box.innerHTML = `
        <div class="me-box" style="width:min(700px,100%)" role="dialog" aria-label="Вибір карти">
          <div class="me-head">
            <div class="me-title">🗺 ${opts.title || 'ВИБІР КАРТИ'}<small>Обери карту для бою: стандартну або одну зі своїх.</small></div>
            <button class="me-x" type="button" data-pick="close" title="Закрити">✕</button>
          </div>
          <div class="me-list" data-pick="list" style="max-height:54vh">${rows.join('')}</div>
          <div class="me-foot">
            <button class="me-btn" type="button" data-pick="new">＋ СТВОРИТИ НОВУ</button>
            <button class="me-btn me-go" type="button" data-pick="edit">✎ РЕДАКТОР КАРТ</button>
          </div>
        </div>`;
    };
    const rowHtml = (id, name, meta, active, thumb) => `
      <button class="me-item${active ? ' on' : ''}" type="button" data-pick-id="${id}">
        ${thumb ? `<img src="${thumb}" alt="">` : ''}
        <div><span>${escapeHtml(name)}${active ? '<span class="me-badge">АКТИВНА</span>' : ''}</span><em>${escapeHtml(meta)}</em></div>
      </button>`;
    const escapeHtml = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    draw();
    document.body.appendChild(box);
    const close = () => { if (box.parentNode) box.parentNode.removeChild(box); if (opts.onClose) { try { opts.onClose(); } catch {} } };
    box.addEventListener('click', (e) => {
      const pick = e.target.closest('[data-pick-id]');
      if (pick) {
        const id = pick.dataset.pickId || null;
        setActiveById(id);
        const a = activeMap();
        close();
        if (opts.onPick) { try { opts.onPick(id, a ? a.name : 'Стандартна карта'); } catch {} }
        return;
      }
      const act = e.target.closest('[data-pick]');
      if (!act) return;
      if (act.dataset.pick === 'close') close();
      else if (act.dataset.pick === 'new') { close(); open({ onChange: opts.onChange, onPlay: opts.onPlay }); }
      else if (act.dataset.pick === 'edit') { close(); open({ onChange: opts.onChange, onPlay: opts.onPlay }); }
    });
    return box;
  }

  function openMap(id) {
    const lib = loadLib();
    const entry = lib.maps.find(m => m.id === id);
    if (!entry) return;
    applyDoc(validate(entry.doc) || seedDoc(1), entry.id, entry.name);
  }

  /* ---------- малювання ---------- */
  const cap = (list, max) => { while (list.length > max) list.shift(); };
  function near(list, x, z, dist) {
    for (const o of list) if (Math.hypot(o.x - x, o.z - z) < dist) return true;
    return false;
  }
  function addHill(x, z) {
    const r = Math.max(8, brush * 0.9);
    for (const h of doc.hills) {
      if (Math.hypot(h.x - x, h.z - z) < r * 0.5) { h.h = clamp(h.h + 3, -40, 52); h.r = clamp(h.r + 1.5, 4, 260); return; }
    }
    doc.hills.push({ x, z, h: 9 + Math.random() * 4, r, ex: 1, ez: 1 });
    cap(doc.hills, 300);
  }
  function eraseAt(x, z) {
    const keep = (o) => Math.hypot(o.x - x, o.z - z) > eraser + (o.r || 0) * 0.35;
    doc.hills = doc.hills.filter(keep);
    doc.lakes = doc.lakes.filter(keep);
    doc.forests = doc.forests.filter(keep);
    doc.rocks = doc.rocks.filter(keep);
    doc.paint = doc.paint.filter((o) => Math.hypot(o.x - x, o.z - z) > eraser * 0.85 + (o.r || 0) * 0.45);
    doc.resources = doc.resources.filter((o) => Math.hypot(o.x - x, o.z - z) > Math.max(16, eraser * 0.7));
    if (Array.isArray(doc.spawns)) doc.spawns = doc.spawns.filter(o => Math.hypot(o.x - x, o.z - z) > Math.max(18, eraser * 0.55));
  }
  function stamp(x, z) {
    const lim = doc.size / 2 - 6;
    x = clamp(x, -lim, lim); z = clamp(z, -lim, lim);
    switch (tool) {
      case 'hill': addHill(x, z); break;
      case 'river':
        if (!near(doc.lakes, x, z, Math.max(7, brush * 0.22))) { doc.lakes.push({ x, z, r: Math.max(7, brush * 0.3), d: 12 }); cap(doc.lakes, 500); }
        break;
      case 'lake':
        if (!near(doc.lakes, x, z, brush * 0.34)) { doc.lakes.push({ x, z, r: Math.max(10, brush * 0.92), d: 13 }); cap(doc.lakes, 500); }
        break;
      case 'forest':
        if (!near(doc.forests, x, z, Math.max(10, brush * 0.55))) { doc.forests.push({ x, z, r: Math.max(14, brush), h: 7 + Math.random() * 3, n: Math.round(24 + brush * 1.2) }); cap(doc.forests, 320); }
        break;
      case 'bridge': doc.paint.push({ t: 'bridge', x, z, r: Math.max(6, brush * 0.5) }); cap(doc.paint, 6000); break;
      case 'grass': case 'soil': case 'sand':
        doc.paint.push({ t: tool, x, z, r: brush }); cap(doc.paint, 6000); break;
      case 'erase': eraseAt(x, z); break;
      default: break;
    }
    markDirty();
  }
  function placeResource(x, z) {
    const t = RES_KIND[tool];
    if (!t) return;
    const lim = doc.size / 2 - 30;
    x = clamp(x, -lim, lim); z = clamp(z, -lim, lim);
    doc.resources = doc.resources.filter((o) => Math.hypot(o.x - x, o.z - z) > 14);
    doc.resources.push({ t, x, z });
    cap(doc.resources, 30);
    markDirty();
  }
  function setSpawnAt(x, z, create = false) {
    const lim = doc.size / 2 - 30;
    const point = { x: clamp(x, -lim, lim), z: clamp(z, -lim, lim) };
    if (!Array.isArray(doc.spawns)) doc.spawns = [];
    if (create && doc.spawns.length < 3) {
      doc.spawns.push(point);
      activeSpawnIndex = doc.spawns.length - 1;
    } else if (activeSpawnIndex >= 0 && doc.spawns[activeSpawnIndex]) {
      doc.spawns[activeSpawnIndex] = point;
    }
    markDirty();
  }

  /* ---------- полотно ---------- */
  const CW = 660;
  function toPx(x, z) { return [((x / doc.size) + 0.5) * CW, ((z / doc.size) + 0.5) * CW]; }
  function pxLen(v) { return (v / doc.size) * CW; }

  function render() {
    if (!ctx || !doc) return;
    const c = ctx;
    c.clearRect(0, 0, CW, CW);
    c.fillStyle = '#74805f';
    c.fillRect(0, 0, CW, CW);
    for (const p of doc.paint) {
      if (p.t === 'bridge') continue;
      const [x, y] = toPx(p.x, p.z);
      const r = Math.max(2, pxLen(p.r));
      c.fillStyle = p.t === 'grass' ? 'rgba(95,125,58,.55)' : p.t === 'soil' ? 'rgba(125,96,64,.6)' : 'rgba(207,185,134,.72)';
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    for (const h of doc.hills) {
      const [x, y] = toPx(h.x, h.z);
      const r = Math.max(3, pxLen(h.r) * (h.h >= 0 ? 1.35 : 1.1));
      const g = c.createRadialGradient(x, y, r * 0.2, x, y, r);
      if (h.h >= 0) {
        g.addColorStop(0, 'rgba(139,130,112,.95)');
        g.addColorStop(0.55, 'rgba(118,110,94,.72)');
        g.addColorStop(1, 'rgba(110,102,86,0)');
      } else {
        g.addColorStop(0, 'rgba(84,80,70,.85)');
        g.addColorStop(1, 'rgba(84,80,70,0)');
      }
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    for (const p of doc.paint) {
      if (p.t !== 'bridge') continue;
      const [x, y] = toPx(p.x, p.z);
      const r = Math.max(2, pxLen(p.r));
      c.fillStyle = 'rgba(158,148,130,.9)';
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    for (const l of doc.lakes) {
      const [x, y] = toPx(l.x, l.z);
      const r = Math.max(2, pxLen(l.r) * 1.3);
      const g = c.createRadialGradient(x, y, r * 0.25, x, y, r);
      g.addColorStop(0, 'rgba(46,88,116,.97)');
      g.addColorStop(0.85, 'rgba(52,96,122,.9)');
      g.addColorStop(1, 'rgba(58,100,126,0)');
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    for (const f of doc.forests) {
      const [x, y] = toPx(f.x, f.z);
      const r = Math.max(3, pxLen(f.r) * 1.25);
      const g = c.createRadialGradient(x, y, r * 0.3, x, y, r);
      g.addColorStop(0, 'rgba(32,54,32,.9)');
      g.addColorStop(1, 'rgba(34,56,34,0)');
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(20,38,22,.6)';
      const n = Math.min(24, f.n);
      for (let i = 0; i < n; i++) {
        const a = i * 2.399, rad = Math.sqrt((i + 0.5) / n) * r;
        c.beginPath(); c.arc(x + Math.cos(a) * rad, y + Math.sin(a) * rad, Math.max(0.8, pxLen(9)), 0, Math.PI * 2); c.fill();
      }
    }
    c.fillStyle = 'rgba(72,68,62,.85)';
    for (const rk of doc.rocks) {
      const [x, y] = toPx(rk.x, rk.z);
      c.beginPath(); c.arc(x, y, Math.max(1, pxLen(rk.r * 1.4)), 0, Math.PI * 2); c.fill();
    }
    const defaults = baseSites(doc.size), customSpawns = Array.isArray(doc.spawns) ? doc.spawns : [];
    const startSites = [0, 1, 2].map(i => customSpawns[i] || defaults[i]);
    for (let i = 0; i < startSites.length; i++) {
      const s = startSites[i], [x, y] = toPx(s.x, s.z), isCustom = !!customSpawns[i];
      c.setLineDash(isCustom ? [] : [5, 5]); c.lineWidth = 1.4; c.strokeStyle = isCustom ? '#ffe07a' : 'rgba(255,214,120,.65)';
      c.beginPath(); c.arc(x, y, Math.max(10, pxLen(46)), 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(10,20,12,.82)'; c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.fill();
      c.strokeStyle = isCustom ? '#ffe07a' : 'rgba(255,214,120,.65)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#fff'; c.font = 'bold 12px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), x, y);
    }
    c.setLineDash([]);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const r of doc.resources) {
      const [x, y] = toPx(r.x, r.z);
      c.fillStyle = 'rgba(12,18,12,.68)';
      c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.fill();
      c.strokeStyle = r.t === 'oil_well' ? '#e8b23a' : r.t === 'gas_station' ? '#6fd6ff' : '#c9a26b';
      c.lineWidth = 2; c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#fff'; c.font = 'bold 12px system-ui, sans-serif';
      c.fillText(RES_LABEL[r.t] || '?', x, y + 1);
    }
    c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1;
    for (let i = 1; i < 8; i++) {
      const p = (i / 8) * CW;
      c.beginPath(); c.moveTo(p, 0); c.lineTo(p, CW); c.stroke();
      c.beginPath(); c.moveTo(0, p); c.lineTo(CW, p); c.stroke();
    }
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 2; c.strokeRect(1, 1, CW - 2, CW - 2);
    if (cursorPt) {
      const rad = pxLen(tool === 'erase' ? eraser : tool === 'river' ? Math.max(7, brush * 0.3) : brush);
      c.strokeStyle = tool === 'erase' ? 'rgba(255,120,120,.95)' : 'rgba(255,255,255,.9)';
      c.lineWidth = 1.6;
      c.beginPath(); c.arc(cursorPt[0], cursorPt[1], Math.max(3, rad), 0, Math.PI * 2); c.stroke();
    }
  }
  function scheduleRender() {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; render(); });
  }
  function markDirty() {
    scheduleRender();
    updateCounters();
    if (onChange) onChange();
  }
  function updateCounters() {
    if (!statusEl || !doc) return;
    statusEl.innerHTML = 'Пагорби <b>' + doc.hills.length + '</b> · Вода <b>' + doc.lakes.length + '</b> · Ліс <b>' + doc.forests.length
      + '</b> · Текстури <b>' + doc.paint.length + '</b> · Ресурси <b>' + doc.resources.length + '</b> · Стартові місця <b>' + ((doc.spawns && doc.spawns.length) || 0) + '</b>';
  }
  /* мініатюра для списку карт і для показу в кімнаті */
  function snapThumb() {
    try {
      if (!canvas) return '';
      const t = document.createElement('canvas');
      t.width = 192; t.height = 192;
      const g = t.getContext ? t.getContext('2d') : null;
      if (!g) return '';
      g.drawImage(canvas, 0, 0, 192, 192);
      return t.toDataURL('image/jpeg', 0.62);
    } catch { return ''; }
  }

  /* ---------- події ---------- */
  function evPoint(e) {
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * CW;
    const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * CW;
    return { px, py, x: (px / CW - 0.5) * doc.size, z: (py / CW - 0.5) * doc.size };
  }
  function strokeTo(p, from) {
    if (tool === 'spawn') {
      if (!from) {
        const spawns = Array.isArray(doc.spawns) ? doc.spawns : (doc.spawns = []);
        let nearest = -1, distance = Infinity;
        for (let i = 0; i < spawns.length; i++) {
          const d = Math.hypot(spawns[i].x - p.x, spawns[i].z - p.z);
          if (d < distance) { distance = d; nearest = i; }
        }
        activeSpawnIndex = nearest >= 0 && distance < doc.size * 0.055 ? nearest : -1;
        if (activeSpawnIndex < 0) {
          if (spawns.length < 3) activeSpawnIndex = spawns.length;
          else activeSpawnIndex = nearest;
        }
        setSpawnAt(p.x, p.z, activeSpawnIndex === spawns.length);
      } else if (activeSpawnIndex >= 0) setSpawnAt(p.x, p.z);
      return;
    }
    const meta = TOOLS.find(t => t.id === tool) || TEXTURES.find(t => t.id === tool);
    if (meta && meta.mode === 'click') { placeResource(p.x, p.z); return; }
    if (!from) { stamp(p.x, p.z); return; }
    const step = Math.max(4, (tool === 'erase' ? eraser : brush) * 0.32);
    const dist = Math.hypot(p.x - from.x, p.z - from.z);
    const n = Math.max(1, Math.ceil(dist / step));
    for (let i = 1; i <= n; i++) stamp(from.x + (p.x - from.x) * (i / n), from.z + (p.z - from.z) * (i / n));
  }
  function onDown(e) {
    if (!doc) return;
    e.preventDefault();
    try { if (canvas.setPointerCapture && e.pointerId != null) canvas.setPointerCapture(e.pointerId); } catch {}
    drawing = true;
    const p = evPoint(e);
    lastPt = p;
    strokeTo(p, null);
    scheduleRender();
  }
  function onMove(e) {
    if (!doc) return;
    const p = evPoint(e);
    cursorPt = [p.px, p.py];
    if (drawing) { strokeTo(p, lastPt); lastPt = p; }
    scheduleRender();
  }
  function onUp(e) {
    if (!drawing) return;
    drawing = false; lastPt = null; activeSpawnIndex = -1;
    if (e && e.pointerId != null && canvas.releasePointerCapture) { try { canvas.releasePointerCapture(e.pointerId); } catch {} }
    scheduleRender();
  }

  /* ---------- інтерфейс ---------- */
  const CSS = `
  .me-overlay{position:fixed;inset:0;z-index:99000;background:radial-gradient(circle at 50% 0%,#101a16,#070b0a 70%);display:flex;align-items:center;justify-content:center;padding:14px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#e8efe4}
  .me-box{width:min(1240px,100%);max-height:calc(100vh - 28px);overflow:auto;background:linear-gradient(180deg,rgba(18,26,23,.98),rgba(10,14,13,.99));border:1px solid rgba(122,160,120,.35);border-radius:12px;box-shadow:0 30px 80px rgba(0,0,0,.7);padding:14px 16px 16px}
  .me-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
  .me-title{font-size:15px;letter-spacing:.16em;font-weight:800;color:#eaf3e6}
  .me-title small{display:block;font-weight:500;letter-spacing:.04em;font-size:11px;color:#8fa892;margin-top:3px}
  .me-x{background:transparent;border:1px solid rgba(150,180,150,.3);color:#cfe0cb;border-radius:7px;width:34px;height:30px;font-size:15px;cursor:pointer}
  .me-x:hover{background:rgba(255,255,255,.08)}
  .me-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px}
  .me-lab{font-size:10.5px;letter-spacing:.14em;color:#87a189;margin-right:4px;font-weight:700}
  .me-btn{background:rgba(30,44,36,.9);border:1px solid rgba(126,160,120,.3);color:#dbe8d6;border-radius:7px;padding:7px 10px;font-size:11.5px;letter-spacing:.05em;font-weight:700;cursor:pointer;display:inline-flex;gap:6px;align-items:center;transition:background .12s,border-color .12s}
  .me-btn:hover{background:rgba(48,70,54,.95)}
  .me-btn.on{background:linear-gradient(180deg,#3f6f45,#2b5030);border-color:#7fc07f;color:#fff;box-shadow:0 0 0 1px rgba(140,220,140,.25) inset}
  .me-btn.sz.on{background:linear-gradient(180deg,#7a5f2a,#4d3c19);border-color:#e2b559;color:#ffe9b8}
  .me-btn.tex{padding:6px 9px}
  .me-btn.tex.grass.on{background:#5f7d3a;border-color:#9fd06a}
  .me-btn.tex.soil.on{background:#7d6040;border-color:#c69a6c}
  .me-btn.tex.sand.on{background:#b29a63;border-color:#f0d79a;color:#241c0c}
  .me-btn.erase.on{background:#7c2f2f;border-color:#f08a8a}
  .me-main{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}
  .me-canvas-wrap{position:relative;border-radius:10px;overflow:hidden;border:1px solid rgba(122,160,120,.35);box-shadow:0 12px 40px rgba(0,0,0,.5);background:#74805f;touch-action:none;flex:0 0 auto}
  .me-canvas{display:block;width:min(60vh,520px);height:min(60vh,520px);cursor:crosshair;touch-action:none}
  .me-side{flex:1 1 260px;min-width:240px;display:flex;flex-direction:column;gap:10px}
  .me-card{background:rgba(16,24,20,.85);border:1px solid rgba(122,160,120,.22);border-radius:9px;padding:10px 11px}
  .me-card h4{margin:0 0 7px;font-size:10.5px;letter-spacing:.15em;color:#8fae91}
  .me-slider{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:#cfe0cb;margin-bottom:8px}
  .me-slider b{color:#ffe08a}
  .me-slider input{width:100%;accent-color:#7fc07f}
  .me-name{width:100%;box-sizing:border-box;background:#0d1316;color:#fff;border:1px solid rgba(145,175,138,.38);border-radius:6px;padding:7px 9px;font-size:12.5px;font-weight:700;letter-spacing:.02em;margin-bottom:7px}
  .me-list{display:flex;flex-direction:column;gap:5px;max-height:196px;overflow:auto;padding-right:2px}
  .me-item{display:flex;gap:8px;align-items:center;background:rgba(26,38,32,.85);border:1px solid rgba(126,160,120,.22);border-radius:8px;padding:5px 7px;cursor:pointer;color:#dbe8d6;text-align:left;font:inherit}
  .me-item:hover{background:rgba(40,60,46,.95)}
  .me-item.on{border-color:#e2b559;box-shadow:0 0 0 1px rgba(226,181,89,.35) inset}
  .me-item img{width:38px;height:38px;border-radius:5px;object-fit:cover;background:#74805f;flex:0 0 auto}
  .me-item span{font-size:12px;font-weight:700;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .me-item em{font-style:normal;font-size:10px;color:#8fa892;display:block;margin-top:2px}
  .me-item .me-badge{font-size:9px;letter-spacing:.1em;background:#3f6f45;border-radius:4px;padding:1px 4px;margin-left:4px;color:#dff5d8}
  .me-empty{font-size:11px;color:#8fa892}
  .me-note{font-size:11px;line-height:1.45;color:#93a894}
  .me-status{font-size:11px;color:#93a894;margin-top:2px}
  .me-status b{color:#dfeacf}
  .me-foot{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .me-foot .me-btn{flex:1 1 130px;justify-content:center;padding:9px 10px;font-size:12px}
  .me-go{background:linear-gradient(180deg,#4c9450,#2f6634);border-color:#8fd68f;color:#fff}
  .me-go:hover{background:linear-gradient(180deg,#5aa85e,#377739)}
  .me-danger{background:rgba(70,32,32,.9);border-color:rgba(200,110,110,.4);color:#f0c9c9}
  .me-toast{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:rgba(0,0,0,.78);color:#eaf5e5;padding:6px 12px;border-radius:20px;font-size:11.5px;opacity:0;transition:opacity .2s;pointer-events:none}
  .me-toast.show{opacity:1}
  @media (max-width:900px){.me-canvas{width:min(72vw,420px);height:min(72vw,420px)}}
  `;

  function injectCss() {
    if (document.getElementById('me-style')) return;
    const st = document.createElement('style');
    st.id = 'me-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function open(opts) {
    opts = opts || {};
    onChange = opts.onChange || null;
    playHandler = typeof opts.onPlay === 'function' ? opts.onPlay : null;
    injectCss();
    if (!doc) {
      const a = activeMap();
      if (a) applyDocSilent(a.doc, a.id, a.name);
      else applyDocSilent(seedDoc(1), null, 'Моя карта 1');
    }

    overlay = document.createElement('div');
    overlay.className = 'me-overlay';
    overlay.innerHTML = `
      <div class="me-box" role="dialog" aria-label="Редактор карти">
        <div class="me-head">
          <div class="me-title">🗺 РЕДАКТОР КАРТИ<small>Тягни мишею — інструмент малює безперервно. Нафта, газ і копальня ставляться кліком.</small></div>
          <button class="me-x" data-me="close" title="Закрити">✕</button>
        </div>
        <div class="me-row" data-me-row="size"><span class="me-lab">РОЗМІР</span></div>
        <div class="me-row" data-me-row="tools"><span class="me-lab">РЕЛЬЄФ</span></div>
        <div class="me-row" data-me-row="tex"><span class="me-lab">ТЕКСТУРИ</span></div>
        <div class="me-main">
          <div class="me-canvas-wrap">
            <canvas class="me-canvas" width="${CW}" height="${CW}"></canvas>
            <div class="me-toast" data-me="toast"></div>
          </div>
          <div class="me-side">
            <div class="me-card">
              <h4>МОЇ КАРТИ</h4>
              <input class="me-name" data-me="name" maxlength="40" placeholder="Назва карти" autocomplete="off">
              <div class="me-list" data-me="list"></div>
              <div class="me-row" style="margin:7px 0 0">
                <button class="me-btn" data-me="new" style="flex:1;justify-content:center">＋ НОВА</button>
                <button class="me-btn me-danger" data-me="delete" style="flex:1;justify-content:center">🗑 ВИДАЛИТИ</button>
              </div>
              <p class="me-note" style="margin:6px 0 0">«ЗБЕРЕГТИ» зберігає зміни в цій карті; «＋ НОВА» починає ще одну карту.</p>
            </div>
            <div class="me-card">
              <h4>ПЕНЗЕЛЬ</h4>
              <label class="me-slider">Розмір пензля · <b data-me="brush-val">${brush}</b>
                <input type="range" min="8" max="90" step="2" value="${brush}" data-me="brush">
              </label>
              <label class="me-slider">Розмір гумки · <b data-me="eraser-val">${eraser}</b>
                <input type="range" min="8" max="120" step="2" value="${eraser}" data-me="eraser">
              </label>
              <p class="me-note" data-me="hint">Обери інструмент зверху.</p>
            </div>
            <div class="me-card">
              <h4>ЩО НА КАРТІ</h4>
              <div class="me-status" data-me="counters"></div>
              <p class="me-note" style="margin-top:6px">Обери 🚩 СТАРТ ГРАВЦЯ й постав до трьох місць появи. Клік біля мітки або перетягування пересуває її; якщо міток немає, гра використовує стандартні місця.</p>
            </div>
          </div>
        </div>
        <div class="me-foot">
          <button class="me-btn me-danger" data-me="reset">↺ СТАНДАРТНА</button>
          <button class="me-btn" data-me="save">💾 ЗБЕРЕГТИ</button>
          <button class="me-btn me-go" data-me="play">▶ ГРАТИ НА ЦІЙ КАРТІ</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    canvas = overlay.querySelector('.me-canvas');
    ctx = canvas.getContext('2d');
    statusEl = overlay.querySelector('[data-me="counters"]');
    listEl = overlay.querySelector('[data-me="list"]');
    nameEl = overlay.querySelector('[data-me="name"]');
    nameEl.value = docName;

    const sizeRow = overlay.querySelector('[data-me-row="size"]');
    for (const s of PLAYER_SIZES) {
      const b = document.createElement('button');
      b.className = 'me-btn sz' + (Math.abs(doc.size - BASE_SIZE * s.k) < 1 ? ' on' : '');
      b.dataset.size = String(s.k);
      b.innerHTML = `${s.p} <span style="opacity:.65">ГРАВЦІ</span>`;
      b.title = s.p === 2 ? 'Найменша — як у грі зараз' : `${s.p} гравці — площа ×${(s.k * s.k).toFixed(2)}`;
      sizeRow.appendChild(b);
    }
    const toolRow = overlay.querySelector('[data-me-row="tools"]');
    for (const t of TOOLS) {
      const b = document.createElement('button');
      b.className = 'me-btn' + (tool === t.id ? ' on' : '');
      b.dataset.tool = t.id;
      b.innerHTML = `${t.icon} ${t.label}`;
      toolRow.appendChild(b);
    }
    const texRow = overlay.querySelector('[data-me-row="tex"]');
    for (const t of TEXTURES) {
      const b = document.createElement('button');
      b.className = `me-btn tex ${t.id}` + (tool === t.id ? ' on' : '');
      b.dataset.tool = t.id;
      b.innerHTML = `${t.icon} ${t.label}`;
      texRow.appendChild(b);
    }
    const er = document.createElement('button');
    er.className = 'me-btn erase' + (tool === 'erase' ? ' on' : '');
    er.dataset.tool = 'erase';
    er.innerHTML = '🧽 ГУМКА';
    texRow.appendChild(er);

    overlay.addEventListener('click', onUiClick);
    overlay.addEventListener('input', onUiInput);
    overlay.addEventListener('change', onUiChange);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('pointerleave', () => { cursorPt = null; scheduleRender(); if (drawing) onUp(); });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    refreshList();
    render();
    updateCounters();
    updateHint();
  }

  /* гра будує рельєф один раз при завантаженні — щоб нова карта справді діяла, перезавантажуємо */
  function reloadIfNeeded(d) {
    if (typeof window === 'undefined' || !window.__steppeReady) return false;
    const info = window.__steppeMapInfo || null;
    const cur = (info && info.hash) ? info.hash : 'default';
    const want = d ? hashDoc(d) : 'default';
    if (cur === want) return false;
    try { sessionStorage.setItem('steppe-map-reload', '1'); } catch {}
    try { location.reload(); } catch {}
    return true;
  }
  function appliedHash() {
    try { return (window.__steppeMapInfo && window.__steppeMapInfo.hash) || 'default'; } catch { return 'default'; }
  }
  /* id карти, яка зараз у грі ('' — стандартна, null — невідомо) */
  function appliedId() {
    const h = appliedHash();
    if (h === 'default') return '';
    const lib = loadLib();
    for (const m of lib.maps) if (hashDoc(m.doc) === h) return m.id;
    return null;
  }
  /* гарантує, що в грі застосована саме ця карта (рельєф будується при завантаженні) */
  function ensureApplied(d) {
    const want = d ? hashDoc(d) : 'default';
    if (appliedHash() === want) return 'same';
    let stamp = '';
    try { stamp = String(sessionStorage.getItem('steppe-map-restart-at') || ''); } catch {}
    const [atText, triedHash] = stamp.split('|');
    const at = Number(atText) || 0;
    // блокуємо лише повторну спробу тієї самої карти протягом 5 с (справжній цикл)
    if (at && Date.now() - at < 5000 && triedHash === want) return 'loop';
    try { sessionStorage.setItem('steppe-map-restart-at', String(Date.now()) + '|' + want); } catch {}
    try { location.reload(); } catch {}
    return 'reloaded';
  }

  function inRoom() {
    const el = document.getElementById('lan-room-screen');
    return !!(el && !el.hidden);
  }
  function notifyMapChanged() {
    try { window.dispatchEvent(new CustomEvent('steppe-map-changed')); } catch {}
  }

  function applyDocSilent(d, id, name) {
    doc = d; docId = id || null; docName = name || 'Моя карта';
  }

  function refreshList() {
    if (!listEl) return;
    const lib = loadLib();
    listEl.replaceChildren();
    if (!lib.maps.length) {
      const p = document.createElement('p');
      p.className = 'me-empty';
      p.textContent = 'Ще немає збережених карт. Намалюй і натисни «ЗБЕРЕГТИ».';
      listEl.appendChild(p);
      return;
    }
    for (const m of lib.maps) {
      const b = document.createElement('button');
      b.className = 'me-item' + (m.id === docId ? ' on' : '');
      b.dataset.map = m.id;
      b.type = 'button';
      if (m.thumb) {
        const img = document.createElement('img');
        img.src = m.thumb;
        img.alt = m.name;
        b.appendChild(img);
      }
      const box = document.createElement('div');
      const span = document.createElement('span');
      span.textContent = m.name;
      if (m.id === lib.active) {
        const applied = (typeof window !== 'undefined' && window.__steppeMapInfo && window.__steppeMapInfo.hash) || 'default';
        const badge = document.createElement('span');
        badge.className = 'me-badge';
        badge.textContent = applied === hashDoc(m.doc) ? 'У ГРІ' : 'ОБРАНА';
        badge.title = applied === hashDoc(m.doc) ? 'Ця карта зараз у грі' : 'Обрана, застосується після перезапуску гри';
        span.appendChild(badge);
      }
      const em = document.createElement('em');
      em.textContent = `${(m.doc && m.doc.players) || 2} гравці · ${(m.doc && m.doc.resources || []).length} ресурсів`;
      box.appendChild(span);
      box.appendChild(em);
      b.appendChild(box);
      listEl.appendChild(b);
    }
  }

  function updateHint() {
    const el = overlay && overlay.querySelector('[data-me="hint"]');
    if (!el) return;
    const t = TOOLS.find(x => x.id === tool) || TEXTURES.find(x => x.id === tool);
    const map = {
      hill: 'Тягни — пагорб росте там, де ведеш мишу.', river: 'Тягни — вода тягнеться за пензлем.',
      lake: 'Тягни — озеро розширюється.', forest: 'Тягни — садиба лісу вздовж лінії.',
      oil: 'Клік — нафтова свердловина (економіка).', gas: 'Клік — газова станція.',
      mine: 'Клік — копальня.', bridge: 'Тягни — міст через воду.',
      spawn: 'Клікни, щоб поставити стартове місце; до трьох місць. Перетягни мітку або клацни поруч, щоб пересунути її.',
      grass: 'Тягни — трава.', soil: 'Тягни — ґрунт.', sand: 'Тягни — пісок.',
      erase: 'Тягни — стирає все під гумкою (рельєф, воду, ліс, текстури, ресурси).',
    };
    el.textContent = (t ? `Інструмент: ${t.icon} ${t.label}. ` : '') + (map[tool] || '');
  }

  function refreshToolButtons() {
    overlay.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === tool));
    updateHint();
  }

  function refreshSizeButtons() {
    if (!overlay) return;
    const k = doc.size / BASE_SIZE;
    overlay.querySelectorAll('[data-size]').forEach(b => b.classList.toggle('on', Math.abs(Number(b.dataset.size) - k) < 0.01));
  }

  function toast(msg) {
    const el = overlay && overlay.querySelector('[data-me="toast"]');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function onUiClick(e) {
    const mapBtn = e.target.closest('[data-map]');
    if (mapBtn) { openMap(mapBtn.dataset.map); return; }
    const sizeBtn = e.target.closest('[data-size]');
    if (sizeBtn) {
      const k = Number(sizeBtn.dataset.size);
      const target = BASE_SIZE * k;
      if (Math.abs(doc.size - target) > 0.5) {
        doc = scaleDoc(doc, target / doc.size);
        doc.players = playersFor(k);
        refreshSizeButtons();
        markDirty();
        toast(`Розмір: ${doc.players} гравці`);
      }
      return;
    }
    const toolBtn = e.target.closest('[data-tool]');
    if (toolBtn) { tool = toolBtn.dataset.tool; refreshToolButtons(); render(); return; }
    const act = e.target.closest('[data-me]');
    if (!act) return;
    switch (act.dataset.me) {
      case 'close': close(); break;
      case 'new': newMap(); refreshSizeButtons(); break;
      case 'delete': deleteCurrent(); refreshSizeButtons(); break;
      case 'reset':
        doc = seedDoc(1);
        refreshSizeButtons();
        markDirty(); toast('Стандартний рельєф'); break;
      case 'save':
        if (saveCurrent(true)) { toast('Збережено ✓'); refreshSizeButtons(); notifyMapChanged(); } else toast('Не вдалося зберегти');
        break;
      case 'play': {
        const saved = saveCurrent(true);
        toast(saved ? 'Збережено ✓' : 'Не вдалося зберегти');
        notifyMapChanged();
        const room = inRoom();
        close();
        if (!room && saved && doc) {
          const pending = doc;
          setTimeout(() => { if (!reloadIfNeeded(pending) && playHandler) { const f = playHandler; playHandler = null; try { f(); } catch {} } }, 420);
        } else if (playHandler) { const f = playHandler; playHandler = null; try { f(); } catch {} }
        break;
      }
      default: break;
    }
  }

  function onUiInput(e) {
    const el = e.target;
    if (!el || !el.dataset) return;
    if (el.dataset.me === 'brush') {
      brush = Number(el.value);
      overlay.querySelector('[data-me="brush-val"]').textContent = String(brush);
      render();
    } else if (el.dataset.me === 'eraser') {
      eraser = Number(el.value);
      overlay.querySelector('[data-me="eraser-val"]').textContent = String(eraser);
      render();
    } else if (el.dataset.me === 'name') {
      docName = el.value;
    }
  }

  function onUiChange(e) {
    const el = e.target;
    if (!el || !el.dataset) return;
    if (el.dataset.me === 'name') {
      docName = el.value.trim().slice(0, 40) || 'Моя карта';
      if (docId) {
        const lib = loadLib();
        const entry = lib.maps.find(m => m.id === docId);
        if (entry) { entry.name = docName; entry.updated = Date.now(); saveLib(lib); if (lib.active === docId) { /* назва у грі не критична */ } }
        refreshList();
      }
    }
  }

  function close() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null; canvas = null; ctx = null; statusEl = null; listEl = null; nameEl = null;
    drawing = false; cursorPt = null;
    if (onChange) { const f = onChange; onChange = null; try { f(); } catch {} }
  }

  function summary() {
    const a = activeMap();
    if (!a) return null;
    return { id: a.id, name: a.name, hash: a.hash, players: a.players, size: a.size, thumb: a.thumb, hills: a.doc.hills.length, lakes: a.doc.lakes.length, forests: a.doc.forests.length, paint: a.doc.paint.length, resources: a.doc.resources.length };
  }

  window.SteppeMapEditor = {
    KEY,
    NET_KEY,
    LIB_KEY,
    BASE_SIZE,
    PLAYER_SIZES,
    open,
    close,
    summary,
    active: activeMap,
    netMap,
    list: () => { const lib = loadLib(); return lib.maps.map(m => ({ id: m.id, name: m.name, active: m.id === lib.active, players: m.doc.players })); },
    hasCustomMap: () => !!activeMap(),
    clear: () => { const lib = loadLib(); lib.active = null; saveLib(lib); mirrorActive(null); try { localStorage.removeItem(NET_KEY); localStorage.removeItem(NET_KEY + '-name'); } catch {} },
    clearNet: () => { try { localStorage.removeItem(NET_KEY); localStorage.removeItem(NET_KEY + '-name'); } catch {} },
    useNetMap: (docObj, name) => {
      const v = validate(docObj);
      if (!v) return false;
      const ok = writeJson(NET_KEY, v);
      try { localStorage.setItem(NET_KEY + '-name', String(name || 'Карта власника').slice(0, 40)); } catch {}
      return ok;
    },
    reloadIfNeeded: (d) => reloadIfNeeded(d),
    getDoc: () => { const a = activeMap(); return a ? a.doc : null; },
    setDoc: (d) => { const v = validate(d); if (!v) return false; return saveCurrent2(v); },
    setActive: (id) => setActiveById(id),
    openPicker,
    ensureApplied: (d) => ensureApplied(d),
    appliedId,
    applied: () => { const i = (typeof window !== 'undefined' && window.__steppeMapInfo) || null; return i ? { hash: i.hash || 'default', name: i.name || '' } : { hash: 'default', name: '' }; },
    seed: () => seedDoc(1),
    hash: hashDoc,
  };

  function saveCurrent2(v) {
    const lib = loadLib();
    const id = nowId();
    lib.maps.push({ id, name: 'Моя карта', created: Date.now(), updated: Date.now(), doc: v, thumb: '' });
    lib.active = id;
    saveLib(lib);
    mirrorActive(v, 'Моя карта');
    return true;
  }
})();
