// =====================================================================
//  CONFIGURACIÓN GENERAL DEL SITIO: Lustracar Details
//  Aquí cambias los datos del negocio. Después corre:  node build.mjs
//  Los campos vacíos ('') se muestran en el sitio como [PENDIENTE: ...]
// =====================================================================

export const site = {
  nombre: 'Lustracar Details',

  // Dominio final, SIN diagonal al final. Ej.: 'https://lustracardetails.com'
  dominio: 'https://lustracardetailsmty.com',

  lema: 'Recuperamos la apariencia de tu vehículo y te ayudamos a conservarla.',

  // ---- Contacto ----
  whatsapp: 'https://wa.me/message/KRME7DKJA56XJ1',
  // Sin teléfono: el contacto es solo por WhatsApp. Si algún día tienes uno,
  // ponlo aquí (ej. '+52 81 1234 5678') y aparecerá en el pie y en Contacto.
  telefono: '',
  instagram: 'https://www.instagram.com/lustracar_details/',
  tiktok: 'https://www.tiktok.com/@lustracar.details',

  // ---- Datos de operación (si los dejas vacíos aparecen como pendientes) ----
  // Horario: atención 24/7 (está escrito directo en Inicio y Contacto).

  // ---- Promoción de la barra superior ----
  promo: {
    codigo: 'LUSTRACAR',
    descuento: '10%',
    tienda: 'Vonixx Nuevo León',
    url: 'https://vonixx-nl.com/discount/LUSTRACAR',
  },

  // ---- Zonas que atiendes (el orden se respeta en el sitio) ----
  municipios: [
    'Monterrey',
    'San Pedro Garza García',
    'San Nicolás de los Garza',
    'Guadalupe',
    'Apodaca',
    'Santa Catarina',
    'General Escobedo',
    'Santiago',
    'Juárez',
  ],

  // ---- Marcas de productos que usas (franja de la página de inicio) ----
  // Pon cada logo (PNG con fondo transparente) en assets/originales/marcas/ con el nombre
  // indicado y corre: node optimizar-imagenes.mjs. Mientras no exista, se muestra el nombre en texto.
  marcas: [
    { nombre: 'Vonixx', archivo: 'marcas/vonixx.png' },
    { nombre: 'Dimension Car Care', archivo: 'marcas/dimension-car-care.png' },
    { nombre: "Meguiar's", archivo: 'marcas/meguiars.png' },
    { nombre: 'Chemical Guys', archivo: 'marcas/chemical-guys.png' },
  ],

  colorTema: '#121314',
};
