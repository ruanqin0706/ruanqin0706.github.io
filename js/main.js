const root = document.documentElement;
const header = document.querySelector('.site-header');
const themeButton = document.querySelector('.theme-button');
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.dataset.theme = savedTheme;

themeButton?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  localStorage.setItem('theme', nextTheme);
});

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });
