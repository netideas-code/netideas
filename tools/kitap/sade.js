/* the plain Net Ideas viewer, for books that come as a PDF or as page pictures */
(async function(){
  const $=s=>document.querySelector(s),B=window.BOOK||{},st=$('.st'),bk=$('.bk'),zm=$('.zm'),L=$('.pg.l'),R=$('.pg.r'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const en=!/^tr/i.test(navigator.language||'')&&!B.tr;if(en){document.documentElement.lang='en';document.querySelectorAll('[data-en]').forEach(e=>{e.textContent=e.dataset.en});document.querySelectorAll('[data-enl]').forEach(e=>e.setAttribute('aria-label',e.dataset.enl))}
  const M=B;
  const N=M.n,A=M.w/M.h,C=new Map();document.title=M.title+' | Net Ideas';$('h1').textContent=M.title;
  function src(n){if(!C.has(n))C.set(n,Promise.resolve(B.pages(n)));return C.get(n)}
  const E=new Map();
  function pic(n){if(n<1||n>N)return null;let i=E.get(n);if(!i){i=new Image();i.alt=(en?'Page ':'Sayfa ')+n;i.draggable=false;i.ok=src(n).then(u=>{i.src=u;return i.decode()}).catch(()=>{});E.set(n,i)}return i}
  function copy(n){const i=pic(n);if(!i)return null;const c=i.cloneNode();c.alt='';return c}
  let two,at=0,busy=0,wait=0,big=0;
  const start=()=>{const h=+((location.hash.split('.')[1]||'').replace('s',''));return h>=1&&h<=N?h:1};
  const pages=k=>two?[k*2,k*2+1]:[0,k+1],last=()=>two?Math.floor(N/2):N-1,idx=p=>two?Math.floor(p/2):p-1,now=()=>two?Math.max(1,at*2):at+1;
  function fit(){const p=now(),w=st.clientWidth,h=st.clientHeight,t=w>820&&w/h>1.05;if(two===undefined||t!==two){const q=two===undefined?start():p;two=t;at=idx(q)}
    const pad=w<760?22:0,ph=Math.min(h-14,(w-(two?200:pad*2))/(two?2*A:A));bk.style.height=ph+'px';bk.style.width=ph*A*(two?2:1)+'px';bk.className='bk '+(two?'two':'one');draw()}
  function put(el,n){const i=pic(n);el.classList.toggle('no',!i);if(i){if(el.firstChild!==i)el.replaceChildren(i)}else el.replaceChildren()}
  function shift(k){bk.style.transform=two?(k===0?'translateX(-25%)':k===last()&&N%2===0?'translateX(25%)':''):''}
  function draw(){const [a,b]=pages(at);put(L,a);put(R,b);shift(at);const s=[a,b].filter(n=>n>=1&&n<=N);$('.no0').textContent=s.join('–')+' / '+N;$('.pv').disabled=at===0;$('.nx').disabled=at===last();
    for(const d of [1,-1,2])pages(at+d).forEach(n=>pic(n));for(const [n,i] of E)if(Math.abs(n-now())>12&&!i.isConnected){E.delete(n)}}
  async function turn(d){if(big)zoom();if(busy){wait=d;return}const to=at+d;if(to<0||to>last())return;busy=1;const [a,b]=pages(at),[c,e]=pages(to);await Promise.race([Promise.all([c,e].map(n=>(pic(n)||{}).ok)),new Promise(r=>setTimeout(r,1500))]);
    if(!calm){const f=document.createElement('div');f.className='lf';const x=document.createElement('div'),y=document.createElement('div');x.className='a';y.className='b';f.append(x,y);
      const fr=two?(d>0?b:e):(d>0?b:e),ba=two?(d>0?c:a):0;const i=copy(fr),j=ba?copy(ba):null;if(i)x.append(i);if(j)y.append(j);await Promise.all([i,j].map(z=>z&&z.decode&&z.decode().catch(()=>{})));
      bk.append(f);if(two){if(d>0)put(R,e);else put(L,c)}else if(d>0)put(R,e);shift(to);
      const k=two?[['rotateY(0)','rotateY(-180deg)']][0]:['rotateY(0)','rotateY(-105deg)'];if(d<0)k.reverse();
      await f.animate({transform:k},{duration:two?680:460,easing:'cubic-bezier(.42,.05,.25,1)',fill:'both'}).finished;at=to;draw();await Promise.all([L,R].map(p=>p.firstChild&&p.firstChild.decode?p.firstChild.decode().catch(()=>{}):0));f.remove()}
    else{at=to;draw()}
    busy=0;if(wait){const q=wait;wait=0;turn(q)}}
  function jump(p){if(big)zoom();at=Math.min(last(),Math.max(0,idx(p)));draw()}
  /* a click on a page brings it closer, the pointer moves it */
  function zoom(e){big=big?0:1;st.classList.toggle('big',!!big);if(big)pan(e);else zm.style.transform=''}
  function pan(e){const r=st.getBoundingClientRect(),z=2.1,x=e.clientX-r.left,y=e.clientY-r.top;zm.style.transform=`translate(${x*(1-z)}px,${y*(1-z)}px) scale(${z})`}
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;if(fine){bk.classList.add('zo');zm.classList.add('zo');bk.addEventListener('click',e=>{if(!busy)zoom(e)});st.addEventListener('pointermove',e=>{if(big)pan(e)})}
  let sx=0,sy=0;st.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:0;sy=e.touches[0].clientY},{passive:true});
  st.addEventListener('touchend',e=>{if(!sx||false)return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y)*1.4)turn(x<0?1:-1);else if(Math.abs(x)<8&&Math.abs(y)<8)turn(e.changedTouches[0].clientX>innerWidth*.35?1:-1)},{passive:true});
  $('.pv').onclick=()=>turn(-1);$('.nx').onclick=()=>turn(1);
  addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' ')turn(1);else if(e.key==='ArrowLeft')turn(-1);else if(e.key==='Home')jump(1);else if(e.key==='End')jump(N);else if(e.key==='Escape'){$('.gr').classList.remove('on');if(big)zoom()}});
  const fs=$('.fs');if(!document.fullscreenEnabled)fs.remove();else fs.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  /* all pages at a glance: one picture holds the small ones */
  const G=$('.gr'),O=$('.gr ol');let made=0;
  $('.al').onclick=async()=>{G.classList.add('on');if(made)return;made=1;const u=await parent.__al(B.sheet),K=M.cols,Q=Math.ceil(N/K);
    for(let n=1;n<=N;n++){const li=document.createElement('li'),b=document.createElement('button'),i=document.createElement('i'),c=(n-1)%K,r=Math.floor((n-1)/K);i.style.cssText=`aspect-ratio:${A};background-image:url("${u}");background-size:${K*100}% ${Q*100}%;background-position:${K>1?c/(K-1)*100:0}% ${Q>1?r/(Q-1)*100:0}%`;b.append(i,document.createTextNode(n));b.onclick=()=>{G.classList.remove('on');jump(n)};li.append(b);O.append(li)}};
  $('.gr>button').onclick=()=>G.classList.remove('on');
  addEventListener('resize',()=>{if(big)zoom();fit()});fit();
})();
