(()=>{var Gl=0,sc=1,Hl=2;var Ys=1,zl=2,As=3,Dn=0,en=1,cn=2,Hi=0,bs=1,rc=2,ac=3,oc=4,Gn=5;var Ti=100,Vl=101,Wl=102,ql=103,cc=104,js=200,gn=201,Kl=202,Ql=203,Di=204,wn=205,Xl=206,Yl=207,jl=208,lc=209,Jl=210,Zl=211,$l=212,eh=213,th=214,Vr=0,Wr=1,qr=2,cs=3,Kr=4,Qr=5,Xr=6,Yr=7,hc=0,nh=1,ih=2,Rn=0,uc=1,dc=2,fc=3,pc=4,mc=5,gc=6,Js=7;var vc=300,ui=301,Ri=302,Zs=303,$s=304,jr=1e3,an=1001,ls=1002,Nt=1003,Ea=1004;var xc=1005;var Vt=1006,sh=1007;var Hn=1008;var vn=1009,Ac=1010,bc=1011,ys=1012,Ma=1013,zn=1014,Fn=1015,mn=1016,wa=1017,Ca=1018,zi=1020,yc=35902,_c=35899,Ec=1021,Mc=1022,xn=1023,Xn=1026,Jn=1027,wc=1028,Sa=1029,Fi=1030,Ba=1031;var Ta=1033,er=33776,tr=33777,nr=33778,ir=33779,Da=35840,Ra=35841,Fa=35842,Ia=35843,Pa=36196,La=37492,Ua=37496,Na=37488,Oa=37489,sr=37490,ka=37491,Ga=37808,Ha=37809,za=37810,Va=37811,Wa=37812,qa=37813,Ka=37814,Qa=37815,Xa=37816,Ya=37817,ja=37818,Ja=37819,Za=37820,$a=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,rr=36285,ro=36286;var Ps=2300,Jr=2301,Gr=2302,Jo=2303,Zo=2400,$o=2401,ec=2402;var rh=3200;var ao=0,ah=1,In="",Zt="srgb",Ls="srgb-linear",Us="linear",Ft="srgb";var Hr=7680;var oh=519,ch=512,lh=513,hh=514,Cc=515,uh=516,dh=517,Sc=518,Bc=519,fh=35044,di=35048;var Tc="300 es",Sn=2e3,hs=2001;function Ou(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ku={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ku.Float16Array=Float16Array);function Gu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=us("canvas");return i.style.display="block",i}var fl={},ds=null;function Dc(...i){let e="THREE."+i.shift();ds?ds("log",e,...i):console.log(e,...i)}function mh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=mh(i);let e="THREE."+i.shift();if(ds)ds("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=mh(i);let e="THREE."+i.shift();if(ds)ds("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in fl||(fl[e]=!0,ut(...i))}function gh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vh={[Vr]:Vr,[qr]:Xr,[Kr]:Kr,[cs]:Qr,[Wr]:Wr,[Xr]:qr,[Yr]:Yr,[Qr]:cs},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,Zr=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Hu(i,e){return(i%e+e)%e}function Bo(i,e,t){return(1-t)*i+t*e}function oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var st=Uc,jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],d=r[a+0],l=r[a+1],x=r[a+2],E=r[a+3];if(u!==E||c!==d||h!==l||f!==x){let m=c*d+h*l+f*x+u*E;m<0&&(d=-d,l=-l,x=-x,E=-E,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T,c=c*p+d*o,h=h*p+l*o,f=f*p+x*o,u=u*p+E*o}else{c=c*p+d*o,h=h*p+l*o,f=f*p+x*o,u=u*p+E*o;let b=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=b,h*=b,f*=b,u*=b}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a],d=r[a+1],l=r[a+2],x=r[a+3];return e[t]=o*x+f*u+c*l-h*d,e[t+1]=c*x+f*d+h*u-o*l,e[t+2]=h*x+f*l+o*d-c*u,e[t+3]=f*x-o*u-c*d-h*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),u=o(r/2),d=c(n/2),l=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*f*u+h*l*x,this._y=h*l*u-d*f*x,this._z=h*f*x+d*l*u,this._w=h*f*u-d*l*x;break;case"YXZ":this._x=d*f*u+h*l*x,this._y=h*l*u-d*f*x,this._z=h*f*x-d*l*u,this._w=h*f*u+d*l*x;break;case"ZXY":this._x=d*f*u-h*l*x,this._y=h*l*u+d*f*x,this._z=h*f*x+d*l*u,this._w=h*f*u-d*l*x;break;case"ZYX":this._x=d*f*u-h*l*x,this._y=h*l*u+d*f*x,this._z=h*f*x-d*l*u,this._w=h*f*u+d*l*x;break;case"YZX":this._x=d*f*u+h*l*x,this._y=h*l*u+d*f*x,this._z=h*f*x-d*l*u,this._w=h*f*u-d*l*x;break;case"XZY":this._x=d*f*u-h*l*x,this._y=h*l*u-d*f*x,this._z=h*f*x+d*l*u,this._w=h*f*u+d*l*x;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],f=t[6],u=t[10],d=n+o+u;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(f-c)*l,this._y=(r-h)*l,this._z=(a-s)*l}else if(n>o&&n>u){let l=2*Math.sqrt(1+n-o-u);this._w=(f-c)/l,this._x=.25*l,this._y=(s+a)/l,this._z=(r+h)/l}else if(o>u){let l=2*Math.sqrt(1+o-n-u);this._w=(r-h)/l,this._x=(s+a)/l,this._y=.25*l,this._z=(c+f)/l}else{let l=2*Math.sqrt(1+u-n-o);this._w=(a-s)/l,this._x=(r+h)/l,this._y=(c+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,f=t._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nc=class Nc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-o*f,this.y=n+c*f+o*h-r*u,this.z=s+c*u+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nc.prototype.isVector3=!0;var ae=Nc,To=new ae,pl=new jn,Oc=class Oc{constructor(e,t,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],u=n[7],d=n[2],l=n[5],x=n[8],E=s[0],m=s[3],p=s[6],b=s[1],T=s[4],B=s[7],D=s[2],w=s[5],g=s[8];return r[0]=a*E+o*b+c*D,r[3]=a*m+o*T+c*w,r[6]=a*p+o*B+c*g,r[1]=h*E+f*b+u*D,r[4]=h*m+f*T+u*w,r[7]=h*p+f*B+u*g,r[2]=d*E+l*b+x*D,r[5]=d*m+l*T+x*w,r[8]=d*p+l*B+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],u=f*a-o*h,d=o*c-f*r,l=h*r-a*c,x=t*u+n*d+s*l;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=u*E,e[1]=(s*h-f*n)*E,e[2]=(o*n-s*a)*E,e[3]=d*E,e[4]=(f*t-s*c)*E,e[5]=(s*r-o*t)*E,e[6]=l*E,e[7]=(n*c-h*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var mt=Oc,Do=new mt,ml=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wu(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var Mt=Wu();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,$r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=us("canvas")),Qi.width=e.width,Qi.height=e.height;let s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Ku=0,Fo=new ae,fn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=Vt,a=Hn,o=xn,c=vn,h=i.DEFAULT_ANISOTROPY,f=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ar(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jr:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jr:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=vc;fn.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],f=c[4],u=c[8],d=c[1],l=c[5],x=c[9],E=c[2],m=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-E)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+E)<.1&&Math.abs(x+m)<.1&&Math.abs(h+l+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,B=(l+1)/2,D=(p+1)/2,w=(f+d)/4,g=(u+E)/4,_=(x+m)/4;return T>B&&T>D?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=g/n):B>D?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=w/s,r=_/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=g/r,s=_/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(u-E)*(u-E)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-E)/b,this.z=(d-f)/b,this.w=Math.acos((h+l+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var ct=kc,ea=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _a=class _a{constructor(e,t,n,s,r,a,o,c,h,f,u,d,l,x,E,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,f,u,d,l,x,E,m)}set(e,t,n,s,r,a,o,c,h,f,u,d,l,x,E,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=f,p[10]=u,p[14]=d,p[3]=l,p[7]=x,p[11]=E,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*f,l=a*u,x=o*f,E=o*u;t[0]=c*f,t[4]=-c*u,t[8]=h,t[1]=l+x*h,t[5]=d-E*h,t[9]=-o*c,t[2]=E-d*h,t[6]=x+l*h,t[10]=a*c}else if(e.order==="YXZ"){let d=c*f,l=c*u,x=h*f,E=h*u;t[0]=d+E*o,t[4]=x*o-l,t[8]=a*h,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=l*o-x,t[6]=E+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*f,l=c*u,x=h*f,E=h*u;t[0]=d-E*o,t[4]=-a*u,t[8]=x+l*o,t[1]=l+x*o,t[5]=a*f,t[9]=E-d*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*f,l=a*u,x=o*f,E=o*u;t[0]=c*f,t[4]=x*h-l,t[8]=d*h+E,t[1]=c*u,t[5]=E*h+d,t[9]=l*h-x,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,l=a*h,x=o*c,E=o*h;t[0]=c*f,t[4]=E-d*u,t[8]=x*u+l,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=l*u+x,t[10]=d-E*u}else if(e.order==="XZY"){let d=a*c,l=a*h,x=o*c,E=o*h;t[0]=c*f,t[4]=-u,t[8]=h*f,t[1]=d*u+E,t[5]=a*f,t[9]=l*u-x,t[2]=x*u-l,t[6]=o*f,t[10]=E*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qu,e,Xu)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),mi.crossVectors(n,yn),mi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),mi.crossVectors(n,yn)),mi.normalize(),mr.crossVectors(yn,mi),s[0]=mi.x,s[4]=mr.x,s[8]=yn.x,s[1]=mi.y,s[5]=mr.y,s[9]=yn.y,s[2]=mi.z,s[6]=mr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],u=n[5],d=n[9],l=n[13],x=n[2],E=n[6],m=n[10],p=n[14],b=n[3],T=n[7],B=n[11],D=n[15],w=s[0],g=s[4],_=s[8],R=s[12],C=s[1],k=s[5],z=s[9],O=s[13],L=s[2],V=s[6],ne=s[10],Q=s[14],re=s[3],$=s[7],H=s[11],he=s[15];return r[0]=a*w+o*C+c*L+h*re,r[4]=a*g+o*k+c*V+h*$,r[8]=a*_+o*z+c*ne+h*H,r[12]=a*R+o*O+c*Q+h*he,r[1]=f*w+u*C+d*L+l*re,r[5]=f*g+u*k+d*V+l*$,r[9]=f*_+u*z+d*ne+l*H,r[13]=f*R+u*O+d*Q+l*he,r[2]=x*w+E*C+m*L+p*re,r[6]=x*g+E*k+m*V+p*$,r[10]=x*_+E*z+m*ne+p*H,r[14]=x*R+E*O+m*Q+p*he,r[3]=b*w+T*C+B*L+D*re,r[7]=b*g+T*k+B*V+D*$,r[11]=b*_+T*z+B*ne+D*H,r[15]=b*R+T*O+B*Q+D*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],f=e[2],u=e[6],d=e[10],l=e[14],x=e[3],E=e[7],m=e[11],p=e[15],b=c*l-h*d,T=o*l-h*u,B=o*d-c*u,D=a*l-h*f,w=a*d-c*f,g=a*u-o*f;return t*(E*b-m*T+p*B)-n*(x*b-m*D+p*w)+s*(x*T-E*D+p*g)-r*(x*B-E*w+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-n*(r*f-o*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],u=e[9],d=e[10],l=e[11],x=e[12],E=e[13],m=e[14],p=e[15],b=t*o-n*a,T=t*c-s*a,B=t*h-r*a,D=n*c-s*o,w=n*h-r*o,g=s*h-r*c,_=f*E-u*x,R=f*m-d*x,C=f*p-l*x,k=u*m-d*E,z=u*p-l*E,O=d*p-l*m,L=b*O-T*z+B*k+D*C-w*R+g*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return e[0]=(o*O-c*z+h*k)*V,e[1]=(s*z-n*O-r*k)*V,e[2]=(E*g-m*w+p*D)*V,e[3]=(d*w-u*g-l*D)*V,e[4]=(c*C-a*O-h*R)*V,e[5]=(t*O-s*C+r*R)*V,e[6]=(m*B-x*g-p*T)*V,e[7]=(f*g-d*B+l*T)*V,e[8]=(a*z-o*C+h*_)*V,e[9]=(n*C-t*z-r*_)*V,e[10]=(x*w-E*B+p*b)*V,e[11]=(u*B-f*w-l*b)*V,e[12]=(o*R-a*k-c*_)*V,e[13]=(t*k-n*R+s*_)*V,e[14]=(E*T-x*D-m*b)*V,e[15]=(f*D-u*T+d*b)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,f=a+a,u=o+o,d=r*h,l=r*f,x=r*u,E=a*f,m=a*u,p=o*u,b=c*h,T=c*f,B=c*u,D=n.x,w=n.y,g=n.z;return s[0]=(1-(E+p))*D,s[1]=(l+B)*D,s[2]=(x-T)*D,s[3]=0,s[4]=(l-B)*w,s[5]=(1-(d+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(x+T)*g,s[9]=(m-b)*g,s[10]=(1-(d+E))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xi.set(s[0],s[1],s[2]).length(),o=Xi.set(s[4],s[5],s[6]).length(),c=Xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let h=1/a,f=1/o,u=1/c;return Ln.elements[0]*=h,Ln.elements[1]*=h,Ln.elements[2]*=h,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Sn,c=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),l=(n+s)/(n-s),x,E;if(c)x=r/(a-r),E=a*r/(a-r);else if(o===Sn)x=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===hs)x=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,c=!1){let h=this.elements,f=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),l=-(n+s)/(n-s),x,E;if(c)x=1/(a-r),E=a/(a-r);else if(o===Sn)x=-2/(a-r),E=-(a+r)/(a-r);else if(o===hs)x=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=x,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_a.prototype.isMatrix4=!0;var Ht=_a,Xi=new ae,Ln=new Ht,Qu=new ae(0,0,0),Xu=new ae(1,1,1),mi=new ae,mr=new ae,yn=new ae,vl=new Ht,xl=new jn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],u=s[2],d=s[6],l=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,l),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,l));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,l),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yu=0,Al=new ae,Yi=new jn,ti=new Ht,gr=new ae,Ds=new ae,ju=new ae,Ju=new jn,bl=new ae(1,0,0),yl=new ae(0,1,0),_l=new ae(0,0,1),El={type:"added"},Zu={type:"removed"},ji={type:"childadded",child:null},Io={type:"childremoved",child:null},Po=!0,Lo=!0,En=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new oi,n=new jn,s=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new mt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(bl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ds,gr,this.up):ti.lookAt(gr,Ds,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(ti),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),ji.child=e,this.dispatchEvent(ji),ji.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zu),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),l=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=e}};En.DEFAULT_UP=new ae(0,1,0);var Tn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},$u={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,n),p=this._getHandJoint(h,E);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),l=.02,x=.005;h.inputState.pinching&&d>l+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=l-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Hu(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uo(a,r,e+1/3),this.g=Uo(a,r,e),this.b=Uo(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Mt.workingToColorSpace(rn.copy(this),e),Math.round(Et(rn.r*255,0,255))*65536+Math.round(Et(rn.g*255,0,255))*256+Math.round(Et(rn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Zt){Mt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ui),Un.s===0&&(Un.h=Ui.h),Ui.s===0&&(Ui.h=Un.h);let n=Bo(Un.h,Ui.h,t),s=Bo(Un.s,Ui.s,t),r=Bo(Un.l,Ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new pt;pt.NAMES=xh;var ci=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new ae,ni=new ae,No=new ae,ii=new ae,Ji=new ae,Zi=new ae,Ml=new ae,Oo=new ae,ko=new ae,Go=new ae,Ho=new ct,zo=new ct,Vo=new ct,ks=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),ni.subVectors(n,t),No.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ni),c=Nn.dot(No),h=ni.dot(ni),f=ni.dot(No),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,l=(h*c-o*f)*d,x=(a*f-o*c)*d;return r.set(1-l-x,x,l)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ho.setScalar(0),zo.setScalar(0),Vo.setScalar(0),Ho.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ni.subVectors(e,t),Nn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ji.subVectors(s,n),Zi.subVectors(r,n),Oo.subVectors(e,n);let c=Ji.dot(Oo),h=Zi.dot(Oo);if(c<=0&&h<=0)return t.copy(n);ko.subVectors(e,s);let f=Ji.dot(ko),u=Zi.dot(ko);if(f>=0&&u<=f)return t.copy(s);let d=c*u-f*h;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(Ji,a);Go.subVectors(e,r);let l=Ji.dot(Go),x=Zi.dot(Go);if(x>=0&&l<=x)return t.copy(r);let E=l*h-c*x;if(E<=0&&h>=0&&x<=0)return o=h/(h-x),t.copy(n).addScaledVector(Zi,o);let m=f*x-l*u;if(m<=0&&u-f>=0&&l-x>=0)return Ml.subVectors(r,s),o=(u-f)/(u-f+(l-x)),t.copy(s).addScaledVector(Ml,o);let p=1/(m+E+d);return a=E*p,o=d*p,t.copy(n).addScaledVector(Ji,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rs),xr.subVectors(this.max,Rs),$i.subVectors(e.a,Rs),es.subVectors(e.b,Rs),ts.subVectors(e.c,Rs),!Wo(ed,$i,es,ts,xr)))return!1;gi.subVectors(es,$i),vi.subVectors(ts,es),Ni.subVectors($i,ts);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return Wo(t,$i,es,ts,xr)?(Ar.crossVectors(gi,vi),t=[Ar.x,Ar.y,Ar.z],Wo(t,$i,es,ts,xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],On=new ae,vr=new Ai,$i=new ae,es=new ae,ts=new ae,gi=new ae,vi=new ae,Ni=new ae,Rs=new ae,xr=new ae,Ar=new ae,Oi=new ae,ed=[1,0,0,0,1,0,0,0,1];function Wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),h=t.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var qt=new ae,br=new st,td=0,_t=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.array)}};var Gs=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},nd=new Ai,Fs=new ae,qo=new ae,bi=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(qo)),this.expandByPoint(Fs.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},id=0,Cn=new Ht,Ko=new En,ns=new ae,_n=new Ai,Is=new Ai,Kn=new ae,yr=new ae,_r=new ae,Kt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ou(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,_n.min),_r.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(_n.min,Is.min),_r.addVectors(_n.max,Is.max),_n.expandByPoint(yr),_n.expandByPoint(_r)):(_n.expandByPoint(Is.min),_n.expandByPoint(Is.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Kn.fromBufferAttribute(o,h),c&&(ns.fromBufferAttribute(e,h),Kn.add(ns)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new ae,c[R]=new ae;let f=new ae,u=new ae,d=new ae,l=new st,x=new st,E=new st,m=new ae,p=new ae;function b(R,C,k){h[R]=h[C]=h[k]=1,f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,k),l.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),E.fromBufferAttribute(r,k),u.sub(f),d.sub(f),x.sub(l),E.sub(l);let z=1/(x.x*E.y-E.x*x.y);isFinite(z)&&(m.copy(u).multiplyScalar(E.y).addScaledVector(d,-x.y).multiplyScalar(z),p.copy(d).multiplyScalar(x.x).addScaledVector(u,-E.x).multiplyScalar(z),o[R].add(m),o[C].add(m),o[k].add(m),c[R].add(p),c[C].add(p),c[k].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,C=T.length;R<C;++R){let k=T[R],z=k.start,O=k.count;for(let L=z,V=Math.min(e.count,z+O);L<V;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let B=new ae,D=new ae,w=new ae,g=new ae;function _(R){w.fromBufferAttribute(s,R),g.copy(w);let C=o[R];B.copy(C),B.sub(w.multiplyScalar(w.dot(C))).normalize(),B.lengthSq()===0&&(Math.abs(g.x)<.9?B.set(1,0,0):B.set(0,1,0),B.crossVectors(g,B).normalize()),D.crossVectors(g,C);let z=D.dot(c[R])<0?-1:1;a.setXYZW(R,B.x,B.y,B.z,z)}for(let R=0,C=n.count;R<C;++R)h[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);let s=new ae,r=new ae,a=new ae,o=new ae,c=new ae,h=new ae,f=new ae,u=new ae;if(e)for(let d=0,l=e.count;d<l;d+=3){let x=e.getX(d+0),E=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,m),o.add(f),c.add(f),h.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,l=t.count;d<l;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(o,c){let h=o.array,f=o.itemSize,u=o.normalized,d=new h.constructor(c.length*f),l=0,x=0;for(let E=0,m=c.length;E<m;E++){o.isInterleavedBufferAttribute?l=c[E]*o.data.stride+o.offset:l=c[E]*f;for(let p=0;p<f;p++)d[x++]=h[l++]}return new _t(d,f,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,u=h.length;f<u;f++){let d=h[f],l=e(d,n);c.push(l)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,d=h.length;u<d;u++){let l=h[u];f.push(l.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let d=0,l=u.length;d<l;d++)f.push(u[d].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qo=new ae,sd=new ae,rd=new mt,kn=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qo.subVectors(n,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),s=this.coplanarPoint(Qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ad=0,yi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=bs,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Di,this.blendDst=wn,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new ae,Xo=new ae,Er=new ae,Mr=new ae,na=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Xo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=Mr.dot(this.direction),c=-Mr.dot(Er),h=Mr.lengthSq(),f=Math.abs(1-a*a),u,d,l,x;if(f>0)if(u=a*c-o,d=a*o-c,x=r*f,u>=0)if(d>=-x)if(d<=x){let E=1/f;u*=E,d*=E,l=u*(u+a*d+2*o)+d*(a*u+d+2*c)+h}else d=r,u=Math.max(0,-(a*d+o)),l=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(a*d+o)),l=-u*u+d*(d+2*c)+h;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),l=-u*u+d*(d+2*c)+h):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),l=-u*u+d*(d+2*c)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),l=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xo).addScaledVector(Er,d),l}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,u=e.x-a.x,d=e.y-a.y,l=e.z-a.z,x=t.x-a.x,E=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,T=n.z-a.z,B=Math.abs(c),D=Math.abs(h),w=Math.abs(f),g,_,R,C,k,z,O,L,V,ne,Q,re;if(B>=D&&B>=w?(R=c,z=u,V=x,re=p,c>=0?(g=h,_=f,C=d,k=l,O=E,L=m,ne=b,Q=T):(g=f,_=h,C=l,k=d,O=m,L=E,ne=T,Q=b)):D>=w?(R=h,z=d,V=E,re=b,h>=0?(g=f,_=c,C=l,k=u,O=m,L=x,ne=T,Q=p):(g=c,_=f,C=u,k=l,O=x,L=m,ne=p,Q=T)):(R=f,z=l,V=m,re=T,f>=0?(g=c,_=h,C=u,k=d,O=x,L=E,ne=p,Q=b):(g=h,_=c,C=d,k=u,O=E,L=x,ne=b,Q=p)),R===0)return null;let $=g/R,H=_/R,he=1/R,be=C-$*z,He=k-H*z,ie=O-$*V,fe=L-H*V,Te=ne-$*re,we=Q-H*re,Ee=Te*fe-we*ie,Ye=be*we-He*Te,vt=ie*He-fe*be;if(s){if(Ee<0||Ye<0||vt<0)return null}else if((Ee<0||Ye<0||vt<0)&&(Ee>0||Ye>0||vt>0))return null;let Je=Ee+Ye+vt;if(Je===0)return null;let W=he*(Ee*z+Ye*V+vt*re);return(Je>0?W<0:W>0)?null:this.at(W/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wl=new Ht,ki=new na,wr=new bi,Cl=new ae,Cr=new ae,Sr=new ae,Br=new ae,Sl=new ae,Bl=new ae,Tl=new ae,Tr=new st,Dr=new st,Rr=new st,Yo=new ct,Fr=new ct,Dl=new ae,Ir=new ae,on=class extends En{constructor(e=new Kt,t=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Fr.setScalar(0);for(let h=0,f=a.length;h<f;h++){let u=c[h];u!==0&&(Yo.fromBufferAttribute(a[h],t),o?Fr.addScaledVector(Yo,u):Fr.addScaledVector(Yo.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(wr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(wr,Cl)===null||ki.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(wl.copy(r).invert(),ki.copy(e.ray).applyMatrix4(wl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,l=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,E=d.length;x<E;x++){let m=d[x],p=a[m.materialIndex],b=Math.max(m.start,l.start),T=Math.min(o.count,Math.min(m.start+m.count,l.start+l.count));for(let B=b,D=T;B<D;B+=3){let w=o.getX(B),g=o.getX(B+1),_=o.getX(B+2);s=Pr(this,p,e,n,h,f,u,w,g,_),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,l.start),E=Math.min(o.count,l.start+l.count);for(let m=x,p=E;m<p;m+=3){let b=o.getX(m),T=o.getX(m+1),B=o.getX(m+2);s=Pr(this,a,e,n,h,f,u,b,T,B),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,E=d.length;x<E;x++){let m=d[x],p=a[m.materialIndex],b=Math.max(m.start,l.start),T=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let B=b,D=T;B<D;B+=3){let w=B,g=B+1,_=B+2;s=Pr(this,p,e,n,h,f,u,w,g,_),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,l.start),E=Math.min(c.count,l.start+l.count);for(let m=x,p=E;m<p;m+=3){let b=m,T=m+1,B=m+2;s=Pr(this,a,e,n,h,f,u,b,T,B),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function od(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Dn,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ir);return h<t.near||h>t.far?null:{distance:h,point:Ir.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Cr),i.getVertexAttribute("position",c,Sr),i.getVertexAttribute("position",h,Br);let f=od(i,e,t,n,Cr,Sr,Br,Dl);if(f){let u=new ae;ks.getBarycoord(Dl,Cr,Sr,Br,u),s&&(i.getVertexAttribute("uv",o,Tr),i.getVertexAttribute("uv",c,Dr),i.getVertexAttribute("uv",h,Rr),f.uv=new st().addScaledVector(Tr,u.x).addScaledVector(Dr,u.y).addScaledVector(Rr,u.z)),r&&(i.getVertexAttribute("uv1",o,Tr),i.getVertexAttribute("uv1",c,Dr),i.getVertexAttribute("uv1",h,Rr),f.uv1=new st().addScaledVector(Tr,u.x).addScaledVector(Dr,u.y).addScaledVector(Rr,u.z)),a&&(i.getVertexAttribute("normal",o,Sl),i.getVertexAttribute("normal",c,Bl),i.getVertexAttribute("normal",h,Tl),f.normal=new ae().addScaledVector(Sl,u.x).addScaledVector(Bl,u.y).addScaledVector(Tl,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new ae,materialIndex:0};ks.getNormal(Cr,Sr,Br,d.normal),f.face=d,f.barycoord=u}return f}var ia=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,c,h=Nt,f=Nt,u,d){super(null,a,o,c,h,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Gi=new bi,cd=new st(.5,.5),Lr=new ae,_i=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],f=r[4],u=r[5],d=r[6],l=r[7],x=r[8],E=r[9],m=r[10],p=r[11],b=r[12],T=r[13],B=r[14],D=r[15];if(s[0].setComponents(h-a,l-f,p-x,D-b).normalize(),s[1].setComponents(h+a,l+f,p+x,D+b).normalize(),s[2].setComponents(h+o,l+u,p+E,D+T).normalize(),s[3].setComponents(h-o,l-u,p-E,D-T).normalize(),n)s[4].setComponents(c,d,m,B).normalize(),s[5].setComponents(h-c,l-d,p-m,D-B).normalize();else if(s[4].setComponents(h-c,l-d,p-m,D-B).normalize(),t===Sn)s[5].setComponents(h+c,l+d,p+m,D+B).normalize();else if(t===hs)s[5].setComponents(c,d,m,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=cd.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rl=new Ht,sa=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends fn{constructor(e=[],t=ui,n,s,r,a,o,c,h,f){super(e,t,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var li=class extends fn{constructor(e,t,n=zn,s,r,a,o=Nt,c=Nt,h,f=Xn,u=1){if(f!==Xn&&f!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends li{constructor(e,t=zn,n=ui,s,r,a=Nt,o=Nt,c,h=Xn){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gs=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],u=[],d=0,l=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dn(h,3)),this.setAttribute("normal",new dn(f,3)),this.setAttribute("uv",new dn(u,2));function x(E,m,p,b,T,B,D,w,g,_,R){let C=B/g,k=D/_,z=B/2,O=D/2,L=w/2,V=g+1,ne=_+1,Q=0,re=0,$=new ae;for(let H=0;H<ne;H++){let he=H*k-O;for(let be=0;be<V;be++){let He=be*C-z;$[E]=He*b,$[m]=he*T,$[p]=L,h.push($.x,$.y,$.z),$[E]=0,$[m]=0,$[p]=w>0?1:-1,f.push($.x,$.y,$.z),u.push(be/g),u.push(1-H/_),Q+=1}}for(let H=0;H<_;H++)for(let he=0;he<g;he++){let be=d+he+V*H,He=d+he+V*(H+1),ie=d+(he+1)+V*(H+1),fe=d+(he+1)+V*H;c.push(be,He,fe),c.push(He,ie,fe),re+=6}o.addGroup(l,re,R),l+=re,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hi=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,u=e/o,d=t/c,l=[],x=[],E=[],m=[];for(let p=0;p<f;p++){let b=p*d-a;for(let T=0;T<h;T++){let B=T*u-r;x.push(B,-b,0),E.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let T=b+h*p,B=b+h*(p+1),D=b+1+h*(p+1),w=b+1+h*p;l.push(T,B,w),l.push(B,D,w)}this.setIndex(l),this.setAttribute("position",new dn(x,3)),this.setAttribute("normal",new dn(E,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],u=new ae,d=new ae,l=[],x=[],E=[],m=[];for(let p=0;p<=n;p++){let b=[],T=p/n,B=a+T*o,D=e*Math.cos(B),w=Math.sqrt(e*e-D*D),g=0;p===0&&a===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let R=_/t,C=s+R*r;u.x=-w*Math.cos(C),u.y=D,u.z=w*Math.sin(C),x.push(u.x,u.y,u.z),d.copy(u).normalize(),E.push(d.x,d.y,d.z),m.push(R+g,1-T),b.push(h++)}f.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let T=f[p][b+1],B=f[p][b],D=f[p+1][b],w=f[p+1][b+1];(p!==0||a>0)&&l.push(T,B,w),(p!==n-1||c<Math.PI)&&l.push(B,D,w)}this.setIndex(l),this.setAttribute("position",new dn(x,3)),this.setAttribute("normal",new dn(E,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fl(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Ah={clone:Vi,merge:ln},hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ra=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},aa=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vs=class extends aa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $o:r=e,o=2*t-n;break;case ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $o:a=e,c=2*n-t;break;case ec:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,l=this._weightNext,x=(n-t)/(s-t),E=x*x,m=E*x,p=-d*m+2*d*E-d*x,b=(1+d)*m+(-1.5-2*d)*E+(-.5+d)*x+1,T=(-1-l)*m+(1.5+l)*E+.5*x,B=l*m-l*E;for(let D=0;D!==o;++D)r[D]=p*a[f+D]+b*a[h+D]+T*a[c+D]+B*a[u+D];return r}},ha=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=(n-t)/(s-t),u=1-f;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[c+d]*f;return r}},ua=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let x=(n-t)/(s-t),E=1-x;for(let m=0;m!==o;++m)r[m]=a[h+m]*E+a[c+m]*x;return r}let d=o*2,l=e-1;for(let x=0;x!==o;++x){let E=a[h+x],m=a[c+x],p=l*d+x*2,b=u[p],T=u[p+1],B=e*d+x*2,D=f[B],w=f[B+1],g=fd(n,t,b,D,s);r[x]=bh(g,E,T,w,m)}return r}};function bh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function fd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=dd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break;case Jo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Gr;case this.InterpolantFactoryMethodBezier:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(Il(this.settings.inTangents,e),Il(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(Pl(this.settings.inTangents,e),Pl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ht("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Gu(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){ht("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,l=u+n;for(let x=0;x!==n;++x){let E=t[u+x];if(E!==t[d+x]||E!==t[l+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let l=0;l!==n;++l)t[d+l]=t[u+l]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Il(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Jr;var Mi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ps;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)jn.slerpFlat(r,0,a,h-o,a,h,c);return r}},Ks=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Mn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ps;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="vector";var zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ll(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ll(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ll(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let l=h[u],x=h[u+1];if(l.global&&(l.lastIndex=0),l.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new va,xs=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=new WeakMap,xa=class extends xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ss.get(a);u===void 0&&(u=[],ss.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=us("img");function c(){f(),t&&t(this);let u=ss.get(this)||[];for(let d=0;d<u.length;d++){let l=u[d];l.onLoad&&l.onLoad(this)}ss.delete(this),r.manager.itemEnd(e)}function h(u){f(),s&&s(u),zr.remove(`image:${e}`);let d=ss.get(this)||[];for(let l=0;l<d.length;l++){let x=d[l];x.onError&&x.onError(u)}ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ci=class extends xs{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Aa=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var jo=new Ht,Ul=new ae,Nl=new ae,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nr=new ae,Or=new jn,Qn=new ae,Qs=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Or,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Nr,Or,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new ae,Ol=new st,kl=new st,un=class extends Qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Ol,kl),t.subVectors(kl,Ol)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Si=class extends Qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends ba{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pn=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rs=-90,as=1,Bi=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(rs,as,e,t);s.layers=this.layers,this.add(s);let r=new un(rs,as,e,t);r.layers=this.layers,this.add(r);let a=new un(rs,as,e,t);a.layers=this.layers,this.add(a);let o=new un(rs,as,e,t);o.layers=this.layers,this.add(o);let c=new un(rs,as,e,t);c.layers=this.layers,this.add(c);let h=new un(rs,as,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,l),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ya=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",pd=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",md="[^"+Ic.replace("\\.","")+"]",gd=/((?:WC+[\/:])*)/.source.replace("WC",Pc),vd=/(WCOD+)?/.source.replace("WCOD",md),xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),Ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),bd=new RegExp("^"+gd+vd+xd+Ad+"$"),yd=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],nc=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pd,"")}static parseTrackName(e){let t=bd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(n)||kr.includes(t.objectIndex)||kr.includes(s)||kr.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=nc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Gc=class Gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Gc.prototype.isMatrix2=!0;var ic=Gc;function Lc(i,e,t,n){let s=_d(n);switch(t){case Ec:return i*e;case wc:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Ba:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case La:case Na:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case sr:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rr:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _d(i){switch(i){case vn:case Ac:return{byteLength:1,components:1};case ys:case bc:case mn:return{byteLength:2,components:1};case wa:case Ca:return{byteLength:2,components:4};case zn:case Ma:case Fn:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cd(i){let e=new WeakMap;function t(c,h){let f=c.array,u=c.usage,d=f.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,f,u),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:l,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,f){let u=h.array,d=h.updateRanges;if(i.bindBuffer(f,c),d.length===0)i.bufferSubData(f,0,u);else{d.sort(s);let l=0;for(let x=1;x<d.length;x++){let E=d[l],m=d[x];m.start<=E.start+E.count+1?E.count=Math.max(E.count,m.start+m.count-E.start):(++l,d[l]=m)}d.length=l+1;for(let x=0,E=d.length;x<E;x++){let m=d[x];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:r,remove:a,update:o}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Af=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_p=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yt={alphahash_fragment:Sd,alphahash_pars_fragment:Bd,alphamap_fragment:Td,alphamap_pars_fragment:Dd,alphatest_fragment:Rd,alphatest_pars_fragment:Fd,aomap_fragment:Id,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Od,bsdfs:kd,iridescence_fragment:Gd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:qd,color_fragment:Kd,color_pars_fragment:Qd,color_pars_vertex:Xd,color_vertex:Yd,common:jd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Zd,displacementmap_vertex:$d,emissivemap_fragment:ef,emissivemap_pars_fragment:tf,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:of,envmap_pars_vertex:cf,envmap_physical_pars_fragment:Af,envmap_vertex:lf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:vf,lights_pars_begin:xf,lights_toon_fragment:bf,lights_toon_pars_fragment:yf,lights_phong_fragment:_f,lights_phong_pars_fragment:Ef,lights_physical_fragment:Mf,lights_physical_pars_fragment:wf,lights_fragment_begin:Cf,lights_fragment_maps:Sf,lights_fragment_end:Bf,lightprobes_pars_fragment:Tf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:If,map_fragment:Pf,map_pars_fragment:Lf,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Of,metalnessmap_pars_fragment:kf,morphinstance_vertex:Gf,morphcolor_vertex:Hf,morphnormal_vertex:zf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:qf,normal_fragment_maps:Kf,normal_pars_fragment:Qf,normal_pars_vertex:Xf,normal_vertex:Yf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:$f,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:op,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:vp,specularmap_pars_fragment:xp,tonemapping_fragment:Ap,tonemapping_pars_fragment:bp,transmission_fragment:yp,transmission_pars_fragment:_p,uv_pars_fragment:Ep,uv_pars_vertex:Mp,uv_vertex:wp,worldpos_vertex:Cp,background_vert:Sp,background_frag:Bp,backgroundCube_vert:Tp,backgroundCube_frag:Dp,cube_vert:Rp,cube_frag:Fp,depth_vert:Ip,depth_frag:Pp,distance_vert:Lp,distance_frag:Up,equirect_vert:Np,equirect_frag:Op,linedashed_vert:kp,linedashed_frag:Gp,meshbasic_vert:Hp,meshbasic_frag:zp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:qp,meshmatcap_frag:Kp,meshnormal_vert:Qp,meshnormal_frag:Xp,meshphong_vert:Yp,meshphong_frag:jp,meshphysical_vert:Jp,meshphysical_frag:Zp,meshtoon_vert:$p,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},Wi=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gs(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Hi});r.uniforms.tEquirect.value=t;let a=new on(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Vt),new Bi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ho=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bi(1,10,null),this._boxMesh=new on(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uo(i,e,t){return new Wi(i,{minFilter:Hn,generateMipmaps:e,type:mn,colorSpace:Ls,depthBuffer:t})}function Ms(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:en,blending:Hi,depthTest:!1,depthWrite:!1})}function _h(i){return Ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Eh(i){return Ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var om=256,Mh=256,cm=512,Vc=class{constructor(e){this._cubeMapGenerator=new ho(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oo(6/r),16),om),o=Math.min(2*a,Mh),c=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uo(a,!1,!1),n.texture.minFilter=Vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ui||e.mapping===Ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oo(s),Mh),cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lm(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ke={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},$n={basic:{uniforms:ln([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ln([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ln([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ln([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ln([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new pt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ln([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ln([Ke.points,Ke.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ln([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ln([Ke.common,Ke.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ln([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ln([Ke.sprite,Ke.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ln([Ke.common,Ke.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ln([Ke.lights,Ke.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var co={r:0,b:0,g:0},hm=new Ht,Wh=new mt;Wh.set(-1,0,0,0,1,0,0,0,1);function um(i,e,t,n,s,r){let a=new pt(0),o=s===!0?0:1,c,h,f=null,u=0,d=null,l=new WeakMap,x=null;function E(D){let w=D.isScene===!0?D.background:null;if(w&&w.isTexture){let g=w.mapping;(g===ui||g===Ri||g===Zs||g===$s)&&D.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(D):w=e.get(w)}return w}function m(D){let w=D.background,g=l.get(D);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},l.set(D,g));let _=D.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==_){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Vc(i)),g.renderTarget=x.fromTexture(w,_,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function p(D){let w=!1,g=E(D);g===null?T(a,o):g&&g.isColor&&(T(g,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(D,w){let g=E(w);g&&g.isCubeTexture?(h===void 0&&(h=new on(new gs(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Vi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wh),h.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Ft,(f!==g||u!==g.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=g,u=g.version,d=i.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new on(new hi(2,2),new Tt({name:"BackgroundMaterial",uniforms:Vi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function T(D,w){D.getRGB(co,Fc(i)),t.buffers.color.setClear(co.r,co.g,co.b,w,r)}function B(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(D,w=1){a.set(D),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,T(a,o)},render:p,addToRenderList:b,dispose:B}}function dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(k,z,O,L,V){let ne=!1,Q=u(k,L,O,z);r!==Q&&(r=Q,h(r.object)),ne=l(k,L,O,V),ne&&x(k,L,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,B(k,z,O,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function f(k){return i.deleteVertexArray(k)}function u(k,z,O,L){let V=L.wireframe===!0,ne=n[z.id];ne===void 0&&(ne={},n[z.id]=ne);let Q=k.isInstancedMesh===!0?k.id:0,re=ne[Q];re===void 0&&(re={},ne[Q]=re);let $=re[O.id];$===void 0&&($={},re[O.id]=$);let H=$[V];return H===void 0&&(H=d(c()),$[V]=H),H}function d(k){let z=[],O=[],L=[];for(let V=0;V<t;V++)z[V]=0,O[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:L,object:k,attributes:{},index:null}}function l(k,z,O,L){let V=r.attributes,ne=z.attributes,Q=0,re=O.getAttributes();for(let $ in re)if(re[$].location>=0){let he=V[$],be=ne[$];if(be===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(be=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(be=k.instanceColor)),he===void 0||he.attribute!==be||be&&he.data!==be.data)return!0;Q++}return r.attributesNum!==Q||r.index!==L}function x(k,z,O,L){let V={},ne=z.attributes,Q=0,re=O.getAttributes();for(let $ in re)if(re[$].location>=0){let he=ne[$];he===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(he=k.instanceColor));let be={};be.attribute=he,he&&he.data&&(be.data=he.data),V[$]=be,Q++}r.attributes=V,r.attributesNum=Q,r.index=L}function E(){let k=r.newAttributes;for(let z=0,O=k.length;z<O;z++)k[z]=0}function m(k){p(k,0)}function p(k,z){let O=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;O[k]=1,L[k]===0&&(i.enableVertexAttribArray(k),L[k]=1),V[k]!==z&&(i.vertexAttribDivisor(k,z),V[k]=z)}function b(){let k=r.newAttributes,z=r.enabledAttributes;for(let O=0,L=z.length;O<L;O++)z[O]!==k[O]&&(i.disableVertexAttribArray(O),z[O]=0)}function T(k,z,O,L,V,ne,Q){Q===!0?i.vertexAttribIPointer(k,z,O,V,ne):i.vertexAttribPointer(k,z,O,L,V,ne)}function B(k,z,O,L){E();let V=L.attributes,ne=O.getAttributes(),Q=z.defaultAttributeValues;for(let re in ne){let $=ne[re];if($.location>=0){let H=V[re];if(H===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(H=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(H=k.instanceColor)),H!==void 0){let he=H.normalized,be=H.itemSize,He=e.get(H);if(He===void 0)continue;let ie=He.buffer,fe=He.type,Te=He.bytesPerElement,we=fe===i.INT||fe===i.UNSIGNED_INT||H.gpuType===Ma;if(H.isInterleavedBufferAttribute){let Ee=H.data,Ye=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,vt=H.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Je=0;Je<$.locationSize;Je++)p($.location+Je,Ee.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Je=0;Je<$.locationSize;Je++)m($.location+Je);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Je=0;Je<$.locationSize;Je++)T($.location+Je,be/$.locationSize,fe,he,Ye*Te,(vt+be/$.locationSize*Je)*Te,we)}else{if(H.isInstancedBufferAttribute){for(let Ee=0;Ee<$.locationSize;Ee++)p($.location+Ee,H.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)m($.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<$.locationSize;Ee++)T($.location+Ee,be/$.locationSize,fe,he,be*Te,be/$.locationSize*Ee*Te,we)}}else if(Q!==void 0){let he=Q[re];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv($.location,he);break;case 3:i.vertexAttrib3fv($.location,he);break;case 4:i.vertexAttrib4fv($.location,he);break;default:i.vertexAttrib1fv($.location,he)}}}}b()}function D(){R();for(let k in n){let z=n[k];for(let O in z){let L=z[O];for(let V in L){let ne=L[V];for(let Q in ne)f(ne[Q].object),delete ne[Q];delete L[V]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;let z=n[k.id];for(let O in z){let L=z[O];for(let V in L){let ne=L[V];for(let Q in ne)f(ne[Q].object),delete ne[Q];delete L[V]}}delete n[k.id]}function g(k){for(let z in n){let O=n[z];for(let L in O){let V=O[L];if(V[k.id]===void 0)continue;let ne=V[k.id];for(let Q in ne)f(ne[Q].object),delete ne[Q];delete V[k.id]}}}function _(k){for(let z in n){let O=n[z],L=k.isInstancedMesh===!0?k.id:0,V=O[L];if(V!==void 0){for(let ne in V){let Q=V[ne];for(let re in Q)f(Q[re].object),delete Q[re];delete V[ne]}delete O[L],Object.keys(O).length===0&&delete n[z]}}}function R(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:E,enableAttribute:m,disableUnusedAttributes:b}}function fm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let l=0;l<f;l++)d+=h[l];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==vn&&g!==Fn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(ut("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:l,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:B,maxSamples:D,samples:w}}function mm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,o=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let l=u.length!==0||d||n!==0||s;return s=d,n=u.length,l},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,l){let x=u.clippingPlanes,E=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?f(null):h();else{let b=r?0:n,T=b*4,B=p.clippingState||null;c.value=B,B=f(x,d,T,l);for(let D=0;D!==T;++D)B[D]=t[D];p.clippingState=B,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,l,x){let E=u!==null?u.length:0,m=null;if(E!==0){if(m=c.value,x!==!0||m===null){let p=l+E*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,B=l;T!==E;++T,B+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(m,B),m[B+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}var wh=256,gm=3,vm=20,qh=256,Kh=16,xm=3,Am=new ae,bm=new pt,Es=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ho(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Am}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,l=c.autoClearDepth,x=c.autoClearStencil,E=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(e.background=c.getClearColor(bm));let m=new Bi(n,s,f);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=l,c.autoClearStencil=x,e.background=E,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wh,oo(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ri?this._setSize(e.image.length===0?wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),n=Math.log2(e)-gm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=_m());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Em());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ym(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _m(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Em(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Mm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,l=!1){return d==null?null:l?a(d):r(d)}function r(d){if(d&&d.isTexture){let l=d.mapping;if(l===Zs||l===$s)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let E=new Wi(x.height);return E.fromEquirectangularTexture(i,d),e.set(d,E),d.addEventListener("dispose",h),o(E.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let l=d.mapping,x=l===Zs||l===$s,E=l===ui||l===Ri;if(x||E){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Es(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return x&&b&&b.height>0||E&&b&&c(b)?(n===null&&(n=new Es(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function o(d,l){return l===Zs?d.mapping=ui:l===$s&&(d.mapping=Ri),d}function c(d){let l=0,x=6;for(let E=0;E<x;E++)d[E]!==void 0&&l++;return l===x}function h(d){let l=d.target;l.removeEventListener("dispose",h);let x=e.get(l);x!==void 0&&(e.delete(l),x.dispose())}function f(d){let l=d.target;l.removeEventListener("dispose",f);let x=t.get(l);x!==void 0&&(t.delete(l),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function wm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let E=r.get(x);E&&(e.remove(E),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(x,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function f(x){let E=x.attributes;for(let m in E)e.update(E[m],i.ARRAY_BUFFER)}function u(x){let E=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let b=E!==null?E.count:m.count-1,T=m.count>=65535?Hs:Gs,B=new T(Math.ceil(b/3)*6,1),D=B.array;if(E!==null){let g=E.array;p=E.version;for(let _=0,R=0;_<b;_+=3){let C=g[_+0],k=g[_+1],z=g[_+2];D[R++]=C,D[R++]=k,D[R++]=k,D[R++]=z,D[R++]=z,D[R++]=C}}else{p=m.version;for(let g=0,_=0;g<b;g+=3){let R=g+0,C=g+1,k=g+2;D[_++]=R,D[_++]=C,D[_++]=C,D[_++]=k,D[_++]=k,D[_++]=R}}B.version=p;let w=r.get(x);w&&e.remove(w),r.set(x,B)}function d(x){let E=r.get(x);if(E){let m=x.index;m!==null&&E.version<m.version&&u(x)}else u(x);return r.get(x)}function l(){for(let x in s){let E=s[x].deref();E!==void 0&&c(E)}}return{get:h,update:f,getWireframeAttribute:d,dispose:l}}function Sm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function h(u,d,l){l!==0&&(i.drawElementsInstanced(n,d,r,u*a,l),t.update(d,n,l))}function f(u,d,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,l);let E=0;for(let m=0;m<l;m++)E+=d[m];t.update(E,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function Bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let l=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;l===!0&&(T=1),x===!0&&(T=2),E===!0&&(T=3);let B=o.attributes.position.count*T,D=1;B>e.maxTextureSize&&(D=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);let w=new Float32Array(B*D*4*u),g=new Ns(w,B,D,u);g.type=Fn,g.needsUpdate=!0;let _=T*4;for(let C=0;C<u;C++){let k=m[C],z=p[C],O=b[C],L=B*D*4*C;for(let V=0;V<k.count;V++){let ne=V*_;l===!0&&(s.fromBufferAttribute(k,V),w[L+ne+0]=s.x,w[L+ne+1]=s.y,w[L+ne+2]=s.z,w[L+ne+3]=0),x===!0&&(s.fromBufferAttribute(z,V),w[L+ne+4]=s.x,w[L+ne+5]=s.y,w[L+ne+6]=s.z,w[L+ne+7]=0),E===!0&&(s.fromBufferAttribute(O,V),w[L+ne+8]=s.x,w[L+ne+9]=s.y,w[L+ne+10]=s.z,w[L+ne+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new st(B,D)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let l=0;for(let E=0;E<h.length;E++)l+=h[E];let x=o.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Dm(i,e,t,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let l=h.skeleton;r.get(l)!==f&&(l.update(),r.set(l,f))}return d}function o(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Rm={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function Fm(i,e,t,n,s,r){let a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,f=new Kt;f.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new dn([0,2,0,0,2,0],2));let u=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new on(f,u),l=new Si(-1,1,1,-1,0,1),x=null,E=null,m=!1,p,b=null,T=[],B=!1,D=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),c!==null&&c.setSize(w,g);for(let _=0;_<T.length;_++){let R=T[_];R.setSize&&R.setSize(w,g)}},this.setEffects=function(w){T=w,B=T.length>0&&T[0].isRenderPass===!0;let g=a.width,_=a.height;T.length>0&&o===null&&(o=new $t(g,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new $t(g,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&h===null&&(h=new li(g,_),r===!0&&(h.format=Jn,h.type=zi)),a.dispose(),a.depthTexture=R?h:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<T.length;C++){let k=T[C];k.setSize&&k.setSize(g,_),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(w,g){if(m||w.toneMapping===Rn&&T.length===0)return!1;if(b=g,g!==null){let _=g.width,R=g.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return B===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Rn,!0},this.hasRenderPass=function(){return B},this.end=function(w){w.toneMapping=p,m=!0;let g=performance.now(),_=(g-D)/1e3;D=g;let R=a,C=o;for(let k=0;k<T.length;k++){let z=T[k];z.enabled!==!1&&(z.render(w,C,R,_),z.needsSwap!==!1&&(R=C,C=C===o?c:o))}if(x!==w.outputColorSpace||E!==w.toneMapping){x=w.outputColorSpace,E=w.toneMapping,u.defines={},Mt.getTransfer(x)===Ft&&(u.defines.SRGB_TRANSFER="");let k=Rm[E];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(b),w.render(d,l),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var Qh=new fn,Xh=new li(1,1),Yh=new Vs(1),jh=new Ns,Jh=new ta,Zh=new zs,Ch=[],Sh=[],Bh=new Float32Array(16),Th=new Float32Array(9),Dh=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Yt(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Yt(t,n)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),Yt(t,n)}}function Gm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mo(Xh):r=Qh,t.setTexture2D(e||r,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mo(Yh):r=Zh,t.setTextureCube(e||r,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jh,s)}function Zm(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Lm;case 35666:return Um;case 35674:return Nm;case 35675:return Om;case 35676:return km;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return zm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return qm;case 36295:return Km;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Jm}}function $m(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ag(i,e){i.uniform1iv(this.addr,e)}function og(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function lg(i,e){i.uniform4iv(this.addr,e)}function hg(i,e){i.uniform1uiv(this.addr,e)}function ug(i,e){i.uniform2uiv(this.addr,e)}function dg(i,e){i.uniform3uiv(this.addr,e)}function fg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mo(Xh):a=Qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function mg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function gg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mo(Yh):a=Zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jh,r[a])}function xg(i){switch(i){case 5126:return $m;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zm(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xg(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function Ag(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Rh(t,h===void 0?new Wc(o,i,e):new qc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Kc(o),Rh(t,u)),t=u}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ag(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bg=37297,yg=0;function _g(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ih=new mt;function Eg(i){Mt._getMatrix(Ih,Mt.workingColorSpace,i);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_g(i.getShaderSource(e),o)}else return r}function Mg(i,e){let t=Eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wg={[uc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[pc]:"ACESFilmic",[gc]:"AgX",[Js]:"Neutral",[mc]:"Custom"};function Cg(i,e){let t=wg[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lo=new ae;function Sg(){Mt.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),e=lo.y.toFixed(4),t=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cr(i){return i!==""}function Lh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(Rg,Fg)}function Fg(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(Ig,Pg)}function Pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Lg={[Ys]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[Ri]:"ENVMAP_MODE_REFRACTION"};function Og(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kg={[hc]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function Gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Hg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ug(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Og(t),u=Gg(t),d=Bg(t),l=Tg(r),x=s.createProgram(),E,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(cr).join(`
`),E.length>0&&(E+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(cr).join(`
`),m.length>0&&(m+=`
`)):(E=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?yt.tonemapping_pars_fragment:"",t.toneMapping!==Rn?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),Sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=Qc(a),a=Lh(a,t),a=Uh(a,t),o=Qc(o),o=Lh(o,t),o=Uh(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,E=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,m=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+E+a,T=p+m+o,B=Fh(s,s.VERTEX_SHADER,b),D=Fh(s,s.FRAGMENT_SHADER,T);s.attachShader(x,B),s.attachShader(x,D),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(B)||"",O=s.getShaderInfoLog(D)||"",L=k.trim(),V=z.trim(),ne=O.trim(),Q=!0,re=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,B,D);else{let $=Ph(s,B,"vertex"),H=Ph(s,D,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+$+`
`+H)}else L!==""?ut("WebGLProgram: Program Info Log:",L):(V===""||ne==="")&&(re=!1);re&&(C.diagnostics={runnable:Q,programLog:L,vertexShader:{log:V,prefix:E},fragmentShader:{log:ne,prefix:m}})}s.deleteShader(B),s.deleteShader(D),g=new _s(s,x),_=Dg(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,bg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=D,this}var zg=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=zg++,this.code=e,this.usedTimes=0}};function Vg(i){return i===Fi||i===sr||i===rr}function Wg(i,e,t,n,s,r){let a=new Os,o=new Xc,c=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function l(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,_,R,C,k,z){let O=C.fog,L=k.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,ne=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Q=e.get(g.envMap||V,ne),re=d[g.type],$=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&ut("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,he=H!==void 0?H.length:0,be=0;L.morphAttributes.position!==void 0&&(be=1),L.morphAttributes.normal!==void 0&&(be=2),L.morphAttributes.color!==void 0&&(be=3);let He,ie,fe,Te;if(re){let Ve=$n[re];He=Ve.vertexShader,ie=Ve.fragmentShader}else{He=g.vertexShader,ie=g.fragmentShader;let Ve=o.getVertexShaderStage(g),At=o.getFragmentShaderStage(g);o.update(g,Ve,At),fe=Ve.id,Te=At.id}let we=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ye=k.isInstancedMesh===!0,vt=k.isBatchedMesh===!0,Je=!!g.map,W=!!g.matcap,ue=!!Q,xe=ue&&Q.isPMREMTexture===!0,We=!!g.aoMap,Ge=!!g.lightMap,te=!!g.bumpMap&&g.wireframe===!1,X=!!g.normalMap,pe=!!g.displacementMap,ve=!!g.emissiveMap,ye=!!g.metalnessMap,P=!!g.roughnessMap,Z=g.anisotropy>0,M=g.clearcoat>0,I=g.diffuseRoughness>0,q=g.dispersion>0,A=g.retroreflectivity>0,K=g.iridescence>0,N=g.sheen>0,oe=g.transmission>0,me=Z&&!!g.anisotropyMap,S=M&&!!g.clearcoatMap,v=M&&!!g.clearcoatNormalMap,J=M&&!!g.clearcoatRoughnessMap,Ae=I&&!!g.diffuseRoughnessMap,ge=K&&!!g.iridescenceMap,Re=K&&!!g.iridescenceThicknessMap,Ue=N&&!!g.sheenColorMap,le=N&&!!g.sheenRoughnessMap,de=!!g.specularMap,Fe=!!g.specularColorMap,Xe=!!g.specularIntensityMap,U=oe&&!!g.transmissionMap,ce=oe&&!!g.thicknessMap,_e=!!g.gradientMap,Ie=!!g.alphaMap,Pe=g.alphaTest>0,ze=!!g.alphaHash,lt=!!g.extensions,Me=Rn;g.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Me=i.toneMapping);let xt=xe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,nt={shaderID:re,shaderType:g.type,shaderName:g.name,vertexShader:He,fragmentShader:ie,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:vt,batchingColor:vt&&k._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&k.instanceColor!==null,instancingMorph:Ye&&k.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Je,matcap:W,envMap:ue,envMapMode:ue&&Q.mapping,envMapPMREM:xe,envMapMaxLod:xe?xt.length-1:null,envMapSize:xe?xt[0].width:null,aoMap:We,lightMap:Ge,bumpMap:te,normalMap:X,displacementMap:pe,emissiveMap:ve,normalMapObjectSpace:X&&g.normalMapType===ah,normalMapTangentSpace:X&&g.normalMapType===ao,packedNormalMap:X&&g.normalMapType===ao&&Vg(g.normalMap.format),metalnessMap:ye,roughnessMap:P,anisotropy:Z,anisotropyMap:me,clearcoat:M,clearcoatMap:S,clearcoatNormalMap:v,clearcoatRoughnessMap:J,diffuseRoughness:I,diffuseRoughnessMap:Ae,dispersion:q,retroreflection:A,iridescence:K,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:N,sheenColorMap:Ue,sheenRoughnessMap:le,specularMap:de,specularColorMap:Fe,specularIntensityMap:Xe,transmission:oe,transmissionMap:U,thicknessMap:ce,gradientMap:_e,opaque:g.transparent===!1&&g.blending===bs&&g.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Pe,alphaHash:ze,combine:g.combine,mapUv:Je&&l(g.map.channel),aoMapUv:We&&l(g.aoMap.channel),lightMapUv:Ge&&l(g.lightMap.channel),bumpMapUv:te&&l(g.bumpMap.channel),normalMapUv:X&&l(g.normalMap.channel),displacementMapUv:pe&&l(g.displacementMap.channel),emissiveMapUv:ve&&l(g.emissiveMap.channel),metalnessMapUv:ye&&l(g.metalnessMap.channel),roughnessMapUv:P&&l(g.roughnessMap.channel),anisotropyMapUv:me&&l(g.anisotropyMap.channel),clearcoatMapUv:S&&l(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&l(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&l(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&l(g.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&l(g.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&l(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&l(g.sheenColorMap.channel),sheenRoughnessMapUv:le&&l(g.sheenRoughnessMap.channel),specularMapUv:de&&l(g.specularMap.channel),specularColorMapUv:Fe&&l(g.specularColorMap.channel),specularIntensityMapUv:Xe&&l(g.specularIntensityMap.channel),transmissionMapUv:U&&l(g.transmissionMap.channel),thicknessMapUv:ce&&l(g.thicknessMap.channel),alphaMapUv:Ie&&l(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(X||Z),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Je||Ie),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&X===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:be,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Je&&g.map.isVideoTexture===!0&&Mt.getTransfer(g.map.colorSpace)===Ft,decodeVideoTextureEmissive:ve&&g.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(g.emissiveMap.colorSpace)===Ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cn,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:lt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&g.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function E(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)_.push(R),_.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(_,g),p(_,g)),_.push(g.customProgramCacheKey),_.join()}function m(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function p(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let _=d[g.type],R;if(_){let C=$n[_];R=Ah.clone(C.uniforms)}else R=g.uniforms;return R}function T(g,_){let R=f.get(_);return R!==void 0?++R.usedTimes:(R=new Hg(i,_,g,s),h.push(R),f.set(_,R)),R}function B(g){if(--g.usedTimes===0){let _=h.indexOf(g);h[_]=h[h.length-1],h.pop(),f.delete(g.cacheKey),g.destroy()}}function D(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:b,acquireProgram:T,releaseProgram:B,releaseShaderCache:D,programs:h,dispose:w}}function qg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let l=0;return d.isInstancedMesh&&(l+=2),d.isSkinnedMesh&&(l+=1),l}function o(d,l,x,E,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:l,material:x,materialVariant:a(d),groupOrder:E,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=l,b.material=x,b.materialVariant=a(d),b.groupOrder=E,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function c(d,l,x,E,m,p,b){b.reversedDepth===!0&&(m=-m);let T=o(d,l,x,E,m,p);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function h(d,l,x,E,m,p){let b=o(d,l,x,E,m,p);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function f(d,l){t.length>1&&t.sort(d||Kg),n.length>1&&n.sort(l||kh),s.length>1&&s.sort(l||kh)}function u(){for(let d=e,l=i.length;d<l;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:f}}function Qg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new pt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jg=0;function Jg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zg(i){let e=new Xg,t=Yg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ae,r=new Ht,a=new Ht;function o(h){let f=0,u=0,d=0,l=0,x=0,E=0,m=0,p=0,b=0,T=0,B=0,D=0,w=0,g=0,_=0,R=0;h.sort(Jg);for(let k=0,z=h.length;k<z;k++){let O=h[k],L=O.color,V=O.intensity,ne=O.distance,Q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Fi?Q=O.shadow.map.texture:Q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=L.r*V,u+=L.g*V,d+=L.b*V;else if(O.isSunLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,H=t.get(O);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=Q;let he=$.getViewportCount();for(let be=0;be<he;be++)n.sunShadowMatrix[E+be]=$.getMatrix(be),n.sunShadowCascade[E+be]=$._cascadeData[be];E+=he,x++}n.sun[l]=re,l++}else if(O.isDirectionalLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,H=t.get(O);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=O.shadow.matrix,D++}n.directional[m]=re,m++}else if(O.isSpotLight){let re=e.get(O);re.position.setFromMatrixPosition(O.matrixWorld),re.color.copy(L).multiplyScalar(V),re.distance=ne,re.coneCos=Math.cos(O.angle),re.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),re.decay=O.decay,n.spot[b]=re;let $=O.shadow;if(O.map&&(n.spotLightMap[_]=O.map,_++,$.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[b]=$.matrix,O.castShadow){let H=t.get(O);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=Q,g++}b++}else if(O.isRectAreaLight){let re=e.get(O);re.color.copy(L).multiplyScalar(V),re.halfWidth.set(O.width*.5,0,0),re.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=re,T++}else if(O.isPointLight){let re=e.get(O);if(re.color.copy(O.color).multiplyScalar(O.intensity),re.distance=O.distance,re.decay=O.decay,O.castShadow){let $=O.shadow,H=t.get(O);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=O.shadow.matrix,w++}n.point[p]=re,p++}else if(O.isHemisphereLight){let re=e.get(O);re.skyColor.copy(O.color).multiplyScalar(V),re.groundColor.copy(O.groundColor).multiplyScalar(V),n.hemi[B]=re,B++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==l||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==b||C.rectAreaLength!==T||C.hemiLength!==B||C.numSunShadows!==x||C.numDirectionalShadows!==D||C.numPointShadows!==w||C.numSpotShadows!==g||C.numSpotMaps!==_)&&(n.sun.length=l,n.directional.length=m,n.spot.length=b,n.rectArea.length=T,n.point.length=p,n.hemi.length=B,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,C.sunLength=l,C.directionalLength=m,C.pointLength=p,C.spotLength=b,C.rectAreaLength=T,C.hemiLength=B,C.numSunShadows=x,C.numDirectionalShadows=D,C.numPointShadows=w,C.numSpotShadows=g,C.numSpotMaps=_,n.version=jg++)}function c(h,f){let u=0,d=0,l=0,x=0,E=0,m=0,p=f.matrixWorldInverse;for(let b=0,T=h.length;b<T;b++){let B=h[b];if(B.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(B.matrixWorld),D.direction.transformDirection(p),u++}else if(B.isDirectionalLight){let D=n.directional[d];D.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),d++}else if(B.isSpotLight){let D=n.spot[x];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(B.matrixWorld),s.setFromMatrixPosition(B.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),x++}else if(B.isRectAreaLight){let D=n.rectArea[E];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(p),a.identity(),r.copy(B.matrixWorld),r.premultiply(p),a.extractRotation(r),D.halfWidth.set(B.width*.5,0,0),D.halfHeight.set(0,B.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),E++}else if(B.isPointLight){let D=n.point[l];D.position.setFromMatrixPosition(B.matrixWorld),D.position.applyMatrix4(p),l++}else if(B.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(B.matrixWorld),D.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Hh(i){let e=new Zg(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function $g(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hh(i),e.set(s,[o])):r>=a.length?(o=new Hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n0=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],i0=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],zh=new Ht,or=new ae,zc=new ae;function s0(i,e,t){let n=new _i,s=new st,r=new st,a=new ct,o=new oa,c=new ca,h={},f=t.maxTextureSize,u={[Dn]:en,[en]:Dn,[cn]:cn},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let x=new Kt;x.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new on(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let p=this.type;this.render=function(w,g,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===zl&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=p!==this.type;O&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=w.length;L<V;L++){let ne=w[L],Q=ne.shadow;if(Q===void 0){ut("WebGLShadowMap:",ne,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let re=Q.getFrameExtents();s.multiply(re),r.copy(Q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/re.x),s.x=r.x*re.x,Q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/re.y),s.y=r.y*re.y,Q.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=$,Q.map===null||O===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===As){if(ne.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new $t(s.x,s.y,{format:Fi,type:mn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),Q.map.texture.name=ne.name+".shadowMap",Q.map.depthTexture=new li(s.x,s.y,Fn),Q.map.depthTexture.name=ne.name+".shadowMapDepth",Q.map.depthTexture.format=Xn,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Nt,Q.map.depthTexture.magFilter=Nt}else ne.isPointLight?(Q.map=new Wi(s.x),Q.map.depthTexture=new Vs(s.x,zn)):(Q.map=new $t(s.x,s.y),Q.map.depthTexture=new li(s.x,s.y,zn)),Q.map.depthTexture.name=ne.name+".shadowMap",Q.map.depthTexture.format=Xn,this.type===Ys?(Q.map.depthTexture.compareFunction=$?Sc:Cc,Q.map.depthTexture.minFilter=Vt,Q.map.depthTexture.magFilter=Vt):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Nt,Q.map.depthTexture.magFilter=Nt);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let H=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ne.isPointLight!==!0&&Q.updateMatrices(ne,_);let he=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:_.layers;for(let be=0;be<H;be++){let He=Q.getCamera(be);if(ne.isPointLight){let ie=Q.camera,fe=Q.matrix,Te=ne.distance||ie.far;Te!==ie.far&&(ie.far=Te,ie.updateProjectionMatrix()),or.setFromMatrixPosition(ne.matrixWorld),ie.position.copy(or),zc.copy(ie.position),zc.add(n0[be]),ie.up.copy(i0[be]),ie.lookAt(zc),ie.updateMatrixWorld(),fe.makeTranslation(-or.x,-or.y,-or.z),zh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(zh,ie.coordinateSystem,ie.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,be),i.clear();else{be===0&&(i.setRenderTarget(Q.map),i.clear());let ie=Q.getViewport(be);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),z.viewport(a)}n=Q.getFrustum(be),B(g,_,He,ne,he,this.type)}Q.isPointLightShadow!==!0&&this.type===As&&b(Q,_),Q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,k)};function b(w,g){let _=e.update(E);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,l.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),w.mapPass===null?w.mapPass=new $t(s.x,s.y,{format:Fi,type:mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,_,d,E,null),l.uniforms.shadow_pass.value=w.mapPass.texture,l.uniforms.resolution.value.set(w.map.width,w.map.height),l.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,_,l,E,null)}function T(w,g,_,R){let C=null,k=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)C=k;else if(C=_.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=C.uuid,O=g.uuid,L=h[z];L===void 0&&(L={},h[z]=L);let V=L[O];V===void 0&&(V=C.clone(),L[O]=V,g.addEventListener("dispose",D)),C=V}if(C.visible=g.visible,C.wireframe=g.wireframe,R===As?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=_}return C}function B(w,g,_,R,C,k){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===As)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let L=e.update(w),V=w.material;if(Array.isArray(V)){let ne=L.groups;for(let Q=0,re=ne.length;Q<re;Q++){let $=ne[Q],H=V[$.materialIndex];if(H&&H.visible){let he=T(w,H,R,k);w.onBeforeShadow(i,w,g,_,L,he,$),i.renderBufferDirect(_,null,L,he,w,$),w.onAfterShadow(i,w,g,_,L,he,$)}}}else if(V.visible){let ne=T(w,V,R,k);w.onBeforeShadow(i,w,g,_,L,ne,null),i.renderBufferDirect(_,null,L,ne,w,null),w.onAfterShadow(i,w,g,_,L,ne,null)}}let O=w.children;for(let L=0,V=O.length;L<V;L++)B(O[L],g,_,R,C,k)}function D(w){w.target.removeEventListener("dispose",D);for(let _ in h){let R=h[_],C=w.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function r0(i,e){function t(){let U=!1,ce=new ct,_e=null,Ie=new ct(0,0,0,0);return{setMask:function(Pe){_e!==Pe&&!U&&(i.colorMask(Pe,Pe,Pe,Pe),_e=Pe)},setLocked:function(Pe){U=Pe},setClear:function(Pe,ze,lt,Me,xt){xt===!0&&(Pe*=Me,ze*=Me,lt*=Me),ce.set(Pe,ze,lt,Me),Ie.equals(ce)===!1&&(i.clearColor(Pe,ze,lt,Me),Ie.copy(ce))},reset:function(){U=!1,_e=null,Ie.set(-1,0,0,0)}}}function n(){let U=!1,ce=!1,_e=null,Ie=null,Pe=null;return{setReversed:function(ze){if(ce!==ze){let lt=e.get("EXT_clip_control");ze?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ce=ze;let Me=Pe;Pe=null,this.setClear(Me)}},getReversed:function(){return ce},setTest:function(ze){ze?Ee(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(ze){_e!==ze&&!U&&(i.depthMask(ze),_e=ze)},setFunc:function(ze){if(ce&&(ze=vh[ze]),Ie!==ze){switch(ze){case Vr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case qr:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Kr:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ze}},setLocked:function(ze){U=ze},setClear:function(ze){Pe!==ze&&(Pe=ze,ce&&(ze=1-ze),i.clearDepth(ze))},reset:function(){U=!1,_e=null,Ie=null,Pe=null,ce=!1}}}function s(){let U=!1,ce=null,_e=null,Ie=null,Pe=null,ze=null,lt=null,Me=null,xt=null;return{setTest:function(nt){U||(nt?Ee(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(nt){ce!==nt&&!U&&(i.stencilMask(nt),ce=nt)},setFunc:function(nt,Ve,At){(_e!==nt||Ie!==Ve||Pe!==At)&&(i.stencilFunc(nt,Ve,At),_e=nt,Ie=Ve,Pe=At)},setOp:function(nt,Ve,At){(ze!==nt||lt!==Ve||Me!==At)&&(i.stencilOp(nt,Ve,At),ze=nt,lt=Ve,Me=At)},setLocked:function(nt){U=nt},setClear:function(nt){xt!==nt&&(i.clearStencil(nt),xt=nt)},reset:function(){U=!1,ce=null,_e=null,Ie=null,Pe=null,ze=null,lt=null,Me=null,xt=null}}}let r=new t,a=new n,o=new s,c={},h=new WeakMap,f={},u={},d={},l=new WeakMap,x=[],E=null,m=!1,p=null,b=null,T=null,B=null,D=null,w=null,g=null,_=new pt(0,0,0),R=0,C=!1,k=null,z=null,O=null,L=null,V=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,re=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec($)[1]),Q=re>=1):$.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Q=re>=2);let H=null,he={},be=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),ie=new ct().fromArray(be),fe=new ct().fromArray(He);function Te(U,ce,_e,Ie){let Pe=new Uint8Array(4),ze=i.createTexture();i.bindTexture(U,ze),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<_e;lt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ce+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return ze}let we={};we[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc(cs),X(!1),pe(sc),Ee(i.CULL_FACE),Ge(Hi);function Ee(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function Ye(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function vt(U,ce){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ce&&d[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),d[i.DRAW_FRAMEBUFFER]=ce,d[i.READ_FRAMEBUFFER]=ce,!0):d[U]===ce?!1:(i.bindFramebuffer(U,ce),d[U]=ce,!0)}function Je(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function W(U,ce){let _e=x,Ie=!1;if(U){_e=l.get(ce),_e===void 0&&(_e=[],l.set(ce,_e));let Pe=U.textures;if(_e.length!==Pe.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,lt=Pe.length;ze<lt;ze++)_e[ze]=i.COLOR_ATTACHMENT0+ze;_e.length=Pe.length,Ie=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(_e)}function ue(U){return E!==U?(i.useProgram(U),E=U,!0):!1}let xe={[Ti]:i.FUNC_ADD,[Vl]:i.FUNC_SUBTRACT,[Wl]:i.FUNC_REVERSE_SUBTRACT};xe[ql]=i.MIN,xe[cc]=i.MAX;let We={[js]:i.ZERO,[gn]:i.ONE,[Kl]:i.SRC_COLOR,[Di]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Ql]:i.ONE_MINUS_SRC_COLOR,[wn]:i.ONE_MINUS_SRC_ALPHA,[lc]:i.ONE_MINUS_DST_COLOR,[Yl]:i.ONE_MINUS_DST_ALPHA,[Zl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(U,ce,_e,Ie,Pe,ze,lt,Me,xt,nt){if(U===Hi){m===!0&&(Ye(i.BLEND),m=!1);return}if(m===!1&&(Ee(i.BLEND),m=!0),U!==Gn){if(U!==p||nt!==C){if((b!==Ti||D!==Ti)&&(i.blendEquation(i.FUNC_ADD),b=Ti,D=Ti),nt)switch(U){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}T=null,B=null,w=null,g=null,_.set(0,0,0),R=0,p=U,C=nt}return}Pe=Pe||ce,ze=ze||_e,lt=lt||Ie,(ce!==b||Pe!==D)&&(i.blendEquationSeparate(xe[ce],xe[Pe]),b=ce,D=Pe),(_e!==T||Ie!==B||ze!==w||lt!==g)&&(i.blendFuncSeparate(We[_e],We[Ie],We[ze],We[lt]),T=_e,B=Ie,w=ze,g=lt),(Me.equals(_)===!1||xt!==R)&&(i.blendColor(Me.r,Me.g,Me.b,xt),_.copy(Me),R=xt),p=U,C=!1}function te(U,ce){U.side===cn?Ye(i.CULL_FACE):Ee(i.CULL_FACE);let _e=U.side===en;ce&&(_e=!_e),X(_e),U.blending===bs&&U.transparent===!1?Ge(Hi):Ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ie=U.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(U){k!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),k=U)}function pe(U){U!==Gl?(Ee(i.CULL_FACE),U!==z&&(U===sc?i.cullFace(i.BACK):U===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),z=U}function ve(U){U!==O&&(Q&&i.lineWidth(U),O=U)}function ye(U,ce,_e){U?(Ee(i.POLYGON_OFFSET_FILL),(L!==ce||V!==_e)&&(L=ce,V=_e,a.getReversed()&&(ce=-ce,_e=-_e),i.polygonOffset(ce,_e))):Ye(i.POLYGON_OFFSET_FILL)}function P(U){U?Ee(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function Z(U){U===void 0&&(U=i.TEXTURE0+ne-1),H!==U&&(i.activeTexture(U),H=U)}function M(U,ce,_e){_e===void 0&&(H===null?_e=i.TEXTURE0+ne-1:_e=H);let Ie=he[_e];Ie===void 0&&(Ie={type:void 0,texture:void 0},he[_e]=Ie),(Ie.type!==U||Ie.texture!==ce)&&(H!==_e&&(i.activeTexture(_e),H=_e),i.bindTexture(U,ce||we[U]),Ie.type=U,Ie.texture=ce)}function I(){let U=he[H];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function N(){try{i.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function S(){try{i.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function v(){try{i.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function J(){try{i.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ae(){try{i.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function ge(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Re(U,ce){u[U]!==ce&&(i.pixelStorei(U,ce),u[U]=ce)}function Ue(U){ie.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function le(U){fe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function de(U,ce){let _e=h.get(ce);_e===void 0&&(_e=new WeakMap,h.set(ce,_e));let Ie=_e.get(U);Ie===void 0&&(Ie=i.getUniformBlockIndex(ce,U.name),i.uniformBlockBinding(ce,Ie,Ie),_e.set(U,Ie))}function Fe(U,ce,_e){let Pe=h.get(ce).get(U);c[Pe]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,_e),c[Pe]=_e)}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},H=null,he={},d={},c={},l=new WeakMap,x=[],E=null,m=!1,p=null,b=null,T=null,B=null,D=null,w=null,g=null,_=new pt(0,0,0),R=0,C=!1,k=null,z=null,O=null,L=null,V=null,ie.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:Ye,bindFramebuffer:vt,getBoundFramebuffer:Je,drawBuffers:W,useProgram:ue,setBlending:Ge,setMaterial:te,setFlipSided:X,setCullFace:pe,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:P,activeTexture:Z,bindTexture:M,unbindTexture:I,compressedTexImage2D:q,compressedTexImage3D:A,texImage2D:J,texImage3D:Ae,pixelStorei:Re,getParameter:ge,updateUBOMapping:de,uniformBlockBinding:Fe,texStorage2D:S,texStorage3D:v,texSubImage2D:K,texSubImage3D:N,compressedTexSubImage2D:oe,compressedTexSubImage3D:me,scissor:Ue,viewport:le,reset:Xe}}function a0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,f=new WeakMap,u=new Set,d,l=new WeakMap,x=new Set,E=new FinalizationRegistry(S=>x.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,v){return m?new OffscreenCanvas(S,v):us("canvas")}function b(S,v,J){let Ae=1,ge=me(S);if((ge.width>J||ge.height>J)&&(Ae=J/Math.max(ge.width,ge.height)),Ae<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Re=Math.floor(Ae*ge.width),Ue=Math.floor(Ae*ge.height);d===void 0&&(d=p(Re,Ue));let le=v?p(Re,Ue):d;return le.width=Re,le.height=Ue,le.getContext("2d").drawImage(S,0,0,Re,Ue),ut("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Re+"x"+Ue+")."),le}else return"data"in S&&ut("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),S;return S}function T(S){return S.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function B(S){i.generateMipmap(S)}function D(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,v,J,Ae,ge,Re=!1){if(S!==null){if(i[S]!==void 0)return i[S];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Ue;Ae&&(Ue=e.get("EXT_texture_norm16"),Ue||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=v;if(v===i.RED&&(J===i.FLOAT&&(le=i.R32F),J===i.HALF_FLOAT&&(le=i.R16F),J===i.UNSIGNED_BYTE&&(le=i.R8),J===i.UNSIGNED_SHORT&&Ue&&(le=Ue.R16_EXT),J===i.SHORT&&Ue&&(le=Ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.R8UI),J===i.UNSIGNED_SHORT&&(le=i.R16UI),J===i.UNSIGNED_INT&&(le=i.R32UI),J===i.BYTE&&(le=i.R8I),J===i.SHORT&&(le=i.R16I),J===i.INT&&(le=i.R32I)),v===i.RG&&(J===i.FLOAT&&(le=i.RG32F),J===i.HALF_FLOAT&&(le=i.RG16F),J===i.UNSIGNED_BYTE&&(le=i.RG8),J===i.UNSIGNED_SHORT&&Ue&&(le=Ue.RG16_EXT),J===i.SHORT&&Ue&&(le=Ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.RG8UI),J===i.UNSIGNED_SHORT&&(le=i.RG16UI),J===i.UNSIGNED_INT&&(le=i.RG32UI),J===i.BYTE&&(le=i.RG8I),J===i.SHORT&&(le=i.RG16I),J===i.INT&&(le=i.RG32I)),v===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.RGB8UI),J===i.UNSIGNED_SHORT&&(le=i.RGB16UI),J===i.UNSIGNED_INT&&(le=i.RGB32UI),J===i.BYTE&&(le=i.RGB8I),J===i.SHORT&&(le=i.RGB16I),J===i.INT&&(le=i.RGB32I)),v===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),J===i.UNSIGNED_INT&&(le=i.RGBA32UI),J===i.BYTE&&(le=i.RGBA8I),J===i.SHORT&&(le=i.RGBA16I),J===i.INT&&(le=i.RGBA32I)),v===i.RGB&&(J===i.UNSIGNED_SHORT&&Ue&&(le=Ue.RGB16_EXT),J===i.SHORT&&Ue&&(le=Ue.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),v===i.RGBA){let de=Re?Us:Mt.getTransfer(ge);J===i.FLOAT&&(le=i.RGBA32F),J===i.HALF_FLOAT&&(le=i.RGBA16F),J===i.UNSIGNED_BYTE&&(le=de===Ft?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ue&&(le=Ue.RGBA16_EXT),J===i.SHORT&&Ue&&(le=Ue.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function g(S,v){let J;return S?v===null||v===zn||v===zi?J=i.DEPTH24_STENCIL8:v===Fn?J=i.DEPTH32F_STENCIL8:v===ys&&(J=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zn||v===zi?J=i.DEPTH_COMPONENT24:v===Fn?J=i.DEPTH_COMPONENT32F:v===ys&&(J=i.DEPTH_COMPONENT16),J}function _(S,v){return T(S)===!0||S.isFramebufferTexture&&S.minFilter!==Nt&&S.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function R(S){let v=new WeakRef(S);n.get(S).__ref=v,x.add(v),E.register(S,v,v)}function C(S){let v=n.get(S).__ref;v!==void 0&&(x.delete(v),E.unregister(v))}function k(S){O(S.target)}function z(S){L(S.target)}function O(S){S.removeEventListener("dispose",k),C(S),ne(S),S.isVideoTexture&&f.delete(S),S.isHTMLTexture&&u.delete(S)}function L(S){S.removeEventListener("dispose",z),C(S),re(S)}function V(){for(let S of x){let v=S.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):O(v))}x.clear(),u.clear()}function ne(S){let v=n.get(S);if(v.__webglInit===void 0)return;let J=S.source,Ae=l.get(J);if(Ae){let ge=Ae[v.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&Q(S),Object.keys(Ae).length===0&&l.delete(J)}n.remove(S)}function Q(S){let v=n.get(S);i.deleteTexture(v.__webglTexture);let J=S.source,Ae=l.get(J);delete Ae[v.__cacheKey],a.memory.textures--}function re(S){let v=n.get(S);v.__depthDisposeCallback&&v.__depthDisposeCallback();let J=S.depthTexture;if(J&&J.renderTarget===S&&O(J),S.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(v.__webglFramebuffer[ge]))for(let Re=0;Re<v.__webglFramebuffer[ge].length;Re++)i.deleteFramebuffer(v.__webglFramebuffer[ge][Re]);else i.deleteFramebuffer(v.__webglFramebuffer[ge]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ge])}else{if(Array.isArray(v.__webglFramebuffer))for(let ge=0;ge<v.__webglFramebuffer.length;ge++)i.deleteFramebuffer(v.__webglFramebuffer[ge]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ge=0;ge<v.__webglColorRenderbuffer.length;ge++)v.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ge]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Ae=S.textures;for(let ge=0,Re=Ae.length;ge<Re;ge++){let Ue=n.get(Ae[ge]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(Ae[ge])}n.remove(S)}let $=0;function H(){$=0}function he(){return $}function be(S){$=S}function He(){let S=$;return S>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,S}function ie(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.mipmapsAutoUpdate),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function fe(S,v){let J=n.get(S);if(S.isVideoTexture&&N(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&J.__version!==S.version){let Ae=S.image;if(Ae===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(J,S,v);return}}else S.isExternalTexture&&(J.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+v)}function Te(S,v){let J=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&J.__version!==S.version){Ge(J,S,v);return}else S.isExternalTexture&&(J.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+v)}function we(S,v){let J=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&J.__version!==S.version){Ge(J,S,v);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+v)}function Ee(S,v){let J=n.get(S);if(S.version>0&&J.__version!==S.version){te(J,S,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+v)}let Ye={[jr]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[ls]:i.MIRRORED_REPEAT},vt={[Nt]:i.NEAREST,[Ea]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Je={[ch]:i.NEVER,[Bc]:i.ALWAYS,[lh]:i.LESS,[Cc]:i.LEQUAL,[hh]:i.EQUAL,[Sc]:i.GEQUAL,[uh]:i.GREATER,[dh]:i.NOTEQUAL};function W(S,v){let J=v.magFilter,Ae=v.minFilter;if(v.type===Fn&&v.format!==Xn&&v.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((J!==Nt||Ae!==Nt&&Ae!==Ea)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Nt,Ae=Ae!==Nt&&Ae!==Vt&&v.mipmaps.length>0?Ea:Nt),i.texParameteri(S,i.TEXTURE_WRAP_S,Ye[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ye[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ye[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,vt[J]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,vt[Ae]),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Je[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==xc&&v.minFilter!==Hn||v.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ue(S,v){let J=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",k),R(v));let Ae=v.source,ge=l.get(Ae);ge===void 0&&(ge={},l.set(Ae,ge));let Re=ie(v);if(Re!==S.__cacheKey){ge[Re]===void 0&&(ge[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ge[Re].usedTimes++;let Ue=ge[S.__cacheKey];Ue!==void 0&&(ge[S.__cacheKey].usedTimes--,Ue.usedTimes===0&&Q(v)),S.__cacheKey=Re,S.__webglTexture=ge[Re].texture}return J}function xe(S,v,J){return Math.floor(Math.floor(S/J)/v)}function We(S,v,J,Ae){let Re=S.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,J,Ae,v.data);else{Re.sort((Xe,U)=>Xe.start-U.start);let Ue=0;for(let Xe=1;Xe<Re.length;Xe++){let U=Re[Ue],ce=Re[Xe],_e=U.start+U.count,Ie=xe(ce.start,v.width,4),Pe=xe(U.start,v.width,4);ce.start<=_e+1&&Ie===Pe&&xe(ce.start+ce.count-1,v.width,4)===Ie?U.count=Math.max(U.count,ce.start+ce.count-U.start):(++Ue,Re[Ue]=ce)}Re.length=Ue+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Xe=0,U=Re.length;Xe<U;Xe++){let ce=Re[Xe],_e=Math.floor(ce.start/4),Ie=Math.ceil(ce.count/4),Pe=_e%v.width,ze=Math.floor(_e/v.width),lt=Ie,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Pe,ze,lt,Me,J,Ae,v.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function Ge(S,v,J){let Ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Ae=i.TEXTURE_3D);let ge=ue(S,v),Re=v.source;t.bindTexture(Ae,S.__webglTexture,i.TEXTURE0+J);let Ue=n.get(Re);if(Re.version!==Ue.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Me=Mt.getPrimaries(Mt.workingColorSpace),xt=v.colorSpace===In?null:Mt.getPrimaries(v.colorSpace),nt=v.colorSpace===In||Me===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let de=b(v.image,!1,s.maxTextureSize);de=oe(v,de);let Fe=r.convert(v.format,v.colorSpace),Xe=r.convert(v.type),U=w(v.internalFormat,Fe,Xe,v.normalized,v.colorSpace,v.isVideoTexture);W(Ae,v);let ce,_e=v.mipmaps,Ie=v.isVideoTexture!==!0,Pe=Ue.__version===void 0||ge===!0,ze=Re.dataReady,lt=_(v,de);if(v.isDepthTexture)U=g(v.format===Jn,v.type),Pe&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,U,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,U,de.width,de.height,0,Fe,Xe,null));else if(v.isDataTexture)if(_e.length>0){Ie&&Pe&&t.texStorage2D(i.TEXTURE_2D,lt,U,_e[0].width,_e[0].height);for(let Me=0,xt=_e.length;Me<xt;Me++)ce=_e[Me],Ie?ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,Fe,Xe,ce.data):t.texImage2D(i.TEXTURE_2D,Me,U,ce.width,ce.height,0,Fe,Xe,ce.data);v.generateMipmaps=!1}else Ie?(Pe&&t.texStorage2D(i.TEXTURE_2D,lt,U,de.width,de.height),ze&&We(v,de,Fe,Xe)):t.texImage2D(i.TEXTURE_2D,0,U,de.width,de.height,0,Fe,Xe,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ie&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,U,_e[0].width,_e[0].height,de.depth);for(let Me=0,xt=_e.length;Me<xt;Me++)if(ce=_e[Me],v.format!==xn)if(Fe!==null)if(Ie){if(ze)if(v.layerUpdates.size>0){let nt=Lc(ce.width,ce.height,v.format,v.type);for(let Ve of v.layerUpdates){let At=ce.data.subarray(Ve*nt/ce.data.BYTES_PER_ELEMENT,(Ve+1)*nt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ve,ce.width,ce.height,1,Fe,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ce.width,ce.height,de.depth,Fe,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,U,ce.width,ce.height,de.depth,0,ce.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ce.width,ce.height,de.depth,Fe,Xe,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,U,ce.width,ce.height,de.depth,0,Fe,Xe,ce.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ie&&Pe&&t.texStorage2D(i.TEXTURE_2D,lt,U,_e[0].width,_e[0].height);for(let Me=0,xt=_e.length;Me<xt;Me++)ce=_e[Me],v.format!==xn?Fe!==null?Ie?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,Fe,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,U,ce.width,ce.height,0,ce.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,Fe,Xe,ce.data):t.texImage2D(i.TEXTURE_2D,Me,U,ce.width,ce.height,0,Fe,Xe,ce.data)}else if(v.isDataArrayTexture)if(Ie){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,U,de.width,de.height,de.depth),ze)if(v.layerUpdates.size>0){let Me=Lc(de.width,de.height,v.format,v.type);for(let xt of v.layerUpdates){let nt=de.data.subarray(xt*Me/de.data.BYTES_PER_ELEMENT,(xt+1)*Me/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,de.width,de.height,1,Fe,Xe,nt)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Fe,Xe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,de.width,de.height,de.depth,0,Fe,Xe,de.data);else if(v.isData3DTexture)Ie?(Pe&&t.texStorage3D(i.TEXTURE_3D,lt,U,de.width,de.height,de.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Fe,Xe,de.data)):t.texImage3D(i.TEXTURE_3D,0,U,de.width,de.height,de.depth,0,Fe,Xe,de.data);else if(v.isFramebufferTexture){if(Pe)if(Ie)t.texStorage2D(i.TEXTURE_2D,lt,U,de.width,de.height);else{let Me=de.width,xt=de.height;for(let nt=0;nt<lt;nt++)t.texImage2D(i.TEXTURE_2D,nt,U,Me,xt,0,Fe,Xe,null),Me>>=1,xt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==Me){Me.appendChild(de),u.add(v),Me.onpaint=At=>{let Ot=At.changedElements;for(let nn of u)Ot.includes(nn.image)&&(nn.needsUpdate=!0)},Me.requestPaint();return}let xt;try{xt=Me.getElementImageDefaultSize(de)}catch(At){if(At.name!=="InvalidStateError")throw At;Me.requestPaint();return}let nt=Math.ceil(xt.width),Ve=Math.ceil(xt.height);if(nt===0||Ve===0)return;(Pe||S.__width!==nt||S.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,nt,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=nt,S.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,de,{width:nt,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ie&&Pe){let Me=me(_e[0]);t.texStorage2D(i.TEXTURE_2D,lt,U,Me.width,Me.height)}for(let Me=0,xt=_e.length;Me<xt;Me++)ce=_e[Me],Ie?ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Fe,Xe,ce):t.texImage2D(i.TEXTURE_2D,Me,U,Fe,Xe,ce);v.generateMipmaps=!1}else if(Ie){if(Pe){let Me=me(de);t.texStorage2D(i.TEXTURE_2D,lt,U,Me.width,Me.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,Xe,de)}else t.texImage2D(i.TEXTURE_2D,0,U,Fe,Xe,de);T(v)&&v.mipmapsAutoUpdate===!0&&B(Ae),Ue.__version=Re.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function te(S,v,J){if(v.image.length!==6)return;let Ae=ue(S,v),ge=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+J);let Re=n.get(ge);if(ge.version!==Re.__version||Ae===!0){t.activeTexture(i.TEXTURE0+J);let Ue=Mt.getPrimaries(Mt.workingColorSpace),le=v.colorSpace===In?null:Mt.getPrimaries(v.colorSpace),de=v.colorSpace===In||Ue===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Xe=v.image[0]&&v.image[0].isDataTexture,U=[];for(let Ve=0;Ve<6;Ve++)!Fe&&!Xe?U[Ve]=b(v.image[Ve],!0,s.maxCubemapSize):U[Ve]=Xe?v.image[Ve].image:v.image[Ve],U[Ve]=oe(v,U[Ve]);let ce=U[0],_e=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),Pe=w(v.internalFormat,_e,Ie,v.normalized,v.colorSpace),ze=v.isVideoTexture!==!0,lt=Re.__version===void 0||Ae===!0,Me=ge.dataReady,xt=_(v,ce);W(i.TEXTURE_CUBE_MAP,v);let nt;if(v.isDepthTexture){if(Pe=g(v.format===Jn,v.type),lt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ce.width,ce.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Pe,ce.width,ce.height,0,_e,Ie,null)}else if(Fe){ze&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Pe,ce.width,ce.height);for(let Ve=0;Ve<6;Ve++){nt=U[Ve].mipmaps;for(let At=0;At<nt.length;At++){let Ot=nt[At];v.format!==xn?_e!==null?ze?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,0,0,Ot.width,Ot.height,_e,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,Pe,Ot.width,Ot.height,0,Ot.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,0,0,Ot.width,Ot.height,_e,Ie,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,Pe,Ot.width,Ot.height,0,_e,Ie,Ot.data)}}}else{if(nt=v.mipmaps,ze&&lt){nt.length>0&&xt++;let Ve=me(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Pe,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Xe){ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,U[Ve].width,U[Ve].height,_e,Ie,U[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Pe,U[Ve].width,U[Ve].height,0,_e,Ie,U[Ve].data);for(let At=0;At<nt.length;At++){let nn=nt[At].image[Ve].image;ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,0,0,nn.width,nn.height,_e,Ie,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,Pe,nn.width,nn.height,0,_e,Ie,nn.data)}}else{ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,_e,Ie,U[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Pe,_e,Ie,U[Ve]);for(let At=0;At<nt.length;At++){let Ot=nt[At];ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,0,0,_e,Ie,Ot.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,Pe,_e,Ie,Ot.image[Ve])}}}T(v)&&v.mipmapsAutoUpdate===!0&&B(i.TEXTURE_CUBE_MAP),Re.__version=ge.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function X(S,v,J,Ae,ge,Re){let Ue=r.convert(J.format,J.colorSpace),le=r.convert(J.type),de=w(J.internalFormat,Ue,le,J.normalized,J.colorSpace),Fe=n.get(v),Xe=n.get(J);if(Xe.__renderTarget=v,!Fe.__hasExternalTextures){let U=Math.max(1,v.width>>Re),ce=Math.max(1,v.height>>Re);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Re,de,U,ce,v.depth,0,Ue,le,null):t.texImage2D(ge,Re,de,U,ce,0,Ue,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),K(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ge,Xe.__webglTexture,0,A(v)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ge,Xe.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(S,v,J){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer){let Ae=v.depthTexture,ge=Ae&&Ae.isDepthTexture?Ae.type:null,Re=g(v.stencilBuffer,ge),Ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,A(v),Re,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,A(v),Re,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Re,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,S)}else{let Ae=v.textures;for(let ge=0;ge<Ae.length;ge++){let Re=Ae[ge],Ue=r.convert(Re.format,Re.colorSpace),le=r.convert(Re.type),de=w(Re.internalFormat,Ue,le,Re.normalized,Re.colorSpace);K(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,A(v),de,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,A(v),de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(S,v,J){let Ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(v.depthTexture);ge.__renderTarget=v;let Re=Ae?v.depthTexture.image[0]:v.depthTexture.image;(!ge.__webglTexture||Re.width!==v.width||Re.height!==v.height)&&(Re.width=v.width,Re.height=v.height,v.depthTexture.needsUpdate=!0),Ae?Ee(v.depthTexture,0):fe(v.depthTexture,0);let Ue=ge.__webglTexture,le=A(v),de=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Fe=v.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)K(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,de,Ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,de,Ue,0);else if(v.depthTexture.format===Jn)K(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,de,Ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,de,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(S){let v=n.get(S),J=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){let Ae=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Ae){let ge=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Ae.removeEventListener("dispose",ge)};Ae.addEventListener("dispose",ge),v.__depthDisposeCallback=ge}v.__boundDepthTexture=Ae}if(S.depthTexture&&!v.__autoAllocateDepthBuffer)if(J)for(let Ae=0;Ae<6;Ae++)ve(v.__webglFramebuffer[Ae],S,Ae);else S.texture.mipmaps.length>0?ve(v.__webglFramebuffer[0],S,0):ve(v.__webglFramebuffer,S,0);else if(J){v.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Ae]),v.__webglDepthbuffer[Ae]===void 0)v.__webglDepthbuffer[Ae]=i.createRenderbuffer(),pe(v.__webglDepthbuffer[Ae],S,!1);else{let ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=v.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Re)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),pe(v.__webglDepthbuffer,S,!1);else{let ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(S,v,J){let Ae=n.get(S);v!==void 0&&X(Ae.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ye(S)}function Z(S){let v=S.texture,J=n.get(S),Ae=n.get(v);S.addEventListener("dispose",z),R(S);let ge=S.textures,Re=S.isWebGLCubeRenderTarget===!0,Ue=ge.length>1;if(Ue||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=v.version,a.memory.textures++),Re){J.__webglFramebuffer=[];for(let le=0;le<6;le++)if(v.mipmaps.length>0){J.__webglFramebuffer[le]=[];for(let de=0;de<v.mipmaps.length;de++)J.__webglFramebuffer[le][de]=i.createFramebuffer()}else J.__webglFramebuffer[le]=i.createFramebuffer()}else{if(v.mipmaps.length>0){J.__webglFramebuffer=[];for(let le=0;le<v.mipmaps.length;le++)J.__webglFramebuffer[le]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let le=0,de=ge.length;le<de;le++){let Fe=n.get(ge[le]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&K(S)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let le=0;le<ge.length;le++){let de=ge[le];J.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[le]);let Fe=r.convert(de.format,de.colorSpace),Xe=r.convert(de.type),U=w(de.internalFormat,Fe,Xe,de.normalized,de.colorSpace,S.isXRRenderTarget===!0),ce=A(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,U,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,J.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(J.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),W(i.TEXTURE_CUBE_MAP,v);for(let le=0;le<6;le++)if(v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)X(J.__webglFramebuffer[le][de],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else X(J.__webglFramebuffer[le],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);T(v)?B(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let le=0,de=ge.length;le<de;le++){let Fe=ge[le],Xe=n.get(Fe),U=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(U=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Xe.__webglTexture),W(U,Fe),X(J.__webglFramebuffer,S,Fe,i.COLOR_ATTACHMENT0+le,U,0),T(Fe)&&B(U)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(le=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Ae.__webglTexture),W(le,v),v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)X(J.__webglFramebuffer[de],S,v,i.COLOR_ATTACHMENT0,le,de);else X(J.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,le,0);T(v)?B(le):v.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&ye(S)}function M(S){let v=S.textures;for(let J=0,Ae=v.length;J<Ae;J++){let ge=v[J];if(T(ge)&&ge.mipmapsAutoUpdate===!0){let Re=D(S),Ue=n.get(ge).__webglTexture;t.bindTexture(Re,Ue),B(Re),t.unbindTexture()}}}let I=[];function q(S){if(S.samples>0){if(K(S)===!1){let v=S.textures,J=S.width,Ae=S.height,ge=i.COLOR_BUFFER_BIT,Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(S),le=v.length>1;if(le)for(let Fe=0;Fe<v.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Fe=0;Fe<v.length;Fe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let Xe=n.get(v[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,J,Ae,0,0,J,Ae,ge,i.NEAREST),c===!0&&(I.length=0,I.push(i.COLOR_ATTACHMENT0+Fe),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&I.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Fe=0;Fe<v.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let Xe=n.get(v[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&c){let v=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function A(S){return Math.min(s.maxSamples,S.samples)}function K(S){let v=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function N(S){let v=a.render.frame;f.get(S)!==v&&(f.set(S,v),S.update())}function oe(S,v){let J=S.colorSpace,Ae=S.format,ge=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||J!==Ls&&J!==In&&(Mt.getTransfer(J)===Ft?(Ae!==xn||ge!==vn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",J)),v}function me(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=He,this.resetTextureUnits=H,this.getTextureUnits=he,this.setTextureUnits=be,this.setTexture2D=fe,this.setTexture2DArray=Te,this.setTexture3D=we,this.setTextureCube=Ee,this.rebindTextures=P,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=X,this.useMultisampledRTT=K,this.dispose=V}function o0(i,e){function t(n,s=In){let r,a=Mt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===bc)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Mc)return i.RGB;if(n===xn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ra||n===Fa||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Ua||n===Na||n===Oa||n===sr||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Ha||n===za||n===Va||n===Wa||n===qa||n===Ka||n===Qa||n===Xa||n===Ya||n===ja||n===Ja||n===Za||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===rr||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:c0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,u=null,d=null,l=null,x=null,E=typeof XRWebGLBinding<"u",m=new jc,p={},b=t.getContextAttributes(),T=null,B=null,D=[],w=[],g=new st,_=null,R=null,C=new un;C.viewport=new ct;let k=new un;k.viewport=new ct;let z=[C,k],O=new ya,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=D[ie];return fe===void 0&&(fe=new ps,D[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=D[ie];return fe===void 0&&(fe=new ps,D[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=D[ie];return fe===void 0&&(fe=new ps,D[ie]=fe),fe.getHandSpace()};function ne(ie){let fe=w.indexOf(ie.inputSource);if(fe===-1)return;let Te=D[fe];Te!==void 0&&(Te.update(ie.inputSource,ie.frame,h||a),Te.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Q(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",re);for(let ie=0;ie<D.length;ie++){let fe=w[ie];fe!==null&&(w[ie]=null,D[ie].disconnect(fe))}L=null,V=null,m.reset();for(let ie in p)delete p[ie];if(e.setRenderTarget(T),l=null,d=null,u=null,s=null,B=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),R!==null){let ie=R.camera;ie.fov=R.fov,ie.zoom=R.zoom,ie.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return u===null&&E&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",re),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,we=null,Ee=null;b.depth&&(Ee=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=b.stencil?Jn:Xn,we=b.stencil?zi:zn);let Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),B=new $t(d.textureWidth,d.textureHeight,{format:xn,type:vn,depthTexture:new li(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),B=new $t(l.framebufferWidth,l.framebufferHeight,{format:xn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ie){for(let fe=0;fe<ie.removed.length;fe++){let Te=ie.removed[fe],we=w.indexOf(Te);we>=0&&(w[we]=null,D[we].disconnect(Te))}for(let fe=0;fe<ie.added.length;fe++){let Te=ie.added[fe],we=w.indexOf(Te);if(we===-1){for(let Ye=0;Ye<D.length;Ye++)if(Ye>=w.length){w.push(Te),we=Ye;break}else if(w[Ye]===null){w[Ye]=Te,we=Ye;break}if(we===-1)break}let Ee=D[we];Ee&&Ee.connect(Te)}}function $(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let fe=ie.near,Te=ie.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),O.near=k.near=C.near=fe,O.far=k.far=C.far=Te,(L!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,V=O.far),O.layers.mask=ie.layers.mask|6,C.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let we=ie.parent,Ee=O.cameras;$(O,we);for(let Ye=0;Ye<Ee.length;Ye++)$(Ee[Ye],we);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&ie.isPerspectiveCamera&&(R={camera:ie,fov:ie.fov,zoom:ie.zoom}),H(ie,O,we)};function H(ie,fe,Te){Te===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Te.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Zr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(ie){c=ie,d!==null&&(d.fixedFoveation=ie),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(ie){return p[ie]};let he=null;function be(ie,fe){if(f=fe.getViewerPose(h||a),x=fe,f!==null){let Te=f.views;l!==null&&(e.setRenderTargetFramebuffer(B,l.framebuffer),e.setRenderTarget(B));let we=!1;Te.length!==O.cameras.length&&(O.cameras.length=0,we=!0);for(let Je=0;Je<Te.length;Je++){let W=Te[Je],ue=null;if(l!==null)ue=l.getViewport(W);else{let We=u.getViewSubImage(d,W);ue=We.viewport,Je===0&&(e.setRenderTargetTextures(B,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(B))}let xe=z[Je];xe===void 0&&(xe=new un,xe.layers.enable(Je),xe.viewport=new ct,z[Je]=xe),xe.matrix.fromArray(W.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(W.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ue.x,ue.y,ue.width,ue.height),Je===0&&(O.matrix.copy(xe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),we===!0&&O.cameras.push(xe)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){u=n.getBinding();let Je=u.getDepthInformation(Te[0]);Je&&Je.isValid&&Je.texture&&m.init(Je,s.renderState)}if(Ee&&Ee.includes("camera-access")&&E){e.state.unbindTexture(),u=n.getBinding();for(let Je=0;Je<Te.length;Je++){let W=Te[Je].camera;if(W){let ue=p[W];ue||(ue=new Ws,p[W]=ue);let xe=u.getCameraImage(W);ue.sourceTexture=xe}}}}for(let Te=0;Te<D.length;Te++){let we=w[Te],Ee=D[Te];we!==null&&Ee!==void 0&&Ee.update(we,fe,h||a)}he&&he(ie,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let He=new Vh;He.setAnimationLoop(be),this.setAnimationLoop=function(ie){he=ie},this.dispose=function(){}}},h0=new Ht,$h=new mt;$h.set(-1,0,0,0,1,0,0,0,1);function u0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,T,B){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&l(m,p,B)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),E(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,T):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,B=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(B)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($h),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function l(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function E(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d0(i,e,t,n){let s={},r={};function a(b,T){let B=T.program;n.uniformBlockBinding(b,B,s[b.id])}function o(b,T){let B=s[b.id];B===void 0&&(x(b),B=c(b),s[b.id]=B,b.addEventListener("dispose",m));let D=T.program;n.updateUBOMapping(b,D);let w=e.render.frame;r[b.id]!==w&&(h(b),r[b.id]=w)}function c(b){let T=i.createBuffer(),B=b.__size,D=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,B,D),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function h(b){let T=s[b.id],B=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,g=B.length;w<g;w++){let _=B[w];if(Array.isArray(_))for(let R=0,C=_.length;R<C;R++)f(_[R],w,R,D);else f(_,w,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,T,B,D){if(d(b,T,B,D)===!0){let w=b.__offset,g=b.value;if(Array.isArray(g)){let _=0;for(let R=0;R<g.length;R++){let C=g[R],k=E(C,!0);u(C,b.__data,_),_+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function u(b,T,B){typeof b=="number"||typeof b=="boolean"?T[B]=b:b.isMatrix3?(T[B]=b.elements[0],T[B+1]=b.elements[1],T[B+2]=b.elements[2],T[B+3]=0,T[B+4]=b.elements[3],T[B+5]=b.elements[4],T[B+6]=b.elements[5],T[B+7]=0,T[B+8]=b.elements[6],T[B+9]=b.elements[7],T[B+10]=b.elements[8],T[B+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-B),B):b.toArray(T,B)}function d(b,T,B,D){let w=b.value,g=T+"_"+B;if(Array.isArray(w)){D[g]===void 0&&(D[g]=[]);let _=D[g],R=!1;for(let C=0;C<w.length;C++)l(w[C],_,C)===!0&&(R=!0);return R}return l(w,D,g)}function l(b,T,B){if(T[B]===void 0)return typeof b=="number"||typeof b=="boolean"?T[B]=b:ArrayBuffer.isView(b)?T[B]=b.slice():T[B]=b.clone(),!0;{let D=T[B];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return T[B]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(D.equals(b)===!1)return D.copy(b),!0}}return!1}function x(b){let T=b.uniforms,B=0,D=16;for(let g=0,_=T.length;g<_;g++){let R=Array.isArray(T[g])?T[g]:[T[g]];for(let C=0,k=R.length;C<k;C++){let z=R[C],O=Array.isArray(z.value)?z.value:[z.value],L=Array.isArray(T[g])||Array.isArray(z.value),V=B;for(let Q=0,re=O.length;Q<re;Q++){let $=O[Q],H=E($,L),he=B%D,be=he%H.boundary,He=he+be;B+=be,He!==0&&D-He<H.storage&&(B+=D-He),Q===0&&(V=B),B+=H.storage}let ne=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new ne((B-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let w=B%D;return w>0&&(B+=D-w),b.__size=B,b.__cache={},this}function E(b,T){let B={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(B.boundary=4,B.storage=4):b.isVector2?(B.boundary=8,B.storage=8):b.isVector3||b.isColor?(B.boundary=16,B.storage=12):b.isVector4?(B.boundary=16,B.storage=16):b.isMatrix3?(B.boundary=16,B.storage=48):b.isMatrix4?(B.boundary=16,B.storage=64):b.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(B.boundary=16,B.storage=b.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(B.boundary=16,B.storage=Math.ceil(B.storage/16)*16),B}function m(b){let T=b.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var f0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function p0(){return Zn===null&&(Zn=new ia(f0,16,16,Fi,mn),Zn.name="DFG_LUT",Zn.minFilter=Vt,Zn.magFilter=Vt,Zn.wrapS=an,Zn.wrapT=an,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var fo=class{constructor(e={}){let{canvas:t=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:l=vn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let E=l,m=new Set([Ta,Ba,Sa]),p=new Set([vn,zn,ys,zi,wa,Ca]),b=new Uint32Array(4),T=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,w=null,g=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,z=null,O=null,L=null,V=null;this._outputColorSpace=Zt;let ne=0,Q=0,re=null,$=-1,H=null,he=new ct,be=new ct,He=null,ie=new pt(0),fe=0,Te=t.width,we=t.height,Ee=1,Ye=null,vt=null,Je=new ct(0,0,Te,we),W=new ct(0,0,Te,we),ue=!1,xe=new _i,We=new sa,Ge=!1,te=!1,X=new Ht,pe=new ae,ve=new ct,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function Z(){return re===null?Ee:1}let M=n;function I(y,G){return t.getContext(y,G)}let q,A,K,N,oe,me,S,v,J,Ae,ge,Re,Ue,le,de,Fe,Xe,U,ce,_e,Ie,Pe,ze;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),M===null){let G="webgl2";if(M=I(G,y),M===null)throw I(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(y){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ht("WebGLRenderer: "+y.message),y}function lt(){q=new wm(M),q.init(),Ie=new o0(M,q),A=new pm(M,q,e,Ie),K=new r0(M,q),A.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),O=M.createFramebuffer(),L=M.createFramebuffer(),V=M.createFramebuffer(),N=new Bm(M),oe=new qg,me=new a0(M,q,K,oe,A,Ie,N),S=new Mm(C),v=new Cd(M),Pe=new dm(M,v),J=new Cm(M,v,N,Pe),Ae=new Dm(M,J,v,Pe,N),U=new Tm(M,A,me),de=new mm(oe),ge=new Wg(C,S,q,A,Pe,de),Re=new u0(C,oe),Ue=new Qg,le=new $g(q),Xe=new um(C,S,K,Ae,x,c),Fe=new s0(C,Ae,A),ze=new d0(M,N,A,K),ce=new fm(M,q,N),_e=new Sm(M,q,N),N.programs=ge.programs,C.capabilities=A,C.extensions=q,C.properties=oe,C.renderLists=Ue,C.shadowMap=Fe,C.state=K,C.info=N}E!==vn&&(R=new Fm(E,t.width,t.height,o,s,r));let Me=new Jc(C,M);this.xr=Me,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let y=q.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=q.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(y){y===void 0||y===Ee||(Ee=y,this.setSize(Te,we,!1))},this.getSize=function(y){return y.set(Te,we)},this.setSize=function(y,G,se=!0){if(Me.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=y,we=G,t.width=Math.floor(y*Ee),t.height=Math.floor(G*Ee),se===!0&&(t.style.width=y+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,y,G)},this.getDrawingBufferSize=function(y){return y.set(Te*Ee,we*Ee).floor()},this.setDrawingBufferSize=function(y,G,se){Te=y,we=G,Ee=se,t.width=Math.floor(y*se),t.height=Math.floor(G*se),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,y,G)},this.setEffects=function(y){if(E===vn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let G=0;G<y.length;G++)if(y[G].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(he)},this.getViewport=function(y){return y.copy(Je)},this.setViewport=function(y,G,se,Y){y.isVector4?Je.set(y.x,y.y,y.z,y.w):Je.set(y,G,se,Y),K.viewport(he.copy(Je).multiplyScalar(Z()).round())},this.getScissor=function(y){return y.copy(W)},this.setScissor=function(y,G,se,Y){y.isVector4?W.set(y.x,y.y,y.z,y.w):W.set(y,G,se,Y),K.scissor(be.copy(W).multiplyScalar(Z()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(y){K.setScissorTest(ue=y)},this.setOpaqueSort=function(y){Ye=y},this.setTransparentSort=function(y){vt=y},this.getClearColor=function(y){return y.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(y=!0,G=!0,se=!0){let Y=0;if(y){let ee=!1;if(re!==null){let Se=re.texture.format;ee=m.has(Se)}if(ee){let Se=re.texture.type,Le=p.has(Se),De=Xe.getClearColor(),Be=Xe.getClearAlpha(),qe=De.r,tt=De.g,bt=De.b;Le?(b[0]=qe,b[1]=tt,b[2]=bt,b[3]=Be,M.clearBufferuiv(M.COLOR,0,b)):(T[0]=qe,T[1]=tt,T[2]=bt,T[3]=Be,M.clearBufferiv(M.COLOR,0,T))}else Y|=M.COLOR_BUFFER_BIT}G&&(Y|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Y|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&M.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),R!==null&&R.dispose(),Xe.dispose(),Ue.dispose(),le.dispose(),me.dispose(),oe.dispose(),S.dispose(),Ae.dispose(),J.dispose(),Pe.dispose(),ze.dispose(),ge.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",fr),Me.removeEventListener("sessionend",pr),j.stop()};function xt(y){y.preventDefault(),Dc("WebGLRenderer: Context Lost."),k=!0}function nt(){Dc("WebGLRenderer: Context Restored."),k=!1;let y=N.autoReset,G=Fe.enabled,se=Fe.autoUpdate,Y=Fe.needsUpdate,ee=Fe.type;lt(),N.autoReset=y,Fe.enabled=G,Fe.autoUpdate=se,Fe.needsUpdate=Y,Fe.type=ee}function Ve(y){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function At(y){let G=y.target;G.removeEventListener("dispose",At),Ot(G)}function Ot(y){nn(y),oe.remove(y)}function nn(y){let G=oe.get(y).programs;G!==void 0&&(G.forEach(function(se){ge.releaseProgram(se)}),(y.isShaderMaterial||y.isNodeMaterial)&&ge.releaseShaderCache(y))}this.renderBufferDirect=function(y,G,se,Y,ee,Se){G===null&&(G=ye);let Le=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=wt(y,G,se,Y,ee);K.setMaterial(Y,Le);let Be=se.index,qe=1;if(Y.wireframe===!0){if(Be=J.getWireframeAttribute(se),Be===void 0)return;qe=2}let tt=se.drawRange,bt=se.attributes.position,$e=tt.start*qe,gt=(tt.start+tt.count)*qe;Se!==null&&($e=Math.max($e,Se.start*qe),gt=Math.min(gt,(Se.start+Se.count)*qe)),Be!==null?($e=Math.max($e,0),gt=Math.min(gt,Be.count)):bt!=null&&($e=Math.max($e,0),gt=Math.min(gt,bt.count));let Lt=gt-$e;if(Lt<0||Lt===1/0)return;Pe.setup(ee,Y,De,se,Be);let St,Ct=ce;if(Be!==null&&(St=v.get(Be),Ct=_e,Ct.setIndex(St)),ee.isMesh)Y.wireframe===!0?(K.setLineWidth(Y.wireframeLinewidth*Z()),Ct.setMode(M.LINES)):Ct.setMode(M.TRIANGLES);else if(ee.isLine){let Ut=Y.linewidth;Ut===void 0&&(Ut=1),K.setLineWidth(Ut*Z()),ee.isLineSegments?Ct.setMode(M.LINES):ee.isLineLoop?Ct.setMode(M.LINE_LOOP):Ct.setMode(M.LINE_STRIP)}else ee.isPoints?Ct.setMode(M.POINTS):ee.isSprite&&Ct.setMode(M.TRIANGLES);if(ee.isBatchedMesh)if(q.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ut=ee._multiDrawStarts,Oe=ee._multiDrawCounts,je=ee._multiDrawCount,et=Be?v.get(Be).bytesPerElement:1,hn=oe.get(Y).currentProgram.getUniforms();for(let Rt=0;Rt<je;Rt++)hn.setValue(M,"_gl_DrawID",Rt),Ct.render(Ut[Rt]/et,Oe[Rt])}else if(ee.isInstancedMesh)Ct.renderInstances($e,Lt,ee.count);else if(se.isInstancedBufferGeometry){let Ut=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Oe=Math.min(se.instanceCount,Ut);Ct.renderInstances($e,Lt,Oe)}else Ct.render($e,Lt)};function dr(y,G,se,Y){z!==null&&y.isNodeMaterial&&z.setObject(Y,y),Ge===!0&&de.setState(y,se,!1),y.transparent===!0&&y.side===cn&&y.forceSinglePass===!1?(y.side=en,y.needsUpdate=!0,Ze(y,G,Y),y.side=Dn,y.needsUpdate=!0,Ze(y,G,Y),y.side=cn):Ze(y,G,Y)}this.compile=function(y,G,se=null){se===null&&(se=y),z!==null&&z.renderStart(y,G,se),w=le.get(se),w.init(G),_.push(w),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),y!==se&&y.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),te=this.localClippingEnabled,Ge=de.init(this.clippingPlanes,te),Ge===!0&&de.setGlobalState(this.clippingPlanes,G),z!==null&&Fe.render(w.state.shadowsArray,se,G);let Y=new Set;return y.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Se=ee.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let De=Se[Le];dr(De,se,G,ee),Y.add(De)}else dr(Se,se,G,ee),Y.add(Se)}),w=_.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(y,G,se=null){let Y=this.compile(y,G,se);return new Promise(ee=>{function Se(){if(Y.forEach(function(Le){let Be=oe.get(Le).currentProgram;(Be===void 0||Be.isReady())&&Y.delete(Le)}),Y.size===0){ee(y);return}setTimeout(Se,10)}q.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ki=null;function Co(y){Ki&&Ki(y)}function fr(){j.stop()}function pr(){j.start()}let j=new Vh;j.setAnimationLoop(Co),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(y){Ki=y,Me.setAnimationLoop(y),y===null?j.stop():j.start()},Me.addEventListener("sessionstart",fr),Me.addEventListener("sessionend",pr),this.render=function(y,G){if(G!==void 0&&G.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;z!==null&&z.renderStart(y,G);let se=Me.enabled===!0&&Me.isPresenting===!0,Y=R!==null&&(re===null||se)&&R.begin(C,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(G),G=Me.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,G,re),w=le.get(y,_.length),w.init(G),w.state.textureUnits=me.getTextureUnits(),_.push(w),X.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?We.setFromArrayCamera(G):xe.setFromProjectionMatrix(X,Sn,G.reversedDepth),te=this.localClippingEnabled,Ge=de.init(this.clippingPlanes,te),D=Ue.get(y,g.length),D.init(),g.push(D),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Le=C.xr.getDepthSensingMesh();Le!==null&&Ne(Le,G,-1/0,C.sortObjects)}Ne(y,G,0,C.sortObjects),D.finish(),z!==null&&z.updateLights(w.state.lightsArray),C.sortObjects===!0&&D.sort(Ye,vt),P=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,P&&Xe.addToRenderList(D,y),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&de.beginShadows();let ee=w.state.shadowsArray;if(Fe.render(ee,y,G),Ge===!0&&de.endShadows(),(Y&&R.hasRenderPass())===!1){let Le=D.opaque,De=D.transmissive;if(w.setupLights(),G.isArrayCamera){let Be=G.cameras;if(De.length>0)for(let qe=0,tt=Be.length;qe<tt;qe++){let bt=Be[qe];Qe(Le,De,y,bt)}P&&Xe.render(y);for(let qe=0,tt=Be.length;qe<tt;qe++){let bt=Be[qe];ke(D,y,bt,bt.viewport)}}else De.length>0&&Qe(Le,De,y,G),P&&Xe.render(y),ke(D,y,G)}re!==null&&Q===0&&(me.updateMultisampleRenderTarget(re),me.updateRenderTargetMipmap(re)),Y&&R.end(C),y.isScene===!0&&y.onAfterRender(C,y,G),Pe.resetDefaultState(),$=-1,H=null,_.pop(),_.length>0?(w=_[_.length-1],me.setTextureUnits(w.state.textureUnits),Ge===!0&&de.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?D=g[g.length-1]:D=null,z!==null&&z.renderEnd()};function Ne(y,G,se,Y){if(y.visible===!1)return;if(y.layers.test(G.layers)){if(y.isGroup)se=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(G);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Le=G.isArrayCamera?We:xe;if(!y.frustumCulled||y.intersectsFrustum(Le)){Y&&ve.setFromMatrixPosition(y.matrixWorld).applyMatrix4(X);let De=Ae.update(y),Be=y.material;Be.visible&&D.push(y,De,Be,se,ve.z,null,G)}}else if(y.isMesh||y.isLine||y.isPoints){let Le=G.isArrayCamera?We:xe;if(!y.frustumCulled||y.intersectsFrustum(Le)){let De=Ae.update(y),Be=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ve.copy(y.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ve.copy(De.boundingSphere.center)),ve.applyMatrix4(y.matrixWorld).applyMatrix4(X)),Array.isArray(Be)){let qe=De.groups;for(let tt=0,bt=qe.length;tt<bt;tt++){let $e=qe[tt],gt=Be[$e.materialIndex];gt&&gt.visible&&D.push(y,De,gt,se,ve.z,$e,G)}}else Be.visible&&D.push(y,De,Be,se,ve.z,null,G)}}}let Se=y.children;for(let Le=0,De=Se.length;Le<De;Le++)Ne(Se[Le],G,se,Y)}function ke(y,G,se,Y){let{opaque:ee,transmissive:Se,transparent:Le}=y;w.setupLightsView(se),Ge===!0&&de.setGlobalState(C.clippingPlanes,se),Y&&K.viewport(he.copy(Y)),ee.length>0&&Ce(ee,G,se),Se.length>0&&Ce(Se,G,se),Le.length>0&&Ce(Le,G,se),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Qe(y,G,se,Y){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let $e=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new $t(1,1,{generateMipmaps:!0,type:$e?mn:vn,minFilter:Hn,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Se=w.state.transmissionRenderTarget[Y.id],Le=Y.viewport||he;Se.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);let De=C.getRenderTarget(),Be=C.getActiveCubeFace(),qe=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(ie),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),P&&Xe.render(se);let tt=C.toneMapping;C.toneMapping=Rn;let bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),Ge===!0&&de.setGlobalState(C.clippingPlanes,Y),Ce(y,se,Y),me.updateMultisampleRenderTarget(Se),me.updateRenderTargetMipmap(Se),q.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let gt=0,Lt=G.length;gt<Lt;gt++){let St=G[gt],{object:Ct,geometry:Ut,material:Oe,group:je}=St;if(Oe.side===cn&&Ct.layers.test(Y.layers)){let et=Oe.side;Oe.side=en,Oe.needsUpdate=!0,rt(Ct,se,Y,Ut,Oe,je),Oe.side=et,Oe.needsUpdate=!0,$e=!0}}$e===!0&&(me.updateMultisampleRenderTarget(Se),me.updateRenderTargetMipmap(Se))}C.setRenderTarget(De,Be,qe),C.setClearColor(ie,fe),bt!==void 0&&(Y.viewport=bt),C.toneMapping=tt}function Ce(y,G,se){let Y=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,Se=y.length;ee<Se;ee++){let Le=y[ee],{object:De,geometry:Be,group:qe}=Le,tt=Le.material;tt.allowOverride===!0&&Y!==null&&(tt=Y),De.layers.test(se.layers)&&rt(De,G,se,Be,tt,qe)}}function rt(y,G,se,Y,ee,Se){z!==null&&ee.isNodeMaterial&&z.setObject(y,ee),y.onBeforeRender(C,G,se,Y,ee,Se),y.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),ee.onBeforeRender(C,G,se,Y,y,Se),ee.transparent===!0&&ee.side===cn&&ee.forceSinglePass===!1?(ee.side=en,ee.needsUpdate=!0,C.renderBufferDirect(se,G,Y,ee,y,Se),ee.side=Dn,ee.needsUpdate=!0,C.renderBufferDirect(se,G,Y,ee,y,Se),ee.side=cn):C.renderBufferDirect(se,G,Y,ee,y,Se),y.onAfterRender(C,G,se,Y,ee,Se)}function dt(y){let G=0;for(let se of y)se.texture!==null&&G++;return G}function Ze(y,G,se){G.isScene!==!0&&(G=ye);let Y=oe.get(y),ee=w.state.lights,Se=w.state.shadowsArray,Le=ee.state.version,De=ge.getParameters(y,ee.state,Se,G,se,w.state.lightProbeGridArray),Be=ge.getProgramCacheKey(De),qe=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let tt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Y.envMap=S.get(y.envMap||Y.environment,tt),Y.envMapRotation=Y.environment!==null&&y.envMap===null?G.environmentRotation:y.envMapRotation,qe===void 0&&(y.addEventListener("dispose",At),qe=new Map,Y.programs=qe,Y.programVariants=new Map);let bt=qe.get(Be);if(bt!==void 0){if(Y.currentProgram===bt&&Y.lightsStateVersion===Le)return at(y,De),bt}else De.uniforms=ge.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,se,De),y.onBeforeCompile(De,C),bt=ge.acquireProgram(De,Be),qe.set(Be,bt),Y.uniforms=De.uniforms;let $e=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&($e.clippingPlanes=de.uniform),at(y,De),Y.needsLights=ot(y),Y.lightsStateVersion=Le,Y.needsLights&&($e.ambientLightColor.value=ee.state.ambient,$e.sunLights.value=ee.state.sun,$e.sunLightShadows.value=ee.state.sunShadow,$e.directionalLights.value=ee.state.directional,$e.directionalLightShadows.value=ee.state.directionalShadow,$e.spotLights.value=ee.state.spot,$e.spotLightShadows.value=ee.state.spotShadow,$e.rectAreaLights.value=ee.state.rectArea,$e.ltc_1.value=ee.state.rectAreaLTC1,$e.ltc_2.value=ee.state.rectAreaLTC2,$e.pointLights.value=ee.state.point,$e.pointLightShadows.value=ee.state.pointShadow,$e.hemisphereLights.value=ee.state.hemi,$e.sunShadowMatrix.value=ee.state.sunShadowMatrix,$e.sunShadowCascade.value=ee.state.sunShadowCascade,$e.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,$e.spotLightMatrix.value=ee.state.spotLightMatrix,$e.spotLightMap.value=ee.state.spotLightMap,$e.pointShadowMatrix.value=ee.state.pointShadowMatrix),Y.numLightProbeGrids=dt(w.state.lightProbeGridArray),Y.currentProgram=bt,Y.uniformsList=null,bt}function it(y,G,se,Y,ee){let Se=oe.get(y),Le=Se.currentProgram.id+","+Y+","+ee,De=Se.programVariants.get(Le);return De===void 0?(De=Ze(y,G,se),Se.programVariants.set(Le,De)):(Se.currentProgram=De,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=ee),De}function F(y){if(y.uniformsList===null){let G=y.currentProgram.getUniforms();y.uniformsList=_s.seqWithValue(G.seq,y.uniforms)}return y.uniformsList}function at(y,G){let se=oe.get(y);se.outputColorSpace=G.outputColorSpace,se.batching=G.batching,se.batchingColor=G.batchingColor,se.instancing=G.instancing,se.instancingColor=G.instancingColor,se.instancingMorph=G.instancingMorph,se.skinning=G.skinning,se.morphTargets=G.morphTargets,se.morphNormals=G.morphNormals,se.morphColors=G.morphColors,se.morphTargetsCount=G.morphTargetsCount,se.numClippingPlanes=G.numClippingPlanes,se.numIntersection=G.numClipIntersection,se.vertexAlphas=G.vertexAlphas,se.vertexTangents=G.vertexTangents,se.toneMapping=G.toneMapping}function wt(y,G,se,Y,ee){G.isScene!==!0&&(G=ye),me.resetTextureUnits();let Se=G.fog,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,De=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Mt.workingColorSpace,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qe=S.get(Y.envMap||Le,Be),tt=Y.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,bt=!!se.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$e=!!se.morphAttributes.position,gt=!!se.morphAttributes.normal,Lt=!!se.morphAttributes.color,St=Rn;Y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(St=C.toneMapping);let Ct=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0,Oe=oe.get(Y),je=w.state.lights;if(Ge===!0&&(te===!0||y!==H)){let kt=y===H&&Y.id===$;de.setState(Y,y,kt)}let et=!1,hn=!1;Y.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==je.state.version||ee.isBatchedMesh&&Oe.batching===!1||!ee.isBatchedMesh&&Oe.batching===!0||ee.isBatchedMesh&&Oe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Oe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Oe.instancing===!1||!ee.isInstancedMesh&&Oe.instancing===!0||ee.isSkinnedMesh&&Oe.skinning===!1||!ee.isSkinnedMesh&&Oe.skinning===!0||ee.isInstancedMesh&&Oe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Oe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Oe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Oe.instancingMorph===!1&&ee.morphTexture!==null||Oe.envMap!==qe||Y.fog===!0&&Oe.fog!==Se||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==de.numPlanes||Oe.numIntersection!==de.numIntersection)||Oe.vertexAlphas!==tt||Oe.vertexTangents!==bt||Oe.morphTargets!==$e||Oe.morphNormals!==gt||Oe.morphColors!==Lt||Oe.morphTargetsCount!==Ut||Oe.numLightProbeGrids!==dt(w.state.lightProbeGridArray)?et=!0:(Oe.outputColorSpace!==De||Oe.toneMapping!==St)&&(hn=!0):(et=!0,Oe.__version=Y.version);let Rt=Oe.currentProgram;(et===!0||hn===!0)&&(Rt=hn===!0?it(Y,G,ee,De,St):Ze(Y,G,ee),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,Rt,Oe));let Wn=!1,pi=!1,Li=!1,Bt=Rt.getUniforms(),Jt=Oe.uniforms;if(K.useProgram(Rt.program)&&(Wn=!0,pi=!0,Li=!0),Y.id!==$&&($=Y.id,pi=!0),Wn||H!==y){K.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Bt.setValue(M,"projectionMatrix",y.projectionMatrix),Bt.setValue(M,"viewMatrix",y.matrixWorldInverse);let Qt=Bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(M,pe.setFromMatrixPosition(y.matrixWorld)),A.logarithmicDepthBuffer&&Bt.setValue(M,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Bt.setValue(M,"isOrthographic",y.isOrthographicCamera===!0),H!==y&&(H=y,pi=!0,Li=!0)}if(Oe.needsLights&&(je.state.sunShadowMap.length>0&&Bt.setValue(M,"sunShadowMap",je.state.sunShadowMap,me),je.state.directionalShadowMap.length>0&&Bt.setValue(M,"directionalShadowMap",je.state.directionalShadowMap,me),je.state.spotShadowMap.length>0&&Bt.setValue(M,"spotShadowMap",je.state.spotShadowMap,me),je.state.pointShadowMap.length>0&&Bt.setValue(M,"pointShadowMap",je.state.pointShadowMap,me)),ee.isSkinnedMesh){Bt.setOptional(M,ee,"bindMatrix"),Bt.setOptional(M,ee,"bindMatrixInverse");let kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Bt.setValue(M,"boneTexture",kt.boneTexture,me))}ee.isBatchedMesh&&(Bt.setOptional(M,ee,"batchingTexture"),Bt.setValue(M,"batchingTexture",ee._matricesTexture,me),Bt.setOptional(M,ee,"batchingIdTexture"),Bt.setValue(M,"batchingIdTexture",ee._indirectTexture,me),Bt.setOptional(M,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Bt.setValue(M,"batchingColorTexture",ee._colorsTexture,me));let Pn=se.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&U.update(ee,se,Rt),(pi||Oe.receiveShadow!==ee.receiveShadow)&&(Oe.receiveShadow=ee.receiveShadow,Bt.setValue(M,"receiveShadow",ee.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Jt.envMapIntensity.value=G.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=p0()),pi){if(Bt.setValue(M,"toneMappingExposure",C.toneMappingExposure),Oe.needsLights&&Pt(Jt,Li),Se&&Y.fog===!0&&Re.refreshFogUniforms(Jt,Se),Re.refreshMaterialUniforms(Jt,Y,Ee,we,w.state.transmissionRenderTarget[y.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let kt=B,Qt=0;for(let qn of w.state.lightProbeGridArray)qn.texture!==null&&(kt.textures[Qt]=qn.texture,kt.min[Qt]=qn.boundingBox.min,kt.max[Qt]=qn.boundingBox.max,kt.resolution[Qt]=qn.resolution,kt.intensity[Qt]=qn.intensity,Qt++);for(let qn in kt)kt[qn].length=Qt;Jt.probesSH.value=kt.textures,Jt.probesMin.value=kt.min,Jt.probesMax.value=kt.max,Jt.probesResolution.value=kt.resolution,Jt.probesIntensity.value=kt.intensity}_s.upload(M,F(Oe),Jt,me)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_s.upload(M,F(Oe),Jt,me),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Bt.setValue(M,"center",ee.center),Bt.setValue(M,"modelViewMatrix",ee.modelViewMatrix),Bt.setValue(M,"normalMatrix",ee.normalMatrix),Bt.setValue(M,"modelMatrix",ee.matrixWorld),Y.uniformsGroups!==void 0){let kt=Y.uniformsGroups;for(let Qt=0,qn=kt.length;Qt<qn;Qt++){let dl=kt[Qt];ze.update(dl,Rt),ze.bind(dl,Rt)}}return Rt}function Pt(y,G){y.ambientLightColor.needsUpdate=G,y.sunLights.needsUpdate=G,y.sunLightShadows.needsUpdate=G,y.directionalLights.needsUpdate=G,y.directionalLightShadows.needsUpdate=G,y.pointLights.needsUpdate=G,y.pointLightShadows.needsUpdate=G,y.spotLights.needsUpdate=G,y.spotLightShadows.needsUpdate=G,y.rectAreaLights.needsUpdate=G,y.hemisphereLights.needsUpdate=G}function ot(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,G,se){let Y=oe.get(y);Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),oe.get(y.texture).__webglTexture=G,oe.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:se,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,G){let se=oe.get(y);se.__webglFramebuffer=G,se.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(y,G=0,se=0){re=y,ne=G,Q=se;let Y=null,ee=!1,Se=!1;if(y){let De=oe.get(y);if(De.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(M.FRAMEBUFFER,De.__webglFramebuffer),he.copy(y.viewport),be.copy(y.scissor),He=y.scissorTest,K.viewport(he),K.scissor(be),K.setScissorTest(He),$=-1;return}else if(De.__webglFramebuffer===void 0)me.setupRenderTarget(y);else if(De.__hasExternalTextures)me.rebindTextures(y,oe.get(y.texture).__webglTexture,oe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let tt=y.depthTexture;if(De.__boundDepthTexture!==tt){if(tt!==null&&oe.has(tt)&&(y.width!==tt.image.width||y.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(y)}}let Be=y.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Se=!0);let qe=oe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?Y=qe[G][se]:Y=qe[G],ee=!0):y.samples>0&&me.useMultisampledRTT(y)===!1?Y=oe.get(y).__webglMultisampledFramebuffer:Array.isArray(qe)?Y=qe[se]:Y=qe,he.copy(y.viewport),be.copy(y.scissor),He=y.scissorTest}else he.copy(Je).multiplyScalar(Ee).round(),be.copy(W).multiplyScalar(Ee).round(),He=ue;if(se!==0&&(Y=O),K.bindFramebuffer(M.FRAMEBUFFER,Y)&&K.drawBuffers(y,Y),K.viewport(he),K.scissor(be),K.setScissorTest(He),ee){let De=oe.get(y.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,se)}else if(Se){let De=G;for(let Be=0;Be<y.textures.length;Be++){let qe=oe.get(y.textures[Be]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Be,qe.__webglTexture,se,De)}}else if(y!==null&&se!==0){let De=oe.get(y.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,De.__webglTexture,se)}$=-1};function ft(y){let G=oe.get(y);return(G.__readFormat!==y.format||G.__readType!==y.type)&&(G.__readFormat=y.format,G.__readType=y.type,G.__formatReadable=A.textureFormatReadable(y.format),G.__typeReadable=A.textureTypeReadable(y.type)),G}this.readRenderTargetPixels=function(y,G,se,Y,ee,Se,Le,De=0){if(!(y&&y.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=oe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Array.isArray(Be)&&(Be=Be[0]),Be){let qe=K.getBoundFramebuffer(M.READ_FRAMEBUFFER);K.bindFramebuffer(M.READ_FRAMEBUFFER,Be);try{let tt=y.textures[De],bt=tt.format,$e=tt.type;y.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+De);let gt=ft(tt);if(gt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=y.width-Y&&se>=0&&se<=y.height-ee&&M.readPixels(G,se,Y,ee,Ie.convert(bt),Ie.convert($e),Se)}finally{K.bindFramebuffer(M.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(y,G,se,Y,ee,Se,Le,De=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=oe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Array.isArray(Be)&&(Be=Be[0]),Be)if(G>=0&&G<=y.width-Y&&se>=0&&se<=y.height-ee){let qe=K.getBoundFramebuffer(M.READ_FRAMEBUFFER);K.bindFramebuffer(M.READ_FRAMEBUFFER,Be);let tt=y.textures[De],bt=tt.format,$e=tt.type;y.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+De);let gt=ft(tt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Lt),M.bufferData(M.PIXEL_PACK_BUFFER,Se.byteLength,M.STREAM_READ),M.readPixels(G,se,Y,ee,Ie.convert(bt),Ie.convert($e),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(M.READ_FRAMEBUFFER,qe);let St=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await gh(M,St,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Lt),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Se),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(Lt),M.deleteSync(St),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,G=null,se=0){let Y=Math.pow(2,-se),ee=Math.floor(y.image.width*Y),Se=Math.floor(y.image.height*Y),Le=G!==null?G.x:0,De=G!==null?G.y:0;me.setTexture2D(y,0),K.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,se,0,0,Le,De,ee,Se),K.unbindTexture()},this.copyTextureToTexture=function(y,G,se=null,Y=null,ee=0,Se=0){let Le,De,Be,qe,tt,bt,$e,gt,Lt,St=y.isCompressedTexture?y.mipmaps[Se]:y.image;if(se!==null)Le=se.max.x-se.min.x,De=se.max.y-se.min.y,Be=se.isBox3?se.max.z-se.min.z:1,qe=se.min.x,tt=se.min.y,bt=se.isBox3?se.min.z:0;else{let Bt=Math.pow(2,-ee);Le=Math.floor(y.width*Bt),De=Math.floor(y.height*Bt),y.isDataArrayTexture?Be=St.depth:y.isData3DTexture?Be=Math.floor(St.depth*Bt):Be=1,qe=0,tt=0,bt=0}Y!==null?($e=Y.x,gt=Y.y,Lt=Y.z):($e=0,gt=0,Lt=0);let Ct=Ie.convert(G.format),Ut=Ie.convert(G.type),Oe;G.isData3DTexture?(me.setTexture3D(G,0),Oe=M.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(me.setTexture2DArray(G,0),Oe=M.TEXTURE_2D_ARRAY):(me.setTexture2D(G,0),Oe=M.TEXTURE_2D),K.activeTexture(M.TEXTURE0),K.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,G.flipY),K.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),K.pixelStorei(M.UNPACK_ALIGNMENT,G.unpackAlignment);let je=K.getParameter(M.UNPACK_ROW_LENGTH),et=K.getParameter(M.UNPACK_IMAGE_HEIGHT),hn=K.getParameter(M.UNPACK_SKIP_PIXELS),Rt=K.getParameter(M.UNPACK_SKIP_ROWS),Wn=K.getParameter(M.UNPACK_SKIP_IMAGES);K.pixelStorei(M.UNPACK_ROW_LENGTH,St.width),K.pixelStorei(M.UNPACK_IMAGE_HEIGHT,St.height),K.pixelStorei(M.UNPACK_SKIP_PIXELS,qe),K.pixelStorei(M.UNPACK_SKIP_ROWS,tt),K.pixelStorei(M.UNPACK_SKIP_IMAGES,bt);let pi=y.isDataArrayTexture||y.isData3DTexture,Li=G.isDataArrayTexture||G.isData3DTexture;if(y.isDepthTexture){let Bt=oe.get(y),Jt=oe.get(G),Pn=oe.get(Bt.__renderTarget),kt=oe.get(Jt.__renderTarget);K.bindFramebuffer(M.READ_FRAMEBUFFER,Pn.__webglFramebuffer),K.bindFramebuffer(M.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<Be;Qt++)pi&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,oe.get(y).__webglTexture,ee,bt+Qt),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,oe.get(G).__webglTexture,Se,Lt+Qt)),M.blitFramebuffer(qe,tt,qe+Le,tt+De,$e,gt,$e+Le,gt+De,M.DEPTH_BUFFER_BIT,M.NEAREST);K.bindFramebuffer(M.READ_FRAMEBUFFER,null),K.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(ee!==0||y.isRenderTargetTexture||oe.has(y)){let Bt=oe.get(y),Jt=oe.get(G);K.bindFramebuffer(M.READ_FRAMEBUFFER,L),K.bindFramebuffer(M.DRAW_FRAMEBUFFER,V);for(let Pn=0;Pn<Be;Pn++)pi?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Bt.__webglTexture,ee,bt+Pn):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Bt.__webglTexture,ee),Li?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Jt.__webglTexture,Se,Lt+Pn):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Jt.__webglTexture,Se),ee!==0?M.blitFramebuffer(qe,tt,qe+Le,tt+De,$e,gt,$e+Le,gt+De,M.COLOR_BUFFER_BIT,M.NEAREST):Li?M.copyTexSubImage3D(Oe,Se,$e,gt,Lt+Pn,qe,tt,Le,De):M.copyTexSubImage2D(Oe,Se,$e,gt,qe,tt,Le,De);K.bindFramebuffer(M.READ_FRAMEBUFFER,null),K.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Li?y.isDataTexture||y.isData3DTexture?M.texSubImage3D(Oe,Se,$e,gt,Lt,Le,De,Be,Ct,Ut,St.data):G.isCompressedArrayTexture?M.compressedTexSubImage3D(Oe,Se,$e,gt,Lt,St.width,St.height,Be,Ct,St.data):M.texSubImage3D(Oe,Se,$e,gt,Lt,Le,De,Be,Ct,Ut,St):y.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Se,$e,gt,Le,De,Ct,Ut,St.data):y.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Se,$e,gt,St.width,St.height,Ct,St.data):M.texSubImage2D(M.TEXTURE_2D,Se,$e,gt,Le,De,Ct,Ut,St);K.pixelStorei(M.UNPACK_ROW_LENGTH,je),K.pixelStorei(M.UNPACK_IMAGE_HEIGHT,et),K.pixelStorei(M.UNPACK_SKIP_PIXELS,hn),K.pixelStorei(M.UNPACK_SKIP_ROWS,Rt),K.pixelStorei(M.UNPACK_SKIP_IMAGES,Wn),Se===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&M.generateMipmap(Oe),K.unbindTexture()},this.initRenderTarget=function(y){oe.get(y).__webglFramebuffer===void 0&&me.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?me.setTextureCube(y,0):y.isData3DTexture?me.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?me.setTexture2DArray(y,0):me.setTexture2D(y,0),K.unbindTexture()},this.resetState=function(){ne=0,Q=0,re=null,K.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var lr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),T=0;T<p.length;++T){var B=p.charCodeAt(T);b[T]=B>96?B-97:B>64?B-39:B+4}for(var D=0,T=0;T<p.length;++T)b[D++]=b[T]<60?n[b[T]]:(b[T]-60)*64+b[++T];return b.buffer.slice(0,D)}function c(p,b,T,B,D,w,g){var _=p.exports.sbrk,R=B+3&-4,C=_(R*D),k=_(w.length),z=new Uint8Array(p.exports.memory.buffer);z.set(w,k);var O=b(C,B,D,k,w.length);if(O==0&&g&&g(C,R,D),T.set(z.subarray(C,C+B*D)),_(C-_(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function l(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(T){var B=T.data;b.pending-=B.count,b.requests[B.id][B.action](B.value),delete b.requests[B.id]},b}function x(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),T=new Blob([b],{type:"text/javascript"}),B=URL.createObjectURL(T),D=u.length;D<p;++D)u[D]=l(B);for(var D=p;D<u.length;++D)u[D].object.postMessage({});u.length=p,URL.revokeObjectURL(B)}function E(p,b,T,B,D){for(var w=u[0],g=1;g<u.length;++g)u[g].pending<w.pending&&(w=u[g]);return new Promise(function(_,R){var C=new Uint8Array(T),k=++d;w.pending+=p,w.requests[k]={resolve:_,reject:R},w.object.postMessage({id:k,count:p,size:b,source:C,mode:B,filter:D},[C.buffer])})}function m(p){var b=p.data;self.ready.then(function(T){if(!b.id)return self.close();try{var B=new Uint8Array(b.count*b.size);c(T,T.exports[b.mode],B,b.count,b.size,b.source,T.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:B},[B.buffer])}catch(D){self.postMessage({id:b.id,count:b.count,action:"reject",value:D})}})}return{ready:a,supported:!0,useWorkers:function(p){x(p)},decodeVertexBuffer:function(p,b,T,B,D){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,T,B,r.exports[h[D]])},decodeIndexBuffer:function(p,b,T,B){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,T,B)},decodeIndexSequence:function(p,b,T,B){c(r,r.exports.meshopt_decodeIndexSequence,p,b,T,B)},decodeGltfBuffer:function(p,b,T,B,D,w){c(r,r.exports[f[D]],p,b,T,B,r.exports[h[w]])},decodeGltfBufferAsync:function(p,b,T,B,D){return u.length>0?E(p,b,T,f[B],h[D]):a.then(function(){var w=new Uint8Array(p*b);return c(r,r.exports[f[B]],w,p,b,T,r.exports[h[D]]),w})}}})();var jt=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 h13(float p){vec3 q=fract(vec3(p)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn2(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn3(p);p=p*2.03+vec3(17.3,9.1,4.7);a*=.5;}return s;}
`,fi=`
uniform sampler2D tSdf; uniform vec4 uSdf;
float sdAt(vec2 p){
  vec2 uv=vec2((p.x-uSdf.x+.5)/uSdf.z,(uSdf.y-p.y+.5)/uSdf.w);
  vec2 o=abs(uv-.5)-.5; if(max(o.x,o.y)>0.) return -8.;
  vec4 t=texture2D(tSdf,uv); return (t.r*65280.+t.g*255.)/65535.*24.-8.;
}
vec2 sdGrad(vec2 p){ const float e=.75;
  return vec2(sdAt(p+vec2(e,0.))-sdAt(p-vec2(e,0.)), sdAt(p+vec2(0.,e))-sdAt(p-vec2(0.,e)))/(2.*e); }
`,eu=`
vec3 bumpN(vec3 n, vec3 vp, float h){
  vec3 dpx=dFdx(vp), dpy=dFdy(vp); float hx=dFdx(h), hy=dFdy(h);
  vec3 r1=cross(dpy,n), r2=cross(n,dpx); float det=dot(dpx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*n-g);
}
`;var tu=`
float crack2(vec2 p){ vec2 i=floor(p), f=fract(p); float d1=9., d2=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y)); vec2 r=g+h22(i+g)-f; float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;} else if(d<d2) d2=d; }
  return sqrt(d2)-sqrt(d1); }
`;var Vn=17/255,Dt=i=>i<0?0:i>1?1:i,Wt=i=>(i=Dt(i),i*i*(3-2*i)),tn=(i,e,t)=>Wt((t-i)/(e-i)),go=(i,e,t)=>i+(e-i)*t;function nu(i,e,t,n){let s=i.n,r=i.ni,a=new Uint16Array(s*4),o=new Int8Array(s*4),c=new Uint32Array(r);lr.decodeVertexBuffer(new Uint8Array(a.buffer),s,8,e[t]),lr.decodeVertexBuffer(new Uint8Array(o.buffer),s,4,e[t+1]),lr.decodeIndexBuffer(new Uint8Array(c.buffer),r,4,e[t+2]);let h=new Float32Array(s*3),f=new Float32Array(s*3);for(let d=0;d<s;d++){let l=o[d*4],x=o[d*4+1],E=o[d*4+2],m=Math.hypot(l,x,E)||1;for(let p=0;p<3;p++)h[d*3+p]=i.min[p]+a[d*4+p]*i.scale;f[d*3]=l/m,f[d*3+1]=x/m,f[d*3+2]=E/m}let u=new Kt;if(u.setAttribute("position",new _t(h,3)),u.setAttribute("normal",new _t(f,3)),n){let d=new Float32Array(s*3);for(let l=0;l<s;l++){let x=o[l*4+3]+128;d[l*3]=x>>1,d[l*3+1]=x&1,d[l*3+2]=a[l*4+3]/65535*16}u.setAttribute("aS",new _t(d,3))}return u.setIndex(new _t(s<65536?new Uint16Array(c):c,1)),u}var iu=i=>(i.flipY=!1,i.colorSpace=In,i.generateMipmaps=!1,i.minFilter=i.magFilter=Vt,i.wrapS=i.wrapT=an,i.needsUpdate=!0,i);async function su(i,e,t){if(t){let l=await fetch(i+e+".json");if(!l.ok)throw new Error("model "+e);let x=await l.json();if(x.head)return{head:x.head,sdf:null,far:null,farInfo:null,cut:null,geo:null,sgeo:null}}let n=null,s=null,r=null,[a,o]=await Promise.all([fetch(i+e+".json").then(l=>{if(!l.ok)throw new Error("model "+e);return l.json()}).then(async l=>{l.cut&&(r=l.cut),l.far&&(s=l.far,n=iu(await new Ci().loadAsync(i+e+".far.png")));let x=atob(l.wm),E=x.length,m=new Uint8Array(E);for(let p=0;p<E;p++)m[p]=x.charCodeAt(p);return m.buffer}),new Ci().loadAsync(i+e+".sdf.png")]),c=new DataView(a),h=c.getUint32(4,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,h))),u=8+h,d=f.blobs.map(l=>{let x=new Uint8Array(a,u,l);return u+=l+(4-l%4)%4,x});return await lr.ready,iu(o),{head:f,sdf:o,far:n,farInfo:s,cut:r,geo:nu(f.mesh,d,0,!1),sgeo:f.shards?nu(f.shards,d,3,!0):null}}async function vo(i,e){let t=await new Ci().loadAsync(i);return t.colorSpace=Zt,t.wrapS=t.wrapT=ls,t.minFilter=Hn,t.magFilter=Vt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t}function ru(i){let e=new ci;e.add(new on(new qs(60,48,24),new Tt({side:en,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n=normalize(d);
      float page=smoothstep(.10,-.22,n.z); float up=n.y*.5+.5;
      vec3 studio=mix(vec3(.028,.03,.038),vec3(.17,.18,.21),pow(clamp(up,0.,1.),1.6));
      gl_FragColor=vec4(mix(studio,vec3(.9),page),1.); }`})));let t=(c,h,f,u,d,l,x=16777215)=>{let E=new on(new hi(c,h),new ms({color:new pt(x).multiplyScalar(l),side:cn}));E.position.set(f,u,d),E.lookAt(0,0,0),e.add(E)};t(36,17,-15,27,30,6.5),t(5,38,35,3,15,4.6),t(3,30,-37,-5,11,2),t(44,5,0,-31,19,1.3),t(9,9,17,17,42,2.2,16773340);let n=i.toneMapping;i.toneMapping=Rn;let s=new Es(i),r=s.fromScene(e,.015).texture;s.dispose();let a=new Wi(256,{type:mn,generateMipmaps:!0,minFilter:Hn,magFilter:Vt});return new Bi(.1,200,a).update(i,e),i.toneMapping=n,e.traverse(c=>{c.isMesh&&(c.geometry.dispose(),c.material.dispose())}),{pmrem:r,cube:a.texture}}var g0=`uniform float uInfl; varying vec3 vP; varying vec3 vN0;
#define HH ${6.2.toFixed(2)}
`+jt,v0=`vN0=objectNormal; objectNormal=normalize(vec3(objectNormal.xy*max(uInfl,.02),objectNormal.z+1e-4));
`,x0=`vP=transformed; transformed.z=(transformed.z+HH)*uInfl;
`,A0=`uniform float uInk,uT,uS; varying vec3 vP; varying vec3 vN0;
#define HH ${6.2.toFixed(2)}
`+jt+eu+`
// planar pattern coordinates that keep going round the rounded rim instead of smearing
vec2 wrapXY(){ vec3 n=normalize(vN0); float th=acos(clamp(n.z,-1.,1.)); vec2 d=n.xy/max(length(n.xy),1e-4); return vP.xy+d*${(7*.94).toFixed(2)}*(th-sin(th)); }
`,b0=`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${Vn.toFixed(5)}),uInk);
`;function xo(i,e,t){let n=new vs(i);return t.defines&&Object.assign(n.defines,t.defines),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+g0+(t.vh||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+v0+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+x0+(t.vb||"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+A0+(t.fh||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.fc||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.fr||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fn||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fe||"")).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(t.fm||"")).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
`+b0)},n.customProgramCacheKey=()=>e,n}var Cs=class{constructor(e,t,n,s,r){this.r=e;let a={type:mn,format:xn,minFilter:Vt,magFilter:Vt,depthBuffer:!1,stencilBuffer:!1,wrapS:an,wrapT:an};this.a=new $t(t,n,a),this.b=new $t(t,n,a),this.u=Object.assign({tPrev:{value:null}},r),this.mat=new Tt({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:s}),this.mesh=new on(new hi(2,2),this.mat),this.mesh.frustumCulled=!1,this.scene=new ci,this.scene.add(this.mesh),this.cam=new Si(-1,1,1,-1,0,1),this.clear()}step(){this.u.tPrev.value=this.a.texture;let e=this.r.getRenderTarget();this.r.setRenderTarget(this.b),this.r.render(this.scene,this.cam),this.r.setRenderTarget(e);let t=this.a;this.a=this.b,this.b=t}clear(){let e=this.r.getRenderTarget(),t=new pt;this.r.getClearColor(t);let n=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let s of[this.a,this.b])this.r.setRenderTarget(s),this.r.clear();this.r.setClearColor(t,n),this.r.setRenderTarget(e)}get tex(){return this.a.texture}dispose(){this.a.dispose(),this.b.dispose(),this.mat.dispose(),this.mesh.geometry.dispose()}};async function Ao(i,e){let t=await new Ci().loadAsync(i);return t.colorSpace=In,t.premultiplyAlpha=!0,t.wrapS=t.wrapT=an,t.minFilter=Hn,t.magFilter=Vt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t.needsUpdate=!0,t}var Ss=[{li:0,tr:"marka_b",en:"brand_b",kind:"food1"},{li:1,tr:"kimligi",en:"identity",kind:"chase"},{li:2,tr:"seo",en:"seo",kind:"moss"},{li:3,tr:"sosyal",en:"social",kind:"fur"},{li:4,tr:"ai_gor",en:"ai_vis",kind:"dots2"},{li:5,tr:"lead",en:"lead",kind:"fire"}],y0=6,_0=.35,E0=.7,M0=.55,Zc=["fur"],w0=2.8,C0=.3,au=[0,4,5,3,1,2],$c=class{constructor(e,t,n){this.E=e,this.li=t,this.i=n,this.vars={},this.cur=null,this.ph=0,this.t=0,this.x=0,this.tl=0,this.born=1/0,this.spent=!1,this.hot=0,this.k=1,this.T=0,this.resting=!1,this.live=!1,this.ptr={x:0,y:0,vx:0,vy:0,sp:0,on:!1},this.gx=0,this.gy=0,this.s=1,this.away=0,this.going=0}span(e){let t=Ss[this.i].sel||".w3";return this.li.querySelector('[data-l="'+e+'"] '+t)||this.li.querySelector(t)}kind(){return this.E.kinds[this.i]||Ss[this.i].kind}own(e){let t=Ss[this.i],n=t.of&&t.of[this.kind()];return n?n[e==="en"?1:0]:t[e==="en"?"en":"tr"]}key(e){let t=this.span(e),n=t&&t.getAttribute("data-w");return n&&!this.E.bad[n]?n:this.own(e)}id(e){return e+"|"+this.key(e)+"|"+this.kind()}make(e,t){let n=this.E,[s,r,a]=e.split("|"),o=this.span(s);if(t.cut&&o&&o.getAttribute("data-cut")!==r){let m=o.textContent;o.setAttribute("data-cut",r),o.style.cssText+=";"+t.cut.span,o.textContent="",[...m].forEach((p,b)=>{let T=document.createElement("span");T.style.cssText=t.cut.css[b]||"",T.textContent=p,o.appendChild(T)})}let c={uInfl:{value:0},uInk:{value:1},uS:{value:1},uT:{value:0}},h=n.acts[a].make(n,t,c,r),f=new Tn,u=new Tn,d=new Tn,l=t.head.ink,x=(l[0]+l[2])/2,E=(l[1]+l[3])/2;u.position.set(x,E,6.2),d.position.set(-x,-E,-6.2),u.add(d),h.flat.forEach(m=>f.add(m)),h.pivot.forEach(m=>d.add(m)),f.add(u),f.visible=!1,f.position.set(-1e5,0,0),n.scene.add(f),this.vars[e]={span:o,D:t,act:h,cu:c,group:f,cx:x,cy:E,def:[l[0]-36,l[1]-44,l[2]+36,l[3]+36]}}use(e){let t=this.vars[this.id(e)]||null;return t===this.cur?!1:(this.cur&&this.ph&&this.sleep(!0),this.cur=t,!0)}layout(){let e=this.cur;if(!e)return;let t=this.E,n=e.span,s=n.getBoundingClientRect(),r=document.createElement("i");r.style.cssText="display:inline-block;width:0;height:0",n.appendChild(r);let a=r.getBoundingClientRect().bottom;n.removeChild(r),this.s=parseFloat(getComputedStyle(n).fontSize)/100;let o=window.devicePixelRatio||1;this.gx=s.left-t.ox,this.gy=Math.round(a*o)/o-t.oy,e.group.position.set(this.gx,-this.gy,0),e.group.scale.setScalar(this.s)}enter(){let e=this.cur,t=e.act;if(this.ph=1,this.x=0,this.tl=0,this.hot=0,this.k=1,this.resting=!1,this.t=this.E.calm?(t.build||3)+2:0,this.layout(),t.after&&t.after(),t.reset(),e.group.visible=!0,t.pivot.forEach(n=>{n.visible=!0}),t.flat.forEach(n=>{n.visible=!0}),this.E.ready&&!this.E.calm){let n=t.warm||[(t.build||3)+.02,0,.016666666666666666];for(this.t=n[0],this.T=0,t.settle&&t.settle();this.t<n[1];)this.step(n[2]);if(this.E.clip){this.blind=!0;let s=performance.now(),r=this.E.clip(this.i);this.hello=r&&t.first||0;for(let a=Math.round(r*60);a>0&&performance.now()-s<60;a--)this.step(1/60);this.blind=!1}this.cov=void 0;return}e.span.classList.remove("fd"),e.span.classList.add("x")}leave(e){let t=this.cur,n=t.act;return t.span.classList.toggle("fd",!!e),t.span.classList.remove("x"),n.tail>0?(this.ph=3,this.tl=0,n.pivot.forEach(s=>{s.visible=n.tailKeep.includes(s)}),n.flat.forEach(s=>{s.visible=!1})):(this.sleep(),this.again()),!0}sleep(e){let t=this.cur;this.ph=0,this.resting=!1,t&&(t.group.visible=!1,e&&t.span.classList.remove("x","fd"),this.E.dirty=!0,this.film())}film(){this.front&&(this.front=!1,this.E.back&&this.E.back(this.i))}again(){this.spent=!1,this.born=this.E.T+(this.cur.act.again||.8)}box(){let e=this.cur,t=e.act;if(this.ph!==1)return null;let n=t.reach?t.reach():e.def;if(!n)return null;let s=this.s,r=9;return[this.gx+n[0]*s-r,this.gy-n[3]*s-r,this.gx+n[2]*s+r,this.gy-n[1]*s+r]}spend(){this.spent=!0}dirty(){let e=this.cur.act;if(this.whole)return this.whole=!1,e.dirty&&e.dirty(),[this.box()];if(this.ph!==1||!e.dirty)return[this.box()];let t=e.dirty();if(!t)return[this.box()];let n=this.s,s=3;return t.map(r=>[this.gx+r[0]*n-s,this.gy-r[3]*n-s,this.gx+r[2]*n+s,this.gy-r[1]*n+s])}near(){let e=this.E.view;return!e||!this.cur||this.gy-160*this.s<e[1]+40&&this.gy+90*this.s>e[0]-40}update(e){let t=this.E;if(t.lazy&&this.cur){if(t.hover===this&&t.pin)this.away=0,this.going&&(this.going=0,this.cov=void 0),this.ph===0&&(this.spent=!1,this.born=t.T);else if(this.ph===1)if(this.going){if((this.going-=e)<=0)return this.going=0,this.born=1/0,this.sleep(!0),this.live=!1}else(this.away+=e)>(this.resting?.3:w0)&&(this.going=C0,this.cur.span.classList.remove("x"),this.film())}return this.live=this.near()&&this.step(e)}step(e){let t=this.E,n=this.cur;if(!n)return!1;let s=n.act,r=!this.spent&&t.T>=this.born;this.ghost&&t.hover===this&&t.pin&&!this.blind&&(this.ghost=null);let a=t.hover===this&&t.pin&&!this.blind||!!this.ghost;if(this.ph===0){if(!r)return!1;this.enter()}else if(this.ph===1){if(!r)this.ph=2,this.x=0,this.k=1,this.resting=!1;else{a?this.hot=s.cool||1:this.hot=Math.max(0,this.hot-e);let E=a||this.hello>0||s.busy&&s.busy()?9:Math.max((s.build||3)-this.t,this.hot);if(E<=0&&this.k<.02){let m=this.ptr;return m.on=!1,m.vx=m.vy=m.sp=0,this.resting=!0,!1}this.resting=!1,this.k+=(Dt(E/.8)-this.k)*Math.min(1,e*8)}this.t+=e}else if(this.ph===2){if(this.t+=e,this.x+=e,s.mode==="shatter"){if(s.finished())return this.leave(!0)}else if(this.x>=s.lead+M0)return this.leave(!1)}else if(this.ph===3&&(this.tl+=e,this.tl>=s.tail))return this.sleep(),this.again(),!1;this.T+=e*this.k,n.cu.uT.value=this.T;let o=this.t,c=1-Dt(o/.5),h=1-c*c*c,f=1-tn(.1,.4,o),u=0;if(this.ph===2&&s.mode!=="shatter"){u=s.lead>0?Dt(this.x/s.lead):1;let E=this.x-s.lead;if(E>0){f=Math.max(f,tn(0,.26,E));let m=Dt((E-.1)/.42);h=Math.min(h,1-m*m*m)}}this.ph===3&&(h=0,f=1,u=1),n.cu.uInfl.value=h,n.cu.uInk.value=f,n.cu.uS.value=this.s;let d=this.ptr,l=(t.px-this.gx)/this.s,x=(this.gy-t.py)/this.s;if(this.hello>0&&this.ph===1&&(this.hello-=e)<=0&&s.hello&&!a){let E=s.hello();E&&(this.ghost=E,this.gt=0)}if(this.ghost){let E=this.ghost(this.gt+=e);E?(d.on||(d.x=E[0],d.y=E[1]),l=E[0],x=E[1]):this.ghost=null}if(a&&d.on&&e>0){let E=Math.min(1,e*18);d.vx+=((l-d.x)/e-d.vx)*E,d.vy+=((x-d.y)/e-d.vy)*E}else d.vx=0,d.vy=0;if(d.x=l,d.y=x,d.on=a,d.sp=Math.hypot(d.vx,d.vy),s.update({T:this.T,t:o,m:Math.max(0,o-.3),x:this.x,wd:u,infl:h,ink:f,ptr:d,s:this.s,exiting:this.ph===2,tailing:this.ph===3,still:t.calm,row:this,floor:(this.gy-t.H)/this.s+4},e),t.ready&&this.ph===1&&!this.going&&!this.blind){let E=!s.covers||s.covers();E!==this.cov&&(this.cov=E,n.span.classList.toggle("x",E),this.whole=!0,E&&t.front&&(this.front=!0,t.front(this.i)))}return!0}};async function ou(i={},e={}){let t=i.base||"w/",n=document.querySelector(".services");if(!n)return null;let s=[...n.querySelectorAll("li")];if(s.length!==y0||!n.querySelector(".w3"))return null;let r=n.closest(".ww")||n.parentNode,a=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches,o=()=>document.documentElement.classList.contains("en")?"en":"tr",c=(te,X)=>(pe=>typeof pe=="function"?pe(X):pe||[])(e[te].tex);if(i.gate){let te=o();for(let X of Ss)if(e[X.kind]&&!(a&&Zc.includes(X.kind))){let pe=te==="en"?X.en:X.tr;for(let ve of[pe+".json",...e[X.kind].flat?[]:[pe+".sdf.png"],...c(X.kind,pe).map(ye=>ye.replace("@","")+".webp")])fetch(t+ve,{priority:"low"}).then(ye=>ye.blob()).catch(()=>{})}await i.gate}let h=0,f=document.createElement("canvas");f.className="w3c",f.setAttribute("aria-hidden","true");let u;try{u=new fo({canvas:f,alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance",stencil:!1})}catch{return null}let d=u.getContext();if(!(d.getExtension("EXT_color_buffer_float")||d.getExtension("EXT_color_buffer_half_float")))return u.dispose(),null;u.setClearColor(0,0),u.toneMapping=Js,u.toneMappingExposure=1,u.outputColorSpace=Zt;let l={renderer:u,scene:new ci,cam:new un(20,1,10,5e3),tex:{},cube:null,pr:Math.min(window.devicePixelRatio||1,2),phone:a,msaa:d.getParameter(d.SAMPLES)>0,calm:!!i.calm||matchMedia("(prefers-reduced-motion: reduce)").matches,ready:!!i.ready,lazy:!!i.lazy,even:!!i.ready,shoot:!!i.shoot,clip:i.clip||null,back:i.back||null,front:i.front||null,T:0,W:1,H:1,ox:0,oy:0,px:-1e4,py:-1e4,pin:!1,hover:null,drag:null,dirty:!1,rows:[],acts:e,lang:null,canvas:f,vars:Object.assign({},i.vars),kinds:Object.assign({},i.kinds),mx:-1e4,my:-1e4,mt:-1e4},x=ru(u);l.scene.environment=x.pmrem,l.cube=x.cube,u.autoClear=!1;let E=new Xs(16777215,1.9);E.position.set(-.45,.8,.9),l.scene.add(E);let m=l.rows=Ss.map((te,X)=>new $c(l,s[te.li],X)),p=te=>{let X=Ss[te.i];return X.turn===void 0?X.li:X.turn},b={},T=l.bad={},B=(te,X)=>b[te]||(b[te]=su(t,te,X)),D=(te=m)=>{let X=0;[...te].sort((pe,ve)=>p(pe)-p(ve)).forEach(pe=>{pe.spent=!1,pe.born=pe.cur?l.T+(l.calm||l.ready?0:_0+E0*X++):1/0})};async function w(te){for(let X=0;X<4;X++){let pe=m.filter(M=>e[M.kind()]&&M.span(te)&&!(l.ready&&a&&Zc.includes(M.kind()))).map(M=>{let I=M.id(te),q=I.split("|");return{r:M,id:I,k:q[1],tex:c(q[2],q[1]),own:q[1]===M.own(te)}}).filter(M=>!M.r.vars[M.id]);if(!pe.length)break;let ve=[...new Set(pe.flatMap(M=>M.tex))].filter(M=>!l.tex[M]),[ye,P]=await Promise.all([Promise.all(ve.map(M=>M[0]==="@"?Ao(t+M.slice(1)+".webp",u):vo(t+M+".webp",u))),Promise.all(pe.map(M=>B(M.k).catch(I=>{if(M.own)throw I;return T[M.k]=1,null})))]);ve.forEach((M,I)=>{l.tex[M]=ye[I]});let Z=[];pe.forEach((M,I)=>{P[I]&&!M.r.vars[M.id]&&(M.r.make(M.id,P[I]),Z.push(M.r.vars[M.id]))}),Z.forEach(M=>{M.group.visible=!0});try{u.compileAsync?await u.compileAsync(l.scene,l.cam):u.compile(l.scene,l.cam)}catch{}Z.forEach(M=>{M.group.visible=!1})}l.lang=te,D(m.filter(X=>X.use(te))),R()}async function g(te){l.lang=te;let X=()=>new Promise(Z=>{window.requestIdleCallback?requestIdleCallback(Z,{timeout:160}):setTimeout(Z,24)}),pe=m.filter(Z=>e[Z.kind()]&&Z.span(te)&&(l.shoot||!(a&&Zc.includes(Z.kind())))).sort((Z,M)=>au.indexOf(Z.i)-au.indexOf(M.i)),ve={},ye=pe.map(Z=>{let M=Z.own(te),I=Z.kind();return Promise.all([B(M,e[I].flat),...c(I,M).map(q=>ve[q]||(ve[q]=(q[0]==="@"?Ao(t+q.slice(1)+".webp",u):vo(t+q+".webp",u)).then(A=>{l.tex[q]=A})))])});ye.forEach(Z=>Z.catch(()=>{}));let P=0;for(let[Z,M]of pe.entries())try{let[I]=await ye[Z];if(await X(),h===-1)return;let q=M.id(te);M.make(q,I);let A=M.vars[q];A.group.visible=!0;try{u.compileAsync&&await u.compileAsync(A.group,l.cam,l.scene)}catch{}if(A.group.visible=!1,await X(),h===-1)return;M.use(te),M.layout(),M.spent=!1,M.born=l.T,M.hello=.5+.3*P++}catch(I){console.warn("w3d",M.kind(),I)}l.built=l.T}async function _(te){l.lang=te;let X=new Set(m.filter(ye=>e[ye.kind()]&&ye.span(te))),pe=()=>new Promise(ye=>{window.requestIdleCallback?requestIdleCallback(ye,{timeout:900}):setTimeout(ye,60)}),ve=ye=>{let P=ye.li.getBoundingClientRect();return Math.hypot(P.left+P.width/2-l.cx,P.top+P.height/2-l.cy)};for(;X.size&&h!==-1;){let ye=X.has(l.hover)?l.hover:null;ye||(await pe(),ye=X.has(l.hover)?l.hover:[...X].sort((P,Z)=>ve(P)-ve(Z))[0]),X.delete(ye);try{let P=ye.own(te),Z=ye.kind(),M=c(Z,P).filter(K=>!l.tex[K]),[I]=await Promise.all([B(P,e[Z].flat),...M.map(K=>(K[0]==="@"?Ao(t+K.slice(1)+".webp",u):vo(t+K+".webp",u)).then(N=>{l.tex[K]=N}))]),q=ye.id(te);ye.make(q,I);let A=ye.vars[q];A.group.visible=!0;try{u.compileAsync&&await u.compileAsync(A.group,l.cam,l.scene)}catch{}A.group.visible=!1,ye.born=1/0,ye.use(te),ye.layout(),Ge()}catch(P){console.warn("w3d",ye.kind(),P)}}l.built=l.T}function R(){let te=r.getBoundingClientRect(),X=n.getBoundingClientRect(),pe=parseFloat(getComputedStyle(n).fontSize),ve=document.documentElement.clientWidth,ye=Math.round(Math.max(0,X.left-pe*.5)),P=Math.min(ve,X.right+pe*1.1),Z=Math.round(X.top-pe*1.6),M=X.bottom+pe*1.5,I=Math.max(2,Math.round(P-ye)),q=Math.max(2,Math.round(M-Z));f.style.left=ye-te.left+"px",f.style.top=Z-te.top+"px",f.style.width=I+"px",f.style.height=q+"px",(I!==l.W||q!==l.H)&&(u.setPixelRatio(l.pr),u.setSize(I,q,!1)),l.W=I,l.H=q,l.ox=ye,l.oy=Z,l.page=Z+window.scrollY;let A=q/2/Math.tan(10*Math.PI/180),K=l.cam;K.aspect=I/q,K.position.set(I/2,-q/2,A),K.near=Math.max(10,A-1200),K.far=A+1200,K.lookAt(I/2,-q/2,0),K.updateProjectionMatrix(),K.updateMatrixWorld(),m.forEach(N=>N.layout()),l.dirty=!0}function C(te){let X=u.getPixelRatio(),pe=f.width,ve=f.height,ye=[[0,0,pe,ve]];if(!te){ye=[];for(let Z of m)if(Z.live){let M=Z.dirty();if(M.some(I=>!I)){ye=[[0,0,pe,ve]],te=!0;break}for(let I of M)ye.push([Math.max(0,Math.floor(I[0]*X)),Math.max(0,Math.floor(I[1]*X)),Math.min(pe,Math.ceil(I[2]*X)),Math.min(ve,Math.ceil(I[3]*X))])}for(let Z=0;Z<ye.length;Z++)for(let M=Z+1;M<ye.length;M++){let I=ye[Z],q=ye[M];if(I[0]<q[2]&&I[2]>q[0]&&I[1]<q[3]&&I[3]>q[1]){ye[Z]=[Math.min(I[0],q[0]),Math.min(I[1],q[1]),Math.max(I[2],q[2]),Math.max(I[3],q[3])],ye.splice(M,1),Z=-1;break}}}for(let Z of m)Z.cur&&(Z.was=Z.cur.group.visible);let P=0;for(let[Z,M,I,q]of ye)if(!(I<=Z||q<=M)){if(!te)for(let A of m){let K=A.cur;if(!K||!A.was)continue;let N=A.box();K.group.visible=!N||N[0]*X<I&&N[2]*X>Z&&N[1]*X<q&&N[3]*X>M,K.group.visible&&K.act.part&&K.act.part((Z/X-A.gx)/A.s,(A.gy-q/X)/A.s,(I/X-A.gx)/A.s,(A.gy-M/X)/A.s)}u.setScissor(Z/X,(ve-q)/X,(I-Z)/X,(q-M)/X),u.setScissorTest(!0),u.clear(),u.render(l.scene,l.cam),P+=(I-Z)*(q-M)}u.setScissorTest(!1);for(let Z of m)Z.cur&&(Z.cur.group.visible=Z.was,Z.cur.act.part&&Z.cur.act.part(-1e9,-1e9,1e9,1e9));l.area=P/(pe*ve)}l.paint=C;function k(te,X=!0){l.T+=te;let pe=!1;for(let ve of m)pe=ve.update(te)||pe;return X&&(l.dirty?(C(!0),l.dirty=!1):pe&&C(!1)),pe}getComputedStyle(r).position==="static"&&(r.style.position="relative"),r.appendChild(f);let z=l.lazy?null:l.ready?g(o()):w(o());l.ready||await z;let O=te=>{z=z.then(()=>te===l.lang?0:w(te)).catch(()=>{})},L=te=>{let X=te&&te.closest?te.closest("li"):null,pe=null,ve=1e9;if(l.lazy)return m.find(ye=>ye.li===X)||null;if(X){for(let ye of m)if(ye.li===X&&ye.cur){let P=ye.cur.D.head.ink,Z=Math.max(ye.gx+P[0]*ye.s-l.px,l.px-ye.gx-P[2]*ye.s,0);Z<ve&&(ve=Z,pe=ye)}}return pe},V=te=>{let X=f.getBoundingClientRect();l.px=te.clientX-X.left,l.py=te.clientY-X.top},ne=te=>{V(te),l.cx=te.clientX,l.cy=te.clientY,te.pointerType!=="touch"&&(l.pin=!0,l.hover=L(te.target),l.hover&&Ge())};n.addEventListener("pointermove",ne,{passive:!0}),n.addEventListener("pointerleave",te=>{te.pointerType!=="touch"&&(l.pin=!1,l.hover=null)}),n.addEventListener("pointerdown",te=>{if(te.pointerType!=="touch")return;V(te);let X=L(te.target);X&&(l.drag={row:X,id:te.pointerId},l.pin=!0,l.hover=X)},{passive:!0}),l.lazy||addEventListener("pointermove",te=>{let X=l.drag;X&&te.pointerId===X.id&&V(te);let pe=f.getBoundingClientRect();l.mx=te.clientX-pe.left,l.my=te.clientY-pe.top,l.mt=l.T},{passive:!0});let Q=te=>{let X=l.drag;!X||te.pointerId!==X.id||(l.drag=null,l.pin=!1,l.hover=null)};addEventListener("pointerup",Q),addEventListener("pointercancel",Q),n.addEventListener("dragstart",te=>te.preventDefault()),l.reword=()=>(z=z.then(()=>w(l.lang)).catch(()=>{}),z),l.pick=(te,X)=>(l.kinds[te]=X,l.reword()),l.replay=te=>{let X=m[te];!X||!X.cur||(X.sleep(!0),X.spent=!1,X.born=l.T)};let re=0,$=()=>{clearTimeout(re),re=setTimeout(R,60)};addEventListener("resize",$),window.ResizeObserver&&new ResizeObserver($).observe(n),document.fonts&&document.fonts.ready&&document.fonts.ready.then(R),new MutationObserver(()=>O(o())).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let H=!0,he=()=>{l.dirty=!0};window.IntersectionObserver&&new IntersectionObserver(te=>{H=te[0].isIntersecting,H&&he()},{rootMargin:"200px"}).observe(n),document.addEventListener("visibilitychange",he),addEventListener("pageshow",he),addEventListener("focus",he);let be=l.ready&&a&&window.devicePixelRatio>1.5?1.5:1,He=0,ie=!1,fe=0,Te=0,we=0,Ee=null,Ye=!0,vt=0,Je=te=>{cancelAnimationFrame(h),h=-1,m.forEach(X=>X.sleep(!0)),f.style.display="none",te&&console.error("w3d",te)},W={t:0,state:0,before:0,pr:0,base:i.beat||0};function ue(te){if(!l.lazy&&l.T<(l.built||1e9)+1)return;we=we?we+(te-we)*.12:te;let X=Math.max(1/38,W.base*1.35),pe=Math.max(1/21,W.base*1.9);if(W.state===0){if(W.t=we>X?W.t+te:0,W.t<.9)return;W.t=0,l.pr>be?(W.before=we,W.pr=l.pr,W.state=1,l.pr=be,l.W=0,R()):W.state=2}else if(W.state===1){if((W.t+=te)<1.1)return;W.t=0,W.state=2,we>W.before*.85&&we<pe&&(l.pr=W.pr,l.W=0,R())}else W.t=we>pe?W.t+te:0,W.t>1.6&&xe()}function xe(){cancelAnimationFrame(h),h=-2,m.forEach(X=>X.sleep(!0)),f.style.visibility="hidden";let te=X=>{let pe=0,ve=performance.now(),ye=()=>{pe++;let P=performance.now()-ve;if(P<700){requestAnimationFrame(ye);return}if(pe/P*1e3<45){setTimeout(te,5e3);return}if(X===1){Je();return}f.style.visibility="",W.state=W.t=we=0,W.pr&&(l.pr=W.pr),l.W=0,R(),l.lazy||m.forEach(Z=>{Z.cur&&(Z.spent=!1,Z.born=l.T)}),He=performance.now(),h=requestAnimationFrame(We)};requestAnimationFrame(ye)};te(1)}let We=te=>{if(h<0||(h=requestAnimationFrame(We),l.ready&&te-He<10.5))return;let X=(te-He)/1e3||0,pe=Math.min(.05,X);if(He=te,ie||!H||document.hidden)return;if(l.lazy&&!(l.pin&&l.hover)&&!m.some(ye=>ye.ph)){l.dirty&&(C(!0),l.dirty=!1),f.style.visibility="hidden",cancelAnimationFrame(h),h=0;return}(vt+=X)>8&&(vt=0,l.dirty=!0);let ve=!1;l.ready&&(l.view=[window.scrollY-l.page,window.scrollY-l.page+innerHeight]);try{ve=k(pe)}catch(ye){Je(ye);return}ve&&l.ready?ue(Math.min(X,.25)):ve&&Ye&&X<.25&&(we=we?we+(X-we)*.1:X,Ee?--Ee.n<=0&&(we>Ee.before*.85&&(l.pr=Ee.pr,Ye=!1,l.W=0,R()),Ee=null,fe=0):X>1/38?(Te=0,++fe>45&&l.pr>be&&(Ee={before:we,pr:l.pr,n:45},l.pr=Math.max(be,l.pr-.5),fe=0,l.W=0,R())):++Te>20&&(fe=0))};f.addEventListener("webglcontextlost",te=>{te.preventDefault(),Je()});function Ge(){h===0&&(f.style.visibility="",we=0,W.t=0,He=performance.now(),h=requestAnimationFrame(We))}return l.lazy?(R(),i.event&&ne(i.event),z=_(o())):h=requestAnimationFrame(We),document.documentElement.classList.add("w3on"),l.test=(te,X,pe)=>{l.view=null,pe=pe||{},typeof te=="string"&&(te=m.findIndex(M=>M.kind()===te)),ie=!0,m.forEach(M=>{M.sleep(!0),M.spent=!1,M.born=1/0}),l.T=0,l.hover=null,l.pin=!1,l.calm=!!pe.calm,R();let ve=m[te],ye=ve.cur,P=pe.dt||1/60;if(!ye)throw new Error("no material for word "+te);pe.all?D():ve.born=0;let Z=M=>{l.px=ve.gx+M[0]*ve.s,l.py=ve.gy-M[1]*ve.s};for(let M=0;M<X-1e-6;M+=P){if(pe.ptr&&M>=(pe.from||0)&&(pe.until===void 0||M<pe.until)){let q=pe.ptr,A=pe.move;if(A&&M>=A.t0){let K=Math.min(1,(M-A.t0)/(A.t1-A.t0));q=[A.a[0]+(A.b[0]-A.a[0])*K,A.a[1]+(A.b[1]-A.a[1])*K]}Z(q),l.pin=!0,l.hover=ve}else l.pin=!1,l.hover=null;pe.smash!==void 0&&M>=pe.smash&&!ve.smashed&&(ve.smashed=1,ye.act.smash(pe.at?pe.at[0]:ye.cx,pe.at?pe.at[1]:ye.cy)),k(P,!1)}return ve.smashed=0,C(!0),{ph:ve.ph,t:ve.t,s:ve.s,gx:ve.gx,gy:ve.gy,W:l.W,H:l.H,ink:ye.D.head.ink,state:m.map(M=>M.ph?M.resting?"rest":"live":"plain")}},l.play=(te,X)=>{X=X||{},ie=!0,l.view=null;let pe=X.dt||1/60;if(X.reset&&(m.forEach(P=>{P.sleep(!0)}),l.T=0,l.hover=null,l.pin=!1,l.drag=null,D(),R()),X.hover!==void 0){let P=X.hover===null?null:m[X.hover];l.hover=P,l.pin=!!P,P&&X.at&&(l.px=P.gx+X.at[0]*P.s,l.py=P.gy-X.at[1]*P.s)}let ve=0,ye=0;for(let P=0;P<te-1e-6;P+=pe)l.area=0,k(pe,!!X.draw)&&(ve++,ye+=l.area);return!X.draw&&!X.blind&&C(!0),{T:l.T,drawn:ve,area:ve?ye/ve:0,state:m.map(P=>P.ph?P.resting?"rest":"live":"plain")}},l.resume=()=>{ie=!1},l}var qi=i=>new ct(i.head.sdf.x0,i.head.sdf.y0,i.head.sdf.w,i.head.sdf.h),bn=(i,e,t,n,s=0)=>{let r=new Kt;return r.setAttribute("position",new _t(new Float32Array([i,e,s,t,e,s,t,n,s,i,n,s]),3)),r.setAttribute("uv",new _t(new Float32Array([0,0,1,0,1,1,0,1]),2)),r.setIndex([0,1,2,0,2,3]),r},It=(i,e,t=0)=>{let n=new on(i,e);return n.frustumCulled=!1,n.renderOrder=t,n};function Ii(i,e,t,n){let s=i.head.ink,r=30,a={tSdf:{value:i.sdf},uSdf:{value:qi(i)},uOp:{value:0},uBlur:{value:e},uIn:{value:.5},uOff:{value:new st(t,n)}},o=new Tt({uniforms:a,transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Gn,blendSrc:Di,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:fi+"uniform float uOp,uBlur,uIn; uniform vec2 uOff; varying vec2 vQ; void main(){ float a=smoothstep(-uBlur,uBlur*uIn,sdAt(vQ-uOff))*uOp; gl_FragColor=vec4(0.,0.,0.,a); }"}),c=It(bn(s[0]-r,s[1]-r-6,s[2]+r,s[3]+r),o,-10);return c.userData.u=a,c}var S0=12,B0=2.2,Qy=new st(17,5);var Xy=jt+`
uniform vec4 uR; uniform vec2 uA0,uA1; uniform float uRad,uFlow,uSeed,uTime; uniform vec3 uCol; varying vec2 vUv;
void main(){
  vec2 p=uR.xy+vUv*uR.zw, ba=uA1-uA0; float t=clamp(dot(p-uA0,ba)/max(dot(ba,ba),1e-4),0.,1.), d=distance(p,uA0+ba*t), q=d*d/(uRad*uRad);
  float a=1.-exp(-uFlow*exp(-q*3.4));                                                  // the heart of the jet
  // round it, droplets: one to a cell, thrown anew at every step
  vec2 g=(p+h22(vec2(uSeed,uSeed*1.7+3.))*9.)/2.2, id=floor(g), r2=h22(id+uSeed*3.1);
  float rr=.13+.27*r2.y*r2.y, pr=uFlow*.5*exp(-q*1.35);
  a=max(a,step(h21(id*1.37+uSeed*5.3)+.0006,pr)*smoothstep(rr+.1,rr-.06,length(fract(g)-.5-(r2-.5)*.42)));
#if MODE==0
  gl_FragColor=vec4(a,0.,0.,0.);
#elif MODE==1
  gl_FragColor=vec4(uCol*a,a);
#else
  gl_FragColor=vec4(0.,0.,0.,step(.08,a)*uTime);
#endif
}`,Yy=`uniform sampler2D tB; uniform float uNow; varying vec2 vUv; void main(){ gl_FragColor=vec4(0.,0.,0.,step(uNow-texture2D(tB,vUv).a,${(S0+B0).toFixed(1)})); }`;var T0="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",jy=jt+`
varying vec2 vQ; uniform vec2 uN; uniform float uRad,uOn,uSeed,uPx; uniform vec3 uCol;
void main(){ float L=length(uN); vec2 d=uN/L; float u=dot(vQ,d)/L, v=dot(vQ,vec2(-d.y,d.x)), w=mix(uRad*.8,1.4,clamp(u,0.,1.));
  float jet=exp(-v*v/(w*w)*2.)*smoothstep(-.7,.25,u)*smoothstep(1.02,.93,u)*mix(.45,1.,clamp(u,0.,1.)), puff=exp(-dot(vQ,vQ)/(uRad*uRad)*1.5)*.55;
  float n=.5+.9*fbm2(vQ*.16+vec2(uSeed*3.7,uSeed*2.3)), gr=mix(.8,step(.45,h21(floor(vQ*1.7)+uSeed))*1.5,.5*smoothstep(2.,.8,uPx));
  float a=clamp(max(jet,puff)*n*gr,0.,1.)*.78*uOn; gl_FragColor=vec4(mix(uCol,vec3(1.),.18)*a,a); }`;var ei=(i,e,t=T0,n={})=>new Tt({uniforms:i,vertexShader:t,fragmentShader:e,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,...n});var cu={1:{marka:{R:[-10.5,-14.077,315.577,118.077],letters:[{food:"pizza",box:[3,.39,76.24,76.72],type:[3.5,87.25]},{food:"apple",body:63.74,box:[79.44,.39,131.17,70.91],type:[89.62,141.88]},{food:"aubergine",box:[134.37,.58,176.8,62.19],type:[147,181.75]},{food:"corn",box:[180,.19,233.28,82.54],type:[185.5,237.5]},{food:"donut",box:[236.48,-.19,291.5,63.55],type:[238.75,291]}],tops:[[0,"pepperoni",60.25,56.28,10.66],[0,"pepperoni",17.05,30.9,10.75],[0,"basil",27.41,47.86,7.94],[0,"basil",61.51,28.29,9.11],[1,"leaf",100.94,65.1,26.33]],sprinkles:[[273.54,56.24,-.88,5.22,2.36,.922,.094,.082],[267.81,56.64,-2,2.68,1.46,.984,.769,.796],[259.89,60.82,-3,4.36,.83,.984,.584,.655],[253.08,46.47,-1.44,3.2,1.98,.988,.722,.153],[273.5,48.14,-.89,5.38,3.47,.992,.78,.29],[264.28,52.37,-2.85,5.2,2.42,.098,.373,.694],[278.87,48.29,-.86,10.13,2.47,.341,.412,.176],[280.21,52.93,-.88,5.87,1.72,.953,.914,.898],[284.45,42.91,-1.43,6.03,2.95,.443,.584,.49],[269.37,53.59,-2.64,3.82,2.48,.208,.42,.733],[277.63,41.05,2.39,5.46,2.44,.961,.886,.878],[257.3,49.84,-2.86,4.22,3.76,.965,.82,.718],[281.11,35.18,-1.35,5.36,2.26,.906,.067,.063],[285.99,31.69,-1.17,5.38,1.77,.933,.859,.833],[262.85,30.81,-2.34,3.08,2.45,.953,.788,.816],[251.03,42.62,-2.87,2.03,1.22,.988,.475,.549],[269.08,34.75,-2.64,12.96,4.38,.98,.78,.753],[283.52,25.76,-1,6.39,2.07,.276,.363,.09],[282.33,21.74,-1.53,3.61,2.13,.173,.408,.643],[278.55,18.47,-1.11,5.32,2.18,.067,.345,.665],[250.88,24.98,-2.05,9.44,3.68,.984,.337,.094],[277.86,29.89,-1.46,9.47,3.34,.976,.886,.875],[253.06,12.02,2.73,6.18,3.52,.222,.29,.416],[247.03,11.49,2.98,4.6,2.01,.973,.89,.871],[275.48,24.17,-1.72,3.98,1.91,.984,.82,.843],[283.69,13.73,-1.83,8.74,2.92,.988,.749,.224],[243.6,16.65,-2.12,3.99,2.65,.463,.337,.275],[255.49,7.12,-1.49,5.16,1.61,.973,.914,.898],[275.83,14.17,-1.46,3.34,2.29,.239,.31,.549],[248.58,19.15,2.42,8.32,2.43,.992,.749,.239],[259.29,9.74,-1.31,7.89,3.88,.839,.443,.278],[279.09,10.21,-.96,4.03,2.18,.996,.712,.212]]},brand:{R:[-10.5,-14.077,295.769,118.077],letters:[{food:"pizza",box:[3,-.17,64.06,76.33],type:[3.5,62]},{food:"aubergine",box:[67.96,-.17,107.04,59.61],type:[65.75,98]},{food:"apple",body:55.65,box:[110.94,-.17,162.59,64.27],type:[99.25,151.5]},{food:"corn",box:[166.49,-.17,215.86,54.45],type:[156.5,211.5]},{food:"donut",box:[219.76,-.17,271.75,72.54],type:[214.75,271.25]}],tops:[[0,"pepperoni",20.62,59.1,8.87],[0,"pepperoni",19.75,16.97,8.7],[0,"pepperoni",47.31,24.72,8.79],[0,"basil",45.48,58.58,8.61],[0,"basil",18.53,35.23,7.84],[2,"leaf",140.78,57.37,22.67]],sprinkles:[[262.77,68.26,-3.08,3.34,1.91,.976,.827,.831],[259.54,64.18,-1.24,4.94,3.68,.735,.606,.682],[259.38,57.59,-2.48,4.88,1.54,.961,.827,.69],[265.79,61.15,2.88,2.99,2.85,.961,.827,.82],[265.62,66.15,-2.35,4.14,1.77,.635,.71,.443],[261.93,54.6,-.85,3.28,1.41,.514,.475,.337],[266.19,50.2,-1.04,4.16,1.59,.735,.569,.435],[249.65,46.2,-2.33,2.44,2.15,.98,.816,.718],[265.48,56.5,-2.45,2.78,1.65,.612,.545,.333],[261.93,47.8,-.98,3.12,1.76,.392,.416,.549],[259.1,52.56,-.82,4.24,2.09,.945,.763,.776],[245.23,41.27,-1.92,1.89,1.13,.965,.553,.294],[247.18,47.32,3.05,1.71,1.13,.973,.857,.82],[258.64,46.76,-1.14,5.06,1.73,.945,.767,.761],[264.9,40.91,-1.24,2.83,2.48,.812,.365,.224],[266.66,53.92,-2.13,1.52,1.32,.914,.578,.329],[231.05,40.48,2.87,4.2,1.71,.729,.325,.302],[259.36,40.38,-2,2.7,2.28,.969,.847,.792],[242.73,46.96,3.04,7.27,3.46,.976,.8,.804],[236.77,45.1,2.88,4.45,2.99,.984,.702,.435],[239.92,39.65,-1.1,6.63,2.72,.61,.471,.588],[254.8,44.44,2.54,4.62,3.77,.525,.592,.769],[234.32,33.04,2.4,4.08,1.97,.518,.52,.396],[265.45,45.32,-2.43,3.43,1.82,.965,.847,.808],[266.32,36.88,-2.62,2.88,1.63,.957,.851,.839],[233.82,42.57,-2.67,3.75,2.5,.984,.784,.804],[262.6,31.96,-1.18,3.24,1.66,.961,.847,.824],[227.88,31.95,-.86,4.59,1.88,.396,.516,.657],[253.28,38.42,2.43,4.06,2.86,.824,.598,.537],[249.02,41.28,-2.01,5.52,1.74,.945,.839,.8],[266.31,32.99,2.45,2.82,2.03,.357,.439,.571],[237.2,36.24,-.98,2.56,1.53,.965,.763,.604],[233.29,27.27,-1.22,4.08,3.25,.925,.675,.463],[227.63,26.19,-1.15,4.17,2.69,.965,.757,.655],[259.08,35.46,-2.63,5.01,1.59,.653,.547,.216],[229.29,36.59,3.03,3.27,1.94,.961,.902,.882],[259.78,29.14,-2.83,3.84,2.47,.298,.424,.696],[234.32,21.39,-2.46,4.56,2.22,.973,.839,.802],[258.6,23.8,-1.09,3.98,1.63,.949,.753,.714],[264.01,20.61,2.38,4.34,1.82,.375,.494,.325],[237.63,16.47,-2.4,4.64,2.02,.98,.859,.827],[265.69,26.5,-2.51,6.81,2.92,.949,.624,.604],[228.68,16.99,-2.18,4.38,1.63,.949,.745,.525],[266.13,15.73,-2.3,4.52,1.78,.743,.625,.416],[257.58,20.74,2.53,2.27,1.32,.973,.741,.573],[228.12,22.64,2.42,2.95,1.31,.973,.588,.288],[237.69,10.26,-2.4,5.33,1.9,.235,.4,.643],[259.43,8.67,-2.03,2.61,1.98,.953,.827,.659],[263.94,8.76,-.97,3.85,1.53,.886,.29,.188],[246.58,13.62,-2.08,5.85,3.28,.667,.729,.471],[255.49,18,-2.53,3.34,2.09,.973,.71,.514],[241.16,15,-1.86,2.89,2.19,.984,.898,.902],[251.51,14.54,-.99,3.8,2.02,.98,.824,.792],[259.18,14.69,-2.24,8.22,2.46,.973,.682,.435],[243.16,7.52,-.99,4.76,1.63,.933,.855,.843],[265.22,11.24,3.04,3,1.55,.984,.829,.839],[249.47,7.69,-1.35,3.53,2.3,.875,.553,.176],[232.38,12.21,-2.07,4.66,1.67,.957,.78,.545],[231.48,15.52,-1.94,2.34,1.65,.718,.482,.278],[253.44,9.57,-1.32,3.04,2.1,.961,.847,.682]]}},2:{marka:{R:[-10.5,-14.077,315.577,118.077],letters:[{food:"melon",box:[3,.18,80.13,76.68],type:[3.5,87.25]},{food:"apple",body:57.38,box:[84.03,0,136.34,66.05],type:[89.62,141.88]},{food:"banana",box:[140.24,0,180.6,60.56],type:[147,181.75]},{food:"aubergine",box:[184.5,0,233.59,79.16],type:[185.5,237.5]},{food:"donut",box:[237.49,0,291.5,56.84],type:[238.75,291]}],tops:[[0,"seed",65.52,59.22,3.19],[0,"seed",18.15,56.32,3.19],[0,"seed",64.59,41.95,3.19],[0,"seed",22.9,37.44,3.19],[0,"seed",38.28,31.08,3.19],[1,"leaf",111.51,58.79,25]],sprinkles:[[252.64,52.56,-2.74,4.96,1.11,.988,.647,.71],[283.16,42.26,-2.6,3.42,2.15,.145,.49,.137],[250.73,48.52,-1.1,2.4,2.24,.945,.625,.188],[249.87,39.22,-.87,6.1,2.2,.973,.663,.49],[273.86,39.58,-2.44,3.92,1.83,.157,.42,.139],[275.65,48.76,2.97,6.61,6.2,.992,.651,.451],[261.45,45.71,-3.14,4.84,3.02,.498,.357,.094],[277.57,38.83,-1.64,4.15,2.34,.094,.32,.653],[244.73,42.77,-2.51,3.3,2.16,.365,.478,.176],[269.51,44.5,-1.8,4.1,2.43,.988,.612,.086],[274.69,34.32,3.05,2.95,1.52,.992,.694,.749],[284.57,31.5,2.66,3.06,1.72,.988,.655,.141],[254.12,43.17,2.65,3.97,3.18,.057,.206,.612],[279.07,43.44,2.82,2.45,1.51,.992,.788,.796],[264.15,29.11,2.99,6.33,1.33,.988,.718,.776],[271.22,29.47,-2.23,10.03,3.64,.988,.796,.835],[244.67,37.07,-2.69,3.48,1.93,.11,.424,.718],[281.32,34.2,-1.41,3.62,2.48,.802,.053,.02],[257.36,29.12,-3.12,6.04,2.48,.992,.669,.586],[243.86,21.18,2.91,4.38,1.9,.965,.473,.171],[249.58,27.53,-2.64,7.4,3.21,.988,.816,.835],[278.16,25.7,-2.4,10.74,2.7,.98,.792,.808],[253.75,23.86,-2.24,5.79,2.01,.114,.357,.584],[275.98,18.11,-1.49,3.85,3.16,.91,.327,.129],[245.09,15.28,-2.18,3.19,2.74,.745,.322,.094],[275.53,28.55,-2.2,4.9,2.76,.914,.153,.173],[282.11,14.63,-1.9,3.84,3.04,.969,.694,.576],[279.32,21.72,-1.57,1.59,1.34,.992,.824,.824],[246.43,11.16,-2.51,4.35,1.91,.09,.51,.251],[283.75,23,-2.65,4.08,2.2,.047,.302,.694],[249.52,19.17,-.79,6.28,1.83,.988,.71,.433],[252.62,14.12,-1.1,6.71,1.91,.965,.816,.796],[266.9,12.64,-2.47,12.54,4.89,.988,.808,.839],[258.46,8.58,-1.13,3.75,2,.988,.835,.537],[275.8,10.32,2.7,9.31,3.12,.988,.565,.153],[257.82,14.35,2.61,3.65,2.52,.09,.282,.559],[243.32,12.3,-1.09,2.75,1.07,.992,.576,.647],[285.09,11.46,-1.97,2.76,2.02,.992,.506,.078],[252.7,6.32,-2.39,5.05,2.11,.902,.141,.163]]},brand:{R:[-10.5,-14.077,295.769,118.077],letters:[{food:"melon",box:[3,0,62.07,74.5],type:[3.5,62]},{food:"banana",box:[65.27,.18,105.88,59.24],type:[65.75,98]},{food:"apple",body:56.76,box:[109.08,.53,162.47,62.44],type:[99.25,151.5]},{food:"aubergine",box:[165.67,.53,214.27,71.13],type:[156.5,211.5]},{food:"donut",box:[217.47,.18,271.75,75.21],type:[214.75,271.25]}],tops:[[0,"seed",43.07,63.82,3.19],[0,"seed",22.24,39.68,3.19],[0,"seed",48.76,32.41,3.19],[0,"seed",19.61,23.91,3.19],[0,"seed",47.39,20.97,3.19],[2,"leaf",139.06,58.53,25.48]],sprinkles:[[264.73,70.07,-2.21,3.49,1.81,.949,.537,.286],[265.65,66.52,-1.55,2.33,1.34,.988,.871,.812],[259.5,70.23,-1.79,5.68,4.86,.961,.792,.804],[256.47,64.33,-2.61,5.52,2.99,.957,.6,.459],[267.64,63.32,2.36,2.71,1.68,.29,.382,.382],[258.74,60.29,3.02,4.54,2.39,.976,.729,.614],[262.78,64.03,2.37,3.91,1.48,.298,.429,.596],[251.18,49.03,2.43,2.43,2.11,.525,.504,.543],[255.91,50.74,-2.8,5.33,1.92,.941,.494,.349],[265.02,57.51,-1.85,4.96,1.99,.91,.58,.318],[259.38,55.48,-2.66,4.92,2.11,.569,.427,.341],[254.88,53.71,-2.51,2.53,2.18,.992,.788,.816],[257.84,43.9,-1.06,3.5,1.78,.976,.743,.576],[246.77,43.63,-1.97,2.17,1.31,.965,.643,.329],[260.44,50.19,-1.86,3.13,1.99,.973,.702,.402],[261.28,39.76,-1.71,1.87,1.03,.988,.686,.4],[265.26,51.29,-2.27,1.84,1.38,.992,.702,.38],[252.56,44.05,-.8,4.2,1.96,.478,.345,.306],[257.81,37.92,-1.79,3.9,2.74,.51,.443,.345],[265.8,38.28,2.42,2.72,1.66,.257,.402,.58],[241.99,44.64,-2.45,3.37,1.82,.953,.745,.765],[256.04,47.02,2.8,1.84,1.43,.992,.769,.761],[262.69,45.86,3.14,3.3,2.29,.365,.416,.224],[237.56,42.11,-1.11,2.18,1.38,.933,.529,.192],[266.15,48.11,-.96,2.54,1.92,.451,.467,.569],[236.24,46.12,-3.09,2.57,2.06,.333,.416,.602],[225.48,33.05,-1.69,2.05,1.51,.984,.671,.298],[265.31,41.76,-2.35,3.45,1.37,.957,.753,.549],[229.13,35.15,-1.75,2.59,1.34,.569,.384,.38],[231.71,42.13,-1.13,2.89,1,.992,.769,.486],[259.23,32.54,-2.2,5.26,2.35,.961,.725,.557],[262.42,27.91,-.84,3.99,1.58,.241,.408,.414],[226.12,39.29,-2.09,10.71,3.17,.776,.651,.671],[231.17,25.11,-2.8,2.18,1.4,.957,.773,.814],[229.11,28.45,3.03,5.14,2.06,.529,.427,.392],[231.61,36.18,-.95,3.77,1.91,.459,.451,.537],[265.27,32.91,-.96,4,1.6,.925,.737,.69],[263.39,21.23,2.64,2.08,1.65,.969,.776,.675],[258.17,27.1,-2.03,4.05,1.22,.984,.696,.61],[266.6,22.47,-2.8,2.12,1.35,.482,.314,.341],[222.77,32.08,-1.25,3.11,1.62,.69,.616,.635],[224.08,27.61,-2.4,3.1,1.67,.451,.5,.339],[225.4,19.41,3.03,3.07,2,.539,.51,.431],[260.03,16.47,-1.38,3.23,2,.412,.375,.259],[237.7,16.17,-3.06,8.95,2.35,.898,.604,.451],[258.66,23.92,-.83,3.2,1.29,.988,.812,.757],[230.88,20.58,2.76,3.97,1.88,.29,.42,.302],[257.07,19.85,-2.76,1.81,1.16,.984,.6,.306],[244.44,12.85,-2.42,2.41,1.39,.98,.833,.843],[264.81,16.6,-3.05,1.99,1.43,.961,.61,.314],[225.17,22.87,-2.15,2.6,1.69,.996,.671,.298],[266.23,25.48,-2.26,1.99,.99,.969,.667,.408],[256.34,23.19,-1.24,1.59,1.25,.988,.78,.816],[232.11,11.89,-1.95,3.37,2.02,.267,.433,.406],[238.98,9.35,-2.28,4.19,1.64,.282,.376,.22],[247.88,9.15,-1.36,3.74,2.7,.62,.533,.541],[264.4,12.27,2.41,3.43,1.71,.953,.769,.62],[234.9,19.33,-2.92,1.93,1.16,.976,.765,.606],[263.31,8.4,2.36,2.81,2.22,.863,.392,.137],[237.01,12.91,-1.73,1.89,1.37,.98,.694,.345],[228.54,15.82,-2,4.09,1.89,.965,.8,.757],[244.33,7.87,-2.58,4.12,1.97,.951,.729,.684],[258.76,9.92,2.41,2.13,1.09,.98,.722,.639],[258.79,7.31,-1.05,2.74,2.02,.951,.61,.275],[250.64,16.65,-2.67,10.45,3.72,.973,.78,.792],[255.17,13.82,3.01,2.62,1.66,.988,.68,.306],[241.81,12.16,-1.4,2.13,1.51,.976,.569,.255],[234.85,8.6,-1.19,1.91,1.2,.98,.667,.298],[252.86,10.69,2.36,3.68,2.04,.363,.435,.675]]}}};var _o=10,bo=150,lu=760,el=.12,hu=.4,Bs=.36,yo=150,tl=2.3,D0={pizza:{flesh:[.98,.88,.62],skin:[.74,.2,.08],bits:[6,7,6,4,5]},melon:{flesh:[1,.52,.46],skin:[.88,.1,.12],bits:[12,13,12,17]},apple:{flesh:[1,.965,.84],skin:[.6,.06,.06],bits:[8,8,17]},apple2:{flesh:[1,.985,.87],skin:[.42,.62,.06],bits:[9,9,18]},aubergine:{flesh:[.955,.945,.8],skin:[.2,.06,.24],bits:[16,15,16]},banana:{flesh:[1,.955,.8],skin:[.94,.76,.16],bits:[14,19,14]},corn:{flesh:[.985,.94,.72],skin:[.9,.66,.08],bits:[10,10,10]},donut:{flesh:[.955,.77,.46],skin:[.96,.46,.63],bits:[11,20,11,21,23]}},mu=`uniform vec4 uBite[${_o}];
// distance to the nearest bite (positive: still there), with the marks of teeth in its rim; n points into the bite
float bites(vec2 p,out vec2 n){ float b=1e3; n=vec2(0.,1.); for(int i=0;i<${_o};i++){ vec4 c=uBite[i]; if(c.z<=.01) continue; vec2 d=p-c.xy; float l=length(d), a=atan(d.y,d.x), e=l-c.z*(.90+.13*abs(sin(a*4.5+c.w))); if(e<b){ b=e; n=-d/max(l,1e-3); } } return b; }
`,gu=`uniform vec4 uM,uS,uF; uniform vec2 uH;
// the letter as a soft thing: uM moved by x,y, turned, bent; uS wide, high, how far its loose end is lifted, middle; uF the hinge of that end and its length; uH height, where it turns
vec2 place(vec2 p){
  if(uS.z!=0.){ float w=clamp((p.x-uF.x)/uF.z,0.,1.); if(p.y>uF.w&&w>0.){ float a=uS.z*w*(2.-w)*smoothstep(0.,8.,p.y-uF.w), s=sin(a), c=cos(a); vec2 d=p-uF.xy; p=uF.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c); } }
  vec2 d=vec2(p.x-uS.w,p.y); float h=clamp(p.y/uH.x,-.1,1.2);
  d.x*=uS.x+(1.-uS.y)*.45*(1.-h)*step(uS.y,1.); d.y*=uS.y; d.x+=uM.w*h*h*uH.x;
  float s=sin(uM.z), c=cos(uM.z); d.y-=uH.y; d=vec2(d.x*c-d.y*s,d.x*s+d.y*c); d.y+=uH.y; return vec2(uS.w,0.)+d+uM.xy; }
`,R0=`varying vec2 vQ; ${gu} void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(place(position.xy),0.,1.); }`,F0=jt+mu+`varying vec2 vQ; uniform sampler2D tB; uniform vec4 uR; uniform vec3 uFlesh,uSkin; uniform float uPx,uOp,uShine,uIn;
#ifdef WHOLE
uniform sampler2D tA; uniform vec4 uAr,uAu,uEat[6]; uniform float uWhole;
#endif
// the inside of the food where it was bitten: pale flesh, lit from the top left, a dark line where the skin ends
vec3 rim(vec3 c,float e,vec2 n,vec2 p,float w,float on){ float g=vn2(p*1.7)-.5, k=smoothstep(w+.4,w-.4,e+g*.9), l=dot(n,vec2(-.55,.83)); vec3 f=uFlesh*(.90+.12*l+.10*g)-vec3(.10,.13,.16)*smoothstep(.9,0.,e); c=mix(c,mix(c,uSkin,.55),smoothstep(w+1.5,w+.2,e)*on); return mix(c,clamp(f,0.,1.),k*on); }
void main(){
  vec2 p=vQ, u=(p-uR.xy)/uR.zw; vec4 l=texture2D(tB,u,-.6); float aa=uPx*.6;
#ifdef WHOLE
  if(uWhole>.5){      // a whole apple, until enough has been bitten off for the letter to be left
    vec2 q=(p-uAr.xy)/uAr.zw; float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); vec4 w=texture2D(tA,uAu.xy+q*uAu.zw,-.6)*in_; float e=1e3; vec2 n=vec2(0.,1.);
    for(int i=0;i<6;i++){ vec4 c=uEat[i]; if(c.z<=.01) continue; vec2 d=p-c.xy; float r=length(d), a=atan(d.y,d.x), f=r-c.z*(.91+.12*abs(sin(a*4.5+c.w))); if(f<e){ e=f; n=-d/max(r,1e-3); } }
    vec3 wc=w.rgb/max(w.a,1e-3); float gone=1.-smoothstep(.2,.8,max(texture2D(tB,(p+n*3.5-uR.xy)/uR.zw).a,texture2D(tB,(p+n*6.-uR.xy)/uR.zw).a)); wc=rim(wc,e,n,p,2.4,gone);      // white flesh only where nothing is left behind the bite
     l=mix(l,vec4(wc,1.)*w.a,smoothstep(-aa,aa,e)); }
#endif
  vec3 c=l.rgb/max(l.a,1e-3); vec2 n; float e=bites(p,n); if(e<7.) c=rim(c,e,n,p,2.6,1.);
  float g=p.x+p.y*.42-uShine; c+=(1.-c)*(exp(-g*g/34.)*.55+exp(-(g+9.)*(g+9.)/5.)*.30)*smoothstep(.04,.5,max(c.r,max(c.g,c.b))+.12);
  float a=l.a*smoothstep(-aa,aa,e); gl_FragColor=vec4(clamp(c,0.,1.)*a,a)*(uOp*uIn);
}`,uu=`varying vec2 vQ; uniform vec4 uC,uK; ${gu} void main(){ vQ=position.xy; vec2 d=(position.xy-uK.xy)*uK.zw; float s=sin(uC.z), c=cos(uC.z); vec2 p=uK.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c)+uC.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(place(p),0.,1.); }`,du=mu+`varying vec2 vQ; uniform sampler2D tT,tI; uniform vec4 uR; uniform float uPx,uOp,uA,uCount,uDark;
void main(){ vec2 u=(vQ-uR.xy)/uR.zw; vec4 t=texture2D(tT,u,-.6);
#ifdef SPRINKLE
  t*=step(.5/255.,texture2D(tI,u).r)*step(texture2D(tI,u).r*255.,uCount+.5);
#endif
  vec2 n; float e=bites(vQ,n)-2.6; t.rgb*=uDark; gl_FragColor=t*(uA*uOp*smoothstep(-uPx*.6,uPx*.6,e)); }`,I0=fi+`varying vec2 vQ; uniform vec4 uL[5]; uniform float uPx,uOp; void main(){ float a=0.; for(int i=0;i<5;i++){ vec4 l=uL[i]; if(vQ.x>=l.x&&vQ.x<l.y&&l.z>.03) a=smoothstep(-uPx*.55,uPx*.55,sdAt(vec2(vQ.x,vQ.y/l.z))); } gl_FragColor=vec4(vec3(${Vn.toFixed(4)}),1.)*a*uOp; }`,P0="varying vec2 vQ; uniform vec4 uL[5]; uniform float uOp; void main(){ float a=0.; for(int i=0;i<5;i++){ vec4 l=uL[i]; if(l.z<=0.) continue; float x=max(abs(vQ.x-l.x)-l.y*.86,0.)/(l.y*.16+3.*l.w), y=(vQ.y+.9)/(2.3*l.w); a+=l.z*exp(-x*x-y*y); } a=min(a,.6); gl_FragColor=vec4(0.,0.,0.,a*uOp); }",fu="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",L0="attribute vec4 aP,aK; attribute vec4 aC; varying vec2 vU; varying vec4 vK,vC; void main(){ vU=position.xy; vK=aK; vC=aC; float s=sin(aP.z), c=cos(aP.z); vec2 d=position.xy*aP.w*vec2(aK.y,1.); gl_Position=projectionMatrix*modelViewMatrix*vec4(aP.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c),0.,1.); }",U0=`varying vec2 vU; varying vec4 vK,vC; uniform sampler2D tP; uniform float uOp;
void main(){ if(vK.w>.5){ vec2 q=vU; float r=vC.a, d=length(vec2(max(abs(q.x)-(1.-r),0.),q.y))-r, w=fwidth(d); float a=smoothstep(w*.6,-w*.6,d)*vK.z; vec3 c=vC.rgb*(.86+.30*q.y/r)+.35*smoothstep(.45*r,.1*r,abs(q.y-.38*r)); gl_FragColor=vec4(clamp(c,0.,1.)*a,a)*uOp; return; }
  float n=floor(vK.x+.5); vec2 cell=vec2(mod(n,6.),floor(n/6.)); vec2 u=vec2((cell.x+vU.x*.5+.5)/6.,1.-(cell.y+.5-vU.y*.5)/4.); gl_FragColor=texture2D(tP,u,-.7)*vK.z*uOp; }`;function pu(i,e,t,n,s){let r=[],a=[];for(let c=0;c<=s;c++)for(let h=0;h<=s;h++)r.push(i+(t-i)*h/s,e+(n-e)*c/s,0);for(let c=0;c<s;c++)for(let h=0;h<s;h++){let f=c*(s+1)+h;a.push(f,f+1,f+s+2,f,f+s+2,f+s+1)}let o=new Kt;return o.setAttribute("position",new _t(new Float32Array(r),3)),o.setIndex(a),o}function N0(i,e,t,n,s){let r=n.split("_")[0],a=cu[s][r],o=i.tex,c=e.head.ink,h="@fo"+s+"_"+r,f=new ct(...a.R),u=W=>({value:W}),d=u(1),l=u(1),x=u(-1e3),E=o[h+".i"];E.minFilter!==Nt&&(E.minFilter=E.magFilter=Nt,E.generateMipmaps=!1,E.needsUpdate=!0);let m=7,p=(W=1,ue)=>{m=m*16807%2147483647;let xe=m/2147483647;return ue===void 0?xe*W:W+(ue-W)*xe},b=W=>W[Math.floor(p(W.length))],T=Math.ceil(f.z),B=Math.ceil(f.w),D=(()=>{try{let W=document.createElement("canvas");W.width=T,W.height=B;let ue=W.getContext("2d",{willReadFrequently:!0});return ue.drawImage(o[h+".b"].image,0,0,T,B),ue.getImageData(0,0,T,B).data}catch{return null}})(),w=(W,ue)=>{let xe=Math.floor(W-f.x),We=Math.floor(f.y+f.w-ue);return xe>=0&&We>=0&&xe<T&&We<B&&(!D||D[(We*T+xe)*4+3]>120)},g=u(Array.from({length:_o},()=>new ct(0,0,0,0))),_=[],R={tB:u(o[h+".b"]),tT:u(o[h+".t"]),tI:u(E),uR:u(f),uBite:g,uPx:d,uOp:l,uShine:x},C=u(a.letters.map((W,ue,xe)=>new ct(ue?(xe[ue-1].type[1]+W.type[0])/2:W.type[0]-4,ue<xe.length-1?(W.type[1]+xe[ue+1].type[0])/2:W.type[1]+4,1,0))),k=u(a.letters.map(()=>new ct(0,1,0,1))),z=(W,ue)=>(W.renderOrder=ue,_.push(W),W);z(It(bn(c[0]-16,-10,c[2]+16,8),ei({uL:k,uOp:l},P0,fu)),0),e.sdf&&z(It(bn(c[0]-4,c[1]-3,c[2]+4,c[3]+3),ei({tSdf:u(e.sdf),uSdf:u(qi(e)),uL:C,uPx:d,uOp:l},I0,fu)),1);let O=a.letters.map((W,ue)=>{let[xe,We,Ge,te]=W.box,X=D0[W.food==="apple"&&s===2?"apple2":W.food],pe=W.food==="apple",ve={i:ue,food:W.food,x0:xe,y0:We,x1:Ge,y1:te,w:Ge-xe,h:te,cx:(xe+Ge)/2,bits:X.bits,t0:el+hu*ue,tx:0,ty:0,vy:0,rot:0,turn:[-.42,.34,-.3,.38,-.34][ue],sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,tops:[],eat:[]};ve.u={uM:u(new ct),uS:u(new ct(1,1,0,ve.cx)),uF:u(new ct(xe+ve.w*.52,te*.8,ve.w*.5,te*.5)),uH:u(new st(te,te*.5))},ve.uIn=u(1);let ye={...R,...ve.u,uIn:ve.uIn,uFlesh:u(new ae(...X.flesh)),uSkin:u(new ae(...X.skin))};if(pe){let Z=W.body;ve.uWhole=u(0),ve.uEat=u(Array.from({length:6},()=>new ct(0,0,0,0))),Object.assign(ye,{tA:u(o["@fo.a"]),uWhole:ve.uWhole,uEat:ve.uEat,uAr:u(new ct(xe-.5,-.6,ve.w+1,Z+1.2)),uAu:u(new ct((5+(s===2?320:0))/640,4/330,310/640,322/330))}),ve.plan=[[.98,.6,.3,.3],[.06,.66,.27,.56],[.46,.33,.25,.82],[1,.17,.3,1.08],[.4,.4,1.3,1.36]].map(M=>({x:xe+ve.w*M[0],y:Z*M[1],r:ve.w*M[2],t:M[3]})),ve.body=Z}let P=ei(ye,F0,R0);return pe&&(P.defines={WHOLE:1}),ve.mesh=z(It(pu(xe-2,We-1.5,Ge+2,te+1.5,10),P),10+ue*10),ve});a.tops.forEach(([W,ue,xe,We,Ge],te)=>{let X=O[W],pe={kind:ue,x:xe,y:We,r:Ge,ox:0,oy:0,rot:0,sx:1,sy:1,a:1,t0:X.t0+Bs+.1+X.tops.length*(ue==="seed"?.07:.13),j:-1,up:14,vr:0,land:!1,u:{uC:u(new ct),uK:u(new ct(xe,We,1,1)),uA:u(1),uDark:u(1)}},ve=ue==="leaf"?Ge+2:Ge+(ue==="basil"?3:1);pe.mesh=z(It(bn(xe-(ue==="leaf"?3:ve),We-(ue==="leaf"?5:ve),xe+ve,We+ve),ei({...R,...X.u,...pe.u,uCount:u(0)},du,uu)),11+W*10+X.tops.length),X.tops.push(pe)});let L=O.find(W=>W.food==="donut"),V=a.sprinkles.length,ne=u(0);if(L){let W={uC:u(new ct),uK:u(new ct(0,0,1,1)),uA:u(1),uDark:u(1)},ue=ei({...R,...L.u,...W,uCount:ne},du,uu);ue.defines={SPRINKLE:1},z(It(pu(L.x0,L.y0,L.x1,L.y1,8),ue),11+L.i*10)}let Q=new pn;Q.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),Q.setIndex([0,1,2,0,2,3]);let re=["aP","aK","aC"].map(W=>{let ue=new zt(new Float32Array(bo*4),4);return ue.setUsage(di),Q.setAttribute(W,ue),ue});Q.instanceCount=0,z(It(Q,ei({tP:u(o["@fo.p"]),uOp:l},U0,L0)),90);let $=[],H=null,he=null,be=null,He=0,ie=(W,ue)=>{W.vs-=ue,W.still=!1},fe=(W,ue,xe,We,Ge={})=>{for(let te=0;te<We&&$.length<bo;te++){let X=Ge.dir===void 0?p(-1,1)*1.25:Ge.dir+p(-.7,.7),pe=p(90,230)*(Ge.v||1);$.push({x:ue+p(-3,3),y:xe+p(-2,3),vx:Math.sin(X)*pe,vy:Math.cos(X)*pe*(Ge.up||1),rot:p(6.28),vr:p(-11,11),s:p(2.6,4.7)*(Ge.s||1),n:Ge.n===void 0?b(W.bits):Ge.n,t:0,life:p(.75,1.25)*(Ge.life||1),f:1})}},Te=W=>{for(let ue=0;ue<30;ue++){let xe=p(W.x0+6,W.x1-6),We=p(W.h*.35,W.h*.86);if(w(xe,We)){$.length<bo&&$.push({x:xe,y:We,vx:p(-85,85),vy:p(200,330),rot:p(6.28),vr:p(-9,9),s:p(6.6,8.8),n:Math.floor(p(4)),t:0,life:1.55,f:1,grow:.09}),ie(W,.9);return}}},we=(W,ue,xe,We,Ge)=>{let te=H.bite.find(X=>X.r<=0)||H.bite.reduce((X,pe)=>pe.t>X.t?pe:X);Object.assign(te,{x:ue,y:xe,r:We,t:0,l:W,w:p(6.28)}),ie(W,2.6),W.vb+=(Ge||0)*.9,fe(W,ue,xe,5,{v:.9}),W.tops.forEach(X=>{X.kind==="leaf"&&(X.vr+=p(-5,5))})},Ee=(W,ue,xe,We)=>{let Ge=null,te=30,X=(pe,ve)=>pe>=W.x0&&pe<=W.x1&&w(pe,ve);for(let pe=0;pe<24;pe++){let ve=Math.cos(pe/24*6.2832),ye=Math.sin(pe/24*6.2832);for(let P=1.5;P<te;P+=1.5)if(!X(ue+ve*P,xe+ye*P)){let Z=P+([5,9,13,17,21].some(M=>X(ue+ve*(P+M),xe+ye*(P+M)))?12:0);Z<te&&(te=Z,Ge=[ue+ve*(P-We*.34),xe+ye*(P-We*.34)]);break}}return Ge||[ue,xe]},Ye=()=>({next:.8,last:-1,bite:Array.from({length:_o},()=>({x:0,y:0,r:0,t:0,w:0,l:null})),bx:-1e3,by:-1e3,wait:0,shine:0,glint:!1,rain:0,on:!1,hop:-1});H=Ye();let vt=el+hu*(O.length-1)+Bs+1.75;function Je(W){if(W.food!=="apple"&&W.food!=="corn"&&p()<.3)for(let ue=0;ue<40;ue++){let xe=p()<.5,We=p(W.h*.25,W.h*.9),Ge=xe?W.x1:W.x0,te=0;for(;!w(Ge,We)&&te++<W.w;)Ge+=xe?-1:1;if(te<W.w*.5){we(W,Ge+(xe?2.5:-2.5),We,8.5,xe?-1:1);return}}if(W.food==="pizza"||W.food==="melon"){let ue=b(W.tops);ue.j<0&&(ue.j=0,ue.up=W.food==="melon"?22:17,ie(W,.8)),W.food==="pizza"&&p()<.6&&fe(W,ue.x,ue.y,2,{n:b([6,5]),v:.6,up:1.3,dir:0})}else W.food==="apple"?(W.tops.forEach(ue=>{ue.vr+=p()<.5?9:-8}),ie(W,1.1),fe(W,W.x1-3,W.body*.55,2,{n:W.bits[2],v:.5,s:.8})):W.food==="banana"?(W.vf+=7,W.vb-=.5,W.still=!1):W.food==="corn"?(H.pops=3+Math.floor(p(3)),H.popT=0,H.popL=W):W.food==="donut"?(H.rain=9,H.rainT=0,ie(W,.5)):(W.vb+=p()<.5?2.1:-2.1,ie(W,1.4));W.still=!1}return{build:vt,cool:1,lead:.4,mode:"deflate",tail:0,pivot:_,flat:[],first:.4,reset(){m=7,H=Ye(),$=[],he=be=null,O.forEach(W=>{Object.assign(W,{tx:0,ty:0,vy:0,rot:0,sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,landed:0}),W.eat=[],W.tops.forEach(ue=>Object.assign(ue,{j:-1,land:!1,rot:0,vr:0,ox:0,oy:0,sx:1,sy:1,a:1}))}),g.value.forEach(W=>W.set(0,0,0,0))},busy(){return!0},settle(){O.forEach(W=>{W.down=W.still=!0,W.uIn.value=1,W.mesh.visible=!0,C.value[W.i].z=0,W.uWhole&&(W.uWhole.value=0,W.uEat.value.forEach(ue=>ue.set(0,0,0,0))),W.tops.forEach(ue=>{ue.land=ue.mesh.visible=!0,ue.w=9,ue.u.uA.value=1})}),ne.value=L?V:0,H.rain1=V,H.glint=!0,H.gap=2.6,H.next=2.2},hello(){H.hop=0,H.next=2.4},reach(){return[c[0]-30,-24,c[2]+30,yo+12]},dirty(){if(!He)return[];let W=[he,be].filter(Boolean);return W.length?[[Math.min(...W.map(ue=>ue[0])),Math.min(...W.map(ue=>ue[1])),Math.max(...W.map(ue=>ue[2])),Math.max(...W.map(ue=>ue[3]))]]:[]},update(W,ue){let xe=!!W.still,We=xe?1e3:W.t,Ge=W.ptr;d.value=1/Math.max(.05,i.pr*W.s),l.value=W.exiting?1-W.ink:1;let te=null,X=(A,K,N,oe)=>{te=te?[Math.min(te[0],A),Math.min(te[1],K),Math.max(te[2],N),Math.max(te[3],oe)]:[A,K,N,oe]},pe=Math.min(ue,.034),ve=Math.max(1,Math.ceil(pe/.009)),ye=pe/ve;if(H.hop>=0){let A=H.hop;H.hop+=ue,O.forEach(N=>{let oe=N.i*.13;A>oe||H.hop<=oe||!N.down||(N.vy=215,N.sq=.82,N.vs=3,N.still=!1,N.vb=N.turn*5,N.tops.forEach(me=>{me.kind==="leaf"&&(me.vr+=7)}),N.food==="corn"&&(H.pops=5,H.popT=0,H.popL=N),N.food==="donut"&&(H.rain=12,H.rainT=0),(N.food==="pizza"||N.food==="melon")&&N.tops.slice(0,2).forEach((me,S)=>{me.kind!=="seed"&&(me.j=0,me.up=20+S*6)}))});let K=O.find(N=>N.food==="apple");if(K&&A<=1.05&&H.hop>1.05){let N=Ee(K,K.x1-6,K.body*.8,9);we(K,N[0],N[1],9,-1)}H.hop>1.4&&(H.hop=-1)}for(let A of O){let K=(We-A.t0)/Bs;if(!xe&&K<1){A.mesh.visible=K>0,C.value[A.i].z=1-.93*tn(.93,1,K);let N=Math.max(0,K);A.uIn.value=Dt(N*5),A.ty=yo*(1-N*N),A.rot=A.turn*(1-N),A.sq=1.07,A.flop=A.food==="banana"?1.25:0,A.tops.forEach(oe=>{oe.mesh.visible=oe.kind==="leaf"&&K>0,oe.u.uA.value=A.uIn.value}),K>0&&X(A.x0-12,A.ty-8,A.x1+12,A.ty+A.h+14),K>.85&&X(A.x0-14,-8,A.x1+14,A.h+6),k.value[A.i].set(A.cx,A.w/2,K>0?.3*N*N:0,1+1.6*(1-N)),A.still=!1,A.uWhole&&(A.uWhole.value=1)}else{if(!A.down)if(A.down=!0,A.uIn.value=1,A.mesh.visible=!0,A.ty=0,A.rot=0,C.value[A.i].z=0,xe)A.sq=1,A.uWhole&&(A.uWhole.value=0),A.tops.forEach(N=>{N.land=!0,N.mesh.visible=!0});else{A.sq=.66,A.vs=-2.5,A.vb=A.turn*3.2,A.vf=A.food==="banana"?2:0,A.still=!1;let N=A.food==="corn"||A.food==="apple"?4:5;fe(A,A.x0+3,2,N,{dir:-1.05,v:.75}),fe(A,A.x1-3,2,N,{dir:1.05,v:.75});for(let oe of O)oe!==A&&oe.down&&(oe.vy+=118/(1+Math.abs(oe.i-A.i)*.8),oe.still=!1);A.food==="corn"&&(H.pops=7,H.popT=-.12,H.popL=A),A.food==="donut"&&(H.fill=i.T+.12)}if(!A.still){for(let N=0;N<ve;N++)(A.ty>0||A.vy>0)&&(A.vy-=lu*ye,A.ty+=A.vy*ye,A.ty<=0&&(A.vs-=Math.min(6,-A.vy*.032),A.ty=0,A.vy=0)),A.vs+=(-430*(A.sq-1)-15*A.vs)*ye,A.sq+=A.vs*ye,A.vb+=(-190*A.bend-(A.food==="aubergine"||A.food==="banana"?6:11)*A.vb)*ye,A.bend+=A.vb*ye,A.vf+=(-95*A.flop-6.5*A.vf)*ye,A.flop+=A.vf*ye;X(A.x0-13,A.ty-5,A.x1+13,A.ty+A.h*Math.max(1,A.sq)+6),A.ty===0&&Math.abs(A.sq-1)+Math.abs(A.vs)*.05+Math.abs(A.bend)*2+Math.abs(A.vb)*.1+Math.abs(A.flop)+Math.abs(A.vf)*.1<.004&&(A.sq=1,A.vs=A.bend=A.vb=A.flop=A.vf=0,A.still=!0)}k.value[A.i].set(A.cx,A.w/2*(1+(1-A.sq)*.5),.34*Math.max(0,1-A.ty/70),1+A.ty/40),A.plan&&A.uWhole.value>.5&&A.plan.forEach((N,oe)=>{let me=We-A.t0-Bs-N.t,S=me<=0?0:N.r*Math.min(1,me/(oe===4?.22:.05));A.uEat.value[oe].set(N.x,N.y,S,1.7*oe+.6),me>0&&!A.eat[oe]&&(A.eat[oe]=1,oe<4&&(ie(A,3.4),A.vb+=(N.x>A.cx?-1:1)*.9,fe(A,N.x,N.y,6,{dir:N.x>A.cx?.9:-.9}),A.tops.forEach(v=>{v.vr+=oe%2?6:-6}))),oe===4&&me>.24&&(A.uWhole.value=0),X(A.x0-4,0,A.x1+4,A.h+6)})}A.u.uM.value.set(A.tx,A.ty,A.rot,A.bend),A.u.uS.value.set(1+(1-A.sq)*.62,A.sq,A.flop,A.cx);for(let N of A.tops)if(A.down){if(N.kind==="leaf")N.vr+=(-70*N.rot-5*N.vr)*pe,N.rot+=N.vr*pe,Math.abs(N.rot)+Math.abs(N.vr)>.01?X(N.x-8,N.y-10,N.x+N.r+8,N.y+N.r+8):N.rot=N.vr=0;else{let oe=(We-N.t0)/.22;if(N.mesh.visible=oe>0||xe,oe<1&&!xe){let me=Math.max(0,oe),S=A.food==="melon";N.oy=(S?34:62)*(1-me*me),N.ox=S?80*(1-me):0,N.sx=N.sy=S?1:1.75-.75*me,N.rot=(1-me)*(S?5:1.6),N.a=Dt(me*4),oe>0&&X(N.x-N.r*1.8-(S?0:2),N.y-N.r*1.8,N.x+N.ox+N.r*1.8+12,N.y+N.oy+N.r*1.8)}else{N.land||(N.land=!0,ie(A,1.5),!xe&&N.kind!=="seed"&&fe(A,N.x,N.y,2,{n:N.kind==="basil"?5:6,v:.55,s:.75,up:1.2}),N.w=0),N.ox=N.oy=N.rot=0,N.a=1,N.w=(N.w||0)+ue;let me=N.w<.5?Math.exp(-N.w*9)*Math.cos(N.w*26)*.28:0;if(N.sx=1+me,N.sy=1-me*.8,N.j>=0){N.j+=ue/.56;let S=Math.min(1,N.j);N.oy=4*N.up*S*(1-S),N.sy=Math.cos(S*Math.PI*2),N.sx=1+.12*Math.sin(S*Math.PI),N.kind==="basil"&&(N.rot=Math.sin(S*Math.PI*2)*.6),N.j>=1&&(N.j=-1,N.w=0,ie(A,1.3)),X(N.x-N.r-5,N.y-N.r-5,N.x+N.r+5,N.y+N.r+N.up+6)}else N.w<.52&&X(N.x-N.r-4,N.y-N.r-4,N.x+N.r+4,N.y+N.r+4)}}N.u.uC.value.set(N.ox,N.oy,N.rot,0),N.u.uK.value.z=N.sx,N.u.uK.value.w=N.sy,N.u.uA.value=N.a,N.u.uDark.value=N.sy<0?.72:1}}if(L){if(xe)ne.value=V;else if(!L.down)ne.value=0;else if(ne.value<V){let A=H.rain1||0,K=We-L.t0-Bs-.1,N=Math.min(V,Math.floor(Math.max(0,K)/.85*V));for(let oe=A;oe<N&&$.length<bo;oe++){let me=a.sprinkles[oe];$.push({x:me[0]+p(-5,5),y:me[1]+74,tx:me[0],ty:me[1],rot:me[2]+p(-4,4),tr:me[2],s:Math.max(2,me[3]/2),a:Math.max(.24,Math.min(.5,me[4]/me[3])),c:[me[5],me[6],me[7]],n:-1,t:0,life:9,idx:oe,f:1})}H.rain1=N,X(L.x0-4,-2,L.x1+4,L.h+84)}if(H.rain>0&&(H.rainT-=ue)<0){H.rainT=.05,H.rain--;let A=b(a.sprinkles);$.push({x:p(L.x0+6,L.x1-6),y:L.h+p(26,44),vx:p(-14,14),vy:-60,rot:p(6.28),vr:p(-9,9),s:2.5,a:.36,c:[A[5],A[6],A[7]],n:-1,t:0,life:1.5,f:1,hit:L})}}else ne.value=0;H.pops>0&&(H.popT+=ue)>.085&&(H.popT=0,H.pops--,Te(H.popL));let P=Ge.on&&!xe&&!W.exiting&&We>el+Bs?O.find(A=>A.down&&!(A.uWhole&&A.uWhole.value>.5)&&Ge.x>A.x0-2&&Ge.x<A.x1+2&&w(Ge.x,Ge.y)):null;if(H.wait-=ue,P&&H.wait<=0&&(Math.hypot(Ge.x-H.bx,Ge.y-H.by)>11||!H.on)){let A=p(9.6,11.6),K=Ee(P,Ge.x,Ge.y,A);we(P,K[0],K[1],A,Ge.vx>20?1:Ge.vx<-20?-1:0),H.bx=Ge.x,H.by=Ge.y,H.wait=.11,H.on=!0}if(Ge.on||(H.on=!1,H.bx=-1e3),H.bite.forEach((A,K)=>{if(A.r<=0)return;A.t+=ue;let N=A.r;if(A.t<.06?N*=.5+.5*A.t/.06:A.t<.16&&(N*=1+.07*Math.sin((A.t-.06)/.1*Math.PI)),A.t>tl){let oe=(A.t-tl)/.34;N*=Math.max(0,1-oe*oe*(3-2*oe)),oe>=1&&(A.r=0,N=0,ie(A.l,1.1))}g.value[K].set(A.x,A.y,N,A.w),(A.t<.18||A.t>tl)&&X(A.x-A.r-7,A.y-A.r-7,A.x+A.r+7,A.y+A.r+7)}),!xe&&We>vt-.35){if(H.glint||(H.glint=!0,H.shine=.001,H.gap=7),H.shine>0?(H.shine+=ue/.95,x.value=go(c[0]-30,c[2]+60,H.shine),X(c[0]-4,0,c[2]+6,c[3]+12),H.shine>=1&&(H.shine=0,x.value=-1e3)):(H.gap-=ue)<0&&(H.gap=p(7,11),H.shine=.001),We>vt&&(H.next-=ue)<0&&!P&&i.T-i.mt>-1){let A;do A=Math.floor(p(O.length));while(A===H.last);H.last=A,H.next=p(1.25,2.3),Je(O[A])}}else xe&&(x.value=-1e3);let Z=0,[M,I,q]=re;$=$.filter(A=>{A.t+=ue;let K=1,N=A.s;if(A.tx!==void 0){let S=Math.min(1,A.t/.27);if(A.y=A.ty+74*(1-S*S),A.x+=(A.tx-A.x)*S*S,A.r=A.tr+(A.rot-A.tr)*(1-S),K=Dt(S*5),S>=1)return ne.value=Math.max(ne.value,A.idx+1),A.idx%5===0&&ie(L,.35),!1}else if(A.vy-=lu*ue,A.x<c[0]-5&&A.vx<0&&(A.vx*=-.4),A.x+=A.vx*ue,A.y+=A.vy*ue,A.rot+=A.vr*ue,A.grow&&(N*=Math.min(1,A.t/A.grow)),A.hit&&A.vy<0&&A.y<A.hit.h-4&&w(A.x,A.y)&&(A.vy=p(70,130),A.vx=p(-70,70),A.hit=null,ie(L,.25)),A.y<N*.6&&A.vy<0&&(A.y=N*.6,A.vy*=-.34,A.vx*=.55,A.vr*=.5,Math.abs(A.vy)<26&&(A.vy=0)),K=1-tn(A.life-.3,A.life,A.t),A.t>A.life)return!1;let oe=N*1.5+2;X(A.x-oe,A.y-oe,A.x+oe,A.y+oe);let me=Z*4;return M.array[me]=A.x,M.array[me+1]=A.y,M.array[me+2]=A.tx!==void 0?A.r:A.rot,M.array[me+3]=N,I.array[me]=Math.max(0,A.n),I.array[me+1]=1,I.array[me+2]=K,I.array[me+3]=A.n<0?1:0,A.c&&(q.array[me]=A.c[0],q.array[me+1]=A.c[1],q.array[me+2]=A.c[2],q.array[me+3]=A.a),Z++,!0}),Q.instanceCount=Z,Z&&re.forEach(A=>{A.needsUpdate=!0}),be=he,he=te,te&&te[3]>yo+10&&(te[3]=yo+10),He=te||be||xe&&!H.once?1:0,xe&&(H.once=1,he=[c[0]-14,-8,c[2]+14,c[3]+14]),We<.1&&(he=[c[0]-14,-24,c[2]+14,c[3]+14],He=1)},dispose(){Q.dispose()}}}var vu=i=>({kind:"food"+i,flat:!0,tex:e=>{let t=e.split("_")[0];return["@fo.a","@fo.p",...["b","t","i"].map(n=>"@fo"+i+"_"+t+"."+n)]},make:(e,t,n,s)=>N0(e,t,n,s,i)}),xu=vu(1),a_=vu(2);var Au=16762394,nl=9.8,bu=4.3,O0=1.5,k0=2.4,G0=20,H0=1.25,yu=.6,Mu=30,il=1.5,Pi=6144,_u=40,z0=.1,V0=.56,W0=3;function q0(i,e){let t=i.geo.userData,n=Math.round(e*2);if(t.loops||(t.loops={}),t.loops[n])return t.loops[n];e=n/2;let s=O0+e,r=s+e+1.5+G0,a=i.sdf.image,o=a.width,c=a.height,h=i.head.sdf,f=Math.ceil(r)+8,u=o+2*f,d=c+2*f,l=document.createElement("canvas");l.width=o,l.height=c;let x=l.getContext("2d",{willReadFrequently:!0});x.drawImage(a,0,0);let E=x.getImageData(0,0,o,c).data,m=new Uint8Array(u*d);for(let I=0;I<c;I++)for(let q=0;q<o;q++){let A=(I*o+q)*4;(E[A]*256+E[A+1])/65535*24-8>0&&(m[(I+f)*u+q+f]=1)}let p=I=>{let q=new Float32Array(u*d),A=1e6,K=1,N=1.4142;for(let oe=0;oe<u*d;oe++)q[oe]=I[oe]?0:A;for(let oe=0;oe<d;oe++)for(let me=0;me<u;me++){let S=oe*u+me,v=q[S];v&&(me&&(v=Math.min(v,q[S-1]+K)),oe&&(v=Math.min(v,q[S-u]+K),me&&(v=Math.min(v,q[S-u-1]+N)),me<u-1&&(v=Math.min(v,q[S-u+1]+N))),q[S]=v)}for(let oe=d-1;oe>=0;oe--)for(let me=u-1;me>=0;me--){let S=oe*u+me,v=q[S];v&&(me<u-1&&(v=Math.min(v,q[S+1]+K)),oe<d-1&&(v=Math.min(v,q[S+u]+K),me<u-1&&(v=Math.min(v,q[S+u+1]+N)),me&&(v=Math.min(v,q[S+u-1]+N))),q[S]=v)}return q},b=p(m),T=new Uint8Array(u*d);for(let I=0;I<u*d;I++)T[I]=b[I]>r?1:0;let B=p(T),D=new Uint8Array(u*d);for(let I=0;I<u*d;I++)D[I]=B[I]>=r-s?1:0;let w=new Uint8Array(u*d),g=[0];for(w[0]=1;g.length;){let I=g.pop(),q=I%u,A=(I-q)/u;q&&!w[I-1]&&!D[I-1]&&(w[I-1]=1,g.push(I-1)),q<u-1&&!w[I+1]&&!D[I+1]&&(w[I+1]=1,g.push(I+1)),A&&!w[I-u]&&!D[I-u]&&(w[I-u]=1,g.push(I-u)),A<d-1&&!w[I+u]&&!D[I+u]&&(w[I+u]=1,g.push(I+u))}let _=(I,q)=>I>=0&&q>=0&&I<u&&q<d&&!w[q*u+I],R=new Int32Array(u*d),C=0,k=0,z=0;for(let I=0;I<u*d;I++)if(!w[I]&&!R[I]){z++;let q=0,A=[I];for(R[I]=z;A.length;){let K=A.pop(),N=K%u;q++;for(let oe of[-1,1,-u,u]){let me=K+oe;me<0||me>=u*d||oe===-1&&!N||oe===1&&N===u-1||!w[me]&&!R[me]&&(R[me]=z,A.push(me))}}q>k&&(k=q,C=z)}let O=(I,q)=>_(I,q)&&R[q*u+I]===C,L=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],V=-1,ne=-1;for(let I=0;I<u*d&&V<0;I++)R[I]===C&&(V=I%u,ne=(I-V)/u);let Q=[],re=V,$=ne,H=5,he=0;do{Q.push([re,$]);let I=!1;for(let q=0;q<8;q++){let A=(H+q)%8,K=re+L[A][0],N=$+L[A][1];if(O(K,N)){re=K,$=N,H=(A+(A%2?6:7))%8,I=!0;break}}if(!I)break}while((re!==V||$!==ne)&&++he<4e4);let be=Q.map(I=>[I[0]-f+h.x0,h.y0-(I[1]-f)]);for(let I=0;I<8;I++){let q=be.length,A=new Array(q);for(let K=0;K<q;K++){let N=0,oe=0;for(let me=-4;me<=4;me++){let S=be[(K+me+q)%q];N+=S[0],oe+=S[1]}A[K]=[N/9,oe/9]}be=A}let He=0,ie=[0];for(let I=0;I<be.length;I++){let q=be[I],A=be[(I+1)%be.length];He+=Math.hypot(A[0]-q[0],A[1]-q[1]),ie.push(He)}let fe=Math.max(40,Math.round(He/H0)),Te=new Float32Array(fe),we=new Float32Array(fe),Ee=0;for(let I=0;I<fe;I++){let q=I/fe*He;for(;ie[Ee+1]<q;)Ee++;let A=be[Ee%be.length],K=be[(Ee+1)%be.length],N=(q-ie[Ee])/Math.max(1e-6,ie[Ee+1]-ie[Ee]);Te[I]=A[0]+(K[0]-A[0])*N,we[I]=A[1]+(K[1]-A[1])*N}let Ye=new Float32Array(fe),vt=new Float32Array(fe),Je=new Float32Array(fe),W=He/fe;for(let I=0;I<fe;I++){let q=(I+fe-1)%fe,A=(I+1)%fe,K=Te[A]-Te[q],N=we[A]-we[q],oe=Math.hypot(K,N)||1;Ye[I]=K/oe,vt[I]=N/oe}for(let I=0;I<fe;I++){let q=(I+fe-3)%fe,A=(I+3)%fe;Je[I]=(Ye[q]*vt[A]-vt[q]*Ye[A])/(6*W)}let ue=1e9,xe=1e9,We=-1e9,Ge=-1e9,te=0;for(let I=0;I<fe;I++)Te[I]<ue&&(ue=Te[I],te=I),Te[I]>We&&(We=Te[I]),we[I]<xe&&(xe=we[I]),we[I]>Ge&&(Ge=we[I]);let X=new Float32Array((fe+1)*2*3),pe=new Float32Array((fe+1)*2*2),ve=new Float32Array((fe+1)*2*2),ye=[],P=0;for(let I=0;I<fe;I++){let q=(I+1)%fe;P+=Te[I]*we[q]-Te[q]*we[I]}let Z=P>0?-1:1;for(let I=0;I<=fe;I++)for(let q=0;q<2;q++){let A=(te+I)%fe,K=I*2+q;X[K*3]=Te[A],X[K*3+1]=we[A],X[K*3+2]=0,ve[K*2]=-vt[A],ve[K*2+1]=Ye[A],pe[K*2]=I/fe,pe[K*2+1]=q?1:-1}for(let I=0;I<fe;I++){let q=I*2,A=q+2;ye.push(q,A,q+1,q+1,A,A+1)}let M=new Kt;return M.setAttribute("position",new _t(X,3)),M.setAttribute("uv",new _t(pe,2)),M.setAttribute("aN",new _t(ve,2)),M.setIndex(ye),t.loops[n]={hf:e,N:fe,X:Te,Y:we,TX:Ye,TY:vt,K:Je,len:He,ds:W,left:te,O:Z,box:[ue,xe,We,Ge],geo:M}}var Eo={transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Gn,blendSrc:gn,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn},Eu="varying vec2 vQ; varying vec2 vUv; void main(){ vQ=position.xy; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",K0="attribute vec2 aN; uniform float uHalf; varying vec2 vQ; varying vec2 vUv; void main(){ float v=uv.y*(uHalf+.8); vec2 p=position.xy+aN*v; vQ=p; vUv=vec2(uv.x,v); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.); }",Q0=jt+`
uniform float uLaid,uOp,uLen,uHalf,uPer; varying vec2 vQ; varying vec2 vUv;
void main(){
  float v=vUv.y, f=vUv.x, aa=fwidth(v)*.8+1e-3;
  float a=1.-smoothstep(uHalf-aa,uHalf+aa,abs(v));
  a*=smoothstep(0.,.008,uLaid-f);                               // it is there as far as the car that draws it has come
  float n=vn2(vQ*1.3)*.5+vn2(vQ*4.1)*.5;
  vec3 c=vec3(.455,.465,.495)+(n-.5)*.05;
  c*=mix(.85,1.,smoothstep(uHalf,uHalf-1.7,abs(v)));            // a touch darker towards the kerb
  float per=uLen/floor(uLen/uPer+.5), d=fract(f*uLen/per), af=fwidth(f*uLen/per)+1e-3, dw=uHalf*.07+.3;
  float dash=(1.-smoothstep(dw-aa,dw+aa,abs(v)))*smoothstep(.0,af,d-.02)*(1.-smoothstep(.5,.5+af,d));
  c=mix(c,vec3(.97,.96,.93),dash*.9);
  a*=uOp; gl_FragColor=vec4(c*a,a);
}`,X0="attribute vec4 aM; varying vec4 vM; void main(){ vM=aM; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,0.,1.); }",Y0=`
uniform float uNow,uHalf,uOp; varying vec4 vM;
void main(){
  float life=1.-clamp((uNow-vM.y)/${Mu.toFixed(1)},0.,1.);
  float a=min(.9,vM.z*.5)*life*(1.-smoothstep(.45,1.,abs(vM.x)))*(1.-smoothstep(uHalf-1.,uHalf-.15,vM.w))*uOp;      // never past the kerb
  gl_FragColor=vec4(vec3(.075,.07,.075)*a,a);
}`,j0=`
uniform vec4 uCar; uniform float uOp,uKind,uInv; varying vec2 vQ;      // heading, height off the road, blink clock, how lit the lamps are; uInv: one word unit in the car's own
float rbox(vec2 p,vec2 b,float r){ vec2 d=abs(p)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
void main(){
  float ca=cos(uCar.x), sa=sin(uCar.x), z=uCar.y, sc=1.+z*.035;
  vec2 so=vec2(1.5,-2.3)*uInv*(1.+z*.45), ps=vQ-so, qs=vec2(ca*ps.x+sa*ps.y,-sa*ps.x+ca*ps.y);
  float bl=(2.+z*1.5)*uInv, sh=(1.-smoothstep(-bl,bl,rbox(qs,vec2(4.8,2.3),1.3)))*.42/(1.+z*.22);
  vec2 p=vec2(ca*vQ.x+sa*vQ.y,-sa*vQ.x+ca*vQ.y)/sc;
  float sd=rbox(p,vec2(4.9,2.15),1.3), aa=fwidth(sd)*.75+1e-3, cb=1.-smoothstep(-aa,aa,sd);
  float cw=1.-smoothstep(-aa,aa,rbox(vec2(abs(p.x)-3.,abs(p.y)-2.12),vec2(1.02,.52),.22));      // four tyres, a little proud of the body
  float cov=max(cb,cw);
  vec3 body=uKind>.5?vec3(.965,.97,.98):vec3(.043,.231,1.);
  vec2 g=vec2(dFdx(sd),dFdy(sd)); g/=max(length(g),1e-5);
  float edge=smoothstep(-1.5,-.1,sd), lit=dot(g,normalize(vec2(-.5,.8)));
  vec3 paint=body;
  if(uKind<.5) paint=mix(paint,vec3(.96),(1.-smoothstep(.2,.2+aa,abs(abs(p.y)-.52)))*.92);                          // getaway: two pale stripes nose to tail
  else paint=mix(paint,vec3(.05,.2,.9),(1.-smoothstep(.26,.26+aa,abs(abs(p.y)-1.62)))*step(abs(p.x+.2),3.5)*.92);    // police: a blue band down each side
  vec3 c=paint*(1.+edge*lit*.30-edge*.15);
  float cab=rbox(p-vec2(-.5,0.),vec2(2.85,1.74),.8), roof=rbox(p-vec2(-.78,0.),vec2(1.42,1.3),.5);
  vec3 glass=mix(vec3(.06,.09,.15),vec3(.50,.63,.80),smoothstep(.2,1.5,p.y*.55+p.x*.4+.3)*.6);
  c=mix(c,glass,1.-smoothstep(-aa,aa,cab));
  c=mix(c,paint*1.05,1.-smoothstep(-aa,aa,roof));
  c=mix(c,vec3(1.,.97,.82),(1.-smoothstep(-aa,aa,rbox(vec2(p.x-4.42,abs(p.y)-1.3),vec2(.34,.5),.2)))*uCar.w);       // head lamps
  c=mix(c,vec3(.93,.08,.12),1.-smoothstep(-aa,aa,rbox(vec2(p.x+4.58,abs(p.y)-1.32),vec2(.26,.56),.18)));             // tail lamps
  float glow=0.;
  if(uKind>.5){                                                                              // the light bar: left, right, left
    float bar=rbox(p-vec2(-.78,0.),vec2(.5,1.26),.22), on=step(.5,fract(uCar.z)), sidep=step(0.,p.y);
    float l=mix(1.-on,on,sidep)*uCar.w;
    c=mix(c,mix(vec3(.04,.1,.45),vec3(.3,.6,1.),l),1.-smoothstep(-aa,aa,bar));
    vec2 lc=vec2(-.78,mix(-.72,.72,on)); float d=length(p-lc);
    glow=exp(-d*d/7.)*.5*uCar.w; c+=vec3(.25,.45,1.)*exp(-d*d/1.6)*.6*uCar.w;
  }
  c=mix(vec3(.075,.08,.09),c,cb);                                                            // the tyres show where the body does not cover them
  float a=cov+sh*(1.-cov);
  vec3 rgb=c*cov+vec3(.2,.42,1.)*glow*(1.-cov);
  a=max(a,glow*(1.-cov)*.9);
  gl_FragColor=vec4(rgb,a)*uOp;
}`,J0=`
uniform vec2 uPf; uniform float uOp; varying vec2 vQ;      // age 0..1, size
void main(){ float r=mix(.9,3.,sqrt(uPf.x))*uPf.y, d=length(vQ), a=exp(-d*d/(r*r))*pow(1.-uPf.x,1.25)*.6*uOp; gl_FragColor=vec4(vec3(.75,.755,.775)*a,a); }`;function Z0(i,e,t){let n=e.head.ink,s=It(e.geo,xo({color:Au,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.14},"chasebody",{u:{...t}})),r=()=>{let P=i.vars&&i.vars.body;s.material.color.set(typeof P=="string"&&/^#[0-9a-f]{6}$/i.test(P)?P:Au)},a=Ii(e,4.5,1.5,-2.4);a.renderOrder=-7;let o={uLaid:{value:0},uOp:{value:1},uLen:{value:1},uHalf:{value:1},uPer:{value:10}},c=It(new Kt,new Tt({uniforms:o,vertexShader:K0,fragmentShader:Q0,...Eo}),-9),h=new Float32Array(Pi*8),f=new Float32Array(Pi*16),u=new Uint16Array(Pi*6),d=new Float32Array(Pi).fill(-1e9);for(let P=0;P<Pi;P++)u.set([P*4,P*4+1,P*4+2,P*4,P*4+2,P*4+3],P*6);let l=new _t(h,2),x=new _t(f,4);l.setUsage(di),x.setUsage(di);let E=new Kt;E.setAttribute("position",l),E.setAttribute("aM",x),E.setIndex(new _t(u,1)),E.setDrawRange(0,0),E.boundingSphere=new bi(new ae((n[0]+n[2])/2,(n[1]+n[3])/2,0),1e4);let m={uNow:{value:0},uHalf:{value:1},uOp:{value:1}},p=It(E,new Tt({uniforms:m,vertexShader:X0,fragmentShader:Y0,...Eo}),-8),b=0,T=0,B=0,D=!1,w=()=>{b=0,d.fill(-1e9),E.setDrawRange(0,0)},g=()=>({x:0,y:0,lx:0,ly:0,rx:0,ry:0,ux:1,uy:0,st:0,d:0,on:!1}),_=P=>{let Z={uCar:{value:new ct},uOp:{value:0},uKind:{value:P},uInv:{value:1}};return{o:It(bn(-8,-8,8,8),new Tt({uniforms:Z,vertexShader:Eu,fragmentShader:j0,...Eo}),12+P),u:Z,kind:P,s:0,v:0,dir:1,slip:0,spin:0,spinS:1,z:0,lat:0,sq:0,x:0,y:0,px:0,py:0,head:0,on:!1,react:0,puffT:0,mk:0,burn:0,w:[g(),g()]}},R=_(0),C=_(1),k=[C,R],z=[];for(let P=0;P<_u;P++){let Z={uPf:{value:new st(1,1)},uOp:{value:1}},M=It(bn(-5,-5,5,5),new Tt({uniforms:Z,vertexShader:Eu,fragmentShader:J0,...Eo}),11);M.visible=!1,z.push({o:M,u:Z,age:1,life:.6,x:0,y:0,cs:1,dead:2})}let O=0,L=null,V=1,ne=nl,Q=bu,re=50,$=0,H=[n[0]-80,n[1]-80,n[2]+80,n[3]+80],he=P=>{let Z=Math.max(16.5,Math.min(31,P*39));V=Math.max(1.5,Math.min(4.4,Z/(nl*P))),ne=nl*V,Q=bu*V,re=50*V;let M=Math.round((Q/2+k0)*2)/2;if(!L||M!==L.hf){let A=L,K=$;if(L=q0(e,M),$=L.left*L.ds,c.geometry=L.geo,o.uLen.value=L.len,o.uHalf.value=L.hf,m.uHalf.value=L.hf,A){for(let N of k)N.s=$+(N.s-K)*L.len/A.len,N.w.forEach(oe=>{oe.on=!1});w(),z.forEach(N=>{N.age=1,N.dead=2,N.o.visible=!1}),ue=!1}}o.uPer.value=.62*ne;let I=L.box,q=L.hf+Q+8.2*V+1;H=[Math.min(I[0]-q,n[0]-10),Math.min(I[1]-q,n[1]-12),Math.max(I[2]+q,n[2]+12),Math.max(I[3]+q,n[3]+8)];for(let A of k)A.o.scale.setScalar(V),A.u.uInv.value=1/V},be=P=>{let Z=L.N,M=P/L.ds%Z;M<0&&(M+=Z);let I=Math.floor(M)%Z,q=(I+1)%Z,A=M-Math.floor(M),K=L.TX[I]+(L.TX[q]-L.TX[I])*A,N=L.TY[I]+(L.TY[q]-L.TY[I])*A,oe=Math.hypot(K,N)||1;return[L.X[I]+(L.X[q]-L.X[I])*A,L.Y[I]+(L.Y[q]-L.Y[I])*A,K/oe,N/oe,L.K[I]+(L.K[q]-L.K[I])*A]},He=(P,Z,M)=>{let I=L.N,q=Math.round(M/L.ds),A=Math.ceil((ne+10)/L.ds),K=1e9;for(let N=-A;N<=A;N+=2){let oe=((q+N)%I+I)%I,me=L.X[oe]-P,S=L.Y[oe]-Z,v=me*me+S*S;v<K&&(K=v)}return Math.sqrt(K)},ie=P=>(P%L.len+L.len)%L.len,fe=(P,Z)=>{let M=be(P.s);return P.px=P.x,P.py=P.y,P.x=M[0]-M[3]*L.O*P.lat,P.y=M[1]+M[2]*L.O*P.lat,P.head=Math.atan2(M[3],M[2])+(P.dir<0?Math.PI:0)+P.slip+P.spin*P.spinS*Math.PI,P.o.position.set(P.x,P.y,.4),P.u.uCar.value.set(P.head,P.z,Z*3.1,1),M},Te=(P,Z,M,I,q,A,K)=>{let N=b%Pi;if(b>=Pi&&d[N]>T-Mu-il){P.on=!1,P.x=Z,P.y=M;return}let oe=.66*V,me=-q*oe,S=I*oe,v,J,Ae,ge,Re=P.st,Ue=P.d;P.on&&I*P.ux+q*P.uy>-.2?(v=P.lx,J=P.ly,Ae=P.rx,ge=P.ry):(v=P.x+me,J=P.y+S,Ae=P.x-me,ge=P.y-S,P.on||(Re=0,Ue=K));let le=Z+me,de=M+S,Fe=Z-me,Xe=M-S,U=N*8,ce=N*16;h[U]=v,h[U+1]=J,h[U+2]=Ae,h[U+3]=ge,h[U+4]=Fe,h[U+5]=Xe,h[U+6]=le,h[U+7]=de,f.set([1,T,Re,Ue,-1,T,Re,Ue,-1,T,A,K,1,T,A,K],ce),l.addUpdateRange(U,8),x.addUpdateRange(ce,16),l.needsUpdate=x.needsUpdate=!0,d[N]=T,b++,E.setDrawRange(0,Math.min(b,Pi)*6),P.lx=le,P.ly=de,P.rx=Fe,P.ry=Xe,P.x=Z,P.y=M,P.ux=I,P.uy=q,P.st=A,P.d=K,P.on=!0},we=(P,Z)=>{let M=Math.cos(P.head),I=Math.sin(P.head),q=-2.9*V,A=(Z?-1.72:1.72)*V;return[P.x+M*q-I*A,P.y+I*q+M*A]},Ee=P=>{let Z=P.on&&P.z<.5?P.mk:0,M=.12*ne;for(let I=0;I<2;I++){let q=P.w[I],A=we(P,I);if(Z<.03&&!q.on){q.x=A[0],q.y=A[1],q.st=0;continue}let K=A[0]-q.x,N=A[1]-q.y,oe=Math.hypot(K,N);oe<M||(Te(q,A[0],A[1],K/oe,N/oe,Z<.03?0:Z,He(A[0],A[1],P.s)),Z<.03&&(q.on=!1))}},Ye=P=>{let Z=z[O++%_u],M=we(P,O&1);Z.x=M[0]+(Math.random()-.5)*1.4*V,Z.y=M[1]+(Math.random()-.5)*1.4*V,Z.age=0,Z.life=.55+Math.random()*.45,Z.dead=0,Z.o.position.set(Z.x,Z.y,.3),Z.o.scale.setScalar(V),Z.cs=V,Z.o.visible=!0,Z.u.uPf.value.set(0,.8+Math.random()*.4)},vt=(P,Z,M)=>{let I=(Z-M)/.42;return P.on=I>0,I<=0?(P.z=18,!1):(P.z=I<1?18*(1-I)*(1-I):I<1.5?1.5*Math.sin(Math.PI*(I-1)/.5):0,I>=1)},Je=(P,Z)=>{let M=be(P.s-P.dir*.25*ne),I=be(P.s+P.dir*(.6*ne+Math.min(P.v,re*1.3)*.06)),q=Math.atan2(M[2]*I[3]-M[3]*I[2],M[2]*I[2]+M[3]*I[3]);q=Math.sign(q)*Math.max(0,Math.abs(q)-.25);let A=Math.max(-yu,Math.min(yu,q*.62))*Dt(P.v/(re*.55));P.slip+=(A-P.slip)*Math.min(1,Z*Math.max(20,P.v)/((Math.abs(A)>Math.abs(P.slip)?.42:2.1)*ne));let K=Math.max(-.3,Math.min(.2*Q,-P.slip*P.dir*L.O*ne*.1))+P.sq;P.lat+=(K-P.lat)*Math.min(1,Z*9);let N=Dt((Math.abs(P.slip)-.27)/.2);P.spin>0&&(N=1),P.burn>0&&(N=Math.max(N,Dt(P.burn*1.6)),P.burn=Math.max(0,P.burn-Z/.6)),X||(N*=1.75),P.mk+=(N-P.mk)*Math.min(1,Z*16)},W=!1,ue=!1,xe=[],We=!1,Ge=0,te=!1,X=!1,pe=0,ve=!1,ye=()=>{R.s=$,C.s=$;for(let P of k)P.v=0,P.dir=1,P.slip=0,P.spin=0,P.z=18,P.lat=0,P.sq=0,P.on=!1,P.react=0,P.puffT=0,P.mk=0,P.burn=0,P.u.uOp.value=0,P.w.forEach(Z=>{Z.on=!1,Z.st=0});z.forEach(P=>{P.age=1,P.dead=2,P.o.visible=!1}),w(),T=0,B=0,D=!1,m.uNow.value=0,o.uLaid.value=0,We=!1,Ge=0,te=X=ve=!1,pe=0,ue=!1,xe=[]};return he(.6),ye(),r(),{warm:[0,5.6,1/60],build:4.8,cool:.5,lead:.5,mode:"deflate",tail:0,pivot:[s],flat:[a,c,p,...z.map(P=>P.o),C.o,R.o],busy(){return!W},reach(){return H},dirty(){return ue&&!W&&!D?xe:null},peek(){return{cars:k.map(P=>[+P.x.toFixed(1),+P.y.toFixed(1),+P.v.toFixed(0),P.dir,+P.slip.toFixed(2),+P.spin.toFixed(2),+P.lat.toFixed(1)]),marks:b,cs:+V.toFixed(2),half:L.hf,len:+L.len.toFixed(0),box:L.box.map(P=>+P.toFixed(1)),laid:X,started:ve}},path(){return{x:Array.from(L.X),y:Array.from(L.Y),k:Array.from(L.K),ds:L.ds,left:L.left,O:L.O}},reset(){ye(),r()},update(P,Z){W=!!P.still,he(P.s);let M=P.m,I=P.T,q=P.ptr,A=1-Wt(P.wd),K=P.infl*(1-P.ink)*A,N=L.len;if(a.userData.u.uOp.value=.26*P.infl*(1-P.ink*.6),o.uOp.value=A,m.uOp.value=A,W){o.uLaid.value=1.05,b&&w();for(let v of k)v.z=0,v.on=!0,v.slip=0,v.spin=0,v.dir=1,v.v=0,v.lat=0;R.s=$+N*.36,C.s=R.s-1.7*ne;for(let v of k)fe(v,0),v.u.uCar.value.z=.25,v.u.uOp.value=A;z.forEach(v=>{v.o.visible=!1}),ue=!1;return}T+=Z;{let v=Math.floor(T/il);D=v!==B,B=v,m.uNow.value=v*il}vt(R,M,z0)&&!te&&M>=V0&&(te=!0,R.burn=1),te&&!X&&(R.v+=(N/W0*1.06-R.v)*Math.min(1,Z*5),R.s+=R.v*Z,o.uLaid.value=Math.min(1.05,(R.s-$+.12*ne)/N),R.s-$>=N&&(X=!0,pe=M,C.s=R.s-1.9*ne));let me=!1;if(X){o.uLaid.value=1.05;let v=vt(C,M,pe+.04);ve||(R.v+=(re*1.1-R.v)*Math.min(1,Z*3),R.s+=R.v*Z,v&&(ve=me=!0,C.v=re*.4,C.burn=.8))}Ge=Math.max(0,Ge-Z),ve&&q.on&&!We&&Ge<=0&&R.spin<=0&&(R.dir=-R.dir,R.spin=1,R.spinS=Math.random()<.5?1:-1,R.v*=.35,Ge=1.4,C.react=0),We=q.on;let S=v=>q.on?Dt(1.25-Math.hypot(q.x-v.x,q.y-v.y)/(2.4*ne)):0;if(ve&&!me){let v=Math.abs(be(R.s)[4]),J=i.even?0:1,Ae=re*(1+J*(.14*Math.sin(I*.9)+.08*Math.sin(I*2.3+1)))*(1+.6*S(R))*(1-Math.min(.2,v*2));R.v+=(Ae-R.v)*Math.min(1,Z*(R.spin>0?2.2:3.2)),R.s+=R.dir*R.v*Z;let ge=ie((R.s-C.s)*R.dir);if(C.dir!==R.dir)C.react+=Z,C.v+=(re*.4-C.v)*Math.min(1,Z*4),C.burn=Math.max(C.burn,.5),C.spin<=0&&C.react>.3&&(ge<N/2||C.react>1.6)&&(C.dir=R.dir,C.spin=1,C.spinS=-R.spinS,C.v*=.3);else{let le=ne*(1.8+J*(.46*Math.sin(I*.63)+.18*Math.sin(I*1.7))),de=ge>N/2?ge-N:ge,Fe=Math.max(re*.3,Math.min(re*2.3,R.v+(de-le)*1.5))*(1+.2*S(C));C.v+=(Fe-C.v)*Math.min(1,Z*2.6)}C.s+=C.dir*C.v*Z;let Re=ie(R.s-C.s),Ue=C.dir!==R.dir?Dt(1.8-Math.min(Re,N-Re)/ne):0;R.sq+=(Ue*.74*Q-R.sq)*Math.min(1,Z*12),C.sq+=(-Ue*1.1-C.sq)*Math.min(1,Z*12)}xe=[];for(let v of k)if(v.spin>0&&(v.spin=Math.max(0,v.spin-Z/.55)),v.on&&v.z<.5&&(te||ve)&&Je(v,Z),fe(v,I),v.u.uOp.value=v.on?K:0,Ee(v),v.on&&v.z<.5&&v.mk>.25&&(v.puffT-=Z,v.puffT<=0&&(Ye(v),v.puffT=.04)),v.on){let J=8.2*V;xe.push([Math.min(v.x,v.px)-J,Math.min(v.y,v.py)-J,Math.max(v.x,v.px)+J,Math.max(v.y,v.py)+J])}for(let v of z)v.dead>1||(v.age<1?(v.age=Math.min(1,v.age+Z/v.life),v.u.uPf.value.x=v.age,v.u.uOp.value=K):(v.dead++,v.o.visible=!1),xe.push([v.x-5.2*v.cs,v.y-5.2*v.cs,v.x+5.2*v.cs,v.y+5.2*v.cs]));ue=ve&&P.t>5.4&&!P.exiting&&!P.tailing}}}var wu={kind:"chase",make:Z0};var sl=6.4,$0=`
#define CL 8.5
#define TU 3.1
#define ST 1.35
// the lattices are turned out of the letter's own axes, so no rows or columns show from the front
const mat3 RT=mat3(.8776,.4794,0., -.4416,.8083,.3894, .1867,-.3417,.9211);
// nearest point of a jittered grid: xyz = offset from it (in cells), w = a random number for that point;
// cEdge = how far inside its cell we are (0 on the border with the next one)
float cEdge;
vec4 cell3(vec3 x, out vec3 cid){
  vec3 b=floor(x-.5); float dm=9., d2=9.; vec3 br=vec3(0.); cid=b;
  for(int k=0;k<8;k++){
    vec3 id=b+vec3(float(k&1),float((k>>1)&1),float((k>>2)&1));
    vec3 r=x-(id+.5+(h33(id)-.5)*.66);
    float d=dot(r,r); if(d<dm){ d2=dm; dm=d; br=r; cid=id; } else if(d<d2) d2=d;
  }
  cEdge=sqrt(d2)-sqrt(dm);
  return vec4(br,h31(cid+.37));
}
`,ev=`
uniform float uLen,uInfl,uT; uniform vec3 uPtr;
varying vec3 vP0; varying vec3 vN0; varying vec3 vNv; varying vec3 vVv; varying float vH;
#define HH ${6.2.toFixed(2)}
`+jt+`
void main(){
  float h=float(gl_InstanceID)/(SHELLS-1.);
  vec3 p=position, n=normal; vP0=p; vN0=n; vH=h;
  vec3 ni=normalize(vec3(n.xy*max(uInfl,.02),n.z+1e-4));
  p.z=(p.z+HH)*uInfl;
  float len=uLen*mix(.34,1.,smoothstep(-.5,.6,n.z));            // it grows on top; the sides only get a short fringe
  vec2 dp=vP0.xy-uPtr.xy; float gs=exp(-dot(dp,dp)/(13.*13.))*uPtr.z;
  vec2 lat=normalize(dp+1e-3)*gs*1.1;                             // a finger parts it and presses it down
  lat+=(vec2(vn3(vec3(vP0.xy*.045,uT*.7)),vn3(vec3(vP0.xy*.045+9.,uT*.7)))-.5)*.09;
  p+=(ni*h*(1.-.58*gs)+vec3(lat,0.)*h*h)*len*uInfl;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vNv=normalMatrix*ni; vVv=-mv.xyz;
  gl_Position=projectionMatrix*mv;
}`,tv=`
uniform float uInk,uT,uFront,uWither; uniform vec2 uSeed; uniform vec3 uPtr; uniform samplerCube tEnv; uniform mat3 normalMatrix;
#if NFL>0
uniform vec4 uFl[NFL];
#endif
varying vec3 vP0; varying vec3 vN0; varying vec3 vNv; varying vec3 vVv; varying float vH;
`+jt+$0+`
// height of the full-grown moss over a point of the letter (0..1 of the shell range), and what the cushion there is doing
float cushion(vec3 p, out float grow, out float rnd, out vec3 off, out float dome, out float crease){
  vec3 id; vec4 c=cell3(RT*p/CL,id); crease=smoothstep(0.,.24,cEdge);
  off=c.xyz*RT;                                                   // back in the word's own axes
  dome=sqrt(max(0.,1.-dot(off,off)/.58));
  rnd=c.w;
  grow=smoothstep(0.,1.,(uFront-distance(p.xy-off.xy*CL,uSeed)-(rnd-.5)*20.)/60.);   // a cushion swells as one, when the green reaches it
  return mix(.30,mix(.62,1.,rnd),dome)*mix(.60,1.,crease);         // cushions meet in creases
}
void main(){
  float grow,rnd,dome,crease; vec3 coff;
  float Hf=cushion(vP0,grow,rnd,coff,dome,crease);
  float g=(grow+sin(grow*3.1416)*.14)*(1.-uWither);
  if(vH>.001&&vH>=Hf*g) discard;                                  // this layer is above the cushion here: nothing more to work out
  vec3 tid; vec4 tf=cell3(RT*vP0.yzx/TU+7.,tid);                  // the small tufts a cushion is made of
  vec3 toff=(tf.xyz*RT).zxy; float td=sqrt(max(0.,1.-dot(toff,toff)/.5));
  Hf*=.76+.24*td;
  float Htop=Hf*g;
  vec3 sid; vec4 s=cell3(vP0*RT/ST+5.,sid);                       // one shoot
  float ds=length(s.xyz), rs=s.w, top=Htop*mix(.68,1.,rs), q=0., a=1.;
  if(vH>.001){
    if(top<=vH) discard;
    q=vH/top;
    float rad=mix(.74,.24,q*q);
    float px=min(length(fwidth(vP0))/ST*.7,.45);
    a=smoothstep(rad+px,rad-px,ds);
    #ifdef NOA2C
      if(a<.5) discard; a=1.;
    #else
      if(a<.04) discard;
    #endif
  }
  vec3 Nb=normalize(vNv), V=normalize(vVv), N0=normalize(vN0);
  const vec3 L=vec3(-.39,.69,.61);
  vec3 tilt=coff*1.5+toff*.8; tilt-=N0*dot(tilt,N0);
  vec3 N=normalize(normalMatrix*normalize(N0+tilt*smoothstep(0.,.4,g)));          // cushions and tufts are small domes
  float lit=smoothstep(-.3,.85,dot(N,L));
  float up=vH/max(Htop,1e-3);
  float pat=vn2(vP0.xy*.045+11.)*.6+vn2(vP0.xy*.11+3.)*.4;
  vec3 cDeep=vec3(.006,.019,.004);
  vec3 cMid=mix(vec3(.022,.090,.010),vec3(.080,.120,.012),smoothstep(.40,.72,pat));
  vec3 cTip=mix(vec3(.12,.30,.028),vec3(.40,.49,.055),smoothstep(.25,.85,rnd*.55+pat*.6));
  float own=crease*smoothstep(.1,.7,dome);                                        // a cushion's own colour fades out towards its edge
  cMid=mix(cMid,vec3(.014,.080,.016),smoothstep(.30,.08,rnd)*own*.7); cTip=mix(cTip,vec3(.09,.29,.045),smoothstep(.30,.08,rnd)*own*.7);   // some are a darker, cooler green
  cTip=mix(cTip,vec3(.50,.46,.07),smoothstep(.84,.98,rnd)*own);                                                      // and a few have gone golden
  vec3 col=mix(cDeep,cMid,smoothstep(0.,.5,q));
  col=mix(col,cTip,smoothstep(.35,1.,q)*smoothstep(.2,.8,up)*(.5+.5*td));
  col*=mix(.86,1.14,rs)*(1.+.22*(1.-smoothstep(0.,.5,ds))*q);
  col=mix(col,vec3(.13,.08,.022),step(.96,h31(sid+3.1))*.8);                      // a dead shoot here and there
  col=mix(col*vec3(.70,.92,1.04)*.38,col*1.36,lit);                               // cool in its own shade, warm where the light lands
  col*=mix(.30,1.,smoothstep(0.,.8,up))*mix(.50,1.,smoothstep(0.,.7,dome))*mix(.80,1.,td)*mix(.66,1.,crease);
  { vec2 dq=vP0.xy-uPtr.xy; col*=1.-.38*exp(-dot(dq,dq)/(9.*9.))*uPtr.z; }                 // pressed flat under the finger   // dark in the depths and in the hollows
  #ifdef SHADOW
  { float g2,r2,d2,c2; vec3 t2; float Hn=cushion(vP0+vec3(-1.8,2.7,0.),g2,r2,t2,d2,c2)*g2*(1.-uWither);
    col*=1.-.62*smoothstep(0.,.25,Hn-vH-.24)*step(.001,vH); }                     // the cushion towards the light throws a shadow
  #endif
  col+=cTip*pow(1.-clamp(dot(N,V),0.,1.),2.2)*.16*q;
  { vec3 nr=normalize(N+(h33(sid)-.5)*1.1); col+=vec3(.9,1.,.8)*pow(max(dot(reflect(-L,nr),V),0.),48.)*.5*smoothstep(.6,1.,q)*smoothstep(.4,.9,up)*lit; }   // wet tips catch the light
  #if NFL>0
  for(int i=0;i<NFL;i++){ vec2 d=vP0.xy-uFl[i].xy; col*=1.-uFl[i].w*smoothstep(uFl[i].z,uFl[i].z*.2,dot(d,d)); }
  #endif
  col=mix(col,vec3(.085,.06,.02)*(.5+lit),uWither*.75*step(.001,vH));
  if(vH<=.001){                                                                   // the letter under it: ink, then a green film
    float x=uFront+16.-distance(vP0.xy,uSeed)-(fbm2(vP0.xy*.10+3.)-.5)*26.;
    float film=smoothstep(0.,7.,x)*(1.-smoothstep(.72,1.,uWither));
    float ndb=max(dot(Nb,L),0.), fr=.04+.96*pow(1.-clamp(dot(Nb,V),0.,1.),5.);
    vec3 inkc=vec3(.011)*(.35+.9*ndb)+textureLod(tEnv,reflect(-V,Nb),3.).rgb*fr*.8;
    vec3 fc=vec3(.014,.045,.008)*(.5+1.1*vn2(vP0.xy*1.4))*(.45+.9*ndb);
    fc+=vec3(.05,.13,.015)*smoothstep(0.,3.,x)*smoothstep(11.,3.,x)*(.4+.6*ndb);
    fc=mix(fc,cDeep*(.6+.6*lit),smoothstep(.05,.45,g));
    col=mix(inkc,fc,film);
  }
  gl_FragColor=vec4(col,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${Vn.toFixed(5)}),uInk);
  #ifndef NOA2C
  // coverage is taken from alpha, and alpha is written too: on the fringe, which stands over the bare page,
  // the square root of it makes both come out right (no pale halo round the word)
  float fr=smoothstep(.8,.35,N0.z), sa=mix(a,sqrt(a),fr); gl_FragColor=vec4(gl_FragColor.rgb*mix(1.,sa,fr),sa);
  #endif
}`,nv=`
attribute vec3 aB; attribute vec3 aN; attribute vec4 aA; attribute vec2 aL; attribute float aBorn;
uniform float uInfl,uM,uWither;
varying vec2 vUv; varying float vKind; varying vec4 vA; varying float vOpen;
#define HH ${6.2.toFixed(2)}
void main(){
  float type=aA.x, size=aA.y, len=aA.z, age=uM-aBorn;
  float rise=smoothstep(0.,.6,age)*(1.-uWither);
  float open=smoothstep(.35,1.3,age); open=(open+sin(open*3.1416)*.2)*(1.-smoothstep(0.,.55,uWither));     // it springs open, a little too far, and settles
  vec3 n=normalize(vec3(aN.xy*max(uInfl,.02),aN.z+1e-4));
  vec3 b=vec3(aB.xy,(aB.z+HH)*uInfl);
  vec2 own=type<3.5?vec2(0.):vec2(cos(aA.w*40.),sin(aA.w*40.))*(.25+.5*fract(aA.w*7.));       // spore stalks lean every which way
  vec3 dir=normalize(mix(n,vec3(0.,0.,1.),type<3.5?.62:.4)+vec3(aL+own,0.)+vec3(0.,type<3.5?.42:0.,0.));    // flowers reach up the page, towards the light
  vec3 tip=b+dir*len*rise*uInfl;
  vKind=position.z; vA=aA; vOpen=open; vUv=position.xy;
  float sc=length(modelViewMatrix[0].xyz);
  vec4 bv=modelViewMatrix*vec4(b,1.), tv=modelViewMatrix*vec4(tip,1.), mv;
  vec2 d=tv.xy-bv.xy; float dl=length(d); vec2 along=dl>1e-4?d/dl:vec2(0.,1.), side=vec2(-along.y,along.x);
  if(position.z<.5){
    if(type<3.5){                                   // a flower head, square to its stalk
      vec3 ax=normalize(cross(vec3(0.,1.,0.),dir)), ay=cross(dir,ax);
      mv=modelViewMatrix*vec4(tip+(ax*position.x+ay*position.y)*size*mix(.24,1.,open)*step(.02,rise),1.);
    } else {                                        // a spore capsule, always seen from the side
      mv=tv; mv.xy+=(side*position.x*.5+along*(position.y+.7))*size*sc*smoothstep(.2,.7,age)*step(.02,rise);
    }
  } else {                                          // the stalk: a ribbon turned to the eye
    mv=mix(bv,tv,position.y);
    mv.xy+=side*position.x*(type<3.5?.46:.27)*mix(1.,.7,position.y)*sc;
  }
  gl_Position=projectionMatrix*mv;
}`,iv=`
uniform float uInk;
varying vec2 vUv; varying float vKind; varying vec4 vA; varying float vOpen;
void main(){
  float type=vA.x, rnd=vA.w, a; vec3 col;
  if(vKind>.5){
    a=1.-smoothstep(.45,1.,abs(vUv.x));
    col=type<3.5?mix(vec3(.03,.10,.012),vec3(.11,.24,.03),vUv.y):mix(vec3(.15,.045,.018),vec3(.38,.14,.03),vUv.y);
  } else if(type>3.5){
    float r=length(vUv); a=1.-smoothstep(.7,1.,r);
    col=mix(vec3(.42,.22,.04),vec3(.20,.07,.02),smoothstep(-.4,.7,vUv.y));
    col=mix(col,vec3(.22,.30,.04),step(rnd,.3));
    col*=.8+.6*smoothstep(.2,-.7,vUv.x-vUv.y*.4);
  } else {
    // a flower seen from above: 0 daisy, 1 pink, 2 yellow, 3 blue. It unwinds as it opens.
    float o=min(vOpen,1.), r=length(vUv), px=fwidth(r)*1.2;
    float an=atan(vUv.y,vUv.x)+rnd*6.2832+(1.-o)*1.5;
    float np=type<.5?13.:(type<1.5?8.:5.), k=an*np/6.2832, f=abs(fract(k)-.5)*2.;      // f: 0 along a petal, 1 between two
    float len=mix(.30,.97,o);
    float lobe=type<.5?1.-.50*pow(f,2.2):(type<1.5?1.-.42*f*f:1.-.30*pow(f,2.6));
    float pet=smoothstep(len*lobe+px,len*lobe-px,r);
    // a second ring of petals under the first, half a petal round
    float f2=abs(fract(k+.5)-.5)*2., lobe2=(type<.5?1.-.50*pow(f2,2.2):1.-.42*f2*f2)*.9;
    float pet2=type<1.5?smoothstep(len*lobe2+px,len*lobe2-px,r):0.;
    vec3 pc=type<.5?vec3(.93,.93,.90):(type<1.5?mix(vec3(.96,.74,.82),vec3(.86,.25,.50),smoothstep(.25,.95,r)):(type<2.5?vec3(.96,.74,.05):mix(vec3(.80,.84,.98),vec3(.33,.42,.93),smoothstep(.2,.62,r))));
    float rib=smoothstep(.0,.5,f);                                                    // each petal is lighter along its middle
    pc*=(1.-.20*rib)*(.80+.20*smoothstep(.15,.8,r));
    pc=mix(pc*.70,pc,pet);                                                            // the ring underneath lies in shadow
    pc=mix(vec3(.10,.22,.03),pc,smoothstep(.05,.5,o));                                // still a green bud
    float cr=type<.5?.30:(type<1.5?.24:(type<2.5?.20:.17)), cen=smoothstep(cr+px,cr-px,r);
    vec3 cc=(type<2.5?vec3(.93,.60,.03):vec3(.98,.84,.20))*(.70+.55*smoothstep(cr,-cr,dot(vUv,vec2(.7,-.7))));
    cc*=1.-.35*smoothstep(cr*.55,cr,r);                                               // the eye is a small dome
    float ring=type>2.5?smoothstep(cr+.14+px,cr+.14-px,r)*(1.-cen):0.;                 // the blue ones have a white star round the eye
    col=mix(pc,vec3(.97),ring*.85); col=mix(col,cc,cen*smoothstep(.1,.5,o)); a=max(max(pet,pet2),cen);
    col*=.88+.16*dot(vUv,vec2(-.7,.7));
  }
  a*=1.-uInk; if(a<.01) discard;
  gl_FragColor=vec4(col,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,hr=1.5,sv=`
attribute vec4 aC,aK,aB,aT,aWr,aTp,aMd,aU; attribute float aH;
varying vec2 vP; varying vec4 vK,vB,vT,vWr,vTp,vMd,vU; varying float vA,vH;
void main(){
  vH=aH; vP=position.xy*${hr.toFixed(2)}; vK=aK; vB=aB; vT=aT; vWr=aWr; vTp=aTp; vMd=aMd; vU=aU; vA=aC.w;
  gl_Position=aC.w<.004?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(aC.xy+vP*aC.z,0.,1.);
}`,rv=`
varying vec2 vP; varying vec4 vK,vB,vT,vWr,vTp,vMd,vU; varying float vA,vH;
// distance to a triangle given in any winding; one that has gone edge-on counts as empty
float tri(vec2 p,vec2 a,vec2 b,vec2 c){
  vec2 e0=b-a,e1=c-b,e2=a-c,v0=p-a,v1=p-b,v2=p-c;
  vec2 q0=v0-e0*clamp(dot(v0,e0)/max(dot(e0,e0),1e-6),0.,1.);
  vec2 q1=v1-e1*clamp(dot(v1,e1)/max(dot(e1,e1),1e-6),0.,1.);
  vec2 q2=v2-e2*clamp(dot(v2,e2)/max(dot(e2,e2),1e-6),0.,1.);
  float ar=e0.x*e2.y-e0.y*e2.x, s=sign(ar);
  vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));
  return abs(ar)<2e-4?sqrt(d.x):-sqrt(d.x)*sign(d.y);
}
float cap(vec2 p,vec2 a,vec2 b,float ra,float rb){ vec2 ab=b-a; float h=clamp(dot(p-a,ab)/max(dot(ab,ab),1e-6),0.,1.); return length(p-a-ab*h)-mix(ra,rb,h); }
vec3 gC; float gA;
void put(float sd,vec3 c,float aa){ float k=smoothstep(aa,-aa,sd); gC=mix(gC,c,k); gA=max(gA,k); }
vec3 cDark,cMid,cPale,cUnder,cCap;      // its plumage: the hand of the wing and the tail, the back, the belly, the wing from below, the crown
void plumage(){
  if(vH<.5){ cDark=vec3(.035,.125,.56); cMid=vec3(.075,.33,1.); cPale=vec3(1.,.93,.62); cUnder=vec3(.60,.76,1.); cCap=vec3(.05,.23,.86); }                 // a blue one with a pale yellow belly
  else if(vH<1.5){ cDark=vec3(.27,.23,.075); cMid=vec3(.96,.74,.07); cPale=vec3(1.,.90,.34); cUnder=vec3(1.,.88,.45); cCap=vec3(.93,.68,.05); }               // a yellow one with dark wing tips
  else { cDark=vec3(.30,.045,.115); cMid=vec3(.88,.12,.27); cPale=vec3(1.,.80,.80); cUnder=vec3(1.,.66,.70); cCap=vec3(.80,.07,.20); }                        // a rosy one
}
// one wing: the inner panel and the hand. Its upper side has the colour of the back and a darker hand, its underside is pale
void wing(vec2 Rf,vec2 Rb,vec2 Wr,vec2 Tp,vec2 Md,float top,float aa){
  float l=length(vP-Rf);
  vec3 c=mix(mix(cUnder,mix(cUnder,cDark,.6),smoothstep(.5,1.05,l)),mix(cMid,cDark,smoothstep(.42,.98,l)),top);
  put(min(tri(vP,Rf,Wr,Md),tri(vP,Rf,Md,Rb))-.035,c,aa); put(tri(vP,Wr,Tp,Md)-.035,c*.93,aa);
}
void main(){
  if(vK.x<.5){ float r=length(vP*vec2(.85,1.25)); gl_FragColor=vec4(0.,0.,0.,vA*exp(-r*r*2.4)); return; }       // its shadow
  float aa=max(fwidth(vP.x),fwidth(vP.y))*.75+.002; plumage();
  vec2 A=vB.xy,B=vB.zw,Rf=mix(A,B,.74),Rb=mix(A,B,.22),up=vU.xy,bk=vU.zw;
  gC=vec3(0.); gA=0.;
  if(vK.w<.5) wing(Rf,Rb,vWr.xy,vTp.xy,vMd.xy,vK.y,aa); else wing(Rf,Rb,vWr.zw,vTp.zw,vMd.zw,vK.z,aa);          // the far wing first
  put(tri(vP,mix(A,B,.20),vT.xy,vT.zw)-.03,cDark,aa);                                                                // tail
  { vec2 C=mix(A,B,.56); float sd=min(cap(vP,A,C,.10,.265),cap(vP,C,B,.265,.185));
    put(sd,mix(cMid,cPale,smoothstep(.04,-.13,dot(vP-mix(A,B,.5),up))),aa); }                                   // body: dark above, pale below
  { put(length(vP-B)-.195,mix(cCap,cPale,.85*smoothstep(0.,-.10,dot(vP-B,up))),aa);                             // head and beak
    vec2 pb=vec2(-bk.y,bk.x); put(tri(vP,B+bk*.15+pb*.065,B+bk*.15-pb*.065,B+bk*.42)-.012,vec3(.09,.09,.10),aa); }
  if(vK.w<.5) wing(Rf,Rb,vWr.zw,vTp.zw,vMd.zw,vK.z,aa); else wing(Rf,Rb,vWr.xy,vTp.xy,vMd.xy,vK.y,aa);          // the near wing last
  gl_FragColor=vec4(gC*gA*vA,gA*vA);
}`;function rl(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function av(i,e,t,n,s,r){let a=i.geo.attributes.position.array,o=i.geo.attributes.normal.array,c=i.geo.index.array,h=[],f=[],u=0;for(let b=0;b<c.length;b+=3){let T=c[b]*3,B=c[b+1]*3,D=c[b+2]*3;if(o[T+2]+o[B+2]+o[D+2]<-.45)continue;let w=a[B]-a[T],g=a[B+1]-a[T+1],_=a[B+2]-a[T+2],R=a[D]-a[T],C=a[D+1]-a[T+1],k=a[D+2]-a[T+2];u+=.5*Math.hypot(g*k-_*C,_*R-w*k,w*C-g*R),h.push(b),f.push(u)}let d=()=>{let b=e()*u,T=0,B=f.length-1;for(;T<B;){let V=T+B>>1;f[V]<b?T=V+1:B=V}let D=h[T],w=c[D]*3,g=c[D+1]*3,_=c[D+2]*3,R=e(),C=e();R+C>1&&(R=1-R,C=1-C);let k=1-R-C,z=V=>a[w+V]*k+a[g+V]*R+a[_+V]*C,O=V=>o[w+V]*k+o[g+V]*R+o[_+V]*C,L=Math.hypot(O(0),O(1),O(2))||1;return{x:z(0),y:z(1),z:z(2),nx:O(0)/L,ny:O(1)/L,nz:O(2)/L}},l=(b,T,B)=>T.every(D=>(D.x-b.x)**2+(D.y-b.y)**2>B*B),x=b=>.5+.5*Math.sin(b.x*.047+1.3)*Math.cos(b.y*.071+.6),E=[],m=[],p=[];for(let b=0;b<9e3&&E.length<t;b++){let T=d();T.nz>.62&&e()<x(T)*.6+.4&&l(T,E,r)&&E.push(T)}for(let b=0;b<9e3&&m.length<n;b++){let T=d();T.nz>.62&&l(T,E,r*.8)&&l(T,m,r*.8)&&m.push(T)}for(let b=0;b<6e3&&p.length<s;b++){let T=d();T.nz>.5&&e()<(1-x(T))**2+.06&&l(T,p,2.2)&&l(T,E,5.5)&&l(T,m,4)&&p.push(T)}return{F:E,X:m,S:p}}function ov(i,e,t){let n=e.head.ink,s=i.phone,r=s?14:22,a=rl(20261223),o=s?1.45:1,{F:c,X:h,S:f}=av(e,a,s?10:18,s?6:12,s?30:52,13*o),u=c.length,d=u+h.length,l=d+f.length,x=[...c,...h].map(()=>new ct(0,0,1,0)),E={uInfl:t.uInfl,uInk:t.uInk,uT:{value:0},uLen:{value:sl},uSeed:{value:new st},uFront:{value:0},uWither:{value:0},uPtr:{value:new ae},tEnv:{value:i.cube},uFl:{value:x}},m=new pn;m.index=e.geo.index,m.setAttribute("position",e.geo.attributes.position),m.setAttribute("normal",e.geo.attributes.normal),m.instanceCount=r;let p={SHELLS:r.toFixed(1),NFL:d};i.msaa||(p.NOA2C=1),s||(p.SHADOW=1);let b=It(m,new Tt({uniforms:E,defines:p,vertexShader:ev,fragmentShader:tv,side:Dn,alphaToCoverage:!!i.msaa,blending:Gn,blendSrc:gn,blendDst:js,blendSrcAlpha:gn,blendDstAlpha:gn})),T=new Float32Array(l*3),B=new Float32Array(l*3),D=new Float32Array(l*4),w=new Float32Array(l*2),g=new Float32Array(l),_=new Float32Array(l*2),R=new Float32Array(l);[...c,...h,...f].forEach((j,Ne)=>{if(T.set([j.x,j.y,j.z],Ne*3),B.set([j.nx,j.ny,j.nz],Ne*3),Ne<d){let ke=a(),Qe=ke<.36?0:ke<.62?1:ke<.82?2:3,Ce=(Qe===0?6.1+a()*1.9:Qe===1?5.5+a()*1.5:Qe===2?4.5+a()*1.2:3.9+a()*1)*(Ne<u?1:.86);D.set([Qe,Ce*o,8.5+a()*3.5,a()],Ne*4)}else D.set([4,.95+a()*.45,sl*.8+1.4+a()*2.6,a()],Ne*4);R[Ne]=a()});let C=new pn;C.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,0,1,1,0,1,1,1,1,-1,1,1]),3)),C.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),C.setAttribute("aB",new zt(T,3)),C.setAttribute("aN",new zt(B,3)),C.setAttribute("aA",new zt(D,4));let k=new zt(w,2);k.setUsage(di),C.setAttribute("aL",k);let z=new zt(g,1);C.setAttribute("aBorn",z),C.instanceCount=l;let O={uInfl:t.uInfl,uInk:t.uInk,uM:{value:0},uWither:{value:0}},L=It(C,new Tt({uniforms:O,vertexShader:nv,fragmentShader:iv,transparent:!0,depthWrite:!1,side:cn}),5),V=Ii(e,7.5,3,-5.2),ne=1.9,Q=.15,re=1.25+Q*u+2.2,$=2.6,H=!1,he=300,be=0,He=0,ie=0,fe=1,Te=0,we=!1,Ee=i.ready&&s&&!i.shoot,Ye=!i.ready;function vt(j){H=!0;let Ne=j.ptr.on,ke=Ne?Math.min(n[2],Math.max(n[0],j.ptr.x)):n[0]+8,Qe=Ne?Math.min(n[3],Math.max(n[1],j.ptr.y)):n[1]+8;E.uSeed.value.set(ke,Qe),he=Math.max(Math.hypot(ke-n[0],Qe-n[1]),Math.hypot(ke-n[2],Qe-n[1]),Math.hypot(ke-n[0],Qe-n[3]),Math.hypot(ke-n[2],Qe-n[3]))+95;let Ce=Ze=>ne*(.18+.62*Math.hypot(T[Ze*3]-ke,T[Ze*3+1]-Qe)/he),rt=[...Array(d).keys()].sort((Ze,it)=>Ce(Ze)-Ce(it)),dt=0;rt.forEach((Ze,it)=>{g[Ze]=Ze<u?1.25+Q*dt+++R[Ze]*.08:1e9});for(let Ze=d;Ze<l;Ze++)g[Ze]=Ce(Ze)+.45+R[Ze]*.6;z.needsUpdate=!0}let Je=s?2:3,W=s?14:9.8,ue=Je*2,xe=rl(20261225),We=s?44:70,Ge=s?96:152,te=s?64:94,X=22,pe=hr*W*1.1+1.5,ve=hr*W*.8*1.23+1.5,ye=38*.33*.5,P=38*.33*.85,Z=0,M=0,I=0,q=0,A=[{dir:1,sp:74,eight:0,ph:0,t0:Math.PI/2-1.25,of:[0,0,1,1]},{dir:-1,sp:60,eight:0,ph:2.1,t0:-Math.PI/2+1.1,of:[-.27,.14,.6,.7]},{dir:1,sp:68,eight:1,ph:4,t0:-.55,of:[.04,.06,1,0]}];function K(j,Ne,ke,Qe){if(Math.abs(j-Z)+Math.abs(Ne-M)+Math.abs(ke-I)+Math.abs(Qe-q)<.01)return;Z=j,M=Math.max(j+60,Ne),I=ke,q=Math.max(ke+40,Qe);let Ce=(Z+M)/2,rt=(I+q)/2,dt=(M-Z)/2,Ze=(q-I)/2,it=Math.max(20,(dt-9)/1.07),F=Math.max(12,(Ze-3)/1.07);for(let at of A){let wt=at.of;at.lap=null,at.cx=Ce+wt[0]*dt,at.cy=rt+wt[1]*Ze,at.rx=at.eight?(dt-10)/1.07:it*wt[2],at.ry=at.eight?Math.min(n[3]*.46+6,Ze-6):F*wt[3]}}let N=n[0]-We+pe,oe=n[2]+Ge-Math.max(pe,ye+ve),me=-X+Math.max(pe,P+ve),S=n[3]+te-pe;K(N,oe,me,S);let v=9,J=2*Math.PI/v,Ae=(j,Ne,ke)=>{let Qe=1+(i.even?.045*Math.sin(ke*J+j.ph*3):.07*Math.sin(ke*.21+j.ph*3));return[j.cx+j.rx*Qe*Math.cos(Ne)+(j.eight?0:9*Math.sin(2*Ne+j.ph)),j.cy+(j.eight?j.ry*Math.sin(2*Ne):j.ry*Qe*Math.sin(Ne))+3*Math.sin(ke*(i.even?J:.37)+j.ph),j.eight?24+12*Math.cos(Ne):24-14*Math.sin(Ne)]},ge=(j,Ne)=>{if(!j.lap){let it=Math.min(3,j.rx/j.ry/(j.eight?2:1)),F=Pt=>Ae(j,Pt,-j.ph/J),at=[0],wt=F(0);for(let Pt=1;Pt<=200;Pt++){let ot=F(Pt/200*2*Math.PI);at.push(at[Pt-1]+Math.hypot(ot[0]-wt[0],(ot[1]-wt[1])*it)),wt=ot}j.lap=at,j.n=Math.max(1,Math.round(v*j.sp/at[200]))}let ke=j.lap,Qe=ke.length-1,Ce=(Ne-Math.floor(Ne))*ke[Qe],rt=0,dt=Qe;for(;dt-rt>1;){let Ze=rt+dt>>1;ke[Ze]<=Ce?rt=Ze:dt=Ze}return(Math.floor(Ne)+(rt+(Ce-ke[rt])/(ke[dt]-ke[rt]))/Qe)*2*Math.PI},Re=(()=>{let j=e.geo.attributes.position.array,Ne=e.geo.attributes.normal.array,ke=[],Qe=[];for(let Ce=0;Ce<j.length;Ce+=3)Ne[Ce+1]>.9&&j[Ce+1]>n[3]-9&&ke.push([j[Ce],j[Ce+1]]);ke.sort((Ce,rt)=>Ce[0]-rt[0]);for(let Ce of ke){let rt=Qe[Qe.length-1];!rt||Ce[0]-rt[0]>26?Qe.push([Ce[0],Ce[1]]):Ce[1]>rt[1]&&(rt[1]=Ce[1])}return Qe.map(Ce=>[Ce[0],Ce[1]+2.2])})(),Ue=j=>({i:j,g:A[s&&j?2:j],tau:0,x:0,y:0,z:24,ox:0,oy:0,a:0,sc:1,mode:0,t:0,far:!1,psi:Math.PI,th:0,roll:0,rf:1,vx:0,vy:0,wp:0,amp:1,flapT:.6,glide:!1,fold:0,f0:1,side:0,ax:0,ay:0,flare:0,look:1,lookT:1,face:1,hop:-1,scare:0,next:0,dwell:3,p0:null,c1:null,pp:null,lb:null,D3:1.5}),le=[],de=!0,Fe=[],Xe=n[2]+36,U=0,ce=new pn;ce.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),ce.setIndex([0,1,2,0,2,3]);let _e={};for(let j of["aC","aK","aB","aT","aWr","aTp","aMd","aU"]){let Ne=new zt(new Float32Array(ue*4),4);Ne.setUsage(di),ce.setAttribute(j,Ne),_e[j]=Ne}ce.setAttribute("aH",new zt(new Float32Array([...Array(ue)].map((j,Ne)=>Ne%Je)),1)),ce.instanceCount=ue;let Ie=It(ce,new Tt({vertexShader:sv,fragmentShader:rv,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),12),Pe=(j,Ne,ke,Qe,Ce,rt)=>{let dt=_e[j].array;dt[Ne*4]=ke,dt[Ne*4+1]=Qe,dt[Ne*4+2]=Ce,dt[Ne*4+3]=rt},ze=(j,Ne,ke,Qe)=>{let Ce=1-Qe;return[Ce*Ce*j[0]+2*Ce*Qe*Ne[0]+Qe*Qe*ke[0],Ce*Ce*j[1]+2*Ce*Qe*Ne[1]+Qe*Qe*ke[1]]},lt=j=>{for(;j>Math.PI;)j-=2*Math.PI;for(;j<-Math.PI;)j+=2*Math.PI;return j},Me=[],xt=46,nt=(j,Ne)=>{if(Ne===j.row||!Ne.cur||Ne.ph!==1)return null;let ke=Ne.box();if(!ke)return null;let Qe=j.row,Ce=j.s;return[(ke[0]-Qe.gx)/Ce,(Qe.gy-ke[3])/Ce,(ke[2]-Qe.gx)/Ce,(Qe.gy-ke[1])/Ce]};function Ve(j,Ne){let ke=3/j.s+.5,Qe=-j.row.gx/j.s,Ce=(i.W-j.row.gx)/j.s,rt=j.row.gy/j.s;for(let dt of i.rows||[]){let Ze=dt===j.row?null:nt(j,dt);Ze&&Ze[1]>n[3]&&Ze[0]<n[2]+Ge&&Ze[2]>n[0]-We&&(rt=Math.min(rt,Math.max(n[3]+42,Ze[1])))}Ce>0&&K(Math.max(N,Math.min(n[0]-8,Qe+pe+ke)),Math.min(oe,Ce-Math.max(pe,ye+ve)-ke),me,Math.min(S,rt-pe-ke));for(let dt of i.rows||[]){if(dt===j.row)continue;let Ze=nt(j,dt),it=Me[dt.i],F=I;if(Ze){let at=Ze[3]+P+ve+ke,wt=Ze[0]-Math.max(pe,ye+ve)-ke,Pt=Ze[2]+pe+ke;at>I&&at<n[3]-10&&Pt>Z&&wt<M&&(F=at,it||(it=Me[dt.i]=[wt,Pt,I]),it[0]=wt,it[1]=Pt)}it&&(it[2]+=Math.max(-40*Ne,Math.min(40*Ne,F-it[2])))}}let At=j=>{let Ne=I;for(let ke of Me)if(ke&&ke[2]>I+.01){let Qe=j<ke[0]?(ke[0]-j)/xt:j>ke[1]?(j-ke[1])/xt:0;Qe<1&&(Ne=Math.max(Ne,I+(ke[2]-I)*(1-Qe*Qe*(3-2*Qe))))}return Ne},Ot=(j,Ne)=>{j=Math.min(M,Math.max(Z,j));let ke=At(j),Qe=Ne-ke;return[j,Math.min(q,ke+.5*(Qe+Math.sqrt(Qe*Qe+36)))]},nn=[];function dr(j,Ne,ke,Qe,Ce,rt){if(j.ax=j.ay=0,!Qe){j.side=0;return}let dt=Ne.dir*13/Math.max(ke,20),Ze=0,it=1e9;for(let Be=0;Be<14;Be++){let qe=nn[Be]=Ae(Ne,j.tau+(Be-4)*dt,U),tt=(qe[0]-Ce)**2+(qe[1]-rt)**2;qe[3]=tt,tt<it&&(it=tt,Ze=Be)}if(Ze<1||Ze>12||it>2116){j.side=0;return}let F=nn[Ze-1],at=nn[Ze],wt=nn[Ze+1],Pt=F[3]-2*at[3]+wt[3],ot=Pt>1e-6?Math.max(-.5,Math.min(.5,.5*(F[3]-wt[3])/Pt)):0,ft=(wt[0]-F[0])/2,y=(wt[1]-F[1])/2,G=Math.hypot(ft,y)||1;ft/=G,y/=G;let se=(4-Ze-ot)*G,Y=(at[1]+ot*y*G-rt)*ft-(at[0]+ot*ft*G-Ce)*y;if(Math.abs(se)>=52){j.side=0;return}let ee=(1-(se/52)**2)**2,Se=Y>=0?1:-1,Le=Be=>{let qe=Be*Math.max(38,Be*Y),tt=Ot(Ce-y*qe,rt+ft*qe);return Math.hypot(tt[0]-Ce,tt[1]-rt)};j.side?se<-22&&Le(j.side)<27&&Le(-j.side)>Le(j.side)+8&&(j.side=-j.side):j.side=Le(Se)>=27||Le(Se)>=Le(-Se)-4?Se:-Se;let De=j.side*Math.max(38,j.side*Y);j.ax=-y*(De-Y)*ee,j.ay=ft*(De-Y)*ee,ee>.08&&(j.scare=1.2)}let Ki=(j,Ne,ke,Qe,Ce)=>{let rt=Math.abs(j-ke)>3?Math.sign(j-ke):Ce;return Qe>Ne+6?[j+rt*28,Ne+5]:[j+rt*14,Ne+22]};function Co(j,Ne,ke){let Qe=3/j.s+.5;for(let Ce of i.rows||[]){let rt=nt(j,Ce);if(rt&&!(rt[0]<n[2]&&rt[2]>n[0]&&rt[1]<n[3]+10&&rt[3]>n[3]-10)&&rt[2]>M&&rt[1]<ke+pe+Qe&&rt[3]>Ne-P-ve-Qe)return!1}return!0}function fr(j,Ne){let ke=Math.cos(j.psi),Qe=Math.sin(j.psi),Ce=Math.cos(j.th),rt=Math.sin(j.th),dt=Math.cos(j.roll),Ze=Math.sin(j.roll),it=[Ce*ke,rt,Ce*Qe],F=[Qe,0,-ke],at=[-rt*ke,Ce,-rt*Qe],wt=[F[0]*dt+at[0]*Ze,F[1]*dt+at[1]*Ze,F[2]*dt+at[2]*Ze],Pt=[-F[0]*Ze+at[0]*dt,-F[1]*Ze+at[1]*dt,-F[2]*Ze+at[2]*dt],ot=(Oe,je,et)=>[it[0]*Oe+wt[0]*je+Pt[0]*et,it[1]*Oe+wt[1]*je+Pt[1]*et],ft=j.fold,y=.17+.12*(1-j.amp)+j.amp*Math.sin(j.wp),G=.42*j.amp*Math.cos(j.wp),se=Math.cos(y),Y=Math.sin(y),ee=Math.cos(y-G),Se=Math.sin(y-G),Le=(Oe,je)=>[Oe[0]+(je[0]-Oe[0])*ft,Oe[1]+(je[1]-Oe[1])*ft],De=Oe=>{let je=Le(ot(.24,Oe*.4*se,.4*Y),ot(.1,Oe*.11,.09)),et=Le(ot(-.18,Oe*(.4*se+.62*ee),.4*Y+.62*Se),ot(-.66,Oe*.05,0)),hn=Le(ot(-.32,Oe*(.44*se+.1*ee),.44*Y+.1*Se),ot(-.22,Oe*.11,-.07)),Rt=Oe*wt[0]*se+Pt[0]*Y,Wn=Oe*wt[1]*se+Pt[1]*Y;return{wr:je,tp:et,md:hn,top:Dt(.5+Oe*(it[0]*Wn-it[1]*Rt)*3+ft),near:Oe*wt[2]>0}},Be=De(1),qe=De(-1),tt=ot(-.4,0,0),bt=ot(.36,0,.05+.08*ft),$e=1+.9*j.flare,gt=ot(-.9,.14*$e,.035),Lt=ot(-.9,-.14*$e,-.075),St=Math.cos(.5*ft),Ct=Math.sin(.5*ft),Ut=ot(St,0,-Ct);Ut[0]*=j.look,Pe("aB",Ne,tt[0],tt[1],bt[0],bt[1]),Pe("aT",Ne,gt[0],gt[1],Lt[0],Lt[1]),Pe("aWr",Ne,Be.wr[0],Be.wr[1],qe.wr[0],qe.wr[1]),Pe("aTp",Ne,Be.tp[0],Be.tp[1],qe.tp[0],qe.tp[1]),Pe("aMd",Ne,Be.md[0],Be.md[1],qe.md[0],qe.md[1]),Pe("aU",Ne,Pt[0],Pt[1],Ut[0],Ut[1]),Pe("aK",Ne,1,Be.top,qe.top,Be.near?1:0)}function pr(j,Ne){let ke=j.m,Qe=j.ptr,Ce=Math.min(Ne,.05);if(Fe=[],Xe=n[2]+36,!(j.s>0))return;U+=Ce,Ve(j,Ce);let rt=i.pin&&j.s>0&&!j.row.blind,dt=rt?(i.px-j.row.gx)/j.s:0,Ze=rt?(j.row.gy-i.py)/j.s:0,it=le.some(F=>F.mode>=3);for(let F of le){let at=F.g,wt=F.x,Pt=F.y,ot=F.x,ft=F.y,y=F.z;if(F.mode===0&&i.even){F.fr=at.t0/(2*Math.PI)+F.i*.13,F.tau=ge(at,F.fr);let je=Ae(at,F.tau,U);F.x=ot=wt=je[0],F.y=ft=Pt=je[1],F.z=y=je[2],F.mode=2,F.a=1,F.sc=1,F.next=1/0}if(F.mode===0){if(ke<re-1.1+F.i*.8){Pe("aC",Je+F.i,0,0,1,0),Pe("aC",F.i,0,0,1,0);continue}F.tau=at.t0;let je=Ae(at,F.tau,U),et=(i.W-j.row.gx)/j.s;F.far=!(et>0)||!Co(j,je[1]-16,je[1]+26),F.p0=F.far?[je[0],je[1]]:[et+pe+2,je[1]+6+8*xe()],F.D3=F.far?1.8:Math.max(1.4,(F.p0[0]-je[0])/78),F.mode=1,F.t=0,F.x=ot=wt=F.p0[0],F.y=ft=Pt=F.p0[1],F.psi=Math.PI,F.vx=-60,F.vy=0,F.next=ke+5+5*xe()+F.i*9}let G=Math.min(3,at.rx/at.ry/(at.eight?2:1)),se=Ae(at,F.tau,U),Y=Ae(at,F.tau+.01,U),ee=Math.hypot(Y[0]-se[0],(Y[1]-se[1])*G)/.01,Se=1+.8*Dt(F.scare);F.scare=Math.max(0,F.scare-Ce),i.even?(ge(at,0),F.fr+=at.dir*at.n/v*Se*Ce,F.tau=ge(at,F.fr)):F.mode!==4&&(F.tau+=at.dir*at.sp*Se*(F.mode===3?.35:1)*Ce/Math.max(ee,20));let Le=Ae(at,F.tau,U);if(F.mode===2||F.mode===5){dr(F,at,ee,rt,dt,Ze);let je=Math.min(1,Ce*7);F.ox+=(F.ax-F.ox)*je,F.oy+=(F.ay-F.oy)*je}if(F.mode===1){F.t+=Ce;let je=Wt(F.t/F.D3),et=Ot(Le[0],Le[1]);ot=F.p0[0]+(et[0]-F.p0[0])*je,ft=F.p0[1]+(et[1]-F.p0[1])*je,y=Le[2],F.a=Dt(F.t/(F.far?1.2:.9)),F.sc=F.far?.25+.75*je:1,F.t>=F.D3&&(F.mode=2,F.sc=1,F.a=1)}else if(F.mode===2){let je=Ot(Le[0]+F.ox,Le[1]+F.oy);if(ot=je[0],ft=je[1],y=Le[2],ke>F.next&&!it&&F.scare<=0&&Re.length&&!Qe.on){let et=null,hn=1e9;for(let Rt of Re){if(rt&&Math.hypot(Rt[0]-dt,Rt[1]-Ze)<60)continue;let Wn=Math.hypot(Rt[0]-ot,Rt[1]-ft)+30*xe();Wn>30&&Wn<hn&&(hn=Wn,et=Rt)}if(et){let Rt=ot>et[0]?1:-1;F.pp=[et[0],et[1]+.2*W],F.p0=[ot,ft],F.c1=[et[0]+Rt*24,et[1]+24],F.mode=3,F.t=0,F.face=-Rt,F.D3=1.3+Math.hypot(et[0]-ot,et[1]-ft)/85,it=!0}}}else if(F.mode===3){F.t+=Ce;let je=Dt(F.t/F.D3),et=ze(F.p0,F.c1,F.pp,1-(1-je)*(1-je));ot=et[0],ft=et[1],y+=(11-y)*Math.min(1,Ce*3),F.fold=Wt((je-.82)/.18),F.flare=Wt((je-.5)/.3)*(1-F.fold),rt&&Math.min(Math.hypot(ot-dt,ft-Ze),Math.hypot(F.pp[0]-dt,F.pp[1]-Ze))<34?(F.mode=5,F.t=0,F.pp=[ot,ft],F.c1=Ki(ot,ft,dt,Ze,-F.face),F.f0=F.fold,F.scare=1.2,F.D3=Math.max(.7,Math.hypot(Le[0]-ot,Le[1]-ft)/130)):je>=1&&(F.mode=4,F.t=0,F.dwell=2.6+3.2*xe(),F.look=1,F.lookT=.8+.8*xe(),F.hop=xe()<.7?.9+1.2*xe():-1,F.fold=1,F.flare=0)}else if(F.mode===4){if(F.t+=Ce,ot=F.pp[0],ft=F.pp[1],y=11,F.t>F.lookT&&(F.look=-F.look,F.lookT=F.t+.5+1.1*xe()),F.hop>0&&F.t>F.hop){let et=(F.t-F.hop)/.26;et<1?(ft+=1.7*Math.sin(Math.PI*et),F.fold=1-.3*Math.sin(Math.PI*et)):(F.hop=-1,F.fold=1)}let je=rt&&Math.hypot(ot-dt,ft-Ze)<34;(F.t>F.dwell||je)&&(F.mode=5,F.t=0,F.c1=je?Ki(ot,ft,dt,Ze,F.face):[ot+F.face*18,ft+22],F.f0=1,F.look=1,je&&(F.scare=1.2),F.D3=Math.max(je?.7:1.2,Math.hypot(Le[0]-ot,Le[1]-ft)/(je?130:72)))}else if(F.mode===5){F.t+=Ce;let je=Dt(F.t/F.D3),et=ze(F.pp,F.c1,Ot(Le[0]+F.ox,Le[1]+F.oy),F.f0<1?je*(2-je)*.5+Wt(je)*.5:Wt(je));ot=et[0],ft=et[1],y+=(Le[2]-y)*Math.min(1,Ce*2),F.fold=F.f0*(1-Wt(je/.22)),F.flare=Wt(je/.15)*(1-Wt((je-.3)/.4)),je>=1&&(F.mode=2,F.next=ke+18+22*xe(),F.fold=0,F.flare=0)}if((F.mode===3||F.mode===5)&&(ot=Math.min(M,Math.max(Z,ot)),ft=Math.min(q,Math.max(ft,At(ot)))),Ce>0&&F.mode!==4){let je=Math.min(1,Ce*10);F.vx+=((ot-wt)/Ce-F.vx)*je,F.vy+=((ft-Pt)/Ce-F.vy)*je,F.rf+=((F.mode<=2?1:0)-F.rf)*Math.min(1,Ce*3);let et=-F.vy*G*F.rf,hn=Math.hypot(F.vx,et);if(hn>2){let Rt=lt(Math.atan2(et,F.vx)-F.psi)*Math.min(1,Ce*9);F.psi=lt(F.psi+Rt),F.roll+=(Math.max(-.75,Math.min(.75,Rt/Ce*.3))-F.roll)*Math.min(1,Ce*6)}F.th+=(Math.max(-.9,Math.min(.9,Math.atan2(F.vy*(1-F.rf),Math.max(hn,22))*.9))*(1-F.fold)+.72*F.fold-F.th)*Math.min(1,Ce*7)}else F.mode===4&&(F.psi=F.face>0?0:Math.PI,F.th+=(.72-F.th)*Math.min(1,Ce*8),F.roll+=-F.roll*Math.min(1,Ce*8),F.vx=F.vy=0);F.flapT-=Ce;let De=F.flare>.1||F.scare>0||F.mode===1&&!F.far;if(i.even){let je=(U*4/v+F.i*.37)%1;F.glide=je>.66}else F.flapT<=0&&(F.glide=!F.glide,F.flapT=F.glide?.28+.45*xe():.55+.75*xe());let Be=F.mode===4?0:De?1.15:F.glide?0:1;F.amp+=(Be-F.amp)*Math.min(1,Ce*14),i.even&&!De?F.wp=2*Math.PI*(76/v)*U+F.i*2:F.amp>.03&&(F.wp+=2*Math.PI*(De?10.5:8.5)*Ce),F.x=ot,F.y=ft,F.z=y;let qe=W*F.sc*(.86+.28*(y-10)/34),tt=Je+F.i,bt=y*.33,$e=ot+bt*.5,gt=ft-bt*.85,Lt=W*F.sc*(.8-.2*F.fold)*(1+y*.006);Pe("aC",tt,ot,ft,qe,F.a),fr(F,tt),Pe("aC",F.i,$e,gt,Lt,F.a*.24*(1-y/90)),Pe("aK",F.i,0,0,0,0);let St=hr*qe+1.5,Ct=hr*Lt+1.5,Ut=[Math.min(ot-St,$e-Ct),Math.min(ft-St,gt-Ct),Math.max(ot+St,$e+Ct),Math.max(ft+St,gt+Ct)],Oe=F.lb||Ut;Fe.push([Math.min(Ut[0],Oe[0]),Math.min(Ut[1],Oe[1]),Math.max(Ut[2],Oe[2]),Math.max(Ut[3],Oe[3])]),F.lb=Ut,Xe=Math.max(Xe,Ut[2]+6)}for(let F in _e)_e[F].needsUpdate=!0}return{build:re,cool:$,lead:.75,mode:"deflate",tail:0,pivot:Ee?[Ie]:[b,L,Ie],flat:Ee?[]:[V],covers(){return Ye},part(j,Ne,ke,Qe){Ee||(b.visible=L.visible=V.visible=Ye&&j<n[2]+26&&ke>n[0]-26&&Ne<n[3]+34&&Qe>n[1]-30)},settle(){fe=0,Ye=!!(i.shoot||i.lazy)},busy(){return de},peek(){return le.map(j=>[j.mode,+j.x.toFixed(1),+j.y.toFixed(1),+j.z.toFixed(1),+j.amp.toFixed(2),+j.roll.toFixed(2),+j.a.toFixed(2)])},dirty(){return de&&we?Fe:null},reach(){return[n[0]-We-2,Math.min(n[1]-44,-40),Math.max(n[2]+Ge+2,Xe),n[3]+te+2]},reset(){H=!1,be=0,He=0,w.fill(0),_.fill(0),k.needsUpdate=!0,ie=0,fe=1,Te=0,we=!1,U=0,Fe=[],Xe=n[2]+36,Me.length=0,xe=rl(20261225),le=[...Array(Je)].map((j,Ne)=>Ue(Ne));for(let j in _e)_e[j].array.fill(0),_e[j].needsUpdate=!0},update(j,Ne){H||vt(j),i.ready&&!Ee&&j.ptr.on&&(Ye=!0),Ee||(b.visible=L.visible=V.visible=Ye);let ke=j.m,Qe=Wt(j.wd),Ce=j.ptr;Ce.on?ie=$:ie=Math.max(0,ie-Ne);let rt=Ce.on||j.exiting?9:Math.max(re-j.t,ie);we=rt<=0&&fe<.02,we||(fe+=(Dt(rt/.8)-fe)*Math.min(1,Ne*8),Te+=Ne*fe),E.uT.value=Te,He=Qe>=He?Qe:Math.max(Qe,He-Ne*2.5),E.uFront.value=-30+(he+30)*Wt(ke/ne),E.uWither.value=He,O.uM.value=ke,O.uWither.value=He,be+=((Ce.on?1:0)-be)*Math.min(1,Ne*9),E.uPtr.value.set(Ce.x,Ce.y,be);let dt=Te,Ze=Math.min(Ne,1/30);if(!we&&Ye){for(let it=0;it<l;it++){let F=T[it*3],at=T[it*3+1],wt=it<d,Pt=wt?52:110,ot=wt?2.4:5,ft=Math.sin(dt*1.25+F*.045+R[it]*6.3)*.07+Math.sin(dt*2.3+at*.08)*.035,y=Math.cos(dt*.9+F*.03+R[it]*4)*.03-.04;if(Ce.on){let G=F-Ce.x,se=at-Ce.y,Y=Math.hypot(G,se),ee=wt?15:11;if(Y<ee){let Se=(1-Y/ee)**2*1.5/(Y+.5);ft+=G*Se,y+=se*Se}wt&&Y<13&&g[it]>1e8&&ke>1.4&&He<.01&&(g[it]=ke+R[it]*.2,z.needsUpdate=!0)}if(_[it*2]+=((ft-w[it*2])*Pt-_[it*2]*ot)*Ze,_[it*2+1]+=((y-w[it*2+1])*Pt-_[it*2+1]*ot)*Ze,w[it*2]+=_[it*2]*Ze,w[it*2+1]+=_[it*2+1]*Ze,it<d){let G=ke-g[it],se=Wt(G/.6)*(1-He),Y=Wt((G-.35)/.95)*(1-Wt(He/.55)),ee=B[it*3]*.3+w[it*2],Se=B[it*3+1]*.3+w[it*2+1],Le=B[it*3+2]*.3+.7,De=Math.hypot(ee,Se,Le),Be=D[it*4+2]*se,qe=Math.max(0,Be*Le/De-sl*.8),tt=D[it*4+1]*(.3+.7*Y)*1.12;x[it].set(F+ee/De*Be+qe*.34,at+Se/De*Be-qe*.52,tt*tt,.5*Dt(Y*1.5)*Dt(se))}}k.needsUpdate=!0}if(de=!j.still&&!j.exiting&&!j.tailing,de)pr(j,Ne);else if(le.length){le=[],Fe=[];for(let it in _e)_e[it].array.fill(0),_e[it].needsUpdate=!0}V.userData.u.uOp.value=.32*j.infl*(1-j.ink*.6)}}}var Cu={kind:"moss",tex:[],make:ov};var cv=7.6,ol=".0056",Su="vec3(-.350,.622,.700)",lv=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},hv=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Mo=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},al=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=Mo(t,n),h=Mo(t+1,n),f=Mo(t,n+1),u=Mo(t+1,n+1);return c+(h-c)*a+(f-c)*o+(c-h-f+u)*a*o};function uv(i){let e=i.head.sdf,t=e.w,n=e.h;try{let s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i.sdf.image,0,0);let a=r.getImageData(0,0,t,n).data;return(o,c)=>{let h=Math.round(o-e.x0),f=Math.round(e.y0-c);if(h<0||f<0||h>=t||f>=n)return-8;let u=(f*t+h)*4;return(a[u]*256+a[u+1])/65535*24-8}}catch{return()=>8}}function dv(i,e){let t=i.geo.attributes.position.array,n=i.geo.attributes.normal.array,s=i.geo.index.array,r=s.length/3,a=lv(hv(i.head.key)^20973),o=uv(i),c=new Float32Array(r),h=0;for(let T=0;T<r;T++){let B=s[T*3]*3,D=s[T*3+1]*3,w=s[T*3+2]*3,g=t[D]-t[B],_=t[D+1]-t[B+1],R=t[D+2]-t[B+2],C=t[w]-t[B],k=t[w+1]-t[B+1],z=t[w+2]-t[B+2],O=.5*Math.hypot(_*z-R*k,R*C-g*z,g*k-_*C),L=(n[B+2]+n[D+2]+n[w+2])/3;O*=L<-.6?.1:L<-.2?.4:1,h+=O,c[T]=h}let f=e?6:7,u=Math.min(e?4400:9e3,Math.round(h*(e?.19:.3))),d=u*f,l=new Float32Array(d*3),x=new Float32Array(d*3),E=new Float32Array(d*3),m=new Float32Array(d*4),p=new Float32Array(d*4),b=0;for(let T=0;T<u;T++){let B=a()*h,D=0,w=r-1;for(;D<w;){let P=D+w>>1;c[P]<B?D=P+1:w=P}let g=s[D*3]*3,_=s[D*3+1]*3,R=s[D*3+2]*3,C=a(),k=a();C+k>1&&(C=1-C,k=1-k);let z=1-C-k,O=t[g]*z+t[_]*C+t[R]*k,L=t[g+1]*z+t[_+1]*C+t[R+1]*k,V=t[g+2]*z+t[_+2]*C+t[R+2]*k,ne=n[g]*z+n[_]*C+n[R]*k,Q=n[g+1]*z+n[_+1]*C+n[R+1]*k,re=n[g+2]*z+n[_+2]*C+n[R+2]*k,$=Math.hypot(ne,Q,re)||1;ne/=$,Q/=$,re/=$;let H,he,be;Math.abs(re)<.9?(H=Q,he=-ne,be=0):(H=0,he=re,be=-Q);let He=Math.hypot(H,he,be)||1;H/=He,he/=He,be/=He;let ie=Q*be-re*he,fe=re*H-ne*be,Te=ne*he-Q*H,we=-Math.PI/2+.25+(al(O*.021+3,L*.021+7)-.5)*2.7+(al(O*.075+11,L*.075+5)-.5)*.6+(a()-.5)*.34,Ee=Math.cos(we),Ye=Math.sin(we),vt=Ee*ne+Ye*Q,Je=Ee-ne*vt,W=Ye-Q*vt,ue=-re*vt,xe=.55+.5*a(),We=cv*(.74+.4*a()),Ge=ne*.68*We+Je*xe*We,te=Q*.68*We+W*xe*We-.2*We,X=Math.hypot(Ge,te);if(X>1.5){let P=Ge/X,Z=te/X,M=-1;for(let I=.5;I<X+16;I+=1){let q=o(O+P*I,L+Z*I);if(M<0){if(q<-.6){if(I>X)break;M=I}}else if(q>-.3){let A=I-M;if(A<30){let K=M+.28*A;X>K&&(We*=Math.max(.25,K/X))}break}}}let pe=Math.min(1,Math.max(0,.12+.76*al(O*.03+20,L*.03+9)+(a()-.5)*.22)),ve=a(),ye=.9+.6*a();for(let P=0;P<f;P++,b++){let Z=ye*Math.sqrt(a()),M=6.2832*a(),I=Math.cos(M)*Z,q=Math.sin(M)*Z,A=a()<.045,K=(a()-.5)*.5,N=(a()-.5)*.5,oe=A?.55:1;l.set([O,L,V],b*3),x.set([ne,Q,re],b*3),E.set([H*I+ie*q,he*I+fe*q,be*I+Te*q],b*3),m.set([Je*xe*oe+H*K+ie*N,W*xe*oe+he*K+fe*N,ue*xe*oe+be*K+Te*N,We*(.8+.32*a())*(A?1.3:1)],b*4),p.set([A?0:.3+.4*a(),a(),ve*.6+a()*.4,Math.min(1,Math.max(0,pe+(a()-.5)*.14))],b*4)}}return{n:d,aRoot:l,aNrm:x,aOff:E,aFlow:m,aRnd:p,area:h}}var fv=`
uniform float uInfl,uT,uTime,uOut,uPx,uGrav; uniform sampler2D tComb; uniform vec4 uCombR; uniform vec2 uX;
attribute vec3 aRoot,aNrm,aOff; attribute vec4 aFlow,aRnd;
varying float vT; varying vec3 vTan; varying vec3 vNrm; varying vec3 vView; varying vec4 vK;
#define HH ${6.2.toFixed(2)}
void main(){
  float t=position.x, side=position.y;
  // it breaks through the ink a patch at a time and springs out past its length before it settles
  float x=uTime-aRnd.w*.8;
  float g=x<=0.?0.:1.-exp(-6.2*x)*cos(10.*x);
  float o=1.-smoothstep(aRnd.y*.45,aRnd.y*.45+.55,uOut);
  float L=aFlow.w*g*o;
  vec3 n=normalize(vec3(aNrm.xy*max(uInfl,.02),aNrm.z+1e-4));
  vec3 root=vec3(aRoot.xy,(aRoot.z+HH)*uInfl);
  // the lie of the pile, what the comb left behind, and a breeze
  vec2 cm=texture2D(tComb,(aRoot.xy-uCombR.xy)/uCombR.zw).xy;
  vec3 c3=vec3(cm,0.); c3-=n*dot(c3,n);
  float cl=min(length(cm),1.);
  vec3 F=aFlow.xyz*(1.-.4*cl)+c3*1.15;
  float ph=aRnd.y*6.2832;
  F.xy+=vec2(sin(uT*1.15+aRoot.x*.045+aRoot.y*.03)+.6*sin(uT*2.3+aRoot.x*.11+ph),cos(uT*.9+aRoot.x*.03-aRoot.y*.05))*WIND;
  float rise=1.-.42*cl;
  float a=t*(1.-.32*t)*rise, b=.3*t+.7*t*t, da=(1.-.64*t)*rise, db=.3+1.4*t;
  vec3 P=root+aOff*mix(1.,1.-aRnd.x,pow(t,.9))+L*(n*a+F*b)+vec3(0.,-uGrav*L*t*t,0.);
  vec3 T=L*(n*da+F*db)+vec3(0.,-2.*uGrav*L*t,0.)-aOff*aRnd.x*.9;
  vec3 kx=normalize(cross(n,F+vec3(1e-3,2e-3,0.)));
  float kk=sin(t*5.5+ph);
  P+=kx*kk*KINK*L*t; T+=kx*(cos(t*5.5+ph)*5.5*t+kk)*KINK*L;
  vec4 mv=modelViewMatrix*vec4(P,1.);
  vec3 Tv=normalize(mat3(modelViewMatrix)*T+vec3(0.,1e-5,0.));
  vec3 sd=cross(Tv,normalize(-mv.xyz)); float sl=length(sd); sd=sl>1e-4?sd/sl:vec3(1.,0.,0.);
  float sc=length(modelViewMatrix[0].xyz);
  float wid=WIDTH*(.8+.4*fract(aRnd.y*7.31))*mix(1.,.25,pow(t,1.5));
  float hw=max(wid,MINPX*.5/uPx*mix(1.,.45,t))*sc*smoothstep(0.,.12,g*o);
  mv.xyz+=sd*side*hw;
  gl_Position=projectionMatrix*mv;
  vT=t; vTan=Tv; vNrm=normalize(normalMatrix*n); vView=-mv.xyz;
  vK=vec4((aRoot.x-uX.x)/(uX.y-uX.x),aRnd.z,x*3.4,side);
}`,pv=`
uniform float uInk,uOut; uniform vec3 uColA,uColB;
varying float vT; varying vec3 vTan; varying vec3 vNrm; varying vec3 vView; varying vec4 vK;
void main(){
  vec3 T=normalize(vTan), V=normalize(vView), N=normalize(vNrm), L=${Su}, H=normalize(L+V);
  float gx=clamp(vK.x+(vK.y-.5)*.16,0.,1.);
  vec3 base=mix(uColA,uColB,smoothstep(.02,.98,gx))*(.86+.28*vK.y);
  vec3 col=mix(base*.72,mix(base,vec3(1.),.03),smoothstep(.05,.9,vT));
  float TL=dot(T,L), TV=dot(T,V);
  float dif=sqrt(max(0.,1.-TL*TL)), sv=sqrt(max(0.,1.-TV*TV));
  float wrap=dot(N,L)*.5+.5;
  float ao=mix(.68,1.,smoothstep(0.,.7,vT));
  // two highlights, as on real fibre: a tight colourless one, and a broad one that has been through the dye
  vec3 T1=normalize(T-N*.10), T2=normalize(T+N*.28);
  float d1=dot(T1,H), d2=dot(T2,H);
  float s1=pow(sqrt(max(0.,1.-d1*d1)),70.), s2=pow(sqrt(max(0.,1.-d2*d2)),14.);
  float fz=pow(1.-clamp(dot(N,V),0.,1.),2.5);
  vec3 c=col*(.22+.64*dif*mix(.4,1.,wrap))*ao*mix(.72,1.,sv);
  c+=(mix(base,vec3(1.),.7)*s1*.26+mix(base,vec3(1.),.14)*s2*.30)*ao*mix(.3,1.,wrap);
  c+=mix(base,vec3(1.),.15)*fz*.12*vT;
  c=mix(vec3(${ol}),c,1.-smoothstep(vK.z-.35,vK.z,vT));     // the colour climbs up from the root
  c=mix(c,vec3(${ol}),smoothstep(.25,.92,uOut));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${Vn.toFixed(5)}),uInk);
}`,mv=`
uniform float uInfl; varying vec3 vN; varying float vX;
#define HH ${6.2.toFixed(2)}
void main(){ vec3 n=normalize(vec3(normal.xy*max(uInfl,.02),normal.z+1e-4)); vN=normalMatrix*n; vX=position.x;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,(position.z+HH)*uInfl,1.); }`,gv=`
uniform float uInk,uTime,uOut; uniform vec3 uColA,uColB; uniform vec2 uX; varying vec3 vN; varying float vX;
void main(){
  vec3 base=mix(uColA,uColB,smoothstep(.02,.98,(vX-uX.x)/(uX.y-uX.x)));
  vec3 c=base*.42*(.5+.7*(dot(normalize(vN),${Su})*.5+.5));
  c=mix(vec3(${ol}),c,smoothstep(.15,1.,uTime)*(1.-smoothstep(.2,.85,uOut)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${Vn.toFixed(5)}),uInk);
}`;function vv(i,e,t){let n=e.head.ink,s=16,r=new ct(n[0]-s,n[1]-s,n[2]-n[0]+2*s,n[3]-n[1]+2*s),a=new Cs(i.renderer,Math.ceil(r.z/2),Math.ceil(r.w/2),`
    uniform sampler2D tPrev; uniform vec4 uR; uniform vec3 uPtr; uniform vec2 uVel; uniform float uDt; varying vec2 vUv;
    void main(){ vec2 p=uR.xy+vUv*uR.zw; vec2 c=texture2D(tPrev,vUv).xy; c*=exp(-uDt*.32);
      float d=distance(p,uPtr.xy); float b=exp(-d*d/(17.*17.))*uPtr.z;
      vec2 dir=uVel/340.; float l=length(dir); if(l>1.) dir/=l;
      c=mix(c,dir*1.5,b*min(1.,uDt*18.)*smoothstep(.03,.25,l));
      gl_FragColor=vec4(c,0.,1.); }`,{uR:{value:r},uPtr:{value:new ae},uVel:{value:new st},uDt:{value:.016}}),o=dv(e,i.phone),c=i.phone?4:5,h=new Float32Array((c+1)*6),f=[];for(let b=0;b<=c;b++)h.set([b/c,-1,0,b/c,1,0],b*6),b<c&&f.push(2*b,2*b+1,2*b+2,2*b+1,2*b+3,2*b+2);let u=new pn;u.setAttribute("position",new _t(h,3)),u.setIndex(f),u.setAttribute("aRoot",new zt(o.aRoot,3)),u.setAttribute("aNrm",new zt(o.aNrm,3)),u.setAttribute("aOff",new zt(o.aOff,3)),u.setAttribute("aFlow",new zt(o.aFlow,4)),u.setAttribute("aRnd",new zt(o.aRnd,4)),u.instanceCount=o.n;let d={uColA:{value:new pt("#ff1f8a")},uColB:{value:new pt("#0b3bff")},uX:{value:new st(n[0],n[2])}},l={...d,uInfl:t.uInfl,uInk:t.uInk,uT:t.uT,uTime:{value:0},uOut:{value:0},uPx:{value:2},uGrav:{value:.12},tComb:{value:a.tex},uCombR:{value:r}},x=It(u,new Tt({uniforms:l,vertexShader:fv,fragmentShader:pv,side:cn,defines:{WIND:".055",KINK:".05",WIDTH:i.phone?".36":".3",MINPX:".95"}})),E=It(e.geo,new Tt({uniforms:{...d,uInfl:t.uInfl,uInk:t.uInk,uTime:l.uTime,uOut:l.uOut},vertexShader:mv,fragmentShader:gv,side:Dn})),m=Ii(e,8.5,3,-5.6);Object.assign(m.material,{transparent:!1,blending:Gn,blendSrc:Di,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn,depthTest:!1,depthWrite:!1});let p=!0;return{build:2.8,cool:4.5,lead:.5,mode:"deflate",tail:0,pivot:[E,x],flat:[m],first:.25,reset(){a.clear()},covers(){return p},settle(){p=!!(i.shoot||i.lazy)},hello(){let b=n[1]+(n[3]-n[1])*.3,T=n[1]+(n[3]-n[1])*.72;return B=>B>1.5?null:B<.75?[n[0]-12+(n[2]-n[0]+24)*Wt(B/.75),T+Math.sin(B*9)*5]:[n[2]+12-(n[2]-n[0]+24)*Wt((B-.75)/.75),b+Math.sin(B*9)*5]},update(b,T){(b.ptr.on||!i.ready)&&(p=!0),E.visible=x.visible=m.visible=p,p&&(l.uTime.value=b.m,l.uOut.value=Wt(b.wd),l.uPx.value=i.pr*b.s,a.u.uPtr.value.set(b.ptr.x,b.ptr.y,b.ptr.on?1:0),a.u.uVel.value.set(b.ptr.vx,b.ptr.vy),a.u.uDt.value=T,a.step(),l.tComb.value=a.tex,m.userData.u.uOp.value=.27*b.infl*(1-b.ink*.6))},dispose(){a.dispose()}}}var Bu={kind:"fur",tex:[],make:vv};var Tu={ai_gor:{1:"cw1oBcoNmwVzDc0FHA2bBRwNNgVzDQQFyg02BSYPaAV9D5sFJg/NBc8OmwXPDjYFJg8EBX0PNgUaFGgFbxSZBRoUygXFE5kFxRM3BRoUBgVvFDcFzRVoBSIWmQXNFcoFeBWZBXgVNwXNFQYFIhY3BXgcaAXPHJsFeBzNBSEcmwUhHDYFeBwEBc8cNgUrHmgFgh6bBSsezQXUHZsF1B02BSseBAWCHjYFmCRoBe8kmwWYJM0FQSSbBUEkNgWYJAQF7yQ2BUsmaAWiJpsFSybNBfQlmwX0JTYFSyYEBaImNgUGLWgFWy2ZBQYtygWxLJkFsSw3BQYtBgVbLTcFuS5oBQ4vmQW5LsoFZC6ZBWQuNwW5LgYFDi83BVkp8AREKm4F7Si0BXAqugWrKFsFgii1BdEp6ARJKgYFpipOBSgpXwX0KBMF8yk+BY4pOQXWKrAFsQHRAbIAOAGRBGgBQwGnASACeAUuAnYEugN1A5gE9gAJBBUB9QG8AyIFhACCBtoBCQS8A7cFRABOAQIDcgQqAKkBDAQkAUoBmAGwArgFPwLkA0QCgwaWBFwCwANJBHMAXgFkAp0DiAIiBpcAbQPLAZoDzgMeBssE6QQ7AeUAjAA3A88EZAIUAt0EMAC4BbgDbAFZAwYBSAJ9AycEzgNuBDEDeQGCBisEkwMeAvQBfAEMA1MESAUrANAAkgEFAesAhgbPACIGCwHuAOsBuQXGAMcCeAEgAs8BKAGsAh0GiAUDBd4AKARhA4gGXQI5BAwCYQLOBLgFKASXA3wBzASfAa8EkQCFBlUBgga/AxMCGQQaBg8DCAIbBW8CLQVVAZkA9QO7Av8BKQKMBE8C9wN1AU0EPQHGAWkE2AMZAxwG8QOKAbIDwQAuAN0D1QGDBtkCEgbkAeoBxAQ6BMgAkgFhAXoCGgR1A3gFtgV1BZECxQFHA5UDugEGAzABNQD+AZ8CygJyBRwGXwSiBPIB2QKsBLcFBAUdBjEFMQRvAmsEsgJlAzsDGwaBA5MCcgSyAUcCPgJiAx0GoQK6BUEByAIGBVwCeQEkAysFdgH9AB4GLgDJAhQC1wFhA60DyASCBk4DggPhAigD8gNRACsAtgXBAmYDgQQuAxUC6gMUBCgGPgKMAxwFtAW8AUQECAMfAgIDuAWWBHQAhACTAN4AgwYEBYQGdQV2AocFhgZFAP8CxgEeA4YFSwSvAVoBBQIgBn4BtwVAAzYiVgP9ILADBiMUAq8fAAELI2wF+x/QAKIiAgFDIAQB/x/2ApQgjALMIXUDsh9OArAg/AIJI0EAByM4AQYjqQE+IfUDvSIGBD4i7wKOID0B+R86AaQixQSAIMMDoiK9Am8irQM9IocCoyHMA14hewMOI1sDiiB4ACkgqwMFI+4CniBoA8gilgP7H6gBjyAYArkfEgSgIjADpSKFBY4gqAGgIuABCyPmBHwgGwQ8IqsBMSCMALEf4AGsIigFEiPgA0Ug4AG5Hy8ARCBxAfkhJAS7H44ACCPAAKIiLgCvHzMDOyKTBDwiOAFUIMkCOyJBALAfcgFJIFQC/h8ZAhcgMQA7IsAAoiKUAA8iwgM+IgUFoSJNAokg0wC7H6oDoSJxAaIiZwQ9InQF/iBLA/8fXAN+ICcAsR++AgojZgRYIh0EVCAzAwIgjAIYIBEElCElBDwiGwIHI4ACtBBFA68QhgETEYQDexWqAMEWTgNyFsoB4RWpAvgTQQI5FCUA4RO8AL8W3wLmEUADDhEFBD0WxAN1EWsBshBsArUWeQBxExkEkxQpAJQU1wDlE0YArxMgARARxAEFFGcBZRPBAPEUMgBsEbgDtxYnADMT1wF1EcIAGBGpAjMS8gP4EycD6xUPBBERiAAfERMDKxYDApYTBgKUE/ACrxCgAJkTkgGPEeYCnxPGA5MTYQNJFI4AwhSGAA4RUwGuEBEBMhO5AoQV/wB0Fn4DMhMuA9QSdQOwEPsBMBOuA78WlQG/FgIC+BO0AiIWkwG2FtEAsxDaAnQRFQEOEekA5hXpAH4RUwPjFZsDEhE3AuIVOQJ3EXIAMhNFAuAVywFSFhoEtRa9A3UWOQJ4EXwCNRNyAeAVHgOPEiQE/BOaA/YVjQA6FWgAdxG+AbMQrwOwEDQAdRaoApUTewLyExEEchYXA/kT0QE/ExcBkxNxACkW4QIRFcoAWBJ6AxIRLABUFo8AWBYvAKkSyAPuEaYDsBAWBB8WMgH3FS8AdhEYAm8RGARXFu0AtRYZBP0SFQRxFl0BMRQHASQWVQN4ESQAuhYsAcAWcAIrFnECyxVWAdkIyAKJC3gBJQu9AIcIigOtCGb/TQhe/78KqP5JCTv/6QsoA90J0wDtCwgBBQt4/ygJvgD0CcwDFguq/qAJOwBwCoX+MgiMASULHgJoC9/+GgujAQYK+f6NCEkBXgtM/3cJ9QDCCk8DCgsM/48JkwCxCCEDywl9AysIYwImCf0CIwuPAmIK9P6BCBMCgwvtAc4I1wMqCMwC3ghmAaIJE//pC9T/hgsQALUKxwAlC0oA7QsRBAAL7wIxCT4BCAl9AiML3//6CSIEhAjKALMKIv+GC34ARwqFA4cJwQN+C+kCWArWAO0LbgEJCkAAwwl2/nwIxQIICpAABwm1AQoJd/+WCLcBYwlUA6IKrAPqC0ICIwj1ATMJUgDpC7QCLQkOBCgLFgR9C6n/fQgS/9oKKgEqCawDuQjR/ocLagLwCBYCVwrzA08ILwOMC/MAsQsf/xoKjf5tCnIACAmp/kwJ5P62CcT+8QhjAzULQwOLCwAE6ws3AO4IF/86CzIB7AuiA9gLdf8qC64DlAkhBNoI+wDsC54Ajwt2A2MJi/7RCIIAnghqAuoL1wFHCCEBogwFARsNQwNaD2YDMg6eA1cPnwLWD9EANg1hAvUOkgB6DSIBAA2vA2APIQI9DhUEZAwoAmAPuwFFD1IAcAzJAe0OVwN6DGkBTw++AHcPygOUDp0DNRDrAXkNIgO1DFYDpw4TBEkNxgIuDikAzw+vAoQM8AJoDY0DGg3xAHAMigKmDsIAQg9aATMNAAKgD2MCmQ8JA4gPDgEiEIUBAA+zA7IPagHWDLIA2wy5AQAQIAMzDwMDSg2gASANdQAKDwABzw3GA5kPiACJDmwA6Q4uAN0PJgLHD3oD1gxSAdcMjwKKDhQAyQ3VAMsMJQIsDVMBdQ1GANkNeQA0DqYAyw1qA2MN8gPGD8wBcQ2yACkQvwIDECYB0A0dBBUPBwTpDPACMhBYAtANHwBhF5IAFRoOBGAXUQFdGc0DxBfuAV8X8gAnGCACoRrRAL4XlgOEGoACIxgQBH0aWAPKGbwDZxdEA6YacAANGjwBoRh5A/MamwAnGLwB6RroASUYgwIOGYUDXhesA4EaGwLXGUIDKRiWAOgatQLnGk0CwRcJBCcYWQHSGNkDpBpAAewafgF+GXUDghrlAmAXsAHDF1QCXxcTBF8XEgLDF9AAGhqzAd4aIQMmGpcDjBq5AV0XMQDyGgoBYRfiAukaLgBPGowAMRorA90XLwN2GtkDwxctAR4acwIUGjoAVBoAARwaEwJXGmwBwBcnACcY9wAMGsAApBkiBCEYoAN3GicAYBd5AscXeABZGDoDxBeMAcEajAMuGRcEExrTAjMY4wInGDEAxRfCAowosAISK3kBrirCABgooAM3KGf/1ydd/0oqqv7UKDv/0icuA2Mp1ABzKwoBkSp7/7UotwCKKcwDoSqr/iYpOQD9KYX+vieIAa0qJQL1KuD+oyqnAZIp+f7ZJyYB6ipP//0o9QDGKiADmCoN/x4pkgCAKHIDPyptA7EnWAJxKhADECvZAu4p9f4VKBgCCSvuAWwo5wMjKEgDOChNASwpE/9yK9j/DisUAD8qzQCvKk8ArioKBKYqogKzKDoBfihTAqwq4/+2KRMECyjOAEEqJf8OK4QA1CmEAx4pygNyK7AC4SnXAHQrbgGQKUEATil2/hso2AKXKZMAjiiVAZQod/8fKLIBXSmAAw0q0QNwK0ICsCfwAbwoUQC5J8AC1SgYBMAotQMGK63/BygS/2UqLQH4KGEDQyjS/gkrZwJ+KPUBdSsKBGgoDAMTK/YAPSsi/6YpjP6/KBED+ilzAJIoqP7XKOT+QSnE/nQrIAMRKxwEECu9A3ErPAB4KBj/wyo4AXUrlQNjK3n/rSqRA0YpJARnKPMAciujABgrVAPuKIr+WCiCABooeQJwK9cBSR7mAfUbSwIdH7ECGh+lABcfCgS9Hn4ASR5SAvQbjwNYHLsByx2UALMevwMXH38BFB/kAfEcdwBZHFADVR41AEsegAGPGzECEB7fAFIdtwBKHsACSx6iA1gcGASRG08DyR7PAhAeMgGQG5AC5xwbAJIeCgNXHLcDjhsWBL8e4ACQG/AC5hseAZcbewGMG9QB8hsHBPYbtQJuHF0BAxx8AbMeXwPxHNMAGR82AGoeEAFDHjcD9xsfAxkfEwHpG3QAPhwUARMfSQK2HicAnBz+AIsdXABZHBsCsh4bBF0enQCtHhICQB02AI4bHgGvHq8BuB5NATkcRgAtHLoAjByUAJAbsgMUHyMD8RvjAbkbxQBaHOYCrx3kABgflQNKHg8ErB52AlkcfwKPHCoAaSbmARUkSwI9J7ECOyeqADcnCgThJn4AaSZSAhQkjwN4JLwB6yWVANMmvwM3J38BNCfkARUleQB5JFADdSY0AGsmgAGvIzECNibeAHMluABqJsACayaiA3gkGASxI08D6ibQAjAmMgGwI5ACByUdALImCQN3JLcDriMWBN4m4ACwI/ACBiQeAbcjewGsI9QBEiQHBBYktQKNJF8BIyR9AdMmXwMPJdQAOic4AIsmEQFjJjcDFyQfAzgnFQEKJHQAXSQVATMnSQLWJigAuyT/AKwlXAB5JBsC0iYbBH8mmgDNJhICYCU2AK8jHQHPJq8B2CZNAVkkRgBNJLoArSSUALAjsgM0JyMDESTjAdojxAB6JOYC0yXlADcnlQNqJg8EzCZ3AnkkfwKvJCoA2C7rAYMsRgKmL7UCqC+sAKMvCgRRL4EA2C5XAoEsjgPmLKsBUC6NAEAvxAOiL4EBoC/kAZctggDkLE8D3y4zANguhAEfLCwCqC7YAOMtwgDZLsQC2i6iA+QsGAQfLE0DSi/FAqAuMgEfLIsCUy0kAC0vEAPjLLcDHSwVBEov4QAgLOsCcix1ARcsZgEeLMsBgCwHBIQssgIXLTsBwixOAUEvZgNrLd8ApS84APkuEgHVLjYDhCwfA6QvGQGULFcA/iznAKEvSwI/LyoALi2IAAcuVADlLBICPy8eBO0ulgA7LxACtS0nAC4sBwE7L68BRS9OAfEsMgCRLP4AxiyfAB8ssgOfLyMDhCzeAVUsqADmLOQCSS7nAKQvlQPZLg8EOy9vAuUseAI=",2:"sQ2mBTYNpgU2DSsFsQ0rBWQPpgXpDqYF6Q4rBWQPKwVVFKQF3hOkBd4TLQVVFC0FCBakBZEVpAWRFS0FCBYtBbYcpgU7HKYFOxwrBbYcKwVpHqYF7h2mBe4dKwVpHisF1iSmBVskpgVbJCsF1iQrBYkmpgUOJqYFDiYrBYkmKwVBLaQFyiykBcosLQVBLS0F9C6kBX0upAV9Li0F9C4tBbkotQWeKrQFnipNBS0qKAW4KEwFKikvBbQpPQWiKeYEuwU0BHwGQAD7BDgAzAVuBXUESAHQBVYBLwKRA7sFlgPWBdkBiwMOBMUBLAMcBqcCHgNcBM8CcQXBASECkQKLAfMDTwKqA7oCgwaCA4sFPAB8AwwC4ACsAcADbwQFAu0EcgMtAx4E0QFEAYoCbgY/Ar0B+wMgAUMBcQZtBdAFzwDfAZwCFwWsACEGDgUgBj4DhgGLA6wEvgFuBEEAWwIHBFYCAgJzAbgBBQZJALkF9gIBApMBawa7ASYCDQM1BMcAOAPAA4YCgAQeA40BFQEfAgEE2QMIA+YEhwL/BLkF0QSfA5EBmgC0ALEDiAPlBDIBjgPnBOcBcgRpBjwBgwbeAloAPABKBMICagbBAKcEuQDoAgIC0ABCAD4BvwCKATEBgwYnBCEG3QOFBssEfgRAArMAJgEcBD0DOQJuBQoESgEiBnsEXQNoBVgBAQPEBVcCOQFGAIUhhQPwIm8FPiKVAe0iZASIIhUDBSMwAjoiVgCjIkwBuh/tALwfTAKeInwC0R/3AhEhuwOQIpIDfiCTATkixwL+It8DPSL7AOIgSgNWIGkDgCA3As4fQwAiIJECGyBBAaIi5AFXInQFpCLyBAYjlwEZIOwBCyPnBM4fgwOiIjQAPSItAgAjxgIeIKYAByP6ADki+gTVHwcE6yEFBGkg+wNSInwEhiDdAnIhCwQSIngDcCBDAHIiBQS9H5sBoiK3AAEjUQMJI1YAgiDrAAUVxQDjExUDTxNzAiQU8QCcFucC+BRHAHET+QMYEbECbxNrA4gUtACnFsQAWREjAr0QaQKdFnQD6RFhAwUWdAHkEx0ClREMA5wWXgKgE4gAWRENBCIW1gBwEoUDWBGxAcEQjQPsEwwEHxEzA/IShgM9E/oBgRINBE8T5wCdE7QByBAJBLMTIgGcFkAABxb5AZ0WAASyEP0CyhDvAcEQPQB5EUQB4ROcAmYVlwA5E2sBWxGaA6gVBgEGFn4CBhRMAL0QcwGcFtQBmxZLAQ0RlQARESIBdhHBAAcWiQPrE5IDfBQuAH0RkAKuENoAEhLVAwsWSQAFFIQB+hIMBAcWCAQHFgUDRhPwAmMROQDVCBYCfwu/AvMIZ/8HCr4Aewuw/7EITwFnCFH/XwtnA5gKxwCFCw//VwlyA2gKuANoCQcEJQuQAIcLRwDWC3L/JAn0AtcIjwLoCyYB5gtjAvwJEgR5C2wBIAvBARQKh/47C/oDPQhLAuMLAQMlC/3/RgjAAasIugAqC1wCiAsNAtsJlwOGCc0AJgkYAd0LigM9Cl0ATwkd/3gL5ADLCmYDDAvwAkwILgEXCbD+HgltAEwI2AKzCPL+GAto/9ELCASrCUoA6Au/AZ8Kl/7oC/z/+QorAecLkwCOCZH+RAr1/r4KF//iCM0DcghqAyALw/77CKQBxgn2/ssILwPCDxQCYw+AAG4MUwK5D6wCxg/dABQQVQGJDOgCPw27AcIOCgRcD8EBAw9pA1IP/QKUDC8Bpw+AA2MOJgDvDGsBug3AAPoPEwPeDJ4CTA1tANcMBgLoDMUAQw/cA18PYQJcDR8Bqg9yATAOFAQpEHsC6w47AHQMvAFEDesCOQ1TAtINNgDTDrgAJQ27A4MOngODDVoDnw35AyoQ4QH6DZcD1gxUA0MOmwA7DxwBHhqVAnYX1wAEGJQDHxp8AXIa8gKEGjMB6BodAocaywFjF+8CUBgjAy4aQAANGJcBfRduAhwa4QDTFw0DDRoBBHEXfgN2F0gADRgXAgwYHAGGGREEhxpgAucagAF3F+oB/xj2A3cXBATTGkAAIBoNAjoZjwPkGrkCCximAOga3wCvGIcDPBp3AwwYCwSJGsUDFRiZArUZhwP6GRgDDRg1AHcXYgGAGqAAyRpJA1goHQIJK7wCfShn/4spvgAFK7D/NyhbAfAnUv/lKmQDHSrDABArEP+NKBID8Sm7A+4oBgSvKosAEStGAGArc//lKHADbiiWAm4rJAFrK1kCgSkSBP4qaAGnKrwBnimH/sUq+QPHJ1gCaiv6Aq8q+f/MJ8sBLyjCALcqVwIQK/8BaCmYAwopzwCrKB0BYyuGA78pWwDaKBz//SrkAFEqZQOVKu0C0yc3AZ4osf6eKHEA3ifhAjso9P6gKmf/WSsHBCwpSwBvK7cBKiqW/nAr/v9+KiYBbSuVABcpkf7OKfX+RioW/2soyQMNKGMDqirE/oUorAFRKfb+kRtmAgAfRgD4Hm4ClRtEAVsc+gICHG4BVxzJAfUbFQJjHpsCnhuPA3sdXgAIH9QAYx4jAoccuABjHqYBFx8DBBcf7QINHG0ACh9tAdUb1wCzHvwD9husAnAcKwGgHi4BSh4HBKkbCAR1Hq8AlRvPAY8b+wJYHGEChBw2AL4dwwBIHJIDsx4MAz4cCwQCH3wD+h7uAWUeiwP2GzkDAR03ACAeIQETHcEARx4UA24eOQCxI2YCICdGABknawK1I0QBeyT6AiIkbgF3JMkBFiQVAoMmlwK+I48DnCVeACgn1ACDJiECpiS3AIMmpgE3JwMENifqAi0kbQArJ2wB9SPXANMm/AMWJKwCkCQsAcEmLwFqJgcEySMIBJYmrwC1I9ABryP7AngkYQKkJDYA3yXEAGgkkgPSJgoDXiQLBCInewMaJ+oBhSaJAxYkOQMhJTcAQCYhATMlwQBnJhEDjiY5AB8sYwKHL0AAiS9XAiQsQQHmLPUCkixmAeIsxQGCLBMC9i6BAi8skAMDLlkAli/FAPIuAgIOLbYA8i5+AaAvBwSML9sCmixrAIgvUAFjLNUAQS/sA4IsqwICLSoBFy/aAN4uDgQ3LAkE9S5MACYsygEeLPwC4yxdAhAtNgBCLr0A1SyPA0AvSAPLLAkEny94A4gv1QHfLosDhCw4A4otNwClLgwBmy3BAOYu+gI=",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AMB+iEA/AMBjiIA/AMBIiMA/AMBtiMA/AMBSiQA/AMB3iQA/AMBciUA/AMBBiYA/AMBmiYA/AMBLicA/AMBwicA/AMBVigA/AMB6igA/AMBfikA/AMBEioA/AMBpioA/AMBOisA/AMBzisA/AMBYiwA/AMB9iwA/AMBii0A/AMBHi4A/AMBsi4A/AMBRi8A/AMB2i8A/AEBbjAA/O0AAjEA/MkAljEA/JsAKjIA/GoAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/EwCRCKB/EwC2CKB/EwCbCOB/EwCACSB/EwClCSB/EwCKCWB/EwCvCWB/EwCUCaB/EwC5CaB/EwCeCeB/EwCDCiB/EwCoCiB/EwCNCmB/EwCyCmB/EwCXCqB/EwC8CqB/EwChCuB/EwCGCyB/EwCrCyB/EwCQC2B/EwC1C2B/EwCaC6B/EwC/C6B/EwCkC+B/EwCJDCB/DcCuDCB/PUBTDGB/JYB4DGB/CkBdDKB/LoACDOB/FoA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/dED+iEB/dEDjiIB/dEDIiMB/dEDtiMB/dEDSiQB/dED3iQB/dEDciUB/dEDBiYB/dEDmiYB/dEDLicB/dEDwicB/dEDVigB/dED6igB/dEDfikB/dEDEioB/dEDpioB/dEDOisB/dEDzisB/dEDYiwB/dED9iwB/dEDii0B/dEDHi4B/dEDsi4B/dEDRi8B/dED2i8B/coDbjAB/X8DAjEB/fcCljEB/UoCKjIB/ZABvjIB/eEAUjMB/VcAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VQFaAmB/esE/AmB/bYEkAqB/d0EJAuB/UkFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/VoFOB6B/VoFzB6B/VoFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/VoFRCKB/VoF2CKB/VoFbCOB/VoFACSB/VoFlCSB/VoFKCWB/VoFvCWB/VoFUCaB/VoF5CaB/VoFeCeB/VoFDCiB/VoFoCiB/SoFNCmB/cQEyCmB/bgEXCqB/QwF8CqB/VoFhCuB/VoFGCyB/VoFrCyB/VoFQC2B/VoF1C2B/VoFaC6B/VoF/C6B/VoFkC+B/VoFJDCB/SgFuDCB/ZAETDGB/bMD4DGB/bMCdDKB/bIBCDOB/dMA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/pcGiggB/lIEHgkB/pgCsgkB/iACRgoB/hwC2goB/nYCbgsB/twDAgwB/jgGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/qwGWh0B/qwG7h0B/qwGgh4B/qwGFh8B/qwGqh8B/qwGPiAB/qwG0iAB/qwGZiEB/qwG+iEB/qwGjiIB/qwGIiMB/qwGtiMB/qwGSiQB/qwG3iQB/qwGciUB/qwGBiYB/qwGmiYB/qwGLicB/qwGwicB/r8FVigB/lcD6igB/kcCfikB/hgCEioB/jACpioB/usCOisB/uwEzisB/qwGYiwB/qwG9iwB/qwGii0B/qwGHi4B/qwGsi4B/qwGRi8B/qwG2i8B/qAGbjAB/h0GAjEB/i8FljEB/gAEKjIB/rsCvjIB/ooBUjMB/pgAlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/qIGQAiB/rUCuAuB/lICTAyB/oUF4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/pAHpB2B/pAHOB6B/pAHzB6B/pAHYB+B/pAH9B+B/pAHiCCB/pAHHCGB/pAHsCGB/pAHRCKB/pAH2CKB/pAHbCOB/pAHACSB/pAHlCSB/pAHKCWB/pAHvCWB/pAHUCaB/pAH5CaB/pAHeCeB/rEEhCuB/kIDGCyB/jYHrCyB/pAHQC2B/pAH1C2B/pAHaC6B/pAH/C6B/pAHkC+B/pAHJDCB/koHuDCB/nMGTDGB/joF4DGB/tEDdDKB/mYCCDOB/ioBnDOB/k0A3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/+oG9gcB/2UClgwB/2oFKg0B/9AHvg0B/7cHUg4B/40H5g4B/7wHeg8B/9AHDhAB/9AHohAB/84HNhEB/84HyhEB/88HXhIB/9AH8hIB/9AHhhMB/9AHGhQB/7wHrhQB/7UHQhUB/9AH1hUB/84HahYB/84H/hYB/84HkhcB/84HJhgB/84HuhgB/9AHThkB/9AH4hkB/84HdhoB/84HChsB/84HnhsB/9AHMhwB/9AHxhwB/60HWh0B/80H7h0B/9AHgh4B/84HFh8B/84Hqh8B/84HPiAB/84H0iAB/88HZiEB/9AH+iEB/84HjiIB/84HIiMB/84HtiMB/9AHSiQB/9AH3iQB/60HciUB/8sHBiYB/9AHmiYB/84HLicB/4MEzisB/8ICYiwB/38H9iwB/8IHii0B/7IHHi4B/9AHsi4B/84HRi8B/84H2i8B/78HbjAB/ygHAjEB/xIGljEB/68EKjIB/zIDvjIB/80BUjMB/7IAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC//4C/AmC/40C4AyC/00GdA2C//4DCA6C/xEDnA6C/xYDMA+C/x0ExA+C/3sGWBCC/+ED7BCC/64DgBGC/64DFBKC/zUFqBKC/9AHPBOC/4QG0BOC/wIEZBSC/zYD+BSC/78DjBWC/ykEIBaC/64DtBaC/64DSBeC/64D3BeC/64DcBiC/8IDBBmC/wgHmBmC/6gELBqC/64DwBqC/64DVBuC/zAE6BuC/wUFfByC/2IDEB2C/08DpB2C/7wEOB6C/64DzB6C/64DYB+C/8kD9B+C/64DiCCC/64DHCGC/x8FsCGC/9gERCKC/64D2CKC/64DbCOC/xAEACSC/ycFlCSC/24DKCWC/0oDvCWC/5wEUCaC/64D5CaC/64DNCmC/1sCyCmC/34CGCyC/5IDrCyC/zEEQC2C/zcD1C2C/50DaC6C/3UE/C6C/64DkC+C/64DJDCC/3MEuDCC/6oGTDGC/2cF4DGC//EDdDKC/3oCCDOC/zMBnDOC/1AAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCAO0DiggCAMEClgwCAH4DDhACACYDXhICAMwF8hICAIAEuhgCAMQCThkCAOAEnhsCAKcCZiECADYFtiMCAMcCBiYCAFgCwicCAKoCVigCAFgCEioCAFgCbjACAGYEAjECABIGljECAK8EKjICADIDvjICAM0BUjMCALIAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCAH0FFBKCAPkCqBKCADEEBBmCAHgFmBmCAH0CHCGCAOICsCGCAKECJDCCAGACuDCCAFsGTDGCAGcF4DGCAPEDdDKCAHoCCDOCADMBnDOCAFAA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUFXhICAYwFuhgCAcQCThkCAeAEZiECATYFbjACAWYEAjECARIGljECAa8EKjICATIDvjICAc0BUjMCAbIAlP+CAYgAKACCAdQAGAeCAcICrAeCAX8C/AmCAT0EkAqCAVkCCA6CAbkDnA6CAWkDFBKCAfkCqBKCAZEC+BSCAUgEBBmCAXgFmBmCAX0CEB2CAWwDpB2CAb4CHCGCAeICsCGCAaECKCWCATADvCWCAesCNCmCAa0CyCmCAdID1C2CAVQEJDCCAWACuDCCAVsGTDGCAWcF4DGCAfEDdDKCAXoCCDOCATMBnDOCAVAA3v8CAikBcgACAgYBYgcCAmMEsgkCAgQERgoCAn4Fvg0CAogCUg4CAk4H5g4CAmYCXhICAhMFrhQCAsoDQhUCAnMDuhgCAsQCThkCAuAExhwCAlgCWh0CAjcGZiECAjYFciUCAoMGfikCAqwGEioCAvsCii0CAjwDHi4CAgoEbjACAmYEAjECAhIGljECAq8EKjICAjIDvjICAs0BUjMCArIAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDAmUC/AmDAocGkAqDAp0CCA6DAosEnA6DAiQEFBKDAusCqBKDApEC+BSDAmUGBBmDAmwFmBmDAn0CEB2DAvkDpB2DAkoDHCGDAtACsCGDAqECKCWDAqwDvCWDApADNCmDAm0DyCmDAmEF1C2DAiUGaC6DAlgCJDCDAmACuDCDAlsGTDGDAmcF4DGDAvEDdDKDAnoCCDODAjMBnDODAlAA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA1AFsgkDA1gCRgoDA30CUg4DA80CXhIDA1gCrhQDA8oDQhUDA3MDThkDA3ECxhwDA1gCWh0DAzcGZiEDA1gCciUDA4MGfikDA6UCii0DAzwDHi4DAwoEbjADA2YEAjEDAxIGljEDA68EKjIDAzIDvjIDA80BUjMDA7IAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDAxAE+BSDA2UGEB2DA/kDpB2DA0oDKCWDA6wDvCWDA5AD1C2DAyUGaC6DA1gCJDCDA2ACuDCDA1sGTDGDA2cF4DGDA/EDdDKDA3oCCDODAzMBnDODA1AA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBHUF9gcDBCAElgwDBI4CDhADBLQCrhQDBMoDQhUDBHMDChsDBH0CxhwDBFgCWh0DBDcGciUDBIMGwicDBI8Cii0DBDwDHi4DBAoEbjADBGYEAjEDBBIGljEDBK8EKjIDBDIDvjIDBM0BUjMDBLIAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBLkHQAiDBKIF1AiDBMUCkAqDBPkCJAuDBFgCuAuDBFgCTAyDBHAC4AyDBK8DdA2DBHsCMA+DBIYCxA+DBOkDWBCDBGMC7BCDBFgCgBGDBFgCFBKDBIUCPBODBFgC0BODBFgCZBSDBIMC+BSDBFEFjBWDBHECIBaDBFgCtBaDBFgCSBeDBFgC3BeDBFgCcBiDBFsCBBmDBGMCLBqDBFsCwBqDBNwDVBuDBFgC6BuDBFgCfByDBFgCEB2DBMYDpB2DBHUDOB6DBFgCzB6DBFgCYB+DBFsC9B+DBFgCiCCDBFgCHCGDBI0CACSDBFgClCSDBFgCKCWDBJwDvCWDBJ0DUCaDBFgC5CaDBFgCeCeDBFkCDCiDBA0EoCiDBGICXCqDBF8C8CqDBFgChCuDBFgCGCyDBFgCrCyDBFgCQC2DBGYC1C2DBBkFaC6DBJcC/C6DBFgCkC+DBFgCJDCDBM4CuDCDBIAGTDGDBGcF4DGDBPEDdDKDBHoCCDODBDMBnDODBFAA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBdAHiggDBbkHHgkDBWcGsgkDBcgFRgoDBXgG2goDBVkGbgsDBUYGAgwDBUYGlgwDBbYCUg4DBY0CDhADBf0CohADBUYGNhEDBUYGyhEDBXEGXhIDBQEG8hIDBTcF/hYDBY4FkhcDBUYGJhgDBUYGuhgDBSQHThkDBfUF4hkDBeIFdhoDBQ0HChsDBeMGnhsDBaoCWh0DBYICFh8DBREDqh8DBUYGPiADBUYG0iADBWoGZiEDBTYFtiMDBdQCciUDBaICLicDBdwCwicDBVUGVigDBVwCOisDBUkDzisDBdAF2i8DBecEbjADBRcHAjEDBRIGljEDBa8EKjIDBTIDvjIDBc0BUjMDBbIAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBdAHuAuEBdAHTAyEBXoEWBCEBQEF7BCEBdAHgBGEBdAHFBKEBdAHqBKEBU8HPBOEBWcC+BSEBVkCtBaEBYMCSBeEBYIH3BeEBdAHcBiEBdAHBBmEBdAHmBmEBdAHLBqEBdAHwBqEBdAHVBuEBVwEYB+EBR4F9B+EBdAHiCCEBdAHHCGEBaQHsCGEBaECeCeEBcQEDCiEBWcChCuEBdkDGCyEBaECkC+EBVsCJDCEBd4GuDCEBaoGTDGEBWcF4DGEBfEDdDKEBXoCCDOEBTMBnDOEBVAA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBrsHAgwEBrQHlgwEBngDUg4EBjoDDhAEBtEDohAEBrsHNhEEBrsHyhEEBrsHXhIEBrsH8hIEBgUGhhMEBlQCrhQEBlMCQhUEBlICahYEBlwC/hYEBkwGkhcEBrsHJhgEBrsHuhgEBrsHThkEBrsH4hkEBrsHdhoEBrsHChsEBq8HnhsEBmUDWh0EBicDFh8EBukDqh8EBrsHPiAEBrsH0iAEBrsHZiEEBv8F+iEEBocCjiIEBn8CIiMEBn8CtiMEBqEDciUEBlsDLicEBqkDwicEBjIEfikEBtcCzisEBm4GYiwEBmoCHi4EBloCRi8EBlIC2i8EBrsFbjAEBhUHAjEEBgIGljEEBqMEKjIEBioDvjIEBskBUjMEBrAAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBhcHTAyEBhcH4AyEBg4FdA2EBscDCA6EBhQFnA6EBucEMA+EBscDxA+EBjsFWBCEBhcH7BCEBhcHgBGEBhcHFBKEBhcHqBKEBhcHPBOEBmkG0BOEBhkEZBSEBg4E+BSEBkAGjBWEBgEEIBaEBigEtBaEBocGSBeEBhcH3BeEBhcHcBiEBhcHBBmEBhcHmBmEBhcHLBqEBhcHwBqEBhcHVBuEBhcH6BuEBgEFfByEBscDEB2EBiEFpB2EBtoEOB6EBscDzB6EBkkFYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBtEGRCKEBmIG2CKEBmIGbCOEBosGACSEBigFlCSEBscDKCWEBv8EvCWEBv0EUCaEBscD5CaEBiUFeCeEBhcHDCiEBvQEoCiEBnkENCmEBokEyCmEBs0FXCqEBnkE8CqEBnkEhCuEBvYFGCyEBqYGrCyEBkAEQC2EBu4D1C2EBhsGaC6EBiME/C6EBgQEkC+EBkYGJDCEBtUGuDCEBgwGTDGEBucE4DGEBpMDdDKEBj8CCDOEBhcBnDOEBkgA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB/cF+iEEB/cFjiIEB/cFIiMEB/cFtiMEB/cFSiQEB/cF3iQEB/cFciUEB/cFBiYEB/cFmiYEB/cFLicEB/cFwicEB/cFVigEB/cF6igEB/cFfikEB/cFEioEB/cFpioEB/cFOisEB/cFzisEB/cFYiwEB/cF9iwEB/cFii0EB/cFHi4EB/cFsi4EB/cFRi8EB/cF2i8EB+wFbjAEB3cFAjEEB6IEljEEB5MDKjIEB3ECvjIEB2ABUjMEB4gAlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB48ERCKEB48E2CKEB48EbCOEB48EACSEB48ElCSEB48EKCWEB48EvCWEB48EUCaEB48E5CaEB48EeCeEB48EDCiEB48EoCiEB48ENCmEB48EyCmEB48EXCqEB48E8CqEB48EhCuEB48EGCyEB48ErCyEB48EQC2EB48E1C2EB48EaC6EB48E/C6EB48EkC+EB48EJDCEB2QEuDCEB+MDTDGEBycD4DGEB0wCdDKEB3IBCDOEB7MA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECBAD+iEECBADjiIECBADIiMECBADtiMECBADSiQECBAD3iQECBADciUECBADBiYECBADmiYECBADLicECBADwicECBADVigECBAD6igECBADfikECBADEioECBADpioECBADOisECBADzisECBADYiwECBAD9iwECBADii0ECBADHi4ECBADsi4ECBADRi8ECBAD2i8ECAsDbjAECM8CAjEECGECljEECNYBKjIECEEBvjIECLUAUjMECEYAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCK8BRCKFCK8B2CKFCK8BbCOFCK8BACSFCK8BlCSFCK8BKCWFCK8BvCWFCK8BUCaFCK8B5CaFCK8BeCeFCK8BDCiFCK8BoCiFCK8BNCmFCK8ByCmFCK8BXCqFCK8B8CqFCK8BhCuFCK8BGCyFCK8BrCyFCK8BQC2FCK8B1C2FCK8BaC6FCK8B/C6FCK8BkC+FCK8BJDCFCJ8BuDCFCG8BTDGFCCoB4DGFCNkAdDKFCIgACDOFCEIAcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZwA+iEFCZwAjiIFCZwAIiMFCZwAtiMFCZwASiQFCZwA3iQFCZwAciUFCZwABiYFCZwAmiYFCZwALicFCZwAwicFCZwAVigFCZwA6igFCZwAfikFCZwAEioFCZwApioFCZwAOisFCZwAzisFCZwAYiwFCZwA9iwFCZwAii0FCZwAHi4FCZwAsi4FCZwARi8FCZwA2i8FCZsAbjAFCY8AAjEFCXkAljEFCV0AKjIFCUAA"},ai_vis:{1:"nAxoBQANogWcDNwFOAyiBTgMLwWcDPUEAA0vBcIRaAUkEqEFwhHZBWARoQVgETAFwhH3BCQSMAVxF2gF0xehBXEX2QUPF6EFDxcwBXEX9wTTFzAFUhpoBbYaogVSGtwF7hmiBe4ZLwVSGvUEthovBbEB0QGyADgBkQRoAUMBpwEgAngFLgJ2BLoDdQOYBPYACQQVAfUBvAMiBYQAggbaAQkEvAO3BUQATgECA3IEKgCpAQwEJAFKAZgBsAK4BT8C5ANEAoMGlgRcAsADSQRzAF4BZAKdA4gCIgaXAG0DywGaA84DHgbLBOkEOwHlAIwANwPPBGQCFALdBDAAuAW4A2wBWQMGAUgCfQMnBM4DbgQxA3kBggYrBJMDHgL0AXwBDANTBEgFKwDQAJIBBQHrAIYGzwAiBgsB7gDrAbkFxgDHAngBIALPASgBrAIdBogFAwXeACgEYQOIBl0COQQMAmECzgS4BSgElwN8AcwEnwGvBJEAhQZVAYIGvwMTAhkEGgYPAwgCGwVvAi0FVQGZAPUDuwL/ASkCjARPAvcDdQFNBD0BxgFpBNgDGQMcBvEDigGyA8EALgDdA9UBgwbZAhIG5AHqAcQEOgTIAJIBYQF6AhoEdQN4BbYFdQWRAsUBRwOVA7oBBgMwATUA/gGfAsoCcgUcBl8EogTyAdkCrAS3BQQFHQYxBTEEbwJrBLICZQM7AxsGgQOTAnIEsgFHAj4CYgMdBqECugVBAcgCBgVcAnkBJAMrBXYB/QAeBi4AyQIUAtcBYQOtA8gEggZOA4ID4QIoA/IDUQArALYFwQJmA4EELgMVAuoDFAQoBj4CjAMcBbQFvAFEBAgDHwICA7gFlgR0AIQAkwDeAIMGBAWEBnUFdgKHBYYGRQD/AsYBHgOGBUsErwFaAQUCIAZ+AbcFQAPOEhUEuhVNAA0VcAAiE38CBBUXAI0W3QEjFjUDrBQwABwTEQPDFRgCPhbPAE8UeAOUEzAFzRLKApwTlAFvFZUA5RM3A60UmwP1FR4BbxWtA5ETYgJiFLsAphQPBM4S5AHOEi0FbBU6A8oSUwK+FXgCgRM5A50V0gJoEzMBZxYmARYWfgE0FpADLBN7Aw4VKQTIEkIDoBVcAdwV4QO6FKYALhMXAs4VGgOVExIElRN2BLMT0wJxFQcBEBSSAAAUlAO6FbkByRL+AGIVKgBzFhQDExM5AckSdwGUE4QFoBPaAEsU4QMyE+QDyBM7ATETpwHNEoUFMBN5BTITSwTOEnYEBBTsAAgWgQAXFsMClBOmA8wSLwDNEq8DJxZUAsUVyABbFFMAgRaBASwTPwAwE8QAhxOCAHcVEQQJFdIDMhOvBJAT9gHREpQAgxanApUT1QQcFc8AzhLTBDETEgVYE8kCjRY/Ao8TKgAnFuYByRV9AxQVdQN6GDQA3xh2AEQZNAB7GJ0A3hjWAEQZnQB7GAgB3hg9AUMZBAF7GHQB2ximAUMZZAF9GN0B4hgTAj8ZvwF8GEgC2hiBAj8ZaAJ7GLQC3RjrAkEZwQJ7GB8D3RhUA0MZHwN7GIsD2xi9A0EZfgN8GPQD4hgpBEAZ1gN9GF0E3BiXBEAZewR8GMYE3hgDBUEZ0gR9GCsF4Bh0BUEZLQV9GIUFQxmFBd8YIwBJGSkESRkTAlYemAK2GlQBbRz2AtEbfQCTHs4BURqHALIaVwPsHTf/8RkUBHYaMAAfHLYANiA2AbcaIwLsHBgA1B8mArIfxQApIE0DYR/z/8AeRgDvGeQCGR5eA68eCv+wHWgDVR54AfYemgCoG6oEPx2JAzMe3wFLHTkA+iBkA1AeHf/xGSYCphs/AVYaXALxHv4AbhxUAfQevP62HmYBuB/PAREeQwLDGjEAhRwkABIfWQFdIIsBzxyVA50e6wK3HnX/9hszAtceIQJTGpYBzx8IAAkgqwFbGhIEbhxfA9McFARRGt8AkSBcA1EaOQFrHK4E8B2mAkof8f4nH0EAqxtbA0oalQNTIJICDSDpAnUg5QHjHGsAIxxCAKQb7wJvHLkBdRyRAt8d6v6cHrEApxuBAh0ceAK3GroB7hloAXkc9QDmHuD/3xk1AI0fWwBpHxAB8BmCAiYaMgDPHQgD7hmeALoehgKxILwDpxs/BIEfR/81Ha0AgB5PA48dyQPPHRoEphumAacbEgVYHR8EDB84/9sgBgMYINIABRzOAqEbDwL0Hr0BoRrBA/odvgO2GvIAVhr4AbUakwBjHrQDWhuYA20cFQXvGbMDARuhAz8hGwQsHqD+rhvaALUa8wJTGsAC8B+GAg4cDARGILEDfx4TAUEbCwRrHCMCGh3cA3Ic0gMyH5b/Th+wAGggEwTVIBkECxwwA+0ZBAE3HvsCCxzcAY4eov6jH3EBDRycAw0cFwF1HjQCChyDBNkfKgG3GowCeRyIABshwAP0H24AQB4VBC8gJQKqH6T/rhvTA9UaFwSYIEUCuiCmAr4dnv5tHEMEURonAwocewEJHAMF0BzDAHMg+ALuGUoD7xnJAboQrwCcDw8EKRCoAD0PsAMNDisCFxARAXQOAAJ0D5IAkw9fAlgObQI7Dx4EmRCWAwAQ/wOyDpcCEhA5AN0NFgHFDqADzw9zAOYQdwHDD6kBbxAZAgMOKAPGDZEDPg8gApsN0ALpDiQAYQ7iAscOOwILDuEDew0SAbcPmwN+DtkAchCoAXMOSgMFDrUCFRBuAcQQ2QHYDhMEdRDqAKQNvwBCDh4BxBA5AwEQRwMaENwBLQ5FAM8PygAgD3UCbhBsABwPiwBbEDkDsg8GAkUQwAPhEBABvA1tAkcPIgAVDsUA6Q7iAVsPywGODi0AZA6GAMYOmQBzDgAEQg6VA6UPIQAHEEMC4Q15AJgNNQOBEEkBAQ3lARoJUgOdDCgCOQm5AZ8MhwI8DCkAfAkYAqIMuAM9Ce8CsgrNAbAMGgQ0DH0AqAhuAw0L3gH3CGYBcAoRAgMNMQDFCgEBXgrqAIcJ6ADCDNcAOQyCAjgMTwOQDI8AWgmDAkgLsAOjCsgCxQgRA54MTwMlC0UD9whtApwKkgAyCzgCAQ20AvIKAgQCDY8DjgpaARkJGgLRCNQBmwmuAYYMdQGoCEMCvgouA5ELWQOeDOgCDw0JAQENSwIzDNgAoAzKAQML0wI5DK8D9AsVBFsIKQPHDDsB9AkuAFMMEwTtCnEBuglGAaMMMQA2CJ4DCQgQBJUIyAMuCkYBWQlRAe4IvgJMCq0Bbwv3AkALGAS0C7cDLwxHAR8J+ACCCm4CAQ0fA0gJjQBMC5UCOAzrAjgMGAICDZQAbAoxADYMsgF4CS4A8QnpACkKigDdCpcDAAm1A90IFgQCDYEBuAmIANsKVAIHDQYEeAwJAWwIGASXCxUEhQi1AloRNAC/EXsAJBI0AFsRnQC/EdgAJBKdAFsRCAG/ET0BIxIIAVwRdAG/EagBIhJ0AVwR3QG+ERQCIhLdAVsRSAK/EX8CIxJIAlwRtAK/EeoCIhK0AlwRGgO/EVEDIhIbA1wRegO+EbQDIhJ6A1wR0gO+ERYEIRLPA78RJgAiEh8EWxEhBAkXNABuF3sA0xc0AAoXnQBuF9gA0xedAAoXCAFuFz0B0hcIAQsXdAFuF6gB0Rd0AQsX3QFtFxQC0RfdAQoXSAJuF38C0hdIAgsXtAJuF+oC0Re0AgsXGgNuF1ED0RcbAwsXegNtF7QD0Rd6AwsX0gNtFxYE0BfPA24XJgDRFx8EChchBA==",2:"5AywBVQMsAVUDCAF5AwgBQgSrwV7Ea8FexEiBQgSIgW3F68FKhevBSoXIgW3FyIFmhqwBQoasAUKGiAFmhogBbsFNAR8BkAA+wQ4AMwFbgV1BEgB0AVWAS8CkQO7BZYD1gXZAYsDDgTFASwDHAanAh4DXATPAnEFwQEhApECiwHzA08CqgO6AoMGggOLBTwAfAMMAuAArAHAA28EBQLtBHIDLQMeBNEBRAGKAm4GPwK9AfsDIAFDAXEGbQXQBc8A3wGcAhcFrAAhBg4FIAY+A4YBiwOsBL4BbgRBAFsCBwRWAgICcwG4AQUGSQC5BfYCAQKTAWsGuwEmAg0DNQTHADgDwAOGAoAEHgONARUBHwIBBNkDCAPmBIcC/wS5BdEEnwORAZoAtACxA4gD5QQyAY4D5wTnAXIEaQY8AYMG3gJaADwASgTCAmoGwQCnBLkA6AICAtAAQgA+Ab8AigExAYMGJwQhBt0DhQbLBH4EQAKzACYBHAQ9AzkCbgUKBEoBIgZ7BF0DaAVYAQEDxAVXAjkBRgB8EwoFohOPAboUmAPAFQICexOaBKATswJMEywDhxYNAioUlQN+FD8AjRVLADsWBQHlEnoE0xJUAXkTrAMEFvIClhX4ALMVmgI9FYcDSxMhAZEVLgN/FqkCHhayAeUSQQB4EyQC2BJjAv0VkgDYEugBfBN4BZYV9AM1E6sBthVtAeYS9QQIFS4AfRZ3ATQTogJvE6QAKBSpAPwVnwN/FP8DfBMkBFkWOwPnEv0DDBUSBB8WVQLlEnAF0hL2AnoTNgDfEoEDsRSnANATBgHPEzgDMBW5AN0SxgCNGEIA3BiqAIEY4gAlGTIBlhhkASwZrwGVGOcBKhkvApUYbgIrGbEClRjyAisZLwOUGHEDJhmoA5MY8APmGF0Efxh7BO0Y7gSBGP4E7Bh0BSoZOQCBGHUFShlYBUcZuQBHGbIEPhkcBDsgNAPvIIgD3R7AAVkcigRiHLoDPBxHANYeeP/ZHWcDqBs2Ak0e2AFAGvICwiAEA7scLgBfG5gDMB/D/54a5QF9HiL/0x/UAQoaGQLPG48AZR84/6cbpAFlHz4AoR7GAEUatAC8G4sE+Rn5A28cBwXnGVwAyRspA2sctAEcIMUC9xmdAqUcsgDsGVQDrx/C/wkcYQETHCMExR0FBIobEgQpHNMAIh2pALAa4ACXGl8BCByIAokf1AD4H08CIyEIBKgbvgKxGv8C/RkOAfMd4wKtGxAB4B9aADwgcAGWIH4CBBsJBFsagwMHHPMBChz9BA8g5wD8HtX+Zh5dA3oeUQGaGm8CaiD3AWkdngOsHBYEIB5fAmEczwJyHC4B1hqPA4ogDAR9GggEFh+nAEcaMgBrHEAC5BycA9cdqv5YHEMDtR5JAqUbBwXkG6UDrR9UAbMaTAD3HR3/ix7SAgYfNQFsHqX+Ox02ANYeLgBaIKMDQh7wAzgdDgQIGpQBCw7CAnwQlACMEPQBNw4CAdEPjQMfEJIBDxAqAqMPywGGD00C7A2uA4MPKgCcDQEBPBAbAakOqQDMEIUBChD2A7QQRANYDkoAiw4MAuUNjwCLDxYEgw6ZAs0QAQEIDj0C+w4aBG8QrQMMEEcAGA/qAaoNNwP/DmcC6A4qANkPtQBwDn4DVQ+xA2cO/QMqEDgDog2nAtgOqwNDDiADQQ+PAFIMqALpDAIEXAqgAScIEgRiCCUD6QquAVAMUgDDCjQBrwkaAR0LIQL1CJMCjwqgAmQLKAM2CKADjQmPAY4IoAKcCJ8Dkwq5ANEKEQPrCoQC+giiAXUJQgBRDCEC9QmtAIUKGwK8Cw8EVgwPBFAMkAHOCBsCFwsQBDYJ/gLmDEIAZgkAAlkJdALxCTcA5QzLAMkIDQQLCY0DUgyfA00LsgPoDH4D5gzkAaoLkQPnDHACbQpEAOgM+QIiCSkBTwz1AMwIGgNSCbMAOQojAVALsAJSDCgD4gqMA+UMVwFsEUIAuxGoAGER4gAEEi8BdRFkAQoSqwF0EecBCRIqAnQRbgIJEqoCdBHyAgkSIwN0EXUDDBKTA1gR/wO6Ef8DCRI4ACYSuAAiEgoEGxdCAGoXqAAQF+IAsxcvASQXZAG5F6sBIxfnAbgXKgIjF24CuBeqAiMX8gK4FyMDIxd1A7sXkwMHF/8DaRf/A7gXOADVF7gA0RcKBA==",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AAB+iEA/OwAjiIA/McAIiMA/JgAtiMA/GcAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/DQCRCKB/PEB2CKB/JABbCOB/CIBACSB/LQAlCSB/FYA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/cgD+iEB/XkDjiIB/e4CIiMB/T8CtiMB/YUBSiQB/dgA3iQB/VEAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VoFaAmB/VoF/AmB/VoFkAqB/VoFJAuB/VoFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/UcFOB6B/SEFzB6B/UUFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/SIFRCKB/YUE2CKB/aUDbCOB/aQCACSB/aQBlCSB/cgA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/qwGiggB/qwGHgkB/qwGsgkB/qwGRgoB/qwG2goB/qwGbgsB/qwGAgwB/qwGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/mAGWh0B/oID7h0B/pACgh4B/o0CFh8B/nkDqh8B/sQFPiAB/qwG0iAB/qwGZiEB/pwG+iEB/hIGjiIB/h8FIiMB/u4DtiMB/qkCSiQB/noB3iQB/o0AlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/pAHQAiB/pAH1AiB/pAHaAmB/pAH/AmB/pAHkAqB/pAHJAuB/pAHuAuB/pAHTAyB/pAH4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/hcD9B+B/sYEiCCB/pAHHCGB/pAHsCGB/kEHRCKB/mMG2CKB/icFbCOB/rsDACSB/lIClCSB/hoBKCWB/kQA3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/9AH9gcB/9AHiggB/9AHHgkB/9AHsgkB/84HRgoB/84H2goB/9AHbgsB/9AHAgwB/84HlgwB/84HKg0B/84Hvg0B/9AHUg4B/88H5g4B/5kHeg8B/5gHDhAB/88HohAB/9AHNhEB/84HyhEB/84HXhIB/84H8hIB/84HhhMB/84HGhQB/9AHrhQB/7EHQhUB/6YH1hUB/9AHahYB/9AH/hYB/84HkhcB/84HJhgB/88HuhgB/84HThkB/84H4hkB/84HdhoB/84HChsB/88HnhsB/9AHMhwB/8sHxhwB/w4HWh0B/2ACPiAB/5QE0iAB/9AHZiEB/70H+iEB/xsHjiIB//8FIiMB/5kEtiMB/x0DSiQB/7sB3iQB/6UAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC/9AHQAiC/9AH1AiC/2gFaAmC/64D/AmC/64DkAqC/64DJAuC/yEGuAuC/4IETAyC/64D4AyC/64DdA2C/08ECA6C/78EnA6C/1IDMA+C//wCxA+C/1YDWBCC/84E7BCC/zoEgBGC/64DFBKC/64DqBKC/64DPBOC/64D0BOC/7QDZBSC/+0D+BSC/xgDjBWC/5gDIBaC/8QFtBaC/+ADSBeC/64D3BeC/64DcBiC/64DBBmC/64DmBmC/9YDLBqC/64DwBqC/64DVBuC/0oF6BuC/54EfByC/0QDEB2C/0EDiCCC/3wFHCGC/9AHsCGC/34HRCKC/5kG2CKC/1IFbCOC/9sDACSC/2UClCSC/yMBKCWC/0cAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCANAHiggCAKgFbgsCAJgEvg0CAF8CohACAGECahYCACIDnhsCAG8C7h0CAAgD0iACAI4GZiECAL0H+iECABsHjiICAP8FIiMCAJkEtiMCAB0DSiQCALsB3iQCAKUAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCALkHQAiCALcG1AiCAFgCJAuCAI8CuAuCAGgCVBuCAFgCOB6CAFgCiCCCAIwCHCGCAGMHsCGCAH4HRCKCAJkG2CKCAFIFbCOCANsDACSCAGUClCSCACMBKCWCAEcA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUF9gcCAX8HiggCAaICbgsCAUQD7h0CAaoC0iACAT8DZiECAbkH+iECARsHjiICAf8FIiMCAZkEtiMCAR0DSiQCAbsB3iQCAaUAlP+CAYgAKACCAdQAGAeCAcICrAeCAbkHQAiCAWcDuAuCAWgCdA2CAVkCCA6CAVgCnA6CAVkCZBSCAacD+BSCAT8DEB2CASQDpB2CAXIDHCGCAT4EsCGCAX4HRCKCAZkG2CKCAVIFbCOCAdsDACSCAWUClCSCASMBKCWCAUcA3v8CAikBcgACAgYBYgcCAnUF9gcCAnUEGhQCApACrhQCAj0HQhUCAmECWh0CAoEEZiECAlUF+iECAhsHjiICAv8FIiMCApkEtiMCAh0DSiQCArsB3iQCAqUAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDApsF/AmDApsC7BCDAlgCZBSDAqAE+BSDAgkEEB2DAiQDYB+DApsCsCGDAjUGRCKDApkG2CKDAlIFbCODAtsDACSDAmUClCSDAiMBKCWDAkcA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA3UF9gcDA1gCsgkDA2AC5g4DA2wCeg8DA88CrhQDA68CWh0DA1gCFh8DA2kCZiEDA3wC+iEDA6sGjiIDA/8FIiMDA5kEtiMDAx0DSiQDA7sB3iQDA6UAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDA5wC/AmDAwcFYB+DAwEFsCGDAwsDRCKDA5MG2CKDA1IFbCODA9sDACSDA2UClCSDAyMBKCWDA0cA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBFwDsgkDBF8ERgoDBJwDahYDBGICFh8DBG4Eqh8DBJID+iEDBMcDjiIDBP8FIiMDBJkEtiMDBB0DSiQDBLsB3iQDBKUAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBFwCQAiDBFgC1AiDBFgCaAmDBEcD/AmDBIIHkAqDBM0CJAuDBFgCuAuDBFgCTAyDBFgC4AyDBFgCdA2DBKkCCA6DBO8CnA6DBFgCxA+DBFgCWBCDBPgC7BCDBJQCgBGDBFgCFBKDBFgCZBSDBG0CjBWDBFkCIBaDBKsDtBaDBGECSBeDBFgC3BeDBFgCLBqDBFgCwBqDBFgCEB2DBFgCpB2DBFgCOB6DBFgCzB6DBEsDYB+DBHkH9B+DBMQCiCCDBFgCHCGDBFgCsCGDBGECRCKDBNwF2CKDBFIFbCODBNsDACSDBGUClCSDBCMBKCWDBEcA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBUYGiggDBUYGHgkDBVMGsgkDBc8HRgoDBbMH2goDBUcGbgsDBcgEvg0DBWQEUg4DBbMG5g4DBdoFeg8DBdgFDhADBbIGohADBTMEGhQDBXoCrhQDBQAGQhUDBdsF1hUDBf8GahYDBVYDWh0DBQcG7h0DBUYGgh4DBVQGFh8DBc8Hqh8DBa8HPiADBUYG0iADBUYGZiEDBTcG+iEDBckGjiIDBf8FIiMDBZkEtiMDBR0DSiQDBbsB3iQDBaUAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBQIHuAuEBVgCCA6EBa8GnA6EBdAHMA+EBdAHxA+EBdAHWBCEBYIGZBSEBdUE+BSEBdAHjBWEBdAHIBaEBYYFVBuEBVoC6BuEBVgCfByEBVgCEB2EBaoDpB2EBdAHOB6EBdAHzB6EBdAHYB+EBdAH9B+EBdAHiCCEBdAHHCGEBdAHsCGEBX4HRCKEBZkG2CKEBVIFbCOEBdsDACSEBWUClCSEBSMBKCWEBUcA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBqYFAgwEBlICvg0EBkoFUg4EBrsH5g4EBrsHeg8EBrsHDhAEBrsHohAEBhsFXhIEBlIC8hIEBn8ChhMEBn8CGhQEBlcDrhQEBqYHQhUEBrsH1hUEBrsHahYEBjkEJhgEBnMCuhgEBn8CThkEBn8CChsEBnMCnhsEBh4GMhwEBh4GxhwEBkEGWh0EBrsH7h0EBrsHgh4EBrsHFh8EBrsHqh8EBrsHPiAEBrsH0iAEBrsHZiEEBqgH+iEEBgkHjiIEBu8FIiMEBo0EtiMEBhUDSiQEBrYB3iQEBqQAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBiwGTAyEBswD4AyEBrcDdA2EBv4FCA6EBhcHnA6EBhcHMA+EBhcHxA+EBhcHWBCEBhcH7BCEBuUFgBGEBqwDFBKEBtQDqBKEBkMGPBOEBmIG0BOEBmMGZBSEBhcH+BSEBhcHjBWEBhcHIBaEBhcHtBaEBmcFSBeEBokD3BeEBiEEcBiEBmIGBBmEBmIGmBmEBmEFLBqEBogDwBqEBiQEVBuEBrEG6BuEBhcHfByEBhcHEB2EBhcHpB2EBhcHOB6EBhcHzB6EBhcHYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBs0GRCKEBv0F2CKEBtQEbCOEBoADACSEBi0ClCSEBggBKCWEBkAA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB+gF+iEEB20FjiIEB5QEIiMEB4MDtiMEB2ACSiQEB1IB3iQEB34AlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB18ERCKEB9kD2CKEBxsDbCOEB0ACACSEB2YBlCSEB6oA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECAkD+iEECMoCjiIECFoCIiMECM4BtiMECDkBSiQECK4A3iQECEEAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCJ0BRCKFCGwB2CKFCCUBbCOFCNUAACSFCIQAlCSFCD8AcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZoA+iEFCY4AjiIFCXgAIiMFCVwAtiMFCT4A"}},Du={1:2.42,2:3.12};var Fu=6,wo=2*Math.PI/Fu,ur=8,cl=.95,hl=.1,ll=.1,xv=`attribute vec4 aD; varying vec2 vU; varying vec4 vC; varying float vR;
uniform float uT,uAge,uDot,uPx,uScan,uAmp,uBlack; uniform vec4 uRing[${ur}]; uniform vec3 uPtr; uniform vec2 uX;
const vec3 DEEP=vec3(.030,.115,.76), BLUE=vec3(.043,.231,1.), SKY=vec3(.14,.58,1.), CYAN=vec3(.16,.82,1.);
float h1(float n){ return fract(sin(n*127.1+3.7)*43758.5453); }
void main(){
  bool sea=aD.z>0.; vec2 o=aD.xy, mv; float id=aD.w, age=uAge-(o.x-uX.x)*uX.y-id*${hl.toFixed(2)};      // seconds since the front passed
  // one long swell, a shorter one across it, a slow one from the side
  float a1=o.x*.0205+o.y*.012-uT*${(2*wo).toFixed(5)}, a2=o.x*.046-o.y*.030-uT*${(3*wo).toFixed(5)}+1.3, a3=o.x*.010+o.y*.050+uT*${wo.toFixed(5)}, h=.58*sin(a1)+.28*sin(a2)+.14*sin(a3);
  mv=vec2(.58*cos(a1)*4.2+.28*cos(a2)*2.,h*uAmp); float glow=0.;
  for(int i=0;i<${ur};i++){ vec4 c=uRing[i]; if(c.w<=.004) continue; vec2 d=o-c.xy; float l=length(d), e=(l-c.z)/(11.+c.z*.05), g=exp(-e*e)*c.w; glow+=g; mv+=d/max(l,1.)*g*4.5; mv.y+=g*5.5; }
  float s=(o.x+o.y*.25-uScan)/15., k=exp(-s*s)*(s>0.?1.:.0)+exp(-s*s*.22)*(s>0.?0.:1.); glow+=k*.95; mv.y+=k*6.;      // the signal: sharp in front, with a tail
  vec2 d=o+mv-uPtr.xy; float l=length(d), g=uPtr.z*exp(-l*l/760.); mv+=d/max(l,.01)*g*14.*smoothstep(0.,7.,l); glow+=g*.75;
  float q=.5+.5*h, tw=pow(max(0.,sin(uT*(1.+step(.45,id))*${wo.toFixed(5)}+id*44.)),70.), r, a=1.; vec3 c=mix(DEEP,BLUE,smoothstep(.05,.5,q)); c=mix(c,SKY,smoothstep(.62,1.,q)); glow=min(glow,1.25);
  if(sea){ a=aD.z*max(1.-uBlack,smoothstep(.25,1.3,age))*clamp(.40+.52*h+.75*glow,.16,1.); r=(.80+.62*max(h,0.)+.9*glow)*mix(.75,1.,aD.z); c=mix(c,SKY,.35); }
  else {
    float in_=max(1.-uBlack,smoothstep(.22,1.1,age)), up=clamp(age/(.50+.34*h1(id)),0.,1.); mv*=in_;
    mv+=vec2((h1(id+2.)-.5)*22.,14.+34.*h1(id+5.))*4.*up*(1.-up)*(.35+.65*h1(id+7.));      // the leap out of the black letter
    r=uDot*(.795+.205*h)*(1.+.18*min(glow,1.)+.30*tw); glow+=tw+1.1*exp(-pow((up-.72)/.24,2.))*step(up,.999);
    if(uBlack>.5){ r=mix(uDot*1.42,r,smoothstep(0.,.30,age)); c=mix(vec3(${Vn.toFixed(4)}),c,smoothstep(.03,.26,age)); glow*=smoothstep(.05,.3,age); if(age<0.) r=0.; }      // (uBlack: it comes out of the black word)
  }
  c=mix(c,CYAN,clamp(glow,0.,1.)*.86);
  float m=uPx*.62, R=max(r,m); a*=(r/R)*(r/R); vR=R; vC=vec4(c,a); vU=position.xy*(R+uPx);      // finer than a pixel: fainter, not smaller
  gl_Position=r<=0.||a<=.004?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(o+mv+vU,0.,1.);
}`,Av=`varying vec2 vU; varying vec4 vC; varying float vR; uniform float uPx,uOp;
void main(){ float l=length(vU), a=smoothstep(uPx*.6,-uPx*.6,l-vR)*vC.a, b=smoothstep(1.9,3.4,vR/uPx); vec2 n=vU/vR; vec3 c=vC.rgb;
  c+=b*((1.-c)*.55*smoothstep(.60,.05,length(n-vec2(-.30,.36)))-c*.20*smoothstep(.55,1.35,length(n-vec2(-.30,.36))));      // a small ball, where there are pixels enough to show one
  gl_FragColor=vec4(clamp(c,0.,1.)*a,a)*uOp; }`,bv=fi+jt+`varying vec2 vQ; uniform float uPx,uOp,uAge; uniform vec2 uX;
void main(){ float age=uAge-(vQ.x-uX.x)*uX.y-h21(floor(vQ/3.1))*${hl.toFixed(2)}, a=smoothstep(-uPx*.55,uPx*.55,sdAt(vQ))*smoothstep(.07,.03,age); gl_FragColor=vec4(vec3(${Vn.toFixed(4)}),1.)*a*uOp; }`,yv="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Ru=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return new Int16Array(t.buffer)};function _v(i,e,t,n,s){let r=e.head.ink,a=Tu[n],o=Ru(a[s]),c=Ru(a.sea),h=o.length/2,f=c.length/3,u=h+f,d=C=>({value:C}),l=new Float32Array(u*4),x=11,E=(C=1,k)=>{x=x*16807%2147483647;let z=x/2147483647;return k===void 0?z*C:C+(k-C)*z};for(let C=0;C<f;C++)l[C*4]=c[C*3]/20,l[C*4+1]=c[C*3+1]/20,l[C*4+2]=c[C*3+2]/2e3,l[C*4+3]=E();for(let C=0;C<h;C++){let k=(f+C)*4;l[k]=o[C*2]/20,l[k+1]=o[C*2+1]/20,l[k+2]=0,l[k+3]=E()}let m=new pn;m.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aD",new zt(l,4)),m.instanceCount=u;let p={uPx:d(1),uOp:d(1),uAge:d(0),uX:d(new st(r[0],cl/(r[2]-r[0])))},b={...p,uT:d(0),uDot:d(Du[s]),uScan:d(-1e4),uAmp:d(7.6),uBlack:d(1),uRing:d(Array.from({length:ur},()=>new ct(0,0,0,0))),uPtr:d({x:0,y:0,z:0})},T=e.sdf?It(bn(r[0]-4,r[1]-3,r[2]+4,r[3]+3),ei({...p,tSdf:d(e.sdf),uSdf:d(qi(e))},bv,yv)):null,B=It(m,ei(b,Av,xv));B.renderOrder=1;let D=ll+cl+hl+1,w=[r[0]-34,-78,r[2]+70,138],g=()=>({t:0,rings:[],next:.5,scan:-1,last:0,px:0,py:0,on:0,rx:-1e3,ry:0,wait:0,once:!1,turn:0}),_=g(),R=(C,k,z)=>{_.rings.length>=ur&&_.rings.shift(),_.rings.push({x:C,y:k,r:0,w:z})};return{build:D,cool:1,lead:.3,mode:"deflate",tail:0,pivot:T?[T,B]:[B],flat:[],reset(){x=97,_=g(),b.uBlack.value=1,b.uScan.value=-1e4,b.uRing.value.forEach(C=>C.set(0,0,0,0)),b.uPtr.value.z=0},busy(){return!i.calm},settle(){b.uBlack.value=0,_.t0=-9,_.t=2.2,_.next=3.2},hello(){_.t0=_.at,_.next=2.4},reach(){return w},dirty(){return _.once?[]:null},update(C,k){let z=!!C.still,O=C.t,L=C.ptr;if(p.uPx.value=1/Math.max(.05,i.pr*C.s),p.uOp.value=C.exiting?1-C.ink:1,z){_.once=_.drawn,_.drawn=!0,p.uAge.value=1e3,b.uT.value=2.2,T&&(T.visible=!1);return}_.at=O,p.uAge.value=O-(_.t0===void 0?ll:_.t0),T&&(T.visible=O<ll+cl+.3),_.t+=k,b.uT.value=_.t;let V=L.on&&!C.exiting,ne=1-Math.exp(-k*16);if(V&&_.on<.02&&(_.px=L.x,_.py=L.y),_.px+=(L.x-_.px)*ne*(V?1:0),_.py+=(L.y-_.py)*ne*(V?1:0),_.on+=((V?1:0)-_.on)*(1-Math.exp(-k*(V?9:4.5))),Object.assign(b.uPtr.value,{x:_.px,y:_.py,z:_.on<.004?0:_.on}),_.wait-=k,V&&_.wait<=0&&Math.hypot(L.x-_.rx,L.y-_.ry)>34&&(R(L.x,L.y,_.rx<-900?1:.72),_.rx=L.x,_.ry=L.y,_.wait=.16),V||(_.rx=-1e3),O>D){let Q=_.t%Fu,re=_.f;if(_.f=Q,re<.5&&Q>=.5&&(_.scan=0),re<3.1&&Q>=3.1&&!V){let $=Math.floor(h*.37);R(o[$*2]/20,o[$*2+1]/20,1)}}_.scan>=0&&(_.scan+=k/1.25,b.uScan.value=go(r[0]-60,r[2]+110,_.scan),_.scan>=1&&(_.scan=-1,b.uScan.value=-1e4)),_.rings=_.rings.filter(Q=>(Q.r+=215*k,Q.w*Math.exp(-Q.r/150)>.02));for(let Q=0;Q<ur;Q++){let re=_.rings[Q];re?b.uRing.value[Q].set(re.x,re.y,re.r,re.w*Math.exp(-re.r/150)*Dt(re.r/14)):b.uRing.value[Q].w=0}},dispose(){m.dispose()}}}var Iu=i=>({kind:"dots"+i,flat:!0,tex:[],make:(e,t,n,s)=>_v(e,t,n,s,i)}),F_=Iu("1"),Pu=Iu("2");var ul=1.75,Ts=2.3,Lu=.5,Ev=30,Mv=.3,wv=48,Uu=`
uniform vec2 uIgn; uniform float uBurnR;
float burnD(vec2 p){ return distance(p,uIgn)+(fbm2(p*.07)-.5)*46.; }
`,Cv=jt+fi+Uu+`
uniform sampler2D tPrev; uniform vec4 uR; uniform vec2 uRes, uWind; uniform float uT,uDt,uPow,uGust,uFresh,uOut,uCeil,uSmk,uLow,uTall; uniform vec3 uPtr; varying vec2 vUv;
vec2 curl(vec3 q){ const float e=.3; float n=vn3(q); return vec2(vn3(q+vec3(0.,e,0.))-n, n-vn3(q+vec3(e,0.,0.)))/e; }
void main(){
  vec2 p=uR.xy+vUv*uR.zw;
  vec4 here=texture2D(tPrev,vUv);
  // a young flame climbs smoothly; higher up it speeds up and the air tears at it
  float tw=smoothstep(.03,.3,here.a);
  vec2 v=vec2(0.,(100.+75.*tw)*mix(.5,1.,smoothstep(0.,.15,here.r)));      // and what has cooled to smoke slows down
  v+=curl(vec3(p.x*.03,(p.y-uT*90.)*.03,uT*.6))*62.*(.3+.7*tw);
  v+=curl(vec3(p.x*.085+7.,(p.y-uT*125.)*.085,uT*1.1))*24.*tw;
  float dp=distance(p,uPtr.xy), near=exp(-dp*dp/(85.*85.))*uPtr.z;
  v+=uWind*near;
  vec4 f=texture2D(tPrev,vUv-v*uDt/uR.zw);
  float heat=f.r, smoke=f.g, age=min(f.a+uDt,4.);
  // it loses heat at a steady rate, which is what pulls a tongue to a point; drifting cold patches cut pieces off
  float cn=vn3(vec3(p.x*.05,(p.y-uT*36.)*.05,uT*.85));
  float sd=sdAt(p); vec2 g=sdGrad(p);
  float ins=smoothstep(-.6,1.,sd);
  // the small flame asked to stand tall (uTall, from E.vars.fire) keeps its heat longer, so its tongues are drawn out, and
  // the air cools them more and more on the way up, so each ends in a point at its own height, well under the ceiling.
  // Only in the open: in front of a letter a flame stays as short as ever, so the word can still be read
  float tl=uLow*uTall*(1.-.85*ins);
  heat=heat*exp(-uDt*.9)-uDt*((.72-.4*tl)+(3.1-1.1*tl)*cn*cn+1.2*(1.-.5*tl)*smoothstep(.22,.55,age)+.55*uLow*(1.-uTall)+2.6*tl*smoothstep(uCeil-15.-41.*uTall,uCeil-14.,p.y));
  // fuel: the letters behind the front, most of all the edges that face up
  float bd=burnD(p), on=step(.5,uBurnR);
  float lit=smoothstep(uBurnR,uBurnR-9.,bd)*on;
  float fresh=exp(-max(uBurnR-bd,0.)/80.)*uFresh;                        // it burns hardest where it has only just caught
  float top=smoothstep(.1,.75,-g.y)*smoothstep(6.5,.8,sd)*ins;
  float face=smoothstep(1.,4.,sd);
  float tg=smoothstep(.26,.72,vn3(vec3(p.x*.11,p.y*.03,uT*2.4)));
  float fl=.55+.45*vn3(vec3(p.x*.3,p.y*.2,uT*7.));
  float lk=smoothstep(.6,.88,vn3(vec3(p.x*.085,p.y*.085,uT*1.7+7.)));
  float vig=smoothstep(.2,.8,vn3(vec3(p.x*.032,3.7,uT*.75)));           // some stretches burn harder than others, and it wanders
  // the flare is ragged, strong here and out there; the small flame it settles to burns evenly along every top edge
  // (standing tall it is ragged again, or every tongue would be as high as the next)
  float lw=uLow*(1.-.7*uTall);
  float m1=mix(.4+.8*tg,.74+.34*tg,lw), m2=mix(.6+.8*vig,.86+.28*vig,lw), m3=mix(.74+.8*fresh,1.,uLow);
  float src=lit*uPow*fl*(top*m1*m3*m2+face*lk*.14*(1.-.6*uLow))*(1.+.9*uGust*near);
  src=min(src,1.5);
  float isSrc=step(max(heat,.04),src);
  heat=max(heat,src); age*=1.-isSrc;
  // smoke: what is left when a flame goes out, and a thread from the ink that is about to catch
  smoke=smoke*exp(-uDt*1.15)+uDt*(3.4*uSmk*smoothstep(0.,.07,heat)*smoothstep(.3,.1,heat)*smoothstep(.16,.4,age)
        +.55*ins*smoothstep(uBurnR+34.,uBurnR+2.,bd)*(1.-lit)*uPow*on
        +4.2*uOut*top*lit*(.3+tg));                                            // and it smokes as it goes out
  // the light it throws on the page: the flame, spread wide by blurring it again every step
  float sq=5.5*sqrt(uDt*60.); vec2 o1=vec2(sq,sq*.45)/uRes, o2=vec2(-sq*.45,sq)/uRes;
  float gl=(texture2D(tPrev,vUv+o1).b+texture2D(tPrev,vUv-o1).b+texture2D(tPrev,vUv+o2).b+texture2D(tPrev,vUv-o2).b)*.25;
  float dk=exp(-uDt*(2.4+5.5*uLow));                                    // a small flame lights only the paper right beside it
  float glow=gl*dk+(1.-dk)*min(heat,1.)*2.2;
  vec2 eb=min(vUv,1.-vUv)*uR.zw; float ed=min(eb.x,eb.y);
  heat*=smoothstep(0.,8.,ed); smoke*=smoothstep(0.,14.,ed); glow*=smoothstep(0.,18.,ed);
  // a small flame stays under a low ceiling, so only that strip of the page has to be painted again
  float cz=smoothstep(uCeil+2.,uCeil-14.,p.y); heat*=cz; smoke*=cz; glow*=smoothstep(uCeil+4.,uCeil-26.,p.y);
  gl_FragColor=vec4(max(heat,0.),clamp(smoke,0.,1.),max(glow,0.),age);
}`,Sv=jt+fi+`
uniform sampler2D tFire; uniform vec4 uR; uniform float uT; varying vec2 vUv;
// one sheet of flame: a crisp edge, deep orange where it is thin, yellow where it is thick
vec4 sheet(float h,float k){
  vec3 c=mix(vec3(.86,.2,.012),vec3(1.,.42,.02),smoothstep(.2,.42,h));
  c=mix(c,vec3(1.,.66,.08),smoothstep(.38,.66,h));
  c=mix(c,vec3(1.,.87,.36),smoothstep(.62,.95,h));
  c=mix(c,vec3(1.,.97,.8),smoothstep(.95,1.4,h));
  float al=smoothstep(.15,.27,h)*mix(.62,.93,smoothstep(.22,.7,h))*k;
  return vec4(c*al,al);
}
void main(){
  vec2 p=uR.xy+vUv*uR.zw;
  vec2 w1=vec2(vn2(vec2(p.x*.2,p.y*.12-uT*15.)),vn2(vec2(p.x*.2+31.,p.y*.12-uT*15.)))-.5;
  vec4 f=texture2D(tFire,vUv+w1*vec2(6.,7.)/uR.zw);
  vec2 w2=vec2(vn2(vec2(p.x*.12+9.,p.y*.075-uT*10.)),vn2(vec2(p.x*.12+57.,p.y*.075-uT*10.)))-.5;
  vec4 f2=texture2D(tFire,vUv+(w2*vec2(10.,11.)+vec2(3.,-2.))/uR.zw);
  float h1=f.r*(.5+fbm2(vec2(p.x*.26,p.y*.075-uT*8.5)));
  float h2=f2.r*(.45+.9*fbm2(vec2(p.x*.15+40.,p.y*.055-uT*6.)));
  vec4 back=sheet(h2*.9,.7); back.rgb*=vec3(.97,.8,.62);
  vec4 fc=sheet(h1,1.); fc+=back*(1.-fc.a);
  // over the dark letters a flame adds its light rather than hiding them, and its foot burns blue
  float ins=smoothstep(-.5,1.5,sdAt(p));
  fc.a*=mix(1.,.45,ins);
  fc.rgb+=vec3(.07,.15,.5)*smoothstep(.07,.01,f.a)*smoothstep(.25,.6,f.r)*ins*.5;
  vec3 rgb=fc.rgb; float al=fc.a;
  float sm=f.g*(.3+1.1*fbm2(vec2(p.x*.05+3.,p.y*.028-uT*.8)));
  float sa=smoothstep(.03,.5,sm)*.24;
  gl_FragColor=vec4(rgb+vec3(.27,.26,.25)*sa*(1.-al),al+sa*(1.-al));
}`;function Bv(i,e,t){let n=e.head.ink,s=i.phone?.7:1,r=new ct(n[0]-44,n[1]-10,n[2]-n[0]+88,n[3]-n[1]+10+108),a=Math.ceil(r.z*s),o=Math.ceil(r.w*s),c={uIgn:{value:new st(n[0]+14,2)},uBurnR:{value:0}},h={tSdf:{value:e.sdf},uSdf:{value:qi(e)}},f={value:new ae},u={value:0},d={value:0},l={value:null},x={value:r},E=new Cs(i.renderer,a,o,Cv,{...h,...c,uR:x,uRes:{value:new st(a,o)},uT:t.uT,uDt:{value:.016},uPow:d,uGust:u,uFresh:{value:1},uOut:{value:0},uCeil:{value:1e4},uSmk:{value:1},uLow:{value:0},uTall:{value:0},uPtr:f,uWind:{value:new st}}),m={...t,...c,uPow:d,uEmber:{value:0},uAsh:{value:0},uGust:u,uPtr:f,tFire:l,uR:x},p=It(e.geo,xo({color:16777215,roughness:.9,metalness:0},"fire-coal",{u:m,fh:Uu+tu+`uniform float uPow,uEmber,uAsh,uGust; uniform vec3 uPtr; uniform sampler2D tFire; uniform vec4 uR;
      float gBz,gFront,gC1,gC2,gBlock,gAsh,gSince,gN;
      // charred wood splits into rough blocks, a little longer along the grain: x = distance to the nearest crack, yz = which block
      vec3 blocks(vec2 x){
        vec2 n=floor(x), f=fract(x), mg=vec2(0.), mr=vec2(0.); float md=8.;
        for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
          vec2 g=vec2(float(i),float(j)), r=g+.5+(h22(n+g)-.5)*.62-f; float d=dot(r,r);
          if(d<md){ md=d; mr=r; mg=g; } }
        md=8.;
        for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){
          vec2 g=mg+vec2(float(i),float(j)), r=g+.5+(h22(n+g)-.5)*.62-f;
          if(dot(mr-r,mr-r)>1e-5) md=min(md,dot(.5*(mr+r),normalize(r-mr))); }
        return vec3(md,n+mg);
      }`,fc:`{
      float dI=burnD(vP.xy), on=step(.5,uBurnR);
      gBz=smoothstep(uBurnR,uBurnR-10.,dI)*on;
      float fq=(dI-uBurnR+6.)/7.; gFront=exp(-fq*fq)*on;
      vec2 w=vP.xy+(vec2(vn2(vP.xy*.06),vn2(vP.xy*.06+9.))-.5)*5.+vec2(vP.z*.6,0.);
      vec3 b1=blocks(w/vec2(8.8,6.4)); float id=h21(b1.yz+.5);
      gC1=b1.x*6.8; gC2=crack2(w*.36+17.)*2.8; gN=fbm3(vP*.6+3.);
      gBlock=smoothstep(0.,.9,gC1)*(.65+.35*smoothstep(0.,.35,gC2));
      vec3 coal=mix(vec3(.004,.004,.005),vec3(.03,.029,.028),gN)*(.2+.8*gBlock);
      // pale ash lies on some of the blocks, more where it has burnt longest
      gSince=clamp((uBurnR-dI)/170.,0.,1.);
      float an=fbm3(vP*.22+11.);
      float dust=fbm3(vP*1.15+5.);                                                 // it lies as a powder, thick in places and thin in others
      gAsh=smoothstep(.5,.86,id*.5+an*.55+gSince*.1+(dust-.47)*1.1)*smoothstep(.5,2.6,gC1)*gBz*uAsh;
      vec3 ash=mix(vec3(.2,.195,.19),vec3(.5,.49,.465),smoothstep(.35,.7,dust))*(.8+.2*smoothstep(0.,.3,gC2));
      diffuseColor.rgb=mix(vec3(.013),mix(coal,ash,gAsh*.9),gBz);
    }`,fr:"roughnessFactor=mix(.9,mix(.78,.98,gAsh),gBz);",fn:"normal=bumpN(normal,-vViewPosition,(smoothstep(0.,2.,gC1)*1.1+smoothstep(0.,.7,gC2)*.22+gN*.35)*uS*gBz*(1.-uInk));",fe:`{
      // the heat still inside shows in the cracks, and everything glows on the line where it is catching
      float wd=.22+.5*vn2(vP.xy*.13+3.);                                          // cracks are not all as wide as each other
      float deep=1.-smoothstep(0.,wd,gC1), halo=1.-smoothstep(0.,2.4,gC1);
      float hotN=fbm3(vP*.07+vec3(0.,-uT*.2,uT*.12));
      float hot=max(smoothstep(.45,.62,hotN),exp(-gSince*170./55.));        // patches that wander, and everything that has only just caught
      float pulse=.72+.28*sin(uT*2.3+hotN*26.);
      vec2 dq=vP.xy-uPtr.xy; float blow=1.+1.6*uGust*uPtr.z*exp(-dot(dq,dq)/(70.*70.));
      float lit=texture2D(tFire,(vP.xy-uR.xy)/uR.zw).b, by=1.-exp(-lit*1.8);        // how much fire is burning right here
      float e=(deep*1.5+halo*halo*.45)*(hot*(.28+1.05*by)+by*.1)*pulse*gBz*uEmber*(1.-gAsh*.5)*blow;
      e+=gFront*uPow*(1.1+.9*deep);
      vec3 ec=mix(vec3(.9,.07,0.),vec3(1.,.42,.04),smoothstep(.35,1.1,e)); ec=mix(ec,vec3(1.,.8,.4),smoothstep(1.1,2.2,e));
      totalEmissiveRadiance+=ec*e*2.2;
      // and the flames light what is left
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.5,.15)*lit*3.*gBz;
    }`})),b={value:1},T=It(bn(r.x,r.y,r.x+r.z,r.y+r.w,-1),new Tt({uniforms:{tFire:l,uK:b},transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tFire; uniform float uK; varying vec2 vUv;
      void main(){ float g=texture2D(tFire,vUv).b; float a=(1.-exp(-g*1.5))*.36*uK; gl_FragColor=vec4(vec3(1.,.55,.15)*a,a); }`}),-5),B={tFire:l,...h,uR:x,uT:t.uT},D=It(bn(r.x,r.y,r.x+r.z,r.y+r.w,6.2*2+3),new Tt({uniforms:B,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Sv}),20),w=e.geo.attributes.position.array,g=e.geo.attributes.normal.array,_=w.length/3,R=i.phone?22:40,C=new Float32Array(R*3),k=new Float32Array(R*4);for(let he=0,be=0;he<R&&be<2e4;be++){let He=Math.random()*_|0;g[He*3+1]<.25&&g[He*3+2]<.6||(C.set([w[He*3],w[He*3+1],w[He*3+2]],he*3),k.set([Math.random(),Math.random(),Math.random(),Math.random()],he*4),he++)}let z=new pn;z.setAttribute("position",new _t(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),z.setIndex([0,1,2,0,2,3]),z.setAttribute("aO",new zt(C,3)),z.setAttribute("aR",new zt(k,4)),z.instanceCount=R;let O={...c,uT:t.uT,uPow:d,uW:{value:i.phone?2:1.25},uRise:{value:1}},L=It(z,new Tt({uniforms:O,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:jt+`attribute vec3 aO; attribute vec4 aR; uniform float uT,uPow,uBurnR,uW,uRise; uniform vec2 uIgn; varying float vAge; varying float vK; varying vec2 vQ;
      vec2 path(float s,vec2 v0,float ph){ return vec2(v0.x*s*(1.-.3*s)+sin(s*5.+ph)*6.5*s, v0.y*(s-.26*s*s))*uRise; }
      void main(){
        float life=.7+aR.x*.6, tt=uT/life+aR.y, age=fract(tt), gen=floor(tt);
        float r1=h11(gen*7.13+aR.z*91.7), r2=h11(gen*3.71+aR.w*57.3), r3=h11(gen*1.37+aR.x*23.1);
        float s=age*life; vec2 v0=vec2((r1-.5)*70.,55.+60.*r2); float ph=r3*6.2832;
        vec2 a=aO.xy+path(s,v0,ph), b=aO.xy+path(max(s-.04,0.),v0,ph);
        vec2 d=a-b; float L=length(d); vec2 n=L>1e-4?vec2(d.y,-d.x)/L:vec2(1.,0.);
        vec2 p=mix(b,a,position.y)+n*position.x*uW*(.55+.75*aR.w)*(1.-.5*age);
        vAge=age; vQ=vec2(position.x*2.,position.y);
        vK=step(distance(aO.xy,uIgn),uBurnR)*uPow*step(.6,h11(gen*5.3+aR.y*71.));
        gl_Position=vK<.01?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,${(6.2*2+4).toFixed(1)},1.);
      }`,fragmentShader:`varying float vAge; varying float vK; varying vec2 vQ;
      void main(){ if(vK<.01) discard;
        float core=smoothstep(1.,.2,abs(vQ.x))*smoothstep(0.,.35,vQ.y);
        vec3 c=mix(vec3(1.,.93,.62),vec3(1.,.5,.06),smoothstep(.05,.45,vAge)); c=mix(c,vec3(.55,.1,.02),smoothstep(.55,1.,vAge));
        float a=core*(1.-smoothstep(.75,1.,vAge))*smoothstep(0.,.04,vAge)*vK; gl_FragColor=vec4(c*a,a); }`}),21),V=Ii(e,6.5,2.6,-4.2),ne=600,Q=0,re=!1,$=r.y+r.w,H=(he,be)=>Math.max(-be,Math.min(be,he));return{warm:[6.4,7.7,1/30],build:1,cool:.3,lead:1,mode:"deflate",tail:1.2,pivot:[p,D,L],flat:[V,T],tailKeep:[D,L],reset(){E.clear(),d.value=0,c.uBurnR.value=0,Q=0,$=r.y+r.w,this.lit=!1},busy(){return!re},reach(){return[r.x-4,n[1]-44,r.x+r.z+4,$+12]},update(he,be){if(!this.lit&&!he.tailing){this.lit=!0;let Ye=he.ptr.on?Math.min(n[2],Math.max(n[0],he.ptr.x)):n[0]+14,vt=he.ptr.on?Math.min(n[3],Math.max(n[1],he.ptr.y)):2;c.uIgn.value.set(Ye,vt),ne=Math.max(Ye-n[0],n[2]-Ye)+75}let He=he.tailing?1:he.wd;re=!!he.still;let ie=Math.max(0,Math.min(1,+i.vars.fire||0)),fe=re?0:1-tn(Ts,Ts+2.2,he.m),Te=tn(Ts+1.4,Ts+4.6,he.m);c.uBurnR.value=ne*Wt(he.m/ul),E.u.uFresh.value=1-tn(ul,ul+.9,he.m),d.value=re?0:Dt(he.m/.3)*(1-tn(0,.62,He))*(Lu+Mv*ie*(1-fe)+(1-Lu)*fe),E.u.uOut.value=he.tailing?0:Math.max(tn(.15,.6,He)*(1-tn(.75,1,He)),.5*fe*(1-fe)*4*tn(Ts,Ts+1,he.m))*Dt(he.m/.6),E.u.uSmk.value=1-.7*Te,O.uRise.value=1-.7*Te*(1-.6*ie),E.u.uLow.value=1-fe;let we=Ev+wv*ie*(2-ie);E.u.uTall.value=ie,$=n[3]+we+(r.y+r.w-n[3]-we)*(1-Te),E.u.uCeil.value=Te>0?$:1e4,m.uEmber.value=Dt(he.m/.6)*(1-tn(.15,1,He)),m.uAsh.value=1-tn(.3,1,He),b.value=(1-tn(.45,.95,He))*(1-.3*Te);let Ee=he.ptr.on?1:0;Q+=(Dt(he.ptr.sp/700)*Ee-Q)*Math.min(1,be*6),u.value=Q,f.value.set(he.ptr.x,he.ptr.y,Ee),E.u.uWind.value.set(Ee?H(he.ptr.vx*.38,210):0,Ee?H(he.ptr.vy*.25,120):0),E.u.uDt.value=Math.min(be,1/30),E.step(),l.value=E.tex,V.userData.u.uOp.value=.3*he.infl*(1-he.ink*.6)*(1-.8*d.value)*(he.tailing?0:1)},dispose(){E.dispose()}}}var Nu={kind:"fire",tex:[],make:Bv};var Tv={food1:xu,chase:wu,moss:Cu,fur:Bu,dots2:Pu,fire:Nu};window.W3D={start:i=>ou(i,Tv)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
