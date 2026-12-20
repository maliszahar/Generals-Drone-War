(() => {
  const root = document.getElementById('start-menu');
  let ready = false;
  root.innerHTML = `<div class="sm-shell"><header class="sm-brand"><span class="sm-mark">✦</span><span>GENERALS <small>DRONE WAR</small></span></header><main class="sm-main"><p class="sm-eyebrow">ТВОЯ СТРАТЕГІЯ · ТВОЯ ПЕРЕМОГА</p><h1>ПОЛЕ <em>БОЮ</em><br>ЧЕКАЄ</h1><p class="sm-intro">Командуй військом, розвивай базу та захищай свою землю.</p><nav class="sm-nav" aria-label="Режими гри"><button data-page="bots" class="sm-primary">🤖 &nbsp; БІЙ ПРОТИ БОТІВ <span>›</span></button><button data-page="mission">◈ &nbsp; МІСІЯ <span>›</span></button><button data-page="online">⌁ &nbsp; LAN <span>›</span></button><button data-page="internet">◎ &nbsp; ІНТЕРНЕТ <span>›</span></button><button data-page="top">🏆 &nbsp; ТОП ГРАВЦІВ <span>›</span></button><button data-page="settings">⚙ &nbsp; НАЛАШТУВАННЯ <span>›</span></button><button data-action="quit-game">✕ &nbsp; ВИЙТИ З ГРИ <span>›</span></button></nav><div id="update-banner" class="sm-update-banner" hidden><span class="sm-update-ver">Доступне оновлення</span><button type="button" data-action="update-now">Оновити</button><button type="button" class="sm-update-close" data-action="dismiss-update" aria-label="Закрити">✕</button></div>
<p class="sm-foot">TACTICAL STRATEGY &nbsp; / &nbsp; УКРАЇНА</p></main><section class="sm-panel" hidden aria-live="polite"></section></div>`;
  const panel = root.querySelector('.sm-panel');
  let sound = true, voices = true, alert = true;
  let autoUpdate = (() => { try { return localStorage.getItem('generals-auto-update-v1') !== 'false'; } catch { return true; } })();
  const GAME_VERSION = '1.1.62';
  // Bot cap follows the map (the lobby is the source of truth via room.maxBots).
  // «Три рубежі» (3 місця): 1 гравець + до 2 ботів, кожен з власною базою.
  // Карта на 6 гравців дозволить до 5 ботів.
  const MAP_MAX_BOTS = 2;
  const UPDATE_MANIFEST_URL = 'https://raw.githubusercontent.com/maliszahar/Generals-Drone-War/main/version.json';
  const U = (typeof window !== 'undefined' && window.GeneralsUpdater) || null;
  let remoteManifest = null;
  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function setAutoUpdate(v){ autoUpdate = v; try { localStorage.setItem('generals-auto-update-v1', v ? 'true' : 'false'); } catch {} }
  async function fetchManifest(){ const r = await fetch(UPDATE_MANIFEST_URL, { cache: 'no-store' }); if(!r.ok) throw new Error('manifest '+r.status); return r.json(); }
  function renderUpdateStatus(){
    const s = panel.querySelector('#update-status');
    if(!remoteManifest){ if(s) s.textContent='Немає даних про оновлення.'; return; }
    const newer = U && U.isNewer(remoteManifest.version, GAME_VERSION);
    const cur = panel.querySelector('#update-current'); if(cur) cur.textContent=`v${GAME_VERSION}`;
    const btn = panel.querySelector('[data-action="update-now"]'); if(btn) btn.hidden = !newer;
    const banner=root.querySelector('#update-banner');
    if(banner){
      const show = newer && (!banner.dataset.dismissed || banner.dataset.dismissed !== remoteManifest.version);
      banner.hidden = !show;
      if(show){ const ver=`v${remoteManifest.version}`; banner.querySelector('.sm-update-ver').textContent=`Доступне оновлення ${ver}`; const ub=banner.querySelector('[data-action="update-now"]'); if(ub) ub.textContent=`Оновити до ${ver}`; }
    }
    if(!s) return;
    s.innerHTML = newer ? `Доступне оновлення <strong>v${escapeHtml(remoteManifest.version)}</strong>${remoteManifest.date?` · ${escapeHtml(remoteManifest.date)}`:''}. Натисніть «Оновити», щоб застосувати.` : `У вас остання версія (v${GAME_VERSION}).`;
  }
  async function checkForUpdate(showStatus){
    try { remoteManifest = await fetchManifest(); renderUpdateStatus();
      if(showStatus){ const s=panel.querySelector('#update-status'); if(s && remoteManifest){ const newer=U&&U.isNewer(remoteManifest.version,GAME_VERSION); s.innerHTML = newer ? `Доступне оновлення <strong>v${escapeHtml(remoteManifest.version)}</strong>.` : `У вас остання версія (v${GAME_VERSION}).`; } }
    } catch(e){ if(showStatus){ const s=panel.querySelector('#update-status'); if(s) s.textContent='Не вдалося перевірити оновлення (немає з’єднання).'; } }
  }
  function openExternal(url){ try { if(window.appShell && window.appShell.openExternal){ window.appShell.openExternal(url); return; } } catch {} window.open(url, '_blank', 'noopener'); }
  async function downloadFromGithub(){
    if(!remoteManifest){
      try { remoteManifest = await fetchManifest(); }
      catch { openExternal('https://github.com/maliszahar/Generals-Drone-War/archive/refs/heads/main.zip'); return; }
    }
    const url = remoteManifest && typeof remoteManifest.windows === 'string' && remoteManifest.windows.startsWith('https://github.com/maliszahar/Generals-Drone-War/')
      ? remoteManifest.windows
      : 'https://github.com/maliszahar/Generals-Drone-War/archive/refs/heads/main.zip';
    openExternal(url);
  }
  async function triggerUpdate(){
    if(!remoteManifest){ try { remoteManifest = await fetchManifest(); } catch { const status=panel.querySelector('#update-status')||root.querySelector('#update-banner .sm-update-ver'); if(status) status.textContent='Не вдалося перевірити оновлення. Перевірте інтернет.'; return; } }
    const isAndroid = (typeof navigator!=='undefined' && /Android/i.test(navigator.userAgent) && remoteManifest.android);
    const zip = isAndroid ? remoteManifest.android : remoteManifest.windows;
    const fallback = zip;
    try { const r = await fetch(location.origin + '/api/self-update', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ platform: isAndroid ? 'android' : 'windows', url: zip }) });
      if(r.ok){ const b=root.querySelector('#update-banner'); if(b) b.querySelector('.sm-update-ver').textContent='Оновлення завантажено. Перезавантаження…'; setTimeout(()=>{ try{ location.reload(); }catch{} }, 700); return; } } catch {}
    const status=panel.querySelector('#update-status')||root.querySelector('#update-banner .sm-update-ver'); if(status) status.textContent='Автоматичне встановлення недоступне. Завантажте архів і замініть файли гри вручну.';
    if(fallback) openExternal(fallback);
  }
  function fillChangelog(box){
    const m = remoteManifest;
    const entries = (m && Array.isArray(m.changelog)) ? m.changelog : (m && m.notes ? [{version:m.version, notes:m.notes}] : null);
    if(!entries){ box.textContent='Список змін недоступний (немає зʼєднання).'; return; }
    box.innerHTML = entries.map(e => `<div class="sm-cl-entry"><span class="sm-cl-ver">v${escapeHtml(e.version||'')}</span><span class="sm-cl-notes">${escapeHtml(e.notes||'')}</span></div>`).join('');
  }
  let lastRoom = null, lobbySocket = null, roomInvite = '', roomAddresses = '', myPlayerId = null, myReady = false, myReadyIntent = false, lobbyMode = 'online', pendingMatch = null, pendingSocket = null, pendingStart = null, vsBots = false;
  const resumeKey='generals-lobby-resume-v1';
  function savedLobby(){try { const v=JSON.parse(localStorage.getItem(resumeKey)); return v && typeof v.url==='string' && /^[A-Z0-9]{4,8}$/.test(v.code) && /^[a-f0-9]{64}$/.test(v.token) ? v : null; } catch {return null;} }
  function saveLobby(v){try { localStorage.setItem(resumeKey, JSON.stringify(v)); } catch {}}
  function forgetLobby(){try { localStorage.removeItem(resumeKey); } catch {}}
  const hostsKey='generals-lan-hosts-v1';
  function savedHosts(){try { const v=JSON.parse(localStorage.getItem(hostsKey)); return Array.isArray(v)?v.filter(h=>typeof h==='string'&&h.length<=64).slice(0,8):[]; } catch {return [];}}
  function rememberHost(h){try { h=(h||'').trim(); if(!h)return; const list=[h,...savedHosts().filter(x=>x!==h)].slice(0,8); localStorage.setItem(hostsKey, JSON.stringify(list)); } catch {}}
  function fillHostHistory(){ const input=panel.querySelector('#lan-host'); if(!input) return; const list=savedHosts(); let dl=panel.querySelector('#lan-host-history'); if(!dl){ dl=document.createElement('datalist'); dl.id='lan-host-history'; panel.append(dl); input.setAttribute('list','lan-host-history'); } dl.replaceChildren(); for(const h of list){ const o=document.createElement('option'); o.value=h; dl.append(o); } if(!input.value.trim() && list.length) input.value=list[0]; }
  let lobbyRetryTimer=null, lobbyRetryDeadline=0, lobbyRetryAttempts=0, lobbyAttemptTimer=null;
  function stopLobbyAutoReconnect(){ if(lobbyRetryTimer){clearTimeout(lobbyRetryTimer);lobbyRetryTimer=null;} if(lobbyAttemptTimer){clearTimeout(lobbyAttemptTimer);lobbyAttemptTimer=null;} lobbyRetryDeadline=0; lobbyRetryAttempts=0; }
  function scheduleLobbyReconnect(){
    const saved=savedLobby();
    if(!saved || saved.mode!==lobbyMode || lobbyRetryTimer) return;
    if(!lobbyRetryDeadline) lobbyRetryDeadline=Date.now()+115000;
    const left=lobbyRetryDeadline-Date.now();
    if(left<=0){ lobbyRetryDeadline=0; return; }
    const delay=Math.min(4000,1500+lobbyRetryAttempts*250);
    lobbyRetryTimer=setTimeout(()=>{
      lobbyRetryTimer=null;
      if(lobbySocket) return;
      const cur=savedLobby();
      if(!cur){ lobbyRetryDeadline=0; return; }
      const remaining=Math.max(0,Math.ceil((lobbyRetryDeadline-Date.now())/1000));
      const status=panel.querySelector('#lan-status'), entry=panel.querySelector('#lan-entry');
      if(status && entry && !entry.hidden) status.textContent=`З’єднання втрачено. Автоматичне перепідключення… залишилось ${remaining} с. Якщо IP сервера змінився, впишіть новий IP у полі вище й натисніть «ПОВЕРНУТИСЯ ДО КІМНАТИ / БОЮ».`;
      lobbyRetryAttempts++;
      connectLobby('resume');
    }, delay);
  }
  // T21: player name + local stats + top page
  function playerName(){try{return (localStorage.getItem('generals-player-name-v1')||'').trim().slice(0,24)}catch{return ''}}
  function setPlayerName(n){const v=String(n||'').trim().slice(0,24);try{ v ? localStorage.setItem('generals-player-name-v1',v) : localStorage.removeItem('generals-player-name-v1'); }catch{} if(v) window.__steppePlayerName=v; return v;}
  window.__steppePlayerName = playerName();
  let lastMenuPage='';
  const statsKey='generals-stats-v1';
  function localStats(){try{const v=JSON.parse(localStorage.getItem(statsKey));return v&&typeof v==='object'?v:{}}catch{return {}}}
  function localStatsRecord(name,mode,won){
    try{
      const st=localStats();
      const key=name||'Гравець';
      let rec=st[key];
      if(!rec||typeof rec!=='object')rec={played:0,won:0,lost:0,modes:{}};
      const m=rec.modes&&typeof rec.modes==='object'?rec.modes:{};
      const mm=m[mode]&&typeof m[mode]==='object'?m[mode]:{played:0,won:0,lost:0};
      rec.played=(rec.played||0)+1; mm.played=(mm.played||0)+1;
      if(won){rec.won=(rec.won||0)+1;mm.won=(mm.won||0)+1;}else{rec.lost=(rec.lost||0)+1;mm.lost=(mm.lost||0)+1;}
      m[mode]=mm; rec.modes=m;
      st[key]=rec;
      localStorage.setItem(statsKey,JSON.stringify(st));
    }catch{}
  }
  window.addEventListener('steppe-match-over', e => {
    try{ const d=e.detail||{}; localStatsRecord(playerName()||'Гравець', window.__steppeLastMode||'bots', !!d.won); }catch{}
  });
  let topScope='internet';
  function topUrlFor(scope){
    try{
      const saved=savedLobby();
      const hostInput=panel.querySelector('#lan-host');
      let host=(hostInput&&hostInput.value.trim())||'';
      if(scope==='internet'){
        if(host&&/^wss:/.test(host)){ const parsed=new URL(host); return parsed.origin+'/lobby'; }
        if(saved&&saved.mode==='internet'&&saved.url) return saved.url;
        return null;
      }
      if(!host){
        if(saved&&saved.mode==='online'&&saved.url) return saved.url;
        host=savedHosts()[0]||'';
      }
      if(!host) return null;
      if(/^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(host)) return 'ws://'+host+(host.includes(':')?'':':8080')+'/lobby';
      return null;
    }catch{return null}
  }
  const escTop=v=>String(v==null?'':v).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
  function renderTopRows(rows,scope,err){
    const box=panel.querySelector('#top-table');
    if(!box) return;
    if(err){ box.innerHTML='<p class="sm-note">Сервер недоступний. Вкажіть робочу адресу на вкладці '+(scope==='internet'?'ІНТЕРНЕТ':'LAN')+' або спробуйте пізніше.</p>'; return; }
    if(scope==='bots'){
      const st=localStats();
      const name=playerName()||'Гравець';
      const rec=st[name];
      if(!rec){ box.innerHTML='<p class="sm-note">Ще немає зіграних боїв проти ботів. Зіграйте бій — статистика збережеться на цьому ПК.</p>'; return; }
      const m=rec.modes||{};
      const where=[m.bots?'боти':'',m.lan?'LAN':'',m.internet?'інтернет':''].filter(Boolean).join(', ')||'—';
      box.innerHTML='<table class="top-table"><thead><tr><th>Гравець</th><th>Зіграно</th><th>Перемог</th><th>Поразок</th><th>Де грав</th></tr></thead><tbody><tr><td>'+escTop(name)+'</td><td>'+(rec.played||0)+'</td><td>'+(rec.won||0)+'</td><td>'+(rec.lost||0)+'</td><td>'+where+'</td></tr></tbody></table><p class="sm-note">Особиста статистика зберігається на цьому ПК.</p>';
      return;
    }
    if(!rows||!rows.length){ box.innerHTML='<p class="sm-note">На сервері ще немає записів. Зіграйте мережевий бій — результати зберігаються на сервері.</p>'; return; }
    box.innerHTML='<table class="top-table"><thead><tr><th>#</th><th>Гравець</th><th>Зіграно</th><th>Перемог</th><th>Поразок</th><th>Перемог над гравцями</th></tr></thead><tbody>'+rows.slice(0,100).map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+escTop(r.name)+'</td><td>'+(r.played||0)+'</td><td>'+(r.won||0)+'</td><td>'+(r.lost||0)+'</td><td>'+(r.vsWins||0)+'</td></tr>').join('')+'</tbody></table>';
  }
  function fetchTop(scope){
    const box=panel.querySelector('#top-table');
    if(!box) return;
    if(scope==='bots'){ renderTopRows(null,'bots'); return; }
    const url=topUrlFor(scope);
    if(!url){ box.innerHTML='<p class="sm-note">Вкажіть адресу сервера на вкладці '+(scope==='internet'?'ІНТЕРНЕТ':'LAN')+', щоб завантажити топ.</p>'; return; }
    box.innerHTML='<p class="sm-note">Завантаження…</p>';
    let done=false;
    let ws2=null;
    try{ ws2=new WebSocket(url); }catch{ renderTopRows(null,scope,true); return; }
    const finish=(rows,err)=>{
      if(done) return; done=true;
      clearTimeout(timer);
      try{ ws2.close(); }catch{}
      renderTopRows(rows,scope,err);
    };
    const timer=setTimeout(()=>finish(null,true),5000);
    ws2.onmessage=ev=>{
      try{
        const msg=JSON.parse(ev.data);
        if(msg&&msg.type==='top_players') finish(Array.isArray(msg.rows)?msg.rows:[],false);
      }catch{}
    };
    ws2.onerror=()=>finish(null,true);
    ws2.onopen=()=>{ try{ ws2.send(JSON.stringify({type:'top_players'})); }catch{ finish(null,true); } };
  }
  function setupTopPage(){
    topScope='internet';
    const tabs=panel.querySelector('#top-tabs');
    if(tabs) tabs.addEventListener('click', e=>{
      const b=e.target.closest('[data-top]');
      if(!b) return;
      topScope=b.dataset.top;
      tabs.querySelectorAll('[data-top]').forEach(x=>x.classList.toggle('sm-link-active',x===b));
      fetchTop(topScope);
    });
    if(tabs){ tabs.querySelectorAll('[data-top]').forEach(x=>x.classList.toggle('sm-link-active',x.dataset.top==='internet')); }
    fetchTop('internet');
  }
  function showNamePopup(){
    if (document.getElementById('sm-name-popup')) return;
    const pop=document.createElement('div');
    pop.id='sm-name-popup';
    pop.className='rematch-prompt';
    pop.innerHTML='<h3>Ваше ім’я у грі</h3><p>Введіть ім’я чи нік, як бачитимуть вас інші гравці.</p><input id="sm-name-input" maxlength="24" placeholder="Ваш нік" style="width:240px;padding:8px 10px;border-radius:5px;border:1px solid rgba(255,215,0,.5);background:#0d1316;color:#fff;font-size:13px"><div class="rp-actions"><button id="sm-name-save">Зберегти</button><button id="sm-name-later" class="rp-no">Пізніше</button></div>';
    document.body.appendChild(pop);
    const input=pop.querySelector('#sm-name-input');
    const save=()=>{
      const v=setPlayerName(input.value);
      if(!v){ input.focus(); return; }
      const ni=panel.querySelector('#lan-name'); if(ni) ni.value=v;
      pop.remove();
    };
    pop.querySelector('#sm-name-save').addEventListener('click', save);
    input.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); save(); } });
    pop.querySelector('#sm-name-later').addEventListener('click', ()=>pop.remove());
    setTimeout(()=>{ try{ input.focus(); }catch{} },60);
  }
  const templates = {
    battle: `<p class="sm-eyebrow">ЛОКАЛЬНИЙ БІЙ</p><h2>Налаштування бою</h2><p class="sm-description">Локальний бій проти комп’ютера на новій великій карті. Третє місце поки порожнє.</p><dl class="sm-details"><div><dt>Карта</dt><dd>Три рубежі · площа ×14</dd></div><div><dt>Гравці</dt><dd>2: ви та комп’ютер</dd></div><div><dt>Сторони</dt><dd>Україна проти Росії</dd></div><div><dt>Команди</dt><dd>Дві ворожі сторони</dd></div></dl><p class="sm-note">Для повноцінного бою з вибором команди та складності ботів — обери режим «БОТИ». Швидкий бій тут — Україна проти Росії на карті «Три рубежі».</p><button class="sm-primary sm-launch" data-action="start" disabled>ПІДГОТОВКА ГРИ…</button>`,
    mission: `<p class="sm-eyebrow">КАМПАНІЯ</p><h2>Місії</h2><p class="sm-description">Сюжетні місії ще не реалізовані. Поки що можна зіграти локальний бій проти комп’ютера.</p>`,
    online: `<p class="sm-eyebrow">ЛОКАЛЬНА МЕРЕЖА · ЕКСПЕРИМЕНТ</p><h2>LAN-кімната</h2><div id="lan-entry"><p class="sm-description">Кімната для майбутніх карт до шести учасників. На цій карті лише три позиції. LAN-бій: комп’ютер власника кімнати виконує справжню симуляцію, інші гравці бачать її та керують своєю стороною. Карта має 3 місця: грайте «кожен за себе» (кожен бот — окрема команда), угрупованнями (кілька ботів в одній команді) або з союзним ботом на вашій стороні.</p><label class="lan-field">IP комп’ютера-сервера <small>(тільки для приєднання)</small><input id="lan-host" type="text" placeholder="Наприклад, 192.168.1.10" autocomplete="off" spellcheck="false" list="lan-host-history"></label><label class="lan-field">Твоє ім’я<input id="lan-name" type="text" maxlength="24" placeholder="Гравець" autocomplete="nickname"></label><label class="lan-field">Код кімнати <small>(3 літери + 2 цифри)</small><input id="lan-code" type="text" maxlength="8" placeholder="Наприклад KOT47" autocomplete="off" spellcheck="false" autocapitalize="characters"></label><label class="lan-field">Пароль кімнати <small>(необов’язково при створенні)</small><input id="lan-create-password" type="password" maxlength="64" autocomplete="new-password"></label><label class="lan-field" id="lan-join-password-field" hidden>Пароль кімнати<input id="lan-join-password" type="password" maxlength="64" autocomplete="off"></label><div class="lan-actions"><button type="button" data-action="lan-create">СТВОРИТИ</button><button type="button" data-action="lan-join">ПРИЄДНАТИСЬ</button><button type="button" data-action="lobby-resume" hidden>ПОВЕРНУТИСЯ ДО КІМНАТИ / БОЮ</button></div></div><p id="lan-status" class="sm-note" role="status">Запустіть LAN-лобі на одному ПК. Порт: 8080. Кожен гравець — окрема команда (1 і 2).</p><details class="sm-note" style="margin:6px 0 10px"><summary style="cursor:pointer;font-weight:700">Як увімкнути LAN-бій (інструкція)</summary><div style="margin-top:6px;line-height:1.55"><b>1.</b> На ПК власника поставте Node.js 20+ (nodejs.org → кнопка LTS, далі «Next»). Гостю Node.js не потрібен. Перевірка: відкрийте «Командний рядок» і напишіть <code>node -v</code> — має бути <code>v20</code> або новіше.<br><b>2.</b> Запустіть <code>Start-LAN-Lobby.bat</code>. Дочекайтеся рядка <code>LAN lobby and host-authoritative battle relay on 0.0.0.0:8080</code>. Вікно не закривайте.<br><b>3.</b> Брандмауер: якщо Windows не запитав дозволу (часто буває) — запустіть <code>Allow-LAN-Firewall.bat</code> (сам попросить права адміністратора) або в PowerShell від адміністратора виконайте <code>New-NetFirewallRule -DisplayName "Generals LAN 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private</code>. Якщо Wi-Fi у Параметрах позначено як «Публічна мережа» — перемкніть на «Приватна», інакше правило не подіє.<br><b>4.</b> Перевірка з другого ПК: у браузері відкрийте <code>http://IP-власника:8080/</code> — має з’явитися зелена сторінка «LAN-сервер працює». Якщо ні — запустіть на ПК-власника <code>Check-LAN.bat</code> (покаже профіль мережі, IP, правило брандмауера й чи відповідає сервер). Деякі роутери блокують зв’язок між пристроями — тоді роздайте Wi-Fi з телефона на обидва ПК.<br><b>5.</b> Далі: власник — «СТВОРИТИ», гість — IP + код + «ПРИЄДНАТИСЬ». Код короткий, на кшталт <code>KOT47</code>. IP власника запам’ятовується у списку (поле IP має історію). <b>Важливо:</b> призначте різні команди (власник — 1, гість — 2), інакше двоє ПК керуватимуть однією армією.<br><b>Обрив зв’язку:</b> гра сама перепідключається 2 хвилини; якщо IP змінився — впишіть новий IP і натисніть «ПОВЕРНУТИСЯ ДО КІМНАТИ / БОЮ».</div></details><section id="lan-room-screen" class="lan-room-screen" hidden><div class="lan-invite"><div><small>IP</small><strong id="lan-addresses">—</strong></div><div><small>КОД</small><strong id="lan-display-code"></strong></div><div><small>ПАРОЛЬ</small><strong id="lan-display-password"></strong></div><button type="button" data-action="lan-copy">СКОПІЮВАТИ ВСЕ</button></div><p id="lan-copy-status" class="sm-note" role="status"></p><p id="lan-room" class="lan-room" hidden></p><ul id="lan-players" class="lan-players"></ul><div class="lan-layout"><div class="lan-map"><span id="lan-map-name">КАРТА · ТРИ РУБЕЖІ · 3 МІСЦЯ</span><img id="lan-map-thumb" alt="Мініатюра карти" hidden style="width:100%;max-height:120px;object-fit:cover;border-radius:8px;margin:6px 0"><div class="lan-map-board"><button type="button" data-position="1" title="Місце 1">1</button><button type="button" data-position="2" title="Місце 2">2</button><button type="button" data-position="3" title="Місце 3">3</button></div><button type='button' data-action='lan-map-review' disabled class='lan-map-review'>ОГЛЯД КАРТИ</button></div><div class="lan-settings-preview"><div class="lan-preview-row"><span>Карта</span><button type="button" id="lan-map-preview-name" title="Оберіть карту для бою">Три рубежі ▾</button></div><div class='lan-section-title' style='font-weight:800;letter-spacing:.4px;margin:10px 0 6px;font-size:12px;opacity:.9;border-top:1px solid rgba(255,255,255,.12);padding-top:8px'>👤 Я</div><label class="lan-preview-row"><span>Моя команда</span><select id="lan-team" aria-label="Номер команди"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label><label class="lan-preview-row"><span>Моя армія</span><select id="lan-army" aria-label="Моя армія"><option value="ukraine">Україна</option></select></label><div class="lan-preview-row lan-color-row"><span>Колір</span><div id="lan-colors" role="group" aria-label="Мій колір"><button type="button" data-color="blue" title="Синій" aria-label="Синій"></button><button type="button" data-color="red" title="Червоний" aria-label="Червоний"></button><button type="button" data-color="green" title="Зелений" aria-label="Зелений"></button><button type="button" data-color="yellow" title="Жовтий" aria-label="Жовтий"></button><button type="button" data-color="purple" title="Фіолетовий" aria-label="Фіолетовий"></button><button type="button" data-color="orange" title="Помаранчевий" aria-label="Помаранчевий"></button></div></div><div class='lan-section-title' style='font-weight:800;letter-spacing:.4px;margin:10px 0 6px;font-size:12px;opacity:.9;border-top:1px solid rgba(255,255,255,.12);padding-top:8px'>🤖 Боти</div><button type='button' data-action='lan-bot-add' style='width:100%;margin-bottom:6px'>ДОДАТИ БОТА +</button><div id='lan-bots'></div></div></div><p id="lan-solo-note" class="lan-warning" hidden>Немає інших гравців</p><p id="lan-start-reason" class="sm-note" role="status"></p><div class="lan-bottom-actions"><button type="button" class="lan-exit" data-action="lan-leave" hidden>ВИЙТИ</button><button type="button" data-action="lan-start" disabled title="Дочекайтеся готовності всіх гравців">LAN · СТАРТ</button><button type="button" data-action="lan-solo-test" title="Окремий локальний бій; налаштування кімнати не застосовуються" hidden disabled>ТЕСТ</button><button type="button" class="lan-ready" data-action="lan-ready">ГОТОВИЙ</button></div></section>`,
    top: `<p class="sm-eyebrow">СТАТИСТИКА</p><h2>Топ гравців</h2><p class="sm-description">Рейтинг гравців на серверах та ваша статистика. Інтернет — топ-100 за перемогами над іншими гравцями.</p><div class="sm-upd-row" id="top-tabs"><button type="button" class="sm-link" data-top="internet">Інтернет</button><button type="button" class="sm-link" data-top="lan">LAN</button><button type="button" class="sm-link" data-top="bots">Проти ботів</button></div><div id="top-table"><p class="sm-note">Завантаження…</p></div>`,
    settings: `<p class="sm-eyebrow">ПАРАМЕТРИ</p><h2>Налаштування</h2><label class="sm-switch"><span>Ім’я гравця<small>Як вас бачать інші гравці</small></span><input type="text" id="player-name-input" maxlength="24" style="max-width:190px;background:#0d1316;color:#fff;border:1px solid rgba(145,175,138,.38);border-radius:5px;padding:6px 8px;font-size:12.5px"></label><label class="sm-switch"><span>Звук у бою<small>Можна змінити також під час гри</small></span><input type="checkbox" data-setting="sound"></label><label class="sm-switch"><span>Голоси підрозділів</span><input type="checkbox" data-setting="voices"></label><label class="sm-switch"><span>Тривога про атаку<small>Працює навіть коли решту звуків вимкнено</small></span><input type="checkbox" data-setting="alert"></label><p class="sm-note">Окремі налаштування інших звуків поки недоступні.</p><hr class="sm-sep"><p class="sm-upd-title">КАРТА БОЮ · <span id="map-editor-status">стандартна</span></p><div id="map-choice-list" class="sm-map-list"></div><button type="button" class="sm-primary" data-action="open-map-editor" style="width:100%;box-sizing:border-box">🗺 &nbsp; СТВОРИТИ / РЕДАГУВАТИ КАРТУ <span>›</span></button><div class="sm-upd-auto" style="margin-top:8px"><span>Застосувати карту в грі</span><button type="button" class="sm-link" data-action="restart-for-map">ПЕРЕЗАПУСТИТИ ГРУ</button></div><hr class="sm-sep"><p class="sm-upd-title">ОНОВЛЕННЯ · <span id="update-current">v${GAME_VERSION}</span></p><div class="sm-upd-row"><span id="update-status" class="sm-upd-status" role="status">Перевірка…</span><button type="button" class="sm-link" data-action="check-update">Перевірити</button><button type="button" class="sm-link sm-upd-go" data-action="update-now" hidden>Оновити</button><button type="button" class="sm-link" data-action="download-github">⬇ Завантажити ZIP</button></div><button type="button" class="sm-link" data-action="toggle-changelog">Що нового ▾</button><div id="changelog" class="sm-changelog" hidden></div><div class="sm-upd-auto"><span>Авто-перевірка</span><input type="checkbox" data-setting="autoUpdate"></div>`
  };
  templates.internet = templates.online;
  templates.bots = templates.online;
  function show(page) {
    closeLobby();
    if (page === 'bots' || page === 'online' || page === 'internet') lastMenuPage = page;
    else if (page === 'mission') lastMenuPage = '';
    if (page === 'bots') { vsBots = true; lobbyMode = 'online'; }
    else { vsBots = false; lobbyMode = page === 'internet' ? 'internet' : 'online'; }
    panel.hidden = false;
    panel.classList.toggle('bots-panel', page === 'bots');
    panel.innerHTML = `<button class="sm-back" data-action="back">← НАЗАД</button>` + templates[page];
    if (page === 'internet') {
      panel.querySelector('h2').textContent='Інтернет-кімната';
      const intro=panel.querySelector('#lan-entry .sm-description');intro.textContent='Потрібен окремий доступний через інтернет WSS-сервер (multiplayer-server/server.mjs за TLS-проксі). Публічного сервера ще не розгорнуто.';
      const host=panel.querySelector('#lan-host');host.placeholder='wss://адреса-сервера';host.parentElement.firstChild.textContent='Адреса WSS-сервера ';host.parentElement.querySelector('small').textContent='(для всіх гравців)';
      panel.querySelector('#lan-status').textContent='Вкажіть адресу захищеного WSS-сервера, який ви запустили самостійно.';
    }
    if (page === 'online' || page === 'internet') { fillHostHistory(); const saved=savedLobby(), button=panel.querySelector('[data-action="lobby-resume"]'); if(saved && saved.mode===lobbyMode){ button.hidden=false; const hint=panel.querySelector('#lan-status'); if(hint) hint.textContent='Є збережене місце в кімнаті. Натисніть «ПОВЕРНУТИСЯ ДО КІМНАТИ / БОЮ» (діє 2 хвилини).'; const hi=panel.querySelector('#lan-host'); if(hi && !hi.value.trim()){ try{ hi.value=new URL(saved.url).hostname; }catch{} } } }
    if (page === 'online' || page === 'internet') { const ni=panel.querySelector('#lan-name'); if(ni && !ni.value.trim() && playerName()) ni.value=playerName(); }
    if (page === 'settings') { refreshMapStatus(); const pi=panel.querySelector('#player-name-input'); if(pi){ pi.value=playerName(); pi.addEventListener('change',()=>{ setPlayerName(pi.value); pi.value=playerName(); }); } }
    if (page === 'top') { setupTopPage(); }
    if (page === 'bots') { setupBotsMode(); return; }

    root.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
    const input = panel.querySelector('[data-setting="sound"]');
    if (input) input.checked = sound;
    const voiceInput = panel.querySelector('[data-setting="voices"]'), alertInput = panel.querySelector('[data-setting="alert"]');
    if (voiceInput) voiceInput.checked = voices; if (alertInput) alertInput.checked = alert;
    const autoInput = panel.querySelector('[data-setting="autoUpdate"]'); if (autoInput) autoInput.checked = autoUpdate;
    const cur = panel.querySelector('#update-current'); if (cur) cur.textContent = `v${GAME_VERSION}`;
    updateReady();
    if (page === 'settings') checkForUpdate(true);
  }
  function closeLobby() {
    roomInvite = ""; roomAddresses = "";
    stopLobbyAutoReconnect();
    if (lobbySocket) { const old = lobbySocket; lobbySocket = null; if(old.readyState===WebSocket.OPEN){old.send(JSON.stringify({type:'leave'}));forgetLobby();} old.close(); }
  }
  function prepareBotsMapReload() {
    try {
      sessionStorage.setItem('steppe-map-sync', '1');
      sessionStorage.setItem('steppe-map-mode', 'bots');
      sessionStorage.setItem('steppe-resume-bots-after-map-reload', '1');
      sessionStorage.removeItem('steppe-map-restart-at');
    } catch {}
    try {
      localStorage.setItem('generals-bots-map-priority', '1');
      localStorage.removeItem('generals-network-map-priority');
    } catch {}
  }
  function startMapPreview() {
    if (!ready || !lastRoom) return;
    const me = lastRoom.players.find(p => p.id === myPlayerId);
    if (!me) return;
    const teams = [...new Set([me, ...lastRoom.bots].map(m => m.team))];
    teams.sort((a, b) => (a === me.team ? -1 : b === me.team ? 1 : a - b));
    const usedSites = new Set();
    const pick = (pref) => {
      for (const n of (Array.isArray(pref) ? pref : [pref])) if (n && !usedSites.has(n)) { usedSites.add(n); return n; }
      const free = [1, 2, 3].find(n => !usedSites.has(n));
      if (free) { usedSites.add(free); return free; }
      return 1;
    };
    const sides = [];
    for (const team of teams) {
      const members = lastRoom.players.filter(p => p.team === team);
      const teamBots = lastRoom.bots.filter(b => b.team === team);
      const botList = [];
      let mainSite = null;
      if (members.length > 0 || teamBots.length === 0) mainSite = pick(members.map(p => p.position));
      for (const b of teamBots) botList.push({ id: b.id, name: b.name, difficulty: b.difficulty, color: b.color, site: pick(b.position) });
      sides.push({ team, site: mainSite ?? botList[0].site, ai: members.length === 0, difficulty: members.length === 0 ? 'normal' : null, color: (members[0] && members[0].color) || (teamBots[0] && teamBots[0].color) || null, members: members.map(p => p.id), bots: botList });
    }
    sides.forEach((s, i) => { s.index = i; });
    const match = { id: 'preview', startedAt: Date.now(), host: myPlayerId, sides, participants: [{ id: myPlayerId, side: 0 }], reconnectMs: 0 };
    window.__steppeMatchLaunch = { match, side: 0, isHost: true, code: null, token: null, url: null, socket: null, resumed: false };
    window.__steppePreviewMode = true;
    root.hidden = true;
    window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } }));
  }
  function applyBotsLayout() {
    const hide = (el) => { if (el) el.hidden = true; };
    hide(panel.querySelector('.lan-invite'));
    hide(panel.querySelector('#lan-room'));
    hide(panel.querySelector('#lan-players'));
    hide(panel.querySelector('[data-action="lan-leave"]'));
    hide(panel.querySelector('[data-action="lan-solo-test"]'));
    hide(panel.querySelector('#lan-solo-note'));
  }
  function setupBotsMode() {
    // A map downloaded from an earlier LAN room must not override the locally
    // selected editor map in a solo-vs-bots game. Clear that network override,
    // reload once so the engine rebuilds terrain from the active map, then
    // reopen the bots lobby automatically.
    const mapEditor = window.SteppeMapEditor;
    try {
      const hasOldRoomMap = mapEditor && mapEditor.NET_KEY && localStorage.getItem(mapEditor.NET_KEY);
      if (hasOldRoomMap) {
        mapEditor.clearNet();
        prepareBotsMapReload();
        const active = mapEditor.active ? mapEditor.active() : null;
        const result = mapEditor.ensureApplied ? mapEditor.ensureApplied(active ? active.doc : null) : 'same';
        if (result === 'reloaded') return;
        sessionStorage.removeItem('steppe-resume-bots-after-map-reload');
        sessionStorage.removeItem('steppe-map-sync');
        sessionStorage.removeItem('steppe-map-mode');
        localStorage.removeItem('generals-bots-map-priority');
      }
    } catch {}
    window.__steppeLastMode = 'bots';
    const eyebrow = panel.querySelector('.sm-eyebrow'); if (eyebrow) eyebrow.textContent = 'ОДИН ГРАВЕЦЬ ПРОТИ КОМП’ЮТЕРА';
    const h2 = panel.querySelector('h2'); if (h2) h2.textContent = 'Бій проти ботів';
    const statusEl = panel.querySelector('#lan-status'); if (statusEl) statusEl.textContent = 'Готуємо бій проти ботів…';
    const entry = panel.querySelector('#lan-entry'); if (entry) entry.hidden = true;
    const mapLabel = panel.querySelector('.lan-map > span'); if (mapLabel) mapLabel.textContent = 'МІНІКАРТА · ОБЕРИ МІСЦЕ';
    const startButton = panel.querySelector('[data-action="lan-start"]'); if (startButton) startButton.textContent = 'СТАРТ';
    panel.querySelectorAll('details').forEach(d => d.remove());
    const invite = panel.querySelector('.lan-invite'); if (invite) invite.hidden = true;
    const copyBtn = panel.querySelector('[data-action="lan-copy"]'); if (copyBtn) copyBtn.hidden = true;
    const soloNote = panel.querySelector('#lan-solo-note'); if (soloNote) soloNote.hidden = true;
    const readyBtn = panel.querySelector('[data-action="lan-ready"]'); if (readyBtn) readyBtn.hidden = true;
    const name = panel.querySelector('#lan-name'); if (name && !name.value.trim()) name.value = playerName() || 'Гравець';
    const host = panel.querySelector('#lan-host'); if (host) host.value = '127.0.0.1';
    const teamSel = panel.querySelector('#lan-team'); if (teamSel && (Number(teamSel.value) > 2 || !teamSel.value)) teamSel.value = '1';
    applyBotsLayout();
    try { updateLobbyMap(null); } catch {}
    connectLobby('create');
  }
  const MAP_CSS = `.sm-map-list{display:flex;flex-direction:column;gap:6px;margin:8px 0}
.sm-map-row{display:flex;gap:9px;align-items:center;background:rgba(255,255,255,.04);border:1px solid rgba(145,175,138,.25);border-radius:8px;padding:7px 9px;cursor:pointer;color:inherit;font:inherit;text-align:left;width:100%}
.sm-map-row:hover{background:rgba(255,255,255,.1)}
.sm-map-row.on{border-color:#e2b559;box-shadow:0 0 0 1px rgba(226,181,89,.4) inset}
.sm-map-row img{width:42px;height:42px;border-radius:5px;object-fit:cover;background:#74805f;flex:0 0 auto}
.sm-map-row .txt{flex:1 1 auto;min-width:0}
.sm-map-row b{display:block;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sm-map-row em{font-style:normal;font-size:10.5px;opacity:.72}
.sm-map-row .dot{width:15px;height:15px;border-radius:50%;border:2px solid rgba(255,255,255,.35);flex:0 0 auto}
.sm-map-row.on .dot{background:#e8b23a;border-color:#e8b23a;box-shadow:0 0 8px rgba(232,178,58,.6)}`;
  function injectMapCss() {
    if (document.getElementById('sm-map-css')) return;
    const st = document.createElement('style');
    st.id = 'sm-map-css';
    st.textContent = MAP_CSS;
    document.head.appendChild(st);
  }
  function renderMapChoice() {
    const list = panel.querySelector('#map-choice-list');
    if (!list) return;
    injectMapCss();
    const ed = window.SteppeMapEditor;
    list.replaceChildren();
    if (!ed) { list.innerHTML = '<p class="sm-note">Редактор карт недоступний.</p>'; return; }
    let maps = [];
    try { maps = ed.list() || []; } catch { maps = []; }
    const activeId = (maps.find(m => m.active) || {}).id || null;
    let inGameId = null;
    try { inGameId = ed.appliedId ? ed.appliedId() : null; } catch { inGameId = null; }
    const makeRow = (id, name, meta, active, thumb) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sm-map-row' + (active ? ' on' : '');
      b.dataset.mapChoice = id || '';
      b.title = active ? 'Обрана карта' : 'Обрати цю карту';
      if (thumb) { const img = document.createElement('img'); img.src = thumb; img.alt = ''; b.appendChild(img); }
      const txt = document.createElement('div'); txt.className = 'txt';
      const t = document.createElement('b'); t.textContent = name;
      const em = document.createElement('em');
      em.textContent = meta + (inGameId !== null && (id || '') === inGameId ? ' · у грі' : '');
      txt.appendChild(t); txt.appendChild(em); b.appendChild(txt);
      const dot = document.createElement('span'); dot.className = 'dot'; b.appendChild(dot);
      list.appendChild(b);
    };
    makeRow('', 'Стандартна карта', 'без змін · 3 бази', !activeId, '');
    for (const m of maps) makeRow(m.id, m.name, `${(m.doc && m.doc.players) || m.players || 2} гравці`, m.id === activeId, m.thumb || '');
    if (!maps.length) {
      const p = document.createElement('p');
      p.className = 'sm-note';
      p.textContent = 'Своїх карт ще немає — натисни «СТВОРИТИ / РЕДАГУВАТИ КАРТУ».';
      list.appendChild(p);
    }
  }
  function inLobbyRoom() {
    const el = document.getElementById('lan-room-screen');
    return !!(el && !el.hidden);
  }
  function chooseMap(id, askReload) {
    const ed = window.SteppeMapEditor;
    if (!ed) return;
    let before = null;
    try { before = ed.active(); } catch {}
    const ok = id ? (ed.setActive ? ed.setActive(id) : false) : (ed.clear ? true : false);
    let after = null;
    try { after = ed.active(); } catch {}
    refreshMapStatus();
    const statusEl = panel.querySelector('#map-editor-status');
    if (!ok) { if (statusEl) statusEl.textContent = '⚠ Сховище браузера недоступне — карту не обрано.'; return; }
    const changed = ((before && before.hash) || 'default') !== ((after && after.hash) || 'default');
    // Навіть якщо карта вже позначена активною, вона могла ще не потрапити в
    // запущений рушій (наприклад, її щойно зберегли в редакторі). Нижче
    // ensureApplied порівнює її з фактичною картою бою та перезапускає за потреби.
    if (changed) { try { window.dispatchEvent(new CustomEvent('steppe-map-changed')); } catch {} }
    // у кімнаті застосовуємо карту перезапуском — кімната відновиться за resume-токеном
    if (inLobbyRoom()) {
      if (vsBots) {
        try {
          if (ed.NET_KEY && localStorage.getItem(ed.NET_KEY)) ed.clearNet();
          sessionStorage.removeItem('steppe-map-restart-at');
        } catch {}
      }
      const currentHash = (window.__steppeMapInfo && window.__steppeMapInfo.hash) || 'default';
      const targetHash = (after && after.hash) || 'default';
      if (!changed && currentHash === targetHash) return;
      if (vsBots) prepareBotsMapReload();
      else {
        try {
          sessionStorage.setItem('steppe-map-sync', '1');
          sessionStorage.setItem('steppe-map-mode', lobbyMode === 'internet' ? 'internet' : 'online');
        } catch {}
      }
      if (statusEl) statusEl.textContent = `Обрано «${after ? after.name : 'стандартна'}». Перезапускаємо гру — кімната відновиться автоматично…`;
      setTimeout(() => { try { location.reload(); } catch {} }, 1200);
      return;
    }
    if (ed.ensureApplied) {
      const res = ed.ensureApplied(after ? after.doc : null);
      if (res === 'loop' && statusEl) statusEl.textContent = '⚠ Не вдалося застосувати карту (сховище браузера). Перезапусти гру вручну.';
    }
  }
  function openLobbyMapPicker() {
    const ed = window.SteppeMapEditor;
    if (!ed || !ed.openPicker) return;
    const statusEl = panel.querySelector('#lan-status');
    const isHost = !lastRoom || lastRoom.host === myPlayerId;
    if (vsBots || isHost) {
      ed.openPicker({ title: vsBots ? 'КАРТА ДЛЯ БОЮ З БОТАМИ' : 'КАРТА КІМНАТИ', onChange: refreshMapStatus, onPick: (id) => chooseMap(id, true) });
    } else if (statusEl) {
      const m = lastRoom && lastRoom.map;
      statusEl.textContent = 'Карту задає власник кімнати: ' + (m && m.name ? m.name : 'Три рубежі (стандартна)') + '. Вона завантажиться, коли натиснеш «ГОТОВИЙ».';
    }
  }
  /* ---------- карта кімнати: власник роздає, гості отримують ---------- */
  function activeMapMetaPayload() {
    try {
      const ed = window.SteppeMapEditor;
      const a = ed && ed.active && ed.active();
      if (!a) return null;
      return { name: String(a.name || 'Карта').slice(0, 40), players: a.players || 2, size: a.size || 0, hash: a.hash || '', thumb: typeof a.thumb === 'string' ? a.thumb.slice(0, 88000) : '', spawns: Array.isArray(a.doc && a.doc.spawns) ? a.doc.spawns.slice(0, 3).map(p => ({ x: p.x, z: p.z })) : [] };
    } catch { return null; }
  }
  function sendHostMapMeta(socket) {
    if (!socket || socket.readyState !== 1) return;
    try { socket.send(JSON.stringify({ type: 'configure', mapMeta: activeMapMetaPayload() })); } catch {}
  }
  function mapPreviewSites(meta) {
    const size = Math.max(1, Number(meta && meta.size) || 160 * Math.sqrt(14));
    const radius = 147 * Math.sqrt(2) * size / (160 * Math.sqrt(14));
    const sites = [{ x: 0, z: -radius }, { x: radius * Math.sqrt(3) / 2, z: radius / 2 }, { x: -radius * Math.sqrt(3) / 2, z: radius / 2 }];
    const custom = meta && Array.isArray(meta.spawns) ? meta.spawns.slice(0, 3) : [];
    custom.forEach((point, index) => { if (Number.isFinite(point.x) && Number.isFinite(point.z)) sites[index] = point; });
    return sites.map((site, index) => ({
      position: index + 1,
      left: `${Math.max(9, Math.min(91, (site.x / size + .5) * 100))}%`,
      top: `${Math.max(9, Math.min(91, (site.z / size + .5) * 100))}%`,
    }));
  }
  function updateLobbyMap(map) {
    let meta = map && map.name ? map : null;
    const iHost = vsBots || !!(lastRoom && lastRoom.host === myPlayerId);
    if (iHost) { try { meta = activeMapMetaPayload() || meta; } catch {} }
    const label = meta && meta.name ? String(meta.name) : 'Три рубежі (стандартна)';
    const nameEl = panel.querySelector('#lan-map-name');
    if (nameEl) nameEl.textContent = 'КАРТА · ' + label.toUpperCase();
    const previewName = panel.querySelector('#lan-map-preview-name');
    if (previewName) previewName.textContent = label + ' ▾';
    const thumbEl = panel.querySelector('#lan-map-thumb');
    const board = panel.querySelector('.lan-map-board');
    const hasThumb = meta && typeof meta.thumb === 'string' && meta.thumb.startsWith('data:image');
    if (thumbEl) {
      if (hasThumb) { thumbEl.src = meta.thumb; thumbEl.hidden = !!board; }
      else { thumbEl.hidden = true; thumbEl.removeAttribute('src'); }
    }
    if (!board) return;
    board.style.backgroundImage = hasThumb ? `url("${meta.thumb}")` : '';
    board.style.backgroundSize = hasThumb ? 'cover' : '';
    const customSpawns = meta && Array.isArray(meta.spawns) ? meta.spawns : [];
    if (!customSpawns.length) {
      board.querySelectorAll('[data-position]').forEach(button => { button.style.left = ''; button.style.top = ''; });
      return;
    }
    const sites = mapPreviewSites(meta);
    board.querySelectorAll('[data-position]').forEach(button => {
      const site = sites[Number(button.dataset.position) - 1];
      if (!site) return;
      button.style.left = site.left;
      button.style.top = site.top;
    });
  }
  function handleHostMapRequest(message) {
    if (!lobbySocket || lobbySocket.readyState !== 1) return;
    const a = activeMapMetaPayload();
    if (!a) return;
    let doc = null;
    try { const ed = window.SteppeMapEditor; const act = ed && ed.active && ed.active(); doc = act ? act.doc : null; } catch { doc = null; }
    if (!doc) return;
    try { lobbySocket.send(JSON.stringify({ type: 'map_data', to: message.from, map: { name: a.name, hash: a.hash, doc } })); } catch {}
  }
  function handleMapData(message) {
    const ed = window.SteppeMapEditor;
    const map = message && message.map;
    const statusEl = panel.querySelector('#lan-status');
    if (!ed || !map || !map.doc) return;
    let cur = null;
    try { cur = ed.active && ed.active(); } catch {}
    if (cur && cur.hash === map.hash) { if (statusEl) statusEl.textContent = 'Карта власника збігається з вашою — завантаження не потрібне.'; return; }
    if (ed.useNetMap(map.doc, map.name)) {
      try { localStorage.setItem('generals-network-map-priority', '1'); } catch {}
      try { sessionStorage.setItem('steppe-map-sync', '1'); } catch {}
      if (statusEl) statusEl.textContent = 'Карту власника «' + (map.name || 'Карта') + '» завантажено. Перезавантажуємо гру, щоб застосувати…';
      setTimeout(() => { try { location.reload(); } catch {} }, 1400);
    } else if (statusEl) statusEl.textContent = 'Не вдалося зберегти карту власника.';
  }
  function connectLobby(action) {
    const saved = action === 'resume' ? savedLobby() : null;
    const status=panel.querySelector('#lan-status'), host=panel.querySelector('#lan-host').value.trim(), name=panel.querySelector('#lan-name').value.trim(), code=panel.querySelector('#lan-code').value.replace(/\s+/g,'').toUpperCase(); if(action!=='resume') rememberHost(host); if(name) setPlayerName(name);
    const password=action === 'resume' ? '' : panel.querySelector(action === 'create' ? '#lan-create-password' : '#lan-join-password').value;
    if (action === 'resume' && (!saved || saved.mode!==lobbyMode)) {status.textContent='Немає збереженого місця у кімнаті.';return;}
    if (action !== 'resume') {
      if (!name) { status.textContent='Вкажи своє ім’я у полі «Твоє ім’я».'; const nameInput=panel.querySelector('#lan-name'); if(nameInput) nameInput.focus(); return; }
      if (action === 'join' && !/^[A-Z0-9]{4,8}$/.test(code)) { status.textContent='Код кімнати — 5 символів (3 літери + 2 цифри), наприклад KOT47. Подивіться код у власника кімнати у полі «КОД».'; const codeInput=panel.querySelector('#lan-code'); if(codeInput) codeInput.focus(); return; }
      if (action === 'join' && !host) { status.textContent='Вкажи IP комп’ютера-власника (наприклад 192.168.0.109).'; const hostInput=panel.querySelector('#lan-host'); if(hostInput) hostInput.focus(); return; }
    }
    let url;
    if(action === 'resume') {
      url=saved.url;
      if(lobbyMode === 'online' && host && /^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(host)) {
        const candidate='ws://'+host+(host.includes(':')?'':':8080')+'/lobby';
        if(candidate!==saved.url) url=candidate;
      }
    }
    else if(lobbyMode === 'internet') {
      try { const parsed=new URL(host); if(parsed.protocol!=='wss:' || parsed.username || parsed.password || (parsed.pathname!=='/' && parsed.pathname!=='/lobby') || parsed.search || parsed.hash) throw new Error(); url=parsed.origin+'/lobby'; }
      catch {status.textContent='Вкажи адресу захищеного сервера, наприклад wss://example.com';return;}
    } else {
      const address=action === 'create' ? '127.0.0.1' : host;
      if(!/^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(address)){status.textContent='Вкажи IP сервера.';return;}
      const isLoopback=/^(127\.0\.0\.1|localhost)$/.test(address);
      const pageRemote=typeof location!=='undefined'&&!!location.hostname&&!/^(127\.0\.0\.1|localhost)$/.test(location.hostname);
      if(isLoopback&&pageRemote&&/^\d+-/.test(location.hostname)){
        // Live preview: the game page is served from a remote preview host while
        // the LAN lobby runs beside it in the sandbox. Reach the lobby through
        // the same preview host naming (port prefix names the sandbox port).
        const scheme=location.protocol==='https:'?'wss':'ws';
        url=scheme+'://'+location.hostname.replace(/^\d+/,'8080')+'/lobby';
      } else {
        if(location.protocol==='https:'){status.textContent='Відкрий гру локально: HTTPS блокує незахищений LAN-сервер.';return;}
        url='ws://'+address+(address.includes(':')?'':':8080')+'/lobby';
      }
    }
    const keepDeadline=lobbyRetryDeadline, keepAttempts=lobbyRetryAttempts;
    closeLobby(); if(action==='resume'&&keepDeadline){ lobbyRetryDeadline=keepDeadline; lobbyRetryAttempts=keepAttempts; }
    status.textContent='Підключення до кімнати…';
    let socket;try{socket=new WebSocket(url)}catch{status.textContent='Невірна адреса сервера.';if(action==='resume')scheduleLobbyReconnect();return;}
    lobbySocket=socket; socket.__netUrl=url;
    if(lobbyAttemptTimer) clearTimeout(lobbyAttemptTimer);
    lobbyAttemptTimer=setTimeout(()=>{ if(lobbySocket===socket && socket.readyState===WebSocket.CONNECTING){ try{socket.close()}catch{} } },6000);
    socket.addEventListener('open',()=>socket.send(JSON.stringify(action==='resume'?{type:'resume',code:saved.code,token:saved.token}:{type:action,name,password,...(action==='join'?{code}:{})})));
    socket.addEventListener('message', event => {
      if (lobbySocket !== socket) return;
      let message; try { message = JSON.parse(event.data); } catch { return; }
      if (message.type === 'error') { status.textContent = message.message || 'Помилка кімнати.'; const reasonEl=panel.querySelector('#lan-start-reason'); if(reasonEl&&!panel.querySelector('#lan-room-screen').hidden) reasonEl.textContent=message.message||''; if(action==='resume' && ['RESUME_NOT_FOUND','RESUME_EXPIRED'].includes(message.code)){forgetLobby();stopLobbyAutoReconnect();panel.querySelector('[data-action="lobby-resume"]').hidden=true;try{socket.close()}catch{};return;} if(action==='resume'){try{socket.close()}catch{};return;} if(message.code === 'PASSWORD_REQUIRED'){panel.querySelector('#lan-join-password-field').hidden=false;panel.querySelector('#lan-join-password').focus();} return; }
      if (message.type === 'joined') { stopLobbyAutoReconnect(); socket.__inRoom=true; myPlayerId=message.id; if (action === 'resume') { const rs=savedLobby(); if (rs && rs.bots) { vsBots=true; lobbyMode='online'; panel.classList.add('bots-panel'); } } if (message.host === myPlayerId) { try { sendHostMapMeta(socket); } catch {} } if (window.__steppeMapSyncReady) { window.__steppeMapSyncReady = false; try { socket.send(JSON.stringify({ type: 'configure', ready: true })); } catch {} } if(action!=='resume') myReadyIntent=false; if(message.match){pendingMatch=message.match;pendingSocket=socket;} panel.querySelector('#lan-code').value = message.code; panel.querySelector('#lan-entry').hidden=true; panel.querySelector('#lan-room-screen').hidden=false; panel.scrollTop=0; panel.querySelector('#lan-display-code').textContent=message.code; saveLobby({url,mode:lobbyMode,code:message.code,token:message.resumeToken,bots:vsBots});const passwordText=message.resumed && message.passwordProtected ? 'встановлено (не збережено)' : (password || 'немає');panel.querySelector('#lan-display-password').textContent=passwordText; const addresses=lobbyMode==='internet'?[url.replace(/\/lobby$/,'')]:(message.addresses?.length ? message.addresses : [new URL(url).port==='8080' ? new URL(url).hostname : new URL(url).host]);roomAddresses=addresses.join(', ');panel.querySelector('#lan-addresses').textContent=roomAddresses || 'Не визначено';roomInvite=(lobbyMode==='internet'?'Сервер: ':'IP: ')+(roomAddresses || 'уточніть IP сервера')+'\nКод: '+message.code+'\nПароль: '+passwordText; status.textContent = ''; panel.querySelector('[data-action="lan-leave"]').hidden = false; if (vsBots) { const invite=panel.querySelector('.lan-invite'); if(invite) invite.hidden=true; const copyBtn=panel.querySelector('[data-action="lan-copy"]'); if(copyBtn) copyBtn.hidden=true; const st=panel.querySelector('#lan-status'); if(st) st.textContent='Готово. Бота додано — обери складність і місце, потім натисни «СТАРТ». Кожен бот матиме власну базу; можна додати ще ботів («ДОДАТИ БОТА +»).'; if(action!=='resume' && !(lastRoom && Array.isArray(lastRoom.bots) && lastRoom.bots.length) && lobbySocket?.readyState===WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'bot_add'})); } if (vsBots) applyBotsLayout(); }
      if (message.type === 'map_data') { handleMapData(message); return; }
      if (message.type === 'map_req') { handleHostMapRequest(message); return; }
      if (message.type === 'room') { lastRoom=message; try { updateLobbyMap(message.map); } catch {} const room=panel.querySelector('#lan-room'), list=panel.querySelector('#lan-players'), solo=panel.querySelector('[data-action="lan-solo-test"]'), note=panel.querySelector('#lan-solo-note'); if(vsBots){solo.hidden=true;note.hidden=true;} room.hidden=false;room.textContent='Людей: '+message.players.length+' · Ботів: '+message.bots.length+' / 6';solo.hidden=message.players.length!==1;solo.disabled=!ready;note.hidden=message.players.length!==1;if(message.players.length===1)note.textContent='Немає інших гравців: нехай другий гравець у меню «LAN» введе IP '+(roomAddresses||'власника')+', код '+message.code+' і натисне «ПРИЄДНАТИСЬ». Кнопка «ТЕСТ» — одиночний бій проти комп’ютера.';list.replaceChildren();message.players.forEach(p=>{const li=document.createElement('li');li.textContent=p.name+(p.id===message.host?' · власник':'')+(!p.connected?' · від’єднався':'')+(p.ready?' · готовий':' · не готовий')+' · команда '+p.team+' · '+(p.position?'місце '+p.position:'місце не вибрано')+' · Україна';list.append(li)});const me=message.players.find(p=>p.id===myPlayerId);if(me){myReady=me.ready;if(myReadyIntent&&!me.ready&&!message.match&&lobbySocket?.readyState===WebSocket.OPEN){myReady=false;lobbySocket.send(JSON.stringify({type:'configure',ready:true}));}panel.querySelector('[data-action="lan-ready"]').textContent=me.ready?'СКАСУВАТИ ГОТОВНІСТЬ':'ГОТОВИЙ';for(const o of panel.querySelectorAll('[data-color]')){o.disabled=message.players.concat(message.bots).some(p=>p.id!==me.id&&p.color===o.dataset.color);o.classList.toggle('selected',o.dataset.color===me.color);o.setAttribute('aria-pressed',o.dataset.color===me.color?'true':'false');}panel.querySelector('[data-action="lan-bot-add"]').disabled=message.host!==myPlayerId||message.players.length+message.bots.length>=6||message.bots.length>=(Number.isInteger(message.maxBots)?message.maxBots:MAP_MAX_BOTS);const startBtn=panel.querySelector('[data-action="lan-start"]');if(startBtn){const hostId=message.host;const hostTeam=(message.players.find(p=>p.id===hostId)||{}).team;const teams=new Set(message.players.concat(message.bots).map(p=>p.team));const allReady=message.players.length>=1&&message.players.every(p=>p.ready&&p.connected);const sharedArmy=[...teams].some(t=>message.players.filter(p=>p.team===t).length>1);const totalBases=message.players.length+message.bots.length;const reason=message.match?'Матч уже триває':hostId!==myPlayerId?'Запускає лише власник кімнати':(totalBases<2)?'Потрібен супротивник — другий гравець або бот':!allReady?'Усі гравці мають бути підключені й готові':sharedArmy?'Двоє в одній команді керували б однією армією — оберіть різні команди':teams.size<2?'Потрібен супротивник — призначте хоча б один підрозділ іншій команді (наприклад 2 або 3)':teams.size>3?'Карта «Три рубежі» має 3 місця — не більше 3 різних команд (кожен за себе)':totalBases>3?'На карті 3 місця — не більше 3 армій (у кожного бота власна база)':'Почати LAN-бій';startBtn.disabled=reason!=='Почати LAN-бій';startBtn.title=vsBots?'Почати бій проти ботів':reason;startBtn.textContent=reason==='Почати LAN-бій'?(vsBots?'СТАРТ':(lobbyMode==='internet'?'ОНЛАЙН · СТАРТ':'LAN · СТАРТ')):(vsBots?'СТАРТ':(lobbyMode==='internet'?'ОНЛАЙН · НЕ ГОТОВО':'LAN · НЕ ГОТОВО'));const reasonEl=panel.querySelector('#lan-start-reason');if(reasonEl){reasonEl.textContent=reason==='Почати LAN-бій'?'':(hostId===myPlayerId?('Старт заблоковано: '+reason):(hostId!==myPlayerId&&message.players.length>=2&&allReady?'Усе готово — власник кімнати натискає «LAN · СТАРТ».':''));}}renderBots(message); if(vsBots) applyBotsLayout();
      if (vsBots && message.host===myPlayerId && !me.ready && lobbySocket?.readyState===WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'configure',ready:true}));panel.querySelector('#lan-team').value=String(me.team);panel.querySelector('#lan-army').value=me.army;for(const btn of panel.querySelectorAll('[data-position]')){const number=Number(btn.dataset.position),owner=message.players.concat(message.bots).find(p=>p.position===number);btn.style.backgroundColor=owner ? colorValues[owner.color] : 'transparent';btn.style.color=owner ? '#fff' : ''; const ownerIsBot=Boolean(owner&&message.bots.some(b=>b.id===owner.id));btn.disabled=Boolean(owner&&owner.id!==myPlayerId&&!ownerIsBot);btn.classList.toggle('selected',me.position===number);const label=owner ? ((message.bots.some(b=>b.id===owner.id)?'AI':owner.name)+' · команда '+owner.team+(ownerIsBot?' · натисни — бот поступиться місцем':'')) : 'Вибрати місце '+number;btn.replaceChildren();if(owner){const nameTag=document.createElement('span');nameTag.className='lan-map-name';nameTag.textContent=message.bots.some(b=>b.id===owner.id)?'AI':owner.name;btn.append(nameTag)}const teamTag=document.createElement('span');teamTag.className='lan-map-team';teamTag.textContent=String(owner?owner.team:number);btn.append(teamTag);btn.title=owner?label:'Вибрати місце '+number;btn.setAttribute('aria-label',owner?label:'Вибрати місце '+number);}} }
      if (message.type === 'match_start' && message.match) { const match=message.match, me=match.participants.find(p=>p.id===myPlayerId)||{id:myPlayerId,side:match.host===myPlayerId?0:1}, saved=savedLobby(), socket=lobbySocket; if(!socket) return; lobbySocket=null; pendingMatch=null; pendingSocket=null; launchNetworkMatch({match,side:me.side,isHost:match.host===myPlayerId,code:saved?.code||message.code,token:saved?.token,url:saved?.url||socket.__netUrl||null,socket,resumed:false}); return; }
      if (message.type === 'match_resumed') { const match=pendingMatch, socket=pendingSocket||lobbySocket; if(!match||!socket) return; const me=match.participants.find(p=>p.id===myPlayerId)||{id:myPlayerId,side:message.side??(match.host===myPlayerId?0:1)}, saved=savedLobby(); lobbySocket=null; pendingMatch=null; pendingSocket=null; launchNetworkMatch({match,side:message.side??me.side,isHost:match.host===myPlayerId,code:saved?.code,token:saved?.token,url:saved?.url||socket.__netUrl||null,socket,resumed:true,lastView:message.lastView||null,lastViewSeq:message.lastViewSeq||0,checkpoint:message.checkpoint||null}); return; }
      if (message.type === 'match_aborted') { status.textContent=message.reason==='HOST_TIMEOUT'?'Власник гри не повернувся вчасно. Бій завершено.':'Власник гри вийшов із бою. Бій завершено.'; return; }
      if (message.type === 'left') { forgetLobby(); vsBots=false;panel.querySelector('[data-action="lobby-resume"]').hidden=true;status.textContent='Ти вийшов із кімнати.'; panel.querySelector('#lan-entry').hidden=false;panel.querySelector('#lan-room-screen').hidden=true;roomInvite=''; panel.querySelector('#lan-room').hidden=true;panel.querySelector('[data-action="lan-solo-test"]').hidden=true;panel.querySelector('#lan-solo-note').hidden=true;panel.querySelector('#lan-players').replaceChildren();panel.querySelector('[data-action="lan-leave"]').hidden=true;closeLobby(); }
    });
    socket.addEventListener('error', () => { if(lobbySocket===socket&&action!=='resume'){status.textContent=(action==='create'&&vsBots)?'Не вдалося запустити бій із ботами: локальне лобі (LAN-сервер) не запущено. Запустіть Start-LAN-Lobby.bat або відкрийте гру через Play-Windows.bat і натисніть «Бій проти ботів» знову.':(action==='create'?'LAN-сервер не запущено на цьому ПК. Запустіть Start-LAN-Lobby.bat, дочекайтеся рядка «LAN lobby … on 0.0.0.0:8080» і натисніть «СТВОРИТИ» ще раз.':'Не вдалося підключитися. Перевір IP власника, чи запущено в нього Start-LAN-Lobby.bat, чи дозволено Node.js у брандмауері (порт 8080).');} });
    socket.addEventListener('close', () => { if(lobbySocket===socket){ if(lobbyAttemptTimer){clearTimeout(lobbyAttemptTimer);lobbyAttemptTimer=null;} lobbySocket=null;if(vsBots){status.textContent='Не вдалося з’єднатися з лобі ботів. Запустіть Start-LAN-Lobby.bat (або відкрийте гру через Play-Windows.bat) і натисніть «Бій проти ботів» знову.';panel.querySelector('#lan-room-screen').hidden=true;if(socket.__inRoom || action==='resume') scheduleLobbyReconnect();return;}status.textContent=action==='resume'?'Не вдалося перепідключитися. Перевір, чи працює LAN-сервер і чи той самий IP.':'З’єднання втрачено. Можна повернутися до кімнати протягом 2 хвилин.';panel.querySelector('[data-action="lobby-resume"]').hidden=!savedLobby();panel.querySelector('#lan-entry').hidden=false;panel.querySelector('#lan-room-screen').hidden=true;roomInvite='';panel.querySelector('#lan-room').hidden=true;panel.querySelector('[data-action="lan-solo-test"]').hidden=true;panel.querySelector('#lan-solo-note').hidden=true;panel.querySelector('#lan-players').replaceChildren();panel.querySelector('[data-action="lan-leave"]').hidden=true;if(socket.__inRoom || action==='resume') scheduleLobbyReconnect();} });
  }
  // The compiled game ignores `steppe-start` until it has finished loading
  // (steppe-ready). If the host presses LAN · СТАРТ before that, remember the
  // launch and fire it the moment the engine is ready instead of dropping it.
  function launchNetworkMatch(launch) {
    window.__steppeLastMode = vsBots ? 'bots' : (lobbyMode === 'internet' ? 'internet' : 'lan');
    window.__steppePlayerName = playerName() || window.__steppePlayerName || '';
    window.__steppeMatchLaunch = launch;
    if (ready) {
      pendingStart = null;
      root.hidden = true;
      window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } }));
      return;
    }
    pendingStart = launch;
    const reasonEl = panel.querySelector('#lan-start-reason') || panel.querySelector('#lan-status');
    const startedWaiting = Date.now();
    const showLoadingStatus = () => {
      if (pendingStart !== launch || !reasonEl || !reasonEl.isConnected) return;
      const error = window.__steppeInitError;
      const progress = document.querySelector('#loading-text')?.textContent?.trim();
      if (error) reasonEl.textContent = 'Помилка запуску гри: ' + error;
      else if (Date.now() - startedWaiting > 30000) reasonEl.textContent = 'Гра завантажується довше 30 секунд. ' + (progress || 'Немає повідомлення про стан.') + ' Якщо нічого не змінюється, надішліть цей текст.';
      else reasonEl.textContent = 'Гра ще завантажується' + (progress ? ': ' + progress : '…') + ' Бій почнеться автоматично.';
      setTimeout(showLoadingStatus, 1000);
    };
    showLoadingStatus();
  }
  const colorValues={blue:'#2574cc',red:'#bc3939',green:'#3c9752',yellow:'#b99520',purple:'#884eb2',orange:'#cd6c26'};
  const colorNames={blue:'Синій',red:'Червоний',green:'Зелений',yellow:'Жовтий',purple:'Фіолетовий',orange:'Помаранчевий'};
  function renderBots(message) {
    const container=panel.querySelector('#lan-bots'), closed=new Set([...container.querySelectorAll('details:not([open])')].map(el=>el.dataset.bot));container.replaceChildren();const isHost=message.host===myPlayerId, all=message.players.concat(message.bots);
    for(const bot of message.bots){
      const box=document.createElement(isHost?'details':'div');box.className='lan-bot';box.dataset.bot=bot.id;if(isHost)box.open=!closed.has(bot.id);
      const title=document.createElement(isHost?'summary':'div');title.className='lan-bot-summary';
      const text=document.createElement('span');text.textContent='AI · команда '+bot.team+' · місце '+(bot.position || '—')+' · '+((d=>(typeof d==='number'||/^[1-5]$/.test(d))?['','★ Легкий','★★ Тренований','★★★ Середній','★★★★ Досвідчений','★★★★★ Складний','★★★★★★ СТРАТЕГ'][Number(d)]:({easy:'★ Легкий',normal:'★★★ Середній',hard:'★★★★★ Складний'}[d] || '—'))(bot.difficulty));
      const dot=document.createElement('span');dot.className='lan-bot-color-dot';dot.style.backgroundColor=colorValues[bot.color] || '#777';dot.title=colorNames[bot.color] || 'Колір';dot.setAttribute('aria-label',dot.title);title.append(text,dot);box.append(title);
      if(!isHost){container.append(box);continue;}
      const fields=[['position','Місце',[['','Не вибрано'],['1','1'],['2','2'],['3','3']]],['team','Команда',[1,2,3,4,5,6].map(n=>[String(n),String(n)])],['army','Армія',[['ukraine','Україна']]],['difficulty','Складність',[['1','★ Легкий'],['2','★★ Тренований'],['3','★★★ Середній'],['4','★★★★ Досвідчений'],['5','★★★★★ Складний'],['6','★★★★★★ СТРАТЕГ']]]];
      for(const [key,label,options] of fields){const row=document.createElement('label');row.className='lan-preview-row';const span=document.createElement('span');span.textContent=label;const select=document.createElement('select');select.dataset.botId=bot.id;select.dataset.botField=key;for(const [v,text] of options){const opt=document.createElement('option');opt.value=v;opt.textContent=text;if(key==='position'&&v&&all.some(p=>p.id!==bot.id&&p.position===Number(v)))opt.disabled=true;select.append(opt)}select.value=bot[key] == null ? '' : String(bot[key]);row.append(span,select);box.append(row)}
      const colorRow=document.createElement('div');colorRow.className='lan-preview-row lan-color-row';const colorLabel=document.createElement('span');colorLabel.textContent='Колір';const palette=document.createElement('div');palette.className='lan-bot-colors';palette.setAttribute('role','group');palette.setAttribute('aria-label','Колір бота');
      for(const [color,name] of Object.entries(colorNames)){const swatch=document.createElement('button');swatch.type='button';swatch.dataset.botColor=color;swatch.dataset.botId=bot.id;swatch.title=name;swatch.setAttribute('aria-label',name);swatch.setAttribute('aria-pressed',color===bot.color?'true':'false');swatch.style.backgroundColor=colorValues[color];swatch.disabled=all.some(p=>p.id!==bot.id&&p.color===color);swatch.classList.toggle('selected',color===bot.color);palette.append(swatch)}colorRow.append(colorLabel,palette);box.append(colorRow);
      const remove=document.createElement('button');remove.type='button';remove.dataset.botRemove=bot.id;remove.textContent='ПРИБРАТИ БОТА';box.append(remove);container.append(box);
    }
  }

  function quitGame() {
    if (!window.confirm('Вийти з гри?')) return;
    closeLobby();
    window.close();
    setTimeout(() => { if (!window.closed) alert('Браузер не дозволяє закрити цю вкладку автоматично. Закрий її кнопкою X або Ctrl + W.'); }, 200);
  }
  document.getElementById('btn-quit-game')?.addEventListener('click', quitGame);
  function updateReady() {
    const launch = panel.querySelector('[data-action="start"]');
    if (launch) {
      if (ready) { launch.disabled = false; launch.textContent = 'ПОЧАТИ БІЙ  →'; }
      else if (window.__steppeInitError) { launch.disabled = true; launch.textContent = 'ПОМИЛКА ІНІЦІАЛІЗАЦІЇ'; launch.title = window.__steppeInitError; }
      else { launch.disabled = true; launch.textContent = 'ПІДГОТОВКА ГРИ…'; }
    }
    const solo = panel.querySelector('[data-action="lan-solo-test"]'); if (solo) solo.disabled = !ready; const review=panel.querySelector('.lan-map-review'); if (review) { review.disabled=!ready; review.textContent=ready?'ОГЛЯД КАРТИ':'ПІДГОТОВКА ГРИ…'; }
  }
  function mapStatusText() {
    const ed = window.SteppeMapEditor;
    let a = null, list = [];
    try { a = ed && ed.active && ed.active(); list = (ed && ed.list && ed.list()) || []; } catch {}
    const info = (typeof window !== 'undefined' && window.__steppeMapInfo) || null;
    const appliedHash = (info && info.hash) || 'default';
    const appliedName = (info && info.name) || 'стандартна';
    const chosenHash = a ? (a.hash || 'default') : 'default';
    const chosenName = a ? a.name : 'стандартна';
    const many = list.length ? ` · карт: ${list.length}` : '';
    if (chosenHash === appliedHash) return `${chosenName}${a ? ' · ' + a.players + ' гравці' : ''}${many} · у грі: ${appliedName}`;
    return `${chosenName}${a ? ' · ' + a.players + ' гравці' : ''}${many} · ⚠ у грі зараз: ${appliedName} — потрібен перезапуск`;
  }
  function refreshMapStatus() {
    const el = panel.querySelector('#map-editor-status');
    if (el) el.textContent = mapStatusText();
    try { renderMapChoice(); } catch {}
  }
  try {
    if (sessionStorage.getItem('steppe-map-sync') === '1') {
      sessionStorage.removeItem('steppe-map-sync');
      sessionStorage.removeItem('steppe-map-mode');
      window.__steppeAutoResumeMapSync = true;
      window.__steppeMapSyncReady = true;
    }
  } catch {}
  root.addEventListener('click', e => {
    const button = e.target.closest('button'); if (!button) return;
    if (button.dataset.page && !document.fullscreenElement && document.fullscreenEnabled && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>{});
    if (button.dataset.action === 'quit-game') { quitGame(); return; }
    if (button.dataset.mapChoice !== undefined) { chooseMap(button.dataset.mapChoice || null, true); return; }
    if (button.dataset.action === 'restart-for-map') { try { sessionStorage.removeItem('steppe-map-restart-at'); } catch {} try { location.reload(); } catch {} return; }
    if (button.id === 'lan-map-preview-name') { openLobbyMapPicker(); return; }
    if (button.dataset.action === 'open-map-editor') {
      const st = panel.querySelector('#map-editor-status');
      if (window.SteppeMapEditor) { window.SteppeMapEditor.open({ onChange: refreshMapStatus, onPlay: () => { refreshMapStatus(); try { show('bots'); } catch {} } }); refreshMapStatus(); }
      else if (st) st.textContent = 'редактор недоступний';
      return;
    }
    if (button.dataset.action === 'clear-map') {
      if (window.SteppeMapEditor) window.SteppeMapEditor.clear();
      refreshMapStatus();
      return;
    }

    if (button.dataset.page) show(button.dataset.page);
    if (button.dataset.action === 'back') { closeLobby(); vsBots=false; panel.hidden = true; root.querySelectorAll('[data-page]').forEach(b => b.classList.remove('active')); }
    if (button.dataset.action === 'lan-copy') {
      const text = roomInvite, output = panel.querySelector('#lan-copy-status'), success = 'Скопійовано.';
      const fallback = () => { const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();return ok; };
      if (!text) return;
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(()=>{output.textContent=success}).catch(()=>{output.textContent=fallback()?success:'Не вдалося скопіювати. Перепиши дані вручну.'});
      else output.textContent=fallback()?success:'Не вдалося скопіювати. Перепиши дані вручну.';
    }
    if (button.dataset.botColor && button.dataset.botId && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'bot_configure',id:button.dataset.botId,color:button.dataset.botColor}));
    if (button.dataset.color && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'configure',color:button.dataset.color}));
    if (button.dataset.action === 'lan-ready' && lobbySocket?.readyState === WebSocket.OPEN) { myReadyIntent = !myReady; lobbySocket.send(JSON.stringify({type:'configure',ready:!myReady})); } if (button.dataset.action === 'lan-ready' && lobbySocket?.readyState === WebSocket.OPEN && !myReady) { try { lobbySocket.send(JSON.stringify({ type: 'map_req' })); } catch {} }
    if (button.dataset.action === 'lan-bot-add' && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'bot_add'}));
    if (button.dataset.action === 'lan-map-review') startMapPreview();
    if (button.dataset.botRemove && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'bot_remove',id:button.dataset.botRemove}));
    if (button.dataset.position && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'configure',position:Number(button.dataset.position),displaceBot:true}));
    if (button.dataset.action === 'lobby-resume') connectLobby('resume');
    if (button.dataset.action === 'lan-create') connectLobby('create');
    if (button.dataset.action === 'lan-join') connectLobby('join');
    if (button.dataset.action === 'lan-start' && lobbySocket?.readyState === WebSocket.OPEN && (() => {
      let want = 'default', got = 'default', name = 'стандартна', doc = null, ed = null;
      try {
        ed = window.SteppeMapEditor;
        const a = ed && ed.active ? ed.active() : null;
        want = (a && a.hash) || 'default'; doc = a ? a.doc : null; name = a ? a.name : 'стандартна';
        if (vsBots) {
          // Ensure the engine sees the exact selected editor document before it
          // creates the match; stale room maps must never win over this map.
          if (ed && ed.clearNet) ed.clearNet();
          localStorage.removeItem('generals-network-map-priority');
          if (ed && ed.KEY) {
            if (doc) localStorage.setItem(ed.KEY, JSON.stringify(doc));
            else localStorage.removeItem(ed.KEY);
            if (name !== 'стандартна') localStorage.setItem('generals-custom-map-name', name);
            else localStorage.removeItem('generals-custom-map-name');
          }
          sessionStorage.setItem('steppe-map-mode', 'bots');
        }
        got = (window.__steppeMapInfo && window.__steppeMapInfo.hash) || 'default';
      } catch {}
      if (want === got) return true;
      try {
        if (vsBots) localStorage.setItem('generals-bots-map-priority', '1');
        sessionStorage.setItem('steppe-map-sync', '1');
        sessionStorage.setItem('steppe-map-mode', vsBots ? 'bots' : (lobbyMode === 'internet' ? 'internet' : 'online'));
        if (vsBots) sessionStorage.setItem('steppe-resume-bots-after-map-reload', '1');
      } catch {}
      const reasonEl = panel.querySelector('#lan-start-reason') || panel.querySelector('#lan-status');
      const res = ed && ed.ensureApplied ? ed.ensureApplied(doc) : 'loop';
      if (res === 'reloaded') { if (reasonEl) reasonEl.textContent = `Застосовуємо вибрану карту «${name}» — зараз повернемося до бою з ботами.`; return false; }
      if (reasonEl) reasonEl.textContent = `Не вдалося застосувати карту «${name}». Натисни «ПЕРЕЗАПУСТИТИ ГРУ» в Налаштуваннях і спробуй ще раз.`;
      return false;
    })()) { panel.querySelector('#lan-status').textContent='Запуск бою…'; const reasonEl=panel.querySelector('#lan-start-reason'); if(reasonEl) reasonEl.textContent='Запуск бою…'; lobbySocket.send(JSON.stringify({type:'start'})); }
    if (button.dataset.action === 'lan-leave' && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'leave'}));
    if (button.dataset.action === 'lan-solo-test' && ready && !button.hidden) { if (!window.confirm('Інших гравців у кімнаті немає. Запустити окремий локальний тест проти комп’ютера? Кімнату буде залишено.')) return; closeLobby(); window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } })); root.hidden = true; }
    if (button.dataset.action === 'start' && ready) { window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } })); root.hidden = true; }
    if (button.dataset.action === 'check-update') { const s=panel.querySelector('#update-status'); if(s) s.textContent='Перевірка…'; checkForUpdate(true); }
    if (button.dataset.action === 'update-now') { triggerUpdate(); }
    if (button.dataset.action === 'download-github') { downloadFromGithub(); }
    if (button.dataset.action === 'dismiss-update') { const b=root.querySelector('#update-banner'); if(b){ b.hidden=true; if(remoteManifest) b.dataset.dismissed=remoteManifest.version; } }
    if (button.dataset.action === 'toggle-changelog') { const box=panel.querySelector('#changelog'); if(!box) return; box.hidden=!box.hidden; if(!box.hidden) fillChangelog(box); }
  });
  root.addEventListener('change', e => { if (lobbySocket?.readyState === WebSocket.OPEN) { if(e.target.dataset.botId && e.target.dataset.botField){const key=e.target.dataset.botField,v=e.target.value;lobbySocket.send(JSON.stringify({type:'bot_configure',id:e.target.dataset.botId,[key]:key==='position'?(v?Number(v):null):(key==='team'||key==='difficulty')?Number(v):v}));} if(e.target.id === 'lan-team') lobbySocket.send(JSON.stringify({type:'configure',team:Number(e.target.value)})); if(e.target.id === 'lan-army') lobbySocket.send(JSON.stringify({type:'configure',army:e.target.value})); } if (e.target.dataset.setting === 'sound') sound = e.target.checked; if (e.target.dataset.setting === 'voices') voices = e.target.checked; if (e.target.dataset.setting === 'alert') alert = e.target.checked; if (e.target.dataset.setting === 'autoUpdate') setAutoUpdate(e.target.checked); });
  // Keep menu interaction from triggering game shortcuts or map input.
  ['keydown','keyup','pointerdown','pointerup','pointermove','wheel','contextmenu'].forEach(type => root.addEventListener(type, e => e.stopPropagation()));
  window.addEventListener('steppe-exit', () => {
    const goBack = () => {
      try {
        if (lastMenuPage === 'bots' || lastMenuPage === 'online' || lastMenuPage === 'internet') { show(lastMenuPage); return; }
      } catch { /* ignore */ }
      panel.hidden = true;
    };
    if (window.__steppePreviewMode) { window.__steppePreviewMode = false; root.hidden = false; goBack(); return; }
    closeLobby(); vsBots = false;
    root.querySelectorAll('[data-page]').forEach(b => b.classList.remove('active'));
    goBack();
  });
  window.addEventListener('steppe-ready', () => { ready = true; updateReady(); if (pendingStart) { const launch = pendingStart; launchNetworkMatch(launch); return; } const saved=savedLobby(); if(saved && !window.__steppeSkipResumePrompt && panel.hidden && !lobbySocket) show(saved.mode==='internet'?'internet':'online'); });
  if (window.__steppeReady) { ready = true; updateReady(); }
  try {
    if (sessionStorage.getItem('steppe-resume-bots-after-map-reload') === '1') {
      sessionStorage.removeItem('steppe-resume-bots-after-map-reload');
      setTimeout(() => { try { show('bots'); } catch {} }, 500);
    }
  } catch {}
  if (window.__steppeAutoResumeMapSync) setTimeout(() => { const b = panel.querySelector('[data-action="lobby-resume"]'); if (b && !b.hidden) { try { b.click(); } catch {} } }, 900);
  setTimeout(updateReady, 4000); // показати помилку ініціалізації гри, якщо вона була
  // Авто-перевірка оновлень при запуску (увімкнено за замовчуванням).
  if (autoUpdate) setTimeout(() => { try { checkForUpdate(false); } catch {} }, 1800);
  if (!playerName()) setTimeout(showNamePopup, 700);
  window.addEventListener('steppe-map-changed', () => {
    try { updateLobbyMap(null); } catch {}
    if (lobbySocket && lobbySocket.readyState === 1 && lastRoom && lastRoom.host === myPlayerId) sendHostMapMeta(lobbySocket);
  });
  window.addEventListener('steppe-start', () => {
    if (!lobbySocket) { try { window.SteppeMapEditor && window.SteppeMapEditor.clearNet && window.SteppeMapEditor.clearNet(); } catch {} }
    const p = document.getElementById('sm-name-popup');
    if (p && p.parentNode) p.parentNode.removeChild(p);
  });
})();
