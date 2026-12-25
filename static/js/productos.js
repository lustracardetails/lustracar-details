// Buscador del catálogo de productos. Misma lógica que el catálogo original:
// ignora acentos y mayúsculas, entiende sinónimos y busca por el inicio de cada palabra.
// Además busca en los nombres de los productos de cada lista (productos-indice.json, generado con
// actualizar-indice-productos.mjs). Esos nombres solo sirven para buscar: no se muestran.
(() => {
  const normalize = (v) => v.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const aliases = {
    jabones: 'jabon', shampoo: 'jabon', shampoos: 'jabon', champu: 'jabon', champus: 'jabon', champoo: 'jabon',
    exteriores: 'exterior', interiores: 'interior', neumatico: 'llanta', neumaticos: 'llanta', llantas: 'llanta',
    ceramicos: 'ceramico', plasticos: 'plastico', vidrios: 'vidrio', cristales: 'vidrio', cristal: 'vidrio',
    rines: 'rin', camaras: 'camara', carro: 'auto', carros: 'auto', coche: 'auto', coches: 'auto', autos: 'auto',
    vehiculo: 'auto', vehiculos: 'auto', ceras: 'cera', wax: 'cera', pulidoras: 'pulidora', toallas: 'toalla',
    microfibras: 'microfibra',
    trooper: 'truper', troper: 'truper', trupper: 'truper', truper: 'truper', pci: 'psi', psi: 'psi', karsher: 'karcher', karcher: 'karcher',
    vonix: 'vonixx', vonics: 'vonixx', bonix: 'vonixx', bonixx: 'vonixx',
  };
  const stop = ['de', 'del', 'la', 'las', 'el', 'los', 'para', 'en', 'y', 'o', 'con', 'un', 'una', 'modelo', 'marca'];
  const singular = (w) => (w.length > 4 && /[lrndjz]es$/.test(w) ? w.slice(0, -2) : w.length > 4 && /[a-z]s$/.test(w) ? w.slice(0, -1) : w);
  const alias = (w) => aliases[w] || singular(w);
  const tokens = (v) => normalize(v).split(/\s+/).filter((w) => w && !stop.includes(w));
  // «2000psi» también cuenta como «2000 psi», y «hila2000» como «hila 2000».
  const partes = (w) => w.match(/[a-z]+|\d+/g) || [w];
  // Palabras de una búsqueda: cada una es una lista de opciones (tal cual, singular o sinónimo).
  const consulta = (q) => tokens(q).map((w) => ({ op: [...new Set([w, alias(w)])], partes: partes(w).length > 1 ? partes(w).map(alias) : null }));
  const vocabulario = (t) => [...new Set(tokens(t).flatMap((w) => [w, alias(w), ...partes(w).map(alias)]))];
  const inicia = (hay, w) => hay.some((h) => h.startsWith(w));
  // Una letra de diferencia (o dos en palabras largas); nunca en números ni modelos.
  const parecida = (a, b) => {
    if (/\d/.test(a) || a.length < 5 || a[0] !== b[0] || Math.abs(a.length - b.length) > 2) return false;
    let fila = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const nueva = [i];
      for (let j = 1; j <= b.length; j++) nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      fila = nueva;
    }
    return fila[b.length] <= (a.length > 7 ? 2 : 1);
  };
  const coincide = (w, hay, flexible) =>
    w.op.some((o) => inicia(hay, o)) || (w.partes && w.partes.every((x) => (x.length < 3 ? hay.includes(x) : inicia(hay, x)))) || (flexible && w.op.some((o) => hay.some((h) => parecida(o, h))));

  const form = document.querySelector('.catalogo-buscar');
  if (!form) return;
  const input = form.querySelector('input');
  const clear = form.querySelector('[type="reset"]');
  const status = document.querySelector('.catalogo-estado');
  const empty = document.querySelector('.catalogo-vacio');
  const cards = [...document.querySelectorAll('.producto-card')];
  const datos = cards.map((c) => {
    const titulo = vocabulario(c.querySelector('h2').textContent);
    const base = [...new Set([...titulo, ...vocabulario(`${c.querySelector('.producto-copy').textContent} ${c.dataset.busca || ''}`)])];
    return { titulo, base, productos: [] };
  });

  // Nombres de los productos de cada lista: se piden al usar el buscador, no al abrir la página.
  let pedido;
  const cargar = () => {
    const url = document.querySelector('script[data-indice]')?.dataset.indice;
    if (!url || pedido) return;
    pedido = fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((listas) => {
        listas.forEach((l, i) => { if (datos[i]) datos[i].productos = l.map((n) => vocabulario(n)); });
        if (input.value.trim()) filter();
      })
      .catch(() => { pedido = null; });
  };

  // Puntos de una categoría: primero su título, luego su descripción y luego sus productos.
  // Un producto cuenta solo si él mismo (con el título de su categoría) tiene todas las palabras.
  function puntos(d, q, flexible) {
    const todas = (hay) => q.every((w) => coincide(w, hay, flexible));
    let n = 0;
    d.productos.forEach((p) => { if (q.some((w) => coincide(w, p, flexible)) && q.every((w) => coincide(w, p, flexible) || coincide(w, d.titulo, flexible))) n++; });
    return (todas(d.titulo) ? 2000 : 0) + (todas(d.base) ? 1000 : 0) + n;
  }
  // Si ningún producto tiene todas las palabras: la categoría con el producto más parecido.
  function parcial(d, q) {
    const minimo = Math.max(2, Math.ceil(q.length * 0.6));
    const mejor = Math.max(0, ...[d.base, ...d.productos.map((p) => [...p, ...d.titulo])].map((h) => q.filter((w) => coincide(w, h, true)).length));
    return mejor >= minimo ? mejor : 0;
  }

  function filter() {
    const q = consulta(input.value);
    let p = datos.map(() => 1);
    if (q.length) {
      p = datos.map((d) => puntos(d, q, false));
      if (!p.some(Boolean)) p = datos.map((d) => puntos(d, q, true));
      if (!p.some(Boolean)) { p = datos.map((d) => parcial(d, q)); const m = Math.max(...p); p = p.map((x) => (x === m ? x : 0)); }
    }
    let visible = 0;
    const orden = cards.map((_, i) => i).sort((a, b) => p[b] - p[a] || a - b);
    cards.forEach((card, i) => {
      card.hidden = !p[i];
      card.style.order = q.length ? orden.indexOf(i) : '';
      if (p[i]) visible++;
    });
    const searching = input.value.trim().length > 0;
    status.textContent = searching
      ? `${visible} ${visible === 1 ? 'categoría encontrada' : 'categorías encontradas'}`
      : `${cards.length} categorías para explorar`;
    empty.hidden = visible !== 0;
    clear.hidden = !searching;
  }
  input.addEventListener('focus', cargar);
  input.addEventListener('input', () => { cargar(); filter(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); cargar(); filter(); input.blur(); });
  form.addEventListener('reset', () => { input.value = ''; filter(); input.focus(); });
  filter();
})();
