(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.$=$;window.$$=$$;
/* header */
const h=$('.hdr');
if(h&&!h.classList.contains('always')){const f=()=>h.classList.toggle('solid',scrollY>30);addEventListener('scroll',f,{passive:true});f();}
const b=$('.burger');if(b)b.onclick=()=>{const o=h.classList.toggle('menu-open');b.setAttribute('aria-expanded',o)};
/* open now (Santo Domingo, UTC-4) */
function openNow(){
 const now=new Date(Date.now()+(new Date().getTimezoneOffset()-240)*60000);
 const d=now.getDay(),t=now.getHours()+now.getMinutes()/60;
 const H=window.HOURS||{0:[[9.5,24]],1:[[11.5,24]],2:[[11.5,24]],3:[[11.5,24]],4:[[11.5,24]],5:[[11.5,26]],6:[[11.5,26]]};
 const prev=(d+6)%7;
 if(H[prev].some(([a,e])=>e>24&&t<e-24))return{open:true,until:fmt(H[prev].find(([a,e])=>e>24)[1]-24)};
 const r=H[d].find(([a,e])=>t>=a&&t<e);if(r)return{open:true,until:fmt(r[1]%24)};
 const nx=H[d].find(([a])=>t<a);return{open:false,next:nx?'hoy a las '+fmt(nx[0]):'mañana a las '+fmt(H[(d+1)%7][0][0])};
}
function fmt(x){const hh=Math.floor(x),mm=Math.round((x-hh)*60);const ap=hh>=12&&hh<24?'pm':'am';const h12=hh%12===0?12:hh%12;return h12+(mm?':'+String(mm).padStart(2,'0'):'')+' '+ap}
$$('.open-badge').forEach(el=>{const s=openNow();el.classList.toggle('closed',!s.open);const en=document.documentElement.lang==='en';el.lastChild.textContent=s.open?(en?'Open until ':'Abierto hasta las ')+s.until:(en?'Opens '+s.next.replace('hoy a las','today at').replace('mañana a las','tomorrow at'):'Abrimos '+s.next)});
/* theme */
const tb=$('#themeBtn');if(tb)tb.onclick=()=>{const r=document.documentElement,n=r.dataset.theme==='light'?'dark':'light';r.dataset.theme=n;try{localStorage.setItem('p84theme',n)}catch(e){}};
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px'});
window.__reveal=()=>$$('.rv:not(.vis)').forEach(el=>io.observe(el));window.__reveal();
})();
