/* SDM Web Studio — portada y pie de página: mosaico de proyectos y letras gigantes */
(function () {
  var imgs = ['piso27', 'casabe', 'navaja', 'batey', 'molienda', 'calle8', 'cima', 'nacar', 'vitalia', 'gimnasio-3d', 'aura', 'facturacion', 'landing', 'cantina-roja', 'restaurante'];
  var wall = document.getElementById('hfWall');
  if (wall) {
    for (var c = 0; c < 4; c++) {
      var col = document.createElement('div'); col.className = 'hf-col';
      var html = '';
      for (var k = 0; k < 2; k++) for (var j = 0; j < 6; j++) {
        html += '<img src="demos/previews/sm/' + imgs[(c * 3 + j) % imgs.length] + '.webp" alt="" width="560" height="376" decoding="async"' + (k ? ' loading="lazy"' : '') + '>';
      }
      col.innerHTML = html; wall.appendChild(col);
    }
  }

  // stagger the letters
  document.querySelectorAll('.wm').forEach(function (el) {
    el.querySelectorAll('span').forEach(function (s, i) { s.style.transitionDelay = (i * 42) + 'ms'; });
  });

  // fit each wordmark to the width of its box
  function fit() {
    document.querySelectorAll('.wm').forEach(function (el) {
      el.style.fontSize = '100px';
      var kids = el.children;
      var w = kids[kids.length - 1].getBoundingClientRect().right - kids[0].getBoundingClientRect().left;
      var cs = getComputedStyle(el);
      var avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      el.style.fontSize = Math.floor(100 * avail / w * 0.985) + 'px';
    });
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  var lastW = innerWidth;
  addEventListener('resize', function () { if (innerWidth !== lastW) { lastW = innerWidth; fit(); } });

  // reveal hero letters on load, footer letters when they scroll into view
  function ready() { document.body.classList.add('hf-ready'); }
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready);
  setTimeout(ready, 1400);
  var big = document.getElementById('ffBig');
  if (big && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { big.classList.add('in'); io.disconnect(); } });
    }, { threshold: 0.3 });
    io.observe(big);
  } else if (big) big.classList.add('in');
})();

/* tema claro / oscuro */
(function () {
  var root = document.documentElement, btn = document.getElementById('themeBtn');
  function label() {
    if (!btn) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    var es = dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
    var en = dark ? 'Switch to light theme' : 'Switch to dark theme';
    var t = (document.documentElement.lang === 'en') ? en : es;
    btn.setAttribute('aria-label', t); btn.setAttribute('title', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#09090B' : '#F6F6F3');
  }
  if (btn) btn.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (dark) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('sdm-theme', dark ? 'light' : 'dark'); } catch (e) {}
    label();
  });
  label();
  new MutationObserver(function () { setTimeout(label, 0); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.lang-switch')) setTimeout(label, 30); });
})();

/* galería del portafolio: flechas, barra de avance y arrastre con el mouse */
(function () {
  var g = document.getElementById('portfolioGrid');
  if (!g) return;
  var prev = document.getElementById('pPrev'), next = document.getElementById('pNext'), prog = document.getElementById('pProg');
  function step() { var c = g.querySelector('.p-card'); return c ? c.getBoundingClientRect().width + 22 : 300; }
  function update() {
    var max = g.scrollWidth - g.clientWidth;
    var vis = g.scrollWidth ? g.clientWidth / g.scrollWidth : 1;
    if (prog) { prog.style.width = Math.max(8, vis * 100) + '%'; prog.style.marginLeft = (max > 0 ? (g.scrollLeft / g.scrollWidth) * 100 : 0) + '%'; }
    if (prev) prev.disabled = g.scrollLeft <= 2;
    if (next) next.disabled = g.scrollLeft >= max - 2;
    g.classList.toggle('at-end', g.scrollLeft >= max - 2);
  }
  if (prev) prev.addEventListener('click', function () { g.scrollBy({ left: -step(), behavior: 'smooth' }); });
  if (next) next.addEventListener('click', function () { g.scrollBy({ left: step(), behavior: 'smooth' }); });
  g.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  g.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { g.scrollBy({ left: step(), behavior: 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { g.scrollBy({ left: -step(), behavior: 'smooth' }); e.preventDefault(); }
  });
  // drag with the mouse (touch already swipes natively)
  var down = false, sx = 0, sl = 0, moved = false;
  g.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = g.scrollLeft; });
  addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; g.classList.add('dragging'); }
    if (moved) g.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', function () {
    if (!down) return; down = false;
    if (moved) {
      g.classList.remove('dragging');
      var s = step(); g.scrollTo({ left: Math.round(g.scrollLeft / s) * s, behavior: 'smooth' });
    }
  });
  new MutationObserver(update).observe(g, { childList: true });
  update();
})();

/* portafolio: al bajar con el scroll, la galería se desliza hacia los lados (pantallas grandes) */
(function () {
  var g = document.getElementById('portfolioGrid');
  var filters = document.querySelector('#portafolio .portfolio-filters');
  var rail = document.querySelector('#portafolio .p-rail');
  if (!g || !filters || !rail) return;
  var pin = document.createElement('div'); pin.className = 'p-pin';
  filters.parentNode.insertBefore(pin, filters); pin.appendChild(filters); pin.appendChild(rail);
  var spacer = document.createElement('div'); spacer.className = 'p-spacer'; pin.after(spacer);
  var mqW = matchMedia('(min-width: 900px)'), mqR = matchMedia('(prefers-reduced-motion: reduce)');
  var on = false, max = 0, top = 0, start = 0, cur = 0, target = 0, raf = 0;
  function docTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }
  function layout() {
    var want = mqW.matches && !mqR.matches;
    pin.classList.remove('on'); g.classList.remove('pinned'); spacer.style.height = '0px';
    pin.classList.toggle('cmp', want);
    max = g.scrollWidth - g.clientWidth;
    var h = pin.offsetHeight;
    on = want && max > 40 && h < innerHeight - 76;
    if (!on) { pin.classList.remove('cmp'); max = g.scrollWidth - g.clientWidth; return; }
    top = Math.max(78, Math.round((innerHeight - h) / 2 + 34));
    pin.style.top = top + 'px'; pin.classList.add('on'); g.classList.add('pinned');
    spacer.style.height = Math.round(max * 1.15) + 'px';
    start = calcStart();
    frame(true);
  }
  function calcStart() { return docTop(spacer) - pin.offsetHeight - top; }
  function prog() { start = calcStart(); return Math.min(1, Math.max(0, (scrollY - start) / (max * 1.15))); }
  function frame(jump) {
    if (!on) return;
    target = prog() * max;
    if (jump === true) { cur = target; g.scrollLeft = cur; return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    raf = 0; cur += (target - cur) * 0.18;
    if (Math.abs(target - cur) < 0.5) cur = target;
    g.scrollLeft = cur;
    if (cur !== target) raf = requestAnimationFrame(tick);
  }
  addEventListener('scroll', frame, { passive: true });
  addEventListener('resize', function () { clearTimeout(layout.t); layout.t = setTimeout(layout, 150); });
  mqW.addEventListener && mqW.addEventListener('change', layout);
  // en modo deslizar, las flechas mueven la página para que todo quede sincronizado
  function card() { var c = g.querySelector('.p-card'); return c ? c.getBoundingClientRect().width + 22 : 300; }
  ['pPrev', 'pNext'].forEach(function (id, k) {
    var b = document.getElementById(id); if (!b) return;
    b.addEventListener('click', function (e) {
      if (!on) return; e.stopImmediatePropagation();
      var to = Math.min(max, Math.max(0, target + (k ? 1 : -1) * card()));
      scrollTo({ top: start + (to / max) * max * 1.15, behavior: 'smooth' });
    }, true);
  });
  g.addEventListener('pointerdown', function (e) { if (on && e.pointerType === 'mouse') e.stopImmediatePropagation(); }, true);
  // al cambiar de filtro, recalcula y vuelve al inicio de la galería si ya estabas dentro
  new MutationObserver(function () {
    var inside = on && scrollY > start;
    layout();
    if (on && inside) scrollTo({ top: start, behavior: 'auto' });
  }).observe(g, { childList: true });
  g.addEventListener('sdm:goto', function (e) { if (on) scrollTo({ top: start + Math.min(max, e.detail) * 1.15, behavior: 'auto' }); });
  addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
})();
