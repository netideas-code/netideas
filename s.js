/* Net Ideas: visit counter. No cookies, no IP address, no personal data. */
(function(){
var A='https://script.google.com/macros/s/AKfycbye0Zpe5Z7f54lfUKxkFFnsA2PIFEA-GQOV9FIqgngpYXXlDANsNLnZMUmUfoxh_6Jwfw/exec',h=location.hostname,q=new URLSearchParams(location.search);
try{if(q.get('ben')==='1')localStorage.setItem('ni-ben','1');if(q.get('ben')==='0')localStorage.removeItem('ni-ben')}catch(e){}
var me=false;try{me=localStorage.getItem('ni-ben')==='1'}catch(e){}
if(!/(^|\.)netideas\.studio$/.test(h)||me||navigator.webdriver||/bot|crawl|spider|lighthouse|headless/i.test(navigator.userAgent))return;
function send(ev,x,last){try{var ref='';try{ref=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):''}catch(e){}
 var first='';try{if(!sessionStorage.getItem('ni-v')){sessionStorage.setItem('ni-v','1');first='1'}}catch(e){}
 if(ref===h)ref='';
 var B=new URLSearchParams({ev:ev,p:location.pathname.replace(/^\/en(\/|$)/,'/')||'/',l:document.documentElement.lang,r:q.get('utm_source')||ref,d:innerWidth<700?'telefon':innerWidth<1100?'tablet':'masaüstü',f:first,x:x||''});if(last&&navigator.sendBeacon&&navigator.sendBeacon(A,B))return;
 fetch(A,{method:'POST',mode:'no-cors',keepalive:true,body:B}).catch(function(){})}catch(e){}}
send('view');
/* forms: that one was begun, and the last step if it is left. Never what was typed */
[].forEach.call(document.querySelectorAll('.qf,.fa,.mf'),function(f){var n=f.classList.contains('qf')?'teklif':'mini analiz',k=0,S=['','yazdı','e-posta','gönder'];
 function up(j){if(!k)send('form_basladi',n);if(j>k)k=j}
 f.addEventListener('input',function(e){var t=e.target;if(t.name==='company_fax')return;up(t.type==='email'||t.name==='email'||t.closest('.em')?2:1)});
 f.addEventListener('click',function(e){if(e.isTrusted&&e.target.closest('.tile,.sg'))up(1)});
 f.addEventListener('submit',function(){if(k)k=3});
 addEventListener('pagehide',function(){if(k&&!f.classList.contains('done')){send('form_birakti',n+': '+S[k],1);k=0}})});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var u=a.getAttribute('href')||'';
 if(/(^|\/)contact(\?|#|$)/.test(u)&&!/(^|\/)contact$/.test(location.pathname))send('teklif_tik',(u.match(/s=(\w+)/)||[])[1]);
 else if(/^mailto:|mail\.google|outlook/.test(u))send('mail_tik');
 else if(/wa\.me|whatsapp/.test(u))send('whatsapp_tik')},true);
})();
