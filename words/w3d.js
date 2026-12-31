(()=>{var Gl=0,sc=1,Hl=2;var Ys=1,zl=2,bs=3,Dn=0,en=1,cn=2,Hi=0,ys=1,rc=2,ac=3,oc=4,Gn=5;var Ti=100,Vl=101,Wl=102,ql=103,cc=104,js=200,gn=201,Kl=202,Ql=203,Di=204,wn=205,Xl=206,Yl=207,jl=208,lc=209,Jl=210,Zl=211,$l=212,eh=213,th=214,Vr=0,Wr=1,qr=2,ls=3,Kr=4,Qr=5,Xr=6,Yr=7,hc=0,nh=1,ih=2,Rn=0,uc=1,dc=2,fc=3,pc=4,mc=5,gc=6,Js=7;var vc=300,ui=301,Ri=302,Zs=303,$s=304,jr=1e3,an=1001,hs=1002,Nt=1003,Ea=1004;var xc=1005;var Vt=1006,sh=1007;var Hn=1008;var vn=1009,Ac=1010,bc=1011,_s=1012,Ma=1013,zn=1014,Fn=1015,mn=1016,wa=1017,Ca=1018,zi=1020,yc=35902,_c=35899,Ec=1021,Mc=1022,xn=1023,Xn=1026,Jn=1027,wc=1028,Sa=1029,Fi=1030,Ba=1031;var Ta=1033,er=33776,tr=33777,nr=33778,ir=33779,Da=35840,Ra=35841,Fa=35842,Ia=35843,Pa=36196,La=37492,Ua=37496,Na=37488,Oa=37489,sr=37490,ka=37491,Ga=37808,Ha=37809,za=37810,Va=37811,Wa=37812,qa=37813,Ka=37814,Qa=37815,Xa=37816,Ya=37817,ja=37818,Ja=37819,Za=37820,$a=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,rr=36285,ro=36286;var Ps=2300,Jr=2301,Gr=2302,Jo=2303,Zo=2400,$o=2401,ec=2402;var rh=3200;var ao=0,ah=1,In="",Zt="srgb",Ls="srgb-linear",Us="linear",Ft="srgb";var Hr=7680;var oh=519,ch=512,lh=513,hh=514,Cc=515,uh=516,dh=517,Sc=518,Bc=519,fh=35044,di=35048;var Tc="300 es",Sn=2e3,us=2001;function ku(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gu.Float16Array=Float16Array);function Hu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=ds("canvas");return i.style.display="block",i}var fl={},fs=null;function Dc(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function mh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dt(...i){i=mh(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=mh(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in fl||(fl[e]=!0,dt(...i))}function gh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vh={[Vr]:Vr,[qr]:Xr,[Kr]:Kr,[ls]:Qr,[Wr]:Wr,[Xr]:qr,[Yr]:Yr,[Qr]:ls},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,Zr=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function zu(i,e){return(i%e+e)%e}function Bo(i,e,t){return(1-t)*i+t*e}function oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var st=Uc,jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],A=r[a+2],m=r[a+3];if(u!==m||c!==h||l!==p||f!==A){let v=c*h+l*p+f*A+u*m;v<0&&(h=-h,p=-p,A=-A,m=-m,v=-v);let d=1-o;if(v<.9995){let b=Math.acos(v),B=Math.sin(b);d=Math.sin(d*b)/B,o=Math.sin(o*b)/B,c=c*d+h*o,l=l*d+p*o,f=f*d+A*o,u=u*d+m*o}else{c=c*d+h*o,l=l*d+p*o,f=f*d+A*o,u=u*d+m*o;let b=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=b,l*=b,f*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[a],h=r[a+1],p=r[a+2],A=r[a+3];return e[t]=o*A+f*u+c*p-l*h,e[t+1]=c*A+f*h+l*u-o*p,e[t+2]=l*A+f*p+o*h-c*u,e[t+3]=f*A-o*u-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),u=o(r/2),h=c(n/2),p=c(s/2),A=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*p*A,this._y=l*p*u-h*f*A,this._z=l*f*A+h*p*u,this._w=l*f*u-h*p*A;break;case"YXZ":this._x=h*f*u+l*p*A,this._y=l*p*u-h*f*A,this._z=l*f*A-h*p*u,this._w=l*f*u+h*p*A;break;case"ZXY":this._x=h*f*u-l*p*A,this._y=l*p*u+h*f*A,this._z=l*f*A+h*p*u,this._w=l*f*u-h*p*A;break;case"ZYX":this._x=h*f*u-l*p*A,this._y=l*p*u+h*f*A,this._z=l*f*A-h*p*u,this._w=l*f*u+h*p*A;break;case"YZX":this._x=h*f*u+l*p*A,this._y=l*p*u+h*f*A,this._z=l*f*A-h*p*u,this._w=l*f*u-h*p*A;break;case"XZY":this._x=h*f*u-l*p*A,this._y=l*p*u-h*f*A,this._z=l*f*A+h*p*u,this._w=l*f*u+h*p*A;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nc=class Nc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nc.prototype.isVector3=!0;var oe=Nc,To=new oe,pl=new jn,Oc=class Oc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],p=n[5],A=n[8],m=s[0],v=s[3],d=s[6],b=s[1],B=s[4],S=s[7],D=s[2],M=s[5],g=s[8];return r[0]=a*m+o*b+c*D,r[3]=a*v+o*B+c*M,r[6]=a*d+o*S+c*g,r[1]=l*m+f*b+u*D,r[4]=l*v+f*B+u*M,r[7]=l*d+f*S+u*g,r[2]=h*m+p*b+A*D,r[5]=h*v+p*B+A*M,r[8]=h*d+p*S+A*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*r,p=l*r-a*c,A=t*u+n*h+s*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/A;return e[0]=u*m,e[1]=(s*l-f*n)*m,e[2]=(o*n-s*a)*m,e[3]=h*m,e[4]=(f*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=p*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var gt=Oc,Do=new gt,ml=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var Mt=qu();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,$r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=ds("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ku=0,ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Qu=0,Fo=new oe,fn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=Vt,a=Hn,o=xn,c=vn,l=i.DEFAULT_ANISOTROPY,f=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ar(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jr:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jr:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=vc;fn.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],p=c[5],A=c[9],m=c[2],v=c[6],d=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-m)<.01&&Math.abs(A-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+m)<.1&&Math.abs(A+v)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(l+1)/2,S=(p+1)/2,D=(d+1)/2,M=(f+h)/4,g=(u+m)/4,E=(A+v)/4;return B>S&&B>D?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=M/n,r=g/n):S>D?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=E/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=g/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((v-A)*(v-A)+(u-m)*(u-m)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(v-A)/b,this.y=(u-m)/b,this.z=(h-f)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var ct=kc,ea=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _a=class _a{constructor(e,t,n,s,r,a,o,c,l,f,u,h,p,A,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,u,h,p,A,m,v)}set(e,t,n,s,r,a,o,c,l,f,u,h,p,A,m,v){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=h,d[3]=p,d[7]=A,d[11]=m,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*f,p=a*u,A=o*f,m=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=p+A*l,t[5]=h-m*l,t[9]=-o*c,t[2]=m-h*l,t[6]=A+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*f,p=c*u,A=l*f,m=l*u;t[0]=h+m*o,t[4]=A*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-A,t[6]=m+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*f,p=c*u,A=l*f,m=l*u;t[0]=h-m*o,t[4]=-a*u,t[8]=A+p*o,t[1]=p+A*o,t[5]=a*f,t[9]=m-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*f,p=a*u,A=o*f,m=o*u;t[0]=c*f,t[4]=A*l-p,t[8]=h*l+m,t[1]=c*u,t[5]=m*l+h,t[9]=p*l-A,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,A=o*c,m=o*l;t[0]=c*f,t[4]=m-h*u,t[8]=A*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*u+A,t[10]=h-m*u}else if(e.order==="XZY"){let h=a*c,p=a*l,A=o*c,m=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+m,t[5]=a*f,t[9]=p*u-A,t[2]=A*u-p,t[6]=o*f,t[10]=m*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,Yu)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),mi.crossVectors(n,yn),mi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),mi.crossVectors(n,yn)),mi.normalize(),mr.crossVectors(yn,mi),s[0]=mi.x,s[4]=mr.x,s[8]=yn.x,s[1]=mi.y,s[5]=mr.y,s[9]=yn.y,s[2]=mi.z,s[6]=mr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],p=n[13],A=n[2],m=n[6],v=n[10],d=n[14],b=n[3],B=n[7],S=n[11],D=n[15],M=s[0],g=s[4],E=s[8],L=s[12],C=s[1],k=s[5],W=s[9],G=s[13],U=s[2],K=s[6],ie=s[10],q=s[14],ae=s[3],$=s[7],V=s[11],me=s[15];return r[0]=a*M+o*C+c*U+l*ae,r[4]=a*g+o*k+c*K+l*$,r[8]=a*E+o*W+c*ie+l*V,r[12]=a*L+o*G+c*q+l*me,r[1]=f*M+u*C+h*U+p*ae,r[5]=f*g+u*k+h*K+p*$,r[9]=f*E+u*W+h*ie+p*V,r[13]=f*L+u*G+h*q+p*me,r[2]=A*M+m*C+v*U+d*ae,r[6]=A*g+m*k+v*K+d*$,r[10]=A*E+m*W+v*ie+d*V,r[14]=A*L+m*G+v*q+d*me,r[3]=b*M+B*C+S*U+D*ae,r[7]=b*g+B*k+S*K+D*$,r[11]=b*E+B*W+S*ie+D*V,r[15]=b*L+B*G+S*q+D*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],p=e[14],A=e[3],m=e[7],v=e[11],d=e[15],b=c*p-l*h,B=o*p-l*u,S=o*h-c*u,D=a*p-l*f,M=a*h-c*f,g=a*u-o*f;return t*(m*b-v*B+d*S)-n*(A*b-v*D+d*M)+s*(A*B-m*D+d*g)-r*(A*S-m*M+v*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],p=e[11],A=e[12],m=e[13],v=e[14],d=e[15],b=t*o-n*a,B=t*c-s*a,S=t*l-r*a,D=n*c-s*o,M=n*l-r*o,g=s*l-r*c,E=f*m-u*A,L=f*v-h*A,C=f*d-p*A,k=u*v-h*m,W=u*d-p*m,G=h*d-p*v,U=b*G-B*W+S*k+D*C-M*L+g*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/U;return e[0]=(o*G-c*W+l*k)*K,e[1]=(s*W-n*G-r*k)*K,e[2]=(m*g-v*M+d*D)*K,e[3]=(h*M-u*g-p*D)*K,e[4]=(c*C-a*G-l*L)*K,e[5]=(t*G-s*C+r*L)*K,e[6]=(v*S-A*g-d*B)*K,e[7]=(f*g-h*S+p*B)*K,e[8]=(a*W-o*C+l*E)*K,e[9]=(n*C-t*W-r*E)*K,e[10]=(A*M-m*S+d*b)*K,e[11]=(u*S-f*M-p*b)*K,e[12]=(o*L-a*k-c*E)*K,e[13]=(t*k-n*L+s*E)*K,e[14]=(m*B-A*D-v*b)*K,e[15]=(f*D-u*B+h*b)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,u=o+o,h=r*l,p=r*f,A=r*u,m=a*f,v=a*u,d=o*u,b=c*l,B=c*f,S=c*u,D=n.x,M=n.y,g=n.z;return s[0]=(1-(m+d))*D,s[1]=(p+S)*D,s[2]=(A-B)*D,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(h+d))*M,s[6]=(v+b)*M,s[7]=0,s[8]=(A+B)*g,s[9]=(v-b)*g,s[10]=(1-(h+m))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let l=1/a,f=1/o,u=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Sn,c=!1){let l=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),A,m;if(c)A=r/(a-r),m=a*r/(a-r);else if(o===Sn)A=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===us)A=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,c=!1){let l=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),A,m;if(c)A=1/(a-r),m=a/(a-r);else if(o===Sn)A=-2/(a-r),m=-(a+r)/(a-r);else if(o===us)A=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=A,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_a.prototype.isMatrix4=!0;var Ht=_a,Yi=new oe,Ln=new Ht,Xu=new oe(0,0,0),Yu=new oe(1,1,1),mi=new oe,mr=new oe,yn=new oe,vl=new Ht,xl=new jn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ju=0,Al=new oe,ji=new jn,ti=new Ht,gr=new oe,Ds=new oe,Ju=new oe,Zu=new jn,bl=new oe(1,0,0),yl=new oe(0,1,0),_l=new oe(0,0,1),El={type:"added"},$u={type:"removed"},Ji={type:"childadded",child:null},Io={type:"childremoved",child:null},Po=!0,Lo=!0,En=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new oi,n=new jn,s=new oe(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new gt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(bl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ds,gr,this.up):ti.lookAt(gr,Ds,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(ti),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($u),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),A=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=e}};En.DEFAULT_UP=new oe(0,1,0);var Tn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},ed={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,n),d=this._getHandJoint(l,m);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,A=.005;l.inputState.pinching&&h>p+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=zu(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uo(a,r,e+1/3),this.g=Uo(a,r,e),this.b=Uo(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Mt.workingToColorSpace(rn.copy(this),e),Math.round(Et(rn.r*255,0,255))*65536+Math.round(Et(rn.g*255,0,255))*256+Math.round(Et(rn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Zt){Mt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ui),Un.s===0&&(Un.h=Ui.h),Ui.s===0&&(Ui.h=Un.h);let n=Bo(Un.h,Ui.h,t),s=Bo(Un.s,Ui.s,t),r=Bo(Un.l,Ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new mt;mt.NAMES=xh;var ci=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new oe,ni=new oe,No=new oe,ii=new oe,Zi=new oe,$i=new oe,Ml=new oe,Oo=new oe,ko=new oe,Go=new oe,Ho=new ct,zo=new ct,Vo=new ct,ks=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),ni.subVectors(n,t),No.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ni),c=Nn.dot(No),l=ni.dot(ni),f=ni.dot(No),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(l*c-o*f)*h,A=(a*f-o*c)*h;return r.set(1-p-A,A,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ho.setScalar(0),zo.setScalar(0),Vo.setScalar(0),Ho.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ni.subVectors(e,t),Nn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),$i.subVectors(r,n),Oo.subVectors(e,n);let c=Zi.dot(Oo),l=$i.dot(Oo);if(c<=0&&l<=0)return t.copy(n);ko.subVectors(e,s);let f=Zi.dot(ko),u=$i.dot(ko);if(f>=0&&u<=f)return t.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(Zi,a);Go.subVectors(e,r);let p=Zi.dot(Go),A=$i.dot(Go);if(A>=0&&p<=A)return t.copy(r);let m=p*l-c*A;if(m<=0&&l>=0&&A<=0)return o=l/(l-A),t.copy(n).addScaledVector($i,o);let v=f*A-p*u;if(v<=0&&u-f>=0&&p-A>=0)return Ml.subVectors(r,s),o=(u-f)/(u-f+(p-A)),t.copy(s).addScaledVector(Ml,o);let d=1/(v+m+h);return a=m*d,o=h*d,t.copy(n).addScaledVector(Zi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rs),xr.subVectors(this.max,Rs),es.subVectors(e.a,Rs),ts.subVectors(e.b,Rs),ns.subVectors(e.c,Rs),!Wo(td,es,ts,ns,xr)))return!1;gi.subVectors(ts,es),vi.subVectors(ns,ts),Ni.subVectors(es,ns);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return Wo(t,es,ts,ns,xr)?(Ar.crossVectors(gi,vi),t=[Ar.x,Ar.y,Ar.z],Wo(t,es,ts,ns,xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],On=new oe,vr=new Ai,es=new oe,ts=new oe,ns=new oe,gi=new oe,vi=new oe,Ni=new oe,Rs=new oe,xr=new oe,Ar=new oe,Oi=new oe,td=[1,0,0,0,1,0,0,0,1];function Wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var qt=new oe,br=new st,nd=0,_t=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var Gs=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=new Ai,Fs=new oe,qo=new oe,bi=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(qo)),this.expandByPoint(Fs.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,Cn=new Ht,Ko=new En,is=new oe,_n=new Ai,Is=new Ai,Kn=new oe,yr=new oe,_r=new oe,Kt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ku(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,_n.min),_r.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(_n.min,Is.min),_r.addVectors(_n.max,Is.max),_n.expandByPoint(yr),_n.expandByPoint(_r)):(_n.expandByPoint(Is.min),_n.expandByPoint(Is.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Kn.fromBufferAttribute(o,l),c&&(is.fromBufferAttribute(e,l),Kn.add(is)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new oe,c[L]=new oe;let f=new oe,u=new oe,h=new oe,p=new st,A=new st,m=new st,v=new oe,d=new oe;function b(L,C,k){l[L]=l[C]=l[k]=1,f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,k),p.fromBufferAttribute(r,L),A.fromBufferAttribute(r,C),m.fromBufferAttribute(r,k),u.sub(f),h.sub(f),A.sub(p),m.sub(p);let W=1/(A.x*m.y-m.x*A.y);isFinite(W)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-A.y).multiplyScalar(W),d.copy(h).multiplyScalar(A.x).addScaledVector(u,-m.x).multiplyScalar(W),o[L].add(v),o[C].add(v),o[k].add(v),c[L].add(d),c[C].add(d),c[k].add(d))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let L=0,C=B.length;L<C;++L){let k=B[L],W=k.start,G=k.count;for(let U=W,K=Math.min(e.count,W+G);U<K;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new oe,D=new oe,M=new oe,g=new oe;function E(L){M.fromBufferAttribute(s,L),g.copy(M);let C=o[L];S.copy(C),S.sub(M.multiplyScalar(M.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),D.crossVectors(g,C);let W=D.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,W)}for(let L=0,C=n.count;L<C;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new oe,r=new oe,a=new oe,o=new oe,c=new oe,l=new oe,f=new oe,u=new oe;if(e)for(let h=0,p=e.count;h<p;h+=3){let A=e.getX(h+0),m=e.getX(h+1),v=e.getX(h+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),o.add(f),c.add(f),l.add(f),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),p=0,A=0;for(let m=0,v=c.length;m<v;m++){o.isInterleavedBufferAttribute?p=c[m]*o.data.stride+o.offset:p=c[m]*f;for(let d=0;d<f;d++)h[A++]=l[p++]}return new _t(h,f,u)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qo=new oe,rd=new oe,ad=new gt,kn=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qo.subVectors(n,t).cross(rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),s=this.coplanarPoint(Qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,yi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=ys,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Di,this.blendDst=wn,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new oe,Xo=new oe,Er=new oe,Mr=new oe,na=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Xo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=Mr.dot(this.direction),c=-Mr.dot(Er),l=Mr.lengthSq(),f=Math.abs(1-a*a),u,h,p,A;if(f>0)if(u=a*c-o,h=a*o-c,A=r*f,u>=0)if(h>=-A)if(h<=A){let m=1/f;u*=m,h*=m,p=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-A?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l):h<=A?(u=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xo).addScaledVector(Er,h),p}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,A=t.x-a.x,m=t.y-a.y,v=t.z-a.z,d=n.x-a.x,b=n.y-a.y,B=n.z-a.z,S=Math.abs(c),D=Math.abs(l),M=Math.abs(f),g,E,L,C,k,W,G,U,K,ie,q,ae;if(S>=D&&S>=M?(L=c,W=u,K=A,ae=d,c>=0?(g=l,E=f,C=h,k=p,G=m,U=v,ie=b,q=B):(g=f,E=l,C=p,k=h,G=v,U=m,ie=B,q=b)):D>=M?(L=l,W=h,K=m,ae=b,l>=0?(g=f,E=c,C=p,k=u,G=v,U=A,ie=B,q=d):(g=c,E=f,C=u,k=p,G=A,U=v,ie=d,q=B)):(L=f,W=p,K=v,ae=B,f>=0?(g=c,E=l,C=u,k=h,G=A,U=m,ie=d,q=b):(g=l,E=c,C=h,k=u,G=m,U=A,ie=b,q=d)),L===0)return null;let $=g/L,V=E/L,me=1/L,Ae=C-$*W,He=k-V*W,se=G-$*K,pe=U-V*K,we=ie-$*ae,Le=q-V*ae,_e=we*pe-Le*se,Ne=Ae*Le-He*we,ut=se*He-pe*Ae;if(s){if(_e<0||Ne<0||ut<0)return null}else if((_e<0||Ne<0||ut<0)&&(_e>0||Ne>0||ut>0))return null;let je=_e+Ne+ut;if(je===0)return null;let Z=me*(_e*W+Ne*K+ut*ae);return(je>0?Z<0:Z>0)?null:this.at(Z/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wl=new Ht,ki=new na,wr=new bi,Cl=new oe,Cr=new oe,Sr=new oe,Br=new oe,Sl=new oe,Bl=new oe,Tl=new oe,Tr=new st,Dr=new st,Rr=new st,Yo=new ct,Fr=new ct,Dl=new oe,Ir=new oe,on=class extends En{constructor(e=new Kt,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Fr.setScalar(0);for(let l=0,f=a.length;l<f;l++){let u=c[l];u!==0&&(Yo.fromBufferAttribute(a[l],t),o?Fr.addScaledVector(Yo,u):Fr.addScaledVector(Yo.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(wr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(wr,Cl)===null||ki.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(wl.copy(r).invert(),ki.copy(e.ray).applyMatrix4(wl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,m=h.length;A<m;A++){let v=h[A],d=a[v.materialIndex],b=Math.max(v.start,p.start),B=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let S=b,D=B;S<D;S+=3){let M=o.getX(S),g=o.getX(S+1),E=o.getX(S+2);s=Pr(this,d,e,n,l,f,u,M,g,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let A=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let v=A,d=m;v<d;v+=3){let b=o.getX(v),B=o.getX(v+1),S=o.getX(v+2);s=Pr(this,a,e,n,l,f,u,b,B,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let A=0,m=h.length;A<m;A++){let v=h[A],d=a[v.materialIndex],b=Math.max(v.start,p.start),B=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let S=b,D=B;S<D;S+=3){let M=S,g=S+1,E=S+2;s=Pr(this,d,e,n,l,f,u,M,g,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let A=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let v=A,d=m;v<d;v+=3){let b=v,B=v+1,S=v+2;s=Pr(this,a,e,n,l,f,u,b,B,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function cd(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Dn,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ir);return l<t.near||l>t.far?null:{distance:l,point:Ir.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Cr),i.getVertexAttribute("position",c,Sr),i.getVertexAttribute("position",l,Br);let f=cd(i,e,t,n,Cr,Sr,Br,Dl);if(f){let u=new oe;ks.getBarycoord(Dl,Cr,Sr,Br,u),s&&(i.getVertexAttribute("uv",o,Tr),i.getVertexAttribute("uv",c,Dr),i.getVertexAttribute("uv",l,Rr),f.uv=new st().addScaledVector(Tr,u.x).addScaledVector(Dr,u.y).addScaledVector(Rr,u.z)),r&&(i.getVertexAttribute("uv1",o,Tr),i.getVertexAttribute("uv1",c,Dr),i.getVertexAttribute("uv1",l,Rr),f.uv1=new st().addScaledVector(Tr,u.x).addScaledVector(Dr,u.y).addScaledVector(Rr,u.z)),a&&(i.getVertexAttribute("normal",o,Sl),i.getVertexAttribute("normal",c,Bl),i.getVertexAttribute("normal",l,Tl),f.normal=new oe().addScaledVector(Sl,u.x).addScaledVector(Bl,u.y).addScaledVector(Tl,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new oe,materialIndex:0};ks.getNormal(Cr,Sr,Br,h.normal),f.face=h,f.barycoord=u}return f}var ia=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Nt,f=Nt,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Gi=new bi,ld=new st(.5,.5),Lr=new oe,_i=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],p=r[7],A=r[8],m=r[9],v=r[10],d=r[11],b=r[12],B=r[13],S=r[14],D=r[15];if(s[0].setComponents(l-a,p-f,d-A,D-b).normalize(),s[1].setComponents(l+a,p+f,d+A,D+b).normalize(),s[2].setComponents(l+o,p+u,d+m,D+B).normalize(),s[3].setComponents(l-o,p-u,d-m,D-B).normalize(),n)s[4].setComponents(c,h,v,S).normalize(),s[5].setComponents(l-c,p-h,d-v,D-S).normalize();else if(s[4].setComponents(l-c,p-h,d-v,D-S).normalize(),t===Sn)s[5].setComponents(l+c,p+h,d+v,D+S).normalize();else if(t===us)s[5].setComponents(c,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=ld.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rl=new Ht,sa=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends fn{constructor(e=[],t=ui,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var li=class extends fn{constructor(e,t,n=zn,s,r,a,o=Nt,c=Nt,l,f=Xn,u=1){if(f!==Xn&&f!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends li{constructor(e,t=zn,n=ui,s,r,a=Nt,o=Nt,c,l=Xn){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,p=0;A("z","y","x",-1,-1,n,t,e,a,r,0),A("z","y","x",1,-1,n,t,-e,a,r,1),A("x","z","y",1,1,e,n,t,s,a,2),A("x","z","y",1,-1,e,n,-t,s,a,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(f,3)),this.setAttribute("uv",new dn(u,2));function A(m,v,d,b,B,S,D,M,g,E,L){let C=S/g,k=D/E,W=S/2,G=D/2,U=M/2,K=g+1,ie=E+1,q=0,ae=0,$=new oe;for(let V=0;V<ie;V++){let me=V*k-G;for(let Ae=0;Ae<K;Ae++){let He=Ae*C-W;$[m]=He*b,$[v]=me*B,$[d]=U,l.push($.x,$.y,$.z),$[m]=0,$[v]=0,$[d]=M>0?1:-1,f.push($.x,$.y,$.z),u.push(Ae/g),u.push(1-V/E),q+=1}}for(let V=0;V<E;V++)for(let me=0;me<g;me++){let Ae=h+me+K*V,He=h+me+K*(V+1),se=h+(me+1)+K*(V+1),pe=h+(me+1)+K*V;c.push(Ae,He,pe),c.push(He,se,pe),ae+=6}o.addGroup(p,ae,L),p+=ae,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hi=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,u=e/o,h=t/c,p=[],A=[],m=[],v=[];for(let d=0;d<f;d++){let b=d*h-a;for(let B=0;B<l;B++){let S=B*u-r;A.push(S,-b,0),m.push(0,0,1),v.push(B/o),v.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){let B=b+l*d,S=b+l*(d+1),D=b+1+l*(d+1),M=b+1+l*d;p.push(B,S,M),p.push(S,D,M)}this.setIndex(p),this.setAttribute("position",new dn(A,3)),this.setAttribute("normal",new dn(m,3)),this.setAttribute("uv",new dn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],u=new oe,h=new oe,p=[],A=[],m=[],v=[];for(let d=0;d<=n;d++){let b=[],B=d/n,S=a+B*o,D=e*Math.cos(S),M=Math.sqrt(e*e-D*D),g=0;d===0&&a===0?g=.5/t:d===n&&c===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let L=E/t,C=s+L*r;u.x=-M*Math.cos(C),u.y=D,u.z=M*Math.sin(C),A.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),v.push(L+g,1-B),b.push(l++)}f.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let B=f[d][b+1],S=f[d][b],D=f[d+1][b],M=f[d+1][b+1];(d!==0||a>0)&&p.push(B,S,M),(d!==n-1||c<Math.PI)&&p.push(S,D,M)}this.setIndex(p),this.setAttribute("position",new dn(A,3)),this.setAttribute("normal",new dn(m,3)),this.setAttribute("uv",new dn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fl(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Ah={clone:Vi,merge:ln},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ra=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},aa=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends aa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $o:r=e,o=2*t-n;break;case ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $o:a=e,c=2*n-t;break;case ec:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,A=(n-t)/(s-t),m=A*A,v=m*A,d=-h*v+2*h*m-h*A,b=(1+h)*v+(-1.5-2*h)*m+(-.5+h)*A+1,B=(-1-p)*v+(1.5+p)*m+.5*A,S=p*v-p*m;for(let D=0;D!==o;++D)r[D]=d*a[f+D]+b*a[l+D]+B*a[c+D]+S*a[u+D];return r}},ha=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},ua=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let A=(n-t)/(s-t),m=1-A;for(let v=0;v!==o;++v)r[v]=a[l+v]*m+a[c+v]*A;return r}let h=o*2,p=e-1;for(let A=0;A!==o;++A){let m=a[l+A],v=a[c+A],d=p*h+A*2,b=u[d],B=u[d+1],S=e*h+A*2,D=f[S],M=f[S+1],g=pd(n,t,b,D,s);r[A]=bh(g,m,B,M,v)}return r}};function bh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=fd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break;case Jo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Gr;case this.InterpolantFactoryMethodBezier:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(Il(this.settings.inTangents,e),Il(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(Pl(this.settings.inTangents,e),Pl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ht("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Hu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ht("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,h=u-n,p=u+n;for(let A=0;A!==n;++A){let m=t[u+A];if(m!==t[h+A]||m!==t[p+A]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Il(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Jr;var Mi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ps;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)jn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ks=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Mn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ps;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="vector";var zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ll(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ll(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ll(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let p=l[u],A=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new va,As=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=new WeakMap,xa=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ds("img");function c(){f(),t&&t(this);let u=rs.get(this)||[];for(let h=0;h<u.length;h++){let p=u[h];p.onLoad&&p.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function l(u){f(),s&&s(u),zr.remove(`image:${e}`);let h=rs.get(this)||[];for(let p=0;p<h.length;p++){let A=h[p];A.onError&&A.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ci=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Aa=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var jo=new Ht,Ul=new oe,Nl=new oe,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===us||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nr=new oe,Or=new jn,Qn=new oe,Qs=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Or,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Nr,Or,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new oe,Ol=new st,kl=new st,un=class extends Qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Ol,kl),t.subVectors(kl,Ol)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Si=class extends Qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends ba{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pn=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var as=-90,os=1,Bi=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(as,os,e,t);s.layers=this.layers,this.add(s);let r=new un(as,os,e,t);r.layers=this.layers,this.add(r);let a=new un(as,os,e,t);a.layers=this.layers,this.add(a);let o=new un(as,os,e,t);o.layers=this.layers,this.add(o);let c=new un(as,os,e,t);c.layers=this.layers,this.add(c);let l=new un(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},ya=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",md=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",gd="[^"+Ic.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",Pc),xd=/(WCOD+)?/.source.replace("WCOD",gd),Ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),yd=new RegExp("^"+vd+xd+Ad+bd+"$"),_d=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],nc=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(md,"")}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_d.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(n)||kr.includes(t.objectIndex)||kr.includes(s)||kr.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=nc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Gc=class Gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Gc.prototype.isMatrix2=!0;var ic=Gc;function Lc(i,e,t,n){let s=Ed(n);switch(t){case Ec:return i*e;case wc:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Ba:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case La:case Na:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case sr:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rr:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ed(i){switch(i){case vn:case Ac:return{byteLength:1,components:1};case _s:case bc:case mn:return{byteLength:2,components:1};case wa:case Ca:return{byteLength:2,components:4};case zn:case Ma:case Fn:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sd(i){let e=new WeakMap;function t(c,l){let f=c.array,u=c.usage,h=f.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,f,u),c.onUploadCallback();let A;if(f instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)A=i.HALF_FLOAT;else if(f instanceof Uint16Array)A=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)A=i.SHORT;else if(f instanceof Uint32Array)A=i.UNSIGNED_INT;else if(f instanceof Int32Array)A=i.INT;else if(f instanceof Int8Array)A=i.BYTE;else if(f instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:A,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,f){let u=l.array,h=l.updateRanges;if(i.bindBuffer(f,c),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let p=0;for(let A=1;A<h.length;A++){let m=h[p],v=h[A];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,h[p]=v)}h.length=p+1;for(let A=0,m=h.length;A<m;A++){let v=h[A];i.bufferSubData(f,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bf=`#ifdef USE_ANISOTROPY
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,Cf=`uniform sampler2D dfgLUT;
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
}`,Sf=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform float backgroundBlurriness;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Zp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:Bd,alphahash_pars_fragment:Td,alphamap_fragment:Dd,alphamap_pars_fragment:Rd,alphatest_fragment:Fd,alphatest_pars_fragment:Id,aomap_fragment:Pd,aomap_pars_fragment:Ld,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:Od,beginnormal_vertex:kd,bsdfs:Gd,iridescence_fragment:Hd,bumpmap_pars_fragment:zd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:Xd,color_pars_vertex:Yd,color_vertex:jd,common:Jd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:$d,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:cf,envmap_pars_vertex:lf,envmap_physical_pars_fragment:bf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:df,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:xf,lights_pars_begin:Af,lights_toon_fragment:yf,lights_toon_pars_fragment:_f,lights_phong_fragment:Ef,lights_phong_pars_fragment:Mf,lights_physical_fragment:wf,lights_physical_pars_fragment:Cf,lights_fragment_begin:Sf,lights_fragment_maps:Bf,lights_fragment_end:Tf,lightprobes_pars_fragment:Df,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Ff,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Pf,map_fragment:Lf,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:Of,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Hf,morphcolor_vertex:zf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Wf,morphtarget_vertex:qf,normal_fragment_begin:Kf,normal_fragment_maps:Qf,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:jf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:vp,specularmap_fragment:xp,specularmap_pars_fragment:Ap,tonemapping_fragment:bp,tonemapping_pars_fragment:yp,transmission_fragment:_p,transmission_pars_fragment:Ep,uv_pars_fragment:Mp,uv_pars_vertex:wp,uv_vertex:Cp,worldpos_vertex:Sp,background_vert:Bp,background_frag:Tp,backgroundCube_vert:Dp,backgroundCube_frag:Rp,cube_vert:Fp,cube_frag:Ip,depth_vert:Pp,depth_frag:Lp,distance_vert:Up,distance_frag:Np,equirect_vert:Op,equirect_frag:kp,linedashed_vert:Gp,linedashed_frag:Hp,meshbasic_vert:zp,meshbasic_frag:Vp,meshlambert_vert:Wp,meshlambert_frag:qp,meshmatcap_vert:Kp,meshmatcap_frag:Qp,meshnormal_vert:Xp,meshnormal_frag:Yp,meshphong_vert:jp,meshphong_frag:Jp,meshphysical_vert:Zp,meshphysical_frag:$p,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:am,sprite_frag:om},Wi=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Hi});r.uniforms.tEquirect.value=t;let a=new on(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Vt),new Bi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ho=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bi(1,10,null),this._boxMesh=new on(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uo(i,e,t){return new Wi(i,{minFilter:Hn,generateMipmaps:e,type:mn,colorSpace:Ls,depthBuffer:t})}function ws(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:en,blending:Hi,depthTest:!1,depthWrite:!1})}function _h(i){return ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(i){return ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cm=256,Mh=256,lm=512,Vc=class{constructor(e){this._cubeMapGenerator=new ho(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oo(6/r),16),cm),o=Math.min(2*a,Mh),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uo(a,!1,!1),n.texture.minFilter=Vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hm());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ui||e.mapping===Ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oo(s),Mh),lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hm(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},$n={basic:{uniforms:ln([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ln([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ln([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ln([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ln([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new mt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ln([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ln([qe.points,qe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ln([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ln([qe.common,qe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ln([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ln([qe.sprite,qe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ln([qe.common,qe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ln([qe.lights,qe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var co={r:0,b:0,g:0},um=new Ht,Wh=new gt;Wh.set(-1,0,0,0,1,0,0,0,1);function dm(i,e,t,n,s,r){let a=new mt(0),o=s===!0?0:1,c,l,f=null,u=0,h=null,p=new WeakMap,A=null;function m(D){let M=D.isScene===!0?D.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ui||g===Ri||g===Zs||g===$s)&&D.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(D):M=e.get(M)}return M}function v(D){let M=D.background,g=p.get(D);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(D,g));let E=D.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==E){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;A===null&&(A=new Vc(i)),g.renderTarget=A.fromTexture(M,E,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function d(D){let M=!1,g=m(D);g===null?B(a,o):g&&g.isColor&&(B(g,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(D,M){let g=m(M);g&&g.isCubeTexture?(l===void 0&&(l=new on(new vs(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Vi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wh),l.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Ft,(f!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new on(new hi(2,2),new Tt({name:"BackgroundMaterial",uniforms:Vi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,h=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function B(D,M){D.getRGB(co,Fc(i)),t.buffers.color.setClear(co.r,co.g,co.b,M,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(D,M=1){a.set(D),o=M,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,B(a,o)},render:d,addToRenderList:b,dispose:S}}function fm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(k,W,G,U,K){let ie=!1,q=u(k,U,G,W);r!==q&&(r=q,l(r.object)),ie=p(k,U,G,K),ie&&A(k,U,G,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,S(k,W,G,U),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function f(k){return i.deleteVertexArray(k)}function u(k,W,G,U){let K=U.wireframe===!0,ie=n[W.id];ie===void 0&&(ie={},n[W.id]=ie);let q=k.isInstancedMesh===!0?k.id:0,ae=ie[q];ae===void 0&&(ae={},ie[q]=ae);let $=ae[G.id];$===void 0&&($={},ae[G.id]=$);let V=$[K];return V===void 0&&(V=h(c()),$[K]=V),V}function h(k){let W=[],G=[],U=[];for(let K=0;K<t;K++)W[K]=0,G[K]=0,U[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:G,attributeDivisors:U,object:k,attributes:{},index:null}}function p(k,W,G,U){let K=r.attributes,ie=W.attributes,q=0,ae=G.getAttributes();for(let $ in ae)if(ae[$].location>=0){let me=K[$],Ae=ie[$];if(Ae===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(Ae=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(Ae=k.instanceColor)),me===void 0||me.attribute!==Ae||Ae&&me.data!==Ae.data)return!0;q++}return r.attributesNum!==q||r.index!==U}function A(k,W,G,U){let K={},ie=W.attributes,q=0,ae=G.getAttributes();for(let $ in ae)if(ae[$].location>=0){let me=ie[$];me===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(me=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(me=k.instanceColor));let Ae={};Ae.attribute=me,me&&me.data&&(Ae.data=me.data),K[$]=Ae,q++}r.attributes=K,r.attributesNum=q,r.index=U}function m(){let k=r.newAttributes;for(let W=0,G=k.length;W<G;W++)k[W]=0}function v(k){d(k,0)}function d(k,W){let G=r.newAttributes,U=r.enabledAttributes,K=r.attributeDivisors;G[k]=1,U[k]===0&&(i.enableVertexAttribArray(k),U[k]=1),K[k]!==W&&(i.vertexAttribDivisor(k,W),K[k]=W)}function b(){let k=r.newAttributes,W=r.enabledAttributes;for(let G=0,U=W.length;G<U;G++)W[G]!==k[G]&&(i.disableVertexAttribArray(G),W[G]=0)}function B(k,W,G,U,K,ie,q){q===!0?i.vertexAttribIPointer(k,W,G,K,ie):i.vertexAttribPointer(k,W,G,U,K,ie)}function S(k,W,G,U){m();let K=U.attributes,ie=G.getAttributes(),q=W.defaultAttributeValues;for(let ae in ie){let $=ie[ae];if($.location>=0){let V=K[ae];if(V===void 0&&(ae==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),ae==="instanceColor"&&k.instanceColor&&(V=k.instanceColor)),V!==void 0){let me=V.normalized,Ae=V.itemSize,He=e.get(V);if(He===void 0)continue;let se=He.buffer,pe=He.type,we=He.bytesPerElement,Le=pe===i.INT||pe===i.UNSIGNED_INT||V.gpuType===Ma;if(V.isInterleavedBufferAttribute){let _e=V.data,Ne=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ut=V.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let je=0;je<$.locationSize;je++)d($.location+je,_e.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let je=0;je<$.locationSize;je++)v($.location+je);i.bindBuffer(i.ARRAY_BUFFER,se);for(let je=0;je<$.locationSize;je++)B($.location+je,Ae/$.locationSize,pe,me,Ne*we,(ut+Ae/$.locationSize*je)*we,Le)}else{if(V.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)d($.location+_e,V.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let _e=0;_e<$.locationSize;_e++)v($.location+_e);i.bindBuffer(i.ARRAY_BUFFER,se);for(let _e=0;_e<$.locationSize;_e++)B($.location+_e,Ae/$.locationSize,pe,me,Ae*we,Ae/$.locationSize*_e*we,Le)}}else if(q!==void 0){let me=q[ae];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv($.location,me);break;case 3:i.vertexAttrib3fv($.location,me);break;case 4:i.vertexAttrib4fv($.location,me);break;default:i.vertexAttrib1fv($.location,me)}}}}b()}function D(){L();for(let k in n){let W=n[k];for(let G in W){let U=W[G];for(let K in U){let ie=U[K];for(let q in ie)f(ie[q].object),delete ie[q];delete U[K]}}delete n[k]}}function M(k){if(n[k.id]===void 0)return;let W=n[k.id];for(let G in W){let U=W[G];for(let K in U){let ie=U[K];for(let q in ie)f(ie[q].object),delete ie[q];delete U[K]}}delete n[k.id]}function g(k){for(let W in n){let G=n[W];for(let U in G){let K=G[U];if(K[k.id]===void 0)continue;let ie=K[k.id];for(let q in ie)f(ie[q].object),delete ie[q];delete K[k.id]}}}function E(k){for(let W in n){let G=n[W],U=k.isInstancedMesh===!0?k.id:0,K=G[U];if(K!==void 0){for(let ie in K){let q=K[ie];for(let ae in q)f(q[ae].object),delete q[ae];delete K[ie]}delete G[U],Object.keys(G).length===0&&delete n[W]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:D,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:m,enableAttribute:v,disableUnusedAttributes:b}}function pm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let h=0;for(let p=0;p<f;p++)h+=l[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let E=g===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==vn&&g!==Fn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(dt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:b,maxVaryings:B,maxFragmentUniforms:S,maxSamples:D,samples:M}}function gm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,o=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let A=u.clippingPlanes,m=u.clipIntersection,v=u.clipShadows,d=i.get(u);if(!s||A===null||A.length===0||r&&!v)r?f(null):l();else{let b=r?0:n,B=b*4,S=d.clippingState||null;c.value=S,S=f(A,h,B,p);for(let D=0;D!==B;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,p,A){let m=u!==null?u.length:0,v=null;if(m!==0){if(v=c.value,A!==!0||v===null){let d=p+m*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(v===null||v.length<d)&&(v=new Float32Array(d));for(let B=0,S=p;B!==m;++B,S+=4)a.copy(u[B]).applyMatrix4(b,o),a.normal.toArray(v,S),v[S+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}}var wh=256,vm=3,xm=20,qh=256,Kh=16,Am=3,bm=new oe,ym=new mt,Ms=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ho(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=bm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,A=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(ym));let v=new Bi(n,s,f);return v.position.copy(o),v.update(c,e),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=A,e.background=m,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wh,oo(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ri?this._setSize(e.image.length===0?wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),n=Math.log2(e)-vm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=Em());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Am)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function _m(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Em(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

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
	`)}function Mm(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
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
	`)}function wm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Zs||p===$s)if(e.has(h)){let A=e.get(h).texture;return o(A,h.mapping)}else{let A=h.image;if(A&&A.height>0){let m=new Wi(A.height);return m.fromEquirectangularTexture(i,h),e.set(h,m),h.addEventListener("dispose",l),o(m.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,A=p===Zs||p===$s,m=p===ui||p===Ri;if(A||m){let v=t.get(h),d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Ms(i)),v=A?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let b=h.image;return A&&b&&b.height>0||m&&b&&c(b)?(n===null&&(n=new Ms(i)),v=A?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",f),v.texture):null}}}return h}function o(h,p){return p===Zs?h.mapping=ui:p===$s&&(h.mapping=Ri),h}function c(h){let p=0,A=6;for(let m=0;m<A;m++)h[m]!==void 0&&p++;return p===A}function l(h){let p=h.target;p.removeEventListener("dispose",l);let A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Cm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){c(A.target)}function c(A){A.index!==null&&e.remove(A.index);for(let v in A.attributes)e.remove(A.attributes[v]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let m=r.get(A);m&&(e.remove(m),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function l(A,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function f(A){let m=A.attributes;for(let v in m)e.update(m[v],i.ARRAY_BUFFER)}function u(A){let m=A.index,v=A.attributes.position,d=0;if(v===void 0)return;let b=m!==null?m.count:v.count-1,B=v.count>=65535?Hs:Gs,S=new B(Math.ceil(b/3)*6,1),D=S.array;if(m!==null){let g=m.array;d=m.version;for(let E=0,L=0;E<b;E+=3){let C=g[E+0],k=g[E+1],W=g[E+2];D[L++]=C,D[L++]=k,D[L++]=k,D[L++]=W,D[L++]=W,D[L++]=C}}else{d=v.version;for(let g=0,E=0;g<b;g+=3){let L=g+0,C=g+1,k=g+2;D[E++]=L,D[E++]=C,D[E++]=C,D[E++]=k,D[E++]=k,D[E++]=L}}S.version=d;let M=r.get(A);M&&e.remove(M),r.set(A,S)}function h(A){let m=r.get(A);if(m){let v=A.index;v!==null&&m.version<v.version&&u(A)}else u(A);return r.get(A)}function p(){for(let A in s){let m=s[A].deref();m!==void 0&&c(m)}}return{get:l,update:f,getWireframeAttribute:h,dispose:p}}function Bm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function l(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),t.update(h,n,p))}function f(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Tm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],B=0;p===!0&&(B=1),A===!0&&(B=2),m===!0&&(B=3);let S=o.attributes.position.count*B,D=1;S>e.maxTextureSize&&(D=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*D*4*u),g=new Ns(M,S,D,u);g.type=Fn,g.needsUpdate=!0;let E=B*4;for(let C=0;C<u;C++){let k=v[C],W=d[C],G=b[C],U=S*D*4*C;for(let K=0;K<k.count;K++){let ie=K*E;p===!0&&(s.fromBufferAttribute(k,K),M[U+ie+0]=s.x,M[U+ie+1]=s.y,M[U+ie+2]=s.z,M[U+ie+3]=0),A===!0&&(s.fromBufferAttribute(W,K),M[U+ie+4]=s.x,M[U+ie+5]=s.y,M[U+ie+6]=s.z,M[U+ie+7]=0),m===!0&&(s.fromBufferAttribute(G,K),M[U+ie+8]=s.x,M[U+ie+9]=s.y,M[U+ie+10]=s.z,M[U+ie+11]=G.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new st(S,D)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let A=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Rm(i,e,t,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Fm={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function Im(i,e,t,n,s,r){let a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Kt;f.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new dn([0,2,0,0,2,0],2));let u=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new on(f,u),p=new Si(-1,1,1,-1,0,1),A=null,m=null,v=!1,d,b=null,B=[],S=!1,D=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),c!==null&&c.setSize(M,g);for(let E=0;E<B.length;E++){let L=B[E];L.setSize&&L.setSize(M,g)}},this.setEffects=function(M){B=M,S=B.length>0&&B[0].isRenderPass===!0;let g=a.width,E=a.height;B.length>0&&o===null&&(o=new $t(g,E,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new $t(g,E,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&B.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new li(g,E),r===!0&&(l.format=Jn,l.type=zi)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<B.length;C++){let k=B[C];k.setSize&&k.setSize(g,E),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(M,g){if(v||M.toneMapping===Rn&&B.length===0)return!1;if(b=g,g!==null){let E=g.width,L=g.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return S===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=Rn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=d,v=!0;let g=performance.now(),E=(g-D)/1e3;D=g;let L=a,C=o;for(let k=0;k<B.length;k++){let W=B[k];W.enabled!==!1&&(W.render(M,C,L,E),W.needsSwap!==!1&&(L=C,C=C===o?c:o))}if(A!==M.outputColorSpace||m!==M.toneMapping){A=M.outputColorSpace,m=M.toneMapping,u.defines={},Mt.getTransfer(A)===Ft&&(u.defines.SRGB_TRANSFER="");let k=Fm[m];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(b),M.render(h,p),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Qh=new fn,Xh=new li(1,1),Yh=new Vs(1),jh=new Ns,Jh=new ta,Zh=new zs,Ch=[],Sh=[],Bh=new Float32Array(16),Th=new Float32Array(9),Dh=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Yt(t,n)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Yt(t,n)}}function Gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),Yt(t,n)}}function Hm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mo(Xh):r=Qh,t.setTexture2D(e||r,s)}function jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mo(Yh):r=Zh,t.setTextureCube(e||r,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jh,s)}function $m(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return km;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return zm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Km;case 36295:return Qm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Zm}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ag(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function cg(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mo(Xh):a=Qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function vg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mo(Yh):a=Zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jh,r[a])}function Ag(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function bg(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rh(t,l===void 0?new Wc(o,i,e):new qc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Kc(o),Rh(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);bg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yg=37297,_g=0;function Eg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ih=new gt;function Mg(i){Mt._getMatrix(Ih,Mt.workingColorSpace,i);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Eg(i.getShaderSource(e),o)}else return r}function wg(i,e){let t=Mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[uc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[pc]:"ACESFilmic",[gc]:"AgX",[Js]:"Neutral",[mc]:"Custom"};function Sg(i,e){let t=Cg[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lo=new oe;function Bg(){Mt.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),e=lo.y.toFixed(4),t=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Dg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cr(i){return i!==""}function Lh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(Fg,Ig)}function Ig(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(Pg,Lg)}function Lg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ug={[Ys]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Ng(i){return Ug[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[Ri]:"ENVMAP_MODE_REFRACTION"};function kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gg={[hc]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function Hg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[i.combine]||"ENVMAP_BLENDING_NONE"}function zg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ng(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=kg(t),u=Hg(t),h=Tg(t),p=Dg(r),A=s.createProgram(),m,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cr).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cr).join(`
`),v.length>0&&(v+=`
`)):(m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),v=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?yt.tonemapping_pars_fragment:"",t.toneMapping!==Rn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=Qc(a),a=Lh(a,t),a=Uh(a,t),o=Qc(o),o=Lh(o,t),o=Uh(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=d+m+a,B=d+v+o,S=Fh(s,s.VERTEX_SHADER,b),D=Fh(s,s.FRAGMENT_SHADER,B);s.attachShader(A,S),s.attachShader(A,D),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function M(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(A)||"",W=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(D)||"",U=k.trim(),K=W.trim(),ie=G.trim(),q=!0,ae=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,S,D);else{let $=Ph(s,S,"vertex"),V=Ph(s,D,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+$+`
`+V)}else U!==""?dt("WebGLProgram: Program Info Log:",U):(K===""||ie==="")&&(ae=!1);ae&&(C.diagnostics={runnable:q,programLog:U,vertexShader:{log:K,prefix:m},fragmentShader:{log:ie,prefix:v}})}s.deleteShader(S),s.deleteShader(D),g=new Es(s,A),E=Rg(s,A)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(A,yg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_g++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=S,this.fragmentShader=D,this}var Vg=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}};function Wg(i){return i===Fi||i===sr||i===rr}function qg(i,e,t,n,s,r){let a=new Os,o=new Xc,c=new Set,l=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function A(g,E,L,C,k,W){let G=C.fog,U=k.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,ie=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=e.get(g.envMap||K,ie),ae=h[g.type],$=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&dt("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,me=V!==void 0?V.length:0,Ae=0;U.morphAttributes.position!==void 0&&(Ae=1),U.morphAttributes.normal!==void 0&&(Ae=2),U.morphAttributes.color!==void 0&&(Ae=3);let He,se,pe,we;if(ae){let Ve=$n[ae];He=Ve.vertexShader,se=Ve.fragmentShader}else{He=g.vertexShader,se=g.fragmentShader;let Ve=o.getVertexShaderStage(g),At=o.getFragmentShaderStage(g);o.update(g,Ve,At),pe=Ve.id,we=At.id}let Le=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ne=k.isInstancedMesh===!0,ut=k.isBatchedMesh===!0,je=!!g.map,Z=!!g.matcap,de=!!q,ce=de&&q.isPMREMTexture===!0,Qe=!!g.aoMap,Ge=!!g.lightMap,$e=!!g.bumpMap&&g.wireframe===!1,Oe=!!g.normalMap,te=!!g.displacementMap,Q=!!g.emissiveMap,xe=!!g.metalnessMap,P=!!g.roughnessMap,Y=g.anisotropy>0,T=g.clearcoat>0,F=g.diffuseRoughness>0,O=g.dispersion>0,y=g.retroreflectivity>0,z=g.iridescence>0,R=g.sheen>0,ne=g.transmission>0,le=Y&&!!g.anisotropyMap,w=T&&!!g.clearcoatMap,x=T&&!!g.clearcoatNormalMap,J=T&&!!g.clearcoatRoughnessMap,ve=F&&!!g.diffuseRoughnessMap,ge=z&&!!g.iridescenceMap,Be=z&&!!g.iridescenceThicknessMap,Ie=R&&!!g.sheenColorMap,ue=R&&!!g.sheenRoughnessMap,fe=!!g.specularMap,Te=!!g.specularColorMap,Xe=!!g.specularIntensityMap,N=ne&&!!g.transmissionMap,he=ne&&!!g.thicknessMap,be=!!g.gradientMap,De=!!g.alphaMap,Re=g.alphaTest>0,ze=!!g.alphaHash,lt=!!g.extensions,ye=Rn;g.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ye=i.toneMapping);let xt=ce?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,nt={shaderID:ae,shaderType:g.type,shaderName:g.name,vertexShader:He,fragmentShader:se,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:ut,batchingColor:ut&&k._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&k.instanceColor!==null,instancingMorph:Ne&&k.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:je,matcap:Z,envMap:de,envMapMode:de&&q.mapping,envMapPMREM:ce,envMapMaxLod:ce?xt.length-1:null,envMapSize:ce?xt[0].width:null,aoMap:Qe,lightMap:Ge,bumpMap:$e,normalMap:Oe,displacementMap:te,emissiveMap:Q,normalMapObjectSpace:Oe&&g.normalMapType===ah,normalMapTangentSpace:Oe&&g.normalMapType===ao,packedNormalMap:Oe&&g.normalMapType===ao&&Wg(g.normalMap.format),metalnessMap:xe,roughnessMap:P,anisotropy:Y,anisotropyMap:le,clearcoat:T,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:J,diffuseRoughness:F,diffuseRoughnessMap:ve,dispersion:O,retroreflection:y,iridescence:z,iridescenceMap:ge,iridescenceThicknessMap:Be,sheen:R,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Te,specularIntensityMap:Xe,transmission:ne,transmissionMap:N,thicknessMap:he,gradientMap:be,opaque:g.transparent===!1&&g.blending===ys&&g.alphaToCoverage===!1,alphaMap:De,alphaTest:Re,alphaHash:ze,combine:g.combine,mapUv:je&&p(g.map.channel),aoMapUv:Qe&&p(g.aoMap.channel),lightMapUv:Ge&&p(g.lightMap.channel),bumpMapUv:$e&&p(g.bumpMap.channel),normalMapUv:Oe&&p(g.normalMap.channel),displacementMapUv:te&&p(g.displacementMap.channel),emissiveMapUv:Q&&p(g.emissiveMap.channel),metalnessMapUv:xe&&p(g.metalnessMap.channel),roughnessMapUv:P&&p(g.roughnessMap.channel),anisotropyMapUv:le&&p(g.anisotropyMap.channel),clearcoatMapUv:w&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(g.sheenRoughnessMap.channel),specularMapUv:fe&&p(g.specularMap.channel),specularColorMapUv:Te&&p(g.specularColorMap.channel),specularIntensityMapUv:Xe&&p(g.specularIntensityMap.channel),transmissionMapUv:N&&p(g.transmissionMap.channel),thicknessMapUv:he&&p(g.thicknessMap.channel),alphaMapUv:De&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Oe||Y),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(je||De),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:je&&g.map.isVideoTexture===!0&&Mt.getTransfer(g.map.colorSpace)===Ft,decodeVideoTextureEmissive:Q&&g.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(g.emissiveMap.colorSpace)===Ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cn,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:lt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&g.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function m(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)E.push(L),E.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(v(E,g),d(E,g)),E.push(g.customProgramCacheKey),E.join()}function v(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function d(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let E=h[g.type],L;if(E){let C=$n[E];L=Ah.clone(C.uniforms)}else L=g.uniforms;return L}function B(g,E){let L=f.get(E);return L!==void 0?++L.usedTimes:(L=new zg(i,E,g,s),l.push(L),f.set(E,L)),L}function S(g){if(--g.usedTimes===0){let E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),f.delete(g.cacheKey),g.destroy()}}function D(g){o.remove(g)}function M(){o.dispose()}return{getParameters:A,getProgramCacheKey:m,getUniforms:b,acquireProgram:B,releaseProgram:S,releaseShaderCache:D,programs:l,dispose:M}}function Kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,A,m,v,d){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:p,material:A,materialVariant:a(h),groupOrder:m,renderOrder:h.renderOrder,z:v,group:d},i[e]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=A,b.materialVariant=a(h),b.groupOrder=m,b.renderOrder=h.renderOrder,b.z=v,b.group=d),e++,b}function c(h,p,A,m,v,d,b){b.reversedDepth===!0&&(v=-v);let B=o(h,p,A,m,v,d);A.transmission>0?n.push(B):A.transparent===!0?s.push(B):t.push(B)}function l(h,p,A,m,v,d){let b=o(h,p,A,m,v,d);A.transmission>0?n.unshift(b):A.transparent===!0?s.unshift(b):t.unshift(b)}function f(h,p){t.length>1&&t.sort(h||Qg),n.length>1&&n.sort(p||kh),s.length>1&&s.sort(p||kh)}function u(){for(let h=e,p=i.length;h<p;h++){let A=i[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function Xg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new mt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jg=0;function Zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){let e=new Yg,t=jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new oe,r=new Ht,a=new Ht;function o(l){let f=0,u=0,h=0,p=0,A=0,m=0,v=0,d=0,b=0,B=0,S=0,D=0,M=0,g=0,E=0,L=0;l.sort(Zg);for(let k=0,W=l.length;k<W;k++){let G=l[k],U=G.color,K=G.intensity,ie=G.distance,q=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Fi?q=G.shadow.map.texture:q=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=U.r*K,u+=U.g*K,h+=U.b*K;else if(G.isSunLight){let ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let $=G.shadow,V=t.get(G);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[A]=V,n.sunShadowMap[A]=q;let me=$.getViewportCount();for(let Ae=0;Ae<me;Ae++)n.sunShadowMatrix[m+Ae]=$.getMatrix(Ae),n.sunShadowCascade[m+Ae]=$._cascadeData[Ae];m+=me,A++}n.sun[p]=ae,p++}else if(G.isDirectionalLight){let ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let $=G.shadow,V=t.get(G);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[v]=V,n.directionalShadowMap[v]=q,n.directionalShadowMatrix[v]=G.shadow.matrix,D++}n.directional[v]=ae,v++}else if(G.isSpotLight){let ae=e.get(G);ae.position.setFromMatrixPosition(G.matrixWorld),ae.color.copy(U).multiplyScalar(K),ae.distance=ie,ae.coneCos=Math.cos(G.angle),ae.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ae.decay=G.decay,n.spot[b]=ae;let $=G.shadow;if(G.map&&(n.spotLightMap[E]=G.map,E++,$.updateMatrices(G),G.castShadow&&L++),n.spotLightMatrix[b]=$.matrix,G.castShadow){let V=t.get(G);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[b]=V,n.spotShadowMap[b]=q,g++}b++}else if(G.isRectAreaLight){let ae=e.get(G);ae.color.copy(U).multiplyScalar(K),ae.halfWidth.set(G.width*.5,0,0),ae.halfHeight.set(0,G.height*.5,0),n.rectArea[B]=ae,B++}else if(G.isPointLight){let ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),ae.distance=G.distance,ae.decay=G.decay,G.castShadow){let $=G.shadow,V=t.get(G);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=G.shadow.matrix,M++}n.point[d]=ae,d++}else if(G.isHemisphereLight){let ae=e.get(G);ae.skyColor.copy(G.color).multiplyScalar(K),ae.groundColor.copy(G.groundColor).multiplyScalar(K),n.hemi[S]=ae,S++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.sunLength!==p||C.directionalLength!==v||C.pointLength!==d||C.spotLength!==b||C.rectAreaLength!==B||C.hemiLength!==S||C.numSunShadows!==A||C.numDirectionalShadows!==D||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=v,n.spot.length=b,n.rectArea.length=B,n.point.length=d,n.hemi.length=S,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=v,C.pointLength=d,C.spotLength=b,C.rectAreaLength=B,C.hemiLength=S,C.numSunShadows=A,C.numDirectionalShadows=D,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=E,n.version=Jg++)}function c(l,f){let u=0,h=0,p=0,A=0,m=0,v=0,d=f.matrixWorldInverse;for(let b=0,B=l.length;b<B;b++){let S=l[b];if(S.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(d),u++}else if(S.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(d),h++}else if(S.isSpotLight){let D=n.spot[A];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(d),D.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(d),A++}else if(S.isRectAreaLight){let D=n.rectArea[m];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(d),a.identity(),r.copy(S.matrixWorld),r.premultiply(d),a.extractRotation(r),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){let D=n.hemi[v];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(d),v++}}}return{setup:o,setupView:c,state:n}}function Hh(i){let e=new $g(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function e0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hh(i),e.set(s,[o])):r>=a.length?(o=new Hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`,i0=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],s0=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],zh=new Ht,or=new oe,zc=new oe;function r0(i,e,t){let n=new _i,s=new st,r=new st,a=new ct,o=new oa,c=new ca,l={},f=t.maxTextureSize,u={[Dn]:en,[en]:Dn,[cn]:cn},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let A=new Kt;A.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new on(A,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let d=this.type;this.render=function(M,g,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===zl&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Hi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let G=d!==this.type;G&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(K=>K.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,K=M.length;U<K;U++){let ie=M[U],q=ie.shadow;if(q===void 0){dt("WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ae=q.getFrameExtents();s.multiply(ae),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ae.x),s.x=r.x*ae.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ae.y),s.y=r.y*ae.y,q.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=$,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===bs){if(ie.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new $t(s.x,s.y,{format:Fi,type:mn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),q.map.texture.name=ie.name+".shadowMap",q.map.depthTexture=new li(s.x,s.y,Fn),q.map.depthTexture.name=ie.name+".shadowMapDepth",q.map.depthTexture.format=Xn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt}else ie.isPointLight?(q.map=new Wi(s.x),q.map.depthTexture=new Vs(s.x,zn)):(q.map=new $t(s.x,s.y),q.map.depthTexture=new li(s.x,s.y,zn)),q.map.depthTexture.name=ie.name+".shadowMap",q.map.depthTexture.format=Xn,this.type===Ys?(q.map.depthTexture.compareFunction=$?Sc:Cc,q.map.depthTexture.minFilter=Vt,q.map.depthTexture.magFilter=Vt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let V=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ie.isPointLight!==!0&&q.updateMatrices(ie,E);let me=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let Ae=0;Ae<V;Ae++){let He=q.getCamera(Ae);if(ie.isPointLight){let se=q.camera,pe=q.matrix,we=ie.distance||se.far;we!==se.far&&(se.far=we,se.updateProjectionMatrix()),or.setFromMatrixPosition(ie.matrixWorld),se.position.copy(or),zc.copy(se.position),zc.add(i0[Ae]),se.up.copy(s0[Ae]),se.lookAt(zc),se.updateMatrixWorld(),pe.makeTranslation(-or.x,-or.y,-or.z),zh.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),q._frustum.setFromProjectionMatrix(zh,se.coordinateSystem,se.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(q.map),i.clear());let se=q.getViewport(Ae);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),W.viewport(a)}n=q.getFrustum(Ae),S(g,E,He,ie,me,this.type)}q.isPointLightShadow!==!0&&this.type===bs&&b(q,E),q.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(L,C,k)};function b(M,g){let E=e.update(m);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new $t(s.x,s.y,{format:Fi,type:mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,E,h,m,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,E,p,m,null)}function B(M,g,E,L){let C=null,k=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)C=k;else if(C=E.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=C.uuid,G=g.uuid,U=l[W];U===void 0&&(U={},l[W]=U);let K=U[G];K===void 0&&(K=C.clone(),U[G]=K,g.addEventListener("dispose",D)),C=K}if(C.visible=g.visible,C.wireframe=g.wireframe,L===bs?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let W=i.properties.get(C);W.light=E}return C}function S(M,g,E,L,C,k){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===bs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let U=e.update(M),K=M.material;if(Array.isArray(K)){let ie=U.groups;for(let q=0,ae=ie.length;q<ae;q++){let $=ie[q],V=K[$.materialIndex];if(V&&V.visible){let me=B(M,V,L,k);M.onBeforeShadow(i,M,g,E,U,me,$),i.renderBufferDirect(E,null,U,me,M,$),M.onAfterShadow(i,M,g,E,U,me,$)}}}else if(K.visible){let ie=B(M,K,L,k);M.onBeforeShadow(i,M,g,E,U,ie,null),i.renderBufferDirect(E,null,U,ie,M,null),M.onAfterShadow(i,M,g,E,U,ie,null)}}let G=M.children;for(let U=0,K=G.length;U<K;U++)S(G[U],g,E,L,C,k)}function D(M){M.target.removeEventListener("dispose",D);for(let E in l){let L=l[E],C=M.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function a0(i,e){function t(){let N=!1,he=new ct,be=null,De=new ct(0,0,0,0);return{setMask:function(Re){be!==Re&&!N&&(i.colorMask(Re,Re,Re,Re),be=Re)},setLocked:function(Re){N=Re},setClear:function(Re,ze,lt,ye,xt){xt===!0&&(Re*=ye,ze*=ye,lt*=ye),he.set(Re,ze,lt,ye),De.equals(he)===!1&&(i.clearColor(Re,ze,lt,ye),De.copy(he))},reset:function(){N=!1,be=null,De.set(-1,0,0,0)}}}function n(){let N=!1,he=!1,be=null,De=null,Re=null;return{setReversed:function(ze){if(he!==ze){let lt=e.get("EXT_clip_control");ze?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),he=ze;let ye=Re;Re=null,this.setClear(ye)}},getReversed:function(){return he},setTest:function(ze){ze?_e(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ze){be!==ze&&!N&&(i.depthMask(ze),be=ze)},setFunc:function(ze){if(he&&(ze=vh[ze]),De!==ze){switch(ze){case Vr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case qr:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Kr:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ze}},setLocked:function(ze){N=ze},setClear:function(ze){Re!==ze&&(Re=ze,he&&(ze=1-ze),i.clearDepth(ze))},reset:function(){N=!1,be=null,De=null,Re=null,he=!1}}}function s(){let N=!1,he=null,be=null,De=null,Re=null,ze=null,lt=null,ye=null,xt=null;return{setTest:function(nt){N||(nt?_e(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(nt){he!==nt&&!N&&(i.stencilMask(nt),he=nt)},setFunc:function(nt,Ve,At){(be!==nt||De!==Ve||Re!==At)&&(i.stencilFunc(nt,Ve,At),be=nt,De=Ve,Re=At)},setOp:function(nt,Ve,At){(ze!==nt||lt!==Ve||ye!==At)&&(i.stencilOp(nt,Ve,At),ze=nt,lt=Ve,ye=At)},setLocked:function(nt){N=nt},setClear:function(nt){xt!==nt&&(i.clearStencil(nt),xt=nt)},reset:function(){N=!1,he=null,be=null,De=null,Re=null,ze=null,lt=null,ye=null,xt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,f={},u={},h={},p=new WeakMap,A=[],m=null,v=!1,d=null,b=null,B=null,S=null,D=null,M=null,g=null,E=new mt(0,0,0),L=0,C=!1,k=null,W=null,G=null,U=null,K=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ae=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),q=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=ae>=2);let V=null,me={},Ae=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),se=new ct().fromArray(Ae),pe=new ct().fromArray(He);function we(N,he,be,De){let Re=new Uint8Array(4),ze=i.createTexture();i.bindTexture(N,ze),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<be;lt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(he+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return ze}let Le={};Le[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(ls),Oe(!1),te(sc),_e(i.CULL_FACE),Ge(Hi);function _e(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Ne(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function ut(N,he){return N===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===he&&h[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),h[i.DRAW_FRAMEBUFFER]=he,h[i.READ_FRAMEBUFFER]=he,!0):h[N]===he?!1:(i.bindFramebuffer(N,he),h[N]=he,!0)}function je(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),h[N]||null}function Z(N,he){let be=A,De=!1;if(N){be=p.get(he),be===void 0&&(be=[],p.set(he,be));let Re=N.textures;if(be.length!==Re.length||be[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,lt=Re.length;ze<lt;ze++)be[ze]=i.COLOR_ATTACHMENT0+ze;be.length=Re.length,De=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,De=!0);De&&i.drawBuffers(be)}function de(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let ce={[Ti]:i.FUNC_ADD,[Vl]:i.FUNC_SUBTRACT,[Wl]:i.FUNC_REVERSE_SUBTRACT};ce[ql]=i.MIN,ce[cc]=i.MAX;let Qe={[js]:i.ZERO,[gn]:i.ONE,[Kl]:i.SRC_COLOR,[Di]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Ql]:i.ONE_MINUS_SRC_COLOR,[wn]:i.ONE_MINUS_SRC_ALPHA,[lc]:i.ONE_MINUS_DST_COLOR,[Yl]:i.ONE_MINUS_DST_ALPHA,[Zl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,he,be,De,Re,ze,lt,ye,xt,nt){if(N===Hi){v===!0&&(Ne(i.BLEND),v=!1);return}if(v===!1&&(_e(i.BLEND),v=!0),N!==Gn){if(N!==d||nt!==C){if((b!==Ti||D!==Ti)&&(i.blendEquation(i.FUNC_ADD),b=Ti,D=Ti),nt)switch(N){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",N);break}else switch(N){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",N);break}B=null,S=null,M=null,g=null,E.set(0,0,0),L=0,d=N,C=nt}return}Re=Re||he,ze=ze||be,lt=lt||De,(he!==b||Re!==D)&&(i.blendEquationSeparate(ce[he],ce[Re]),b=he,D=Re),(be!==B||De!==S||ze!==M||lt!==g)&&(i.blendFuncSeparate(Qe[be],Qe[De],Qe[ze],Qe[lt]),B=be,S=De,M=ze,g=lt),(ye.equals(E)===!1||xt!==L)&&(i.blendColor(ye.r,ye.g,ye.b,xt),E.copy(ye),L=xt),d=N,C=!1}function $e(N,he){N.side===cn?Ne(i.CULL_FACE):_e(i.CULL_FACE);let be=N.side===en;he&&(be=!be),Oe(be),N.blending===ys&&N.transparent===!1?Ge(Hi):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let De=N.stencilWrite;o.setTest(De),De&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){k!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),k=N)}function te(N){N!==Gl?(_e(i.CULL_FACE),N!==W&&(N===sc?i.cullFace(i.BACK):N===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),W=N}function Q(N){N!==G&&(q&&i.lineWidth(N),G=N)}function xe(N,he,be){N?(_e(i.POLYGON_OFFSET_FILL),(U!==he||K!==be)&&(U=he,K=be,a.getReversed()&&(he=-he,be=-be),i.polygonOffset(he,be))):Ne(i.POLYGON_OFFSET_FILL)}function P(N){N?_e(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Y(N){N===void 0&&(N=i.TEXTURE0+ie-1),V!==N&&(i.activeTexture(N),V=N)}function T(N,he,be){be===void 0&&(V===null?be=i.TEXTURE0+ie-1:be=V);let De=me[be];De===void 0&&(De={type:void 0,texture:void 0},me[be]=De),(De.type!==N||De.texture!==he)&&(V!==be&&(i.activeTexture(be),V=be),i.bindTexture(N,he||Le[N]),De.type=N,De.texture=he)}function F(){let N=me[V];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function O(){try{i.compressedTexImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function z(){try{i.texSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function R(){try{i.texSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function w(){try{i.texStorage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function x(){try{i.texStorage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function J(){try{i.texImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function ve(){try{i.texImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function ge(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function Be(N,he){u[N]!==he&&(i.pixelStorei(N,he),u[N]=he)}function Ie(N){se.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function ue(N){pe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function fe(N,he){let be=l.get(he);be===void 0&&(be=new WeakMap,l.set(he,be));let De=be.get(N);De===void 0&&(De=i.getUniformBlockIndex(he,N.name),i.uniformBlockBinding(he,De,De),be.set(N,De))}function Te(N,he,be){let Re=l.get(he).get(N);c[Re]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,be),c[Re]=be)}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},V=null,me={},h={},c={},p=new WeakMap,A=[],m=null,v=!1,d=null,b=null,B=null,S=null,D=null,M=null,g=null,E=new mt(0,0,0),L=0,C=!1,k=null,W=null,G=null,U=null,K=null,se.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ne,bindFramebuffer:ut,getBoundFramebuffer:je,drawBuffers:Z,useProgram:de,setBlending:Ge,setMaterial:$e,setFlipSided:Oe,setCullFace:te,setLineWidth:Q,setPolygonOffset:xe,setScissorTest:P,activeTexture:Y,bindTexture:T,unbindTexture:F,compressedTexImage2D:O,compressedTexImage3D:y,texImage2D:J,texImage3D:ve,pixelStorei:Be,getParameter:ge,updateUBOMapping:fe,uniformBlockBinding:Te,texStorage2D:w,texStorage3D:x,texSubImage2D:z,texSubImage3D:R,compressedTexSubImage2D:ne,compressedTexSubImage3D:le,scissor:Ie,viewport:ue,reset:Xe}}function o0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,f=new WeakMap,u=new Set,h,p=new WeakMap,A=new Set,m=new FinalizationRegistry(w=>A.delete(w)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(w,x){return v?new OffscreenCanvas(w,x):ds("canvas")}function b(w,x,J){let ve=1,ge=le(w);if((ge.width>J||ge.height>J)&&(ve=J/Math.max(ge.width,ge.height)),ve<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Be=Math.floor(ve*ge.width),Ie=Math.floor(ve*ge.height);h===void 0&&(h=d(Be,Ie));let ue=x?d(Be,Ie):h;return ue.width=Be,ue.height=Ie,ue.getContext("2d").drawImage(w,0,0,Be,Ie),dt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Be+"x"+Ie+")."),ue}else return"data"in w&&dt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),w;return w}function B(w){return w.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){i.generateMipmap(w)}function D(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,x,J,ve,ge,Be=!1){if(w!==null){if(i[w]!==void 0)return i[w];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Ie;ve&&(Ie=e.get("EXT_texture_norm16"),Ie||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=x;if(x===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.R16_EXT),J===i.SHORT&&Ie&&(ue=Ie.R16_SNORM_EXT)),x===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),x===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RG16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),x===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),x===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),x===i.RGB&&(J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGB16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),x===i.RGBA){let fe=Be?Us:Mt.getTransfer(ge);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=fe===Ft?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGBA16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function g(w,x){let J;return w?x===null||x===zn||x===zi?J=i.DEPTH24_STENCIL8:x===Fn?J=i.DEPTH32F_STENCIL8:x===_s&&(J=i.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===zn||x===zi?J=i.DEPTH_COMPONENT24:x===Fn?J=i.DEPTH_COMPONENT32F:x===_s&&(J=i.DEPTH_COMPONENT16),J}function E(w,x){return B(w)===!0||w.isFramebufferTexture&&w.minFilter!==Nt&&w.minFilter!==Vt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function L(w){let x=new WeakRef(w);n.get(w).__ref=x,A.add(x),m.register(w,x,x)}function C(w){let x=n.get(w).__ref;x!==void 0&&(A.delete(x),m.unregister(x))}function k(w){G(w.target)}function W(w){U(w.target)}function G(w){w.removeEventListener("dispose",k),C(w),ie(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function U(w){w.removeEventListener("dispose",W),C(w),ae(w)}function K(){for(let w of A){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):G(x))}A.clear(),u.clear()}function ie(w){let x=n.get(w);if(x.__webglInit===void 0)return;let J=w.source,ve=p.get(J);if(ve){let ge=ve[x.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&q(w),Object.keys(ve).length===0&&p.delete(J)}n.remove(w)}function q(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let J=w.source,ve=p.get(J);delete ve[x.__cacheKey],a.memory.textures--}function ae(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let J=w.depthTexture;if(J&&J.renderTarget===w&&G(J),w.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(x.__webglFramebuffer[ge]))for(let Be=0;Be<x.__webglFramebuffer[ge].length;Be++)i.deleteFramebuffer(x.__webglFramebuffer[ge][Be]);else i.deleteFramebuffer(x.__webglFramebuffer[ge]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ge])}else{if(Array.isArray(x.__webglFramebuffer))for(let ge=0;ge<x.__webglFramebuffer.length;ge++)i.deleteFramebuffer(x.__webglFramebuffer[ge]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ge=0;ge<x.__webglColorRenderbuffer.length;ge++)x.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ge]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ve=w.textures;for(let ge=0,Be=ve.length;ge<Be;ge++){let Ie=n.get(ve[ge]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ve[ge])}n.remove(w)}let $=0;function V(){$=0}function me(){return $}function Ae(w){$=w}function He(){let w=$;return w>=s.maxTextures&&dt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function se(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function pe(w,x){let J=n.get(w);if(w.isVideoTexture&&R(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&J.__version!==w.version){let ve=w.image;if(ve===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(J,w,x);return}}else w.isExternalTexture&&(J.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+x)}function we(w,x){let J=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&J.__version!==w.version){Ge(J,w,x);return}else w.isExternalTexture&&(J.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+x)}function Le(w,x){let J=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&J.__version!==w.version){Ge(J,w,x);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+x)}function _e(w,x){let J=n.get(w);if(w.version>0&&J.__version!==w.version){$e(J,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+x)}let Ne={[jr]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[hs]:i.MIRRORED_REPEAT},ut={[Nt]:i.NEAREST,[Ea]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},je={[ch]:i.NEVER,[Bc]:i.ALWAYS,[lh]:i.LESS,[Cc]:i.LEQUAL,[hh]:i.EQUAL,[Sc]:i.GEQUAL,[uh]:i.GREATER,[dh]:i.NOTEQUAL};function Z(w,x){let J=x.magFilter,ve=x.minFilter;if(x.type===Fn&&x.format!==Xn&&x.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((J!==Nt||ve!==Nt&&ve!==Ea)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Nt,ve=ve!==Nt&&ve!==Vt&&x.mipmaps.length>0?Ea:Nt),i.texParameteri(w,i.TEXTURE_WRAP_S,Ne[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ne[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ne[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ut[J]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ut[ve]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,je[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Nt||x.minFilter!==xc&&x.minFilter!==Hn||x.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function de(w,x){let J=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",k),L(x));let ve=x.source,ge=p.get(ve);ge===void 0&&(ge={},p.set(ve,ge));let Be=se(x);if(Be!==w.__cacheKey){ge[Be]===void 0&&(ge[Be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ge[Be].usedTimes++;let Ie=ge[w.__cacheKey];Ie!==void 0&&(ge[w.__cacheKey].usedTimes--,Ie.usedTimes===0&&q(x)),w.__cacheKey=Be,w.__webglTexture=ge[Be].texture}return J}function ce(w,x,J){return Math.floor(Math.floor(w/J)/x)}function Qe(w,x,J,ve){let Be=w.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,J,ve,x.data);else{Be.sort((Xe,N)=>Xe.start-N.start);let Ie=0;for(let Xe=1;Xe<Be.length;Xe++){let N=Be[Ie],he=Be[Xe],be=N.start+N.count,De=ce(he.start,x.width,4),Re=ce(N.start,x.width,4);he.start<=be+1&&De===Re&&ce(he.start+he.count-1,x.width,4)===De?N.count=Math.max(N.count,he.start+he.count-N.start):(++Ie,Be[Ie]=he)}Be.length=Ie+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Xe=0,N=Be.length;Xe<N;Xe++){let he=Be[Xe],be=Math.floor(he.start/4),De=Math.ceil(he.count/4),Re=be%x.width,ze=Math.floor(be/x.width),lt=De,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Re,ze,lt,ye,J,ve,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Ge(w,x,J){let ve=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ve=i.TEXTURE_3D);let ge=de(w,x),Be=x.source;t.bindTexture(ve,w.__webglTexture,i.TEXTURE0+J);let Ie=n.get(Be);if(Be.version!==Ie.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ye=Mt.getPrimaries(Mt.workingColorSpace),xt=x.colorSpace===In?null:Mt.getPrimaries(x.colorSpace),nt=x.colorSpace===In||ye===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let fe=b(x.image,!1,s.maxTextureSize);fe=ne(x,fe);let Te=r.convert(x.format,x.colorSpace),Xe=r.convert(x.type),N=M(x.internalFormat,Te,Xe,x.normalized,x.colorSpace,x.isVideoTexture);Z(ve,x);let he,be=x.mipmaps,De=x.isVideoTexture!==!0,Re=Ie.__version===void 0||ge===!0,ze=Be.dataReady,lt=E(x,fe);if(x.isDepthTexture)N=g(x.format===Jn,x.type),Re&&(De?t.texStorage2D(i.TEXTURE_2D,1,N,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,N,fe.width,fe.height,0,Te,Xe,null));else if(x.isDataTexture)if(be.length>0){De&&Re&&t.texStorage2D(i.TEXTURE_2D,lt,N,be[0].width,be[0].height);for(let ye=0,xt=be.length;ye<xt;ye++)he=be[ye],De?ze&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,he.width,he.height,Te,Xe,he.data):t.texImage2D(i.TEXTURE_2D,ye,N,he.width,he.height,0,Te,Xe,he.data);x.generateMipmaps=!1}else De?(Re&&t.texStorage2D(i.TEXTURE_2D,lt,N,fe.width,fe.height),ze&&Qe(x,fe,Te,Xe)):t.texImage2D(i.TEXTURE_2D,0,N,fe.width,fe.height,0,Te,Xe,fe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){De&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,N,be[0].width,be[0].height,fe.depth);for(let ye=0,xt=be.length;ye<xt;ye++)if(he=be[ye],x.format!==xn)if(Te!==null)if(De){if(ze)if(x.layerUpdates.size>0){let nt=Lc(he.width,he.height,x.format,x.type);for(let Ve of x.layerUpdates){let At=he.data.subarray(Ve*nt/he.data.BYTES_PER_ELEMENT,(Ve+1)*nt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ve,he.width,he.height,1,Te,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,Te,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,N,he.width,he.height,fe.depth,0,he.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,fe.depth,Te,Xe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,N,he.width,he.height,fe.depth,0,Te,Xe,he.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{De&&Re&&t.texStorage2D(i.TEXTURE_2D,lt,N,be[0].width,be[0].height);for(let ye=0,xt=be.length;ye<xt;ye++)he=be[ye],x.format!==xn?Te!==null?De?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,he.width,he.height,Te,he.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,N,he.width,he.height,0,he.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?ze&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,he.width,he.height,Te,Xe,he.data):t.texImage2D(i.TEXTURE_2D,ye,N,he.width,he.height,0,Te,Xe,he.data)}else if(x.isDataArrayTexture)if(De){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,N,fe.width,fe.height,fe.depth),ze)if(x.layerUpdates.size>0){let ye=Lc(fe.width,fe.height,x.format,x.type);for(let xt of x.layerUpdates){let nt=fe.data.subarray(xt*ye/fe.data.BYTES_PER_ELEMENT,(xt+1)*ye/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,fe.width,fe.height,1,Te,Xe,nt)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,Xe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,fe.width,fe.height,fe.depth,0,Te,Xe,fe.data);else if(x.isData3DTexture)De?(Re&&t.texStorage3D(i.TEXTURE_3D,lt,N,fe.width,fe.height,fe.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,Xe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,N,fe.width,fe.height,fe.depth,0,Te,Xe,fe.data);else if(x.isFramebufferTexture){if(Re)if(De)t.texStorage2D(i.TEXTURE_2D,lt,N,fe.width,fe.height);else{let ye=fe.width,xt=fe.height;for(let nt=0;nt<lt;nt++)t.texImage2D(i.TEXTURE_2D,nt,N,ye,xt,0,Te,Xe,null),ye>>=1,xt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==ye){ye.appendChild(fe),u.add(x),ye.onpaint=At=>{let Ot=At.changedElements;for(let nn of u)Ot.includes(nn.image)&&(nn.needsUpdate=!0)},ye.requestPaint();return}let xt;try{xt=ye.getElementImageDefaultSize(fe)}catch(At){if(At.name!=="InvalidStateError")throw At;ye.requestPaint();return}let nt=Math.ceil(xt.width),Ve=Math.ceil(xt.height);if(nt===0||Ve===0)return;(Re||w.__width!==nt||w.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,nt,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=nt,w.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:nt,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(De&&Re){let ye=le(be[0]);t.texStorage2D(i.TEXTURE_2D,lt,N,ye.width,ye.height)}for(let ye=0,xt=be.length;ye<xt;ye++)he=be[ye],De?ze&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Te,Xe,he):t.texImage2D(i.TEXTURE_2D,ye,N,Te,Xe,he);x.generateMipmaps=!1}else if(De){if(Re){let ye=le(fe);t.texStorage2D(i.TEXTURE_2D,lt,N,ye.width,ye.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Xe,fe)}else t.texImage2D(i.TEXTURE_2D,0,N,Te,Xe,fe);B(x)&&x.mipmapsAutoUpdate===!0&&S(ve),Ie.__version=Be.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function $e(w,x,J){if(x.image.length!==6)return;let ve=de(w,x),ge=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+J);let Be=n.get(ge);if(ge.version!==Be.__version||ve===!0){t.activeTexture(i.TEXTURE0+J);let Ie=Mt.getPrimaries(Mt.workingColorSpace),ue=x.colorSpace===In?null:Mt.getPrimaries(x.colorSpace),fe=x.colorSpace===In||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Te=x.isCompressedTexture||x.image[0].isCompressedTexture,Xe=x.image[0]&&x.image[0].isDataTexture,N=[];for(let Ve=0;Ve<6;Ve++)!Te&&!Xe?N[Ve]=b(x.image[Ve],!0,s.maxCubemapSize):N[Ve]=Xe?x.image[Ve].image:x.image[Ve],N[Ve]=ne(x,N[Ve]);let he=N[0],be=r.convert(x.format,x.colorSpace),De=r.convert(x.type),Re=M(x.internalFormat,be,De,x.normalized,x.colorSpace),ze=x.isVideoTexture!==!0,lt=Be.__version===void 0||ve===!0,ye=ge.dataReady,xt=E(x,he);Z(i.TEXTURE_CUBE_MAP,x);let nt;if(x.isDepthTexture){if(Re=g(x.format===Jn,x.type),lt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,he.width,he.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Re,he.width,he.height,0,be,De,null)}else if(Te){ze&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Re,he.width,he.height);for(let Ve=0;Ve<6;Ve++){nt=N[Ve].mipmaps;for(let At=0;At<nt.length;At++){let Ot=nt[At];x.format!==xn?be!==null?ze?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,0,0,Ot.width,Ot.height,be,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,Re,Ot.width,Ot.height,0,Ot.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,0,0,Ot.width,Ot.height,be,De,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At,Re,Ot.width,Ot.height,0,be,De,Ot.data)}}}else{if(nt=x.mipmaps,ze&&lt){nt.length>0&&xt++;let Ve=le(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Re,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Xe){ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,N[Ve].width,N[Ve].height,be,De,N[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Re,N[Ve].width,N[Ve].height,0,be,De,N[Ve].data);for(let At=0;At<nt.length;At++){let nn=nt[At].image[Ve].image;ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,0,0,nn.width,nn.height,be,De,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,Re,nn.width,nn.height,0,be,De,nn.data)}}else{ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,be,De,N[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Re,be,De,N[Ve]);for(let At=0;At<nt.length;At++){let Ot=nt[At];ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,0,0,be,De,Ot.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,At+1,Re,be,De,Ot.image[Ve])}}}B(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Be.__version=ge.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Oe(w,x,J,ve,ge,Be){let Ie=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),fe=M(J.internalFormat,Ie,ue,J.normalized,J.colorSpace),Te=n.get(x),Xe=n.get(J);if(Xe.__renderTarget=x,!Te.__hasExternalTextures){let N=Math.max(1,x.width>>Be),he=Math.max(1,x.height>>Be);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Be,fe,N,he,x.depth,0,Ie,ue,null):t.texImage2D(ge,Be,fe,N,he,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),z(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ge,Xe.__webglTexture,0,y(x)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ge,Xe.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(w,x,J){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let ve=x.depthTexture,ge=ve&&ve.isDepthTexture?ve.type:null,Be=g(x.stencilBuffer,ge),Ie=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;z(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,y(x),Be,x.width,x.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,y(x),Be,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Be,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,w)}else{let ve=x.textures;for(let ge=0;ge<ve.length;ge++){let Be=ve[ge],Ie=r.convert(Be.format,Be.colorSpace),ue=r.convert(Be.type),fe=M(Be.internalFormat,Ie,ue,Be.normalized,Be.colorSpace);z(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,y(x),fe,x.width,x.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,y(x),fe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,fe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(w,x,J){let ve=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(x.depthTexture);ge.__renderTarget=x;let Be=ve?x.depthTexture.image[0]:x.depthTexture.image;(!ge.__webglTexture||Be.width!==x.width||Be.height!==x.height)&&(Be.width=x.width,Be.height=x.height,x.depthTexture.needsUpdate=!0),ve?_e(x.depthTexture,0):pe(x.depthTexture,0);let Ie=ge.__webglTexture,ue=y(x),fe=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Te=x.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Xn)z(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,fe,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Te,fe,Ie,0);else if(x.depthTexture.format===Jn)z(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,fe,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Te,fe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(w){let x=n.get(w),J=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ve=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ve){let ge=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ve.removeEventListener("dispose",ge)};ve.addEventListener("dispose",ge),x.__depthDisposeCallback=ge}x.__boundDepthTexture=ve}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(J)for(let ve=0;ve<6;ve++)Q(x.__webglFramebuffer[ve],w,ve);else w.texture.mipmaps.length>0?Q(x.__webglFramebuffer[0],w,0):Q(x.__webglFramebuffer,w,0);else if(J){x.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ve]),x.__webglDepthbuffer[ve]===void 0)x.__webglDepthbuffer[ve]=i.createRenderbuffer(),te(x.__webglDepthbuffer[ve],w,!1);else{let ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=x.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Be)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),te(x.__webglDepthbuffer,w,!1);else{let ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(w,x,J){let ve=n.get(w);x!==void 0&&Oe(ve.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&xe(w)}function Y(w){let x=w.texture,J=n.get(w),ve=n.get(x);w.addEventListener("dispose",W),L(w);let ge=w.textures,Be=w.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=x.version,a.memory.textures++),Be){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(x.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let fe=0;fe<x.mipmaps.length;fe++)J.__webglFramebuffer[ue][fe]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(x.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<x.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,fe=ge.length;ue<fe;ue++){let Te=n.get(ge[ue]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&z(w)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<ge.length;ue++){let fe=ge[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);let Te=r.convert(fe.format,fe.colorSpace),Xe=r.convert(fe.type),N=M(fe.internalFormat,Te,Xe,fe.normalized,fe.colorSpace,w.isXRRenderTarget===!0),he=y(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,N,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),te(J.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Z(i.TEXTURE_CUBE_MAP,x);for(let ue=0;ue<6;ue++)if(x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)Oe(J.__webglFramebuffer[ue][fe],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else Oe(J.__webglFramebuffer[ue],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);B(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ue=0,fe=ge.length;ue<fe;ue++){let Te=ge[ue],Xe=n.get(Te),N=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Xe.__webglTexture),Z(N,Te),Oe(J.__webglFramebuffer,w,Te,i.COLOR_ATTACHMENT0+ue,N,0),B(Te)&&S(N)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ve.__webglTexture),Z(ue,x),x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)Oe(J.__webglFramebuffer[fe],w,x,i.COLOR_ATTACHMENT0,ue,fe);else Oe(J.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ue,0);B(x)?S(ue):x.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&xe(w)}function T(w){let x=w.textures;for(let J=0,ve=x.length;J<ve;J++){let ge=x[J];if(B(ge)&&ge.mipmapsAutoUpdate===!0){let Be=D(w),Ie=n.get(ge).__webglTexture;t.bindTexture(Be,Ie),S(Be),t.unbindTexture()}}}let F=[];function O(w){if(w.samples>0){if(z(w)===!1){let x=w.textures,J=w.width,ve=w.height,ge=i.COLOR_BUFFER_BIT,Be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(w),ue=x.length>1;if(ue)for(let Te=0;Te<x.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<x.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let Xe=n.get(x[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,J,ve,0,0,J,ve,ge,i.NEAREST),c===!0&&(F.length=0,F.push(i.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&F.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Te=0;Te<x.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let Xe=n.get(x[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function y(w){return Math.min(s.maxSamples,w.samples)}function z(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function R(w){let x=a.render.frame;f.get(w)!==x&&(f.set(w,x),w.update())}function ne(w,x){let J=w.colorSpace,ve=w.format,ge=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||J!==Ls&&J!==In&&(Mt.getTransfer(J)===Ft?(ve!==xn||ge!==vn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",J)),x}function le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=V,this.getTextureUnits=me,this.setTextureUnits=Ae,this.setTexture2D=pe,this.setTexture2DArray=we,this.setTexture3D=Le,this.setTextureCube=_e,this.rebindTextures=P,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=z,this.dispose=K}function c0(i,e){function t(n,s=In){let r,a=Mt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===bc)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Mc)return i.RGB;if(n===xn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ra||n===Fa||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Ua||n===Na||n===Oa||n===sr||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Ha||n===za||n===Va||n===Wa||n===qa||n===Ka||n===Qa||n===Xa||n===Ya||n===ja||n===Ja||n===Za||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===rr||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h0=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:l0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,p=null,A=null,m=typeof XRWebGLBinding<"u",v=new jc,d={},b=t.getContextAttributes(),B=null,S=null,D=[],M=[],g=new st,E=null,L=null,C=new un;C.viewport=new ct;let k=new un;k.viewport=new ct;let W=[C,k],G=new ya,U=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let pe=D[se];return pe===void 0&&(pe=new ms,D[se]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(se){let pe=D[se];return pe===void 0&&(pe=new ms,D[se]=pe),pe.getGripSpace()},this.getHand=function(se){let pe=D[se];return pe===void 0&&(pe=new ms,D[se]=pe),pe.getHandSpace()};function ie(se){let pe=M.indexOf(se.inputSource);if(pe===-1)return;let we=D[pe];we!==void 0&&(we.update(se.inputSource,se.frame,l||a),we.dispatchEvent({type:se.type,data:se.inputSource}))}function q(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ae);for(let se=0;se<D.length;se++){let pe=M[se];pe!==null&&(M[se]=null,D[se].disconnect(pe))}U=null,K=null,v.reset();for(let se in d)delete d[se];if(e.setRenderTarget(B),p=null,h=null,u=null,s=null,S=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),L!==null){let se=L.camera;se.fov=L.fov,se.zoom=L.zoom,se.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(B=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Le=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?Jn:Xn,Le=b.stencil?zi:zn);let Ne={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new $t(h.textureWidth,h.textureHeight,{format:xn,type:vn,depthTexture:new li(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new $t(p.framebufferWidth,p.framebufferHeight,{format:xn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(se){for(let pe=0;pe<se.removed.length;pe++){let we=se.removed[pe],Le=M.indexOf(we);Le>=0&&(M[Le]=null,D[Le].disconnect(we))}for(let pe=0;pe<se.added.length;pe++){let we=se.added[pe],Le=M.indexOf(we);if(Le===-1){for(let Ne=0;Ne<D.length;Ne++)if(Ne>=M.length){M.push(we),Le=Ne;break}else if(M[Ne]===null){M[Ne]=we,Le=Ne;break}if(Le===-1)break}let _e=D[Le];_e&&_e.connect(we)}}function $(se,pe){pe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(pe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let pe=se.near,we=se.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(we=v.depthFar)),G.near=k.near=C.near=pe,G.far=k.far=C.far=we,(U!==G.near||K!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,K=G.far),G.layers.mask=se.layers.mask|6,C.layers.mask=G.layers.mask&-5,k.layers.mask=G.layers.mask&-3;let Le=se.parent,_e=G.cameras;$(G,Le);for(let Ne=0;Ne<_e.length;Ne++)$(_e[Ne],Le);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&se.isPerspectiveCamera&&(L={camera:se,fov:se.fov,zoom:se.zoom}),V(se,G,Le)};function V(se,pe,we){we===null?se.matrix.copy(pe.matrixWorld):(se.matrix.copy(we.matrixWorld),se.matrix.invert(),se.matrix.multiply(pe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Zr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(se){return d[se]};let me=null;function Ae(se,pe){if(f=pe.getViewerPose(l||a),A=pe,f!==null){let we=f.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Le=!1;we.length!==G.cameras.length&&(G.cameras.length=0,Le=!0);for(let je=0;je<we.length;je++){let Z=we[je],de=null;if(p!==null)de=p.getViewport(Z);else{let Qe=u.getViewSubImage(h,Z);de=Qe.viewport,je===0&&(e.setRenderTargetTextures(S,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(S))}let ce=W[je];ce===void 0&&(ce=new un,ce.layers.enable(je),ce.viewport=new ct,W[je]=ce),ce.matrix.fromArray(Z.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Z.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(de.x,de.y,de.width,de.height),je===0&&(G.matrix.copy(ce.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Le===!0&&G.cameras.push(ce)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let je=u.getDepthInformation(we[0]);je&&je.isValid&&je.texture&&v.init(je,s.renderState)}if(_e&&_e.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<we.length;je++){let Z=we[je].camera;if(Z){let de=d[Z];de||(de=new Ws,d[Z]=de);let ce=u.getCameraImage(Z);de.sourceTexture=ce}}}}for(let we=0;we<D.length;we++){let Le=M[we],_e=D[we];Le!==null&&_e!==void 0&&_e.update(Le,pe,l||a)}me&&me(se,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),A=null}let He=new Vh;He.setAnimationLoop(Ae),this.setAnimationLoop=function(se){me=se},this.dispose=function(){}}},u0=new Ht,$h=new gt;$h.set(-1,0,0,0,1,0,0,0,1);function d0(i,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,Fc(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,b,B,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(v,d):d.isMeshLambertMaterial?(r(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(v,d),u(v,d)):d.isMeshPhongMaterial?(r(v,d),f(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,S)):d.isMeshMatcapMaterial?(r(v,d),A(v,d)):d.isMeshDepthMaterial?r(v,d):d.isMeshDistanceMaterial?(r(v,d),m(v,d)):d.isMeshNormalMaterial?r(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?c(v,d,b,B):d.isSpriteMaterial?l(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===en&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===en&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let b=e.get(d),B=b.envMap,S=b.envMapRotation;B&&(v.envMap.value=B,v.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(S)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply($h),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function c(v,d,b,B){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*b,v.scale.value=B*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function l(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function f(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function u(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,b){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function A(v,d){d.matcap&&(v.matcap.value=d.matcap)}function m(v,d){let b=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f0(i,e,t,n){let s={},r={};function a(b,B){let S=B.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,B){let S=s[b.id];S===void 0&&(A(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",v));let D=B.program;n.updateUBOMapping(b,D);let M=e.render.frame;r[b.id]!==M&&(l(b),r[b.id]=M)}function c(b){let B=i.createBuffer(),S=b.__size,D=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,S,D),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function l(b){let B=s[b.id],S=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let M=0,g=S.length;M<g;M++){let E=S[M];if(Array.isArray(E))for(let L=0,C=E.length;L<C;L++)f(E[L],M,L,D);else f(E,M,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,B,S,D){if(h(b,B,S,D)===!0){let M=b.__offset,g=b.value;if(Array.isArray(g)){let E=0;for(let L=0;L<g.length;L++){let C=g[L],k=m(C,!0);u(C,b.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function u(b,B,S){typeof b=="number"||typeof b=="boolean"?B[S]=b:b.isMatrix3?(B[S]=b.elements[0],B[S+1]=b.elements[1],B[S+2]=b.elements[2],B[S+3]=0,B[S+4]=b.elements[3],B[S+5]=b.elements[4],B[S+6]=b.elements[5],B[S+7]=0,B[S+8]=b.elements[6],B[S+9]=b.elements[7],B[S+10]=b.elements[8],B[S+11]=0):ArrayBuffer.isView(b)?B.set(b.subarray(0,B.length-S),S):b.toArray(B,S)}function h(b,B,S,D){let M=b.value,g=B+"_"+S;if(Array.isArray(M)){D[g]===void 0&&(D[g]=[]);let E=D[g],L=!1;for(let C=0;C<M.length;C++)p(M[C],E,C)===!0&&(L=!0);return L}return p(M,D,g)}function p(b,B,S){if(B[S]===void 0)return typeof b=="number"||typeof b=="boolean"?B[S]=b:ArrayBuffer.isView(b)?B[S]=b.slice():B[S]=b.clone(),!0;{let D=B[S];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return B[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(D.equals(b)===!1)return D.copy(b),!0}}return!1}function A(b){let B=b.uniforms,S=0,D=16;for(let g=0,E=B.length;g<E;g++){let L=Array.isArray(B[g])?B[g]:[B[g]];for(let C=0,k=L.length;C<k;C++){let W=L[C],G=Array.isArray(W.value)?W.value:[W.value],U=Array.isArray(B[g])||Array.isArray(W.value),K=S;for(let q=0,ae=G.length;q<ae;q++){let $=G[q],V=m($,U),me=S%D,Ae=me%V.boundary,He=me+Ae;S+=Ae,He!==0&&D-He<V.storage&&(S+=D-He),q===0&&(K=S),S+=V.storage}let ie=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ie((S-K)/Float32Array.BYTES_PER_ELEMENT),W.__offset=K}}let M=S%D;return M>0&&(S+=D-M),b.__size=S,b.__cache={},this}function m(b,B){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",b),B===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(b){let B=b.target;B.removeEventListener("dispose",v),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:d}}var p0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function m0(){return Zn===null&&(Zn=new ia(p0,16,16,Fi,mn),Zn.name="DFG_LUT",Zn.minFilter=Vt,Zn.magFilter=Vt,Zn.wrapS=an,Zn.wrapT=an,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var fo=class{constructor(e={}){let{canvas:t=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=vn}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let m=p,v=new Set([Ta,Ba,Sa]),d=new Set([vn,zn,_s,zi,wa,Ca]),b=new Uint32Array(4),B=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,M=null,g=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,W=null,G=null,U=null,K=null;this._outputColorSpace=Zt;let ie=0,q=0,ae=null,$=-1,V=null,me=new ct,Ae=new ct,He=null,se=new mt(0),pe=0,we=t.width,Le=t.height,_e=1,Ne=null,ut=null,je=new ct(0,0,we,Le),Z=new ct(0,0,we,Le),de=!1,ce=new _i,Qe=new sa,Ge=!1,$e=!1,Oe=new Ht,te=new oe,Q=new ct,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function Y(){return ae===null?_e:1}let T=n;function F(_,H){return t.getContext(_,H)}let O,y,z,R,ne,le,w,x,J,ve,ge,Be,Ie,ue,fe,Te,Xe,N,he,be,De,Re,ze;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),T===null){let H="webgl2";if(T=F(H,_),T===null)throw F(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(_){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ht("WebGLRenderer: "+_.message),_}function lt(){O=new Cm(T),O.init(),De=new c0(T,O),y=new mm(T,O,e,De),z=new a0(T,O),y.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),G=T.createFramebuffer(),U=T.createFramebuffer(),K=T.createFramebuffer(),R=new Tm(T),ne=new Kg,le=new o0(T,O,z,ne,y,De,R),w=new wm(C),x=new Sd(T),Re=new fm(T,x),J=new Sm(T,x,R,Re),ve=new Rm(T,J,x,Re,R),N=new Dm(T,y,le),fe=new gm(ne),ge=new qg(C,w,O,y,Re,fe),Be=new d0(C,ne),Ie=new Xg,ue=new e0(O),Xe=new dm(C,w,z,ve,A,c),Te=new r0(C,ve,y),ze=new f0(T,R,y,z),he=new pm(T,O,R),be=new Bm(T,O,R),R.programs=ge.programs,C.capabilities=y,C.extensions=O,C.properties=ne,C.renderLists=Ie,C.shadowMap=Te,C.state=z,C.info=R}m!==vn&&(L=new Im(m,t.width,t.height,o,s,r));let ye=new Jc(C,T);this.xr=ye,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let _=O.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=O.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(_){_===void 0||_===_e||(_e=_,this.setSize(we,Le,!1))},this.getSize=function(_){return _.set(we,Le)},this.setSize=function(_,H,re=!0){if(ye.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}we=_,Le=H,t.width=Math.floor(_*_e),t.height=Math.floor(H*_e),re===!0&&(t.style.width=_+"px",t.style.height=H+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,H)},this.getDrawingBufferSize=function(_){return _.set(we*_e,Le*_e).floor()},this.setDrawingBufferSize=function(_,H,re){we=_,Le=H,_e=re,t.width=Math.floor(_*re),t.height=Math.floor(H*re),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,H)},this.setEffects=function(_){if(m===vn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let H=0;H<_.length;H++)if(_[H].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(me)},this.getViewport=function(_){return _.copy(je)},this.setViewport=function(_,H,re,X){_.isVector4?je.set(_.x,_.y,_.z,_.w):je.set(_,H,re,X),z.viewport(me.copy(je).multiplyScalar(Y()).round())},this.getScissor=function(_){return _.copy(Z)},this.setScissor=function(_,H,re,X){_.isVector4?Z.set(_.x,_.y,_.z,_.w):Z.set(_,H,re,X),z.scissor(Ae.copy(Z).multiplyScalar(Y()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(_){z.setScissorTest(de=_)},this.setOpaqueSort=function(_){Ne=_},this.setTransparentSort=function(_){ut=_},this.getClearColor=function(_){return _.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(_=!0,H=!0,re=!0){let X=0;if(_){let ee=!1;if(ae!==null){let Me=ae.texture.format;ee=v.has(Me)}if(ee){let Me=ae.texture.type,Fe=d.has(Me),Se=Xe.getClearColor(),Ce=Xe.getClearAlpha(),We=Se.r,tt=Se.g,bt=Se.b;Fe?(b[0]=We,b[1]=tt,b[2]=bt,b[3]=Ce,T.clearBufferuiv(T.COLOR,0,b)):(B[0]=We,B[1]=tt,B[2]=bt,B[3]=Ce,T.clearBufferiv(T.COLOR,0,B))}else X|=T.COLOR_BUFFER_BIT}H&&(X|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(X|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&T.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),W=_},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),L!==null&&L.dispose(),Xe.dispose(),Ie.dispose(),ue.dispose(),le.dispose(),ne.dispose(),w.dispose(),ve.dispose(),J.dispose(),Re.dispose(),ze.dispose(),ge.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",fr),ye.removeEventListener("sessionend",pr),j.stop()};function xt(_){_.preventDefault(),Dc("WebGLRenderer: Context Lost."),k=!0}function nt(){Dc("WebGLRenderer: Context Restored."),k=!1;let _=R.autoReset,H=Te.enabled,re=Te.autoUpdate,X=Te.needsUpdate,ee=Te.type;lt(),R.autoReset=_,Te.enabled=H,Te.autoUpdate=re,Te.needsUpdate=X,Te.type=ee}function Ve(_){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function At(_){let H=_.target;H.removeEventListener("dispose",At),Ot(H)}function Ot(_){nn(_),ne.remove(_)}function nn(_){let H=ne.get(_).programs;H!==void 0&&(H.forEach(function(re){ge.releaseProgram(re)}),(_.isShaderMaterial||_.isNodeMaterial)&&ge.releaseShaderCache(_))}this.renderBufferDirect=function(_,H,re,X,ee,Me){H===null&&(H=xe);let Fe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Se=wt(_,H,re,X,ee);z.setMaterial(X,Fe);let Ce=re.index,We=1;if(X.wireframe===!0){if(Ce=J.getWireframeAttribute(re),Ce===void 0)return;We=2}let tt=re.drawRange,bt=re.attributes.position,Ze=tt.start*We,vt=(tt.start+tt.count)*We;Me!==null&&(Ze=Math.max(Ze,Me.start*We),vt=Math.min(vt,(Me.start+Me.count)*We)),Ce!==null?(Ze=Math.max(Ze,0),vt=Math.min(vt,Ce.count)):bt!=null&&(Ze=Math.max(Ze,0),vt=Math.min(vt,bt.count));let Lt=vt-Ze;if(Lt<0||Lt===1/0)return;Re.setup(ee,X,Se,re,Ce);let St,Ct=he;if(Ce!==null&&(St=x.get(Ce),Ct=be,Ct.setIndex(St)),ee.isMesh)X.wireframe===!0?(z.setLineWidth(X.wireframeLinewidth*Y()),Ct.setMode(T.LINES)):Ct.setMode(T.TRIANGLES);else if(ee.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),z.setLineWidth(Ut*Y()),ee.isLineSegments?Ct.setMode(T.LINES):ee.isLineLoop?Ct.setMode(T.LINE_LOOP):Ct.setMode(T.LINE_STRIP)}else ee.isPoints?Ct.setMode(T.POINTS):ee.isSprite&&Ct.setMode(T.TRIANGLES);if(ee.isBatchedMesh)if(O.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ut=ee._multiDrawStarts,Ue=ee._multiDrawCounts,Ye=ee._multiDrawCount,et=Ce?x.get(Ce).bytesPerElement:1,hn=ne.get(X).currentProgram.getUniforms();for(let Rt=0;Rt<Ye;Rt++)hn.setValue(T,"_gl_DrawID",Rt),Ct.render(Ut[Rt]/et,Ue[Rt])}else if(ee.isInstancedMesh)Ct.renderInstances(Ze,Lt,ee.count);else if(re.isInstancedBufferGeometry){let Ut=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ue=Math.min(re.instanceCount,Ut);Ct.renderInstances(Ze,Lt,Ue)}else Ct.render(Ze,Lt)};function dr(_,H,re,X){W!==null&&_.isNodeMaterial&&W.setObject(X,_),Ge===!0&&fe.setState(_,re,!1),_.transparent===!0&&_.side===cn&&_.forceSinglePass===!1?(_.side=en,_.needsUpdate=!0,Je(_,H,X),_.side=Dn,_.needsUpdate=!0,Je(_,H,X),_.side=cn):Je(_,H,X)}this.compile=function(_,H,re=null){re===null&&(re=_),W!==null&&W.renderStart(_,H,re),M=ue.get(re),M.init(H),E.push(M),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(H.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),_!==re&&_.traverseVisible(function(ee){ee.isLight&&ee.layers.test(H.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),W!==null&&W.updateLights(M.state.lightsArray),$e=this.localClippingEnabled,Ge=fe.init(this.clippingPlanes,$e),Ge===!0&&fe.setGlobalState(this.clippingPlanes,H),W!==null&&Te.render(M.state.shadowsArray,re,H);let X=new Set;return _.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Me=ee.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let Se=Me[Fe];dr(Se,re,H,ee),X.add(Se)}else dr(Me,re,H,ee),X.add(Me)}),M=E.pop(),W!==null&&W.renderEnd(),X},this.compileAsync=function(_,H,re=null){let X=this.compile(_,H,re);return new Promise(ee=>{function Me(){if(X.forEach(function(Fe){let Ce=ne.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&X.delete(Fe)}),X.size===0){ee(_);return}setTimeout(Me,10)}O.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Qi=null;function Co(_){Qi&&Qi(_)}function fr(){j.stop()}function pr(){j.start()}let j=new Vh;j.setAnimationLoop(Co),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(_){Qi=_,ye.setAnimationLoop(_),_===null?j.stop():j.start()},ye.addEventListener("sessionstart",fr),ye.addEventListener("sessionend",pr),this.render=function(_,H){if(H!==void 0&&H.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(_,H);let re=ye.enabled===!0&&ye.isPresenting===!0,X=L!==null&&(ae===null||re)&&L.begin(C,ae);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,H,ae),M=ue.get(_,E.length),M.init(H),M.state.textureUnits=le.getTextureUnits(),E.push(M),Oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Qe.setFromArrayCamera(H):ce.setFromProjectionMatrix(Oe,Sn,H.reversedDepth),$e=this.localClippingEnabled,Ge=fe.init(this.clippingPlanes,$e),D=Ie.get(_,g.length),D.init(),g.push(D),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&Pe(Fe,H,-1/0,C.sortObjects)}Pe(_,H,0,C.sortObjects),D.finish(),W!==null&&W.updateLights(M.state.lightsArray),C.sortObjects===!0&&D.sort(Ne,ut),P=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,P&&Xe.addToRenderList(D,_),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&fe.beginShadows();let ee=M.state.shadowsArray;if(Te.render(ee,_,H),Ge===!0&&fe.endShadows(),(X&&L.hasRenderPass())===!1){let Fe=D.opaque,Se=D.transmissive;if(M.setupLights(),H.isArrayCamera){let Ce=H.cameras;if(Se.length>0)for(let We=0,tt=Ce.length;We<tt;We++){let bt=Ce[We];Ke(Fe,Se,_,bt)}P&&Xe.render(_);for(let We=0,tt=Ce.length;We<tt;We++){let bt=Ce[We];ke(D,_,bt,bt.viewport)}}else Se.length>0&&Ke(Fe,Se,_,H),P&&Xe.render(_),ke(D,_,H)}ae!==null&&q===0&&(le.updateMultisampleRenderTarget(ae),le.updateRenderTargetMipmap(ae)),X&&L.end(C),_.isScene===!0&&_.onAfterRender(C,_,H),Re.resetDefaultState(),$=-1,V=null,E.pop(),E.length>0?(M=E[E.length-1],le.setTextureUnits(M.state.textureUnits),Ge===!0&&fe.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?D=g[g.length-1]:D=null,W!==null&&W.renderEnd()};function Pe(_,H,re,X){if(_.visible===!1)return;if(_.layers.test(H.layers)){if(_.isGroup)re=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(H);else if(_.isLight)M.pushLight(_),_.castShadow&&M.pushShadow(_);else if(_.isSprite){let Fe=H.isArrayCamera?Qe:ce;if(!_.frustumCulled||_.intersectsFrustum(Fe)){X&&Q.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Oe);let Se=ve.update(_),Ce=_.material;Ce.visible&&D.push(_,Se,Ce,re,Q.z,null,H)}}else if(_.isMesh||_.isLine||_.isPoints){let Fe=H.isArrayCamera?Qe:ce;if(!_.frustumCulled||_.intersectsFrustum(Fe)){let Se=ve.update(_),Ce=_.material;if(X&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Q.copy(_.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Q.copy(Se.boundingSphere.center)),Q.applyMatrix4(_.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ce)){let We=Se.groups;for(let tt=0,bt=We.length;tt<bt;tt++){let Ze=We[tt],vt=Ce[Ze.materialIndex];vt&&vt.visible&&D.push(_,Se,vt,re,Q.z,Ze,H)}}else Ce.visible&&D.push(_,Se,Ce,re,Q.z,null,H)}}}let Me=_.children;for(let Fe=0,Se=Me.length;Fe<Se;Fe++)Pe(Me[Fe],H,re,X)}function ke(_,H,re,X){let{opaque:ee,transmissive:Me,transparent:Fe}=_;M.setupLightsView(re),Ge===!0&&fe.setGlobalState(C.clippingPlanes,re),X&&z.viewport(me.copy(X)),ee.length>0&&Ee(ee,H,re),Me.length>0&&Ee(Me,H,re),Fe.length>0&&Ee(Fe,H,re),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Ke(_,H,re,X){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Ze=O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new $t(1,1,{generateMipmaps:!0,type:Ze?mn:vn,minFilter:Hn,samples:Math.max(4,y.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[X.id],Fe=X.viewport||me;Me.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let Se=C.getRenderTarget(),Ce=C.getActiveCubeFace(),We=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(se),pe=C.getClearAlpha(),pe<1&&C.setClearColor(16777215,.5),C.clear(),P&&Xe.render(re);let tt=C.toneMapping;C.toneMapping=Rn;let bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),Ge===!0&&fe.setGlobalState(C.clippingPlanes,X),Ee(_,re,X),le.updateMultisampleRenderTarget(Me),le.updateRenderTargetMipmap(Me),O.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let vt=0,Lt=H.length;vt<Lt;vt++){let St=H[vt],{object:Ct,geometry:Ut,material:Ue,group:Ye}=St;if(Ue.side===cn&&Ct.layers.test(X.layers)){let et=Ue.side;Ue.side=en,Ue.needsUpdate=!0,rt(Ct,re,X,Ut,Ue,Ye),Ue.side=et,Ue.needsUpdate=!0,Ze=!0}}Ze===!0&&(le.updateMultisampleRenderTarget(Me),le.updateRenderTargetMipmap(Me))}C.setRenderTarget(Se,Ce,We),C.setClearColor(se,pe),bt!==void 0&&(X.viewport=bt),C.toneMapping=tt}function Ee(_,H,re){let X=H.isScene===!0?H.overrideMaterial:null;for(let ee=0,Me=_.length;ee<Me;ee++){let Fe=_[ee],{object:Se,geometry:Ce,group:We}=Fe,tt=Fe.material;tt.allowOverride===!0&&X!==null&&(tt=X),Se.layers.test(re.layers)&&rt(Se,H,re,Ce,tt,We)}}function rt(_,H,re,X,ee,Me){W!==null&&ee.isNodeMaterial&&W.setObject(_,ee),_.onBeforeRender(C,H,re,X,ee,Me),_.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),ee.onBeforeRender(C,H,re,X,_,Me),ee.transparent===!0&&ee.side===cn&&ee.forceSinglePass===!1?(ee.side=en,ee.needsUpdate=!0,C.renderBufferDirect(re,H,X,ee,_,Me),ee.side=Dn,ee.needsUpdate=!0,C.renderBufferDirect(re,H,X,ee,_,Me),ee.side=cn):C.renderBufferDirect(re,H,X,ee,_,Me),_.onAfterRender(C,H,re,X,ee,Me)}function ft(_){let H=0;for(let re of _)re.texture!==null&&H++;return H}function Je(_,H,re){H.isScene!==!0&&(H=xe);let X=ne.get(_),ee=M.state.lights,Me=M.state.shadowsArray,Fe=ee.state.version,Se=ge.getParameters(_,ee.state,Me,H,re,M.state.lightProbeGridArray),Ce=ge.getProgramCacheKey(Se),We=X.programs;X.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;X.envMap=w.get(_.envMap||X.environment,tt),X.envMapRotation=X.environment!==null&&_.envMap===null?H.environmentRotation:_.envMapRotation,We===void 0&&(_.addEventListener("dispose",At),We=new Map,X.programs=We,X.programVariants=new Map);let bt=We.get(Ce);if(bt!==void 0){if(X.currentProgram===bt&&X.lightsStateVersion===Fe)return at(_,Se),bt}else Se.uniforms=ge.getUniforms(_),W!==null&&_.isNodeMaterial&&W.build(_,re,Se),_.onBeforeCompile(Se,C),bt=ge.acquireProgram(Se,Ce),We.set(Ce,bt),X.uniforms=Se.uniforms;let Ze=X.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),at(_,Se),X.needsLights=ot(_),X.lightsStateVersion=Fe,X.needsLights&&(Ze.ambientLightColor.value=ee.state.ambient,Ze.sunLights.value=ee.state.sun,Ze.sunLightShadows.value=ee.state.sunShadow,Ze.directionalLights.value=ee.state.directional,Ze.directionalLightShadows.value=ee.state.directionalShadow,Ze.spotLights.value=ee.state.spot,Ze.spotLightShadows.value=ee.state.spotShadow,Ze.rectAreaLights.value=ee.state.rectArea,Ze.ltc_1.value=ee.state.rectAreaLTC1,Ze.ltc_2.value=ee.state.rectAreaLTC2,Ze.pointLights.value=ee.state.point,Ze.pointLightShadows.value=ee.state.pointShadow,Ze.hemisphereLights.value=ee.state.hemi,Ze.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ze.sunShadowCascade.value=ee.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ee.state.spotLightMatrix,Ze.spotLightMap.value=ee.state.spotLightMap,Ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),X.numLightProbeGrids=ft(M.state.lightProbeGridArray),X.currentProgram=bt,X.uniformsList=null,bt}function it(_,H,re,X,ee){let Me=ne.get(_),Fe=Me.currentProgram.id+","+X+","+ee,Se=Me.programVariants.get(Fe);return Se===void 0?(Se=Je(_,H,re),Me.programVariants.set(Fe,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=ee),Se}function I(_){if(_.uniformsList===null){let H=_.currentProgram.getUniforms();_.uniformsList=Es.seqWithValue(H.seq,_.uniforms)}return _.uniformsList}function at(_,H){let re=ne.get(_);re.outputColorSpace=H.outputColorSpace,re.batching=H.batching,re.batchingColor=H.batchingColor,re.instancing=H.instancing,re.instancingColor=H.instancingColor,re.instancingMorph=H.instancingMorph,re.skinning=H.skinning,re.morphTargets=H.morphTargets,re.morphNormals=H.morphNormals,re.morphColors=H.morphColors,re.morphTargetsCount=H.morphTargetsCount,re.numClippingPlanes=H.numClippingPlanes,re.numIntersection=H.numClipIntersection,re.vertexAlphas=H.vertexAlphas,re.vertexTangents=H.vertexTangents,re.toneMapping=H.toneMapping}function wt(_,H,re,X,ee){H.isScene!==!0&&(H=xe),le.resetTextureUnits();let Me=H.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,Se=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Mt.workingColorSpace,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=w.get(X.envMap||Fe,Ce),tt=X.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,bt=!!re.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ze=!!re.morphAttributes.position,vt=!!re.morphAttributes.normal,Lt=!!re.morphAttributes.color,St=Rn;X.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(St=C.toneMapping);let Ct=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0,Ue=ne.get(X),Ye=M.state.lights;if(Ge===!0&&($e===!0||_!==V)){let kt=_===V&&X.id===$;fe.setState(X,_,kt)}let et=!1,hn=!1;X.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Ye.state.version||ee.isBatchedMesh&&Ue.batching===!1||!ee.isBatchedMesh&&Ue.batching===!0||ee.isBatchedMesh&&Ue.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ue.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ue.instancing===!1||!ee.isInstancedMesh&&Ue.instancing===!0||ee.isSkinnedMesh&&Ue.skinning===!1||!ee.isSkinnedMesh&&Ue.skinning===!0||ee.isInstancedMesh&&Ue.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ue.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ue.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ue.instancingMorph===!1&&ee.morphTexture!==null||Ue.envMap!==We||X.fog===!0&&Ue.fog!==Me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==fe.numPlanes||Ue.numIntersection!==fe.numIntersection)||Ue.vertexAlphas!==tt||Ue.vertexTangents!==bt||Ue.morphTargets!==Ze||Ue.morphNormals!==vt||Ue.morphColors!==Lt||Ue.morphTargetsCount!==Ut||Ue.numLightProbeGrids!==ft(M.state.lightProbeGridArray)?et=!0:(Ue.outputColorSpace!==Se||Ue.toneMapping!==St)&&(hn=!0):(et=!0,Ue.__version=X.version);let Rt=Ue.currentProgram;(et===!0||hn===!0)&&(Rt=hn===!0?it(X,H,ee,Se,St):Je(X,H,ee),W&&X.isNodeMaterial&&W.onUpdateProgram(X,Rt,Ue));let Wn=!1,pi=!1,Li=!1,Bt=Rt.getUniforms(),Jt=Ue.uniforms;if(z.useProgram(Rt.program)&&(Wn=!0,pi=!0,Li=!0),X.id!==$&&($=X.id,pi=!0),Wn||V!==_){z.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Bt.setValue(T,"projectionMatrix",_.projectionMatrix),Bt.setValue(T,"viewMatrix",_.matrixWorldInverse);let Qt=Bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(T,te.setFromMatrixPosition(_.matrixWorld)),y.logarithmicDepthBuffer&&Bt.setValue(T,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Bt.setValue(T,"isOrthographic",_.isOrthographicCamera===!0),V!==_&&(V=_,pi=!0,Li=!0)}if(Ue.needsLights&&(Ye.state.sunShadowMap.length>0&&Bt.setValue(T,"sunShadowMap",Ye.state.sunShadowMap,le),Ye.state.directionalShadowMap.length>0&&Bt.setValue(T,"directionalShadowMap",Ye.state.directionalShadowMap,le),Ye.state.spotShadowMap.length>0&&Bt.setValue(T,"spotShadowMap",Ye.state.spotShadowMap,le),Ye.state.pointShadowMap.length>0&&Bt.setValue(T,"pointShadowMap",Ye.state.pointShadowMap,le)),ee.isSkinnedMesh){Bt.setOptional(T,ee,"bindMatrix"),Bt.setOptional(T,ee,"bindMatrixInverse");let kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Bt.setValue(T,"boneTexture",kt.boneTexture,le))}ee.isBatchedMesh&&(Bt.setOptional(T,ee,"batchingTexture"),Bt.setValue(T,"batchingTexture",ee._matricesTexture,le),Bt.setOptional(T,ee,"batchingIdTexture"),Bt.setValue(T,"batchingIdTexture",ee._indirectTexture,le),Bt.setOptional(T,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Bt.setValue(T,"batchingColorTexture",ee._colorsTexture,le));let Pn=re.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&N.update(ee,re,Rt),(pi||Ue.receiveShadow!==ee.receiveShadow)&&(Ue.receiveShadow=ee.receiveShadow,Bt.setValue(T,"receiveShadow",ee.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=m0()),pi){if(Bt.setValue(T,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&Pt(Jt,Li),Me&&X.fog===!0&&Be.refreshFogUniforms(Jt,Me),Be.refreshMaterialUniforms(Jt,X,_e,Le,M.state.transmissionRenderTarget[_.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let kt=S,Qt=0;for(let qn of M.state.lightProbeGridArray)qn.texture!==null&&(kt.textures[Qt]=qn.texture,kt.min[Qt]=qn.boundingBox.min,kt.max[Qt]=qn.boundingBox.max,kt.resolution[Qt]=qn.resolution,kt.intensity[Qt]=qn.intensity,Qt++);for(let qn in kt)kt[qn].length=Qt;Jt.probesSH.value=kt.textures,Jt.probesMin.value=kt.min,Jt.probesMax.value=kt.max,Jt.probesResolution.value=kt.resolution,Jt.probesIntensity.value=kt.intensity}Es.upload(T,I(Ue),Jt,le)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Es.upload(T,I(Ue),Jt,le),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Bt.setValue(T,"center",ee.center),Bt.setValue(T,"modelViewMatrix",ee.modelViewMatrix),Bt.setValue(T,"normalMatrix",ee.normalMatrix),Bt.setValue(T,"modelMatrix",ee.matrixWorld),X.uniformsGroups!==void 0){let kt=X.uniformsGroups;for(let Qt=0,qn=kt.length;Qt<qn;Qt++){let dl=kt[Qt];ze.update(dl,Rt),ze.bind(dl,Rt)}}return Rt}function Pt(_,H){_.ambientLightColor.needsUpdate=H,_.sunLights.needsUpdate=H,_.sunLightShadows.needsUpdate=H,_.directionalLights.needsUpdate=H,_.directionalLightShadows.needsUpdate=H,_.pointLights.needsUpdate=H,_.pointLightShadows.needsUpdate=H,_.spotLights.needsUpdate=H,_.spotLightShadows.needsUpdate=H,_.rectAreaLights.needsUpdate=H,_.hemisphereLights.needsUpdate=H}function ot(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(_,H,re){let X=ne.get(_);X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ne.get(_.texture).__webglTexture=H,ne.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:re,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,H){let re=ne.get(_);re.__webglFramebuffer=H,re.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(_,H=0,re=0){ae=_,ie=H,q=re;let X=null,ee=!1,Me=!1;if(_){let Se=ne.get(_);if(Se.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(T.FRAMEBUFFER,Se.__webglFramebuffer),me.copy(_.viewport),Ae.copy(_.scissor),He=_.scissorTest,z.viewport(me),z.scissor(Ae),z.setScissorTest(He),$=-1;return}else if(Se.__webglFramebuffer===void 0)le.setupRenderTarget(_);else if(Se.__hasExternalTextures)le.rebindTextures(_,ne.get(_.texture).__webglTexture,ne.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let tt=_.depthTexture;if(Se.__boundDepthTexture!==tt){if(tt!==null&&ne.has(tt)&&(_.width!==tt.image.width||_.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(_)}}let Ce=_.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let We=ne.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(We[H])?X=We[H][re]:X=We[H],ee=!0):_.samples>0&&le.useMultisampledRTT(_)===!1?X=ne.get(_).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[re]:X=We,me.copy(_.viewport),Ae.copy(_.scissor),He=_.scissorTest}else me.copy(je).multiplyScalar(_e).round(),Ae.copy(Z).multiplyScalar(_e).round(),He=de;if(re!==0&&(X=G),z.bindFramebuffer(T.FRAMEBUFFER,X)&&z.drawBuffers(_,X),z.viewport(me),z.scissor(Ae),z.setScissorTest(He),ee){let Se=ne.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+H,Se.__webglTexture,re)}else if(Me){let Se=H;for(let Ce=0;Ce<_.textures.length;Ce++){let We=ne.get(_.textures[Ce]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ce,We.__webglTexture,re,Se)}}else if(_!==null&&re!==0){let Se=ne.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Se.__webglTexture,re)}$=-1};function pt(_){let H=ne.get(_);return(H.__readFormat!==_.format||H.__readType!==_.type)&&(H.__readFormat=_.format,H.__readType=_.type,H.__formatReadable=y.textureFormatReadable(_.format),H.__typeReadable=y.textureTypeReadable(_.type)),H}this.readRenderTargetPixels=function(_,H,re,X,ee,Me,Fe,Se=0){if(!(_&&_.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=z.getBoundFramebuffer(T.READ_FRAMEBUFFER);z.bindFramebuffer(T.READ_FRAMEBUFFER,Ce);try{let tt=_.textures[Se],bt=tt.format,Ze=tt.type;_.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Se);let vt=pt(tt);if(vt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=_.width-X&&re>=0&&re<=_.height-ee&&T.readPixels(H,re,X,ee,De.convert(bt),De.convert(Ze),Me)}finally{z.bindFramebuffer(T.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(_,H,re,X,ee,Me,Fe,Se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(H>=0&&H<=_.width-X&&re>=0&&re<=_.height-ee){let We=z.getBoundFramebuffer(T.READ_FRAMEBUFFER);z.bindFramebuffer(T.READ_FRAMEBUFFER,Ce);let tt=_.textures[Se],bt=tt.format,Ze=tt.type;_.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Se);let vt=pt(tt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Lt),T.bufferData(T.PIXEL_PACK_BUFFER,Me.byteLength,T.STREAM_READ),T.readPixels(H,re,X,ee,De.convert(bt),De.convert(Ze),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(T.READ_FRAMEBUFFER,We);let St=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await gh(T,St,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Lt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Me),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Lt),T.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,H=null,re=0){let X=Math.pow(2,-re),ee=Math.floor(_.image.width*X),Me=Math.floor(_.image.height*X),Fe=H!==null?H.x:0,Se=H!==null?H.y:0;le.setTexture2D(_,0),z.activeTexture(T.TEXTURE0),T.copyTexSubImage2D(T.TEXTURE_2D,re,0,0,Fe,Se,ee,Me),z.unbindTexture()},this.copyTextureToTexture=function(_,H,re=null,X=null,ee=0,Me=0){let Fe,Se,Ce,We,tt,bt,Ze,vt,Lt,St=_.isCompressedTexture?_.mipmaps[Me]:_.image;if(re!==null)Fe=re.max.x-re.min.x,Se=re.max.y-re.min.y,Ce=re.isBox3?re.max.z-re.min.z:1,We=re.min.x,tt=re.min.y,bt=re.isBox3?re.min.z:0;else{let Bt=Math.pow(2,-ee);Fe=Math.floor(_.width*Bt),Se=Math.floor(_.height*Bt),_.isDataArrayTexture?Ce=St.depth:_.isData3DTexture?Ce=Math.floor(St.depth*Bt):Ce=1,We=0,tt=0,bt=0}X!==null?(Ze=X.x,vt=X.y,Lt=X.z):(Ze=0,vt=0,Lt=0);let Ct=De.convert(H.format),Ut=De.convert(H.type),Ue;H.isData3DTexture?(le.setTexture3D(H,0),Ue=T.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(le.setTexture2DArray(H,0),Ue=T.TEXTURE_2D_ARRAY):(le.setTexture2D(H,0),Ue=T.TEXTURE_2D),z.activeTexture(T.TEXTURE0),z.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(T.UNPACK_ALIGNMENT,H.unpackAlignment);let Ye=z.getParameter(T.UNPACK_ROW_LENGTH),et=z.getParameter(T.UNPACK_IMAGE_HEIGHT),hn=z.getParameter(T.UNPACK_SKIP_PIXELS),Rt=z.getParameter(T.UNPACK_SKIP_ROWS),Wn=z.getParameter(T.UNPACK_SKIP_IMAGES);z.pixelStorei(T.UNPACK_ROW_LENGTH,St.width),z.pixelStorei(T.UNPACK_IMAGE_HEIGHT,St.height),z.pixelStorei(T.UNPACK_SKIP_PIXELS,We),z.pixelStorei(T.UNPACK_SKIP_ROWS,tt),z.pixelStorei(T.UNPACK_SKIP_IMAGES,bt);let pi=_.isDataArrayTexture||_.isData3DTexture,Li=H.isDataArrayTexture||H.isData3DTexture;if(_.isDepthTexture){let Bt=ne.get(_),Jt=ne.get(H),Pn=ne.get(Bt.__renderTarget),kt=ne.get(Jt.__renderTarget);z.bindFramebuffer(T.READ_FRAMEBUFFER,Pn.__webglFramebuffer),z.bindFramebuffer(T.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<Ce;Qt++)pi&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ne.get(_).__webglTexture,ee,bt+Qt),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ne.get(H).__webglTexture,Me,Lt+Qt)),T.blitFramebuffer(We,tt,We+Fe,tt+Se,Ze,vt,Ze+Fe,vt+Se,T.DEPTH_BUFFER_BIT,T.NEAREST);z.bindFramebuffer(T.READ_FRAMEBUFFER,null),z.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(ee!==0||_.isRenderTargetTexture||ne.has(_)){let Bt=ne.get(_),Jt=ne.get(H);z.bindFramebuffer(T.READ_FRAMEBUFFER,U),z.bindFramebuffer(T.DRAW_FRAMEBUFFER,K);for(let Pn=0;Pn<Ce;Pn++)pi?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Bt.__webglTexture,ee,bt+Pn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Bt.__webglTexture,ee),Li?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Jt.__webglTexture,Me,Lt+Pn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Jt.__webglTexture,Me),ee!==0?T.blitFramebuffer(We,tt,We+Fe,tt+Se,Ze,vt,Ze+Fe,vt+Se,T.COLOR_BUFFER_BIT,T.NEAREST):Li?T.copyTexSubImage3D(Ue,Me,Ze,vt,Lt+Pn,We,tt,Fe,Se):T.copyTexSubImage2D(Ue,Me,Ze,vt,We,tt,Fe,Se);z.bindFramebuffer(T.READ_FRAMEBUFFER,null),z.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Li?_.isDataTexture||_.isData3DTexture?T.texSubImage3D(Ue,Me,Ze,vt,Lt,Fe,Se,Ce,Ct,Ut,St.data):H.isCompressedArrayTexture?T.compressedTexSubImage3D(Ue,Me,Ze,vt,Lt,St.width,St.height,Ce,Ct,St.data):T.texSubImage3D(Ue,Me,Ze,vt,Lt,Fe,Se,Ce,Ct,Ut,St):_.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Me,Ze,vt,Fe,Se,Ct,Ut,St.data):_.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Me,Ze,vt,St.width,St.height,Ct,St.data):T.texSubImage2D(T.TEXTURE_2D,Me,Ze,vt,Fe,Se,Ct,Ut,St);z.pixelStorei(T.UNPACK_ROW_LENGTH,Ye),z.pixelStorei(T.UNPACK_IMAGE_HEIGHT,et),z.pixelStorei(T.UNPACK_SKIP_PIXELS,hn),z.pixelStorei(T.UNPACK_SKIP_ROWS,Rt),z.pixelStorei(T.UNPACK_SKIP_IMAGES,Wn),Me===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&T.generateMipmap(Ue),z.unbindTexture()},this.initRenderTarget=function(_){ne.get(_).__webglFramebuffer===void 0&&le.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?le.setTextureCube(_,0):_.isData3DTexture?le.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?le.setTexture2DArray(_,0):le.setTexture2D(_,0),z.unbindTexture()},this.resetState=function(){ie=0,q=0,ae=null,z.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var lr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var b=new Uint8Array(d.length),B=0;B<d.length;++B){var S=d.charCodeAt(B);b[B]=S>96?S-97:S>64?S-39:S+4}for(var D=0,B=0;B<d.length;++B)b[D++]=b[B]<60?n[b[B]]:(b[B]-60)*64+b[++B];return b.buffer.slice(0,D)}function c(d,b,B,S,D,M,g){var E=d.exports.sbrk,L=S+3&-4,C=E(L*D),k=E(M.length),W=new Uint8Array(d.exports.memory.buffer);W.set(M,k);var G=b(C,S,D,k,M.length);if(G==0&&g&&g(C,L,D),B.set(W.subarray(C,C+S*D)),E(C-E(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function p(d){var b={object:new Worker(d),pending:0,requests:{}};return b.object.onmessage=function(B){var S=B.data;b.pending-=S.count,b.requests[S.id][S.action](S.value),delete b.requests[S.id]},b}function A(d){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+c.toString()+v.toString(),B=new Blob([b],{type:"text/javascript"}),S=URL.createObjectURL(B),D=u.length;D<d;++D)u[D]=p(S);for(var D=d;D<u.length;++D)u[D].object.postMessage({});u.length=d,URL.revokeObjectURL(S)}function m(d,b,B,S,D){for(var M=u[0],g=1;g<u.length;++g)u[g].pending<M.pending&&(M=u[g]);return new Promise(function(E,L){var C=new Uint8Array(B),k=++h;M.pending+=d,M.requests[k]={resolve:E,reject:L},M.object.postMessage({id:k,count:d,size:b,source:C,mode:S,filter:D},[C.buffer])})}function v(d){var b=d.data;self.ready.then(function(B){if(!b.id)return self.close();try{var S=new Uint8Array(b.count*b.size);c(B,B.exports[b.mode],S,b.count,b.size,b.source,B.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:S},[S.buffer])}catch(D){self.postMessage({id:b.id,count:b.count,action:"reject",value:D})}})}return{ready:a,supported:!0,useWorkers:function(d){A(d)},decodeVertexBuffer:function(d,b,B,S,D){c(r,r.exports.meshopt_decodeVertexBuffer,d,b,B,S,r.exports[l[D]])},decodeIndexBuffer:function(d,b,B,S){c(r,r.exports.meshopt_decodeIndexBuffer,d,b,B,S)},decodeIndexSequence:function(d,b,B,S){c(r,r.exports.meshopt_decodeIndexSequence,d,b,B,S)},decodeGltfBuffer:function(d,b,B,S,D,M){c(r,r.exports[f[D]],d,b,B,S,r.exports[l[M]])},decodeGltfBufferAsync:function(d,b,B,S,D){return u.length>0?m(d,b,B,f[S],l[D]):a.then(function(){var M=new Uint8Array(d*b);return c(r,r.exports[f[S]],M,d,b,B,r.exports[l[D]]),M})}}})();var jt=`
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
`;var Vn=17/255,Dt=i=>i<0?0:i>1?1:i,Wt=i=>(i=Dt(i),i*i*(3-2*i)),tn=(i,e,t)=>Wt((t-i)/(e-i)),go=(i,e,t)=>i+(e-i)*t;function nu(i,e,t,n){let s=i.n,r=i.ni,a=new Uint16Array(s*4),o=new Int8Array(s*4),c=new Uint32Array(r);lr.decodeVertexBuffer(new Uint8Array(a.buffer),s,8,e[t]),lr.decodeVertexBuffer(new Uint8Array(o.buffer),s,4,e[t+1]),lr.decodeIndexBuffer(new Uint8Array(c.buffer),r,4,e[t+2]);let l=new Float32Array(s*3),f=new Float32Array(s*3);for(let h=0;h<s;h++){let p=o[h*4],A=o[h*4+1],m=o[h*4+2],v=Math.hypot(p,A,m)||1;for(let d=0;d<3;d++)l[h*3+d]=i.min[d]+a[h*4+d]*i.scale;f[h*3]=p/v,f[h*3+1]=A/v,f[h*3+2]=m/v}let u=new Kt;if(u.setAttribute("position",new _t(l,3)),u.setAttribute("normal",new _t(f,3)),n){let h=new Float32Array(s*3);for(let p=0;p<s;p++){let A=o[p*4+3]+128;h[p*3]=A>>1,h[p*3+1]=A&1,h[p*3+2]=a[p*4+3]/65535*16}u.setAttribute("aS",new _t(h,3))}return u.setIndex(new _t(s<65536?new Uint16Array(c):c,1)),u}var iu=i=>(i.flipY=!1,i.colorSpace=In,i.generateMipmaps=!1,i.minFilter=i.magFilter=Vt,i.wrapS=i.wrapT=an,i.needsUpdate=!0,i);async function su(i,e,t){if(t){let p=await fetch(i+e+".json");if(!p.ok)throw new Error("model "+e);let A=await p.json();if(A.head)return{head:A.head,sdf:null,far:null,farInfo:null,cut:null,geo:null,sgeo:null}}let n=null,s=null,r=null,[a,o]=await Promise.all([fetch(i+e+".json").then(p=>{if(!p.ok)throw new Error("model "+e);return p.json()}).then(async p=>{p.cut&&(r=p.cut),p.far&&(s=p.far,n=iu(await new Ci().loadAsync(i+e+".far.png")));let A=atob(p.wm),m=A.length,v=new Uint8Array(m);for(let d=0;d<m;d++)v[d]=A.charCodeAt(d);return v.buffer}),new Ci().loadAsync(i+e+".sdf.png")]),c=new DataView(a),l=c.getUint32(4,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,l))),u=8+l,h=f.blobs.map(p=>{let A=new Uint8Array(a,u,p);return u+=p+(4-p%4)%4,A});return await lr.ready,iu(o),{head:f,sdf:o,far:n,farInfo:s,cut:r,geo:nu(f.mesh,h,0,!1),sgeo:f.shards?nu(f.shards,h,3,!0):null}}async function vo(i,e){let t=await new Ci().loadAsync(i);return t.colorSpace=Zt,t.wrapS=t.wrapT=hs,t.minFilter=Hn,t.magFilter=Vt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t}function ru(i){let e=new ci;e.add(new on(new qs(60,48,24),new Tt({side:en,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n=normalize(d);
      float page=smoothstep(.10,-.22,n.z); float up=n.y*.5+.5;
      vec3 studio=mix(vec3(.028,.03,.038),vec3(.17,.18,.21),pow(clamp(up,0.,1.),1.6));
      gl_FragColor=vec4(mix(studio,vec3(.9),page),1.); }`})));let t=(c,l,f,u,h,p,A=16777215)=>{let m=new on(new hi(c,l),new gs({color:new mt(A).multiplyScalar(p),side:cn}));m.position.set(f,u,h),m.lookAt(0,0,0),e.add(m)};t(36,17,-15,27,30,6.5),t(5,38,35,3,15,4.6),t(3,30,-37,-5,11,2),t(44,5,0,-31,19,1.3),t(9,9,17,17,42,2.2,16773340);let n=i.toneMapping;i.toneMapping=Rn;let s=new Ms(i),r=s.fromScene(e,.015).texture;s.dispose();let a=new Wi(256,{type:mn,generateMipmaps:!0,minFilter:Hn,magFilter:Vt});return new Bi(.1,200,a).update(i,e),i.toneMapping=n,e.traverse(c=>{c.isMesh&&(c.geometry.dispose(),c.material.dispose())}),{pmrem:r,cube:a.texture}}var v0=`uniform float uInfl; varying vec3 vP; varying vec3 vN0;
#define HH ${6.2.toFixed(2)}
`+jt,x0=`vN0=objectNormal; objectNormal=normalize(vec3(objectNormal.xy*max(uInfl,.02),objectNormal.z+1e-4));
`,A0=`vP=transformed; transformed.z=(transformed.z+HH)*uInfl;
`,b0=`uniform float uInk,uT,uS; varying vec3 vP; varying vec3 vN0;
#define HH ${6.2.toFixed(2)}
`+jt+eu+`
// planar pattern coordinates that keep going round the rounded rim instead of smearing
vec2 wrapXY(){ vec3 n=normalize(vN0); float th=acos(clamp(n.z,-1.,1.)); vec2 d=n.xy/max(length(n.xy),1e-4); return vP.xy+d*${(7*.94).toFixed(2)}*(th-sin(th)); }
`,y0=`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${Vn.toFixed(5)}),uInk);
`;function xo(i,e,t){let n=new xs(i);return t.defines&&Object.assign(n.defines,t.defines),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+v0+(t.vh||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+x0+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+A0+(t.vb||"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+b0+(t.fh||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.fc||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.fr||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fn||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fe||"")).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(t.fm||"")).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
`+y0)},n.customProgramCacheKey=()=>e,n}var Ss=class{constructor(e,t,n,s,r){this.r=e;let a={type:mn,format:xn,minFilter:Vt,magFilter:Vt,depthBuffer:!1,stencilBuffer:!1,wrapS:an,wrapT:an};this.a=new $t(t,n,a),this.b=new $t(t,n,a),this.u=Object.assign({tPrev:{value:null}},r),this.mat=new Tt({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:s}),this.mesh=new on(new hi(2,2),this.mat),this.mesh.frustumCulled=!1,this.scene=new ci,this.scene.add(this.mesh),this.cam=new Si(-1,1,1,-1,0,1),this.clear()}step(){this.u.tPrev.value=this.a.texture;let e=this.r.getRenderTarget();this.r.setRenderTarget(this.b),this.r.render(this.scene,this.cam),this.r.setRenderTarget(e);let t=this.a;this.a=this.b,this.b=t}clear(){let e=this.r.getRenderTarget(),t=new mt;this.r.getClearColor(t);let n=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let s of[this.a,this.b])this.r.setRenderTarget(s),this.r.clear();this.r.setClearColor(t,n),this.r.setRenderTarget(e)}get tex(){return this.a.texture}dispose(){this.a.dispose(),this.b.dispose(),this.mat.dispose(),this.mesh.geometry.dispose()}};async function Ao(i,e){let t=await new Ci().loadAsync(i);return t.colorSpace=In,t.premultiplyAlpha=!0,t.wrapS=t.wrapT=an,t.minFilter=Hn,t.magFilter=Vt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t.needsUpdate=!0,t}var qi=[{li:0,tr:"marka_b",en:"brand_b",kind:"food1"},{li:1,tr:"kimligi",en:"identity",kind:"chase"},{li:2,tr:"seo",en:"seo",kind:"moss"},{li:3,tr:"sosyal",en:"social",kind:"fur"},{li:4,tr:"ai_gor",en:"ai_vis",kind:"dots2"},{li:5,tr:"musteri",en:"lead",kind:"fire"}],au=6,_0=.35,E0=.7,M0=.55,Zc=["fur"],w0=2.8,C0=.3,ou=[0,4,5,3,1,2],$c=class{constructor(e,t,n){this.E=e,this.li=t,this.i=n,this.vars={},this.cur=null,this.ph=0,this.t=0,this.x=0,this.tl=0,this.born=1/0,this.spent=!1,this.hot=0,this.k=1,this.T=0,this.resting=!1,this.live=!1,this.ptr={x:0,y:0,vx:0,vy:0,sp:0,on:!1},this.gx=0,this.gy=0,this.s=1,this.away=0,this.going=0}span(e){if(!this.li)return null;let t=qi[this.i].sel||".w3";return this.li.querySelector('[data-l="'+e+'"] '+t)||this.li.querySelector(t)}kind(){return this.E.kinds[this.i]||qi[this.i].kind}own(e){let t=qi[this.i],n=t.of&&t.of[this.kind()];return n?n[e==="en"?1:0]:t[e==="en"?"en":"tr"]}key(e){let t=this.span(e),n=t&&t.getAttribute("data-w");return n&&!this.E.bad[n]?n:this.own(e)}id(e){return e+"|"+this.key(e)+"|"+this.kind()}make(e,t){let n=this.E,[s,r,a]=e.split("|"),o=this.span(s);if(t.cut&&o&&o.getAttribute("data-cut")!==r){let v=o.textContent;o.setAttribute("data-cut",r),o.style.cssText+=";"+t.cut.span,o.textContent="",[...v].forEach((d,b)=>{let B=document.createElement("span");B.style.cssText=t.cut.css[b]||"",B.textContent=d,o.appendChild(B)})}let c={uInfl:{value:0},uInk:{value:1},uS:{value:1},uT:{value:0}},l=n.acts[a].make(n,t,c,r),f=new Tn,u=new Tn,h=new Tn,p=t.head.ink,A=(p[0]+p[2])/2,m=(p[1]+p[3])/2;u.position.set(A,m,6.2),h.position.set(-A,-m,-6.2),u.add(h),l.flat.forEach(v=>f.add(v)),l.pivot.forEach(v=>h.add(v)),f.add(u),f.visible=!1,f.position.set(-1e5,0,0),n.scene.add(f),this.vars[e]={span:o,D:t,act:l,cu:c,group:f,cx:A,cy:m,def:[p[0]-36,p[1]-44,p[2]+36,p[3]+36]}}use(e){let t=this.vars[this.id(e)]||null;return t===this.cur?!1:(this.cur&&this.ph&&this.sleep(!0),this.cur=t,!0)}layout(){let e=this.cur;if(!e)return;let t=this.E,n=e.span,s=n.getBoundingClientRect(),r=document.createElement("i");r.style.cssText="display:inline-block;width:0;height:0",n.appendChild(r);let a=r.getBoundingClientRect().bottom;n.removeChild(r),this.s=parseFloat(getComputedStyle(n).fontSize)/100;let o=window.devicePixelRatio||1;this.gx=s.left-t.ox,this.gy=Math.round(a*o)/o-t.oy,e.group.position.set(this.gx,-this.gy,0),e.group.scale.setScalar(this.s)}enter(){let e=this.cur,t=e.act;if(this.ph=1,this.x=0,this.tl=0,this.hot=0,this.k=1,this.resting=!1,this.t=this.E.calm?(t.build||3)+2:0,this.layout(),t.after&&t.after(),t.reset(),e.group.visible=!0,t.pivot.forEach(n=>{n.visible=!0}),t.flat.forEach(n=>{n.visible=!0}),this.E.ready&&!this.E.calm){let n=t.warm||[(t.build||3)+.02,0,.016666666666666666];for(this.t=n[0],this.T=0,t.settle&&t.settle();this.t<n[1];)this.step(n[2]);if(this.E.clip){this.blind=!0;let s=performance.now(),r=this.E.clip(this.i);this.hello=r&&t.first||0;for(let a=Math.round(r*60);a>0&&performance.now()-s<60;a--)this.step(1/60);this.blind=!1}this.cov=void 0;return}e.span.classList.remove("fd"),e.span.classList.add("x")}leave(e){let t=this.cur,n=t.act;return t.span.classList.toggle("fd",!!e),t.span.classList.remove("x"),n.tail>0?(this.ph=3,this.tl=0,n.pivot.forEach(s=>{s.visible=n.tailKeep.includes(s)}),n.flat.forEach(s=>{s.visible=!1})):(this.sleep(),this.again()),!0}sleep(e){let t=this.cur;this.ph=0,this.resting=!1,t&&(t.group.visible=!1,e&&t.span.classList.remove("x","fd"),this.E.dirty=!0,this.film())}film(){this.front&&(this.front=!1,this.E.back&&this.E.back(this.i))}again(){this.spent=!1,this.born=this.E.T+(this.cur.act.again||.8)}box(){let e=this.cur,t=e.act;if(this.ph!==1)return null;let n=t.reach?t.reach():e.def;if(!n)return null;let s=this.s,r=9;return[this.gx+n[0]*s-r,this.gy-n[3]*s-r,this.gx+n[2]*s+r,this.gy-n[1]*s+r]}spend(){this.spent=!0}dirty(){let e=this.cur.act;if(this.whole)return this.whole=!1,e.dirty&&e.dirty(),[this.box()];if(this.ph!==1||!e.dirty)return[this.box()];let t=e.dirty();if(!t)return[this.box()];let n=this.s,s=3;return t.map(r=>[this.gx+r[0]*n-s,this.gy-r[3]*n-s,this.gx+r[2]*n+s,this.gy-r[1]*n+s])}near(){let e=this.E.view;return!e||!this.cur||this.gy-160*this.s<e[1]+40&&this.gy+90*this.s>e[0]-40}update(e){let t=this.E;if(t.lazy&&this.cur){if(t.hover===this&&t.pin)this.away=0,this.going&&(this.going=0,this.cov=void 0),this.ph===0&&(this.spent=!1,this.born=t.T);else if(this.ph===1)if(this.going){if((this.going-=e)<=0)return this.going=0,this.born=1/0,this.sleep(!0),this.live=!1}else(this.away+=e)>(this.resting?.3:w0)&&(this.going=C0,this.cur.span.classList.remove("x"),this.film())}return this.live=this.near()&&this.step(e)}step(e){let t=this.E,n=this.cur;if(!n)return!1;let s=n.act,r=!this.spent&&t.T>=this.born;this.ghost&&t.hover===this&&t.pin&&!this.blind&&(this.ghost=null);let a=t.hover===this&&t.pin&&!this.blind||!!this.ghost;if(this.ph===0){if(!r)return!1;this.enter()}else if(this.ph===1){if(!r)this.ph=2,this.x=0,this.k=1,this.resting=!1;else{a?this.hot=s.cool||1:this.hot=Math.max(0,this.hot-e);let m=a||this.hello>0||s.busy&&s.busy()?9:Math.max((s.build||3)-this.t,this.hot);if(m<=0&&this.k<.02){let v=this.ptr;return v.on=!1,v.vx=v.vy=v.sp=0,this.resting=!0,!1}this.resting=!1,this.k+=(Dt(m/.8)-this.k)*Math.min(1,e*8)}this.t+=e}else if(this.ph===2){if(this.t+=e,this.x+=e,s.mode==="shatter"){if(s.finished())return this.leave(!0)}else if(this.x>=s.lead+M0)return this.leave(!1)}else if(this.ph===3&&(this.tl+=e,this.tl>=s.tail))return this.sleep(),this.again(),!1;this.T+=e*this.k,n.cu.uT.value=this.T;let o=this.t,c=1-Dt(o/.5),l=1-c*c*c,f=1-tn(.1,.4,o),u=0;if(this.ph===2&&s.mode!=="shatter"){u=s.lead>0?Dt(this.x/s.lead):1;let m=this.x-s.lead;if(m>0){f=Math.max(f,tn(0,.26,m));let v=Dt((m-.1)/.42);l=Math.min(l,1-v*v*v)}}this.ph===3&&(l=0,f=1,u=1),n.cu.uInfl.value=l,n.cu.uInk.value=f,n.cu.uS.value=this.s;let h=this.ptr,p=(t.px-this.gx)/this.s,A=(this.gy-t.py)/this.s;if(this.hello>0&&this.ph===1&&(this.hello-=e)<=0&&s.hello&&!a){let m=s.hello();m&&(this.ghost=m,this.gt=0)}if(this.ghost){let m=this.ghost(this.gt+=e);m?(h.on||(h.x=m[0],h.y=m[1]),p=m[0],A=m[1]):this.ghost=null}if(a&&h.on&&e>0){let m=Math.min(1,e*18);h.vx+=((p-h.x)/e-h.vx)*m,h.vy+=((A-h.y)/e-h.vy)*m}else h.vx=0,h.vy=0;if(h.x=p,h.y=A,h.on=a,h.sp=Math.hypot(h.vx,h.vy),s.update({T:this.T,t:o,m:Math.max(0,o-.3),x:this.x,wd:u,infl:l,ink:f,ptr:h,s:this.s,exiting:this.ph===2,tailing:this.ph===3,still:t.calm,row:this,floor:(this.gy-t.H)/this.s+4},e),t.ready&&this.ph===1&&!this.going&&!this.blind){let m=!s.covers||s.covers();m!==this.cov&&(this.cov=m,n.span.classList.toggle("x",m),this.whole=!0,m&&t.front&&(this.front=!0,t.front(this.i)))}return!0}};async function cu(i={},e={}){let t=i.base||"w/",n=i.one,s=n!==void 0,r=document.querySelector(s?i.list||"h1":".services");if(!r)return null;let a=s?Array.from({length:au},(te,Q)=>Q===qi[n].li?r:null):[...r.querySelectorAll("li")];if(a.length!==au||!r.querySelector(".w3"))return null;let o=r.closest(".ww")||r.parentNode,c=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches,l=()=>document.documentElement.classList.contains("en")?"en":"tr",f=(te,Q)=>(xe=>typeof xe=="function"?xe(Q):xe||[])(e[te].tex);if(i.gate){let te=l();for(let Q of qi)if(e[Q.kind]&&!(c&&Zc.includes(Q.kind))){let xe=te==="en"?Q.en:Q.tr;for(let P of[xe+".json",...e[Q.kind].flat?[]:[xe+".sdf.png"],...f(Q.kind,xe).map(Y=>Y.replace("@","")+".webp")])fetch(t+P,{priority:"low"}).then(Y=>Y.blob()).catch(()=>{})}await i.gate}let u=0,h=document.createElement("canvas");h.className="w3c",h.setAttribute("aria-hidden","true");let p;try{p=new fo({canvas:h,alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance",stencil:!1})}catch{return null}let A=p.getContext();if(!(A.getExtension("EXT_color_buffer_float")||A.getExtension("EXT_color_buffer_half_float")))return p.dispose(),null;p.setClearColor(0,0),p.toneMapping=Js,p.toneMappingExposure=1,p.outputColorSpace=Zt;let m={renderer:p,scene:new ci,cam:new un(20,1,10,5e3),tex:{},cube:null,pr:Math.min(window.devicePixelRatio||1,2),phone:c,msaa:A.getParameter(A.SAMPLES)>0,calm:!!i.calm||matchMedia("(prefers-reduced-motion: reduce)").matches,ready:!!i.ready,lazy:!!i.lazy,even:!!i.ready,shoot:!!i.shoot,clip:i.clip||null,back:i.back||null,front:i.front||null,T:0,W:1,H:1,ox:0,oy:0,px:-1e4,py:-1e4,pin:!1,hover:null,drag:null,dirty:!1,rows:[],acts:e,lang:null,canvas:h,vars:Object.assign({},i.vars),kinds:Object.assign({},i.kinds),mx:-1e4,my:-1e4,mt:-1e4},v=ru(p);m.scene.environment=v.pmrem,m.cube=v.cube,p.autoClear=!1;let d=new Xs(16777215,1.9);d.position.set(-.45,.8,.9),m.scene.add(d);let b=m.rows=qi.map((te,Q)=>new $c(m,a[te.li],Q)),B=te=>{let Q=qi[te.i];return Q.turn===void 0?Q.li:Q.turn},S={},D=m.bad={},M=(te,Q)=>S[te]||(S[te]=su(t,te,Q)),g=(te=b)=>{let Q=0;[...te].sort((xe,P)=>B(xe)-B(P)).forEach(xe=>{xe.spent=!1,xe.born=xe.cur?m.T+(m.calm||m.ready?0:_0+E0*Q++):1/0})};async function E(te){for(let Q=0;Q<4;Q++){let xe=b.filter(O=>e[O.kind()]&&O.span(te)&&!(m.ready&&c&&Zc.includes(O.kind()))).map(O=>{let y=O.id(te),z=y.split("|");return{r:O,id:y,k:z[1],tex:f(z[2],z[1]),own:z[1]===O.own(te)}}).filter(O=>!O.r.vars[O.id]);if(!xe.length)break;let P=[...new Set(xe.flatMap(O=>O.tex))].filter(O=>!m.tex[O]),[Y,T]=await Promise.all([Promise.all(P.map(O=>O[0]==="@"?Ao(t+O.slice(1)+".webp",p):vo(t+O+".webp",p))),Promise.all(xe.map(O=>M(O.k).catch(y=>{if(O.own)throw y;return D[O.k]=1,null})))]);P.forEach((O,y)=>{m.tex[O]=Y[y]});let F=[];xe.forEach((O,y)=>{T[y]&&!O.r.vars[O.id]&&(O.r.make(O.id,T[y]),F.push(O.r.vars[O.id]))}),F.forEach(O=>{O.group.visible=!0});try{p.compileAsync?await p.compileAsync(m.scene,m.cam):p.compile(m.scene,m.cam)}catch{}F.forEach(O=>{O.group.visible=!1})}m.lang=te,g(b.filter(Q=>Q.use(te))),k()}async function L(te){m.lang=te;let Q=()=>new Promise(F=>{window.requestIdleCallback?requestIdleCallback(F,{timeout:160}):setTimeout(F,24)}),xe=b.filter(F=>e[F.kind()]&&F.span(te)&&(m.shoot||!(c&&Zc.includes(F.kind())))).sort((F,O)=>ou.indexOf(F.i)-ou.indexOf(O.i)),P={},Y=xe.map(F=>{let O=F.own(te),y=F.kind();return Promise.all([M(O,e[y].flat),...f(y,O).map(z=>P[z]||(P[z]=(z[0]==="@"?Ao(t+z.slice(1)+".webp",p):vo(t+z+".webp",p)).then(R=>{m.tex[z]=R})))])});Y.forEach(F=>F.catch(()=>{}));let T=0;for(let[F,O]of xe.entries())try{let[y]=await Y[F];if(await Q(),u===-1)return;let z=O.id(te);O.make(z,y);let R=O.vars[z];R.group.visible=!0;try{p.compileAsync&&await p.compileAsync(R.group,m.cam,m.scene)}catch{}if(R.group.visible=!1,await Q(),u===-1)return;O.use(te),O.layout(),O.spent=!1,O.born=m.T,O.hello=.5+.3*T++}catch(y){console.warn("w3d",O.kind(),y)}m.built=m.T}async function C(te){m.lang=te;let Q=new Set(b.filter(Y=>e[Y.kind()]&&Y.span(te))),xe=()=>new Promise(Y=>{window.requestIdleCallback?requestIdleCallback(Y,{timeout:900}):setTimeout(Y,60)}),P=Y=>{let T=Y.li.getBoundingClientRect();return Math.hypot(T.left+T.width/2-m.cx,T.top+T.height/2-m.cy)};for(;Q.size&&u!==-1;){let Y=Q.has(m.hover)?m.hover:null;Y||(await xe(),Y=Q.has(m.hover)?m.hover:[...Q].sort((T,F)=>P(T)-P(F))[0]),Q.delete(Y);try{let T=Y.own(te),F=Y.kind(),O=f(F,T).filter(ne=>!m.tex[ne]),[y]=await Promise.all([M(T,e[F].flat),...O.map(ne=>(ne[0]==="@"?Ao(t+ne.slice(1)+".webp",p):vo(t+ne+".webp",p)).then(le=>{m.tex[ne]=le}))]),z=Y.id(te);Y.make(z,y);let R=Y.vars[z];R.group.visible=!0;try{p.compileAsync&&await p.compileAsync(R.group,m.cam,m.scene)}catch{}R.group.visible=!1,Y.born=1/0,Y.use(te),Y.layout(),Oe()}catch(T){console.warn("w3d",Y.kind(),T)}}m.built=m.T}function k(){let te=o.getBoundingClientRect(),Q=r.getBoundingClientRect(),xe=parseFloat(getComputedStyle(r).fontSize),P=document.documentElement.clientWidth,Y=Math.round(Math.max(0,Q.left-xe*.5)),T=Math.min(P,Q.right+xe*1.1),F=Math.round(Q.top-xe*1.6),O=Q.bottom+xe*1.5,y=Math.max(2,Math.round(T-Y)),z=Math.max(2,Math.round(O-F));h.style.left=Y-te.left+"px",h.style.top=F-te.top+"px",h.style.width=y+"px",h.style.height=z+"px",(y!==m.W||z!==m.H)&&(p.setPixelRatio(m.pr),p.setSize(y,z,!1)),m.W=y,m.H=z,m.ox=Y,m.oy=F,m.page=F+window.scrollY;let R=z/2/Math.tan(10*Math.PI/180),ne=m.cam;ne.aspect=y/z,ne.position.set(y/2,-z/2,R),ne.near=Math.max(10,R-1200),ne.far=R+1200,ne.lookAt(y/2,-z/2,0),ne.updateProjectionMatrix(),ne.updateMatrixWorld(),b.forEach(le=>le.layout()),m.dirty=!0}function W(te){let Q=p.getPixelRatio(),xe=h.width,P=h.height,Y=[[0,0,xe,P]];if(!te){Y=[];for(let F of b)if(F.live){let O=F.dirty();if(O.some(y=>!y)){Y=[[0,0,xe,P]],te=!0;break}for(let y of O)Y.push([Math.max(0,Math.floor(y[0]*Q)),Math.max(0,Math.floor(y[1]*Q)),Math.min(xe,Math.ceil(y[2]*Q)),Math.min(P,Math.ceil(y[3]*Q))])}for(let F=0;F<Y.length;F++)for(let O=F+1;O<Y.length;O++){let y=Y[F],z=Y[O];if(y[0]<z[2]&&y[2]>z[0]&&y[1]<z[3]&&y[3]>z[1]){Y[F]=[Math.min(y[0],z[0]),Math.min(y[1],z[1]),Math.max(y[2],z[2]),Math.max(y[3],z[3])],Y.splice(O,1),F=-1;break}}}for(let F of b)F.cur&&(F.was=F.cur.group.visible);let T=0;for(let[F,O,y,z]of Y)if(!(y<=F||z<=O)){if(!te)for(let R of b){let ne=R.cur;if(!ne||!R.was)continue;let le=R.box();ne.group.visible=!le||le[0]*Q<y&&le[2]*Q>F&&le[1]*Q<z&&le[3]*Q>O,ne.group.visible&&ne.act.part&&ne.act.part((F/Q-R.gx)/R.s,(R.gy-z/Q)/R.s,(y/Q-R.gx)/R.s,(R.gy-O/Q)/R.s)}p.setScissor(F/Q,(P-z)/Q,(y-F)/Q,(z-O)/Q),p.setScissorTest(!0),p.clear(),p.render(m.scene,m.cam),T+=(y-F)*(z-O)}p.setScissorTest(!1);for(let F of b)F.cur&&(F.cur.group.visible=F.was,F.cur.act.part&&F.cur.act.part(-1e9,-1e9,1e9,1e9));m.area=T/(xe*P)}m.paint=W;function G(te,Q=!0){m.T+=te;let xe=!1;for(let P of b)xe=P.update(te)||xe;return Q&&(m.dirty?(W(!0),m.dirty=!1):xe&&W(!1)),xe}getComputedStyle(o).position==="static"&&(o.style.position="relative"),o.appendChild(h);let U=m.lazy?null:m.ready?L(l()):E(l());m.ready||await U;let K=te=>{U=U.then(()=>te===m.lang?0:E(te)).catch(()=>{})},ie=te=>{if(s)return b[n];let Q=te&&te.closest?te.closest("li"):null,xe=null,P=1e9;if(m.lazy)return b.find(Y=>Y.li===Q)||null;if(Q){for(let Y of b)if(Y.li===Q&&Y.cur){let T=Y.cur.D.head.ink,F=Math.max(Y.gx+T[0]*Y.s-m.px,m.px-Y.gx-T[2]*Y.s,0);F<P&&(P=F,xe=Y)}}return xe},q=te=>{let Q=h.getBoundingClientRect();m.px=te.clientX-Q.left,m.py=te.clientY-Q.top},ae=te=>{q(te),m.cx=te.clientX,m.cy=te.clientY,te.pointerType!=="touch"&&(m.pin=!0,m.hover=ie(te.target),m.hover&&Oe())};r.addEventListener("pointermove",ae,{passive:!0}),r.addEventListener("pointerleave",te=>{te.pointerType!=="touch"&&(m.pin=!1,m.hover=null)}),r.addEventListener("pointerdown",te=>{if(te.pointerType!=="touch")return;q(te);let Q=ie(te.target);Q&&(m.drag={row:Q,id:te.pointerId},m.pin=!0,m.hover=Q)},{passive:!0}),m.lazy||addEventListener("pointermove",te=>{let Q=m.drag;Q&&te.pointerId===Q.id&&q(te);let xe=h.getBoundingClientRect();m.mx=te.clientX-xe.left,m.my=te.clientY-xe.top,m.mt=m.T},{passive:!0});let $=te=>{let Q=m.drag;!Q||te.pointerId!==Q.id||(m.drag=null,m.pin=!1,m.hover=null)};addEventListener("pointerup",$),addEventListener("pointercancel",$),r.addEventListener("dragstart",te=>te.preventDefault()),m.reword=()=>(U=U.then(()=>E(m.lang)).catch(()=>{}),U),m.pick=(te,Q)=>(m.kinds[te]=Q,m.reword()),m.replay=te=>{let Q=b[te];!Q||!Q.cur||(Q.sleep(!0),Q.spent=!1,Q.born=m.T)};let V=0,me=()=>{clearTimeout(V),V=setTimeout(k,60),b.some(te=>te.live)&&(k(),W(!0),m.dirty=!1)};if(addEventListener("resize",me),window.ResizeObserver){let te=new ResizeObserver(me);te.observe(r),te.observe(document.body)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(k),new MutationObserver(()=>K(l())).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let Ae=!0,He=()=>{m.dirty=!0};window.IntersectionObserver&&new IntersectionObserver(te=>{Ae=te[0].isIntersecting,Ae&&He()},{rootMargin:"200px"}).observe(r),document.addEventListener("visibilitychange",He),addEventListener("pageshow",He),addEventListener("focus",He);let se=m.ready&&c&&window.devicePixelRatio>1.5?1.5:1,pe=0,we=!1,Le=0,_e=0,Ne=0,ut=null,je=!0,Z=0,de=te=>{cancelAnimationFrame(u),u=-1,b.forEach(Q=>Q.sleep(!0)),h.style.display="none",te&&console.error("w3d",te)},ce={t:0,state:0,before:0,pr:0,base:i.beat||0};function Qe(te){if(!m.lazy&&m.T<(m.built||1e9)+1)return;Ne=Ne?Ne+(te-Ne)*.12:te;let Q=Math.max(1/38,ce.base*1.35),xe=Math.max(1/21,ce.base*1.9);if(ce.state===0){if(ce.t=Ne>Q?ce.t+te:0,ce.t<.9)return;ce.t=0,m.pr>se?(ce.before=Ne,ce.pr=m.pr,ce.state=1,m.pr=se,m.W=0,k()):ce.state=2}else if(ce.state===1){if((ce.t+=te)<1.1)return;ce.t=0,ce.state=2,Ne>ce.before*.85&&Ne<xe&&(m.pr=ce.pr,m.W=0,k())}else ce.t=Ne>xe?ce.t+te:0,ce.t>1.6&&Ge()}function Ge(){cancelAnimationFrame(u),u=-2,b.forEach(Q=>Q.sleep(!0)),setTimeout(()=>{u<0&&(h.style.visibility="hidden")},650);let te=Q=>{let xe=0,P=performance.now(),Y=()=>{xe++;let T=performance.now()-P;if(T<700){requestAnimationFrame(Y);return}if(xe/T*1e3<45){setTimeout(te,5e3);return}if(Q===1){de();return}h.style.visibility="",ce.state=ce.t=Ne=0,ce.pr&&(m.pr=ce.pr),m.W=0,k(),m.lazy||b.forEach(F=>{F.cur&&(F.spent=!1,F.born=m.T)}),pe=performance.now(),u=requestAnimationFrame($e)};requestAnimationFrame(Y)};te(1)}let $e=te=>{if(u<0||(u=requestAnimationFrame($e),m.ready&&te-pe<10.5))return;let Q=(te-pe)/1e3||0,xe=Math.min(.05,Q);if(pe=te,we||!Ae||document.hidden)return;if(m.lazy&&!(m.pin&&m.hover)&&!b.some(Y=>Y.ph)){m.dirty&&(W(!0),m.dirty=!1),h.style.visibility="hidden",cancelAnimationFrame(u),u=0;return}(Z+=Q)>8&&(Z=0,m.dirty=!0);let P=!1;m.ready&&(m.view=[window.scrollY-m.page,window.scrollY-m.page+innerHeight]);try{P=G(xe)}catch(Y){de(Y);return}P&&m.ready?Qe(Math.min(Q,.25)):P&&je&&Q<.25&&(Ne=Ne?Ne+(Q-Ne)*.1:Q,ut?--ut.n<=0&&(Ne>ut.before*.85&&(m.pr=ut.pr,je=!1,m.W=0,k()),ut=null,Le=0):Q>1/38?(_e=0,++Le>45&&m.pr>se&&(ut={before:Ne,pr:m.pr,n:45},m.pr=Math.max(se,m.pr-.5),Le=0,m.W=0,k())):++_e>20&&(Le=0))};h.addEventListener("webglcontextlost",te=>{te.preventDefault(),de()});function Oe(){u===0&&(h.style.visibility="",Ne=0,ce.t=0,pe=performance.now(),u=requestAnimationFrame($e))}return m.lazy?(k(),i.event&&ae(i.event),U=C(l())):u=requestAnimationFrame($e),document.documentElement.classList.add("w3on"),m.test=(te,Q,xe)=>{m.view=null,xe=xe||{},typeof te=="string"&&(te=b.findIndex(O=>O.kind()===te)),we=!0,b.forEach(O=>{O.sleep(!0),O.spent=!1,O.born=1/0}),m.T=0,m.hover=null,m.pin=!1,m.calm=!!xe.calm,k();let P=b[te],Y=P.cur,T=xe.dt||1/60;if(!Y)throw new Error("no material for word "+te);xe.all?g():P.born=0;let F=O=>{m.px=P.gx+O[0]*P.s,m.py=P.gy-O[1]*P.s};for(let O=0;O<Q-1e-6;O+=T){if(xe.ptr&&O>=(xe.from||0)&&(xe.until===void 0||O<xe.until)){let z=xe.ptr,R=xe.move;if(R&&O>=R.t0){let ne=Math.min(1,(O-R.t0)/(R.t1-R.t0));z=[R.a[0]+(R.b[0]-R.a[0])*ne,R.a[1]+(R.b[1]-R.a[1])*ne]}F(z),m.pin=!0,m.hover=P}else m.pin=!1,m.hover=null;xe.smash!==void 0&&O>=xe.smash&&!P.smashed&&(P.smashed=1,Y.act.smash(xe.at?xe.at[0]:Y.cx,xe.at?xe.at[1]:Y.cy)),G(T,!1)}return P.smashed=0,W(!0),{ph:P.ph,t:P.t,s:P.s,gx:P.gx,gy:P.gy,W:m.W,H:m.H,ink:Y.D.head.ink,state:b.map(O=>O.ph?O.resting?"rest":"live":"plain")}},m.play=(te,Q)=>{Q=Q||{},we=!0,m.view=null;let xe=Q.dt||1/60;if(Q.reset&&(b.forEach(T=>{T.sleep(!0)}),m.T=0,m.hover=null,m.pin=!1,m.drag=null,g(),k()),Q.hover!==void 0){let T=Q.hover===null?null:b[Q.hover];m.hover=T,m.pin=!!T,T&&Q.at&&(m.px=T.gx+Q.at[0]*T.s,m.py=T.gy-Q.at[1]*T.s)}let P=0,Y=0;for(let T=0;T<te-1e-6;T+=xe)m.area=0,G(xe,!!Q.draw)&&(P++,Y+=m.area);return!Q.draw&&!Q.blind&&W(!0),{T:m.T,drawn:P,area:P?Y/P:0,state:b.map(T=>T.ph?T.resting?"rest":"live":"plain")}},m.resume=()=>{we=!1},m}var Ki=i=>new ct(i.head.sdf.x0,i.head.sdf.y0,i.head.sdf.w,i.head.sdf.h),bn=(i,e,t,n,s=0)=>{let r=new Kt;return r.setAttribute("position",new _t(new Float32Array([i,e,s,t,e,s,t,n,s,i,n,s]),3)),r.setAttribute("uv",new _t(new Float32Array([0,0,1,0,1,1,0,1]),2)),r.setIndex([0,1,2,0,2,3]),r},It=(i,e,t=0)=>{let n=new on(i,e);return n.frustumCulled=!1,n.renderOrder=t,n};function Ii(i,e,t,n){let s=i.head.ink,r=30,a={tSdf:{value:i.sdf},uSdf:{value:Ki(i)},uOp:{value:0},uBlur:{value:e},uIn:{value:.5},uOff:{value:new st(t,n)}},o=new Tt({uniforms:a,transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Gn,blendSrc:Di,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:fi+"uniform float uOp,uBlur,uIn; uniform vec2 uOff; varying vec2 vQ; void main(){ float a=smoothstep(-uBlur,uBlur*uIn,sdAt(vQ-uOff))*uOp; gl_FragColor=vec4(0.,0.,0.,a); }"}),c=It(bn(s[0]-r,s[1]-r-6,s[2]+r,s[3]+r),o,-10);return c.userData.u=a,c}var S0=12,B0=2.2,Qy=new st(17,5);var Xy=jt+`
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
  float a=clamp(max(jet,puff)*n*gr,0.,1.)*.78*uOn; gl_FragColor=vec4(mix(uCol,vec3(1.),.18)*a,a); }`;var ei=(i,e,t=T0,n={})=>new Tt({uniforms:i,vertexShader:t,fragmentShader:e,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,...n});var lu={1:{marka:{R:[-10.5,-14.077,315.577,118.077],letters:[{food:"pizza",box:[3,.39,76.24,76.72],type:[3.5,87.25]},{food:"apple",body:63.74,box:[79.44,.39,131.17,70.91],type:[89.62,141.88]},{food:"aubergine",box:[134.37,.58,176.8,62.19],type:[147,181.75]},{food:"corn",box:[180,.19,233.28,82.54],type:[185.5,237.5]},{food:"donut",box:[236.48,-.19,291.5,63.55],type:[238.75,291]}],tops:[[0,"pepperoni",60.25,56.28,10.66],[0,"pepperoni",17.05,30.9,10.75],[0,"basil",27.41,47.86,7.94],[0,"basil",61.51,28.29,9.11],[1,"leaf",100.94,65.1,26.33]],sprinkles:[[273.54,56.24,-.88,5.22,2.36,.922,.094,.082],[267.81,56.64,-2,2.68,1.46,.984,.769,.796],[259.89,60.82,-3,4.36,.83,.984,.584,.655],[253.08,46.47,-1.44,3.2,1.98,.988,.722,.153],[273.5,48.14,-.89,5.38,3.47,.992,.78,.29],[264.28,52.37,-2.85,5.2,2.42,.098,.373,.694],[278.87,48.29,-.86,10.13,2.47,.341,.412,.176],[280.21,52.93,-.88,5.87,1.72,.953,.914,.898],[284.45,42.91,-1.43,6.03,2.95,.443,.584,.49],[269.37,53.59,-2.64,3.82,2.48,.208,.42,.733],[277.63,41.05,2.39,5.46,2.44,.961,.886,.878],[257.3,49.84,-2.86,4.22,3.76,.965,.82,.718],[281.11,35.18,-1.35,5.36,2.26,.906,.067,.063],[285.99,31.69,-1.17,5.38,1.77,.933,.859,.833],[262.85,30.81,-2.34,3.08,2.45,.953,.788,.816],[251.03,42.62,-2.87,2.03,1.22,.988,.475,.549],[269.08,34.75,-2.64,12.96,4.38,.98,.78,.753],[283.52,25.76,-1,6.39,2.07,.276,.363,.09],[282.33,21.74,-1.53,3.61,2.13,.173,.408,.643],[278.55,18.47,-1.11,5.32,2.18,.067,.345,.665],[250.88,24.98,-2.05,9.44,3.68,.984,.337,.094],[277.86,29.89,-1.46,9.47,3.34,.976,.886,.875],[253.06,12.02,2.73,6.18,3.52,.222,.29,.416],[247.03,11.49,2.98,4.6,2.01,.973,.89,.871],[275.48,24.17,-1.72,3.98,1.91,.984,.82,.843],[283.69,13.73,-1.83,8.74,2.92,.988,.749,.224],[243.6,16.65,-2.12,3.99,2.65,.463,.337,.275],[255.49,7.12,-1.49,5.16,1.61,.973,.914,.898],[275.83,14.17,-1.46,3.34,2.29,.239,.31,.549],[248.58,19.15,2.42,8.32,2.43,.992,.749,.239],[259.29,9.74,-1.31,7.89,3.88,.839,.443,.278],[279.09,10.21,-.96,4.03,2.18,.996,.712,.212]]},brand:{R:[-10.5,-14.077,295.769,118.077],letters:[{food:"pizza",box:[3,-.17,64.06,76.33],type:[3.5,62]},{food:"aubergine",box:[67.96,-.17,107.04,59.61],type:[65.75,98]},{food:"apple",body:55.65,box:[110.94,-.17,162.59,64.27],type:[99.25,151.5]},{food:"corn",box:[166.49,-.17,215.86,54.45],type:[156.5,211.5]},{food:"donut",box:[219.76,-.17,271.75,72.54],type:[214.75,271.25]}],tops:[[0,"pepperoni",20.62,59.1,8.87],[0,"pepperoni",19.75,16.97,8.7],[0,"pepperoni",47.31,24.72,8.79],[0,"basil",45.48,58.58,8.61],[0,"basil",18.53,35.23,7.84],[2,"leaf",140.78,57.37,22.67]],sprinkles:[[262.77,68.26,-3.08,3.34,1.91,.976,.827,.831],[259.54,64.18,-1.24,4.94,3.68,.735,.606,.682],[259.38,57.59,-2.48,4.88,1.54,.961,.827,.69],[265.79,61.15,2.88,2.99,2.85,.961,.827,.82],[265.62,66.15,-2.35,4.14,1.77,.635,.71,.443],[261.93,54.6,-.85,3.28,1.41,.514,.475,.337],[266.19,50.2,-1.04,4.16,1.59,.735,.569,.435],[249.65,46.2,-2.33,2.44,2.15,.98,.816,.718],[265.48,56.5,-2.45,2.78,1.65,.612,.545,.333],[261.93,47.8,-.98,3.12,1.76,.392,.416,.549],[259.1,52.56,-.82,4.24,2.09,.945,.763,.776],[245.23,41.27,-1.92,1.89,1.13,.965,.553,.294],[247.18,47.32,3.05,1.71,1.13,.973,.857,.82],[258.64,46.76,-1.14,5.06,1.73,.945,.767,.761],[264.9,40.91,-1.24,2.83,2.48,.812,.365,.224],[266.66,53.92,-2.13,1.52,1.32,.914,.578,.329],[231.05,40.48,2.87,4.2,1.71,.729,.325,.302],[259.36,40.38,-2,2.7,2.28,.969,.847,.792],[242.73,46.96,3.04,7.27,3.46,.976,.8,.804],[236.77,45.1,2.88,4.45,2.99,.984,.702,.435],[239.92,39.65,-1.1,6.63,2.72,.61,.471,.588],[254.8,44.44,2.54,4.62,3.77,.525,.592,.769],[234.32,33.04,2.4,4.08,1.97,.518,.52,.396],[265.45,45.32,-2.43,3.43,1.82,.965,.847,.808],[266.32,36.88,-2.62,2.88,1.63,.957,.851,.839],[233.82,42.57,-2.67,3.75,2.5,.984,.784,.804],[262.6,31.96,-1.18,3.24,1.66,.961,.847,.824],[227.88,31.95,-.86,4.59,1.88,.396,.516,.657],[253.28,38.42,2.43,4.06,2.86,.824,.598,.537],[249.02,41.28,-2.01,5.52,1.74,.945,.839,.8],[266.31,32.99,2.45,2.82,2.03,.357,.439,.571],[237.2,36.24,-.98,2.56,1.53,.965,.763,.604],[233.29,27.27,-1.22,4.08,3.25,.925,.675,.463],[227.63,26.19,-1.15,4.17,2.69,.965,.757,.655],[259.08,35.46,-2.63,5.01,1.59,.653,.547,.216],[229.29,36.59,3.03,3.27,1.94,.961,.902,.882],[259.78,29.14,-2.83,3.84,2.47,.298,.424,.696],[234.32,21.39,-2.46,4.56,2.22,.973,.839,.802],[258.6,23.8,-1.09,3.98,1.63,.949,.753,.714],[264.01,20.61,2.38,4.34,1.82,.375,.494,.325],[237.63,16.47,-2.4,4.64,2.02,.98,.859,.827],[265.69,26.5,-2.51,6.81,2.92,.949,.624,.604],[228.68,16.99,-2.18,4.38,1.63,.949,.745,.525],[266.13,15.73,-2.3,4.52,1.78,.743,.625,.416],[257.58,20.74,2.53,2.27,1.32,.973,.741,.573],[228.12,22.64,2.42,2.95,1.31,.973,.588,.288],[237.69,10.26,-2.4,5.33,1.9,.235,.4,.643],[259.43,8.67,-2.03,2.61,1.98,.953,.827,.659],[263.94,8.76,-.97,3.85,1.53,.886,.29,.188],[246.58,13.62,-2.08,5.85,3.28,.667,.729,.471],[255.49,18,-2.53,3.34,2.09,.973,.71,.514],[241.16,15,-1.86,2.89,2.19,.984,.898,.902],[251.51,14.54,-.99,3.8,2.02,.98,.824,.792],[259.18,14.69,-2.24,8.22,2.46,.973,.682,.435],[243.16,7.52,-.99,4.76,1.63,.933,.855,.843],[265.22,11.24,3.04,3,1.55,.984,.829,.839],[249.47,7.69,-1.35,3.53,2.3,.875,.553,.176],[232.38,12.21,-2.07,4.66,1.67,.957,.78,.545],[231.48,15.52,-1.94,2.34,1.65,.718,.482,.278],[253.44,9.57,-1.32,3.04,2.1,.961,.847,.682]]}},2:{marka:{R:[-10.5,-14.077,315.577,118.077],letters:[{food:"melon",box:[3,.18,80.13,76.68],type:[3.5,87.25]},{food:"apple",body:57.38,box:[84.03,0,136.34,66.05],type:[89.62,141.88]},{food:"banana",box:[140.24,0,180.6,60.56],type:[147,181.75]},{food:"aubergine",box:[184.5,0,233.59,79.16],type:[185.5,237.5]},{food:"donut",box:[237.49,0,291.5,56.84],type:[238.75,291]}],tops:[[0,"seed",65.52,59.22,3.19],[0,"seed",18.15,56.32,3.19],[0,"seed",64.59,41.95,3.19],[0,"seed",22.9,37.44,3.19],[0,"seed",38.28,31.08,3.19],[1,"leaf",111.51,58.79,25]],sprinkles:[[252.64,52.56,-2.74,4.96,1.11,.988,.647,.71],[283.16,42.26,-2.6,3.42,2.15,.145,.49,.137],[250.73,48.52,-1.1,2.4,2.24,.945,.625,.188],[249.87,39.22,-.87,6.1,2.2,.973,.663,.49],[273.86,39.58,-2.44,3.92,1.83,.157,.42,.139],[275.65,48.76,2.97,6.61,6.2,.992,.651,.451],[261.45,45.71,-3.14,4.84,3.02,.498,.357,.094],[277.57,38.83,-1.64,4.15,2.34,.094,.32,.653],[244.73,42.77,-2.51,3.3,2.16,.365,.478,.176],[269.51,44.5,-1.8,4.1,2.43,.988,.612,.086],[274.69,34.32,3.05,2.95,1.52,.992,.694,.749],[284.57,31.5,2.66,3.06,1.72,.988,.655,.141],[254.12,43.17,2.65,3.97,3.18,.057,.206,.612],[279.07,43.44,2.82,2.45,1.51,.992,.788,.796],[264.15,29.11,2.99,6.33,1.33,.988,.718,.776],[271.22,29.47,-2.23,10.03,3.64,.988,.796,.835],[244.67,37.07,-2.69,3.48,1.93,.11,.424,.718],[281.32,34.2,-1.41,3.62,2.48,.802,.053,.02],[257.36,29.12,-3.12,6.04,2.48,.992,.669,.586],[243.86,21.18,2.91,4.38,1.9,.965,.473,.171],[249.58,27.53,-2.64,7.4,3.21,.988,.816,.835],[278.16,25.7,-2.4,10.74,2.7,.98,.792,.808],[253.75,23.86,-2.24,5.79,2.01,.114,.357,.584],[275.98,18.11,-1.49,3.85,3.16,.91,.327,.129],[245.09,15.28,-2.18,3.19,2.74,.745,.322,.094],[275.53,28.55,-2.2,4.9,2.76,.914,.153,.173],[282.11,14.63,-1.9,3.84,3.04,.969,.694,.576],[279.32,21.72,-1.57,1.59,1.34,.992,.824,.824],[246.43,11.16,-2.51,4.35,1.91,.09,.51,.251],[283.75,23,-2.65,4.08,2.2,.047,.302,.694],[249.52,19.17,-.79,6.28,1.83,.988,.71,.433],[252.62,14.12,-1.1,6.71,1.91,.965,.816,.796],[266.9,12.64,-2.47,12.54,4.89,.988,.808,.839],[258.46,8.58,-1.13,3.75,2,.988,.835,.537],[275.8,10.32,2.7,9.31,3.12,.988,.565,.153],[257.82,14.35,2.61,3.65,2.52,.09,.282,.559],[243.32,12.3,-1.09,2.75,1.07,.992,.576,.647],[285.09,11.46,-1.97,2.76,2.02,.992,.506,.078],[252.7,6.32,-2.39,5.05,2.11,.902,.141,.163]]},brand:{R:[-10.5,-14.077,295.769,118.077],letters:[{food:"melon",box:[3,0,62.07,74.5],type:[3.5,62]},{food:"banana",box:[65.27,.18,105.88,59.24],type:[65.75,98]},{food:"apple",body:56.76,box:[109.08,.53,162.47,62.44],type:[99.25,151.5]},{food:"aubergine",box:[165.67,.53,214.27,71.13],type:[156.5,211.5]},{food:"donut",box:[217.47,.18,271.75,75.21],type:[214.75,271.25]}],tops:[[0,"seed",43.07,63.82,3.19],[0,"seed",22.24,39.68,3.19],[0,"seed",48.76,32.41,3.19],[0,"seed",19.61,23.91,3.19],[0,"seed",47.39,20.97,3.19],[2,"leaf",139.06,58.53,25.48]],sprinkles:[[264.73,70.07,-2.21,3.49,1.81,.949,.537,.286],[265.65,66.52,-1.55,2.33,1.34,.988,.871,.812],[259.5,70.23,-1.79,5.68,4.86,.961,.792,.804],[256.47,64.33,-2.61,5.52,2.99,.957,.6,.459],[267.64,63.32,2.36,2.71,1.68,.29,.382,.382],[258.74,60.29,3.02,4.54,2.39,.976,.729,.614],[262.78,64.03,2.37,3.91,1.48,.298,.429,.596],[251.18,49.03,2.43,2.43,2.11,.525,.504,.543],[255.91,50.74,-2.8,5.33,1.92,.941,.494,.349],[265.02,57.51,-1.85,4.96,1.99,.91,.58,.318],[259.38,55.48,-2.66,4.92,2.11,.569,.427,.341],[254.88,53.71,-2.51,2.53,2.18,.992,.788,.816],[257.84,43.9,-1.06,3.5,1.78,.976,.743,.576],[246.77,43.63,-1.97,2.17,1.31,.965,.643,.329],[260.44,50.19,-1.86,3.13,1.99,.973,.702,.402],[261.28,39.76,-1.71,1.87,1.03,.988,.686,.4],[265.26,51.29,-2.27,1.84,1.38,.992,.702,.38],[252.56,44.05,-.8,4.2,1.96,.478,.345,.306],[257.81,37.92,-1.79,3.9,2.74,.51,.443,.345],[265.8,38.28,2.42,2.72,1.66,.257,.402,.58],[241.99,44.64,-2.45,3.37,1.82,.953,.745,.765],[256.04,47.02,2.8,1.84,1.43,.992,.769,.761],[262.69,45.86,3.14,3.3,2.29,.365,.416,.224],[237.56,42.11,-1.11,2.18,1.38,.933,.529,.192],[266.15,48.11,-.96,2.54,1.92,.451,.467,.569],[236.24,46.12,-3.09,2.57,2.06,.333,.416,.602],[225.48,33.05,-1.69,2.05,1.51,.984,.671,.298],[265.31,41.76,-2.35,3.45,1.37,.957,.753,.549],[229.13,35.15,-1.75,2.59,1.34,.569,.384,.38],[231.71,42.13,-1.13,2.89,1,.992,.769,.486],[259.23,32.54,-2.2,5.26,2.35,.961,.725,.557],[262.42,27.91,-.84,3.99,1.58,.241,.408,.414],[226.12,39.29,-2.09,10.71,3.17,.776,.651,.671],[231.17,25.11,-2.8,2.18,1.4,.957,.773,.814],[229.11,28.45,3.03,5.14,2.06,.529,.427,.392],[231.61,36.18,-.95,3.77,1.91,.459,.451,.537],[265.27,32.91,-.96,4,1.6,.925,.737,.69],[263.39,21.23,2.64,2.08,1.65,.969,.776,.675],[258.17,27.1,-2.03,4.05,1.22,.984,.696,.61],[266.6,22.47,-2.8,2.12,1.35,.482,.314,.341],[222.77,32.08,-1.25,3.11,1.62,.69,.616,.635],[224.08,27.61,-2.4,3.1,1.67,.451,.5,.339],[225.4,19.41,3.03,3.07,2,.539,.51,.431],[260.03,16.47,-1.38,3.23,2,.412,.375,.259],[237.7,16.17,-3.06,8.95,2.35,.898,.604,.451],[258.66,23.92,-.83,3.2,1.29,.988,.812,.757],[230.88,20.58,2.76,3.97,1.88,.29,.42,.302],[257.07,19.85,-2.76,1.81,1.16,.984,.6,.306],[244.44,12.85,-2.42,2.41,1.39,.98,.833,.843],[264.81,16.6,-3.05,1.99,1.43,.961,.61,.314],[225.17,22.87,-2.15,2.6,1.69,.996,.671,.298],[266.23,25.48,-2.26,1.99,.99,.969,.667,.408],[256.34,23.19,-1.24,1.59,1.25,.988,.78,.816],[232.11,11.89,-1.95,3.37,2.02,.267,.433,.406],[238.98,9.35,-2.28,4.19,1.64,.282,.376,.22],[247.88,9.15,-1.36,3.74,2.7,.62,.533,.541],[264.4,12.27,2.41,3.43,1.71,.953,.769,.62],[234.9,19.33,-2.92,1.93,1.16,.976,.765,.606],[263.31,8.4,2.36,2.81,2.22,.863,.392,.137],[237.01,12.91,-1.73,1.89,1.37,.98,.694,.345],[228.54,15.82,-2,4.09,1.89,.965,.8,.757],[244.33,7.87,-2.58,4.12,1.97,.951,.729,.684],[258.76,9.92,2.41,2.13,1.09,.98,.722,.639],[258.79,7.31,-1.05,2.74,2.02,.951,.61,.275],[250.64,16.65,-2.67,10.45,3.72,.973,.78,.792],[255.17,13.82,3.01,2.62,1.66,.988,.68,.306],[241.81,12.16,-1.4,2.13,1.51,.976,.569,.255],[234.85,8.6,-1.19,1.91,1.2,.98,.667,.298],[252.86,10.69,2.36,3.68,2.04,.363,.435,.675]]}}};var _o=10,bo=150,hu=760,el=.12,uu=.4,Bs=.36,yo=150,tl=2.3,D0={pizza:{flesh:[.98,.88,.62],skin:[.74,.2,.08],bits:[6,7,6,4,5]},melon:{flesh:[1,.52,.46],skin:[.88,.1,.12],bits:[12,13,12,17]},apple:{flesh:[1,.965,.84],skin:[.6,.06,.06],bits:[8,8,17]},apple2:{flesh:[1,.985,.87],skin:[.42,.62,.06],bits:[9,9,18]},aubergine:{flesh:[.955,.945,.8],skin:[.2,.06,.24],bits:[16,15,16]},banana:{flesh:[1,.955,.8],skin:[.94,.76,.16],bits:[14,19,14]},corn:{flesh:[.985,.94,.72],skin:[.9,.66,.08],bits:[10,10,10]},donut:{flesh:[.955,.77,.46],skin:[.96,.46,.63],bits:[11,20,11,21,23]}},gu=`uniform vec4 uBite[${_o}];
// distance to the nearest bite (positive: still there), with the marks of teeth in its rim; n points into the bite
float bites(vec2 p,out vec2 n){ float b=1e3; n=vec2(0.,1.); for(int i=0;i<${_o};i++){ vec4 c=uBite[i]; if(c.z<=.01) continue; vec2 d=p-c.xy; float l=length(d), a=atan(d.y,d.x), e=l-c.z*(.90+.13*abs(sin(a*4.5+c.w))); if(e<b){ b=e; n=-d/max(l,1e-3); } } return b; }
`,vu=`uniform vec4 uM,uS,uF; uniform vec2 uH;
// the letter as a soft thing: uM moved by x,y, turned, bent; uS wide, high, how far its loose end is lifted, middle; uF the hinge of that end and its length; uH height, where it turns
vec2 place(vec2 p){
  if(uS.z!=0.){ float w=clamp((p.x-uF.x)/uF.z,0.,1.); if(p.y>uF.w&&w>0.){ float a=uS.z*w*(2.-w)*smoothstep(0.,8.,p.y-uF.w), s=sin(a), c=cos(a); vec2 d=p-uF.xy; p=uF.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c); } }
  vec2 d=vec2(p.x-uS.w,p.y); float h=clamp(p.y/uH.x,-.1,1.2);
  d.x*=uS.x+(1.-uS.y)*.45*(1.-h)*step(uS.y,1.); d.y*=uS.y; d.x+=uM.w*h*h*uH.x;
  float s=sin(uM.z), c=cos(uM.z); d.y-=uH.y; d=vec2(d.x*c-d.y*s,d.x*s+d.y*c); d.y+=uH.y; return vec2(uS.w,0.)+d+uM.xy; }
`,R0=`varying vec2 vQ; ${vu} void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(place(position.xy),0.,1.); }`,F0=jt+gu+`varying vec2 vQ; uniform sampler2D tB; uniform vec4 uR; uniform vec3 uFlesh,uSkin; uniform float uPx,uOp,uShine,uIn;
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
}`,du=`varying vec2 vQ; uniform vec4 uC,uK; ${vu} void main(){ vQ=position.xy; vec2 d=(position.xy-uK.xy)*uK.zw; float s=sin(uC.z), c=cos(uC.z); vec2 p=uK.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c)+uC.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(place(p),0.,1.); }`,fu=gu+`varying vec2 vQ; uniform sampler2D tT,tI; uniform vec4 uR; uniform float uPx,uOp,uA,uCount,uDark;
void main(){ vec2 u=(vQ-uR.xy)/uR.zw; vec4 t=texture2D(tT,u,-.6);
#ifdef SPRINKLE
  t*=step(.5/255.,texture2D(tI,u).r)*step(texture2D(tI,u).r*255.,uCount+.5);
#endif
  vec2 n; float e=bites(vQ,n)-2.6; t.rgb*=uDark; gl_FragColor=t*(uA*uOp*smoothstep(-uPx*.6,uPx*.6,e)); }`,I0=fi+`varying vec2 vQ; uniform vec4 uL[5]; uniform float uPx,uOp; void main(){ float a=0.; for(int i=0;i<5;i++){ vec4 l=uL[i]; if(vQ.x>=l.x&&vQ.x<l.y&&l.z>.03) a=smoothstep(-uPx*.55,uPx*.55,sdAt(vec2(vQ.x,vQ.y/l.z))); } gl_FragColor=vec4(vec3(${Vn.toFixed(4)}),1.)*a*uOp; }`,P0="varying vec2 vQ; uniform vec4 uL[5]; uniform float uOp; void main(){ float a=0.; for(int i=0;i<5;i++){ vec4 l=uL[i]; if(l.z<=0.) continue; float x=max(abs(vQ.x-l.x)-l.y*.86,0.)/(l.y*.16+3.*l.w), y=(vQ.y+.9)/(2.3*l.w); a+=l.z*exp(-x*x-y*y); } a=min(a,.6); gl_FragColor=vec4(0.,0.,0.,a*uOp); }",pu="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",L0="attribute vec4 aP,aK; attribute vec4 aC; varying vec2 vU; varying vec4 vK,vC; void main(){ vU=position.xy; vK=aK; vC=aC; float s=sin(aP.z), c=cos(aP.z); vec2 d=position.xy*aP.w*vec2(aK.y,1.); gl_Position=projectionMatrix*modelViewMatrix*vec4(aP.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c),0.,1.); }",U0=`varying vec2 vU; varying vec4 vK,vC; uniform sampler2D tP; uniform float uOp;
void main(){ if(vK.w>.5){ vec2 q=vU; float r=vC.a, d=length(vec2(max(abs(q.x)-(1.-r),0.),q.y))-r, w=fwidth(d); float a=smoothstep(w*.6,-w*.6,d)*vK.z; vec3 c=vC.rgb*(.86+.30*q.y/r)+.35*smoothstep(.45*r,.1*r,abs(q.y-.38*r)); gl_FragColor=vec4(clamp(c,0.,1.)*a,a)*uOp; return; }
  float n=floor(vK.x+.5); vec2 cell=vec2(mod(n,6.),floor(n/6.)); vec2 u=vec2((cell.x+vU.x*.5+.5)/6.,1.-(cell.y+.5-vU.y*.5)/4.); gl_FragColor=texture2D(tP,u,-.7)*vK.z*uOp; }`;function mu(i,e,t,n,s){let r=[],a=[];for(let c=0;c<=s;c++)for(let l=0;l<=s;l++)r.push(i+(t-i)*l/s,e+(n-e)*c/s,0);for(let c=0;c<s;c++)for(let l=0;l<s;l++){let f=c*(s+1)+l;a.push(f,f+1,f+s+2,f,f+s+2,f+s+1)}let o=new Kt;return o.setAttribute("position",new _t(new Float32Array(r),3)),o.setIndex(a),o}function N0(i,e,t,n,s){let r=n.split("_")[0],a=lu[s][r],o=i.tex,c=e.head.ink,l="@fo"+s+"_"+r,f=new ct(...a.R),u=Z=>({value:Z}),h=u(1),p=u(1),A=u(-1e3),m=o[l+".i"];m.minFilter!==Nt&&(m.minFilter=m.magFilter=Nt,m.generateMipmaps=!1,m.needsUpdate=!0);let v=7,d=(Z=1,de)=>{v=v*16807%2147483647;let ce=v/2147483647;return de===void 0?ce*Z:Z+(de-Z)*ce},b=Z=>Z[Math.floor(d(Z.length))],B=Math.ceil(f.z),S=Math.ceil(f.w),D=(()=>{try{let Z=document.createElement("canvas");Z.width=B,Z.height=S;let de=Z.getContext("2d",{willReadFrequently:!0});return de.drawImage(o[l+".b"].image,0,0,B,S),de.getImageData(0,0,B,S).data}catch{return null}})(),M=(Z,de)=>{let ce=Math.floor(Z-f.x),Qe=Math.floor(f.y+f.w-de);return ce>=0&&Qe>=0&&ce<B&&Qe<S&&(!D||D[(Qe*B+ce)*4+3]>120)},g=u(Array.from({length:_o},()=>new ct(0,0,0,0))),E=[],L={tB:u(o[l+".b"]),tT:u(o[l+".t"]),tI:u(m),uR:u(f),uBite:g,uPx:h,uOp:p,uShine:A},C=u(a.letters.map((Z,de,ce)=>new ct(de?(ce[de-1].type[1]+Z.type[0])/2:Z.type[0]-4,de<ce.length-1?(Z.type[1]+ce[de+1].type[0])/2:Z.type[1]+4,1,0))),k=u(a.letters.map(()=>new ct(0,1,0,1))),W=(Z,de)=>(Z.renderOrder=de,E.push(Z),Z);W(It(bn(c[0]-16,-10,c[2]+16,8),ei({uL:k,uOp:p},P0,pu)),0),e.sdf&&W(It(bn(c[0]-4,c[1]-3,c[2]+4,c[3]+3),ei({tSdf:u(e.sdf),uSdf:u(Ki(e)),uL:C,uPx:h,uOp:p},I0,pu)),1);let G=a.letters.map((Z,de)=>{let[ce,Qe,Ge,$e]=Z.box,Oe=D0[Z.food==="apple"&&s===2?"apple2":Z.food],te=Z.food==="apple",Q={i:de,food:Z.food,x0:ce,y0:Qe,x1:Ge,y1:$e,w:Ge-ce,h:$e,cx:(ce+Ge)/2,bits:Oe.bits,t0:el+uu*de,tx:0,ty:0,vy:0,rot:0,turn:[-.42,.34,-.3,.38,-.34][de],sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,tops:[],eat:[]};Q.u={uM:u(new ct),uS:u(new ct(1,1,0,Q.cx)),uF:u(new ct(ce+Q.w*.52,$e*.8,Q.w*.5,$e*.5)),uH:u(new st($e,$e*.5))},Q.uIn=u(1);let xe={...L,...Q.u,uIn:Q.uIn,uFlesh:u(new oe(...Oe.flesh)),uSkin:u(new oe(...Oe.skin))};if(te){let Y=Z.body;Q.uWhole=u(0),Q.uEat=u(Array.from({length:6},()=>new ct(0,0,0,0))),Object.assign(xe,{tA:u(o["@fo.a"]),uWhole:Q.uWhole,uEat:Q.uEat,uAr:u(new ct(ce-.5,-.6,Q.w+1,Y+1.2)),uAu:u(new ct((5+(s===2?320:0))/640,4/330,310/640,322/330))}),Q.plan=[[.98,.6,.3,.3],[.06,.66,.27,.56],[.46,.33,.25,.82],[1,.17,.3,1.08],[.4,.4,1.3,1.36]].map(T=>({x:ce+Q.w*T[0],y:Y*T[1],r:Q.w*T[2],t:T[3]})),Q.body=Y}let P=ei(xe,F0,R0);return te&&(P.defines={WHOLE:1}),Q.mesh=W(It(mu(ce-2,Qe-1.5,Ge+2,$e+1.5,10),P),10+de*10),Q});a.tops.forEach(([Z,de,ce,Qe,Ge],$e)=>{let Oe=G[Z],te={kind:de,x:ce,y:Qe,r:Ge,ox:0,oy:0,rot:0,sx:1,sy:1,a:1,t0:Oe.t0+Bs+.1+Oe.tops.length*(de==="seed"?.07:.13),j:-1,up:14,vr:0,land:!1,u:{uC:u(new ct),uK:u(new ct(ce,Qe,1,1)),uA:u(1),uDark:u(1)}},Q=de==="leaf"?Ge+2:Ge+(de==="basil"?3:1);te.mesh=W(It(bn(ce-(de==="leaf"?3:Q),Qe-(de==="leaf"?5:Q),ce+Q,Qe+Q),ei({...L,...Oe.u,...te.u,uCount:u(0)},fu,du)),11+Z*10+Oe.tops.length),Oe.tops.push(te)});let U=G.find(Z=>Z.food==="donut"),K=a.sprinkles.length,ie=u(0);if(U){let Z={uC:u(new ct),uK:u(new ct(0,0,1,1)),uA:u(1),uDark:u(1)},de=ei({...L,...U.u,...Z,uCount:ie},fu,du);de.defines={SPRINKLE:1},W(It(mu(U.x0,U.y0,U.x1,U.y1,8),de),11+U.i*10)}let q=new pn;q.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),q.setIndex([0,1,2,0,2,3]);let ae=["aP","aK","aC"].map(Z=>{let de=new zt(new Float32Array(bo*4),4);return de.setUsage(di),q.setAttribute(Z,de),de});q.instanceCount=0,W(It(q,ei({tP:u(o["@fo.p"]),uOp:p},U0,L0)),90);let $=[],V=null,me=null,Ae=null,He=0,se=(Z,de)=>{Z.vs-=de,Z.still=!1},pe=(Z,de,ce,Qe,Ge={})=>{for(let $e=0;$e<Qe&&$.length<bo;$e++){let Oe=Ge.dir===void 0?d(-1,1)*1.25:Ge.dir+d(-.7,.7),te=d(90,230)*(Ge.v||1);$.push({x:de+d(-3,3),y:ce+d(-2,3),vx:Math.sin(Oe)*te,vy:Math.cos(Oe)*te*(Ge.up||1),rot:d(6.28),vr:d(-11,11),s:d(2.6,4.7)*(Ge.s||1),n:Ge.n===void 0?b(Z.bits):Ge.n,t:0,life:d(.75,1.25)*(Ge.life||1),f:1})}},we=Z=>{for(let de=0;de<30;de++){let ce=d(Z.x0+6,Z.x1-6),Qe=d(Z.h*.35,Z.h*.86);if(M(ce,Qe)){$.length<bo&&$.push({x:ce,y:Qe,vx:d(-85,85),vy:d(200,330),rot:d(6.28),vr:d(-9,9),s:d(6.6,8.8),n:Math.floor(d(4)),t:0,life:1.55,f:1,grow:.09}),se(Z,.9);return}}},Le=(Z,de,ce,Qe,Ge)=>{let $e=V.bite.find(Oe=>Oe.r<=0)||V.bite.reduce((Oe,te)=>te.t>Oe.t?te:Oe);Object.assign($e,{x:de,y:ce,r:Qe,t:0,l:Z,w:d(6.28)}),se(Z,2.6),Z.vb+=(Ge||0)*.9,pe(Z,de,ce,5,{v:.9}),Z.tops.forEach(Oe=>{Oe.kind==="leaf"&&(Oe.vr+=d(-5,5))})},_e=(Z,de,ce,Qe)=>{let Ge=null,$e=30,Oe=(te,Q)=>te>=Z.x0&&te<=Z.x1&&M(te,Q);for(let te=0;te<24;te++){let Q=Math.cos(te/24*6.2832),xe=Math.sin(te/24*6.2832);for(let P=1.5;P<$e;P+=1.5)if(!Oe(de+Q*P,ce+xe*P)){let Y=P+([5,9,13,17,21].some(T=>Oe(de+Q*(P+T),ce+xe*(P+T)))?12:0);Y<$e&&($e=Y,Ge=[de+Q*(P-Qe*.34),ce+xe*(P-Qe*.34)]);break}}return Ge||[de,ce]},Ne=()=>({next:.8,last:-1,bite:Array.from({length:_o},()=>({x:0,y:0,r:0,t:0,w:0,l:null})),bx:-1e3,by:-1e3,wait:0,shine:0,glint:!1,rain:0,on:!1,hop:-1});V=Ne();let ut=el+uu*(G.length-1)+Bs+1.75;function je(Z){if(Z.food!=="apple"&&Z.food!=="corn"&&d()<.3)for(let de=0;de<40;de++){let ce=d()<.5,Qe=d(Z.h*.25,Z.h*.9),Ge=ce?Z.x1:Z.x0,$e=0;for(;!M(Ge,Qe)&&$e++<Z.w;)Ge+=ce?-1:1;if($e<Z.w*.5){Le(Z,Ge+(ce?2.5:-2.5),Qe,8.5,ce?-1:1);return}}if(Z.food==="pizza"||Z.food==="melon"){let de=b(Z.tops);de.j<0&&(de.j=0,de.up=Z.food==="melon"?22:17,se(Z,.8)),Z.food==="pizza"&&d()<.6&&pe(Z,de.x,de.y,2,{n:b([6,5]),v:.6,up:1.3,dir:0})}else Z.food==="apple"?(Z.tops.forEach(de=>{de.vr+=d()<.5?9:-8}),se(Z,1.1),pe(Z,Z.x1-3,Z.body*.55,2,{n:Z.bits[2],v:.5,s:.8})):Z.food==="banana"?(Z.vf+=7,Z.vb-=.5,Z.still=!1):Z.food==="corn"?(V.pops=3+Math.floor(d(3)),V.popT=0,V.popL=Z):Z.food==="donut"?(V.rain=9,V.rainT=0,se(Z,.5)):(Z.vb+=d()<.5?2.1:-2.1,se(Z,1.4));Z.still=!1}return{build:ut,cool:1,lead:.4,mode:"deflate",tail:0,pivot:E,flat:[],first:.4,reset(){v=7,V=Ne(),$=[],me=Ae=null,G.forEach(Z=>{Object.assign(Z,{tx:0,ty:0,vy:0,rot:0,sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,landed:0}),Z.eat=[],Z.tops.forEach(de=>Object.assign(de,{j:-1,land:!1,rot:0,vr:0,ox:0,oy:0,sx:1,sy:1,a:1}))}),g.value.forEach(Z=>Z.set(0,0,0,0))},busy(){return!0},settle(){G.forEach(Z=>{Z.down=Z.still=!0,Z.uIn.value=1,Z.mesh.visible=!0,C.value[Z.i].z=0,Z.uWhole&&(Z.uWhole.value=0,Z.uEat.value.forEach(de=>de.set(0,0,0,0))),Z.tops.forEach(de=>{de.land=de.mesh.visible=!0,de.w=9,de.u.uA.value=1})}),ie.value=U?K:0,V.rain1=K,V.glint=!0,V.gap=2.6,V.next=2.2},hello(){V.hop=0,V.next=2.4},reach(){return[c[0]-30,-24,c[2]+30,yo+12]},dirty(){if(!He)return[];let Z=[me,Ae].filter(Boolean);return Z.length?[[Math.min(...Z.map(de=>de[0])),Math.min(...Z.map(de=>de[1])),Math.max(...Z.map(de=>de[2])),Math.max(...Z.map(de=>de[3]))]]:[]},update(Z,de){let ce=!!Z.still,Qe=ce?1e3:Z.t,Ge=Z.ptr;h.value=1/Math.max(.05,i.pr*Z.s),p.value=Z.exiting?1-Z.ink:1;let $e=null,Oe=(y,z,R,ne)=>{$e=$e?[Math.min($e[0],y),Math.min($e[1],z),Math.max($e[2],R),Math.max($e[3],ne)]:[y,z,R,ne]},te=Math.min(de,.034),Q=Math.max(1,Math.ceil(te/.009)),xe=te/Q;if(V.hop>=0){let y=V.hop;V.hop+=de,G.forEach(R=>{let ne=R.i*.13;y>ne||V.hop<=ne||!R.down||(R.vy=215,R.sq=.82,R.vs=3,R.still=!1,R.vb=R.turn*5,R.tops.forEach(le=>{le.kind==="leaf"&&(le.vr+=7)}),R.food==="corn"&&(V.pops=5,V.popT=0,V.popL=R),R.food==="donut"&&(V.rain=12,V.rainT=0),(R.food==="pizza"||R.food==="melon")&&R.tops.slice(0,2).forEach((le,w)=>{le.kind!=="seed"&&(le.j=0,le.up=20+w*6)}))});let z=G.find(R=>R.food==="apple");if(z&&y<=1.05&&V.hop>1.05){let R=_e(z,z.x1-6,z.body*.8,9);Le(z,R[0],R[1],9,-1)}V.hop>1.4&&(V.hop=-1)}for(let y of G){let z=(Qe-y.t0)/Bs;if(!ce&&z<1){y.mesh.visible=z>0,C.value[y.i].z=1-.93*tn(.93,1,z);let R=Math.max(0,z);y.uIn.value=Dt(R*5),y.ty=yo*(1-R*R),y.rot=y.turn*(1-R),y.sq=1.07,y.flop=y.food==="banana"?1.25:0,y.tops.forEach(ne=>{ne.mesh.visible=ne.kind==="leaf"&&z>0,ne.u.uA.value=y.uIn.value}),z>0&&Oe(y.x0-12,y.ty-8,y.x1+12,y.ty+y.h+14),z>.85&&Oe(y.x0-14,-8,y.x1+14,y.h+6),k.value[y.i].set(y.cx,y.w/2,z>0?.3*R*R:0,1+1.6*(1-R)),y.still=!1,y.uWhole&&(y.uWhole.value=1)}else{if(!y.down)if(y.down=!0,y.uIn.value=1,y.mesh.visible=!0,y.ty=0,y.rot=0,C.value[y.i].z=0,ce)y.sq=1,y.uWhole&&(y.uWhole.value=0),y.tops.forEach(R=>{R.land=!0,R.mesh.visible=!0});else{y.sq=.66,y.vs=-2.5,y.vb=y.turn*3.2,y.vf=y.food==="banana"?2:0,y.still=!1;let R=y.food==="corn"||y.food==="apple"?4:5;pe(y,y.x0+3,2,R,{dir:-1.05,v:.75}),pe(y,y.x1-3,2,R,{dir:1.05,v:.75});for(let ne of G)ne!==y&&ne.down&&(ne.vy+=118/(1+Math.abs(ne.i-y.i)*.8),ne.still=!1);y.food==="corn"&&(V.pops=7,V.popT=-.12,V.popL=y),y.food==="donut"&&(V.fill=i.T+.12)}if(!y.still){for(let R=0;R<Q;R++)(y.ty>0||y.vy>0)&&(y.vy-=hu*xe,y.ty+=y.vy*xe,y.ty<=0&&(y.vs-=Math.min(6,-y.vy*.032),y.ty=0,y.vy=0)),y.vs+=(-430*(y.sq-1)-15*y.vs)*xe,y.sq+=y.vs*xe,y.vb+=(-190*y.bend-(y.food==="aubergine"||y.food==="banana"?6:11)*y.vb)*xe,y.bend+=y.vb*xe,y.vf+=(-95*y.flop-6.5*y.vf)*xe,y.flop+=y.vf*xe;Oe(y.x0-13,y.ty-5,y.x1+13,y.ty+y.h*Math.max(1,y.sq)+6),y.ty===0&&Math.abs(y.sq-1)+Math.abs(y.vs)*.05+Math.abs(y.bend)*2+Math.abs(y.vb)*.1+Math.abs(y.flop)+Math.abs(y.vf)*.1<.004&&(y.sq=1,y.vs=y.bend=y.vb=y.flop=y.vf=0,y.still=!0)}k.value[y.i].set(y.cx,y.w/2*(1+(1-y.sq)*.5),.34*Math.max(0,1-y.ty/70),1+y.ty/40),y.plan&&y.uWhole.value>.5&&y.plan.forEach((R,ne)=>{let le=Qe-y.t0-Bs-R.t,w=le<=0?0:R.r*Math.min(1,le/(ne===4?.22:.05));y.uEat.value[ne].set(R.x,R.y,w,1.7*ne+.6),le>0&&!y.eat[ne]&&(y.eat[ne]=1,ne<4&&(se(y,3.4),y.vb+=(R.x>y.cx?-1:1)*.9,pe(y,R.x,R.y,6,{dir:R.x>y.cx?.9:-.9}),y.tops.forEach(x=>{x.vr+=ne%2?6:-6}))),ne===4&&le>.24&&(y.uWhole.value=0),Oe(y.x0-4,0,y.x1+4,y.h+6)})}y.u.uM.value.set(y.tx,y.ty,y.rot,y.bend),y.u.uS.value.set(1+(1-y.sq)*.62,y.sq,y.flop,y.cx);for(let R of y.tops)if(y.down){if(R.kind==="leaf")R.vr+=(-70*R.rot-5*R.vr)*te,R.rot+=R.vr*te,Math.abs(R.rot)+Math.abs(R.vr)>.01?Oe(R.x-8,R.y-10,R.x+R.r+8,R.y+R.r+8):R.rot=R.vr=0;else{let ne=(Qe-R.t0)/.22;if(R.mesh.visible=ne>0||ce,ne<1&&!ce){let le=Math.max(0,ne),w=y.food==="melon";R.oy=(w?34:62)*(1-le*le),R.ox=w?80*(1-le):0,R.sx=R.sy=w?1:1.75-.75*le,R.rot=(1-le)*(w?5:1.6),R.a=Dt(le*4),ne>0&&Oe(R.x-R.r*1.8-(w?0:2),R.y-R.r*1.8,R.x+R.ox+R.r*1.8+12,R.y+R.oy+R.r*1.8)}else{R.land||(R.land=!0,se(y,1.5),!ce&&R.kind!=="seed"&&pe(y,R.x,R.y,2,{n:R.kind==="basil"?5:6,v:.55,s:.75,up:1.2}),R.w=0),R.ox=R.oy=R.rot=0,R.a=1,R.w=(R.w||0)+de;let le=R.w<.5?Math.exp(-R.w*9)*Math.cos(R.w*26)*.28:0;if(R.sx=1+le,R.sy=1-le*.8,R.j>=0){R.j+=de/.56;let w=Math.min(1,R.j);R.oy=4*R.up*w*(1-w),R.sy=Math.cos(w*Math.PI*2),R.sx=1+.12*Math.sin(w*Math.PI),R.kind==="basil"&&(R.rot=Math.sin(w*Math.PI*2)*.6),R.j>=1&&(R.j=-1,R.w=0,se(y,1.3)),Oe(R.x-R.r-5,R.y-R.r-5,R.x+R.r+5,R.y+R.r+R.up+6)}else R.w<.52&&Oe(R.x-R.r-4,R.y-R.r-4,R.x+R.r+4,R.y+R.r+4)}}R.u.uC.value.set(R.ox,R.oy,R.rot,0),R.u.uK.value.z=R.sx,R.u.uK.value.w=R.sy,R.u.uA.value=R.a,R.u.uDark.value=R.sy<0?.72:1}}if(U){if(ce)ie.value=K;else if(!U.down)ie.value=0;else if(ie.value<K){let y=V.rain1||0,z=Qe-U.t0-Bs-.1,R=Math.min(K,Math.floor(Math.max(0,z)/.85*K));for(let ne=y;ne<R&&$.length<bo;ne++){let le=a.sprinkles[ne];$.push({x:le[0]+d(-5,5),y:le[1]+74,tx:le[0],ty:le[1],rot:le[2]+d(-4,4),tr:le[2],s:Math.max(2,le[3]/2),a:Math.max(.24,Math.min(.5,le[4]/le[3])),c:[le[5],le[6],le[7]],n:-1,t:0,life:9,idx:ne,f:1})}V.rain1=R,Oe(U.x0-4,-2,U.x1+4,U.h+84)}if(V.rain>0&&(V.rainT-=de)<0){V.rainT=.05,V.rain--;let y=b(a.sprinkles);$.push({x:d(U.x0+6,U.x1-6),y:U.h+d(26,44),vx:d(-14,14),vy:-60,rot:d(6.28),vr:d(-9,9),s:2.5,a:.36,c:[y[5],y[6],y[7]],n:-1,t:0,life:1.5,f:1,hit:U})}}else ie.value=0;V.pops>0&&(V.popT+=de)>.085&&(V.popT=0,V.pops--,we(V.popL));let P=Ge.on&&!ce&&!Z.exiting&&Qe>el+Bs?G.find(y=>y.down&&!(y.uWhole&&y.uWhole.value>.5)&&Ge.x>y.x0-2&&Ge.x<y.x1+2&&M(Ge.x,Ge.y)):null;if(V.wait-=de,P&&V.wait<=0&&(Math.hypot(Ge.x-V.bx,Ge.y-V.by)>11||!V.on)){let y=d(9.6,11.6),z=_e(P,Ge.x,Ge.y,y);Le(P,z[0],z[1],y,Ge.vx>20?1:Ge.vx<-20?-1:0),V.bx=Ge.x,V.by=Ge.y,V.wait=.11,V.on=!0}if(Ge.on||(V.on=!1,V.bx=-1e3),V.bite.forEach((y,z)=>{if(y.r<=0)return;y.t+=de;let R=y.r;if(y.t<.06?R*=.5+.5*y.t/.06:y.t<.16&&(R*=1+.07*Math.sin((y.t-.06)/.1*Math.PI)),y.t>tl){let ne=(y.t-tl)/.34;R*=Math.max(0,1-ne*ne*(3-2*ne)),ne>=1&&(y.r=0,R=0,se(y.l,1.1))}g.value[z].set(y.x,y.y,R,y.w),(y.t<.18||y.t>tl)&&Oe(y.x-y.r-7,y.y-y.r-7,y.x+y.r+7,y.y+y.r+7)}),!ce&&Qe>ut-.35){if(V.glint||(V.glint=!0,V.shine=.001,V.gap=7),V.shine>0?(V.shine+=de/.95,A.value=go(c[0]-30,c[2]+60,V.shine),Oe(c[0]-4,0,c[2]+6,c[3]+12),V.shine>=1&&(V.shine=0,A.value=-1e3)):(V.gap-=de)<0&&(V.gap=d(7,11),V.shine=.001),Qe>ut&&(V.next-=de)<0&&!P&&i.T-i.mt>-1){let y;do y=Math.floor(d(G.length));while(y===V.last);V.last=y,V.next=d(1.25,2.3),je(G[y])}}else ce&&(A.value=-1e3);let Y=0,[T,F,O]=ae;$=$.filter(y=>{y.t+=de;let z=1,R=y.s;if(y.tx!==void 0){let w=Math.min(1,y.t/.27);if(y.y=y.ty+74*(1-w*w),y.x+=(y.tx-y.x)*w*w,y.r=y.tr+(y.rot-y.tr)*(1-w),z=Dt(w*5),w>=1)return ie.value=Math.max(ie.value,y.idx+1),y.idx%5===0&&se(U,.35),!1}else if(y.vy-=hu*de,y.x<c[0]-5&&y.vx<0&&(y.vx*=-.4),y.x+=y.vx*de,y.y+=y.vy*de,y.rot+=y.vr*de,y.grow&&(R*=Math.min(1,y.t/y.grow)),y.hit&&y.vy<0&&y.y<y.hit.h-4&&M(y.x,y.y)&&(y.vy=d(70,130),y.vx=d(-70,70),y.hit=null,se(U,.25)),y.y<R*.6&&y.vy<0&&(y.y=R*.6,y.vy*=-.34,y.vx*=.55,y.vr*=.5,Math.abs(y.vy)<26&&(y.vy=0)),z=1-tn(y.life-.3,y.life,y.t),y.t>y.life)return!1;let ne=R*1.5+2;Oe(y.x-ne,y.y-ne,y.x+ne,y.y+ne);let le=Y*4;return T.array[le]=y.x,T.array[le+1]=y.y,T.array[le+2]=y.tx!==void 0?y.r:y.rot,T.array[le+3]=R,F.array[le]=Math.max(0,y.n),F.array[le+1]=1,F.array[le+2]=z,F.array[le+3]=y.n<0?1:0,y.c&&(O.array[le]=y.c[0],O.array[le+1]=y.c[1],O.array[le+2]=y.c[2],O.array[le+3]=y.a),Y++,!0}),q.instanceCount=Y,Y&&ae.forEach(y=>{y.needsUpdate=!0}),Ae=me,me=$e,$e&&$e[3]>yo+10&&($e[3]=yo+10),He=$e||Ae||ce&&!V.once?1:0,ce&&(V.once=1,me=[c[0]-14,-8,c[2]+14,c[3]+14]),Qe<.1&&(me=[c[0]-14,-24,c[2]+14,c[3]+14],He=1)},dispose(){q.dispose()}}}var xu=i=>({kind:"food"+i,flat:!0,tex:e=>{let t=e.split("_")[0];return["@fo.a","@fo.p",...["b","t","i"].map(n=>"@fo"+i+"_"+t+"."+n)]},make:(e,t,n,s)=>N0(e,t,n,s,i)}),Au=xu(1),a_=xu(2);var bu=16762394,nl=9.8,yu=4.3,O0=1.5,k0=2.4,G0=20,H0=1.25,_u=.6,wu=30,il=1.5,Pi=6144,Eu=40,z0=.1,V0=.56,W0=3;function q0(i,e){let t=i.geo.userData,n=Math.round(e*2);if(t.loops||(t.loops={}),t.loops[n])return t.loops[n];e=n/2;let s=O0+e,r=s+e+1.5+G0,a=i.sdf.image,o=a.width,c=a.height,l=i.head.sdf,f=Math.ceil(r)+8,u=o+2*f,h=c+2*f,p=document.createElement("canvas");p.width=o,p.height=c;let A=p.getContext("2d",{willReadFrequently:!0});A.drawImage(a,0,0);let m=A.getImageData(0,0,o,c).data,v=new Uint8Array(u*h);for(let F=0;F<c;F++)for(let O=0;O<o;O++){let y=(F*o+O)*4;(m[y]*256+m[y+1])/65535*24-8>0&&(v[(F+f)*u+O+f]=1)}let d=F=>{let O=new Float32Array(u*h),y=1e6,z=1,R=1.4142;for(let ne=0;ne<u*h;ne++)O[ne]=F[ne]?0:y;for(let ne=0;ne<h;ne++)for(let le=0;le<u;le++){let w=ne*u+le,x=O[w];x&&(le&&(x=Math.min(x,O[w-1]+z)),ne&&(x=Math.min(x,O[w-u]+z),le&&(x=Math.min(x,O[w-u-1]+R)),le<u-1&&(x=Math.min(x,O[w-u+1]+R))),O[w]=x)}for(let ne=h-1;ne>=0;ne--)for(let le=u-1;le>=0;le--){let w=ne*u+le,x=O[w];x&&(le<u-1&&(x=Math.min(x,O[w+1]+z)),ne<h-1&&(x=Math.min(x,O[w+u]+z),le<u-1&&(x=Math.min(x,O[w+u+1]+R)),le&&(x=Math.min(x,O[w+u-1]+R))),O[w]=x)}return O},b=d(v),B=new Uint8Array(u*h);for(let F=0;F<u*h;F++)B[F]=b[F]>r?1:0;let S=d(B),D=new Uint8Array(u*h);for(let F=0;F<u*h;F++)D[F]=S[F]>=r-s?1:0;let M=new Uint8Array(u*h),g=[0];for(M[0]=1;g.length;){let F=g.pop(),O=F%u,y=(F-O)/u;O&&!M[F-1]&&!D[F-1]&&(M[F-1]=1,g.push(F-1)),O<u-1&&!M[F+1]&&!D[F+1]&&(M[F+1]=1,g.push(F+1)),y&&!M[F-u]&&!D[F-u]&&(M[F-u]=1,g.push(F-u)),y<h-1&&!M[F+u]&&!D[F+u]&&(M[F+u]=1,g.push(F+u))}let E=(F,O)=>F>=0&&O>=0&&F<u&&O<h&&!M[O*u+F],L=new Int32Array(u*h),C=0,k=0,W=0;for(let F=0;F<u*h;F++)if(!M[F]&&!L[F]){W++;let O=0,y=[F];for(L[F]=W;y.length;){let z=y.pop(),R=z%u;O++;for(let ne of[-1,1,-u,u]){let le=z+ne;le<0||le>=u*h||ne===-1&&!R||ne===1&&R===u-1||!M[le]&&!L[le]&&(L[le]=W,y.push(le))}}O>k&&(k=O,C=W)}let G=(F,O)=>E(F,O)&&L[O*u+F]===C,U=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],K=-1,ie=-1;for(let F=0;F<u*h&&K<0;F++)L[F]===C&&(K=F%u,ie=(F-K)/u);let q=[],ae=K,$=ie,V=5,me=0;do{q.push([ae,$]);let F=!1;for(let O=0;O<8;O++){let y=(V+O)%8,z=ae+U[y][0],R=$+U[y][1];if(G(z,R)){ae=z,$=R,V=(y+(y%2?6:7))%8,F=!0;break}}if(!F)break}while((ae!==K||$!==ie)&&++me<4e4);let Ae=q.map(F=>[F[0]-f+l.x0,l.y0-(F[1]-f)]);for(let F=0;F<8;F++){let O=Ae.length,y=new Array(O);for(let z=0;z<O;z++){let R=0,ne=0;for(let le=-4;le<=4;le++){let w=Ae[(z+le+O)%O];R+=w[0],ne+=w[1]}y[z]=[R/9,ne/9]}Ae=y}let He=0,se=[0];for(let F=0;F<Ae.length;F++){let O=Ae[F],y=Ae[(F+1)%Ae.length];He+=Math.hypot(y[0]-O[0],y[1]-O[1]),se.push(He)}let pe=Math.max(40,Math.round(He/H0)),we=new Float32Array(pe),Le=new Float32Array(pe),_e=0;for(let F=0;F<pe;F++){let O=F/pe*He;for(;se[_e+1]<O;)_e++;let y=Ae[_e%Ae.length],z=Ae[(_e+1)%Ae.length],R=(O-se[_e])/Math.max(1e-6,se[_e+1]-se[_e]);we[F]=y[0]+(z[0]-y[0])*R,Le[F]=y[1]+(z[1]-y[1])*R}let Ne=new Float32Array(pe),ut=new Float32Array(pe),je=new Float32Array(pe),Z=He/pe;for(let F=0;F<pe;F++){let O=(F+pe-1)%pe,y=(F+1)%pe,z=we[y]-we[O],R=Le[y]-Le[O],ne=Math.hypot(z,R)||1;Ne[F]=z/ne,ut[F]=R/ne}for(let F=0;F<pe;F++){let O=(F+pe-3)%pe,y=(F+3)%pe;je[F]=(Ne[O]*ut[y]-ut[O]*Ne[y])/(6*Z)}let de=1e9,ce=1e9,Qe=-1e9,Ge=-1e9,$e=0;for(let F=0;F<pe;F++)we[F]<de&&(de=we[F],$e=F),we[F]>Qe&&(Qe=we[F]),Le[F]<ce&&(ce=Le[F]),Le[F]>Ge&&(Ge=Le[F]);let Oe=new Float32Array((pe+1)*2*3),te=new Float32Array((pe+1)*2*2),Q=new Float32Array((pe+1)*2*2),xe=[],P=0;for(let F=0;F<pe;F++){let O=(F+1)%pe;P+=we[F]*Le[O]-we[O]*Le[F]}let Y=P>0?-1:1;for(let F=0;F<=pe;F++)for(let O=0;O<2;O++){let y=($e+F)%pe,z=F*2+O;Oe[z*3]=we[y],Oe[z*3+1]=Le[y],Oe[z*3+2]=0,Q[z*2]=-ut[y],Q[z*2+1]=Ne[y],te[z*2]=F/pe,te[z*2+1]=O?1:-1}for(let F=0;F<pe;F++){let O=F*2,y=O+2;xe.push(O,y,O+1,O+1,y,y+1)}let T=new Kt;return T.setAttribute("position",new _t(Oe,3)),T.setAttribute("uv",new _t(te,2)),T.setAttribute("aN",new _t(Q,2)),T.setIndex(xe),t.loops[n]={hf:e,N:pe,X:we,Y:Le,TX:Ne,TY:ut,K:je,len:He,ds:Z,left:$e,O:Y,box:[de,ce,Qe,Ge],geo:T}}var Eo={transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Gn,blendSrc:gn,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn},Mu="varying vec2 vQ; varying vec2 vUv; void main(){ vQ=position.xy; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",K0="attribute vec2 aN; uniform float uHalf; varying vec2 vQ; varying vec2 vUv; void main(){ float v=uv.y*(uHalf+.8); vec2 p=position.xy+aN*v; vQ=p; vUv=vec2(uv.x,v); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.); }",Q0=jt+`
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
  float life=1.-clamp((uNow-vM.y)/${wu.toFixed(1)},0.,1.);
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
void main(){ float r=mix(.9,3.,sqrt(uPf.x))*uPf.y, d=length(vQ), a=exp(-d*d/(r*r))*pow(1.-uPf.x,1.25)*.6*uOp; gl_FragColor=vec4(vec3(.75,.755,.775)*a,a); }`;function Z0(i,e,t){let n=e.head.ink,s=It(e.geo,xo({color:bu,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.14},"chasebody",{u:{...t}})),r=()=>{let P=i.vars&&i.vars.body;s.material.color.set(typeof P=="string"&&/^#[0-9a-f]{6}$/i.test(P)?P:bu)},a=Ii(e,4.5,1.5,-2.4);a.renderOrder=-7;let o={uLaid:{value:0},uOp:{value:1},uLen:{value:1},uHalf:{value:1},uPer:{value:10}},c=It(new Kt,new Tt({uniforms:o,vertexShader:K0,fragmentShader:Q0,...Eo}),-9),l=new Float32Array(Pi*8),f=new Float32Array(Pi*16),u=new Uint16Array(Pi*6),h=new Float32Array(Pi).fill(-1e9);for(let P=0;P<Pi;P++)u.set([P*4,P*4+1,P*4+2,P*4,P*4+2,P*4+3],P*6);let p=new _t(l,2),A=new _t(f,4);p.setUsage(di),A.setUsage(di);let m=new Kt;m.setAttribute("position",p),m.setAttribute("aM",A),m.setIndex(new _t(u,1)),m.setDrawRange(0,0),m.boundingSphere=new bi(new oe((n[0]+n[2])/2,(n[1]+n[3])/2,0),1e4);let v={uNow:{value:0},uHalf:{value:1},uOp:{value:1}},d=It(m,new Tt({uniforms:v,vertexShader:X0,fragmentShader:Y0,...Eo}),-8),b=0,B=0,S=0,D=!1,M=()=>{b=0,h.fill(-1e9),m.setDrawRange(0,0)},g=()=>({x:0,y:0,lx:0,ly:0,rx:0,ry:0,ux:1,uy:0,st:0,d:0,on:!1}),E=P=>{let Y={uCar:{value:new ct},uOp:{value:0},uKind:{value:P},uInv:{value:1}};return{o:It(bn(-8,-8,8,8),new Tt({uniforms:Y,vertexShader:Mu,fragmentShader:j0,...Eo}),12+P),u:Y,kind:P,s:0,v:0,dir:1,slip:0,spin:0,spinS:1,z:0,lat:0,sq:0,x:0,y:0,px:0,py:0,head:0,on:!1,react:0,puffT:0,mk:0,burn:0,w:[g(),g()]}},L=E(0),C=E(1),k=[C,L],W=[];for(let P=0;P<Eu;P++){let Y={uPf:{value:new st(1,1)},uOp:{value:1}},T=It(bn(-5,-5,5,5),new Tt({uniforms:Y,vertexShader:Mu,fragmentShader:J0,...Eo}),11);T.visible=!1,W.push({o:T,u:Y,age:1,life:.6,x:0,y:0,cs:1,dead:2})}let G=0,U=null,K=1,ie=nl,q=yu,ae=50,$=0,V=[n[0]-80,n[1]-80,n[2]+80,n[3]+80],me=P=>{let Y=Math.max(16.5,Math.min(31,P*39));K=Math.max(1.5,Math.min(4.4,Y/(nl*P))),ie=nl*K,q=yu*K,ae=50*K;let T=Math.round((q/2+k0)*2)/2;if(!U||T!==U.hf){let y=U,z=$;if(U=q0(e,T),$=U.left*U.ds,c.geometry=U.geo,o.uLen.value=U.len,o.uHalf.value=U.hf,v.uHalf.value=U.hf,y){for(let R of k)R.s=$+(R.s-z)*U.len/y.len,R.w.forEach(ne=>{ne.on=!1});M(),W.forEach(R=>{R.age=1,R.dead=2,R.o.visible=!1}),de=!1}}o.uPer.value=.62*ie;let F=U.box,O=U.hf+q+8.2*K+1;V=[Math.min(F[0]-O,n[0]-10),Math.min(F[1]-O,n[1]-12),Math.max(F[2]+O,n[2]+12),Math.max(F[3]+O,n[3]+8)];for(let y of k)y.o.scale.setScalar(K),y.u.uInv.value=1/K},Ae=P=>{let Y=U.N,T=P/U.ds%Y;T<0&&(T+=Y);let F=Math.floor(T)%Y,O=(F+1)%Y,y=T-Math.floor(T),z=U.TX[F]+(U.TX[O]-U.TX[F])*y,R=U.TY[F]+(U.TY[O]-U.TY[F])*y,ne=Math.hypot(z,R)||1;return[U.X[F]+(U.X[O]-U.X[F])*y,U.Y[F]+(U.Y[O]-U.Y[F])*y,z/ne,R/ne,U.K[F]+(U.K[O]-U.K[F])*y]},He=(P,Y,T)=>{let F=U.N,O=Math.round(T/U.ds),y=Math.ceil((ie+10)/U.ds),z=1e9;for(let R=-y;R<=y;R+=2){let ne=((O+R)%F+F)%F,le=U.X[ne]-P,w=U.Y[ne]-Y,x=le*le+w*w;x<z&&(z=x)}return Math.sqrt(z)},se=P=>(P%U.len+U.len)%U.len,pe=(P,Y)=>{let T=Ae(P.s);return P.px=P.x,P.py=P.y,P.x=T[0]-T[3]*U.O*P.lat,P.y=T[1]+T[2]*U.O*P.lat,P.head=Math.atan2(T[3],T[2])+(P.dir<0?Math.PI:0)+P.slip+P.spin*P.spinS*Math.PI,P.o.position.set(P.x,P.y,.4),P.u.uCar.value.set(P.head,P.z,Y*3.1,1),T},we=(P,Y,T,F,O,y,z)=>{let R=b%Pi;if(b>=Pi&&h[R]>B-wu-il){P.on=!1,P.x=Y,P.y=T;return}let ne=.66*K,le=-O*ne,w=F*ne,x,J,ve,ge,Be=P.st,Ie=P.d;P.on&&F*P.ux+O*P.uy>-.2?(x=P.lx,J=P.ly,ve=P.rx,ge=P.ry):(x=P.x+le,J=P.y+w,ve=P.x-le,ge=P.y-w,P.on||(Be=0,Ie=z));let ue=Y+le,fe=T+w,Te=Y-le,Xe=T-w,N=R*8,he=R*16;l[N]=x,l[N+1]=J,l[N+2]=ve,l[N+3]=ge,l[N+4]=Te,l[N+5]=Xe,l[N+6]=ue,l[N+7]=fe,f.set([1,B,Be,Ie,-1,B,Be,Ie,-1,B,y,z,1,B,y,z],he),p.addUpdateRange(N,8),A.addUpdateRange(he,16),p.needsUpdate=A.needsUpdate=!0,h[R]=B,b++,m.setDrawRange(0,Math.min(b,Pi)*6),P.lx=ue,P.ly=fe,P.rx=Te,P.ry=Xe,P.x=Y,P.y=T,P.ux=F,P.uy=O,P.st=y,P.d=z,P.on=!0},Le=(P,Y)=>{let T=Math.cos(P.head),F=Math.sin(P.head),O=-2.9*K,y=(Y?-1.72:1.72)*K;return[P.x+T*O-F*y,P.y+F*O+T*y]},_e=P=>{let Y=P.on&&P.z<.5?P.mk:0,T=.12*ie;for(let F=0;F<2;F++){let O=P.w[F],y=Le(P,F);if(Y<.03&&!O.on){O.x=y[0],O.y=y[1],O.st=0;continue}let z=y[0]-O.x,R=y[1]-O.y,ne=Math.hypot(z,R);ne<T||(we(O,y[0],y[1],z/ne,R/ne,Y<.03?0:Y,He(y[0],y[1],P.s)),Y<.03&&(O.on=!1))}},Ne=P=>{let Y=W[G++%Eu],T=Le(P,G&1);Y.x=T[0]+(Math.random()-.5)*1.4*K,Y.y=T[1]+(Math.random()-.5)*1.4*K,Y.age=0,Y.life=.55+Math.random()*.45,Y.dead=0,Y.o.position.set(Y.x,Y.y,.3),Y.o.scale.setScalar(K),Y.cs=K,Y.o.visible=!0,Y.u.uPf.value.set(0,.8+Math.random()*.4)},ut=(P,Y,T)=>{let F=(Y-T)/.42;return P.on=F>0,F<=0?(P.z=18,!1):(P.z=F<1?18*(1-F)*(1-F):F<1.5?1.5*Math.sin(Math.PI*(F-1)/.5):0,F>=1)},je=(P,Y)=>{let T=Ae(P.s-P.dir*.25*ie),F=Ae(P.s+P.dir*(.6*ie+Math.min(P.v,ae*1.3)*.06)),O=Math.atan2(T[2]*F[3]-T[3]*F[2],T[2]*F[2]+T[3]*F[3]);O=Math.sign(O)*Math.max(0,Math.abs(O)-.25);let y=Math.max(-_u,Math.min(_u,O*.62))*Dt(P.v/(ae*.55));P.slip+=(y-P.slip)*Math.min(1,Y*Math.max(20,P.v)/((Math.abs(y)>Math.abs(P.slip)?.42:2.1)*ie));let z=Math.max(-.3,Math.min(.2*q,-P.slip*P.dir*U.O*ie*.1))+P.sq;P.lat+=(z-P.lat)*Math.min(1,Y*9);let R=Dt((Math.abs(P.slip)-.27)/.2);P.spin>0&&(R=1),P.burn>0&&(R=Math.max(R,Dt(P.burn*1.6)),P.burn=Math.max(0,P.burn-Y/.6)),Oe||(R*=1.75),P.mk+=(R-P.mk)*Math.min(1,Y*16)},Z=!1,de=!1,ce=[],Qe=!1,Ge=0,$e=!1,Oe=!1,te=0,Q=!1,xe=()=>{L.s=$,C.s=$;for(let P of k)P.v=0,P.dir=1,P.slip=0,P.spin=0,P.z=18,P.lat=0,P.sq=0,P.on=!1,P.react=0,P.puffT=0,P.mk=0,P.burn=0,P.u.uOp.value=0,P.w.forEach(Y=>{Y.on=!1,Y.st=0});W.forEach(P=>{P.age=1,P.dead=2,P.o.visible=!1}),M(),B=0,S=0,D=!1,v.uNow.value=0,o.uLaid.value=0,Qe=!1,Ge=0,$e=Oe=Q=!1,te=0,de=!1,ce=[]};return me(.6),xe(),r(),{warm:[0,5.6,1/60],build:4.8,cool:.5,lead:.5,mode:"deflate",tail:0,pivot:[s],flat:[a,c,d,...W.map(P=>P.o),C.o,L.o],busy(){return!Z},reach(){return V},dirty(){return de&&!Z&&!D?ce:null},peek(){return{cars:k.map(P=>[+P.x.toFixed(1),+P.y.toFixed(1),+P.v.toFixed(0),P.dir,+P.slip.toFixed(2),+P.spin.toFixed(2),+P.lat.toFixed(1)]),marks:b,cs:+K.toFixed(2),half:U.hf,len:+U.len.toFixed(0),box:U.box.map(P=>+P.toFixed(1)),laid:Oe,started:Q}},path(){return{x:Array.from(U.X),y:Array.from(U.Y),k:Array.from(U.K),ds:U.ds,left:U.left,O:U.O}},reset(){xe(),r()},update(P,Y){Z=!!P.still,me(P.s);let T=P.m,F=P.T,O=P.ptr,y=1-Wt(P.wd),z=P.infl*(1-P.ink)*y,R=U.len;if(a.userData.u.uOp.value=.26*P.infl*(1-P.ink*.6),o.uOp.value=y,v.uOp.value=y,Z){o.uLaid.value=1.05,b&&M();for(let x of k)x.z=0,x.on=!0,x.slip=0,x.spin=0,x.dir=1,x.v=0,x.lat=0;L.s=$+R*.36,C.s=L.s-1.7*ie;for(let x of k)pe(x,0),x.u.uCar.value.z=.25,x.u.uOp.value=y;W.forEach(x=>{x.o.visible=!1}),de=!1;return}B+=Y;{let x=Math.floor(B/il);D=x!==S,S=x,v.uNow.value=x*il}ut(L,T,z0)&&!$e&&T>=V0&&($e=!0,L.burn=1),$e&&!Oe&&(L.v+=(R/W0*1.06-L.v)*Math.min(1,Y*5),L.s+=L.v*Y,o.uLaid.value=Math.min(1.05,(L.s-$+.12*ie)/R),L.s-$>=R&&(Oe=!0,te=T,C.s=L.s-1.9*ie));let le=!1;if(Oe){o.uLaid.value=1.05;let x=ut(C,T,te+.04);Q||(L.v+=(ae*1.1-L.v)*Math.min(1,Y*3),L.s+=L.v*Y,x&&(Q=le=!0,C.v=ae*.4,C.burn=.8))}Ge=Math.max(0,Ge-Y),Q&&O.on&&!Qe&&Ge<=0&&L.spin<=0&&(L.dir=-L.dir,L.spin=1,L.spinS=Math.random()<.5?1:-1,L.v*=.35,Ge=1.4,C.react=0),Qe=O.on;let w=x=>O.on?Dt(1.25-Math.hypot(O.x-x.x,O.y-x.y)/(2.4*ie)):0;if(Q&&!le){let x=Math.abs(Ae(L.s)[4]),J=i.even?0:1,ve=ae*(1+J*(.14*Math.sin(F*.9)+.08*Math.sin(F*2.3+1)))*(1+.6*w(L))*(1-Math.min(.2,x*2));L.v+=(ve-L.v)*Math.min(1,Y*(L.spin>0?2.2:3.2)),L.s+=L.dir*L.v*Y;let ge=se((L.s-C.s)*L.dir);if(C.dir!==L.dir)C.react+=Y,C.v+=(ae*.4-C.v)*Math.min(1,Y*4),C.burn=Math.max(C.burn,.5),C.spin<=0&&C.react>.3&&(ge<R/2||C.react>1.6)&&(C.dir=L.dir,C.spin=1,C.spinS=-L.spinS,C.v*=.3);else{let ue=ie*(1.8+J*(.46*Math.sin(F*.63)+.18*Math.sin(F*1.7))),fe=ge>R/2?ge-R:ge,Te=Math.max(ae*.3,Math.min(ae*2.3,L.v+(fe-ue)*1.5))*(1+.2*w(C));C.v+=(Te-C.v)*Math.min(1,Y*2.6)}C.s+=C.dir*C.v*Y;let Be=se(L.s-C.s),Ie=C.dir!==L.dir?Dt(1.8-Math.min(Be,R-Be)/ie):0;L.sq+=(Ie*.74*q-L.sq)*Math.min(1,Y*12),C.sq+=(-Ie*1.1-C.sq)*Math.min(1,Y*12)}ce=[];for(let x of k)if(x.spin>0&&(x.spin=Math.max(0,x.spin-Y/.55)),x.on&&x.z<.5&&($e||Q)&&je(x,Y),pe(x,F),x.u.uOp.value=x.on?z:0,_e(x),x.on&&x.z<.5&&x.mk>.25&&(x.puffT-=Y,x.puffT<=0&&(Ne(x),x.puffT=.04)),x.on){let J=8.2*K;ce.push([Math.min(x.x,x.px)-J,Math.min(x.y,x.py)-J,Math.max(x.x,x.px)+J,Math.max(x.y,x.py)+J])}for(let x of W)x.dead>1||(x.age<1?(x.age=Math.min(1,x.age+Y/x.life),x.u.uPf.value.x=x.age,x.u.uOp.value=z):(x.dead++,x.o.visible=!1),ce.push([x.x-5.2*x.cs,x.y-5.2*x.cs,x.x+5.2*x.cs,x.y+5.2*x.cs]));de=Q&&P.t>5.4&&!P.exiting&&!P.tailing}}}var Cu={kind:"chase",make:Z0};var sl=6.4,$0=`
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
}`;function rl(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function av(i,e,t,n,s,r){let a=i.geo.attributes.position.array,o=i.geo.attributes.normal.array,c=i.geo.index.array,l=[],f=[],u=0;for(let b=0;b<c.length;b+=3){let B=c[b]*3,S=c[b+1]*3,D=c[b+2]*3;if(o[B+2]+o[S+2]+o[D+2]<-.45)continue;let M=a[S]-a[B],g=a[S+1]-a[B+1],E=a[S+2]-a[B+2],L=a[D]-a[B],C=a[D+1]-a[B+1],k=a[D+2]-a[B+2];u+=.5*Math.hypot(g*k-E*C,E*L-M*k,M*C-g*L),l.push(b),f.push(u)}let h=()=>{let b=e()*u,B=0,S=f.length-1;for(;B<S;){let K=B+S>>1;f[K]<b?B=K+1:S=K}let D=l[B],M=c[D]*3,g=c[D+1]*3,E=c[D+2]*3,L=e(),C=e();L+C>1&&(L=1-L,C=1-C);let k=1-L-C,W=K=>a[M+K]*k+a[g+K]*L+a[E+K]*C,G=K=>o[M+K]*k+o[g+K]*L+o[E+K]*C,U=Math.hypot(G(0),G(1),G(2))||1;return{x:W(0),y:W(1),z:W(2),nx:G(0)/U,ny:G(1)/U,nz:G(2)/U}},p=(b,B,S)=>B.every(D=>(D.x-b.x)**2+(D.y-b.y)**2>S*S),A=b=>.5+.5*Math.sin(b.x*.047+1.3)*Math.cos(b.y*.071+.6),m=[],v=[],d=[];for(let b=0;b<9e3&&m.length<t;b++){let B=h();B.nz>.62&&e()<A(B)*.6+.4&&p(B,m,r)&&m.push(B)}for(let b=0;b<9e3&&v.length<n;b++){let B=h();B.nz>.62&&p(B,m,r*.8)&&p(B,v,r*.8)&&v.push(B)}for(let b=0;b<6e3&&d.length<s;b++){let B=h();B.nz>.5&&e()<(1-A(B))**2+.06&&p(B,d,2.2)&&p(B,m,5.5)&&p(B,v,4)&&d.push(B)}return{F:m,X:v,S:d}}function ov(i,e,t){let n=e.head.ink,s=i.phone,r=s?14:22,a=rl(20261223),o=s?1.45:1,{F:c,X:l,S:f}=av(e,a,s?10:18,s?6:12,s?30:52,13*o),u=c.length,h=u+l.length,p=h+f.length,A=[...c,...l].map(()=>new ct(0,0,1,0)),m={uInfl:t.uInfl,uInk:t.uInk,uT:{value:0},uLen:{value:sl},uSeed:{value:new st},uFront:{value:0},uWither:{value:0},uPtr:{value:new oe},tEnv:{value:i.cube},uFl:{value:A}},v=new pn;v.index=e.geo.index,v.setAttribute("position",e.geo.attributes.position),v.setAttribute("normal",e.geo.attributes.normal),v.instanceCount=r;let d={SHELLS:r.toFixed(1),NFL:h};i.msaa||(d.NOA2C=1),s||(d.SHADOW=1);let b=It(v,new Tt({uniforms:m,defines:d,vertexShader:ev,fragmentShader:tv,side:Dn,alphaToCoverage:!!i.msaa,blending:Gn,blendSrc:gn,blendDst:js,blendSrcAlpha:gn,blendDstAlpha:gn})),B=new Float32Array(p*3),S=new Float32Array(p*3),D=new Float32Array(p*4),M=new Float32Array(p*2),g=new Float32Array(p),E=new Float32Array(p*2),L=new Float32Array(p);[...c,...l,...f].forEach((j,Pe)=>{if(B.set([j.x,j.y,j.z],Pe*3),S.set([j.nx,j.ny,j.nz],Pe*3),Pe<h){let ke=a(),Ke=ke<.36?0:ke<.62?1:ke<.82?2:3,Ee=(Ke===0?6.1+a()*1.9:Ke===1?5.5+a()*1.5:Ke===2?4.5+a()*1.2:3.9+a()*1)*(Pe<u?1:.86);D.set([Ke,Ee*o,8.5+a()*3.5,a()],Pe*4)}else D.set([4,.95+a()*.45,sl*.8+1.4+a()*2.6,a()],Pe*4);L[Pe]=a()});let C=new pn;C.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,0,1,1,0,1,1,1,1,-1,1,1]),3)),C.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),C.setAttribute("aB",new zt(B,3)),C.setAttribute("aN",new zt(S,3)),C.setAttribute("aA",new zt(D,4));let k=new zt(M,2);k.setUsage(di),C.setAttribute("aL",k);let W=new zt(g,1);C.setAttribute("aBorn",W),C.instanceCount=p;let G={uInfl:t.uInfl,uInk:t.uInk,uM:{value:0},uWither:{value:0}},U=It(C,new Tt({uniforms:G,vertexShader:nv,fragmentShader:iv,transparent:!0,depthWrite:!1,side:cn}),5),K=Ii(e,7.5,3,-5.2),ie=1.9,q=.15,ae=1.25+q*u+2.2,$=2.6,V=!1,me=300,Ae=0,He=0,se=0,pe=1,we=0,Le=!1,_e=i.ready&&s&&!i.shoot,Ne=!i.ready;function ut(j){V=!0;let Pe=j.ptr.on,ke=Pe?Math.min(n[2],Math.max(n[0],j.ptr.x)):n[0]+8,Ke=Pe?Math.min(n[3],Math.max(n[1],j.ptr.y)):n[1]+8;m.uSeed.value.set(ke,Ke),me=Math.max(Math.hypot(ke-n[0],Ke-n[1]),Math.hypot(ke-n[2],Ke-n[1]),Math.hypot(ke-n[0],Ke-n[3]),Math.hypot(ke-n[2],Ke-n[3]))+95;let Ee=Je=>ie*(.18+.62*Math.hypot(B[Je*3]-ke,B[Je*3+1]-Ke)/me),rt=[...Array(h).keys()].sort((Je,it)=>Ee(Je)-Ee(it)),ft=0;rt.forEach((Je,it)=>{g[Je]=Je<u?1.25+q*ft+++L[Je]*.08:1e9});for(let Je=h;Je<p;Je++)g[Je]=Ee(Je)+.45+L[Je]*.6;W.needsUpdate=!0}let je=s?2:3,Z=s?14:9.8,de=je*2,ce=rl(20261225),Qe=s?44:70,Ge=s?96:152,$e=s?64:94,Oe=22,te=hr*Z*1.1+1.5,Q=hr*Z*.8*1.23+1.5,xe=38*.33*.5,P=38*.33*.85,Y=0,T=0,F=0,O=0,y=[{dir:1,sp:74,eight:0,ph:0,t0:Math.PI/2-1.25,of:[0,0,1,1]},{dir:-1,sp:60,eight:0,ph:2.1,t0:-Math.PI/2+1.1,of:[-.27,.14,.6,.7]},{dir:1,sp:68,eight:1,ph:4,t0:-.55,of:[.04,.06,1,0]}];function z(j,Pe,ke,Ke){if(Math.abs(j-Y)+Math.abs(Pe-T)+Math.abs(ke-F)+Math.abs(Ke-O)<.01)return;Y=j,T=Math.max(j+60,Pe),F=ke,O=Math.max(ke+40,Ke);let Ee=(Y+T)/2,rt=(F+O)/2,ft=(T-Y)/2,Je=(O-F)/2,it=Math.max(20,(ft-9)/1.07),I=Math.max(12,(Je-3)/1.07);for(let at of y){let wt=at.of;at.lap=null,at.cx=Ee+wt[0]*ft,at.cy=rt+wt[1]*Je,at.rx=at.eight?(ft-10)/1.07:it*wt[2],at.ry=at.eight?Math.min(n[3]*.46+6,Je-6):I*wt[3]}}let R=n[0]-Qe+te,ne=n[2]+Ge-Math.max(te,xe+Q),le=-Oe+Math.max(te,P+Q),w=n[3]+$e-te;z(R,ne,le,w);let x=9,J=2*Math.PI/x,ve=(j,Pe,ke)=>{let Ke=1+(i.even?.045*Math.sin(ke*J+j.ph*3):.07*Math.sin(ke*.21+j.ph*3));return[j.cx+j.rx*Ke*Math.cos(Pe)+(j.eight?0:9*Math.sin(2*Pe+j.ph)),j.cy+(j.eight?j.ry*Math.sin(2*Pe):j.ry*Ke*Math.sin(Pe))+3*Math.sin(ke*(i.even?J:.37)+j.ph),j.eight?24+12*Math.cos(Pe):24-14*Math.sin(Pe)]},ge=(j,Pe)=>{if(!j.lap){let it=Math.min(3,j.rx/j.ry/(j.eight?2:1)),I=Pt=>ve(j,Pt,-j.ph/J),at=[0],wt=I(0);for(let Pt=1;Pt<=200;Pt++){let ot=I(Pt/200*2*Math.PI);at.push(at[Pt-1]+Math.hypot(ot[0]-wt[0],(ot[1]-wt[1])*it)),wt=ot}j.lap=at,j.n=Math.max(1,Math.round(x*j.sp/at[200]))}let ke=j.lap,Ke=ke.length-1,Ee=(Pe-Math.floor(Pe))*ke[Ke],rt=0,ft=Ke;for(;ft-rt>1;){let Je=rt+ft>>1;ke[Je]<=Ee?rt=Je:ft=Je}return(Math.floor(Pe)+(rt+(Ee-ke[rt])/(ke[ft]-ke[rt]))/Ke)*2*Math.PI},Be=(()=>{let j=e.geo.attributes.position.array,Pe=e.geo.attributes.normal.array,ke=[],Ke=[];for(let Ee=0;Ee<j.length;Ee+=3)Pe[Ee+1]>.9&&j[Ee+1]>n[3]-9&&ke.push([j[Ee],j[Ee+1]]);ke.sort((Ee,rt)=>Ee[0]-rt[0]);for(let Ee of ke){let rt=Ke[Ke.length-1];!rt||Ee[0]-rt[0]>26?Ke.push([Ee[0],Ee[1]]):Ee[1]>rt[1]&&(rt[1]=Ee[1])}return Ke.map(Ee=>[Ee[0],Ee[1]+2.2])})(),Ie=j=>({i:j,g:y[s&&j?2:j],tau:0,x:0,y:0,z:24,ox:0,oy:0,a:0,sc:1,mode:0,t:0,far:!1,psi:Math.PI,th:0,roll:0,rf:1,vx:0,vy:0,wp:0,amp:1,flapT:.6,glide:!1,fold:0,f0:1,side:0,ax:0,ay:0,flare:0,look:1,lookT:1,face:1,hop:-1,scare:0,next:0,dwell:3,p0:null,c1:null,pp:null,lb:null,D3:1.5}),ue=[],fe=!0,Te=[],Xe=n[2]+36,N=0,he=new pn;he.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),he.setIndex([0,1,2,0,2,3]);let be={};for(let j of["aC","aK","aB","aT","aWr","aTp","aMd","aU"]){let Pe=new zt(new Float32Array(de*4),4);Pe.setUsage(di),he.setAttribute(j,Pe),be[j]=Pe}he.setAttribute("aH",new zt(new Float32Array([...Array(de)].map((j,Pe)=>Pe%je)),1)),he.instanceCount=de;let De=It(he,new Tt({vertexShader:sv,fragmentShader:rv,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),12),Re=(j,Pe,ke,Ke,Ee,rt)=>{let ft=be[j].array;ft[Pe*4]=ke,ft[Pe*4+1]=Ke,ft[Pe*4+2]=Ee,ft[Pe*4+3]=rt},ze=(j,Pe,ke,Ke)=>{let Ee=1-Ke;return[Ee*Ee*j[0]+2*Ee*Ke*Pe[0]+Ke*Ke*ke[0],Ee*Ee*j[1]+2*Ee*Ke*Pe[1]+Ke*Ke*ke[1]]},lt=j=>{for(;j>Math.PI;)j-=2*Math.PI;for(;j<-Math.PI;)j+=2*Math.PI;return j},ye=[],xt=46,nt=(j,Pe)=>{if(Pe===j.row||!Pe.cur||Pe.ph!==1)return null;let ke=Pe.box();if(!ke)return null;let Ke=j.row,Ee=j.s;return[(ke[0]-Ke.gx)/Ee,(Ke.gy-ke[3])/Ee,(ke[2]-Ke.gx)/Ee,(Ke.gy-ke[1])/Ee]};function Ve(j,Pe){let ke=3/j.s+.5,Ke=-j.row.gx/j.s,Ee=(i.W-j.row.gx)/j.s,rt=j.row.gy/j.s;for(let ft of i.rows||[]){let Je=ft===j.row?null:nt(j,ft);Je&&Je[1]>n[3]&&Je[0]<n[2]+Ge&&Je[2]>n[0]-Qe&&(rt=Math.min(rt,Math.max(n[3]+42,Je[1])))}Ee>0&&z(Math.max(R,Math.min(n[0]-8,Ke+te+ke)),Math.min(ne,Ee-Math.max(te,xe+Q)-ke),le,Math.min(w,rt-te-ke));for(let ft of i.rows||[]){if(ft===j.row)continue;let Je=nt(j,ft),it=ye[ft.i],I=F;if(Je){let at=Je[3]+P+Q+ke,wt=Je[0]-Math.max(te,xe+Q)-ke,Pt=Je[2]+te+ke;at>F&&at<n[3]-10&&Pt>Y&&wt<T&&(I=at,it||(it=ye[ft.i]=[wt,Pt,F]),it[0]=wt,it[1]=Pt)}it&&(it[2]+=Math.max(-40*Pe,Math.min(40*Pe,I-it[2])))}}let At=j=>{let Pe=F;for(let ke of ye)if(ke&&ke[2]>F+.01){let Ke=j<ke[0]?(ke[0]-j)/xt:j>ke[1]?(j-ke[1])/xt:0;Ke<1&&(Pe=Math.max(Pe,F+(ke[2]-F)*(1-Ke*Ke*(3-2*Ke))))}return Pe},Ot=(j,Pe)=>{j=Math.min(T,Math.max(Y,j));let ke=At(j),Ke=Pe-ke;return[j,Math.min(O,ke+.5*(Ke+Math.sqrt(Ke*Ke+36)))]},nn=[];function dr(j,Pe,ke,Ke,Ee,rt){if(j.ax=j.ay=0,!Ke){j.side=0;return}let ft=Pe.dir*13/Math.max(ke,20),Je=0,it=1e9;for(let Ce=0;Ce<14;Ce++){let We=nn[Ce]=ve(Pe,j.tau+(Ce-4)*ft,N),tt=(We[0]-Ee)**2+(We[1]-rt)**2;We[3]=tt,tt<it&&(it=tt,Je=Ce)}if(Je<1||Je>12||it>2116){j.side=0;return}let I=nn[Je-1],at=nn[Je],wt=nn[Je+1],Pt=I[3]-2*at[3]+wt[3],ot=Pt>1e-6?Math.max(-.5,Math.min(.5,.5*(I[3]-wt[3])/Pt)):0,pt=(wt[0]-I[0])/2,_=(wt[1]-I[1])/2,H=Math.hypot(pt,_)||1;pt/=H,_/=H;let re=(4-Je-ot)*H,X=(at[1]+ot*_*H-rt)*pt-(at[0]+ot*pt*H-Ee)*_;if(Math.abs(re)>=52){j.side=0;return}let ee=(1-(re/52)**2)**2,Me=X>=0?1:-1,Fe=Ce=>{let We=Ce*Math.max(38,Ce*X),tt=Ot(Ee-_*We,rt+pt*We);return Math.hypot(tt[0]-Ee,tt[1]-rt)};j.side?re<-22&&Fe(j.side)<27&&Fe(-j.side)>Fe(j.side)+8&&(j.side=-j.side):j.side=Fe(Me)>=27||Fe(Me)>=Fe(-Me)-4?Me:-Me;let Se=j.side*Math.max(38,j.side*X);j.ax=-_*(Se-X)*ee,j.ay=pt*(Se-X)*ee,ee>.08&&(j.scare=1.2)}let Qi=(j,Pe,ke,Ke,Ee)=>{let rt=Math.abs(j-ke)>3?Math.sign(j-ke):Ee;return Ke>Pe+6?[j+rt*28,Pe+5]:[j+rt*14,Pe+22]};function Co(j,Pe,ke){let Ke=3/j.s+.5;for(let Ee of i.rows||[]){let rt=nt(j,Ee);if(rt&&!(rt[0]<n[2]&&rt[2]>n[0]&&rt[1]<n[3]+10&&rt[3]>n[3]-10)&&rt[2]>T&&rt[1]<ke+te+Ke&&rt[3]>Pe-P-Q-Ke)return!1}return!0}function fr(j,Pe){let ke=Math.cos(j.psi),Ke=Math.sin(j.psi),Ee=Math.cos(j.th),rt=Math.sin(j.th),ft=Math.cos(j.roll),Je=Math.sin(j.roll),it=[Ee*ke,rt,Ee*Ke],I=[Ke,0,-ke],at=[-rt*ke,Ee,-rt*Ke],wt=[I[0]*ft+at[0]*Je,I[1]*ft+at[1]*Je,I[2]*ft+at[2]*Je],Pt=[-I[0]*Je+at[0]*ft,-I[1]*Je+at[1]*ft,-I[2]*Je+at[2]*ft],ot=(Ue,Ye,et)=>[it[0]*Ue+wt[0]*Ye+Pt[0]*et,it[1]*Ue+wt[1]*Ye+Pt[1]*et],pt=j.fold,_=.17+.12*(1-j.amp)+j.amp*Math.sin(j.wp),H=.42*j.amp*Math.cos(j.wp),re=Math.cos(_),X=Math.sin(_),ee=Math.cos(_-H),Me=Math.sin(_-H),Fe=(Ue,Ye)=>[Ue[0]+(Ye[0]-Ue[0])*pt,Ue[1]+(Ye[1]-Ue[1])*pt],Se=Ue=>{let Ye=Fe(ot(.24,Ue*.4*re,.4*X),ot(.1,Ue*.11,.09)),et=Fe(ot(-.18,Ue*(.4*re+.62*ee),.4*X+.62*Me),ot(-.66,Ue*.05,0)),hn=Fe(ot(-.32,Ue*(.44*re+.1*ee),.44*X+.1*Me),ot(-.22,Ue*.11,-.07)),Rt=Ue*wt[0]*re+Pt[0]*X,Wn=Ue*wt[1]*re+Pt[1]*X;return{wr:Ye,tp:et,md:hn,top:Dt(.5+Ue*(it[0]*Wn-it[1]*Rt)*3+pt),near:Ue*wt[2]>0}},Ce=Se(1),We=Se(-1),tt=ot(-.4,0,0),bt=ot(.36,0,.05+.08*pt),Ze=1+.9*j.flare,vt=ot(-.9,.14*Ze,.035),Lt=ot(-.9,-.14*Ze,-.075),St=Math.cos(.5*pt),Ct=Math.sin(.5*pt),Ut=ot(St,0,-Ct);Ut[0]*=j.look,Re("aB",Pe,tt[0],tt[1],bt[0],bt[1]),Re("aT",Pe,vt[0],vt[1],Lt[0],Lt[1]),Re("aWr",Pe,Ce.wr[0],Ce.wr[1],We.wr[0],We.wr[1]),Re("aTp",Pe,Ce.tp[0],Ce.tp[1],We.tp[0],We.tp[1]),Re("aMd",Pe,Ce.md[0],Ce.md[1],We.md[0],We.md[1]),Re("aU",Pe,Pt[0],Pt[1],Ut[0],Ut[1]),Re("aK",Pe,1,Ce.top,We.top,Ce.near?1:0)}function pr(j,Pe){let ke=j.m,Ke=j.ptr,Ee=Math.min(Pe,.05);if(Te=[],Xe=n[2]+36,!(j.s>0))return;N+=Ee,Ve(j,Ee);let rt=i.pin&&j.s>0&&!j.row.blind,ft=rt?(i.px-j.row.gx)/j.s:0,Je=rt?(j.row.gy-i.py)/j.s:0,it=ue.some(I=>I.mode>=3);for(let I of ue){let at=I.g,wt=I.x,Pt=I.y,ot=I.x,pt=I.y,_=I.z;if(I.mode===0&&i.even){I.fr=at.t0/(2*Math.PI)+I.i*.13,I.tau=ge(at,I.fr);let Ye=ve(at,I.tau,N);I.x=ot=wt=Ye[0],I.y=pt=Pt=Ye[1],I.z=_=Ye[2],I.mode=2,I.a=1,I.sc=1,I.next=1/0}if(I.mode===0){if(ke<ae-1.1+I.i*.8){Re("aC",je+I.i,0,0,1,0),Re("aC",I.i,0,0,1,0);continue}I.tau=at.t0;let Ye=ve(at,I.tau,N),et=(i.W-j.row.gx)/j.s;I.far=!(et>0)||!Co(j,Ye[1]-16,Ye[1]+26),I.p0=I.far?[Ye[0],Ye[1]]:[et+te+2,Ye[1]+6+8*ce()],I.D3=I.far?1.8:Math.max(1.4,(I.p0[0]-Ye[0])/78),I.mode=1,I.t=0,I.x=ot=wt=I.p0[0],I.y=pt=Pt=I.p0[1],I.psi=Math.PI,I.vx=-60,I.vy=0,I.next=ke+5+5*ce()+I.i*9}let H=Math.min(3,at.rx/at.ry/(at.eight?2:1)),re=ve(at,I.tau,N),X=ve(at,I.tau+.01,N),ee=Math.hypot(X[0]-re[0],(X[1]-re[1])*H)/.01,Me=1+.8*Dt(I.scare);I.scare=Math.max(0,I.scare-Ee),i.even?(ge(at,0),I.fr+=at.dir*at.n/x*Me*Ee,I.tau=ge(at,I.fr)):I.mode!==4&&(I.tau+=at.dir*at.sp*Me*(I.mode===3?.35:1)*Ee/Math.max(ee,20));let Fe=ve(at,I.tau,N);if(I.mode===2||I.mode===5){dr(I,at,ee,rt,ft,Je);let Ye=Math.min(1,Ee*7);I.ox+=(I.ax-I.ox)*Ye,I.oy+=(I.ay-I.oy)*Ye}if(I.mode===1){I.t+=Ee;let Ye=Wt(I.t/I.D3),et=Ot(Fe[0],Fe[1]);ot=I.p0[0]+(et[0]-I.p0[0])*Ye,pt=I.p0[1]+(et[1]-I.p0[1])*Ye,_=Fe[2],I.a=Dt(I.t/(I.far?1.2:.9)),I.sc=I.far?.25+.75*Ye:1,I.t>=I.D3&&(I.mode=2,I.sc=1,I.a=1)}else if(I.mode===2){let Ye=Ot(Fe[0]+I.ox,Fe[1]+I.oy);if(ot=Ye[0],pt=Ye[1],_=Fe[2],ke>I.next&&!it&&I.scare<=0&&Be.length&&!Ke.on){let et=null,hn=1e9;for(let Rt of Be){if(rt&&Math.hypot(Rt[0]-ft,Rt[1]-Je)<60)continue;let Wn=Math.hypot(Rt[0]-ot,Rt[1]-pt)+30*ce();Wn>30&&Wn<hn&&(hn=Wn,et=Rt)}if(et){let Rt=ot>et[0]?1:-1;I.pp=[et[0],et[1]+.2*Z],I.p0=[ot,pt],I.c1=[et[0]+Rt*24,et[1]+24],I.mode=3,I.t=0,I.face=-Rt,I.D3=1.3+Math.hypot(et[0]-ot,et[1]-pt)/85,it=!0}}}else if(I.mode===3){I.t+=Ee;let Ye=Dt(I.t/I.D3),et=ze(I.p0,I.c1,I.pp,1-(1-Ye)*(1-Ye));ot=et[0],pt=et[1],_+=(11-_)*Math.min(1,Ee*3),I.fold=Wt((Ye-.82)/.18),I.flare=Wt((Ye-.5)/.3)*(1-I.fold),rt&&Math.min(Math.hypot(ot-ft,pt-Je),Math.hypot(I.pp[0]-ft,I.pp[1]-Je))<34?(I.mode=5,I.t=0,I.pp=[ot,pt],I.c1=Qi(ot,pt,ft,Je,-I.face),I.f0=I.fold,I.scare=1.2,I.D3=Math.max(.7,Math.hypot(Fe[0]-ot,Fe[1]-pt)/130)):Ye>=1&&(I.mode=4,I.t=0,I.dwell=2.6+3.2*ce(),I.look=1,I.lookT=.8+.8*ce(),I.hop=ce()<.7?.9+1.2*ce():-1,I.fold=1,I.flare=0)}else if(I.mode===4){if(I.t+=Ee,ot=I.pp[0],pt=I.pp[1],_=11,I.t>I.lookT&&(I.look=-I.look,I.lookT=I.t+.5+1.1*ce()),I.hop>0&&I.t>I.hop){let et=(I.t-I.hop)/.26;et<1?(pt+=1.7*Math.sin(Math.PI*et),I.fold=1-.3*Math.sin(Math.PI*et)):(I.hop=-1,I.fold=1)}let Ye=rt&&Math.hypot(ot-ft,pt-Je)<34;(I.t>I.dwell||Ye)&&(I.mode=5,I.t=0,I.c1=Ye?Qi(ot,pt,ft,Je,I.face):[ot+I.face*18,pt+22],I.f0=1,I.look=1,Ye&&(I.scare=1.2),I.D3=Math.max(Ye?.7:1.2,Math.hypot(Fe[0]-ot,Fe[1]-pt)/(Ye?130:72)))}else if(I.mode===5){I.t+=Ee;let Ye=Dt(I.t/I.D3),et=ze(I.pp,I.c1,Ot(Fe[0]+I.ox,Fe[1]+I.oy),I.f0<1?Ye*(2-Ye)*.5+Wt(Ye)*.5:Wt(Ye));ot=et[0],pt=et[1],_+=(Fe[2]-_)*Math.min(1,Ee*2),I.fold=I.f0*(1-Wt(Ye/.22)),I.flare=Wt(Ye/.15)*(1-Wt((Ye-.3)/.4)),Ye>=1&&(I.mode=2,I.next=ke+18+22*ce(),I.fold=0,I.flare=0)}if((I.mode===3||I.mode===5)&&(ot=Math.min(T,Math.max(Y,ot)),pt=Math.min(O,Math.max(pt,At(ot)))),Ee>0&&I.mode!==4){let Ye=Math.min(1,Ee*10);I.vx+=((ot-wt)/Ee-I.vx)*Ye,I.vy+=((pt-Pt)/Ee-I.vy)*Ye,I.rf+=((I.mode<=2?1:0)-I.rf)*Math.min(1,Ee*3);let et=-I.vy*H*I.rf,hn=Math.hypot(I.vx,et);if(hn>2){let Rt=lt(Math.atan2(et,I.vx)-I.psi)*Math.min(1,Ee*9);I.psi=lt(I.psi+Rt),I.roll+=(Math.max(-.75,Math.min(.75,Rt/Ee*.3))-I.roll)*Math.min(1,Ee*6)}I.th+=(Math.max(-.9,Math.min(.9,Math.atan2(I.vy*(1-I.rf),Math.max(hn,22))*.9))*(1-I.fold)+.72*I.fold-I.th)*Math.min(1,Ee*7)}else I.mode===4&&(I.psi=I.face>0?0:Math.PI,I.th+=(.72-I.th)*Math.min(1,Ee*8),I.roll+=-I.roll*Math.min(1,Ee*8),I.vx=I.vy=0);I.flapT-=Ee;let Se=I.flare>.1||I.scare>0||I.mode===1&&!I.far;if(i.even){let Ye=(N*4/x+I.i*.37)%1;I.glide=Ye>.66}else I.flapT<=0&&(I.glide=!I.glide,I.flapT=I.glide?.28+.45*ce():.55+.75*ce());let Ce=I.mode===4?0:Se?1.15:I.glide?0:1;I.amp+=(Ce-I.amp)*Math.min(1,Ee*14),i.even&&!Se?I.wp=2*Math.PI*(76/x)*N+I.i*2:I.amp>.03&&(I.wp+=2*Math.PI*(Se?10.5:8.5)*Ee),I.x=ot,I.y=pt,I.z=_;let We=Z*I.sc*(.86+.28*(_-10)/34),tt=je+I.i,bt=_*.33,Ze=ot+bt*.5,vt=pt-bt*.85,Lt=Z*I.sc*(.8-.2*I.fold)*(1+_*.006);Re("aC",tt,ot,pt,We,I.a),fr(I,tt),Re("aC",I.i,Ze,vt,Lt,I.a*.24*(1-_/90)),Re("aK",I.i,0,0,0,0);let St=hr*We+1.5,Ct=hr*Lt+1.5,Ut=[Math.min(ot-St,Ze-Ct),Math.min(pt-St,vt-Ct),Math.max(ot+St,Ze+Ct),Math.max(pt+St,vt+Ct)],Ue=I.lb||Ut;Te.push([Math.min(Ut[0],Ue[0]),Math.min(Ut[1],Ue[1]),Math.max(Ut[2],Ue[2]),Math.max(Ut[3],Ue[3])]),I.lb=Ut,Xe=Math.max(Xe,Ut[2]+6)}for(let I in be)be[I].needsUpdate=!0}return{build:ae,cool:$,lead:.75,mode:"deflate",tail:0,pivot:_e?[De]:[b,U,De],flat:_e?[]:[K],covers(){return Ne},part(j,Pe,ke,Ke){_e||(b.visible=U.visible=K.visible=Ne&&j<n[2]+26&&ke>n[0]-26&&Pe<n[3]+34&&Ke>n[1]-30)},settle(){pe=0,Ne=!!(i.shoot||i.lazy)},busy(){return fe},peek(){return ue.map(j=>[j.mode,+j.x.toFixed(1),+j.y.toFixed(1),+j.z.toFixed(1),+j.amp.toFixed(2),+j.roll.toFixed(2),+j.a.toFixed(2)])},dirty(){return fe&&Le?Te:null},reach(){return[n[0]-Qe-2,Math.min(n[1]-44,-40),Math.max(n[2]+Ge+2,Xe),n[3]+$e+2]},reset(){V=!1,Ae=0,He=0,M.fill(0),E.fill(0),k.needsUpdate=!0,se=0,pe=1,we=0,Le=!1,N=0,Te=[],Xe=n[2]+36,ye.length=0,ce=rl(20261225),ue=[...Array(je)].map((j,Pe)=>Ie(Pe));for(let j in be)be[j].array.fill(0),be[j].needsUpdate=!0},update(j,Pe){V||ut(j),i.ready&&!_e&&j.ptr.on&&(Ne=!0),_e||(b.visible=U.visible=K.visible=Ne);let ke=j.m,Ke=Wt(j.wd),Ee=j.ptr;Ee.on?se=$:se=Math.max(0,se-Pe);let rt=Ee.on||j.exiting?9:Math.max(ae-j.t,se);Le=rt<=0&&pe<.02,Le||(pe+=(Dt(rt/.8)-pe)*Math.min(1,Pe*8),we+=Pe*pe),m.uT.value=we,He=Ke>=He?Ke:Math.max(Ke,He-Pe*2.5),m.uFront.value=-30+(me+30)*Wt(ke/ie),m.uWither.value=He,G.uM.value=ke,G.uWither.value=He,Ae+=((Ee.on?1:0)-Ae)*Math.min(1,Pe*9),m.uPtr.value.set(Ee.x,Ee.y,Ae);let ft=we,Je=Math.min(Pe,1/30);if(!Le&&Ne){for(let it=0;it<p;it++){let I=B[it*3],at=B[it*3+1],wt=it<h,Pt=wt?52:110,ot=wt?2.4:5,pt=Math.sin(ft*1.25+I*.045+L[it]*6.3)*.07+Math.sin(ft*2.3+at*.08)*.035,_=Math.cos(ft*.9+I*.03+L[it]*4)*.03-.04;if(Ee.on){let H=I-Ee.x,re=at-Ee.y,X=Math.hypot(H,re),ee=wt?15:11;if(X<ee){let Me=(1-X/ee)**2*1.5/(X+.5);pt+=H*Me,_+=re*Me}wt&&X<13&&g[it]>1e8&&ke>1.4&&He<.01&&(g[it]=ke+L[it]*.2,W.needsUpdate=!0)}if(E[it*2]+=((pt-M[it*2])*Pt-E[it*2]*ot)*Je,E[it*2+1]+=((_-M[it*2+1])*Pt-E[it*2+1]*ot)*Je,M[it*2]+=E[it*2]*Je,M[it*2+1]+=E[it*2+1]*Je,it<h){let H=ke-g[it],re=Wt(H/.6)*(1-He),X=Wt((H-.35)/.95)*(1-Wt(He/.55)),ee=S[it*3]*.3+M[it*2],Me=S[it*3+1]*.3+M[it*2+1],Fe=S[it*3+2]*.3+.7,Se=Math.hypot(ee,Me,Fe),Ce=D[it*4+2]*re,We=Math.max(0,Ce*Fe/Se-sl*.8),tt=D[it*4+1]*(.3+.7*X)*1.12;A[it].set(I+ee/Se*Ce+We*.34,at+Me/Se*Ce-We*.52,tt*tt,.5*Dt(X*1.5)*Dt(re))}}k.needsUpdate=!0}if(fe=!j.still&&!j.exiting&&!j.tailing,fe)pr(j,Pe);else if(ue.length){ue=[],Te=[];for(let it in be)be[it].array.fill(0),be[it].needsUpdate=!0}K.userData.u.uOp.value=.32*j.infl*(1-j.ink*.6)}}}var Su={kind:"moss",tex:[],make:ov};var cv=7.6,ol=".0056",Bu="vec3(-.350,.622,.700)",lv=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},hv=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Mo=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},al=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=Mo(t,n),l=Mo(t+1,n),f=Mo(t,n+1),u=Mo(t+1,n+1);return c+(l-c)*a+(f-c)*o+(c-l-f+u)*a*o};function uv(i){let e=i.head.sdf,t=e.w,n=e.h;try{let s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i.sdf.image,0,0);let a=r.getImageData(0,0,t,n).data;return(o,c)=>{let l=Math.round(o-e.x0),f=Math.round(e.y0-c);if(l<0||f<0||l>=t||f>=n)return-8;let u=(f*t+l)*4;return(a[u]*256+a[u+1])/65535*24-8}}catch{return()=>8}}function dv(i,e){let t=i.geo.attributes.position.array,n=i.geo.attributes.normal.array,s=i.geo.index.array,r=s.length/3,a=lv(hv(i.head.key)^20973),o=uv(i),c=new Float32Array(r),l=0;for(let B=0;B<r;B++){let S=s[B*3]*3,D=s[B*3+1]*3,M=s[B*3+2]*3,g=t[D]-t[S],E=t[D+1]-t[S+1],L=t[D+2]-t[S+2],C=t[M]-t[S],k=t[M+1]-t[S+1],W=t[M+2]-t[S+2],G=.5*Math.hypot(E*W-L*k,L*C-g*W,g*k-E*C),U=(n[S+2]+n[D+2]+n[M+2])/3;G*=U<-.6?.1:U<-.2?.4:1,l+=G,c[B]=l}let f=e?6:7,u=Math.min(e?4400:9e3,Math.round(l*(e?.19:.3))),h=u*f,p=new Float32Array(h*3),A=new Float32Array(h*3),m=new Float32Array(h*3),v=new Float32Array(h*4),d=new Float32Array(h*4),b=0;for(let B=0;B<u;B++){let S=a()*l,D=0,M=r-1;for(;D<M;){let P=D+M>>1;c[P]<S?D=P+1:M=P}let g=s[D*3]*3,E=s[D*3+1]*3,L=s[D*3+2]*3,C=a(),k=a();C+k>1&&(C=1-C,k=1-k);let W=1-C-k,G=t[g]*W+t[E]*C+t[L]*k,U=t[g+1]*W+t[E+1]*C+t[L+1]*k,K=t[g+2]*W+t[E+2]*C+t[L+2]*k,ie=n[g]*W+n[E]*C+n[L]*k,q=n[g+1]*W+n[E+1]*C+n[L+1]*k,ae=n[g+2]*W+n[E+2]*C+n[L+2]*k,$=Math.hypot(ie,q,ae)||1;ie/=$,q/=$,ae/=$;let V,me,Ae;Math.abs(ae)<.9?(V=q,me=-ie,Ae=0):(V=0,me=ae,Ae=-q);let He=Math.hypot(V,me,Ae)||1;V/=He,me/=He,Ae/=He;let se=q*Ae-ae*me,pe=ae*V-ie*Ae,we=ie*me-q*V,Le=-Math.PI/2+.25+(al(G*.021+3,U*.021+7)-.5)*2.7+(al(G*.075+11,U*.075+5)-.5)*.6+(a()-.5)*.34,_e=Math.cos(Le),Ne=Math.sin(Le),ut=_e*ie+Ne*q,je=_e-ie*ut,Z=Ne-q*ut,de=-ae*ut,ce=.55+.5*a(),Qe=cv*(.74+.4*a()),Ge=ie*.68*Qe+je*ce*Qe,$e=q*.68*Qe+Z*ce*Qe-.2*Qe,Oe=Math.hypot(Ge,$e);if(Oe>1.5){let P=Ge/Oe,Y=$e/Oe,T=-1;for(let F=.5;F<Oe+16;F+=1){let O=o(G+P*F,U+Y*F);if(T<0){if(O<-.6){if(F>Oe)break;T=F}}else if(O>-.3){let y=F-T;if(y<30){let z=T+.28*y;Oe>z&&(Qe*=Math.max(.25,z/Oe))}break}}}let te=Math.min(1,Math.max(0,.12+.76*al(G*.03+20,U*.03+9)+(a()-.5)*.22)),Q=a(),xe=.9+.6*a();for(let P=0;P<f;P++,b++){let Y=xe*Math.sqrt(a()),T=6.2832*a(),F=Math.cos(T)*Y,O=Math.sin(T)*Y,y=a()<.045,z=(a()-.5)*.5,R=(a()-.5)*.5,ne=y?.55:1;p.set([G,U,K],b*3),A.set([ie,q,ae],b*3),m.set([V*F+se*O,me*F+pe*O,Ae*F+we*O],b*3),v.set([je*ce*ne+V*z+se*R,Z*ce*ne+me*z+pe*R,de*ce*ne+Ae*z+we*R,Qe*(.8+.32*a())*(y?1.3:1)],b*4),d.set([y?0:.3+.4*a(),a(),Q*.6+a()*.4,Math.min(1,Math.max(0,te+(a()-.5)*.14))],b*4)}}return{n:h,aRoot:p,aNrm:A,aOff:m,aFlow:v,aRnd:d,area:l}}var fv=`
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
  vec3 T=normalize(vTan), V=normalize(vView), N=normalize(vNrm), L=${Bu}, H=normalize(L+V);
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
  vec3 c=base*.42*(.5+.7*(dot(normalize(vN),${Bu})*.5+.5));
  c=mix(vec3(${ol}),c,smoothstep(.15,1.,uTime)*(1.-smoothstep(.2,.85,uOut)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${Vn.toFixed(5)}),uInk);
}`;function vv(i,e,t){let n=e.head.ink,s=16,r=new ct(n[0]-s,n[1]-s,n[2]-n[0]+2*s,n[3]-n[1]+2*s),a=new Ss(i.renderer,Math.ceil(r.z/2),Math.ceil(r.w/2),`
    uniform sampler2D tPrev; uniform vec4 uR; uniform vec3 uPtr; uniform vec2 uVel; uniform float uDt; varying vec2 vUv;
    void main(){ vec2 p=uR.xy+vUv*uR.zw; vec2 c=texture2D(tPrev,vUv).xy; c*=exp(-uDt*.32);
      float d=distance(p,uPtr.xy); float b=exp(-d*d/(17.*17.))*uPtr.z;
      vec2 dir=uVel/340.; float l=length(dir); if(l>1.) dir/=l;
      c=mix(c,dir*1.5,b*min(1.,uDt*18.)*smoothstep(.03,.25,l));
      gl_FragColor=vec4(c,0.,1.); }`,{uR:{value:r},uPtr:{value:new oe},uVel:{value:new st},uDt:{value:.016}}),o=dv(e,i.phone),c=i.phone?4:5,l=new Float32Array((c+1)*6),f=[];for(let b=0;b<=c;b++)l.set([b/c,-1,0,b/c,1,0],b*6),b<c&&f.push(2*b,2*b+1,2*b+2,2*b+1,2*b+3,2*b+2);let u=new pn;u.setAttribute("position",new _t(l,3)),u.setIndex(f),u.setAttribute("aRoot",new zt(o.aRoot,3)),u.setAttribute("aNrm",new zt(o.aNrm,3)),u.setAttribute("aOff",new zt(o.aOff,3)),u.setAttribute("aFlow",new zt(o.aFlow,4)),u.setAttribute("aRnd",new zt(o.aRnd,4)),u.instanceCount=o.n;let h={uColA:{value:new mt("#ff1f8a")},uColB:{value:new mt("#0b3bff")},uX:{value:new st(n[0],n[2])}},p={...h,uInfl:t.uInfl,uInk:t.uInk,uT:t.uT,uTime:{value:0},uOut:{value:0},uPx:{value:2},uGrav:{value:.12},tComb:{value:a.tex},uCombR:{value:r}},A=It(u,new Tt({uniforms:p,vertexShader:fv,fragmentShader:pv,side:cn,defines:{WIND:".055",KINK:".05",WIDTH:i.phone?".36":".3",MINPX:".95"}})),m=It(e.geo,new Tt({uniforms:{...h,uInfl:t.uInfl,uInk:t.uInk,uTime:p.uTime,uOut:p.uOut},vertexShader:mv,fragmentShader:gv,side:Dn})),v=Ii(e,8.5,3,-5.6);Object.assign(v.material,{transparent:!1,blending:Gn,blendSrc:Di,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn,depthTest:!1,depthWrite:!1});let d=!0;return{build:2.8,cool:4.5,lead:.5,mode:"deflate",tail:0,pivot:[m,A],flat:[v],first:.25,reset(){a.clear()},covers(){return d},settle(){d=!!(i.shoot||i.lazy)},hello(){let b=n[1]+(n[3]-n[1])*.3,B=n[1]+(n[3]-n[1])*.72;return S=>S>1.5?null:S<.75?[n[0]-12+(n[2]-n[0]+24)*Wt(S/.75),B+Math.sin(S*9)*5]:[n[2]+12-(n[2]-n[0]+24)*Wt((S-.75)/.75),b+Math.sin(S*9)*5]},update(b,B){(b.ptr.on||!i.ready)&&(d=!0),m.visible=A.visible=v.visible=d,d&&(p.uTime.value=b.m,p.uOut.value=Wt(b.wd),p.uPx.value=i.pr*b.s,a.u.uPtr.value.set(b.ptr.x,b.ptr.y,b.ptr.on?1:0),a.u.uVel.value.set(b.ptr.vx,b.ptr.vy),a.u.uDt.value=B,a.step(),p.tComb.value=a.tex,v.userData.u.uOp.value=.27*b.infl*(1-b.ink*.6))},dispose(){a.dispose()}}}var Tu={kind:"fur",tex:[],make:vv};var Du={ai_gor:{1:"cw1oBcoNmwVzDc0FHA2bBRwNNgVzDQQFyg02BSYPaAV9D5sFJg/NBc8OmwXPDjYFJg8EBX0PNgUaFGgFbxSZBRoUygXFE5kFxRM3BRoUBgVvFDcFzRVoBSIWmQXNFcoFeBWZBXgVNwXNFQYFIhY3BXgcaAXPHJsFeBzNBSEcmwUhHDYFeBwEBc8cNgUrHmgFgh6bBSsezQXUHZsF1B02BSseBAWCHjYFmCRoBe8kmwWYJM0FQSSbBUEkNgWYJAQF7yQ2BUsmaAWiJpsFSybNBfQlmwX0JTYFSyYEBaImNgUGLWgFWy2ZBQYtygWxLJkFsSw3BQYtBgVbLTcFuS5oBQ4vmQW5LsoFZC6ZBWQuNwW5LgYFDi83BVkp8AREKm4F7Si0BXAqugWrKFsFgii1BdEp6ARJKgYFpipOBSgpXwX0KBMF8yk+BY4pOQXWKrAFsQHRAbIAOAGRBGgBQwGnASACeAUuAnYEugN1A5gE9gAJBBUB9QG8AyIFhACCBtoBCQS8A7cFRABOAQIDcgQqAKkBDAQkAUoBmAGwArgFPwLkA0QCgwaWBFwCwANJBHMAXgFkAp0DiAIiBpcAbQPLAZoDzgMeBssE6QQ7AeUAjAA3A88EZAIUAt0EMAC4BbgDbAFZAwYBSAJ9AycEzgNuBDEDeQGCBisEkwMeAvQBfAEMA1MESAUrANAAkgEFAesAhgbPACIGCwHuAOsBuQXGAMcCeAEgAs8BKAGsAh0GiAUDBd4AKARhA4gGXQI5BAwCYQLOBLgFKASXA3wBzASfAa8EkQCFBlUBgga/AxMCGQQaBg8DCAIbBW8CLQVVAZkA9QO7Av8BKQKMBE8C9wN1AU0EPQHGAWkE2AMZAxwG8QOKAbIDwQAuAN0D1QGDBtkCEgbkAeoBxAQ6BMgAkgFhAXoCGgR1A3gFtgV1BZECxQFHA5UDugEGAzABNQD+AZ8CygJyBRwGXwSiBPIB2QKsBLcFBAUdBjEFMQRvAmsEsgJlAzsDGwaBA5MCcgSyAUcCPgJiAx0GoQK6BUEByAIGBVwCeQEkAysFdgH9AB4GLgDJAhQC1wFhA60DyASCBk4DggPhAigD8gNRACsAtgXBAmYDgQQuAxUC6gMUBCgGPgKMAxwFtAW8AUQECAMfAgIDuAWWBHQAhACTAN4AgwYEBYQGdQV2AocFhgZFAP8CxgEeA4YFSwSvAVoBBQIgBn4BtwVAAzYiVgP9ILADBiMUAq8fAAELI2wF+x/QAKIiAgFDIAQB/x/2ApQgjALMIXUDsh9OArAg/AIJI0EAByM4AQYjqQE+IfUDvSIGBD4i7wKOID0B+R86AaQixQSAIMMDoiK9Am8irQM9IocCoyHMA14hewMOI1sDiiB4ACkgqwMFI+4CniBoA8gilgP7H6gBjyAYArkfEgSgIjADpSKFBY4gqAGgIuABCyPmBHwgGwQ8IqsBMSCMALEf4AGsIigFEiPgA0Ug4AG5Hy8ARCBxAfkhJAS7H44ACCPAAKIiLgCvHzMDOyKTBDwiOAFUIMkCOyJBALAfcgFJIFQC/h8ZAhcgMQA7IsAAoiKUAA8iwgM+IgUFoSJNAokg0wC7H6oDoSJxAaIiZwQ9InQF/iBLA/8fXAN+ICcAsR++AgojZgRYIh0EVCAzAwIgjAIYIBEElCElBDwiGwIHI4ACtBBFA68QhgETEYQDexWqAMEWTgNyFsoB4RWpAvgTQQI5FCUA4RO8AL8W3wLmEUADDhEFBD0WxAN1EWsBshBsArUWeQBxExkEkxQpAJQU1wDlE0YArxMgARARxAEFFGcBZRPBAPEUMgBsEbgDtxYnADMT1wF1EcIAGBGpAjMS8gP4EycD6xUPBBERiAAfERMDKxYDApYTBgKUE/ACrxCgAJkTkgGPEeYCnxPGA5MTYQNJFI4AwhSGAA4RUwGuEBEBMhO5AoQV/wB0Fn4DMhMuA9QSdQOwEPsBMBOuA78WlQG/FgIC+BO0AiIWkwG2FtEAsxDaAnQRFQEOEekA5hXpAH4RUwPjFZsDEhE3AuIVOQJ3EXIAMhNFAuAVywFSFhoEtRa9A3UWOQJ4EXwCNRNyAeAVHgOPEiQE/BOaA/YVjQA6FWgAdxG+AbMQrwOwEDQAdRaoApUTewLyExEEchYXA/kT0QE/ExcBkxNxACkW4QIRFcoAWBJ6AxIRLABUFo8AWBYvAKkSyAPuEaYDsBAWBB8WMgH3FS8AdhEYAm8RGARXFu0AtRYZBP0SFQRxFl0BMRQHASQWVQN4ESQAuhYsAcAWcAIrFnECyxVWAdkIyAKJC3gBJQu9AIcIigOtCGb/TQhe/78KqP5JCTv/6QsoA90J0wDtCwgBBQt4/ygJvgD0CcwDFguq/qAJOwBwCoX+MgiMASULHgJoC9/+GgujAQYK+f6NCEkBXgtM/3cJ9QDCCk8DCgsM/48JkwCxCCEDywl9AysIYwImCf0CIwuPAmIK9P6BCBMCgwvtAc4I1wMqCMwC3ghmAaIJE//pC9T/hgsQALUKxwAlC0oA7QsRBAAL7wIxCT4BCAl9AiML3//6CSIEhAjKALMKIv+GC34ARwqFA4cJwQN+C+kCWArWAO0LbgEJCkAAwwl2/nwIxQIICpAABwm1AQoJd/+WCLcBYwlUA6IKrAPqC0ICIwj1ATMJUgDpC7QCLQkOBCgLFgR9C6n/fQgS/9oKKgEqCawDuQjR/ocLagLwCBYCVwrzA08ILwOMC/MAsQsf/xoKjf5tCnIACAmp/kwJ5P62CcT+8QhjAzULQwOLCwAE6ws3AO4IF/86CzIB7AuiA9gLdf8qC64DlAkhBNoI+wDsC54Ajwt2A2MJi/7RCIIAnghqAuoL1wFHCCEBogwFARsNQwNaD2YDMg6eA1cPnwLWD9EANg1hAvUOkgB6DSIBAA2vA2APIQI9DhUEZAwoAmAPuwFFD1IAcAzJAe0OVwN6DGkBTw++AHcPygOUDp0DNRDrAXkNIgO1DFYDpw4TBEkNxgIuDikAzw+vAoQM8AJoDY0DGg3xAHAMigKmDsIAQg9aATMNAAKgD2MCmQ8JA4gPDgEiEIUBAA+zA7IPagHWDLIA2wy5AQAQIAMzDwMDSg2gASANdQAKDwABzw3GA5kPiACJDmwA6Q4uAN0PJgLHD3oD1gxSAdcMjwKKDhQAyQ3VAMsMJQIsDVMBdQ1GANkNeQA0DqYAyw1qA2MN8gPGD8wBcQ2yACkQvwIDECYB0A0dBBUPBwTpDPACMhBYAtANHwBhF5IAFRoOBGAXUQFdGc0DxBfuAV8X8gAnGCACoRrRAL4XlgOEGoACIxgQBH0aWAPKGbwDZxdEA6YacAANGjwBoRh5A/MamwAnGLwB6RroASUYgwIOGYUDXhesA4EaGwLXGUIDKRiWAOgatQLnGk0CwRcJBCcYWQHSGNkDpBpAAewafgF+GXUDghrlAmAXsAHDF1QCXxcTBF8XEgLDF9AAGhqzAd4aIQMmGpcDjBq5AV0XMQDyGgoBYRfiAukaLgBPGowAMRorA90XLwN2GtkDwxctAR4acwIUGjoAVBoAARwaEwJXGmwBwBcnACcY9wAMGsAApBkiBCEYoAN3GicAYBd5AscXeABZGDoDxBeMAcEajAMuGRcEExrTAjMY4wInGDEAxRfCAowosAISK3kBrirCABgooAM3KGf/1ydd/0oqqv7UKDv/0icuA2Mp1ABzKwoBkSp7/7UotwCKKcwDoSqr/iYpOQD9KYX+vieIAa0qJQL1KuD+oyqnAZIp+f7ZJyYB6ipP//0o9QDGKiADmCoN/x4pkgCAKHIDPyptA7EnWAJxKhADECvZAu4p9f4VKBgCCSvuAWwo5wMjKEgDOChNASwpE/9yK9j/DisUAD8qzQCvKk8ArioKBKYqogKzKDoBfihTAqwq4/+2KRMECyjOAEEqJf8OK4QA1CmEAx4pygNyK7AC4SnXAHQrbgGQKUEATil2/hso2AKXKZMAjiiVAZQod/8fKLIBXSmAAw0q0QNwK0ICsCfwAbwoUQC5J8AC1SgYBMAotQMGK63/BygS/2UqLQH4KGEDQyjS/gkrZwJ+KPUBdSsKBGgoDAMTK/YAPSsi/6YpjP6/KBED+ilzAJIoqP7XKOT+QSnE/nQrIAMRKxwEECu9A3ErPAB4KBj/wyo4AXUrlQNjK3n/rSqRA0YpJARnKPMAciujABgrVAPuKIr+WCiCABooeQJwK9cBSR7mAfUbSwIdH7ECGh+lABcfCgS9Hn4ASR5SAvQbjwNYHLsByx2UALMevwMXH38BFB/kAfEcdwBZHFADVR41AEsegAGPGzECEB7fAFIdtwBKHsACSx6iA1gcGASRG08DyR7PAhAeMgGQG5AC5xwbAJIeCgNXHLcDjhsWBL8e4ACQG/AC5hseAZcbewGMG9QB8hsHBPYbtQJuHF0BAxx8AbMeXwPxHNMAGR82AGoeEAFDHjcD9xsfAxkfEwHpG3QAPhwUARMfSQK2HicAnBz+AIsdXABZHBsCsh4bBF0enQCtHhICQB02AI4bHgGvHq8BuB5NATkcRgAtHLoAjByUAJAbsgMUHyMD8RvjAbkbxQBaHOYCrx3kABgflQNKHg8ErB52AlkcfwKPHCoAaSbmARUkSwI9J7ECOyeqADcnCgThJn4AaSZSAhQkjwN4JLwB6yWVANMmvwM3J38BNCfkARUleQB5JFADdSY0AGsmgAGvIzECNibeAHMluABqJsACayaiA3gkGASxI08D6ibQAjAmMgGwI5ACByUdALImCQN3JLcDriMWBN4m4ACwI/ACBiQeAbcjewGsI9QBEiQHBBYktQKNJF8BIyR9AdMmXwMPJdQAOic4AIsmEQFjJjcDFyQfAzgnFQEKJHQAXSQVATMnSQLWJigAuyT/AKwlXAB5JBsC0iYbBH8mmgDNJhICYCU2AK8jHQHPJq8B2CZNAVkkRgBNJLoArSSUALAjsgM0JyMDESTjAdojxAB6JOYC0yXlADcnlQNqJg8EzCZ3AnkkfwKvJCoA2C7rAYMsRgKmL7UCqC+sAKMvCgRRL4EA2C5XAoEsjgPmLKsBUC6NAEAvxAOiL4EBoC/kAZctggDkLE8D3y4zANguhAEfLCwCqC7YAOMtwgDZLsQC2i6iA+QsGAQfLE0DSi/FAqAuMgEfLIsCUy0kAC0vEAPjLLcDHSwVBEov4QAgLOsCcix1ARcsZgEeLMsBgCwHBIQssgIXLTsBwixOAUEvZgNrLd8ApS84APkuEgHVLjYDhCwfA6QvGQGULFcA/iznAKEvSwI/LyoALi2IAAcuVADlLBICPy8eBO0ulgA7LxACtS0nAC4sBwE7L68BRS9OAfEsMgCRLP4AxiyfAB8ssgOfLyMDhCzeAVUsqADmLOQCSS7nAKQvlQPZLg8EOy9vAuUseAI=",2:"sQ2mBTYNpgU2DSsFsQ0rBWQPpgXpDqYF6Q4rBWQPKwVVFKQF3hOkBd4TLQVVFC0FCBakBZEVpAWRFS0FCBYtBbYcpgU7HKYFOxwrBbYcKwVpHqYF7h2mBe4dKwVpHisF1iSmBVskpgVbJCsF1iQrBYkmpgUOJqYFDiYrBYkmKwVBLaQFyiykBcosLQVBLS0F9C6kBX0upAV9Li0F9C4tBbkotQWeKrQFnipNBS0qKAW4KEwFKikvBbQpPQWiKeYEuwU0BHwGQAD7BDgAzAVuBXUESAHQBVYBLwKRA7sFlgPWBdkBiwMOBMUBLAMcBqcCHgNcBM8CcQXBASECkQKLAfMDTwKqA7oCgwaCA4sFPAB8AwwC4ACsAcADbwQFAu0EcgMtAx4E0QFEAYoCbgY/Ar0B+wMgAUMBcQZtBdAFzwDfAZwCFwWsACEGDgUgBj4DhgGLA6wEvgFuBEEAWwIHBFYCAgJzAbgBBQZJALkF9gIBApMBawa7ASYCDQM1BMcAOAPAA4YCgAQeA40BFQEfAgEE2QMIA+YEhwL/BLkF0QSfA5EBmgC0ALEDiAPlBDIBjgPnBOcBcgRpBjwBgwbeAloAPABKBMICagbBAKcEuQDoAgIC0ABCAD4BvwCKATEBgwYnBCEG3QOFBssEfgRAArMAJgEcBD0DOQJuBQoESgEiBnsEXQNoBVgBAQPEBVcCOQFGAIUhhQPwIm8FPiKVAe0iZASIIhUDBSMwAjoiVgCjIkwBuh/tALwfTAKeInwC0R/3AhEhuwOQIpIDfiCTATkixwL+It8DPSL7AOIgSgNWIGkDgCA3As4fQwAiIJECGyBBAaIi5AFXInQFpCLyBAYjlwEZIOwBCyPnBM4fgwOiIjQAPSItAgAjxgIeIKYAByP6ADki+gTVHwcE6yEFBGkg+wNSInwEhiDdAnIhCwQSIngDcCBDAHIiBQS9H5sBoiK3AAEjUQMJI1YAgiDrAAUVxQDjExUDTxNzAiQU8QCcFucC+BRHAHET+QMYEbECbxNrA4gUtACnFsQAWREjAr0QaQKdFnQD6RFhAwUWdAHkEx0ClREMA5wWXgKgE4gAWRENBCIW1gBwEoUDWBGxAcEQjQPsEwwEHxEzA/IShgM9E/oBgRINBE8T5wCdE7QByBAJBLMTIgGcFkAABxb5AZ0WAASyEP0CyhDvAcEQPQB5EUQB4ROcAmYVlwA5E2sBWxGaA6gVBgEGFn4CBhRMAL0QcwGcFtQBmxZLAQ0RlQARESIBdhHBAAcWiQPrE5IDfBQuAH0RkAKuENoAEhLVAwsWSQAFFIQB+hIMBAcWCAQHFgUDRhPwAmMROQDVCBYCfwu/AvMIZ/8HCr4Aewuw/7EITwFnCFH/XwtnA5gKxwCFCw//VwlyA2gKuANoCQcEJQuQAIcLRwDWC3L/JAn0AtcIjwLoCyYB5gtjAvwJEgR5C2wBIAvBARQKh/47C/oDPQhLAuMLAQMlC/3/RgjAAasIugAqC1wCiAsNAtsJlwOGCc0AJgkYAd0LigM9Cl0ATwkd/3gL5ADLCmYDDAvwAkwILgEXCbD+HgltAEwI2AKzCPL+GAto/9ELCASrCUoA6Au/AZ8Kl/7oC/z/+QorAecLkwCOCZH+RAr1/r4KF//iCM0DcghqAyALw/77CKQBxgn2/ssILwPCDxQCYw+AAG4MUwK5D6wCxg/dABQQVQGJDOgCPw27AcIOCgRcD8EBAw9pA1IP/QKUDC8Bpw+AA2MOJgDvDGsBug3AAPoPEwPeDJ4CTA1tANcMBgLoDMUAQw/cA18PYQJcDR8Bqg9yATAOFAQpEHsC6w47AHQMvAFEDesCOQ1TAtINNgDTDrgAJQ27A4MOngODDVoDnw35AyoQ4QH6DZcD1gxUA0MOmwA7DxwBHhqVAnYX1wAEGJQDHxp8AXIa8gKEGjMB6BodAocaywFjF+8CUBgjAy4aQAANGJcBfRduAhwa4QDTFw0DDRoBBHEXfgN2F0gADRgXAgwYHAGGGREEhxpgAucagAF3F+oB/xj2A3cXBATTGkAAIBoNAjoZjwPkGrkCCximAOga3wCvGIcDPBp3AwwYCwSJGsUDFRiZArUZhwP6GRgDDRg1AHcXYgGAGqAAyRpJA1goHQIJK7wCfShn/4spvgAFK7D/NyhbAfAnUv/lKmQDHSrDABArEP+NKBID8Sm7A+4oBgSvKosAEStGAGArc//lKHADbiiWAm4rJAFrK1kCgSkSBP4qaAGnKrwBnimH/sUq+QPHJ1gCaiv6Aq8q+f/MJ8sBLyjCALcqVwIQK/8BaCmYAwopzwCrKB0BYyuGA78pWwDaKBz//SrkAFEqZQOVKu0C0yc3AZ4osf6eKHEA3ifhAjso9P6gKmf/WSsHBCwpSwBvK7cBKiqW/nAr/v9+KiYBbSuVABcpkf7OKfX+RioW/2soyQMNKGMDqirE/oUorAFRKfb+kRtmAgAfRgD4Hm4ClRtEAVsc+gICHG4BVxzJAfUbFQJjHpsCnhuPA3sdXgAIH9QAYx4jAoccuABjHqYBFx8DBBcf7QINHG0ACh9tAdUb1wCzHvwD9husAnAcKwGgHi4BSh4HBKkbCAR1Hq8AlRvPAY8b+wJYHGEChBw2AL4dwwBIHJIDsx4MAz4cCwQCH3wD+h7uAWUeiwP2GzkDAR03ACAeIQETHcEARx4UA24eOQCxI2YCICdGABknawK1I0QBeyT6AiIkbgF3JMkBFiQVAoMmlwK+I48DnCVeACgn1ACDJiECpiS3AIMmpgE3JwMENifqAi0kbQArJ2wB9SPXANMm/AMWJKwCkCQsAcEmLwFqJgcEySMIBJYmrwC1I9ABryP7AngkYQKkJDYA3yXEAGgkkgPSJgoDXiQLBCInewMaJ+oBhSaJAxYkOQMhJTcAQCYhATMlwQBnJhEDjiY5AB8sYwKHL0AAiS9XAiQsQQHmLPUCkixmAeIsxQGCLBMC9i6BAi8skAMDLlkAli/FAPIuAgIOLbYA8i5+AaAvBwSML9sCmixrAIgvUAFjLNUAQS/sA4IsqwICLSoBFy/aAN4uDgQ3LAkE9S5MACYsygEeLPwC4yxdAhAtNgBCLr0A1SyPA0AvSAPLLAkEny94A4gv1QHfLosDhCw4A4otNwClLgwBmy3BAOYu+gI=",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AMB+iEA/AMBjiIA/AMBIiMA/AMBtiMA/AMBSiQA/AMB3iQA/AMBciUA/AMBBiYA/AMBmiYA/AMBLicA/AMBwicA/AMBVigA/AMB6igA/AMBfikA/AMBEioA/AMBpioA/AMBOisA/AMBzisA/AMBYiwA/AMB9iwA/AMBii0A/AMBHi4A/AMBsi4A/AMBRi8A/AMB2i8A/AEBbjAA/O0AAjEA/MkAljEA/JsAKjIA/GoAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/EwCRCKB/EwC2CKB/EwCbCOB/EwCACSB/EwClCSB/EwCKCWB/EwCvCWB/EwCUCaB/EwC5CaB/EwCeCeB/EwCDCiB/EwCoCiB/EwCNCmB/EwCyCmB/EwCXCqB/EwC8CqB/EwChCuB/EwCGCyB/EwCrCyB/EwCQC2B/EwC1C2B/EwCaC6B/EwC/C6B/EwCkC+B/EwCJDCB/DcCuDCB/PUBTDGB/JYB4DGB/CkBdDKB/LoACDOB/FoA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/dED+iEB/dEDjiIB/dEDIiMB/dEDtiMB/dEDSiQB/dED3iQB/dEDciUB/dEDBiYB/dEDmiYB/dEDLicB/dEDwicB/dEDVigB/dED6igB/dEDfikB/dEDEioB/dEDpioB/dEDOisB/dEDzisB/dEDYiwB/dED9iwB/dEDii0B/dEDHi4B/dEDsi4B/dEDRi8B/dED2i8B/coDbjAB/X8DAjEB/fcCljEB/UoCKjIB/ZABvjIB/eEAUjMB/VcAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VQFaAmB/esE/AmB/bYEkAqB/d0EJAuB/UkFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/VoFOB6B/VoFzB6B/VoFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/VoFRCKB/VoF2CKB/VoFbCOB/VoFACSB/VoFlCSB/VoFKCWB/VoFvCWB/VoFUCaB/VoF5CaB/VoFeCeB/VoFDCiB/VoFoCiB/SoFNCmB/cQEyCmB/bgEXCqB/QwF8CqB/VoFhCuB/VoFGCyB/VoFrCyB/VoFQC2B/VoF1C2B/VoFaC6B/VoF/C6B/VoFkC+B/VoFJDCB/SgFuDCB/ZAETDGB/bMD4DGB/bMCdDKB/bIBCDOB/dMA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/pcGiggB/lIEHgkB/pgCsgkB/iACRgoB/hwC2goB/nYCbgsB/twDAgwB/jgGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/qwGWh0B/qwG7h0B/qwGgh4B/qwGFh8B/qwGqh8B/qwGPiAB/qwG0iAB/qwGZiEB/qwG+iEB/qwGjiIB/qwGIiMB/qwGtiMB/qwGSiQB/qwG3iQB/qwGciUB/qwGBiYB/qwGmiYB/qwGLicB/qwGwicB/r8FVigB/lcD6igB/kcCfikB/hgCEioB/jACpioB/usCOisB/uwEzisB/qwGYiwB/qwG9iwB/qwGii0B/qwGHi4B/qwGsi4B/qwGRi8B/qwG2i8B/qAGbjAB/h0GAjEB/i8FljEB/gAEKjIB/rsCvjIB/ooBUjMB/pgAlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/qIGQAiB/rUCuAuB/lICTAyB/oUF4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/pAHpB2B/pAHOB6B/pAHzB6B/pAHYB+B/pAH9B+B/pAHiCCB/pAHHCGB/pAHsCGB/pAHRCKB/pAH2CKB/pAHbCOB/pAHACSB/pAHlCSB/pAHKCWB/pAHvCWB/pAHUCaB/pAH5CaB/pAHeCeB/rEEhCuB/kIDGCyB/jYHrCyB/pAHQC2B/pAH1C2B/pAHaC6B/pAH/C6B/pAHkC+B/pAHJDCB/koHuDCB/nMGTDGB/joF4DGB/tEDdDKB/mYCCDOB/ioBnDOB/k0A3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/+oG9gcB/2UClgwB/2oFKg0B/9AHvg0B/7cHUg4B/40H5g4B/7wHeg8B/9AHDhAB/9AHohAB/84HNhEB/84HyhEB/88HXhIB/9AH8hIB/9AHhhMB/9AHGhQB/7wHrhQB/7UHQhUB/9AH1hUB/84HahYB/84H/hYB/84HkhcB/84HJhgB/84HuhgB/9AHThkB/9AH4hkB/84HdhoB/84HChsB/84HnhsB/9AHMhwB/9AHxhwB/60HWh0B/80H7h0B/9AHgh4B/84HFh8B/84Hqh8B/84HPiAB/84H0iAB/88HZiEB/9AH+iEB/84HjiIB/84HIiMB/84HtiMB/9AHSiQB/9AH3iQB/60HciUB/8sHBiYB/9AHmiYB/84HLicB/4MEzisB/8ICYiwB/38H9iwB/8IHii0B/7IHHi4B/9AHsi4B/84HRi8B/84H2i8B/78HbjAB/ygHAjEB/xIGljEB/68EKjIB/zIDvjIB/80BUjMB/7IAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC//4C/AmC/40C4AyC/00GdA2C//4DCA6C/xEDnA6C/xYDMA+C/x0ExA+C/3sGWBCC/+ED7BCC/64DgBGC/64DFBKC/zUFqBKC/9AHPBOC/4QG0BOC/wIEZBSC/zYD+BSC/78DjBWC/ykEIBaC/64DtBaC/64DSBeC/64D3BeC/64DcBiC/8IDBBmC/wgHmBmC/6gELBqC/64DwBqC/64DVBuC/zAE6BuC/wUFfByC/2IDEB2C/08DpB2C/7wEOB6C/64DzB6C/64DYB+C/8kD9B+C/64DiCCC/64DHCGC/x8FsCGC/9gERCKC/64D2CKC/64DbCOC/xAEACSC/ycFlCSC/24DKCWC/0oDvCWC/5wEUCaC/64D5CaC/64DNCmC/1sCyCmC/34CGCyC/5IDrCyC/zEEQC2C/zcD1C2C/50DaC6C/3UE/C6C/64DkC+C/64DJDCC/3MEuDCC/6oGTDGC/2cF4DGC//EDdDKC/3oCCDOC/zMBnDOC/1AAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCAO0DiggCAMEClgwCAH4DDhACACYDXhICAMwF8hICAIAEuhgCAMQCThkCAOAEnhsCAKcCZiECADYFtiMCAMcCBiYCAFgCwicCAKoCVigCAFgCEioCAFgCbjACAGYEAjECABIGljECAK8EKjICADIDvjICAM0BUjMCALIAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCAH0FFBKCAPkCqBKCADEEBBmCAHgFmBmCAH0CHCGCAOICsCGCAKECJDCCAGACuDCCAFsGTDGCAGcF4DGCAPEDdDKCAHoCCDOCADMBnDOCAFAA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUFXhICAYwFuhgCAcQCThkCAeAEZiECATYFbjACAWYEAjECARIGljECAa8EKjICATIDvjICAc0BUjMCAbIAlP+CAYgAKACCAdQAGAeCAcICrAeCAX8C/AmCAT0EkAqCAVkCCA6CAbkDnA6CAWkDFBKCAfkCqBKCAZEC+BSCAUgEBBmCAXgFmBmCAX0CEB2CAWwDpB2CAb4CHCGCAeICsCGCAaECKCWCATADvCWCAesCNCmCAa0CyCmCAdID1C2CAVQEJDCCAWACuDCCAVsGTDGCAWcF4DGCAfEDdDKCAXoCCDOCATMBnDOCAVAA3v8CAikBcgACAgYBYgcCAmMEsgkCAgQERgoCAn4Fvg0CAogCUg4CAk4H5g4CAmYCXhICAhMFrhQCAsoDQhUCAnMDuhgCAsQCThkCAuAExhwCAlgCWh0CAjcGZiECAjYFciUCAoMGfikCAqwGEioCAvsCii0CAjwDHi4CAgoEbjACAmYEAjECAhIGljECAq8EKjICAjIDvjICAs0BUjMCArIAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDAmUC/AmDAocGkAqDAp0CCA6DAosEnA6DAiQEFBKDAusCqBKDApEC+BSDAmUGBBmDAmwFmBmDAn0CEB2DAvkDpB2DAkoDHCGDAtACsCGDAqECKCWDAqwDvCWDApADNCmDAm0DyCmDAmEF1C2DAiUGaC6DAlgCJDCDAmACuDCDAlsGTDGDAmcF4DGDAvEDdDKDAnoCCDODAjMBnDODAlAA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA1AFsgkDA1gCRgoDA30CUg4DA80CXhIDA1gCrhQDA8oDQhUDA3MDThkDA3ECxhwDA1gCWh0DAzcGZiEDA1gCciUDA4MGfikDA6UCii0DAzwDHi4DAwoEbjADA2YEAjEDAxIGljEDA68EKjIDAzIDvjIDA80BUjMDA7IAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDAxAE+BSDA2UGEB2DA/kDpB2DA0oDKCWDA6wDvCWDA5AD1C2DAyUGaC6DA1gCJDCDA2ACuDCDA1sGTDGDA2cF4DGDA/EDdDKDA3oCCDODAzMBnDODA1AA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBHUF9gcDBCAElgwDBI4CDhADBLQCrhQDBMoDQhUDBHMDChsDBH0CxhwDBFgCWh0DBDcGciUDBIMGwicDBI8Cii0DBDwDHi4DBAoEbjADBGYEAjEDBBIGljEDBK8EKjIDBDIDvjIDBM0BUjMDBLIAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBLkHQAiDBKIF1AiDBMUCkAqDBPkCJAuDBFgCuAuDBFgCTAyDBHAC4AyDBK8DdA2DBHsCMA+DBIYCxA+DBOkDWBCDBGMC7BCDBFgCgBGDBFgCFBKDBIUCPBODBFgC0BODBFgCZBSDBIMC+BSDBFEFjBWDBHECIBaDBFgCtBaDBFgCSBeDBFgC3BeDBFgCcBiDBFsCBBmDBGMCLBqDBFsCwBqDBNwDVBuDBFgC6BuDBFgCfByDBFgCEB2DBMYDpB2DBHUDOB6DBFgCzB6DBFgCYB+DBFsC9B+DBFgCiCCDBFgCHCGDBI0CACSDBFgClCSDBFgCKCWDBJwDvCWDBJ0DUCaDBFgC5CaDBFgCeCeDBFkCDCiDBA0EoCiDBGICXCqDBF8C8CqDBFgChCuDBFgCGCyDBFgCrCyDBFgCQC2DBGYC1C2DBBkFaC6DBJcC/C6DBFgCkC+DBFgCJDCDBM4CuDCDBIAGTDGDBGcF4DGDBPEDdDKDBHoCCDODBDMBnDODBFAA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBdAHiggDBbkHHgkDBWcGsgkDBcgFRgoDBXgG2goDBVkGbgsDBUYGAgwDBUYGlgwDBbYCUg4DBY0CDhADBf0CohADBUYGNhEDBUYGyhEDBXEGXhIDBQEG8hIDBTcF/hYDBY4FkhcDBUYGJhgDBUYGuhgDBSQHThkDBfUF4hkDBeIFdhoDBQ0HChsDBeMGnhsDBaoCWh0DBYICFh8DBREDqh8DBUYGPiADBUYG0iADBWoGZiEDBTYFtiMDBdQCciUDBaICLicDBdwCwicDBVUGVigDBVwCOisDBUkDzisDBdAF2i8DBecEbjADBRcHAjEDBRIGljEDBa8EKjIDBTIDvjIDBc0BUjMDBbIAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBdAHuAuEBdAHTAyEBXoEWBCEBQEF7BCEBdAHgBGEBdAHFBKEBdAHqBKEBU8HPBOEBWcC+BSEBVkCtBaEBYMCSBeEBYIH3BeEBdAHcBiEBdAHBBmEBdAHmBmEBdAHLBqEBdAHwBqEBdAHVBuEBVwEYB+EBR4F9B+EBdAHiCCEBdAHHCGEBaQHsCGEBaECeCeEBcQEDCiEBWcChCuEBdkDGCyEBaECkC+EBVsCJDCEBd4GuDCEBaoGTDGEBWcF4DGEBfEDdDKEBXoCCDOEBTMBnDOEBVAA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBrsHAgwEBrQHlgwEBngDUg4EBjoDDhAEBtEDohAEBrsHNhEEBrsHyhEEBrsHXhIEBrsH8hIEBgUGhhMEBlQCrhQEBlMCQhUEBlICahYEBlwC/hYEBkwGkhcEBrsHJhgEBrsHuhgEBrsHThkEBrsH4hkEBrsHdhoEBrsHChsEBq8HnhsEBmUDWh0EBicDFh8EBukDqh8EBrsHPiAEBrsH0iAEBrsHZiEEBv8F+iEEBocCjiIEBn8CIiMEBn8CtiMEBqEDciUEBlsDLicEBqkDwicEBjIEfikEBtcCzisEBm4GYiwEBmoCHi4EBloCRi8EBlIC2i8EBrsFbjAEBhUHAjEEBgIGljEEBqMEKjIEBioDvjIEBskBUjMEBrAAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBhcHTAyEBhcH4AyEBg4FdA2EBscDCA6EBhQFnA6EBucEMA+EBscDxA+EBjsFWBCEBhcH7BCEBhcHgBGEBhcHFBKEBhcHqBKEBhcHPBOEBmkG0BOEBhkEZBSEBg4E+BSEBkAGjBWEBgEEIBaEBigEtBaEBocGSBeEBhcH3BeEBhcHcBiEBhcHBBmEBhcHmBmEBhcHLBqEBhcHwBqEBhcHVBuEBhcH6BuEBgEFfByEBscDEB2EBiEFpB2EBtoEOB6EBscDzB6EBkkFYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBtEGRCKEBmIG2CKEBmIGbCOEBosGACSEBigFlCSEBscDKCWEBv8EvCWEBv0EUCaEBscD5CaEBiUFeCeEBhcHDCiEBvQEoCiEBnkENCmEBokEyCmEBs0FXCqEBnkE8CqEBnkEhCuEBvYFGCyEBqYGrCyEBkAEQC2EBu4D1C2EBhsGaC6EBiME/C6EBgQEkC+EBkYGJDCEBtUGuDCEBgwGTDGEBucE4DGEBpMDdDKEBj8CCDOEBhcBnDOEBkgA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB/cF+iEEB/cFjiIEB/cFIiMEB/cFtiMEB/cFSiQEB/cF3iQEB/cFciUEB/cFBiYEB/cFmiYEB/cFLicEB/cFwicEB/cFVigEB/cF6igEB/cFfikEB/cFEioEB/cFpioEB/cFOisEB/cFzisEB/cFYiwEB/cF9iwEB/cFii0EB/cFHi4EB/cFsi4EB/cFRi8EB/cF2i8EB+wFbjAEB3cFAjEEB6IEljEEB5MDKjIEB3ECvjIEB2ABUjMEB4gAlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB48ERCKEB48E2CKEB48EbCOEB48EACSEB48ElCSEB48EKCWEB48EvCWEB48EUCaEB48E5CaEB48EeCeEB48EDCiEB48EoCiEB48ENCmEB48EyCmEB48EXCqEB48E8CqEB48EhCuEB48EGCyEB48ErCyEB48EQC2EB48E1C2EB48EaC6EB48E/C6EB48EkC+EB48EJDCEB2QEuDCEB+MDTDGEBycD4DGEB0wCdDKEB3IBCDOEB7MA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECBAD+iEECBADjiIECBADIiMECBADtiMECBADSiQECBAD3iQECBADciUECBADBiYECBADmiYECBADLicECBADwicECBADVigECBAD6igECBADfikECBADEioECBADpioECBADOisECBADzisECBADYiwECBAD9iwECBADii0ECBADHi4ECBADsi4ECBADRi8ECBAD2i8ECAsDbjAECM8CAjEECGECljEECNYBKjIECEEBvjIECLUAUjMECEYAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCK8BRCKFCK8B2CKFCK8BbCOFCK8BACSFCK8BlCSFCK8BKCWFCK8BvCWFCK8BUCaFCK8B5CaFCK8BeCeFCK8BDCiFCK8BoCiFCK8BNCmFCK8ByCmFCK8BXCqFCK8B8CqFCK8BhCuFCK8BGCyFCK8BrCyFCK8BQC2FCK8B1C2FCK8BaC6FCK8B/C6FCK8BkC+FCK8BJDCFCJ8BuDCFCG8BTDGFCCoB4DGFCNkAdDKFCIgACDOFCEIAcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZwA+iEFCZwAjiIFCZwAIiMFCZwAtiMFCZwASiQFCZwA3iQFCZwAciUFCZwABiYFCZwAmiYFCZwALicFCZwAwicFCZwAVigFCZwA6igFCZwAfikFCZwAEioFCZwApioFCZwAOisFCZwAzisFCZwAYiwFCZwA9iwFCZwAii0FCZwAHi4FCZwAsi4FCZwARi8FCZwA2i8FCZsAbjAFCY8AAjEFCXkAljEFCV0AKjIFCUAA"},ai_vis:{1:"nAxoBQANogWcDNwFOAyiBTgMLwWcDPUEAA0vBcIRaAUkEqEFwhHZBWARoQVgETAFwhH3BCQSMAVxF2gF0xehBXEX2QUPF6EFDxcwBXEX9wTTFzAFUhpoBbYaogVSGtwF7hmiBe4ZLwVSGvUEthovBbEB0QGyADgBkQRoAUMBpwEgAngFLgJ2BLoDdQOYBPYACQQVAfUBvAMiBYQAggbaAQkEvAO3BUQATgECA3IEKgCpAQwEJAFKAZgBsAK4BT8C5ANEAoMGlgRcAsADSQRzAF4BZAKdA4gCIgaXAG0DywGaA84DHgbLBOkEOwHlAIwANwPPBGQCFALdBDAAuAW4A2wBWQMGAUgCfQMnBM4DbgQxA3kBggYrBJMDHgL0AXwBDANTBEgFKwDQAJIBBQHrAIYGzwAiBgsB7gDrAbkFxgDHAngBIALPASgBrAIdBogFAwXeACgEYQOIBl0COQQMAmECzgS4BSgElwN8AcwEnwGvBJEAhQZVAYIGvwMTAhkEGgYPAwgCGwVvAi0FVQGZAPUDuwL/ASkCjARPAvcDdQFNBD0BxgFpBNgDGQMcBvEDigGyA8EALgDdA9UBgwbZAhIG5AHqAcQEOgTIAJIBYQF6AhoEdQN4BbYFdQWRAsUBRwOVA7oBBgMwATUA/gGfAsoCcgUcBl8EogTyAdkCrAS3BQQFHQYxBTEEbwJrBLICZQM7AxsGgQOTAnIEsgFHAj4CYgMdBqECugVBAcgCBgVcAnkBJAMrBXYB/QAeBi4AyQIUAtcBYQOtA8gEggZOA4ID4QIoA/IDUQArALYFwQJmA4EELgMVAuoDFAQoBj4CjAMcBbQFvAFEBAgDHwICA7gFlgR0AIQAkwDeAIMGBAWEBnUFdgKHBYYGRQD/AsYBHgOGBUsErwFaAQUCIAZ+AbcFQAPOEhUEuhVNAA0VcAAiE38CBBUXAI0W3QEjFjUDrBQwABwTEQPDFRgCPhbPAE8UeAOUEzAFzRLKApwTlAFvFZUA5RM3A60UmwP1FR4BbxWtA5ETYgJiFLsAphQPBM4S5AHOEi0FbBU6A8oSUwK+FXgCgRM5A50V0gJoEzMBZxYmARYWfgE0FpADLBN7Aw4VKQTIEkIDoBVcAdwV4QO6FKYALhMXAs4VGgOVExIElRN2BLMT0wJxFQcBEBSSAAAUlAO6FbkByRL+AGIVKgBzFhQDExM5AckSdwGUE4QFoBPaAEsU4QMyE+QDyBM7ATETpwHNEoUFMBN5BTITSwTOEnYEBBTsAAgWgQAXFsMClBOmA8wSLwDNEq8DJxZUAsUVyABbFFMAgRaBASwTPwAwE8QAhxOCAHcVEQQJFdIDMhOvBJAT9gHREpQAgxanApUT1QQcFc8AzhLTBDETEgVYE8kCjRY/Ao8TKgAnFuYByRV9AxQVdQN6GDQA3xh2AEQZNAB7GJ0A3hjWAEQZnQB7GAgB3hg9AUMZBAF7GHQB2ximAUMZZAF9GN0B4hgTAj8ZvwF8GEgC2hiBAj8ZaAJ7GLQC3RjrAkEZwQJ7GB8D3RhUA0MZHwN7GIsD2xi9A0EZfgN8GPQD4hgpBEAZ1gN9GF0E3BiXBEAZewR8GMYE3hgDBUEZ0gR9GCsF4Bh0BUEZLQV9GIUFQxmFBd8YIwBJGSkESRkTAlYemAK2GlQBbRz2AtEbfQCTHs4BURqHALIaVwPsHTf/8RkUBHYaMAAfHLYANiA2AbcaIwLsHBgA1B8mArIfxQApIE0DYR/z/8AeRgDvGeQCGR5eA68eCv+wHWgDVR54AfYemgCoG6oEPx2JAzMe3wFLHTkA+iBkA1AeHf/xGSYCphs/AVYaXALxHv4AbhxUAfQevP62HmYBuB/PAREeQwLDGjEAhRwkABIfWQFdIIsBzxyVA50e6wK3HnX/9hszAtceIQJTGpYBzx8IAAkgqwFbGhIEbhxfA9McFARRGt8AkSBcA1EaOQFrHK4E8B2mAkof8f4nH0EAqxtbA0oalQNTIJICDSDpAnUg5QHjHGsAIxxCAKQb7wJvHLkBdRyRAt8d6v6cHrEApxuBAh0ceAK3GroB7hloAXkc9QDmHuD/3xk1AI0fWwBpHxAB8BmCAiYaMgDPHQgD7hmeALoehgKxILwDpxs/BIEfR/81Ha0AgB5PA48dyQPPHRoEphumAacbEgVYHR8EDB84/9sgBgMYINIABRzOAqEbDwL0Hr0BoRrBA/odvgO2GvIAVhr4AbUakwBjHrQDWhuYA20cFQXvGbMDARuhAz8hGwQsHqD+rhvaALUa8wJTGsAC8B+GAg4cDARGILEDfx4TAUEbCwRrHCMCGh3cA3Ic0gMyH5b/Th+wAGggEwTVIBkECxwwA+0ZBAE3HvsCCxzcAY4eov6jH3EBDRycAw0cFwF1HjQCChyDBNkfKgG3GowCeRyIABshwAP0H24AQB4VBC8gJQKqH6T/rhvTA9UaFwSYIEUCuiCmAr4dnv5tHEMEURonAwocewEJHAMF0BzDAHMg+ALuGUoD7xnJAboQrwCcDw8EKRCoAD0PsAMNDisCFxARAXQOAAJ0D5IAkw9fAlgObQI7Dx4EmRCWAwAQ/wOyDpcCEhA5AN0NFgHFDqADzw9zAOYQdwHDD6kBbxAZAgMOKAPGDZEDPg8gApsN0ALpDiQAYQ7iAscOOwILDuEDew0SAbcPmwN+DtkAchCoAXMOSgMFDrUCFRBuAcQQ2QHYDhMEdRDqAKQNvwBCDh4BxBA5AwEQRwMaENwBLQ5FAM8PygAgD3UCbhBsABwPiwBbEDkDsg8GAkUQwAPhEBABvA1tAkcPIgAVDsUA6Q7iAVsPywGODi0AZA6GAMYOmQBzDgAEQg6VA6UPIQAHEEMC4Q15AJgNNQOBEEkBAQ3lARoJUgOdDCgCOQm5AZ8MhwI8DCkAfAkYAqIMuAM9Ce8CsgrNAbAMGgQ0DH0AqAhuAw0L3gH3CGYBcAoRAgMNMQDFCgEBXgrqAIcJ6ADCDNcAOQyCAjgMTwOQDI8AWgmDAkgLsAOjCsgCxQgRA54MTwMlC0UD9whtApwKkgAyCzgCAQ20AvIKAgQCDY8DjgpaARkJGgLRCNQBmwmuAYYMdQGoCEMCvgouA5ELWQOeDOgCDw0JAQENSwIzDNgAoAzKAQML0wI5DK8D9AsVBFsIKQPHDDsB9AkuAFMMEwTtCnEBuglGAaMMMQA2CJ4DCQgQBJUIyAMuCkYBWQlRAe4IvgJMCq0Bbwv3AkALGAS0C7cDLwxHAR8J+ACCCm4CAQ0fA0gJjQBMC5UCOAzrAjgMGAICDZQAbAoxADYMsgF4CS4A8QnpACkKigDdCpcDAAm1A90IFgQCDYEBuAmIANsKVAIHDQYEeAwJAWwIGASXCxUEhQi1AloRNAC/EXsAJBI0AFsRnQC/EdgAJBKdAFsRCAG/ET0BIxIIAVwRdAG/EagBIhJ0AVwR3QG+ERQCIhLdAVsRSAK/EX8CIxJIAlwRtAK/EeoCIhK0AlwRGgO/EVEDIhIbA1wRegO+EbQDIhJ6A1wR0gO+ERYEIRLPA78RJgAiEh8EWxEhBAkXNABuF3sA0xc0AAoXnQBuF9gA0xedAAoXCAFuFz0B0hcIAQsXdAFuF6gB0Rd0AQsX3QFtFxQC0RfdAQoXSAJuF38C0hdIAgsXtAJuF+oC0Re0AgsXGgNuF1ED0RcbAwsXegNtF7QD0Rd6AwsX0gNtFxYE0BfPA24XJgDRFx8EChchBA==",2:"5AywBVQMsAVUDCAF5AwgBQgSrwV7Ea8FexEiBQgSIgW3F68FKhevBSoXIgW3FyIFmhqwBQoasAUKGiAFmhogBbsFNAR8BkAA+wQ4AMwFbgV1BEgB0AVWAS8CkQO7BZYD1gXZAYsDDgTFASwDHAanAh4DXATPAnEFwQEhApECiwHzA08CqgO6AoMGggOLBTwAfAMMAuAArAHAA28EBQLtBHIDLQMeBNEBRAGKAm4GPwK9AfsDIAFDAXEGbQXQBc8A3wGcAhcFrAAhBg4FIAY+A4YBiwOsBL4BbgRBAFsCBwRWAgICcwG4AQUGSQC5BfYCAQKTAWsGuwEmAg0DNQTHADgDwAOGAoAEHgONARUBHwIBBNkDCAPmBIcC/wS5BdEEnwORAZoAtACxA4gD5QQyAY4D5wTnAXIEaQY8AYMG3gJaADwASgTCAmoGwQCnBLkA6AICAtAAQgA+Ab8AigExAYMGJwQhBt0DhQbLBH4EQAKzACYBHAQ9AzkCbgUKBEoBIgZ7BF0DaAVYAQEDxAVXAjkBRgB8EwoFohOPAboUmAPAFQICexOaBKATswJMEywDhxYNAioUlQN+FD8AjRVLADsWBQHlEnoE0xJUAXkTrAMEFvIClhX4ALMVmgI9FYcDSxMhAZEVLgN/FqkCHhayAeUSQQB4EyQC2BJjAv0VkgDYEugBfBN4BZYV9AM1E6sBthVtAeYS9QQIFS4AfRZ3ATQTogJvE6QAKBSpAPwVnwN/FP8DfBMkBFkWOwPnEv0DDBUSBB8WVQLlEnAF0hL2AnoTNgDfEoEDsRSnANATBgHPEzgDMBW5AN0SxgCNGEIA3BiqAIEY4gAlGTIBlhhkASwZrwGVGOcBKhkvApUYbgIrGbEClRjyAisZLwOUGHEDJhmoA5MY8APmGF0Efxh7BO0Y7gSBGP4E7Bh0BSoZOQCBGHUFShlYBUcZuQBHGbIEPhkcBDsgNAPvIIgD3R7AAVkcigRiHLoDPBxHANYeeP/ZHWcDqBs2Ak0e2AFAGvICwiAEA7scLgBfG5gDMB/D/54a5QF9HiL/0x/UAQoaGQLPG48AZR84/6cbpAFlHz4AoR7GAEUatAC8G4sE+Rn5A28cBwXnGVwAyRspA2sctAEcIMUC9xmdAqUcsgDsGVQDrx/C/wkcYQETHCMExR0FBIobEgQpHNMAIh2pALAa4ACXGl8BCByIAokf1AD4H08CIyEIBKgbvgKxGv8C/RkOAfMd4wKtGxAB4B9aADwgcAGWIH4CBBsJBFsagwMHHPMBChz9BA8g5wD8HtX+Zh5dA3oeUQGaGm8CaiD3AWkdngOsHBYEIB5fAmEczwJyHC4B1hqPA4ogDAR9GggEFh+nAEcaMgBrHEAC5BycA9cdqv5YHEMDtR5JAqUbBwXkG6UDrR9UAbMaTAD3HR3/ix7SAgYfNQFsHqX+Ox02ANYeLgBaIKMDQh7wAzgdDgQIGpQBCw7CAnwQlACMEPQBNw4CAdEPjQMfEJIBDxAqAqMPywGGD00C7A2uA4MPKgCcDQEBPBAbAakOqQDMEIUBChD2A7QQRANYDkoAiw4MAuUNjwCLDxYEgw6ZAs0QAQEIDj0C+w4aBG8QrQMMEEcAGA/qAaoNNwP/DmcC6A4qANkPtQBwDn4DVQ+xA2cO/QMqEDgDog2nAtgOqwNDDiADQQ+PAFIMqALpDAIEXAqgAScIEgRiCCUD6QquAVAMUgDDCjQBrwkaAR0LIQL1CJMCjwqgAmQLKAM2CKADjQmPAY4IoAKcCJ8Dkwq5ANEKEQPrCoQC+giiAXUJQgBRDCEC9QmtAIUKGwK8Cw8EVgwPBFAMkAHOCBsCFwsQBDYJ/gLmDEIAZgkAAlkJdALxCTcA5QzLAMkIDQQLCY0DUgyfA00LsgPoDH4D5gzkAaoLkQPnDHACbQpEAOgM+QIiCSkBTwz1AMwIGgNSCbMAOQojAVALsAJSDCgD4gqMA+UMVwFsEUIAuxGoAGER4gAEEi8BdRFkAQoSqwF0EecBCRIqAnQRbgIJEqoCdBHyAgkSIwN0EXUDDBKTA1gR/wO6Ef8DCRI4ACYSuAAiEgoEGxdCAGoXqAAQF+IAsxcvASQXZAG5F6sBIxfnAbgXKgIjF24CuBeqAiMX8gK4FyMDIxd1A7sXkwMHF/8DaRf/A7gXOADVF7gA0RcKBA==",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AAB+iEA/OwAjiIA/McAIiMA/JgAtiMA/GcAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/DQCRCKB/PEB2CKB/JABbCOB/CIBACSB/LQAlCSB/FYA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/cgD+iEB/XkDjiIB/e4CIiMB/T8CtiMB/YUBSiQB/dgA3iQB/VEAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VoFaAmB/VoF/AmB/VoFkAqB/VoFJAuB/VoFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/UcFOB6B/SEFzB6B/UUFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/SIFRCKB/YUE2CKB/aUDbCOB/aQCACSB/aQBlCSB/cgA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/qwGiggB/qwGHgkB/qwGsgkB/qwGRgoB/qwG2goB/qwGbgsB/qwGAgwB/qwGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/mAGWh0B/oID7h0B/pACgh4B/o0CFh8B/nkDqh8B/sQFPiAB/qwG0iAB/qwGZiEB/pwG+iEB/hIGjiIB/h8FIiMB/u4DtiMB/qkCSiQB/noB3iQB/o0AlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/pAHQAiB/pAH1AiB/pAHaAmB/pAH/AmB/pAHkAqB/pAHJAuB/pAHuAuB/pAHTAyB/pAH4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/hcD9B+B/sYEiCCB/pAHHCGB/pAHsCGB/kEHRCKB/mMG2CKB/icFbCOB/rsDACSB/lIClCSB/hoBKCWB/kQA3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/9AH9gcB/9AHiggB/9AHHgkB/9AHsgkB/84HRgoB/84H2goB/9AHbgsB/9AHAgwB/84HlgwB/84HKg0B/84Hvg0B/9AHUg4B/88H5g4B/5kHeg8B/5gHDhAB/88HohAB/9AHNhEB/84HyhEB/84HXhIB/84H8hIB/84HhhMB/84HGhQB/9AHrhQB/7EHQhUB/6YH1hUB/9AHahYB/9AH/hYB/84HkhcB/84HJhgB/88HuhgB/84HThkB/84H4hkB/84HdhoB/84HChsB/88HnhsB/9AHMhwB/8sHxhwB/w4HWh0B/2ACPiAB/5QE0iAB/9AHZiEB/70H+iEB/xsHjiIB//8FIiMB/5kEtiMB/x0DSiQB/7sB3iQB/6UAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC/9AHQAiC/9AH1AiC/2gFaAmC/64D/AmC/64DkAqC/64DJAuC/yEGuAuC/4IETAyC/64D4AyC/64DdA2C/08ECA6C/78EnA6C/1IDMA+C//wCxA+C/1YDWBCC/84E7BCC/zoEgBGC/64DFBKC/64DqBKC/64DPBOC/64D0BOC/7QDZBSC/+0D+BSC/xgDjBWC/5gDIBaC/8QFtBaC/+ADSBeC/64D3BeC/64DcBiC/64DBBmC/64DmBmC/9YDLBqC/64DwBqC/64DVBuC/0oF6BuC/54EfByC/0QDEB2C/0EDiCCC/3wFHCGC/9AHsCGC/34HRCKC/5kG2CKC/1IFbCOC/9sDACSC/2UClCSC/yMBKCWC/0cAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCANAHiggCAKgFbgsCAJgEvg0CAF8CohACAGECahYCACIDnhsCAG8C7h0CAAgD0iACAI4GZiECAL0H+iECABsHjiICAP8FIiMCAJkEtiMCAB0DSiQCALsB3iQCAKUAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCALkHQAiCALcG1AiCAFgCJAuCAI8CuAuCAGgCVBuCAFgCOB6CAFgCiCCCAIwCHCGCAGMHsCGCAH4HRCKCAJkG2CKCAFIFbCOCANsDACSCAGUClCSCACMBKCWCAEcA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUF9gcCAX8HiggCAaICbgsCAUQD7h0CAaoC0iACAT8DZiECAbkH+iECARsHjiICAf8FIiMCAZkEtiMCAR0DSiQCAbsB3iQCAaUAlP+CAYgAKACCAdQAGAeCAcICrAeCAbkHQAiCAWcDuAuCAWgCdA2CAVkCCA6CAVgCnA6CAVkCZBSCAacD+BSCAT8DEB2CASQDpB2CAXIDHCGCAT4EsCGCAX4HRCKCAZkG2CKCAVIFbCOCAdsDACSCAWUClCSCASMBKCWCAUcA3v8CAikBcgACAgYBYgcCAnUF9gcCAnUEGhQCApACrhQCAj0HQhUCAmECWh0CAoEEZiECAlUF+iECAhsHjiICAv8FIiMCApkEtiMCAh0DSiQCArsB3iQCAqUAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDApsF/AmDApsC7BCDAlgCZBSDAqAE+BSDAgkEEB2DAiQDYB+DApsCsCGDAjUGRCKDApkG2CKDAlIFbCODAtsDACSDAmUClCSDAiMBKCWDAkcA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA3UF9gcDA1gCsgkDA2AC5g4DA2wCeg8DA88CrhQDA68CWh0DA1gCFh8DA2kCZiEDA3wC+iEDA6sGjiIDA/8FIiMDA5kEtiMDAx0DSiQDA7sB3iQDA6UAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDA5wC/AmDAwcFYB+DAwEFsCGDAwsDRCKDA5MG2CKDA1IFbCODA9sDACSDA2UClCSDAyMBKCWDA0cA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBFwDsgkDBF8ERgoDBJwDahYDBGICFh8DBG4Eqh8DBJID+iEDBMcDjiIDBP8FIiMDBJkEtiMDBB0DSiQDBLsB3iQDBKUAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBFwCQAiDBFgC1AiDBFgCaAmDBEcD/AmDBIIHkAqDBM0CJAuDBFgCuAuDBFgCTAyDBFgC4AyDBFgCdA2DBKkCCA6DBO8CnA6DBFgCxA+DBFgCWBCDBPgC7BCDBJQCgBGDBFgCFBKDBFgCZBSDBG0CjBWDBFkCIBaDBKsDtBaDBGECSBeDBFgC3BeDBFgCLBqDBFgCwBqDBFgCEB2DBFgCpB2DBFgCOB6DBFgCzB6DBEsDYB+DBHkH9B+DBMQCiCCDBFgCHCGDBFgCsCGDBGECRCKDBNwF2CKDBFIFbCODBNsDACSDBGUClCSDBCMBKCWDBEcA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBUYGiggDBUYGHgkDBVMGsgkDBc8HRgoDBbMH2goDBUcGbgsDBcgEvg0DBWQEUg4DBbMG5g4DBdoFeg8DBdgFDhADBbIGohADBTMEGhQDBXoCrhQDBQAGQhUDBdsF1hUDBf8GahYDBVYDWh0DBQcG7h0DBUYGgh4DBVQGFh8DBc8Hqh8DBa8HPiADBUYG0iADBUYGZiEDBTcG+iEDBckGjiIDBf8FIiMDBZkEtiMDBR0DSiQDBbsB3iQDBaUAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBQIHuAuEBVgCCA6EBa8GnA6EBdAHMA+EBdAHxA+EBdAHWBCEBYIGZBSEBdUE+BSEBdAHjBWEBdAHIBaEBYYFVBuEBVoC6BuEBVgCfByEBVgCEB2EBaoDpB2EBdAHOB6EBdAHzB6EBdAHYB+EBdAH9B+EBdAHiCCEBdAHHCGEBdAHsCGEBX4HRCKEBZkG2CKEBVIFbCOEBdsDACSEBWUClCSEBSMBKCWEBUcA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBqYFAgwEBlICvg0EBkoFUg4EBrsH5g4EBrsHeg8EBrsHDhAEBrsHohAEBhsFXhIEBlIC8hIEBn8ChhMEBn8CGhQEBlcDrhQEBqYHQhUEBrsH1hUEBrsHahYEBjkEJhgEBnMCuhgEBn8CThkEBn8CChsEBnMCnhsEBh4GMhwEBh4GxhwEBkEGWh0EBrsH7h0EBrsHgh4EBrsHFh8EBrsHqh8EBrsHPiAEBrsH0iAEBrsHZiEEBqgH+iEEBgkHjiIEBu8FIiMEBo0EtiMEBhUDSiQEBrYB3iQEBqQAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBiwGTAyEBswD4AyEBrcDdA2EBv4FCA6EBhcHnA6EBhcHMA+EBhcHxA+EBhcHWBCEBhcH7BCEBuUFgBGEBqwDFBKEBtQDqBKEBkMGPBOEBmIG0BOEBmMGZBSEBhcH+BSEBhcHjBWEBhcHIBaEBhcHtBaEBmcFSBeEBokD3BeEBiEEcBiEBmIGBBmEBmIGmBmEBmEFLBqEBogDwBqEBiQEVBuEBrEG6BuEBhcHfByEBhcHEB2EBhcHpB2EBhcHOB6EBhcHzB6EBhcHYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBs0GRCKEBv0F2CKEBtQEbCOEBoADACSEBi0ClCSEBggBKCWEBkAA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB+gF+iEEB20FjiIEB5QEIiMEB4MDtiMEB2ACSiQEB1IB3iQEB34AlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB18ERCKEB9kD2CKEBxsDbCOEB0ACACSEB2YBlCSEB6oA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECAkD+iEECMoCjiIECFoCIiMECM4BtiMECDkBSiQECK4A3iQECEEAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCJ0BRCKFCGwB2CKFCCUBbCOFCNUAACSFCIQAlCSFCD8AcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZoA+iEFCY4AjiIFCXgAIiMFCVwAtiMFCT4A"}},Ru={1:2.42,2:3.12};var Iu=6,wo=2*Math.PI/Iu,ur=8,cl=.95,hl=.1,ll=.1,xv=`attribute vec4 aD; varying vec2 vU; varying vec4 vC; varying float vR;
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
void main(){ float age=uAge-(vQ.x-uX.x)*uX.y-h21(floor(vQ/3.1))*${hl.toFixed(2)}, a=smoothstep(-uPx*.55,uPx*.55,sdAt(vQ))*smoothstep(.07,.03,age); gl_FragColor=vec4(vec3(${Vn.toFixed(4)}),1.)*a*uOp; }`,yv="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Fu=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return new Int16Array(t.buffer)};function _v(i,e,t,n,s){let r=e.head.ink,a=Du[n],o=Fu(a[s]),c=Fu(a.sea),l=o.length/2,f=c.length/3,u=l+f,h=C=>({value:C}),p=new Float32Array(u*4),A=11,m=(C=1,k)=>{A=A*16807%2147483647;let W=A/2147483647;return k===void 0?W*C:C+(k-C)*W};for(let C=0;C<f;C++)p[C*4]=c[C*3]/20,p[C*4+1]=c[C*3+1]/20,p[C*4+2]=c[C*3+2]/2e3,p[C*4+3]=m();for(let C=0;C<l;C++){let k=(f+C)*4;p[k]=o[C*2]/20,p[k+1]=o[C*2+1]/20,p[k+2]=0,p[k+3]=m()}let v=new pn;v.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),v.setIndex([0,1,2,0,2,3]),v.setAttribute("aD",new zt(p,4)),v.instanceCount=u;let d={uPx:h(1),uOp:h(1),uAge:h(0),uX:h(new st(r[0],cl/(r[2]-r[0])))},b={...d,uT:h(0),uDot:h(Ru[s]),uScan:h(-1e4),uAmp:h(7.6),uBlack:h(1),uRing:h(Array.from({length:ur},()=>new ct(0,0,0,0))),uPtr:h({x:0,y:0,z:0})},B=e.sdf?It(bn(r[0]-4,r[1]-3,r[2]+4,r[3]+3),ei({...d,tSdf:h(e.sdf),uSdf:h(Ki(e))},bv,yv)):null,S=It(v,ei(b,Av,xv));S.renderOrder=1;let D=ll+cl+hl+1,M=[r[0]-34,-78,r[2]+70,138],g=()=>({t:0,rings:[],next:.5,scan:-1,last:0,px:0,py:0,on:0,rx:-1e3,ry:0,wait:0,once:!1,turn:0}),E=g(),L=(C,k,W)=>{E.rings.length>=ur&&E.rings.shift(),E.rings.push({x:C,y:k,r:0,w:W})};return{build:D,cool:1,lead:.3,mode:"deflate",tail:0,pivot:B?[B,S]:[S],flat:[],reset(){A=97,E=g(),b.uBlack.value=1,b.uScan.value=-1e4,b.uRing.value.forEach(C=>C.set(0,0,0,0)),b.uPtr.value.z=0},busy(){return!i.calm},settle(){b.uBlack.value=0,E.t0=-9,E.t=2.2,E.next=3.2},hello(){E.t0=E.at,E.next=2.4},reach(){return M},dirty(){return E.once?[]:null},update(C,k){let W=!!C.still,G=C.t,U=C.ptr;if(d.uPx.value=1/Math.max(.05,i.pr*C.s),d.uOp.value=C.exiting?1-C.ink:1,W){E.once=E.drawn,E.drawn=!0,d.uAge.value=1e3,b.uT.value=2.2,B&&(B.visible=!1);return}E.at=G,d.uAge.value=G-(E.t0===void 0?ll:E.t0),B&&(B.visible=G<ll+cl+.3),E.t+=k,b.uT.value=E.t;let K=U.on&&!C.exiting,ie=1-Math.exp(-k*16);if(K&&E.on<.02&&(E.px=U.x,E.py=U.y),E.px+=(U.x-E.px)*ie*(K?1:0),E.py+=(U.y-E.py)*ie*(K?1:0),E.on+=((K?1:0)-E.on)*(1-Math.exp(-k*(K?9:4.5))),Object.assign(b.uPtr.value,{x:E.px,y:E.py,z:E.on<.004?0:E.on}),E.wait-=k,K&&E.wait<=0&&Math.hypot(U.x-E.rx,U.y-E.ry)>34&&(L(U.x,U.y,E.rx<-900?1:.72),E.rx=U.x,E.ry=U.y,E.wait=.16),K||(E.rx=-1e3),G>D){let q=E.t%Iu,ae=E.f;if(E.f=q,ae<.5&&q>=.5&&(E.scan=0),ae<3.1&&q>=3.1&&!K){let $=Math.floor(l*.37);L(o[$*2]/20,o[$*2+1]/20,1)}}E.scan>=0&&(E.scan+=k/1.25,b.uScan.value=go(r[0]-60,r[2]+110,E.scan),E.scan>=1&&(E.scan=-1,b.uScan.value=-1e4)),E.rings=E.rings.filter(q=>(q.r+=215*k,q.w*Math.exp(-q.r/150)>.02));for(let q=0;q<ur;q++){let ae=E.rings[q];ae?b.uRing.value[q].set(ae.x,ae.y,ae.r,ae.w*Math.exp(-ae.r/150)*Dt(ae.r/14)):b.uRing.value[q].w=0}},dispose(){v.dispose()}}}var Pu=i=>({kind:"dots"+i,flat:!0,tex:[],make:(e,t,n,s)=>_v(e,t,n,s,i)}),F_=Pu("1"),Lu=Pu("2");var ul=1.75,Ts=2.3,Uu=.5,Ev=30,Mv=.3,wv=48,Nu=`
uniform vec2 uIgn; uniform float uBurnR;
float burnD(vec2 p){ return distance(p,uIgn)+(fbm2(p*.07)-.5)*46.; }
`,Cv=jt+fi+Nu+`
uniform sampler2D tPrev; uniform vec4 uR; uniform vec2 uRes, uWind; uniform float uT,uDt,uPow,uGust,uFresh,uOut,uCeil,uSmk,uLow,uTall,uOpen; uniform vec3 uPtr; varying vec2 vUv;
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
  // a word with an e and an \u015F has edges that face up inside its letters: a flame on those closes the letter, so there it is only an ember
  top*=mix(1.,mix(.12,1.,smoothstep(36.,46.,p.y)),uOpen);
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
}`;function Bv(i,e,t){let n=e.head.ink,s=i.phone?.7:1,r=new ct(n[0]-44,n[1]-10,n[2]-n[0]+88,n[3]-n[1]+10+108),a=Math.ceil(r.z*s),o=Math.ceil(r.w*s),c={uIgn:{value:new st(n[0]+14,2)},uBurnR:{value:0}},l={tSdf:{value:e.sdf},uSdf:{value:Ki(e)}},f={value:new oe},u={value:0},h={value:0},p={value:null},A={value:r},m=new Ss(i.renderer,a,o,Cv,{...l,...c,uR:A,uRes:{value:new st(a,o)},uT:t.uT,uDt:{value:.016},uPow:h,uGust:u,uFresh:{value:1},uOut:{value:0},uCeil:{value:1e4},uSmk:{value:1},uLow:{value:0},uTall:{value:0},uOpen:{value:e.head.key==="musteri"?1:0},uPtr:f,uWind:{value:new st}}),v={...t,...c,uPow:h,uEmber:{value:0},uAsh:{value:0},uGust:u,uPtr:f,tFire:p,uR:A},d=It(e.geo,xo({color:16777215,roughness:.9,metalness:0},"fire-coal",{u:v,fh:Nu+tu+`uniform float uPow,uEmber,uAsh,uGust; uniform vec3 uPtr; uniform sampler2D tFire; uniform vec4 uR;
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
    }`})),b={value:1},B=It(bn(r.x,r.y,r.x+r.z,r.y+r.w,-1),new Tt({uniforms:{tFire:p,uK:b},transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tFire; uniform float uK; varying vec2 vUv;
      void main(){ float g=texture2D(tFire,vUv).b; float a=(1.-exp(-g*1.5))*.36*uK; gl_FragColor=vec4(vec3(1.,.55,.15)*a,a); }`}),-5),S={tFire:p,...l,uR:A,uT:t.uT},D=It(bn(r.x,r.y,r.x+r.z,r.y+r.w,6.2*2+3),new Tt({uniforms:S,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Sv}),20),M=e.geo.attributes.position.array,g=e.geo.attributes.normal.array,E=M.length/3,L=i.phone?22:40,C=new Float32Array(L*3),k=new Float32Array(L*4);for(let me=0,Ae=0;me<L&&Ae<2e4;Ae++){let He=Math.random()*E|0;g[He*3+1]<.25&&g[He*3+2]<.6||(C.set([M[He*3],M[He*3+1],M[He*3+2]],me*3),k.set([Math.random(),Math.random(),Math.random(),Math.random()],me*4),me++)}let W=new pn;W.setAttribute("position",new _t(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),W.setIndex([0,1,2,0,2,3]),W.setAttribute("aO",new zt(C,3)),W.setAttribute("aR",new zt(k,4)),W.instanceCount=L;let G={...c,uT:t.uT,uPow:h,uW:{value:i.phone?2:1.25},uRise:{value:1}},U=It(W,new Tt({uniforms:G,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:jt+`attribute vec3 aO; attribute vec4 aR; uniform float uT,uPow,uBurnR,uW,uRise; uniform vec2 uIgn; varying float vAge; varying float vK; varying vec2 vQ;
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
        float a=core*(1.-smoothstep(.75,1.,vAge))*smoothstep(0.,.04,vAge)*vK; gl_FragColor=vec4(c*a,a); }`}),21),K=Ii(e,6.5,2.6,-4.2),ie=600,q=0,ae=!1,$=r.y+r.w,V=(me,Ae)=>Math.max(-Ae,Math.min(Ae,me));return{warm:[6.4,7.7,1/30],build:1,cool:.3,lead:1,mode:"deflate",tail:1.2,pivot:[d,D,U],flat:[K,B],tailKeep:[D,U],reset(){m.clear(),h.value=0,c.uBurnR.value=0,q=0,$=r.y+r.w,this.lit=!1},busy(){return!ae},reach(){return[r.x-4,n[1]-44,r.x+r.z+4,$+12]},update(me,Ae){if(!this.lit&&!me.tailing){this.lit=!0;let Ne=me.ptr.on?Math.min(n[2],Math.max(n[0],me.ptr.x)):n[0]+14,ut=me.ptr.on?Math.min(n[3],Math.max(n[1],me.ptr.y)):2;c.uIgn.value.set(Ne,ut),ie=Math.max(Ne-n[0],n[2]-Ne)+75}let He=me.tailing?1:me.wd;ae=!!me.still;let se=Math.max(0,Math.min(1,+i.vars.fire||0)),pe=ae?0:1-tn(Ts,Ts+2.2,me.m),we=tn(Ts+1.4,Ts+4.6,me.m);c.uBurnR.value=ie*Wt(me.m/ul),m.u.uFresh.value=1-tn(ul,ul+.9,me.m),h.value=ae?0:Dt(me.m/.3)*(1-tn(0,.62,He))*(Uu+Mv*se*(1-pe)+(1-Uu)*pe),m.u.uOut.value=me.tailing?0:Math.max(tn(.15,.6,He)*(1-tn(.75,1,He)),.5*pe*(1-pe)*4*tn(Ts,Ts+1,me.m))*Dt(me.m/.6),m.u.uSmk.value=1-.7*we,G.uRise.value=1-.7*we*(1-.6*se),m.u.uLow.value=1-pe;let Le=Ev+wv*se*(2-se);m.u.uTall.value=se,$=n[3]+Le+(r.y+r.w-n[3]-Le)*(1-we),m.u.uCeil.value=we>0?$:1e4,v.uEmber.value=Dt(me.m/.6)*(1-tn(.15,1,He)),v.uAsh.value=1-tn(.3,1,He),b.value=(1-tn(.45,.95,He))*(1-.3*we);let _e=me.ptr.on?1:0;q+=(Dt(me.ptr.sp/700)*_e-q)*Math.min(1,Ae*6),u.value=q,f.value.set(me.ptr.x,me.ptr.y,_e),m.u.uWind.value.set(_e?V(me.ptr.vx*.38,210):0,_e?V(me.ptr.vy*.25,120):0),m.u.uDt.value=Math.min(Ae,1/30),m.step(),p.value=m.tex,K.userData.u.uOp.value=.3*me.infl*(1-me.ink*.6)*(1-.8*h.value)*(me.tailing?0:1)},dispose(){m.dispose()}}}var Ou={kind:"fire",tex:[],make:Bv};var Tv={food1:Au,chase:Cu,moss:Su,fur:Tu,dots2:Lu,fire:Ou};window.W3D={start:i=>cu(i,Tv)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
