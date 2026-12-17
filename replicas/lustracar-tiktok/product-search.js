(() => {
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const aliases = {jabones:'jabon',shampoo:'jabon',shampoos:'jabon',champu:'jabon',champus:'jabon',exteriores:'exterior',interiores:'interior',neumatico:'llanta',neumaticos:'llanta',llantas:'llanta',ceramicos:'ceramico',plasticos:'plastico',vidrios:'vidrio',cristales:'vidrio',cristal:'vidrio',rines:'rin',camaras:'camara'};
  const words = value => normalize(value).split(/\s+/).filter(Boolean).filter(w => !['de','del','la','las','el','los','para','en','y'].includes(w)).map(w => aliases[w] || w);
  function matches(query, text) {
    const haystack = words(text);
    return words(query).every(term => haystack.some(word => word.startsWith(term)));
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {matches};
  if (typeof document === 'undefined') return;
  const form = document.querySelector('.category-search');
  if (!form) return;
  const input = form.querySelector('input');
  const clear = form.querySelector('[type="reset"]');
  const count = document.querySelector('.search-status');
  const empty = document.querySelector('.search-empty');
  const cards = [...document.querySelectorAll('.product-card')];
  function filter() {
    let visible = 0;
    cards.forEach(card => {
      const text = card.querySelector('h2').textContent + ' ' + card.querySelector('p').textContent;
      card.hidden = !matches(input.value, text);
      if (!card.hidden) visible++;
    });
    const searching = input.value.trim().length > 0;
    count.textContent = searching ? `${visible} ${visible === 1 ? 'categoría encontrada' : 'categorías encontradas'}` : `${cards.length} categorías para explorar`;
    empty.hidden = visible !== 0;
    clear.hidden = !searching;
  }
  input.addEventListener('input', filter);
  form.addEventListener('submit', event => { event.preventDefault(); filter(); input.blur(); });
  form.addEventListener('reset', () => { input.value = ''; filter(); input.focus(); });
  filter();
})();
