/* Shop page: filter by ?type= (T-shirts, Cardigans, Hoodies, Crop tops) and ?q= (search),
   plus the live search box and the in-stock toggle. Only runs when #shop-grid exists. */
(() => {
  const { $, $$, params, type } = Brand.utils;
  const grid = $('#shop-grid');
  if (!grid) return;

  const cards  = $$('.cd', grid);
  const tile   = $('.tile', grid);          // editorial tile that sits after the 3rd visible card
  const search = $('#shop-search');
  const stock  = $('#shop-stock');
  const initialQuery = params.get('q') || '';
  if (search) search.value = initialQuery;

  const render = () => {
    const q = (search ? search.value : initialQuery).toLowerCase().trim();
    const visible = cards.filter(card =>
      (!type || card.dataset.type === type) &&
      (!q || (card.dataset.name + ' ' + card.dataset.type).toLowerCase().includes(q)) &&
      (!(stock && stock.checked) || !/sold out/i.test(card.textContent)));

    cards.forEach(card => card.hidden = !visible.includes(card));
    if (tile) {
      if (visible[2]) visible[2].after(tile);
      else if (visible.length) visible[visible.length - 1].after(tile);
      else grid.append(tile);
    }

    $('#shop-title').textContent   = (type || 'All clothing').toUpperCase();
    $('#shop-count').textContent   = visible.length + ' items';
    $('#shop-showing').textContent = 'Showing ' + visible.length + ' of ' + visible.length;
    document.title = (type || 'Shop') + ' — BRAND';
  };

  if (search) search.addEventListener('input', render);
  if (stock)  stock.addEventListener('change', render);
  $$('aside a[data-cat]').forEach(a => a.style.fontWeight = a.dataset.cat === type ? 600 : 400);   // sidebar highlight
  render();
})();
