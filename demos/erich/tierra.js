// Fondo vivo: la tierra roja del camino. El cursor o el dedo deja huellas de gomas y levanta polvo.
export function tierra(cv,{movil=false,quieto=false}={}){
  const g=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return null;
  const mf=g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float');g.getExtension('OES_texture_float_linear');if(!mf)return null;
  let esc=movil?.55:1,oct=movil?3:4;
  const VS='#version 300 es\nin vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  const RU=`float ha(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<OCT;i++){s+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}`;
  // r polvo, g huella, b y a velocidad
  const PASO=`#version 300 es
  precision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform vec2 res,p0,p1;uniform float dt,dy,T,act,lar;
  #define OCT 2
  ${RU}
  void main(){vec2 u=v-vec2(0.,dy);vec4 q=texture(t,u);vec2 wi=vec2(no(v*3.+T*.1)-.4,no(v*3.+9.-T*.08)-.35)*22.;vec2 vel=q.ba+wi*q.r;vec4 s=texture(t,u-vel*dt/res);float r=max(0.,s.r*exp(-dt*.75)-dt*.02),h=max(0.,q.g*exp(-dt*.10)-dt*.012);vec2 w=s.ba*exp(-dt*1.6);
   if(u.y<0.||u.y>1.){r=0.;h=0.;w=vec2(0.);}
   if(act>0.){vec2 P=v*res,d=p1-p0;float l=max(length(d),.001);vec2 e=d/l,n=vec2(-e.y,e.x);float k=clamp(dot(P-p0,e),0.,l);float z=dot(P-p0,n),bor=length(P-(p0+e*k));float an=dot(P-p0,e);
     float hu=smoothstep(13.,10.,abs(abs(z)-27.))*step(-6.,an)*step(an,l+4.);float ta=step(.42,fract((an+lar+abs(z)*.55)/15.));h=max(h,hu*(.55+.45*ta)*min(1.,l*.5));
     float f=exp(-bor*bor/1700.);r=min(1.5,r+f*act*(.35+.65*no(P*.03+T*3.)));w+=f*(d/dt*.16+n*z*1.6)*min(1.,act*2.);}
   o=vec4(r,h,clamp(w,-420.,420.));}`;
  const CUA=`#version 300 es
  precision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform vec2 res,tr;uniform float T,off;
  #define OCT ${oct}
  ${RU}
  float alt(vec2 p){return fb(p*.011)*1.1+fb(p*.05)*.34;}
  void main(){vec2 P=v*res,G=vec2(P.x,P.y-off);vec4 q=texture(t,v);vec2 e=1.4/tr;float hx=texture(t,v+vec2(e.x,0.)).g-texture(t,v-vec2(e.x,0.)).g,hy=texture(t,v+vec2(0.,e.y)).g-texture(t,v-vec2(0.,e.y)).g;
   float a=alt(G),ax=alt(G+vec2(2.5,0.))-a,ay=alt(G+vec2(0.,2.5))-a;vec2 gr=vec2(ax,ay)*3.4-vec2(hx,hy)*.62;float lu=.5+dot(gr,normalize(vec2(-.6,.8)))*1.5;
   vec3 c=mix(vec3(.80,.50,.29),vec3(.89,.61,.38),smoothstep(.3,.95,a));c=mix(c,vec3(.93,.68,.45),smoothstep(.6,.8,no(G*.007+3.))*.45);
   vec2 ce=floor(G/19.),cf=fract(G/19.)-.5;float r1=ha(ce);if(r1>.80){vec2 d=cf-(vec2(ha(ce+3.),ha(ce+8.))-.5)*.5;float R=.09+.13*ha(ce+5.),m=smoothstep(R,R-.05,length(d));float s=smoothstep(R+.10,R-.02,length(d+vec2(-.05,.07)));c*=1.-.22*s*(1.-m);c=mix(c,mix(vec3(.72,.46,.30),vec3(.97,.83,.67),ha(ce+1.))*(.92+d.y*1.2),m*.85);}
   c*=mix(.80,1.17,clamp(lu,0.,1.));c*=1.-q.g*.20;
   float n=fb(P*.012+vec2(T*.05,-T*.09)-q.ba*.0012),am=smoothstep(.52,.9,fb(vec2(P.x*.0022-T*.03,(P.y-off*.6)*.0035)))*.32;
   float d=clamp(q.r*(.45+n*1.1)+am,0.,.9);c=mix(c,mix(vec3(.96,.80,.62),vec3(1.,.92,.80),n),d*.86);
   o=vec4(c,1.);}`;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},pr=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return [p,u]};
  const A=pr(PASO),B=pr(CUA);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  let W=0,H=0,bw,bh,X=[],T=0,off=0,yA=null,lar=0,a=null,b=null,fz=0;
  function tam(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*esc;cv.height=H*esc;const k=movil?.4:.5;bw=Math.max(8,W*k|0);bh=Math.max(8,H*k|0);X.forEach(([t,f])=>{g.deleteTexture(t);g.deleteFramebuffer(f)});X=[0,1].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,bw,bh,0,g.RGBA,g.HALF_FLOAT,null);for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return [t,f]})}
  function cuadro(dt,y){T+=dt;const dy=yA===null?0:y-yA;yA=y;off=y%100000;
    if(a)a=[a[0],a[1]+dy];const mv=b&&a&&Math.hypot(b[0]-a[0],b[1]-a[1])>1.5;
    g.disable(g.BLEND);g.useProgram(A[0]);g.viewport(0,0,bw,bh);g.bindFramebuffer(g.FRAMEBUFFER,X[1][1]);g.bindTexture(g.TEXTURE_2D,X[0][0]);const u=A[1];g.uniform1i(u.t,0);g.uniform2f(u.res,W,H);g.uniform1f(u.dt,Math.max(.004,dt));g.uniform1f(u.dy,dy/H);g.uniform1f(u.T,T);
    if(mv){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);g.uniform2f(u.p0,...a);g.uniform2f(u.p1,...b);g.uniform1f(u.lar,lar);g.uniform1f(u.act,Math.min(.55,.05+l/dt/5200));lar=(lar+l)%15000;a=b}else g.uniform1f(u.act,0);
    g.drawArrays(g.TRIANGLES,0,3);X.reverse();
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cv.width,cv.height);g.useProgram(B[0]);g.bindTexture(g.TEXTURE_2D,X[0][0]);const w=B[1];g.uniform1i(w.t,0);g.uniform2f(w.res,W,H);g.uniform2f(w.tr,bw,bh);g.uniform1f(w.T,T);g.uniform1f(w.off,off);g.drawArrays(g.TRIANGLES,0,3)}
  tam();
  return {tam,cuadro,dedo(x,y){const p=[x,H-y];if(!a||performance.now()-fz>350)a=p;b=p;fz=performance.now()},suelta(){a=b=null},baja(){esc=Math.max(.35,esc*.7);tam()}}}
