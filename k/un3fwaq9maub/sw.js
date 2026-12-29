/* Net Ideas private pages. Files here are encrypted; the key is the part of the link after #. This worker answers s/ with the decrypted files, one by one, when the page asks for them. */
const S=new URL(registration.scope).pathname,KOK=S.replace(/s\/$/,''),KAP='ni-portal'+KOK;let D;
const yukle=async()=>{if(D)return D;const c=await caches.open(KAP),r=await c.match(KOK+'durum');if(!r)return null;return D=await hazir(await r.json())};
const hazir=async o=>({files:o.files,key:await crypto.subtle.importKey('raw',Uint8Array.from(atob(o.key),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt'])});
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('message',e=>e.waitUntil((async()=>{try{D=await hazir(e.data);try{await(await caches.open(KAP)).put(KOK+'durum',new Response(JSON.stringify(e.data)))}catch(x){}e.ports[0].postMessage(1)}catch(x){e.ports[0].postMessage(0)}})()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin===location.origin&&u.pathname.startsWith(S))e.respondWith(ver(decodeURIComponent(u.pathname.slice(S.length))||'index.html',e.request))});
async function ver(p,q){const d=await yukle(),f=d&&(d.files[p]||d.files[p+'.html']);if(!f)return new Response('',{status:404});
 let r=await fetch(KOK+f[0]+'.bin',{cache:'force-cache'});if(!r.ok)r=await fetch(KOK+f[0]+'.bin',{cache:'reload'});if(!r.ok)return new Response('',{status:502});
 const b=await r.arrayBuffer(),v=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},d.key,new Uint8Array(b,12)),h={'Content-Type':f[1],'Cache-Control':'no-cache','Referrer-Policy':'no-referrer','Accept-Ranges':'bytes'};
 const a=/^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range')||'');if(!a)return new Response(v,{headers:h});
 const s=+a[1],t=Math.min(a[2]?+a[2]:v.byteLength-1,v.byteLength-1);return new Response(v.slice(s,t+1),{status:206,headers:{...h,'Content-Range':`bytes ${s}-${t}/${v.byteLength}`}})}
