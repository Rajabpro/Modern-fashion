/* MODA Fashion — script.js (small, plain JavaScript) */

// 1. Mobile menu open/close
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// 2. Product filter (All / Men / Ladies / Kids)
const filterButtons = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');

function filterProducts(category) {
  products.forEach(p => { p.hidden = category !== 'all' && p.dataset.category !== category; });
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === category));
}
filterButtons.forEach(b => b.addEventListener('click', () => filterProducts(b.dataset.filter)));

// Category cards & icon links also apply a filter before scrolling to the shop
document.querySelectorAll('a[data-filter]').forEach(a =>
  a.addEventListener('click', () => filterProducts(a.dataset.filter)));

// 3. Cart counter and wishlist heart
const cartCount = document.getElementById('cart-count');
let count = 0;
document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
  cartCount.textContent = ++count;
  btn.textContent = 'Added ✓';
  setTimeout(() => (btn.textContent = 'Add to cart'), 1200);
}));
document.querySelectorAll('.wish').forEach(btn => btn.addEventListener('click', () => {
  const on = btn.classList.toggle('on');
  btn.innerHTML = on ? '&#9829;' : '&#9825;';
}));

// 4. Highlight the menu link of the section you are viewing
const links = document.querySelectorAll('.main-nav a');
const sections = ['home', 'shop', 'categories', 'about', 'contact'].map(id => document.getElementById(id));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

// 5. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
