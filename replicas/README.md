# Réplicas de los sitios de enlace en biografía

Dos sitios estáticos e independientes, copiados a partir de los archivos públicos de los originales:

| Carpeta | Original |
|---|---|
| `lustracar-instagram/` | https://lustracar-instagram.alejandro-herreras.chatgpt.site/ |
| `lustracar-tiktok/` | https://lustracar-details.alejandro-herreras.chatgpt.site/ |

Cada carpeta contiene `index.html`, `productos.html`, `style.css`, `backgrounds.css`, `products.css`,
`product-search.js` y `assets/` (logos, fondos, gorrito de Navidad, fotos de servicios y 29 imágenes de categorías).

**Única diferencia real entre los dos:** el de TikTok carga además `browser-banner.css` y `browser-banner.js`,
el aviso inferior “¿Vienes de TikTok?” con el botón “Copiar enlace del sitio”.

**Lo único que se quitó:** el script de Cloudflare que el hosting inyecta al final de cada HTML (`/cdn-cgi/challenge-platform/...`).
No es parte del sitio y no funciona fuera de ese hosting.

## Ver localmente

```bash
cd replicas
python3 -m http.server 8091
# http://localhost:8091/lustracar-instagram/
# http://localhost:8091/lustracar-tiktok/
```

## Publicar por separado

Son archivos estáticos: sube el contenido de una carpeta a cualquier hosting (GitHub Pages, Netlify, Cloudflare Pages).
Ningún archivo depende de la otra carpeta.

Al publicar el de TikTok en otra dirección, cambia la URL fija que copia el aviso en
`lustracar-tiktok/browser-banner.js` (`const url = '...'`), o seguirá copiando la dirección original.
