/* Vecttor Brand Center — navegación, tema, copiar colores y retícula de bloques */
(function () {
  const LOGO_PATH = 'M13.6882 23.7989L4.53147 5.81854H0L11.0292 27.4753H16.3472L27.334 5.81854H22.8479L13.6882 23.7989ZM41.3701 5.29379C34.5305 5.29379 28.7013 9.30967 28.7013 16.6469C28.7013 23.9841 34.5305 28 41.3701 28C47.1206 28 51.9969 25.1725 53.4066 19.9065H49.0294C47.9192 22.805 45.1664 24.1508 41.3731 24.1508C36.8356 24.1508 33.6018 22.2247 33.0361 18.0236H53.5276C53.5699 17.5791 53.5941 17.1192 53.5941 16.6469C53.5941 9.29423 48.2126 5.29379 41.3701 5.29379ZM33.1693 14.5232C34.0042 10.8438 37.1108 9.14298 41.3701 9.14298C45.6293 9.14298 48.4123 10.8407 49.1504 14.5232H33.1693ZM112.077 4.3369V0H108.09V5.81854H91.6276L95.6146 4.3369V0H91.6276V5.81854H83.6083V9.53809H91.5399V20.564C91.5399 22.7216 92.1751 24.4132 93.4487 25.6386C94.7192 26.8641 96.4706 27.4753 98.7001 27.4753H104.103V23.7557H99.0419C97.9559 23.7557 97.1119 23.4717 96.513 22.9038C95.911 22.3358 95.6115 21.5116 95.6115 20.4313V9.53809H107.999V20.564C107.999 22.7216 108.634 24.4132 109.908 25.6386C111.178 26.8641 112.93 27.4753 115.159 27.4753H120.562V23.7557H115.501C114.415 23.7557 113.571 23.4717 112.972 22.9038C112.37 22.3358 112.071 21.5116 112.071 20.4313V9.53809H121.847V5.81854H108.084L112.071 4.3369H112.077ZM70.1198 9.14298C74.3881 9.14298 77.5976 10.5845 78.0876 14.7856H82.3801C82.3801 8.23239 76.1153 5.29379 70.1198 5.29379C63.2621 5.29379 57.451 9.29423 57.451 16.6469C57.451 23.9996 63.2621 28 70.1198 28C76.1184 28 82.3801 25.0614 82.3801 18.5082H78.0876C77.5976 22.7124 74.3881 24.1508 70.1198 24.1508C65.1013 24.1508 61.6951 21.774 61.6951 16.6469C61.6951 11.5198 65.1013 9.14298 70.1198 9.14298ZM161.393 5.81854C159.164 5.81854 157.413 6.43281 156.142 7.65516C154.868 8.88061 154.233 10.5722 154.233 12.7298V27.4722H158.308V12.8594C158.308 11.7791 158.607 10.9549 159.209 10.3869C159.808 9.81898 160.652 9.535 161.738 9.535H171.5V5.81546H161.396L161.393 5.81854ZM136.7 5.29379C129.861 5.29379 124.032 9.30967 124.032 16.6469C124.032 23.9841 129.861 28 136.7 28C143.54 28 149.369 23.9996 149.369 16.6469C149.369 9.29423 143.54 5.29379 136.7 5.29379ZM136.7 24.1477C131.694 24.1477 128.276 21.8018 128.276 16.6438C128.276 11.4858 131.697 9.1399 136.7 9.1399C141.704 9.1399 145.125 11.4858 145.125 16.6438C145.125 21.8018 141.704 24.1477 136.7 24.1477Z';
  const logo = (h = 28) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 172 28" height="${h}" role="img" aria-label="Vecttor"><path fill="currentColor" d="${LOGO_PATH}"/></svg>`;
  window.VT_LOGO = logo;

  // ---- Pieza de marca (guía visual): retículas oficiales, logo arriba a la derecha y caja de texto
  //      que emerge de abajo a la izquierda, con un margen de 40 px en todos los formatos digitales ----
  const VC = { K:'#151515', W:'#F2F2F2', A:'#023787', C:'#4BB3FD', R:'#FFADA3', N:'#FE6835', V:'#007E50', M:'#A9794B' };
  const FMT = {
    sq:  { W:1080, H:1080, cols:2, rows:4, name:'1:1 · retícula de rectángulos' },
    sqq: { W:1080, H:1080, cols:4, rows:4, name:'1:1 · retícula de cuadrados' },
    v:   { W:1080, H:1920, cols:2, rows:6, name:'Vertical · retícula de rectángulos' },
    h:   { W:1920, H:1080, cols:4, rows:4, name:'Horizontal · retícula de rectángulos' },
  };
  // celdas reservadas a la caja de texto (fila, columna) en cada retícula
  const TEXT_ZONE = {
    sq:  (x, y) => y === 2 || (y === 3 && x === 0),
    sqq: (x, y) => y === 2 || (y === 3 && x < 3),
    v:   (x, y) => y === 4 || (y === 5 && x === 0),
    h:   (x, y) => y >= 2 && x < 2,
  };
  const LIGHT = ['W', 'C', 'R'];
  let vmId = 0;
  // fotos: tamaño y posición de la cara (fracción de ancho y alto) para que la persona siempre se vea
  const PH = {
    conductor_ventanilla: [1600, 1067, .47, .30], conductora_retrato: [1600, 1067, .38, .35],
    conductora_puerta_vertical: [1067, 1600, .55, .31], conductor_sonrisa: [1600, 1067, .32, .37],
    conductor_volante: [1600, 1067, .50, .35], conductora_risa: [1600, 1067, .49, .37],
    conductor_retrato: [1600, 1067, .45, .22], conductora_ventanilla: [1600, 1067, .60, .40],
    conductor_retrato_coche: [1600, 1067, .40, .33],
  };
  // La foto cubre el rectángulo que forman sus celdas y se coloca de modo que la cara quede
  // centrada en una celda de foto (la más rodeada de foto, o la indicada en o.fc = [col, fila]).
  function photoLayer(o, f, rows, cw, ch, id, clip) {
    const P = [];
    for (let y = 0; y < f.rows; y++) for (let x = 0; x < f.cols; x++) if (rows[y] && rows[y][x] === 'P') P.push([x, y]);
    const isP = (x, y) => P.some(c => c[0] === x && c[1] === y);
    const bx = Math.min(...P.map(c => c[0])) * cw, by = Math.min(...P.map(c => c[1])) * ch;
    const bw = (Math.max(...P.map(c => c[0])) + 1) * cw - bx, bh = (Math.max(...P.map(c => c[1])) + 1) * ch - by;
    let t = o.fc;
    if (!t) {
      const score = ([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => isP(x + dx, y + dy)).length;
      t = P.slice().sort((a, b) => score(b) - score(a) || a[1] - b[1])[0];
    }
    const [iw, ih, fx, fy] = PH[o.photo] || [1600, 1067, .5, .4];
    const tx = (t[0] + .5) * cw, ty = (t[1] + .5) * ch;
    const s = Math.max(bw / iw, bh / ih, (tx - bx) / (fx * iw), (bx + bw - tx) / ((1 - fx) * iw), (ty - by) / (fy * ih), (by + bh - ty) / ((1 - fy) * ih));
    const w = iw * s, h = ih * s, x = tx - fx * w, y = ty - fy * h;
    return `<clipPath id="${id}">${clip}</clipPath><image href="assets/img/photos/${o.photo}.jpg" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none" clip-path="url(#${id})"/>`;
  }
  function mock(o) {
    const f = FMT[o.fmt || 'sq'];
    const bgK = o.bg || 'A';
    const rows = (o.m || '').split('/').map(r => r.trim().split(/\s+/)).filter(r => r[0]);
    const id = 'vm' + (++vmId);
    const cw = f.W / f.cols, ch = f.H / f.rows;
    let clip = '', rects = '';
    for (let y = 0; y < f.rows; y++) for (let x = 0; x < f.cols; x++) {
      const k = (rows[y] && rows[y][x]) || '.';
      const r = `x="${x * cw - .5}" y="${y * ch - .5}" width="${cw + 1}" height="${ch + 1}"`;
      if (k === 'P') clip += `<rect ${r}/>`;
      else if (k !== '.' && VC[k]) rects += `<rect ${r} fill="${VC[k]}"/>`;
    }
    let guides = '';
    if (o.guides) {
      const st = `stroke="${LIGHT.includes(bgK) ? 'rgba(21,21,21,.35)' : 'rgba(242,242,242,.45)'}" stroke-width="1" vector-effect="non-scaling-stroke"`;
      for (let x = 1; x < f.cols; x++) guides += `<line x1="${x * cw}" y1="0" x2="${x * cw}" y2="${f.H}" ${st}/>`;
      for (let y = 1; y < f.rows; y++) guides += `<line x1="0" y1="${y * ch}" x2="${f.W}" y2="${y * ch}" ${st}/>`;
      guides += `<rect x="40" y="40" width="${f.W - 80}" height="${f.H - 80}" fill="none" ${st} stroke-dasharray="6 5"/>`;
    }
    const photo = clip && o.photo ? photoLayer(o, f, rows, cw, ch, id, clip) : '';
    const svg = `<svg class="vm__bg" viewBox="0 0 ${f.W} ${f.H}" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges"><rect width="${f.W}" height="${f.H}" fill="${VC[bgK]}"/>${photo}${rects}${guides}</svg>`;
    const ink = o.ink || (LIGHT.includes(bgK) ? VC.K : VC.W);
    const logoInk = o.logoInk || ink;
    const pill = o.pill || (bgK === 'A' ? ['C', 'K'] : bgK === 'K' ? ['W', 'K'] : LIGHT.includes(bgK) ? ['A', 'W'] : ['K', 'W']);
    const u = v => `calc(${v} * 100cqw / ${f.W})`;
    const lg = `<span class="vm__lg" style="top:${u(40)};right:${u(40)};width:${u(o.fmt === 'h' ? 200 : 180)};color:${logoInk}">${logo(28)}</span>`;
    let tx = '';
    if (o.text !== false) {
      const head = o.head || 'Trabaja #SobreRuedas<br>¡Te estamos buscando!';
      const sub = o.sub || 'Contrato indefinido<br>desde el principio';
      const pillTxt = o.cta ? (o.cta === true ? 'Inscríbete aquí' : o.cta) : '1.316€';
      tx = `<div class="vm__tx" style="left:${u(40)};bottom:${u(40)};color:${ink};max-width:${u(f.W - 80)}">
        <p class="vm__h" style="font-size:${u(o.hs || (o.fmt === 'h' ? 68 : 80))}">${head}</p>
        <p class="vm__s" style="font-size:${u(42)};margin-top:${u(30)}">${sub}</p>
        <div class="vm__row" style="gap:${u(18)};margin-top:${u(20)}"><span class="vm__pill" style="font-size:${u(32)};padding:${u(10)} ${u(14)};background:${VC[pill[0]]};color:${VC[pill[1]]}">${pillTxt}</span>${o.cta ? '' : `<span class="vm__sm" style="font-size:${u(19)}">3 primeros meses<br>bruto/mes × incentivos<br>Después 1.216€</span>`}</div>
        <span class="vm__lgl" style="font-size:${u(15)};margin-top:${u(20)}">Promoción válida desde el 1 de abril de 2025.</span>
      </div>`;
    }
    return `<div class="vm" style="aspect-ratio:${f.W}/${f.H}" role="img" aria-label="${o.label || 'Pieza de ejemplo de Vecttor'}"><div class="vm__in">${svg}${lg}${tx}${o.extra || ''}</div></div>`;
  }
  window.VT_MOCK = mock;
  window.VT_MOCK_FMT = FMT;
  window.VT_MOCK_ZONE = TEXT_ZONE;
  window.VT_COLORS = VC;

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
