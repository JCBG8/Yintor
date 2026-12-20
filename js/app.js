/* =========================================================
   Yintor SPA · enrutador por hash + vistas interactivas
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app');
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- Estado persistente ---------------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('yintor-' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('yintor-' + k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } },
  };
  let quote = store.get('quote', []);      // [{pid, vi, color, qty}]
  // descarta entradas guardadas con productos, versiones o colores que ya no existen
  quote = quote.filter(i => byId[i.pid] && byId[i.pid].variants[i.vi] && byId[i.pid].variants[i.vi].colors.includes(i.color) && COLORS[i.color]);
  store.set('quote', quote);
  let compare = store.get('compare', []).filter(id => byId[id]);  // [pid]
  const sel = {};                          // selección por producto {vi, color}

  const getSel = (p) => {
    if (!sel[p.id]) sel[p.id] = { vi: 0, color: p.variants[0].colors[0] };
    return sel[p.id];
  };
  const currentPrice = (p) => { const s = getSel(p); return priceOf(p.variants[s.vi], s.color); };
  const currentVar = (p) => { const s = getSel(p); return [p.variants[s.vi], s.color]; };
  /* Precio base tachado + % de descuento (se actualiza al cambiar versión o color) */
  function oldPrice(p) {
    const [v, c] = currentVar(p), b = baseOf(v);
    return `<span class="price__old" data-old="${p.id}"${b ? '' : ' hidden'}><s>${b ? fmtCOP(b) : ''}</s><em>${b ? '-' + discOf(v, c) + '%' : ''}</em></span>`;
  }
  function refreshOld(p) {
    const [v, c] = currentVar(p), b = baseOf(v);
    $$(`[data-old="${p.id}"]`).forEach(el => { el.hidden = !b; if (b) { el.querySelector('s').textContent = fmtCOP(b); el.querySelector('em').textContent = '-' + discOf(v, c) + '%'; } });
    const sv = $(`[data-save="${p.id}"]`);
    if (sv) { sv.hidden = !b; if (b) sv.innerHTML = savingText(v, c); }
  }
  const savingText = (v, c) => `Precio base ${fmtCOP(baseOf(v))} (promedio del mercado) · <b>Ahorras ${fmtCOP(baseOf(v) - priceOf(v, c))}</b>`;

  const filters = { q: '', brands: new Set(), cats: new Set(), net: 'all', max: null, sort: 'relevancia' };

  /* ---------------- Utilidades UI ---------------- */
  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function animateNumber(el, to, dur = 600) {
    const from = Number(el.dataset.value || 0);
    el.dataset.value = to;
    if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmtCOP(to); return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmtCOP(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function updateBadges() {
    const n = quote.reduce((a, i) => a + i.qty, 0);
    const b = $('#quoteCount'); b.textContent = n; b.hidden = n === 0;
  }

  function addToQuote(pid, qty = 1) {
    const p = byId[pid], s = getSel(p);
    const found = quote.find(i => i.pid === pid && i.vi === s.vi && i.color === s.color);
    if (found) found.qty += qty; else quote.push({ pid, vi: s.vi, color: s.color, qty });
    store.set('quote', quote); updateBadges();
    const q = $('#quoteCount'); q.classList.remove('pop'); void q.offsetWidth; q.classList.add('pop');
    toast(`<b>${esc(p.name)}</b> · ${esc(COLORS[s.color].name)} agregado a tu cotización`);
  }

  function toggleCompare(pid) {
    if (compare.includes(pid)) compare = compare.filter(x => x !== pid);
    else {
      if (compare.length >= 3) { toast('Puedes comparar hasta <b>3 productos</b>'); return; }
      compare.push(pid);
      toast(`<b>${esc(byId[pid].name)}</b> agregado al comparador`);
    }
    store.set('compare', compare);
    $$(`[data-action="compare"][data-pid="${pid}"]`).forEach(b => b.classList.toggle('on', compare.includes(pid)));
  }

  /* ---------------- Componentes ---------------- */
  const swatches = (p, size = '') => {
    const s = getSel(p), v = p.variants[s.vi];
    return `<div class="swatches ${size}" role="radiogroup" aria-label="Color">
      ${v.colors.map(c => `<button class="sw ${c === s.color ? 'on' : ''}" style="--c:${COLORS[c].hex}" data-action="swatch" data-pid="${p.id}" data-color="${c}"
        role="radio" aria-checked="${c === s.color}" title="${COLORS[c].name}" aria-label="${COLORS[c].name}"></button>`).join('')}
    </div>`;
  };
  const variantBtns = (p, big = false) => {
    if (p.variants.length < 2 && !big) return '';
    const s = getSel(p);
    return `<div class="variants ${big ? 'big' : ''}" role="radiogroup" aria-label="Capacidad">
      ${p.variants.map((v, i) => `<button class="vbtn ${i === s.vi ? 'on' : ''}" data-action="variant" data-pid="${p.id}" data-vi="${i}" role="radio" aria-checked="${i === s.vi}">
        <span>${esc(v.label)}</span>${big ? `<small>${fmtCOP(Math.min(...v.colors.map(c => priceOf(v, c))))}</small>` : ''}</button>`).join('')}
    </div>`;
  };

  /* Imagen de la tarjeta: foto oficial del color elegido; si no hay, la ilustración */
  const CARD_PHOTO = { 'macbook-pro-m4-pro': 1, 'macbook-air-m5': 1 }; // portátiles: vista abierta
  const SMALL = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  function cardArt(p, c) {
    const m = p.device === 'phone' && ((window.SPIN3D || {})[p.id] || {})[c];
    if (m && m.p) { // pose pre-renderizada (reverso detrás, frente delante): una sola imagen, liviana en celulares
      return `<img class="card__photo card__pose" src="${m.p}" width="${m.pw}" height="${m.ph}" alt="${esc(p.name)} ${COLORS[c].name}, reverso y frente" loading="lazy" decoding="async"/>`;
    }
    const ph = ((window.COLOR_PHOTOS || {})[p.id] || {})[c];
    if (!ph) return deviceSVG(p, c);
    const x = ph[Math.min(CARD_PHOTO[p.id] || 0, ph.length - 1)];
    return `<img class="card__photo" src="${x.src}" alt="${esc(p.name)} ${COLORS[c].name}" loading="lazy" decoding="async"/>`;
  }

  function card(p) {
    const s = getSel(p);
    const many = p.variants.length > 1 || p.variants.some(v => v.colorPrice);
    return `<article class="card reveal" data-card="${p.id}">
      <a class="card__media" href="#/producto/${p.id}" aria-label="Ver ${esc(p.name)}">
        <div class="card__glow" style="--c:${COLORS[s.color].hex}"></div>
        <div class="card__svg">${cardArt(p, s.color)}</div>
        ${p.network ? `<span class="pill pill--net">${p.network}</span>` : ''}
      </a>
      <div class="card__body">
        <div class="card__meta"><span class="brandtag">${BRANDS[p.brand].name}</span><span class="muted small">${CATEGORIES[p.category].name}</span></div>
        <h3 class="card__title"><a href="#/producto/${p.id}">${esc(p.name)}</a></h3>
        ${variantBtns(p)}
        <div class="card__row">
          ${swatches(p)}
          <span class="muted small card__color">${COLORS[s.color].name}</span>
        </div>
        <div class="card__foot">
          <div class="price">${oldPrice(p)}<strong data-price="${p.id}" data-value="${currentPrice(p)}">${fmtCOP(currentPrice(p))}</strong></div>
          <div class="card__actions">
            <button class="icon-btn sm ${compare.includes(p.id) ? 'on' : ''}" data-action="compare" data-pid="${p.id}" title="Comparar" aria-label="Comparar ${esc(p.name)}">${ICONS.compare}</button>
            <button class="btn btn--primary sm" data-action="add" data-pid="${p.id}">${ICONS.bag}<span>Cotizar</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }

  function refreshProduct(pid) {
    const p = byId[pid], s = getSel(p);
    // tarjetas
    $$(`[data-card="${pid}"]`).forEach(c => {
      c.querySelector('.card__svg').innerHTML = cardArt(p, s.color);
      c.querySelector('.card__glow').style.setProperty('--c', COLORS[s.color].hex);
      c.querySelector('.card__color').textContent = COLORS[s.color].name;
      const sw = c.querySelector('.swatches'); sw.outerHTML = swatches(p);
      const vb = c.querySelector('.variants'); if (vb) vb.outerHTML = variantBtns(p);
    });
    // detalle
    const d = $(`[data-detail="${pid}"]`);
    if (d) {
      $('#stageBody').innerHTML = stageBody(p, s.color);
      bindStage(pid);
      $('#stageGlow').style.setProperty('--c', COLORS[s.color].hex);
      $('#colorName').textContent = COLORS[s.color].name;
      $('#detailSwatches').innerHTML = swatches(p, 'lg');
      $('#detailVariants').innerHTML = variantBtns(p, true);
      $('#detailThumbs').innerHTML = thumbs(p);
      $('#specStorage') && ($('#specStorage').textContent = p.variants[s.vi].label);
    }
    $$(`[data-price="${pid}"]`).forEach(el => animateNumber(el, currentPrice(p)));
    refreshOld(p);
  }

  /* ---------------- Vistas ---------------- */

  function viewHome() {
    const featured = PRODUCTS.filter(p => p.featured);
    const totalColors = PRODUCTS.reduce((a, p) => a + allColors(p).length, 0);
    const phonesAll = PRODUCTS.filter(p => p.category === 'celulares');
    const cheapPhone = phonesAll.reduce((a, b) => minPrice(b) < minPrice(a) ? b : a);
    const topProd = PRODUCTS.reduce((a, b) => maxPrice(b) > maxPrice(a) ? b : a);
    return `
    <section class="hero">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="wrap hero__grid">
        <div class="hero__copy">
          <span class="eyebrow"><i></i> Nueva temporada · Diciembre 2026</span>
          <h1>Tecnología que <span class="hl">te mueve</span>, al precio que buscas</h1>
          <p class="lead">En <b>Yintor</b> encuentras celulares, tablets, portátiles, wearables, audífonos y accesorios de
            <b>Xiaomi, POCO, Motorola, Samsung y Apple</b>. Explora cada equipo, elige tu color y conoce su precio al instante.</p>
          <div class="chips">
            ${Object.entries(CATEGORIES).map(([k, c]) => `<a class="chip" href="#/catalogo?cat=${k}">${c.name}</a>`).join('')}
          </div>
          <div class="cta">
            <a class="btn btn--primary lg" href="#/catalogo">${ICONS.phone}<span>Explorar el catálogo</span></a>
            <a class="btn btn--ghost lg" href="#/comparar">${ICONS.compare}<span>Comparar equipos</span></a>
          </div>
        </div>
        <div class="showcase" id="showcase" aria-roledescription="carrusel">
          <div class="showcase__slides">
            ${featured.map((p, i) => slide(p, i)).join('')}
          </div>
          <div class="showcase__ctrl">
            <button class="icon-btn sm" data-show="prev" aria-label="Producto anterior">${ICONS.arrowL}</button>
            <div class="dots">${featured.map((p, i) => `<button class="dot ${i === 0 ? 'on' : ''}" data-show="${i}" aria-label="Ver ${esc(p.name)}"></button>`).join('')}</div>
            <button class="icon-btn sm" data-show="next" aria-label="Producto siguiente">${ICONS.arrowR}</button>
            <div class="progress"><i id="showProg"></i></div>
          </div>
        </div>
      </div>
    </section>

    <section class="stats wrap">
      <div class="stat reveal"><strong data-count="${PRODUCTS.length}">0</strong><span>productos</span></div>
      <div class="stat reveal"><strong data-count="${Object.keys(BRANDS).length}">0</strong><span>marcas</span></div>
      <div class="stat reveal"><strong data-count="${totalColors}">0</strong><span>variantes de color</span></div>
      <div class="stat stat--range reveal">
        <div><small>Desde</small><strong>${fmtCOP(minPrice(cheapPhone))}</strong><span>${esc(cheapPhone.name)}</span></div>
        <div><small>Hasta</small><strong>${fmtCOP(maxPrice(topProd))}</strong><span>${esc(topProd.name)}</span></div>
      </div>
    </section>

    <section class="wrap section">
      <header class="sec-head reveal"><span class="kicker">Categorías</span><h2>¿Qué estás buscando?</h2></header>
      <div class="cats">
        ${Object.entries(CATEGORIES).map(([k, c]) => {
          const n = PRODUCTS.filter(p => p.category === k);
          return `<a class="cat reveal" href="#/catalogo?cat=${k}">
            <span class="cat__icon">${ICONS[c.icon]}</span>
            <span class="cat__name">${c.name}</span>
            <span class="muted small">${c.desc}</span>
            <span class="cat__foot"><b>${n.length}</b> productos · desde ${fmtShort(Math.min(...n.map(minPrice)))}</span>
          </a>`;
        }).join('')}
      </div>
    </section>

    <section class="wrap section">
      <header class="sec-head reveal row"><div><span class="kicker">Destacados</span><h2>Los más buscados</h2></div>
        <a class="btn btn--ghost" href="#/catalogo">Ver todo ${ICONS.arrowR}</a></header>
      <div class="grid">${featured.slice(0, 8).map(card).join('')}</div>
    </section>

    ${payStrip()}`;
  }

  /* Modelo 3D con las fotos reales (frente y reverso) y grosor; si no hay fotos, la ilustración */
  const isLap3d = (p, c) => !!(((window.SPIN3D || {})[p.id] || {})[c] || {}).lap;
  function spinModel(p, c) {
    const m = ((window.SPIN3D || {})[p.id] || {})[c];
    if (m && m.lap) return `<div class="lap3" style="--a:${m.a};--eh:${m.eh};--c:${m.c}" role="img" aria-label="${esc(p.name)} en 3D">
          <div class="lap3__lid"><img class="lap3__screen" src="${m.s}" alt="" decoding="async"/><i class="lap3__lidmid"></i><img class="lap3__lidback" src="${m.l}" alt="" decoding="async"/></div>
          <div class="lap3__deck"><span class="lap3__kb"></span><span class="lap3__pad"></span></div>
          <div class="lap3__bottom"></div><img class="lap3__front" src="${m.e}" alt=""/><i class="lap3__back"></i><i class="lap3__side l"></i><i class="lap3__side r"></i></div>`;
    if (!m) return `<div class="spin3d__face">${deviceSVG(p, c)}</div>
          <div class="spin3d__face spin3d__face--back" aria-hidden="true">${deviceSVG(p, c)}</div>`;
    return p3Model(m, SMALL ? 3 : 7, m.d, `${esc(p.name)} en 3D`);
  }
  /* Celular con grosor: cara de frente, cara de reverso y capas intermedias (fotos reales) */
  function p3Model(m, n, d, label) {
    const layers = Array.from({ length: n }, (_, k) => `<img class="p3__layer" src="${m.b}" alt="" style="--z:${(-d / 2 + 1 + k * (d - 2) / (n - 1)).toFixed(2)}px"/>`).join('');
    return `<div class="p3" style="--a:${m.a};--d:${d}px"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>
          <img class="p3__face p3__back" src="${m.b}" alt="" decoding="async"/>${layers}
          <img class="p3__face p3__front" src="${m.f}" alt="" decoding="async"/></div>`;
  }

  function slide(p, i) {
    const s = getSel(p);
    const v = p.variants[s.vi];
    return `<div class="slide ${i === 0 ? 'on' : ''}" data-slide="${i}">
      <div class="slide__head">
        <div><span class="brandtag">${BRANDS[p.brand].name}</span><h3>${esc(p.name)}</h3></div>
        <a class="btn btn--ghost sm" href="#/producto/${p.id}">Ver ficha →</a>
      </div>
      <div class="slide__stats">
        <div><strong>${fmtShort(minPrice(p))}</strong><span>desde</span></div>
        <div><strong>${esc(v.label)}</strong><span>${p.category === 'celulares' || p.category === 'laptops' ? 'RAM + almac.' : 'versión'}</span></div>
        <div><strong>${allColors(p).length}</strong><span>${allColors(p).length === 1 ? 'color' : 'colores'}</span></div>
      </div>
      <div class="slide__media"><div class="slide__glow" style="--c:${COLORS[s.color].hex}"></div>
        <div class="spin3d ${isLap3d(p, s.color) ? 'spin3d--lap' : ''}"><div class="spin3d__tilt"><div class="spin3d__rot">${spinModel(p, s.color)}</div></div></div></div>
    </div>`;
  }

  const payStrip = () => `
    <section class="wrap section">
      <div class="pay reveal">
        <div class="pay__item">${ICONS.transfer}<div><b>Transferencia virtual</b><span class="muted small">Paga desde tu banco o billetera digital.</span></div></div>
        <div class="pay__item">${ICONS.cash}<div><b>Efectivo</b><span class="muted small">Paga de contado al recibir o en punto.</span></div></div>
        <div class="pay__item">${ICONS.shield}<div><b>Equipos originales</b><span class="muted small">Productos nuevos y sellados.</span></div></div>
        <div class="pay__item">${ICONS.bag}<div><b>Cotiza sin compromiso</b><span class="muted small">Arma tu lista y compártela.</span></div></div>
      </div>
    </section>`;

  /* ---- Carrusel destacado ---- */
  let showTimer = null;
  function bindShowcase() {
    const root = $('#showcase'); if (!root) return;
    const slides = $$('.slide', root), dots = $$('.dot', root), prog = $('#showProg');
    let i = 0, paused = false, t0 = performance.now();
    const DUR = 8000; // una vuelta completa del equipo (8 s) por producto
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      t0 = performance.now();
      const rot = $('.spin3d__rot', slides[i]); // el giro arranca de frente con cada producto
      if (rot) { rot.style.animation = 'none'; void rot.offsetWidth; rot.style.animation = ''; }
    };
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-show]'); if (!b) return;
      const v = b.dataset.show;
      go(v === 'prev' ? i - 1 : v === 'next' ? i + 1 : Number(v));
    });
    root.addEventListener('mouseenter', () => { paused = true; });
    root.addEventListener('mouseleave', () => { paused = false; t0 = performance.now() - (parseFloat(prog.style.width) || 0) / 100 * DUR; });
    cancelAnimationFrame(showTimer);
    const tick = (t) => {
      if (!document.body.contains(root)) return;
      if (!paused) {
        const k = (t - t0) / DUR;
        prog.style.width = Math.min(100, k * 100) + '%';
        if (k >= 1) go(i + 1);
      }
      showTimer = requestAnimationFrame(tick);
    };
    showTimer = requestAnimationFrame(tick);
  }

  /* ---- Catálogo ---- */
  function viewCatalog(params) {
    if (params.cat) { filters.cats = new Set([params.cat]); }
    if (params.marca) { filters.brands = new Set([params.marca]); }
    if (params.q !== undefined) filters.q = params.q;
    const maxAll = Math.max(...PRODUCTS.map(maxPrice));
    if (filters.max === null) filters.max = maxAll;
    return `
    <section class="page-head">
      <div class="wrap">
        <span class="kicker">Catálogo</span>
        <h1>Todos nuestros <span class="hl">productos</span></h1>
        <p class="muted">Filtra por marca, categoría, red y precio. Cambia el color de cada equipo directamente en la tarjeta.</p>
      </div>
    </section>
    <section class="wrap catalog">
      <aside class="filters" id="filters" aria-label="Filtros">
        <div class="field">
          <label for="fq">Buscar</label>
          <div class="input-ico">${ICONS.search}<input id="fq" type="search" placeholder="Ej: iPhone, 512, Redmi…" value="${esc(filters.q)}"/></div>
        </div>
        <div class="field">
          <label>Marca</label>
          <div class="chips wrap-chips">${Object.entries(BRANDS).map(([k, b]) => `<button class="chip ${filters.brands.has(k) ? 'on' : ''}" data-f="brand" data-v="${k}">${b.name}</button>`).join('')}</div>
        </div>
        <div class="field">
          <label>Categoría</label>
          <div class="chips wrap-chips">${Object.entries(CATEGORIES).map(([k, c]) => `<button class="chip ${filters.cats.has(k) ? 'on' : ''}" data-f="cat" data-v="${k}">${c.name}</button>`).join('')}</div>
        </div>
        <div class="field">
          <label>Red (celulares)</label>
          <div class="seg">${['all', '5G', '4G'].map(n => `<button class="${filters.net === n ? 'on' : ''}" data-f="net" data-v="${n}">${n === 'all' ? 'Todas' : n}</button>`).join('')}</div>
        </div>
        <div class="field">
          <label for="fmax">Precio máximo <b id="fmaxV">${fmtCOP(filters.max)}</b></label>
          <input id="fmax" type="range" min="30000" max="${maxAll}" step="10000" value="${filters.max}"/>
          <div class="range-lbl muted small"><span>$30 mil</span><span>${fmtShort(maxAll)}</span></div>
        </div>
        <button class="btn btn--ghost full" data-f="reset">Limpiar filtros</button>
      </aside>
      <div class="catalog__main">
        <div class="toolbar">
          <span id="resCount" class="muted"></span>
          <label class="sort">Ordenar
            <select id="fsort">
              ${[['relevancia', 'Relevancia'], ['asc', 'Precio: menor a mayor'], ['desc', 'Precio: mayor a menor'], ['az', 'Nombre A–Z']]
                .map(([v, l]) => `<option value="${v}" ${filters.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="grid" id="catGrid"></div>
      </div>
    </section>`;
  }

  function applyFilters() {
    const q = norm(filters.q.trim());
    let list = PRODUCTS.filter(p => {
      if (filters.brands.size && !filters.brands.has(p.brand)) return false;
      if (filters.cats.size && !filters.cats.has(p.category)) return false;
      if (filters.net !== 'all' && p.network !== filters.net) return false;
      if (minPrice(p) > filters.max) return false;
      if (q) {
        const hay = norm([p.name, BRANDS[p.brand].name, CATEGORIES[p.category].name, p.network || '', ...p.variants.map(v => v.label),
          ...allColors(p).map(c => COLORS[c].name)].join(' '));
        if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
      }
      return true;
    });
    if (filters.sort === 'asc') list.sort((a, b) => minPrice(a) - minPrice(b));
    if (filters.sort === 'desc') list.sort((a, b) => minPrice(b) - minPrice(a));
    if (filters.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    const grid = $('#catGrid');
    grid.innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty"><b>No encontramos productos con esos filtros.</b><p class="muted">Prueba ampliando el precio máximo o quitando algún filtro.</p>
         <button class="btn btn--primary" data-f="reset">Limpiar filtros</button></div>`;
    $('#resCount').innerHTML = `<b>${list.length}</b> de ${PRODUCTS.length} productos`;
    reveal();
  }

  function bindCatalog() {
    const root = $('.catalog'); if (!root) return;
    applyFilters();
    $('#fq').addEventListener('input', (e) => { filters.q = e.target.value; applyFilters(); });
    $('#fsort').addEventListener('change', (e) => { filters.sort = e.target.value; applyFilters(); });
    $('#fmax').addEventListener('input', (e) => { filters.max = Number(e.target.value); $('#fmaxV').textContent = fmtCOP(filters.max); applyFilters(); });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]'); if (!b) return;
      const f = b.dataset.f, v = b.dataset.v;
      if (f === 'brand' || f === 'cat') {
        const set = f === 'brand' ? filters.brands : filters.cats;
        set.has(v) ? set.delete(v) : set.add(v);
        b.classList.toggle('on', set.has(v));
      } else if (f === 'net') {
        filters.net = v; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b));
      } else if (f === 'reset') {
        filters.q = ''; filters.brands.clear(); filters.cats.clear(); filters.net = 'all'; filters.max = null; filters.sort = 'relevancia';
        history.replaceState(null, '', '#/catalogo'); render(); return;
      }
      applyFilters();
    });
  }

  /* ---- Detalle ---- */
  const thumbs = (p) => {
    const s = getSel(p), v = p.variants[s.vi];
    return v.colors.map(c => `<button class="thumb ${c === s.color ? 'on' : ''}" data-action="swatch" data-pid="${p.id}" data-color="${c}" aria-label="${COLORS[c].name}">
      ${deviceSVG(p, c)}<span>${COLORS[c].name}</span></button>`).join('');
  };

  function viewProduct(id) {
    const p = byId[id];
    if (!p) return viewNotFound();
    const s = getSel(p), v = p.variants[s.vi];
    const specs = [
      ['Marca', BRANDS[p.brand].name],
      ['Categoría', CATEGORIES[p.category].name],
      p.network && ['Conectividad', p.network],
      p.sim && ['SIM', p.sim],
      p.variants[0].ram && ['Memoria RAM', [...new Set(p.variants.map(x => x.ram + ' GB'))].join(' / ')],
      p.variants[0].storage && ['Almacenamiento', [...new Set(p.variants.map(x => x.storage + ' GB'))].join(' / ')],
      p.watts && ['Potencia', p.watts + 'W' + (p.id === 'adaptador-apple-40w' ? ' (máx. 60W)' : '')],
      ['Versiones', p.variants.length],
      ['Colores', allColors(p).length],
      ['Medio de pago', PAYMENT],
    ].filter(Boolean);
    const related = PRODUCTS.filter(x => x.id !== p.id && (x.category === p.category || x.brand === p.brand))
      .sort((a, b) => (b.category === p.category) - (a.category === p.category) || Math.abs(minPrice(a) - minPrice(p)) - Math.abs(minPrice(b) - minPrice(p)))
      .slice(0, 4);
    return `
    <section class="wrap detail" data-detail="${p.id}">
      <nav class="crumbs" aria-label="Ruta"><a href="#/inicio">Inicio</a><span>/</span><a href="#/catalogo?cat=${p.category}">${CATEGORIES[p.category].name}</a><span>/</span><a href="#/catalogo?marca=${p.brand}">${BRANDS[p.brand].name}</a><span>/</span><b>${esc(p.name)}</b></nav>
      <div class="detail__grid">
        <div class="stage">
          <div class="stage__glow" id="stageGlow" style="--c:${COLORS[s.color].hex}"></div>
          <div class="stage__body" id="stageBody">${stageBody(p, s.color)}</div>
          <div class="stage__label"><span class="muted small">Color seleccionado</span><b id="colorName">${COLORS[s.color].name}</b></div>
          <div class="thumbs" id="detailThumbs">${thumbs(p)}</div>
        </div>
        <div class="info">
          <div class="card__meta"><span class="brandtag">${BRANDS[p.brand].name}</span>${p.network ? `<span class="pill">${p.network}</span>` : ''}${p.sim ? `<span class="pill">${esc(p.sim)}</span>` : ''}</div>
          <h1>${esc(p.name)}</h1>
          <p class="lead">${esc(p.blurb)}</p>
          <div class="price big"><small>Precio Yintor</small>${oldPrice(p)}<strong data-price="${p.id}" data-value="${currentPrice(p)}">${fmtCOP(currentPrice(p))}</strong>
            <span class="price__save small" data-save="${p.id}"${baseOf(currentVar(p)[0]) ? '' : ' hidden'}>${baseOf(currentVar(p)[0]) ? savingText(...currentVar(p)) : ''}</span>
            <span class="muted small">${PAYMENT}</span></div>
          <div class="field"><label>${p.variants.length > 1 ? 'Elige la capacidad' : 'Versión'}</label><div id="detailVariants">${variantBtns(p, true)}</div></div>
          <div class="field"><label>Elige el color</label><div id="detailSwatches">${swatches(p, 'lg')}</div>
            ${p.ref ? '<p class="muted small note">Colores referenciales: confirma disponibilidad al cotizar.</p>' : ''}
            ${p.variants.some(x => x.colorPrice) ? '<p class="muted small note">El precio puede variar según el color elegido.</p>' : ''}</div>
          <div class="buy">
            <div class="qty" id="qty"><button data-q="-1" aria-label="Menos">−</button><input id="qtyV" value="1" inputmode="numeric" aria-label="Cantidad"/><button data-q="1" aria-label="Más">+</button></div>
            <button class="btn btn--primary lg grow" data-action="add-qty" data-pid="${p.id}">${ICONS.bag}<span>Agregar a cotización</span></button>
            <button class="icon-btn lg ${compare.includes(p.id) ? 'on' : ''}" data-action="compare" data-pid="${p.id}" title="Comparar" aria-label="Comparar">${ICONS.compare}</button>
          </div>
          <div class="trust">
            <span>${ICONS.shield} Original y sellado</span><span>${ICONS.transfer} Transferencia</span><span>${ICONS.cash} Efectivo</span>
          </div>
          <dl class="specs">${specs.map(([k, val]) => `<div><dt>${k}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl>
          ${p.variants.length > 1 || p.variants.some(x => x.colorPrice) ? priceTable(p) : ''}
        </div>
      </div>
      ${photoGallery(p)}
      ${productInfo(p)}
      ${priceStudy(p)}
    </section>
    <section class="wrap section">
      <header class="sec-head"><span class="kicker">También te puede interesar</span><h2>Productos relacionados</h2></header>
      <div class="grid">${related.map(card).join('')}</div>
    </section>`;
  }

  /* ---- Información del producto (ficha técnica, fuentes oficiales en js/specs.js) ---- */
  function productInfo(p) {
    const sp = (window.SPECS || {})[p.id];
    const uniq = (a) => [...new Set(a)];
    const ram = uniq(p.variants.filter(v => v.ram).map(v => v.ram + ' GB')).join(' / ');
    const sto = uniq(p.variants.filter(v => v.storage).map(v => v.storage >= 1024 ? v.storage / 1024 + ' TB' : v.storage + ' GB')).join(' / ');
    const colors = allColors(p).map(c => COLORS[c].name).join(', ');
    const maker = (p.brand === 'poco' || p.brand === 'xiaomi') ? 'Xiaomi' : BRANDS[p.brand].name;
    const groups = {};
    Object.entries(sp ? sp.g : {}).forEach(([k, rows]) => { groups[k] = rows.slice(); });
    const add = (g, rows, front) => { groups[g] = front ? [...rows, ...(groups[g] || [])] : [...(groups[g] || []), ...rows]; };
    const mem = p.category === 'laptops' ? [ram && ['Memoria unificada', ram], sto && ['Almacenamiento SSD', sto]]
      : [ram && ['Memoria RAM instalada', ram], sto && ['Capacidad de almacenamiento', sto]];
    add('Detalles adicionales', [...mem, ['Colores disponibles', colors]].filter(Boolean), true);
    add('Detalles del producto', [['Marca', BRANDS[p.brand].name], ['Fabricante', maker]], true);
    if (!sp) add('Detalles del producto', [['Nota', 'El fabricante no publica una ficha técnica para este modelo. Consulta los detalles al cotizar.']]);
    const order = ['Detalles adicionales', 'Detalles del producto', 'Pantalla', 'Conectividad', 'Cámara', 'Batería', 'Energía'];
    const keys = Object.keys(groups).sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
    return `
      <section class="pinfo" aria-labelledby="pinfoTitle">
        <header class="pinfo__head"><div><span class="kicker">Ficha técnica</span><h2 id="pinfoTitle">Información del producto</h2></div>
          <p class="muted small">Datos del fabricante y de tiendas confiables. Memoria, almacenamiento y colores corresponden a las versiones que vende Yintor.</p></header>
        <div class="pinfo__cols">
          ${keys.map(k => `<details class="pinfo__grp" open><summary>${esc(k)}<i aria-hidden="true"></i></summary>
            <dl>${groups[k].map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></details>`).join('')}
        </div>
      </section>`;
  }

  /* ---- Cotización de precios: estudio de mercado (js/pricing.js) ---- */
  function priceStudy(p) {
    const PR = window.PRICING || {};
    const rows = p.variants.filter(v => v.market);
    const note = (PR.NOTE || {})[p.id];
    if (!rows.length && !note) return '';
    const block = (v) => {
      const m = v.market, many = p.variants.length > 1;
      const cp = v.colorPrice ? Object.entries(v.colorPrice) : [];
      return `<article class="pstudy__card">
        ${many ? `<h3>${esc(v.label)}</h3>` : ''}
        <ul class="pstudy__src">${m.sources.map(([n, pr]) => `<li><span>${esc(n)}</span><b>${fmtCOP(pr)}</b></li>`).join('')}</ul>
        <dl class="pstudy__calc">
          ${m.below
            ? `<div><dt>Promedio del mercado</dt><dd>${fmtCOP(m.avg)}</dd></div>
               <div class="pstudy__final"><dt>Precio Yintor</dt><dd>${fmtCOP(v.yintor)}</dd></div>
               <p class="muted small">Yintor ya está en el precio del mercado, por eso no se aplica descuento adicional.</p>`
            : `<div><dt>Precio base (promedio del mercado)</dt><dd><s>${fmtCOP(v.base)}</s></dd></div>
               <div class="pstudy__disc"><dt>Descuento Yintor</dt><dd>−${fmtCOP(v.base - v.price)} <em>-${discOf(v)}%</em></dd></div>
               <div class="pstudy__final"><dt>Precio a pagar</dt><dd>${fmtCOP(v.price)}</dd></div>
               ${cp.map(([c, pr]) => `<p class="muted small">Color ${esc(COLORS[c].name)}: ${fmtCOP(pr)} (-${discOf(v, c)}%).</p>`).join('')}`}
        </dl>
      </article>`;
    };
    return `
      <section class="pstudy" aria-labelledby="pstudyTitle">
        <header class="pinfo__head"><div><span class="kicker">Cotización de precios</span><h2 id="pstudyTitle">Compara y ahorra</h2></div>
          <p class="muted small">Consultamos el precio de este mismo equipo nuevo en tiendas colombianas (diciembre de 2026). El precio base es el promedio, y en Yintor te descontamos la mitad de la diferencia con nuestro precio.</p></header>
        ${rows.length ? `<div class="pstudy__grid">${rows.map(block).join('')}</div>` : ''}
        ${note ? `<p class="pstudy__note muted small">${esc(note)}</p>` : ''}
      </section>`;
  }

  /* ---- Galería de fotos reales ---- */
  function photoGallery(p) {
    const imgs = (window.GALLERY || {})[p.id];
    if (!imgs || !imgs.length) return '';
    return `
      <div class="gallery" id="gallery" data-i="0" tabindex="0" aria-roledescription="carrusel" aria-label="Previsualización de ${esc(p.name)}">
        <header class="gallery__head">
          <div><span class="kicker">Previsualización del producto</span><h2>Así se ve: ${esc(p.name)}</h2></div>
          <p class="muted small">Distintos ángulos y detalles. <b class="gallery__tip">Pasa el mouse sobre la foto para ampliarla.</b></p>
        </header>
        <div class="gallery__main">
          <div class="gallery__glow" aria-hidden="true"></div>
          <button class="gallery__nav prev" data-g="-1" aria-label="Foto anterior">‹</button>
          <figure class="gallery__fig">
            <img id="galleryImg" src="${imgs[0].src}" alt="${esc(p.name)}: ${esc(imgs[0].label)}" decoding="async"/>
          </figure>
          <button class="gallery__nav next" data-g="1" aria-label="Foto siguiente">›</button>
          <div class="gallery__cap"><b id="galleryLbl">${esc(imgs[0].label)}</b><span class="muted small" id="galleryCnt">1 / ${imgs.length}</span></div>
        </div>
        <div class="gallery__thumbs" role="tablist">
          ${imgs.map((g, i) => `<button class="gthumb ${i === 0 ? 'on' : ''}" data-gi="${i}" role="tab" aria-selected="${i === 0}" title="${esc(g.label)}">
            <img src="${g.src}" alt="" loading="lazy" decoding="async"/><span>${esc(g.label)}</span></button>`).join('')}
        </div>
      </div>`;
  }

  /* ---- Zoom reutilizable: sigue al mouse (o al dedo) y carga la versión en alta resolución ---- */
  const CAN_HOVER = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function makeZoom(main, fig, img, getHi) {
    const hiRes = () => {
      const hi = getHi(); if (!hi || img.dataset.hi === hi) return;
      img.dataset.hi = hi;
      const pre = new Image();
      pre.onload = () => { if (getHi() === hi) img.src = hi; };
      pre.src = hi;
    };
    const aim = (x, y) => {
      const r = fig.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (x - r.left - img.offsetLeft) / img.offsetWidth));
      const py = Math.min(1, Math.max(0, (y - r.top - img.offsetTop) / img.offsetHeight));
      img.style.transformOrigin = `${(px * 100).toFixed(2)}% ${(py * 100).toFixed(2)}%`;
    };
    const on = (x, y) => { aim(x, y); hiRes(); main.classList.add('zoom'); };
    const off = () => main.classList.remove('zoom');
    if (CAN_HOVER) {
      fig.addEventListener('mouseenter', (e) => on(e.clientX, e.clientY));
      fig.addEventListener('mousemove', (e) => aim(e.clientX, e.clientY));
      fig.addEventListener('mouseleave', off);
    } else {
      fig.addEventListener('click', (e) => main.classList.contains('zoom') ? off() : on(e.clientX, e.clientY));
      fig.addEventListener('touchmove', (e) => {
        if (!main.classList.contains('zoom')) return;
        e.preventDefault(); aim(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: false });
    }
    return { reset() { off(); delete img.dataset.hi; } };
  }

  /* ---- Visor principal: fotos reales del color elegido ---- */
  const colorPhotos = (p, c) => ((window.COLOR_PHOTOS || {})[p.id] || {})[c] || null;
  function stageBody(p, c) {
    const ph = colorPhotos(p, c);
    if (!ph) return `<div class="stage__svg swap" id="stageSvg">${deviceSVG(p, c)}</div>`;
    const name = `${esc(p.name)} ${COLORS[c].name}`;
    return `
      <div class="stage__media" data-i="0">
        <div class="stage__rail" role="tablist" aria-label="Fotos de ${name}">
          ${ph.map((x, i) => `<button class="srail ${i ? '' : 'on'}" data-si="${i}" role="tab" aria-selected="${!i}" aria-label="Foto ${i + 1} de ${ph.length}">
            <img src="${x.thumb}" alt="" loading="lazy" decoding="async"/></button>`).join('')}
        </div>
        <div class="stage__photo swap" id="stagePhoto">
          <img id="stageImg" src="${ph[0].src}" alt="${name}, foto 1" decoding="async"/>
          <span class="stage__hint">${CAN_HOVER ? 'Pasa el mouse para ampliar' : 'Toca para ampliar'}</span>
        </div>
      </div>`;
  }
  function bindStage(pid) {
    const box = $('.stage__media'); if (!box) return;
    const p = byId[pid], ph = colorPhotos(p, getSel(p).color);
    const photo = $('#stagePhoto'), img = $('#stageImg');
    const zoom = makeZoom(photo, photo, img, () => ph[+box.dataset.i].zoom);
    const show = (i) => {
      i = (i + ph.length) % ph.length;
      if (i === +box.dataset.i) return;
      zoom.reset(); box.dataset.i = i;
      img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
      img.src = ph[i].src; img.alt = img.alt.replace(/foto \d+$/, `foto ${i + 1}`);
      $$('.srail', box).forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
      $(`.srail[data-si="${i}"]`, box).scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    };
    $('.stage__rail', box).addEventListener('click', (e) => { const b = e.target.closest('[data-si]'); if (b) show(+b.dataset.si); });
    $('.stage__rail', box).addEventListener('keydown', (e) => {
      if (/Arrow(Down|Right)/.test(e.key)) { e.preventDefault(); show(+box.dataset.i + 1); $('.srail.on', box).focus(); }
      if (/Arrow(Up|Left)/.test(e.key)) { e.preventDefault(); show(+box.dataset.i - 1); $('.srail.on', box).focus(); }
    });
    let x0 = null; // deslizar en móvil
    photo.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    photo.addEventListener('touchend', (e) => {
      if (x0 === null || photo.classList.contains('zoom')) return x0 = null;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(+box.dataset.i + (dx < 0 ? 1 : -1));
    });
    ph.slice(1, 4).forEach(x => { const i = new Image(); i.src = x.src; }); // precarga
  }

  function bindGallery() {
    const g = $('#gallery'); if (!g) return;
    const pid = $('[data-detail]').dataset.detail, imgs = window.GALLERY[pid], name = byId[pid].name;
    const img = $('#galleryImg'), lbl = $('#galleryLbl'), cnt = $('#galleryCnt');
    imgs.slice(1).forEach(x => { const i = new Image(); i.src = x.src; }); // precarga
    let show = (i) => {
      i = (i + imgs.length) % imgs.length;
      g.dataset.i = i;
      img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
      img.src = imgs[i].src; img.alt = `${name}: ${imgs[i].label}`;
      lbl.textContent = imgs[i].label; cnt.textContent = `${i + 1} / ${imgs.length}`;
      $$('.gthumb', g).forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); });
      const t = $(`.gthumb[data-gi="${i}"]`, g); t && t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    };
    g.addEventListener('click', (e) => {
      const n = e.target.closest('[data-g]'); if (n) return show(+g.dataset.i + Number(n.dataset.g));
      const t = e.target.closest('[data-gi]'); if (t) show(+t.dataset.gi);
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(+g.dataset.i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(+g.dataset.i - 1); }
    });
    const main = $('.gallery__main', g), fig = $('.gallery__fig', g);
    if (!CAN_HOVER) $('.gallery__tip', g).textContent = 'Toca la foto para ampliarla.';
    const zoom = makeZoom(main, fig, img, () => imgs[+g.dataset.i].zoom);
    const baseShow = show;
    show = (i) => { zoom.reset(); baseShow(i); };

    let x0 = null; // deslizar en móvil
    main.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    main.addEventListener('touchend', (e) => {
      if (x0 === null || main.classList.contains('zoom')) return x0 = null;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(+g.dataset.i + (dx < 0 ? 1 : -1));
    });
  }

  function priceTable(p) {
    const rows = p.variants.flatMap(v => v.colors.map(c => ({ v, c, price: priceOf(v, c) })));
    const mx = Math.max(...rows.map(r => r.price));
    return `<div class="ptable"><h4>Precios por versión y color</h4>
      ${rows.map(r => `<div class="ptable__row"><span class="sw sm static" style="--c:${COLORS[r.c].hex}"></span>
        <span class="ptable__lbl">${esc(r.v.label)} · ${COLORS[r.c].name}</span>
        <span class="ptable__bar"><i style="width:${(r.price / mx * 100).toFixed(1)}%"></i></span>
        <b>${fmtCOP(r.price)}</b></div>`).join('')}</div>`;
  }

  function bindProduct() {
    const qty = $('#qty'); if (!qty) return;
    const inp = $('#qtyV');
    qty.addEventListener('click', (e) => {
      const b = e.target.closest('[data-q]'); if (!b) return;
      inp.value = Math.max(1, Math.min(20, (parseInt(inp.value) || 1) + Number(b.dataset.q)));
    });
    inp.addEventListener('change', () => { inp.value = Math.max(1, Math.min(20, parseInt(inp.value) || 1)); });
    bindStage($('[data-detail]').dataset.detail);
    bindGallery();
  }

  /* ---- Marcas ---- */
  function viewBrands() {
    const catKeys = Object.keys(CATEGORIES);
    const catColor = { celulares: '#ff7a00', tablets: '#ffb057', laptops: '#ffd9a8', wearables: '#c2410c', audio: '#7c2d12', accesorios: '#a1a1aa' };
    return `
    <section class="page-head"><div class="wrap"><span class="kicker">Marcas</span><h1>Las marcas que <span class="hl">confían</span> en nosotros</h1>
      <p class="muted">Composición del portafolio por marca y categoría. Haz clic en una marca para ver sus productos.</p></div></section>
    <section class="wrap section">
      <div class="legend">${catKeys.map(k => `<span><i style="background:${catColor[k]}"></i>${CATEGORIES[k].name}</span>`).join('')}</div>
      <div class="brands">
        ${Object.entries(BRANDS).map(([k, b]) => {
          const list = PRODUCTS.filter(p => p.brand === k);
          const hero = list.slice().sort((a, b2) => maxPrice(b2) - maxPrice(a))[0];
          return `<a class="brandcard reveal" href="#/catalogo?marca=${k}">
            <div class="brandcard__logo brandlogo--${k}"><img src="assets/brands/${k}.svg" alt="Logo de ${b.name}" loading="lazy" decoding="async"/></div>
            <div class="brandcard__head"><div><h3>${b.name}</h3><span class="muted small">${b.tagline}</span></div><b class="brandcard__n">${list.length}</b></div>
            ${brandRotor(list, hero)}
            <div class="stack" title="Productos por categoría">
              ${catKeys.map(c => { const n = list.filter(p => p.category === c).length; return n ? `<i style="flex:${n};background:${catColor[c]}" title="${CATEGORIES[c].name}: ${n}"></i>` : ''; }).join('')}
            </div>
            <div class="brandcard__foot"><span class="muted small">Rango de precios</span><b>${fmtShort(Math.min(...list.map(minPrice)))} – ${fmtShort(Math.max(...list.map(maxPrice)))}</b></div>
          </a>`;
        }).join('')}
      </div>
    </section>`;
  }

  /* Marcas: los celulares de la marca en pose, rotando solos cada 8 s (sin controles ni pausa) */
  const BRAND_DUR = 8000;
  function brandRotor(list, hero) {
    const S3 = window.SPIN3D || {};
    const phones = list.filter(p => p.device === 'phone' && S3[p.id] && S3[p.id][getSel(p).color]);
    if (!phones.length) return `<div class="brandcard__media">${deviceSVG(hero, getSel(hero).color)}</div>`;
    return `<div class="brandcard__media brandrot" aria-hidden="true">
      ${phones.map((p, i) => `<div class="brandrot__slide${i ? '' : ' on'}">${cardArt(p, getSel(p).color)}<span class="brandrot__name">${esc(p.name)}</span></div>`).join('')}
      </div>`;
  }
  let brandTimer = 0;
  function bindBrands() {
    clearInterval(brandTimer); brandTimer = 0;
    const rots = $$('.brandrot'); if (!rots.length) return;

    brandTimer = setInterval(() => {
      if (!document.body.contains(rots[0])) { clearInterval(brandTimer); brandTimer = 0; return; }
      rots.forEach(r => {
        const sl = r.querySelectorAll('.brandrot__slide'); if (sl.length < 2) return;
        const i = [...sl].findIndex(x => x.classList.contains('on'));
        sl[i].classList.remove('on'); sl[(i + 1) % sl.length].classList.add('on');
      });
    }, BRAND_DUR);
  }

  /* ---- Comparar ---- */
  function viewCompare() {
    const slots = [0, 1, 2].map(i => compare[i] ? byId[compare[i]] : null);
    const chosen = slots.filter(Boolean);
    const options = (cur) => `<option value="">Elegir producto…</option>` + Object.entries(CATEGORIES).map(([k, c]) =>
      `<optgroup label="${c.name}">${PRODUCTS.filter(p => p.category === k).map(p => `<option value="${p.id}" ${cur === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>`).join('');
    const mx = Math.max(1, ...chosen.map(maxPrice));
    const rows = [
      ['Marca', p => BRANDS[p.brand].name],
      ['Categoría', p => CATEGORIES[p.category].name],
      ['Conectividad', p => p.network || '—'],
      ['SIM', p => p.sim || '—'],
      ['Versiones', p => p.variants.map(v => esc(v.label)).join('<br>')],
      ['Colores', p => `<div class="swatches">${allColors(p).map(c => `<span class="sw sm static" style="--c:${COLORS[c].hex}" title="${COLORS[c].name}"></span>`).join('')}</div>`],
      ['Precio desde', p => `<b class="accent">${fmtCOP(minPrice(p))}</b>`],
      ['Precio hasta', p => fmtCOP(maxPrice(p))],
    ];
    return `
    <section class="page-head"><div class="wrap"><span class="kicker">Comparador</span><h1>Compara hasta <span class="hl">3 equipos</span></h1>
      <p class="muted">Elige los productos en cada columna o usa el botón ${ICONS.compare.replace('<svg', '<svg class="inline-ico"')} desde el catálogo.</p></div></section>
    <section class="wrap section">
      <div class="cmp">
        <div class="cmp__cols">
          ${slots.map((p, i) => `<div class="cmp__col ${p ? '' : 'empty'}">
            <select data-slot="${i}" aria-label="Producto ${i + 1}">${options(p && p.id)}</select>
            ${p ? `<a class="cmp__media" href="#/producto/${p.id}">${deviceSVG(p, getSel(p).color)}</a><h3>${esc(p.name)}</h3>
              <button class="btn btn--ghost sm" data-action="compare" data-pid="${p.id}">${ICONS.x}<span>Quitar</span></button>`
              : `<div class="cmp__placeholder">${ICONS.phone}<span class="muted">Espacio libre</span></div>`}
          </div>`).join('')}
        </div>
        ${chosen.length ? `
        <div class="cmp__chart">
          <h4>Precio (desde → hasta)</h4>
          ${chosen.map(p => `<div class="bar"><span class="bar__lbl">${esc(p.name)}</span>
            <span class="bar__track"><i class="bar__min" style="width:${(minPrice(p) / mx * 100).toFixed(1)}%"></i><i class="bar__max" style="width:${(maxPrice(p) / mx * 100).toFixed(1)}%"></i></span>
            <b>${fmtShort(minPrice(p))}</b></div>`).join('')}
        </div>
        <div class="cmp__table">
          ${rows.map(([k, f]) => `<div class="cmp__row"><span class="cmp__k">${k}</span>${slots.map(p => `<span>${p ? f(p) : ''}</span>`).join('')}</div>`).join('')}
        </div>` : `<div class="empty"><b>Aún no has elegido productos.</b><p class="muted">Prueba con una de estas comparaciones:</p>
          <div class="chips center">
            <button class="chip" data-preset="iphone-18-pro-max,galaxy-s24-plus,redmi-note-15-pro-plus">Gama alta</button>
            <button class="chip" data-preset="redmi-note-17,poco-m8-pro,moto-g17-power">Gama media</button>
            <button class="chip" data-preset="macbook-pro-m4-pro,macbook-air-m5,redmi-pad-2-pro">Portátiles y tablets</button>
          </div></div>`}
      </div>
    </section>`;
  }

  function bindCompare() {
    const root = $('.cmp'); if (!root) return;
    root.addEventListener('change', (e) => {
      const s = e.target.closest('[data-slot]'); if (!s) return;
      const i = Number(s.dataset.slot), v = s.value;
      const next = [0, 1, 2].map(k => compare[k] || null);
      next[i] = v || null;
      compare = [...new Set(next.filter(Boolean))];
      store.set('compare', compare); render();
    });
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-preset]'); if (!b) return;
      compare = b.dataset.preset.split(','); store.set('compare', compare); render();
    });
  }

  /* ---- Cotización ---- */
  function viewQuote() {
    const total = quote.reduce((a, i) => a + priceOf(byId[i.pid].variants[i.vi], i.color) * i.qty, 0);
    const saved = quote.reduce((a, i) => { const v = byId[i.pid].variants[i.vi]; return a + (baseOf(v) ? (baseOf(v) - priceOf(v, i.color)) * i.qty : 0); }, 0);
    return `
    <section class="page-head"><div class="wrap"><span class="kicker">Mi cotización</span><h1>Tu lista de <span class="hl">productos</span></h1>
      <p class="muted">Arma tu pedido, ajusta cantidades y copia el resumen para enviarlo a un asesor de Yintor.</p></div></section>
    <section class="wrap section quote">
      ${quote.length ? `
      <div class="quote__list">
        ${quote.map((it, k) => {
          const p = byId[it.pid], v = p.variants[it.vi], pr = priceOf(v, it.color);
          return `<div class="qrow reveal">
            <a class="qrow__media" href="#/producto/${p.id}">${deviceSVG(p, it.color)}</a>
            <div class="qrow__info"><span class="brandtag">${BRANDS[p.brand].name}</span><b>${esc(p.name)}</b>
              <span class="muted small"><span class="sw sm static" style="--c:${COLORS[it.color].hex}"></span> ${COLORS[it.color].name} · ${esc(v.label)}</span></div>
            <div class="qty sm"><button data-qi="${k}" data-d="-1" aria-label="Menos">−</button><input value="${it.qty}" readonly aria-label="Cantidad"/><button data-qi="${k}" data-d="1" aria-label="Más">+</button></div>
            <div class="qrow__price"><span class="muted small">${fmtCOP(pr)} c/u</span><b>${fmtCOP(pr * it.qty)}</b></div>
            <button class="icon-btn sm" data-qdel="${k}" aria-label="Eliminar">${ICONS.trash}</button>
          </div>`;
        }).join('')}
      </div>
      <aside class="quote__sum">
        <h3>Resumen</h3>
        <div class="sumrow"><span>Productos</span><b>${quote.reduce((a, i) => a + i.qty, 0)}</b></div>
        ${saved ? `<div class="sumrow save"><span>Ahorras frente al precio base</span><b>${fmtCOP(saved)}</b></div>` : ''}
        <div class="sumrow total"><span>Total</span><b>${fmtCOP(total)}</b></div>
        <p class="muted small">Pago por ${PAYMENT.toLowerCase()}. Precios sujetos a disponibilidad.</p>
        <button class="btn btn--primary full lg" id="copyQuote">${ICONS.copy}<span>Copiar resumen</span></button>
        <button class="btn btn--ghost full" id="clearQuote">Vaciar lista</button>
      </aside>` : `<div class="empty full"><b>Tu cotización está vacía.</b><p class="muted">Agrega productos desde el catálogo con el botón “Cotizar”.</p>
        <a class="btn btn--primary" href="#/catalogo">Ir al catálogo</a></div>`}
    </section>`;
  }

  function bindQuote() {
    const root = $('.quote'); if (!root) return;
    root.addEventListener('click', (e) => {
      const q = e.target.closest('[data-qi]'), d = e.target.closest('[data-qdel]');
      if (q) { const it = quote[q.dataset.qi]; it.qty = Math.max(1, Math.min(20, it.qty + Number(q.dataset.d))); }
      else if (d) quote.splice(Number(d.dataset.qdel), 1);
      else if (e.target.closest('#clearQuote')) quote = [];
      else if (e.target.closest('#copyQuote')) {
        const lines = quote.map(i => { const p = byId[i.pid], v = p.variants[i.vi];
          return `• ${i.qty} x ${p.name} ${v.label} (${COLORS[i.color].name}) — ${fmtCOP(priceOf(v, i.color) * i.qty)}`; });
        const total = quote.reduce((a, i) => a + priceOf(byId[i.pid].variants[i.vi], i.color) * i.qty, 0);
        const txt = `Hola Yintor, quiero cotizar:\n${lines.join('\n')}\nTotal: ${fmtCOP(total)}\nPago: ${PAYMENT}`;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
          .then(() => toast('Resumen copiado al portapapeles'))
          .catch(() => { window.prompt('Copia el resumen:', txt); });
        return;
      } else return;
      store.set('quote', quote); updateBadges(); render(true);
    });
  }

  /* ---- Nosotros ---- */
  function viewAbout() {
    const faq = [
      ['¿Qué medios de pago aceptan?', 'Recibimos transferencia virtual o pago en efectivo.'],
      ['¿Los precios incluyen todo?', 'Los precios publicados están en pesos colombianos (COP) y corresponden a la versión y color indicados. Algunas versiones, como el iPhone 18 Pro Max Borgoña, tienen un precio distinto según el color.'],
      ['¿Los colores mostrados están siempre disponibles?', 'La disponibilidad de colores depende del inventario. Al cotizar, un asesor te confirma el color exacto.'],
      ['¿Qué significa “eSIM”?', 'Es una SIM digital integrada en el equipo. Los iPhone 18 Pro, 18 Pro Max y 17 de este catálogo son versión eSIM; los iPhone 16 y 15 admiten eSIM y SIM física.'],
      ['¿Cómo hago mi pedido?', 'Agrega los productos a tu cotización, copia el resumen y envíalo a un asesor de Yintor.'],
    ];
    return `
    <section class="page-head"><div class="wrap"><span class="kicker">Nosotros</span><h1>Somos <span class="hl">Yintor</span></h1>
      <p class="muted">Una tienda de tecnología enfocada en acercarte los mejores equipos al mejor precio, con la seguridad y la confianza de comprar productos originales y respaldados.</p></div></section>
    <section class="wrap section about">
      <div class="values">
        <div class="value reveal">${ICONS.phone}<h3>Variedad</h3><p class="muted">Desde un smartphone de entrada hasta un MacBook Pro: ${PRODUCTS.length} productos de ${Object.keys(BRANDS).length} marcas.</p></div>
        <div class="value reveal">${ICONS.shield}<h3>Confianza</h3><p class="muted">Equipos originales, nuevos y con información clara de cada versión y precio.</p></div>
        <div class="value reveal">${ICONS.cash}<h3>Pago fácil</h3><p class="muted">Paga por transferencia virtual o en efectivo, como te quede mejor.</p></div>
      </div>
      ${policySection()}
      <div class="faq reveal">
        <h2>Preguntas frecuentes</h2>
        ${faq.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}<span>+</span></summary><p class="muted">${a}</p></details>`).join('')}
      </div>
    </section>
    ${payStrip()}`;
  }

  /* ---- Política de la compañía (Nosotros): seguridad y confianza ---- */
  function policySection() {
    const ic = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const I = {
      seal: ic('<circle cx="12" cy="9" r="6"/><path d="M9.5 9l1.8 1.8L14.8 7.3"/><path d="M8.5 14l-1.5 8 5-3 5 3-1.5-8"/>'),
      lock: ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.2"/>'),
      tag: ic('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>'),
      chat: ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
      back: ic('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'),
    };
    const pillars = [
      [ICONS.shield, 'Productos 100% originales', 'Solo vendemos equipos nuevos, originales y sellados de fábrica, de marcas reconocidas. Nunca réplicas, reacondicionados ni equipos de dudosa procedencia.'],
      [I.seal, 'Garantía respaldada', 'Todos los productos cuentan con la garantía legal que exige el Estatuto del Consumidor (Ley 1480 de 2011) y con la garantía del fabricante. Si algo falla, te acompañamos en todo el proceso.'],
      [I.tag, 'Precios claros, sin sorpresas', 'El precio que ves es el que pagas. Cada versión, capacidad y color tiene su precio publicado en pesos colombianos, sin cargos ocultos ni letra pequeña.'],
      [I.lock, 'Tus datos están protegidos', 'Usamos tu información solo para atender tu pedido, de acuerdo con la Ley 1581 de 2012 de protección de datos personales. Nunca la vendemos ni la compartimos con terceros.'],
      [ICONS.cash, 'Pagos seguros', 'Pagas por transferencia virtual o en efectivo, siempre con soporte de tu compra. Ningún asesor de Yintor te pedirá contraseñas, códigos de verificación ni datos de tus tarjetas.'],
      [I.chat, 'Atención cercana y honesta', 'Un asesor real te confirma disponibilidad, color y precio antes de comprar, y resuelve tus dudas antes, durante y después de la compra.'],
    ];
    const steps = [
      ['Revisa tu equipo al recibirlo', 'Verifica que la caja esté sellada y que el producto corresponda a lo que pediste.'],
      ['Conserva tu comprobante', 'Tu soporte de pago y factura son la llave para hacer válida la garantía.'],
      ['Escríbenos ante cualquier novedad', 'Te respondemos y gestionamos la garantía directamente contigo o con el fabricante.'],
    ];
    return `
      <section class="policy reveal" aria-labelledby="policyTitle">
        <div class="policy__hero">
          <div class="policy__badge" aria-hidden="true">${ICONS.shield}</div>
          <div>
            <span class="kicker">Política de la compañía</span>
            <h2 id="policyTitle">Compra con <span class="hl">tranquilidad</span>: tu seguridad y tu confianza son nuestra prioridad</h2>
            <p class="muted">En Yintor creemos que comprar tecnología debe ser una experiencia segura. Por eso trabajamos con reglas claras que protegen a cada cliente, desde la primera pregunta hasta mucho después de la compra.</p>
          </div>
        </div>
        <div class="policy__grid">
          ${pillars.map(([ico, t, d]) => `<article class="policy__item"><span class="policy__ico">${ico}</span><h3>${t}</h3><p class="muted">${d}</p></article>`).join('')}
        </div>
        <div class="policy__foot">
          <div class="policy__steps">
            <h3>${I.back}Si algo no sale como esperabas</h3>
            <ol>${steps.map(([t, d]) => `<li><b>${t}</b><span class="muted">${d}</span></li>`).join('')}</ol>
            <p class="muted small">Si compras a distancia, tienes además el derecho de retracto que establece la ley colombiana, siempre que el producto se devuelva en las mismas condiciones en que lo recibiste.</p>
          </div>
          <blockquote class="policy__promise">
            <svg class="policy__mark" viewBox="0 0 76 112" aria-hidden="true" focusable="false">
              <path d="M6 30 L38 64 L70 30 M38 64 V104" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M29.6 34.2 A13 13 0 0 1 46.4 34.2 M23.2 26.5 A23 23 0 0 1 52.8 26.5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
              <circle cx="38" cy="44" r="6.5" fill="currentColor"/>
            </svg>
            <p>“Nuestro compromiso es simple: que cada persona que compra en Yintor se sienta segura, bien informada y respaldada.”</p>
            <footer>— Equipo Yintor</footer>
          </blockquote>
        </div>
      </section>`;
  }

  function viewNotFound() {
    return `<section class="wrap section"><div class="empty full"><b>Página no encontrada</b><p class="muted">El enlace no existe o el producto ya no está disponible.</p>
      <a class="btn btn--primary" href="#/inicio">Volver al inicio</a></div></section>`;
  }

  /* ---------------- Enrutador ---------------- */
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '') || 'inicio';
    const [path, qs] = h.split('?');
    const parts = path.split('/').filter(Boolean);
    const params = Object.fromEntries(new URLSearchParams(qs || ''));
    return { route: parts[0] || 'inicio', arg: parts[1], params };
  }

  const TITLES = { inicio: 'Inicio', catalogo: 'Catálogo', marcas: 'Marcas', comparar: 'Comparar', cotizacion: 'Mi cotización', nosotros: 'Nosotros' };

  function render(keepScroll) {
    const { route, arg, params } = parseHash();
    let html;
    switch (route) {
      case 'inicio': html = viewHome(); break;
      case 'catalogo': html = viewCatalog(params); break;
      case 'producto': html = viewProduct(arg); break;
      case 'marcas': html = viewBrands(); break;
      case 'comparar': html = viewCompare(); break;
      case 'cotizacion': html = viewQuote(); break;
      case 'nosotros': html = viewAbout(); break;
      default: html = viewNotFound();
    }
    const y = scrollY;
    app.innerHTML = `<div class="view">${html}</div>`;
    document.title = (route === 'producto' && byId[arg] ? byId[arg].name : TITLES[route] || 'Yintor') + ' · Yintor';
    $$('#navLinks a').forEach(a => a.classList.toggle('active', a.dataset.route === route || (route === 'producto' && a.dataset.route === 'catalogo')));
    closeMenu();
    if (keepScroll) scrollTo(0, y); else scrollTo({ top: 0 });
    bindShowcase(); bindBrands(); bindCatalog(); bindProduct(); bindCompare(); bindQuote();
    reveal(); counters();
  }

  /* ---------------- Animaciones ---------------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 }) : null;
  function reveal() { $$('.reveal:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }
  function counters() {
    $$('[data-count]').forEach(el => {
      const to = Number(el.dataset.count), t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  /* ---------------- Acciones globales (delegación) ---------------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]'); if (!b) return;
    const pid = b.dataset.pid, p = byId[pid];
    switch (b.dataset.action) {
      case 'swatch': e.preventDefault(); getSel(p).color = b.dataset.color; refreshProduct(pid); break;
      case 'variant': {
        const s = getSel(p); s.vi = Number(b.dataset.vi);
        if (!p.variants[s.vi].colors.includes(s.color)) s.color = p.variants[s.vi].colors[0];
        refreshProduct(pid); break;
      }
      case 'add': addToQuote(pid); break;
      case 'add-qty': addToQuote(pid, Math.max(1, parseInt($('#qtyV').value) || 1)); break;
      case 'compare': toggleCompare(pid); if (parseHash().route === 'comparar') render(true); break;
    }
  });

  /* ---------------- Navegación / tema / menú ---------------- */
  $('#searchBtn').innerHTML = ICONS.search;
  $('#quoteIcon').innerHTML = ICONS.bag;
  $('#menuBtn').innerHTML = ICONS.menu;
  $('#paletteIcon').innerHTML = ICONS.search;
  $('#year').textContent = new Date().getFullYear();

  const setTheme = (t) => {
    document.documentElement.dataset.theme = t; store.set('theme', t);
    $('#themeBtn').innerHTML = t === 'dark' ? ICONS.sun : ICONS.moon;
  };
  setTheme(store.get('theme', 'dark'));
  $('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  const nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); }
  $('#menuBtn').addEventListener('click', () => {
    const o = nav.classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', String(o));
  });
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

  /* ---------------- Paleta de búsqueda ---------------- */
  const pal = $('#palette'), pin = $('#paletteInput'), plist = $('#paletteList');
  let pIdx = 0, pItems = [];
  const PAGES = [
    { label: 'Ir al catálogo', href: '#/catalogo', hint: 'Página' },
    { label: 'Comparar equipos', href: '#/comparar', hint: 'Página' },
    { label: 'Marcas', href: '#/marcas', hint: 'Página' },
    { label: 'Mi cotización', href: '#/cotizacion', hint: 'Página' },
  ];
  function palRender() {
    const q = norm(pin.value.trim());
    if (!q) pItems = [...PAGES, ...PRODUCTS.filter(p => p.featured).map(p => ({ p }))];
    else {
      const words = q.split(/\s+/);
      pItems = PRODUCTS.filter(p => {
        const hay = norm(`${p.name} ${BRANDS[p.brand].name} ${CATEGORIES[p.category].name} ${p.network || ''} ${p.variants.map(v => v.label).join(' ')}`);
        return words.every(w => hay.includes(w));
      }).map(p => ({ p }));
    }
    pIdx = Math.min(pIdx, Math.max(0, pItems.length - 1));
    plist.innerHTML = pItems.length ? pItems.map((it, i) => it.p
      ? `<li role="option" class="${i === pIdx ? 'on' : ''}" data-i="${i}"><span class="pal__svg">${deviceSVG(it.p, getSel(it.p).color)}</span>
          <span class="pal__txt"><b>${esc(it.p.name)}</b><span class="muted small">${BRANDS[it.p.brand].name} · ${CATEGORIES[it.p.category].name}</span></span><span class="pal__price">${fmtCOP(minPrice(it.p))}</span></li>`
      : `<li role="option" class="${i === pIdx ? 'on' : ''}" data-i="${i}"><span class="pal__svg ico">${ICONS.arrowR}</span><span class="pal__txt"><b>${it.label}</b></span><span class="muted small">${it.hint}</span></li>`).join('')
      : `<li class="pal__empty muted">Sin resultados para “${esc(pin.value)}”</li>`;
    const on = plist.querySelector('.on'); on && on.scrollIntoView({ block: 'nearest' });
  }
  function palOpen() { pal.hidden = false; pin.value = ''; pIdx = 0; palRender(); setTimeout(() => pin.focus(), 10); }
  function palClose() { pal.hidden = true; }
  function palGo(i) { const it = pItems[i]; if (!it) return; palClose(); location.hash = it.p ? '#/producto/' + it.p.id : it.href; }
  $('#searchBtn').addEventListener('click', palOpen);
  pin.addEventListener('input', () => { pIdx = 0; palRender(); });
  pal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) return palClose();
    const li = e.target.closest('[data-i]'); if (li) palGo(Number(li.dataset.i));
  });
  plist.addEventListener('mousemove', (e) => {
    const li = e.target.closest('[data-i]'); if (li && Number(li.dataset.i) !== pIdx) { pIdx = Number(li.dataset.i); $$('li', plist).forEach((x, k) => x.classList.toggle('on', k === pIdx)); }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? palOpen() : palClose(); return; }
    if (e.key === '/' && pal.hidden && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); palOpen(); return; }
    if (pal.hidden) { if (e.key === 'Escape') closeMenu(); return; }
    if (e.key === 'Escape') palClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); pIdx = Math.min(pItems.length - 1, pIdx + 1); palRender(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); pIdx = Math.max(0, pIdx - 1); palRender(); }
    else if (e.key === 'Enter') { e.preventDefault(); palGo(pIdx); }
  });

  /* ---------------- Arranque ---------------- */
  addEventListener('hashchange', () => render());
  if (!location.hash) history.replaceState(null, '', '#/inicio');
  updateBadges();
  render();
})();
