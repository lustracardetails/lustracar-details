// Lustracar Details: JS mínimo (menú móvil y copiar código de descuento)
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-abierto', open);
    toggle.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // Cierra el submenú de servicios al hacer clic fuera (escritorio)
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.has-sub details[open]').forEach((d) => {
      if (!d.contains(e.target) && window.matchMedia('(min-width: 960px)').matches) d.removeAttribute('open');
    });
  });

  // Copiar el código de descuento
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let timer;

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.copy;
      let ok = false;
      try {
        await navigator.clipboard.writeText(code);
        ok = true;
      } catch (_) {
        ok = false;
      }
      toast.textContent = ok ? `Código ${code} copiado` : `Tu código es ${code}`;
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('show'), 2200);
    });
  });

  // Filtro de la bitácora de trabajos
  const filtros = document.querySelectorAll('.filtro');
  filtros.forEach((b) => {
    b.addEventListener('click', () => {
      const f = b.dataset.filtro;
      filtros.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      document.querySelectorAll('.trabajo').forEach((t) => {
        t.hidden = !!f && !t.dataset.servicios.split(' ').includes(f);
      });
    });
  });
})();

// ---- Carrusel "Nuestro trabajo" + visor de fotos ----
document.querySelectorAll('[data-carrusel]').forEach((car) => {
  const pista = car.querySelector('.carrusel-pista');
  const slides = [...car.querySelectorAll('.slide')];
  const actual = car.querySelector('[data-actual]');
  const visor = car.querySelector('.visor');
  let i = 0;

  const marcar = (n) => {
    i = n;
    slides.forEach((s, k) => s.classList.toggle('activa', k === n));
    if (actual) actual.textContent = slides[n].dataset.n || String(n + 1);
  };
  const ir = (n, inmediato) => {
    n = (n + slides.length) % slides.length;
    const s = slides[n];
    const left = s.offsetLeft - (pista.clientWidth - s.clientWidth) / 2;
    if (inmediato) { pista.style.scrollBehavior = 'auto'; pista.scrollLeft = left; pista.style.scrollBehavior = ''; }
    else pista.scrollTo({ left });
    marcar(n);
  };
  // Detecta qué foto quedó al centro al deslizar con el dedo
  let t;
  pista.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const centro = pista.scrollLeft + pista.clientWidth / 2;
      let mejor = 0, dist = Infinity;
      slides.forEach((s, k) => {
        const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - centro);
        if (d < dist) { dist = d; mejor = k; }
      });
      marcar(mejor);
    }, 80);
  }, { passive: true });
  car.querySelectorAll('.carrusel-btn').forEach((b) => b.addEventListener('click', () => ir(i + Number(b.dataset.dir))));
  pista.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(i - 1); }
  });
  const inicio = Math.max(0, slides.findIndex((s) => s.hasAttribute('data-inicio')));
  ir(inicio, true);
  window.addEventListener('load', () => ir(i, true));

  // ---- Avance automático cada 1.5 segundos ----
  const btnPausa = car.querySelector('.carrusel-pausa');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pausadoPorUsuario = reducido, ocupado = false, auto = null;
  const correr = () => {
    clearInterval(auto);
    auto = null;
    if (!pausadoPorUsuario && !ocupado && !document.hidden) auto = setInterval(() => ir(i + 1), 1500);
  };
  const ponerPausa = (v) => {
    pausadoPorUsuario = v;
    if (btnPausa) {
      btnPausa.setAttribute('aria-pressed', String(v));
      btnPausa.setAttribute('aria-label', v ? 'Reanudar el avance automático' : 'Pausar el avance automático');
      btnPausa.classList.toggle('en-pausa', v);
    }
    correr();
  };
  if (btnPausa) btnPausa.addEventListener('click', () => ponerPausa(!pausadoPorUsuario));
  const ocupar = (v) => { ocupado = v; correr(); };
  pista.addEventListener('mouseenter', () => ocupar(true));
  pista.addEventListener('mouseleave', () => ocupar(false));
  pista.addEventListener('focusin', () => ocupar(true));
  pista.addEventListener('focusout', () => ocupar(false));
  let tToque;
  pista.addEventListener('touchstart', () => { clearTimeout(tToque); ocupar(true); }, { passive: true });
  pista.addEventListener('touchend', () => { tToque = setTimeout(() => ocupar(false), 3000); }, { passive: true });
  document.addEventListener('visibilitychange', correr);
  ponerPausa(reducido);

  if (!visor || typeof visor.showModal !== 'function') return;
  const vImg = visor.querySelector('img');
  const vPie = visor.querySelector('.visor-pie');
  const mostrar = (n) => {
    n = (n + slides.length) % slides.length;
    const b = slides[n].querySelector('.slide-abrir');
    const im = b.querySelector('img');
    vImg.src = b.dataset.full;
    vImg.alt = im.alt;
    vPie.textContent = `${slides[n].dataset.n} / ${slides.length}`;
    ir(n);
  };
  slides.forEach((s, k) => s.querySelector('.slide-abrir').addEventListener('click', () => {
    mostrar(k);
    visor.showModal();
    document.body.classList.add('visor-abierto');
    ocupar(true);
  }));
  visor.querySelectorAll('.visor-btn').forEach((b) => b.addEventListener('click', () => mostrar(i + Number(b.dataset.dir))));
  visor.querySelector('.visor-cerrar').addEventListener('click', () => visor.close());
  visor.addEventListener('close', () => { document.body.classList.remove('visor-abierto'); ocupar(false); slides[i].querySelector('.slide-abrir').focus(); });
  visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') mostrar(i + 1);
    if (e.key === 'ArrowLeft') mostrar(i - 1);
  });
  // Deslizar con el dedo dentro del visor
  let x0 = null;
  visor.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) mostrar(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
});

// ---- Flechas del carrusel de reseñas ----
document.querySelectorAll('[data-resenas]').forEach((sec) => {
  const pista = sec.querySelector('.resenas-pista');
  if (!pista) return;
  sec.querySelectorAll('.resenas-flechas .carrusel-btn').forEach((b) => b.addEventListener('click', () => {
    const card = pista.querySelector('.resena');
    const paso = card ? card.getBoundingClientRect().width + 14 : pista.clientWidth;
    const dir = Number(b.dataset.dir);
    const fin = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4;
    if (dir > 0 && fin) pista.scrollTo({ left: 0 });
    else if (dir < 0 && pista.scrollLeft <= 4) pista.scrollTo({ left: pista.scrollWidth });
    else pista.scrollBy({ left: dir * paso });
  }));
});

// Comparador de fotos de antes y después: arrastra la línea (mouse o dedo) o usa las flechas del teclado
(() => {
  document.querySelectorAll('.ba-cmp').forEach((cmp) => {
    const rango = cmp.querySelector('.ba-rango');
    const poner = (v) => {
      v = Math.max(0, Math.min(100, v));
      cmp.style.setProperty('--pos', v + '%');
      rango.value = String(Math.round(v));
      rango.setAttribute('aria-valuetext', `${Math.round(100 - v)}% después`);
    };
    const desdeX = (x) => {
      const r = cmp.getBoundingClientRect();
      poner(((x - r.left) / r.width) * 100);
    };
    let arrastrando = false;
    cmp.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      arrastrando = true;
      cmp.setPointerCapture(e.pointerId);
      desdeX(e.clientX);
    });
    cmp.addEventListener('pointermove', (e) => { if (arrastrando) desdeX(e.clientX); });
    const soltar = () => { arrastrando = false; };
    cmp.addEventListener('pointerup', soltar);
    cmp.addEventListener('pointercancel', soltar);
    rango.addEventListener('input', () => poner(Number(rango.value)));
  });
})();

// Visor de antes y después: los botones numerados cambian la comparación visible
(() => {
  const visor = document.querySelector('.ba-visor');
  if (!visor) return;
  const tabs = [...visor.querySelectorAll('.ba-tab')];
  const figs = [...visor.querySelectorAll('.ba')];
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    tabs.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
    figs.forEach((f, k) => f.classList.toggle('activo', k === i));
    const sig = figs[i + 1];
    if (sig) sig.querySelectorAll('img[loading="lazy"]').forEach((im) => { im.loading = 'eager'; });
  }));
})();

// Aviso "desliza hacia abajo" en servicios con video: se quita al llegar a las fotos e info
(() => {
  const aviso = document.querySelector('.aviso-desliza');
  const video = document.querySelector('.servicio-video');
  if (!aviso || !video) return;
  let destino = video.nextElementSibling;
  while (destino && destino === aviso) destino = destino.nextElementSibling;
  if (!destino || !('IntersectionObserver' in window)) return;
  let visto = false;
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      const yaPaso = e.isIntersecting || e.boundingClientRect.top < 0;
      if (yaPaso) { visto = true; aviso.classList.remove('activo'); setTimeout(() => { aviso.hidden = true; }, 300); io.disconnect(); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  aviso.hidden = false;
  requestAnimationFrame(() => { if (!visto) aviso.classList.add('activo'); });
  io.observe(destino);
  aviso.addEventListener('click', () => destino.scrollIntoView({ behavior: 'smooth', block: 'start' }));
})();
