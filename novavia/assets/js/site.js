/* NovaVia Mobility Brand Center — navegación, tema y copiar al portapapeles */
(function () {
  // ---- Logos: fuente única, el catálogo de design assets de Cabify ----
  // Nomenclatura del catálogo: Primary (color), Secondary (N100), Tertiary (gr30), Inverted (blanco).
  // PENDIENTE: el catálogo aún no nos ha dado las URLs del logotipo horizontal y vertical. Mientras,
  // salen de assets/logo/ (copias de los SVG de Drive). Cuando estén, pon aquí su URL y borra la carpeta.
  const CAT = 'https://design-assets.cabifil.es/logos/novavia/';
  const CAT_PAGE = 'https://design-assets.cabify.builders/#logos/novavia?q=nova';
  const LOCAL = {
    primary_horizontal: 'assets/logo/novavia_primary_horizontal.svg',
    secondary_horizontal: 'assets/logo/novavia_secondary_horizontal.svg',
    tertiary_horizontal: 'assets/logo/novavia_tertiary_horizontal.svg',
    inverted_horizontal: 'assets/logo/novavia_inverted_horizontal.svg',
    primary_vertical: 'assets/logo/novavia_primary_vertical.svg',
    secondary_vertical: 'assets/logo/novavia_secondary_vertical.svg',
    tertiary_vertical: 'assets/logo/novavia_tertiary_vertical.svg',
    inverted_vertical: 'assets/logo/novavia_inverted_vertical.svg',
  };
  const IN_CATALOG = ['iso_primary', 'iso_secondary', 'iso_tertiary', 'iso_inverted',
    'avatar_primary', 'avatar_secondary', 'avatar_tertiary', 'avatar_inverted', 'favicon'];
  const files = k => IN_CATALOG.includes(k) ? {
    svg: `${CAT}svg/novavia_${k}.svg`, png: `${CAT}png/novavia_${k}.png`,
    png2: `${CAT}png/novavia_${k}@2x.png`, png3: `${CAT}png/novavia_${k}@3x.png`,
  } : null;
  const src = k => (files(k) || {}).svg || LOCAL[k];
  window.NV_CATALOG = { page: CAT_PAGE, files, src };
  // status: estado del contenido de cada sección según las fuentes oficiales
  //   ok = Pauta oficial · draft = textos en borrador / sin validar · todo = sin fuente oficial
  const PAGES = [
    { group: 'Inicio' },
    { href: 'index.html', label: 'Bienvenida' },
    { group: 'Fundamentos' },
    { href: 'marca.html', label: 'La marca', status: 'draft' },
    { href: 'voz.html', label: 'Voz y tono', status: 'todo' },
    { group: 'Identidad visual' },
    { href: 'logo.html', label: 'Logotipo e isotipo', status: 'ok' },
    { href: 'color.html', label: 'Color', status: 'ok' },
    { href: 'tipografia.html', label: 'Tipografía', status: 'ok' },
    { href: 'imagen.html', label: 'Imagen y gráficos', status: 'todo' },
    { group: 'Aplicaciones' },
    { href: 'aplicaciones.html', label: 'Presentaciones y piezas' },
    { href: 'recursos.html', label: 'Descargas' },
  ];
  const ST = { draft: 'borrador', todo: 'pendiente' };
  const links = PAGES.filter(p => p.href);
  const file = location.pathname.split('/').pop();
  const here = links.some(p => p.href === file) ? file : 'index.html';

  // logo que cambia con el tema: Primary en claro, Inverted (blanco) en oscuro, sobre N100 como en la Pauta
  const themedLogo = (cls = '') =>
    `<img class="lg-light ${cls}" src="${src('primary_horizontal')}" alt="NovaVia Mobility">` +
    `<img class="lg-dark ${cls}" src="${src('inverted_horizontal')}" alt="NovaVia Mobility">`;

  // ---- tema ----
  let saved = null;
  try { saved = localStorage.getItem('nv-theme'); } catch (e) {}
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
      : `<a href="${p.href}"${p.href === here ? ' aria-current="page"' : ''}>${p.label}${ST[p.status] ? `<span class="st">${ST[p.status]}</span>` : ''}</a>`
    ).join('');
    side.innerHTML = `
      <a class="side__brand" href="index.html">${themedLogo()}<span>Brand Center · guía de marca</span></a>
      <nav class="nav" aria-label="Secciones">${nav}</nav>
      <div class="side__foot">
        <button class="theme-toggle" type="button" data-theme-toggle></button>
        <span>Fuentes: <a href="https://drive.google.com/file/d/1513Hr8NwQksz5B4-fQDfVFtgdCdZZKsG/view" target="_blank" rel="noopener">Pauta</a> · logos en el <a href="${CAT_PAGE}" target="_blank" rel="noopener">catálogo</a></span>
      </div>`;
  }
  const topbar = document.querySelector('[data-topbar]');
  if (topbar) {
    topbar.innerHTML = `<button type="button" data-menu aria-expanded="false">☰ Menú</button><a href="index.html" aria-label="Inicio">${themedLogo()}</a>`;
    topbar.querySelector('[data-menu]').addEventListener('click', e => {
      const open = document.body.classList.toggle('nav-open');
      e.currentTarget.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', e => {
      if (document.body.classList.contains('nav-open') && !e.target.closest('.side, [data-menu]')) document.body.classList.remove('nav-open');
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('nav-open'); });
  }
  const tt = document.querySelector('[data-theme-toggle]');
  const paintToggle = () => { if (tt) tt.textContent = isDark() ? '☀ Modo claro' : '☾ Modo oscuro'; };
  paintToggle();
  tt && tt.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('nv-theme', next); } catch (e) {}
    paintToggle();
  });

  // ---- logo Tertiary en la cabecera de cada página (gr30 sobre gr90, como la Pauta) ----
  document.querySelectorAll('[data-hero-logo]').forEach(el => {
    el.innerHTML = `<img src="${src('tertiary_horizontal')}" alt="NovaVia Mobility">`;
  });
  // ---- cualquier <img data-nv="clave"> toma su archivo del catálogo ----
  document.querySelectorAll('img[data-nv]').forEach(img => { img.src = src(img.dataset.nv); });

  // ---- paginador y pie ----
  const pager = document.querySelector('[data-pager]');
  if (pager) {
    const i = links.findIndex(p => p.href === here);
    const prev = links[i - 1], next = links[i + 1];
    pager.innerHTML =
      (prev ? `<a href="${prev.href}"><small>← Anterior</small><b>${prev.label}</b></a>` : '<span style="flex:1"></span>') +
      (next ? `<a class="next" href="${next.href}"><small>Siguiente →</small><b>${next.label}</b></a>` : '<span style="flex:1"></span>');
  }
  const foot = document.querySelector('[data-footer]');
  if (foot) foot.innerHTML = `<span>NovaVia Mobility · Brand Center</span><span>La Pauta es un documento vivo: esta web se actualiza cuando crece.</span>`;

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
})();
