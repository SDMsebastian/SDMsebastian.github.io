const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa = (n, t) => 'https://wa.me/1' + n + '?text=' + encodeURIComponent(t);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const visto = (el, f) => { let v = false; new IntersectionObserver(e => { v = e[0].isIntersecting; if (v) f && f(); }, { threshold: .05 }).observe(el); return () => v; };

const llama = ms => quieto ? .7 : .72 + .1 * Math.sin(ms / 130) + .08 * Math.sin(ms / 53 + 1) + .07 * Math.sin(ms / 311) + .05 * Math.sin(ms / 23);

/* menu */
$('#men').onclick = () => $('#men').setAttribute('aria-expanded', $('#nav').classList.toggle('ab'));
$$('.ln a').forEach(a => a.onclick = () => { $('#nav').classList.remove('ab'); $('#men').setAttribute('aria-expanded', false); });

/* portada: una sola linea, trazo suave en belleza y borde modelado a mano en la artesania */
(() => {
  const top = $('#top'), hm = $('#hm'), fg = $('#fg'), fd = $('#fd'), cv = $('#on'), c = cv.getContext('2d');
  let W, H, D, ver, p = .5, tp = .5, m = .5, tm = .5, mx = 0, sx = 0, act = false;
  const med = () => { W = top.clientWidth; H = top.clientHeight; ver = innerWidth <= 760; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; };
  addEventListener('resize', () => { med(); if (quieto) pinta(0); });
  const foco = x => { act = true; tp = x ? .39 : .61; tm = x; }, suelta = () => { act = false; tp = .5; tm = .5; };
  top.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = top.getBoundingClientRect(), x = (e.clientX - r.left) / W; mx = x - .5; if (!ver) { if (x < p - .02) foco(0); else if (x > p + .02) foco(1); } });
  top.addEventListener('pointerleave', suelta);
  top.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; const r = top.getBoundingClientRect(), y = ver ? (e.clientY - r.top) / H : (e.clientX - r.left) / W; foco(y < p ? 0 : 1); clearTimeout(top.t); top.t = setTimeout(suelta, 2600); });
  top.addEventListener('focusin', e => foco(hm.contains(e.target) ? 1 : 0)); top.addEventListener('focusout', suelta);
  const N = 190;
  function linea(t) {
    const P = [], L = ver ? W : H, B = p * (ver ? H : W), k = ver ? .62 : 1;
    for (let i = 0; i <= N; i++) {
      const s = i / N, q = Math.max(0, Math.min(1, (s - .3) / .4)), g = q * q * (3 - 2 * q);
      const cal = (30 * Math.sin(s * 3.3 + t * .55) + 12 * Math.sin(s * 6.1 - t * .4)) * (1 - .35 * g);
      const bar = Math.sin(s * 19 + t * .5) * .5 + Math.sin(s * 37 - t * .35) * .3 + Math.sin(s * 83 + 1.3) * .14 + Math.sin(s * 151 + 4) * .1 + Math.abs(Math.sin(s * 27 + .6 + t * .2)) * .35;
      const o = B + (cal + bar * g * (15 + 14 * m)) * k;
      P.push(ver ? [s * L, o] : [o, s * L]);
    }
    return P;
  }
  function pinta(ms) {
    const t = ms / 1000, P = linea(t);
    let d = 'M' + P.map(a => a[0].toFixed(1) + ' ' + a[1].toFixed(1)).join('L') + (ver ? `L${W} ${H}L0 ${H}Z` : `L${W} ${H}L${W} 0Z`);
    hm.style.clipPath = `path("${d}")`;
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
    const G = ver ? c.createLinearGradient(0, 0, W, 0) : c.createLinearGradient(0, 0, 0, H); G.addColorStop(0, '#fff0c2'); G.addColorStop(.38, '#e2bd62'); G.addColorStop(.66, '#ffa24a'); G.addColorStop(1, '#e8692c');
    c.lineJoin = 'round'; c.strokeStyle = G;
    for (const [w, a] of [[15, .16], [7, .3], [2.6, 1]]) { c.lineWidth = w; c.globalAlpha = a; c.beginPath(); P.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); }
    c.globalAlpha = 1; sx += (mx - sx) * .06;
    if (ver) { const h = H * .56, w = h * 960 / 1260; fg.style.transform = `translate(${W - w + 22}px,${(p - .5) * H * .5}px)`; const h2 = H * .46, f = h2 * 960 / 1269; fd.style.width = f + 'px'; fd.style.transform = `translate(${W - f * .97}px,${H * .975 - h2 + (p - .5) * H * .5}px)`; }
    else { const h = H * .97, w = h * 960 / 1260; fg.style.transform = `translate(${p * W - w + 44 - sx * 16}px,0) scale(${1 + (1 - m) * .02})`; const L = p * W + 30, R = W - Math.max(300, W * .24), h2 = Math.min(H * .93, Math.max(410, (W * .5 - 30 - Math.max(300, W * .24) + 95) * 1269 / 960)), f = h2 * 960 / 1269; fd.style.width = f + 'px'; fd.style.transform = `translate(${Math.max(L, (L + R - f) / 2) + sx * 16}px,${H * .955 - h2}px)`; }
    fd.style.setProperty('--l', (llama(ms) * (.6 + .4 * m)).toFixed(3));
  }
  med(); const v = visto(top);
  if (quieto) { pinta(0); fg.onload = () => pinta(0); return; }
  (function lp(ms) { requestAnimationFrame(lp); if (!v() || document.hidden) return; const a = act ? 0 : .018 * Math.sin(ms / 1900); p += (tp + a - p) * .07; m += (tm - m) * .07; pinta(ms); })(0);
})();

/* servicios y cita */
const SV = [
  ['Cejas', 'Micropigmentación, incluye retoque.', 5000, 'ceja'],
  ['Labios', 'Micropigmentación de labios.', 3000, 'resultado'],
  ['Línea de ojos', 'Arriba y abajo.', 2000, 'visagismo'],
  ['Limpieza facial', 'Extracción, alta frecuencia y mascarilla de colágeno.', 0, 'mascarilla'],
  ['Microdermoabrasión o Dermapen', 'Para renovar la textura de la piel.', 1500, 'facial'],
  ['Tintado de cejas y pestañas', 'Angela te da el precio.', 0, 'resultado']
], el = new Set([0]), rd = n => 'RD$' + n.toLocaleString('en-US');
const fotos = [...new Set(SV.map(s => s[3]))]; $('#fo').innerHTML = fotos.map(f => `<img data-f="${f}" src="img/${f}.webp" width="640" height="742" loading="lazy" alt="">`).join('');
const foto = f => $$('#fo img').forEach(i => i.classList.toggle('on', i.dataset.f === f)); foto('ceja');
$('#sv').innerHTML = SV.map((s, i) => `<li><button data-i="${i}" aria-pressed="false"><i><svg viewBox="0 0 16 16"><path d="M3 8.500 6.500 12 13 4.500"/></svg></i><b>${s[0]}</b><em>${s[2] ? rd(s[2]) : 'Consultar'}</em><small>${s[1]}</small></button></li>`).join('');
const dias = []; { const d = new Date(); if (d.getHours() >= 18) d.setDate(d.getDate() + 1); while (dias.length < 6) { if (d.getDay() && !['0-1','11-25'].includes(d.getMonth() + '-' + d.getDate())) dias.push(new Date(d)); d.setDate(d.getDate() + 1); } }
let dia = 0; const fd = (d, o) => d.toLocaleDateString('es-DO', o);
$('#ho').innerHTML = Array.from({ length: 11 }, (_, i) => { const h = 9 + i, t = (h > 12 ? h - 12 : h) + ':00 ' + (h < 12 ? 'AM' : 'PM'); return `<option${h === 10 ? ' selected' : ''}>${t}</option>`; }).join('');
function cita() {
  $$('#sv button').forEach((b, i) => b.setAttribute('aria-pressed', el.has(i)));
  const L = [...el].sort().map(i => SV[i]), T = L.reduce((a, s) => a + s[2], 0), c = L.some(s => !s[2]);
  $('#el').innerHTML = L.length ? L.map(s => `<li><span>${s[0]}</span><span>${s[2] ? rd(s[2]) : 'Consultar'}</span></li>`).join('') : '<li>Marca al menos un servicio de la lista.</li>';
  $('#tt').textContent = c && !T ? 'Consultar' : rd(T) + (c ? ' +' : '');
  $('#di').innerHTML = dias.map((d, i) => `<button data-d="${i}" aria-pressed="${i === dia}" aria-label="${fd(d, { weekday: 'long', day: 'numeric', month: 'long' })}">${fd(d, { weekday: 'short' }).replace('.', '')}<b>${d.getDate()}</b></button>`).join('');
  const n = $('#nm').value.trim();
  $('#wc').href = wa('8496313554', `Hola Angela${n ? ', soy ' + n : ''}. Quiero una cita en Belleza Infinita.\n${L.map(s => s[0] + (s[2] ? ': ' + rd(s[2]) : ': consultar precio')).join('\n') || 'Quiero que me orienten con los servicios.'}\n${fd(dias[dia], { weekday: 'long', day: 'numeric', month: 'long' })}, ${$('#ho').value}`);
}
$('#sv').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; el.has(i) ? el.delete(i) : el.add(i); foto(SV[i][3]); cita(); });
$('#sv').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse') foto(SV[+b.dataset.i][3]); });
$('#di').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { dia = +b.dataset.d; cita(); $(`[data-d="${dia}"]`).focus({ preventScroll: true }); } });
$('#ho').onchange = cita; $('#nm').oninput = cita; cita();

/* cejas dibujadas */
(() => {
  const TE = [['Microblading', 'Trazos finos, pelo por pelo. Se ve como tu ceja natural, solo que más llena.'], ['Ombré brows', 'Sombreado suave como polvo, más claro al inicio y más intenso hacia la cola. Parece maquillada.'], ['Combinadas', 'Pelo por pelo al inicio y sombra hacia la cola. Lo natural y lo definido en una misma ceja.']];
  const PI = ['#f0c9a8', '#d9a37a', '#a86e48', '#6f432b'], cv = $('#cj'), c = cv.getContext('2d'), capa = document.createElement('canvas'), k = capa.getContext('2d');
  let te = 0, pi = 1, W, H, D, M = [], n = 0, t0 = 0, corre = false, lap = [0, 0];
  $('#te').innerHTML = TE.map((x, i) => `<button data-t="${i}">${x[0]}</button>`).join(''); $('#pi').insertAdjacentHTML('beforeend', PI.map((x, i) => `<button data-p="${i}" style="background:${x}" aria-label="Tono ${i + 1}"></button>`).join(''));
  let sm = 7; const R = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
  const eje = u => [W * (.13 + .72 * u), H * (.47 - .2 * Math.sin(Math.PI * Math.min(1, u * .92) * .74) + .16 * Math.pow(u, 3.2))];
  const gr = u => H * .062 * (u < .12 ? .72 + 2.3 * u : 1 - Math.pow((u - .12) / .88, 1.7)) + H * .002;
  const dir = u => { const a = eje(Math.max(0, u - .01)), b = eje(Math.min(1, u + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  function trazos() {
    M = []; sm = 7; const pelo = te !== 1, som = te !== 0;
    if (som) for (let i = 0; i < 15000; i++) { const u = Math.pow(R(), .82), min = te === 2 ? .3 : 0; if (u < min) continue; const f = te === 2 ? Math.min(1, (u - .3) / .35) : Math.min(1, .3 + u * 1.35); if (R() > f) continue; const v = (R() + R() - 1) * 1.02, e = eje(u), a = dir(u), g = gr(u); M.push([u, 0, e[0] - Math.sin(a) * v * g, e[1] + Math.cos(a) * v * g, .45 + R() * .6, .26 + .34 * f]); }
    if (pelo) for (let i = 0; i < 520; i++) { const u = te === 2 ? R() * .62 : R() * .98, v = (R() * 2 - 1) * .92, e = eje(u), a = dir(u), g = gr(u), x = e[0] - Math.sin(a) * v * g, y = e[1] + Math.cos(a) * v * g, ab = v > 0 ? -1 : .55, in_ = Math.max(0, 1 - u * 2.4), an = a + ab * (.42 + in_ * .8) * (1 - u * .5) + (R() - .5) * .16, l = H * (.052 + .034 * R()) * (1 - u * .42); M.push([u, 1, x, y, an, l, (v > 0 ? 1 : -1) * .3, 1.25 + R() * 1.1]); }
    M.sort((a, b) => a[0] - b[0]);
  }
  function uno(q) {
    k.fillStyle = k.strokeStyle = pi > 2 ? '#1a0e09' : '#3a2115';
    if (!q[1]) { k.globalAlpha = q[5]; k.beginPath(); k.arc(q[2], q[3], q[4] * H / 520, 0, 7); k.fill(); return [q[2], q[3]]; }
    const [, , x, y, a, l, cu, w] = q, ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l, mx = x + Math.cos(a - cu) * l * .55, my = y + Math.sin(a - cu) * l * .55, h = w * H / 420; k.globalAlpha = .82; k.beginPath(); k.moveTo(x - h * .5, y); k.quadraticCurveTo(mx - h * .4, my, ex, ey); k.quadraticCurveTo(mx + h * .6, my, x + h * .5, y); k.fill(); return [ex, ey];
  }
  function fondo() {
    const g = c.createLinearGradient(0, 0, W * .6, H); g.addColorStop(0, '#fff'); g.addColorStop(.5, '#fff'); g.addColorStop(1, '#000'); c.globalAlpha = 1; c.fillStyle = PI[pi]; c.fillRect(0, 0, W, H); c.globalAlpha = .17; c.fillStyle = g; c.fillRect(0, 0, W, H);
    const r = c.createRadialGradient(W * .5, H * .68, 0, W * .5, H * .68, W * .4); r.addColorStop(0, 'rgba(70,20,10,.5)'); r.addColorStop(1, 'rgba(70,20,10,0)'); c.globalAlpha = .55; c.fillStyle = r; c.fillRect(0, 0, W, H);
    c.globalAlpha = .34; c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.setLineDash([5, 7]); for (const u of [0, .64, 1]) { const e = eje(u); c.beginPath(); c.moveTo(e[0], H * .06); c.lineTo(e[0], H * .74); c.stroke(); } c.beginPath(); c.moveTo(W * .06, eje(0)[1]); c.lineTo(W * .94, eje(0)[1]); c.stroke(); c.setLineDash([]);
    c.globalAlpha = .92; c.strokeStyle = c.fillStyle = '#1d110c'; c.lineCap = 'round'; const ox = u => W * (.24 + .52 * u), oy = u => H * (.74 + .085 * Math.sin(Math.PI * u) - .03 * u); c.lineWidth = H * .012; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; i ? c.lineTo(ox(u), oy(u)) : c.moveTo(ox(u), oy(u)); } c.stroke();
    for (let i = 0; i < 46; i++) { const u = i / 45, l = H * (.035 + .06 * Math.sin(Math.PI * Math.min(1, u * 1.05) * .72)), a = 2.05 - u * 1.45; c.lineWidth = H * .0045; c.beginPath(); c.moveTo(ox(u), oy(u)); c.quadraticCurveTo(ox(u) + Math.cos(a + .55) * l * .55, oy(u) + Math.sin(a + .55) * l * .6, ox(u) + Math.cos(a) * l, oy(u) + Math.sin(a) * l); c.stroke(); }
    c.globalAlpha = 1;
  }
  function lapiz(x, y) { c.save(); c.translate(x, y); c.rotate(.62); const u = H / 520; c.shadowColor = 'rgba(30,10,0,.4)'; c.shadowBlur = 16 * u; c.shadowOffsetX = 12 * u; c.shadowOffsetY = 10 * u; c.fillStyle = '#efe6f5'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-7 * u, -34 * u); c.lineTo(7 * u, -34 * u); c.fill(); const g = c.createLinearGradient(-13 * u, 0, 13 * u, 0); g.addColorStop(0, '#a97b22'); g.addColorStop(.4, '#fbe3a0'); g.addColorStop(1, '#8d6414'); c.fillStyle = g; c.beginPath(); c.roundRect(-12 * u, -330 * u, 24 * u, 298 * u, 9 * u); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(70,45,0,.5)'; for (const q of [-60, -72, -84, -190]) c.fillRect(-12 * u, q * u, 24 * u, 3 * u); c.restore(); }
  function cuadro(ms) {
    if (!t0) t0 = ms; const z = quieto ? 1 : Math.min(1, (ms - t0) / 2600), h = Math.floor(M.length * (z < .5 ? 2 * z * z : 1 - Math.pow(-2 * z + 2, 2) / 2));
    while (n < h) lap = uno(M[n++]);
    c.setTransform(D, 0, 0, D, 0, 0); fondo(); c.drawImage(capa, 0, 0, W, H); if (z < 1) { lapiz(lap[0] + 4 * Math.sin(ms / 28), lap[1] + 3 * Math.cos(ms / 21)); requestAnimationFrame(cuadro); } else corre = false;
  }
  function ini() { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2); cv.width = capa.width = W * D; cv.height = capa.height = H * D; k.setTransform(D, 0, 0, D, 0, 0); k.clearRect(0, 0, W, H); n = 0; t0 = 0; trazos(); $$('#te button').forEach((b, i) => b.setAttribute('aria-pressed', i === te)); $$('#pi button').forEach((b, i) => b.setAttribute('aria-pressed', i === pi)); $('#td').textContent = TE[te][1]; if (!corre) { corre = true; requestAnimationFrame(cuadro); } }
  $('#te').onclick = e => { const b = e.target.closest('button'); if (b) { te = +b.dataset.t; ini(); } }; $('#pi').onclick = e => { const b = e.target.closest('button'); if (b) { pi = +b.dataset.p; ini(); } };
  ini(); let ya = false; visto(cv, () => { if (!ya) { ya = true; ini(); } }); let aw = innerWidth; addEventListener('resize', () => { if (innerWidth !== aw) { aw = innerWidth; ini(); } });
})();

/* productos */
const PD = [['Jabón para manchas', 'Cúrcuma, polvo de manzanilla, polvo cojiko y aceite de rosa mosqueta.', 'jabon', 300], ['Crema de carbón activado', 'Con carbón activado, coco y vitamina E.', 'carbon'], ['Exfoliante de lavanda', 'Relajante y calmante, retira las impurezas.', 'lavanda'], ['Crema facial', 'Con aceite de caléndula, aloe vera y miel.', 'facial'], ['Crema para manchas', 'Con vitamina E, aceite de coco y cúrcuma.', 'manchas'], ['Crema blanqueadora', 'Con colágeno, cítricos, polvo de arroz y alfa arbutina.', 'aclara'], ['Aceite corporal para masajes', 'Para masajes o después de la ducha.', 'aceite'], ['Jabón blanqueador', 'Para el rostro y el cuerpo.', 'petalos'], ['Shampoo y acondicionador', 'Shampoo hidratante y acondicionador de sellado final.', 'cabello']];
function tienda(o) {
  const L = o.lista, ca = L.map(() => 0), E = $(o.en); let ver = 'Todo', mayor = false;
  const pz = i => { const z = E.querySelector(`[data-z="${i}"]`); if (z) z.innerHTML = `<span>${L[i][3] ? rd(L[i][3]) : 'Consultar'}</span>` + (ca[i] ? `<div class="cn"><button data-q="-1" data-i="${i}" aria-label="Quitar uno">−</button><b>${ca[i]}</b><button data-q="1" data-i="${i}" aria-label="Agregar uno">+</button></div>` : `<button class="mas" data-q="1" data-i="${i}" aria-label="Agregar ${L[i][0]}">Agregar</button>`); };
  const ped = () => { const n = ca.reduce((a, b) => a + b, 0); $(o.nota).textContent = n ? `${n} ${n === 1 ? o.uno : o.uno + 's'} en tu pedido` : o.vacio; $(o.boton).href = wa(o.num, n ? (mayor ? o.pideM : o.pide) + '\n' + L.map((p, i) => ca[i] ? `${ca[i]} x ${p[0]}` : '').filter(Boolean).join('\n') + (mayor ? '\n¿Me confirma precio al por mayor y cantidad mínima?' : '\n¿Me confirma precio y entrega?') : mayor ? o.infoM : o.info); };
  const lista = () => { E.innerHTML = L.map((p, i) => ver === 'Todo' || p[4] === ver ? `<article class="pd"><img src="img/${o.pre}${p[2]}.webp" width="512" height="742" loading="lazy" alt="${p[0]}"><h3>${p[0]}</h3><p>${p[1]}</p><div class="pz" data-z="${i}"></div></article>` : '').join(''); L.forEach((_, i) => pz(i)); E.scrollLeft = 0; };
  E.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; ca[i] = Math.max(0, ca[i] + +b.dataset.q); pz(i); ped(); (E.querySelector(`[data-z="${i}"] [data-q="${b.dataset.q}"]`) || E.querySelector(`[data-z="${i}"] button`)).focus({ preventScroll: true }); });
  if (o.filtro) { const C = ['Todo', ...new Set(L.map(p => p[4]))], f = $(o.filtro), pf = () => f.innerHTML = C.map(c => `<button data-c="${c}" aria-pressed="${c === ver}">${c}</button>`).join(''); pf(); f.onclick = e => { const b = e.target.closest('button'); if (!b) return; ver = b.dataset.c; pf(); lista(); f.querySelector(`[data-c="${ver}"]`).focus({ preventScroll: true }); }; }
  if (o.venta) $(o.venta).onclick = e => { const b = e.target.closest('button'); if (!b) return; mayor = b.dataset.v === '1'; $$(o.venta + ' button').forEach(x => x.setAttribute('aria-pressed', x === b)); ped(); };
  lista(); ped();
}
tienda({ en: '#es', lista: PD, pre: 'p-', nota: '#pn', boton: '#wp', num: '8096035964', uno: 'producto', vacio: 'Agrega productos y mándalos en un solo mensaje.', pide: 'Hola Angela, quiero pedir estos productos AA:', info: 'Hola Angela, quiero información de sus productos AA.' });

/* linea de fondo */
(() => {
  const cv = $('#ln'), c = cv.getContext('2d'), v = visto(cv); let W, H; const med = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W; cv.height = H; }; med(); addEventListener('resize', med);
  function f(ms) { const t = ms / 1000; c.clearRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#e2bd62'); g.addColorStop(.55, '#ffa24a'); g.addColorStop(1, '#e8692c'); c.strokeStyle = g; for (let j = 0; j < 4; j++) { c.globalAlpha = .5 - j * .11; c.lineWidth = 2; c.beginPath(); for (let x = 0; x <= W; x += 3) { const s = x / W, q = Math.max(0, (s - .4) / .6), y = H * .3 + j * 10 + Math.sin(s * 4 + t * .6 + j * .3) * H * .12 * (1 - q * .7) + q * H * .1 * (Math.sin(s * 26 + t * .7 + j * .5) * .6 + Math.sin(s * 61 - t * .5) * .3); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
  if (quieto) return f(0); (function lp(ms) { requestAnimationFrame(lp); if (v() && !document.hidden) f(ms); })(0);
})();

/* artesania */
tienda({ en: '#e2', filtro: '#fl', pre: 'a-', nota: '#n2', boton: '#w2', num: '8496313554', uno: 'pieza', vacio: 'Agrega las piezas que te gusten y pídelas en un solo mensaje.', pide: 'Hola Angela, quiero pedir estas piezas de Artesanía Colonial RD:', info: 'Hola Angela, quiero información de las piezas de Artesanía Colonial RD.', venta: '#vt', pideM: 'Hola Angela, quiero comprar al por mayor estas piezas de Artesanía Colonial RD:', infoM: 'Hola Angela, quiero información para comprar al por mayor en Artesanía Colonial RD.', lista: [
  ['Portavelón dorado', 'Borde irregular y acabado dorado, para velón grueso.', 'dorado', 0, 'Portavelones'],
  ['Tarro rojo y dorado', 'Pliegues altos pintados en rojo con dorado.', 'rojo', 0, 'Tarros'],
  ['Cuadro de mariposa', 'Redondo, en tonos turquesa, con la mariposa en relieve.', 'mariposa', 0, 'Minicuadros'],
  ['Tarro con textura', 'Blanco, listo para tu planta.', 'piedras', 0, 'Tarros'],
  ['Minicuadro con florero', 'Pintado a mano, con florero dorado y flores.', 'violeta', 0, 'Minicuadros'],
  ['Tarro grande blanco', 'Para una planta grande en la entrada o el balcón.', 'planta', 0, 'Tarros'],
  ['Tarro de pliegues', 'Conserva la textura de la tela.', 'pliegues', 0, 'Tarros'],
  ['Tarro para flores', 'Abierto como un pañuelo, con bordes suaves.', 'flores', 0, 'Tarros'],
  ['Tarro rosado', 'Pequeño, para suculentas.', 'rosado', 0, 'Tarros']
] });
$('#wg').href = wa('8496313554', 'Hola Angela, quiero un regalo hecho a mano de Artesanía Colonial RD. ¿Me ayuda a escoger?');

/* vela que se enciende */
(() => {
  const v = $('#vl'), b = $('#vb'), en = visto(v); let on = false, f = 0;
  b.onclick = () => { on = !on; v.classList.toggle('si', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Apagar la vela' : 'Encender la vela'; if (quieto) v.style.setProperty('--f', on ? .7 : 0); };
  if (!quieto) (function lp(ms) { requestAnimationFrame(lp); if (!en() && f < .01) return; f += ((on ? 1 : 0) - f) * .05; v.style.setProperty('--f', (f * llama(ms)).toFixed(3)); })(0);
})();

/* color del tarro: cambia la pintura y deja las sombras de la foto */
(() => {
  const CO = [['Blanco', 0], ['Dorado', ['#2e1a04', '#8a5a14', '#d3a03c', '#ffeeb8']], ['Rojo y dorado', ['#260402', '#8f1510', '#b8281a', '#f0c76a']], ['Terracota', ['#43180b', '#a94c2a', '#d9835a', '#f8c9a8']], ['Rosado', ['#5b2f30', '#c98882', '#ecbcb3', '#fdebe5']], ['Turquesa', ['#07302f', '#1f827b', '#62bfb3', '#def6ee']], ['Negro', ['#050505', '#232020', '#4a4543', '#a39c95']]];
  const cv = $('#tr'), c = cv.getContext('2d', { willReadFrequently: true }), im = new Image(); let base, act, de, cual = 1, raf = 0;
  const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  let p5 = 90, p98 = 235; const tono = i => { const d = base.data, o = new Uint8ClampedArray(d), r = CO[i][1]; if (!r) return o; const R = r.map(hx), T = []; for (let k = 0; k < 256; k++) { const x = Math.pow(Math.max(0, Math.min(1, (k - p5) / (p98 - p5))), 1.25) * 3, a = Math.min(2, Math.floor(x)), u = x - a; T.push([0, 1, 2].map(q => R[a][q] + (R[a + 1][q] - R[a][q]) * u)); } for (let k = 0; k < d.length; k += 4) { const t = T[Math.round(d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11)]; o[k] = t[0]; o[k + 1] = t[1]; o[k + 2] = t[2]; } return o; };
  $('#cl').innerHTML = CO.map((x, i) => `<button data-c="${i}"><i style="background:${x[1] ? `linear-gradient(135deg,${x[1][3]},${x[1][1]} 55%,${x[1][0]})` : 'linear-gradient(135deg,#fff,#cfc9c4)'}"></i>${x[0]}</button>`).join('');
  function pon(i) {
    cual = i; $$('#cl button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); $('#wt').href = wa('8496313554', `Hola Angela, me gusta el tarro de pliegues en color ${CO[i][0].toLowerCase()}. ¿Me lo puede hacer así?`); if (!base) return;
    de = act || base.data; const a = tono(i), W = cv.width, H = cv.height, out = c.createImageData(W, H), t0 = performance.now(); act = a; cancelAnimationFrame(raf);
    (function f(ms) { const z = quieto ? 1 : Math.min(1, (ms - t0) / 800), b = H * (1.15 - z * 1.3); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 4, g = b + Math.sin(x * .035) * 14 + Math.sin(x * .11) * 5, u = Math.max(0, Math.min(1, (y - g) / 40)); for (let q = 0; q < 3; q++) out.data[k + q] = de[k + q] + (a[k + q] - de[k + q]) * u; out.data[k + 3] = a[k + 3]; } c.putImageData(out, 0, 0); if (z < 1) raf = requestAnimationFrame(f); })(t0);
  }
  $('#cl').onclick = e => { const b = e.target.closest('button'); if (b) pon(+b.dataset.c); };
  pon(1); im.onload = () => { c.drawImage(im, 0, 0, cv.width, cv.height); base = c.getImageData(0, 0, cv.width, cv.height); { const Q = [], d = base.data; for (let k = 0; k < d.length; k += 28) if (d[k + 3] > 240) Q.push(d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11); Q.sort((a, b) => a - b); p5 = Q[Math.floor(Q.length * .04)]; p98 = Q[Math.floor(Q.length * .985)]; } let ya = false; visto(cv, () => { if (!ya) { ya = true; pon(cual); } }); }; im.src = 'img/tarro.webp';
})();

/* canal digital */
$('#pg').innerHTML = [
  ['Entre Líneas', 'entre', 'PLPOBVDDy_SQgr2TOBAf7NcDdsZrcS8HCU'],
  ['FaránduShow', 'farandu', 'PLPOBVDDy_SQiYHXEXM33cx5LJb0qtjZP4'],
  ['Ley y Desorden', 'ley', 'PLPOBVDDy_SQgnbjEh8T90up_RoAY2hg74'],
  ['Cocinando con Angela', 'cocina', 'PLSAAwlwmXEp4'],
  ['Belleza y Salud', 'salud', 'PLSXRX2klCBE0']
].map(p => `<a href="https://www.youtube.com/playlist?list=${p[2]}" target="_blank" rel="noopener"><img src="img/g-${p[1]}.webp" width="318" height="318" loading="lazy" alt=""><b>${p[0]}</b></a>`).join('');
$('#wa').href = wa('8096035964', 'Hola Angela, quiero información para anunciar mi negocio en su canal digital.');
