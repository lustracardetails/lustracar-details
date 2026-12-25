// Lee las listas de afiliado de Mercado Libre (src/productos.mjs) y guarda los nombres de todos los
// productos en static/js/productos-indice.json. Solo lo usa el buscador de la página de productos:
// los nombres no aparecen en las tarjetas ni en el HTML.
// Uso: node actualizar-indice-productos.mjs            (cuando cambien las listas: empieza de cero)
//      node actualizar-indice-productos.mjs --sumar    (vuelve a leer y añade lo que haya faltado)
// Conviene correr --sumar un par de veces después: Mercado Libre omite productos distintos según el momento.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFile, writeFile } from 'node:fs/promises';
import { productos } from './src/productos.mjs';

const correr = promisify(execFile);
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
const bajar = async (url) => {
  for (let i = 0; i < 3; i++) {
    const { stdout } = await correr('curl', ['-sL', '--max-time', '30', '-A', UA, url], { maxBuffer: 2e7 }).catch(() => ({ stdout: '' }));
    if (stdout.includes('"totalItems":')) return stdout;
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error(`No se pudo leer ${url}`);
};
// Extrae el arreglo JSON que sigue a "polycards": contando corchetes fuera de las cadenas.
const tarjetas = (html) => {
  const marca = '"polycards":';
  const ini = html.indexOf(marca);
  if (ini < 0) return [];
  let i = ini + marca.length, nivel = 0, texto = false;
  const desde = i;
  for (; i < html.length; i++) {
    const c = html[i];
    if (texto) { if (c === '\\') i++; else if (c === '"') texto = false; }
    else if (c === '"') texto = true;
    else if (c === '[') nivel++;
    else if (c === ']' && --nivel === 0) break;
  }
  return JSON.parse(html.slice(desde, i + 1));
};
const limpio = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nombre = (c) => {
  const de = (tipo) => c.components.find((x) => x.type === tipo)?.[tipo]?.text?.trim() || '';
  const titulo = de('title'), marca = de('brand');
  return marca && !limpio(titulo).includes(limpio(marca)) ? `${titulo} ${marca}` : titulo;
};

let anunciados = 0, leidos = 0;
const leer = async (p) => {
  const primera = await bajar(p.enlace);
  const total = Number(primera.match(/"totalItems":(\d+)/)[1]);
  const base = primera.match(/"http_url":"(https:\/\/www\.mercadolibre\.com\.mx\/social\/[^"?]*)/)[1];
  // Mercado Libre no devuelve siempre los mismos productos: se repite la lectura y se junta todo,
  // hasta que dos vueltas seguidas no traigan nada nuevo (máximo 10 vueltas).
  const porId = new Map();
  for (let vuelta = 0, sinNuevos = 0; vuelta < 10 && sinNuevos < 2 && porId.size < total; vuelta++) {
    const antes = porId.size;
    for (let n = 1; n <= Math.ceil(total / 16); n++) {
      const html = n === 1 && !vuelta ? primera : await bajar(`${base}?page=${n}`);
      for (const c of tarjetas(html)) porId.set(c.metadata.id, nombre(c));
    }
    sinNuevos = porId.size === antes ? sinNuevos + 1 : 0;
  }
  const nombres = [...new Set([...porId.values()].filter(Boolean))].sort((x, y) => x.localeCompare(y, 'es'));
  if (!nombres.length) throw new Error(`Lista vacía: ${p.titulo}`);
  anunciados += total;
  leidos += porId.size;
  console.log(`${String(nombres.length).padStart(3)} nombres, ${porId.size} de ${total} productos · ${p.titulo}`);
  return nombres;
};
const indice = [];
for (let i = 0; i < productos.length; i += 5) indice.push(...(await Promise.all(productos.slice(i, i + 5).map(leer))));
// Mismo orden que las tarjetas.
const RUTA = 'static/js/productos-indice.json';
if (process.argv.includes('--sumar')) {
  const previo = JSON.parse(await readFile(RUTA, 'utf8'));
  indice.forEach((l, i) => { indice[i] = [...new Set([...l, ...(previo[i] || [])])].sort((x, y) => x.localeCompare(y, 'es')); });
}
await writeFile(RUTA, JSON.stringify(indice));
console.log(`✔ ${indice.flat().length} nombres en ${indice.length} categorías (${leidos} de ${anunciados} productos de las listas)`);
