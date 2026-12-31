/* Perfume con profundidad: una foto y su mapa de grises (blanco = cerca), sin modelo 3D */
window.relieve = cv => {
  const g = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!g) return null;
  const VS = 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}', FS = `precision highp float;varying vec2 u;uniform sampler2D ph,dp;uniform vec2 o,lz;uniform float br;
  const int N=26;const float F=.42;
  float D(vec2 q){return texture2D(dp,clamp(q,.002,.998)).r;}
  void main(){
    vec2 q=u,an=u;float a=1.,pd=0.,h=0.;
    for(int i=0;i<N;i++){float l=1.-float(i)/float(N-1);q=u-o*(l-F);float d=D(q);h=l;if(d>=l){float w=d-l,k=i==0?0.:w/(w+max(a-pd,1e-4)+1e-5);q=mix(q,an,clamp(k,0.,1.));break;}a=l;pd=d;an=q;}
    vec4 c=texture2D(ph,clamp(q,.002,.998));
    vec2 e=vec2(.006,.0035);vec3 n=normalize(vec3((D(q-vec2(e.x,0.))-D(q+vec2(e.x,0.)))*1.5,(D(q-vec2(0.,e.y))-D(q+vec2(0.,e.y)))*1.5,1.));
    vec3 L=normalize(vec3(lz*1.1+vec2(-.35,-.55),.85));float df=dot(n,L),sp=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),26.);
    float bd=u.x+u.y*.32-.58-lz.x*.55,sh=exp(-bd*bd/.0042)*.20+exp(-(bd-.11)*(bd-.11)/.0007)*.13;
    vec3 col=c.rgb*(.52+.62*df)+c.a*(sp*vec3(1.,.93,.82)*.38+sh*br*vec3(1.,.95,.88));
    float s=texture2D(dp,clamp(u-vec2(.075,.052)+lz*vec2(.045,.03),0.,1.)).g*.62;
    gl_FragColor=vec4(col,1.)*vec4(1.,1.,1.,c.a)+vec4(0.,0.,0.,s*(1.-c.a));}`;
  const sh = (t, x) => { const s = g.createShader(t); g.shaderSource(s, x); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s)); return s; }, p = g.createProgram();
  g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['ph', 'dp', 'o', 'lz', 'br']) U[n] = g.getUniformLocation(p, n); g.uniform1i(U.ph, 0); g.uniform1i(U.dp, 1);
  const img = s => new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = x; i.src = s; }), T = {};
  const tex = (i, pm) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pm); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return t; };
  return {
    carga: async n => { if (!T[n]) { const [a, b] = await Promise.all([img(`img/3d-${n}.webp`), img(`img/3d-${n}-p.webp`)]); T[n] = [tex(a, true), tex(b, false)]; } return n; }, lista: n => !!T[n],
    tam(w, h, d) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); g.viewport(0, 0, cv.width, cv.height); },
    dibuja(n, ox, oy, lx, ly, br) { g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, T[n][0]); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, T[n][1]); g.uniform2f(U.o, ox, oy); g.uniform2f(U.lz, lx, ly); g.uniform1f(U.br, br); g.drawArrays(g.TRIANGLES, 0, 3); }
  };
};
