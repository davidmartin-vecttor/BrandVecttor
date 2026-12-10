/* Vecttor Brand Center — navegación, tema, copiar colores y retícula de bloques */
(function () {
  const LOGO_PATH = 'M13.6882 23.7989L4.53147 5.81854H0L11.0292 27.4753H16.3472L27.334 5.81854H22.8479L13.6882 23.7989ZM41.3701 5.29379C34.5305 5.29379 28.7013 9.30967 28.7013 16.6469C28.7013 23.9841 34.5305 28 41.3701 28C47.1206 28 51.9969 25.1725 53.4066 19.9065H49.0294C47.9192 22.805 45.1664 24.1508 41.3731 24.1508C36.8356 24.1508 33.6018 22.2247 33.0361 18.0236H53.5276C53.5699 17.5791 53.5941 17.1192 53.5941 16.6469C53.5941 9.29423 48.2126 5.29379 41.3701 5.29379ZM33.1693 14.5232C34.0042 10.8438 37.1108 9.14298 41.3701 9.14298C45.6293 9.14298 48.4123 10.8407 49.1504 14.5232H33.1693ZM112.077 4.3369V0H108.09V5.81854H91.6276L95.6146 4.3369V0H91.6276V5.81854H83.6083V9.53809H91.5399V20.564C91.5399 22.7216 92.1751 24.4132 93.4487 25.6386C94.7192 26.8641 96.4706 27.4753 98.7001 27.4753H104.103V23.7557H99.0419C97.9559 23.7557 97.1119 23.4717 96.513 22.9038C95.911 22.3358 95.6115 21.5116 95.6115 20.4313V9.53809H107.999V20.564C107.999 22.7216 108.634 24.4132 109.908 25.6386C111.178 26.8641 112.93 27.4753 115.159 27.4753H120.562V23.7557H115.501C114.415 23.7557 113.571 23.4717 112.972 22.9038C112.37 22.3358 112.071 21.5116 112.071 20.4313V9.53809H121.847V5.81854H108.084L112.071 4.3369H112.077ZM70.1198 9.14298C74.3881 9.14298 77.5976 10.5845 78.0876 14.7856H82.3801C82.3801 8.23239 76.1153 5.29379 70.1198 5.29379C63.2621 5.29379 57.451 9.29423 57.451 16.6469C57.451 23.9996 63.2621 28 70.1198 28C76.1184 28 82.3801 25.0614 82.3801 18.5082H78.0876C77.5976 22.7124 74.3881 24.1508 70.1198 24.1508C65.1013 24.1508 61.6951 21.774 61.6951 16.6469C61.6951 11.5198 65.1013 9.14298 70.1198 9.14298ZM161.393 5.81854C159.164 5.81854 157.413 6.43281 156.142 7.65516C154.868 8.88061 154.233 10.5722 154.233 12.7298V27.4722H158.308V12.8594C158.308 11.7791 158.607 10.9549 159.209 10.3869C159.808 9.81898 160.652 9.535 161.738 9.535H171.5V5.81546H161.396L161.393 5.81854ZM136.7 5.29379C129.861 5.29379 124.032 9.30967 124.032 16.6469C124.032 23.9841 129.861 28 136.7 28C143.54 28 149.369 23.9996 149.369 16.6469C149.369 9.29423 143.54 5.29379 136.7 5.29379ZM136.7 24.1477C131.694 24.1477 128.276 21.8018 128.276 16.6438C128.276 11.4858 131.697 9.1399 136.7 9.1399C141.704 9.1399 145.125 11.4858 145.125 16.6438C145.125 21.8018 141.704 24.1477 136.7 24.1477Z';
  const logo = (h = 28) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 172 28" height="${h}" role="img" aria-label="Vecttor"><path fill="currentColor" d="${LOGO_PATH}"/></svg>`;
  window.VT_LOGO = logo;

  const PAGES = [
    { group: 'Inicio' },
    { href: 'index.html', label: 'Bienvenida', color: '#023787' },
    { group: 'Fundamentos' },
    { href: 'marca.html', label: 'Nuestra marca', color: '#4BB3FD' },
    { href: 'voz.html', label: 'Voz y tono', color: '#FFADA3' },
    { group: 'Identidad visual' },
    { href: 'logo.html', label: 'Logo', color: '#151515' },
    { href: 'color.html', label: 'Color', color: '#FE6835' },
    { href: 'tipografia.html', label: 'Tipografía', color: '#007E50' },
    { href: 'reticula.html', label: 'Retícula de bloques', color: '#A9794B' },
    { href: 'fotografia.html', label: 'Fotografía', color: '#4E73AB' },
    { href: 'ilustracion.html', label: 'Ilustración', color: '#81CAFE' },
    { group: 'Aplicaciones' },
    { href: 'aplicaciones.html', label: 'Piezas y formatos', color: '#FE9572' },
    { href: 'recursos.html', label: 'Descargas', color: '#4DA584' },
  ];
  const links = PAGES.filter(p => p.href);
  const here = (location.pathname.split('/').pop() || 'index.html');

  // ---- tema ----
  const saved = localStorage.getItem('vt-theme');
  if (saved) document.documentElement.dataset.theme = saved;
  const isDark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };

  // ---- navegación lateral ----
  const side = document.querySelector('[data-side]');
  if (side) {
    const nav = PAGES.map(p => p.group
      ? `<div class="nav__group">${p.group}</div>`
      : `<a href="${p.href}"${p.href === here ? ' aria-current="page"' : ''}><span class="dot" style="background:${p.color}"></span>${p.label}</a>`
    ).join('');
    side.innerHTML = `
      <a class="side__brand" href="index.html"><b>Brand Center</b><span>Guía de marca de Vecttor</span></a>
      <nav class="nav" aria-label="Secciones">${nav}</nav>
      <div class="side__foot">
        <button class="theme-toggle" type="button" data-theme-toggle></button>
        <span>Fuente: Figma «Vecttor - Brand Guidelines»</span>
      </div>`;
  }
  const topbar = document.querySelector('[data-topbar]');
  if (topbar) {
    topbar.innerHTML = `<button type="button" data-menu aria-expanded="false">☰ Menú</button><a class="vt-logo" href="index.html">${logo(20)}</a>`;
    topbar.querySelector('[data-menu]').addEventListener('click', e => {
      const open = document.body.classList.toggle('nav-open');
      e.currentTarget.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', e => {
      if (document.body.classList.contains('nav-open') && !e.target.closest('.side, [data-menu]')) document.body.classList.remove('nav-open');
    });
  }
  const tt = document.querySelector('[data-theme-toggle]');
  const paintToggle = () => { if (tt) tt.textContent = isDark() ? '☀ Modo claro' : '☾ Modo oscuro'; };
  paintToggle();
  tt && tt.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('vt-theme', next);
    paintToggle();
  });

  // ---- logos inline ----
  document.querySelectorAll('[data-logo]').forEach(el => { el.innerHTML = logo(el.dataset.logo || 28); });

  // ---- paginador ----
  const pager = document.querySelector('[data-pager]');
  if (pager) {
    const i = links.findIndex(p => p.href === here);
    const prev = links[i - 1], next = links[i + 1];
    pager.innerHTML =
      (prev ? `<a href="${prev.href}"><small>← Anterior</small><b>${prev.label}</b></a>` : '<span style="flex:1"></span>') +
      (next ? `<a class="next" href="${next.href}"><small>Siguiente →</small><b>${next.label}</b></a>` : '<span style="flex:1"></span>');
  }
  const foot = document.querySelector('[data-footer]');
  if (foot) foot.innerHTML = `<span>Vecttor, del Grupo Cabify · Brand Center</span><span>¿Dudas sobre la marca? Escribe al equipo de Marketing de Vecttor</span>`;

  // ---- copiar al portapapeles ----
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let tId;
  const say = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tId); tId = setTimeout(() => toast.classList.remove('show'), 1600); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const v = b.dataset.copy;
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(
      () => say(`Copiado: ${v}`), () => say(v));
  });

  // ---- retícula de bloques: se "encienden" en diagonal hacia arriba a la derecha ----
  const PALETTE = ['#4BB3FD', '#FE6835', '#FFADA3', '#007E50', '#A9794B'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-blocks]').forEach(wrap => {
    const cols = +wrap.dataset.cols || 10, rows = +wrap.dataset.rows || 5;
    wrap.style.setProperty('--cols', cols);
    wrap.innerHTML = '<i></i>'.repeat(cols * rows);
    const cells = [...wrap.children];
    const off = wrap.dataset.off || 'transparent'; // la retícula estructura, pero no se ve
    const light = () => {
      cells.forEach((c, k) => {
        const x = k % cols, y = Math.floor(k / cols);
        // probabilidad mayor cuanto más arriba a la derecha (diagonal de crecimiento)
        const p = ((x / (cols - 1)) + (1 - y / (rows - 1))) / 2;
        // nunca bajo el logo (fila superior, últimas columnas) ni en la mitad izquierda, donde va el texto
        const underLogo = y === 0 && x >= cols - Math.ceil(cols * 0.3);
        const textZone = x < cols * 0.55;
        const on = !underLogo && !textZone && Math.random() < Math.pow(p, 2) * 0.6;
        c.style.background = on ? PALETTE[Math.floor(Math.random() * PALETTE.length)] : off;
      });
    };
    light();
    if (!reduce && wrap.dataset.animate !== 'false') setInterval(light, 3200);
  });
})();
