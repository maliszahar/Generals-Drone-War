(() => {
  const root = document.getElementById('start-menu');
  let ready = false;
  root.innerHTML = `<div class="sm-shell"><header class="sm-brand"><span class="sm-mark">✦</span><span>GENERALS <small>DRONE WAR</small></span></header><main class="sm-main"><p class="sm-eyebrow">ТВОЯ СТРАТЕГІЯ · ТВОЯ ПЕРЕМОГА</p><h1>ПОЛЕ <em>БОЮ</em><br>ЧЕКАЄ</h1><p class="sm-intro">Командуй військом, розвивай базу та захищай свою землю.</p><nav class="sm-nav" aria-label="Режими гри"><button data-page="battle" class="sm-primary">⚔ &nbsp; БІЙ <span>›</span></button><button data-page="mission">◈ &nbsp; МІСІЯ <span>›</span></button><button data-page="online">⌁ &nbsp; ОНЛАЙН <span>›</span></button><button data-page="settings">⚙ &nbsp; НАЛАШТУВАННЯ <span>›</span></button></nav><p class="sm-foot">TACTICAL STRATEGY &nbsp; / &nbsp; УКРАЇНА</p></main><section class="sm-panel" hidden aria-live="polite"></section></div>`;
  const panel = root.querySelector('.sm-panel');
  let sound = true, voices = true, alert = true;
  let lobbySocket = null, roomInvite = "", roomAddresses = "";
  const templates = {
    battle: `<p class="sm-eyebrow">ЛОКАЛЬНИЙ БІЙ</p><h2>Налаштування бою</h2><p class="sm-description">Локальний бій проти комп’ютера на новій великій карті. Третє місце поки порожнє.</p><dl class="sm-details"><div><dt>Карта</dt><dd>Три рубежі · площа ×14</dd></div><div><dt>Гравці</dt><dd>2: ви та комп’ютер</dd></div><div><dt>Сторони</dt><dd>Україна проти Росії</dd></div><div><dt>Команди</dt><dd>Дві ворожі сторони</dd></div></dl><p class="sm-note">Вибір карти, кількості гравців, кольорів, команд і бій Україна проти України ще не реалізовані.</p><button class="sm-primary sm-launch" data-action="start" disabled>ПІДГОТОВКА ГРИ…</button>`,
    mission: `<p class="sm-eyebrow">КАМПАНІЯ</p><h2>Місії</h2><p class="sm-description">Сюжетні місії ще не реалізовані. Поки що можна зіграти локальний бій проти комп’ютера.</p>`,
    online: `<p class="sm-eyebrow">ЛОКАЛЬНА МЕРЕЖА · ЕКСПЕРИМЕНТ</p><h2>LAN-кімната</h2><div id="lan-entry"><p class="sm-description">З’єднайте до трьох комп’ютерів в одній мережі. Це поки тільки кімната: мережевий бій ще не працює.</p><label class="lan-field">IP комп’ютера-сервера <small>(тільки для приєднання)</small><input id="lan-host" type="text" placeholder="Наприклад, 192.168.1.10" autocomplete="off" spellcheck="false"></label><label class="lan-field">Твоє ім’я<input id="lan-name" type="text" maxlength="24" placeholder="Гравець" autocomplete="nickname"></label><label class="lan-field">Код кімнати<input id="lan-code" type="text" maxlength="8" placeholder="Для приєднання" autocomplete="off" spellcheck="false"></label><label class="lan-field">Пароль кімнати <small>(необов’язково при створенні)</small><input id="lan-create-password" type="password" maxlength="64" autocomplete="new-password"></label><label class="lan-field" id="lan-join-password-field" hidden>Пароль кімнати<input id="lan-join-password" type="password" maxlength="64" autocomplete="off"></label><div class="lan-actions"><button type="button" data-action="lan-create">СТВОРИТИ</button><button type="button" data-action="lan-join">ПРИЄДНАТИСЬ</button></div></div><p id="lan-status" class="sm-note" role="status">Запустіть LAN-лобі на одному ПК. Порт: 8080.</p><section id="lan-room-screen" class="lan-room-screen" hidden><h3>Налаштування кімнати</h3><div class="lan-invite"><div><small>КОД КІМНАТИ</small><strong id="lan-display-code"></strong></div><div><small>ПАРОЛЬ</small><strong id="lan-display-password"></strong></div><button type="button" data-action="lan-copy">СКОПІЮВАТИ</button></div><p id="lan-copy-status" class="sm-note" role="status"></p><p id="lan-addresses" class="sm-note" hidden></p><button type="button" class="lan-copy-ip" data-action="lan-copy-ip" hidden>СКОПІЮВАТИ IP</button><p id="lan-room" class="lan-room" hidden></p><ul id="lan-players" class="lan-players"></ul><p class="sm-note">Попередній вигляд налаштувань — кнопки поки не працюють.</p><div class="lan-settings-preview"><div class="lan-preview-row"><span>Карта</span><button type="button" disabled>Три рубежі ▾</button></div><div class="lan-preview-row"><span>Команда</span><button type="button" disabled>Номер команди ▾</button></div><div class="lan-preview-row"><span>Армія</span><button type="button" disabled>Вибрати армію ▾</button></div><div class="lan-preview-row"><span>Колір</span><button type="button" disabled>Вибрати колір ▾</button></div><div class="lan-preview-row"><span>Бот</span><button type="button" disabled>Додати бота +</button></div><div class="lan-preview-row"><span>Складність бота</span><button type="button" disabled>Вибрати ▾</button></div></div><p class="sm-note">Однаковий номер команди означатиме союзників. Кольори допоможуть розрізняти однакові армії.</p><button type="button" class="lan-exit" data-action="lan-leave" hidden>ВИЙТИ З КІМНАТИ</button><button class="sm-launch" type="button" disabled>МЕРЕЖЕВИЙ БІЙ ЩЕ НЕДОСТУПНИЙ</button><button class="sm-launch" type="button" data-action="lan-solo-test" hidden disabled>ОДИНОЧНИЙ ТЕСТ ПРОТИ БОТА</button><p id="lan-solo-note" class="sm-note" hidden>У кімнаті поки немає інших гравців. Тест запустить окремий локальний бій проти комп’ютера, не мережеву гру.</p><p class="sm-note">Синхронізацію бою, вибір команд, армій, кольорів і складності ботів ще не реалізовано.</p></section>`,
    settings: `<p class="sm-eyebrow">ПАРАМЕТРИ</p><h2>Налаштування</h2><label class="sm-switch"><span>Звук у бою<small>Можна змінити також під час гри</small></span><input type="checkbox" data-setting="sound"></label><label class="sm-switch"><span>Голоси підрозділів</span><input type="checkbox" data-setting="voices"></label><label class="sm-switch"><span>Тривога про атаку<small>Працює навіть коли решту звуків вимкнено</small></span><input type="checkbox" data-setting="alert"></label><p class="sm-note">Окремі налаштування інших звуків поки недоступні.</p>`
  };
  function show(page) {
    closeLobby();
    panel.hidden = false;
    panel.innerHTML = `<button class="sm-back" data-action="back">← НАЗАД</button>` + templates[page];
    root.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
    const input = panel.querySelector('[data-setting="sound"]');
    if (input) input.checked = sound;
    const voiceInput = panel.querySelector('[data-setting="voices"]'), alertInput = panel.querySelector('[data-setting="alert"]');
    if (voiceInput) voiceInput.checked = voices; if (alertInput) alertInput.checked = alert;
    updateReady();
  }
  function closeLobby() {
    roomInvite = ""; roomAddresses = "";
    if (lobbySocket) { const old = lobbySocket; lobbySocket = null; old.close(); }
  }
  function connectLobby(action) {
    const status = panel.querySelector('#lan-status'), host = action === 'create' ? '127.0.0.1' : panel.querySelector('#lan-host').value.trim(), name = panel.querySelector('#lan-name').value.trim(), code = panel.querySelector('#lan-code').value.trim().toUpperCase(), password = panel.querySelector(action === 'create' ? '#lan-create-password' : '#lan-join-password').value;
    if (!host || !/^[a-zA-Z0-9.:-]+$/.test(host) || !name || (action === 'join' && !/^[0-9A-F]{8}$/.test(code))) { status.textContent = 'Вкажи ім’я; для приєднання також потрібні IP сервера та восьмизначний код.'; return; }
    if (location.protocol === 'https:') { status.textContent = 'Для LAN відкрий гру з локального комп’ютера або через HTTP у своїй мережі. HTTPS-перегляд блокує незашифрований LAN-сервер.'; return; }
    closeLobby(); status.textContent = 'Підключення до LAN-лобі…';
    let socket;
    try { socket = new WebSocket('ws://' + host + (host.includes(':') ? '' : ':8080') + '/lobby'); }
    catch { status.textContent = 'Невірна адреса сервера.'; return; }
    lobbySocket = socket;
    socket.addEventListener('open', () => socket.send(JSON.stringify({type: action, name, password, ...(action === 'join' ? {code} : {})})));
    socket.addEventListener('message', event => {
      if (lobbySocket !== socket) return;
      let message; try { message = JSON.parse(event.data); } catch { return; }
      if (message.type === 'error') { status.textContent = message.message || 'Помилка кімнати.'; if(message.code === 'PASSWORD_REQUIRED'){panel.querySelector('#lan-join-password-field').hidden=false;panel.querySelector('#lan-join-password').focus();} return; }
      if (message.type === 'joined') { panel.querySelector('#lan-code').value = message.code; panel.querySelector('#lan-entry').hidden=true; panel.querySelector('#lan-room-screen').hidden=false; panel.scrollTop=0; panel.querySelector('#lan-display-code').textContent=message.code; panel.querySelector('#lan-display-password').textContent=password || 'Без пароля'; const addresses=action === 'create' ? (message.addresses || []) : [host]; roomAddresses=addresses.join(', ');panel.querySelector('[data-action="lan-copy-ip"]').hidden=!roomAddresses; roomInvite='IP сервера: '+(addresses.length ? roomAddresses : 'уточніть IP сервера')+'\nКод кімнати: '+message.code+'\nПароль: '+(password || 'немає'); status.textContent = 'З’єднано. Надішли код кімнати іншим гравцям.'; panel.querySelector('[data-action="lan-leave"]').hidden = false; if(action === 'create'){const el=panel.querySelector('#lan-addresses');el.hidden=false;el.textContent=message.addresses?.length ? 'IP сервера для друзів: '+message.addresses.join(', ')+' (оберіть адресу вашої спільної мережі)' : 'Не вдалося визначити IP. Подивіться IPv4 у вікні LAN-сервера.';} }
      if (message.type === 'room') { const room=panel.querySelector('#lan-room'), list=panel.querySelector('#lan-players'), solo=panel.querySelector('[data-action="lan-solo-test"]'), note=panel.querySelector('#lan-solo-note'); room.hidden=false;room.textContent='Код: '+message.code+' · Гравців: '+message.players.length+'/3';solo.hidden=message.players.length!==1;solo.disabled=!ready;note.hidden=message.players.length!==1;list.replaceChildren();message.players.forEach(p=>{const li=document.createElement('li');li.textContent=p.name+(p.id===message.host?' · власник':'');list.append(li)}); }
      if (message.type === 'left') { status.textContent='Ти вийшов із кімнати.'; panel.querySelector('#lan-entry').hidden=false;panel.querySelector('#lan-room-screen').hidden=true;roomInvite=''; panel.querySelector('#lan-room').hidden=true;panel.querySelector('[data-action="lan-solo-test"]').hidden=true;panel.querySelector('#lan-solo-note').hidden=true;panel.querySelector('#lan-addresses').hidden=true;panel.querySelector('#lan-players').replaceChildren();panel.querySelector('[data-action="lan-leave"]').hidden=true;closeLobby(); }
    });
    socket.addEventListener('error', () => { if(lobbySocket===socket)status.textContent='Не вдалося підключитися. Перевір IP, LAN-лобі й брандмауер.'; });
    socket.addEventListener('close', () => { if(lobbySocket===socket){lobbySocket=null;status.textContent='З’єднання втрачено.';panel.querySelector('#lan-entry').hidden=false;panel.querySelector('#lan-room-screen').hidden=true;roomInvite='';panel.querySelector('#lan-room').hidden=true;panel.querySelector('[data-action="lan-solo-test"]').hidden=true;panel.querySelector('#lan-solo-note').hidden=true;panel.querySelector('#lan-addresses').hidden=true;panel.querySelector('#lan-players').replaceChildren();panel.querySelector('[data-action="lan-leave"]').hidden=true;} });
  }
  function updateReady() {
    const launch = panel.querySelector('[data-action="start"]');
    if (launch && ready) { launch.disabled = false; launch.textContent = 'ПОЧАТИ БІЙ  →'; }
    const solo = panel.querySelector('[data-action="lan-solo-test"]'); if (solo && ready) solo.disabled = false;
  }
  root.addEventListener('click', e => {
    const button = e.target.closest('button'); if (!button) return;
    if (button.dataset.page) show(button.dataset.page);
    if (button.dataset.action === 'back') { closeLobby(); panel.hidden = true; root.querySelectorAll('[data-page]').forEach(b => b.classList.remove('active')); }
    if (button.dataset.action === 'lan-copy' || button.dataset.action === 'lan-copy-ip') {
      const ipOnly = button.dataset.action === 'lan-copy-ip', text = ipOnly ? roomAddresses : roomInvite, output = panel.querySelector('#lan-copy-status'), success = ipOnly ? 'IP скопійовано.' : 'Скопійовано: IP, код і пароль.';
      const fallback = () => { const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();return ok; };
      if (!text) return;
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(()=>{output.textContent=success}).catch(()=>{output.textContent=fallback()?success:'Не вдалося скопіювати. Перепиши дані вручну.'});
      else output.textContent=fallback()?success:'Не вдалося скопіювати. Перепиши дані вручну.';
    }
    if (button.dataset.action === 'lan-create') connectLobby('create');
    if (button.dataset.action === 'lan-join') connectLobby('join');
    if (button.dataset.action === 'lan-leave' && lobbySocket?.readyState === WebSocket.OPEN) lobbySocket.send(JSON.stringify({type:'leave'}));
    if (button.dataset.action === 'lan-solo-test' && ready && !button.hidden) { if (!window.confirm('Інших гравців у кімнаті немає. Запустити окремий локальний тест проти комп’ютера? Кімнату буде залишено.')) return; closeLobby(); window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } })); root.hidden = true; }
    if (button.dataset.action === 'start' && ready) { window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } })); root.hidden = true; }
  });
  root.addEventListener('change', e => { if (e.target.dataset.setting === 'sound') sound = e.target.checked; if (e.target.dataset.setting === 'voices') voices = e.target.checked; if (e.target.dataset.setting === 'alert') alert = e.target.checked; });
  // Keep menu interaction from triggering game shortcuts or map input.
  ['keydown','keyup','pointerdown','pointerup','pointermove','wheel','contextmenu'].forEach(type => root.addEventListener(type, e => e.stopPropagation()));
  window.addEventListener('steppe-ready', () => { ready = true; updateReady(); });
})();
