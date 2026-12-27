/* runs first inside the booklet: a picture path is answered with the decrypted picture */
(()=>{const al=parent.__al,P={test:v=>parent.__var(v)},I=HTMLImageElement.prototype,D=Object.getOwnPropertyDescriptor(I,'src'),dc=I.decode,sa=Element.prototype.setAttribute;
const ver=(g,v)=>{g.__p=v;const q=g.__w=al(v).then(u=>{if(g.__p===v)D.set.call(g,u)}).catch(()=>{})};
Object.defineProperty(I,'src',{configurable:true,enumerable:true,get(){return D.get.call(this)},set(v){v=String(v);if(P.test(v))ver(this,v);else{this.__p=null;D.set.call(this,v)}}});
I.decode=function(){return this.__w?this.__w.then(()=>dc.call(this)):dc.call(this)};
const bak=n=>{if(n.nodeType!==1)return;for(const g of n.matches('img[data-k]')?[n]:n.querySelectorAll('img[data-k]')){const v=g.dataset.k;g.removeAttribute('data-k');ver(g,v)}};
new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)bak(n)}).observe(document,{childList:true,subtree:true})})();
