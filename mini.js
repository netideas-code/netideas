/* the one blue card of a page: a free look at the site and the quote, asked for in one step.
   Every "get a quote" key of the page leads to it, and while it is on the screen the key in the header steps aside */
(function(){
  var R=document.documentElement,en=R.lang==='en',U='https://script.google.com/macros/s/AKfycbye0Zpe5Z7f54lfUKxkFFnsA2PIFEA-GQOV9FIqgngpYXXlDANsNLnZMUmUfoxh_6Jwfw/exec',mm=window.matchMedia||function(){return{}};
  [].forEach.call(document.querySelectorAll('.mf'),function(f){
    var c=f.parentNode,o=c.querySelector('.msg'),b=f.querySelector('button'),s=f.elements.site,m=f.elements.email,n=(en?f.dataset.en:f.dataset.tr)||'';
    if(en){s.placeholder='Your site, if any';m.placeholder='Your email'}
    [s,m].forEach(function(i){i.addEventListener('input',function(){i.classList.remove('err')})});
    f.addEventListener('submit',function(e){
      e.preventDefault();if(f.elements.company_fax.value||b.disabled)return;
      var q=s.value.trim().replace(/^https?:\/\//i,'').replace(/\/+$/,''),a=m.value.trim(),sok=!q||/^[^\s@]+\.[^\s@]{2,}$/.test(q),mok=/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(a);
      s.classList.toggle('err',!sok);m.classList.toggle('err',!mok);if(!sok){s.focus();return}if(!mok){m.focus();return}
      b.disabled=true;
      var t=en?(n?n+' quote':'Quote')+(q?' and a free first look: '+q:' (no site yet)'):(n?n+' teklifi':'Teklif')+(q?' ve ücretsiz ön bakış: '+q:' (sitesi yok)');
      fetch(U,{method:'POST',mode:'no-cors',body:new URLSearchParams({need:t,email:a,site:q,svc:(f.dataset.en?f.dataset.en+', ':'')+'mini audit',type:'first look',fix:'',lang:en?'en':'tr',page:location.pathname,company_fax:''})}).then(function(){
        f.classList.add('done');f.style.display='none';c.querySelector('.ms').hidden=true;
        o.textContent=en?(q?'Got it. We will look at '+q+' and send the note and the quote to '+a+'.':'Got it. We will write to '+a+'.'):(q?'Aldık. '+q+' sitesine bakıp notu ve teklifi '+a+' adresine göndereceğiz.':'Aldık. '+a+' adresine yazacağız.');o.hidden=false;
      },function(){b.disabled=false;o.textContent=en?'Could not send. Please write to hello@netideas.studio':'Gönderilemedi. Lütfen hello@netideas.studio adresine yazın.';o.hidden=false});
    });
  });
  var K=document.querySelector('.mini');if(!K)return;
  var calm=mm('(prefers-reduced-motion: reduce)').matches,fine=mm('(hover: hover) and (pointer: fine)').matches;
  function git(){K.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});if(fine)setTimeout(function(){var i=K.querySelector('input');if(i&&i.offsetParent)i.focus({preventScroll:true})},calm?0:750)}
  [].forEach.call(document.querySelectorAll('.tools .pill.solid,.mfoot .cta'),function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();setTimeout(git,30)})});
  if(window.IntersectionObserver)new IntersectionObserver(function(e){R.classList.toggle('kart',e[e.length-1].intersectionRatio>.4)},{threshold:[0,.4,.41,1]}).observe(K);
})();
