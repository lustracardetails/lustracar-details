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
    nombreSchema: 'Detallado y limpieza profunda de interiores a domicilio',
    serviceType: 'Detallado automotriz de interiores',
    palabraClave: 'detallado de interiores Monterrey',
    titulo: 'Detallado de interiores de carro a domicilio en Monterrey',
    descripcion:
      'Limpieza de interiores de carro a domicilio en Monterrey: aspirado, lavado de cielo y asientos con inyección-succión, desinfección y protección cerámica.',
    h1: 'Detallado y limpieza profunda de interiores a domicilio en Monterrey',
    eyebrow: 'Interiores',
    lead: 'Dejamos el interior de tu auto impecable, sin importar el material: piel, plástico, tela, vinil o goma. Cada superficie recibe el producto y la técnica que necesita para quedar al 100%.',
    resumen: 'Limpieza profunda de todo el interior, sin importar el material: piel, plástico, tela, vinil o goma.',
    imagen: 'servicio-interiores.webp',
    imagenAlt: 'Detallado de interiores de un carro: limpieza con brocha del volante y el asiento de piel',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Limpieza de interiores de carro a domicilio', 'Lavado de interiores de auto', 'Estética automotriz de interiores', 'Limpieza de asientos y tapicería de vehículo'],
    seo: 'Si buscas <strong>limpieza de interiores de carro a domicilio</strong>, lavado de asientos y tapicería o un servicio de estética automotriz para el interior de tu vehículo en Monterrey, este es el servicio: vamos a tu casa u oficina, sin que tengas que llevar tu auto a un autolavado.',
    esExtra: false,
    queEs: `
      <p>El interior es la parte del auto que más usas y la que más resiente el día a día: polvo que entra por las ventanas, migajas, derrames, sudor en el volante, el sol que reseca los plásticos y el uso constante de botones y pantallas. Una aspirada rápida no llega a nada de eso.</p>
      <p>El detallado de interiores es una limpieza a fondo de <strong>todas las piezas de la cabina</strong>, y llegamos <strong>hasta el último rincón del interior</strong>: limpiamos, detallamos, desinfectamos y aspiramos a profundidad cada superficie, sea de piel, tela o vinil. También <strong>lavamos el cielo</strong> (el tapiz del techo) y, si es necesario, lavamos los <strong>asientos de tela y la tapicería con inyección-succión</strong>, un método que inyecta la solución de limpieza dentro de la fibra y la succiona junto con la suciedad. Cada material lleva su producto y su técnica, porque lo que funciona en un plástico puede maltratar una piel. Para terminar aplicamos una <strong>protección con base cerámica</strong> que hidrata los plásticos, el vinil y las gomas, y que dura hasta 10 meses.</p>
      <p>No usamos abrillantadores que dejan el tablero grasoso y lleno de reflejos. La idea es que el interior se vea y se sienta como debe: limpio, con un acabado uniforme y agradable al tacto.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li><strong>Autos nuevos</strong>, para proteger los materiales desde el principio.</li>
        <li><strong>Seminuevos recién comprados</strong>, para desinfectar y empezar de cero.</li>
        <li><strong>Autos de uso diario</strong>, familiares o de trabajo, que acumulan suciedad en rincones que no se ven.</li>
        <li><strong>Autos con algunos años</strong> cuyos plásticos ya se ven opacos o resecos.</li>
        <li>Si vas a <strong>vender tu auto</strong> y quieres que cause una mejor primera impresión.</li>
      </ul>`,
    incluye: [
      'Aspirado profundo de asientos, alfombras, tapetes, costuras y hasta el último rincón del interior.',
      'Limpieza y detallado de tablero, consola, paneles de puertas, volante, palanca, botones y rejillas.',
      'Limpieza de asientos según su material: piel, tela o vinil.',
      'Lavado con inyección-succión de asientos de tela y tapicería, si es necesario.',
      'Lavado del cielo (tapiz del techo).',
      'Desinfección de las superficies del interior, sobre todo las que más se tocan.',
      'Protección con base cerámica e hidratación de plásticos, vinil y gomas, con hasta 10 meses de duración.',
    ],
    beneficios: [
      'Una cabina limpia e higiénica hasta el último rincón, para ti y para quien viaja contigo.',
      'Plásticos y vinil hidratados, con un acabado uniforme y sin brillo grasoso.',
      'La protección hace que la suciedad se adhiera menos y que el interior sea más fácil de mantener.',
      'Ayuda a que los materiales no se resequen tan rápido con el calor y el sol de Monterrey.',
      'Lo hacemos en tu domicilio: no pierdes tiempo llevando y recogiendo el auto.',
    ],
    proceso: [
      { t: 'Revisión del interior', d: 'Identificamos los materiales, las manchas y las zonas delicadas para elegir los productos adecuados.' },
      { t: 'Retiro y aspirado', d: 'Sacamos los tapetes y aspiramos a profundidad asientos, alfombras, costuras y rincones.' },
      { t: 'Limpieza pieza por pieza', d: 'Detallamos cada superficie con cepillos, microfibras y productos específicos para piel, tela o vinil, y lavamos el cielo.' },
      { t: 'Inyección-succión', d: 'Si los asientos de tela o la tapicería lo necesitan, los lavamos con inyección-succión para sacar la suciedad de dentro de la fibra.' },
      { t: 'Desinfección', d: 'Desinfectamos las superficies de contacto: volante, palanca, manijas, botones y cinturones.' },
      { t: 'Protección cerámica', d: 'Aplicamos la protección con base cerámica e hidratamos plásticos, vinil y gomas.' },
      { t: 'Revisión final', d: 'Revisamos el resultado contigo antes de terminar.' },
    ],
    nota: `<p>Para asientos de piel también puedes agregar un {{link:ceramico|cerámico para piel}}.</p>`,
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
    nombreSchema: 'Detallado, lavado y descontaminación profunda de exteriores',
    serviceType: 'Detallado automotriz de exteriores',
    palabraClave: 'detallado de exteriores Monterrey',
    titulo: 'Lavado de carro a domicilio y descontaminación en Monterrey',
    descripcion:
      'Lavado de carros a domicilio en Monterrey, más completo que un autolavado: descontaminación de pintura, manchas de agua, chapopote, insectos y más.',
    h1: 'Lavado, detallado y descontaminación profunda de exteriores en Monterrey',
    eyebrow: 'Exteriores',
    lead: 'Un lavado normal quita el polvo. Nosotros retiramos la contaminación que se queda pegada a la pintura y que ningún jabón saca.',
    resumen: 'Retiro de contaminación férrica, manchas de agua, chapopote, insectos y suciedad adherida. Mucho más que un lavado.',
    imagen: 'servicio-exteriores.webp',
    imagenAlt: 'Lavado a mano de un carro a domicilio con guante de microfibra y espuma',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de carros a domicilio', 'Autolavado a domicilio', 'Car wash a domicilio', 'Lavado de autos y camionetas', 'Descontaminación de pintura automotriz'],
    seo: 'Si buscas <strong>lavado de carros a domicilio</strong>, un autolavado o car wash que vaya hasta tu casa en Monterrey, aquí lo tienes, y más completo: además de lavar tu auto o camioneta, descontaminamos la pintura para que tu vehículo quede limpio de verdad.',
    esExtra: false,
    queEs: `
      <p>Pasa la mano por el cofre de tu auto recién lavado. Si se siente áspero, es porque la pintura tiene <strong>contaminación adherida</strong>: partículas de hierro que sueltan los frenos y el ambiente, manchas de agua con minerales, chapopote, restos de insectos, excremento de ave y residuos grasos. El jabón y la esponja no la quitan, y con el tiempo opaca el acabado y puede marcar el barniz.</p>
      <p>Nuestro servicio de detallado de exteriores combina un lavado cuidadoso con una <strong>descontaminación profunda de todas las piezas del exterior</strong>. Usamos un producto específico para cada tipo de contaminación: removedores de partículas férricas, productos para manchas de agua y oxidación superficial, y desengrasantes para chapopote y residuos. Es mucho más que un lavado convencional.</p>
      <p>Además, es el primer paso obligatorio antes de un {{link:pulido|pulido o corrección de pintura}} y antes de aplicar un {{link:ceramico|recubrimiento cerámico}}: ninguna protección se adhiere bien sobre una pintura contaminada.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos que se lavan seguido pero se sienten <strong>ásperos al tacto</strong> o se ven opacos.</li>
        <li>Autos con <strong>manchas de agua</strong>, puntos naranjas de óxido superficial o restos de chapopote.</li>
        <li>Autos que se estacionan bajo árboles, cerca de obras o en la calle.</li>
        <li>Seminuevos recién comprados que necesitan una limpieza a fondo.</li>
        <li>Cualquier auto al que se le vaya a hacer pulido, cerámico o PPF.</li>
      </ul>`,
    incluye: [
      'Lavado cuidadoso de carrocería, rines, llantas, vidrios, molduras y emblemas.',
      'Retiro de contaminación férrica (partículas de hierro incrustadas en la pintura).',
      'Retiro de manchas de agua y oxidación superficial.',
      'Retiro de chapopote, insectos, excremento de ave y residuos grasos.',
      'Limpieza de la suciedad adherida en todas las piezas del exterior.',
    ],
    beneficios: [
      'Pintura lisa al tacto y con más brillo, aunque no se pula.',
      'Detiene el daño de contaminantes agresivos, como el excremento de ave, antes de que marquen el barniz.',
      'Deja la superficie lista para pulir o para aplicar protección.',
      'Mejora el aspecto de rines, vidrios y molduras, no solo de la pintura.',
    ],
    proceso: [
      { t: 'Inspección', d: 'Revisamos la pintura, los vidrios y los rines para identificar qué tipo de contaminación tiene el auto.' },
      { t: 'Rines y llantas', d: 'Los limpiamos primero, porque son la parte más sucia y no queremos pasar esa suciedad a la pintura.' },
      { t: 'Lavado', d: 'Lavamos la carrocería con productos y microfibras que cuidan el barniz.' },
      { t: 'Descontaminación', d: 'Aplicamos removedores específicos para partículas férricas, chapopote, manchas de agua y residuos.' },
      { t: 'Secado y revisión', d: 'Secamos con microfibras y revisamos que la superficie haya quedado limpia y lisa.' },
    ],
    nota: `<p><strong>Para ser claros:</strong> la descontaminación no quita rayones, hologramas ni marcas grabadas en el barniz. Para eso existe el {{link:pulido|pulido y corrección de pintura}}. Si ya pagaste por dejar la pintura impecable, protégela con un {{link:ceramico|recubrimiento cerámico}}.</p>`,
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
    h1: 'Corrección, pulido y abrillantado de pintura en Monterrey',
    eyebrow: 'Pulido',
    lead: 'Le devolvemos la profundidad y el reflejo a tu pintura eliminando los microrrayones, hologramas y la opacidad que el tiempo y los malos lavados dejan.',
    resumen: 'Pulido a máquina contra pintura opaca, hologramas y microrrayones. La corrección completa busca eliminar del 90 al 95% de los defectos corregibles.',
    imagen: 'servicio-pulido.webp',
    imagenAlt: 'Pulidora trabajando sobre la pintura de un carro para quitar microrrayones',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Pulido de carro', 'Pulido de autos a domicilio', 'Quitar rayones de la pintura del carro', 'Pulido y encerado de vehículo', 'Abrillantado de pintura automotriz'],
    seo: 'Si buscas <strong>pulido de carro a domicilio</strong>, quitar rayones finos de la pintura o devolverle el brillo a tu auto o camioneta en Monterrey, este es el servicio: corregimos la pintura de tu vehículo en tu domicilio.',
    esExtra: false,
    queEs: `
      <p>La pintura de tu auto tiene una capa transparente llamada barniz. Con los lavados con franela o esponja, los autolavados de rodillos y el sol, ese barniz se llena de <strong>microrrayones</strong> (las “telarañas” que ves cuando le da la luz), <strong>hologramas</strong> que dejan los pulidos mal hechos y <strong>opacidad</strong>. En autos de color oscuro se nota todavía más.</p>
      <p>La corrección de pintura es un <strong>pulido a máquina</strong> que nivela el barniz retirando una capa mínima, lo justo para eliminar o reducir esos defectos. Después se abrillanta para recuperar el acabado espejo. Es un trabajo técnico: hay que elegir bien la máquina, el pad y el compuesto para cada pintura, y saber cuándo parar.</p>
      <h3>Corrección completa o pulido localizado</h3>
      <p>En una <strong>corrección completa</strong> buscamos eliminar <strong>del 90 al 95% de los defectos corregibles</strong>, según el estado de tu pintura. También hacemos <strong>pulido localizado</strong>, que mejora las zonas más afectadas pero <strong>no equivale a una corrección completa</strong>. Preferimos aclararlo desde el principio para que sepas exactamente qué esperar.</p>
      <p>También pulimos los <strong>rines</strong> y, como extra, el <strong>negro piano</strong> interior y exterior: esas piezas brillantes que se rayan con solo pasarles un trapo.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos con la pintura <strong>opaca</strong> o sin reflejo.</li>
        <li>Autos oscuros con <strong>telarañas</strong> y hologramas visibles al sol.</li>
        <li>Seminuevos que se lavaron mal durante años.</li>
        <li>Autos a los que se les va a aplicar un recubrimiento cerámico o PPF.</li>
        <li>Si vas a vender y quieres que el auto luzca su mejor versión.</li>
      </ul>`,
    incluye: [
      'Lavado y descontaminación previos: siempre se pule sobre una pintura limpia.',
      'Inspección de la pintura con iluminación para ubicar los defectos.',
      'Protección con cinta de plásticos, gomas y emblemas sensibles.',
      'Pulido a máquina por etapas: corrección completa o pulido localizado, según lo que elijas.',
      'Abrillantado final para recuperar el acabado espejo.',
      'Pulido de rines.',
      'Extra: pulido de negro piano interior y exterior.',
    ],
    beneficios: [
      'Un reflejo más profundo y un color más vivo.',
      'Menos microrrayones y hologramas visibles bajo el sol.',
      'Una base perfecta para aplicar un recubrimiento cerámico.',
      'Mejor presentación del auto si lo vas a vender.',
    ],
    proceso: [
      { t: 'Inspección', d: 'Revisamos la pintura con luz para ver qué defectos tiene y cuáles son corregibles.' },
      { t: 'Preparación', d: 'Lavamos, descontaminamos y protegemos con cinta las piezas que no deben tocarse.' },
      { t: 'Prueba', d: 'Hacemos una prueba en una zona para elegir la combinación de pad y compuesto adecuada para tu pintura.' },
      { t: 'Corrección', d: 'Pulimos panel por panel, en una o varias etapas según el nivel de corrección.' },
      { t: 'Abrillantado', d: 'Refinamos el acabado para darle máxima claridad y reflejo.' },
      { t: 'Revisión', d: 'Limpiamos los residuos y revisamos el resultado con luz antes de entregarte el auto.' },
    ],
    nota: `<p><strong>Lo que el pulido no hace:</strong> los rayones profundos que atraviesan el barniz y llegan al color o al primer no se eliminan puliendo; en algunos casos se pueden suavizar, pero no desaparecen. Tampoco se debe pulir a cada rato, porque cada corrección retira un poco de barniz. Por eso, después de pulir, lo ideal es proteger la pintura con un {{link:ceramico|recubrimiento cerámico}} y las zonas más expuestas con {{link:ppf|PPF}}.</p>`,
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
    lead: 'Protección de 1, 2, 5 o 7 años para la pintura y todas las superficies de tu auto, con productos Dimension Car Care y aplicada en tu domicilio.',
    resumen: 'Protección Dimension Car Care de 1, 2, 5 o 7 años: repelencia al agua, protección UV y realce del acabado espejo.',
    imagen: 'servicio-ceramico.webp',
    imagenAlt: 'Aplicación de recubrimiento cerámico sobre la pintura roja de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Cerámico para carro', 'Tratamiento cerámico automotriz', 'Nano cerámico para auto', 'Protección cerámica de pintura de vehículo'],
    seo: 'Si buscas <strong>cerámico para carro</strong>, un tratamiento cerámico o nano cerámico para proteger la pintura de tu auto o camioneta en Monterrey, este es el servicio, aplicado en tu domicilio.',
    esExtra: false,
    queEs: `
      <p>Un recubrimiento cerámico es un líquido que, al curar, forma una capa dura y transparente adherida a la superficie del auto. Esa capa protege la pintura y hace que el auto sea mucho más fácil de mantener limpio. Si buscas un cerámico para tu carro en Mty, esto es lo que necesitas saber antes de elegir.</p>
      <p>Trabajamos con recubrimientos <strong>multisuperficie de Dimension Car Care</strong>, con opciones de <strong>1, 2, 5 o 7 años</strong> de protección para <strong>todas las piezas del exterior e interior</strong>. Te ayudamos a elegir según el uso del auto, cuánto tiempo piensas conservarlo y el nivel de cuidado que le vas a dar.</p>
      <h3>Cerámicos por superficie</h3>
      <p>Además del recubrimiento general, puedes agregar cerámicos específicos para <strong>rines</strong> (el polvo de freno se adhiere menos), <strong>vidrios</strong> (el agua escurre y mejora la visibilidad con lluvia), <strong>piel</strong> y <strong>plásticos</strong>. Se agregan como complemento a tu servicio de detallado.</p>
      <h3>Lo que debes saber</h3>
      <p>El cerámico “sella” el estado en el que está la pintura: si tiene microrrayones, quedan debajo. Por eso recomendamos aplicarlo después de un {{link:pulido|pulido o corrección de pintura}}. Y aunque reduce las marcas de lavado, <strong>no es un blindaje</strong>: no evita rayones profundos, golpes ni piedras. Para eso existe el {{link:ppf|PPF}}.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li><strong>Autos nuevos</strong> que quieres conservar como de agencia.</li>
        <li>Autos a los que se les acaba de hacer <strong>pulido</strong> y quieres proteger ese resultado.</li>
        <li>Quien quiere lavar menos seguido y con menos esfuerzo.</li>
        <li>Autos que pasan mucho tiempo al sol.</li>
      </ul>`,
    incluye: [
      'Lavado y descontaminación profunda de la pintura.',
      'Pulido de la pintura, según su estado.',
      'Preparación y desengrasado de la superficie para que el cerámico se adhiera correctamente.',
      'Aplicación del recubrimiento Dimension Car Care de la duración elegida (1, 2, 5 o 7 años).',
      'Extras opcionales: cerámico para rines, vidrios, piel y plásticos.',
      'Indicaciones de cuidado para que la protección dure lo que debe durar.',
    ],
    beneficios: [
      'Repelencia intensa al agua: las gotas escurren y se llevan parte de la suciedad.',
      'La suciedad y la contaminación se adhieren menos.',
      'Protección contra los rayos UV que opacan la pintura.',
      'Menos fricción al lavar y, por lo tanto, menos riesgo de marcas.',
      'Realza el brillo y el acabado espejo de la pintura.',
    ],
    proceso: [
      { t: 'Asesoría', d: 'Elegimos juntos la duración del cerámico y las superficies que quieres proteger.' },
      { t: 'Lavado y descontaminación', d: 'Retiramos toda la contaminación adherida.' },
      { t: 'Pulido', d: 'Corregimos o mejoramos la pintura según su estado, porque el cerámico sella lo que queda debajo.' },
      { t: 'Preparación', d: 'Desengrasamos la superficie para que no quede ningún residuo entre la pintura y el cerámico.' },
      { t: 'Aplicación', d: 'Aplicamos el recubrimiento panel por panel y retiramos el excedente en el tiempo indicado.' },
      { t: 'Curado y entrega', d: 'Te explicamos los cuidados de los primeros días y cómo lavar tu auto de ahora en adelante.' },
    ],
    nota: `<p>Para lavar un auto con cerámico conviene usar shampoo de pH neutro y microfibras limpias. Puedes conseguir productos de lavado y mantenimiento en {{promo}}.</p>`,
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
    lead: 'Una película transparente que protege las piezas que más se rayan con el uso diario: pantallas, negro piano, faros, retrovisores y manijas.',
    resumen: 'Película transparente para pantallas, negro piano, faros, retrovisores, manijas y quemacocos.',
    imagen: 'servicio-ppf.webp',
    imagenAlt: 'Instalación de película PPF transparente en el poste de la puerta de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Película protectora de pintura para carro', 'Mica protectora transparente para auto', 'Paint protection film', 'PPF para vehículo'],
    seo: 'Si buscas <strong>película protectora para carro</strong>, PPF o una mica transparente que proteja las zonas más delicadas de tu auto o camioneta en Monterrey, este es el servicio, instalado en tu domicilio.',
    esExtra: true,
    queEs: `
      <p>El PPF (<em>Paint Protection Film</em>) es una película de poliuretano transparente que se adhiere a la superficie y funciona como una barrera física: recibe los rayones, los rozones y las marcas del uso diario para que no los reciba la pieza original.</p>
      <p>Lo instalamos <strong>por zonas</strong>, justo en las piezas que más sufren:</p>
      <ul class="lista-check">
        <li><strong>Pantallas e instrumentos:</strong> se rayan con los dedos, con los paños y con el polvo.</li>
        <li><strong>Negro piano:</strong> consolas, marcos y molduras brillantes que se marcan con solo limpiarlos.</li>
        <li><strong>Faros:</strong> los protege de piedras, rayones y del desgaste del sol.</li>
        <li><strong>Retrovisores:</strong> una de las zonas que más rozones recibe.</li>
        <li><strong>Cavidades de manijas:</strong> donde las uñas, los anillos y las llaves rayan la pintura.</li>
        <li><strong>Quemacocos</strong>, incluido el panorámico.</li>
      </ul>
      <p>Cada zona se agrega como <strong>complemento a un servicio de detallado</strong>. Así la película se instala sobre una superficie limpia y en buen estado, que es como debe ser.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li><strong>Autos nuevos</strong> cuyas piezas quieres mantener como de agencia.</li>
        <li>Autos con mucho <strong>negro piano</strong> o pantallas grandes.</li>
        <li>Quien ya pulió el negro piano o los faros y no quiere que se vuelvan a dañar.</li>
      </ul>`,
    incluye: [
      'Limpieza y descontaminación de la zona a proteger.',
      'Corte y ajuste de la película a la medida de la pieza.',
      'Instalación sin burbujas y sellado de bordes.',
      'Indicaciones de cuidado posteriores a la instalación.',
    ],
    beneficios: [
      'Barrera física contra rayones y rozones del día a día.',
      'Conserva la apariencia original de las piezas más delicadas.',
      'Es transparente y respeta el acabado de la pieza.',
      'Se puede combinar con un recubrimiento cerámico para tener protección completa.',
    ],
    proceso: [
      { t: 'Elección de zonas', d: 'Definimos contigo qué piezas proteger según el uso que le das al auto.' },
      { t: 'Preparación', d: 'Limpiamos y descontaminamos la zona. Si tiene marcas, se recomienda pulirla antes, porque la película las deja debajo.' },
      { t: 'Corte y ajuste', d: 'Ajustamos la película a la forma de cada pieza.' },
      { t: 'Instalación', d: 'La colocamos, retiramos las burbujas y sellamos los bordes.' },
      { t: 'Revisión', d: 'Revisamos la instalación y te damos los cuidados de los primeros días.' },
    ],
    nota: `<p><strong>PPF y cerámico no compiten, se complementan.</strong> El {{link:ceramico|recubrimiento cerámico}} da repelencia, brillo y facilidad de lavado a todo el auto; el PPF da protección física en las zonas de más riesgo. Si tus faros ya están opacos, primero se hace la {{link:faros|restauración de faros}} y después se protegen con PPF.</p>`,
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
    lead: 'Unos faros opacos hacen ver viejo a cualquier auto y alumbran menos. Los restauramos y los protegemos para que se mantengan claros por más tiempo.',
    resumen: 'Descontaminación, lijado, pulido y protección cerámica para faros opacos o amarillentos.',
    imagen: 'servicio-faros.webp',
    imagenAlt: 'Pulido a máquina del faro de un carro blanco',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Pulido de faros', 'Limpieza de faros opacos', 'Restauración de faros amarillentos', 'Pulido de faros de carro a domicilio'],
    seo: 'Si buscas <strong>pulido de faros</strong> o limpiar los faros opacos o amarillos de tu carro en Monterrey, este es el servicio: los restauramos en tu domicilio como complemento de un detallado.',
    esExtra: true,
    queEs: `
      <p>La mayoría de los faros modernos son de policarbonato, un plástico que sale de fábrica con una capa de protección contra el sol. Con los años, el sol y la intemperie degradan esa capa: el faro se pone <strong>amarillento, opaco o con aspecto quemado</strong>. Además de verse mal, deja pasar menos luz.</p>
      <p>La restauración de faros retira la capa dañada y devuelve la transparencia al plástico. Nuestro proceso incluye <strong>descontaminación, lijado, pulido y protección cerámica</strong>. Ese último paso es el que muchos se saltan, y es la razón por la que tantos faros “pulidos” se vuelven a poner amarillos en poco tiempo.</p>
      <p>Es un <strong>tratamiento adicional</strong>: se contrata como complemento de un servicio de detallado.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos con faros <strong>amarillentos u opacos</strong> por el sol.</li>
        <li>Autos que vas a vender y quieres que se vean mejor cuidados.</li>
        <li>Quien siente que sus faros ya no alumbran como antes.</li>
      </ul>`,
    incluye: [
      'Descontaminación de la superficie del faro.',
      'Protección con cinta de la pintura y las molduras alrededor.',
      'Lijado progresivo para retirar la capa dañada.',
      'Pulido para devolver la transparencia.',
      'Protección cerámica para retrasar que vuelva a opacarse.',
    ],
    beneficios: [
      'Faros claros que mejoran el aspecto de todo el frente del auto.',
      'Mejor paso de la luz.',
      'Una protección que ayuda a que el resultado dure más.',
      'Se puede complementar con PPF para faros.',
    ],
    proceso: [
      { t: 'Revisión', d: 'Revisamos si la opacidad es por fuera (se puede restaurar) o por dentro del faro.' },
      { t: 'Preparación', d: 'Descontaminamos y protegemos con cinta la pintura y las molduras alrededor.' },
      { t: 'Lijado', d: 'Retiramos la capa degradada con lijas de grano progresivo.' },
      { t: 'Pulido', d: 'Pulimos hasta recuperar la transparencia.' },
      { t: 'Protección cerámica', d: 'Sellamos el faro con protección cerámica.' },
    ],
    nota: `<p><strong>Con honestidad:</strong> si el faro tiene humedad o daño <em>por dentro</em>, o el plástico está cuarteado a profundidad, la restauración exterior no lo resuelve. Te lo decimos al revisarlo. Para una protección física contra piedras y rayones, puedes agregar {{link:ppf|PPF en faros}}.</p>`,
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
    lead: 'Limpiamos el compartimiento del motor con cuidado y protegemos sus plásticos y gomas para que se vea como debe.',
    resumen: 'Limpieza cuidadosa del compartimiento del motor y protección de plásticos y gomas.',
    imagen: 'servicio-motor.webp',
    imagenAlt: 'Motor híbrido de una camioneta, limpio y con plásticos protegidos después del lavado de motor',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de motor de carro', 'Limpieza de motor de auto', 'Lavado de motor a domicilio'],
    seo: 'Si buscas <strong>lavado de motor de carro</strong> o limpieza del motor de tu auto o camioneta en Monterrey, este es el servicio, hecho en tu domicilio como complemento de un detallado.',
    esExtra: true,
    queEs: `
      <p>Bajo el cofre se acumulan polvo, grasa, hojas y residuos que nadie ve, hasta que abres el cofre frente a un comprador o un mecánico. El lavado de motor es una <strong>limpieza cuidadosa del compartimiento del motor</strong>, seguida de una <strong>protección de plásticos y gomas</strong> que les devuelve un aspecto uniforme.</p>
      <p>Lavar un motor no es echarle agua a presión. Se hace con el motor frío, cubriendo los componentes eléctricos sensibles, con desengrasantes adecuados, cepillos y un enjuague controlado.</p>
      <p>Es un <strong>tratamiento adicional</strong>: se contrata como complemento de un servicio de detallado.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos que vas a <strong>vender</strong>: un motor limpio da confianza.</li>
        <li>Seminuevos recién comprados.</li>
        <li>Quien quiere tener el auto limpio de verdad, también por dentro del cofre.</li>
      </ul>`,
    incluye: [
      'Protección de los componentes eléctricos sensibles.',
      'Desengrasado del compartimiento del motor.',
      'Limpieza con cepillos de las zonas con grasa y suciedad acumulada.',
      'Enjuague controlado y secado.',
      'Protección de plásticos y gomas del compartimiento.',
    ],
    beneficios: [
      'Un compartimiento limpio y con mejor presentación.',
      'Es más fácil detectar a tiempo fugas o mangueras dañadas.',
      'Plásticos y gomas protegidos del calor y del resecamiento.',
      'Mejor impresión al vender el auto.',
    ],
    proceso: [
      { t: 'Motor frío', d: 'Siempre trabajamos con el motor frío.' },
      { t: 'Protección', d: 'Cubrimos los componentes eléctricos y las tomas de aire sensibles.' },
      { t: 'Desengrasado', d: 'Aplicamos desengrasante y lo trabajamos con cepillos.' },
      { t: 'Enjuague y secado', d: 'Enjuagamos de forma controlada, sin agua a presión directa, y secamos.' },
      { t: 'Protección', d: 'Aplicamos protección a los plásticos y las gomas.' },
    ],
    nota: `<p><strong>Importante:</strong> el lavado de motor es un servicio estético. No repara fugas ni sustituye una revisión mecánica; si al limpiar notamos algo raro, te lo comentamos para que lo revise tu mecánico. Combínalo con el {{link:exteriores|detallado de exteriores}} y el {{link:interiores|detallado de interiores}} para dejar el auto completo.</p>`,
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
    lead: 'Limpiamos tus asientos de tela y alfombras por dentro de la fibra, no solo por encima, sin que tengas que mover el auto.',
    resumen: 'Lavado con extracción de asientos de tela y alfombras para retirar suciedad profunda y derrames.',
    imagen: 'servicio-vestiduras.webp',
    imagenAlt: 'Máquina de extracción lavando el asiento de tela de un carro',
    // Sinónimos y frases de búsqueda (SEO): van al schema y a un párrafo discreto al final de "En qué consiste".
    alias: ['Lavado de asientos de carro', 'Lavado de tapicería de auto', 'Limpieza de vestiduras a domicilio', 'Lavado de alfombras de vehículo'],
    seo: 'Si buscas <strong>lavado de asientos de carro</strong>, lavado de tapicería o de vestiduras a domicilio en Monterrey, este es el servicio: lavamos los asientos y alfombras de tu vehículo sin que lo saques de tu cochera.',
    esExtra: true,
    queEs: `
      <p>La tela de los asientos y las alfombras absorbe todo: café, refresco, comida, sudor, lodo y polvo. Por encima pueden verse “más o menos”, pero la suciedad se queda dentro de la fibra y de la espuma, y es la que causa manchas que regresan y olores.</p>
      <p>El lavado de vestiduras con <strong>extracción</strong> limpia por dentro: aplicamos un producto de limpieza, lo trabajamos con cepillo y con una máquina extractora que inyecta y succiona al mismo tiempo, sacando la suciedad disuelta en lugar de dejarla dentro. Lo hacemos en tu domicilio, en <strong>asientos de tela y alfombras</strong>.</p>
      <p>Es un <strong>tratamiento adicional</strong>: se contrata como complemento de un servicio de detallado, normalmente del {{link:interiores|detallado de interiores}}.</p>`,
    paraQuien: `
      <ul class="lista-check">
        <li>Autos con <strong>asientos de tela</strong> manchados o percudidos.</li>
        <li>Autos familiares, con niños o mascotas.</li>
        <li>Alfombras con lodo, tierra o derrames.</li>
        <li>Seminuevos que quieres dejar como nuevos por dentro.</li>
      </ul>`,
    incluye: [
      'Aspirado profundo previo.',
      'Pretratamiento de manchas.',
      'Lavado con cepillo de asientos de tela y alfombras.',
      'Extracción de la suciedad con máquina.',
      'Recomendaciones de secado y ventilación.',
    ],
    beneficios: [
      'Retira la suciedad que está dentro de la fibra, no solo la de encima.',
      'Ayuda a eliminar los olores que causa la suciedad acumulada.',
      'Mejora mucho el aspecto de los asientos y las alfombras.',
      'Lo hacemos en tu casa u oficina.',
    ],
    proceso: [
      { t: 'Aspirado', d: 'Retiramos el polvo y los residuos sueltos.' },
      { t: 'Pretratamiento', d: 'Aplicamos producto en las manchas y lo dejamos actuar.' },
      { t: 'Lavado', d: 'Trabajamos la tela y las alfombras con cepillo.' },
      { t: 'Extracción', d: 'La máquina inyecta y succiona para sacar la suciedad disuelta.' },
      { t: 'Secado', d: 'Retiramos la mayor cantidad de humedad posible y te damos recomendaciones para ventilar el auto.' },
    ],
    nota: `<p><strong>Con honestidad:</strong> la mayoría de las manchas salen o se reducen mucho, pero algunas, como la tinta, los tintes o las manchas muy viejas, pueden no salir al 100%. Te lo decimos al revisarlas. Los asientos de <strong>piel</strong> no se lavan con extracción: se limpian e hidratan en el {{link:interiores|detallado de interiores}} y se pueden proteger con un {{link:ceramico|cerámico para piel}}.</p>`,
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
