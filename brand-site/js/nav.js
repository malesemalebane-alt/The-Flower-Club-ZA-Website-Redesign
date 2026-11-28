/* Highlights the current page in the top navigation (uses data-r / data-cat on the links). */
(() => {
  const { $$, page, type } = Brand.utils;
  $$('.nv a[data-r]').forEach(a =>
    a.classList.toggle('on', a.dataset.r === page && (a.dataset.cat === undefined || a.dataset.cat === type)));
})();
