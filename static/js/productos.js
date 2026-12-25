// Buscador del catálogo de productos. Misma lógica que el catálogo original:
// ignora acentos y mayúsculas, entiende sinónimos y busca por el inicio de cada palabra.
(() => {
  const normalize = (v) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const aliases = {
    jabones: 'jabon', shampoo: 'jabon', shampoos: 'jabon', champu: 'jabon', champus: 'jabon', champoo: 'jabon',
    exteriores: 'exterior', interiores: 'interior', neumatico: 'llanta', neumaticos: 'llanta', llantas: 'llanta',
    ceramicos: 'ceramico', plasticos: 'plastico', vidrios: 'vidrio', cristales: 'vidrio', cristal: 'vidrio',
    rines: 'rin', camaras: 'camara', carro: 'auto', carros: 'auto', coche: 'auto', coches: 'auto', autos: 'auto',
    vehiculo: 'auto', vehiculos: 'auto', ceras: 'cera', wax: 'cera', pulidoras: 'pulidora', toallas: 'toalla',
    microfibras: 'microfibra',
  };
  const stop = ['de', 'del', 'la', 'las', 'el', 'los', 'para', 'en', 'y', 'o', 'con', 'un', 'una'];
  const words = (v) => normalize(v).split(/\s+/).filter(Boolean).filter((w) => !stop.includes(w)).map((w) => aliases[w] || w);
  const matches = (q, text) => {
    const hay = words(text);
    return words(q).every((t) => hay.some((w) => w.startsWith(t)));
  };

  const form = document.querySelector('.catalogo-buscar');
  if (!form) return;
  const input = form.querySelector('input');
  const clear = form.querySelector('[type="reset"]');
  const status = document.querySelector('.catalogo-estado');
  const empty = document.querySelector('.catalogo-vacio');
  const cards = [...document.querySelectorAll('.producto-card')];
  const texts = cards.map((c) => `${c.querySelector('.producto-copy').textContent} ${c.dataset.busca || ''}`);

  function filter() {
    let visible = 0;
    cards.forEach((card, i) => {
      card.hidden = !matches(input.value, texts[i]);
      if (!card.hidden) visible++;
    });
    const searching = input.value.trim().length > 0;
    status.textContent = searching
      ? `${visible} ${visible === 1 ? 'categoría encontrada' : 'categorías encontradas'}`
      : `${cards.length} categorías para explorar`;
    empty.hidden = visible !== 0;
    clear.hidden = !searching;
  }
  input.addEventListener('input', filter);
  form.addEventListener('submit', (e) => { e.preventDefault(); filter(); input.blur(); });
  form.addEventListener('reset', () => { input.value = ''; filter(); input.focus(); });
  filter();
})();
