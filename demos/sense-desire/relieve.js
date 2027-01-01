/* Perfume con profundidad: una foto y su mapa de grises (blanco = cerca), sin modelo 3D */
window.relieve = cv => {
  const g = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!g) return null;
  const VS = 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}', FS = `precision highp float;varying vec2 u;uniform sampler2D ph,dp;uniform vec2 o,lz;uniform float br,as;
  const int N=26;const float F=.42;
  float D(vec2 q){return texture2D(dp,clamp(q,.002,.998)).r;}
  void main(){
    vec2 q=u,an=u;float a=1.,pd=0.,h=0.;
    for(int i=0;i<N;i++){float l=1.-float(i)/float(N-1);q=u-o*(l-F);float d=D(q);h=l;if(d>=l){float w=d-l,k=i==0?0.:w/(w+max(a-pd,1e-4)+1e-5);q=mix(q,an,clamp(k,0.,1.));break;}a=l;pd=d;an=q;}
    vec4 c=texture2D(ph,clamp(q,.002,.998));
    vec2 e=vec2(.006,.006*as);vec3 n=normalize(vec3((D(q-vec2(e.x,0.))-D(q+vec2(e.x,0.)))*1.5,(D(q-vec2(0.,e.y))-D(q+vec2(0.,e.y)))*1.5,1.));
    vec3 L=normalize(vec3(lz*1.1+vec2(-.35,-.55),.85));float df=dot(n,L),sp=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),26.)*smoothstep(.06,.42,length(n.xy));
    float bd=u.x+u.y*.32-.58-lz.x*.55,sh=exp(-bd*bd/.0042)*.20+exp(-(bd-.11)*(bd-.11)/.0007)*.13;
    vec3 ad=sp*vec3(1.,.93,.82)*.34+sh*br*vec3(1.,.95,.88),col=c.rgb*min(.60+.52*df,1.06);col+=ad*max(c.a-col,0.);
    float s=texture2D(dp,clamp(u-vec2(.075,.09*as)+lz*vec2(.045,.052*as),0.,1.)).g*.40;
    gl_FragColor=vec4(col,1.)*vec4(1.,1.,1.,c.a)+vec4(vec3(.27,.19,.08)*s,s)*(1.-c.a);}`;
  const sh = (t, x) => { const s = g.createShader(t); g.shaderSource(s, x); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s)); return s; }, p = g.createProgram();
  g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['ph', 'dp', 'o', 'lz', 'br', 'as']) U[n] = g.getUniformLocation(p, n); g.uniform1i(U.ph, 0); g.uniform1i(U.dp, 1);
  const img = s => new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = x; i.src = s; }), T = {};
  const tex = (i, pm) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return t; };
  return {
    carga: async n => { if (!T[n]) { const [a, b] = await Promise.all([img(`${BASE}img/3d-${n}.webp`), img(`${BASE}img/3d-${n}-p.webp`)]); T[n] = [tex(a, true), tex(b, false), a.naturalWidth, a.naturalHeight]; } return n; }, med: n => [T[n][2], T[n][3]], lista: n => !!T[n],
    tam(w, h, d) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); g.viewport(0, 0, cv.width, cv.height); },
    dibuja(n, ox, oy, lx, ly, br) { g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, T[n][0]); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, T[n][1]); g.uniform2f(U.o, ox, oy); g.uniform2f(U.lz, lx, ly); g.uniform1f(U.br, br); g.uniform1f(U.as, T[n][2] / T[n][3]); g.drawArrays(g.TRIANGLES, 0, 3); }
  };
};

/* un solo lienzo que se muda al perfume activo: el que señala el cursor o, en el celular, el del centro */
window.vivo = (cont, op = {}) => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return null; const cv = document.createElement('canvas'); let R; try { R = relieve(cv); } catch (e) {} if (!R) return null;
  cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;pointer-events:none;will-change:transform;z-index:1'; const raton = matchMedia('(hover:hover)').matches; let im = null, id = '', w = 0, h = 0, px = 0, py = 0, tx = 0, ty = 0, sale = false, man = -9e9, pide = 0, t0 = 0;
  const quita = () => { if (im) im.style.visibility = ''; cv.remove(); im = null; id = ''; };
  const mide = () => { const n = im.naturalWidth / im.naturalHeight, W = im.offsetWidth, H = im.offsetHeight, wr = Math.min(W, H * n), [a, b] = R.med('c-' + id), k = wr / (a - 140), w2 = a * k, h2 = b * k, hr = wr / n, abajo = getComputedStyle(im).objectPosition.includes('100%'), base = abajo ? H - hr : (H - hr) / 2; cv.style.left = im.offsetLeft + W / 2 - w2 / 2 + 'px'; cv.style.top = im.offsetTop + base + hr / 2 - h2 / 2 + 'px'; cv.style.transformOrigin = abajo ? `50% ${100 * (1 - 70 / b)}%` : '50% 50%'; cv.style.width = w2 + 'px'; cv.style.height = h2 + 'px'; if (Math.abs(w2 - w) > .5 || Math.abs(h2 - h) > .5) { w = w2; h = h2; R.tam(w, h, Math.min(2, Math.max(1.25, devicePixelRatio || 1))); } };
  async function pon(i) { if (!i || i === im) { sale = false; return; } const q = ++pide, n = i.dataset.d3; try { await R.carga('c-' + n); if (!i.complete) await i.decode(); } catch (e) { return; } if (q !== pide || !i.isConnected) return; quita(); im = i; id = n; sale = false; px = py = 0; t0 = performance.now(); w = h = 0; mide(); i.parentElement.append(cv); dib(performance.now()); im.style.visibility = 'hidden'; }
  function dib(ms) {
    if (!im) return; if (!im.isConnected) { cv.remove(); im = null; return; } if (sale) { tx = ty = 0; } else if (!raton || op.solo ? ms - man > 1600 : false) { const u = Math.min(1, (ms - t0) / 900); tx = Math.sin((ms - t0) / 1100) * .9 * u; ty = Math.sin((ms - t0) / 1700) * .55 * u; }
    px += (tx - px) * .1; py += (ty - py) * .1; if (sale && Math.abs(px) + Math.abs(py) < .012) return quita(); const ry = px * .46, rx = -py * .26; cv.style.transform = `perspective(${h * 2.2}px) rotateX(${rx}rad) rotateY(${ry}rad)`; R.dibuja('c-' + id, Math.sin(ry) * .24, -Math.sin(rx) * .24 * w / h, px, py, .9);
  }
  (function lp(ms) { requestAnimationFrame(lp); if (im && !document.hidden) { const b = cv.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) dib(ms); } })(0); addEventListener('resize', () => im && im.isConnected && mide());
  const lee = (e, z) => { const r = z.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width * .5))); ty = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (r.height * .5))); man = performance.now(); };
  if (op.solo) cont.addEventListener('pointermove', e => lee(e, cont));
  else if (raton) { const z = e => e.target.closest && e.target.closest('.im'); cont.addEventListener('pointerover', e => { const c = z(e); if (c) pon(c.querySelector('[data-d3]')); }); cont.addEventListener('pointermove', e => { const c = z(e); if (c && im && c.contains(im)) lee(e, c); }); cont.addEventListener('pointerout', e => { const c = z(e); if (c && !c.contains(e.relatedTarget)) { pide++; sale = true; } }); }
  else { let tk = 0; const mira = () => { tk = 0; let best = null, d = 1e9; const y = innerHeight * .46; cont.querySelectorAll('[data-d3]').forEach(i => { const r = i.parentElement.getBoundingClientRect(); if (r.bottom < 60 || r.top > innerHeight) return; const izq = r.left + r.width / 2 < innerWidth / 2, m = Math.abs(r.top + r.height * (izq ? .32 : .68) - y); if (m < d) { d = m; best = i; } }); if (best) pon(best); }; const av = () => { if (!tk) tk = setTimeout(mira, 160); }; addEventListener('scroll', av, { passive: true }); new MutationObserver(av).observe(cont, { childList: true }); av(); }
  return { pon, quita };
};
