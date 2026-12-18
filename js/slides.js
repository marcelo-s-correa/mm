// Conteúdo do site: edite textos, fotos e músicas AQUI, sem mexer em app.js.
const WEB = `<svg class="web web-tl" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 0L100 0M0 0L100 30M0 0L100 65M0 0L65 100M0 0L30 100M0 0L0 100"/><path d="M18 0Q14 14 0 18M38 0Q30 30 0 38M60 0Q48 48 0 60M82 0Q64 64 0 82"/></svg><svg class="web web-br" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 0L100 0M0 0L100 30M0 0L100 65M0 0L65 100M0 0L30 100M0 0L0 100"/><path d="M18 0Q14 14 0 18M38 0Q30 30 0 38M60 0Q48 48 0 60M82 0Q64 64 0 82"/></svg>`;
const NOTES = `<span class="note" style="left:8%;animation-delay:0s">♪</span><span class="note" style="left:30%;animation-delay:1.2s">♫</span><span class="note" style="left:62%;animation-delay:.6s">♪</span><span class="note" style="left:85%;animation-delay:1.8s">♫</span>`;
const img = (n, cls = '', pos = '50% 50%') => `<img class="${cls}" src="assets/img/${n}.webp" alt="" loading="lazy" style="object-position:${pos}">`;
const ANGELS = `<span class="note" style="left:10%;animation-delay:0s">👼</span><span class="note" style="left:45%;animation-delay:2s">🕊️</span><span class="note" style="left:80%;animation-delay:1s">👼</span>`;
const NICKS = ['Minhoquinha', 'Minhoquita', 'Minhoca', 'Minhocosaura', 'm&m', 'mimi'];

window.APP = {
  CONFIG: {
    // SHA-256 da senha (a senha em si não aparece no código)
    passHash: '656948b33dba7676ee73b93d34d77492b5052221b5872bb32821681f8bcad95d',
    // Músicas: loop = repete quando acaba; vol = volume (0 a 1)
    tracks: {
      milky:   { src: 'assets/audio/milky.mp3',    vol: 0.7 },
      banana:  { src: 'assets/audio/banana.mp3',   vol: 0.8, loop: true },
      panpan:  { src: 'assets/audio/panpan.mp3',   vol: 0.8, loop: true },
      melodia: { src: 'assets/audio/melodia.mp3',  vol: 0.7 },
      sheGoes: { src: 'assets/audio/she-goes.mp3', vol: 0.7 },
      euJuro:  { src: 'assets/audio/eu-juro.mp3',  vol: 0.8 }
    },
    // [idioma, frase, romanização opcional]
    langs: [
      ['Inglês', 'I love you'], ['Mandarim', '我爱你', 'Wǒ ài nǐ'],
      ['Hindi', 'मैं तुमसे प्यार करता हूँ', 'Main tumse pyaar karta hoon'],
      ['Espanhol', 'Te amo'], ['Francês', "Je t'aime"], ['Árabe', 'أحبك', 'Uhibbuki'],
      ['Bengali', 'আমি তোমাকে ভালোবাসি', 'Ami tomake bhalobashi'],
      ['Russo', 'Я тебя люблю', 'Ya tebya lyublyu'], ['Urdu', 'مجھے تم سے محبت ہے', 'Mujhe tum se mohabbat hai'],
      ['Indonésio', 'Aku cinta kamu'], ['Alemão', 'Ich liebe dich'], ['Japonês', '愛してる', 'Aishiteru'],
      ['Suaíli', 'Nakupenda'], ['Latim', 'Te amo'], ['Português', 'Eu te amo']
    ],
    phrases: [
      'Minhoquinha, você é o meu lugar favorito de voltar. 💙',
      'Com você, até segunda-feira fica leve.',
      'Seu sorriso é o meu bom dia preferido, mimi.',
      'Eu te escolheria em qualquer universo, até no aranhaverso. 🕷️',
      'Ao seu lado, o tempo passa rápido demais.',
      'Você faz o meu coração tocar em ritmo de orquestra. 🎻',
      'Minhoca, obrigado por existir do jeitinho que você é.',
      'Você é a minha melhor amiga e o meu melhor motivo de sorrir.',
      'Que Deus abençoe cada passo seu. ✨',
      'Seu abraço é o meu lugar de paz.',
      'Com você, tudo vira aventura boa, minha Minhocosaura. 🐛',
      'Minhoquita, o mundo fica mais colorido com a sua risada.',
      'Meu coração te chama de casa. 🏡',
      'Eu quero cuidar de você, hoje e sempre.',
      'm&m, você é a minha parte favorita de qualquer dia. 💙',
      'Mimi, se a alegria tivesse nome, seria o seu.'
    ]
  },

  // hearts = quantidade de corações no fundo (0 a 1); track = música do slide
  SLIDES: [
    { // 1. Abertura
      theme: 'sky', hearts: 0.4, track: 'milky',
      html: () => `
        <p class="lead opacity-80">Hoje eu queria te dizer algo…</p>
        <h2 class="title typing" data-type="Maria Clara…"></h2>
        <p class="lead" data-delay="1600">Reuni alguns dos nossos momentos e um pedacinho do universo que nasceu de você 💙</p>`
    },
    { // 2. Nossa história
      theme: 'sky', hearts: 0.5, track: 'milky',
      html: () => `
        <h2 class="title">Nossa história 📸</h2>
        <div class="polaroids">
          <figure class="polaroid">${img('foto02', '', '50% 35%')}<figcaption class="cap">Abraço 🐻</figcaption></figure>
          <figure class="polaroid">${img('foto04', '', '50% 40%')}<figcaption class="cap">Carinho de volta</figcaption></figure>
          <figure class="polaroid">${img('foto08', '', '50% 30%')}<figcaption class="cap">Mimi 💙</figcaption></figure>
        </div>
        <p class="lead">Cada foto guarda um motivo pra agradecer a Deus por você.</p>`
    },
    { // 3. Minhocosaura
      theme: 'green', hearts: 0.45, track: 'milky',
      html: () => `
        <div class="avatar">${img('minhoca-avatar')}</div>
        <h2 class="title brand">Minhocosaura</h2>
        <p class="lead">Um dia criei uma personagem inspirada em você: ela tem o seu jeitinho, a sua alegria e um coração gigante. 💚</p>
        <div class="frame wide">${img('minhoca-loja')}</div>
        <div class="chips">${NICKS.map((n) => `<span class="chip">${n}</span>`).join('')}</div>
        <p class="lead small">Cada apelido guarda um pedacinho de carinho.</p>`
    },
    { // 4. Minions
      theme: 'minion', hearts: 0.3, track: 'banana',
      html: () => `
        <div class="goggles"><i></i><i></i></div>
        <h2 class="title">Bello, Mimi! 🍌</h2>
        <div class="overlap">${img('foto06', '', '40% 40%')}${img('foto07', '', '50% 35%')}</div>
        <p class="lead font-semibold">Com você até o susto vira gargalhada.<br>Sua risada é a minha trilha sonora preferida! 💛</p>`
    },
    { // 5. Homem-Aranha
      theme: 'web', hearts: 0.3, track: 'panpan',
      html: () => `${WEB}
        <h2 class="title">Minha heroína 🕷️</h2>
        <div class="comic">${img('foto13', '', '50% 40%')}<div class="bubble">Com você, até eu me sinto o herói do filme!</div></div>
        <p class="lead">Uns têm superpoderes. Você tem o poder de transformar qualquer dia comum num dia bom. ❤️💙</p>`
    },
    { // 6. Orquestra
      theme: 'gold', hearts: 0.25, track: 'melodia',
      html: () => `${NOTES}
        <h2 class="title">Nossa melodia 🎻</h2>
        <div class="duo">${img('foto17', '', '50% 30%')}${img('foto01', '', '50% 45%')}</div>
        <div class="frame wide">${img('minhoca-violino')}</div>
        <p class="lead">Nem a Minhocosaura resistiu a um violino! E eu me encanto toda vez que a música junta a gente.</p>`
    },
    { // 7. Fé
      theme: 'gold', hearts: 0.15, track: 'melodia',
      html: () => `<div class="rays"></div>${ANGELS}
        <h2 class="title">Aos pés de Deus ✝️</h2>
        <div class="frame wide glow">${img('foto16', '', '70% 50%')}</div>
        <p class="lead">Peço a Nossa Senhora que guie os nossos passos e que o nosso carinho seja sempre puro e verdadeiro. 🕊️</p>
        <p class="font-hand text-2xl text-yellow-200">“O amor é paciente, é bondoso.”<br><span class="text-base">1 Coríntios 13,4</span></p>`
    },
    { // 8. Passeios
      theme: 'sky', hearts: 0.35, track: 'sheGoes',
      html: () => `
        <h2 class="title">Nossos passeios 🌴</h2>
        <div class="show">${['foto19', 'foto18', 'foto09', 'foto10', 'foto03'].map((f) => img(f, '', '50% 40%')).join('')}</div>
        <p class="lead">Qualquer lugar fica bonito com você junto.</p>`,
      enter: (el) => {
        const ims = [...el.querySelectorAll('.show img')]; let i = 0;
        ims.forEach((m, k) => m.classList.toggle('on', k === 0));
        const t = setInterval(() => { ims[i].classList.remove('on'); i = (i + 1) % ims.length; ims[i].classList.add('on'); }, 2400);
        return () => clearInterval(t);
      }
    },
    { // 9. Eu te amo no mundo
      theme: 'sky', hearts: 0.7, track: 'sheGoes',
      html: () => `
        <p class="lead opacity-80">Em qualquer idioma do mundo, a mensagem é a mesma…</p>
        <div class="globe">🌍</div>
        <div class="lang-box"><p id="lang-text" class="lang-text">I love you</p><p id="lang-rom" class="lead opacity-70 h-6"></p><p id="lang-name" class="lead text-yellow-300"></p></div>`,
      enter: (el, api) => {
        const L = api.config.langs, txt = el.querySelector('#lang-text'), rom = el.querySelector('#lang-rom'), nm = el.querySelector('#lang-name');
        let i = -1;
        const step = () => {
          i++; const [n, p, r] = L[i];
          txt.style.opacity = 0;
          setTimeout(() => { txt.textContent = p; rom.textContent = r || ''; nm.textContent = n; txt.style.opacity = 1; }, 180);
          if (i === L.length - 1) { clearInterval(t); api.burst(18); }
        };
        step(); const t = setInterval(step, 1500);
        return () => clearInterval(t);
      }
    },
    { // 10. Frases fofas
      theme: 'soft', hearts: 0.4, track: 'sheGoes',
      html: () => `
        <h2 class="title">Palavras pra você 💌</h2>
        <div class="card"><p id="phrase" class="font-hand text-3xl leading-snug"></p></div>
        <button class="btn" data-action="phrase">Outra frase 💙</button>`,
      enter: (el, api) => {
        const P = api.config.phrases, box = el.querySelector('#phrase'); let i = Math.floor(Math.random() * P.length);
        const next = () => { box.style.opacity = 0; setTimeout(() => { box.textContent = P[i = (i + 1) % P.length]; box.style.opacity = 1; }, 200); };
        next();
        const h = (e) => { if (e.target.closest('[data-action=phrase]')) { next(); api.burst(6); } };
        el.addEventListener('click', h);
        return () => el.removeEventListener('click', h);
      }
    },
    { // 11. Te amo muito
      theme: 'sky', hearts: 0.5, track: 'sheGoes',
      html: () => `
        <p class="lead">Aperta aqui, vai… 👇</p>
        <button class="big-heart" data-action="love" aria-label="Te amo muito">💙</button>
        <p class="title">Te amo muito!</p>
        <p class="lead"><span id="love-count">0</span> te amos enviados</p>`,
      enter: (el, api) => {
        let c = 0; const cnt = el.querySelector('#love-count');
        const h = (e) => { if (e.target.closest('[data-action=love]')) { cnt.textContent = ++c; api.burst(20); navigator.vibrate?.(30); } };
        el.addEventListener('click', h);
        return () => el.removeEventListener('click', h);
      }
    },
    { // 12. Carta física (sem o texto da carta)
      theme: 'soft', hearts: 0.3, track: 'euJuro',
      html: () => `
        <div class="envelope">💌</div>
        <h2 class="title">Agora é a minha vez de te entregar algo em mãos</h2>
        <p class="lead">Escrevi à mão, com o coração na ponta da caneta. 💙</p>`
    },
    { // 13. Promessa
      theme: 'gold', hearts: 0.5, track: 'euJuro',
      html: () => `
        <div class="grow-heart">💙</div>
        <h2 class="title">Hoje, amizade.<br>Amanhã, se Deus quiser… 🌅</h2>
        <p class="lead">Minhoquinha, quero caminhar com você no tempo certo, com respeito, cuidado e muita oração. E eu sei esperar o tempo de Deus.</p>`
    },
    { // 14. Final
      theme: 'sky', hearts: 0.9, track: 'euJuro',
      html: () => `
        <img src="assets/img/sticker.webp" alt="" class="w-56 animate-float drop-shadow-xl">
        <h2 class="title">Com todo o meu carinho,<br>Marcelo 💙</h2>
        <p class="lead">Obrigado por ser você, minha Minhocosaura. 💚</p>
        <button class="btn" data-action="restart">Rever do começo ↺</button>
        <a class="link" href="https://www.youtube.com/@minhocosaura" target="_blank" rel="noopener">Conheça a Minhocosaura ▶</a>`,
      enter: (el, api) => {
        api.burst(40); const t = setInterval(() => api.burst(14), 2200);
        const h = (e) => { if (e.target.closest('[data-action=restart]')) api.go(0); };
        el.addEventListener('click', h);
        return () => { clearInterval(t); el.removeEventListener('click', h); };
      }
    }
  ]
};
