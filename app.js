/* Tirage au sort des cas pratiques du Module 7.
   Tirage sans remise : un cas sorti ne revient pas tant que le paquet
   n'est pas réinitialisé. L'état survit au rechargement de la page
   (localStorage), pour qu'un F5 en pleine heure de cours ne rende pas
   des cas déjà attribués. */

const STORAGE_KEY = "cas_pratiques_ia_tires_v1";

const deck = document.getElementById('deck');
const drawBtn = document.getElementById('drawBtn');
const resetBtn = document.getElementById('resetBtn');
const remainingEl = document.getElementById('remaining');
const totalEl = document.getElementById('total');
const panel = document.getElementById('casePanel');
const caseNumBadge = document.getElementById('caseNumBadge');
const caseTitle = document.getElementById('caseTitle');
const caseNameTag = document.getElementById('caseNameTag');
const caseBody = document.getElementById('caseBody');
const caseQuestion = document.getElementById('caseQuestion');
const copyBtn = document.getElementById('copyBtn');
const tokensEl = document.getElementById('tokens');
const toast = document.getElementById('toast');

function loadDrawn() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch { return new Set(); }
}
function saveDrawn(set) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...set])); } catch {}
}

let drawn = loadDrawn();
let isAnimating = false;
let lastCase = null;

function getRemaining() {
  return CASES.filter(c => !drawn.has(c.n));
}

/* Les dix jetons, indicatifs et non cliquables : ils disent quels
   numéros sont partis, pour ne pas avoir à en tenir le compte au
   tableau quand les groupes repassent en H2. */
function renderTokens() {
  tokensEl.innerHTML = '';
  CASES.forEach(c => {
    const li = document.createElement('li');
    const num = String(c.n).padStart(2, '0');
    li.textContent = num;
    const sorti = drawn.has(c.n);
    if (sorti) li.classList.add('out');
    if (lastCase && lastCase.n === c.n) li.classList.add('last');
    li.title = sorti
      ? `Cas ${num} · ${c.name}, déjà tiré`
      : `Cas ${num}, encore dans le paquet`;
    li.setAttribute('aria-label', li.title);
    tokensEl.appendChild(li);
  });
}

function updateCounter() {
  const r = getRemaining().length;
  remainingEl.textContent = r;
  totalEl.textContent = CASES.length;
  renderTokens();
  if (r === 0) {
    drawBtn.disabled = true;
    drawBtn.querySelector('.label').textContent = 'Paquet épuisé';
  } else {
    drawBtn.disabled = isAnimating;
    drawBtn.querySelector('.label').textContent = 'Tirer un cas';
  }
}

function pickRandom() {
  const remaining = getRemaining();
  if (remaining.length === 0) return null;
  return remaining[Math.floor(Math.random() * remaining.length)];
}

function setFrontCard(card, c) {
  const front = card.querySelector('.card-front');
  front.querySelector('.num').textContent = `Cas n°${String(c.n).padStart(2,'0')}`;
  const nameEl = front.querySelector('.name');
  nameEl.textContent = c.name;
  nameEl.classList.toggle('long', c.name.length > 9);
}

function resetDeckVisual() {
  panel.classList.remove('visible');
  [...deck.querySelectorAll('.card')].forEach(card => {
    card.classList.remove('flipped', 'drawn');
    card.style.animation = '';
  });
  deck.classList.remove('shuffling');
  deck.classList.add('idle');
}

async function draw() {
  if (isAnimating) return;
  const c = pickRandom();
  if (!c) return;

  isAnimating = true;
  drawBtn.disabled = true;
  panel.classList.remove('visible');

  resetDeckVisual();

  // La carte du dessus est la dernière du DOM : c'est elle qui se retourne.
  const cards = [...deck.querySelectorAll('.card')];
  const topCard = cards[cards.length - 1];
  setFrontCard(topCard, c);

  // Mélange
  deck.classList.remove('idle');
  deck.classList.add('shuffling');
  await wait(1400);
  deck.classList.remove('shuffling');
  deck.classList.add('idle');
  await wait(120);

  // Tirage
  topCard.classList.add('drawn');
  await wait(1200);

  drawn.add(c.n);
  saveDrawn(drawn);
  lastCase = c;
  showCase(c);

  isAnimating = false;
  updateCounter();
}

function showCase(c) {
  caseNumBadge.textContent = `Cas n°${String(c.n).padStart(2,'0')}`;
  caseTitle.textContent = c.title;
  caseNameTag.textContent = `★ ${c.name}`;
  caseBody.innerHTML = c.situation;
  caseQuestion.textContent = c.question;
  requestAnimationFrame(() => panel.classList.add('visible'));
}

function buildCopyText(c) {
  const tmp = document.createElement('div');
  tmp.innerHTML = c.situation;
  const plain = tmp.innerText.replace(/\n{3,}/g, '\n\n').trim();
  return `Cas n°${String(c.n).padStart(2,'0')} · ${c.title}\n\n${plain}\n\nLa question\n${c.question}`;
}

async function copyCase() {
  if (!lastCase) return;
  const text = buildCopyText(lastCase);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Repli quand le presse-papier est refusé (page ouverte en file://, ancien navigateur)
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
  }
  showToast('Copié dans le presse-papier');
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 1800);
}

function reset() {
  drawn = new Set();
  saveDrawn(drawn);
  lastCase = null;
  resetDeckVisual();
  updateCounter();
  showToast('Paquet réinitialisé');
}

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

drawBtn.addEventListener('click', draw);
resetBtn.addEventListener('click', reset);
copyBtn.addEventListener('click', copyCase);

updateCounter();
