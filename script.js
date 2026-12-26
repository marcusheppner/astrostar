// ASTROSTAR — product data + interactions
const COLORS = [
  { name: 'Carbon',   hex: '#2b2a2e' },
  { name: 'Ash',      hex: '#8a898c' },
  { name: 'Midnight', hex: '#2c3550' },
  { name: 'Bone',     hex: '#e8e2d6' },
  { name: 'Forest',   hex: '#2f3f36' },
  { name: 'Burgundy', hex: '#6e3a44' },
  { name: 'Stone',    hex: '#948a7d' },
  { name: 'Blackout', hex: '#141416' },
  { name: 'Violet',   hex: '#6e5a86' },
  { name: 'Slate',    hex: '#6f8094' },
];

const TEE_COLORS = ['Blackout', 'Midnight', 'Bone', 'Forest', 'Burgundy'];
const ALL_COLORS = COLORS.map(c => c.name);

const PRODUCTS = {
  // Tee has front + back photos for each colorway
  tee:    { name: 'Astrostar Graphic Tee', sku: 'TEE-01',   type: 'T-SHIRT',     img: 'tee',    colors: TEE_COLORS, sides: true },
  shorts: { name: 'Astrostar Sweatshorts', sku: 'SHORT-01', type: 'SWEATSHORTS', img: 'shorts', colors: ALL_COLORS },
  pants:  { name: 'Astrostar Sweatpants',  sku: 'PANT-01',  type: 'SWEATPANTS',  img: 'pants',  colors: ALL_COLORS },
};

const imgFor = (p, color, side = 'front') =>
  `assets/img/${p.img}-${color.toLowerCase()}${p.sides ? '-' + side : ''}.jpg`;
const hexFor = name => COLORS.find(c => c.name === name).hex;

// Render product cards
document.querySelectorAll('.product-grid').forEach(grid => {
  const key = grid.dataset.product;
  const p = PRODUCTS[key];
  grid.innerHTML = `
    <article class="product-card">
      <button class="product-btn" data-open="${key}" aria-label="View ${p.name}">
        <div class="product-media media-${key}">
          <img src="${imgFor(p, p.colors[0])}" alt="${p.name} — ${p.colors[0]}" loading="lazy">
          ${p.sides ? `<img class="back-view" src="${imgFor(p, p.colors[0], 'back')}" alt="" loading="lazy">` : ''}
          <span class="view-details">VIEW DETAILS ↗</span>
        </div>
        <div class="product-info">
          <span class="sku">ASTROSTAR / ${p.sku}</span>
          <span class="product-name">${p.name}</span>
          <span class="product-meta">${p.colors.length} colors available · Select your color</span>
        </div>
      </button>
    </article>`;
});

// Modal
const modal = document.getElementById('modal');
const mImg = document.getElementById('modal-img');
const mKicker = document.getElementById('modal-kicker');
const mTitle = document.getElementById('modal-title');
const mDesc = document.getElementById('modal-desc');
const mColor = document.getElementById('modal-color');
const swatches = document.getElementById('swatches');
let current = null, lastFocus = null, curColor = null, curSide = 'front';
const sideToggle = document.getElementById('side-toggle');

function setColor(color) {
  const p = PRODUCTS[current];
  curColor = color;
  mImg.src = imgFor(p, color, curSide);
  mImg.alt = `${p.name} in ${color}${p.sides ? ` (${curSide})` : ''}`;
  mKicker.textContent = `ASTROSTAR / ${p.type} / ${color.toUpperCase()}`;
  mDesc.textContent = `${color} washed colorway with Astrostar's signature cosmic artwork.`;
  mColor.textContent = color;
  swatches.querySelectorAll('button').forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.color === color));
}

function setSide(side) {
  curSide = side;
  sideToggle.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.side === side));
  setColor(curColor);
}

function openModal(key) {
  current = key;
  lastFocus = document.activeElement;
  const p = PRODUCTS[key];
  mTitle.textContent = p.name;
  modal.querySelector('.modal-media').className = `modal-media media-${key}`;
  swatches.innerHTML = p.colors.map(name => `
    <button class="swatch" data-color="${name}" aria-label="Choose ${name}" aria-pressed="false">
      <span class="dot" style="background:${hexFor(name)}"></span><span class="swatch-name">${name}</span>
    </button>`).join('');
  sideToggle.hidden = !p.sides;
  curSide = 'front';
  sideToggle.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.side === 'front'));
  setColor(p.colors[0]);
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}

document.addEventListener('click', e => {
  const open = e.target.closest('[data-open]');
  if (open) return openModal(open.dataset.open);
  if (e.target.closest('[data-close]')) return closeModal();
  const sd = e.target.closest('[data-side]');
  if (sd) return setSide(sd.dataset.side);
  const sw = e.target.closest('.swatch');
  if (sw) setColor(sw.dataset.color);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

// Preload all colorway images so switching is instant
window.addEventListener('load', () => {
  Object.values(PRODUCTS).forEach(p => p.colors.forEach(c => (p.sides ? ['front', 'back'] : ['front']).forEach(sd => { new Image().src = imgFor(p, c, sd); })));
});

// Mobile menu
const toggle = document.getElementById('menu-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'CLOSE' : 'MENU';
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); toggle.textContent = 'MENU'; }
});
