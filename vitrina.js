(async()=>{'use strict';
const E=[{"id": "ce-trimite", "ch": "D", "t": "Ce trimite modelul mic consilierului?", "bg": "#2340d9", "fg": "#ffffff", "hero": "#2340d9", "dot": "#ffffff", "tip": "prop", "pg": "ce-trimite-modelul-mic", "rp": "raport-ce-trimite-modelul-mic", "rn": "Citește raportul", "a": "Un agent mic <span class=\"nw\">s-a</span> blocat și cere ajutor unui model mare. Istoricul complet al comenzilor <span class=\"nw\">l-a</span> ajutat pe acesta mult mai mult decât mesajul scris de agent. Un mesaj slab nu a dus la diagnostice greșite, ci la lipsa unui diagnostic.", "u": "Trimite rezultatele brute, nu rezumatul lor.", "c": "Ce a primit consilierul. Punct plin: a găsit cauza. Cerc gol: nu a dat un diagnostic valid.", "ax": null, "r": [["Mesajul agentului", "62,5%"], ["Listă de comenzi, la cerere", "69,9%"], ["Pași aleși de agent", "76,4%"], ["Istoricul complet", "98,1%"]]}, {"id": "cand-sa-raspunda", "ch": "e", "t": "Când să răspundă consilierul?", "bg": "#ff7a5c", "fg": "#11142b", "hero": "#ff7a5c", "dot": "#11142b", "tip": "prop", "pg": "cand-sa-raspunda-consilierul", "rp": "raport-cand-sa-raspunda-consilierul", "rn": "Citește raportul", "a": "Un agent mic real a scris mesajele către consilier, iar uneori dovada lipsea. Regula de abținere permisivă a ridicat mult diagnosticele corecte și aproape nu a crescut pe cele fără dovadă. Cerința de citare exactă a stricat mai mult decât a ajutat.", "u": "Regula permisivă, cu mesaj liber. Verifică totuși diagnosticul.", "c": "Când dovada exista, câte 288 de răspunsuri pe variantă. Punct plin: consilierul a găsit cauza. Cerc gol: s-a abținut sau a greșit.", "ax": null, "r": [["Regula strictă, mesaj liber", "67,4%"], ["Regula permisivă, mesaj liber", "84,4%"], ["Regula strictă, cu citare", "59,7%"], ["Regula permisivă, cu citare", "73,6%"]]}, {"id": "verificare", "ch": "c", "t": "Verificarea răspunsului sau un model mai mare?", "bg": "#cfd6ff", "fg": "#11142b", "hero": "#8a9bff", "dot": "#2340d9", "tip": "prop", "pg": "verificare-sau-model-mai-mare", "rp": "raport-experiment-3", "rn": "Citește raportul 3", "a": "În primul experiment, modelul mai mare a câștigat, dar aproape numai la formatul răspunsului. Cu cerința rescrisă, avantajul nu <span class=\"nw\">s-a</span> mai repetat. Formularea cerinței a schimbat mult comportamentul modelului mic.", "u": "Înainte să treci la un model mai mare, verifică dacă promptul cere formatul fără ambiguități.", "c": "Același model mic, aceleași sarcini, câte 75 de rulări. Cerc gol: răspuns fără formatul cerut. Punct plin: celelalte rulări, între care cinci fără niciun răspuns final, la prima formulare.", "ax": null, "r": [["Prima formulare", "36 fără format"], ["Formularea rescrisă", "6 fără format"]]}, {"id": "sintaxa", "ch": "e", "t": "Are efect o „sintaxă de comandă” într-un prompt?", "bg": "#11142b", "fg": "#ffffff", "hero": "#11142b", "dot": "#ffcf4d", "tip": "nota-sc", "pg": "test-sintaxa-prompt", "rp": "raport-test-sintaxa-prompt", "rn": "Citește raportul", "a": "Linia „magică” <span class=\"nw\">//Dev_Lab_Op_Mode --creative</span> a ridicat notele de originalitate, dar nu <span class=\"nw\">s-a</span> deosebit semnificativ de o linie inventată. O propoziție obișnuită a dat rezultate mai bune.", "u": "Scrie direct, în cuvinte, ce vrei de la model.", "c": "Fiecare punct e un paragraf scris de un model, așezat la nota primită pentru originalitate. Cu cât e mai la dreapta și mai galben, cu atât e mai original. Linia albă arată media.", "ax": ["banal", "foarte original"], "r": [["Fără nicio linie", "media 2,66"], ["Linie inventată", "media 2,99"], ["Linia testată", "media 3,11"], ["„Răspunde cât mai creativ.”", "media 3,36"]]}, {"id": "nu-mai-cauta", "ch": "?", "t": "Când modelul nu mai caută", "bg": "#ffcf4d", "fg": "#11142b", "hero": "#ffbe1a", "dot": "#11142b", "tip": "prop", "pg": "cand-modelul-nu-mai-cauta", "rp": "raport-cand-modelul-nu-mai-cauta", "rn": "Citește raportul", "a": "Cu „Răspunde într-o propoziție.”, Qwen3.5 4B și 9B aproape nu mai caută în datele omului și inventează mai des. La alte cinci modele mici, efectul nu a fost confirmat.", "u": "Cere răspunsul scurt după ce modelul a căutat.", "c": "Câte 20 de întrebări pe fiecare model. Punct plin: modelul a căutat. Cerc gol: a răspuns fără să caute.", "ax": null, "r": [["Doar întrebarea", "95,0%"], ["„Răspunde într-o propoziție.”", "10,0%"], ["„Caută și răspunde într-o propoziție.”", "47,5%"], ["Regula: caută, iar dacă nu găsești, spune", "95,0%"], ["„Răspunde într-o propoziție.”, cu raționamentul pornit", "97,5%"]]}];
// dacă un fișier nu a ajuns (rețea slabă), îl mai cere o dată; dacă tot lipsește, pagina merge fără el
const cere1=src=>new Promise(g=>{const s=document.createElement('script');s.src=src;s.onload=s.onerror=g;setTimeout(g,8000);document.head.append(s)});
{const l=E.filter(e=>!window.PUNCTE?.[e.id]).map(e=>'puncte/'+e.id+'.js');if(typeof aseazaGrafic!=='function')l.push('grafic.js');if(l.length)await Promise.all(l.map(cere1))}
const PUNCTE={...window.PUNCTE};E.forEach(e=>PUNCTE[e.id]??=[]);
E.forEach(e=>{for(const q of['u','c','t'])e[q]=e[q].replace(/(\p{L})-(\p{L})/gu,'$1\u2060-\u2060$2')});
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),val=$('.val'),ben=$('.ben'),nota=$('.nota'),cuv=$('.cuv');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
document.documentElement.classList.add('js');
E.forEach((e,i)=>{
  ben.children[i].href='#'+e.id;
  const u=E[i+1],s=document.createElement('main');s.className='st exp '+e.tip;s.id='s-'+e.id;s.hidden=true;
  const rest=PUNCTE[e.id].filter(p=>p[0]<0).length;
  s.innerHTML=`<div class="txt"><h2 tabindex="-1">${e.t}</h2><p>${e.a}</p><p class="u">${e.u}</p><p class="but"><a class="p" href="${e.rp}.html">${e.rn}</a><a href="${e.pg}.html">Metodă și limite</a><a href="#${u?u.id:'punct'}">${u?'Următoarea întrebare':'Încheie'}</a></p></div><div class="gr"><div class="lips">Graficul nu s-a încărcat. Verifică legătura la internet și reîncarcă pagina.</div><p>${e.c} ${matchMedia('(hover:hover)').matches?'Treci peste un punct':'Atinge un punct'} ca să vezi rularea.</p><ol class="rnd">${e.r.map(r=>`<li><div><span>${r[0]}</span><b>${r[1]}</b></div><div class="cp"></div></li>`).join('')}</ol>${e.ax?`<div class="ax">${[1,2,3,4,5].map(n=>`<span style="left:${((n-1)*2+.5)/9*100}%">${n}</span>`).join('')}</div><div class="cap"><span>${e.ax[0]}</span><span>${e.ax[1]}</span></div>`:''}<p class="jos">${rest?`Jos, cu litere groase: celelalte ${rest.toLocaleString('ro-RO')}${rest%100>19||rest%100===0?' de':''} rulări ale acestui studiu. Restul sunt ale celorlalte experimente.`:''}</p></div>`;
  ben.before(s)});
{const s=document.createElement('main');s.className='st fin';s.id='s-punct';s.hidden=true;s.innerHTML='<div class="txt"><h2 tabindex="-1">Punct.<br>Și de la capăt.</h2><p>Următorul experiment e în lucru. Până atunci, poți vedea cum ajunge o întrebare la un răspuns.</p><p class="but"><a class="p" href="cum-lucrez.html">Cum lucrez</a><a href="experimente.html">Toate experimentele</a><a href="despre-mine.html#scrie">Scrie-mi</a><a href="#acasa">De la capăt</a></p></div><div class="disc"></div>';ben.before(s)}

/* ---- punctele ---- */
const N=E.reduce((s,e)=>s+PUNCTE[e.id].length,0),ex=new Uint8Array(N),inf=[],start=[];
{let i=0;E.forEach((e,k)=>{start.push(i);for(const p of PUNCTE[e.id]){ex[i]=k;inf[i]=p;i++}});start.push(i)}
const F=()=>new Float32Array(N);
// x,y,raza,r,g,b,alfa,gol
const K=8,A=new Float32Array(N*K),B=new Float32Array(N*K),C=new Float32Array(N*K),del=F(),ox=F(),oy=F(),vx=F(),vy=F(),rnd=F();
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<N;i++)rnd[i]=R();
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const rect=el=>{const a=app.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-a.left,y:r.top-a.top,w:r.width,h:r.height}};
const pune=(i,x,y,r,c,a,g)=>{const k=i*K;B[k]=x;B[k+1]=y;B[k+2]=r;B[k+3]=c[0];B[k+4]=c[1];B[k+5]=c[2];B[k+6]=a;B[k+7]=g};
let W=0,H=0,dpr=1,stare='acasa',litere=[];
function cuvant(){
  const r=rect(cuv),cv=document.createElement('canvas'),c=cv.getContext('2d',{willReadFrequently:true});
  const font=s=>`850 ${s}px "Mona Sans"`;
  const setf=s=>{c.font=font(s);if('fontStretch'in c)c.fontStretch='expanded'};
  cv.width=Math.ceil(r.w);cv.height=Math.ceil(r.h);setf(100);
  // pe telefon, cuvântul se scrie pe două rânduri, ca să fie mare
  const doua=innerWidth<=820&&r.h>r.w*.5,L=doua?['De','ce?']:['De ce?'],M=L.map(t=>c.measureText(t)),lat=m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
  const up=M[0].actualBoundingBoxAscent,up2=M.at(-1).actualBoundingBoxAscent,dn=M[0].actualBoundingBoxDescent,in0=doua?up+up2+14+dn:up+dn;
  const s=Math.min(r.w/Math.max(...M.map(lat))*100,(r.h-8)/in0*100),z=s/100;setf(s);
  const y0=(r.h-in0*z)/2+up*z,y1=y0+(up2+14)*z,pre=doua?['','D','','c','ce']:['','D','De ','De c','De ce'];
  const X0=k=>M[doua&&k>1?1:0].actualBoundingBoxLeft*z,Y0=k=>doua&&k>1?y1:y0;
  litere=[];
  E.forEach((e,k)=>{
    const yb=Y0(k),gx=X0(k)+c.measureText(pre[k]).width,g=c.measureText(e.ch),n=start[k+1]-start[k];
    const bx=Math.max(0,Math.floor(gx-g.actualBoundingBoxLeft)-1),by=Math.max(0,Math.floor(yb-g.actualBoundingBoxAscent)-1),bw=Math.min(cv.width-bx,Math.ceil(g.actualBoundingBoxLeft+g.actualBoundingBoxRight)+2),bh=Math.min(cv.height-by,Math.ceil(g.actualBoundingBoxAscent+g.actualBoundingBoxDescent)+2);
    c.clearRect(0,0,cv.width,cv.height);c.fillText(e.ch,gx,yb);
    const d=c.getImageData(bx,by,bw,bh).data,plin=(x,y)=>x>=0&&y>=0&&x<bw&&y<bh&&d[((y|0)*bw+(x|0))*4+3]>127;
    const pts=(p,u=.5,v=.5)=>{const o=[],q=p*.28;for(let j=0,y=p*v;y<bh;y+=p*.866,j++)for(let x=p*((u+(j%2)*.5)%1);x<bw;x+=p)if(plin(x,y)&&plin(x-q,y)&&plin(x+q,y)&&plin(x,y-q)&&plin(x,y+q))o.push([x,y]);return o};
    let lo=.8,hi=60;for(let t=0;t<24;t++){const p=(lo+hi)/2;pts(p).length>=n?lo=p:hi=p}
    let o=pts(lo),p0=lo;
    for(let a=0;a<60&&o.length>n;a++){const p=lo*(1+(a%12-4)*.0012),c=pts(p,(a*.37)%1,(a*.61)%1);if(c.length>=n&&c.length<o.length){o=c;p0=p}}lo=p0;
    // ce prisosește se scoate de jos, nu din mijlocul literei
    if(o.length>n){o.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);const m=o.length-n,ult=o.filter(q=>q[1]===o.at(-1)[1]).length;if(m<=ult){const s=o.length-ult+Math.ceil((ult-m)/2)+0;o.splice(m<ult?o.length-Math.ceil(m/2):o.length-m,m<ult?Math.ceil(m/2):m);if(m<ult)o.splice(o.length-(ult-Math.ceil(m/2)),Math.floor(m/2))}else o.length=n}
    for(let t=o.length-1;t>0;t--){const j=R()*(t+1)|0;[o[t],o[j]]=[o[j],o[t]]}
    const col=rgb(e.hero);for(let t=0;t<n;t++){const q=o[t%o.length];pune(start[k]+t,r.x+bx+q[0],r.y+by+q[1],lo*.43,col,1,0)}
    litere.push({x:r.x+bx,y:r.y+by,w:bw,h:bh})});
  // celulele benzii se așază sub litere
  if(innerWidth>820){const v=[0];for(let k=0;k<4;k++)v.push((litere[k].x+litere[k].w+litere[k+1].x)/2);v.push(W);ben.style.gridTemplateColumns=v.slice(1).map((x,i)=>(x-v[i]).toFixed(1)+'px').join(' ')}else ben.style.gridTemplateColumns='';
}
const pasG=()=>{const w=[...ben.children].map(a=>a.getBoundingClientRect().width-6),lim=w[0]<120?104:66;return Math.min(2.6,...E.map((_,k)=>Math.sqrt(lim*w[k]/(start[k+1]-start[k]))*.98))};
const et=$('.et');E.forEach(()=>et.append(document.createElement('span')));
const cat=n=>n.toLocaleString('ro-RO')+(n%100>19||n%100===0?' de':'')+' rulări';
function gramada(ids,k,col,activ){ // rulările care nu sunt în grafic, deasupra întrebării lor
  const r=rect(ben.children[k]),p=pasG(),mic=r.w<150,pe=Math.max(1,Math.floor((r.w-6-p/2)/p)),l=et.children[k];
  ids.forEach((i,t)=>{const q=Math.floor(t/pe);pune(i,r.x+3+(t%pe+.5+(q%2)*.5)*p,r.y-4-(q+.5)*p*.9,p*.4,col,activ?.9:.38,0)});
  l.textContent=!ids.length?'':mic?ids.length.toLocaleString('ro-RO'):activ?`celelalte ${cat(ids.length)}`:cat(ids.length);l.className=activ?'ac':'';
  l.style.left=r.x+(mic?4:k?Math.min(20,innerWidth*.012):Math.max(16,Math.min(48,innerWidth*.03)))+'px';l.style.top=r.y-4-Math.ceil(ids.length/pe)*p*.9+'px'}
function grafic(k){
  const e=E[k],s=$('#s-'+e.id),fg=rgb(e.fg),col=rgb(e.dot),cp=[...s.querySelectorAll('.cp')];
  const gr=cp.map(()=>[]),rest=[];for(let i=start[k];i<start[k+1];i++)(inf[i][0]<0?rest:gr[inf[i][0]]).push(i);
  const fara=typeof aseazaGrafic!=='function'||gr.some(g=>!g.length);s.classList.toggle('fara',fara);
  if(fara)rest.push(...gr.flat());else aseazaGrafic(gr.map(g=>g.map(i=>({i,v:inf[i][1]}))),cp.map(rect),cp,e.tip).forEach(p=>pune(p.i,p.x,p.y,p.r,p.n===undefined?col:culoareNota(col,p.n),p.gol?.85:1,p.gol?1:0));
  E.forEach((_,m)=>{if(m===k)gramada(rest,k,fg,true);else{const a=[];for(let i=start[m];i<start[m+1];i++)a.push(i);gramada(a,m,fg,false)}})}
function punct(){const r=rect($('#s-punct .disc')),R0=Math.min(r.w,r.h)/2-6,cx=r.x+r.w/2,cy=r.y+r.h/2,o=[4,2,1,3,0].flatMap(k=>{const a=[];for(let i=start[k];i<start[k+1];i++)a.push(i);return a});
  o.forEach((i,t)=>{const q=Math.sqrt((t+.5)/N)*R0,f=t*2.399963;pune(i,cx+Math.cos(f)*q,cy+Math.sin(f)*q,R0/Math.sqrt(N)*.86,rgb(E[ex[i]].hero),1,0)})}

/* ---- desenul ---- */
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');val.after(cv);
let gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false}),c2,buf,uR;
function porneste(){
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,`attribute vec3 a;attribute vec4 c;attribute float g;uniform vec3 r;varying vec4 vc;varying float vg,vp;void main(){gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0.,1.);vp=a.z*r.z*2.+2.;gl_PointSize=vp;vc=c;vg=g;}`));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec4 vc;varying float vg,vp;void main(){float d=length(gl_PointCoord-.5)*vp,R=vp*.5-1.;float o=clamp(R-d+.5,0.,1.);float w=max(1.1,R*.26);float i=clamp(d-(R-w)+.5,0.,1.);float a=o*mix(1.,i,vg)*vc.a;gl_FragColor=vec4(vc.rgb*a,a);}`));
  gl.linkProgram(p);gl.useProgram(p);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  [['a',3,0],['c',4,12],['g',1,28]].forEach(([n,s,o])=>{const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,32,o)});
  uR=gl.getUniformLocation(p,'r');gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
}
if(gl){porneste();
  // placa video se poate reseta (laptop trezit din somn): se reia desenul
  cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{porneste();cere()})
}else c2=cv.getContext('2d');
let t0=-1e9,DUR=1500,raf=0,mx=-1e4,my=-1e4,viu=false;
const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2;
function cadru(now){
  raf=0;const T=(now-t0)/DUR,q=100,resp=stare==='acasa'&&viu&&!calm.matches;let misca=T<1.4;
  const RZ=Math.max(46,W*.055),RZ2=RZ*RZ;
  for(let i=0,k=0;i<N;i++,k+=K){
    const t=Math.min(1,Math.max(0,(T-del[i]*.38)));const e=ease(t);
    if(t<1){const s=Math.sin(t*Math.PI),dx=B[k]-A[k],dy=B[k+1]-A[k+1],b=(rnd[i]-.5)*.5*s;
      C[k]=A[k]+dx*e-dy*b;C[k+1]=A[k+1]+dy*e+dx*b*.55;for(let j=2;j<K;j++)C[k+j]=A[k+j]+(B[k+j]-A[k+j])*e}
    else for(let j=0;j<K;j++)C[k+j]=B[k+j];
    if(resp||ox[i]||oy[i]){
      let ax=-ox[i]*.06,ay=-oy[i]*.06;
      if(resp){const dx=C[k]+ox[i]-mx,dy=C[k+1]+oy[i]-my,d2=dx*dx+dy*dy;if(d2<RZ2){const d=Math.sqrt(d2)||1,f=(1-d/RZ)*3.4;ax+=dx/d*f;ay+=dy/d*f}}
      vx[i]=(vx[i]+ax)*.84;vy[i]=(vy[i]+ay)*.84;ox[i]+=vx[i];oy[i]+=vy[i];
      if(Math.abs(ox[i])+Math.abs(oy[i])+Math.abs(vx[i])+Math.abs(vy[i])<.04)ox[i]=oy[i]=vx[i]=vy[i]=0;else misca=true;
      C[k]+=ox[i];C[k+1]+=oy[i]}
  }
  if(ales>=0&&!misca)C[ales*K+2]*=1.55;
  if(gl){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform3f(uR,W,H,dpr);gl.bufferData(gl.ARRAY_BUFFER,C,gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,N)}
  else{c2.setTransform(dpr,0,0,dpr,0,0);c2.clearRect(0,0,W,H);for(let k=0;k<C.length;k+=K){const s=`rgba(${C[k+3]*255|0},${C[k+4]*255|0},${C[k+5]*255|0},${C[k+6]})`;c2.beginPath();c2.arc(C[k],C[k+1],Math.max(.1,C[k+2]-(C[k+7]>.5?.6:0)),0,7);if(C[k+7]>.5){c2.strokeStyle=s;c2.stroke()}else{c2.fillStyle=s;c2.fill()}}}
  if(misca)cere()}
const cere=()=>{raf||=requestAnimationFrame(cadru)};
let ales=-1;
function masoara(){
  const r=app.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);
  const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function tinte(){masoara();if(stare==='acasa'){cuvant();masoara()}else if(stare==='punct')punct();else grafic(E.findIndex(e=>e.id===stare))}
function mergi(anim,ox0,oy0){
  const id=location.hash.slice(1),nou=id==='punct'||E.some(e=>e.id===id)?id:'acasa',vechi=stare;
  const k=E.findIndex(e=>e.id===nou),bg=k<0?'#ffffff':E[k].bg,fg=k<0?'#11142b':E[k].fg;
  stare=nou;ales=-1;nota.hidden=true;
  document.querySelectorAll('.st').forEach(s=>{s.hidden=s.id!=='s-'+nou;s.classList.toggle('intra',anim)});
  ben.classList.toggle('mare',nou==='acasa');et.hidden=k<0;et.classList.remove('intra');void et.offsetWidth;et.classList.toggle('intra',anim);
  [...ben.children].forEach((a,i)=>i===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.title=(k<0?'':E[k].t+' – ')+(k<0?'Ovidiu Boticiu – experimente AI':'Ovidiu Boticiu');
  if(vechi!==nou){scrollTo(0,0);for(const b of ben.children)b.style.textDecoration=''}
  A.set(C);tinte();
  app.style.setProperty('--fg',fg);
  const gata=()=>{app.style.setProperty('--bg',bg);val.style.background='none'};
  val.getAnimations().forEach(a=>a.cancel());
  if(anim&&!calm.matches&&val.animate){val.style.background=bg;const r=Math.hypot(Math.max(ox0,W-ox0),Math.max(oy0,H-oy0));
    val.animate([{clipPath:`circle(0px at ${ox0}px ${oy0}px)`},{clipPath:`circle(${r}px at ${ox0}px ${oy0}px)`}],{duration:760,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'}).onfinish=gata}else gata();
  for(let i=0;i<N;i++)del[i]=rnd[i]*.5+Math.min(1,Math.abs(B[i*K]/W))*.5;
  t0=anim&&!calm.matches?performance.now():-1e9;cere();
  if(anim&&vechi!==nou){const h=nou==='acasa'?null:$('#s-'+nou+' h2');h&&h.focus({preventScroll:true})}}
let cx=0,cy=0;
addEventListener('click',e=>{const a=app.getBoundingClientRect();if(e.clientX||e.clientY){cx=e.clientX-a.left;cy=e.clientY-a.top}else{const r=rect(e.target);cx=r.x+r.w/2;cy=r.y+r.h/2}},true);
addEventListener('hashchange',()=>mergi(true,cx||W/2,cy||H));
const ord=['acasa',...E.map(e=>e.id),'punct'];
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const i=ord.indexOf(stare);let n;if(e.key==='ArrowRight')n=ord[(i+1)%7];else if(e.key==='ArrowLeft')n=ord[(i+6)%7];else if(e.key==='Escape')n='acasa';if(n&&n!==stare){cx=W/2;cy=H;location.hash=n}});
/* cursorul: pe prima pagină împinge punctele, în grafice arată rularea */
const litera=(x,y)=>litere.findIndex(l=>x>=l.x&&x<=l.x+l.w&&y>=l.y&&y<=l.y+l.h);
function arata(x,y){
  let b=-1,bd=1e9;for(let i=0,k=0;i<N;i++,k+=K){if(inf[i][0]<0||E[ex[i]].id!==stare)continue;const d=(C[k]-x)**2+(C[k+1]-y)**2;if(d<bd){bd=d;b=i}}
  if(b>=0&&bd>Math.max(12,B[b*K+2]*1.9)**2)b=-1;
  if(b===ales)return;ales=b;cere();
  if(b<0){nota.hidden=true;return}
  const p=inf[b];nota.innerHTML='<b></b><span></span>';nota.firstChild.textContent=p[2];nota.lastChild.textContent=!p[3]?'(fără text)':p[3][0]==='„'?p[3]:`„${p[3]}”`;nota.hidden=false;
  const w=nota.offsetWidth,h=nota.offsetHeight,px=B[b*K],py=B[b*K+1];
  nota.style.left=Math.max(8,Math.min(W-w-8,px-w/2))+'px';nota.style.top=(py-h-14>6?py-h-14:py+16)+'px'}
app.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&stare!=='acasa')return;const a=app.getBoundingClientRect(),x=e.clientX-a.left,y=e.clientY-a.top;
  if(stare==='acasa'){mx=x;my=y;viu=true;const l=litera(x,y);app.style.cursor=l>=0?'pointer':'';[...ben.children].forEach((b,i)=>b.style.textDecoration=i===l?'underline':'');cere()}else{app.style.cursor='';if(stare!=='punct'&&performance.now()-t0>DUR*1.4)arata(x,y)}});
app.addEventListener('pointerleave',()=>{viu=false;mx=my=-1e4;nota.hidden=true;if(ales>=0)ales=-1;cere()});
app.addEventListener('click',e=>{if(e.target.closest('a'))return;const a=app.getBoundingClientRect(),x=e.clientX-a.left,y=e.clientY-a.top;if(stare==='acasa'){const l=litera(x,y);if(l>=0){app.style.cursor='';location.hash=E[l].id}}else if(stare!=='punct'&&e.target.closest('.gr')){ales=-2;arata(x,y)}});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{A.set(C);tinte();t0=-1e9;nota.hidden=true;cere()},120)});
(async()=>{
  try{await Promise.all([document.fonts.load('850 80px "Mona Sans"','De ce?'),document.fonts.load('400 17px "Mona Sans"','ăâîșț')])}catch{}
  masoara();cuvant();masoara();
  // începutul: toate rulările pornesc dintr-un singur punct
  const x0=W/2,y0=H*.45,r0=Math.min(W,H)*.13;for(let i=0;i<N;i++){const k=i*K,q=Math.sqrt(rnd[i])*r0,f=i*2.4;for(let j=2;j<K;j++)C[k+j]=B[k+j];C[k]=x0+Math.cos(f)*q;C[k+1]=y0+Math.sin(f)*q}
  mergi(true,W/2,H/2);document.documentElement.dataset.gata='1'})();
})();
