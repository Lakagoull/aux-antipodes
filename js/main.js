// ===== Restaurant data: change this block (and the HTML texts) for each restaurant =====
const IMG = 'img/';
const BRAND = 'Antipodes';
// prices and dishes: Sluurpy listing (menu checked 04/12/2025); ingredients are demo text, to confirm with the restaurant

const MENU = [
  { id: 'plats', title: 'Plats', theme: 'yellow', btn: 'pill-black', cta: 'Réserver : 06 52 74 97 44', items: [
    ['tataki', 'Bœuf tataki', 'juste snacké', 'JAPON', 'MARINÉ GINGEMBRE', 'bœuf tataki mariné au gingembre · riz parfumé · herbes thaïlandaises · sésame'],
    ['calamar', 'Calamar farci', 'poulet coco', 'THAÏLANDE', 'ANANAS', 'calamar saisi citron piment gingembre · farce poulet coco ananas · chou rouge et blanc sauté'],
    ['daube', 'Daube de poulpe', 'revisitée', 'BRÉSIL', 'MIJOTÉ', 'poulpe · gingembre · ananas · citron vert · ciboule · coriandre'],
    ['lieu', 'Lieu noir', 'citron vert', 'FUSION', 'SAUCE VIERGE', 'lieu noir mariné au citron vert · compotée d’avocats à la coriandre · riz blanc parfumé'],
    ['bowl', 'Bowl poulet', 'ananas caramélisé', 'BRÉSIL · THAÏ · JAPON', 'FONDANT', 'riz gluant · poulet mariné · ananas caramélisé · avocat · chips croustillantes'],
  ]},
  { id: 'entrees', title: 'Entrées', theme: 'green', btn: 'pill-black', cta: 'Réserver : 06 52 74 97 44', items: [
    ['ceviche', 'Ceviche de loup', 'extra-pas-normal', 'CRU & FRAIS', 'LAIT DE COCO', 'loup · coco · citron vert · gingembre · chips de peau de loup · chips de patate douce'],
    ['salade', 'Salade de poulpe', 'cuisson lente', 'VIN BLANC', 'TERIYAKI', 'poulpe cuit au vin blanc · brunoise granny smith et fraise · chou rouge · grenailles teriyaki'],
    ['toasts', 'Toasts foie gras', 'chutney mangue', 'HERBES THAÏ', 'À PARTAGER', 'foie gras · chutney de mangue et échalotes · huile de sésame · herbes thaïlandaises'],
    ['foiegras', 'Foie gras', 'pain d’épices maison', 'FAIT MAISON', 'CLÉMENTINE', 'foie gras · pain d’épices maison · marmelade de clémentine'],
  ]},
  { id: 'desserts', title: 'Dessert', theme: 'red', btn: 'pill-black', cta: 'Réserver : 06 52 74 97 44', items: [
    ['cheesecake', 'Cheesecake', 'fraise citron vert', 'FAIT MAISON', 'GOURMAND', 'cheesecake · coulis de fraises et citron vert · zestes de citron vert'],
  ]},
];

// short quotes from public Google / Trip.com reviews
const CARDS = [
  ['« Une vraie pépite de cuisine fusion. »', 'yellow', 'tataki'],
  ['« Pensez à réserver ! »', 'red', 'ceviche'],
  ['« Serveurs gentils et attentifs. »', 'green', 'bowl'],
  ['« Service excellent, plats délicieux. »', 'black', 'cheesecake'],
  ['« Bon rapport qualité-prix. »', 'cream', 'daube'],
  ['Brésil · Thaï · Japon', 'yellow', 'salade'],
  ['4,7 ★ sur Google', 'red', 'toasts'],
];
const HANDLE = '@auxantipodesmarseille';
// ===== end of restaurant data =====

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- build menu sheets + rail ---------- */
const menuRoot = $('#menu');
menuRoot.innerHTML = MENU.map(cat => {
  const [k, name, , a, b, ing] = cat.items[0];
  return `
  <section class="sheet menu-sheet theme-${cat.theme}" id="${cat.id}" aria-labelledby="${cat.id}-title">
    <h2 id="${cat.id}-title">${esc(cat.title)}</h2>
    <div class="picker${cat.items.length < 2 ? ' single' : ''}">
      <button class="arrow" type="button" data-step="-1" aria-label="Précédent : ${esc(cat.title.toLowerCase())}">‹</button>
      <div class="pills" role="tablist" aria-label="${esc(cat.title)}">
        ${cat.items.map(([key, n, note], i) => `
        <button class="item-pill" type="button" role="tab" id="${cat.id}-tab-${i}" aria-controls="${cat.id}-stage"
          aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">
          <img src="${IMG}item-${key}.png" alt="" loading="lazy"><b>${esc(n)}</b><span>${esc(note)}</span>
        </button>`).join('')}
      </div>
      <button class="arrow" type="button" data-step="1" aria-label="Suivant : ${esc(cat.title.toLowerCase())}">›</button>
    </div>
    <div class="stage" id="${cat.id}-stage" role="tabpanel" aria-labelledby="${cat.id}-tab-0">
      <span class="stage-bg" aria-hidden="true">${esc(BRAND)}</span>
      <img class="stage-img" src="${IMG}item-${k}.png" alt="${esc(name)}" loading="lazy">
      <span class="tag tag-black tag-a">${esc(a)}</span>
      <span class="tag tag-white tag-b">${esc(b)}</span>
    </div>
    <p class="ingredients">${esc(ing)}</p>
    <a class="pill ${cat.btn}" href="tel:+33652749744" style="--r:-2deg">${esc(cat.cta)}</a>
  </section>`;
}).join('');

const rail = $('.rail');
rail.innerHTML = MENU.map(c => `<a href="#${c.id}" aria-label="${esc(c.title)}"></a>`).join('');
const sheets = $$('.menu-sheet');
const dots = $$('a', rail);

/* ---------- item picker ---------- */
sheets.forEach((sheet, si) => {
  const cat = MENU[si];
  const tabs = $$('[role="tab"]', sheet);
  const stage = $('.stage', sheet);
  const img = $('.stage-img', stage);
  let current = 0, token = 0;

  async function select(i, focus) {
    i = (i + tabs.length) % tabs.length;
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    if (i === current) return;
    current = i;
    const my = ++token;
    const [key, name, , a, b, ing] = cat.items[i];
    const next = new Image();
    next.src = `${IMG}item-${key}.png`;
    stage.classList.add('out');
    await Promise.all([new Promise(r => setTimeout(r, reduced ? 0 : 280)), next.decode().catch(() => {})]);
    if (my !== token) return; // a newer click won
    img.src = next.src; img.alt = name;
    $('.tag-a', stage).textContent = a;
    $('.tag-b', stage).textContent = b;
    $('.ingredients', sheet).textContent = ing;
    stage.setAttribute('aria-labelledby', tabs[i].id);
    requestAnimationFrame(() => stage.classList.remove('out'));
  }

  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
  $$('.arrow', sheet).forEach(btn => btn.addEventListener('click', () => select(current + +btn.dataset.step)));
  $('[role="tablist"]', sheet).addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); select(current + step, true); }
  });
});

/* ---------- club cards ---------- */
const fan = $('.fan');
fan.innerHTML = CARDS.map(([txt, c, key]) =>
  `<div class="card c-${c}"><p>${esc(txt)}</p><img src="${IMG}item-${key}.png" alt="" loading="lazy"><small>${esc(HANDLE)}</small></div>`).join('');
const cards = $$('.card', fan);

/* ---------- words: wrap each word, duplicate for a seamless loop ---------- */
const tracks = $$('.words .track');
tracks.forEach(t => {
  const spans = t.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join('');
  t.innerHTML = spans + spans;
});
let halves = [];
const measure = () => {
  halves = tracks.map(t => t.scrollWidth / 2);
  fitOutro();
};

/* ---------- torn edges: three summed sines, different per sheet ---------- */
$$('.sheet').forEach((el, n) => {
  const s = n * 1.731 + 0.4;
  const f = [5 + (n % 3) * 2, 13 + (n % 4) * 3, 31 + (n % 5) * 4];
  const pts = ['0% 100%'];
  for (let i = 0; i <= 90; i++) {
    const x = i / 90;
    const v = 0.5 * Math.sin(x * f[0] * Math.PI + s) + 0.3 * Math.sin(x * f[1] * Math.PI + s * 2.3) + 0.2 * Math.sin(x * f[2] * Math.PI + s * 3.7);
    pts.push(`${(x * 100).toFixed(2)}% ${(50 + v * 46).toFixed(1)}%`);
  }
  pts.push('100% 100%');
  el.style.setProperty('--tear', `polygon(${pts.join(',')})`);
});

/* ---------- outro: fit to page width ---------- */
const outro = $('.outro');
function fitOutro() {
  const text = $('.outro-text', outro);
  outro.style.fontSize = '100px';
  outro.style.fontSize = (100 * document.documentElement.clientWidth / text.offsetWidth) + 'px';
}

/* ---------- mascot tags pop in ---------- */
const mascot = $('.mascot');
new IntersectionObserver(([e]) => { if (e.isIntersecting) mascot.classList.add('in'); }, { threshold: 0.35 }).observe(mascot);

/* ---------- newsletter ---------- */
const form = $('.nl-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const input = $('input', form), msg = $('.nl-msg', form);
  if (!input.value.trim() || !input.checkValidity()) {
    msg.textContent = 'Merci d’entrer un e-mail valide.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');
  msg.textContent = 'C’est noté, bon voyage !';
  form.reset();
});

/* ---------- motion loop ---------- */
const hero = $('.hero');
const lean = $('.burger-lean');
const bits = $$('.bit').map(el => ({ el, d: +el.dataset.d, x: +el.dataset.x, y: +el.dataset.y }));
const mascotImg = $('.mascot-img');
const club = $('.club');
let tx = 0, ty = 0, px = 0, py = 0, pointerIn = null, spread = 0.08;

addEventListener('pointermove', e => {
  tx = e.clientX / innerWidth * 2 - 1;
  ty = e.clientY / innerHeight * 2 - 1;
  pointerIn = e.target.closest ? e.target.closest('.club') : null;
});

function frame(t) {
  const vw = document.documentElement.clientWidth, vh = innerHeight, sy = scrollY;
  px += (tx - px) * 0.07; py += (ty - py) * 0.07;

  // hero: burger leans toward pointer, ingredients drift out + spin, lean away from pointer
  if (sy < vh * 1.4) {
    lean.style.transform = `translate(${px * 14}px, ${py * 10}px) rotate(${px * 4}deg)`;
    for (const b of bits) {
      const out = sy * b.d * 0.55;
      b.el.style.transform = `translate(${b.x * out - px * b.d * 34}px, ${b.y * out - py * b.d * 24}px) rotate(${(b.x >= 0 ? 1 : -1) * sy * b.d * 0.35}deg)`;
    }
  }

  // mascot rides across
  const mr = mascot.getBoundingClientRect();
  if (mr.bottom > 0 && mr.top < vh) {
    const p = clamp((vh - mr.top) / (vh + mr.height), 0, 1);
    const w = mascotImg.offsetWidth;
    const left = mascotImg.parentElement.getBoundingClientRect().left;
    mascotImg.style.transform = `translateX(${-w - left + p * (vw + w)}px) rotate(${p * 540}deg)`;
  }

  // two rows of words cross
  if (!reduced) tracks.forEach((tr, i) => {
    const h = halves[i]; if (!h) return;
    const off = (t * 0.03 + sy * 0.5) % h;
    tr.style.transform = `translateX(${i === 0 ? -off : off - h}px)`;
  });

  // rail
  let active = -1;
  sheets.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top <= vh / 2 && r.bottom > vh / 2) active = i; });
  rail.classList.toggle('show', active >= 0);
  rail.classList.toggle('dark', active >= 0 && MENU[active].theme === 'black');
  dots.forEach((d, i) => d.classList.toggle('on', i === active));

  // fan of cards
  const cr = club.getBoundingClientRect();
  if (cr.top < vh && cr.bottom > 0) {
    let target = 0.08;
    if (coarse) target = 0.75;
    else if (pointerIn) target = clamp(Math.abs(tx) * 1.25, 0.08, 1);
    spread += (target - spread) * 0.08;
    const cw = cards[0].offsetWidth;
    const step = Math.min(cw * 1.05, (vw * 0.94 - cw) / 6);
    cards.forEach((c, i) => {
      const k = i - 3;
      c.style.transform = `translate(${k * step * spread}px, ${k * k * 5 * spread}px) rotate(${k * (1.5 + 5 * spread)}deg)`;
    });
  }

  requestAnimationFrame(frame);
}

measure();
document.fonts.ready.then(measure);
addEventListener('resize', measure);
addEventListener('load', measure);
requestAnimationFrame(frame);
