/* Light / dark theme. The saved choice is applied before first paint by a tiny inline script in each page's <head>. */
(() => {
  const { $, store, ICONS } = Brand.utils;
  const root = document.documentElement;
  const button = $('#theme');

  const set = theme => {
    root.dataset.theme = theme;
    store.set('theme', theme);
    button.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
  };

  set(store.get('theme', 'light'));
  button.addEventListener('click', () => set(root.dataset.theme === 'dark' ? 'light' : 'dark'));
})();
