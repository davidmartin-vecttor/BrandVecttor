/* NovaVia Mobility Brand Center — navegación, tema y copiar al portapapeles */
(function () {
  const LOGO = 'assets/logo/';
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

  // logo que cambia con el tema: color en claro, white en oscuro (white sobre N100, como en la Pauta)
  const themedLogo = (cls = '') =>
    `<img class="lg-light ${cls}" src="${LOGO}NovaVia_logo_color_horizontal.svg" alt="NovaVia Mobility">` +
    `<img class="lg-dark ${cls}" src="${LOGO}NovaVia_logo_white_horizontal.svg" alt="NovaVia Mobility">`;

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
        <span>Fuente: <a href="https://drive.google.com/drive/folders/1P7AQ38i7kCTtJojwaieOa4IwuPJ1OwNm" target="_blank" rel="noopener">Pauta y Assets Marca</a> (Drive)</span>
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

  // ---- logo inverted en la cabecera de cada página (gr30 sobre gr90, como la Pauta) ----
  document.querySelectorAll('[data-hero-logo]').forEach(el => {
    el.innerHTML = `<img src="${LOGO}NovaVia_logo_altcolor_horizontal.svg" alt="NovaVia Mobility">`;
  });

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
