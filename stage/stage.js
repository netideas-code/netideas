(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var sec=document.getElementById('what'),h2=sec.querySelector('.we'),ul=sec.querySelector('.services'),lis=[].slice.call(ul.children);
var sp=document.createElement('div');sp.className='fxsp';h2.after(sp);
var lay=document.createElement('div');lay.className='fxl';lay.setAttribute('aria-hidden','true');sec.appendChild(lay);
var NS='http://www.w3.org/2000/svg',OUT='cubic-bezier(.16,1,.3,1)',INOUT='cubic-bezier(.65,0,.35,1)',BACK='cubic-bezier(.34,1.56,.64,1)';
var PHONE=false,BASE='stage/';
var cur=-1,root=null,timers=[],raf=0,R={},side=true;
var tr=function(a,b){return document.documentElement.classList.contains('en')?b:a};
function E(cls,css,html,par,tag){var e=document.createElement(tag||'div');if(cls)e.className=cls;if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e}
function S(n,at,par){var e=document.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function an(e,kf,d,dl,ez,o){return e.animate(kf,Object.assign({duration:d,delay:dl||0,easing:ez||OUT,fill:'both'},o||{}))}
function T(f,ms){timers.push(setTimeout(f,ms))}
function rnd(a,b){return a+Math.random()*(b-a)}
function measure(){
  var s=sec.getBoundingClientRect(),h=h2.getBoundingClientRect(),u=ul.getBoundingClientRect(),fs=parseFloat(getComputedStyle(sec).fontSize);
  side=getComputedStyle(sec).gridTemplateColumns.split(' ').length>1;sp.style.display=side||!PHONE?'none':'block';
  if(side){R={x0:Math.max(-s.left+24,h.left-s.left-60),x1:u.left-s.left-34,y0:h.bottom-s.top+10,y1:u.bottom-s.top}}
  else{var q=sp.getBoundingClientRect();u=ul.getBoundingClientRect();R={x0:q.left-s.left,x1:q.right-s.left,y0:q.top-s.top,y1:q.bottom-s.top}}
  R.w=R.x1-R.x0;R.h=R.y1-R.y0;R.s=Math.min(R.w/560,R.h/420);R.ox=R.x0+(R.w-560*R.s)/2;R.oy=R.y0+(R.h-420*R.s)/2;R.fs=fs}
function dash(i){var s=sec.getBoundingClientRect(),q=lis[i].querySelector('.w').getBoundingClientRect(),a=lis[i].querySelector('.b');
  /* the rule sits on the baseline: measure it with a probe so it is exact at every size */
  var p=document.createElement('span');p.style.cssText='display:inline-block;width:0;height:0';a.insertBefore(p,a.firstChild);var y=p.getBoundingClientRect().bottom-s.top;p.remove();
  var hh=R.fs*.085;return{x:q.left-s.left,y:y+R.fs*.04-hh,w:R.fs*.42,h:hh}}
/* the blue rule leaves the list (a copy: the list keeps its own) and lands in the scene */
function fly(i,x,y,w,h,then){var d=dash(i),X=R.ox+x*R.s,Y=R.oy+y*R.s,W=w*R.s,H=h*R.s,b=E('fxd','left:0;top:0;width:'+d.w+'px;height:'+d.h+'px',null,root),mx=side?d.x-60:d.x,my=side?(d.y+Y)/2:Y;
  an(b,[{transform:'translate('+d.x+'px,'+d.y+'px)',width:d.w+'px',height:d.h+'px'},{transform:'translate('+X+'px,'+Y+'px)',width:W+'px',height:H+'px'}],460,0,INOUT);T(then,430);return b}
function scene(){return E('fxs','left:'+R.ox+'px;top:'+R.oy+'px;transform:scale('+R.s+')',null,root)}

function frames(g,list,hold,wipe,css){var t=E('tl','left:0;top:0;width:560px;height:420px;'+(css||''),null,g),els=list.map(function(n){var e=E('ph0','',null,t,'img');e.src=BASE+'a/'+n+'.webp';e.style.opacity=0;return e}),z=1,k=0;
  (function go(){var e=els[k%els.length];e.style.zIndex=++z;e.style.opacity=1;if(wipe){an(e,[{clipPath:'inset(100% 0 0 0)',scale:1.12},{clipPath:'inset(0 0 0 0)',scale:1}],620,0,INOUT);e.animate([{transform:'scale(1)'},{transform:'scale(1.045)'}],{duration:hold+700,delay:0,easing:'linear',fill:'both'})}k++;T(go,hold)})();return t}
/* 2: one letter, drawn, inked, pressed, stitched, carved, chalked */
function idLet(i){var g=scene(),t=E('tl','left:0;top:0;width:560px;height:420px',null,g),f=E('ph0','',null,t,'img');f.src=BASE+'a/a1.webp';an(f,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],760,300,'steps(18)');
  var u=fly(i,0,405,560,15,function(){an(u,[{opacity:1},{opacity:0}],300,120)});
  T(function(){frames(g,['a2','a3','a4','a6','a5','a7','a1'],520,false)},1500)}
var HP='<path d="M12 20.500S3.500 15.500 3.500 9.300A4.700 4.700 0 0 1 12 6.600a4.700 4.700 0 0 1 8.500 2.700c0 6.200-8.500 11.200-8.500 11.200z"/>',HS='<svg viewBox="0 0 24 24">'+HP+'</svg>',EMO=['😍','👏','😂','🙌','💙','🤩'];
function tap(par,w,h){var e=E('ht','left:'+(w/2-49)+'px;top:'+(h/2-49)+'px;z-index:3',HS,par);an(e,[{opacity:0,scale:0,rotate:'-16deg'},{opacity:1,scale:1.2,rotate:'6deg',offset:.3},{opacity:1,scale:1,rotate:'0deg',offset:.7},{opacity:0,scale:1.4}],900,0,'ease-out');T(function(){e.remove()},920)}
function pill(g,x,y,to,life){var p=E('lk','left:'+x+'px;top:'+y+'px;z-index:9',HS+'<b>1</b>',g),b=p.querySelector('b');an(p,[{opacity:0,scale:0},{opacity:1,scale:1}],420,120,BACK);(function c(n){b.textContent=Math.min(n,to);if(n<to)T(function(){c(n+Math.max(1,Math.round(to/13)))},55)})(1);T(function(){an(p,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-34px)'}],340,0,'ease-in');T(function(){p.remove()},360)},life)}
function rise(g,x,y,n,L){L=L||EMO;for(var z=0;z<n;z++){var hrt=z%3===1,e=E(hrt?'eh':'em','left:'+(x+rnd(-26,26))+'px;top:'+y+'px;z-index:8;'+(hrt?'':'font-size:'+rnd(32,58)+'px'),hrt?HS:L[z%L.length],g),s=rnd(-34,34);(function(e){an(e,[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'translate('+s*.5+'px,-50px) rotate('+s*.5+'deg)',offset:.2},{opacity:1,transform:'translate('+-s*.5+'px,-140px) rotate('+-s*.4+'deg)',offset:.65},{opacity:0,transform:'translate('+s+'px,-230px)'}],rnd(1500,2200),z*90,'cubic-bezier(.25,.6,.5,1)');T(function(){e.remove()},2600)})(e)}}
/* 2: one photograph at a time, thumbed through */
function soSwipe(i){var g=scene(),N=['g7','d3','e7','k7','d8','a1','f1','h9'],EM=[['😮','💙','👏'],['😎','🐱','😂'],['🛼','💖','✨'],['🐐','😂','👀'],['😜','💚','👅'],['🕺','💚','👏'],['🍿','😋','💖'],['🪩','💜','🎶']],W=280,H=386,bx=E('','position:absolute;left:0;top:-14px;width:560px;height:434px;overflow:hidden',null,g),els=N.map(function(n){return E('wp','position:absolute;left:140px;top:22px;border-radius:26px;width:'+W+'px;height:'+H+'px;background-image:url('+BASE+'p/'+n+'.webp)',null,bx)}),c=0;
  function pos(d){return'translateX('+(d*178)+'px) scale('+(d?.72:1)+') rotate('+(d*9+(d?0:-2))+'deg)'}
  els.forEach(function(e,n){var d=Math.min(n,2);e.style.zIndex=9-n;an(e,[{opacity:0,transform:'translateY(160px) scale(.6)'},{opacity:d>1?0:1,transform:pos(d)}],800,260+n*70)});
  var u=fly(i,230,405,100,8,function(){});
  function beat(){tap(els[c],W,H);pill(g,c%2?70:378,c%2?70:110,[48,96,27,64,82,39,71,53][c],1050);rise(g,c%2?430:96,330,7,EM[c])}
  T(beat,1050);(function nx(){T(function(){var o=c;c=(c+1)%N.length;els.forEach(function(e,n){var rel=(n-c+N.length)%N.length,d=rel===0?0:rel===1?1:rel===N.length-1?-1:2;e.style.zIndex=d===0?7:d===2?1:5;
      var from=getComputedStyle(e);e.animate([{transform:from.transform,opacity:from.opacity},{transform:pos(d===2?1.6:d),opacity:d===2?0:1}],{duration:620,easing:'cubic-bezier(.3,1.45,.5,1)',fill:'both'})});T(beat,420);nx()},1900)})()}

/* ============ 1 · stage */
var ST=[
function(i){var g=scene(),n=34,path=S('path',{d:'M44 366C150 366 170 250 270 236S420 190 506 66',fill:'none'},S('svg',{width:560,height:420},g)),L=path.getTotalLength(),ds=[];
  for(var k=0;k<n;k++){var p=path.getPointAtLength(L*k/(n-1)*.985),e=E('dt','left:'+(p.x-6)+'px;top:'+(p.y-6)+'px',null,g),y=rnd(24,396)-p.y;ds.push([e,y]);
    an(e,[{opacity:0,transform:'translateY('+y+'px) scale(0)'},{opacity:1,transform:'translateY('+y+'px) scale(1)'}],420,k*12,BACK)}
  fly(i,490,40,60,12,function(){});
  T(function(){ds.forEach(function(d,k){an(d[0],[{transform:'translateY('+d[1]+'px)'},{transform:'translateY(0)'}],900,k*22,INOUT)});
    an(E('ml','left:28px;top:384px',tr('bugün','today'),g),[{opacity:0},{opacity:1}],400,900);an(E('ml bl','left:490px;top:10px',tr('hedef','goal'),g),[{opacity:0},{opacity:1}],400,1500)},1000);
  T(function(){(function run(){ds.forEach(function(d,k){d[0].animate([{background:'#111',transform:'scale(1)'},{background:'#0B3BFF',transform:'scale(1.9)'},{background:'#111',transform:'scale(1)'}],{duration:460,delay:k*34})});T(run,1900)})()},2850)},
idLet,
function(i){var g=scene(),b=E('bw','left:60px;top:34px',null,g);for(var k=0;k<3;k++)E('bd','left:'+(16+k*16)+'px',null,b);
  an(b,[{opacity:0,transform:'translateY(40px) scale(.92)'},{opacity:1,transform:'none'}],560,260);
  var pr=fly(i,60,72,2,6,function(){an(pr,[{width:2*R.s+'px'},{width:440*R.s+'px'}],900,0,INOUT);});T(function(){an(pr,[{opacity:1},{opacity:0}],250)},1500);
  [[24,64,240,34,'#111'],[24,110,180,12,'#D9D9D5'],[24,130,150,12,'#D9D9D5'],[24,162,92,30,'#0B3BFF'],[284,64,132,128,'#C9C9C4'],[24,216,120,74,'#ECECE8'],[160,216,120,74,'#ECECE8'],[296,216,120,74,'#ECECE8']].forEach(function(c,k){var e=E('bk','left:'+c[0]+'px;top:'+c[1]+'px;width:'+c[2]+'px;height:'+c[3]+'px;background:'+c[4],null,b);an(e,[{opacity:0,transform:'translate('+rnd(-90,90)+'px,'+rnd(60,140)+'px) rotate('+rnd(-20,20)+'deg)'},{opacity:1,transform:'none'}],620,720+k*75,OUT)});
  T(function(){an(b,[{transform:'none',opacity:1},{transform:'translate(0,-20px) scale(.1)',opacity:0}],520,0,INOUT);
    var sb=E('sb','left:60px;top:30px',null,g),tx=E('','',null,sb,'span'),w=tr('en iyi_','the best_'),n=0;an(sb,[{opacity:0,transform:'translateY(-16px)'},{opacity:1,transform:'none'}],420,180);
    (function ty(){tx.textContent=w.slice(0,n++);if(n<=w.length)T(ty,55)})();
    var rows=[],Y=function(p){return 104+p*76};for(var k=0;k<4;k++){var r=E('rs'+(k===3?' me':''),'left:60px;top:0','<b></b><i></i><i></i>',g);rows.push(r);r._p=k;r._n=E('rn','left:20px;top:'+(Y(k)+20)+'px',k+1,g);an(r._n,[{opacity:0},{opacity:1}],300,300+k*70);an(r,[{opacity:0,transform:'translateY('+(Y(k)+30)+'px)'},{opacity:1,transform:'translateY('+Y(k)+'px)'}],420,300+k*70)}
    [2,1,0].forEach(function(p,z){T(function(){var me=rows[3],o=rows.filter(function(r){return r!==me&&r._p===p})[0];an(me,[{transform:'translateY('+Y(me._p)+'px) scale(1.04)'},{transform:'translateY('+Y(p)+'px) scale('+(p?1.04:1)+')'}],440,0,INOUT);an(o,[{transform:'translateY('+Y(p)+'px)'},{transform:'translateY('+Y(me._p)+'px)'}],440,0,INOUT);o._p=me._p;me._p=p},1100+z*520)})},2500)},
soSwipe,
function(i){var g=scene(),st=E('oi','left:18px;top:176px;width:76px',null,g,'img');st.src=BASE+'o/star.webp';an(st,[{opacity:0,transform:'scale(0) rotate(-180deg)'},{opacity:1,transform:'none'}],900,900,OUT);
  var q=E('ch me','right:14px;top:44px','',g),a=E('ch','left:112px;top:166px','',g),Q=tr('Hangi markayı önerirsin?','Which brand do you recommend?'),n=0;an(q,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],420,300);
  (function ty(){T(function(){q.textContent=Q.slice(0,++n);if(n<Q.length)ty();else T(ans,650)},n?34:420)})();
  var c=fly(i,130,206,44,10,function(){});a.style.opacity=0;
  c.animate([{opacity:1},{opacity:.15}],{duration:420,iterations:6,direction:'alternate',delay:500});
  function ans(){an(c,[{opacity:1},{opacity:0}],120);a.style.opacity=1;var W=tr('Birkaç iyi seçenek var. Ama en çok öne çıkan','There are a few good options. The one that stands out is').split(' '),k=0;
    (function nx(){if(k<W.length){var s=E('','',W[k++]+' ',a,'span');an(s,[{opacity:0},{opacity:1}],220);T(nx,95)}else{var b=E('hl','',tr('senin markan.','your brand.'),a,'span');an(b,[{backgroundSize:'0 100%',color:'#0B3BFF'},{backgroundSize:'100% 100%',color:'#fff'}],620,120,INOUT);an(st,[{transform:'none'},{transform:'rotate(180deg) scale(1.35)'},{transform:'rotate(360deg)'}],1100,100,INOUT)}})()}},
function(i){var g=scene(),m=E('oi','left:8px;top:112px;width:170px;rotate:-90deg',null,g,'img');m.src=BASE+'o/magnet.webp';an(m,[{opacity:0,transform:'translateY(160px)'},{opacity:1,transform:'none'}],620,120,BACK);
  var Tt=[[tr('Web sitesi istiyoruz','We need a website'),0],[tr('Fiyat alabilir miyiz?','Can we get a quote?'),1],[tr('Yarın konuşalım mı?','Can we talk tomorrow?'),2],[tr('Logomuzu yenileyelim','Let us redo our logo'),3]];
  var f=fly(i,196,226,60,10,function(){an(f,[{opacity:1},{opacity:0}],260)});
  Tt.forEach(function(t,k){var c=E('nt','left:204px;top:'+(26+k*94)+'px','<b>'+tr('yeni talep','new lead')+'<u>_</u></b><span>'+t[0]+'</span>',g),fx=rnd(-90,10),fy=side?(k%2?1:-1)*rnd(170,260):-rnd(30,60)*(k+1)*.5;
    an(c,[{opacity:0,transform:'translate('+fx+'px,'+fy+'px) rotate('+rnd(-50,50)+'deg) scale(.6)'},{opacity:1,transform:'translate('+fx*.72+'px,'+fy*.7+'px) rotate('+rnd(-25,25)+'deg) scale(.9)',offset:.45,easing:'cubic-bezier(.7,0,1,.6)'},{opacity:1,transform:'none'}],900,650+k*560,'linear');
    T(function(){m.animate([{translate:'0 0'},{translate:'-12px 0'},{translate:'4px 0'},{translate:'0 0'}],{duration:320,easing:'ease-out'});c.animate([{scale:'1.04 .94'},{scale:'1'}],{duration:260,easing:'ease-out'})},1545+k*560)})}
];

/* ============ conductor */
function stop(){timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf);if(root){var o=root;if(o._out)o._out();else an(o,[{opacity:1},{opacity:0}],200,0,'linear');setTimeout(function(){o.remove()},o._out?520:210)}root=null;cur=-1}
function play(i){if(i===cur)return;stop();measure();if(!side&&!PHONE)return;cur=i;root=E('fxr','',null,lay);ST[i](i)}
var auto=0,hov=-1,at=0,seen=true;
function fx(i){lis.forEach(function(l,k){l.classList.toggle('fx',k===i)})}
function loop(i){clearTimeout(at);if(!seen||(!side&&!PHONE))return;play(i);fx(i);at=setTimeout(function(){loop((i+1)%6)},i===1||i===3?8600:6000)}
function rest(ms){clearTimeout(at);at=setTimeout(function(){loop((Math.max(0,auto)))},ms)}
lis.forEach(function(l,i){var a=l.querySelector('a');
  a.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;hov=i;clearTimeout(at);fx(-1);play(i)});
  a.addEventListener('pointerleave',function(e){if(e.pointerType==='touch')return;hov=-1;auto=(i+1)%6;setTimeout(function(){if(hov<0&&cur===i){stop()}},90);rest(3500)});
  a.addEventListener('focus',function(){if(a.matches(':focus-visible')){clearTimeout(at);fx(-1);play(i)}})});
/* phone: the scene itself is swiped left or right; the list below keeps its plain tap */
var sx=null;sp.addEventListener('pointerdown',function(e){sx=e.clientX});
addEventListener('pointerup',function(e){if(sx===null)return;var d=e.clientX-sx;sx=null;if(Math.abs(d)>28)loop(((cur<0?0:cur)+(d<0?1:5))%6)});addEventListener('pointercancel',function(){sx=null});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var c=cur;measure();if(c>=0){stop();loop(c)}},200)});
new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!seen){seen=true;rest(300)}else if(!v&&seen){seen=false;clearTimeout(at);stop();fx(-1)}},{threshold:.15}).observe(sec);
var START=function(){measure();if(side||PHONE){'a1 a2 a3 a4 a5 a6 a7'.split(' ').map(function(n){return'a/'+n}).concat('g7 d3 e7 k7 d8 a1 f1 h9'.split(' ').map(function(n){return'p/'+n})).forEach(function(n){new Image().src=BASE+n+'.webp'});rest(300)}};
/* after the intro has landed */
(function wait(){if(document.documentElement.classList.contains('ready'))setTimeout(function(){(document.fonts?document.fonts.ready:Promise.resolve()).then(START)},1300);else setTimeout(wait,120)})();
})();
