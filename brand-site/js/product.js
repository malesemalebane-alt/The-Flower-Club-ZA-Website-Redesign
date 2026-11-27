/* Product page: colour and size selection, size assistant. */
(() => {
  const { $ } = Brand.utils;

  document.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip && !chip.disabled && ['sz', 'cols'].includes(chip.parentElement.id)) {
      [...chip.parentElement.children].forEach(c => c.classList.remove('on'));
      chip.classList.add('on');
      if (chip.dataset.c) $('#cn').textContent = chip.dataset.c;          // colour name label
      return;
    }
    const btn = e.target.closest('button.bt');
    if (btn && btn.textContent.trim() === 'Find my size') {
      $('#sr').textContent = 'Suggested size: M (placeholder logic)';
    }
  });
})();
