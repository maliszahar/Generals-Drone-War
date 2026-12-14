(() => {
  const root = document.getElementById('start-menu');
  let ready = false;
  root.innerHTML = `<div class="sm-shell"><header class="sm-brand"><span class="sm-mark">✦</span><span>GENERALS <small>DRONE WAR</small></span></header><main class="sm-main"><p class="sm-eyebrow">ТВОЯ СТРАТЕГІЯ · ТВОЯ ПЕРЕМОГА</p><h1>ПОЛЕ <em>БОЮ</em><br>ЧЕКАЄ</h1><p class="sm-intro">Командуй військом, розвивай базу та захищай свою землю.</p><nav class="sm-nav" aria-label="Режими гри"><button data-page="battle" class="sm-primary">⚔ &nbsp; БІЙ <span>›</span></button><button data-page="mission">◈ &nbsp; МІСІЯ <span>›</span></button><button data-page="online">⌁ &nbsp; ОНЛАЙН <span>›</span></button><button data-page="settings">⚙ &nbsp; НАЛАШТУВАННЯ <span>›</span></button></nav><p class="sm-foot">TACTICAL STRATEGY &nbsp; / &nbsp; УКРАЇНА</p></main><section class="sm-panel" hidden aria-live="polite"></section></div>`;
  const panel = root.querySelector('.sm-panel');
  let sound = true, voices = true, alert = true;
  const templates = {
    battle: `<p class="sm-eyebrow">ЛОКАЛЬНИЙ БІЙ</p><h2>Налаштування бою</h2><p class="sm-description">Локальний бій проти комп’ютера на новій великій карті. Третє місце поки порожнє.</p><dl class="sm-details"><div><dt>Карта</dt><dd>Три рубежі · площа ×14</dd></div><div><dt>Гравці</dt><dd>2: ви та комп’ютер</dd></div><div><dt>Сторони</dt><dd>Україна проти Росії</dd></div><div><dt>Команди</dt><dd>Дві ворожі сторони</dd></div></dl><p class="sm-note">Вибір карти, кількості гравців, кольорів, команд і бій Україна проти України ще не реалізовані.</p><button class="sm-primary sm-launch" data-action="start" disabled>ПІДГОТОВКА ГРИ…</button>`,
    mission: `<p class="sm-eyebrow">КАМПАНІЯ</p><h2>Місії</h2><p class="sm-description">Сюжетні місії ще не реалізовані. Поки що можна зіграти локальний бій проти комп’ютера.</p>`,
    online: `<p class="sm-eyebrow">МЕРЕЖЕВА ГРА</p><h2>Онлайн</h2><p class="sm-description">Гра через локальну мережу та інтернет ще не реалізована. Для неї потрібні мережевий сервер і синхронізація бою.</p>`,
    settings: `<p class="sm-eyebrow">ПАРАМЕТРИ</p><h2>Налаштування</h2><label class="sm-switch"><span>Звук у бою<small>Можна змінити також під час гри</small></span><input type="checkbox" data-setting="sound"></label><label class="sm-switch"><span>Голоси підрозділів</span><input type="checkbox" data-setting="voices"></label><label class="sm-switch"><span>Тривога про атаку<small>Працює навіть коли решту звуків вимкнено</small></span><input type="checkbox" data-setting="alert"></label><p class="sm-note">Окремі налаштування інших звуків поки недоступні.</p>`
  };
  function show(page) {
    panel.hidden = false;
    panel.innerHTML = `<button class="sm-back" data-action="back">← НАЗАД</button>` + templates[page];
    root.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
    const input = panel.querySelector('[data-setting="sound"]');
    if (input) input.checked = sound;
    const voiceInput = panel.querySelector('[data-setting="voices"]'), alertInput = panel.querySelector('[data-setting="alert"]');
    if (voiceInput) voiceInput.checked = voices; if (alertInput) alertInput.checked = alert;
    updateReady();
  }
  function updateReady() {
    const launch = panel.querySelector('[data-action="start"]');
    if (launch && ready) { launch.disabled = false; launch.textContent = 'ПОЧАТИ БІЙ  →'; }
  }
  root.addEventListener('click', e => {
    const button = e.target.closest('button'); if (!button) return;
    if (button.dataset.page) show(button.dataset.page);
    if (button.dataset.action === 'back') { panel.hidden = true; root.querySelectorAll('[data-page]').forEach(b => b.classList.remove('active')); }
    if (button.dataset.action === 'start' && ready) { window.dispatchEvent(new CustomEvent('steppe-start', { detail: { sound, voices, alert } })); root.hidden = true; }
  });
  root.addEventListener('change', e => { if (e.target.dataset.setting === 'sound') sound = e.target.checked; if (e.target.dataset.setting === 'voices') voices = e.target.checked; if (e.target.dataset.setting === 'alert') alert = e.target.checked; });
  // Keep menu interaction from triggering game shortcuts or map input.
  ['keydown','keyup','pointerdown','pointerup','pointermove','wheel','contextmenu'].forEach(type => root.addEventListener(type, e => e.stopPropagation()));
  window.addEventListener('steppe-ready', () => { ready = true; updateReady(); });
})();
