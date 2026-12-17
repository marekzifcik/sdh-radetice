// Mobilní menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Otevřít menu' : 'Zavřít menu');
  nav.classList.toggle('open', !open);
});

// Po kliknutí na položku menu ho na mobilu zavřít
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Otevřít menu');
    nav.classList.remove('open');
  });
});

// Aktuální rok v patičce
document.getElementById('year').textContent = new Date().getFullYear();
