/* Menu overlay, size-guide modal and search panel. Defines the global ovx(id, on) used by inline onclick handlers. */
(() => {
  const { $ } = Brand.utils;
  const sbar = $('#sbar');

  window.ovx = (id, on) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('on', !!on);
  };

  const search = () => {
    const q = $('input', sbar).value.trim();
    location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  };

  $('input', sbar).addEventListener('keydown', e => { if (e.key === 'Enter') search(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') ['ov', 'sg', 'sbar'].forEach(id => ovx(id, 0)); });

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.id === 'sg') { ovx('sg', 0); return; }                       // click on modal backdrop

    if (t.closest('[data-search]')) {                                  // nav search icon
      e.preventDefault();
      sbar.classList.toggle('on');
      if (sbar.classList.contains('on')) $('input', sbar).focus();
      return;
    }
    if (t.closest('#sbar')) {                                          // inside the search panel
      const chip = t.closest('.chip');
      if (chip) location.href = 'shop.html?type=' + encodeURIComponent(chip.textContent.trim());
      else if (t.closest('button')) search();
      return;
    }
    ovx('sbar', 0);                                                    // click anywhere else closes it
  });
})();
