// =====================================================================
//  CONTENIDO DE LAS PÁGINAS DE SERVICIO
//  Atajos que el generador reemplaza:
//    {{link:clave|texto}}   -> enlace interno a otro servicio (clave = key)
//    {{pend:texto}}         -> marcador visible [PENDIENTE: texto]
//    {{cfg:campo|texto}}    -> dato de site.config.mjs; si está vacío, [PENDIENTE: texto]
//    {{wa|texto}}           -> enlace a WhatsApp
//    {{promo}}              -> enlace a la tienda Vonixx con el código
// =====================================================================

export const servicios = [
  // -------------------------------------------------------------------
  {
    key: 'interiores',
    slug: 'detallado-de-interiores-monterrey',
    nombre: 'Detallado de interiores',
    tituloTarjeta: 'Detallado, desinfección y limpieza profunda de interiores',
    nombreSchema: 'Detallado y limpieza profunda de interiores a domicilio',
    serviceType: 'Detallado automotriz de interiores',
    palabraClave: 'detallado de interiores Monterrey',
    titulo: 'Detallado de interiores a domicilio en Monterrey',
    descripcion:
      'Detallado de interior de carro a domicilio en Monterrey: limpieza profunda de asientos, alfombra y cielo, desinfección y protección cerámica.',
    h1: 'Detallado y limpieza profunda de interiores a domicilio en Monterrey',
    eyebrow: 'Interiores',
    lead: "Limpieza, detallado, desinfección y aspirado a profundidad de todas las piezas del interior en piel, tela o vinil con su respectiva protección con base cerámica e hidratación de TODOS los plásticos, vinil y gomas del interior de hasta 10 meses de duración.",
    resumen: 'Limpieza profunda de todo el interior, sin importar el material: piel, plástico, tela, vinil o goma.',
    imagen: 'servicio-interiores.webp',
    imagenAlt: 'Detallado de interiores de un carro: limpieza con brocha del volante y el asiento de piel',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Limpieza de interiores de carro a domicilio', 'Lavado de interiores de auto', 'Estética automotriz de interiores', 'Limpieza de asientos y tapicería de vehículo', 'Detallado de interiores a domicilio en Monterrey', 'Detallado de interiores de carro', 'Detallado de interior de auto', 'Detailing de interiores', 'Limpieza profunda de interiores de carro', 'Lavado de asientos de carro a domicilio'],
    seo: 'Si buscas <strong>detallado de interior de carro a domicilio</strong>, limpieza de interiores, lavado de asientos y tapicería o detailing para el interior de tu vehículo en Monterrey, este es el servicio: vamos a tu casa u oficina, sin que tengas que llevar tu auto a un autolavado.',
    esExtra: false,
    queEs: `
      <p>Una limpieza profunda de <strong>toda la cabina, hasta el último rincón</strong>: tablero, consola, paneles, volante, asientos, alfombras y cielo. Desinfectamos cada superficie y la sellamos con una <strong>protección con base cerámica de hasta 10 meses</strong>. El resultado: un interior que se ve, se siente y huele como recién salido de agencia.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos nuevos que quieres conservar como de agencia.</li>
        <li>Seminuevos recién comprados que quieres desinfectar y empezar de cero.</li>
        <li>Autos familiares y de uso diario.</li>
      </ul>`,
    incluye: [
      'Aspirado profundo hasta el último rincón.',
      'Limpieza y detallado de tablero, consola, puertas, volante y botones.',
      'Limpieza especializada de piel, tela, vinil, plástico y goma.',
      'Desinfección de todas las superficies de contacto.',
      'Protección con base cerámica de hasta 10 meses.',
    ],
    beneficios: [
      'Un interior impecable, higiénico y con aroma a limpio.',
      'Plásticos y vinil con acabado uniforme y elegante, sin brillo grasoso.',
      'La suciedad se adhiere mucho menos y mantenerlo limpio es facilísimo.',
      'Materiales protegidos del calor y el sol de Monterrey.',
    ],
    proceso: [
      { t: "Detallado profundo y desinfección de hasta el último rincón del interior", d: "Detallado, aspirado, lavado y desinfección de <b>asientos de piel o vinil</b>; alfombra, tapetes, cielo, postes y cinturones; consolas, tablero, volante, botones, rincones, rieles, puertas, cajuela, portavasos, rejillas de ventilación, marcos, entrepuertas y gomas de puertas.<br><b>Equipo:</b> jabón desinfectante/bactericida, vapor, aspiradoras, brochas, cepillos giratorios y pistola de aire conectada a compresor. Incluye limpieza y tratamiento de piel para recuperar su apariencia, <b>sin pigmentación.</b>" },
      { t: "Lavado intensivo de asientos de tela o alfombra (en caso de aplicar)", d: "Lavado profundo de <b>asientos de tela o alfombra</b> con productos adecuados, cepillado y extracción para retirar suciedad incrustada y reducir manchas y olores. Se trabaja según el material y su estado; el resultado depende del tipo y antigüedad de las manchas. El tiempo de secado varía con la ventilación y las condiciones ambientales." },
      { t: "Piel limpia, acondicionada y mate", d: "Limpieza y tratamiento para recuperar la apariencia y el color visible de la piel. Incluye acondicionado de piel. <b>No incluye pigmentación ni reteñido.</b>" },
      { t: "Protección cerámica de 10 meses de duración en todos los plásticos y gomas del interior", d: "Protección cerámica, hidratación y acondicionado de <b>todos los plásticos, vinil y gomas interiores durante 10 meses</b>. Ayuda frente a rayos UV, agua, suciedad y contaminación. Incluye <b>acondicionado de piel</b>, acabado <b>mate</b> en plásticos, piel y vinil y <b>aromatizante de regalo.</b>" },
    ],
    nota: `<p>¿Asientos de piel? Agrega un {{link:ceramicoInteriores|cerámico para piel}} y mantenlos como nuevos por más tiempo.</p>`,
    faqs: [
      {
        q: '¿Hacen detallado de interior de carro a domicilio en Monterrey?',
        a: 'Sí. Limpiamos el interior de tu carro o camioneta en tu casa u oficina: asientos, alfombra, cielo, tablero, consola y cajuela. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿Cuánto dura la protección del interior?',
        a: 'La protección con base cerámica dura hasta 10 meses. El tiempo real depende del uso del auto, de cuánto sol le da y de cómo se limpie después.',
      },
      {
        q: '¿Sirve para asientos de piel?',
        a: 'Sí. La piel se limpia con productos y técnicas pensados para ella, sin resecarla. Si quieres una protección más duradera para la piel, puedes agregar un cerámico específico para esa superficie.',
      },
      {
        q: '¿Se quitan todas las manchas de los asientos de tela?',
        a: 'Si es necesario, lavamos los asientos de tela y la tapicería con inyección-succión, que limpia por dentro de la fibra. Aun así, algunas manchas muy viejas o de tinta pueden no salir por completo; te lo decimos con honestidad al revisar el auto.',
      },
      {
        q: '¿Cuánto tiempo tarda?',
        a: 'Depende del tamaño del auto y de qué tan sucio esté el interior. Al cotizar por WhatsApp te damos un tiempo estimado.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'El precio depende del tamaño del vehículo y de su estado. Mándanos por WhatsApp el modelo de tu auto y unas fotos del interior y te cotizamos.',
      },
    ],
    relacionados: ['vestiduras', 'exteriores', 'ceramico'],
  },

  // -------------------------------------------------------------------
  {
    key: 'exteriores',
    slug: 'lavado-y-descontaminacion-de-exteriores-monterrey',
    nombre: 'Lavado y descontaminación de exteriores',
    tituloTarjeta: 'Lavado, detallado y descontaminación de exteriores',
    nombreSchema: 'Detallado, lavado y descontaminación profunda de exteriores',
    serviceType: 'Detallado automotriz de exteriores',
    palabraClave: 'detallado de exteriores Monterrey',
    titulo: 'Detallado exterior y lavado de carros a domicilio en Monterrey',
    descripcion:
      'Detallado de exteriores y lavado de carros a domicilio en Monterrey: descontaminación de pintura, manchas de agua, chapopote, insectos y rines.',
    h1: 'Lavado y detallado de exteriores a domicilio en Monterrey',
    eyebrow: 'Exteriores',
    lead: "Retiramos contaminación férrica, manchas de agua, oxidación superficial, chapopote, insectos, heces de ave, residuos grasos y suciedad adherida de TODAS las piezas del exterior.",
    resumen: 'Retiro de contaminación férrica, manchas de agua, chapopote, insectos y suciedad adherida. Mucho más que un lavado.',
    imagen: 'servicio-exteriores.webp',
    imagenAlt: 'Lavado a mano de un carro a domicilio con guante de microfibra y espuma',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de carros a domicilio', 'Autolavado a domicilio', 'Car wash a domicilio', 'Lavado de autos y camionetas', 'Descontaminación de pintura automotriz', 'Detallado de exteriores a domicilio en Monterrey', 'Detallado exterior de carro', 'Lavado de camionetas a domicilio', 'Quitar manchas de agua del carro'],
    seo: 'Si buscas <strong>lavado de carros a domicilio</strong>, un autolavado, car wash o detailing que vaya hasta tu casa en Monterrey, aquí lo tienes, y más completo: además de lavar tu auto o camioneta, descontaminamos la pintura para que tu vehículo quede limpio de verdad.',
    esExtra: false,
    queEs: `
      <p>Lavado a mano con <strong>descontaminación profunda de todo el exterior</strong>: retiramos partículas de hierro incrustadas, manchas de agua, chapopote, insectos, savia y excremento de ave. Tu pintura queda <strong>suave al tacto, limpia de verdad y lista</strong> para un {{link:pulido|pulido}} o un {{link:ceramico|recubrimiento cerámico}}.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos que se sienten ásperos o se ven opacos aunque se laven seguido.</li>
        <li>Autos con manchas de agua, chapopote o puntos de óxido superficial.</li>
        <li>Cualquier auto antes de pulido, cerámico o PPF.</li>
      </ul>`,
    incluye: [
      'Lavado a mano de carrocería, rines, llantas, vidrios y molduras.',
      'Retiro de contaminación férrica incrustada.',
      'Retiro de manchas de agua, chapopote, insectos y excremento de ave.',
      'Secado con microfibras de alta calidad.',
    ],
    beneficios: [
      'Pintura lisa como vidrio y con muchísimo más brillo.',
      'Rines, vidrios y molduras impecables.',
      'Frena el daño de contaminantes agresivos antes de que marquen el barniz.',
      'La base perfecta para pulir o proteger.',
    ],
    proceso: [
      { t: "Lavado y descontaminación profunda y detallada de todas las piezas del exterior", d: "<b>Qué retiramos:</b> contaminación férrica, manchas de agua, oxidación superficial, chapopote, insectos, heces de ave, residuos grasos y suciedad adherida.<br><b>Dónde:</b> pintura, cristales, rines, llantas, plásticos, parrilla, insignias, faros, calipers, birlos, estribos, espejos, placas, gomas, manijas, escapes, tapa de gasolina, tolvas, entrepuertas y defensas delanteras, traseras y laterales, de plástico u otros materiales." },
      { t: "Proceso y herramientas", d: "<b>Cómo:</b> prelavado alcalino y lavado de contacto con shampoo pH neutro; ácido automotriz cuando es adecuado, descontaminante férrico y clay pad suave. Hidrolavadora, espumadora, aire a presión, microfibras, brochas y aplicadores suaves para trabajar los rincones." },
      { t: "Protección cerámica de 4 meses en llantas y 10 meses en todos los plásticos y gomas exteriores", d: "<b>En llantas:</b> hidratador, abrillantador y protector con base cerámica de <b>4 meses de duración</b>. <b>En todos los plásticos y gomas exteriores, tolvas, defensas y guarda limpiaparabrisas:</b> protector con base cerámica de <b>10 meses de duración</b>, con repelencia al agua y ayuda frente a rayos UV, resequedad, tierra y contaminación." },
      { t: "Pulido localizado de detalles específicos", d: "Eliminación de sarro y pulido de <b>escapes, placas, cromos, insignias y cavidades de las manijas de todas las puertas</b>. Tratamiento de rayones, microrayones y oxidación para recuperar el brillo. <b>No incluye pulido ni corrección general de pintura.</b>" },
    ],
    nota: `<p>¿Quieres llevarlo al siguiente nivel? Combínalo con un {{link:pulido|pulido}} y sella el resultado con un {{link:ceramico|recubrimiento cerámico}}.</p>`,
    faqs: [
      {
        q: '¿Hacen lavado y detallado de exteriores a domicilio?',
        a: 'Sí. Lavamos, descontaminamos y detallamos el exterior de tu carro o camioneta en tu casa u oficina. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿En qué se diferencia de un lavado normal?',
        a: 'Un lavado quita el polvo y la suciedad suelta. La descontaminación retira lo que se queda pegado a la pintura: partículas de hierro, manchas de agua, chapopote y residuos que el jabón no saca.',
      },
      {
        q: '¿La descontaminación quita los rayones?',
        a: 'No. Retira suciedad adherida, pero los rayones, los hologramas y las marcas grabadas en el barniz se corrigen con pulido.',
      },
      {
        q: '¿Es seguro para mi pintura?',
        a: 'Sí. Usamos productos diseñados para cada tipo de contaminante, que se aplican y se enjuagan sin agredir el barniz.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Depende del tamaño y del estado del auto. Escríbenos por WhatsApp con el modelo y unas fotos y te cotizamos.',
      },
    ],
    relacionados: ['pulido', 'ceramico', 'motor'],
  },

  // -------------------------------------------------------------------
  {
    key: 'pulido',
    slug: 'pulido-y-correccion-de-pintura-monterrey',
    nombre: 'Pulido y corrección de pintura',
    nombreSchema: 'Corrección, pulido y abrillantado de pintura',
    serviceType: 'Pulido y corrección de pintura automotriz',
    palabraClave: 'pulido de autos Monterrey',
    titulo: 'Pulido y corrección de pintura a domicilio en Monterrey',
    descripcion:
      'Pulido, abrillantado y corrección de pintura de carro a domicilio en Monterrey: detailing para quitar opacidad, hologramas y rayones finos.',
    h1: 'Pulido, abrillantado y corrección de pintura a domicilio en Monterrey',
    eyebrow: 'Pulido',
    lead: "Eliminamos pintura opaca, hologramas, microrrayones y rayones con pulido a máquina para traer un brillo espejo. Buscamos corregir del 90 al 95% de los microrrayones y defectos, según el estado de la pintura.",
    resumen: 'Pulido a máquina contra pintura opaca, hologramas y microrrayones. La corrección completa busca eliminar del 90 al 95% de los defectos corregibles.',
    imagen: 'servicio-pulido.webp',
    imagenAlt: 'Pulidora trabajando sobre la pintura de un carro para quitar microrrayones',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Pulido de carro', 'Pulido de autos a domicilio', 'Quitar rayones de la pintura del carro', 'Pulido y encerado de vehículo', 'Abrillantado de pintura automotriz', 'Pulido de carro a domicilio en Monterrey', 'Corrección de pintura a domicilio', 'Abrillantado de carro a domicilio', 'Pulido de camionetas', 'Pulido de negro piano'],
    seo: 'Si buscas <strong>pulido de carro a domicilio</strong>, quitar rayones finos de la pintura o devolverle el brillo a tu auto o camioneta en Monterrey, este es el servicio: corregimos la pintura de tu vehículo en tu domicilio.',
    esExtra: false,
    queEs: `
      <p>Un <strong>pulido a máquina por etapas</strong> que nivela el barniz y elimina las “telarañas”, los hologramas y la opacidad que dejan los malos lavados y el sol. En una corrección completa eliminamos <strong>del 90 al 95% de los defectos corregibles</strong>. También pulimos <strong>rines</strong> y, como extra, el <strong>negro piano</strong> interior y exterior.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Pintura opaca o sin reflejo.</li>
        <li>Autos oscuros con telarañas visibles al sol.</li>
        <li>Antes de aplicar cerámico o PPF, o si vas a vender tu auto.</li>
      </ul>`,
    incluye: [
      'Lavado y descontaminación previos.',
      'Inspección de la pintura con iluminación profesional.',
      'Corrección completa o pulido localizado, según lo que elijas.',
      'Abrillantado final para un acabado espejo.',
      'Pulido de rines. Extra: negro piano interior y exterior.',
    ],
    beneficios: [
      'Un reflejo profundo y un color intenso, como recién pintado.',
      'Adiós a las telarañas y hologramas bajo el sol.',
      'Tu auto se ve años más nuevo.',
      'La base perfecta para un recubrimiento cerámico.',
    ],
    proceso: [
      { t: "Lavado y descontaminación profunda y detallada de todas las piezas del exterior", d: "<b>Cómo:</b> prelavado alcalino y lavado de contacto con shampoo pH neutro; ácido automotriz cuando es adecuado, descontaminante férrico y clay pad suave. Hidrolavadora, espumadora, aire a presión, microfibras, brochas y aplicadores suaves para trabajar los rincones." },
      { t: "Corrección, pulido y abrillantado de pintura y molduras de negro piano con máquinas pulidoras", d: "Pulido con máquina para corregir del <b>90 al 95%</b> de microrayones y defectos corregibles, tratar rayones, opacidad y oxidación superficial y recuperar <b>brillo espejo</b>. El resultado depende del estado de la pintura." },
      { t: "Pulido localizado de detalles específicos", d: "Eliminación de sarro y pulido de <b>escapes, placas, cromos, insignias y cavidades de las manijas de todas las puertas</b>. Tratamiento de rayones, microrayones y oxidación para recuperar el brillo." },
    ],
    nota: `<p>Protege el resultado con un {{link:ceramico|recubrimiento cerámico}} y las zonas más expuestas con {{link:ppf|PPF}}.</p>`,
    faqs: [
      {
        q: '¿Hacen pulido, abrillantado y corrección de pintura a domicilio?',
        a: 'Sí. Llevamos la máquina pulidora y todo el material a tu casa u oficina para pulir, abrillantar y corregir la pintura de tu carro o camioneta. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿El pulido quita todos los rayones?',
        a: 'No. Elimina o reduce los defectos que están en el barniz, como microrrayones, hologramas y opacidad. Una referencia práctica: si al pasar la uña sobre el rayón esta se atora, probablemente es demasiado profundo para corregirse por completo.',
      },
      {
        q: '¿Qué diferencia hay entre una corrección completa y un pulido localizado?',
        a: 'La corrección completa trabaja toda la pintura y busca eliminar del 90 al 95% de los defectos corregibles. El pulido localizado se enfoca en las zonas más afectadas; mejora mucho la apariencia, pero no equivale a una corrección completa.',
      },
      {
        q: '¿Pulir daña la pintura?',
        a: 'Un pulido bien hecho retira una capa mínima de barniz. Por eso se hace con criterio, midiendo cuánto corregir, y no se recomienda repetirlo seguido. Lo que sí la daña son los pulidos mal hechos, que dejan hologramas.',
      },
      {
        q: '¿Pulen el negro piano?',
        a: 'Sí, como extra se puede pulir el negro piano interior y exterior. Para que no se vuelva a rayar tan fácil, también se puede proteger con PPF.',
      },
      {
        q: '¿Conviene aplicar cerámico después del pulido?',
        a: 'Sí. El cerámico protege el resultado del pulido, reduce la fricción al lavar y ayuda a que la pintura conserve su brillo por más tiempo.',
      },
    ],
    relacionados: ['exteriores', 'ceramico', 'ppf'],
  },

  // -------------------------------------------------------------------
  {
    key: 'ceramico',
    slug: 'recubrimiento-ceramico-monterrey',
    nombre: 'Recubrimiento cerámico',
    nombreSchema: 'Recubrimiento cerámico multisuperficie Dimension Car Care',
    serviceType: 'Recubrimiento cerámico automotriz',
    palabraClave: 'recubrimiento cerámico para carros en Monterrey',
    titulo: 'Recubrimiento cerámico para carros a domicilio en Monterrey',
    descripcion:
      'Cerámico para carros y camionetas a domicilio en Monterrey y San Pedro: detailing con protección cerámica de 1, 2, 5 o 7 años y brillo espejo.',
    h1: 'Recubrimiento cerámico para carros a domicilio en Monterrey',
    eyebrow: 'Cerámicos',
    lead: "Recubrimiento cerámico para carros de 1 a 7 años, en todas las piezas (Dimension Car Care). Aporta repelencia intensa al agua, ayuda a reducir la adherencia de suciedad y diversos tipos de contaminación, ofrece protección frente a rayos UV y ayuda a reducir la fricción durante el mantenimiento. En superficies brillantes, realza el acabado espejo.",
    resumen: 'Aporta repelencia intensa al agua, ayuda a reducir la adherencia de suciedad y diversos tipos de contaminación, ofrece protección frente a rayos UV y ayuda a reducir la fricción durante el mantenimiento. En superficies brillantes, realza el acabado espejo.',
    imagen: 'servicio-ceramico.webp',
    imagenAlt: 'Aplicación de recubrimiento cerámico sobre la pintura roja de un carro',
    // Fondo de la página (la tarjeta del inicio sigue usando "imagen")
    fondo: 'fondo-ceramico-7h.webp',
    fondoAlt: 'Frasco de recubrimiento cerámico Dimension Car Care 7H+ frente a una BMW X3 gris',
    // Sinónimos y frases de búsqueda (SEO): van al schema.
    alias: ['Recubrimiento cerámico para carros', 'Cerámico para carros', 'Cerámico para carros a domicilio', 'Protección cerámica para autos', 'Recubrimiento cerámico para camionetas', 'Cerámico automotriz', 'Tratamiento cerámico para carros', 'Nano cerámico para autos', 'Ceramic coating', 'Protección cerámica para pintura de carro', 'Recubrimiento cerámico a domicilio en Monterrey'],
    esExtra: false,
    // Se muestra después de los pasos, con los mismos iconos y textos que el catálogo
    propiedades: {
      titulo: 'Propiedades del recubrimiento cerámico',
      lista: [
        ['drop', 'Repelencia INTENSA al agua'],
        ['sun', 'Protección INTENSA contra rayos UV'],
        ['shield', 'Repelencia INTENSA a contaminación ambiental de todo tipo'],
        ['spark', 'Brillo espejo y acabado suave'],
        ['car', 'Menor adherencia de suciedad; lavado más fácil'],
        ['polish', 'Ayuda a reducir fricción y microrayones'],
      ],
      nota: 'Protección sostenida durante años. Acabado espejo y menor adherencia de suciedad.',
    },
    proceso: [
      { t: "Lavado y descontaminación profunda y detallada de todas las piezas del exterior", d: "<b>Qué retiramos:</b> contaminación férrica, manchas de agua, oxidación superficial, chapopote, insectos, heces de ave, residuos grasos y suciedad adherida.<br><b>Dónde:</b> pintura, cristales, rines, llantas, plásticos, parrilla, insignias, faros, calipers, birlos, estribos, espejos, placas, gomas, manijas, escapes, tapa de gasolina, tolvas, entrepuertas y defensas delanteras, traseras y laterales, de plástico u otros materiales.<br><b>Cómo:</b> prelavado alcalino y lavado de contacto con shampoo pH neutro; ácido automotriz cuando es adecuado, descontaminante férrico y clay pad suave. Hidrolavadora, espumadora, aire a presión, microfibras, brochas y aplicadores suaves para trabajar los rincones." },
      { t: "Corrección, pulido y abrillantado de pintura y molduras de negro piano con máquinas pulidoras", d: "Pulido con máquina para corregir del <b>90 al 95%</b> de microrayones y defectos corregibles, tratar rayones, opacidad y oxidación superficial y recuperar <b>brillo espejo</b>. El resultado depende del estado de la pintura." },
      { t: "Recubrimiento cerámico de 1, 2, 5 o 7 años de duración en TODAS las piezas del exterior", lista: [['carroceria', 'Toda la pintura'], ['wheel', 'Rines'], ['glass', 'Vidrios'], ['headlight', 'Faros'], ['defensa', 'Plásticos y gomas'], ['detalles', 'Detalles exteriores']], d: "<b>Piezas donde se instala:</b> pintura, rines, vidrios, marcos de puerta, entrepuertas, todos los plásticos exteriores, postes, gomas de ventana, cromos, placas, insignias, parrilla, faros, escapes y cavidades de manijas.<br><b>Excepto llantas.</b> Aporta brillo espejo, repelencia al agua, protección UV y barrera frente a contaminación ambiental. Ayuda frente a lluvia ácida y residuos de heces de ave, resina, insectos y depósitos minerales. Reduce la adherencia de polvo, tierra y lodo, facilita el lavado y ayuda a reducir la fricción y los microrayones durante el mantenimiento." },
    ],
    faqs: [
      {
        q: '¿Qué es el recubrimiento cerámico para carros?',
        a: 'Es una capa transparente que, al curar, se une a la superficie del carro y la protege. También se le conoce como cerámico automotriz, nano cerámico, tratamiento cerámico o ceramic coating. Repele el agua, ayuda a proteger la pintura de los rayos UV y de la contaminación, y realza el brillo.',
      },
      {
        q: '¿En qué partes del carro se instala el cerámico?',
        a: 'En todo el exterior, excepto las llantas: pintura, rines, vidrios, faros, plásticos exteriores, gomas de ventana, parrilla, cromos, insignias y escapes.',
      },
      {
        q: '¿Instalan el recubrimiento cerámico a domicilio?',
        a: 'Sí. Vamos a tu domicilio en Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿Conviene poner cerámico en un carro nuevo o en una camioneta?',
        a: 'Sí. En un carro o camioneta nueva ayuda a conservar el brillo de la pintura desde el principio. Si el vehículo ya tiene uso, primero descontaminamos y pulimos la pintura, y después instalamos el cerámico.',
      },
      {
        q: '¿Cuánto dura realmente un recubrimiento cerámico?',
        a: 'Ofrecemos opciones de 1, 2, 5 o 7 años. Esa duración se alcanza con un mantenimiento adecuado: lavados con productos neutros y sin autolavados de rodillos. Un carro que se lava mal pierde la protección más rápido.',
      },
      {
        q: '¿El cerámico evita los rayones?',
        a: 'Reduce las marcas que se hacen al lavar porque disminuye la fricción, pero no evita rayones profundos, golpes ni piedras. Para eso recomendamos PPF en las zonas más expuestas.',
      },
      {
        q: '¿Se puede aplicar cerámico sin pulir?',
        a: 'Se puede, pero el cerámico deja sellados los defectos que tenga la pintura. Si tu carro tiene microrrayones u opacidad, lo recomendable es pulir antes.',
      },
      {
        q: '¿Cuánto cuesta el recubrimiento cerámico para carros?',
        a: 'Depende de la duración que elijas, del tamaño del carro y del estado de la pintura. Escríbenos por WhatsApp para cotizar.',
      },
    ],
    relacionados: ['pulido', 'ppf', 'exteriores'],
  },

  // -------------------------------------------------------------------
  {
    key: 'ceramicoInteriores',
    slug: 'recubrimiento-ceramico-interiores-monterrey',
    nombre: 'Protección de interiores con cerámico',
    tituloTarjeta: 'Protección de interiores con recubrimiento cerámico',
    nombreSchema: 'Protección de interiores con recubrimiento cerámico en piel y plásticos',
    serviceType: 'Recubrimiento cerámico para interiores de auto',
    palabraClave: 'recubrimiento cerámico para interiores Monterrey',
    titulo: 'Cerámico para interiores de carro a domicilio en Monterrey',
    descripcion:
      'Cerámico para interiores de carro a domicilio en Monterrey: detailing y protección de piel, vinil, plásticos y gomas contra manchas y rayos UV.',
    h1: 'Protección cerámica para interiores a domicilio en Monterrey',
    eyebrow: 'Cerámicos',
    lead: "Recubrimiento cerámico de 1 a 7 años instalado en la piel, los plásticos y las gomas del interior.\n\nAyuda frente a agua, manchas, suciedad, contaminación, rayos UV y desgaste por uso diario, y facilita la limpieza y conservación de las superficies.",
    resumen: 'Recubrimiento cerámico en piel, plásticos y gomas del interior. Ayuda frente a manchas, suciedad, rayos UV y desgaste por uso diario.',
    imagen: 'servicio-ceramico-interiores.webp',
    imagenAlt: 'Asientos de piel roja de un auto convertible, limpios y brillantes',
    // Fotos del carrusel de esta página (archivos de carrusel.config.mjs)
    fotos: ['47-interior-lexus', '41-interior-infiniti', '42-consola-infiniti', '34-interior-tesla', '28-pulido-negro-piano', '36-interior-tesla-2', '49-limpieza-tablero', '03-inyeccion-succion'],
    // Sinónimos y frases de búsqueda (SEO): van al schema.
    alias: ['Cerámico para interiores de auto', 'Cerámico para piel de carro', 'Cerámico para asientos de piel', 'Protección cerámica de plásticos interiores', 'Protección cerámica para interiores a domicilio', 'Recubrimiento cerámico para interiores de carro', 'Cerámico para vinil y plásticos de carro', 'Protección para asientos de piel'],
    esExtra: false,
    propiedades: {
      titulo: 'Propiedades del recubrimiento cerámico en interiores',
      lista: [
        ['drop', 'Repelencia al agua'],
        ['sun', 'Protección INTENSA contra rayos UV'],
        ['shield', 'Repelencia INTENSA a contaminación ambiental de todo tipo'],
        ['spark', 'Brillo y acabado cuidado'],
        ['car', 'Limpieza más fácil'],
        ['polish', 'Ayuda a reducir fricción y microrayones'],
      ],
      nota: 'Beneficios según superficie y producto. El mantenimiento correcto conserva la protección.',
    },
    proceso: [
      { t: "Limpieza y preparación de las superficies del interior", d: "Se limpian y preparan la piel, los plásticos y las gomas del interior antes de instalar el recubrimiento." },
      { t: "Recubrimiento cerámico en piel interior", d: "Recubrimiento en <b>toda la piel del interior</b>, con <b>Dimension Carcare o V-Leather de Vonixx</b>, según la opción seleccionada. <b>1, 2 o 7 años de duración.</b> No hay opción de 5 años para piel. Ayuda frente a agua, manchas, suciedad, contaminación, rayos UV y desgaste por uso diario. <b>No incluye pigmentación.</b>" },
      { t: "Recubrimiento cerámico en plásticos y gomas interiores", d: "Recubrimiento <b>Dimension Carcare en todos los plásticos y gomas interiores</b>. Opciones de <b>1, 2, 5 o 7 años de duración</b>. Ayuda frente a manchas y suciedad y facilita la limpieza y conservación de las superficies." },
    ],
    faqs: [
      {
        q: '¿Instalan el cerámico para interiores a domicilio?',
        a: 'Sí. Instalamos la protección cerámica en la piel, el vinil, los plásticos y las gomas de tu carro o camioneta en tu casa u oficina. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿En qué partes del interior se instala el recubrimiento cerámico?',
        a: 'En toda la piel, los plásticos y las gomas del interior.',
      },
      {
        q: '¿Cuánto dura el recubrimiento cerámico en interiores?',
        a: 'En piel hay opciones de 1, 2 o 7 años. En plásticos y gomas interiores hay opciones de 1, 2, 5 o 7 años. El mantenimiento correcto conserva la protección.',
      },
      {
        q: '¿El cerámico para piel cambia o repara el color de los asientos?',
        a: 'No. El recubrimiento protege la piel, pero no incluye pigmentación.',
      },
      {
        q: '¿Cuánto cuesta el recubrimiento cerámico para interiores?',
        a: 'Depende de la duración que elijas y de las superficies que quieras proteger. Escríbenos por WhatsApp para cotizar.',
      },
    ],
    relacionados: ['ceramico', 'interiores', 'vestiduras'],
  },

  // -------------------------------------------------------------------
  {
    key: 'ppf',
    slug: 'ppf-monterrey',
    nombre: 'PPF por zonas',
    nombreSchema: 'Instalación de PPF (película de protección de pintura) por zonas',
    serviceType: 'Instalación de película de protección de pintura (PPF)',
    palabraClave: 'PPF Monterrey',
    titulo: 'PPF en interiores y exteriores a domicilio en Monterrey',
    descripcion:
      'PPF en interiores y exteriores a domicilio en Monterrey: película protectora para carro en pantallas, negro piano, faros, retrovisores, manijas y quemacocos.',
    h1: 'PPF por zonas en interiores y exteriores a domicilio en Monterrey',
    eyebrow: 'PPF',
    lead: "Instalamos película PPF en zonas seleccionadas de interiores y exteriores: pantallas o instrumentos, negro piano, faros, retrovisores, cavidades de manijas y quemacocos, incluido panorámico.",
    resumen: 'Película transparente para interiores y exteriores: pantallas, negro piano, faros, retrovisores, manijas y quemacocos.',
    imagen: 'servicio-ppf.webp',
    imagenAlt: 'Instalación de película PPF transparente en el poste de la puerta de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Película protectora de pintura para carro', 'Mica protectora transparente para auto', 'Paint protection film', 'PPF para vehículo', 'PPF a domicilio en Monterrey', 'PPF por zonas para carro', 'PPF para faros', 'PPF para pantalla de carro', 'PPF para negro piano'],
    seo: 'Si buscas <strong>película protectora para carro</strong>, PPF o una mica transparente que proteja las zonas más delicadas de tu auto o camioneta en Monterrey, este es el servicio, instalado en tu domicilio.',
    esExtra: true,
    queEs: `
      <p>El PPF (<em>Paint Protection Film</em>) es una película de poliuretano transparente que recibe los golpes del uso diario en lugar de tu auto. La instalamos <strong>por zonas, en interiores y exteriores</strong>: <strong>pantallas, negro piano, faros, retrovisores, cavidades de manijas y quemacocos</strong>, incluido el panorámico. Se agrega como complemento de un servicio de detallado.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos nuevos que quieres mantener como de agencia.</li>
        <li>Autos con mucho negro piano o pantallas grandes.</li>
        <li>Faros o piezas recién pulidas que no quieres volver a dañar.</li>
      </ul>`,
    incluye: [
      'Limpieza y preparación de cada zona.',
      'Corte y ajuste de la película a la medida.',
      'Instalación sin burbujas y sellado de bordes.',
    ],
    beneficios: [
      'Barrera física contra rayones y rozones.',
      'Prácticamente invisible: respeta el acabado original.',
      'Tus piezas más delicadas se conservan como nuevas.',
      'Combinado con cerámico, la protección más completa.',
    ],
    proceso: [
      { t: "Zonas de interiores y exteriores donde instalamos PPF", d: "Molduras de cualquier tamaño en negro piano interior y exterior. Insignias y cavidades de manijas. Faros delanteros y traseros. Quemacocos. Pantallas interiores. Espejos y retrovisores." },
      { t: "Corte a la medida", d: "Cortamos la película a la medida de cada pieza con un plotter de corte de precisión." },
      { t: "Limpieza y descontaminación", d: "Lavamos, descontaminamos y desengrasamos cada zona para que no quede ni una partícula debajo de la película." },
      { t: "Instalación", d: "Colocamos la película con solución de montaje, la ajustamos y sacamos el agua y el aire con espátulas especiales." },
      { t: "Sellado de orillas", d: "Sellamos los bordes para que la película quede firme y no se levante." },
      { t: "Revisión final", d: "Revisamos cada pieza con luz para que la película quede invisible." },
    ],
    nota: `<p>Combínalo con un {{link:ceramico|recubrimiento cerámico}} y, si tus faros están opacos, primero con una {{link:faros|restauración de faros}}.</p>`,
    faqs: [
      {
        q: '¿Instalan PPF por zonas a domicilio?',
        a: 'Sí. Instalamos la película de protección (PPF) en tu casa u oficina, en las zonas de tu carro o camioneta que elijas. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿Qué diferencia hay entre el PPF y el cerámico?',
        a: 'El cerámico es una capa muy delgada que da repelencia al agua, brillo y protección UV, pero no detiene rayones. El PPF es una película física más gruesa que sí absorbe rayones y rozones en las zonas donde se instala.',
      },
      {
        q: '¿Se nota la película?',
        a: 'Es transparente y respeta el acabado. Vista muy de cerca, la orilla de la película puede notarse en algunas piezas.',
      },
      {
        q: '¿Puedo contratar solo el PPF?',
        a: 'El PPF se agrega como complemento a un servicio de detallado, para que la película se instale sobre superficies limpias y preparadas.',
      },
      {
        q: '¿Instalan PPF en todo el auto?',
        a: 'Por ahora instalamos PPF por zonas, en interiores y exteriores: pantallas, negro piano, faros, retrovisores, cavidades de manijas y quemacocos.',
      },
    ],
    relacionados: ['ceramico', 'faros', 'pulido'],
  },

  // -------------------------------------------------------------------
  {
    key: 'faros',
    slug: 'restauracion-de-faros-monterrey',
    nombre: 'Restauración de faros',
    nombreSchema: 'Restauración de faros con protección cerámica',
    serviceType: 'Restauración de faros automotrices',
    palabraClave: 'restauración de faros Monterrey',
    titulo: 'Pulido y restauración de faros a domicilio en Monterrey',
    descripcion:
      'Pulido y restauración de faros de carro a domicilio en Monterrey: faros opacos o amarillos, con protección cerámica. Complemento de tu detailing.',
    h1: 'Pulido y restauración de faros a domicilio en Monterrey',
    eyebrow: 'Tratamiento adicional',
    lead: 'Faros opacos y amarillos fuera: los dejamos cristalinos como nuevos, con más luz en el camino, y los sellamos con protección cerámica para que el resultado dure muchísimo más.',
    resumen: 'Descontaminación, lijado, pulido y protección cerámica para faros opacos o amarillentos.',
    imagen: 'servicio-faros.webp',
    imagenAlt: 'Pulido a máquina del faro de un carro blanco',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Pulido de faros', 'Limpieza de faros opacos', 'Restauración de faros amarillentos', 'Pulido de faros de carro a domicilio', 'Restauración de faros a domicilio en Monterrey', 'Pulido de faros de camioneta', 'Limpieza de faros amarillos'],
    seo: 'Si buscas <strong>pulido de faros</strong> o limpiar los faros opacos o amarillos de tu carro en Monterrey, este es el servicio: los restauramos en tu domicilio como complemento de un detallado.',
    esExtra: true,
    queEs: `
      <p>Retiramos la capa quemada por el sol y devolvemos la transparencia al faro con <strong>descontaminación, lijado, pulido y protección cerámica</strong>. Ese último paso es la diferencia: sin él, un faro pulido vuelve a amarillear en poco tiempo. Es un tratamiento adicional a tu detallado.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Faros amarillentos u opacos por el sol.</li>
        <li>Autos que vas a vender.</li>
        <li>Si sientes que tus faros ya no alumbran como antes.</li>
      </ul>`,
    incluye: [
      'Descontaminación y protección de la pintura alrededor.',
      'Lijado progresivo y pulido hasta la transparencia.',
      'Protección cerámica.',
    ],
    beneficios: [
      'Faros cristalinos que rejuvenecen todo el frente del auto.',
      'Más luz y mejor visibilidad de noche.',
      'Resultado mucho más duradero gracias al cerámico.',
    ],
    proceso: [
      { t: "Pulido y restauración de faros", d: "Utilizamos lijas, pulidoras y restauradores según el estado de los faros para retirar oxidación superficial y recuperar su transparencia y apariencia." },
      { t: "Protección cerámica", d: "Al finalizar, se protegen con sellador cerámico de hasta <b>7 meses de duración</b>. El resultado depende del deterioro; no repara daños internos ni grietas." },
    ],
    nota: `<p>Para máxima protección contra piedras y rayones, agrega {{link:ppf|PPF en faros}}.</p>`,
    faqs: [
      {
        q: '¿Hacen pulido y restauración de faros a domicilio?',
        a: 'Sí. Pulimos y restauramos los faros en tu casa u oficina, como complemento de un servicio de detallado. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿Puedo contratar solo la restauración de faros?',
        a: 'La restauración de faros es un tratamiento adicional y se contrata como complemento de un servicio de detallado.',
      },
      {
        q: '¿Cuánto dura la restauración?',
        a: 'Depende de cuánto sol reciba el auto y de cómo se cuide. La protección cerámica que aplicamos al final ayuda a que dure bastante más que un pulido sin protección. Si quieres la máxima protección, puedes agregar PPF.',
      },
      {
        q: '¿Qué pasa si el faro está opaco por dentro?',
        a: 'Si la opacidad o la humedad están dentro del faro, una restauración exterior no lo corrige. Lo revisamos antes y te lo decimos.',
      },
      {
        q: '¿Sirve la pasta de dientes o un kit casero?',
        a: 'Pueden mejorar un poco el aspecto por unos días, pero no retiran la capa dañada ni dejan protección, así que el faro vuelve a opacarse rápido.',
      },
    ],
    relacionados: ['ppf', 'pulido', 'exteriores'],
  },

  // -------------------------------------------------------------------
  {
    key: 'motor',
    slug: 'lavado-de-motor-monterrey',
    nombre: 'Lavado y protección de motor',
    nombreSchema: 'Lavado y protección de motor',
    serviceType: 'Lavado de motor automotriz',
    palabraClave: 'lavado de motor Monterrey',
    titulo: 'Lavado de motor de carro a domicilio en Monterrey',
    descripcion:
      'Lavado y detallado de motor de carro a domicilio en Monterrey, con cuidado de los componentes eléctricos. Complemento de tu detallado.',
    h1: 'Lavado y protección de motor a domicilio en Monterrey',
    eyebrow: 'Tratamiento adicional',
    lead: 'Dejamos el motor de tu auto limpio, con plásticos y gomas renovados, para que se vea impecable cada vez que abras el cofre.',
    resumen: 'Limpieza cuidadosa del compartimiento del motor y protección de plásticos y gomas.',
    imagen: 'servicio-motor.webp',
    imagenAlt: 'Motor híbrido de una camioneta, limpio y con plásticos protegidos después del lavado de motor',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de motor de carro', 'Limpieza de motor de auto', 'Lavado de motor a domicilio', 'Lavado de motor a domicilio en Monterrey', 'Detallado de motor de carro', 'Lavado de motor de camioneta'],
    seo: 'Si buscas <strong>lavado de motor de carro</strong> o limpieza del motor de tu auto o camioneta en Monterrey, este es el servicio, hecho en tu domicilio como complemento de un detallado.',
    esExtra: true,
    queEs: `
      <p>Una <strong>limpieza cuidadosa del compartimiento del motor</strong>, con el motor frío y los componentes eléctricos protegidos, seguida de una <strong>protección de plásticos y gomas</strong> que les devuelve un aspecto uniforme y como nuevo. Es un tratamiento adicional a tu detallado.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos que vas a vender: un motor limpio da confianza.</li>
        <li>Seminuevos recién comprados.</li>
        <li>Quien quiere su auto impecable por dentro, por fuera y bajo el cofre.</li>
      </ul>`,
    incluye: [
      'Protección de componentes eléctricos sensibles.',
      'Desengrasado y limpieza con cepillos.',
      'Enjuague controlado, secado y protección de plásticos y gomas.',
    ],
    beneficios: [
      'Un motor impecable que impresiona a cualquiera.',
      'Plásticos y gomas protegidos del calor y el resecamiento.',
      'Más fácil detectar fugas a tiempo.',
    ],
    proceso: [
      { t: "Lavado y detallado de motor", d: "Lavado y detallado de mangueras, conexiones, plásticos y todas las secciones del motor, marco del motor y reverso del cofre. Se emplean aire a presión, desengrasante y vapor, según la zona." },
      { t: "Protección de plásticos y gomas del motor", d: "Enjuague controlado, secado y protección de plásticos y gomas." },
    ],
    nota: `<p>Combínalo con el {{link:exteriores|detallado de exteriores}} y el {{link:interiores|detallado de interiores}} para dejar tu auto completo.</p>`,
    faqs: [
      {
        q: '¿Hacen lavado de motor a domicilio?',
        a: 'Sí. Lavamos y protegemos el motor en tu casa u oficina, como complemento de un servicio de detallado. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿Es seguro lavar el motor?',
        a: 'Sí, cuando se hace con la técnica correcta: motor frío, componentes eléctricos protegidos, productos adecuados y sin agua a presión directa sobre las partes sensibles.',
      },
      {
        q: '¿El lavado de motor arregla fugas?',
        a: 'No. Es un servicio estético. Lo que sí hace es dejar el motor limpio, y así es más fácil ver si hay fugas.',
      },
      {
        q: '¿Puedo contratar solo el lavado de motor?',
        a: 'Es un tratamiento adicional y se contrata como complemento de un servicio de detallado.',
      },
    ],
    relacionados: ['exteriores', 'interiores', 'faros'],
  },

  // -------------------------------------------------------------------
  {
    key: 'vestiduras',
    slug: 'lavado-de-vestiduras-a-domicilio-monterrey',
    nombre: 'Lavado de vestiduras',
    nombreSchema: 'Lavado de vestiduras con extracción a domicilio',
    serviceType: 'Lavado de vestiduras automotrices',
    palabraClave: 'lavado de vestiduras a domicilio',
    titulo: 'Lavado de vestiduras de carro a domicilio en Monterrey',
    descripcion:
      'Lavado de vestiduras, asientos de tela y alfombra de carro a domicilio en Monterrey: detailing con máquina de extracción para quitar manchas.',
    h1: 'Lavado de vestiduras con extracción a domicilio en Monterrey',
    eyebrow: 'Tratamiento adicional',
    lead: 'Asientos y alfombras como nuevos: sacamos la suciedad, las manchas y los malos olores desde el fondo de la fibra, sin que tengas que mover tu auto.',
    resumen: 'Lavado con extracción de asientos de tela y alfombras para retirar suciedad profunda y derrames.',
    imagen: 'servicio-vestiduras.webp',
    imagenAlt: 'Máquina de extracción lavando el asiento de tela de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de asientos de carro', 'Lavado de tapicería de auto', 'Limpieza de vestiduras a domicilio', 'Lavado de alfombras de vehículo', 'Lavado de vestiduras a domicilio en Monterrey', 'Lavado de asientos de tela a domicilio', 'Lavado de tapicería a domicilio'],
    seo: 'Si buscas <strong>lavado de asientos de carro</strong>, lavado de tapicería o de vestiduras a domicilio en Monterrey, este es el servicio: lavamos los asientos y alfombras de tu vehículo sin que lo saques de tu cochera.',
    esExtra: true,
    queEs: `
      <p>Lavado de asientos de tela y alfombras con <strong>máquina de extracción</strong>, que inyecta producto y succiona la suciedad disuelta desde dentro de la fibra. Es un tratamiento adicional, normalmente junto con el {{link:interiores|detallado de interiores}}.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Asientos de tela manchados o percudidos.</li>
        <li>Autos familiares, con niños o mascotas.</li>
        <li>Alfombras con lodo, tierra o derrames.</li>
      </ul>`,
    incluye: [
      'Aspirado profundo y pretratamiento de manchas.',
      'Lavado con cepillo de asientos de tela y alfombras.',
      'Extracción de la suciedad con máquina.',
    ],
    beneficios: [
      'Tela y alfombras visiblemente renovadas.',
      'Adiós a los malos olores por suciedad acumulada.',
      'Un interior que se siente limpio de verdad.',
    ],
    proceso: [
      { t: "Acceso a la tapicería", d: "Se retiran asientos y butacas para trabajar mejor las vestiduras de tela y la alfombra del vehículo." },
      { t: "Pretratamiento con Extractus", d: "Aplicación por pulverización de <b>Extractus de Vonixx</b>, limpiador alcalino que afloja contaminantes, suciedad pesada y manchas." },
      { t: "Limpieza con Bactran", d: "Aplicación de <b>Bactran de Vonixx</b>, limpiador ácido bactericida. Ayuda a neutralizar el pH y los malos olores, eliminar bacterias y hongos y tratar manchas difíciles, como sangre, sudor o café. La remoción depende del tipo de mancha y del tejido." },
      { t: "Enjuague y extracción durante la limpieza", d: "Se enjuaga con <b>agua destilada</b> y se utiliza extractor de líquidos para retirar suciedad y humedad durante las etapas de limpieza. La extracción reduce la humedad; no equivale a secado absoluto." },
      { t: "Suavidad y acabado sanitizante", d: "Aplicación de <b>Sanitizante Finalizador de Vonixx</b> para devolver suavidad a las fibras y complementar el tratamiento de higiene. La extracción final se realiza <b>sin enjuague</b> para conservar su acción residual." },
    ],
    nota: `<p>¿Asientos de piel? Se limpian e hidratan en el {{link:interiores|detallado de interiores}} y se protegen con un {{link:ceramicoInteriores|cerámico para piel}}.</p>`,
    faqs: [
      {
        q: '¿Hacen lavado de vestiduras y asientos a domicilio?',
        a: 'Sí. Llevamos la máquina de extracción a tu casa u oficina para lavar los asientos de tela y la alfombra de tu carro o camioneta. Atendemos Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina, General Escobedo, Santiago y Juárez.',
      },
      {
        q: '¿Cuánto tardan en secar los asientos?',
        a: 'Depende del clima, del tipo de tela y de la ventilación. Retiramos la mayor cantidad de humedad posible con la extracción y te recomendamos dejar el auto ventilado unas horas.',
      },
      {
        q: '¿Se quitan todas las manchas?',
        a: 'La mayoría salen o se reducen mucho. Algunas, como la tinta, los tintes o las manchas muy viejas, pueden no salir por completo; te lo decimos antes de empezar.',
      },
      {
        q: '¿Lavan asientos de piel?',
        a: 'La piel no se lava con extracción. Se limpia e hidrata con productos específicos dentro del detallado de interiores y se puede proteger con un cerámico para piel.',
      },
      {
        q: '¿Puedo contratar solo el lavado de vestiduras?',
        a: 'Es un tratamiento adicional y se contrata como complemento de un servicio de detallado, normalmente del detallado de interiores.',
      },
    ],
    relacionados: ['interiores', 'ceramico', 'exteriores'],
  },

];

export const serviciosPrincipales = ['interiores', 'exteriores', 'pulido', 'ceramico', 'ceramicoInteriores', 'ppf'];
export const serviciosAdicionales = ['faros', 'motor', 'vestiduras'];
