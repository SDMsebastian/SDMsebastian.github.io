// Fotos con profundidad: cada píxel se mueve según su mapa de grises (blanco = cerca). Sin modelos 3D.
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const BUSCA=`
vec2 esp(vec2 u){u=abs(u);return clamp(u,.001,.999);}
vec2 busca(vec2 u,vec2 o){vec2 q=u;float a=1.,pd=0.;vec2 ant=u;for(int i=0;i<N;i++){float l=1.-float(i)/float(N-1);q=u-o*(l-F);float d=texture2D(dp,esp(q)).r;if(d>=l){float h=(d-l),k=h/(h+max(a-pd,1e-4)+1e-5);return mix(q,ant,clamp(k,0.,1.)*step(.001,float(i)));}a=l;pd=d;ant=q;}return q;}`;
function prog(g,fs){const s=(t,x)=>{const o=g.createShader(t);g.shaderSource(o,x);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,s(g.VERTEX_SHADER,VS));g.attachShader(p,s(g.FRAGMENT_SHADER,fs));g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return u}
function tex(g,src){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t}
export const carga=s=>new Promise((r,x)=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(()=>r(i),()=>r(i)):r(i);i.onerror=x;i.src=s});

/* portada: moto, letras detrás y faros */
export async function portada(cv,{foto,mapa,letras}){
  const [f,m]=await Promise.all([carga(foto),carga(mapa)]);
  const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)return null;
  const u=prog(g,`precision highp float;uniform sampler2D ph,dp,tx;uniform vec2 res,off;uniform vec4 re;uniform float noche,luz,sube,dpr,vert,tem;
  #define N 14
  #define F .40
  ${BUSCA}
  void main(){vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),u=(p-re.xy)/re.z,o=off/re.z;vec2 q=busca(u,o);vec2 e=esp(q);vec4 D=texture2D(dp,e);
   if(tem>0.&&D.g>.5&&e.y>.25){q+=vec2(sin(tem*190.),cos(tem*230.))*tem*.0009;e=esp(q);}
   vec3 c=texture2D(ph,e).rgb;
   // letras
   vec2 pt=p-off*(.10-F);pt.y-=sube;float a=texture2D(tx,clamp(pt/res,0.,1.)).a*step(pt.y,res.y);float m=a*(1.-D.g);
   vec3 lt=mix(vec3(.985,.98,.955),c*1.9+.35,.10);
   // noche y faros
   float L=dot(c,vec3(.3,.59,.11));vec3 no=mix(vec3(L),c,.55)*vec3(.17,.24,.37)*(.62+.9*L);
   vec2 z1=vec2(.4405,.4955),z2=vec2(.2415,.4790);vec2 s=o*(.46-F);vec2 a1=u-z1-s,a2=u-z2-s;
   float suelo=smoothstep(.56,.72,q.y)*(1.-smoothstep(.3,.42,abs(q.x-.20)));
   vec2 r1=(q-vec2(.30,.93))/vec2(.26,.20),r2=(q-vec2(.04,.86))/vec2(.24,.17);
   float pool=(exp(-dot(r1,r1))*1.1+exp(-dot(r2,r2))*1.0)*smoothstep(.55,.70,q.y);
   float cerca=exp(-dot(a1,a1)/.0042)*.85+exp(-dot(a2,a2)/.0034)*.7;
   vec3 cal=vec3(1.,.86,.62);
   no+=c*cal*pool*1.55*luz+c*cal*cerca*1.1*luz;
   c=mix(c,no,noche);
   float b1=exp(-dot(a1*vec2(1.,1.9),a1*vec2(1.,1.9))/.00034),b2=exp(-dot(a2*vec2(1.7,1.),a2*vec2(1.7,1.))/.00020);
   float h=exp(-length(a1)/.032)*.55+exp(-length(a2)/.026)*.45+exp(-length(a1)/.13)*.20+exp(-length(a2)/.12)*.16;
   c=mix(c,mix(lt,lt*vec3(.80,.86,.98),noche*.8),m);
   c+=cal*luz*(b1*1.3+b2*1.2+h*(.35+.65*noche));
   // el lado de los textos queda oscuro
   vec3 os=mix(vec3(.051,.078,.066),vec3(.026,.040,.045),noche);
   float k=smoothstep(re.x-.10*re.z,re.x+.17*re.z,p.x);
   if(vert>.5)k=1.-smoothstep(re.y+re.z*.80,re.y+re.z*.98,p.y);
   float sup=(1.-smoothstep(vert*70.*dpr,(130.+vert*90.)*dpr,p.y))*.62;
   vec3 bg=mix(os,lt,a*(1.-D.g*k));
   c=mix(bg,c,k);c=mix(c,os,sup*(1.-m*.92));
   gl_FragColor=vec4(c,1.);}`);
  g.activeTexture(g.TEXTURE0);tex(g,f);g.activeTexture(g.TEXTURE1);tex(g,m);g.activeTexture(g.TEXTURE2);let tt=tex(g,document.createElement('canvas'));
  g.uniform1i(u.ph,0);g.uniform1i(u.dp,1);g.uniform1i(u.tx,2);
  let W,H,K=1,esc=1,re=[0,0,1],vert=0;const lc=document.createElement('canvas');
  function tam(){W=cv.clientWidth;H=cv.clientHeight;K=Math.min(devicePixelRatio||1,W<820?1.8:1.5)*esc;cv.width=W*K;cv.height=H*K;vert=W<1000?1:0;
    if(vert){const S=W<700?W*1.26:Math.min(W*1.05,860);re=[W*.5-S*.535,letras.y(W,H)+letras.t(W,H)*.64-S*.23,S]}
    else{const S=Math.max(H*1.13,Math.min(H*1.17,W*.60));re=[W-S*.985,H*.862-S*.80,S]}
    if(re[1]>0)re[1]=0;
    lc.width=cv.width;lc.height=cv.height;const x=lc.getContext('2d');x.scale(K,K);letras.pinta(x,W,H,re);g.activeTexture(g.TEXTURE2);g.deleteTexture(tt);tt=tex(g,lc);g.viewport(0,0,cv.width,cv.height)}
  tam();
  return {tam,baja(){esc=Math.max(.5,esc*.78);tam()},get re(){return re},dibuja({x=0,y=0,noche=0,luz=0,sube=0,tem=0}){g.uniform2f(u.res,cv.width,cv.height);g.uniform1f(u.dpr,K);g.uniform4f(u.re,re[0]*K,re[1]*K,re[2]*K,0);g.uniform2f(u.off,x*K*1.7,y*K*1.7);g.uniform1f(u.noche,noche);g.uniform1f(u.luz,luz);g.uniform1f(u.sube,sube*K);g.uniform1f(u.tem,tem);g.uniform1f(u.vert,vert);g.drawArrays(g.TRIANGLES,0,3)}}}

/* el resto de las fotos comparte un solo contexto */
export function taller(){
  const cg=document.createElement('canvas'),g=cg.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!g)return null;
  const u=prog(g,`precision highp float;uniform sampler2D ph,dp;uniform vec2 res,off,pos;uniform float ap;
  #define N 12
  #define F .38
  ${BUSCA}
  void main(){vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);float ar=res.x/res.y;vec2 s=ar>ap?vec2(1.,ap/ar):vec2(ar/ap,1.);s*=.93;vec2 u=(p/res-.5)*s+.5+(1.-s)*(pos-.5);vec2 o=off/res*s;gl_FragColor=vec4(texture2D(ph,esp(busca(u,o))).rgb,1.);}`);
  g.uniform1i(u.ph,0);g.uniform1i(u.dp,1);const T={};
  return async(cv,foto,mapa,pos)=>{const [f,m]=await Promise.all([carga(foto),carga(mapa)]);const k=foto;if(!T[k]){g.activeTexture(g.TEXTURE0);const a=tex(g,f);g.activeTexture(g.TEXTURE1);T[k]=[a,tex(g,m),f.width/f.height]}
    const x=cv.getContext('2d');return (ox,oy)=>{const K=Math.min(devicePixelRatio||1,1.5),w=Math.round(cv.clientWidth*K),h=Math.round(cv.clientHeight*K);if(!w||!h)return;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}if(cg.width<w||cg.height<h){cg.width=Math.max(cg.width,w);cg.height=Math.max(cg.height,h)}
      g.viewport(0,0,w,h);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T[k][0]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,T[k][1]);g.uniform2f(u.res,w,h);g.uniform2f(u.off,ox*K*1.6,oy*K*1.6);g.uniform2f(u.pos,...pos);g.uniform1f(u.ap,T[k][2]);g.drawArrays(g.TRIANGLES,0,3);x.drawImage(cg,0,cg.height-h,w,h,0,0,w,h)}}}
