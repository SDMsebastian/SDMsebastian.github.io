/* Barra flotante de SDM Web Studio para todas las demos */
(function () {
  var WA = '18299895998';
  var name = document.body.getAttribute('data-demo') || document.title;
  var msg = 'Hola, vi la demo de "' + name + '" y me gustaría una página así para mi negocio.';
  var css = '' +
    '.sdm-bar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;' +
    'padding:8px 8px 8px 16px;border-radius:999px;background:rgba(9,9,11,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);' +
    'border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 40px rgba(0,0,0,.4);font:500 13px/1.2 Inter,system-ui,sans-serif;color:#fff;max-width:calc(100% - 24px)}' +
    '.sdm-bar b{font-weight:700;background:linear-gradient(135deg,#3B82F6,#8B5CF6);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '.sdm-bar a{text-decoration:none;white-space:nowrap;border-radius:999px;padding:9px 14px;font-weight:600;font-size:12.5px}' +
    '.sdm-bar .sdm-back{color:#A1A1AA}.sdm-bar .sdm-back:hover{color:#fff}' +
    '.sdm-bar .sdm-wa{background:#22C55E;color:#fff}.sdm-bar .sdm-wa:hover{background:#16A34A}' +
    '@media(max-width:560px){.sdm-bar .sdm-txt{display:none}.sdm-bar{padding-left:8px}}' +
    '@media print{.sdm-bar{display:none}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var bar = document.createElement('div'); bar.className = 'sdm-bar';
  bar.innerHTML = '<span class="sdm-txt">Demo por <b>SDM Web Studio</b></span>' +
    '<a class="sdm-back" href="../../#portafolio">← Volver</a>' +
    '<a class="sdm-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(msg) + '">Quiero una así</a>';
  document.body.appendChild(bar);
})();
