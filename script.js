// ===========================
//  ORÁO — script.js
// ===========================

// ── NAV HIDE ON SCROLL ──
(function(){
  let last = 0;
  const nav = document.querySelector('.nav');
  if(!nav) return;
  window.addEventListener('scroll', () => {
    const cur = window.scrollY;
    nav.style.transform = (cur > last && cur > 80) ? 'translateY(-100%)' : 'translateY(0)';
    last = cur;
  });
})();

// ── SCROLL REVEAL ──
(function(){
  const els = document.querySelectorAll('.section-header,.about-grid,.footer,.format-grid');
  if(!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.12 });
  els.forEach(el => { el.classList.add('reveal'); obs.observe(el); });
})();

// ── ORACLE PAGE ──
if(document.getElementById('oracleIntro')) {
  initOraclePage();
}

function initOraclePage() {
  const introSection   = document.getElementById('oracleIntro');
  const formatSection  = document.getElementById('formatSection');
  const readingSection = document.getElementById('readingSection');
  const goToFormatBtn  = document.getElementById('goToFormat');
  const drawAgainBtn   = document.getElementById('drawAgain');
  const resultPanel    = document.getElementById('resultPanel');
  const fanArea        = document.getElementById('fanArea');
  const selectedSlots  = document.getElementById('selectedSlots');
  const drawHeading    = document.getElementById('drawHeading');
  const drawDesc       = document.getElementById('drawDesc');

  let currentFormat = 'single';
  let drawnCards    = [];
  let cardCount     = 1;
  let fanCards      = [];
  let isSpread      = false;

  const FORMATS = {
    single: { count:1, labels:['Your Card'],
      heading:'Choose your card',
      desc:'Hover over the deck to spread the cards — click the one that calls to you.' },
    three:  { count:3, labels:['Past','Present','Future'],
      heading:'Choose 3 cards',
      desc:'Hover to spread — choose one card at a time for Past, Present, and Future.' },
    celtic: { count:5, labels:['Situation','Challenge','Advice','Foundation','Outcome'],
      heading:'Choose 5 cards',
      desc:'Hover to spread — draw five cards to reveal the layers of your reading.' },
  };

  // STEP 1 ─ go to format
  goToFormatBtn.addEventListener('click', () => {
    introSection.classList.add('hidden');
    formatSection.classList.remove('hidden');
    formatSection.scrollIntoView({ behavior:'smooth' });
  });

  // STEP 2 ─ select format
  window.selectFormat = function(fmt) {
    currentFormat = fmt;
    document.querySelectorAll('.format-card').forEach(c => c.classList.remove('selected'));
    document.querySelector(`[data-format="${fmt}"]`).classList.add('selected');

    setTimeout(() => {
      formatSection.classList.add('hidden');
      readingSection.classList.remove('hidden');
      drawnCards = [];
      cardCount  = FORMATS[fmt].count;
      drawHeading.textContent = FORMATS[fmt].heading;
      drawDesc.textContent    = FORMATS[fmt].desc;
      buildSlots();
      buildFan();
      resultPanel.classList.remove('visible');
      resultPanel.classList.add('hidden');
      readingSection.scrollIntoView({ behavior:'smooth' });
    }, 250);
  };

  // ── BUILD SLOTS ──
  function buildSlots() {
    selectedSlots.innerHTML = '';
    FORMATS[currentFormat].labels.forEach((lbl, i) => {
      const slot = document.createElement('div');
      slot.className = 'slot';
      slot.id = `slot-${i}`;
      slot.textContent = lbl;
      selectedSlots.appendChild(slot);
    });
  }

  // ── BUILD FAN ──
  function buildFan() {
    fanArea.innerHTML = '';
    fanCards = [];
    isSpread = false;

    const hint = document.createElement('p');
    hint.className = 'fan-hint';
    hint.textContent = 'Hover to spread · Click to choose';
    fanArea.appendChild(hint);

    const deck = document.createElement('div');
    deck.className = 'fan-deck';
    fanArea.insertBefore(deck, hint);

    // shuffle
    const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
    const total    = Math.min(20, shuffled.length);

    for(let i = 0; i < total; i++) {
      const el = document.createElement('div');
      el.className = 'fan-card';
      el.innerHTML = '<div class="card-lines"></div>';
      el.dataset.idx = i;
      deck.appendChild(el);
      fanCards.push({ el, card: shuffled[i] });
      // stacked default
      el.style.cssText = `
        transform: rotate(0deg) translateY(0px);
        z-index: ${i};
        transition: transform 0.35s ease, box-shadow 0.3s ease, border-color 0.3s ease;
      `;
    }

    // spread on hover
    deck.addEventListener('mouseenter', () => { if(!isSpread){ spreadFan(deck); isSpread=true; } });
    deck.addEventListener('mouseleave', () => { stackFan(); isSpread=false; });

    // click to pick
    deck.addEventListener('click', e => {
      const cardEl = e.target.closest('.fan-card');
      if(!cardEl || cardEl.classList.contains('drawn')) return;
      const idx = parseInt(cardEl.dataset.idx);
      pickCard(cardEl, fanCards[idx].card, deck);
    });
  }

  function spreadFan(deck) {
    const total    = fanCards.length;
    const maxAngle = 72; // total arc degrees
    fanCards.forEach(({ el }, i) => {
      if(el.classList.contains('drawn')) return;
      const angle = -maxAngle/2 + (maxAngle / (total - 1)) * i;
      const lift  = -Math.abs(angle) * 0.55;
      el.style.transform = `rotate(${angle}deg) translateY(${lift}px)`;
      el.style.zIndex     = i;
      el.style.transition = `transform ${0.25 + i * 0.01}s cubic-bezier(.34,1.3,.64,1)`;
    });
  }

  function stackFan() {
    fanCards.forEach(({ el }, i) => {
      if(el.classList.contains('drawn')) return;
      el.style.transform  = `rotate(${(i - fanCards.length/2)*0.4}deg) translateY(0px)`;
      el.style.transition = 'transform 0.35s ease';
    });
  }

  function pickCard(cardEl, card, deck) {
    if(drawnCards.length >= cardCount) return;
    const slotIdx = drawnCards.length;
    drawnCards.push(card);

    // mark as drawn – fly it off
    cardEl.classList.add('drawn');
    cardEl.style.transform = 'rotate(0deg) translateY(-40px) scale(1.08)';
    cardEl.style.opacity   = '0';
    cardEl.style.transition = 'all 0.45s ease';

    // fill slot
    const slot = document.getElementById(`slot-${slotIdx}`);
    if(slot) {
      slot.classList.add('filled');
      slot.innerHTML = `
        <span class="slot-symbol">✦</span>
        <span class="slot-label">${FORMATS[currentFormat].labels[slotIdx]}</span>
      `;
    }

    // re-spread remaining
    setTimeout(() => {
      fanCards = fanCards.filter(fc => !fc.el.classList.contains('drawn'));
      if(fanCards.length) spreadFan(deck);
    }, 300);

    if(drawnCards.length === cardCount) {
      setTimeout(showResult, 600);
    }
  }

  // ── SHOW RESULT ──
  function showResult() {
    const fmt   = FORMATS[currentFormat];
    const inner = document.getElementById('resultInner');
    inner.innerHTML = '';

    const row = document.createElement('div');
    row.className = 'result-cards-row';

    drawnCards.forEach((card, i) => {
      const block = document.createElement('div');
      block.className = 'result-card-block';
      const sym = card.suit ? getSuitSymbol(card.suit) : getMajorSymbol(card.name);
      const kw  = (card.keywords && card.keywords.length)
        ? card.keywords.join(' · ')
        : (card.suit ? SUITS[card.suit] : 'Major Arcana');

      block.innerHTML = `
        <p class="result-label">${fmt.labels[i]}</p>
        <div class="result-card-art">${sym}</div>
        <p class="result-card-name">${card.name}</p>
        <p class="result-card-kw">${kw}</p>
        <p class="result-reading">${card.reading}</p>
      `;
      row.appendChild(block);
    });

    inner.appendChild(row);
    resultPanel.classList.remove('hidden');
    setTimeout(() => {
      resultPanel.classList.add('visible');
      resultPanel.scrollIntoView({ behavior:'smooth', block:'start' });
    }, 60);
  }

  // ── DRAW AGAIN ──
  drawAgainBtn.addEventListener('click', () => {
    resultPanel.classList.remove('visible');
    resultPanel.classList.add('hidden');
    drawnCards = [];
    buildSlots();
    buildFan();
    readingSection.scrollIntoView({ behavior:'smooth', block:'start' });
  });

  // ── SYMBOLS ──
  function getMajorSymbol(name) {
    const m = {
      'The Fool':'☽','The Magician':'✧','The High Priestess':'◉',
      'The Empress':'❋','The Emperor':'△','The Hierophant':'⊞',
      'The Lovers':'∞','The Chariot':'→','Strength':'♾',
      'The Hermit':'◈','Wheel of Fortune':'⊕','Justice':'⚖',
      'The Hanged Man':'⌀','Death':'⬡','Temperance':'⟲',
      'The Devil':'⛓','The Tower':'⚡','The Star':'✦',
      'The Moon':'☾','The Sun':'☀','Judgement':'◎','The World':'⬭',
    };
    return m[name] || '✦';
  }
  function getSuitSymbol(suit) {
    return {wands:'🔥',cups:'💧',swords:'💨',pentacles:'🌿'}[suit] || '✦';
  }
}