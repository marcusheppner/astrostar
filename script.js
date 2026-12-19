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

const PRODUCTS = {
  tee:    { name: 'Astrostar Graphic Tee', sku: 'TEE-01',   type: 'T-SHIRT',     img: 'tee' },
  shorts: { name: 'Astrostar Sweatshorts', sku: 'SHORT-01', type: 'SWEATSHORTS', img: 'shorts' },
  pants:  { name: 'Astrostar Sweatpants',  sku: 'PANT-01',  type: 'SWEATPANTS',  img: 'pants' },
};

const imgFor = (p, color) => `assets/img/${p.img}-${color.toLowerCase()}.jpg`;

// Render product cards
document.querySelectorAll('.product-grid').forEach(grid => {
  const key = grid.dataset.product;
  const p = PRODUCTS[key];
  grid.innerHTML = `
    <article class="product-card">
      <button class="product-btn" data-open="${key}" aria-label="View ${p.name}">
        <div class="product-media media-${key}">
          <img src="${imgFor(p, 'Carbon')}" alt="${p.name} — Carbon" loading="lazy">
          <span class="view-details">VIEW DETAILS ↗</span>
        </div>
        <div class="product-info">
          <span class="sku">ASTROSTAR / ${p.sku}</span>
          <span class="product-name">${p.name}</span>
          <span class="product-meta">10 colors available · Select your color</span>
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
let current = null, lastFocus = null;

function setColor(color) {
  const p = PRODUCTS[current];
  mImg.src = imgFor(p, color);
  mImg.alt = `${p.name} in ${color}`;
  mKicker.textContent = `ASTROSTAR / ${p.type} / ${color.toUpperCase()}`;
  mDesc.textContent = `${color} washed colorway with Astrostar's signature cosmic artwork.`;
  mColor.textContent = color;
  swatches.querySelectorAll('button').forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.color === color));
}

function openModal(key) {
  current = key;
  lastFocus = document.activeElement;
  const p = PRODUCTS[key];
  mTitle.textContent = p.name;
  modal.querySelector('.modal-media').className = `modal-media media-${key}`;
  swatches.innerHTML = COLORS.map(c => `
    <button class="swatch" data-color="${c.name}" aria-label="Choose ${c.name}" aria-pressed="false">
      <span class="dot" style="background:${c.hex}"></span><span class="swatch-name">${c.name}</span>
    </button>`).join('');
  setColor('Carbon');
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
  const sw = e.target.closest('.swatch');
  if (sw) setColor(sw.dataset.color);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

// Preload all colorway images so switching is instant
window.addEventListener('load', () => {
  Object.values(PRODUCTS).forEach(p => COLORS.forEach(c => { new Image().src = imgFor(p, c.name); }));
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
