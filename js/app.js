/* ============================================================
   для тебя · выпуск 001
   ============================================================ */
(function () {
  'use strict';

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const params = new URLSearchParams(location.search);
  const FREEZE = params.has('freeze') ? clamp(parseFloat(params.get('freeze')) || 0, 0, 1) : null;

  /* ----------------------------------------------------------
     50 причин
     ---------------------------------------------------------- */
  const REASONS = [
    'за *твой смех*, который лечит любой день',
    'за *глаза*, в которых можно утонуть',
    'за то, как ты *хмуришься*, когда думаешь',
    'за твою *честность*',
    'за то, как ты радуешься *мелочам*',
    'за твой голос, когда ты только *проснулась*',
    'за то, как ты заботишься о *близких*',
    'за твоё *упрямство* — в хорошем смысле',
    'за то, как ты смотришь на *котят*',
    'за твой *вкус* — в музыке, еде и людях',
    'за то, как ты злишься и через минуту *смеёшься*',
    'за то, как ты рассказываешь мне о своём *дне*',
    'за то, как ты говоришь «я не голодная», а потом через пару мгновений *кушаешь как хомячок*',
    'за твои *объятия*, в которых тепло даже зимой',
    'за то, как ты *обкручиваешь волосы вокруг пальца*',
    'за твои *кружки и голосовые* в телеграмме',
    'за то, как ты *смущаешься*, когда тебя хвалят',
    'за то, что ты *рядом*',
    'за твою *доброту* без причины',
    'за то, как ты умеешь *слушать*',
    'за твой смех над *своими же шутками*',
    'за то, как ты выглядишь *утром*',
    'за то, как ты вчера выбрала, что съесть, а на следующий день хочешь уже *совсем другое*',
    'за то, как ты *берёшь мою руку*',
    'за твою *силу*, о которой ты не знаешь',
    'за то, как ты гордишься своими *маленькими победами*',
    'за твои сообщения «*доброе утро*» и «*сладких снов*» ❤️',
    'за то, как ты *смотришь на меня*',
    'за твой *плейлист*',
    'за то, как ты *заражаешь* своим настроением',
    'за твою *нежность* и *тактильность*',
    'за то, как ты смеёшься над *моими шутками*',
    'за то, что ты мне *пишешь*',
    'за то, как ты радуешься, когда я *прихожу*',
    'за твой *запах*',
    'за то, как ты кладёшь голову мне на *плечо*',
    'за твои «*я скучаю*»',
    'за то, что с тобой можно *молчать*',
    'за твою *улыбку*, которую хочется коллекционировать',
    'за твои *руки*',
    'за то, как ты умеешь *удивить*',
    'за твою *веру в людей*',
    'за то, как ты заботишься о *себе*',
    'за твои *планы*, которые обязательно сбудутся',
    'за то, как ты говоришь «*смотри*» и показываешь что-то милое',
    'за твоё «я не устала», когда *по личику видно, что устала*',
    'за то, как ты *запоминаешь мелочи*',
    'за то, что с тобой *не бывает скучно*',
    'за твоё умение *удивляться*',
    'за то, что ты — *это ты*'
  ];

  const TOTAL = REASONS.length;

  const markup = (line) =>
    line.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  const pad = (n) => String(n).padStart(2, '0');

  /* ----------------------------------------------------------
     переход «глаза → котёнок»
     ---------------------------------------------------------- */
  const eyes = {
    section: document.getElementById('eyes'),
    frame: document.getElementById('eyeFrame'),
    her: document.getElementById('eyeHer'),
    cat: document.getElementById('eyeCat'),
    bloom: document.getElementById('eyeBloom'),
    capStart: document.getElementById('capStart'),
    capEnd: document.getElementById('capEnd'),
    hint: document.getElementById('scrollHint'),
    vw: 0,
    vh: 0,
    W0: 0,
    H0: 0,
    span: 1
  };

  function measureEyes() {
    eyes.vw = innerWidth;
    eyes.vh = innerHeight;
    const vw = eyes.vw;
    const vh = eyes.vh;

    eyes.section.style.height = (reduced || FREEZE !== null) ? vh + 'px' : vh * 3.1 + 'px';
    eyes.W0 = Math.min(1180, vw * 0.9);
    eyes.H0 = Math.min(eyes.W0 / 2.55, vh * 0.62);
    eyes.span = Math.max(1, eyes.section.offsetHeight - vh);

    setFrame(0);
  }

  function setFrame(g) {
    const { vw, vh, W0, H0 } = eyes;
    const w = W0 + (vw - W0) * g;
    const h = H0 + (vh - H0) * g;
    eyes.frame.style.width = w.toFixed(1) + 'px';
    eyes.frame.style.height = h.toFixed(1) + 'px';
    eyes.frame.style.borderRadius = (28 * (1 - g)).toFixed(1) + 'px';
  }

  function renderEyes() {
    const pin = eyes.section;
    const p = FREEZE !== null ? FREEZE : clamp((scrollY - pin.offsetTop) / eyes.span, 0, 1);
    const narrow = eyes.vw < 720;

    const g = smooth(narrow ? 0.28 : 0.42, 0.88, p);
    const out = smooth(narrow ? 0.2 : 0.3, narrow ? 0.4 : 0.44, p);
    const inn = smooth(narrow ? 0.4 : 0.44, narrow ? 0.58 : 0.6, p);
    const align = 1 - smooth(0.44, 0.8, p);

    setFrame(g);
    eyes.her.style.opacity = (1 - out).toFixed(3);
    eyes.cat.style.opacity = inn.toFixed(3);
    eyes.cat.style.filter = 'blur(' + (6 * (1 - smooth(0.44, 0.62, p))).toFixed(2) + 'px)';
    eyes.cat.style.transform =
      'translateY(' + (9 * align).toFixed(2) + '%) scale(' + (0.95 + 0.11 * (1 - align)).toFixed(3) + ')';

    eyes.bloom.style.opacity = (
      smooth(0.24, 0.36, p) * (1 - smooth(0.5, 0.66, p)) * 0.95
    ).toFixed(3);

    eyes.capStart.style.opacity = (1 - smooth(0.03, 0.14, p)).toFixed(3);
    eyes.capEnd.style.opacity = smooth(0.8, 0.96, p).toFixed(3);
    eyes.hint.style.opacity = (1 - smooth(0.02, 0.1, p)).toFixed(3);
  }

  /* ----------------------------------------------------------
     колода причин
     ---------------------------------------------------------- */
  const deck = {
    card: document.getElementById('card'),
    text: document.getElementById('cardText'),
    num: document.getElementById('cardNum'),
    left: document.getElementById('cardLeft'),
    badge: document.getElementById('badgeNum'),
    counter: document.getElementById('counter'),
    bar: document.getElementById('bar'),
    next: document.getElementById('nextBtn'),
    shuffle: document.getElementById('shuffleBtn'),
    order: Array.from({ length: TOTAL }, (_, i) => i),
    pos: 0,
    busy: false
  };

  function paintCard() {
    const id = deck.order[deck.pos];
    deck.text.innerHTML = markup(REASONS[id]);
    const plainLen = REASONS[id].replace(/\*/g, '').length;
    deck.text.classList.toggle('is-long', plainLen > 80);
    deck.text.classList.toggle('is-xlong', plainLen > 115);
    deck.num.textContent = pad(deck.pos + 1);
    deck.badge.textContent = pad(deck.pos + 1);
    const left = TOTAL - (deck.pos + 1);
    deck.left.textContent = left > 0 ? 'листай, тут ещё ' + left : 'круг замкнулся — начни заново';
    deck.counter.textContent = (deck.pos + 1) + ' из ' + TOTAL + ' открыто';
    deck.bar.style.width = (((deck.pos + 1) / TOTAL) * 100).toFixed(2) + '%';
  }

  function go(step) {
    if (deck.busy) return;
    deck.busy = true;
    const dirClass = step > 0 ? 'is-out-left' : 'is-out-right';
    deck.card.classList.add(dirClass);

    setTimeout(() => {
      deck.pos = (deck.pos + step + TOTAL) % TOTAL;
      paintCard();
      deck.card.classList.remove(dirClass);
      deck.card.classList.add(step > 0 ? 'is-out-right' : 'is-out-left');
      // reflow so the starting offset applies before transitioning back
      void deck.card.offsetWidth;
      deck.card.classList.remove('is-out-right', 'is-out-left');
      setTimeout(() => { deck.busy = false; }, 220);
    }, 190);
  }

  function shuffle() {
    if (deck.busy) return;
    for (let i = deck.order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck.order[i], deck.order[j]] = [deck.order[j], deck.order[i]];
    }
    deck.pos = 0;
    deck.card.classList.add('is-out-left');
    setTimeout(() => {
      paintCard();
      deck.card.classList.remove('is-out-left');
      deck.card.classList.add('is-out-right');
      void deck.card.offsetWidth;
      deck.card.classList.remove('is-out-right');
    }, 190);
  }

  deck.next.addEventListener('click', () => go(1));
  deck.shuffle.addEventListener('click', shuffle);

  // swipe
  let touchX = 0, touchY = 0, tracking = false;
  deck.card.addEventListener('pointerdown', (e) => {
    tracking = true;
    touchX = e.clientX;
    touchY = e.clientY;
  });
  deck.card.addEventListener('pointerup', (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - touchX;
    const dy = e.clientY - touchY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  });
  deck.card.addEventListener('pointercancel', () => { tracking = false; });

  // keyboard
  addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      if (document.activeElement && document.activeElement.matches('button,a')) return;
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  });

  const cardParam = parseInt(params.get('card'), 10);
  if (cardParam) deck.pos = Math.min(Math.max(cardParam - 1, 0), TOTAL - 1);
  paintCard();
  const only = params.get('only');
  if (only) {
    if (only === 'eyes') { document.getElementById('top').style.display = 'none'; }
    if (only === 'finale2') { document.getElementById('top').style.display = 'none'; document.getElementById('eyes').style.display = 'none'; document.getElementById('reasons').style.display = 'none'; }
    if (only === 'reasons') { document.getElementById('top').style.display = 'none'; document.getElementById('eyes').style.display = 'none'; }
    if (only === 'finale') { document.getElementById('top').style.display = 'none'; document.getElementById('eyes').style.display = 'none'; document.getElementById('reasons').style.display = 'none'; }
  }

  function jumpToHash() {
    const h = location.hash;
    if (!h) return;
    const el = document.querySelector(h);
    if (el) el.scrollIntoView({ block: 'start' });
  }
  addEventListener('load', () => setTimeout(jumpToHash, 450));
  const jump = params.get('jump');
  if (jump) setTimeout(() => { const el = document.getElementById(jump); if (el) el.scrollIntoView({ block: 'start' }); }, 500);
  if (params.has('debug')) {
    setTimeout(() => {
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;left:8px;top:8px;z-index:999;background:#000d;color:#7f7;font:12px monospace;padding:8px;white-space:pre';
      const r = (s) => { const el = document.querySelector(s); if (!el) return s + ': none'; const b = el.getBoundingClientRect(); return s + ': ' + Math.round(b.top) + '..' + Math.round(b.bottom) + ' h=' + Math.round(b.height); };
      d.textContent = r('.hero') + '\n' + r('.hero__stage') + '\n' + r('.ticker') + '\n' + r('.ticker__track') + '\n' + r('.eyes') + '\n' + r('#eyeFrame');
      document.body.appendChild(d);
    }, 600);
  }

  /* ----------------------------------------------------------
     скролл
     ---------------------------------------------------------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      renderEyes();
      ticking = false;
    });
  }

  if (FREEZE === null) addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => {
    measureEyes();
    renderEyes();
  });

  measureEyes();
  renderEyes();

  /* ----------------------------------------------------------
     появление блоков
     ---------------------------------------------------------- */
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.18 });
    document.querySelectorAll('.reasons__head, .deck, .deck__actions, .finale__stage')
      .forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }
})();
