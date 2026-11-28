/* Wishlist: heart buttons on product cards and the "Add to wishlist" button on the product page.
   Saved in localStorage so it persists between pages. Counts update in the nav. */
(() => {
  const { $, $$, store } = Brand.utils;
  const saved = new Set(store.get('wishlist', []));

  const productName   = () => { const el = $('#product-name'); return el && el.textContent; };
  const wishlistButton = () => $$('button.bt.o').find(b => /wishlist|saved/i.test(b.textContent));

  const paint = () => {
    $$('.ht').forEach(h => h.classList.toggle('on', saved.has(h.dataset.n)));   // filled hearts
    $$('.wc').forEach(el => el.textContent = saved.size);                       // nav + menu counts
    const name = productName(), btn = wishlistButton();
    if (name && btn && btn.lastChild) btn.lastChild.textContent = saved.has(name) ? ' Saved' : ' Add to wishlist';
  };

  const toggle = name => {
    saved.has(name) ? saved.delete(name) : saved.add(name);
    store.set('wishlist', [...saved]);
    paint();
  };

  document.addEventListener('click', e => {
    const heart = e.target.closest('.ht');
    if (heart) { toggle(heart.dataset.n); return; }
    const btn = e.target.closest('button.bt');
    if (btn && productName() && /wishlist|saved/i.test(btn.textContent)) toggle(productName());
  });

  Brand.wishlist = { toggle, has: name => saved.has(name) };
  paint();
})();
