/* Everything else: clickable cards/panels, newsletter + contact feedback, lookbook hotspots. */
(() => {
  document.addEventListener('click', e => {
    const t = e.target;

    const btn = t.closest('button.bt');
    if (btn) {
      const label = btn.textContent.trim();
      if (label === 'Subscribe')    { btn.textContent = 'Subscribed ✓'; return; }
      if (label === 'Send message') { btn.textContent = 'Sent ✓'; return; }
    }

    const hotspot = t.closest('.hs');
    if (hotspot) { hotspot.style.background = 'var(--ink)'; hotspot.style.color = 'var(--paper)'; return; }

    /* Cards and category panels carry data-href; links, buttons and fields keep their own behaviour */
    const target = t.closest('[data-href]');
    if (target && !t.closest('a, button, input, label, select')) location.href = target.dataset.href;
  });
})();
