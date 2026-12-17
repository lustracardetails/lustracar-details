# Sitio web de Lustracar Details

Sitio estático (HTML, CSS y un poco de JS) para **Lustracar Details**, servicio de detallado y protección automotriz a domicilio en Monterrey. No necesita base de datos ni servidor: se publica gratis en Netlify, Vercel o GitHub Pages.

---

## 1. Qué hay en la carpeta

| Archivo / carpeta | Para qué sirve |
|---|---|
| `site.config.mjs` | **Datos del negocio**: dominio, zonas, promoción. Lo que dejes vacío sale como `[PENDIENTE]`. |
| `src/servicios.mjs` | **Textos de las 8 páginas de servicio** (qué es, qué incluye, proceso, preguntas frecuentes…). |
| `galeria.config.mjs` | Lista de fotos de **antes y después**. |
| `bitacora.config.mjs` | **Bitácora** de todos tus trabajos (ver sección 2-B). |
| `optimizar-imagenes.mjs` | Convierte tus fotos a WebP del tamaño correcto. |
| `assets/` | Fotos optimizadas y logo (los genera `optimizar-imagenes.mjs`). |
| `assets/originales/` | Aquí pones tus fotos originales sin optimizar. **No se publican.** |
| `static/` | Estilos (`css/styles.css`), JS y favicon. |
| `build.mjs` | Generador: crea la carpeta `dist/` con el sitio terminado, `sitemap.xml`, `robots.txt` y `PENDIENTES.md`. |
| `dist/` | **El sitio listo para publicar.** No lo edites a mano: se regenera. |
| `PENDIENTES.md` | Lista automática de datos e imágenes que faltan. |

Necesitas **Node.js 18 o superior** (descárgalo en https://nodejs.org, versión LTS).

---

## 2. Agregar tu logo y tus fotos

1. Copia tus archivos a `assets/originales/` con estos nombres (la extensión puede ser .jpg, .png o .webp; el tamaño no importa):

   | Nombre | Dónde aparece | Recomendación |
   |---|---|---|
   | `logo.png` | Encabezado y vista previa en WhatsApp/redes | PNG con **fondo transparente** |
   | `hero-inicio` | Portada de la página de inicio | Foto horizontal, tu mejor trabajo |
   | `hero-zonas` | Portada de "Zonas de servicio" | Trabajando en el domicilio de un cliente |
   | `servicio-interiores` | Página y tarjeta de interiores | |
   | `servicio-exteriores` | Exteriores | Espuma o descontaminación |
   | `servicio-pulido` | Pulido | Pulidora en acción o reflejo |
   | `servicio-ceramico` | Cerámico | Gotas de agua sobre la pintura |
   | `servicio-ppf` | PPF | Instalación de película |
   | `servicio-faros` | Faros | Faro restaurado |
   | `servicio-motor` | Motor | Motor limpio |
   | `servicio-vestiduras` | Vestiduras | Máquina de extracción |
   | `galeria/01-antes`, `galeria/01-despues`… | Antes y después | Mismo ángulo y la misma luz en ambas |

2. Corre:
   ```bash
   npm install                    # solo la primera vez
   node optimizar-imagenes.mjs    # convierte a WebP, recorta al tamaño correcto y crea og-image.jpg desde tu logo
   node build.mjs                 # vuelve a generar el sitio
   ```
3. En `galeria.config.mjs`, cambia los textos `[PENDIENTE]` por el auto y lo que se le hizo. Puedes agregar o borrar elementos.

> Usa **fotos de tus propios trabajos**, sobre todo en "Antes y después": Google y tus clientes las valoran mucho más que las fotos de banco de imágenes. Si una foto falta, el sitio muestra un recuadro con el nombre de archivo esperado.

### Logos de las marcas que usas
Pon los logos oficiales (PNG con fondo transparente; los encuentras en la sección de prensa o *media kit* de cada marca) en `assets/originales/marcas/` con estos nombres: `vonixx.png`, `dimension-car-care.png`, `meguiars.png`, `chemical-guys.png`. Corre `node optimizar-imagenes.mjs` y `node build.mjs`. En el sitio se muestran en blanco para que combinen con el diseño. Mientras falte un logo, aparece el nombre de la marca en texto. La lista se edita en `site.config.mjs` → `marcas`.

### Tu logo
Ya está integrado. `assets/originales/logo-original-rojo.png` es tu archivo original (respaldo). `assets/originales/logo.png` es la versión blanca con fondo transparente que se generó a partir de él. Si cambias de logo, reemplaza ese `logo.png` y corre el optimizador.

---

## 2-B. Bitácora de trabajos realizados (tu respaldo y evidencia)

La página **/trabajos-realizados/** es un registro de cada trabajo: fecha, auto, servicios, zona y todas sus fotos. Además, cada página de servicio muestra automáticamente sus 3 trabajos más recientes.

Para agregar un trabajo:
1. Crea una carpeta con fecha y auto en `assets/originales/bitacora/`, por ejemplo `2026-12-15-mazda3-negro/`, y mete ahí todas las fotos de ese trabajo tal como salen del celular.
2. En `bitacora.config.mjs`, agrega un bloque con el mismo `id` que la carpeta (el archivo trae un ejemplo).
3. Corre `node optimizar-imagenes.mjs` y luego `node build.mjs`.

Mientras la bitácora esté vacía, la página no aparece en el menú ni en Google. **Cuida la privacidad de tus clientes:** pon solo el municipio (nunca la dirección) y evita que se lean las placas.

> Las fotos originales de `assets/originales/` no se publican en el sitio, pero sí se guardan en tu repositorio de GitHub. Si quieres que sean un respaldo privado, crea el repositorio como **privado** (Netlify y Vercel funcionan igual con repositorios privados).

---

## 3. Verlo en tu computadora

```bash
node build.mjs
node serve.mjs
```
Abre **http://localhost:8080**. Para verlo en tu celular conectado a la misma red Wi-Fi, abre `http://IP-DE-TU-COMPU:8080`.

Cada vez que cambies un texto o una foto, vuelve a correr `node build.mjs` y recarga la página.

---

## 4. Llenar los datos pendientes

1. Abre `site.config.mjs` y revisa los datos del negocio.
2. En `src/servicios.mjs`, busca `{{pend:` y reemplaza el marcador completo por el texto real.
3. Corre `node build.mjs` y revisa `PENDIENTES.md`: cuando esté vacío, todo está completo.

**No publiques el sitio con marcadores `[PENDIENTE]` visibles.** Se ven en amarillo a propósito para que no se te pase ninguno.

---

## 5. Publicarlo (elige una opción)

Primero sube la carpeta a un repositorio de **GitHub** (cuenta gratis en https://github.com):
1. Crea un repositorio nuevo, por ejemplo `lustracar-details`.
2. Con GitHub Desktop (https://desktop.github.com) elige *Add existing repository*, selecciona esta carpeta, haz *Commit* y luego *Publish*.

### Opción A: Netlify (recomendada)
1. Entra a https://app.netlify.com y crea tu cuenta con GitHub.
2. Elige *Add new site → Import an existing project → GitHub* y selecciona el repositorio.
3. Netlify lee `netlify.toml` (comando `node build.mjs`, carpeta `dist`). Da clic en *Deploy*.
4. En un minuto tendrás una dirección como `lustracar.netlify.app`. Cada cambio que subas a GitHub se publica solo.

*Sin GitHub:* corre `node build.mjs` y arrastra la carpeta `dist` a https://app.netlify.com/drop.

### Opción B: Vercel
1. Entra a https://vercel.com con tu cuenta de GitHub y da clic en *Add New → Project*.
2. Importa el repositorio. Vercel lee `vercel.json` y no tienes que configurar nada más. Da clic en *Deploy*.

### Opción C: GitHub Pages
1. En tu repositorio, ve a *Settings → Pages*.
2. En *Source*, elige **GitHub Actions**. El archivo `.github/workflows/deploy.yml` ya está listo.
3. Cada vez que subas cambios a la rama `main`, se publica automáticamente.

---

## 6. Conectar tu dominio (ej. lustracardetailsmty.com)

1. **Compra el dominio** en Namecheap, GoDaddy, Cloudflare, Google/Squarespace Domains, Hostinger, etc. Un `.com` cuesta alrededor de 10 a 15 USD al año.
2. **Agrégalo en tu hosting:**
   - **Netlify:** *Site configuration → Domain management → Add a domain*.
   - **Vercel:** *Project → Settings → Domains → Add*.
   - **GitHub Pages:** *Settings → Pages → Custom domain*.
3. **Configura el DNS** en el lugar donde compraste el dominio, con los registros que te muestre tu hosting. Normalmente son estos (confírmalos en el panel del hosting, porque pueden cambiar):

   | Hosting | Dominio raíz (`@`) | `www` |
   |---|---|---|
   | Netlify | A → `75.2.60.5` | CNAME → `tu-sitio.netlify.app` |
   | Vercel | A → `76.76.21.21` | CNAME → `cname.vercel-dns.com` |
   | GitHub Pages | 4 registros A → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | CNAME → `tu-usuario.github.io` |

4. Espera a que se propague (de minutos a 24 h). El certificado **HTTPS** se activa solo en los tres servicios.
5. **Muy importante:** abre `site.config.mjs`, pon tu dominio final en `dominio` (ej. `'https://lustracardetailsmty.com'`), corre `node build.mjs` y vuelve a publicar. De ahí salen las URL canónicas, el sitemap y los datos estructurados.
6. Elige una sola versión (con o sin `www`) y redirige la otra. Netlify y Vercel lo hacen desde el panel de dominios.

---

## 7. Darlo de alta en Google Search Console

1. Entra a https://search.google.com/search-console con tu cuenta de Google.
2. *Agregar propiedad* → elige **Dominio** y escribe `lustracardetailsmty.com`.
3. Google te da un registro **TXT**. Agrégalo en el DNS de tu dominio y da clic en *Verificar* (a veces tarda unas horas).
4. En el menú, ve a **Sitemaps**, escribe `sitemap.xml` y da clic en *Enviar*.
5. Usa **Inspección de URLs**: pega la URL de tu página de inicio y da clic en *Solicitar indexación*. Repite con las páginas de servicio más importantes (cerámico, pulido, interiores).
6. Revisa cada semana *Rendimiento*: ahí verás con qué búsquedas apareces.

Para validar los datos estructurados de cualquier página, usa https://search.google.com/test/rich-results.

> Desde 2023, Google solo muestra las preguntas frecuentes como resultado enriquecido en sitios de gobierno y de salud. Aun así, el marcado FAQPage le ayuda a entender tu contenido y no hace daño.

---

## 8. Enlazarlo desde tu Perfil de Negocio de Google

1. Entra a https://business.google.com (o busca "Lustracar Details" en Google estando con tu sesión iniciada).
2. **Editar perfil → Información de contacto → Sitio web**: pon `https://lustracardetailsmty.com/`.
3. Como trabajas a domicilio, configúralo como **negocio de área de servicio**: en *Ubicación* deja la **dirección oculta** y en **Áreas de servicio** agrega Monterrey, San Pedro Garza García, San Nicolás de los Garza, Guadalupe, Apodaca, Santa Catarina y General Escobedo, igual que en el sitio.
4. En **Servicios**, agrega cada servicio con una descripción corta (puedes copiarla de cada página).
5. Usa en el perfil **el mismo nombre, el mismo teléfono y el mismo WhatsApp** que en el sitio. La consistencia ayuda al posicionamiento local.
6. Sube fotos reales seguido y **pide reseñas** a tus clientes al terminar cada trabajo. En las búsquedas locales es de lo que más pesa.
7. Pon también el enlace del sitio en tu biografía de Instagram y TikTok.

---

## 9. Mapa del sitio

| Página | URL | Palabra clave principal |
|---|---|---|
| Inicio | `/` | detallado automotriz a domicilio Monterrey |
| Interiores | `/detallado-de-interiores-monterrey/` | detallado de interiores Monterrey |
| Exteriores | `/lavado-y-descontaminacion-de-exteriores-monterrey/` | detallado de exteriores Monterrey |
| Pulido | `/pulido-y-correccion-de-pintura-monterrey/` | pulido de autos Monterrey / corrección de pintura |
| Cerámico | `/recubrimiento-ceramico-monterrey/` | recubrimiento cerámico Monterrey / cerámico carro mty |
| PPF | `/ppf-monterrey/` | PPF Monterrey |
| Faros | `/restauracion-de-faros-monterrey/` | restauración de faros Monterrey |
| Motor | `/lavado-de-motor-monterrey/` | lavado de motor Monterrey |
| Vestiduras | `/lavado-de-vestiduras-a-domicilio-monterrey/` | lavado de vestiduras a domicilio |
| Zonas | `/zonas-de-servicio/` | detallado a domicilio en el área metropolitana |
| Nuestros trabajos | `/nuestros-trabajos/` | trabajos de detallado Monterrey |
| Contacto | `/contacto/` | (sin palabra clave; es de conversión) |
| Trabajos realizados | `/trabajos-realizados/` | trabajos de detallado automotriz en Monterrey (se activa al agregar el primer trabajo) |

El polarizado aparece como **"Próximamente"** en el inicio y en el pie de página. Cuando lo ofrezcas, se puede crear su página con el mismo formato que las demás.
