// Butonul „Sus” (toate paginile) și secțiunea curentă din cuprins (rapoarte).
(()=>{
const sus=document.querySelector('.sus'),calm=matchMedia('(prefers-reduced-motion:reduce)');
sus.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});document.querySelector('.brand').focus({preventScroll:true})});
const toc=document.querySelector('.toc'),mob=document.querySelector('.mob');
const hs=[...document.querySelectorAll('.doc h2[id],.doc h3[id]')],as=toc?[...toc.querySelectorAll('a')]:[];
let last;
const upd=()=>{
  sus.hidden=scrollY<innerHeight*1.2;
  if(!toc)return;
  let c=hs[0];
  for(const x of hs){if(x.getBoundingClientRect().top<140)c=x;else break}
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&location.hash){const h=hs.find(x=>'#'+x.id===location.hash);if(h&&h.getBoundingClientRect().top<innerHeight)c=h}
  if(c===last)return;last=c;
  let cur;
  for(const a of as)if(a.hash==='#'+c.id){cur=a;a.setAttribute('aria-current','true')}else a.removeAttribute('aria-current');
  for(const l of toc.querySelectorAll(':scope>ol>li'))l.classList.toggle('on',l.contains(cur));
  const r=cur.getBoundingClientRect(),t=toc.getBoundingClientRect();
  if(r.top<t.top+50||r.bottom>t.bottom-30)toc.scrollTop+=r.top-t.top-t.height/3;
};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
if(mob)mob.addEventListener('click',e=>{if(e.target.closest('nav a'))mob.open=false});
})();
// Căutarea și temele din „Toate experimentele” (apar de la zece experimente în sus).
(()=>{const c=document.querySelector('.cauta');if(!c)return;c.hidden=false;
const li=[...document.querySelectorAll('.lista li')],inp=c.querySelector('input'),bt=[...c.querySelectorAll('button')],nim=document.querySelector('.nimic');let t='';
const fara=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=li.map(l=>fara(l.dataset.q));
const f=()=>{const w=fara(inp.value).split(/\s+/).filter(Boolean);let n=0;li.forEach((l,i)=>{const da=(!t||l.dataset.t===t)&&w.every(x=>q[i].includes(x));l.hidden=!da;n+=da});nim.hidden=n>0};
inp.addEventListener('input',f);bt.forEach(b=>b.addEventListener('click',()=>{t=b.dataset.t;bt.forEach(x=>x.setAttribute('aria-pressed',x===b));f()}))})();
// „Se spune că…”: o adresă cu #nume deschide direct textul.
(()=>{const h=()=>{const d=document.querySelector('.spune')&&document.getElementById(location.hash.slice(1));if(d?.matches('.spune details')){d.open=true;d.scrollIntoView()}};h();addEventListener('hashchange',h)})();
// Formularul „Scrie-mi”: se deschide pe loc și trimite fără să părăsească pagina.
(()=>{const f=document.getElementById('formular');if(!f)return;
const b=document.querySelector('.scb'),st=document.querySelector('.stare'),tr=f.querySelector('[type=submit]');
const deschide=(da,fo)=>{f.hidden=!da;b.setAttribute('aria-expanded',da);b.textContent=da?'Închide':'Scrie-mi';if(da&&fo)f.mesaj.focus()};
b.hidden=false;deschide(false);b.addEventListener('click',()=>{st.textContent='';deschide(f.hidden,true);if(!f.hidden)f.scrollIntoView({block:'nearest'})});
const h=()=>{if(location.hash==='#scrie'){deschide(true);document.getElementById('scrie').scrollIntoView()}};h();addEventListener('hashchange',h);
// Adrese web: cu protocol, cu www, urmate de o cale sau cu o terminație obișnuită. Numele de fișiere, versiunile și adresele de email trec.
const LINK=/\b[a-z][a-z0-9+.-]*:\/\/|\bwww\.|(^|[^\w@.\/-])([a-z0-9-]+\.)+([a-z]{2,}\/|(com|ro|net|org|info|biz|eu|ru|cn|xyz|top|shop|site|online|link|click|app)(?![\w-]))/i;
const spune=t=>{st.textContent=t;st.focus({preventScroll:true});st.scrollIntoView({block:'nearest'})};
f.addEventListener('submit',async e=>{e.preventDefault();st.textContent='';
  if(!f.mesaj.value.trim()){f.mesaj.value='';f.reportValidity();return}
  if(LINK.test(f.mesaj.value)||LINK.test(f.nume.value)){spune('Mesajul nu a plecat, pentru că pare să conțină un link. Din motive de siguranță nu primesc linkuri: scrie, te rog, titlul paginii sau al articolului.');return}
  if('neconectat'in f.dataset){spune('Formularul nu e conectat încă, deci mesajul nu a fost trimis.');return}
  tr.disabled=true;tr.textContent='Se trimite…';
  try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)});
    if(r.ok){const er=f.email.value.trim();f.reset();deschide(false);spune(er?'Mulțumesc, mesajul a ajuns la mine. Îți răspund pe email.':'Mulțumesc, mesajul a ajuns la mine.')}
    else if(r.status===422)spune('Mesajul nu a plecat. Verifică adresa de email și încearcă din nou.');
    else spune('Mesajul nu a plecat. Textul tău a rămas aici; încearcă din nou puțin mai târziu.')}
  catch(x){spune(x.name==='TimeoutError'?'Serviciul de mesaje nu răspunde. Textul tău a rămas aici; încearcă din nou puțin mai târziu.':'Mesajul nu a plecat. Verifică legătura la internet și încearcă din nou. Textul tău a rămas aici.')}
  tr.disabled=false;tr.textContent='Trimite mesajul'})})();
