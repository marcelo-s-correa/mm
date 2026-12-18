(() => {
  const { CONFIG, SLIDES } = window.APP;
  const $ = (s) => document.querySelector(s);
  const show = (id) => {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(id).classList.add('active');
  };

  /* ---------- Senha ---------- */
  const sha = async (t) => {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t.trim().toLowerCase()));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  };
  const unlocked = () => { try { return sessionStorage.getItem('ok') === '1'; } catch { return false; } };
  const unlock = () => { try { sessionStorage.setItem('ok', '1'); } catch {} show('#start'); };
  if (unlocked()) show('#start');

  $('#gate-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = (await sha($('#gate-input').value)) === CONFIG.passHash;
    if (ok) unlock();
    else { $('#gate-error').textContent = 'Hmm, não é essa… tenta de novo 💭'; $('#gate-input').value = ''; }
  });

  /* ---------- Corações de fundo ---------- */
  const cv = $('#hearts'), cx = cv.getContext('2d');
  let parts = [], intensity = 0.4;
  const fit = () => { cv.width = cv.clientWidth * devicePixelRatio; cv.height = cv.clientHeight * devicePixelRatio; };
  addEventListener('resize', fit); fit();
  const spawn = (x, y, burst) => parts.push({
    x: x ?? Math.random() * cv.width, y: y ?? cv.height + 20,
    s: (10 + Math.random() * 18) * devicePixelRatio,
    vx: (Math.random() - 0.5) * (burst ? 4 : 0.8) * devicePixelRatio,
    vy: -(burst ? 2 + Math.random() * 4 : 0.6 + Math.random() * 1.2) * devicePixelRatio,
    a: 1, e: ['💙', '💛', '❤️', '✨'][Math.floor(Math.random() * 4)]
  });
  window.burstHearts = (n = 25) => { for (let i = 0; i < n; i++) spawn(cv.width / 2, cv.height * 0.6, true); };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    if (!reduce && Math.random() < intensity * 0.12) spawn();
    parts = parts.filter((p) => p.a > 0 && p.y > -40);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.a -= 0.003;
      cx.globalAlpha = Math.max(p.a, 0); cx.font = `${p.s}px serif`; cx.fillText(p.e, p.x, p.y);
    }
    requestAnimationFrame(loop);
  })();

  /* ---------- Stories ---------- */
  const holder = $('#slides'), bars = $('#bars');
  const els = SLIDES.map((s) => {
    const d = document.createElement('div');
    d.className = `slide theme-${s.theme}`;
    d.innerHTML = s.html();
    holder.appendChild(d);
    const b = document.createElement('div'); b.className = 'bar'; b.innerHTML = '<i></i>'; bars.appendChild(b);
    return d;
  });
  const barEls = [...bars.children];
  let cur = -1, cleanup = null;
  const api = { config: CONFIG, burst: (n) => window.burstHearts(n), go: (n) => go(n) };

  function typeText(el) {
    const txt = el.dataset.type; el.textContent = '';
    let i = 0; const t = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(t); }, 90);
  }
  function go(n) {
    if (n < 0) n = 0;
    if (n >= SLIDES.length) return; // fim (Fase 3: tela final)
    cur = n;
    if (n > 0) $('#hint').style.opacity = 0;
    els.forEach((e, i) => {
      e.classList.toggle('active', i === n);
      e.classList.toggle('past', i < n);
    });
    barEls.forEach((b, i) => b.classList.toggle('done', i <= n));
    intensity = SLIDES[n].hearts ?? 0.4;
    cleanup?.(); cleanup = SLIDES[n].enter?.(els[n], api) || null;
    setTrack(SLIDES[n].track);
    els[n].querySelectorAll('[data-type]').forEach(typeText);
    els[n].querySelectorAll('[data-delay]').forEach((e) => {
      e.style.opacity = 0; e.style.transition = 'opacity .8s';
      setTimeout(() => (e.style.opacity = 1), +e.dataset.delay);
    });
  }

  const stage = $('#stage');
  stage.addEventListener('click', (e) => {
    if (e.target.closest('button,a,input,[data-nointeract]')) return;
    const x = e.clientX - stage.getBoundingClientRect().left;
    go(x < stage.clientWidth * 0.3 ? cur - 1 : cur + 1);
  });
  let sx = 0;
  stage.addEventListener('touchstart', (e) => (sx = e.changedTouches[0].clientX), { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) { go(cur + (dx < 0 ? 1 : -1)); stage._swiped = true; setTimeout(() => (stage._swiped = false), 50); }
  });
  stage.addEventListener('click', (e) => { if (stage._swiped) e.stopImmediatePropagation(); }, true);
  addEventListener('keydown', (e) => {
    if (!$('#stage').classList.contains('active')) return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  });

  /* ---------- Música ----------
     Dois comportamentos separados:
     - Apple (iPhone/iPad): a cada slide com música nova, um player NOVO é criado do zero
       e o anterior é destruído na hora (sem fade, sem sobreposição).
     - Android / PC: cada faixa tem seu player e há crossfade suave (~1,2 s). */
  const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let curKey = null, muted = false;

  function makeApplePlayer() {
    let a = null;
    const kill = () => { if (!a) return; try { a.pause(); a.removeAttribute('src'); a.load(); } catch {} a = null; };
    return {
      set(key) {
        kill();
        const c = CONFIG.tracks[key];
        a = new Audio(c.src); a.loop = !!c.loop; a.setAttribute('playsinline', '');
        if (!muted) a.play().catch(() => {});
      },
      pause() { a?.pause(); },
      resume() { a?.play().catch(() => {}); }
    };
  }

  function makeFadePlayer() {
    let a = null;
    const fade = (el, to, ms, done) => {
      clearInterval(el._t);
      const st = 40, d = (to - el.volume) / (ms / st);
      el._t = setInterval(() => {
        const v = el.volume + d;
        if ((d >= 0 && v >= to) || (d < 0 && v <= to)) { el.volume = to; clearInterval(el._t); done?.(); }
        else el.volume = Math.max(0, Math.min(1, v));
      }, st);
    };
    return {
      set(key) {
        const old = a, c = CONFIG.tracks[key], vol = c.vol ?? 0.8;
        if (old) { fade(old, 0, 1200, () => old.pause()); setTimeout(() => old.pause(), 1500); }
        const me = a = new Audio(c.src); me.loop = !!c.loop; me.volume = 0; me._vol = vol;
        if (!muted) me.play().then(() => fade(me, vol, 1500)).catch(() => {});
      },
      pause() { if (a) { clearInterval(a._t); a.pause(); } },
      resume() { if (a) { a.volume = a._vol; a.play().catch(() => {}); } }
    };
  }

  const player = isApple ? makeApplePlayer() : makeFadePlayer();
  function setTrack(key) {
    if (!key || key === curKey) return;
    curKey = key; player.set(key);
  }
  const mbtn = $('#music-btn');
  mbtn.classList.remove('hidden');
  mbtn.addEventListener('click', () => {
    muted = !muted; mbtn.textContent = muted ? '🔇' : '🎵';
    muted ? player.pause() : player.resume();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) player.pause();
    else if (!muted && curKey) player.resume();
  });

  /* ---------- Início ---------- */
  $('#start-btn').addEventListener('click', () => { show('#stage'); go(0); });
})();
