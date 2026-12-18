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
    titulo: 'Detallado de interiores de carro a domicilio en Monterrey',
    descripcion:
      'Limpieza de interiores de carro a domicilio en Monterrey: aspirado, lavado de cielo y asientos con inyección-succión, desinfección y protección cerámica.',
    h1: 'Detallado y limpieza profunda de interiores a domicilio en Monterrey',
    eyebrow: 'Interiores',
    lead: "Limpieza, detallado, desinfección y aspirado a profundidad de todas las piezas del interior en piel, tela o vinil con su respectiva protección con base cerámica e hidratación de TODOS los plásticos, vinil y gomas del interior de hasta 10 meses de duración.",
    resumen: 'Limpieza profunda de todo el interior, sin importar el material: piel, plástico, tela, vinil o goma.',
    imagen: 'servicio-interiores.webp',
    imagenAlt: 'Detallado de interiores de un carro: limpieza con brocha del volante y el asiento de piel',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Limpieza de interiores de carro a domicilio', 'Lavado de interiores de auto', 'Estética automotriz de interiores', 'Limpieza de asientos y tapicería de vehículo'],
    seo: 'Si buscas <strong>limpieza de interiores de carro a domicilio</strong>, lavado de asientos y tapicería o un servicio de estética automotriz para el interior de tu vehículo en Monterrey, este es el servicio: vamos a tu casa u oficina, sin que tengas que llevar tu auto a un autolavado.',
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
      { t: "Revisión del interior", d: "Identificamos cada material (piel, tela, vinil, plástico, goma o alfombra), las manchas, los olores y las zonas delicadas para elegir el producto y la técnica correcta para cada pieza." },
      { t: "Sopleteado con aire a presión", d: "Usamos un compresor de aire conectado a una pistola tornador que avienta toda la suciedad escondida e incrustada en rejillas, costuras, rieles de asientos, ductos y cualquier rincón del interior." },
      { t: "Aspirado a profundidad", d: "Aspiramos asientos, alfombras, cajuela, bolsas de puertas y debajo de los asientos con boquillas especiales que llegan hasta donde la aspiradora común no alcanza." },
      { t: "Lavado con jabón bactericida", d: "Lavamos tablero, consola, puertas, volante y palanca con jabón bactericida y desengrasante, trabajando pieza por pieza con brochas de detallado y microfibras para sacar la grasa y la mugre acumulada." },
      { t: "Tratamiento por material", d: "La piel se limpia y se acondiciona, la tela y las alfombras se lavan con inyección-succión y el vinil, plástico y gomas se tratan con limpiadores específicos que no los resecan ni los decoloran." },
      { t: "Desinfección", d: "Desinfectamos las superficies que más se tocan: volante, manijas, botones, palanca, pantallas y cinturones." },
      { t: "Vidrios y pantallas", d: "Limpiamos cristales y pantallas por dentro con productos que no dejan rayas ni empañan." },
      { t: "Protección e hidratación", d: "Sellamos plásticos, vinil y gomas con protección de base cerámica que hidrata, protege del sol y repele el polvo hasta por 10 meses." },
      { t: "Revisión final", d: "Revisamos rincón por rincón contigo para que todo quede al 100%." },
    ],
    nota: `<p>¿Asientos de piel? Agrega un {{link:ceramico|cerámico para piel}} y mantenlos como nuevos por más tiempo.</p>`,
    faqs: [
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
    titulo: 'Lavado de carro a domicilio y descontaminación en Monterrey',
    descripcion:
      'Lavado de carros a domicilio en Monterrey, más completo que un autolavado: descontaminación de pintura, manchas de agua, chapopote, insectos y más.',
    h1: 'Lavado, detallado y descontaminación profunda de exteriores en Monterrey',
    eyebrow: 'Exteriores',
    lead: "Retiramos contaminación férrica, manchas de agua, oxidación superficial, chapopote, insectos, heces de ave, residuos grasos y suciedad adherida de TODAS las piezas del exterior.",
    resumen: 'Retiro de contaminación férrica, manchas de agua, chapopote, insectos y suciedad adherida. Mucho más que un lavado.',
    imagen: 'servicio-exteriores.webp',
    imagenAlt: 'Lavado a mano de un carro a domicilio con guante de microfibra y espuma',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de carros a domicilio', 'Autolavado a domicilio', 'Car wash a domicilio', 'Lavado de autos y camionetas', 'Descontaminación de pintura automotriz'],
    seo: 'Si buscas <strong>lavado de carros a domicilio</strong>, un autolavado o car wash que vaya hasta tu casa en Monterrey, aquí lo tienes, y más completo: además de lavar tu auto o camioneta, descontaminamos la pintura para que tu vehículo quede limpio de verdad.',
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
      { t: "Inspección", d: "Revisamos la pintura y cada pieza del exterior con lámparas profesionales para identificar qué tipo de contaminación tiene tu auto: férrica, manchas de agua, chapopote, savia, insectos o excremento de ave." },
      { t: "Rines, llantas y salpicaderas", d: "Empezamos por lo más sucio con desengrasantes y cepillos especiales para rines, birlos, llantas y salpicaderas, para no pasar esa suciedad a la pintura." },
      { t: "Prelavado con espuma", d: "Cubrimos el auto con espuma activa usando un cañón de espuma para aflojar la suciedad antes de tocar la pintura y evitar rayones." },
      { t: "Lavado a mano", d: "Lavamos con manopla de microfibra y el método de dos cubetas, usando jabón de pH neutro o alcalino según la suciedad, para cuidar el barniz." },
      { t: "Descontaminación química", d: "Aplicamos descontaminante férrico para disolver las partículas de hierro incrustadas, solventes para chapopote y residuos grasos, y ácido automotriz para las manchas de agua y sarro, según la contaminación de cada pieza." },
      { t: "Descontaminación mecánica", d: "Pasamos claybar o pad descontaminante por la pintura y los cristales para retirar lo que quedó incrustado y dejar la superficie lisa como vidrio." },
      { t: "Enjuague y secado", d: "Enjuagamos a presión y secamos con toallas de microfibra de alta absorción y aire a presión en emblemas, espejos, juntas y rines para que no queden escurrimientos." },
      { t: "Acabado", d: "Abrillantamos llantas y plásticos exteriores y dejamos los vidrios cristalinos." },
      { t: "Revisión final", d: "Revisamos cada panel con luz para entregarte el auto impecable." },
    ],
    nota: `<p>¿Quieres llevarlo al siguiente nivel? Combínalo con un {{link:pulido|pulido}} y sella el resultado con un {{link:ceramico|recubrimiento cerámico}}.</p>`,
    faqs: [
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
    titulo: 'Pulido de carro y corrección de pintura en Monterrey',
    descripcion:
      'Pulido de carro a domicilio en Monterrey: quitamos opacidad, hologramas y microrrayones de la pintura de tu vehículo. Incluye rines y negro piano.',
    h1: 'Corrección, pulido y abrillantado de pintura y negro piano en Monterrey',
    eyebrow: 'Pulido',
    lead: "Eliminamos pintura opaca, hologramas, microrrayones y rayones con pulido a máquina para traer un brillo espejo. Buscamos corregir del 90 al 95% de los microrrayones y defectos, según el estado de la pintura.",
    resumen: 'Pulido a máquina contra pintura opaca, hologramas y microrrayones. La corrección completa busca eliminar del 90 al 95% de los defectos corregibles.',
    imagen: 'servicio-pulido.webp',
    imagenAlt: 'Pulidora trabajando sobre la pintura de un carro para quitar microrrayones',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Pulido de carro', 'Pulido de autos a domicilio', 'Quitar rayones de la pintura del carro', 'Pulido y encerado de vehículo', 'Abrillantado de pintura automotriz'],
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
      { t: "Inspección con lámparas profesionales", d: "Revisamos la pintura con lámparas de inspección para ubicar cada microrrayón, holograma, marca de lavado y zona opaca, y medimos qué tanta corrección necesita." },
      { t: "Lavado y descontaminación", d: "Lavamos y descontaminamos con claybar, descontaminante férrico, solventes, ácido automotriz o jabones alcalinos según la contaminación, para pulir sobre una superficie totalmente limpia." },
      { t: "Protección de piezas", d: "Encintamos plásticos, gomas, emblemas y orillas para protegerlos durante el pulido." },
      { t: "Prueba en un panel", d: "Hacemos una prueba para elegir la combinación ideal de máquina, pad y pulimento para tu pintura, sin quitar más barniz del necesario." },
      { t: "Corrección", d: "Pulimos panel por panel con máquinas orbitales (DA) y rotativas, según el estado de la pintura, usando pads y pulimentos de corte para eliminar los defectos." },
      { t: "Abrillantado", d: "Refinamos con pads y pulimentos de acabado hasta lograr un brillo tipo espejo, sin hologramas." },
      { t: "Rines y negro piano", d: "Si lo contratas, pulimos también rines y piezas de negro piano interiores y exteriores." },
      { t: "Revisión y protección", d: "Volvemos a revisar con las lámparas, retiramos residuos y dejamos la pintura lista para sellarla con un recubrimiento cerámico." },
    ],
    nota: `<p>Protege el resultado con un {{link:ceramico|recubrimiento cerámico}} y las zonas más expuestas con {{link:ppf|PPF}}.</p>`,
    faqs: [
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
    palabraClave: 'recubrimiento cerámico Monterrey',
    titulo: 'Recubrimiento cerámico para carro a domicilio en Monterrey',
    descripcion:
      'Recubrimiento cerámico para carro Dimension Car Care de 1, 2, 5 o 7 años: protección UV, repelencia al agua y brillo. A domicilio en Monterrey.',
    h1: 'Recubrimiento cerámico para autos en Monterrey',
    eyebrow: 'Cerámicos',
    lead: "Opciones de recubrimientos cerámicos multisuperficies de 1, 2, 5 o 7 años de protección para TODAS las piezas del exterior e interior. Usamos la marca “Dimension Car Care”.\n\nAporta repelencia intensa al agua, ayuda a reducir la adherencia de suciedad y diversos tipos de contaminación, ofrece protección frente a rayos UV y ayuda a reducir la fricción durante el mantenimiento. En superficies brillantes, realza el acabado espejo.",
    resumen: 'Aporta repelencia intensa al agua, ayuda a reducir la adherencia de suciedad y diversos tipos de contaminación, ofrece protección frente a rayos UV y ayuda a reducir la fricción durante el mantenimiento. En superficies brillantes, realza el acabado espejo.',
    imagen: 'servicio-ceramico.webp',
    imagenAlt: 'Aplicación de recubrimiento cerámico sobre la pintura roja de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Cerámico para carro', 'Tratamiento cerámico automotriz', 'Nano cerámico para auto', 'Protección cerámica de pintura de vehículo'],
    seo: 'Si buscas <strong>cerámico para carro</strong>, un tratamiento cerámico o nano cerámico para proteger la pintura de tu auto o camioneta en Monterrey, este es el servicio, aplicado en tu domicilio.',
    esExtra: false,
    queEs: `
      <p>Un recubrimiento que al curar forma una <strong>capa ultradura, transparente y de alta densidad</strong> que se une químicamente a la superficie y funciona como un escudo: <strong>reduce la fricción que genera microrrayones</strong>, repele agua, lodo y polvo, bloquea los rayos UV, resiste químicos, calor y contaminantes, evita la oxidación y deja un <strong>brillo espejo con profundidad de color</strong>. Trabajamos con cerámicos <strong>multisuperficie de Dimension Car Care</strong> de 1, 2, 5 o 7 años y con cerámicos específicos para <strong>rines</strong> (repelen el polvo de balatas y resisten altas temperaturas), <strong>vidrios</strong> (el agua de lluvia se va sola y mejora la visibilidad), <strong>piel</strong> (resiste manchas, derrames y desgaste) y <strong>plásticos</strong> (recuperan su color y no se decoloran con el sol). Para un resultado perfecto, lo aplicamos después de un {{link:pulido|pulido}} y lo combinamos con {{link:ppf|PPF}} en las zonas de más riesgo.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos nuevos que quieres conservar como de agencia, con su brillo y su valor de reventa.</li>
        <li>Autos recién pulidos que quieres proteger contra microrrayones, sol y contaminantes.</li>
        <li>Autos que pasan horas bajo el sol de Monterrey o a la intemperie.</li>
        <li>Quien quiere lavar menos, más rápido y lucir siempre más.</li>
      </ul>`,
    incluye: [
      'Lavado y descontaminación profunda.',
      'Pulido de la pintura, según su estado.',
      'Preparación y desengrasado de la superficie.',
      'Aplicación del cerámico Dimension Car Care de 1, 2, 5 o 7 años.',
      'Extras: cerámico para rines (contra polvo de balatas y calor), vidrios (repelencia a la lluvia), piel (contra manchas y desgaste) y plásticos (contra decoloración).',
    ],
    beneficios: [
      'Efecto hidrofóbico extremo y autolimpiante: el agua escurre y se lleva la suciedad.',
      'Protección contra la fricción que genera microrrayones y marcas de lavado.',
      'Dureza de hasta 9H: una capa protectora ultradura sobre tu pintura.',
      'Brillo espejo profundo, color más intenso y acabado de agencia.',
      'Escudo contra rayos UV, decoloración, oxidación y corrosión.',
      'Resistencia a químicos, excremento de ave, savia, insectos, chapopote y lluvia ácida.',
      'Resistencia a las altas temperaturas del sol de Monterrey.',
      'Menos marcas de agua, manchas de cal, polvo y lodo adheridos.',
      'Tu auto se limpia en minutos y se mantiene limpio por más tiempo.',
      'Conserva mejor el valor de reventa de tu auto.',
      'Protección de 1 hasta 7 años.',
    ],
    proceso: [
      { t: "Asesoría", d: "Elegimos contigo la duración (1, 2, 5 o 7 años) y las superficies a proteger: pintura, rines, vidrios, plásticos y piel." },
      { t: "Lavado y descontaminación", d: "Lavamos y descontaminamos con claybar, descontaminante férrico, solventes y ácido automotriz para retirar toda la contaminación de la pintura." },
      { t: "Inspección y pulido", d: "Revisamos la pintura con lámparas profesionales y la pulimos con máquinas orbitales o rotativas según su estado, porque el cerámico sella todo lo que quede debajo." },
      { t: "Desengrasado", d: "Retiramos aceites y residuos de pulimento de cada panel para que el cerámico se adhiera perfecto." },
      { t: "Aplicación", d: "Aplicamos el cerámico Dimension Car Care panel por panel con aplicadores de microfibra, nivelando cada capa con iluminación profesional para que no queden manchas ni excesos." },
      { t: "Superficies extra", d: "Aplicamos los cerámicos específicos para rines, vidrios, plásticos y piel que hayas elegido." },
      { t: "Curado y revisión", d: "Dejamos curar el recubrimiento y revisamos todo con luz antes de entregarte el auto." },
      { t: "Entrega", d: "Te explicamos cómo cuidarlo para que la protección dure al máximo." },
    ],
    nota: `<p>Para mantenerlo, usa shampoo de pH neutro y microfibras limpias. Consigue tus productos en {{promo}}.</p>`,
    faqs: [
      {
        q: '¿Cuánto dura realmente un recubrimiento cerámico?',
        a: 'Ofrecemos opciones de 1, 2, 5 o 7 años. Esa duración se alcanza con un mantenimiento adecuado: lavados con productos neutros y sin autolavados de rodillos. Un auto que se lava mal pierde la protección más rápido.',
      },
      {
        q: '¿El cerámico evita los rayones?',
        a: 'Reduce las marcas que se hacen al lavar porque disminuye la fricción, pero no evita rayones profundos, golpes ni piedras. Para eso recomendamos PPF en las zonas más expuestas.',
      },
      {
        q: '¿Se puede aplicar cerámico sin pulir?',
        a: 'Se puede, pero el cerámico deja sellados los defectos que tenga la pintura. Si tu auto tiene microrrayones u opacidad, lo recomendable es pulir antes.',
      },
      {
        q: '¿Cuánto cuesta un recubrimiento cerámico?',
        a: 'Depende de la duración que elijas, del tamaño del auto y del estado de la pintura. Escríbenos por WhatsApp para cotizar.',
      },
    ],
    relacionados: ['pulido', 'ppf', 'exteriores'],
  },

  // -------------------------------------------------------------------
  {
    key: 'ppf',
    slug: 'ppf-monterrey',
    nombre: 'PPF por zonas',
    nombreSchema: 'Instalación de PPF (película de protección de pintura) por zonas',
    serviceType: 'Instalación de película de protección de pintura (PPF)',
    palabraClave: 'PPF Monterrey',
    titulo: 'PPF en Monterrey | Película protectora para tu carro',
    descripcion:
      'PPF o película protectora transparente para tu carro: pantallas, negro piano, faros, retrovisores, manijas y más. Instalada a domicilio en Monterrey.',
    h1: 'PPF por zonas: película de protección de pintura en Monterrey',
    eyebrow: 'PPF',
    lead: "Instalamos película PPF en zonas seleccionadas: pantallas o instrumentos, negro piano, faros, retrovisores, cavidades de manijas y quemacocos, incluido panorámico.\n\nCada zona se elige por separado como extra compatible con tu paquete.",
    resumen: 'Película transparente para pantallas, negro piano, faros, retrovisores, manijas y quemacocos.',
    imagen: 'servicio-ppf.webp',
    imagenAlt: 'Instalación de película PPF transparente en el poste de la puerta de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Película protectora de pintura para carro', 'Mica protectora transparente para auto', 'Paint protection film', 'PPF para vehículo'],
    seo: 'Si buscas <strong>película protectora para carro</strong>, PPF o una mica transparente que proteja las zonas más delicadas de tu auto o camioneta en Monterrey, este es el servicio, instalado en tu domicilio.',
    esExtra: true,
    queEs: `
      <p>El PPF (<em>Paint Protection Film</em>) es una película de poliuretano transparente que recibe los golpes del uso diario en lugar de tu auto. La instalamos <strong>por zonas</strong>: <strong>pantallas, negro piano, faros, retrovisores, cavidades de manijas y quemacocos</strong>, incluido el panorámico. Se agrega como complemento de un servicio de detallado.</p>`,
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
      { t: "Elección de zonas", d: "Definimos contigo qué piezas proteger: pantallas, instrumentos, negro piano, faros, retrovisores, cavidades de manijas o quemacocos." },
      { t: "Corte a la medida", d: "Cortamos la película a la medida de cada pieza con un plotter de corte de precisión." },
      { t: "Limpieza y descontaminación", d: "Lavamos, descontaminamos y desengrasamos cada zona para que no quede ni una partícula debajo de la película." },
      { t: "Instalación", d: "Colocamos la película con solución de montaje, la ajustamos y sacamos el agua y el aire con espátulas especiales." },
      { t: "Sellado de orillas", d: "Sellamos los bordes para que la película quede firme y no se levante." },
      { t: "Revisión final", d: "Revisamos cada pieza con luz para que la película quede invisible." },
    ],
    nota: `<p>Combínalo con un {{link:ceramico|recubrimiento cerámico}} y, si tus faros están opacos, primero con una {{link:faros|restauración de faros}}.</p>`,
    faqs: [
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
        a: 'Por ahora instalamos PPF por zonas: pantallas, negro piano, faros, retrovisores, cavidades de manijas y quemacocos.',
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
    titulo: 'Pulido y restauración de faros de carro en Monterrey',
    descripcion:
      '¿Faros de tu carro opacos o amarillos? Los pulimos, restauramos y protegemos con cerámico. Complemento de tu detallado a domicilio en Monterrey.',
    h1: 'Restauración de faros opacos o amarillentos en Monterrey',
    eyebrow: 'Tratamiento adicional',
    lead: 'Faros opacos y amarillos fuera: los dejamos cristalinos como nuevos, con más luz en el camino, y los sellamos con protección cerámica para que el resultado dure muchísimo más.',
    resumen: 'Descontaminación, lijado, pulido y protección cerámica para faros opacos o amarillentos.',
    imagen: 'servicio-faros.webp',
    imagenAlt: 'Pulido a máquina del faro de un carro blanco',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Pulido de faros', 'Limpieza de faros opacos', 'Restauración de faros amarillentos', 'Pulido de faros de carro a domicilio'],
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
      { t: "Inspección", d: "Revisamos qué tan opacos, amarillos o dañados están los faros." },
      { t: "Protección", d: "Encintamos la pintura y las piezas alrededor del faro para protegerlas." },
      { t: "Lijado", d: "Lijamos al agua con lijas de grano progresivo para retirar la capa dañada y amarillenta." },
      { t: "Pulido", d: "Pulimos a máquina hasta recuperar la transparencia total del faro." },
      { t: "Protección cerámica", d: "Sellamos el faro con protección cerámica para que no se vuelva a opacar tan rápido." },
    ],
    nota: `<p>Para máxima protección contra piedras y rayones, agrega {{link:ppf|PPF en faros}}.</p>`,
    faqs: [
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
      'Lavado y protección del motor de tu carro a domicilio en Monterrey, con cuidado de los componentes eléctricos. Complemento de tu detallado.',
    h1: 'Lavado y protección de motor en Monterrey',
    eyebrow: 'Tratamiento adicional',
    lead: 'Dejamos el motor de tu auto limpio, con plásticos y gomas renovados, para que se vea impecable cada vez que abras el cofre.',
    resumen: 'Limpieza cuidadosa del compartimiento del motor y protección de plásticos y gomas.',
    imagen: 'servicio-motor.webp',
    imagenAlt: 'Motor híbrido de una camioneta, limpio y con plásticos protegidos después del lavado de motor',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de motor de carro', 'Limpieza de motor de auto', 'Lavado de motor a domicilio'],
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
      { t: "Preparación", d: "Con el motor frío, cubrimos las partes eléctricas y sensibles para protegerlas." },
      { t: "Sopleteado", d: "Retiramos hojas, polvo y basura suelta con aire a presión." },
      { t: "Desengrasado", d: "Aplicamos desengrasante de alto rendimiento y trabajamos cada zona con brochas y cepillos de detallado." },
      { t: "Enjuague controlado", d: "Enjuagamos con cuidado, sin presión directa sobre las partes eléctricas." },
      { t: "Secado", d: "Secamos con aire a presión y microfibras." },
      { t: "Protección", d: "Aplicamos protección de base cerámica en plásticos y gomas para que luzcan como nuevos." },
    ],
    nota: `<p>Combínalo con el {{link:exteriores|detallado de exteriores}} y el {{link:interiores|detallado de interiores}} para dejar tu auto completo.</p>`,
    faqs: [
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
      'Lavado de vestiduras, asientos de tela y alfombras de tu carro a domicilio en Monterrey, con máquina de extracción. Quitamos suciedad y manchas.',
    h1: 'Lavado de vestiduras con extracción a domicilio en Monterrey',
    eyebrow: 'Tratamiento adicional',
    lead: 'Asientos y alfombras como nuevos: sacamos la suciedad, las manchas y los malos olores desde el fondo de la fibra, sin que tengas que mover tu auto.',
    resumen: 'Lavado con extracción de asientos de tela y alfombras para retirar suciedad profunda y derrames.',
    imagen: 'servicio-vestiduras.webp',
    imagenAlt: 'Máquina de extracción lavando el asiento de tela de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de asientos de carro', 'Lavado de tapicería de auto', 'Limpieza de vestiduras a domicilio', 'Lavado de alfombras de vehículo'],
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
      { t: "Aspirado", d: "Sopleteamos con aire a presión y aspiramos a fondo asientos, alfombras y tapetes." },
      { t: "Pretratamiento", d: "Aplicamos limpiadores específicos sobre manchas y zonas muy sucias." },
      { t: "Cepillado", d: "Tallamos la tela y las alfombras con cepillos y taladro con cepillos giratorios para aflojar la suciedad desde el fondo." },
      { t: "Inyección-succión", d: "La máquina de extracción inyecta solución limpiadora y succiona la suciedad, las manchas y los malos olores desde el fondo de la fibra." },
      { t: "Secado", d: "Retiramos el exceso de humedad para acelerar el secado." },
    ],
    nota: `<p>¿Asientos de piel? Se limpian e hidratan en el {{link:interiores|detallado de interiores}} y se protegen con un {{link:ceramico|cerámico para piel}}.</p>`,
    faqs: [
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

export const serviciosPrincipales = ['interiores', 'exteriores', 'pulido', 'ceramico', 'ppf'];
export const serviciosAdicionales = ['faros', 'motor', 'vestiduras'];
