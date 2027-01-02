// =====================================================================
//  Generador del sitio de Lustracar Details. Sin dependencias.
//  Uso:  node build.mjs      -> genera la carpeta /dist lista para publicar
// =====================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './site.config.mjs';
import { galeria } from './galeria.config.mjs';
import { antesDespues } from './antes-despues.config.mjs';
import { resenas, urlGoogle } from './resenas.config.mjs';
import { bitacora } from './bitacora.config.mjs';
import { carrusel } from './carrusel.config.mjs';
import { videos } from './videos.config.mjs';
import { servicios, serviciosPrincipales, serviciosAdicionales } from './src/servicios.mjs';
import { productos } from './src/productos.mjs';
import { preguntas } from './src/preguntas.mjs';
import crypto from 'node:crypto';
// Versión por contenido: obliga al navegador a descargar CSS/JS nuevos tras cada cambio.
const verA = (f) => crypto.createHash('md5').update(fs.readFileSync(new URL('./assets/' + f, import.meta.url))).digest('hex').slice(0, 8);
const imgAD = (id, lado, sufijo = '') => `/assets/antes-despues/${id}-${lado}${sufijo}.webp?v=${verA(`antes-despues/${id}-${lado}${sufijo}.webp`)}`;
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(new URL('./static/' + f, import.meta.url))).digest('hex').slice(0, 8);

const URL_PRODUCTOS = '/productos-para-detallado-automotriz/';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const ASSETS = path.join(ROOT, 'assets');
const BASE = (process.env.SITE_URL || site.dominio).replace(/\/+$/, '');
const HOY = new Date().toISOString().slice(0, 10);
const ANIO = new Date().getFullYear();

const S = Object.fromEntries(servicios.map((s) => [s.key, s]));
const urlServicio = (k) => `/${S[k].slug}/`;

// ---------------------------------------------------------------- utilidades
const esc = (t = '') =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (h = '') => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const PEND = '[PENDIENTE';
const pend = (t) => `<span class="pendiente">[PENDIENTE: ${esc(t)}]</span>`;
const hasPend = (t) => String(t).includes(PEND);
const ext = 'target="_blank" rel="noopener"';

const missingImages = new Set();

/** Reemplaza los atajos {{...}} del contenido. */
function tpl(str = '') {
  return String(str)
    .replace(/\{\{link:(\w+)\|([^}]+)\}\}/g, (_, k, t) => {
      if (!S[k]) throw new Error(`Enlace a servicio desconocido: ${k}`);
      return `<a href="${urlServicio(k)}">${t}</a>`;
    })
    .replace(/\{\{pend:([^}]+)\}\}/g, (_, t) => pend(t))
    .replace(/\{\{cfg:(\w+)\|([^}]+)\}\}/g, (_, f, t) => (site[f] ? esc(site[f]) : pend(t)))
    .replace(/\{\{wa\|([^}]+)\}\}/g, (_, t) => `<a href="${site.whatsapp}" ${ext}>${t}</a>`)
    .replace(
      /\{\{promo\}\}/g,
      `la tienda <a href="${site.promo.url}" target="_blank" rel="sponsored noopener">${esc(site.promo.tienda)}</a> con el código <strong>${esc(site.promo.codigo)}</strong> (${esc(site.promo.descuento)} de descuento)`
    );
}
/** Igual que tpl, pero para texto plano (marcadores en texto, sin HTML). */
const tplText = (s) => stripTags(tpl(s));

/** Imagen o, si el archivo aún no existe, un recuadro con el nombre esperado. */
function img(file, alt, { w = 1200, h = 800, eager = false, cls = '', sizes = '100vw' } = {}) {
  if (fs.existsSync(path.join(ASSETS, file))) {
    const load = eager ? 'fetchpriority="high"' : 'loading="lazy"';
    return `<img src="/assets/${file}" alt="${esc(alt)}" width="${w}" height="${h}" ${load} decoding="async" class="${cls}">`;
  }
  missingImages.add(`assets/${file}`);
  return `<div class="ph ${cls}" role="img" aria-label="${esc(alt)}"><span>Foto pendiente<code>assets/${esc(file)}</code></span></div>`;
}
const exists = (f) => fs.existsSync(path.join(ASSETS, f));

/** Ancho y alto de un WebP (lee la cabecera del archivo). */
function webpSize(file) {
  const b = fs.readFileSync(path.join(ASSETS, file));
  const tipo = b.toString('ascii', 12, 16);
  if (tipo === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (tipo === 'VP8L') { const v = b.readUInt32LE(21); return { w: 1 + (v & 0x3fff), h: 1 + ((v >> 14) & 0x3fff) }; }
  return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
}

/** Carrusel de fotos reales con visor a pantalla completa. */
/** Cinta de texto que avanza sin parar hacia la derecha con los servicios. */
function cintaServicios(textos = [
  'Instalación de recubrimientos cerámicos',
  'Corrección, pulido y abrillantado de pintura',
  'Detallado de interiores y exteriores',
  'Lavado de motor',
], { etiqueta = 'Nuestros servicios', repetir = 1, cls = '' } = {}) {
  const lista = Array.from({ length: repetir }, () => textos).flat();
  const fila = (oculta) => `<ul class="cinta-fila"${oculta ? ' aria-hidden="true"' : ''}>${lista.map((t, n) => `<li${n >= textos.length ? ' aria-hidden="true"' : ''}>${esc(t)}</li>`).join('')}</ul>`;
  return `<div class="cinta${cls ? ' ' + cls : ''}" role="region" aria-label="${esc(etiqueta)}"><div class="cinta-pista">${fila(false)}${fila(true)}</div></div>`;
}

function carruselTrabajo(lista = carrusel) {
  const items = lista.filter((c) => exists(`carrusel/${c.archivo}.webp`));
  carrusel.filter((c) => !exists(`carrusel/${c.archivo}.webp`)).forEach((c) => missingImages.add(`assets/carrusel/${c.archivo}.webp`));
  if (!items.length) return '';
  const total = items.length;
  // La primera foto de la lista queda en medio, con fotos a ambos lados.
  const mitad = Math.floor(total / 2);
  const orden = [...items.slice(total - mitad), ...items.slice(0, total - mitad)];
  const slides = orden.map((c) => {
    const i = items.indexOf(c);
    const grande = `carrusel/${c.archivo}.webp`;
    const { w, h } = webpSize(grande);
    // Versiones ligeras para la página (la de 2400 px solo se abre en el visor)
    const v800 = exists(`carrusel/${c.archivo}-800.webp`) ? `/assets/carrusel/${c.archivo}-800.webp` : `/assets/${grande}`;
    const v480 = exists(`carrusel/${c.archivo}-480.webp`) ? `/assets/carrusel/${c.archivo}-480.webp` : v800;
    const load = i < 2 || i === total - 1 ? 'loading="eager"' : 'loading="lazy"';
    return `<li class="slide" data-n="${i + 1}"${i === 0 ? ' data-inicio' : ''}>
      <figure>
        <button type="button" class="slide-abrir" data-full="/assets/${grande}" aria-label="Ver en grande: ${esc(c.alt)} (foto ${i + 1} de ${total})">
          <img src="${v480}" srcset="${v480} 480w, ${v800} 800w" sizes="(min-width: 1100px) 210px, (min-width: 720px) 190px, 36vw" alt="${esc(c.alt)}" width="${w}" height="${h}" ${load} decoding="async">
        </button>
      </figure>
    </li>`;
  }).join('');
  return `<div class="carrusel" data-carrusel>
    <ul class="carrusel-pista" tabindex="0" aria-label="Fotos de nuestro trabajo. Desliza o usa las flechas del teclado para avanzar.">${slides}</ul>
    <button type="button" class="carrusel-pausa" aria-pressed="false" aria-label="Pausar el avance automático"><span class="ico-pausa" aria-hidden="true"></span></button>
    <dialog class="visor" aria-label="Foto en grande">
      <img src="" alt="">
      <p class="visor-pie"></p>
      <button type="button" class="visor-btn visor-prev" data-dir="-1" aria-label="Foto anterior">${ICON.arrow}</button>
      <button type="button" class="visor-btn visor-next" data-dir="1" aria-label="Foto siguiente">${ICON.arrow}</button>
      <button type="button" class="visor-cerrar" aria-label="Cerrar">×</button>
    </dialog>
  </div>`;
}
// ---------------------------------------------------------------- bitácora
const IMG_EXT = /\.(webp|jpe?g|png)$/i;
/** Fotos optimizadas de un trabajo: assets/bitacora/<id>/*.webp, en orden alfabético. */
function fotosDe(id) {
  const dir = path.join(ASSETS, 'bitacora', id);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => IMG_EXT.test(f)).sort().map((f) => `bitacora/${id}/${f}`);
}
const TRABAJOS = [...bitacora].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
const HAY_BITACORA = TRABAJOS.length > 0;
const URL_BITACORA = '/trabajos-realizados/';
// "Nuestros trabajos" solo se publica cuando hay al menos una foto subida.
const GALERIA = galeria.filter((g) => exists(g.foto));
const HAY_GALERIA = GALERIA.length > 0;
const ANTES_DESPUES = antesDespues.filter((p) => exists(`antes-despues/${p.id}-antes.webp`) && exists(`antes-despues/${p.id}-despues.webp`));
const URL_ANTES_DESPUES = '/antes-y-despues/';
const fechaLarga = (f) => {
  const [y, m, d] = String(f).split('-').map(Number);
  if (!y || !m || !d) return esc(f);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${d} de ${meses[m - 1]} de ${y}`;
};

/** Lee ancho y alto reales de un PNG (cabecera) para evitar saltos de diseño. */
function pngSize(file) {
  try {
    const buf = fs.readFileSync(path.join(ASSETS, file));
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  } catch {
    return { w: 160, h: 48 };
  }
}
const logoSize = () => pngSize('logo.png');

// ---------------------------------------------------------------- íconos
const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
};

// Todos los botones de WhatsApp son verdes (btn-wa), sin importar la clase que se pida.
const waBtn = (texto = 'Cotizar a domicilio vía WhatsApp', cls = 'btn btn-wa') =>
  `<a class="${cls.replace(/\bbtn-primary\b/, 'btn-wa')}" href="${site.whatsapp}" ${ext}>${ICON.wa}<span>${texto}</span></a>`;

const telHref = () => 'tel:' + site.telefono.replace(/[^\d+]/g, '');

// ---------------------------------------------------------------- datos estructurados
const NEGOCIO_ID = `${BASE}/#negocio`;
const areaServed = () =>
  site.municipios.map((m) => ({
    '@type': 'City',
    name: m,
    containedInPlace: { '@type': 'State', name: 'Nuevo León' },
  }));

function schemaNegocio() {
  const n = {
    '@type': 'AutomotiveBusiness',
    '@id': NEGOCIO_ID,
    name: site.nombre,
    slogan: site.lema,
    description:
      'Detallado automotriz a domicilio en Monterrey y su área metropolitana: recubrimiento cerámico para carros, pulido, PPF, detallado de interiores y lavado de exteriores.',
    // Temas del negocio (SEO): solo los lee Google, no se ven en la página.
    knowsAbout: ['Detallado automotriz a domicilio', 'Car detailing', 'Estética automotriz', 'Recubrimiento cerámico para carros', 'Pulido y corrección de pintura', 'Película de protección de pintura (PPF)', 'Detallado de interiores de carro'],
    url: `${BASE}/`,
    areaServed: areaServed(),
    sameAs: [site.instagram, site.tiktok],
    knowsLanguage: 'es-MX',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de detallado automotriz',
      itemListElement: servicios.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@id': `${BASE}${urlServicio(s.key)}#servicio` },
      })),
    },
  };
  if (exists('logo.png')) n.logo = `${BASE}/assets/logo.png`;
  if (exists('hero-inicio.webp')) n.image = `${BASE}/assets/hero-inicio.webp`;
  else if (n.logo) n.image = n.logo;
  if (site.telefono) n.telephone = site.telefono;
  return n;
}

function schemaServicio(s) {
  const o = {
    '@type': 'Service',
    '@id': `${BASE}${urlServicio(s.key)}#servicio`,
    name: s.nombreSchema,
    serviceType: s.serviceType,
    ...(s.alias?.length ? { alternateName: s.alias } : {}),
    description: tplText(s.descripcion),
    url: `${BASE}${urlServicio(s.key)}`,
    provider: { '@id': NEGOCIO_ID },
    areaServed: areaServed(),
  };
  if (exists(s.imagen)) o.image = `${BASE}/assets/${s.imagen}`;
  if (s.key === 'ceramico') o.brand = { '@type': 'Brand', name: 'Dimension Car Care' };
  return o;
}

function schemaFAQ(faqs) {
  // Las preguntas con datos pendientes no se publican en los datos estructurados.
  const ok = faqs.filter((f) => !hasPend(tpl(f.a)));
  if (!ok.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: ok.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: tplText(f.a) },
    })),
  };
}

function schemaBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${BASE}${it.url}`,
    })),
  };
}

// ---------------------------------------------------------------- piezas de la plantilla
/** Ícono de red social a color (assets/redes/*.png) o, si no existe, el ícono de línea. */
function redIcono(red, size = 28) {
  const f = `redes/${red}.png`;
  if (exists(f)) return `<img src="/assets/${f}" alt="" width="${size}" height="${size}" class="red-icono" loading="lazy" decoding="async">`;
  return red === 'instagram' ? ICON.ig : ICON.tt;
}

function redesIconos(cls = '') {
  return `<ul class="redes ${cls}">
    <li><a href="${site.instagram}" ${ext} aria-label="Instagram de ${esc(site.nombre)}">${redIcono('instagram', 26)}</a></li>
    <li><a href="${site.tiktok}" ${ext} aria-label="TikTok de ${esc(site.nombre)}">${redIcono('tiktok', 26)}</a></li>
  </ul>`;
}

function header(actual) {
  const logo = `${exists('logo.png') ? `<img src="/assets/logo.png" alt="" width="${logoSize().w}" height="${logoSize().h}" class="brand-logo">` : esc(site.nombre)}`;
  if (!exists('logo.png')) missingImages.add('assets/logo.png');
  const cur = (u) => (actual === u ? ' aria-current="page"' : '');
  const subItems = [...serviciosPrincipales, ...serviciosAdicionales]
    .map((k) => `<li><a href="${urlServicio(k)}"${cur(urlServicio(k))}>${esc(S[k].nombre)}</a></li>`)
    .join('');
  return `<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(site.nombre)}, ir al inicio">${logo}</a>
    <p class="header-lema">Detallado &amp; Protección<br><span>Automotriz Premium</span></p>
    <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="menu">
      <span class="sr-only">Abrir menú</span><span class="bars" aria-hidden="true"></span>
    </button>
    <nav id="menu" class="site-nav" aria-label="Principal">
      <ul class="nav-list">
        <li><a href="/"${cur('/')}>Inicio</a></li>
        <li class="has-sub"><details><summary>Servicios</summary><ul class="sub">${subItems}</ul></details></li>
        <li><a href="/zonas-de-servicio/"${cur('/zonas-de-servicio/')}>Zonas</a></li>
        <li><a href="${URL_PRODUCTOS}"${cur(URL_PRODUCTOS)}>Productos</a></li>
        <li><a href="/resenas/"${cur('/resenas/')}>Reseñas</a></li>
        ${ANTES_DESPUES.length ? `<li><a href="${URL_ANTES_DESPUES}"${cur(URL_ANTES_DESPUES)}>Fotos de Antes y Después</a></li>` : ''}
        ${HAY_GALERIA ? `<li><a href="/nuestros-trabajos/"${cur('/nuestros-trabajos/')}>Nuestros trabajos</a></li>` : ''}
        ${HAY_BITACORA ? `<li><a href="${URL_BITACORA}"${cur(URL_BITACORA)}>Trabajos</a></li>` : ''}
        <li><a href="/contacto/"${cur('/contacto/')}>Contacto</a></li>
      </ul>
      ${redesIconos('nav-social')}
      ${waBtn('Cotizar', 'btn btn-primary btn-sm nav-cta')}
    </nav>
  </div>
  ${cintaServicios(['PPF en zonas específicas', 'Instalación de recubrimientos cerámicos', 'Cerámicos', 'Ceramic Coatings', 'Detallado de int. y ext.'], { etiqueta: 'Especialidades', repetir: 3, cls: 'cinta--header' })}
</header>`;
}

function footer() {
  const lista = (keys) =>
    keys.map((k) => `<li><a href="${urlServicio(k)}">${esc(S[k].nombre)}</a></li>`).join('');
  const tel = site.telefono
    ? `<li><a href="${telHref()}">${ICON.tel}<span>${esc(site.telefono)}</span></a></li>`
    : '';
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${exists('logo.png') ? `<img src="/assets/logo.png" alt="Logotipo de ${esc(site.nombre)}" width="${logoSize().w}" height="${logoSize().h}" class="footer-logo" loading="lazy">` : ''}
      <p class="footer-name">${esc(site.nombre)}</p>
      <p>${esc(site.lema)}</p>
      <p class="muted">Detallado y protección automotriz <strong>a domicilio</strong>. Vamos a tu casa u oficina en Monterrey y su área metropolitana.</p>
    </div>
    <div>
      <p class="footer-title">Servicios</p>
      <ul>${lista(serviciosPrincipales)}</ul>
    </div>
    <div>
      <p class="footer-title">Tratamientos adicionales</p>
      <ul>${lista(serviciosAdicionales)}<li><span class="muted">Polarizado: próximamente</span></li></ul>
      <p class="footer-title">Productos</p>
      <ul><li><a href="${URL_PRODUCTOS}">Productos para detallado automotriz</a></li></ul>
    </div>
    <div>
      <p class="footer-title">Contacto</p>
      <ul class="footer-contact">
        <li><a href="${site.whatsapp}" ${ext}>${ICON.wa}<span>WhatsApp</span></a></li>
        ${tel}
        <li><a href="${site.instagram}" ${ext}>${ICON.ig}<span>Instagram</span></a></li>
        <li><a href="${site.tiktok}" ${ext}>${ICON.tt}<span>TikTok</span></a></li>
        <li><a href="/zonas-de-servicio/">${ICON.pin}<span>Monterrey y área metropolitana</span></a></li>
        ${HAY_BITACORA ? `<li><a href="${URL_BITACORA}">${ICON.arrow}<span>Trabajos realizados</span></a></li>` : ''}
        ${ANTES_DESPUES.length ? `<li><a href="${URL_ANTES_DESPUES}">${ICON.arrow}<span>Fotos de Antes y Después</span></a></li>` : ''}
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p><a href="${URL_PREGUNTAS}">Preguntas frecuentes</a></p>
    <p>© ${ANIO} ${esc(site.nombre)}. Monterrey, Nuevo León.</p>
  </div>
  <div class="float-stack">
    <a class="float-btn float-ig" href="${site.instagram}" ${ext} aria-label="Síguenos en Instagram">${redIcono('instagram', 48)}</a>
    <a class="float-btn float-tt" href="${site.tiktok}" ${ext} aria-label="Síguenos en TikTok">${redIcono('tiktok', 48)}</a>
    <a class="wa-float" href="${site.whatsapp}" ${ext} aria-label="Escríbenos por WhatsApp">${ICON.wa}</a>
  </div>
</footer>`;
}

function breadcrumbNav(items) {
  return `<nav class="breadcrumb wrap" aria-label="Ruta de navegación"><ol>${items
    .map((it, i) =>
      i === items.length - 1
        ? `<li><span aria-current="page">${esc(it.name)}</span></li>`
        : `<li><a href="${it.url}">${esc(it.name)}</a></li>`
    )
    .join('')}</ol></nav>`;
}

function ogImage() {
  // Se usa JPG porque WhatsApp y Facebook no siempre muestran vistas previas en WebP.
  if (exists('og-image.jpg')) return `${BASE}/assets/og-image.jpg`;
  missingImages.add('assets/og-image.jpg');
  if (exists('logo.png')) return `${BASE}/assets/logo.png`;
  return null;
}

function preloadTags(f) {
  if (!f || !exists(f)) return '';
  const movil = f.replace(/\.webp$/, '-movil.webp');
  if (!exists(movil)) return `<link rel="preload" as="image" href="/assets/${f}" fetchpriority="high">`;
  return `<link rel="preload" as="image" href="/assets/${movil}" media="(max-width: 719px)" fetchpriority="high">
<link rel="preload" as="image" href="/assets/${f}" media="(min-width: 720px)" fetchpriority="high">`;
}

// Final de todos los títulos que salen en Google
const FIN_TITULO = ' | Detailing en MTY';

function layout({ url, titulo: tituloBase, descripcion, cuerpo, graph = [], noindex = false, ogImg = null, preloadImg = null }) {
  const titulo = noindex ? tituloBase : tituloBase + FIN_TITULO;
  const canonical = `${BASE}${url}`;
  const og = ogImage();
  const ld = { '@context': 'https://schema.org', '@graph': [schemaNegocio(), ...graph.filter(Boolean)] };
  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="${site.colorTema}">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${preloadTags(preloadImg)}
<link rel="stylesheet" href="/css/styles.css?v=${ver('css/styles.css')}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_MX">
<meta property="og:site_name" content="${esc(site.nombre)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${canonical}">
${og ? `<meta property="og:image" content="${og}">` : ''}
<meta name="twitter:card" content="${og ? 'summary_large_image' : 'summary'}">
<meta name="twitter:title" content="${esc(titulo)}">
<meta name="twitter:description" content="${esc(descripcion)}">
${og ? `<meta name="twitter:image" content="${og}">` : ''}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="/js/main.js?v=${ver('js/main.js')}" defer></script>
</head>
<body>
<a class="skip-link" href="#contenido">Saltar al contenido</a>
<aside class="aviso-bar" aria-label="Aviso"><p>Servicio a domicilio</p></aside>
${header(url)}
<main id="contenido">
${cuerpo}
</main>
${footer()}
</body>
</html>
`;
}

// ---------------------------------------------------------------- bloques reutilizables
/** Portada: en celular usa la versión vertical (-movil.webp) si existe. */
function heroMedia(imagen, alt) {
  const movil = imagen.replace(/\.webp$/, '-movil.webp');
  const base = img(imagen, alt, { w: 1600, h: 1000, eager: true, cls: 'hero-img' });
  if (!exists(imagen) || !exists(movil)) return base;
  return `<picture><source media="(max-width: 719px)" srcset="/assets/${movil}" width="900" height="1200">${base}</picture>`;
}

function hero({ imagen, alt, eyebrow, h1, lead, titulo = '', ctas, extra = '', cls = '', lateral = '', sobreTitulo = '', trasTitulo = '', trasTexto = '' }) {
  return `<section class="hero ${cls}">
  <div class="hero-media">${heroMedia(imagen, alt)}</div>
  ${lateral}
  <div class="wrap hero-content">
    ${sobreTitulo}${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    ${titulo
      ? `<p class="hero-titulo">${esc(titulo)}</p><h1 class="hero-sub">${esc(h1)}</h1>`
      : `<h1>${esc(h1)}</h1>${trasTitulo}${lead ? lead.split(/\n\s*\n/).map((t) => `<p class="lead">${tpl(t.trim())}</p>`).join('') : ''}${trasTexto}`}
    <div class="cta-row">${ctas}</div>
    ${extra}
  </div>
</section>`;
}

// Iconos del catálogo: se leen de ahí para que la web y el catálogo usen siempre los mismos
const catalogoHtml = fs.readFileSync(new URL('./static/catalogo/index.html', import.meta.url), 'utf8');
const iconoCatalogo = (k, cls = '') => {
  const m = catalogoHtml.match(new RegExp(`^ ${k}:'(.*?)',?$`, 'm'));
  if (!m) throw new Error(`No existe el icono "${k}" en el catálogo`);
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m[1]}</svg>`;
};
// Icono de cada paso, en el mismo orden que "proceso" en src/servicios.mjs
const ICONOS_PASOS = {
  interiores: ['seat', 'seat', 'bottle', 'shield'],
  exteriores: ['car', 'brush', 'wheel', 'polish'],
  pulido: ['car', 'polish', 'polish'],
  ceramico: ['car', 'polish', 'shield'],
  ceramicoInteriores: ['brush', 'seat', 'consola'],
  ppf: ['pantalla', 'film', 'drop', 'paqPpf', 'shield', 'spark'],
  faros: ['headlight', 'shield'],
  motor: ['engine', 'shield'],
  vestiduras: ['seat', 'bottle', 'brush', 'drop', 'spark'],
};
const verMas = `<span class="ver"><span class="ver-a">Ver más información</span><span class="ver-c">Ocultar información</span>${iconoCatalogo('down', 'mas')}</span>`;

// Tarjeta final con el resto de la información del servicio (importante para Google: no quitar sin que lo pidan)
const infoServicio = (s) => `<details class="paso paso--info"><summary>${iconoCatalogo('check')}<div class="tit"><p class="paso-titulo">Qué incluye, para quién es y beneficios</p>${verMas}</div></summary><div class="cuerpo prose">
      <section><h2>En qué consiste</h2>${tpl(s.queEs)}${s.seo ? `<p class="texto-seo">${tpl(s.seo)}</p>` : ''}</section>
      <section><h2>¿Para quién es?</h2>${tpl(s.paraQuien)}</section>
      <section id="incluye"><h2>¿Qué incluye?</h2><ul class="lista-check">${s.incluye.map((i) => `<li>${tpl(i)}</li>`).join('')}</ul></section>
      <section><h2>Beneficios</h2><ul class="lista-check">${s.beneficios.map((i) => `<li>${tpl(i)}</li>`).join('')}</ul></section>
      ${s.nota ? `<aside class="nota">${tpl(s.nota)}</aside>` : ''}
    </div></details>`;
// Propiedades con iconos, igual que en el catálogo. Los servicios que las tienen no llevan la tarjeta anterior.
const propiedadesServicio = (p) => `<div class="propiedades"><h2>${esc(p.titulo)}</h2><ul class="ben">${p.lista.map(([ic, t]) => `<li>${iconoCatalogo(ic)}<span>${esc(t)}</span></li>`).join('')}</ul><p class="ben-nota">${esc(p.nota)}</p></div>`;

// Proceso paso a paso con el mismo formato que los paquetes del catálogo: título del paso y botón "Ver más información".
function procesoServicio(s) {
  const iconos = ICONOS_PASOS[s.key] || [];
  if (iconos.length !== s.proceso.length) throw new Error(`Faltan iconos para los pasos de "${s.key}"`);
  const pasos = s.proceso.map((p, i) => `<details class="paso"><summary>${iconoCatalogo(iconos[i])}<div class="tit"><h3><span class="n">${String(i + 1).padStart(2, '0')} /</span> ${esc(p.t)}</h3>${p.lista ? `<ul class="piezas">${p.lista.map(([ic, t]) => `<li>${iconoCatalogo(ic)}<span>${esc(t)}</span></li>`).join('')}</ul>` : ''}${verMas}</div></summary><div class="cuerpo"><p>${tpl(p.d)}</p></div></details>`);
  return `<section class="wrap proceso" aria-labelledby="proceso-titulo">
  <h2 id="proceso-titulo">Proceso paso a paso</h2>
  <div class="proceso-lista">
    ${pasos.join('\n    ')}
    ${s.propiedades ? '' : infoServicio(s)}
  </div>
  ${s.propiedades ? propiedadesServicio(s.propiedades) : ''}
</section>`;
}

function faqBlock(faqs, titulo = 'Preguntas frecuentes') {
  return `<section class="faq" aria-labelledby="faq-titulo">
  <h2 id="faq-titulo">${titulo}</h2>
  ${faqs
    .map(
      (f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><div class="faq-a"><p>${tpl(f.a)}</p></div></details>`
    )
    .join('\n  ')}
</section>`;
}

function tarjetaServicio(k, nivel = 'h3') {
  const s = S[k];
  return `<article class="card card--${k}">
  <a class="card-link" href="${urlServicio(k)}">
    <div class="card-media">${img(s.imagen, s.imagenAlt, { w: 800, h: 600, sizes: '(min-width: 900px) 33vw, 100vw' })}</div>
    <div class="card-body">
      <${nivel} class="card-title">${esc(s.tituloTarjeta || s.nombre)}</${nivel}>
      <p>${tpl(s.resumen)}</p>
      <span class="card-more">Ver servicio ${ICON.arrow}</span>
    </div>
  </a>
</article>`;
}

function ctaFinal(titulo = '¿Listo para que tu auto se vea como debe?', texto = 'Mándanos por WhatsApp el modelo de tu auto, unas fotos y tu zona. Te respondemos con una recomendación honesta y tu cotización.') {
  return `<section class="cta-final">
  <div class="wrap">
    <h2>${titulo}</h2>
    <p>${texto}</p>
    <div class="cta-row cta-row--center">${waBtn('Cotizar a domicilio vía WhatsApp')}</div>
  </div>
</section>`;
}

// ---------------------------------------------------------------- página de servicio
function paginaServicio(s) {
  const url = urlServicio(s.key);
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: s.nombre, url },
  ];
  // Fotos del carrusel principal que corresponden a este servicio
  const fotos = (s.fotos ? s.fotos.map((f) => carrusel.find((c) => c.archivo === f)).filter(Boolean) : carrusel.filter((c) => c.servicio === s.key))
    .filter((c) => exists(`carrusel/${c.archivo}.webp`));
  const vid = videos[s.key] && exists(`videos/${videos[s.key].archivo}.mp4`) ? videos[s.key] : null;
  const videoHtml = vid
    ? `<figure class="servicio-video"><video controls playsinline preload="none" width="720" height="1280" poster="/assets/videos/${vid.archivo}-poster.webp?v=${verA(`videos/${vid.archivo}-poster.webp`)}" aria-label="${esc(vid.titulo)}"><source src="/assets/videos/${vid.archivo}.mp4?v=${verA(`videos/${vid.archivo}.mp4`)}" type="video/mp4"></video><figcaption>${esc(vid.titulo)}</figcaption></figure>`
    : '';
  // En TODAS las páginas de servicio el botón de WhatsApp va arriba del título, en el espacio que quedaba vacío
  const sobreTitulo = `<div class="cta-row cta-row--titulo">${waBtn('Cotizar a domicilio vía WhatsApp')}</div>`;
  const trasTitulo = fotos.length >= 2 || vid
    ? `${fotos.length >= 2 ? `<div class="hero-carrusel hero-carrusel--servicio" id="fotos-servicio">${carruselTrabajo(fotos)}</div>` : ''}`
    : '';
  // Servicios con video: botón → carrusel → texto → video (sin aviso flotante)
  const trasTexto = videoHtml;
  const extraChip = s.esExtra
    ? `<p class="chip">Tratamiento adicional: se contrata como complemento de un servicio de detallado</p>`
    : '';
  const cuerpo = `
${hero({
  imagen: s.fondo || s.imagen,
  alt: s.fondoAlt || s.imagenAlt,
  eyebrow: s.eyebrow,
  h1: s.h1,
  lead: s.lead,
  sobreTitulo,
  trasTitulo,
  trasTexto,
  ctas: `${waBtn('Cotizar a domicilio vía WhatsApp')}`,
  extra: extraChip,
  cls: `hero--servicio hero--wa-arriba${s.fondo ? ' hero--foto' : ''}`,
})}
${procesoServicio(s)}
${breadcrumbNav(crumbs)}
<div class="wrap layout-servicio">
  <article class="prose">
    ${faqBlock(s.faqs)}
    <p class="mas-preguntas"><a href="${urlPreguntas(s.key)}">Ver más preguntas frecuentes sobre ${esc(preguntas[s.key].boton.replace(/^(?!PPF)./, (c) => c.toLowerCase()))}</a></p>
  </article>
  <aside class="sidebar" aria-label="Cotización">
    <div class="side-card">
      <p class="side-title">Cotiza tu ${esc(s.nombre.toLowerCase())}</p>
      <p>Envíanos el modelo de tu auto, unas fotos y tu zona. Vamos a tu domicilio en Monterrey y su área metropolitana.</p>
      ${waBtn('Cotizar a domicilio vía WhatsApp', 'btn btn-primary btn-block')}
      <p class="side-small"><a href="/zonas-de-servicio/">Ver zonas de servicio</a></p>
    </div>
    <div class="side-card side-redes">
      <p class="side-title">Mira el proceso en video</p>
      <ul class="social-list">
        <li><a href="${site.instagram}" ${ext}>${ICON.ig}<span>Instagram</span></a></li>
        <li><a href="${site.tiktok}" ${ext}>${ICON.tt}<span>TikTok</span></a></li>
      </ul>
    </div>
  </aside>
</div>
${trabajosRecientes(s.key)}
<section class="section relacionados">
  <div class="wrap">
    <h2>Servicios relacionados</h2>
    <div class="grid grid-3">${s.relacionados.map((k) => tarjetaServicio(k)).join('')}</div>
  </div>
</section>
${ctaFinal()}`;
  return {
    url,
    html: layout({
      url,
      titulo: s.titulo,
      descripcion: s.descripcion,
      cuerpo,
      ogImg: s.imagen,
      preloadImg: s.fondo || s.imagen,
      graph: [schemaServicio(s), schemaFAQ(s.faqs), schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- inicio
function paginaInicio() {
  const faqs = [
    {
      q: '¿El servicio es a domicilio?',
      a: 'Sí, 100% a domicilio: vamos a tu casa u oficina en Monterrey y su área metropolitana, para que no tengas que mover tu auto ni perder tiempo esperando.',
    },
    {
      q: '¿En qué zonas trabajan?',
      a: `Atendemos ${site.municipios.slice(0, -1).join(', ')} y ${site.municipios.at(-1)}.`,
    },
    {
      q: '¿Atienden autos con varios años de uso?',
      a: 'Sí. Trabajamos con autos nuevos, seminuevos y con años. Nuestro objetivo es recuperar la apariencia de tu vehículo y ayudarte a conservarla, sin prometer lo que no se puede corregir.',
    },
    {
      q: '¿Cuánto cuesta un detallado?',
      a: 'Depende del servicio, del tamaño del auto y de su estado. Escríbenos por WhatsApp con el modelo y unas fotos y te mandamos tu cotización.',
    },
    { q: '¿Hacen lavado de carros a domicilio?', a: 'Sí. Vamos a tu casa u oficina en Monterrey y su área metropolitana con todo lo necesario: lavado y descontaminación, limpieza de interiores, pulido, cerámico y más, para autos, camionetas y cualquier tipo de vehículo. Es como un autolavado o car wash a domicilio, pero con el cuidado de un detallado profesional.' },
    { q: '¿Qué horario tienen?', a: 'Tenemos atención 24/7. Escríbenos por {{wa|WhatsApp}} a cualquier hora para cotizar o agendar.' },
  ];
  const zonas = site.municipios.map((m) => `<li>${ICON.pin}<span>${esc(m)}</span></li>`).join('');
  const cuerpo = `
${hero({
  imagen: 'hero-inicio.webp',
  alt: 'Pulido a máquina sobre la pintura negra de un carro',
  h1: 'Detallado y Protección Automotriz Premium a Domicilio en MTY',
  ctas: `<a class="btn btn-primary btn-servicios" href="#servicios"><img src="/assets/logo.png" alt="" width="194" height="160" class="btn-logo">Conocer nuestros servicios a domicilio en MTY</a>${waBtn('Cotizar y agendar servicio a domicilio en MTY', 'btn btn-wa')}${botonMercadoLibre()}`,
  lateral: `<div class="hero-carrusel">${carruselTrabajo()}${cintaServicios()}</div>`,
  cls: 'hero--inicio',
})}
${seccionResenas()}
${ANTES_DESPUES.length ? `<div class="antes-despues-cta"><div class="wrap"><a class="ad-promo" href="${URL_ANTES_DESPUES}">
  <span class="ad-promo-img" aria-hidden="true"><img src="${imgAD(ANTES_DESPUES[0].id, 'antes', '-600')}" alt="" width="600" height="800" loading="lazy" decoding="async"><img src="${imgAD(ANTES_DESPUES[0].id, 'despues', '-600')}" alt="" width="600" height="800" loading="lazy" decoding="async" class="ad-promo-desp"><span class="ad-promo-linea"><span></span></span><span class="ad-promo-tag">Antes</span><span class="ad-promo-tag ad-promo-tag--d">Después</span></span>
  <span class="ad-promo-txt"><span class="ad-promo-eyebrow">Resultados reales</span><strong>Ver fotos de Antes y Después</strong><span class="ad-promo-sub">Desliza la línea y compara cómo quedaron los autos que detallamos.</span><span class="ad-promo-cta">Ver las fotos <span aria-hidden="true">→</span></span></span>
</a></div></div>` : ''}
<section class="lema-inicio"><div class="wrap"><p class="lead">Renovamos y protegemos tu vehículo. Llegamos a <strong>toda</strong> el área metropolitana.</p></div></section>
${franjaMarcas()}
<section class="section" id="servicios" aria-label="Servicios">
  <div class="wrap">
    <aside class="paquetes-cta" aria-label="Paquetes premium">
      <div class="paquetes-texto">
        <p class="paquetes-titulo">Manejamos paquetes de servicio que incluyen lo siguiente:</p>
      </div>
    </aside>
    <div class="grid grid-3">${['ceramico', 'ceramicoInteriores', ...serviciosPrincipales.filter((k) => !k.startsWith('ceramico'))].map((k) => tarjetaServicio(k)).join('')}</div>
    <h2 class="subhead">Tratamientos adicionales</h2>
    <p class="muted">Se contratan como complemento de un servicio de detallado.</p>
    <div class="grid grid-3">${serviciosAdicionales.map((k) => tarjetaServicio(k)).join('')}</div>
    <div class="proximamente">
      <p><span class="chip chip--soft">Próximamente</span> <strong>Polarizado.</strong> Si te interesa, pregúntanos por WhatsApp.</p>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="t-como">
  <div class="wrap">
    <p class="eyebrow">Cómo trabajamos</p>
    <h2 id="t-como">Tu auto como nuevo, sin moverte de casa</h2>
    <ol class="steps">
      <li><span class="step-n">1</span><h3>Escríbenos</h3><p>Mándanos por WhatsApp el modelo de tu auto, unas fotos y tu zona.</p></li>
      <li><span class="step-n">2</span><h3>Te recomendamos</h3><p>Te decimos qué necesita tu auto y qué resultado puedes esperar, sin venderte de más.</p></li>
      <li><span class="step-n">3</span><h3>Vamos a tu domicilio</h3><p>Agendamos el día y hacemos el trabajo donde está tu auto, en tu casa u oficina.</p></li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="t-porque">
  <div class="wrap">
    <p class="eyebrow">Por qué Lustracar</p>
    <h2 id="t-porque">Más que un lavado: recuperamos y protegemos</h2>
    <div class="grid grid-2 features">
      <div class="feature"><h3>Vamos a donde estás</h3><p>Llevamos el detallado a tu casa u oficina, con todo el equipo y los productos.</p></div>
      <div class="feature"><h3>Recuperar y conservar</h3><p>Primero devolvemos la apariencia de tu auto; después lo protegemos con <a href="${urlServicio('ceramico')}">recubrimientos cerámicos</a> y <a href="${urlServicio('ppf')}">PPF</a> para que dure.</p></div>
      <div class="feature"><h3>Honestidad ante todo</h3><p>Te decimos qué se puede corregir y qué no. Por ejemplo, un <a href="${urlServicio('pulido')}">pulido</a> no borra un rayón que llega al primer, y te lo vamos a decir.</p></div>
      <div class="feature"><h3>Para cualquier auto</h3><p>Nuevos, seminuevos y con años: cada uno tiene algo que recuperar o algo que proteger.</p></div>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="t-zonas">
  <div class="wrap">
    <p class="eyebrow">Zonas de servicio</p>
    <h2 id="t-zonas">Detallado a domicilio en Monterrey y su área metropolitana</h2>
    <ul class="zonas-list">${zonas}</ul>
    <p><a class="link-arrow" href="/zonas-de-servicio/">Conoce cómo funciona el servicio a domicilio ${ICON.arrow}</a></p>
  </div>
</section>

<section class="section section--alt" aria-labelledby="t-redes">
  <div class="wrap">
    <p class="eyebrow">Síguenos</p>
    <h2 id="t-redes">Mira nuestros trabajos en redes</h2>
    <p class="section-lead">Ahí subimos trabajos terminados, videos del proceso y consejos para cuidar tu auto.</p>
    <div class="grid grid-2 redes-cards">
      <a class="red-card" href="${site.instagram}" ${ext}>${redIcono('instagram', 44)}<span><strong>Instagram</strong>@lustracar_details</span>${ICON.arrow}</a>
      <a class="red-card" href="${site.tiktok}" ${ext}>${redIcono('tiktok', 44)}<span><strong>TikTok</strong>@lustracar.details</span>${ICON.arrow}</a>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap promo-card">
    <div>
      <p class="eyebrow">Promoción</p>
      <h2>${esc(site.promo.descuento)} de descuento en ${esc(site.promo.tienda)}</h2>
      <p>Usa el código <strong>${esc(site.promo.codigo)}</strong> en la tienda en línea de ${esc(site.promo.tienda)} y consigue productos para mantener tu auto entre cada detallado.</p>
    </div>
    <div class="cta-row">
      <button type="button" class="btn btn-ghost promo-code" data-copy="${esc(site.promo.codigo)}" aria-label="Copiar el código ${esc(site.promo.codigo)}">Copiar código ${esc(site.promo.codigo)}</button>
      <a class="btn btn-primary" href="${site.promo.url}" target="_blank" rel="sponsored noopener">Ir a la tienda ${ICON.arrow}</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap narrow">${faqBlock(faqs)}</div>
</section>
${ctaFinal()}`;
  return {
    url: '/',
    html: layout({
      url: '/',
      titulo: 'Detallado y Protección Automotriz a Domicilio en Monterrey',
      descripcion:
        'Detallado automotriz y detailing a domicilio en Monterrey y San Pedro: detallado de interiores de carro, cerámico, pulido, PPF y lavado. Cotiza por WhatsApp.',
      cuerpo,
      ogImg: 'hero-inicio.webp',
      preloadImg: 'hero-inicio.webp',
      graph: [
        { '@type': 'WebSite', '@id': `${BASE}/#sitio`, name: site.nombre, url: `${BASE}/`, inLanguage: 'es-MX', publisher: { '@id': NEGOCIO_ID } },
        schemaFAQ(faqs),
      ],
    }),
  };
}

// ---------------------------------------------------------------- zonas
const TEXTO_ZONAS = {
  Monterrey: 'Todo el municipio, en tu casa u oficina.',
  'San Pedro Garza García': 'Detallado y protección premium en tu casa u oficina.',
  'San Nicolás de los Garza': 'Interiores, exteriores y protección a domicilio.',
  Guadalupe: 'Llevamos el detallado completo hasta tu cochera.',
  Apodaca: 'Detallado y protección a domicilio.',
  'Santa Catarina': 'Limpieza, pulido y cerámico donde está tu auto.',
  'General Escobedo': 'Detallado de interiores y exteriores a domicilio.',
  Santiago: 'Detallado y protección a domicilio en Santiago.',
  'Juárez': 'Detallado y protección a domicilio en Juárez.',
};

function paginaZonas() {
  const url = '/zonas-de-servicio/';
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Zonas de servicio', url },
  ];
  const faqs = [
    {
      q: '¿Pueden trabajar en el estacionamiento de mi oficina o edificio?',
      a: 'En muchos casos sí, siempre que la administración del lugar lo permita. Cuéntanos dónde está tu auto al cotizar y lo revisamos contigo.',
    },
  ];
  const cards = site.municipios
    .map(
      (m) => `<article class="zona-card"><h3>${ICON.pin}<span>${esc(m)}</span></h3><p>${esc(
        TEXTO_ZONAS[m] || `Llevamos nuestro servicio de detallado a domicilio a ${m}.`
      )}</p></article>`
    )
    .join('');
  const cuerpo = `
${breadcrumbNav(crumbs)}
<div class="wrap narrow prose">
  <section>
    <h1>Zonas de servicio a domicilio en Monterrey</h1>
    <p>Vamos a tu casa u oficina con todo lo necesario para tu <a href="${urlServicio('interiores')}">detallado de interiores</a>, <a href="${urlServicio('exteriores')}">lavado y descontaminación</a>, <a href="${urlServicio('pulido')}">pulido</a> o <a href="${urlServicio('ceramico')}">recubrimiento cerámico</a>.</p>
  </section>
  <section>
    <h2>Municipios que atendemos</h2>
    <div class="zonas-grid">${cards}</div>
    <p>¿Tu colonia o municipio no aparece? ${tpl('{{wa|Escríbenos por WhatsApp}}')} y lo revisamos.</p>
  </section>
  ${faqBlock(faqs)}
</div>
${ctaFinal('¿Estás en Monterrey o su área metropolitana?', 'Escríbenos por WhatsApp con tu zona y el modelo de tu auto, y agendamos.')}`;
  return {
    url,
    html: layout({
      url,
      titulo: 'Zonas: lavado y detallado de carros a domicilio en Monterrey',
      descripcion:
        'Lavado y detallado de carros a domicilio en Monterrey, San Pedro, San Nicolás, Guadalupe, Apodaca, Santa Catarina, Escobedo, Santiago y Juárez.',
      cuerpo,
      ogImg: 'hero-zonas.webp',
      graph: [schemaFAQ(faqs), schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- galería
function parGaleria(g) {
  const s = S[g.servicio];
  const t = g.titulo;
  const limpio = (x) => (hasPend(x) ? pend(x.replace(/^\[PENDIENTE:\s*|\]$/g, '')) : esc(x));
  return `<figure class="par">
  <div class="par-foto">${img(g.foto, stripTags(t), { w: 1200, h: 900, sizes: '(min-width: 900px) 33vw, 100vw' })}</div>
  <figcaption><strong>${limpio(t)}</strong>
  <span>${limpio(g.descripcion)}</span>
  ${s ? `<a href="${urlServicio(g.servicio)}">${esc(s.nombre)}</a>` : ''}</figcaption>
</figure>`;
}

// ---------------------------------------------------------------- reseñas
const G_LOGO = '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

function tarjetasResenas() {
  const estrellas = (n) => `<span class="estrellas" role="img" aria-label="${n} de 5 estrellas">${'★'.repeat(n)}<span class="estrellas-vacias">${'★'.repeat(5 - n)}</span></span>`;
  const colores = ['#1a73e8', '#188038', '#a52b31', '#b06000', '#7b1fa2', '#00796b'];
  return resenas.map((r, k) => {
    const n = Math.max(0, Math.min(5, Number(r.estrellas) || 5));
    const inicial = (r.nombre.trim()[0] || '?').toUpperCase();
    return `<li class="resena">
      <div class="resena-autor">
        <span class="resena-avatar" style="background:${colores[k % colores.length]}" aria-hidden="true">${esc(inicial)}</span>
        <span class="resena-quien"><strong>${esc(r.nombre)}</strong><span>Reseña en Google</span></span>
        ${G_LOGO}
      </div>
      ${estrellas(n)}
      ${r.texto ? `<blockquote><p>${esc(r.texto)}</p></blockquote>` : ''}
    </li>`;
  }).join('');
}

function seccionResenas() {
  const gLogo = G_LOGO;
  const boton = `<a class="btn btn-ghost btn-sm" href="${urlGoogle}" ${ext}>${gLogo}Ver reseñas en Google</a>`;
  const tarjetas = tarjetasResenas();
  const flechas = resenas.length > 1
    ? `<div class="resenas-flechas"><button type="button" class="carrusel-btn" data-dir="-1" aria-label="Reseña anterior">${ICON.arrow}</button><button type="button" class="carrusel-btn" data-dir="1" aria-label="Reseña siguiente">${ICON.arrow}</button></div>`
    : '';
  return `<section class="resenas" aria-labelledby="t-resenas" data-resenas>
  <div class="wrap">
    <div class="resenas-head">
      <div>
        <h2 id="t-resenas">Lo que dicen de nosotros</h2>
      </div>
      <div class="resenas-acciones">${flechas}${boton}</div>
    </div>
    ${resenas.length ? `<ul class="resenas-pista" tabindex="0" aria-label="Reseñas de Google. Desliza para ver más.">${tarjetas}</ul>` : ''}
  </div>
</section>`;
}

// ---------------------------------------------------------------- marcas
function franjaMarcas() {
  const items = (site.marcas || [])
    .map((m) => {
      let contenido;
      if (exists(m.archivo)) {
        const { w, h } = pngSize(m.archivo);
        contenido = `<img src="/assets/${m.archivo}" alt="${esc(m.nombre)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
      } else {
        missingImages.add(`assets/${m.archivo}`);
        contenido = `<span class="marca-texto">${esc(m.nombre)}</span>`;
      }
      return `<li>${contenido}</li>`;
    })
    .join('');
  return `<section class="marcas" aria-labelledby="t-marcas">
  <div class="wrap">
    <h2 id="t-marcas" class="marcas-titulo">Trabajamos con productos profesionales de</h2>
    <ul class="marcas-lista">${items}</ul>
    <p class="marcas-nota">Las marcas mencionadas pertenecen a sus respectivos dueños.</p>
  </div>
</section>`;
}

// ---------------------------------------------------------------- bitácora
function tarjetaTrabajo(t, { todas = true } = {}) {
  const hN = todas ? 'h2' : 'h3';
  const fotos = fotosDe(t.id);
  if (!fotos.length) missingImages.add(`assets/originales/bitacora/${t.id}/ (fotos del trabajo)`);
  const mostrar = todas ? fotos : fotos.slice(0, 1);
  const galeriaFotos = mostrar.length
    ? `<div class="trabajo-fotos${mostrar.length === 1 ? ' una' : ''}">${mostrar
        .map(
          (f, i) =>
            `<a href="/assets/${f}" ${ext} aria-label="Ver foto ${i + 1} de ${esc(t.auto)} en grande">${img(f, `${t.auto}: foto ${i + 1} del trabajo`, { w: 1200, h: 900 })}</a>`
        )
        .join('')}</div>`
    : `<div class="trabajo-fotos una">${img(`bitacora/${t.id}/01.webp`, `Fotos de ${t.auto}`, { w: 1200, h: 900 })}</div>`;
  const chips = (t.servicios || [])
    .filter((k) => S[k])
    .map((k) => `<li><a href="${urlServicio(k)}">${esc(S[k].nombre)}</a></li>`)
    .join('');
  return `<article class="trabajo" id="${esc(t.id)}" data-servicios="${esc((t.servicios || []).join(' '))}">
  ${galeriaFotos}
  <div class="trabajo-info">
    <p class="trabajo-meta"><time datetime="${esc(t.fecha)}">${fechaLarga(t.fecha)}</time>${t.zona ? ` · ${esc(t.zona)}` : ''}</p>
    <${hN}>${esc(t.auto)}</${hN}>
    ${t.descripcion ? `<p>${esc(t.descripcion)}</p>` : ''}
    ${chips ? `<ul class="trabajo-servicios">${chips}</ul>` : ''}
    ${!todas && fotos.length > 1 ? `<a class="link-arrow" href="${URL_BITACORA}#${esc(t.id)}">Ver las ${fotos.length} fotos ${ICON.arrow}</a>` : ''}
  </div>
</article>`;
}

function trabajosRecientes(key) {
  const lista = TRABAJOS.filter((t) => (t.servicios || []).includes(key)).slice(0, 3);
  if (!lista.length) return '';
  return `<section class="section" aria-labelledby="t-recientes">
  <div class="wrap">
    <h2 id="t-recientes">Trabajos recientes de ${esc(S[key].nombre.toLowerCase())}</h2>
    <div class="grid grid-3">${lista.map((t) => tarjetaTrabajo(t, { todas: false })).join('')}</div>
    <p><a class="link-arrow" href="${URL_BITACORA}">Ver todos los trabajos ${ICON.arrow}</a></p>
  </div>
</section>`;
}

function paginaBitacora() {
  const url = URL_BITACORA;
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Trabajos realizados', url },
  ];
  const usados = [...new Set(TRABAJOS.flatMap((t) => t.servicios || []))].filter((k) => S[k]);
  const filtros = usados.length > 1
    ? `<div class="filtros" role="group" aria-label="Filtrar por servicio">
      <button type="button" class="filtro" data-filtro="" aria-pressed="true">Todos (${TRABAJOS.length})</button>
      ${usados
        .map((k) => {
          const n = TRABAJOS.filter((t) => (t.servicios || []).includes(k)).length;
          return `<button type="button" class="filtro" data-filtro="${k}" aria-pressed="false">${esc(S[k].nombre)} (${n})</button>`;
        })
        .join('')}
    </div>`
    : '';
  const contenido = HAY_BITACORA
    ? `${filtros}<div class="trabajos">${TRABAJOS.map((t) => tarjetaTrabajo(t)).join('')}</div>`
    : `<p class="muted">Muy pronto publicaremos aquí nuestros trabajos. Mientras tanto, síguenos en <a href="${site.instagram}" ${ext}>Instagram</a>.</p>`;
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap">
    <p class="eyebrow">Bitácora</p>
    <h1>Trabajos realizados de detallado automotriz en Monterrey</h1>
    <p class="section-lead">Registro de los autos que hemos detallado y protegido a domicilio en Monterrey y su área metropolitana: fecha, servicio, zona y fotos de cada trabajo.</p>
    ${contenido}
  </div>
</section>
${ctaFinal('¿Quieres que tu auto sea el siguiente?')}`;
  return {
    url,
    noSitemap: !HAY_BITACORA,
    html: layout({
      url,
      titulo: 'Trabajos realizados | Detallado automotriz en Monterrey',
      descripcion:
        'Bitácora de trabajos de Lustracar Details: detallado de interiores, pulido, cerámico, PPF y más, hechos a domicilio en Monterrey y su área metropolitana.',
      cuerpo,
      noindex: !HAY_BITACORA,
      graph: [schemaBreadcrumb(crumbs)],
    }),
  };
}

function paginaGaleria() {
  const url = '/nuestros-trabajos/';
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Nuestros trabajos', url },
  ];
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap">
    <p class="eyebrow">Resultados reales</p>
    <h1>Algunos de nuestros trabajos de detallado en Monterrey</h1>
    <p class="section-lead">Algunos de los autos que hemos detallado y protegido. Más trabajos en <a href="${site.instagram}" ${ext}>Instagram</a> y <a href="${site.tiktok}" ${ext}>TikTok</a>.</p>
    <div class="galeria">${GALERIA.map(parGaleria).join('')}</div>
  </div>
</section>
${ctaFinal('¿Quieres este resultado en tu auto?')}`;
  return {
    url,
    html: layout({
      url,
      titulo: 'Nuestros trabajos | Detallado automotriz en Monterrey',
      descripcion:
        'Algunos de los autos que hemos detallado a domicilio en Monterrey: interiores, pulido, cerámico, PPF, faros y más, con lo que se le hizo a cada uno.',
      cuerpo,
      graph: [schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- antes y después
function comparador(p, i) {
  const s = p.servicio && S[p.servicio];
  const foto = (lado, cls) =>
    `<img src="${imgAD(p.id, lado)}" srcset="${imgAD(p.id, lado, '-600')} 600w, ${imgAD(p.id, lado)} 900w" sizes="(min-width: 1100px) 360px, (min-width: 700px) 45vw, 92vw" alt="${esc(`${lado === 'antes' ? 'Antes' : 'Después'}: ${p.alt}`)}" width="900" height="1200" ${i < 2 ? '' : 'loading="lazy" '}decoding="async" class="${cls}" draggable="false">`;
  return `<figure class="ba${i === 0 ? ' activo' : ''}" id="comparacion-${i + 1}">
  <div class="ba-cmp" style="--pos:50%">
    ${foto('antes', 'ba-img')}
    ${foto('despues', 'ba-img ba-despues')}
    <span class="ba-tag ba-tag--antes" aria-hidden="true">Antes</span>
    <span class="ba-tag ba-tag--despues" aria-hidden="true">Después</span>
    <span class="ba-linea" aria-hidden="true"><span class="ba-boton"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>
    <input class="ba-rango" type="range" min="0" max="100" value="50" aria-label="${esc(`Comparar antes y después: ${p.titulo}`)}" aria-valuetext="50% después">
  </div>
  <figcaption><strong>${esc(p.titulo)}</strong>${s ? ` <a href="${urlServicio(p.servicio)}">${esc(s.nombre)}</a>` : ''}</figcaption>
  ${p.evidencia ? `<a class="ba-evidencia" href="${esc(p.evidencia)}" ${ext}>${redIcono('instagram', 32)}<span><strong>Ver evidencia en nuestras historias</strong><small>Mira el proceso real en Instagram</small></span>${ICON.arrow}</a>` : ''}
</figure>`;
}

function paginaAntesDespues() {
  const url = URL_ANTES_DESPUES;
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Fotos de Antes y Después', url },
  ];
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap">
    <p class="eyebrow">Resultados reales</p>
    <h1 class="sr-only">Fotos de Antes y Después</h1>
    <p class="ba-instrucciones">Desliza la línea para ver el antes y el después. Toca los números para cambiar de foto.</p>
    <p class="sr-only">Mueve la línea del centro hacia la izquierda o hacia la derecha para comparar cómo estaba cada parte del auto antes y cómo quedó después de nuestro detallado a domicilio en Monterrey. Más trabajos en <a href="${site.instagram}" ${ext}>Instagram</a> y <a href="${site.tiktok}" ${ext}>TikTok</a>.</p>
    <div class="ba-visor">
      <div class="ba-tabs" role="group" aria-label="Elige qué antes y después ver">${ANTES_DESPUES.map((p, i) => `<button type="button" class="ba-tab" data-ba="${i}" aria-pressed="${i === 0}" aria-controls="comparacion-${i + 1}"><span class="sr-only">Ver comparación </span>${i + 1}<span class="sr-only">: ${esc(p.titulo)}</span></button>`).join('')}</div>
      <div class="ba-grid">${ANTES_DESPUES.map(comparador).join('')}</div>
      <p class="ba-ayuda">Arrastra la línea para comparar</p>
    </div>
  </div>
</section>
${ctaFinal('¿Quieres este resultado en tu auto?')}`;
  return {
    url,
    html: layout({
      url,
      titulo: 'Fotos de Antes y Después de detallado automotriz',
      descripcion:
        'Compara el antes y el después de autos que hemos detallado a domicilio en Monterrey: exteriores, interiores de piel, rines, motores y pulido de pintura.',
      cuerpo,
      graph: [schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- contacto
function paginaContacto() {
  const url = '/contacto/';
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Contacto', url },
  ];
  const tel = site.telefono
    ? `<a class="btn btn-ghost btn-block" href="${telHref()}">${ICON.tel}<span>Llamar al ${esc(site.telefono)}</span></a>`
    : '';
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap">
    <p class="eyebrow">Contacto</p>
    <h1>Escríbenos para ver nuestro catálogo de paquetes de servicio</h1>
    <div class="grid grid-2">
      <div class="side-card">
        <h2 class="side-title">WhatsApp</h2>
        <p>Ver paquetes de servicio y agendar cita.</p>
        ${waBtn('Escribir por WhatsApp', 'btn btn-primary btn-block')}
      </div>
      ${tel ? `<div class="side-card">
        <h2 class="side-title">Teléfono</h2>
        <p>Si prefieres llamar:</p>
        ${tel}
      </div>` : ''}
      <div class="side-card">
        <h2 class="side-title">Redes sociales</h2>
        <p>Trabajos recientes, videos del proceso y consejos de cuidado.</p>
        <ul class="social-list">
          <li><a href="${site.instagram}" ${ext}>${redIcono('instagram', 28)}<span>@lustracar_details</span></a></li>
          <li><a href="${site.tiktok}" ${ext}>${redIcono('tiktok', 28)}<span>@lustracar.details</span></a></li>
        </ul>
      </div>
      <div class="side-card${tel ? '' : ' side-card--ancha'}">
        <h2 class="side-title">Datos útiles</h2>
        <dl class="datos">
          <dt>Servicio</dt><dd>A domicilio</dd>
          <dt>Zona</dt><dd><a href="/zonas-de-servicio/">Monterrey y área metropolitana</a></dd>
          <dt>Horario</dt><dd>Atención 24/7</dd>
        </dl>
      </div>
    </div>
    <div class="promo-card promo-card--inline">
      <p><strong>${esc(site.promo.descuento)} de descuento</strong> en <a href="${site.promo.url}" target="_blank" rel="sponsored noopener">${esc(site.promo.tienda)}</a> con el código <strong>${esc(site.promo.codigo)}</strong>.</p>
    </div>
  </div>
</section>`;
  return {
    url,
    html: layout({
      url,
      titulo: 'Contacto: Lustracar Details, detallado a domicilio',
      descripcion:
        'Cotiza tu detallado automotriz a domicilio por WhatsApp. Atendemos Monterrey y su área metropolitana. Síguenos en Instagram y TikTok.',
      cuerpo,
      graph: [schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- reseñas
// ---------------------------------------------------------------- preguntas frecuentes (sección aparte)
const URL_PREGUNTAS = '/preguntas-frecuentes/';
const urlPreguntas = (k) => `${URL_PREGUNTAS}${preguntas[k].slug}/`;
const ICONO_PREGUNTAS = { interiores: 'seat', exteriores: 'car', pulido: 'polish', ceramico: 'shield', ceramicoInteriores: 'consola', ppf: 'film', faros: 'headlight', motor: 'engine', vestiduras: 'brush' };

// Índice: un botón por servicio que despliega sus preguntas; cada una abre su respuesta.
function paginaPreguntas() {
  const url = URL_PREGUNTAS;
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Preguntas frecuentes', url },
  ];
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap preguntas">
    <h1>Preguntas frecuentes sobre detallado y detailing a domicilio</h1>
    <p class="muted">Elige un servicio para ver sus preguntas.</p>
    ${servicios.map((s) => {
      const p = preguntas[s.key];
      return `<details class="paso"><summary>${iconoCatalogo(ICONO_PREGUNTAS[s.key])}<div class="tit"><h2 class="paso-titulo">${esc(p.boton)}</h2><span class="ver"><span class="ver-a">Ver preguntas</span><span class="ver-c">Ocultar preguntas</span>${iconoCatalogo('down', 'mas')}</span></div></summary><div class="cuerpo"><ul>${p.lista.map(([q], i) => `<li><a href="${urlPreguntas(s.key)}#p${i + 1}">${esc(q)}</a></li>`).join('')}</ul></div></details>`;
    }).join('\n    ')}
  </div>
</section>
${ctaFinal()}`;
  return {
    url,
    html: layout({
      url,
      titulo: 'Preguntas frecuentes de detallado automotriz a domicilio',
      descripcion: 'Respuestas claras sobre detallado de interiores y exteriores, pulido, cerámico, PPF, faros, motor y vestiduras de carro a domicilio en Monterrey.',
      cuerpo,
      graph: [schemaBreadcrumb(crumbs)],
    }),
  };
}

function paginaPreguntasServicio(s) {
  const p = preguntas[s.key];
  if (!p || p.lista.length < 10) throw new Error(`Faltan preguntas de "${s.key}" en src/preguntas.mjs`);
  const url = urlPreguntas(s.key);
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Preguntas frecuentes', url: URL_PREGUNTAS },
    { name: p.boton, url },
  ];
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap preguntas">
    <h1>${esc(p.h1)}</h1>
    <div class="faq">
      ${p.lista.map(([q, a], i) => `<details class="faq-item" id="p${i + 1}"><summary><h2>${esc(q)}</h2></summary><div class="faq-a"><p>${tpl(a)}</p></div></details>`).join('\n      ')}
    </div>
    <div class="cta-row">
      ${waBtn('Cotizar a domicilio vía WhatsApp', 'btn btn-wa')}
      <a class="btn btn-ghost" href="${urlServicio(s.key)}">Ver el servicio</a>
    </div>
    <p class="mas-preguntas"><a href="${URL_PREGUNTAS}">Ver preguntas de otros servicios</a></p>
  </div>
</section>`;
  return {
    url,
    html: layout({
      url,
      titulo: p.titulo,
      descripcion: p.descripcion,
      cuerpo,
      graph: [schemaFAQ(p.lista.map(([q, a]) => ({ q, a }))), schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- página de reseñas
function paginaResenas() {
  const url = '/resenas/';
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Reseñas', url },
  ];
  const cuerpo = `
${breadcrumbNav(crumbs)}
<section class="section section--top">
  <div class="wrap">
    <p class="eyebrow">Opiniones en Google</p>
    <h1>Reseñas de algunos de nuestros clientes</h1>
    <div class="cta-row">
      <a class="btn btn-ghost" href="${urlGoogle}" ${ext}>${G_LOGO}Ver todas las reseñas en Google</a>
      ${waBtn('Cotizar y agendar vía WhatsApp', 'btn btn-wa')}
    </div>
    ${resenas.length ? `<ul class="resenas-grid" aria-label="Reseñas de Google">${tarjetasResenas()}</ul>` : ''}
  </div>
</section>
${ctaFinal()}`;
  return {
    url,
    html: layout({
      url,
      titulo: 'Reseñas de clientes de Lustracar Details',
      descripcion:
        'Opiniones reales en Google de nuestros clientes de detallado automotriz a domicilio en Monterrey: interiores, lavado, pulido y protección para tu vehículo.',
      cuerpo,
      graph: [schemaBreadcrumb(crumbs)],
    }),
  };
}

// ---------------------------------------------------------------- productos (Mercado Libre)
function botonMercadoLibre() {
  return `<a class="btn-ml" href="https://www.mercadolibre.com.mx/social/shoeclinicmty" target="_blank" rel="sponsored noopener">
  <span class="btn-ml-logo" aria-hidden="true"><img src="/assets/marcas/mercado-libre-icono.webp" alt="" width="46" height="46"><img class="btn-ml-gorro" src="/assets/marcas/gorrito.webp" alt="" width="200" height="125"></span>
  <span class="btn-ml-texto"><strong>Conseguir los productos que usamos y miles de opciones más.</strong></span>
</a>`;
}

function paginaProductos() {
  const url = URL_PRODUCTOS;
  const crumbs = [
    { name: 'Inicio', url: '/' },
    { name: 'Productos para detallado automotriz', url },
  ];
  const faqs = [
    {
      q: '¿Qué productos necesito para lavar mi carro en casa?',
      a: 'Lo básico es un shampoo o jabón para carro de pH neutro, dos cubetas, una manopla de microfibra y toallas de secado. Si quieres un acabado más profesional, suma un cañón de espuma, un limpiador de rines, un abrillantador de llantas y una cera o un sellador cerámico.',
    },
    {
      q: '¿Dónde se compran estos productos?',
      a: 'Cada categoría te lleva a una lista de productos en Mercado Libre, con envío a todo México. Son productos, accesorios y máquinas que usamos o recomendamos para lavado y detailing.',
    },
    {
      q: '¿Qué diferencia hay entre una cera y un recubrimiento cerámico?',
      a: 'La cera de carnauba da brillo y protección por poco tiempo. Un recubrimiento cerámico forma una capa mucho más dura y duradera que repele el agua y la suciedad. Si prefieres que lo apliquemos nosotros, conoce nuestro {{link:ceramico|recubrimiento cerámico a domicilio}}.',
    },
  ];
  const tarjetas = productos
    .map(
      (p) => `<article class="producto-card" data-busca="${esc(`${p.descripcion} ${p.seo}`)}">
  <div class="producto-img"><img src="/assets/${p.imagen}" alt="${esc(p.titulo)} para detallado automotriz" loading="lazy" decoding="async"></div>
  <div class="producto-copy">
    <h2>${esc(p.titulo)}</h2>
    <p>${esc(p.resumen)}</p>
    <a class="producto-link" href="${esc(p.enlace)}" target="_blank" rel="sponsored noopener" aria-label="Ver catálogo: ${esc(p.titulo)}">Ver catálogo <span aria-hidden="true">↗</span></a>
  </div>
</article>`
    )
    .join('\n');
  const cuerpo = `
${breadcrumbNav(crumbs)}
<div class="catalogo">
  <header class="catalogo-head wrap">
    <a class="catalogo-volver" href="/">← Regresar a la página principal</a>
    <h1 class="sr-only">Los mejores productos para detallado automotriz en un solo lugar</h1>
    <form class="catalogo-buscar" role="search">
      <label for="catalogo-q">¿Qué productos buscas?</label>
      <div class="catalogo-fila">
        <input id="catalogo-q" type="search" name="categoria" placeholder="Escribe justo aquí…" enterkeyhint="search" autocomplete="off" aria-controls="catalogo-lista">
        <button type="submit" aria-label="Buscar"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button>
      </div>
      <button type="reset" class="catalogo-limpiar" hidden>Ver todas las categorías</button>
    </form>
    <div class="catalogo-estado sr-only" role="status" aria-live="polite"></div>
  </header>
  <div class="wrap">
    <p class="catalogo-vacio" hidden>No encontramos esa categoría. Prueba con otra palabra, como “llantas”, “jabones” o “cerámicos”.</p>
    <section id="catalogo-lista" class="catalogo-grid" aria-label="Categorías de productos">
${tarjetas}
    </section>
    <div class="catalogo-pie">
      <a class="catalogo-volver" href="/">← Regresar a la página principal</a>
      <a class="catalogo-arriba" href="#">Volver arriba ↑</a>
    </div>
    <div class="narrow">
      <p class="texto-seo">Productos de detailing, productos para lavar carros y productos de detallado automotriz que usamos y recomendamos: shampoo y jabón para carro, ceras, selladores y recubrimientos cerámicos, pulimentos, microfibras, abrillantadores de llantas y plásticos, limpiadores de interiores, vidrios y piel, y máquinas como hidrolavadoras, pulidoras, aspiradoras y limpiadoras a vapor. Todo en Mercado Libre, con envío a todo México.</p>
      ${faqBlock(faqs)}
      <details class="faq-item catalogo-detalle"><summary>Más información de cada categoría</summary><div class="faq-a">
${productos.map((p) => `<p><strong>${esc(p.titulo)}.</strong> ${esc(p.descripcion)} ${esc(p.seo)}</p>`).join('\n')}
      </div></details>
    </div>
  </div>
</div>
<script src="/js/productos.js?v=${ver('js/productos.js')}" data-indice="/js/productos-indice.json?v=${ver('js/productos-indice.json')}" defer></script>`;
  const lista = {
    '@type': 'CollectionPage',
    '@id': `${BASE}${url}#catalogo`,
    name: 'Productos para detallado automotriz y lavado de autos',
    url: `${BASE}${url}`,
    inLanguage: 'es-MX',
    isPartOf: { '@id': `${BASE}/#sitio` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: productos.length,
      itemListElement: productos.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.titulo,
        description: `${p.descripcion} ${p.seo}`,
        url: p.enlace,
        image: `${BASE}/assets/${p.imagen}`,
      })),
    },
  };
  return {
    url,
    html: layout({
      url,
      titulo: 'Productos para detallado y lavado de autos',
      descripcion:
        'Productos de detailing que usamos: shampoo y jabón para carro, ceras, cerámicos, pulimentos, microfibras, pulidoras, hidrolavadoras y más en Mercado Libre.',
      cuerpo,
      graph: [lista, schemaBreadcrumb(crumbs), schemaFAQ(faqs)],
    }),
  };
}

// ---------------------------------------------------------------- 404
function pagina404() {
  const cuerpo = `
<section class="section section--top">
  <div class="wrap narrow center">
    <p class="eyebrow">Error 404</p>
    <h1>No encontramos esta página</h1>
    <p class="section-lead">Puede que el enlace haya cambiado. Estos son nuestros servicios:</p>
    <ul class="lista-404">${servicios.map((s) => `<li><a href="${urlServicio(s.key)}">${esc(s.nombre)}</a></li>`).join('')}</ul>
    <div class="cta-row cta-row--center"><a class="btn btn-ghost" href="/">Ir al inicio</a>${waBtn('Escribir por WhatsApp')}</div>
  </div>
</section>`;
  return {
    url: '/404.html',
    file: '404.html',
    noSitemap: true,
    html: layout({ url: '/404.html', titulo: 'Página no encontrada | Lustracar Details', descripcion: 'La página que buscas no existe.', cuerpo, noindex: true }),
  };
}

// ---------------------------------------------------------------- construcción
function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'originales') continue; // las fotos originales no se publican
    const a = path.join(src, e.name);
    const b = path.join(dst, e.name);
    e.isDirectory() ? copyDir(a, b) : fs.copyFileSync(a, b);
  }
}

/** El catálogo de paquetes usa las mismas fotos, en el mismo orden, que el carrusel de la página principal. */
function ponerFotosEnCatalogo() {
  const f = path.join(DIST, 'catalogo/index.html');
  const html = fs.readFileSync(f, 'utf8');
  const marca = '/*FOTOS_CARRUSEL*/[]';
  if (!html.includes(marca)) throw new Error('Falta la marca de fotos en static/catalogo/index.html');
  const fotos = carrusel
    .filter((c) => exists(`carrusel/${c.archivo}.webp`))
    .map((c) => [`/assets/carrusel/${c.archivo}${exists(`carrusel/${c.archivo}-480.webp`) ? '-480' : ''}.webp`, esc(c.alt)]);
  fs.writeFileSync(f, html.replace(marca, () => JSON.stringify(fotos).replace(/</g, '\\u003c')));
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  copyDir(path.join(ROOT, 'static'), DIST);
  copyDir(ASSETS, path.join(DIST, 'assets'));
  ponerFotosEnCatalogo();

  const paginas = [
    paginaInicio(),
    ...servicios.map(paginaServicio),
    paginaZonas(),
    paginaProductos(),
    paginaResenas(),
    ...(HAY_GALERIA ? [paginaGaleria()] : []),
    paginaBitacora(),
    ...(ANTES_DESPUES.length ? [paginaAntesDespues()] : []),
    paginaContacto(),
    paginaPreguntas(),
    ...servicios.map(paginaPreguntasServicio),
    pagina404(),
  ];

  const reporte = [];
  for (const p of paginas) {
    const file = p.file || (p.url === '/' ? 'index.html' : path.join(p.url, 'index.html'));
    const out = path.join(DIST, file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, p.html);
    const pend = [...p.html.matchAll(/\[PENDIENTE: ([^\]]+)\]/g)].map((m) => m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
    if (pend.length) reporte.push({ url: p.url, pend: [...new Set(pend)] });
  }

  // sitemap.xml
  const urls = paginas.filter((p) => !p.noSitemap);
  fs.writeFileSync(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${BASE}${p.url}</loc><lastmod>${HOY}</lastmod></url>`).join('\n')}
</urlset>
`
  );

  // robots.txt
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);

  // Reporte de pendientes
  const md = [
    '# Pendientes del sitio',
    '',
    `_Generado automáticamente por \`node build.mjs\` el ${HOY}. No lo edites a mano: llena los datos y vuelve a generar._`,
    '',
    '## Datos que aparecen como [PENDIENTE] en las páginas',
    '',
    ...reporte.flatMap((r) => [`### ${r.url}`, ...r.pend.map((t) => `- ${t}`), '']),
    '## Imágenes que faltan en /assets',
    '',
    ...[...missingImages].sort().map((f) => `- \`${f}\``),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(ROOT, 'PENDIENTES.md'), md);

  console.log(`✔ ${paginas.length} páginas generadas en /dist`);
  console.log(`✔ sitemap.xml con ${urls.length} URL · robots.txt`);
  console.log(`• Marcadores [PENDIENTE] en ${reporte.length} páginas · ${missingImages.size} imágenes faltantes`);
  console.log('  Revisa PENDIENTES.md para la lista completa.');
}

build();
