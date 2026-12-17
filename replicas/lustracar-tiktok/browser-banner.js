(() => {
  const banner = document.createElement('aside');
  banner.className = 'browser-banner';
  banner.setAttribute('aria-label', 'Abrir en tu navegador');
  banner.innerHTML = `<button class="banner-close" type="button" aria-label="Cerrar aviso">×</button><strong>¿Vienes de TikTok?</strong><p>Las páginas no funcionan correctamente desde la app. Para ver esta sin restricciones, copia el enlace y pégalo en Chrome o Safari.</p><button class="banner-copy" type="button">Copiar enlace del sitio</button><p class="banner-status" role="status" aria-live="polite"></p><div class="banner-manual" hidden><label for="site-link">Mantén pulsado el enlace para copiarlo:</label><input id="site-link" type="text" readonly></div>`;
  document.body.appendChild(banner);
  const button = banner.querySelector('.banner-copy');
  const status = banner.querySelector('.banner-status');
  const manual = banner.querySelector('.banner-manual');
  const input = banner.querySelector('input');
  const url = 'https://lustracar-details.alejandro-herreras.chatgpt.site/';
  input.value = url;
  const selectLink = () => { input.focus(); input.select(); input.setSelectionRange(0, input.value.length); };
  input.addEventListener('click', selectLink);
  banner.querySelector('.banner-close').addEventListener('click', () => {
    banner.remove(); document.body.style.removeProperty('--browser-banner-space');
  });
  const resize = () => document.body.style.setProperty('--browser-banner-space', `${banner.offsetHeight + 24}px`);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(banner);
  resize();
  button.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); copied = true; }
    } catch (_) { /* Use the manual-selection fallback below. */ }
    if (!copied) {
      manual.hidden = false; selectLink();
      try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
    }
    if (copied) {
      manual.hidden = true;
      button.textContent = 'Enlace copiado';
      status.textContent = 'Ahora abre Chrome o Safari y pégalo en la barra de direcciones.';
      button.focus();
    } else {
      status.textContent = 'La app bloqueó la copia automática. Puedes copiarlo aquí abajo.';
    }
    resize();
  });
})();
