/* Shared helpers. Exposed as window.Brand.utils (scripts are plain files so the site works from file://). */
window.Brand = window.Brand || {};

Brand.utils = (() => {
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* localStorage that never throws (private mode, blocked storage) */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }
  };

  const icon = paths =>
    `<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
    `stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  const ICONS = {
    moon: icon('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'),
    sun:  icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>')
  };

  /* Where are we? e.g. page "shop", type "Hoodies" (from shop.html?type=Hoodies) */
  const params = new URLSearchParams(location.search);
  const page   = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
  const type   = params.get('type') || '';

  return { $, $$, store, ICONS, params, page, type };
})();
