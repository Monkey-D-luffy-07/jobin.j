const toggle = document.querySelector('.toggle');
const menu = document.getElementById('menu');
const links = [...menu.querySelectorAll('a')];

// Mobile menu
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Highlight the section in view
const sections = [...document.querySelectorAll('main section, footer')];
function highlight() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sections.at(-1)
    : sections.findLast(s => s.getBoundingClientRect().top <= window.innerHeight * 0.4);
  links.forEach(a => {
    const active = a.hash === '#' + current?.id;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);
highlight();

// Reset the menu when switching to the desktop layout
window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));

document.getElementById('year').textContent = new Date().getFullYear();