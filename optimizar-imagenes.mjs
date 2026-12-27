// =====================================================================
//  OPTIMIZADOR DE IMÁGENES
//  1. Pon tus fotos originales (JPG, PNG o WebP, del tamaño que sean) en
//     /assets/originales/ con el nombre de la tabla de abajo (sin importar
//     la extensión). Ej.: assets/originales/hero-inicio.jpg
//  2. Pon tu logo como assets/originales/logo.png (de preferencia con fondo transparente).
//     Logos de marcas: assets/originales/marcas/vonixx.png, dimension-car-care.png, meguiars.png, chemical-guys.png
//     Bitácora: assets/originales/bitacora/<id-del-trabajo>/ (todas las fotos de ese trabajo)
//  3. Corre:  npm install   (solo la primera vez)
//            node optimizar-imagenes.mjs
//  Resultado: WebP optimizados en /assets, logo.png ligero y og-image.jpg
//  (la imagen que se ve al compartir el sitio en WhatsApp o en redes).
// =====================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'assets', 'originales');
const OUT = path.join(ROOT, 'assets');
const EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff'];

// nombre base -> tamaño final (ancho x alto, recorte centrado)
const TAMANOS = {
  'hero-inicio': [1600, 1000],
  'hero-zonas': [1600, 1000],
  'servicio-interiores': [1200, 800],
  'servicio-exteriores': [1200, 800],
  'servicio-pulido': [1200, 800],
  'servicio-ceramico': [1200, 800],
  'servicio-ceramico-interiores': [1200, 800],
  'servicio-ppf': [1200, 800],
  'servicio-faros': [1200, 800],
  'servicio-motor': [1200, 800],
  'servicio-vestiduras': [1200, 800],
};
const GALERIA = [1200, 900];

// Encuadre manual para fotos verticales: altura (0 = arriba, 1 = abajo) donde está
// lo importante de la foto. Si una foto no está aquí, el recorte es automático.
const ENCUADRE = {
  'hero-inicio': 0.56,
  'hero-zonas': 0.5,
  'servicio-interiores': 0.42,
  'servicio-exteriores': 0.42,
  'servicio-pulido': 0.58,
  'servicio-ceramico': 0.45,
  'servicio-vestiduras': 0.58,
  'servicio-motor': 0.6,
  'servicio-faros': 0.55,
  'servicio-ppf': 0.45,
};
// Carrusel: se conserva la foto completa, en la máxima resolución disponible (lado largo hasta 2400 px)
// y una versión de 800 px de ancho para celulares.
const CARRUSEL_MAX = 2400;
// Versión vertical para celular (portadas): proporción 3:4
const MOVIL = [900, 1200];

/** Recorta a la proporción tw:th centrado en la altura indicada (sin agrandar). */
async function recortar(entrada, destino, tw, th, centro) {
  const img = sharp(entrada).rotate();
  const m = await img.metadata();
  const W = m.autoOrient?.width || m.width, H = m.autoOrient?.height || m.height;
  let cw = W, ch = Math.round((W * th) / tw);
  if (ch > H) { ch = H; cw = Math.round((H * tw) / th); }
  const left = Math.round((W - cw) / 2);
  const top = Math.max(0, Math.min(H - ch, Math.round(centro * H - ch / 2)));
  const ow = Math.min(tw, cw), oh = Math.round((ow * th) / tw);
  await sharp(entrada).rotate().extract({ left, top, width: cw, height: ch }).resize(ow, oh).webp({ quality: 88, smartSubsample: true }).toFile(destino);
  return [ow, oh];
}

if (!fs.existsSync(SRC)) {
  fs.mkdirSync(SRC, { recursive: true });
  console.log('Creé la carpeta assets/originales/. Pon ahí tus fotos y vuelve a correr este script.');
  process.exit(0);
}

const archivos = fs.readdirSync(SRC, { recursive: true }).filter((f) => EXTS.includes(path.extname(f).toLowerCase()));
let n = 0;

for (const rel of archivos) {
  const entrada = path.join(SRC, rel);
  const base = rel.slice(0, -path.extname(rel).length).replace(/\\/g, '/');
  const nombre = path.basename(base);
  if (nombre.includes('original')) continue; // copias de respaldo

  if (nombre === 'logo') {
    // Logo ligero para el encabezado (alto máx. 160 px, se muestra a 40-48 px)
    await sharp(entrada).resize({ height: 160, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'logo.png'));
    // Imagen para compartir en redes (1200x630): logo centrado sobre fondo oscuro
    const logo = await sharp(entrada).resize({ width: 760, height: 380, fit: 'inside', withoutEnlargement: true }).toBuffer();
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#A52B31' } }) // rojo de la marca
      .composite([{ input: logo, gravity: 'center' }])
      .jpeg({ quality: 86 })
      .toFile(path.join(OUT, 'og-image.jpg'));
    console.log('✔ logo.png y og-image.jpg');
    n++;
    continue;
  }

  // Íconos de redes sociales: PNG cuadrado de 128 px
  if (base.startsWith('redes/')) {
    const destino = path.join(OUT, `${base}.png`);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    await sharp(entrada).resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9 }).toFile(destino);
    console.log(`✔ ${path.relative(ROOT, destino)}`);
    n++;
    continue;
  }

  // Logos de marcas: PNG transparente, alto máx. 160 px
  if (base.startsWith('marcas/')) {
    const destino = path.join(OUT, `${base}.png`);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    await sharp(entrada).trim().resize({ height: 160, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(destino);
    console.log(`✔ ${path.relative(ROOT, destino)}`);
    n++;
    continue;
  }

  // Antes y después: 900x1200 (3:4) y versión de 600 px para celulares
  if (base.startsWith('antes-despues/')) {
    const grande = path.join(OUT, `${base}.webp`);
    const chica = path.join(OUT, `${base}-600.webp`);
    fs.mkdirSync(path.dirname(grande), { recursive: true });
    await sharp(entrada).rotate().resize(900, 1200, { fit: 'cover' }).webp({ quality: 82, smartSubsample: true }).toFile(grande);
    await sharp(entrada).rotate().resize(600, 800, { fit: 'cover' }).webp({ quality: 80, smartSubsample: true }).toFile(chica);
    console.log(`✔ ${path.relative(ROOT, grande)}`);
    n++;
    continue;
  }

  if (base.startsWith('carrusel/')) {
    const grande = path.join(OUT, `${base}.webp`);
    const chica = path.join(OUT, `${base}-800.webp`);
    fs.mkdirSync(path.dirname(grande), { recursive: true });
    await sharp(entrada).rotate().resize({ width: CARRUSEL_MAX, height: CARRUSEL_MAX, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 90, smartSubsample: true }).toFile(grande);
    await sharp(entrada).rotate().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 85, smartSubsample: true }).toFile(chica);
    await sharp(entrada).rotate().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 82, smartSubsample: true }).toFile(path.join(OUT, `${base}-480.webp`));
    const m = await sharp(grande).metadata();
    console.log(`✔ ${path.relative(ROOT, grande)}  (${m.width}x${m.height})`);
    n++;
    continue;
  }

  let tam = TAMANOS[nombre];
  let destino = path.join(OUT, `${nombre}.webp`);
  if (base.startsWith('galeria/') || base.startsWith('bitacora/')) {
    tam = GALERIA;
    destino = path.join(OUT, `${base}.webp`);
    // En la bitácora puede haber muchas fotos: no reprocesa las que ya están al día
    if (fs.existsSync(destino) && fs.statSync(destino).mtimeMs > fs.statSync(entrada).mtimeMs) continue;
  }
  if (!tam) {
    console.log(`• Omití "${rel}": el nombre no coincide con ninguna imagen esperada.`);
    continue;
  }
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  // Versión vertical para celular de las portadas y fotos de servicio
  if (TAMANOS[nombre] && !base.startsWith('galeria/')) {
    const movil = path.join(OUT, `${nombre}-movil.webp`);
    const m0 = await sharp(entrada).metadata();
    if (m0.height > m0.width) await recortar(entrada, movil, MOVIL[0], MOVIL[1], ENCUADRE[nombre] ?? 0.5);
    else if (fs.existsSync(movil)) fs.rmSync(movil);
  }
  if (ENCUADRE[nombre] !== undefined) {
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    const [w, h] = await recortar(entrada, destino, tam[0], tam[1], ENCUADRE[nombre]);
    console.log(`✔ ${path.relative(ROOT, destino)}  (${w}x${h}, encuadre manual)`);
    n++;
    continue;
  }
  // Nunca agranda: si la foto original es más chica, se recorta a la misma proporción sin estirarla.
  const meta = await sharp(entrada).rotate().metadata();
  const escala = Math.min(1, (meta.autoOrient?.width || meta.width) / tam[0], (meta.autoOrient?.height || meta.height) / tam[1]);
  const [w, h] = [Math.round(tam[0] * escala), Math.round(tam[1] * escala)];
  await sharp(entrada).rotate().resize(w, h, { fit: 'cover', position: 'attention' }).webp({ quality: 88, smartSubsample: true }).toFile(destino);
  const kb = Math.round(fs.statSync(destino).size / 1024);
  console.log(`✔ ${path.relative(ROOT, destino)}  (${w}x${h}, ${kb} KB)`);
  n++;
}

console.log(`\n${n} imágenes listas. Ahora corre:  node build.mjs`);
