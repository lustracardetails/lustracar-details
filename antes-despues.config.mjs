// =====================================================================
//  FOTOS DE ANTES Y DESPUÉS (comparador con divisor deslizable)
//  1. Pon las fotos originales en /assets/originales/antes-despues/ con el
//     nombre <id>-antes.jpg y <id>-despues.jpg (misma proporción, idealmente 3:4 vertical).
//  2. Agrega el par a esta lista.
//  3. Corre:  node optimizar-imagenes.mjs && node build.mjs
//  "servicio" (opcional) enlaza a la página del servicio: interiores, exteriores,
//  pulido, ceramico, ppf, faros, motor, vestiduras.
// =====================================================================

export const antesDespues = [
  { id: '10-pulido-gris', titulo: 'Pulido de pintura', servicio: 'pulido', alt: 'pintura gris de un auto, antes con rayones circulares y después pulida',
    evidencia: 'https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MTAxNjI0MTA1MTU2OTEy?story_media_id=4057360392123694373&dmpr=MWFkdHN4eXY4ZDRncw==' },
  { id: '01-lincoln', titulo: 'Exterior de camioneta', servicio: 'exteriores', alt: 'frente de una camioneta Lincoln gris' },
  { id: '02-asiento', titulo: 'Asiento de piel', servicio: 'interiores', alt: 'asiento de piel blanco y negro' },
  { id: '03-rin-vw', titulo: 'Rin y llanta', servicio: 'exteriores', alt: 'rin y llanta de un Volkswagen negro' },
  { id: '04-motor-vw', titulo: 'Motor', servicio: 'motor', alt: 'motor de un Volkswagen negro' },
  { id: '05-cajuela', titulo: 'Cajuela negra', servicio: 'pulido', alt: 'cajuela de pintura negra, antes con rayones finos y después pulida' },
  { id: '06-motor-audi', titulo: 'Motor', servicio: 'motor', alt: 'motor de un Audi blanco' },
  { id: '07-rin-suv', titulo: 'Rin y llanta', servicio: 'exteriores', alt: 'rin y llanta de una camioneta blanca' },
  { id: '08-rin-honda', titulo: 'Rin y llanta', servicio: 'exteriores', alt: 'rin y llanta de un Honda plateado' },
  { id: '09-consola', titulo: 'Consola de negro piano', servicio: 'interiores', alt: 'consola central de negro piano de un Audi RS, antes con rayones finos y después pulida' },
];
