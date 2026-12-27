/* Net Ideas private booklets. Everything in this folder is encrypted; the key is the part of the link after #, which never reaches a server. */
(async()=>{const w=document.getElementById('w');addEventListener('hashchange',()=>location.reload());
try{const h=location.hash.slice(1).replace(/-/g,'+').replace(/_/g,'/'),raw=Uint8Array.from(atob(h),c=>c.charCodeAt(0));if(raw.length!==16)throw 0;
const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
const get=async n=>{const r=await fetch(n+'.bin');if(!r.ok)throw 0;const b=await r.arrayBuffer();return crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},key,new Uint8Array(b,12))};
const m=JSON.parse(new TextDecoder().decode(await get('m'))),C=new Map();
window.__var=p=>p in m.files;
window.__al=p=>{const e=m.files[p];if(!e)return Promise.reject(new Error(p));if(!C.has(p))C.set(p,get(e[0]).then(b=>URL.createObjectURL(new Blob([b],{type:e[1]}))));return C.get(p)};
const s=new TextDecoder().decode(await get(m.page));document.title=m.title;document.documentElement.lang=m.lang||'tr';
const en=m.lang==='en',f=document.createElement('iframe');f.title=m.title;f.allow='fullscreen; clipboard-write';f.srcdoc=s;f.onload=()=>{yorum(f,m,en);f.contentWindow.focus();setTimeout(()=>w.remove(),400)};document.body.append(f)}catch(e){w.classList.add('er')}})();

/* a comment, with the book and the open page, goes to the same form as the site and lands in our mail */
function yorum(f,m,en){const y=document.getElementById('y');if(!y.hidden)return;const $=q=>y.querySelector(q),F=$('form'),id=location.pathname.split('/').filter(Boolean).pop(),L='ni-y-'+id,oku=k=>{try{return localStorage.getItem(k)}catch(e){return null}},yaz=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
if(en){y.querySelectorAll('[data-en]').forEach(e=>{e.textContent=e.dataset.en});y.querySelectorAll('[data-enp]').forEach(e=>{e.placeholder=e.dataset.enp});$('.yx').setAttribute('aria-label','Close')}
const sayfa=()=>{try{const e=f.contentDocument.querySelector('[data-sayfa],#no,.no0,#sn,.sn');return((e&&e.textContent||'').split('/')[0].match(/\d+/g)||[]).slice(0,2).join('-')}catch(e){return''}};
let N=[];try{N=JSON.parse(oku(L))||[]}catch(e){}
const liste=()=>$('.yl').replaceChildren(...N.slice().reverse().map(n=>{const l=document.createElement('li'),b=document.createElement('b');b.textContent=(en?'Page ':'Sayfa ')+(n[0]||'-');l.append(b,n[1]);return l}));liste();
let s='';F.e.value=oku('ni-y-mail')||'';
const ac=v=>{y.classList.toggle('ac',v);$('.ya').setAttribute('aria-expanded',v);if(v){s=sayfa();$('.ys').textContent=(s?(en?'Page ':'Sayfa ')+s+', ':'')+m.title;$('.ym').textContent='';if(matchMedia('(hover:hover)').matches)F.t.focus()}else{f.contentWindow.focus()}};
$('.ya').onclick=()=>ac(true);$('.yx').onclick=()=>ac(false);addEventListener('keydown',e=>{if(e.key==='Escape')ac(false)});[F.t,F.e].forEach(i=>i.addEventListener('input',()=>i.classList.remove('er1')));
F.onsubmit=async e=>{e.preventDefault();const t=F.t.value.trim(),a=F.e.value.trim(),g=$('.yg'),o=$('.ym'),x=t.length<3,z=!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(a);F.t.classList.toggle('er1',x);F.e.classList.toggle('er1',z);if(x)return F.t.focus();if(z){o.textContent=en?'Please check the email.':'E-posta adresine bir daha bakar mısınız?';return F.e.focus()}
g.disabled=true;o.textContent='';try{await fetch('https://script.google.com/macros/s/AKfycbye0Zpe5Z7f54lfUKxkFFnsA2PIFEA-GQOV9FIqgngpYXXlDANsNLnZMUmUfoxh_6Jwfw/exec',{method:'POST',mode:'no-cors',body:new URLSearchParams({need:m.title+(s?', sayfa '+s:'')+'\n\n'+t,email:a,site:'',svc:'kitap yorumu: '+m.title,type:s?'sayfa '+s:'',fix:'',lang:en?'en':'tr',page:'/k/'+id,company_fax:F.company_fax.value})});
N.push([s,t]);yaz(L,JSON.stringify(N.slice(-30)));yaz('ni-y-mail',a);liste();F.t.value='';o.textContent=en?'Thank you, we have your comment.':'Teşekkürler, yorumunuz bize ulaştı.'}catch(r){o.textContent=en?'Could not send. Please write to hello@netideas.studio':'Gönderilemedi. hello@netideas.studio adresine yazar mısınız?'}g.disabled=false};
y.hidden=false}
