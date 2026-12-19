/* ShopLite demo behaviour: nav toggle, product grid, carousel status,
   long-press quick view, form validation, geolocation, offline banner. */

const PRODUCTS = [
  { id: 1, name: 'Wireless Earbuds', price: '₦45,000' },
  { id: 2, name: 'Smart Watch', price: '₦89,000' },
  { id: 3, name: 'Power Bank', price: '₦22,500' },
  { id: 4, name: 'Phone Stand', price: '₦6,000' },
  { id: 5, name: 'USB-C Cable', price: '₦3,500' },
  { id: 6, name: 'Bluetooth Speaker', price: '₦31,000' },
];

const $ = (selector) => document.querySelector(selector);

/* ---------- Navigation ---------- */
const menuToggle = $('#menu-toggle');
const nav = $('#main-nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

/* ---------- Products ---------- */
let cart = 0;
const grid = $('#product-grid');
grid.innerHTML = PRODUCTS.map(
  (p) => `
  <li class="card" data-testid="product-card" data-id="${p.id}">
    <h3>${p.name}</h3>
    <p class="price">${p.price}</p>
    <button class="btn primary" type="button" data-add="${p.id}">Add to cart</button>
  </li>`,
).join('');

grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  cart += 1;
  $('#cart-count').textContent = String(cart);
});

/* Long-press (touch only) opens a quick-view dialog. */
const LONG_PRESS_MS = 500;
let pressTimer;
const quickView = $('#quick-view');

grid.addEventListener('pointerdown', (event) => {
  const card = event.target.closest('.card');
  if (!card || event.pointerType !== 'touch' || event.target.closest('button')) return;
  pressTimer = setTimeout(() => {
    const product = PRODUCTS.find((p) => String(p.id) === card.dataset.id);
    $('#quick-view-body').textContent = `${product.name} – ${product.price}`;
    quickView.showModal();
  }, LONG_PRESS_MS);
});
['pointerup', 'pointercancel', 'pointermove'].forEach((type) =>
  grid.addEventListener(type, () => clearTimeout(pressTimer)),
);
grid.addEventListener('contextmenu', (event) => event.preventDefault());
$('#quick-view-close').addEventListener('click', () => quickView.close());

/* ---------- Carousel status ---------- */
const carousel = $('#carousel');
const slides = [...carousel.querySelectorAll('.slide')];
const status = $('#carousel-status');

function updateCarouselStatus() {
  const slideWidth = slides[0].getBoundingClientRect().width;
  const index = Math.round(carousel.scrollLeft / slideWidth);
  status.textContent = `Slide ${Math.min(index, slides.length - 1) + 1} of ${slides.length}`;
}
carousel.addEventListener('scroll', updateCarouselStatus, { passive: true });

/* ---------- Device info (updates on resize / rotation) ---------- */
function updateDeviceInfo() {
  const orientation = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
  const pointer = matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse';
  $('#device-info').textContent =
    `Viewport ${window.innerWidth}x${window.innerHeight} · ${orientation} · ${pointer}`;
}
window.addEventListener('resize', updateDeviceInfo);
updateDeviceInfo();

/* ---------- Contact form ---------- */
const form = $('#contact-form');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(field, message) {
  const input = form.elements[field];
  const error = $(`#${field}-error`);
  error.hidden = !message;
  error.textContent = message ?? '';
  input.setAttribute('aria-invalid', String(Boolean(message)));
  if (message) input.setAttribute('aria-describedby', error.id);
  else input.removeAttribute('aria-describedby');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const message = String(data.get('message')).trim();

  setError('name', name ? null : 'Please enter your name.');
  setError('email', EMAIL_RE.test(email) ? null : 'Please enter a valid email address.');
  setError('message', message ? null : 'Please enter a message.');

  const valid = name && EMAIL_RE.test(email) && message;
  $('#form-success').hidden = !valid;
  if (valid) form.reset();
  else form.querySelector('[aria-invalid="true"]').focus();
});

/* ---------- Geolocation ---------- */
$('#locate').addEventListener('click', () => {
  const out = $('#location-result');
  if (!('geolocation' in navigator)) {
    out.textContent = 'Geolocation is not supported.';
    return;
  }
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      out.textContent = `Nearest store found near ${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`;
    },
    () => {
      out.textContent = 'Location permission denied.';
    },
  );
});

/* ---------- Offline banner ---------- */
const banner = $('#offline-banner');
const syncBanner = () => {
  banner.hidden = navigator.onLine;
};
window.addEventListener('online', syncBanner);
window.addEventListener('offline', syncBanner);
syncBanner();
