// =====================================================================
//  GALERÍA "NUESTROS TRABAJOS" (una foto del vehículo después del servicio)
//  1. Sube tus fotos (WebP, idealmente 1200 x 900 px) a /assets/galeria/
//  2. Edita, agrega o borra elementos de esta lista.
//  3. Corre:  node build.mjs
//  Si una foto no existe, el sitio muestra un recuadro con el nombre esperado.
//  "servicio" debe ser uno de: interiores, exteriores, pulido, ceramico, ppf,
//  faros, motor, vestiduras (sirve para enlazar a la página del servicio).
// =====================================================================

export const galeria = [
  {
    servicio: 'pulido',
    titulo: '[PENDIENTE: auto, ej. "Mazda 3 2019 negro"]',
    descripcion: '[PENDIENTE: qué se hizo, ej. "Corrección de pintura y cerámico de 2 años"]',
    foto: 'galeria/01.webp',
  },
  {
    servicio: 'interiores',
    titulo: '[PENDIENTE: auto]',
    descripcion: '[PENDIENTE: qué se hizo]',
    foto: 'galeria/02.webp',
  },
  {
    servicio: 'faros',
    titulo: '[PENDIENTE: auto]',
    descripcion: '[PENDIENTE: qué se hizo]',
    foto: 'galeria/03.webp',
  },
  {
    servicio: 'vestiduras',
    titulo: '[PENDIENTE: auto]',
    descripcion: '[PENDIENTE: qué se hizo]',
    foto: 'galeria/04.webp',
  },
  {
    servicio: 'exteriores',
    titulo: '[PENDIENTE: auto]',
    descripcion: '[PENDIENTE: qué se hizo]',
    foto: 'galeria/05.webp',
  },
  {
    servicio: 'motor',
    titulo: '[PENDIENTE: auto]',
    descripcion: '[PENDIENTE: qué se hizo]',
    foto: 'galeria/06.webp',
  },
];
