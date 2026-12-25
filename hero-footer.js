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

/* banda de proyectos: se desliza sola y se detiene cuando la persona quiere mirar */
(function () {
  var belt = document.getElementById('belt');
  if (!belt) return;
  var view = belt.querySelector('.belt-view'), track = belt.querySelector('.belt-track'), btn = document.getElementById('beltToggle');
  var SPEED = 42;                       // píxeles por segundo
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var x = 0, w = 0, v = still ? 0 : SPEED, fling = 0, last = 0, raf = 0, seen = false;
  var paused = still, hover = false, focus = false, holdUntil = 0;
  var down = false, moved = false, block = false, sx = 0, px = 0, pt = 0;
  function measure() { var set = belt.querySelector('.belt-set'); w = set ? set.getBoundingClientRect().width : 0; }
  function put() { if (w) x = ((x % w) + w) % w; track.style.transform = 'translate3d(' + (-x) + 'px,0,0)'; }
  function stopped() { return paused || hover || focus || down || performance.now() < holdUntil; }
  function tick(now) {
    if (!w) measure();
    raf = 0; var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    var stop = stopped();
    v += ((stop ? 0 : SPEED) - v) * Math.min(1, dt * 5);      // frena y arranca suave
    fling *= Math.pow(0.03, dt); if (Math.abs(fling) < 4) fling = 0;
    if (!down) { x += (v + fling) * dt; put(); }
    belt.classList.toggle('is-still', stop);
    if (seen && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function run() { if (!raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function label() {
    var en = document.documentElement.lang === 'en';
    btn.setAttribute('aria-label', paused ? (en ? 'Resume movement' : 'Reanudar el movimiento') : (en ? 'Pause movement' : 'Pausar el movimiento'));
    belt.classList.toggle('is-paused', paused);
  }
  btn.addEventListener('click', function () { paused = !paused; holdUntil = 0; label(); });
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  view.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
  view.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hover = false; });
  view.addEventListener('focusin', function (e) {
    if (!e.target.matches(':focus-visible')) return;
    focus = true; view.scrollLeft = 0; measure();
    x = e.target.offsetLeft - 24; put();
  });
  view.addEventListener('focusout', function () { focus = false; });

  // con el dedo: el primer toque la detiene; ya quieta, el toque abre el proyecto
  view.addEventListener('pointerdown', function (e) {
    if (e.button) return;
    block = e.pointerType !== 'mouse' && !stopped();
    down = true; moved = false; fling = 0; sx = px = e.clientX; pt = e.timeStamp;
  });
  addEventListener('pointermove', function (e) {
    if (!down) return;
    if (!moved && Math.abs(e.clientX - sx) > 6) { moved = true; belt.classList.add('dragging'); }
    if (!moved) return;
    var d = px - e.clientX, t = Math.max(1, e.timeStamp - pt);
    x += d; put(); fling = fling * 0.6 + (d / t * 1000) * 0.4; px = e.clientX; pt = e.timeStamp;
  });
  function up(e) {
    if (!down) return; down = false; belt.classList.remove('dragging');
    if (e.timeStamp - pt > 90) fling = 0;
    if (e.pointerType !== 'mouse') holdUntil = performance.now() + 6000;
  }
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  view.addEventListener('click', function (e) { if (moved || block) { e.preventDefault(); moved = block = false; } }, true);
  view.addEventListener('dragstart', function (e) { e.preventDefault(); });

  new IntersectionObserver(function (en) { seen = en[0].isIntersecting; measure(); run(); }, { rootMargin: '120px' }).observe(belt);
  document.addEventListener('visibilitychange', run);
  addEventListener('resize', function () { var k = w ? x / w : 0; measure(); x = k * w; put(); });
  document.addEventListener('DOMContentLoaded', measure);
  measure(); label();
})();
