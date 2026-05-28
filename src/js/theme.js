const THEME_KEY = 'icetrack-theme';

const html = document.documentElement;
const btns = document.querySelectorAll('[data-theme-value]');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  btns.forEach(btn => {
    const active = btn.dataset.themeValue === theme;
    btn.classList.toggle('theme-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

btns.forEach(btn => btn.addEventListener('click', () => applyTheme(btn.dataset.themeValue)));

applyTheme(localStorage.getItem(THEME_KEY) || 'dark');
