// Așază rulările ca puncte. grupuri: [[{i,v}]], zone: dreptunghiuri, cp: elementele lor, tip: 'nota-sc' sau proporție.
function aseazaGrafic(grupuri,zone,cp,tip){
  const o=[];
  if(tip==='nota-sc'){
    const bins=grupuri.map(g=>{const b={};for(const p of g)(b[p.v]??=[]).push(p);return b}),mx=Math.max(...bins.flatMap(b=>Object.values(b).map(x=>x.length)));
    grupuri.forEach((g,j)=>{const r=zone[j],bw=r.w/9*.86;let p=20;for(;p>2;p-=.1)if(Math.ceil(mx/Math.floor(bw/p))*p<=r.h-2)break;
      const pe=Math.floor(bw/p),X=v=>r.x+r.w/9*((v-1)*2+.5);
      for(const v in bins[j])bins[j][v].forEach((q,t)=>o.push({i:q.i,x:X(+v)+(t%pe-(pe-1)/2)*p,y:r.y+r.h-(Math.floor(t/pe)+.5)*p,r:p*.41,n:(v-1)/4}));
      let l=cp[j].querySelector('.med');if(!l){l=document.createElement('div');l.className='med';cp[j].append(l)}
      l.style.left=X(g.reduce((a,q)=>a+q.v,0)/g.length)-r.x+'px'});
  }else grupuri.forEach((g,j)=>{
    const r=zone[j],h=r.h-6,n=g.length;g.sort((a,b)=>b.v-a.v);
    let q=1,p=0;for(let k=1;k<=n;k++){const t=Math.min(r.w/Math.ceil(n/k),h/k,34);if(t>p+.01){p=t;q=k}else if(h/k<p)break}
    g.forEach((d,t)=>o.push({i:d.i,x:r.x+(Math.floor(t/q)+.5)*p,y:r.y+4+(t%q+.5)*p,r:p*.42,gol:!d.v}))});
  return o}
// Culoarea unei note: de la albastru deschis (1) la culoarea graficului (5).
const culoareNota=(c,n)=>[.541,.608,1].map((a,i)=>a+(c[i]-a)*Math.min(1,n*1.25));
// Graficul de pe pagina unui experiment: aceleași puncte, desenate pe loc.
(()=>{const gr=document.querySelector('[data-grafic]');if(!gr)return;
const P=window.PUNCTE?.[gr.dataset.grafic];if(!P){const p=document.createElement('p');p.textContent='Graficul nu s-a încărcat. Verifică legătura la internet și reîncarcă pagina.';gr.replaceChildren(p);return}
const cp=[...gr.querySelectorAll('.cp')],cv=gr.querySelector('canvas'),nota=gr.querySelector('.nota'),c=cv.getContext('2d');let L=[],ales=null;
const deseneaza=()=>{const d=Math.min(devicePixelRatio||1,2),b=gr.getBoundingClientRect();cv.width=b.width*d;cv.height=b.height*d;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,b.width,b.height);c.fillStyle=c.strokeStyle=getComputedStyle(gr).getPropertyValue('--dot');
  const h=getComputedStyle(gr).getPropertyValue('--dot').trim(),f=h.length<7?h.replace(/#(.)(.)(.)/,'#$1$1$2$2$3$3'):h,rgb=[1,3,5].map(i=>parseInt(f.substr(i,2),16)/255);
  for(const p of L){if(p.n!==undefined)c.fillStyle=`rgb(${culoareNota(rgb,p.n).map(x=>Math.round(x*255))})`;c.beginPath();const w=Math.max(1.1,p.r*.26),r=p.r*(p===ales?1.55:1);c.arc(p.x,p.y,p.gol?Math.max(.4,r-w/2):r,0,7);if(p.gol){c.lineWidth=w;c.stroke()}else c.fill()}};
const asaza=()=>{const b=gr.getBoundingClientRect(),g=cp.map(()=>[]);P.forEach((p,i)=>p[0]>=0&&g[p[0]].push({i,v:p[1]}));
  L=aseazaGrafic(g,cp.map(e=>{const r=e.getBoundingClientRect();return{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height}}),cp,gr.dataset.tip);ales=null;nota.hidden=true;deseneaza()};
const arata=e=>{const b=gr.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let q=null,m=1e9;for(const p of L){const d=(p.x-x)**2+(p.y-y)**2;if(d<m){m=d;q=p}}
  if(q&&m>Math.max(12,q.r*1.9)**2)q=null;if(q===ales)return;ales=q;deseneaza();if(!q){nota.hidden=true;return}
  const p=P[q.i];nota.innerHTML='<b></b><span></span>';nota.firstChild.textContent=p[2];nota.lastChild.textContent=!p[3]?'(fără text)':p[3][0]==='„'?p[3]:`„${p[3]}”`;nota.hidden=false;
  const w=nota.offsetWidth,h=nota.offsetHeight;nota.style.left=Math.max(0,Math.min(b.width-w,q.x-w/2))+'px';nota.style.top=(q.y+b.top-h-14>0?q.y-h-14:q.y+16)+'px'};
gr.addEventListener('pointermove',e=>e.pointerType!=='touch'&&arata(e));gr.addEventListener('pointerleave',()=>{ales=null;nota.hidden=true;deseneaza()});gr.addEventListener('click',e=>{ales=0;arata(e)});
let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(asaza,100)});(document.fonts?.ready||Promise.resolve()).then(asaza)})();
