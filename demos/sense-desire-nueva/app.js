/* Sense Desire, tienda: preparada por SDM Web Studio */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const rd = n => 'RD$' + n.toLocaleString('en-US'), wa = t => 'https://wa.me/18092181294?text=' + encodeURIComponent(t), val = id => $(id).value.trim();
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), sin = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const by = id => PR.find(p => p.id === id), jy = id => JOYAS.find(j => j.id === id), PQ = { Ella: 'Para ella', 'Él': 'Para él', Unisex: 'Unisex' }, MO = { D: 'Día', N: 'Noche', DN: 'Día y noche' };
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '', ir = id => $(id).scrollIntoView();
/* grupo de botones donde se elige uno */
const grupo = (s, L, i, f) => { const e = $(s), p = k => e.innerHTML = L.map((x, j) => `<button type="button" data-o="${j}" aria-pressed="${j === k}">${x}</button>`).join(''); p(i); e.onclick = v => { const b = v.target.closest('button'); if (b) { const j = +b.dataset.o; p(j); f(j); e.children[j]?.focus({ preventScroll: true }); } }; return p; };

/* temporada */
const hoy = new Date(), md = String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
const actual = () => Object.keys(TEMPORADAS).find(k => { const t = TEMPORADAS[k]; return t.de && (t.de <= t.a ? md >= t.de && md <= t.a : md >= t.de || md <= t.a); }) || 'base';
let tem = new URLSearchParams(location.search).get('t'); if (!TEMPORADA_ACTIVA) tem = 'base'; else if (!TEMPORADAS[tem]) tem = actual();
function temporada(k) { tem = k; const t = TEMPORADAS[k], g = String(t.g(hoy)); document.documentElement.style.setProperty('--te', t.c); $('#gn').innerHTML = g && [g.slice(0, Math.ceil(g.length / 2)), g.slice(Math.ceil(g.length / 2))].map(x => `<span>${x}</span>`).join(''); $('#gn').classList.toggle('dos', g.length === 2); $('#gn').classList.toggle('pal', /[a-z]/i.test(g)); $('#h1').textContent = SLOGAN; $('#hp').innerHTML = (t.h ? `<b>${t.h}.</b> ` : '') + t.p; $('#oh').textContent = t.o; }

/* pedido */
const pe = new Map(), mls = {}, kits = {}; let ent = 0, pag = 0, via = 0, emp = 0, geo = null;
const EN = [['Distrito Nacional', `Envío: ${rd(ENVIO[0])}. Gratis si tu pedido pasa de ${rd(GRATIS)}.`], ['Fuera del Distrito', `Envío: ${rd(ENVIO[1])}. Gratis si tu pedido pasa de ${rd(GRATIS)}.`], ['Lo busco en la tienda', 'Plaza Metropolitana, local 215. Lunes a sábado, de 9 AM a 6 PM.']];
const PAGO = [['Al recibir', 'Transferencia', 'Depósito'], ['Transferencia', 'Depósito'], ['En la tienda', 'Transferencia', 'Depósito']], VIA = ['Delivery', 'Vimenpaq', 'Caribe Tours', 'Parada de guaguas'];
const tam = (p, ml) => p.v.find(v => v[0] === +ml) || p.v[0], vale = v => v[3] && /Transf/.test(PAGO[ent][pag]) ? v[3] : v[2] || v[1];
const dat = k => { if (kits[k]) { const z = kits[k]; return { n: `Kit: ${by(z.p).n} + ${jy(z.j).n}`, s: z.d ? `"${z.d}"` : 'Sin dedicatoria', i: z.p, r: vale(by(z.p).v[0]) && jy(z.j).r ? vale(by(z.p).v[0]) + jy(z.j).r : 0, ml: !by(z.p).v[0][0] }; } const j = jy(k); if (j) return { n: j.n, s: 'Joyería', i: k, r: j.r }; const [id, ml] = k.split('@'), p = by(id), v = tam(p, ml); return { n: p.n + (v[0] ? `, ${v[0]} ml` : ''), s: p.m, i: id, r: vale(v), ml: !v[0] }; };
const bot = k => pe.get(k) ? `<span class="cn"><button type="button" data-k="${k}" data-q="-1" aria-label="Quitar uno">−</button><b>${pe.get(k)}</b><button type="button" data-k="${k}" data-q="1" aria-label="Agregar uno">+</button></span>` : `<button type="button" class="mas" data-k="${k}" data-q="1" aria-label="Agregar ${esc(dat(k).n)}">Agregar</button>`;
const pre = r => r ? rd(r) : 'Consultar', envio = s => ent < 2 && s > GRATIS ? 0 : ENVIO[ent];
function cuenta() { let s = 0, falta = false; for (const [k, c] of pe) { const r = dat(k).r; r ? s += r * c : falta = true; } const e = envio(s), g = emp ? REGALO : 0; return { s, falta, e, g, t: s + e + g }; }
function mensaje() {
  if (!pe.size) return 'Hola, Sense Desire. Quiero información de sus perfumes.'; const c = cuenta(), dom = ent < 2, h = [val('#h1a'), val('#h2a')].map(x => { if (!x) return ''; const [a, b] = x.split(':'); return `${a % 12 || 12}:${b} ${a < 12 ? 'AM' : 'PM'}`; });
  const L = [...pe].map(([k, n]) => { const d = dat(k); return `${n} x ${d.n}${d.ml && !kits[k] ? ` (${d.s})` : ''}${mls[k] ? `, ${mls[k]} ml` : ''}${d.r ? ', ' + rd(d.r) : ''}${kits[k]?.d ? `\n   Dedicatoria: ${kits[k].d}` : ''}`; }).join('\n');
  const D = [['Nombre', val('#nm')], ['Teléfono', val('#tf')], ['Entrega', EN[ent][0]], ['Ciudad', ent === 1 && val('#ci')], ['Enviar por', ent === 1 && VIA[via]], ['Sector', dom && val('#se')], ['Número de casa', dom && val('#ca')], ['Dirección', dom && val('#di')], ['Referencia', dom && val('#re')], ['Ubicación', dom && geo && `https://maps.google.com/?q=${geo}`], ['Hora para recibir', h[0] && h[1] ? `de ${h[0]} a ${h[1]}` : h[0] ? `desde ${h[0]}` : h[1] && `hasta ${h[1]}`], ['Empaque', emp ? `Regalo (${rd(REGALO)})` : 'Estándar'], ['Pago', PAGO[ent][pag]]].filter(x => x[1]).map(x => x.join(': ')).join('\n');
  return `Hola, Sense Desire. Quiero pedir:\n${L}\n\n${D}${dom ? `\nEnvío: ${c.e ? rd(c.e) + ' (por confirmar)' : 'gratis'}` : ''}\n${c.falta ? 'Total: por confirmar' : `Total: ${rd(c.t)}`}\n\n¿Me confirma el pedido?${esTr() ? ' Enseguida le envío el comprobante.' : ''}`;
}
const esTr = () => /Transf|Dep/.test(PAGO[ent][pag]);
function suma() {
  const c = cuenta(); $('#wa').href = wa(mensaje()); $('#cm').hidden = !esTr();
  $('#to').innerHTML = pe.size ? [['Subtotal', c.falta ? (c.s ? rd(c.s) + ' + por consultar' : 'Por consultar') : rd(c.s)], ...(ent < 2 ? [['Envío', c.e ? rd(c.e) : 'Gratis']] : []), ['Empaque', c.g ? rd(c.g) : 'RD$0'], ['Total', c.falta ? 'Por confirmar' : rd(c.t), 't']].map(x => `<div class="${x[2] || ''}"><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('') : '';
}
function pinta() {
  $$('[data-p]').forEach(e => e.innerHTML = bot(e.dataset.p)); const n = [...pe.values()].reduce((a, b) => a + b, 0); $('#nc').textContent = n; $('#ba').classList.toggle('on', n > 0); $('#wf').classList.toggle('sube', n > 0); $('#bt').textContent = n === 1 ? '1 artículo' : n + ' artículos';
  $('#dl').innerHTML = n ? [...pe.keys()].map(k => { const d = dat(k); return `<li>${mini(d.i)}<span><b>${esc(d.n)}</b><small>${esc(d.s)}${d.r ? ', ' + rd(d.r) : ''}</small></span>${bot(k)}${d.ml ? `<label>Cantidad de ml <input inputmode="numeric" maxlength="4" data-ml="${k}" value="${mls[k] || ''}" placeholder="Ej. 100"></label>` : ''}</li>`; }).join('') : '<li style="display:block">Todavía no has agregado nada.</li>'; suma();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k, q = (pe.get(k) || 0) + +b.dataset.q, z = b.closest('[data-p]'); q > 0 ? pe.set(k, q) : pe.delete(k); pinta(); if (z && z.isConnected) (z.querySelector(`[data-q="${b.dataset.q}"]`) || z.querySelector('button')).focus({ preventScroll: true }); });
$('#dl').oninput = e => { const k = e.target.dataset.ml; if (k) { e.target.value = e.target.value.replace(/\D/g, ''); mls[k] = e.target.value; suma(); } };
$('#ab').onclick = $('#bv').onclick = () => $('#dg').showModal(); $('#dx').onclick = () => $('#dg').close(); $('#fx2').onclick = () => $('#fd').close(); for (const d of ['#dg', '#fd']) $(d).addEventListener('click', e => { if (e.target === $(d)) $(d).close(); });
const mal = (id, v) => { $(id).classList.toggle('mal', v); $(id).setAttribute('aria-invalid', v); $(id + '-e').hidden = !v; };
for (const id of ['#nm', '#tf', '#ci', '#se', '#ca', '#di', '#re', '#h1a', '#h2a']) $(id).oninput = () => { if ($(id + '-e')) mal(id, false); suma(); };
const valida = (F, e) => { F.forEach(([i, v]) => mal(i, v)); const m = F.find(x => x[1]); if (m) { e.preventDefault(); $(m[0]).focus(); } return !m; };
$('#wa').onclick = e => { if (pe.size) valida([['#nm', !val('#nm')], ['#ci', ent === 1 && !val('#ci')], ['#se', ent < 2 && !val('#se') && !geo], ['#di', ent < 2 && !val('#di') && !geo]], e); };
function entrega(i) { ent = i; pag = 0; $('#ex').textContent = EN[i][1]; $('#dom').hidden = i === 2; $('#cz').hidden = i !== 1; grupo('#fp', PAGO[i], 0, j => { pag = j; suma(); }); suma(); }
grupo('#e2', EN.map(x => x[0]), 0, entrega); grupo('#vp', VIA, 0, i => { via = i; suma(); }); const pEmp = grupo('#em', ['Estándar, RD$0', `Para regalo, ${rd(REGALO)}`], 0, i => { emp = i; suma(); });
const sinGeo = t => { geo = null; $('#ue').textContent = t; $('#ub').hidden = false; suma(); };
$('#ub').onclick = () => {
  if (!navigator.geolocation) return sinGeo('Este navegador no da la ubicación. Escribe la dirección.'); $('#ue').textContent = 'Buscando tu ubicación…';
  navigator.geolocation.getCurrentPosition(p => { const c = p.coords; geo = c.latitude.toFixed(6) + ',' + c.longitude.toFixed(6); mal('#di', false); mal('#se', false); $('#ub').hidden = true; $('#ue').innerHTML = `${c.accuracy > 250 ? 'Ubicación aproximada. Revísala.' : 'Ubicación agregada.'}<a href="https://maps.google.com/?q=${geo}" target="_blank" rel="noopener">Ver en el mapa</a><button type="button" id="uq">Quitar</button>`; $('#uq').onclick = () => { sinGeo(''); $('#ub').focus(); }; suma(); }, e => sinGeo(e.code === 1 ? 'No diste permiso para la ubicación. Escribe la dirección.' : 'No se pudo leer tu ubicación. Escribe la dirección.'), { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
};

/* frasco con su caja detras */
const claro = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 140; };
const caja = p => `<i class="cx${claro(p.k) ? ' cl2' : ''}" style="--k:${p.k}"><em>${p.n}</em><u>${p.m}</u></i>`;
const par = (p, z) => { const l = z ? '' : ' loading="lazy"'; return `<span class="pr${p.im ? '' : ' so'}">${p.im === 'par' ? `<img class="pj" src="img/par-${p.id}.webp"${l} alt="${esc(p.n)} con su caja">` : caja(p) + (p.im ? `<img src="img/${p.id}.webp"${l} alt="${esc(p.n)}">` : '')}</span>`; };
const mini = id => { const p = by(id); return p ? `<span class="mn">${par(p, 1)}</span>` : `<img src="img/${id}.webp" alt="">`; };
/* precio con su tamaño: normal, oferta o por confirmar */
const costo = v => v[1] ? `${v[2] ? `<s>${rd(v[1])}</s> ` : ''}${rd(v[2] || v[1])}` : 'Por confirmar';
const venta = p => p.v.length > 1 ? `<div class="vs">${p.v.map(v => `<div class="pz"><span>${v[0]} ml<br>${costo(v)}</span><span data-p="${p.id}@${v[0]}"></span></div>`).join('')}</div>` : `<div class="pz"><span>${costo(p.v[0])}</span><span data-p="${p.id}"></span></div>`;
const det = p => `${p.v.length === 1 && p.v[0][0] ? p.v[0][0] + ' ml' : ''}${p.v[0][3] ? `. Por transferencia: ${rd(p.v[0][3])}` : ''}${p.nt ? '. ' + p.nt : ''}`.replace(/^\. /, '');
/* los datos salen al pasar el cursor; en el celular, al tocar */
const uso = p => PQ[p.q] + (p.d ? ', ' + { D: 'de día', N: 'de noche', DN: 'de día y de noche' }[p.d] : '');
const info = p => `<span class="inf"><b>${p.n}</b><em>${uso(p)}</em>${p.sa ? [['Salida', p.sa], ['Corazón', p.co], ['Fondo', p.fo]].map(x => `<span><strong>${x[0]}</strong>${cap(x[1])}</span>`).join('') + (p.f || p.a ? `<small>${[p.f, p.a].filter(Boolean).join(', ')}</small>` : '') : '<span>Pregúntanos por sus notas.</span>'}</span>`;
const vis3 = p => `<button class="im" data-v aria-label="Datos de ${esc(p.n)}">${par(p)}${info(p)}</button>`;
const tarj = p => `<article class="pd">${vis3(p)}<h3>${p.n}</h3><small>${[p.m, PQ[p.q] + (p.d ? ', ' + MO[p.d].toLowerCase() : ''), det(p)].filter(Boolean).join('. ')}</small>${venta(p)}</article>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-v]'), c = x => x.matches('.ci') ? 'toc' : 'on'; $$('[data-v]').forEach(x => x !== b && x.classList.remove(c(x))); if (b && !matchMedia('(hover:hover)').matches) b.classList.toggle(c(b)); });
$('#fal2').textContent = `Falta: fotos de ${PR.filter(p => !p.im).length} perfumes y las cajas de ${PR.filter(p => p.im === 'solo').length}. En esos la caja es un dibujo de muestra. Las demás cajas son las reales, del catálogo de la tienda.`;
$('#vg').innerHTML = VENDIDOS.map(i => tarj(by(i))).join('');
$('#og').innerHTML = OFERTAS.map(i => { const p = by(i); return `<article>${vis3(p)}<h3>${p.n}</h3><small>${p.m}. ${det(p)}</small>${venta(p)}</article>`; }).join('');
function ficha(id) {
  const p = by(id); $('#fc').innerHTML = `<div class="ff">${par(p, 1)}</div><div class="fi2"><h3 id="fn">${p.n}</h3><small>${[p.m, det(p)].filter(Boolean).join('. ')}</small><dl>${[['Categoría', p.t], ['Para', PQ[p.q].replace('Para ', '')], ['Momento', MO[p.d]], ['Familia', p.f], ['Salida', p.sa], ['Corazón', p.co], ['Fondo', p.fo]].filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd>${cap(x[1])}</dd></div>`).join('')}</dl><p>El precio varía según los ml del frasco.</p>${venta(p)}<button class="b bl" id="fk">Comparar este perfume</button></div>`; pinta();
  $('#fk').onclick = () => { $('#fd').close(); pon2(0, id); ir('#comparar'); }; if (!$('#fd').open) $('#fd').showModal();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) ficha(b.dataset.f); });

/* catalogo: categoria > para quien > dia o noche */
const T = ['', 'Árabe', 'Nicho', 'Diseñador'], Q = ['', 'Él', 'Ella', 'Unisex'], M = ['', 'D', 'N'], fl = { t: 0, q: 0, m: 0 }, ORDEN = ['par', 'solo', ''].flatMap(k => PR.filter(p => p.im === k)); let todo = false, abre = 0, sub = 0;
$('#k3c').innerHTML = CATEGORIAS.map(([t, n, id], i) => `<article class="kc" data-c="${i + 1}"><button class="kn" aria-expanded="false" aria-controls="km${i}">${n}</button><div class="ks"><button class="kf2" tabindex="-1" aria-hidden="true">${par(by(id))}</button><div class="km" id="km${i}">${[1, 2].map(q => `<div class="kq" data-q="${q}"><button aria-expanded="false">${PQ[Q[q]]}</button><div><button data-go="${q},1">Día</button><button data-go="${q},2">Noche</button></div></div>`).join('')}<div class="kq"><button data-go="3,0">Unisex</button></div></div></div></article>`).join('');
const marca = () => $$('.kc').forEach(k => { const c = +k.dataset.c, a = c === abre; k.classList.toggle('ab', a); k.querySelector('.kn').setAttribute('aria-expanded', a); k.querySelectorAll('.kq[data-q]').forEach(x => { const o = a && +x.dataset.q === sub; x.classList.toggle('ab', o); x.firstChild.setAttribute('aria-expanded', o); }); k.querySelectorAll('[data-go]').forEach(b => { const [q, m] = b.dataset.go.split(',').map(Number); b.setAttribute('aria-pressed', c === fl.t && q === fl.q && m === fl.m); }); });
$('#k3c').onclick = e => { const k = e.target.closest('.kc'), g = e.target.closest('[data-go]'), q = e.target.closest('.kq[data-q]>button'); if (!k) return; const c = +k.dataset.c;
  if (g) { const [a, b] = g.dataset.go.split(',').map(Number); if (a === 3) sub = 0; filtra({ t: c, q: a, m: b }); ver(); } else if (q) { const n = +q.parentNode.dataset.q; sub = sub === n ? 0 : n; filtra({ t: c, q: sub, m: 0 }); } else if (e.target.closest('.kn,.kf2')) { if (abre === c) { abre = 0; marca(); } else { sub = 0; filtra({ t: c, q: 0, m: 0 }); } } };
const ver = () => { const y = $('#res').getBoundingClientRect().top; if (y > innerHeight * .6 || y < 90) $('#res').scrollIntoView(); };
function filtra(o) { Object.assign(fl, o); abre = fl.t; if (fl.q === 1 || fl.q === 2) sub = fl.q; todo = false; $('#bu').value = ''; lista(); marca(); }
function lista() {
  const q = sin(val('#bu')), F = q ? {} : fl, L = ORDEN.filter(p => (!F.t || p.t === T[F.t]) && (!F.q || p.q === Q[F.q]) && (!F.m || p.d.includes(M[F.m])) && (!q || sin(`${p.n} ${p.m} ${p.t} ${p.f} ${p.no}`).includes(q))), V = todo ? L : L.slice(0, F.t || q ? 12 : 4);
  $('#rt').textContent = q ? 'Resultados' : F.t ? [CATEGORIAS[F.t - 1][1], F.q && PQ[Q[F.q]].toLowerCase(), F.m && ['', 'de día', 'de noche'][F.m]].filter(Boolean).join(', ') : 'Todos los perfumes';
  $('#ct').textContent = L.length === 1 ? '1 perfume' : L.length + ' perfumes'; $('#vm').hidden = V.length === L.length; $('#vm').textContent = `Ver los ${L.length} perfumes`;
  $('#gr').innerHTML = V.map(tarj).join('') || `<p class="no">Todavía no hay perfumes aquí. <a href="${wa(`Hola, Sense Desire. Busco un perfume: ${q ? val('#bu') : $('#rt').textContent}.`)}" target="_blank" rel="noopener">Pregúntanos por WhatsApp</a> si lo conseguimos.</p>`; pinta();
}
$('#bu').oninput = lista; $('#vm').onclick = () => { todo = true; lista(); };

/* menus */
$('#m1').innerHTML = T.slice(1).map((t, i) => `<div><h3><button data-t="${i + 1}" data-u="0" data-m="0">${['Árabes', 'Nicho', 'Diseñador'][i]}</button></h3><ul>${Q.slice(1).map((q, j) => `<li><button data-t="${i + 1}" data-u="${j + 1}" data-m="0">${PQ[q]}</button><button data-t="${i + 1}" data-u="${j + 1}" data-m="1">Día</button><button data-t="${i + 1}" data-u="${j + 1}" data-m="2">Noche</button></li>`).join('')}</ul></div>`).join('');
$('#m2').innerHTML = Object.entries(JCAT).map(([q, L]) => `<div><h3>${PQ[q]}</h3><ul class="${L.length > 4 ? 'dos' : ''}">${L.map(c => `<li><button data-jq="${q}" data-jc="${c}">${c}</button></li>`).join('')}</ul></div>`).join('') + `<div><h3>Materiales</h3><p>${MATERIAL.join(' y ').toLowerCase().replace('b', 'B')}.</p></div>`;
const cierra = x => $$('.sm').forEach(s => { if (s !== x) { s.classList.remove('ab'); s.firstChild.setAttribute('aria-expanded', false); } }), cNav = () => { cierra(); $('#nav').classList.remove('ab'); $('#men').setAttribute('aria-expanded', false); document.body.style.overflow = ''; };
$$('.sm>button').forEach(b => b.onclick = () => { const s = b.parentNode; cierra(s); b.setAttribute('aria-expanded', s.classList.toggle('ab')); });
$('#men').onclick = () => { const a = $('#nav').classList.toggle('ab'); $('#men').setAttribute('aria-expanded', a); document.body.style.overflow = a ? 'hidden' : ''; if (a) $('#nav').scrollIntoView({ behavior: 'instant' }); };
document.addEventListener('click', e => { if (!e.target.closest('#nav')) cierra(); }); document.addEventListener('keydown', e => { if (e.key === 'Escape') cNav(); });
$('#ln').addEventListener('click', e => { const b = e.target.closest('[data-t],[data-jc],a'); if (!b) return; cNav(); if (b.dataset.t) { sub = 0; filtra({ t: +b.dataset.t, q: +b.dataset.u, m: +b.dataset.m }); ir(+b.dataset.u ? '#res' : '#perfumes'); } else if (b.dataset.jc) { jq = b.dataset.jq; jc = JCAT[jq].indexOf(b.dataset.jc) + 1; joyas(); ir('#joyeria'); } });

/* comparador: usa todos los perfumes de la tienda; cada uno entra por su lado */
const opc = L => L.map(p => `<option value="${p.id}">${p.n}</option>`).join(''), opG = T.slice(1).map((t, i) => `<optgroup label="${CATEGORIAS[i][1]}">${opc(ORDEN.filter(p => p.t === t))}</optgroup>`).join('');
$('#c1').innerHTML = $('#c2').innerHTML = opG; const cp = ['royalbleu', '9pmafnan']; $('#c1').value = cp[0]; $('#c2').value = cp[1];
let vis = false; const entra = s => { const e = $(s); e.classList.remove('on'); if (vis) { e.offsetWidth; requestAnimationFrame(() => e.classList.add('on')); } };
function pon2(i, id) { if (cp[1 - i] === id) cp[1 - i] = cp[i]; cp[i] = id; $('#c1').value = cp[0]; $('#c2').value = cp[1]; compara(); }
function compara() {
  const a = by(cp[0]), b = by(cp[1]), PC = 'Por confirmar', com = a.no.filter(x => b.no.includes(x)), va = vale(a.v[0]), vb = vale(b.v[0]), mn = va && vb && va !== vb ? (va < vb ? a : b) : 0;
  const nt = p => p.no.length ? [...com, ...p.no.filter(x => !com.includes(x))].slice(0, 7).map(x => com.includes(x) ? `<b>${x}</b>` : x).join(', ') : 'Por confirmar', f = (t, x, y) => `<div><dd>${x}</dd><dt>${t}</dt><dd>${y}</dd></div>`;
  [[a, 1], [b, 2]].forEach(([p, n]) => { const e = $('#i' + n); if (e.dataset.id !== p.id) { e.innerHTML = `<span class="cw">${par(p, 1)}</span>${info(p)}`; e.dataset.id = p.id; entra('#i' + n); } $('#b' + n).innerHTML = `<small>${[p.m, p.t].filter(Boolean).join(', ')}</small><strong>${costo(p.v[0])}</strong>${mn === p ? `<i>${rd(Math.abs(va - vb))} menos</i>` : ''}<span data-p="${p.v.length > 1 ? p.id + '@' + p.v[0][0] : p.id}"></span>`; });
  $('#cd').innerHTML = f('Tamaño', a.v[0][0] ? a.v[0][0] + ' ml' : PC, b.v[0][0] ? b.v[0][0] + ' ml' : PC) + f('Para', cap(PQ[a.q].replace('Para ', '')), cap(PQ[b.q].replace('Para ', ''))) + f('Momento', MO[a.d] || PC, MO[b.d] || PC) + f('Notas', nt(a), nt(b));
  $('#cu').textContent = com.length ? `Comparten ${com.length === 1 ? 'una nota' : com.length + ' notas'}: ${com.join(', ')}.` : a.no.length && b.no.length ? 'No comparten notas.' : ''; pinta();
}
$('#c1').onchange = e => pon2(0, e.target.value); $('#c2').onchange = e => pon2(1, e.target.value); new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { vis = true; entra('#i1'); entra('#i2'); o.disconnect(); } }, { threshold: .25 }).observe($('.cg'));

/* joyeria */
let jq = 'Ella', jc = 0;
function joyas() {
  grupo('#j1', ['Para ella', 'Para él'], jq === 'Ella' ? 0 : 1, i => { jq = i ? 'Él' : 'Ella'; jc = 0; joyas(); }); const C = JCAT[jq]; grupo('#j2', ['Todo', ...C], jc, i => { jc = i; piezas(); }); piezas();
}
function piezas() { const c = jc && JCAT[jq][jc - 1], L = JOYAS.filter(j => j.q === jq && (!c || j.c === c)), q = PQ[jq].toLowerCase();
  $('#jg').innerHTML = L.map(j => `<article><img src="img/${j.id}.webp" loading="lazy" alt="${j.n}"><div class="pz"><h3>${j.n}</h3><span data-p="${j.id}"></span></div><small>${pre(j.r)}${j.mt ? ', ' + j.mt.toLowerCase() : ''}</small></article>`).join('') || `<div class="vac"><div><h3>${c || 'Joyería'} ${q}</h3><p>Pídenos fotos de las piezas disponibles, en baño de oro o acero níquel.</p></div><a class="b bn" target="_blank" rel="noopener" href="${wa(`Hola, Sense Desire. ¿Me envía fotos y precios de ${(c || 'joyería').toLowerCase()} ${q}?`)}">Pedir fotos por WhatsApp</a></div>`; pinta(); }

/* kit de regalo */
$('#k1').innerHTML = opc(ORDEN); $('#k2').innerHTML = JOYAS.map(j => `<option value="${j.id}">${j.n}</option>`).join('');
const kit = () => $('#kv').innerHTML = `<span class="pf">${par(by($('#k1').value), 1)}</span><img class="jo" src="img/${$('#k2').value}.webp" alt=""><p>${esc(val('#k3')) || 'Tu dedicatoria'}</p>`; $('#k1').onchange = $('#k2').onchange = $('#k3').oninput = kit;
$('#ka').onclick = () => { const k = 'kit' + Date.now(); kits[k] = { p: $('#k1').value, j: $('#k2').value, d: val('#k3') }; pe.set(k, 1); emp = 1; pEmp(1); pinta(); $('#dg').showModal(); };

/* opiniones, al por mayor y redes */
let ven = 0; grupo('#vs', ['Sí, tengo un negocio', 'No, quiero empezar'], 0, i => { ven = i; mal('#v3', false); }); for (const i of ['#v1', '#v2', '#v3']) $(i).oninput = () => mal(i, false);
$('#fm').onsubmit = e => { e.preventDefault(); if (!valida([['#v1', !val('#v1')], ['#v2', val('#v2').replace(/\D/g, '').length < 10], ['#v3', !ven && !val('#v3')]], e)) return; window.open(wa('Hola, Sense Desire. Quiero comprar al por mayor.\n\n' + [['Nombre', val('#v1')], ['Contacto', val('#v2')], ['¿Ya vende?', ven ? 'No, quiere empezar' : 'Sí, tiene negocio'], ['Comercio', val('#v3')], ['Redes', val('#v4')], ['Observación', val('#v5')]].filter(x => x[1]).map(x => x.join(': ')).join('\n')), '_blank', 'noopener'); };
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, WI = sv('<path d="M3.5 20.500l1.300-4.200A8.600 8.600 0 1 1 8 19.400z"/><path d="M8.800 8.200c-.6 2.800 3.800 7.400 6.900 7 .9-.2 1.400-1.100 1.300-1.700l-2-1-1 1.100c-1.300-.5-2.400-1.600-3-2.900l1-1-.9-2.100c-.8-.2-2 .1-2.300.6z" fill="currentColor" stroke="none"/>');
$('#rd').innerHTML = [['https://www.instagram.com/senseydesire/', 'Instagram', '@senseydesire', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none"/>'], ['https://www.tiktok.com/@senseydesiree', 'TikTok', '@senseydesiree', '<path d="M14 3v12.500a4 4 0 1 1-4-4M14 3c.3 3 2.200 5 5 5.200"/>'], ['https://www.facebook.com/SENSEYDESIRE', 'Facebook', 'Sensey Desire', '<path d="M14 9h3V5h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9.500A.5.5 0 0 1 14 9z"/>'], [wa('Hola, Sense Desire. Quiero información.'), 'WhatsApp', '809-218-1294', '']].map(x => `<a href="${x[0]}" target="_blank" rel="noopener">${x[3] ? sv(x[3]) : WI}<span>${x[1]}<small>${x[2]}</small></span></a>`).join('');

/* whatsapp flotante: el mensaje cambia segun lo que la persona esta viendo */
(() => {
  let z = 'top', n = 0, cerrado = 0, tm; $('#wb').innerHTML = WI; const AS = { ofertas: 'las ofertas', vendidos: 'los más vendidos', perfumes: 'los perfumes', comparar: 'dos perfumes que estoy comparando', joyeria: 'la joyería', kits: 'los kits de regalo', mayor: 'las ventas al por mayor', tienda: 'la tienda' };
  const enl = () => $('#wb').href = $('#nt').href = wa(`Hola, Sense Desire. ¿Me asesora sobre ${AS[z] || 'sus perfumes'}?`); enl();
  const di = () => { clearTimeout(tm); tm = setTimeout(di, 16000); if (cerrado > 1 || document.hidden || document.querySelector('dialog[open]')) return; const L = MENSAJES[z]; $('#nt').textContent = L[n++ % L.length]; enl(); $('#nb').hidden = true; void $('#nb').offsetWidth; $('#nb').hidden = false; setTimeout(() => $('#nb').hidden = true, 8000); };
  $('#nx').onclick = () => { cerrado++; $('#nb').hidden = true; }; tm = setTimeout(di, 4000);
  const o = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting && e.target.dataset.z !== z) { z = e.target.dataset.z; n = 0; enl(); clearTimeout(tm); tm = setTimeout(di, 2500); } }), { rootMargin: '-45% 0px -45%' }); $$('[data-z]').forEach(e => o.observe(e));
})();

/* portada: los perfumes cambian solos y el fondo sigue la temporada */
(() => {
  const fr = $('#fr'); let i = 0, parado = quieto, enc = false; fr.innerHTML = PORTADA.map(p => `<div>${par(by(p), 1)}<div class="hi">${info(by(p))}</div></div>`).join('');
  const pon = j => { [...fr.children].forEach((e, k) => { e.classList.toggle('ido', k === i && k !== j); e.classList.toggle('on', k === j); e.setAttribute('aria-hidden', k !== j); }); i = j; $('#pn').textContent = 'Ver ' + by(PORTADA[j]).n; $('#pn').dataset.f = PORTADA[j]; $('#pu').innerHTML = PORTADA.map((p, k) => `<button data-o="${k}" aria-pressed="${k === j}" aria-label="${esc(by(p).n)}"></button>`).join(''); };
  pon(0); let t; const sig = () => { clearInterval(t); t = setInterval(() => { if (!parado && !enc && !document.hidden) pon((i + 1) % PORTADA.length); }, 4500); }; sig();
  $('#pu').onclick = e => { const b = e.target.closest('button'); if (b) { const k = +b.dataset.o; pon(k); sig(); $('#pu').children[k].focus(); } }; const bp = () => { $('#ps').textContent = parado ? 'Mover' : 'Pausar'; $('#ps').setAttribute('aria-pressed', parado); }; $('#ps').onclick = () => { parado = !parado; bp(); }; bp(); fr.onmouseenter = () => enc = true; fr.onmouseleave = () => enc = false;
  const cv = $('#fx'), c = cv.getContext('2d'); let W, H, P = [], v = true, ult = 0; const med = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; }; med(); addEventListener('resize', med); new IntersectionObserver(x => v = x[0].isIntersecting).observe(cv);
  const OR = ['#C6A15B', '#967442', '#e3c98f', '#ffffff'], al = (a, b) => a + Math.random() * (b - a);
  function paso(ms) {
    c.clearRect(0, 0, W, H); const fx = TEMPORADAS[tem].fx;
    if (fx === 'chispa' && tem === 'anio') { if (ms - ult > 1900) { ult = ms; const x = al(W * .42, W * .97), y = W < 760 ? al(H * .48, H * .7) : al(H * .1, H * .5), n = 70; for (let k = 0; k < n; k++) { const a = k / n * 6.283, s = al(.6, 3.6); P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .022, f: .986, l: 1, d: al(.007, .014), r: al(1, 2.4), c: OR[k % 4], t: 'c' }); } } }
    else if (ms - ult > (fx === 'chispa' ? 260 : 150) && P.length < 90) { ult = ms; P.push({ x: al(0, W), y: -12, vx: al(-.3, .3), vy: al(.5, 1.3), g: 0, f: 1, l: 1, d: .0015, r: fx === 'petalo' ? al(6, 11) : al(1.500, 3.600), c: fx === 'petalo' ? ['#d99a94', '#c9787a', '#ecc4bd'][k3++ % 3] : OR[k3++ % 4], t: fx, a: al(0, 6) }); }
    P = P.filter(p => p.l > 0 && p.y < H + 20); for (const p of P) { p.vx *= p.f; p.vy = p.vy * p.f + p.g; p.x += p.vx + (p.a !== undefined ? Math.sin(ms / 900 + p.a) * .5 : 0); p.y += p.vy; p.l -= p.d; c.globalAlpha = Math.min(1, p.l * 1.5); c.fillStyle = p.c; c.beginPath(); p.t === 'petalo' ? c.ellipse(p.x, p.y, p.r, p.r * .55, ms / 1400 + p.a, 0, 6.283) : c.arc(p.x, p.y, p.r, 0, 6.283); c.fill(); } c.globalAlpha = 1;
  }
  hilos(() => v && !parado);
  let k3 = 0; if (!quieto && TEMPORADAS[tem].fx) (function lp(ms) { requestAnimationFrame(lp); if (v && !parado) paso(ms); })(0); 
})();
temporada(tem); entrega(0); joyas(); kit(); lista(); compara();

/* portada: cintas de hilos dorados, dibujadas a la resolucion real de la pantalla para que salgan nitidas. Solo arriba */
function hilos(activa) {
  const cv = $('#mv'), c = cv.getContext('2d'); let W, H, D, G; const S = Math.sin;
  /* cinta: y inicial, y final, ancho, giro, velocidad, hilos, opacidad */
  const CI = [[.20, .46, .30, 1.5, .10, 50, .8], [.98, .60, .24, 1.9, -.075, 38, .68]];
  const pinta2 = t => {
    c.clearRect(0, 0, W, H); const n = W < 760 ? 30 : 64;
    CI.forEach(([y0, y1, an, gi, ve, N, op], q) => {
      const T0 = t * ve * 6.283, br = (t * .035 + q * .5) % 1.5 - .25, g = c.createLinearGradient(0, 0, W, 0); N = W < 760 ? Math.round(N * .62) : N;
      const st = (x, k) => g.addColorStop(Math.max(0, Math.min(1, x)), k); st(0, 'rgba(150,116,66,.25)'); if (br > .16 && br < .84) { st(br - .15, 'rgba(160,120,60,.8)'); st(br, 'rgba(226,186,104,1)'); st(br + .15, 'rgba(160,120,60,.8)'); } else st(.5, 'rgba(160,120,60,.8)'); st(1, 'rgba(198,161,91,.55)');
      c.strokeStyle = g; for (let i = 0; i < N; i++) {
        const w = i / (N - 1) - .5; c.globalAlpha = op * (.35 + .65 * (1 - Math.abs(w) * 2)); c.lineWidth = i % 9 === 4 ? 1.35 : .75; c.beginPath();
        for (let k = 0; k <= n; k++) { const x = k / n, e = y0 + (y1 - y0) * x + .085 * S(x * 4.2 + T0 + q * 2) + .03 * S(x * 8.5 - T0 * 1.4), tw = S(x * 3.14159 * gi + T0 * .8 + q) * .5 + .18 * S(x * 7 + T0), y = (e + w * an * tw + .018 * S(x * 11 + w * 5 + T0)) * H; k ? c.lineTo(x * W, y) : c.moveTo(0, y); }
        c.stroke();
      }
    }); c.globalAlpha = 1;
  };
  let tt = 8, ant = 0; const med = () => { D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * D); cv.height = Math.round(H * D); c.setTransform(D, 0, 0, D, 0, 0); pinta2(tt); }; med(); addEventListener('resize', med); cv.classList.add('on');
  if (!quieto) (function lp(ms) { requestAnimationFrame(lp); const d = ms - ant; if (d < 15) return; ant = ms; if (!activa() || document.hidden) return; tt += Math.min(d, 60) / 1000; pinta2(tt); })(0);
}
