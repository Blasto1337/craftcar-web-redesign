// Stín hlavičky po odscrollování
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobilní menu
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

const setMenu = open => {
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
};

navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
