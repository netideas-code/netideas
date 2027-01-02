(()=>{var Gl=0,sc=1,Hl=2;var Ys=1,zl=2,bs=3,Dn=0,en=1,cn=2,Hi=0,ys=1,rc=2,ac=3,oc=4,Gn=5;var Ti=100,Vl=101,Wl=102,ql=103,cc=104,js=200,gn=201,Kl=202,Ql=203,Di=204,wn=205,Xl=206,Yl=207,jl=208,lc=209,Jl=210,Zl=211,$l=212,eh=213,th=214,Vr=0,Wr=1,qr=2,ls=3,Kr=4,Qr=5,Xr=6,Yr=7,hc=0,nh=1,ih=2,Rn=0,uc=1,dc=2,fc=3,pc=4,mc=5,gc=6,Js=7;var vc=300,ui=301,Ri=302,Zs=303,$s=304,jr=1e3,an=1001,hs=1002,Nt=1003,Ea=1004;var xc=1005;var Vt=1006,sh=1007;var Hn=1008;var vn=1009,Ac=1010,bc=1011,_s=1012,Ma=1013,zn=1014,Fn=1015,mn=1016,wa=1017,Ca=1018,zi=1020,yc=35902,_c=35899,Ec=1021,Mc=1022,xn=1023,Xn=1026,Jn=1027,wc=1028,Sa=1029,Fi=1030,Ba=1031;var Ta=1033,er=33776,tr=33777,nr=33778,ir=33779,Da=35840,Ra=35841,Fa=35842,Ia=35843,Pa=36196,La=37492,Ua=37496,Na=37488,Oa=37489,sr=37490,ka=37491,Ga=37808,Ha=37809,za=37810,Va=37811,Wa=37812,qa=37813,Ka=37814,Qa=37815,Xa=37816,Ya=37817,ja=37818,Ja=37819,Za=37820,$a=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,rr=36285,ro=36286;var Ps=2300,Jr=2301,Gr=2302,Jo=2303,Zo=2400,$o=2401,ec=2402;var rh=3200;var ao=0,ah=1,In="",Zt="srgb",Ls="srgb-linear",Us="linear",Ft="srgb";var Hr=7680;var oh=519,ch=512,lh=513,hh=514,Cc=515,uh=516,dh=517,Sc=518,Bc=519,fh=35044,di=35048;var Tc="300 es",Sn=2e3,us=2001;function ku(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gu.Float16Array=Float16Array);function Hu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=ds("canvas");return i.style.display="block",i}var fl={},fs=null;function Dc(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function mh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=mh(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=mh(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in fl||(fl[e]=!0,ut(...i))}function gh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vh={[Vr]:Vr,[qr]:Xr,[Kr]:Kr,[ls]:Qr,[Wr]:Wr,[Xr]:qr,[Yr]:Yr,[Qr]:ls},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,Zr=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function zu(i,e){return(i%e+e)%e}function Bo(i,e,t){return(1-t)*i+t*e}function oo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var it=Uc,jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],b=r[a+2],m=r[a+3];if(u!==m||c!==h||l!==p||f!==b){let x=c*h+l*p+f*b+u*m;x<0&&(h=-h,p=-p,b=-b,m=-m,x=-x);let d=1-o;if(x<.9995){let A=Math.acos(x),R=Math.sin(A);d=Math.sin(d*A)/R,o=Math.sin(o*A)/R,c=c*d+h*o,l=l*d+p*o,f=f*d+b*o,u=u*d+m*o}else{c=c*d+h*o,l=l*d+p*o,f=f*d+b*o,u=u*d+m*o;let A=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=A,l*=A,f*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[a],h=r[a+1],p=r[a+2],b=r[a+3];return e[t]=o*b+f*u+c*p-l*h,e[t+1]=c*b+f*h+l*u-o*p,e[t+2]=l*b+f*p+o*h-c*u,e[t+3]=f*b-o*u-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),u=o(r/2),h=c(n/2),p=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*p*b,this._y=l*p*u-h*f*b,this._z=l*f*b+h*p*u,this._w=l*f*u-h*p*b;break;case"YXZ":this._x=h*f*u+l*p*b,this._y=l*p*u-h*f*b,this._z=l*f*b-h*p*u,this._w=l*f*u+h*p*b;break;case"ZXY":this._x=h*f*u-l*p*b,this._y=l*p*u+h*f*b,this._z=l*f*b+h*p*u,this._w=l*f*u-h*p*b;break;case"ZYX":this._x=h*f*u-l*p*b,this._y=l*p*u+h*f*b,this._z=l*f*b-h*p*u,this._w=l*f*u+h*p*b;break;case"YZX":this._x=h*f*u+l*p*b,this._y=l*p*u+h*f*b,this._z=l*f*b-h*p*u,this._w=l*f*u-h*p*b;break;case"XZY":this._x=h*f*u-l*p*b,this._y=l*p*u-h*f*b,this._z=l*f*b+h*p*u,this._w=l*f*u+h*p*b;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nc=class Nc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nc.prototype.isVector3=!0;var ae=Nc,To=new ae,pl=new jn,Oc=class Oc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],p=n[5],b=n[8],m=s[0],x=s[3],d=s[6],A=s[1],R=s[4],T=s[7],F=s[2],C=s[5],g=s[8];return r[0]=a*m+o*A+c*F,r[3]=a*x+o*R+c*C,r[6]=a*d+o*T+c*g,r[1]=l*m+f*A+u*F,r[4]=l*x+f*R+u*C,r[7]=l*d+f*T+u*g,r[2]=h*m+p*A+b*F,r[5]=h*x+p*R+b*C,r[8]=h*d+p*T+b*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*r,p=l*r-a*c,b=t*u+n*h+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/b;return e[0]=u*m,e[1]=(s*l-f*n)*m,e[2]=(o*n-s*a)*m,e[3]=h*m,e[4]=(f*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=p*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var mt=Oc,Do=new mt,ml=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var Mt=qu();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,$r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=ds("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ku=0,ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Qu=0,Fo=new ae,fn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=Vt,a=Hn,o=xn,c=vn,l=i.DEFAULT_ANISOTROPY,f=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ar(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jr:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jr:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=vc;fn.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],p=c[5],b=c[9],m=c[2],x=c[6],d=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-m)<.01&&Math.abs(b-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+m)<.1&&Math.abs(b+x)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,T=(p+1)/2,F=(d+1)/2,C=(f+h)/4,g=(u+m)/4,M=(b+x)/4;return R>T&&R>F?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=C/n,r=g/n):T>F?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=C/s,r=M/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=g/r,s=M/r),this.set(n,s,r,t),this}let A=Math.sqrt((x-b)*(x-b)+(u-m)*(u-m)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(x-b)/A,this.y=(u-m)/A,this.z=(h-f)/A,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var ot=kc,ea=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _a=class _a{constructor(e,t,n,s,r,a,o,c,l,f,u,h,p,b,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,u,h,p,b,m,x)}set(e,t,n,s,r,a,o,c,l,f,u,h,p,b,m,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=h,d[3]=p,d[7]=b,d[11]=m,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*f,p=a*u,b=o*f,m=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=p+b*l,t[5]=h-m*l,t[9]=-o*c,t[2]=m-h*l,t[6]=b+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*f,p=c*u,b=l*f,m=l*u;t[0]=h+m*o,t[4]=b*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-b,t[6]=m+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*f,p=c*u,b=l*f,m=l*u;t[0]=h-m*o,t[4]=-a*u,t[8]=b+p*o,t[1]=p+b*o,t[5]=a*f,t[9]=m-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*f,p=a*u,b=o*f,m=o*u;t[0]=c*f,t[4]=b*l-p,t[8]=h*l+m,t[1]=c*u,t[5]=m*l+h,t[9]=p*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,b=o*c,m=o*l;t[0]=c*f,t[4]=m-h*u,t[8]=b*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*u+b,t[10]=h-m*u}else if(e.order==="XZY"){let h=a*c,p=a*l,b=o*c,m=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+m,t[5]=a*f,t[9]=p*u-b,t[2]=b*u-p,t[6]=o*f,t[10]=m*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,Yu)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),mi.crossVectors(n,yn),mi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),mi.crossVectors(n,yn)),mi.normalize(),mr.crossVectors(yn,mi),s[0]=mi.x,s[4]=mr.x,s[8]=yn.x,s[1]=mi.y,s[5]=mr.y,s[9]=yn.y,s[2]=mi.z,s[6]=mr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],p=n[13],b=n[2],m=n[6],x=n[10],d=n[14],A=n[3],R=n[7],T=n[11],F=n[15],C=s[0],g=s[4],M=s[8],L=s[12],B=s[1],O=s[5],q=s[9],H=s[13],U=s[2],Q=s[6],ne=s[10],K=s[14],re=s[3],ee=s[7],W=s[11],fe=s[15];return r[0]=a*C+o*B+c*U+l*re,r[4]=a*g+o*O+c*Q+l*ee,r[8]=a*M+o*q+c*ne+l*W,r[12]=a*L+o*H+c*K+l*fe,r[1]=f*C+u*B+h*U+p*re,r[5]=f*g+u*O+h*Q+p*ee,r[9]=f*M+u*q+h*ne+p*W,r[13]=f*L+u*H+h*K+p*fe,r[2]=b*C+m*B+x*U+d*re,r[6]=b*g+m*O+x*Q+d*ee,r[10]=b*M+m*q+x*ne+d*W,r[14]=b*L+m*H+x*K+d*fe,r[3]=A*C+R*B+T*U+F*re,r[7]=A*g+R*O+T*Q+F*ee,r[11]=A*M+R*q+T*ne+F*W,r[15]=A*L+R*H+T*K+F*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],p=e[14],b=e[3],m=e[7],x=e[11],d=e[15],A=c*p-l*h,R=o*p-l*u,T=o*h-c*u,F=a*p-l*f,C=a*h-c*f,g=a*u-o*f;return t*(m*A-x*R+d*T)-n*(b*A-x*F+d*C)+s*(b*R-m*F+d*g)-r*(b*T-m*C+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],p=e[11],b=e[12],m=e[13],x=e[14],d=e[15],A=t*o-n*a,R=t*c-s*a,T=t*l-r*a,F=n*c-s*o,C=n*l-r*o,g=s*l-r*c,M=f*m-u*b,L=f*x-h*b,B=f*d-p*b,O=u*x-h*m,q=u*d-p*m,H=h*d-p*x,U=A*H-R*q+T*O+F*B-C*L+g*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/U;return e[0]=(o*H-c*q+l*O)*Q,e[1]=(s*q-n*H-r*O)*Q,e[2]=(m*g-x*C+d*F)*Q,e[3]=(h*C-u*g-p*F)*Q,e[4]=(c*B-a*H-l*L)*Q,e[5]=(t*H-s*B+r*L)*Q,e[6]=(x*T-b*g-d*R)*Q,e[7]=(f*g-h*T+p*R)*Q,e[8]=(a*q-o*B+l*M)*Q,e[9]=(n*B-t*q-r*M)*Q,e[10]=(b*C-m*T+d*A)*Q,e[11]=(u*T-f*C-p*A)*Q,e[12]=(o*L-a*O-c*M)*Q,e[13]=(t*O-n*L+s*M)*Q,e[14]=(m*R-b*F-x*A)*Q,e[15]=(f*F-u*R+h*A)*Q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,u=o+o,h=r*l,p=r*f,b=r*u,m=a*f,x=a*u,d=o*u,A=c*l,R=c*f,T=c*u,F=n.x,C=n.y,g=n.z;return s[0]=(1-(m+d))*F,s[1]=(p+T)*F,s[2]=(b-R)*F,s[3]=0,s[4]=(p-T)*C,s[5]=(1-(h+d))*C,s[6]=(x+A)*C,s[7]=0,s[8]=(b+R)*g,s[9]=(x-A)*g,s[10]=(1-(h+m))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let l=1/a,f=1/o,u=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Sn,c=!1){let l=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),b,m;if(c)b=r/(a-r),m=a*r/(a-r);else if(o===Sn)b=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===us)b=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,c=!1){let l=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),b,m;if(c)b=1/(a-r),m=a/(a-r);else if(o===Sn)b=-2/(a-r),m=-(a+r)/(a-r);else if(o===us)b=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_a.prototype.isMatrix4=!0;var Ht=_a,Yi=new ae,Ln=new Ht,Xu=new ae(0,0,0),Yu=new ae(1,1,1),mi=new ae,mr=new ae,yn=new ae,vl=new Ht,xl=new jn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ju=0,Al=new ae,ji=new jn,ti=new Ht,gr=new ae,Ds=new ae,Ju=new ae,Zu=new jn,bl=new ae(1,0,0),yl=new ae(0,1,0),_l=new ae(0,0,1),El={type:"added"},$u={type:"removed"},Ji={type:"childadded",child:null},Io={type:"childremoved",child:null},Po=!0,Lo=!0,En=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new oi,n=new jn,s=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new mt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(bl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ds,gr,this.up):ti.lookAt(gr,Ds,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(ti),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($u),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=e}};En.DEFAULT_UP=new ae(0,1,0);var Tn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},ed={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),d=this._getHandJoint(l,m);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,b=.005;l.inputState.pinching&&h>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=zu(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uo(a,r,e+1/3),this.g=Uo(a,r,e),this.b=Uo(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Mt.workingToColorSpace(rn.copy(this),e),Math.round(Et(rn.r*255,0,255))*65536+Math.round(Et(rn.g*255,0,255))*256+Math.round(Et(rn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Zt){Mt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ui),Un.s===0&&(Un.h=Ui.h),Ui.s===0&&(Ui.h=Un.h);let n=Bo(Un.h,Ui.h,t),s=Bo(Un.s,Ui.s,t),r=Bo(Un.l,Ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new pt;pt.NAMES=xh;var ci=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new ae,ni=new ae,No=new ae,ii=new ae,Zi=new ae,$i=new ae,Ml=new ae,Oo=new ae,ko=new ae,Go=new ae,Ho=new ot,zo=new ot,Vo=new ot,ks=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),ni.subVectors(n,t),No.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ni),c=Nn.dot(No),l=ni.dot(ni),f=ni.dot(No),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(l*c-o*f)*h,b=(a*f-o*c)*h;return r.set(1-p-b,b,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ho.setScalar(0),zo.setScalar(0),Vo.setScalar(0),Ho.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ni.subVectors(e,t),Nn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),$i.subVectors(r,n),Oo.subVectors(e,n);let c=Zi.dot(Oo),l=$i.dot(Oo);if(c<=0&&l<=0)return t.copy(n);ko.subVectors(e,s);let f=Zi.dot(ko),u=$i.dot(ko);if(f>=0&&u<=f)return t.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(Zi,a);Go.subVectors(e,r);let p=Zi.dot(Go),b=$i.dot(Go);if(b>=0&&p<=b)return t.copy(r);let m=p*l-c*b;if(m<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector($i,o);let x=f*b-p*u;if(x<=0&&u-f>=0&&p-b>=0)return Ml.subVectors(r,s),o=(u-f)/(u-f+(p-b)),t.copy(s).addScaledVector(Ml,o);let d=1/(x+m+h);return a=m*d,o=h*d,t.copy(n).addScaledVector(Zi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rs),xr.subVectors(this.max,Rs),es.subVectors(e.a,Rs),ts.subVectors(e.b,Rs),ns.subVectors(e.c,Rs),!Wo(td,es,ts,ns,xr)))return!1;gi.subVectors(ts,es),vi.subVectors(ns,ts),Ni.subVectors(es,ns);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return Wo(t,es,ts,ns,xr)?(Ar.crossVectors(gi,vi),t=[Ar.x,Ar.y,Ar.z],Wo(t,es,ts,ns,xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],On=new ae,vr=new Ai,es=new ae,ts=new ae,ns=new ae,gi=new ae,vi=new ae,Ni=new ae,Rs=new ae,xr=new ae,Ar=new ae,Oi=new ae,td=[1,0,0,0,1,0,0,0,1];function Wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var qt=new ae,br=new it,nd=0,_t=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var Gs=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=new Ai,Fs=new ae,qo=new ae,bi=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(qo)),this.expandByPoint(Fs.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,Cn=new Ht,Ko=new En,is=new ae,_n=new Ai,Is=new Ai,Kn=new ae,yr=new ae,_r=new ae,Kt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ku(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,_n.min),_r.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(_n.min,Is.min),_r.addVectors(_n.max,Is.max),_n.expandByPoint(yr),_n.expandByPoint(_r)):(_n.expandByPoint(Is.min),_n.expandByPoint(Is.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Kn.fromBufferAttribute(o,l),c&&(is.fromBufferAttribute(e,l),Kn.add(is)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new ae,c[L]=new ae;let f=new ae,u=new ae,h=new ae,p=new it,b=new it,m=new it,x=new ae,d=new ae;function A(L,B,O){l[L]=l[B]=l[O]=1,f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,B),h.fromBufferAttribute(n,O),p.fromBufferAttribute(r,L),b.fromBufferAttribute(r,B),m.fromBufferAttribute(r,O),u.sub(f),h.sub(f),b.sub(p),m.sub(p);let q=1/(b.x*m.y-m.x*b.y);isFinite(q)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-b.y).multiplyScalar(q),d.copy(h).multiplyScalar(b.x).addScaledVector(u,-m.x).multiplyScalar(q),o[L].add(x),o[B].add(x),o[O].add(x),c[L].add(d),c[B].add(d),c[O].add(d))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let L=0,B=R.length;L<B;++L){let O=R[L],q=O.start,H=O.count;for(let U=q,Q=Math.min(e.count,q+H);U<Q;U+=3)A(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let T=new ae,F=new ae,C=new ae,g=new ae;function M(L){C.fromBufferAttribute(s,L),g.copy(C);let B=o[L];T.copy(B),T.sub(C.multiplyScalar(C.dot(B))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),F.crossVectors(g,B);let q=F.dot(c[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,q)}for(let L=0,B=n.count;L<B;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new ae,r=new ae,a=new ae,o=new ae,c=new ae,l=new ae,f=new ae,u=new ae;if(e)for(let h=0,p=e.count;h<p;h+=3){let b=e.getX(h+0),m=e.getX(h+1),x=e.getX(h+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(f),c.add(f),l.add(f),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),p=0,b=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?p=c[m]*o.data.stride+o.offset:p=c[m]*f;for(let d=0;d<f;d++)h[b++]=l[p++]}return new _t(h,f,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qo=new ae,rd=new ae,ad=new mt,kn=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qo.subVectors(n,t).cross(rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),s=this.coplanarPoint(Qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,yi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=ys,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Di,this.blendDst=wn,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new ae,Xo=new ae,Er=new ae,Mr=new ae,na=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Xo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=Mr.dot(this.direction),c=-Mr.dot(Er),l=Mr.lengthSq(),f=Math.abs(1-a*a),u,h,p,b;if(f>0)if(u=a*c-o,h=a*o-c,b=r*f,u>=0)if(h>=-b)if(h<=b){let m=1/f;u*=m,h*=m,p=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-b?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l):h<=b?(u=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xo).addScaledVector(Er,h),p}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,b=t.x-a.x,m=t.y-a.y,x=t.z-a.z,d=n.x-a.x,A=n.y-a.y,R=n.z-a.z,T=Math.abs(c),F=Math.abs(l),C=Math.abs(f),g,M,L,B,O,q,H,U,Q,ne,K,re;if(T>=F&&T>=C?(L=c,q=u,Q=b,re=d,c>=0?(g=l,M=f,B=h,O=p,H=m,U=x,ne=A,K=R):(g=f,M=l,B=p,O=h,H=x,U=m,ne=R,K=A)):F>=C?(L=l,q=h,Q=m,re=A,l>=0?(g=f,M=c,B=p,O=u,H=x,U=b,ne=R,K=d):(g=c,M=f,B=u,O=p,H=b,U=x,ne=d,K=R)):(L=f,q=p,Q=x,re=R,f>=0?(g=c,M=l,B=u,O=h,H=b,U=m,ne=d,K=A):(g=l,M=c,B=h,O=u,H=m,U=b,ne=A,K=d)),L===0)return null;let ee=g/L,W=M/L,fe=1/L,ge=B-ee*q,Oe=O-W*q,ie=H-ee*Q,de=U-W*Q,_e=ne-ee*re,Fe=K-W*re,Ae=_e*de-Fe*ie,Pe=ge*Fe-Oe*_e,ht=ie*Oe-de*ge;if(s){if(Ae<0||Pe<0||ht<0)return null}else if((Ae<0||Pe<0||ht<0)&&(Ae>0||Pe>0||ht>0))return null;let Xe=Ae+Pe+ht;if(Xe===0)return null;let $=fe*(Ae*q+Pe*Q+ht*re);return(Xe>0?$<0:$>0)?null:this.at($/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wl=new Ht,ki=new na,wr=new bi,Cl=new ae,Cr=new ae,Sr=new ae,Br=new ae,Sl=new ae,Bl=new ae,Tl=new ae,Tr=new it,Dr=new it,Rr=new it,Yo=new ot,Fr=new ot,Dl=new ae,Ir=new ae,on=class extends En{constructor(e=new Kt,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Fr.setScalar(0);for(let l=0,f=a.length;l<f;l++){let u=c[l];u!==0&&(Yo.fromBufferAttribute(a[l],t),o?Fr.addScaledVector(Yo,u):Fr.addScaledVector(Yo.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(wr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(wr,Cl)===null||ki.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(wl.copy(r).invert(),ki.copy(e.ray).applyMatrix4(wl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,m=h.length;b<m;b++){let x=h[b],d=a[x.materialIndex],A=Math.max(x.start,p.start),R=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let T=A,F=R;T<F;T+=3){let C=o.getX(T),g=o.getX(T+1),M=o.getX(T+2);s=Pr(this,d,e,n,l,f,u,C,g,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let x=b,d=m;x<d;x+=3){let A=o.getX(x),R=o.getX(x+1),T=o.getX(x+2);s=Pr(this,a,e,n,l,f,u,A,R,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,m=h.length;b<m;b++){let x=h[b],d=a[x.materialIndex],A=Math.max(x.start,p.start),R=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let T=A,F=R;T<F;T+=3){let C=T,g=T+1,M=T+2;s=Pr(this,d,e,n,l,f,u,C,g,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let x=b,d=m;x<d;x+=3){let A=x,R=x+1,T=x+2;s=Pr(this,a,e,n,l,f,u,A,R,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function cd(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Dn,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ir);return l<t.near||l>t.far?null:{distance:l,point:Ir.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Cr),i.getVertexAttribute("position",c,Sr),i.getVertexAttribute("position",l,Br);let f=cd(i,e,t,n,Cr,Sr,Br,Dl);if(f){let u=new ae;ks.getBarycoord(Dl,Cr,Sr,Br,u),s&&(i.getVertexAttribute("uv",o,Tr),i.getVertexAttribute("uv",c,Dr),i.getVertexAttribute("uv",l,Rr),f.uv=new it().addScaledVector(Tr,u.x).addScaledVector(Dr,u.y).addScaledVector(Rr,u.z)),r&&(i.getVertexAttribute("uv1",o,Tr),i.getVertexAttribute("uv1",c,Dr),i.getVertexAttribute("uv1",l,Rr),f.uv1=new it().addScaledVector(Tr,u.x).addScaledVector(Dr,u.y).addScaledVector(Rr,u.z)),a&&(i.getVertexAttribute("normal",o,Sl),i.getVertexAttribute("normal",c,Bl),i.getVertexAttribute("normal",l,Tl),f.normal=new ae().addScaledVector(Sl,u.x).addScaledVector(Bl,u.y).addScaledVector(Tl,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new ae,materialIndex:0};ks.getNormal(Cr,Sr,Br,h.normal),f.face=h,f.barycoord=u}return f}var ia=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Nt,f=Nt,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Gi=new bi,ld=new it(.5,.5),Lr=new ae,_i=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],p=r[7],b=r[8],m=r[9],x=r[10],d=r[11],A=r[12],R=r[13],T=r[14],F=r[15];if(s[0].setComponents(l-a,p-f,d-b,F-A).normalize(),s[1].setComponents(l+a,p+f,d+b,F+A).normalize(),s[2].setComponents(l+o,p+u,d+m,F+R).normalize(),s[3].setComponents(l-o,p-u,d-m,F-R).normalize(),n)s[4].setComponents(c,h,x,T).normalize(),s[5].setComponents(l-c,p-h,d-x,F-T).normalize();else if(s[4].setComponents(l-c,p-h,d-x,F-T).normalize(),t===Sn)s[5].setComponents(l+c,p+h,d+x,F+T).normalize();else if(t===us)s[5].setComponents(c,h,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=ld.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rl=new Ht,sa=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends fn{constructor(e=[],t=ui,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var li=class extends fn{constructor(e,t,n=zn,s,r,a,o=Nt,c=Nt,l,f=Xn,u=1){if(f!==Xn&&f!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends li{constructor(e,t=zn,n=ui,s,r,a=Nt,o=Nt,c,l=Xn){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,p=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(f,3)),this.setAttribute("uv",new dn(u,2));function b(m,x,d,A,R,T,F,C,g,M,L){let B=T/g,O=F/M,q=T/2,H=F/2,U=C/2,Q=g+1,ne=M+1,K=0,re=0,ee=new ae;for(let W=0;W<ne;W++){let fe=W*O-H;for(let ge=0;ge<Q;ge++){let Oe=ge*B-q;ee[m]=Oe*A,ee[x]=fe*R,ee[d]=U,l.push(ee.x,ee.y,ee.z),ee[m]=0,ee[x]=0,ee[d]=C>0?1:-1,f.push(ee.x,ee.y,ee.z),u.push(ge/g),u.push(1-W/M),K+=1}}for(let W=0;W<M;W++)for(let fe=0;fe<g;fe++){let ge=h+fe+Q*W,Oe=h+fe+Q*(W+1),ie=h+(fe+1)+Q*(W+1),de=h+(fe+1)+Q*W;c.push(ge,Oe,de),c.push(Oe,ie,de),re+=6}o.addGroup(p,re,L),p+=re,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hi=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,u=e/o,h=t/c,p=[],b=[],m=[],x=[];for(let d=0;d<f;d++){let A=d*h-a;for(let R=0;R<l;R++){let T=R*u-r;b.push(T,-A,0),m.push(0,0,1),x.push(R/o),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let A=0;A<o;A++){let R=A+l*d,T=A+l*(d+1),F=A+1+l*(d+1),C=A+1+l*d;p.push(R,T,C),p.push(T,F,C)}this.setIndex(p),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(m,3)),this.setAttribute("uv",new dn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],u=new ae,h=new ae,p=[],b=[],m=[],x=[];for(let d=0;d<=n;d++){let A=[],R=d/n,T=a+R*o,F=e*Math.cos(T),C=Math.sqrt(e*e-F*F),g=0;d===0&&a===0?g=.5/t:d===n&&c===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let L=M/t,B=s+L*r;u.x=-C*Math.cos(B),u.y=F,u.z=C*Math.sin(B),b.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),x.push(L+g,1-R),A.push(l++)}f.push(A)}for(let d=0;d<n;d++)for(let A=0;A<t;A++){let R=f[d][A+1],T=f[d][A],F=f[d+1][A],C=f[d+1][A+1];(d!==0||a>0)&&p.push(R,T,C),(d!==n-1||c<Math.PI)&&p.push(T,F,C)}this.setIndex(p),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(m,3)),this.setAttribute("uv",new dn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fl(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Ah={clone:Vi,merge:ln},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ra=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},aa=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends aa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $o:r=e,o=2*t-n;break;case ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $o:a=e,c=2*n-t;break;case ec:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,b=(n-t)/(s-t),m=b*b,x=m*b,d=-h*x+2*h*m-h*b,A=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*b+1,R=(-1-p)*x+(1.5+p)*m+.5*b,T=p*x-p*m;for(let F=0;F!==o;++F)r[F]=d*a[f+F]+A*a[l+F]+R*a[c+F]+T*a[u+F];return r}},ha=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},ua=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let b=(n-t)/(s-t),m=1-b;for(let x=0;x!==o;++x)r[x]=a[l+x]*m+a[c+x]*b;return r}let h=o*2,p=e-1;for(let b=0;b!==o;++b){let m=a[l+b],x=a[c+b],d=p*h+b*2,A=u[d],R=u[d+1],T=e*h+b*2,F=f[T],C=f[T+1],g=pd(n,t,A,F,s);r[b]=bh(g,m,R,C,x)}return r}};function bh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=fd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break;case Jo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Gr;case this.InterpolantFactoryMethodBezier:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(Il(this.settings.inTangents,e),Il(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(Pl(this.settings.inTangents,e),Pl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){lt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){lt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Hu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,h=u-n,p=u+n;for(let b=0;b!==n;++b){let m=t[u+b];if(m!==t[h+b]||m!==t[p+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Il(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Jr;var Mi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ps;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)jn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ks=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Mn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ps;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="vector";var zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ll(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ll(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ll(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let p=l[u],b=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new va,As=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=new WeakMap,xa=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ds("img");function c(){f(),t&&t(this);let u=rs.get(this)||[];for(let h=0;h<u.length;h++){let p=u[h];p.onLoad&&p.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function l(u){f(),s&&s(u),zr.remove(`image:${e}`);let h=rs.get(this)||[];for(let p=0;p<h.length;p++){let b=h[p];b.onError&&b.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ci=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Aa=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var jo=new Ht,Ul=new ae,Nl=new ae,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ul),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===us||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nr=new ae,Or=new jn,Qn=new ae,Qs=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Or,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Nr,Or,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new ae,Ol=new it,kl=new it,un=class extends Qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Ol,kl),t.subVectors(kl,Ol)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Si=class extends Qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends ba{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pn=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var as=-90,os=1,Bi=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(as,os,e,t);s.layers=this.layers,this.add(s);let r=new un(as,os,e,t);r.layers=this.layers,this.add(r);let a=new un(as,os,e,t);a.layers=this.layers,this.add(a);let o=new un(as,os,e,t);o.layers=this.layers,this.add(o);let c=new un(as,os,e,t);c.layers=this.layers,this.add(c);let l=new un(as,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},ya=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",md=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",gd="[^"+Ic.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",Pc),xd=/(WCOD+)?/.source.replace("WCOD",gd),Ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),yd=new RegExp("^"+vd+xd+Ad+bd+"$"),_d=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],nc=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(md,"")}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_d.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(n)||kr.includes(t.objectIndex)||kr.includes(s)||kr.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=nc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Gc=class Gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Gc.prototype.isMatrix2=!0;var ic=Gc;function Lc(i,e,t,n){let s=Ed(n);switch(t){case Ec:return i*e;case wc:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Ba:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case La:case Na:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case sr:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rr:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ed(i){switch(i){case vn:case Ac:return{byteLength:1,components:1};case _s:case bc:case mn:return{byteLength:2,components:1};case wa:case Ca:return{byteLength:2,components:4};case zn:case Ma:case Fn:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sd(i){let e=new WeakMap;function t(c,l){let f=c.array,u=c.usage,h=f.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,f,u),c.onUploadCallback();let b;if(f instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)b=i.HALF_FLOAT;else if(f instanceof Uint16Array)b=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)b=i.SHORT;else if(f instanceof Uint32Array)b=i.UNSIGNED_INT;else if(f instanceof Int32Array)b=i.INT;else if(f instanceof Int8Array)b=i.BYTE;else if(f instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:b,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,f){let u=l.array,h=l.updateRanges;if(i.bindBuffer(f,c),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let p=0;for(let b=1;b<h.length;b++){let m=h[p],x=h[b];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,h[p]=x)}h.length=p+1;for(let b=0,m=h.length;b<m;b++){let x=h[b];i.bufferSubData(f,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var Bd=`#ifdef USE_ALPHAHASH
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
	`)}var ze={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},$n={basic:{uniforms:ln([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ln([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ln([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ln([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ln([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new pt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ln([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ln([ze.points,ze.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ln([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ln([ze.common,ze.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ln([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ln([ze.sprite,ze.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ln([ze.common,ze.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ln([ze.lights,ze.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var co={r:0,b:0,g:0},um=new Ht,Wh=new mt;Wh.set(-1,0,0,0,1,0,0,0,1);function dm(i,e,t,n,s,r){let a=new pt(0),o=s===!0?0:1,c,l,f=null,u=0,h=null,p=new WeakMap,b=null;function m(F){let C=F.isScene===!0?F.background:null;if(C&&C.isTexture){let g=C.mapping;(g===ui||g===Ri||g===Zs||g===$s)&&F.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=x(F):C=e.get(C)}return C}function x(F){let C=F.background,g=p.get(F);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(F,g));let M=F.backgroundBlurriness;if(g.texture!==C||g.version!==C.pmremVersion||g.blurriness!==M){let L=C.image;if(!(L&&(C.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;b===null&&(b=new Vc(i)),g.renderTarget=b.fromTexture(C,M,g.renderTarget),g.texture!==C&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),C.addEventListener("dispose",g.onTextureDispose),g.texture=C),g.version=C.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function d(F){let C=!1,g=m(F);g===null?R(a,o):g&&g.isColor&&(R(g,1),C=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(F,C){let g=m(C);g&&g.isCubeTexture?(l===void 0&&(l=new on(new vs(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Vi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(C.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wh),l.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Ft,(f!==g||u!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,u=g.version,h=i.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new on(new hi(2,2),new Tt({name:"BackgroundMaterial",uniforms:Vi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,h=i.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null))}function R(F,C){F.getRGB(co,Fc(i)),t.buffers.color.setClear(co.r,co.g,co.b,C,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(F,C=1){a.set(F),o=C,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(F){o=F,R(a,o)},render:d,addToRenderList:A,dispose:T}}function fm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,q,H,U,Q){let ne=!1,K=u(O,U,H,q);r!==K&&(r=K,l(r.object)),ne=p(O,U,H,Q),ne&&b(O,U,H,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,T(O,q,H,U),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function u(O,q,H,U){let Q=U.wireframe===!0,ne=n[q.id];ne===void 0&&(ne={},n[q.id]=ne);let K=O.isInstancedMesh===!0?O.id:0,re=ne[K];re===void 0&&(re={},ne[K]=re);let ee=re[H.id];ee===void 0&&(ee={},re[H.id]=ee);let W=ee[Q];return W===void 0&&(W=h(c()),ee[Q]=W),W}function h(O){let q=[],H=[],U=[];for(let Q=0;Q<t;Q++)q[Q]=0,H[Q]=0,U[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:H,attributeDivisors:U,object:O,attributes:{},index:null}}function p(O,q,H,U){let Q=r.attributes,ne=q.attributes,K=0,re=H.getAttributes();for(let ee in re)if(re[ee].location>=0){let fe=Q[ee],ge=ne[ee];if(ge===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(ge=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(ge=O.instanceColor)),fe===void 0||fe.attribute!==ge||ge&&fe.data!==ge.data)return!0;K++}return r.attributesNum!==K||r.index!==U}function b(O,q,H,U){let Q={},ne=q.attributes,K=0,re=H.getAttributes();for(let ee in re)if(re[ee].location>=0){let fe=ne[ee];fe===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor));let ge={};ge.attribute=fe,fe&&fe.data&&(ge.data=fe.data),Q[ee]=ge,K++}r.attributes=Q,r.attributesNum=K,r.index=U}function m(){let O=r.newAttributes;for(let q=0,H=O.length;q<H;q++)O[q]=0}function x(O){d(O,0)}function d(O,q){let H=r.newAttributes,U=r.enabledAttributes,Q=r.attributeDivisors;H[O]=1,U[O]===0&&(i.enableVertexAttribArray(O),U[O]=1),Q[O]!==q&&(i.vertexAttribDivisor(O,q),Q[O]=q)}function A(){let O=r.newAttributes,q=r.enabledAttributes;for(let H=0,U=q.length;H<U;H++)q[H]!==O[H]&&(i.disableVertexAttribArray(H),q[H]=0)}function R(O,q,H,U,Q,ne,K){K===!0?i.vertexAttribIPointer(O,q,H,Q,ne):i.vertexAttribPointer(O,q,H,U,Q,ne)}function T(O,q,H,U){m();let Q=U.attributes,ne=H.getAttributes(),K=q.defaultAttributeValues;for(let re in ne){let ee=ne[re];if(ee.location>=0){let W=Q[re];if(W===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(W=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(W=O.instanceColor)),W!==void 0){let fe=W.normalized,ge=W.itemSize,Oe=e.get(W);if(Oe===void 0)continue;let ie=Oe.buffer,de=Oe.type,_e=Oe.bytesPerElement,Fe=de===i.INT||de===i.UNSIGNED_INT||W.gpuType===Ma;if(W.isInterleavedBufferAttribute){let Ae=W.data,Pe=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,ht=W.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Xe=0;Xe<ee.locationSize;Xe++)d(ee.location+Xe,Ae.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Xe=0;Xe<ee.locationSize;Xe++)x(ee.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Xe=0;Xe<ee.locationSize;Xe++)R(ee.location+Xe,ge/ee.locationSize,de,fe,Pe*_e,(ht+ge/ee.locationSize*Xe)*_e,Fe)}else{if(W.isInstancedBufferAttribute){for(let Ae=0;Ae<ee.locationSize;Ae++)d(ee.location+Ae,W.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ae=0;Ae<ee.locationSize;Ae++)x(ee.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ae=0;Ae<ee.locationSize;Ae++)R(ee.location+Ae,ge/ee.locationSize,de,fe,ge*_e,ge/ee.locationSize*Ae*_e,Fe)}}else if(K!==void 0){let fe=K[re];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(ee.location,fe);break;case 3:i.vertexAttrib3fv(ee.location,fe);break;case 4:i.vertexAttrib4fv(ee.location,fe);break;default:i.vertexAttrib1fv(ee.location,fe)}}}}A()}function F(){L();for(let O in n){let q=n[O];for(let H in q){let U=q[H];for(let Q in U){let ne=U[Q];for(let K in ne)f(ne[K].object),delete ne[K];delete U[Q]}}delete n[O]}}function C(O){if(n[O.id]===void 0)return;let q=n[O.id];for(let H in q){let U=q[H];for(let Q in U){let ne=U[Q];for(let K in ne)f(ne[K].object),delete ne[K];delete U[Q]}}delete n[O.id]}function g(O){for(let q in n){let H=n[q];for(let U in H){let Q=H[U];if(Q[O.id]===void 0)continue;let ne=Q[O.id];for(let K in ne)f(ne[K].object),delete ne[K];delete Q[O.id]}}}function M(O){for(let q in n){let H=n[q],U=O.isInstancedMesh===!0?O.id:0,Q=H[U];if(Q!==void 0){for(let ne in Q){let K=Q[ne];for(let re in K)f(K[re].object),delete K[re];delete Q[ne]}delete H[U],Object.keys(H).length===0&&delete n[q]}}}function L(){B(),a=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:B,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:m,enableAttribute:x,disableUnusedAttributes:A}}function pm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let h=0;for(let p=0;p<f;p++)h+=l[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==vn&&g!==Fn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(ut("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:m,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:T,maxSamples:F,samples:C}}function gm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new kn,o=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let b=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,d=i.get(u);if(!s||b===null||b.length===0||r&&!x)r?f(null):l();else{let A=r?0:n,R=A*4,T=d.clippingState||null;c.value=T,T=f(b,h,R,p);for(let F=0;F!==R;++F)T[F]=t[F];d.clippingState=T,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,p,b){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=c.value,b!==!0||x===null){let d=p+m*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(x===null||x.length<d)&&(x=new Float32Array(d));for(let R=0,T=p;R!==m;++R,T+=4)a.copy(u[R]).applyMatrix4(A,o),a.normal.toArray(x,T),x[T+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}var wh=256,vm=3,xm=20,qh=256,Kh=16,Am=3,bm=new ae,ym=new pt,Ms=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ho(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=bm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,b=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(ym));let x=new Bi(n,s,f);return x.position.copy(o),x.update(c,e),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=b,e.background=m,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wh,oo(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ri?this._setSize(e.image.length===0?wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),n=Math.log2(e)-vm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=Em());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Am)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function _m(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function wm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Zs||p===$s)if(e.has(h)){let b=e.get(h).texture;return o(b,h.mapping)}else{let b=h.image;if(b&&b.height>0){let m=new Wi(b.height);return m.fromEquirectangularTexture(i,h),e.set(h,m),h.addEventListener("dispose",l),o(m.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,b=p===Zs||p===$s,m=p===ui||p===Ri;if(b||m){let x=t.get(h),d=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Ms(i)),x=b?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let A=h.image;return b&&A&&A.height>0||m&&A&&c(A)?(n===null&&(n=new Ms(i)),x=b?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function o(h,p){return p===Zs?h.mapping=ui:p===$s&&(h.mapping=Ri),h}function c(h){let p=0,b=6;for(let m=0;m<b;m++)h[m]!==void 0&&p++;return p===b}function l(h){let p=h.target;p.removeEventListener("dispose",l);let b=e.get(p);b!==void 0&&(e.delete(p),b.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Cm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function o(b){c(b.target)}function c(b){b.index!==null&&e.remove(b.index);for(let x in b.attributes)e.remove(b.attributes[x]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let m=r.get(b);m&&(e.remove(m),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function f(b){let m=b.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER)}function u(b){let m=b.index,x=b.attributes.position,d=0;if(x===void 0)return;let A=m!==null?m.count:x.count-1,R=x.count>=65535?Hs:Gs,T=new R(Math.ceil(A/3)*6,1),F=T.array;if(m!==null){let g=m.array;d=m.version;for(let M=0,L=0;M<A;M+=3){let B=g[M+0],O=g[M+1],q=g[M+2];F[L++]=B,F[L++]=O,F[L++]=O,F[L++]=q,F[L++]=q,F[L++]=B}}else{d=x.version;for(let g=0,M=0;g<A;g+=3){let L=g+0,B=g+1,O=g+2;F[M++]=L,F[M++]=B,F[M++]=B,F[M++]=O,F[M++]=O,F[M++]=L}}T.version=d;let C=r.get(b);C&&e.remove(C),r.set(b,T)}function h(b){let m=r.get(b);if(m){let x=b.index;x!==null&&m.version<x.version&&u(b)}else u(b);return r.get(b)}function p(){for(let b in s){let m=s[b].deref();m!==void 0&&c(m)}}return{get:l,update:f,getWireframeAttribute:h,dispose:p}}function Bm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function l(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),t.update(h,n,p))}function f(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let m=0;for(let x=0;x<p;x++)m+=h[x];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Tm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],R=0;p===!0&&(R=1),b===!0&&(R=2),m===!0&&(R=3);let T=o.attributes.position.count*R,F=1;T>e.maxTextureSize&&(F=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let C=new Float32Array(T*F*4*u),g=new Ns(C,T,F,u);g.type=Fn,g.needsUpdate=!0;let M=R*4;for(let B=0;B<u;B++){let O=x[B],q=d[B],H=A[B],U=T*F*4*B;for(let Q=0;Q<O.count;Q++){let ne=Q*M;p===!0&&(s.fromBufferAttribute(O,Q),C[U+ne+0]=s.x,C[U+ne+1]=s.y,C[U+ne+2]=s.z,C[U+ne+3]=0),b===!0&&(s.fromBufferAttribute(q,Q),C[U+ne+4]=s.x,C[U+ne+5]=s.y,C[U+ne+6]=s.z,C[U+ne+7]=0),m===!0&&(s.fromBufferAttribute(H,Q),C[U+ne+8]=s.x,C[U+ne+9]=s.y,C[U+ne+10]=s.z,C[U+ne+11]=H.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new it(T,F)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Rm(i,e,t,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Fm={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function Im(i,e,t,n,s,r){let a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Kt;f.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new dn([0,2,0,0,2,0],2));let u=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new on(f,u),p=new Si(-1,1,1,-1,0,1),b=null,m=null,x=!1,d,A=null,R=[],T=!1,F=performance.now();this.setSize=function(C,g){a.setSize(C,g),o!==null&&o.setSize(C,g),c!==null&&c.setSize(C,g);for(let M=0;M<R.length;M++){let L=R[M];L.setSize&&L.setSize(C,g)}},this.setEffects=function(C){R=C,T=R.length>0&&R[0].isRenderPass===!0;let g=a.width,M=a.height;R.length>0&&o===null&&(o=new $t(g,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new $t(g,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(B=>B.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new li(g,M),r===!0&&(l.format=Jn,l.type=zi)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let B=0;B<R.length;B++){let O=R[B];O.setSize&&O.setSize(g,M),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(C,g){if(x||C.toneMapping===Rn&&R.length===0)return!1;if(A=g,g!==null){let M=g.width,L=g.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return T===!1&&C.setRenderTarget(a),d=C.toneMapping,C.toneMapping=Rn,!0},this.hasRenderPass=function(){return T},this.end=function(C){C.toneMapping=d,x=!0;let g=performance.now(),M=(g-F)/1e3;F=g;let L=a,B=o;for(let O=0;O<R.length;O++){let q=R[O];q.enabled!==!1&&(q.render(C,B,L,M),q.needsSwap!==!1&&(L=B,B=B===o?c:o))}if(b!==C.outputColorSpace||m!==C.toneMapping){b=C.outputColorSpace,m=C.toneMapping,u.defines={},Mt.getTransfer(b)===Ft&&(u.defines.SRGB_TRANSFER="");let O=Fm[m];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,C.setRenderTarget(A),C.render(h,p),A=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Qh=new fn,Xh=new li(1,1),Yh=new Vs(1),jh=new Ns,Jh=new ta,Zh=new zs,Ch=[],Sh=[],Bh=new Float32Array(16),Th=new Float32Array(9),Dh=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Yt(t,n)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Yt(t,n)}}function Gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),Yt(t,n)}}function Hm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mo(Xh):r=Qh,t.setTexture2D(e||r,s)}function jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mo(Yh):r=Zh,t.setTextureCube(e||r,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jh,s)}function $m(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return km;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return zm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Km;case 36295:return Qm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Zm}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ag(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function cg(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function dg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mo(Xh):a=Qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function vg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mo(Yh):a=Zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jh,r[a])}function Ag(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function bg(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rh(t,l===void 0?new Wc(o,i,e):new qc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Kc(o),Rh(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);bg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yg=37297,_g=0;function Eg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ih=new mt;function Mg(i){Mt._getMatrix(Ih,Mt.workingColorSpace,i);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Eg(i.getShaderSource(e),o)}else return r}function wg(i,e){let t=Mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[uc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[pc]:"ACESFilmic",[gc]:"AgX",[Js]:"Neutral",[mc]:"Custom"};function Sg(i,e){let t=Cg[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lo=new ae;function Bg(){Mt.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),e=lo.y.toFixed(4),t=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),e}var Ug={[Ys]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Ng(i){return Ug[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[Ri]:"ENVMAP_MODE_REFRACTION"};function kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gg={[hc]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function Hg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[i.combine]||"ENVMAP_BLENDING_NONE"}function zg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ng(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=kg(t),u=Hg(t),h=Tg(t),p=Dg(r),b=s.createProgram(),m,x,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cr).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cr).join(`
`),x.length>0&&(x+=`
`)):(m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),x=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?yt.tonemapping_pars_fragment:"",t.toneMapping!==Rn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=Qc(a),a=Lh(a,t),a=Uh(a,t),o=Qc(o),o=Lh(o,t),o=Uh(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let A=d+m+a,R=d+x+o,T=Fh(s,s.VERTEX_SHADER,A),F=Fh(s,s.FRAGMENT_SHADER,R);s.attachShader(b,T),s.attachShader(b,F),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(B){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(b)||"",q=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(F)||"",U=O.trim(),Q=q.trim(),ne=H.trim(),K=!0,re=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,T,F);else{let ee=Ph(s,T,"vertex"),W=Ph(s,F,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+U+`
`+ee+`
`+W)}else U!==""?ut("WebGLProgram: Program Info Log:",U):(Q===""||ne==="")&&(re=!1);re&&(B.diagnostics={runnable:K,programLog:U,vertexShader:{log:Q,prefix:m},fragmentShader:{log:ne,prefix:x}})}s.deleteShader(T),s.deleteShader(F),g=new Es(s,b),M=Rg(s,b)}let g;this.getUniforms=function(){return g===void 0&&C(this),g};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(b,yg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_g++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=F,this}var Vg=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Vg++,this.code=e,this.usedTimes=0}};function Wg(i){return i===Fi||i===sr||i===rr}function qg(i,e,t,n,s,r){let a=new Os,o=new Xc,c=new Set,l=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function b(g,M,L,B,O,q){let H=B.fog,U=O.geometry,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?B.environment:null,ne=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=e.get(g.envMap||Q,ne),re=h[g.type],ee=n.precision;g.precision!==null&&(ee=n.getMaxPrecision(g.precision),ee!==g.precision&&ut("WebGLProgram.getParameters:",g.precision,"not supported, using",ee,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,fe=W!==void 0?W.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Oe,ie,de,_e;if(re){let Ge=$n[re];Oe=Ge.vertexShader,ie=Ge.fragmentShader}else{Oe=g.vertexShader,ie=g.fragmentShader;let Ge=o.getVertexShaderStage(g),At=o.getFragmentShaderStage(g);o.update(g,Ge,At),de=Ge.id,_e=At.id}let Fe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Pe=O.isInstancedMesh===!0,ht=O.isBatchedMesh===!0,Xe=!!g.map,$=!!g.matcap,le=!!K,oe=le&&K.isPMREMTexture===!0,qe=!!g.aoMap,Ne=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,Le=!!g.normalMap,et=!!g.displacementMap,Ve=!!g.emissiveMap,vt=!!g.metalnessMap,S=!!g.roughnessMap,G=g.anisotropy>0,w=g.clearcoat>0,I=g.diffuseRoughness>0,z=g.dispersion>0,y=g.retroreflectivity>0,k=g.iridescence>0,D=g.sheen>0,X=g.transmission>0,J=G&&!!g.anisotropyMap,E=w&&!!g.clearcoatMap,v=w&&!!g.clearcoatNormalMap,Y=w&&!!g.clearcoatRoughnessMap,me=I&&!!g.diffuseRoughnessMap,pe=k&&!!g.iridescenceMap,we=k&&!!g.iridescenceThicknessMap,De=D&&!!g.sheenColorMap,he=D&&!!g.sheenRoughnessMap,ue=!!g.specularMap,Ce=!!g.specularColorMap,Ke=!!g.specularIntensityMap,N=X&&!!g.transmissionMap,ce=X&&!!g.thicknessMap,ve=!!g.gradientMap,Se=!!g.alphaMap,Be=g.alphaTest>0,ke=!!g.alphaHash,ct=!!g.extensions,xe=Rn;g.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(xe=i.toneMapping);let xt=oe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,tt={shaderID:re,shaderType:g.type,shaderName:g.name,vertexShader:Oe,fragmentShader:ie,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:_e,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ee,batching:ht,batchingColor:ht&&O._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&O.instanceColor!==null,instancingMorph:Pe&&O.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:$,envMap:le,envMapMode:le&&K.mapping,envMapPMREM:oe,envMapMaxLod:oe?xt.length-1:null,envMapSize:oe?xt[0].width:null,aoMap:qe,lightMap:Ne,bumpMap:Je,normalMap:Le,displacementMap:et,emissiveMap:Ve,normalMapObjectSpace:Le&&g.normalMapType===ah,normalMapTangentSpace:Le&&g.normalMapType===ao,packedNormalMap:Le&&g.normalMapType===ao&&Wg(g.normalMap.format),metalnessMap:vt,roughnessMap:S,anisotropy:G,anisotropyMap:J,clearcoat:w,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:Y,diffuseRoughness:I,diffuseRoughnessMap:me,dispersion:z,retroreflection:y,iridescence:k,iridescenceMap:pe,iridescenceThicknessMap:we,sheen:D,sheenColorMap:De,sheenRoughnessMap:he,specularMap:ue,specularColorMap:Ce,specularIntensityMap:Ke,transmission:X,transmissionMap:N,thicknessMap:ce,gradientMap:ve,opaque:g.transparent===!1&&g.blending===ys&&g.alphaToCoverage===!1,alphaMap:Se,alphaTest:Be,alphaHash:ke,combine:g.combine,mapUv:Xe&&p(g.map.channel),aoMapUv:qe&&p(g.aoMap.channel),lightMapUv:Ne&&p(g.lightMap.channel),bumpMapUv:Je&&p(g.bumpMap.channel),normalMapUv:Le&&p(g.normalMap.channel),displacementMapUv:et&&p(g.displacementMap.channel),emissiveMapUv:Ve&&p(g.emissiveMap.channel),metalnessMapUv:vt&&p(g.metalnessMap.channel),roughnessMapUv:S&&p(g.roughnessMap.channel),anisotropyMapUv:J&&p(g.anisotropyMap.channel),clearcoatMapUv:E&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(g.sheenRoughnessMap.channel),specularMapUv:ue&&p(g.specularMap.channel),specularColorMapUv:Ce&&p(g.specularColorMap.channel),specularIntensityMapUv:Ke&&p(g.specularIntensityMap.channel),transmissionMapUv:N&&p(g.transmissionMap.channel),thicknessMapUv:ce&&p(g.thicknessMap.channel),alphaMapUv:Se&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Le||G),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Xe||Se),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Le===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&Mt.getTransfer(g.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ve&&g.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(g.emissiveMap.colorSpace)===Ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cn,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ct&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&g.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function m(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)M.push(L),M.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(x(M,g),d(M,g)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function d(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function A(g){let M=h[g.type],L;if(M){let B=$n[M];L=Ah.clone(B.uniforms)}else L=g.uniforms;return L}function R(g,M){let L=f.get(M);return L!==void 0?++L.usedTimes:(L=new zg(i,M,g,s),l.push(L),f.set(M,L)),L}function T(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),f.delete(g.cacheKey),g.destroy()}}function F(g){o.remove(g)}function C(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:A,acquireProgram:R,releaseProgram:T,releaseShaderCache:F,programs:l,dispose:C}}function Kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,b,m,x,d){let A=i[e];return A===void 0?(A={id:h.id,object:h,geometry:p,material:b,materialVariant:a(h),groupOrder:m,renderOrder:h.renderOrder,z:x,group:d},i[e]=A):(A.id=h.id,A.object=h,A.geometry=p,A.material=b,A.materialVariant=a(h),A.groupOrder=m,A.renderOrder=h.renderOrder,A.z=x,A.group=d),e++,A}function c(h,p,b,m,x,d,A){A.reversedDepth===!0&&(x=-x);let R=o(h,p,b,m,x,d);b.transmission>0?n.push(R):b.transparent===!0?s.push(R):t.push(R)}function l(h,p,b,m,x,d){let A=o(h,p,b,m,x,d);b.transmission>0?n.unshift(A):b.transparent===!0?s.unshift(A):t.unshift(A)}function f(h,p){t.length>1&&t.sort(h||Qg),n.length>1&&n.sort(p||kh),s.length>1&&s.sort(p||kh)}function u(){for(let h=e,p=i.length;h<p;h++){let b=i[h];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function Xg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new pt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jg=0;function Zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $g(i){let e=new Yg,t=jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ae,r=new Ht,a=new Ht;function o(l){let f=0,u=0,h=0,p=0,b=0,m=0,x=0,d=0,A=0,R=0,T=0,F=0,C=0,g=0,M=0,L=0;l.sort(Zg);for(let O=0,q=l.length;O<q;O++){let H=l[O],U=H.color,Q=H.intensity,ne=H.distance,K=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Fi?K=H.shadow.map.texture:K=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)f+=U.r*Q,u+=U.g*Q,h+=U.b*Q;else if(H.isSunLight){let re=e.get(H);if(re.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ee=H.shadow,W=t.get(H);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[b]=W,n.sunShadowMap[b]=K;let fe=ee.getViewportCount();for(let ge=0;ge<fe;ge++)n.sunShadowMatrix[m+ge]=ee.getMatrix(ge),n.sunShadowCascade[m+ge]=ee._cascadeData[ge];m+=fe,b++}n.sun[p]=re,p++}else if(H.isDirectionalLight){let re=e.get(H);if(re.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ee=H.shadow,W=t.get(H);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[x]=W,n.directionalShadowMap[x]=K,n.directionalShadowMatrix[x]=H.shadow.matrix,F++}n.directional[x]=re,x++}else if(H.isSpotLight){let re=e.get(H);re.position.setFromMatrixPosition(H.matrixWorld),re.color.copy(U).multiplyScalar(Q),re.distance=ne,re.coneCos=Math.cos(H.angle),re.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),re.decay=H.decay,n.spot[A]=re;let ee=H.shadow;if(H.map&&(n.spotLightMap[M]=H.map,M++,ee.updateMatrices(H),H.castShadow&&L++),n.spotLightMatrix[A]=ee.matrix,H.castShadow){let W=t.get(H);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[A]=W,n.spotShadowMap[A]=K,g++}A++}else if(H.isRectAreaLight){let re=e.get(H);re.color.copy(U).multiplyScalar(Q),re.halfWidth.set(H.width*.5,0,0),re.halfHeight.set(0,H.height*.5,0),n.rectArea[R]=re,R++}else if(H.isPointLight){let re=e.get(H);if(re.color.copy(H.color).multiplyScalar(H.intensity),re.distance=H.distance,re.decay=H.decay,H.castShadow){let ee=H.shadow,W=t.get(H);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=H.shadow.matrix,C++}n.point[d]=re,d++}else if(H.isHemisphereLight){let re=e.get(H);re.skyColor.copy(H.color).multiplyScalar(Q),re.groundColor.copy(H.groundColor).multiplyScalar(Q),n.hemi[T]=re,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let B=n.hash;(B.sunLength!==p||B.directionalLength!==x||B.pointLength!==d||B.spotLength!==A||B.rectAreaLength!==R||B.hemiLength!==T||B.numSunShadows!==b||B.numDirectionalShadows!==F||B.numPointShadows!==C||B.numSpotShadows!==g||B.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=x,n.spot.length=A,n.rectArea.length=R,n.point.length=d,n.hemi.length=T,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,B.sunLength=p,B.directionalLength=x,B.pointLength=d,B.spotLength=A,B.rectAreaLength=R,B.hemiLength=T,B.numSunShadows=b,B.numDirectionalShadows=F,B.numPointShadows=C,B.numSpotShadows=g,B.numSpotMaps=M,n.version=Jg++)}function c(l,f){let u=0,h=0,p=0,b=0,m=0,x=0,d=f.matrixWorldInverse;for(let A=0,R=l.length;A<R;A++){let T=l[A];if(T.isSunLight){let F=n.sun[u];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(d),u++}else if(T.isDirectionalLight){let F=n.directional[h];F.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(d),h++}else if(T.isSpotLight){let F=n.spot[b];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(d),F.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(d),b++}else if(T.isRectAreaLight){let F=n.rectArea[m];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(d),a.identity(),r.copy(T.matrixWorld),r.premultiply(d),a.extractRotation(r),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),m++}else if(T.isPointLight){let F=n.point[p];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(d),p++}else if(T.isHemisphereLight){let F=n.hemi[x];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(d),x++}}}return{setup:o,setupView:c,state:n}}function Hh(i){let e=new $g(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function e0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hh(i),e.set(s,[o])):r>=a.length?(o=new Hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t0=`void main() {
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
}`,i0=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],s0=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],zh=new Ht,or=new ae,zc=new ae;function r0(i,e,t){let n=new _i,s=new it,r=new it,a=new ot,o=new oa,c=new ca,l={},f=t.maxTextureSize,u={[Dn]:en,[en]:Dn,[cn]:cn},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:t0,fragmentShader:n0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let b=new Kt;b.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new on(b,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let d=this.type;this.render=function(C,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===zl&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let L=i.getRenderTarget(),B=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Hi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=d!==this.type;H&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Q=>Q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Q=C.length;U<Q;U++){let ne=C[U],K=ne.shadow;if(K===void 0){ut("WebGLShadowMap:",ne,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let re=K.getFrameExtents();s.multiply(re),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/re.x),s.x=r.x*re.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/re.y),s.y=r.y*re.y,K.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ee,K.map===null||H===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===bs){if(ne.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new $t(s.x,s.y,{format:Fi,type:mn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),K.map.texture.name=ne.name+".shadowMap",K.map.depthTexture=new li(s.x,s.y,Fn),K.map.depthTexture.name=ne.name+".shadowMapDepth",K.map.depthTexture.format=Xn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Nt,K.map.depthTexture.magFilter=Nt}else ne.isPointLight?(K.map=new Wi(s.x),K.map.depthTexture=new Vs(s.x,zn)):(K.map=new $t(s.x,s.y),K.map.depthTexture=new li(s.x,s.y,zn)),K.map.depthTexture.name=ne.name+".shadowMap",K.map.depthTexture.format=Xn,this.type===Ys?(K.map.depthTexture.compareFunction=ee?Sc:Cc,K.map.depthTexture.minFilter=Vt,K.map.depthTexture.magFilter=Vt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Nt,K.map.depthTexture.magFilter=Nt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let W=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ne.isPointLight!==!0&&K.updateMatrices(ne,M);let fe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:M.layers;for(let ge=0;ge<W;ge++){let Oe=K.getCamera(ge);if(ne.isPointLight){let ie=K.camera,de=K.matrix,_e=ne.distance||ie.far;_e!==ie.far&&(ie.far=_e,ie.updateProjectionMatrix()),or.setFromMatrixPosition(ne.matrixWorld),ie.position.copy(or),zc.copy(ie.position),zc.add(i0[ge]),ie.up.copy(s0[ge]),ie.lookAt(zc),ie.updateMatrixWorld(),de.makeTranslation(-or.x,-or.y,-or.z),zh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),K._frustum.setFromProjectionMatrix(zh,ie.coordinateSystem,ie.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(K.map),i.clear());let ie=K.getViewport(ge);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),q.viewport(a)}n=K.getFrustum(ge),T(g,M,Oe,ne,fe,this.type)}K.isPointLightShadow!==!0&&this.type===bs&&A(K,M),K.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(L,B,O)};function A(C,g){let M=e.update(m);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new $t(s.x,s.y,{format:Fi,type:mn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(g,null,M,h,m,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(g,null,M,p,m,null)}function R(C,g,M,L){let B=null,O=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(O!==void 0)B=O;else if(B=M.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let q=B.uuid,H=g.uuid,U=l[q];U===void 0&&(U={},l[q]=U);let Q=U[H];Q===void 0&&(Q=B.clone(),U[H]=Q,g.addEventListener("dispose",F)),B=Q}if(B.visible=g.visible,B.wireframe=g.wireframe,L===bs?B.side=g.shadowSide!==null?g.shadowSide:g.side:B.side=g.shadowSide!==null?g.shadowSide:u[g.side],B.alphaMap=g.alphaMap,B.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,B.map=g.map,B.clipShadows=g.clipShadows,B.clippingPlanes=g.clippingPlanes,B.clipIntersection=g.clipIntersection,B.displacementMap=g.displacementMap,B.displacementScale=g.displacementScale,B.displacementBias=g.displacementBias,B.wireframeLinewidth=g.wireframeLinewidth,B.linewidth=g.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let q=i.properties.get(B);q.light=M}return B}function T(C,g,M,L,B,O){if(C.visible===!1)return;if(C.layers.test(B)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&O===bs)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let U=e.update(C),Q=C.material;if(Array.isArray(Q)){let ne=U.groups;for(let K=0,re=ne.length;K<re;K++){let ee=ne[K],W=Q[ee.materialIndex];if(W&&W.visible){let fe=R(C,W,L,O);C.onBeforeShadow(i,C,g,M,U,fe,ee),i.renderBufferDirect(M,null,U,fe,C,ee),C.onAfterShadow(i,C,g,M,U,fe,ee)}}}else if(Q.visible){let ne=R(C,Q,L,O);C.onBeforeShadow(i,C,g,M,U,ne,null),i.renderBufferDirect(M,null,U,ne,C,null),C.onAfterShadow(i,C,g,M,U,ne,null)}}let H=C.children;for(let U=0,Q=H.length;U<Q;U++)T(H[U],g,M,L,B,O)}function F(C){C.target.removeEventListener("dispose",F);for(let M in l){let L=l[M],B=C.target.uuid;B in L&&(L[B].dispose(),delete L[B])}}}function a0(i,e){function t(){let N=!1,ce=new ot,ve=null,Se=new ot(0,0,0,0);return{setMask:function(Be){ve!==Be&&!N&&(i.colorMask(Be,Be,Be,Be),ve=Be)},setLocked:function(Be){N=Be},setClear:function(Be,ke,ct,xe,xt){xt===!0&&(Be*=xe,ke*=xe,ct*=xe),ce.set(Be,ke,ct,xe),Se.equals(ce)===!1&&(i.clearColor(Be,ke,ct,xe),Se.copy(ce))},reset:function(){N=!1,ve=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,ce=!1,ve=null,Se=null,Be=null;return{setReversed:function(ke){if(ce!==ke){let ct=e.get("EXT_clip_control");ke?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ce=ke;let xe=Be;Be=null,this.setClear(xe)}},getReversed:function(){return ce},setTest:function(ke){ke?Ae(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ke){ve!==ke&&!N&&(i.depthMask(ke),ve=ke)},setFunc:function(ke){if(ce&&(ke=vh[ke]),Se!==ke){switch(ke){case Vr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case qr:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Kr:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ke}},setLocked:function(ke){N=ke},setClear:function(ke){Be!==ke&&(Be=ke,ce&&(ke=1-ke),i.clearDepth(ke))},reset:function(){N=!1,ve=null,Se=null,Be=null,ce=!1}}}function s(){let N=!1,ce=null,ve=null,Se=null,Be=null,ke=null,ct=null,xe=null,xt=null;return{setTest:function(tt){N||(tt?Ae(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(tt){ce!==tt&&!N&&(i.stencilMask(tt),ce=tt)},setFunc:function(tt,Ge,At){(ve!==tt||Se!==Ge||Be!==At)&&(i.stencilFunc(tt,Ge,At),ve=tt,Se=Ge,Be=At)},setOp:function(tt,Ge,At){(ke!==tt||ct!==Ge||xe!==At)&&(i.stencilOp(tt,Ge,At),ke=tt,ct=Ge,xe=At)},setLocked:function(tt){N=tt},setClear:function(tt){xt!==tt&&(i.clearStencil(tt),xt=tt)},reset:function(){N=!1,ce=null,ve=null,Se=null,Be=null,ke=null,ct=null,xe=null,xt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,f={},u={},h={},p=new WeakMap,b=[],m=null,x=!1,d=null,A=null,R=null,T=null,F=null,C=null,g=null,M=new pt(0,0,0),L=0,B=!1,O=null,q=null,H=null,U=null,Q=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,re=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(ee)[1]),K=re>=1):ee.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),K=re>=2);let W=null,fe={},ge=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),ie=new ot().fromArray(ge),de=new ot().fromArray(Oe);function _e(N,ce,ve,Se){let Be=new Uint8Array(4),ke=i.createTexture();i.bindTexture(N,ke),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<ve;ct++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(ce+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return ke}let Fe={};Fe[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(ls),Le(!1),et(sc),Ae(i.CULL_FACE),Ne(Hi);function Ae(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Pe(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function ht(N,ce){return N===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ce&&h[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),h[i.DRAW_FRAMEBUFFER]=ce,h[i.READ_FRAMEBUFFER]=ce,!0):h[N]===ce?!1:(i.bindFramebuffer(N,ce),h[N]=ce,!0)}function Xe(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),h[N]||null}function $(N,ce){let ve=b,Se=!1;if(N){ve=p.get(ce),ve===void 0&&(ve=[],p.set(ce,ve));let Be=N.textures;if(ve.length!==Be.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,ct=Be.length;ke<ct;ke++)ve[ke]=i.COLOR_ATTACHMENT0+ke;ve.length=Be.length,Se=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ve)}function le(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let oe={[Ti]:i.FUNC_ADD,[Vl]:i.FUNC_SUBTRACT,[Wl]:i.FUNC_REVERSE_SUBTRACT};oe[ql]=i.MIN,oe[cc]=i.MAX;let qe={[js]:i.ZERO,[gn]:i.ONE,[Kl]:i.SRC_COLOR,[Di]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Ql]:i.ONE_MINUS_SRC_COLOR,[wn]:i.ONE_MINUS_SRC_ALPHA,[lc]:i.ONE_MINUS_DST_COLOR,[Yl]:i.ONE_MINUS_DST_ALPHA,[Zl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(N,ce,ve,Se,Be,ke,ct,xe,xt,tt){if(N===Hi){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(Ae(i.BLEND),x=!0),N!==Gn){if(N!==d||tt!==B){if((A!==Ti||F!==Ti)&&(i.blendEquation(i.FUNC_ADD),A=Ti,F=Ti),tt)switch(N){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",N);break}else switch(N){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",N);break}R=null,T=null,C=null,g=null,M.set(0,0,0),L=0,d=N,B=tt}return}Be=Be||ce,ke=ke||ve,ct=ct||Se,(ce!==A||Be!==F)&&(i.blendEquationSeparate(oe[ce],oe[Be]),A=ce,F=Be),(ve!==R||Se!==T||ke!==C||ct!==g)&&(i.blendFuncSeparate(qe[ve],qe[Se],qe[ke],qe[ct]),R=ve,T=Se,C=ke,g=ct),(xe.equals(M)===!1||xt!==L)&&(i.blendColor(xe.r,xe.g,xe.b,xt),M.copy(xe),L=xt),d=N,B=!1}function Je(N,ce){N.side===cn?Pe(i.CULL_FACE):Ae(i.CULL_FACE);let ve=N.side===en;ce&&(ve=!ve),Le(ve),N.blending===ys&&N.transparent===!1?Ne(Hi):Ne(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Se=N.stencilWrite;o.setTest(Se),Se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(N){O!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),O=N)}function et(N){N!==Gl?(Ae(i.CULL_FACE),N!==q&&(N===sc?i.cullFace(i.BACK):N===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),q=N}function Ve(N){N!==H&&(K&&i.lineWidth(N),H=N)}function vt(N,ce,ve){N?(Ae(i.POLYGON_OFFSET_FILL),(U!==ce||Q!==ve)&&(U=ce,Q=ve,a.getReversed()&&(ce=-ce,ve=-ve),i.polygonOffset(ce,ve))):Pe(i.POLYGON_OFFSET_FILL)}function S(N){N?Ae(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function G(N){N===void 0&&(N=i.TEXTURE0+ne-1),W!==N&&(i.activeTexture(N),W=N)}function w(N,ce,ve){ve===void 0&&(W===null?ve=i.TEXTURE0+ne-1:ve=W);let Se=fe[ve];Se===void 0&&(Se={type:void 0,texture:void 0},fe[ve]=Se),(Se.type!==N||Se.texture!==ce)&&(W!==ve&&(i.activeTexture(ve),W=ve),i.bindTexture(N,ce||Fe[N]),Se.type=N,Se.texture=ce)}function I(){let N=fe[W];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function z(){try{i.compressedTexImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function k(){try{i.texSubImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function D(){try{i.texSubImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function E(){try{i.texStorage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function v(){try{i.texStorage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function Y(){try{i.texImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function me(){try{i.texImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function pe(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function we(N,ce){u[N]!==ce&&(i.pixelStorei(N,ce),u[N]=ce)}function De(N){ie.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ie.copy(N))}function he(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function ue(N,ce){let ve=l.get(ce);ve===void 0&&(ve=new WeakMap,l.set(ce,ve));let Se=ve.get(N);Se===void 0&&(Se=i.getUniformBlockIndex(ce,N.name),i.uniformBlockBinding(ce,Se,Se),ve.set(N,Se))}function Ce(N,ce,ve){let Be=l.get(ce).get(N);c[Be]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Be,ve),c[Be]=ve)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},W=null,fe={},h={},c={},p=new WeakMap,b=[],m=null,x=!1,d=null,A=null,R=null,T=null,F=null,C=null,g=null,M=new pt(0,0,0),L=0,B=!1,O=null,q=null,H=null,U=null,Q=null,ie.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Pe,bindFramebuffer:ht,getBoundFramebuffer:Xe,drawBuffers:$,useProgram:le,setBlending:Ne,setMaterial:Je,setFlipSided:Le,setCullFace:et,setLineWidth:Ve,setPolygonOffset:vt,setScissorTest:S,activeTexture:G,bindTexture:w,unbindTexture:I,compressedTexImage2D:z,compressedTexImage3D:y,texImage2D:Y,texImage3D:me,pixelStorei:we,getParameter:pe,updateUBOMapping:ue,uniformBlockBinding:Ce,texStorage2D:E,texStorage3D:v,texSubImage2D:k,texSubImage3D:D,compressedTexSubImage2D:X,compressedTexSubImage3D:J,scissor:De,viewport:he,reset:Ke}}function o0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,f=new WeakMap,u=new Set,h,p=new WeakMap,b=new Set,m=new FinalizationRegistry(E=>b.delete(E)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,v){return x?new OffscreenCanvas(E,v):ds("canvas")}function A(E,v,Y){let me=1,pe=J(E);if((pe.width>Y||pe.height>Y)&&(me=Y/Math.max(pe.width,pe.height)),me<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let we=Math.floor(me*pe.width),De=Math.floor(me*pe.height);h===void 0&&(h=d(we,De));let he=v?d(we,De):h;return he.width=we,he.height=De,he.getContext("2d").drawImage(E,0,0,we,De),ut("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+we+"x"+De+")."),he}else return"data"in E&&ut("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),E;return E}function R(E){return E.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function F(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(E,v,Y,me,pe,we=!1){if(E!==null){if(i[E]!==void 0)return i[E];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let De;me&&(De=e.get("EXT_texture_norm16"),De||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=v;if(v===i.RED&&(Y===i.FLOAT&&(he=i.R32F),Y===i.HALF_FLOAT&&(he=i.R16F),Y===i.UNSIGNED_BYTE&&(he=i.R8),Y===i.UNSIGNED_SHORT&&De&&(he=De.R16_EXT),Y===i.SHORT&&De&&(he=De.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.R8UI),Y===i.UNSIGNED_SHORT&&(he=i.R16UI),Y===i.UNSIGNED_INT&&(he=i.R32UI),Y===i.BYTE&&(he=i.R8I),Y===i.SHORT&&(he=i.R16I),Y===i.INT&&(he=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(he=i.RG32F),Y===i.HALF_FLOAT&&(he=i.RG16F),Y===i.UNSIGNED_BYTE&&(he=i.RG8),Y===i.UNSIGNED_SHORT&&De&&(he=De.RG16_EXT),Y===i.SHORT&&De&&(he=De.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RG8UI),Y===i.UNSIGNED_SHORT&&(he=i.RG16UI),Y===i.UNSIGNED_INT&&(he=i.RG32UI),Y===i.BYTE&&(he=i.RG8I),Y===i.SHORT&&(he=i.RG16I),Y===i.INT&&(he=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Y===i.UNSIGNED_INT&&(he=i.RGB32UI),Y===i.BYTE&&(he=i.RGB8I),Y===i.SHORT&&(he=i.RGB16I),Y===i.INT&&(he=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Y===i.UNSIGNED_INT&&(he=i.RGBA32UI),Y===i.BYTE&&(he=i.RGBA8I),Y===i.SHORT&&(he=i.RGBA16I),Y===i.INT&&(he=i.RGBA32I)),v===i.RGB&&(Y===i.UNSIGNED_SHORT&&De&&(he=De.RGB16_EXT),Y===i.SHORT&&De&&(he=De.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),v===i.RGBA){let ue=we?Us:Mt.getTransfer(pe);Y===i.FLOAT&&(he=i.RGBA32F),Y===i.HALF_FLOAT&&(he=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(he=ue===Ft?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&De&&(he=De.RGBA16_EXT),Y===i.SHORT&&De&&(he=De.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function g(E,v){let Y;return E?v===null||v===zn||v===zi?Y=i.DEPTH24_STENCIL8:v===Fn?Y=i.DEPTH32F_STENCIL8:v===_s&&(Y=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zn||v===zi?Y=i.DEPTH_COMPONENT24:v===Fn?Y=i.DEPTH_COMPONENT32F:v===_s&&(Y=i.DEPTH_COMPONENT16),Y}function M(E,v){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==Nt&&E.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function L(E){let v=new WeakRef(E);n.get(E).__ref=v,b.add(v),m.register(E,v,v)}function B(E){let v=n.get(E).__ref;v!==void 0&&(b.delete(v),m.unregister(v))}function O(E){H(E.target)}function q(E){U(E.target)}function H(E){E.removeEventListener("dispose",O),B(E),ne(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&u.delete(E)}function U(E){E.removeEventListener("dispose",q),B(E),re(E)}function Q(){for(let E of b){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):H(v))}b.clear(),u.clear()}function ne(E){let v=n.get(E);if(v.__webglInit===void 0)return;let Y=E.source,me=p.get(Y);if(me){let pe=me[v.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&K(E),Object.keys(me).length===0&&p.delete(Y)}n.remove(E)}function K(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let Y=E.source,me=p.get(Y);delete me[v.__cacheKey],a.memory.textures--}function re(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Y=E.depthTexture;if(Y&&Y.renderTarget===E&&H(Y),E.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(v.__webglFramebuffer[pe]))for(let we=0;we<v.__webglFramebuffer[pe].length;we++)i.deleteFramebuffer(v.__webglFramebuffer[pe][we]);else i.deleteFramebuffer(v.__webglFramebuffer[pe]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[pe])}else{if(Array.isArray(v.__webglFramebuffer))for(let pe=0;pe<v.__webglFramebuffer.length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[pe]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let pe=0;pe<v.__webglColorRenderbuffer.length;pe++)v.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[pe]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let me=E.textures;for(let pe=0,we=me.length;pe<we;pe++){let De=n.get(me[pe]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(me[pe])}n.remove(E)}let ee=0;function W(){ee=0}function fe(){return ee}function ge(E){ee=E}function Oe(){let E=ee;return E>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,E}function ie(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function de(E,v){let Y=n.get(E);if(E.isVideoTexture&&D(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Y.__version!==E.version){let me=E.image;if(me===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(Y,E,v);return}}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function _e(E,v){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){Ne(Y,E,v);return}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function Fe(E,v){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){Ne(Y,E,v);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function Ae(E,v){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){Je(Y,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let Pe={[jr]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[hs]:i.MIRRORED_REPEAT},ht={[Nt]:i.NEAREST,[Ea]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Xe={[ch]:i.NEVER,[Bc]:i.ALWAYS,[lh]:i.LESS,[Cc]:i.LEQUAL,[hh]:i.EQUAL,[Sc]:i.GEQUAL,[uh]:i.GREATER,[dh]:i.NOTEQUAL};function $(E,v){let Y=v.magFilter,me=v.minFilter;if(v.type===Fn&&v.format!==Xn&&v.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((Y!==Nt||me!==Nt&&me!==Ea)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Nt,me=me!==Nt&&me!==Vt&&v.mipmaps.length>0?Ea:Nt),i.texParameteri(E,i.TEXTURE_WRAP_S,Pe[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Pe[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Pe[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ht[Y]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ht[me]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Xe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==xc&&v.minFilter!==Hn||v.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function le(E,v){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",O),L(v));let me=v.source,pe=p.get(me);pe===void 0&&(pe={},p.set(me,pe));let we=ie(v);if(we!==E.__cacheKey){pe[we]===void 0&&(pe[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),pe[we].usedTimes++;let De=pe[E.__cacheKey];De!==void 0&&(pe[E.__cacheKey].usedTimes--,De.usedTimes===0&&K(v)),E.__cacheKey=we,E.__webglTexture=pe[we].texture}return Y}function oe(E,v,Y){return Math.floor(Math.floor(E/Y)/v)}function qe(E,v,Y,me){let we=E.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Y,me,v.data);else{we.sort((Ke,N)=>Ke.start-N.start);let De=0;for(let Ke=1;Ke<we.length;Ke++){let N=we[De],ce=we[Ke],ve=N.start+N.count,Se=oe(ce.start,v.width,4),Be=oe(N.start,v.width,4);ce.start<=ve+1&&Se===Be&&oe(ce.start+ce.count-1,v.width,4)===Se?N.count=Math.max(N.count,ce.start+ce.count-N.start):(++De,we[De]=ce)}we.length=De+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ke=0,N=we.length;Ke<N;Ke++){let ce=we[Ke],ve=Math.floor(ce.start/4),Se=Math.ceil(ce.count/4),Be=ve%v.width,ke=Math.floor(ve/v.width),ct=Se,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Be,ke,ct,xe,Y,me,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function Ne(E,v,Y){let me=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(me=i.TEXTURE_3D);let pe=le(E,v),we=v.source;t.bindTexture(me,E.__webglTexture,i.TEXTURE0+Y);let De=n.get(we);if(we.version!==De.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xe=Mt.getPrimaries(Mt.workingColorSpace),xt=v.colorSpace===In?null:Mt.getPrimaries(v.colorSpace),tt=v.colorSpace===In||xe===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ue=A(v.image,!1,s.maxTextureSize);ue=X(v,ue);let Ce=r.convert(v.format,v.colorSpace),Ke=r.convert(v.type),N=C(v.internalFormat,Ce,Ke,v.normalized,v.colorSpace,v.isVideoTexture);$(me,v);let ce,ve=v.mipmaps,Se=v.isVideoTexture!==!0,Be=De.__version===void 0||pe===!0,ke=we.dataReady,ct=M(v,ue);if(v.isDepthTexture)N=g(v.format===Jn,v.type),Be&&(Se?t.texStorage2D(i.TEXTURE_2D,1,N,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,N,ue.width,ue.height,0,Ce,Ke,null));else if(v.isDataTexture)if(ve.length>0){Se&&Be&&t.texStorage2D(i.TEXTURE_2D,ct,N,ve[0].width,ve[0].height);for(let xe=0,xt=ve.length;xe<xt;xe++)ce=ve[xe],Se?ke&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ce.width,ce.height,Ce,Ke,ce.data):t.texImage2D(i.TEXTURE_2D,xe,N,ce.width,ce.height,0,Ce,Ke,ce.data);v.generateMipmaps=!1}else Se?(Be&&t.texStorage2D(i.TEXTURE_2D,ct,N,ue.width,ue.height),ke&&qe(v,ue,Ce,Ke)):t.texImage2D(i.TEXTURE_2D,0,N,ue.width,ue.height,0,Ce,Ke,ue.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Se&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,N,ve[0].width,ve[0].height,ue.depth);for(let xe=0,xt=ve.length;xe<xt;xe++)if(ce=ve[xe],v.format!==xn)if(Ce!==null)if(Se){if(ke)if(v.layerUpdates.size>0){let tt=Lc(ce.width,ce.height,v.format,v.type);for(let Ge of v.layerUpdates){let At=ce.data.subarray(Ge*tt/ce.data.BYTES_PER_ELEMENT,(Ge+1)*tt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ge,ce.width,ce.height,1,Ce,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ce.width,ce.height,ue.depth,Ce,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,N,ce.width,ce.height,ue.depth,0,ce.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ce.width,ce.height,ue.depth,Ce,Ke,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,N,ce.width,ce.height,ue.depth,0,Ce,Ke,ce.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Se&&Be&&t.texStorage2D(i.TEXTURE_2D,ct,N,ve[0].width,ve[0].height);for(let xe=0,xt=ve.length;xe<xt;xe++)ce=ve[xe],v.format!==xn?Ce!==null?Se?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ce.width,ce.height,Ce,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,N,ce.width,ce.height,0,ce.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ke&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ce.width,ce.height,Ce,Ke,ce.data):t.texImage2D(i.TEXTURE_2D,xe,N,ce.width,ce.height,0,Ce,Ke,ce.data)}else if(v.isDataArrayTexture)if(Se){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,N,ue.width,ue.height,ue.depth),ke)if(v.layerUpdates.size>0){let xe=Lc(ue.width,ue.height,v.format,v.type);for(let xt of v.layerUpdates){let tt=ue.data.subarray(xt*xe/ue.data.BYTES_PER_ELEMENT,(xt+1)*xe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,ue.width,ue.height,1,Ce,Ke,tt)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ke,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ue.width,ue.height,ue.depth,0,Ce,Ke,ue.data);else if(v.isData3DTexture)Se?(Be&&t.texStorage3D(i.TEXTURE_3D,ct,N,ue.width,ue.height,ue.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ke,ue.data)):t.texImage3D(i.TEXTURE_3D,0,N,ue.width,ue.height,ue.depth,0,Ce,Ke,ue.data);else if(v.isFramebufferTexture){if(Be)if(Se)t.texStorage2D(i.TEXTURE_2D,ct,N,ue.width,ue.height);else{let xe=ue.width,xt=ue.height;for(let tt=0;tt<ct;tt++)t.texImage2D(i.TEXTURE_2D,tt,N,xe,xt,0,Ce,Ke,null),xe>>=1,xt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==xe){xe.appendChild(ue),u.add(v),xe.onpaint=At=>{let Ot=At.changedElements;for(let nn of u)Ot.includes(nn.image)&&(nn.needsUpdate=!0)},xe.requestPaint();return}let xt;try{xt=xe.getElementImageDefaultSize(ue)}catch(At){if(At.name!=="InvalidStateError")throw At;xe.requestPaint();return}let tt=Math.ceil(xt.width),Ge=Math.ceil(xt.height);if(tt===0||Ge===0)return;(Be||E.__width!==tt||E.__height!==Ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,tt,Ge,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=tt,E.__height=Ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:tt,height:Ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Se&&Be){let xe=J(ve[0]);t.texStorage2D(i.TEXTURE_2D,ct,N,xe.width,xe.height)}for(let xe=0,xt=ve.length;xe<xt;xe++)ce=ve[xe],Se?ke&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ce,Ke,ce):t.texImage2D(i.TEXTURE_2D,xe,N,Ce,Ke,ce);v.generateMipmaps=!1}else if(Se){if(Be){let xe=J(ue);t.texStorage2D(i.TEXTURE_2D,ct,N,xe.width,xe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ke,ue)}else t.texImage2D(i.TEXTURE_2D,0,N,Ce,Ke,ue);R(v)&&v.mipmapsAutoUpdate===!0&&T(me),De.__version=we.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Je(E,v,Y){if(v.image.length!==6)return;let me=le(E,v),pe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+Y);let we=n.get(pe);if(pe.version!==we.__version||me===!0){t.activeTexture(i.TEXTURE0+Y);let De=Mt.getPrimaries(Mt.workingColorSpace),he=v.colorSpace===In?null:Mt.getPrimaries(v.colorSpace),ue=v.colorSpace===In||De===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Ke=v.image[0]&&v.image[0].isDataTexture,N=[];for(let Ge=0;Ge<6;Ge++)!Ce&&!Ke?N[Ge]=A(v.image[Ge],!0,s.maxCubemapSize):N[Ge]=Ke?v.image[Ge].image:v.image[Ge],N[Ge]=X(v,N[Ge]);let ce=N[0],ve=r.convert(v.format,v.colorSpace),Se=r.convert(v.type),Be=C(v.internalFormat,ve,Se,v.normalized,v.colorSpace),ke=v.isVideoTexture!==!0,ct=we.__version===void 0||me===!0,xe=pe.dataReady,xt=M(v,ce);$(i.TEXTURE_CUBE_MAP,v);let tt;if(v.isDepthTexture){if(Be=g(v.format===Jn,v.type),ct)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,ce.width,ce.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Be,ce.width,ce.height,0,ve,Se,null)}else if(Ce){ke&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Be,ce.width,ce.height);for(let Ge=0;Ge<6;Ge++){tt=N[Ge].mipmaps;for(let At=0;At<tt.length;At++){let Ot=tt[At];v.format!==xn?ve!==null?ke?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,0,0,Ot.width,Ot.height,ve,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,Be,Ot.width,Ot.height,0,Ot.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,0,0,Ot.width,Ot.height,ve,Se,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,Be,Ot.width,Ot.height,0,ve,Se,Ot.data)}}}else{if(tt=v.mipmaps,ke&&ct){tt.length>0&&xt++;let Ge=J(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Be,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Ke){ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,N[Ge].width,N[Ge].height,ve,Se,N[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Be,N[Ge].width,N[Ge].height,0,ve,Se,N[Ge].data);for(let At=0;At<tt.length;At++){let nn=tt[At].image[Ge].image;ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,0,0,nn.width,nn.height,ve,Se,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,Be,nn.width,nn.height,0,ve,Se,nn.data)}}else{ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ve,Se,N[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Be,ve,Se,N[Ge]);for(let At=0;At<tt.length;At++){let Ot=tt[At];ke?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,0,0,ve,Se,Ot.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,Be,ve,Se,Ot.image[Ge])}}}R(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),we.__version=pe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Le(E,v,Y,me,pe,we){let De=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),ue=C(Y.internalFormat,De,he,Y.normalized,Y.colorSpace),Ce=n.get(v),Ke=n.get(Y);if(Ke.__renderTarget=v,!Ce.__hasExternalTextures){let N=Math.max(1,v.width>>we),ce=Math.max(1,v.height>>we);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,we,ue,N,ce,v.depth,0,De,he,null):t.texImage2D(pe,we,ue,N,ce,0,De,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),k(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,pe,Ke.__webglTexture,0,y(v)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,pe,Ke.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let me=v.depthTexture,pe=me&&me.isDepthTexture?me.type:null,we=g(v.stencilBuffer,pe),De=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,y(v),we,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,y(v),we,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,we,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,E)}else{let me=v.textures;for(let pe=0;pe<me.length;pe++){let we=me[pe],De=r.convert(we.format,we.colorSpace),he=r.convert(we.type),ue=C(we.internalFormat,De,he,we.normalized,we.colorSpace);k(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,y(v),ue,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,y(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(E,v,Y){let me=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(v.depthTexture);pe.__renderTarget=v;let we=me?v.depthTexture.image[0]:v.depthTexture.image;(!pe.__webglTexture||we.width!==v.width||we.height!==v.height)&&(we.width=v.width,we.height=v.height,v.depthTexture.needsUpdate=!0),me?Ae(v.depthTexture,0):de(v.depthTexture,0);let De=pe.__webglTexture,he=y(v),ue=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ce=v.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)k(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ue,De,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ue,De,0);else if(v.depthTexture.format===Jn)k(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ue,De,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ue,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(E){let v=n.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let me=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),me){let pe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,me.removeEventListener("dispose",pe)};me.addEventListener("dispose",pe),v.__depthDisposeCallback=pe}v.__boundDepthTexture=me}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(Y)for(let me=0;me<6;me++)Ve(v.__webglFramebuffer[me],E,me);else E.texture.mipmaps.length>0?Ve(v.__webglFramebuffer[0],E,0):Ve(v.__webglFramebuffer,E,0);else if(Y){v.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[me]),v.__webglDepthbuffer[me]===void 0)v.__webglDepthbuffer[me]=i.createRenderbuffer(),et(v.__webglDepthbuffer[me],E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=v.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,we)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),et(v.__webglDepthbuffer,E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function S(E,v,Y){let me=n.get(E);v!==void 0&&Le(me.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&vt(E)}function G(E){let v=E.texture,Y=n.get(E),me=n.get(v);E.addEventListener("dispose",q),L(E);let pe=E.textures,we=E.isWebGLCubeRenderTarget===!0,De=pe.length>1;if(De||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=v.version,a.memory.textures++),we){Y.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps.length>0){Y.__webglFramebuffer[he]=[];for(let ue=0;ue<v.mipmaps.length;ue++)Y.__webglFramebuffer[he][ue]=i.createFramebuffer()}else Y.__webglFramebuffer[he]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)Y.__webglFramebuffer[he]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(De)for(let he=0,ue=pe.length;he<ue;he++){let Ce=n.get(pe[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&k(E)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let ue=pe[he];Y.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[he]);let Ce=r.convert(ue.format,ue.colorSpace),Ke=r.convert(ue.type),N=C(ue.internalFormat,Ce,Ke,ue.normalized,ue.colorSpace,E.isXRRenderTarget===!0),ce=y(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,N,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Y.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),et(Y.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),$(i.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps.length>0)for(let ue=0;ue<v.mipmaps.length;ue++)Le(Y.__webglFramebuffer[he][ue],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else Le(Y.__webglFramebuffer[he],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);R(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(De){for(let he=0,ue=pe.length;he<ue;he++){let Ce=pe[he],Ke=n.get(Ce),N=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(N=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ke.__webglTexture),$(N,Ce),Le(Y.__webglFramebuffer,E,Ce,i.COLOR_ATTACHMENT0+he,N,0),R(Ce)&&T(N)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,me.__webglTexture),$(he,v),v.mipmaps.length>0)for(let ue=0;ue<v.mipmaps.length;ue++)Le(Y.__webglFramebuffer[ue],E,v,i.COLOR_ATTACHMENT0,he,ue);else Le(Y.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,he,0);R(v)?T(he):v.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&vt(E)}function w(E){let v=E.textures;for(let Y=0,me=v.length;Y<me;Y++){let pe=v[Y];if(R(pe)&&pe.mipmapsAutoUpdate===!0){let we=F(E),De=n.get(pe).__webglTexture;t.bindTexture(we,De),T(we),t.unbindTexture()}}}let I=[];function z(E){if(E.samples>0){if(k(E)===!1){let v=E.textures,Y=E.width,me=E.height,pe=i.COLOR_BUFFER_BIT,we=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(E),he=v.length>1;if(he)for(let Ce=0;Ce<v.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<v.length;Ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);let Ke=n.get(v[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,Y,me,0,0,Y,me,pe,i.NEAREST),c===!0&&(I.length=0,I.push(i.COLOR_ATTACHMENT0+Ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&I.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<v.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);let Ke=n.get(v[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function y(E){return Math.min(s.maxSamples,E.samples)}function k(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function D(E){let v=a.render.frame;f.get(E)!==v&&(f.set(E,v),E.update())}function X(E,v){let Y=E.colorSpace,me=E.format,pe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Y!==Ls&&Y!==In&&(Mt.getTransfer(Y)===Ft?(me!==xn||pe!==vn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Y)),v}function J(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=W,this.getTextureUnits=fe,this.setTextureUnits=ge,this.setTexture2D=de,this.setTexture2DArray=_e,this.setTexture3D=Fe,this.setTextureCube=Ae,this.rebindTextures=S,this.setupRenderTarget=G,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=k,this.dispose=Q}function c0(i,e){function t(n,s=In){let r,a=Mt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===bc)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Mc)return i.RGB;if(n===xn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ra||n===Fa||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Ua||n===Na||n===Oa||n===sr||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Ha||n===za||n===Va||n===Wa||n===qa||n===Ka||n===Qa||n===Xa||n===Ya||n===ja||n===Ja||n===Za||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===rr||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l0=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:l0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,p=null,b=null,m=typeof XRWebGLBinding<"u",x=new jc,d={},A=t.getContextAttributes(),R=null,T=null,F=[],C=[],g=new it,M=null,L=null,B=new un;B.viewport=new ot;let O=new un;O.viewport=new ot;let q=[B,O],H=new ya,U=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let de=F[ie];return de===void 0&&(de=new ms,F[ie]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ie){let de=F[ie];return de===void 0&&(de=new ms,F[ie]=de),de.getGripSpace()},this.getHand=function(ie){let de=F[ie];return de===void 0&&(de=new ms,F[ie]=de),de.getHandSpace()};function ne(ie){let de=C.indexOf(ie.inputSource);if(de===-1)return;let _e=F[de];_e!==void 0&&(_e.update(ie.inputSource,ie.frame,l||a),_e.dispatchEvent({type:ie.type,data:ie.inputSource}))}function K(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",re);for(let ie=0;ie<F.length;ie++){let de=C[ie];de!==null&&(C[ie]=null,F[ie].disconnect(de))}U=null,Q=null,x.reset();for(let ie in d)delete d[ie];if(e.setRenderTarget(R),p=null,h=null,u=null,s=null,T=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),L!==null){let ie=L.camera;ie.fov=L.fov,ie.zoom=L.zoom,ie.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",K),s.addEventListener("inputsourceschange",re),A.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Fe=null,Ae=null;A.depth&&(Ae=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=A.stencil?Jn:Xn,Fe=A.stencil?zi:zn);let Pe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Pe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new $t(h.textureWidth,h.textureHeight,{format:xn,type:vn,depthTexture:new li(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new $t(p.framebufferWidth,p.framebufferHeight,{format:xn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(ie){for(let de=0;de<ie.removed.length;de++){let _e=ie.removed[de],Fe=C.indexOf(_e);Fe>=0&&(C[Fe]=null,F[Fe].disconnect(_e))}for(let de=0;de<ie.added.length;de++){let _e=ie.added[de],Fe=C.indexOf(_e);if(Fe===-1){for(let Pe=0;Pe<F.length;Pe++)if(Pe>=C.length){C.push(_e),Fe=Pe;break}else if(C[Pe]===null){C[Pe]=_e,Fe=Pe;break}if(Fe===-1)break}let Ae=F[Fe];Ae&&Ae.connect(_e)}}function ee(ie,de){de===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(de.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let de=ie.near,_e=ie.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),H.near=O.near=B.near=de,H.far=O.far=B.far=_e,(U!==H.near||Q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),U=H.near,Q=H.far),H.layers.mask=ie.layers.mask|6,B.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let Fe=ie.parent,Ae=H.cameras;ee(H,Fe);for(let Pe=0;Pe<Ae.length;Pe++)ee(Ae[Pe],Fe);H.projectionMatrix.copy(B.projectionMatrix),H.projectionMatrixInverse.copy(B.projectionMatrixInverse),L===null&&ie.isPerspectiveCamera&&(L={camera:ie,fov:ie.fov,zoom:ie.zoom}),W(ie,H,Fe)};function W(ie,de,_e){_e===null?ie.matrix.copy(de.matrixWorld):(ie.matrix.copy(_e.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(de.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Zr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(ie){c=ie,h!==null&&(h.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(ie){return d[ie]};let fe=null;function ge(ie,de){if(f=de.getViewerPose(l||a),b=de,f!==null){let _e=f.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Fe=!1;_e.length!==H.cameras.length&&(H.cameras.length=0,Fe=!0);for(let Xe=0;Xe<_e.length;Xe++){let $=_e[Xe],le=null;if(p!==null)le=p.getViewport($);else{let qe=u.getViewSubImage(h,$);le=qe.viewport,Xe===0&&(e.setRenderTargetTextures(T,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(T))}let oe=q[Xe];oe===void 0&&(oe=new un,oe.layers.enable(Xe),oe.viewport=new ot,q[Xe]=oe),oe.matrix.fromArray($.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray($.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(le.x,le.y,le.width,le.height),Xe===0&&(H.matrix.copy(oe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Fe===!0&&H.cameras.push(oe)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let Xe=u.getDepthInformation(_e[0]);Xe&&Xe.isValid&&Xe.texture&&x.init(Xe,s.renderState)}if(Ae&&Ae.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let Xe=0;Xe<_e.length;Xe++){let $=_e[Xe].camera;if($){let le=d[$];le||(le=new Ws,d[$]=le);let oe=u.getCameraImage($);le.sourceTexture=oe}}}}for(let _e=0;_e<F.length;_e++){let Fe=C[_e],Ae=F[_e];Fe!==null&&Ae!==void 0&&Ae.update(Fe,de,l||a)}fe&&fe(ie,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),b=null}let Oe=new Vh;Oe.setAnimationLoop(ge),this.setAnimationLoop=function(ie){fe=ie},this.dispose=function(){}}},u0=new Ht,$h=new mt;$h.set(-1,0,0,0,1,0,0,0,1);function d0(i,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,Fc(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,A,R,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),u(x,d)):d.isMeshPhongMaterial?(r(x,d),f(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),h(x,d),d.isMeshPhysicalMaterial&&p(x,d,T)):d.isMeshMatcapMaterial?(r(x,d),b(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),m(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?c(x,d,A,R):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===en&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===en&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let A=e.get(d),R=A.envMap,T=A.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply($h),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,A,R){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*A,x.scale.value=R*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function f(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function h(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,A){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function b(x,d){d.matcap&&(x.matcap.value=d.matcap)}function m(x,d){let A=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f0(i,e,t,n){let s={},r={};function a(A,R){let T=R.program;n.uniformBlockBinding(A,T,s[A.id])}function o(A,R){let T=s[A.id];T===void 0&&(b(A),T=c(A),s[A.id]=T,A.addEventListener("dispose",x));let F=R.program;n.updateUBOMapping(A,F);let C=e.render.frame;r[A.id]!==C&&(l(A),r[A.id]=C)}function c(A){let R=i.createBuffer(),T=A.__size,F=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,F),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(A){let R=s[A.id],T=A.uniforms,F=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let C=0,g=T.length;C<g;C++){let M=T[C];if(Array.isArray(M))for(let L=0,B=M.length;L<B;L++)f(M[L],C,L,F);else f(M,C,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,R,T,F){if(h(A,R,T,F)===!0){let C=A.__offset,g=A.value;if(Array.isArray(g)){let M=0;for(let L=0;L<g.length;L++){let B=g[L],O=m(B,!0);u(B,A.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}function u(A,R,T){typeof A=="number"||typeof A=="boolean"?R[T]=A:A.isMatrix3?(R[T]=A.elements[0],R[T+1]=A.elements[1],R[T+2]=A.elements[2],R[T+3]=0,R[T+4]=A.elements[3],R[T+5]=A.elements[4],R[T+6]=A.elements[5],R[T+7]=0,R[T+8]=A.elements[6],R[T+9]=A.elements[7],R[T+10]=A.elements[8],R[T+11]=0):ArrayBuffer.isView(A)?R.set(A.subarray(0,R.length-T),T):A.toArray(R,T)}function h(A,R,T,F){let C=A.value,g=R+"_"+T;if(Array.isArray(C)){F[g]===void 0&&(F[g]=[]);let M=F[g],L=!1;for(let B=0;B<C.length;B++)p(C[B],M,B)===!0&&(L=!0);return L}return p(C,F,g)}function p(A,R,T){if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:ArrayBuffer.isView(A)?R[T]=A.slice():R[T]=A.clone(),!0;{let F=R[T];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return R[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(F.equals(A)===!1)return F.copy(A),!0}}return!1}function b(A){let R=A.uniforms,T=0,F=16;for(let g=0,M=R.length;g<M;g++){let L=Array.isArray(R[g])?R[g]:[R[g]];for(let B=0,O=L.length;B<O;B++){let q=L[B],H=Array.isArray(q.value)?q.value:[q.value],U=Array.isArray(R[g])||Array.isArray(q.value),Q=T;for(let K=0,re=H.length;K<re;K++){let ee=H[K],W=m(ee,U),fe=T%F,ge=fe%W.boundary,Oe=fe+ge;T+=ge,Oe!==0&&F-Oe<W.storage&&(T+=F-Oe),K===0&&(Q=T),T+=W.storage}let ne=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ne((T-Q)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Q}}let C=T%F;return C>0&&(T+=F-C),A.__size=T,A.__cache={},this}function m(A,R){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",A),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(A){let R=A.target;R.removeEventListener("dispose",x),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function d(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:d}}var p0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function m0(){return Zn===null&&(Zn=new ia(p0,16,16,Fi,mn),Zn.name="DFG_LUT",Zn.minFilter=Vt,Zn.magFilter=Vt,Zn.wrapS=an,Zn.wrapT=an,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var fo=class{constructor(e={}){let{canvas:t=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=vn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let m=p,x=new Set([Ta,Ba,Sa]),d=new Set([vn,zn,_s,zi,wa,Ca]),A=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,C=null,g=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,O=!1,q=null,H=null,U=null,Q=null;this._outputColorSpace=Zt;let ne=0,K=0,re=null,ee=-1,W=null,fe=new ot,ge=new ot,Oe=null,ie=new pt(0),de=0,_e=t.width,Fe=t.height,Ae=1,Pe=null,ht=null,Xe=new ot(0,0,_e,Fe),$=new ot(0,0,_e,Fe),le=!1,oe=new _i,qe=new sa,Ne=!1,Je=!1,Le=new Ht,et=new ae,Ve=new ot,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function G(){return re===null?Ae:1}let w=n;function I(_,V){return t.getContext(_,V)}let z,y,k,D,X,J,E,v,Y,me,pe,we,De,he,ue,Ce,Ke,N,ce,ve,Se,Be,ke;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),w===null){let V="webgl2";if(w=I(V,_),w===null)throw I(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(_){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),lt("WebGLRenderer: "+_.message),_}function ct(){z=new Cm(w),z.init(),Se=new c0(w,z),y=new mm(w,z,e,Se),k=new a0(w,z),y.reversedDepthBuffer&&h&&k.buffers.depth.setReversed(!0),H=w.createFramebuffer(),U=w.createFramebuffer(),Q=w.createFramebuffer(),D=new Tm(w),X=new Kg,J=new o0(w,z,k,X,y,Se,D),E=new wm(B),v=new Sd(w),Be=new fm(w,v),Y=new Sm(w,v,D,Be),me=new Rm(w,Y,v,Be,D),N=new Dm(w,y,J),ue=new gm(X),pe=new qg(B,E,z,y,Be,ue),we=new d0(B,X),De=new Xg,he=new e0(z),Ke=new dm(B,E,k,me,b,c),Ce=new r0(B,me,y),ke=new f0(w,D,y,k),ce=new pm(w,z,D),ve=new Bm(w,z,D),D.programs=pe.programs,B.capabilities=y,B.extensions=z,B.properties=X,B.renderLists=De,B.shadowMap=Ce,B.state=k,B.info=D}m!==vn&&(L=new Im(m,t.width,t.height,o,s,r));let xe=new Jc(B,w);this.xr=xe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let _=z.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=z.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(_){_===void 0||_===Ae||(Ae=_,this.setSize(_e,Fe,!1))},this.getSize=function(_){return _.set(_e,Fe)},this.setSize=function(_,V,se=!0){if(xe.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=_,Fe=V,t.width=Math.floor(_*Ae),t.height=Math.floor(V*Ae),se===!0&&(t.style.width=_+"px",t.style.height=V+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,V)},this.getDrawingBufferSize=function(_){return _.set(_e*Ae,Fe*Ae).floor()},this.setDrawingBufferSize=function(_,V,se){_e=_,Fe=V,Ae=se,t.width=Math.floor(_*se),t.height=Math.floor(V*se),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,V)},this.setEffects=function(_){if(m===vn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let V=0;V<_.length;V++)if(_[V].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(fe)},this.getViewport=function(_){return _.copy(Xe)},this.setViewport=function(_,V,se,j){_.isVector4?Xe.set(_.x,_.y,_.z,_.w):Xe.set(_,V,se,j),k.viewport(fe.copy(Xe).multiplyScalar(G()).round())},this.getScissor=function(_){return _.copy($)},this.setScissor=function(_,V,se,j){_.isVector4?$.set(_.x,_.y,_.z,_.w):$.set(_,V,se,j),k.scissor(ge.copy($).multiplyScalar(G()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(_){k.setScissorTest(le=_)},this.setOpaqueSort=function(_){Pe=_},this.setTransparentSort=function(_){ht=_},this.getClearColor=function(_){return _.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(_=!0,V=!0,se=!0){let j=0;if(_){let te=!1;if(re!==null){let ye=re.texture.format;te=x.has(ye)}if(te){let ye=re.texture.type,Te=d.has(ye),Me=Ke.getClearColor(),Ee=Ke.getClearAlpha(),He=Me.r,$e=Me.g,bt=Me.b;Te?(A[0]=He,A[1]=$e,A[2]=bt,A[3]=Ee,w.clearBufferuiv(w.COLOR,0,A)):(R[0]=He,R[1]=$e,R[2]=bt,R[3]=Ee,w.clearBufferiv(w.COLOR,0,R))}else j|=w.COLOR_BUFFER_BIT}V&&(j|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(j|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&w.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),q=_},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),L!==null&&L.dispose(),Ke.dispose(),De.dispose(),he.dispose(),J.dispose(),X.dispose(),E.dispose(),me.dispose(),Y.dispose(),Be.dispose(),ke.dispose(),pe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",fr),xe.removeEventListener("sessionend",pr),Z.stop()};function xt(_){_.preventDefault(),Dc("WebGLRenderer: Context Lost."),O=!0}function tt(){Dc("WebGLRenderer: Context Restored."),O=!1;let _=D.autoReset,V=Ce.enabled,se=Ce.autoUpdate,j=Ce.needsUpdate,te=Ce.type;ct(),D.autoReset=_,Ce.enabled=V,Ce.autoUpdate=se,Ce.needsUpdate=j,Ce.type=te}function Ge(_){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function At(_){let V=_.target;V.removeEventListener("dispose",At),Ot(V)}function Ot(_){nn(_),X.remove(_)}function nn(_){let V=X.get(_).programs;V!==void 0&&(V.forEach(function(se){pe.releaseProgram(se)}),(_.isShaderMaterial||_.isNodeMaterial)&&pe.releaseShaderCache(_))}this.renderBufferDirect=function(_,V,se,j,te,ye){V===null&&(V=vt);let Te=te.isMesh&&te.matrixWorld.determinantAffine()<0,Me=wt(_,V,se,j,te);k.setMaterial(j,Te);let Ee=se.index,He=1;if(j.wireframe===!0){if(Ee=Y.getWireframeAttribute(se),Ee===void 0)return;He=2}let $e=se.drawRange,bt=se.attributes.position,je=$e.start*He,gt=($e.start+$e.count)*He;ye!==null&&(je=Math.max(je,ye.start*He),gt=Math.min(gt,(ye.start+ye.count)*He)),Ee!==null?(je=Math.max(je,0),gt=Math.min(gt,Ee.count)):bt!=null&&(je=Math.max(je,0),gt=Math.min(gt,bt.count));let Lt=gt-je;if(Lt<0||Lt===1/0)return;Be.setup(te,j,Me,se,Ee);let St,Ct=ce;if(Ee!==null&&(St=v.get(Ee),Ct=ve,Ct.setIndex(St)),te.isMesh)j.wireframe===!0?(k.setLineWidth(j.wireframeLinewidth*G()),Ct.setMode(w.LINES)):Ct.setMode(w.TRIANGLES);else if(te.isLine){let Ut=j.linewidth;Ut===void 0&&(Ut=1),k.setLineWidth(Ut*G()),te.isLineSegments?Ct.setMode(w.LINES):te.isLineLoop?Ct.setMode(w.LINE_LOOP):Ct.setMode(w.LINE_STRIP)}else te.isPoints?Ct.setMode(w.POINTS):te.isSprite&&Ct.setMode(w.TRIANGLES);if(te.isBatchedMesh)if(z.get("WEBGL_multi_draw"))Ct.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ut=te._multiDrawStarts,Ie=te._multiDrawCounts,Qe=te._multiDrawCount,Ze=Ee?v.get(Ee).bytesPerElement:1,hn=X.get(j).currentProgram.getUniforms();for(let Rt=0;Rt<Qe;Rt++)hn.setValue(w,"_gl_DrawID",Rt),Ct.render(Ut[Rt]/Ze,Ie[Rt])}else if(te.isInstancedMesh)Ct.renderInstances(je,Lt,te.count);else if(se.isInstancedBufferGeometry){let Ut=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ie=Math.min(se.instanceCount,Ut);Ct.renderInstances(je,Lt,Ie)}else Ct.render(je,Lt)};function dr(_,V,se,j){q!==null&&_.isNodeMaterial&&q.setObject(j,_),Ne===!0&&ue.setState(_,se,!1),_.transparent===!0&&_.side===cn&&_.forceSinglePass===!1?(_.side=en,_.needsUpdate=!0,Ye(_,V,j),_.side=Dn,_.needsUpdate=!0,Ye(_,V,j),_.side=cn):Ye(_,V,j)}this.compile=function(_,V,se=null){se===null&&(se=_),q!==null&&q.renderStart(_,V,se),C=he.get(se),C.init(V),M.push(C),se.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(C.pushLight(te),te.castShadow&&C.pushShadow(te))}),_!==se&&_.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(C.pushLight(te),te.castShadow&&C.pushShadow(te))}),C.setupLights(),q!==null&&q.updateLights(C.state.lightsArray),Je=this.localClippingEnabled,Ne=ue.init(this.clippingPlanes,Je),Ne===!0&&ue.setGlobalState(this.clippingPlanes,V),q!==null&&Ce.render(C.state.shadowsArray,se,V);let j=new Set;return _.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let ye=te.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let Me=ye[Te];dr(Me,se,V,te),j.add(Me)}else dr(ye,se,V,te),j.add(ye)}),C=M.pop(),q!==null&&q.renderEnd(),j},this.compileAsync=function(_,V,se=null){let j=this.compile(_,V,se);return new Promise(te=>{function ye(){if(j.forEach(function(Te){let Ee=X.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&j.delete(Te)}),j.size===0){te(_);return}setTimeout(ye,10)}z.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Qi=null;function Co(_){Qi&&Qi(_)}function fr(){Z.stop()}function pr(){Z.start()}let Z=new Vh;Z.setAnimationLoop(Co),typeof self<"u"&&Z.setContext(self),this.setAnimationLoop=function(_){Qi=_,xe.setAnimationLoop(_),_===null?Z.stop():Z.start()},xe.addEventListener("sessionstart",fr),xe.addEventListener("sessionend",pr),this.render=function(_,V){if(V!==void 0&&V.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;q!==null&&q.renderStart(_,V);let se=xe.enabled===!0&&xe.isPresenting===!0,j=L!==null&&(re===null||se)&&L.begin(B,re);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(V),V=xe.getCamera()),_.isScene===!0&&_.onBeforeRender(B,_,V,re),C=he.get(_,M.length),C.init(V),C.state.textureUnits=J.getTextureUnits(),M.push(C),Le.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?qe.setFromArrayCamera(V):oe.setFromProjectionMatrix(Le,Sn,V.reversedDepth),Je=this.localClippingEnabled,Ne=ue.init(this.clippingPlanes,Je),F=De.get(_,g.length),F.init(),g.push(F),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Te=B.xr.getDepthSensingMesh();Te!==null&&Re(Te,V,-1/0,B.sortObjects)}Re(_,V,0,B.sortObjects),F.finish(),q!==null&&q.updateLights(C.state.lightsArray),B.sortObjects===!0&&F.sort(Pe,ht),S=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,S&&Ke.addToRenderList(F,_),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&ue.beginShadows();let te=C.state.shadowsArray;if(Ce.render(te,_,V),Ne===!0&&ue.endShadows(),(j&&L.hasRenderPass())===!1){let Te=F.opaque,Me=F.transmissive;if(C.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(Me.length>0)for(let He=0,$e=Ee.length;He<$e;He++){let bt=Ee[He];We(Te,Me,_,bt)}S&&Ke.render(_);for(let He=0,$e=Ee.length;He<$e;He++){let bt=Ee[He];Ue(F,_,bt,bt.viewport)}}else Me.length>0&&We(Te,Me,_,V),S&&Ke.render(_),Ue(F,_,V)}re!==null&&K===0&&(J.updateMultisampleRenderTarget(re),J.updateRenderTargetMipmap(re)),j&&L.end(B),_.isScene===!0&&_.onAfterRender(B,_,V),Be.resetDefaultState(),ee=-1,W=null,M.pop(),M.length>0?(C=M[M.length-1],J.setTextureUnits(C.state.textureUnits),Ne===!0&&ue.setGlobalState(B.clippingPlanes,C.state.camera)):C=null,g.pop(),g.length>0?F=g[g.length-1]:F=null,q!==null&&q.renderEnd()};function Re(_,V,se,j){if(_.visible===!1)return;if(_.layers.test(V.layers)){if(_.isGroup)se=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(V);else if(_.isLight)C.pushLight(_),_.castShadow&&C.pushShadow(_);else if(_.isSprite){let Te=V.isArrayCamera?qe:oe;if(!_.frustumCulled||_.intersectsFrustum(Te)){j&&Ve.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Le);let Me=me.update(_),Ee=_.material;Ee.visible&&F.push(_,Me,Ee,se,Ve.z,null,V)}}else if(_.isMesh||_.isLine||_.isPoints){let Te=V.isArrayCamera?qe:oe;if(!_.frustumCulled||_.intersectsFrustum(Te)){let Me=me.update(_),Ee=_.material;if(j&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ve.copy(_.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ve.copy(Me.boundingSphere.center)),Ve.applyMatrix4(_.matrixWorld).applyMatrix4(Le)),Array.isArray(Ee)){let He=Me.groups;for(let $e=0,bt=He.length;$e<bt;$e++){let je=He[$e],gt=Ee[je.materialIndex];gt&&gt.visible&&F.push(_,Me,gt,se,Ve.z,je,V)}}else Ee.visible&&F.push(_,Me,Ee,se,Ve.z,null,V)}}}let ye=_.children;for(let Te=0,Me=ye.length;Te<Me;Te++)Re(ye[Te],V,se,j)}function Ue(_,V,se,j){let{opaque:te,transmissive:ye,transparent:Te}=_;C.setupLightsView(se),Ne===!0&&ue.setGlobalState(B.clippingPlanes,se),j&&k.viewport(fe.copy(j)),te.length>0&&be(te,V,se),ye.length>0&&be(ye,V,se),Te.length>0&&be(Te,V,se),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function We(_,V,se,j){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[j.id]===void 0){let je=z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[j.id]=new $t(1,1,{generateMipmaps:!0,type:je?mn:vn,minFilter:Hn,samples:Math.max(4,y.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let ye=C.state.transmissionRenderTarget[j.id],Te=j.viewport||fe;ye.setSize(Te.z*B.transmissionResolutionScale,Te.w*B.transmissionResolutionScale);let Me=B.getRenderTarget(),Ee=B.getActiveCubeFace(),He=B.getActiveMipmapLevel();B.setRenderTarget(ye),B.getClearColor(ie),de=B.getClearAlpha(),de<1&&B.setClearColor(16777215,.5),B.clear(),S&&Ke.render(se);let $e=B.toneMapping;B.toneMapping=Rn;let bt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),C.setupLightsView(j),Ne===!0&&ue.setGlobalState(B.clippingPlanes,j),be(_,se,j),J.updateMultisampleRenderTarget(ye),J.updateRenderTargetMipmap(ye),z.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let gt=0,Lt=V.length;gt<Lt;gt++){let St=V[gt],{object:Ct,geometry:Ut,material:Ie,group:Qe}=St;if(Ie.side===cn&&Ct.layers.test(j.layers)){let Ze=Ie.side;Ie.side=en,Ie.needsUpdate=!0,st(Ct,se,j,Ut,Ie,Qe),Ie.side=Ze,Ie.needsUpdate=!0,je=!0}}je===!0&&(J.updateMultisampleRenderTarget(ye),J.updateRenderTargetMipmap(ye))}B.setRenderTarget(Me,Ee,He),B.setClearColor(ie,de),bt!==void 0&&(j.viewport=bt),B.toneMapping=$e}function be(_,V,se){let j=V.isScene===!0?V.overrideMaterial:null;for(let te=0,ye=_.length;te<ye;te++){let Te=_[te],{object:Me,geometry:Ee,group:He}=Te,$e=Te.material;$e.allowOverride===!0&&j!==null&&($e=j),Me.layers.test(se.layers)&&st(Me,V,se,Ee,$e,He)}}function st(_,V,se,j,te,ye){q!==null&&te.isNodeMaterial&&q.setObject(_,te),_.onBeforeRender(B,V,se,j,te,ye),_.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),te.onBeforeRender(B,V,se,j,_,ye),te.transparent===!0&&te.side===cn&&te.forceSinglePass===!1?(te.side=en,te.needsUpdate=!0,B.renderBufferDirect(se,V,j,te,_,ye),te.side=Dn,te.needsUpdate=!0,B.renderBufferDirect(se,V,j,te,_,ye),te.side=cn):B.renderBufferDirect(se,V,j,te,_,ye),_.onAfterRender(B,V,se,j,te,ye)}function dt(_){let V=0;for(let se of _)se.texture!==null&&V++;return V}function Ye(_,V,se){V.isScene!==!0&&(V=vt);let j=X.get(_),te=C.state.lights,ye=C.state.shadowsArray,Te=te.state.version,Me=pe.getParameters(_,te.state,ye,V,se,C.state.lightProbeGridArray),Ee=pe.getProgramCacheKey(Me),He=j.programs;j.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let $e=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;j.envMap=E.get(_.envMap||j.environment,$e),j.envMapRotation=j.environment!==null&&_.envMap===null?V.environmentRotation:_.envMapRotation,He===void 0&&(_.addEventListener("dispose",At),He=new Map,j.programs=He,j.programVariants=new Map);let bt=He.get(Ee);if(bt!==void 0){if(j.currentProgram===bt&&j.lightsStateVersion===Te)return rt(_,Me),bt}else Me.uniforms=pe.getUniforms(_),q!==null&&_.isNodeMaterial&&q.build(_,se,Me),_.onBeforeCompile(Me,B),bt=pe.acquireProgram(Me,Ee),He.set(Ee,bt),j.uniforms=Me.uniforms;let je=j.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(je.clippingPlanes=ue.uniform),rt(_,Me),j.needsLights=at(_),j.lightsStateVersion=Te,j.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.sunLights.value=te.state.sun,je.sunLightShadows.value=te.state.sunShadow,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.sunShadowMatrix.value=te.state.sunShadowMatrix,je.sunShadowCascade.value=te.state.sunShadowCascade,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),j.numLightProbeGrids=dt(C.state.lightProbeGridArray),j.currentProgram=bt,j.uniformsList=null,bt}function nt(_,V,se,j,te){let ye=X.get(_),Te=ye.currentProgram.id+","+j+","+te,Me=ye.programVariants.get(Te);return Me===void 0?(Me=Ye(_,V,se),ye.programVariants.set(Te,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=j,ye.toneMapping=te),Me}function P(_){if(_.uniformsList===null){let V=_.currentProgram.getUniforms();_.uniformsList=Es.seqWithValue(V.seq,_.uniforms)}return _.uniformsList}function rt(_,V){let se=X.get(_);se.outputColorSpace=V.outputColorSpace,se.batching=V.batching,se.batchingColor=V.batchingColor,se.instancing=V.instancing,se.instancingColor=V.instancingColor,se.instancingMorph=V.instancingMorph,se.skinning=V.skinning,se.morphTargets=V.morphTargets,se.morphNormals=V.morphNormals,se.morphColors=V.morphColors,se.morphTargetsCount=V.morphTargetsCount,se.numClippingPlanes=V.numClippingPlanes,se.numIntersection=V.numClipIntersection,se.vertexAlphas=V.vertexAlphas,se.vertexTangents=V.vertexTangents,se.toneMapping=V.toneMapping}function wt(_,V,se,j,te){V.isScene!==!0&&(V=vt),J.resetTextureUnits();let ye=V.fog,Te=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Me=re===null?B.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Mt.workingColorSpace,Ee=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,He=E.get(j.envMap||Te,Ee),$e=j.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,bt=!!se.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),je=!!se.morphAttributes.position,gt=!!se.morphAttributes.normal,Lt=!!se.morphAttributes.color,St=Rn;j.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(St=B.toneMapping);let Ct=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0,Ie=X.get(j),Qe=C.state.lights;if(Ne===!0&&(Je===!0||_!==W)){let kt=_===W&&j.id===ee;ue.setState(j,_,kt)}let Ze=!1,hn=!1;j.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Qe.state.version||te.isBatchedMesh&&Ie.batching===!1||!te.isBatchedMesh&&Ie.batching===!0||te.isBatchedMesh&&Ie.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ie.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ie.instancing===!1||!te.isInstancedMesh&&Ie.instancing===!0||te.isSkinnedMesh&&Ie.skinning===!1||!te.isSkinnedMesh&&Ie.skinning===!0||te.isInstancedMesh&&Ie.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ie.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ie.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ie.instancingMorph===!1&&te.morphTexture!==null||Ie.envMap!==He||j.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ue.numPlanes||Ie.numIntersection!==ue.numIntersection)||Ie.vertexAlphas!==$e||Ie.vertexTangents!==bt||Ie.morphTargets!==je||Ie.morphNormals!==gt||Ie.morphColors!==Lt||Ie.morphTargetsCount!==Ut||Ie.numLightProbeGrids!==dt(C.state.lightProbeGridArray)?Ze=!0:(Ie.outputColorSpace!==Me||Ie.toneMapping!==St)&&(hn=!0):(Ze=!0,Ie.__version=j.version);let Rt=Ie.currentProgram;(Ze===!0||hn===!0)&&(Rt=hn===!0?nt(j,V,te,Me,St):Ye(j,V,te),q&&j.isNodeMaterial&&q.onUpdateProgram(j,Rt,Ie));let Wn=!1,pi=!1,Li=!1,Bt=Rt.getUniforms(),Jt=Ie.uniforms;if(k.useProgram(Rt.program)&&(Wn=!0,pi=!0,Li=!0),j.id!==ee&&(ee=j.id,pi=!0),Wn||W!==_){k.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Bt.setValue(w,"projectionMatrix",_.projectionMatrix),Bt.setValue(w,"viewMatrix",_.matrixWorldInverse);let Qt=Bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(w,et.setFromMatrixPosition(_.matrixWorld)),y.logarithmicDepthBuffer&&Bt.setValue(w,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Bt.setValue(w,"isOrthographic",_.isOrthographicCamera===!0),W!==_&&(W=_,pi=!0,Li=!0)}if(Ie.needsLights&&(Qe.state.sunShadowMap.length>0&&Bt.setValue(w,"sunShadowMap",Qe.state.sunShadowMap,J),Qe.state.directionalShadowMap.length>0&&Bt.setValue(w,"directionalShadowMap",Qe.state.directionalShadowMap,J),Qe.state.spotShadowMap.length>0&&Bt.setValue(w,"spotShadowMap",Qe.state.spotShadowMap,J),Qe.state.pointShadowMap.length>0&&Bt.setValue(w,"pointShadowMap",Qe.state.pointShadowMap,J)),te.isSkinnedMesh){Bt.setOptional(w,te,"bindMatrix"),Bt.setOptional(w,te,"bindMatrixInverse");let kt=te.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Bt.setValue(w,"boneTexture",kt.boneTexture,J))}te.isBatchedMesh&&(Bt.setOptional(w,te,"batchingTexture"),Bt.setValue(w,"batchingTexture",te._matricesTexture,J),Bt.setOptional(w,te,"batchingIdTexture"),Bt.setValue(w,"batchingIdTexture",te._indirectTexture,J),Bt.setOptional(w,te,"batchingColorTexture"),te._colorsTexture!==null&&Bt.setValue(w,"batchingColorTexture",te._colorsTexture,J));let Pn=se.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&N.update(te,se,Rt),(pi||Ie.receiveShadow!==te.receiveShadow)&&(Ie.receiveShadow=te.receiveShadow,Bt.setValue(w,"receiveShadow",te.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(Jt.envMapIntensity.value=V.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=m0()),pi){if(Bt.setValue(w,"toneMappingExposure",B.toneMappingExposure),Ie.needsLights&&Pt(Jt,Li),ye&&j.fog===!0&&we.refreshFogUniforms(Jt,ye),we.refreshMaterialUniforms(Jt,j,Ae,Fe,C.state.transmissionRenderTarget[_.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let kt=T,Qt=0;for(let qn of C.state.lightProbeGridArray)qn.texture!==null&&(kt.textures[Qt]=qn.texture,kt.min[Qt]=qn.boundingBox.min,kt.max[Qt]=qn.boundingBox.max,kt.resolution[Qt]=qn.resolution,kt.intensity[Qt]=qn.intensity,Qt++);for(let qn in kt)kt[qn].length=Qt;Jt.probesSH.value=kt.textures,Jt.probesMin.value=kt.min,Jt.probesMax.value=kt.max,Jt.probesResolution.value=kt.resolution,Jt.probesIntensity.value=kt.intensity}Es.upload(w,P(Ie),Jt,J)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Es.upload(w,P(Ie),Jt,J),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Bt.setValue(w,"center",te.center),Bt.setValue(w,"modelViewMatrix",te.modelViewMatrix),Bt.setValue(w,"normalMatrix",te.normalMatrix),Bt.setValue(w,"modelMatrix",te.matrixWorld),j.uniformsGroups!==void 0){let kt=j.uniformsGroups;for(let Qt=0,qn=kt.length;Qt<qn;Qt++){let dl=kt[Qt];ke.update(dl,Rt),ke.bind(dl,Rt)}}return Rt}function Pt(_,V){_.ambientLightColor.needsUpdate=V,_.sunLights.needsUpdate=V,_.sunLightShadows.needsUpdate=V,_.directionalLights.needsUpdate=V,_.directionalLightShadows.needsUpdate=V,_.pointLights.needsUpdate=V,_.pointLightShadows.needsUpdate=V,_.spotLights.needsUpdate=V,_.spotLightShadows.needsUpdate=V,_.rectAreaLights.needsUpdate=V,_.hemisphereLights.needsUpdate=V}function at(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(_,V,se){let j=X.get(_);j.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),X.get(_.texture).__webglTexture=V,X.get(_.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:se,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,V){let se=X.get(_);se.__webglFramebuffer=V,se.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(_,V=0,se=0){re=_,ne=V,K=se;let j=null,te=!1,ye=!1;if(_){let Me=X.get(_);if(Me.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(w.FRAMEBUFFER,Me.__webglFramebuffer),fe.copy(_.viewport),ge.copy(_.scissor),Oe=_.scissorTest,k.viewport(fe),k.scissor(ge),k.setScissorTest(Oe),ee=-1;return}else if(Me.__webglFramebuffer===void 0)J.setupRenderTarget(_);else if(Me.__hasExternalTextures)J.rebindTextures(_,X.get(_.texture).__webglTexture,X.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let $e=_.depthTexture;if(Me.__boundDepthTexture!==$e){if($e!==null&&X.has($e)&&(_.width!==$e.image.width||_.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(_)}}let Ee=_.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let He=X.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(He[V])?j=He[V][se]:j=He[V],te=!0):_.samples>0&&J.useMultisampledRTT(_)===!1?j=X.get(_).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[se]:j=He,fe.copy(_.viewport),ge.copy(_.scissor),Oe=_.scissorTest}else fe.copy(Xe).multiplyScalar(Ae).round(),ge.copy($).multiplyScalar(Ae).round(),Oe=le;if(se!==0&&(j=H),k.bindFramebuffer(w.FRAMEBUFFER,j)&&k.drawBuffers(_,j),k.viewport(fe),k.scissor(ge),k.setScissorTest(Oe),te){let Me=X.get(_.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+V,Me.__webglTexture,se)}else if(ye){let Me=V;for(let Ee=0;Ee<_.textures.length;Ee++){let He=X.get(_.textures[Ee]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ee,He.__webglTexture,se,Me)}}else if(_!==null&&se!==0){let Me=X.get(_.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Me.__webglTexture,se)}ee=-1};function ft(_){let V=X.get(_);return(V.__readFormat!==_.format||V.__readType!==_.type)&&(V.__readFormat=_.format,V.__readType=_.type,V.__formatReadable=y.textureFormatReadable(_.format),V.__typeReadable=y.textureTypeReadable(_.type)),V}this.readRenderTargetPixels=function(_,V,se,j,te,ye,Te,Me=0){if(!(_&&_.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=X.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let He=k.getBoundFramebuffer(w.READ_FRAMEBUFFER);k.bindFramebuffer(w.READ_FRAMEBUFFER,Ee);try{let $e=_.textures[Me],bt=$e.format,je=$e.type;_.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Me);let gt=ft($e);if(gt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=_.width-j&&se>=0&&se<=_.height-te&&w.readPixels(V,se,j,te,Se.convert(bt),Se.convert(je),ye)}finally{k.bindFramebuffer(w.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(_,V,se,j,te,ye,Te,Me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=X.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(V>=0&&V<=_.width-j&&se>=0&&se<=_.height-te){let He=k.getBoundFramebuffer(w.READ_FRAMEBUFFER);k.bindFramebuffer(w.READ_FRAMEBUFFER,Ee);let $e=_.textures[Me],bt=$e.format,je=$e.type;_.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Me);let gt=ft($e);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Lt),w.bufferData(w.PIXEL_PACK_BUFFER,ye.byteLength,w.STREAM_READ),w.readPixels(V,se,j,te,Se.convert(bt),Se.convert(je),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(w.READ_FRAMEBUFFER,He);let St=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await gh(w,St,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Lt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ye),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(Lt),w.deleteSync(St),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,V=null,se=0){let j=Math.pow(2,-se),te=Math.floor(_.image.width*j),ye=Math.floor(_.image.height*j),Te=V!==null?V.x:0,Me=V!==null?V.y:0;J.setTexture2D(_,0),k.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,se,0,0,Te,Me,te,ye),k.unbindTexture()},this.copyTextureToTexture=function(_,V,se=null,j=null,te=0,ye=0){let Te,Me,Ee,He,$e,bt,je,gt,Lt,St=_.isCompressedTexture?_.mipmaps[ye]:_.image;if(se!==null)Te=se.max.x-se.min.x,Me=se.max.y-se.min.y,Ee=se.isBox3?se.max.z-se.min.z:1,He=se.min.x,$e=se.min.y,bt=se.isBox3?se.min.z:0;else{let Bt=Math.pow(2,-te);Te=Math.floor(_.width*Bt),Me=Math.floor(_.height*Bt),_.isDataArrayTexture?Ee=St.depth:_.isData3DTexture?Ee=Math.floor(St.depth*Bt):Ee=1,He=0,$e=0,bt=0}j!==null?(je=j.x,gt=j.y,Lt=j.z):(je=0,gt=0,Lt=0);let Ct=Se.convert(V.format),Ut=Se.convert(V.type),Ie;V.isData3DTexture?(J.setTexture3D(V,0),Ie=w.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(J.setTexture2DArray(V,0),Ie=w.TEXTURE_2D_ARRAY):(J.setTexture2D(V,0),Ie=w.TEXTURE_2D),k.activeTexture(w.TEXTURE0),k.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(w.UNPACK_ALIGNMENT,V.unpackAlignment);let Qe=k.getParameter(w.UNPACK_ROW_LENGTH),Ze=k.getParameter(w.UNPACK_IMAGE_HEIGHT),hn=k.getParameter(w.UNPACK_SKIP_PIXELS),Rt=k.getParameter(w.UNPACK_SKIP_ROWS),Wn=k.getParameter(w.UNPACK_SKIP_IMAGES);k.pixelStorei(w.UNPACK_ROW_LENGTH,St.width),k.pixelStorei(w.UNPACK_IMAGE_HEIGHT,St.height),k.pixelStorei(w.UNPACK_SKIP_PIXELS,He),k.pixelStorei(w.UNPACK_SKIP_ROWS,$e),k.pixelStorei(w.UNPACK_SKIP_IMAGES,bt);let pi=_.isDataArrayTexture||_.isData3DTexture,Li=V.isDataArrayTexture||V.isData3DTexture;if(_.isDepthTexture){let Bt=X.get(_),Jt=X.get(V),Pn=X.get(Bt.__renderTarget),kt=X.get(Jt.__renderTarget);k.bindFramebuffer(w.READ_FRAMEBUFFER,Pn.__webglFramebuffer),k.bindFramebuffer(w.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<Ee;Qt++)pi&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,X.get(_).__webglTexture,te,bt+Qt),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,X.get(V).__webglTexture,ye,Lt+Qt)),w.blitFramebuffer(He,$e,He+Te,$e+Me,je,gt,je+Te,gt+Me,w.DEPTH_BUFFER_BIT,w.NEAREST);k.bindFramebuffer(w.READ_FRAMEBUFFER,null),k.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(te!==0||_.isRenderTargetTexture||X.has(_)){let Bt=X.get(_),Jt=X.get(V);k.bindFramebuffer(w.READ_FRAMEBUFFER,U),k.bindFramebuffer(w.DRAW_FRAMEBUFFER,Q);for(let Pn=0;Pn<Ee;Pn++)pi?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Bt.__webglTexture,te,bt+Pn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Bt.__webglTexture,te),Li?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Jt.__webglTexture,ye,Lt+Pn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Jt.__webglTexture,ye),te!==0?w.blitFramebuffer(He,$e,He+Te,$e+Me,je,gt,je+Te,gt+Me,w.COLOR_BUFFER_BIT,w.NEAREST):Li?w.copyTexSubImage3D(Ie,ye,je,gt,Lt+Pn,He,$e,Te,Me):w.copyTexSubImage2D(Ie,ye,je,gt,He,$e,Te,Me);k.bindFramebuffer(w.READ_FRAMEBUFFER,null),k.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Li?_.isDataTexture||_.isData3DTexture?w.texSubImage3D(Ie,ye,je,gt,Lt,Te,Me,Ee,Ct,Ut,St.data):V.isCompressedArrayTexture?w.compressedTexSubImage3D(Ie,ye,je,gt,Lt,St.width,St.height,Ee,Ct,St.data):w.texSubImage3D(Ie,ye,je,gt,Lt,Te,Me,Ee,Ct,Ut,St):_.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ye,je,gt,Te,Me,Ct,Ut,St.data):_.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ye,je,gt,St.width,St.height,Ct,St.data):w.texSubImage2D(w.TEXTURE_2D,ye,je,gt,Te,Me,Ct,Ut,St);k.pixelStorei(w.UNPACK_ROW_LENGTH,Qe),k.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ze),k.pixelStorei(w.UNPACK_SKIP_PIXELS,hn),k.pixelStorei(w.UNPACK_SKIP_ROWS,Rt),k.pixelStorei(w.UNPACK_SKIP_IMAGES,Wn),ye===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&w.generateMipmap(Ie),k.unbindTexture()},this.initRenderTarget=function(_){X.get(_).__webglFramebuffer===void 0&&J.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?J.setTextureCube(_,0):_.isData3DTexture?J.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?J.setTexture2DArray(_,0):J.setTexture2D(_,0),k.unbindTexture()},this.resetState=function(){ne=0,K=0,re=null,k.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var lr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var A=new Uint8Array(d.length),R=0;R<d.length;++R){var T=d.charCodeAt(R);A[R]=T>96?T-97:T>64?T-39:T+4}for(var F=0,R=0;R<d.length;++R)A[F++]=A[R]<60?n[A[R]]:(A[R]-60)*64+A[++R];return A.buffer.slice(0,F)}function c(d,A,R,T,F,C,g){var M=d.exports.sbrk,L=T+3&-4,B=M(L*F),O=M(C.length),q=new Uint8Array(d.exports.memory.buffer);q.set(C,O);var H=A(B,T,F,O,C.length);if(H==0&&g&&g(B,L,F),R.set(q.subarray(B,B+T*F)),M(B-M(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function p(d){var A={object:new Worker(d),pending:0,requests:{}};return A.object.onmessage=function(R){var T=R.data;A.pending-=T.count,A.requests[T.id][T.action](T.value),delete A.requests[T.id]},A}function b(d){for(var A="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),R=new Blob([A],{type:"text/javascript"}),T=URL.createObjectURL(R),F=u.length;F<d;++F)u[F]=p(T);for(var F=d;F<u.length;++F)u[F].object.postMessage({});u.length=d,URL.revokeObjectURL(T)}function m(d,A,R,T,F){for(var C=u[0],g=1;g<u.length;++g)u[g].pending<C.pending&&(C=u[g]);return new Promise(function(M,L){var B=new Uint8Array(R),O=++h;C.pending+=d,C.requests[O]={resolve:M,reject:L},C.object.postMessage({id:O,count:d,size:A,source:B,mode:T,filter:F},[B.buffer])})}function x(d){var A=d.data;self.ready.then(function(R){if(!A.id)return self.close();try{var T=new Uint8Array(A.count*A.size);c(R,R.exports[A.mode],T,A.count,A.size,A.source,R.exports[A.filter]),self.postMessage({id:A.id,count:A.count,action:"resolve",value:T},[T.buffer])}catch(F){self.postMessage({id:A.id,count:A.count,action:"reject",value:F})}})}return{ready:a,supported:!0,useWorkers:function(d){b(d)},decodeVertexBuffer:function(d,A,R,T,F){c(r,r.exports.meshopt_decodeVertexBuffer,d,A,R,T,r.exports[l[F]])},decodeIndexBuffer:function(d,A,R,T){c(r,r.exports.meshopt_decodeIndexBuffer,d,A,R,T)},decodeIndexSequence:function(d,A,R,T){c(r,r.exports.meshopt_decodeIndexSequence,d,A,R,T)},decodeGltfBuffer:function(d,A,R,T,F,C){c(r,r.exports[f[F]],d,A,R,T,r.exports[l[C]])},decodeGltfBufferAsync:function(d,A,R,T,F){return u.length>0?m(d,A,R,f[T],l[F]):a.then(function(){var C=new Uint8Array(d*A);return c(r,r.exports[f[T]],C,d,A,R,r.exports[l[F]]),C})}}})();var jt=`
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
`;var Vn=17/255,Dt=i=>i<0?0:i>1?1:i,Wt=i=>(i=Dt(i),i*i*(3-2*i)),tn=(i,e,t)=>Wt((t-i)/(e-i)),go=(i,e,t)=>i+(e-i)*t;function nu(i,e,t,n){let s=i.n,r=i.ni,a=new Uint16Array(s*4),o=new Int8Array(s*4),c=new Uint32Array(r);lr.decodeVertexBuffer(new Uint8Array(a.buffer),s,8,e[t]),lr.decodeVertexBuffer(new Uint8Array(o.buffer),s,4,e[t+1]),lr.decodeIndexBuffer(new Uint8Array(c.buffer),r,4,e[t+2]);let l=new Float32Array(s*3),f=new Float32Array(s*3);for(let h=0;h<s;h++){let p=o[h*4],b=o[h*4+1],m=o[h*4+2],x=Math.hypot(p,b,m)||1;for(let d=0;d<3;d++)l[h*3+d]=i.min[d]+a[h*4+d]*i.scale;f[h*3]=p/x,f[h*3+1]=b/x,f[h*3+2]=m/x}let u=new Kt;if(u.setAttribute("position",new _t(l,3)),u.setAttribute("normal",new _t(f,3)),n){let h=new Float32Array(s*3);for(let p=0;p<s;p++){let b=o[p*4+3]+128;h[p*3]=b>>1,h[p*3+1]=b&1,h[p*3+2]=a[p*4+3]/65535*16}u.setAttribute("aS",new _t(h,3))}return u.setIndex(new _t(s<65536?new Uint16Array(c):c,1)),u}var iu=i=>(i.flipY=!1,i.colorSpace=In,i.generateMipmaps=!1,i.minFilter=i.magFilter=Vt,i.wrapS=i.wrapT=an,i.needsUpdate=!0,i);async function su(i,e,t){if(t){let p=await fetch(i+e+".json");if(!p.ok)throw new Error("model "+e);let b=await p.json();if(b.head)return{head:b.head,sdf:null,far:null,farInfo:null,cut:null,geo:null,sgeo:null}}let n=null,s=null,r=null,[a,o]=await Promise.all([fetch(i+e+".json").then(p=>{if(!p.ok)throw new Error("model "+e);return p.json()}).then(async p=>{p.cut&&(r=p.cut),p.far&&(s=p.far,n=iu(await new Ci().loadAsync(i+e+".far.png")));let b=atob(p.wm),m=b.length,x=new Uint8Array(m);for(let d=0;d<m;d++)x[d]=b.charCodeAt(d);return x.buffer}),new Ci().loadAsync(i+e+".sdf.png")]),c=new DataView(a),l=c.getUint32(4,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,l))),u=8+l,h=f.blobs.map(p=>{let b=new Uint8Array(a,u,p);return u+=p+(4-p%4)%4,b});return await lr.ready,iu(o),{head:f,sdf:o,far:n,farInfo:s,cut:r,geo:nu(f.mesh,h,0,!1),sgeo:f.shards?nu(f.shards,h,3,!0):null}}async function vo(i,e){let t=await new Ci().loadAsync(i);return t.colorSpace=Zt,t.wrapS=t.wrapT=hs,t.minFilter=Hn,t.magFilter=Vt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t}function ru(i){let e=new ci;e.add(new on(new qs(60,48,24),new Tt({side:en,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n=normalize(d);
      float page=smoothstep(.10,-.22,n.z); float up=n.y*.5+.5;
      vec3 studio=mix(vec3(.028,.03,.038),vec3(.17,.18,.21),pow(clamp(up,0.,1.),1.6));
      gl_FragColor=vec4(mix(studio,vec3(.9),page),1.); }`})));let t=(c,l,f,u,h,p,b=16777215)=>{let m=new on(new hi(c,l),new gs({color:new pt(b).multiplyScalar(p),side:cn}));m.position.set(f,u,h),m.lookAt(0,0,0),e.add(m)};t(36,17,-15,27,30,6.5),t(5,38,35,3,15,4.6),t(3,30,-37,-5,11,2),t(44,5,0,-31,19,1.3),t(9,9,17,17,42,2.2,16773340);let n=i.toneMapping;i.toneMapping=Rn;let s=new Ms(i),r=s.fromScene(e,.015).texture;s.dispose();let a=new Wi(256,{type:mn,generateMipmaps:!0,minFilter:Hn,magFilter:Vt});return new Bi(.1,200,a).update(i,e),i.toneMapping=n,e.traverse(c=>{c.isMesh&&(c.geometry.dispose(),c.material.dispose())}),{pmrem:r,cube:a.texture}}var v0=`uniform float uInfl; varying vec3 vP; varying vec3 vN0;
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
`+y0)},n.customProgramCacheKey=()=>e,n}var Ss=class{constructor(e,t,n,s,r){this.r=e;let a={type:mn,format:xn,minFilter:Vt,magFilter:Vt,depthBuffer:!1,stencilBuffer:!1,wrapS:an,wrapT:an};this.a=new $t(t,n,a),this.b=new $t(t,n,a),this.u=Object.assign({tPrev:{value:null}},r),this.mat=new Tt({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:s}),this.mesh=new on(new hi(2,2),this.mat),this.mesh.frustumCulled=!1,this.scene=new ci,this.scene.add(this.mesh),this.cam=new Si(-1,1,1,-1,0,1),this.clear()}step(){this.u.tPrev.value=this.a.texture;let e=this.r.getRenderTarget();this.r.setRenderTarget(this.b),this.r.render(this.scene,this.cam),this.r.setRenderTarget(e);let t=this.a;this.a=this.b,this.b=t}clear(){let e=this.r.getRenderTarget(),t=new pt;this.r.getClearColor(t);let n=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let s of[this.a,this.b])this.r.setRenderTarget(s),this.r.clear();this.r.setClearColor(t,n),this.r.setRenderTarget(e)}get tex(){return this.a.texture}dispose(){this.a.dispose(),this.b.dispose(),this.mat.dispose(),this.mesh.geometry.dispose()}};async function Ao(i,e){let t=await new Ci().loadAsync(i);return t.colorSpace=In,t.premultiplyAlpha=!0,t.wrapS=t.wrapT=an,t.minFilter=Hn,t.magFilter=Vt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t.needsUpdate=!0,t}var qi=[{li:0,tr:"marka_b",en:"brand_b",kind:"food1"},{li:1,tr:"kimligi",en:"identity",kind:"chase"},{li:2,tr:"seo",en:"seo",kind:"moss"},{li:3,tr:"sosyal",en:"social",kind:"fur"},{li:4,tr:"ai_gor",en:"ai_vis",kind:"dots2"},{li:5,tr:"musteri",en:"lead",kind:"fire"}],au=6,_0=.35,E0=.7,M0=.55,Zc=["fur"],w0=2.8,C0=.3,ou=[0,4,5,3,1,2],$c=class{constructor(e,t,n){this.E=e,this.li=t,this.i=n,this.vars={},this.cur=null,this.ph=0,this.t=0,this.x=0,this.tl=0,this.born=1/0,this.spent=!1,this.hot=0,this.k=1,this.T=0,this.resting=!1,this.live=!1,this.ptr={x:0,y:0,vx:0,vy:0,sp:0,on:!1},this.gx=0,this.gy=0,this.s=1,this.away=0,this.going=0}span(e){if(!this.li)return null;let t=qi[this.i].sel||".w3";return this.li.querySelector('[data-l="'+e+'"] '+t)||this.li.querySelector(t)}kind(){return this.E.kinds[this.i]||qi[this.i].kind}own(e){let t=qi[this.i],n=t.of&&t.of[this.kind()];return n?n[e==="en"?1:0]:t[e==="en"?"en":"tr"]}key(e){let t=this.span(e),n=t&&t.getAttribute("data-w");return n&&!this.E.bad[n]?n:this.own(e)}id(e){return e+"|"+this.key(e)+"|"+this.kind()}make(e,t){let n=this.E,[s,r,a]=e.split("|"),o=this.span(s);if(t.cut&&o&&o.getAttribute("data-cut")!==r){let x=o.textContent;o.setAttribute("data-cut",r),o.style.cssText+=";"+t.cut.span,o.textContent="",[...x].forEach((d,A)=>{let R=document.createElement("span");R.style.cssText=t.cut.css[A]||"",R.textContent=d,o.appendChild(R)})}let c={uInfl:{value:0},uInk:{value:1},uS:{value:1},uT:{value:0}},l=n.acts[a].make(n,t,c,r),f=new Tn,u=new Tn,h=new Tn,p=t.head.ink,b=(p[0]+p[2])/2,m=(p[1]+p[3])/2;u.position.set(b,m,6.2),h.position.set(-b,-m,-6.2),u.add(h),l.flat.forEach(x=>f.add(x)),l.pivot.forEach(x=>h.add(x)),f.add(u),f.visible=!1,f.position.set(-1e5,0,0),n.scene.add(f),this.vars[e]={span:o,D:t,act:l,cu:c,group:f,cx:b,cy:m,def:[p[0]-36,p[1]-44,p[2]+36,p[3]+36]}}use(e){let t=this.vars[this.id(e)]||null;return t===this.cur?!1:(this.cur&&this.ph&&this.sleep(!0),this.cur=t,!0)}layout(){let e=this.cur;if(!e)return;let t=this.E,n=e.span,s=n.getBoundingClientRect(),r=document.createElement("i");r.style.cssText="display:inline-block;width:0;height:0",n.appendChild(r);let a=r.getBoundingClientRect().bottom;n.removeChild(r),this.s=parseFloat(getComputedStyle(n).fontSize)/100;let o=window.devicePixelRatio||1;this.gx=s.left-t.ox,this.gy=Math.round(a*o)/o-t.oy,e.group.position.set(this.gx,-this.gy,0),e.group.scale.setScalar(this.s)}enter(){let e=this.cur,t=e.act;if(this.ph=1,this.x=0,this.tl=0,this.hot=0,this.k=1,this.resting=!1,this.t=this.E.calm?(t.build||3)+2:0,this.layout(),t.after&&t.after(),t.reset(),e.group.visible=!0,t.pivot.forEach(n=>{n.visible=!0}),t.flat.forEach(n=>{n.visible=!0}),this.E.ready&&!this.E.calm){let n=t.warm||[(t.build||3)+.02,0,.016666666666666666];for(this.t=n[0],this.T=0,t.settle&&t.settle();this.t<n[1];)this.step(n[2]);if(this.E.clip){this.blind=!0;let s=performance.now(),r=this.E.clip(this.i);this.hello=r&&t.first||0;for(let a=Math.round(r*60);a>0&&performance.now()-s<60;a--)this.step(1/60);this.blind=!1}this.cov=void 0;return}e.span.classList.remove("fd"),e.span.classList.add("x")}leave(e){let t=this.cur,n=t.act;return t.span.classList.toggle("fd",!!e),t.span.classList.remove("x"),n.tail>0?(this.ph=3,this.tl=0,n.pivot.forEach(s=>{s.visible=n.tailKeep.includes(s)}),n.flat.forEach(s=>{s.visible=!1})):(this.sleep(),this.again()),!0}sleep(e){let t=this.cur;this.ph=0,this.resting=!1,t&&(t.group.visible=!1,e&&t.span.classList.remove("x","fd"),this.E.dirty=!0,this.film())}film(){this.front&&(this.front=!1,this.E.back&&this.E.back(this.i))}again(){this.spent=!1,this.born=this.E.T+(this.cur.act.again||.8)}box(){let e=this.cur,t=e.act;if(this.ph!==1)return null;let n=t.reach?t.reach():e.def;if(!n)return null;let s=this.s,r=9;return[this.gx+n[0]*s-r,this.gy-n[3]*s-r,this.gx+n[2]*s+r,this.gy-n[1]*s+r]}spend(){this.spent=!0}dirty(){let e=this.cur.act;if(this.whole)return this.whole=!1,e.dirty&&e.dirty(),[this.box()];if(this.ph!==1||!e.dirty)return[this.box()];let t=e.dirty();if(!t)return[this.box()];let n=this.s,s=3;return t.map(r=>[this.gx+r[0]*n-s,this.gy-r[3]*n-s,this.gx+r[2]*n+s,this.gy-r[1]*n+s])}near(){let e=this.E.view;return!e||!this.cur||this.gy-160*this.s<e[1]+40&&this.gy+90*this.s>e[0]-40}update(e){let t=this.E;if(t.lazy&&this.cur){if(t.hover===this&&t.pin)this.away=0,this.going&&(this.going=0,this.cov=void 0),this.ph===0&&performance.now()>(t.calmAt||0)&&(this.spent=!1,this.born=t.T);else if(this.ph===1)if(this.going){if((this.going-=e)<=0)return this.going=0,this.born=1/0,this.sleep(!0),this.live=!1}else(this.away+=e)>(this.resting?.3:w0)&&(this.going=C0,this.cur.span.classList.remove("x"),this.film())}return this.live=this.near()&&this.step(e)}step(e){let t=this.E,n=this.cur;if(!n)return!1;let s=n.act,r=!this.spent&&t.T>=this.born;this.ghost&&t.hover===this&&t.pin&&!this.blind&&(this.ghost=null);let a=t.hover===this&&t.pin&&!this.blind||!!this.ghost;if(this.ph===0){if(!r)return!1;this.enter()}else if(this.ph===1){if(!r)this.ph=2,this.x=0,this.k=1,this.resting=!1;else{a?this.hot=s.cool||1:this.hot=Math.max(0,this.hot-e);let m=a||this.hello>0||s.busy&&s.busy()?9:Math.max((s.build||3)-this.t,this.hot);if(m<=0&&this.k<.02){let x=this.ptr;return x.on=!1,x.vx=x.vy=x.sp=0,this.resting=!0,!1}this.resting=!1,this.k+=(Dt(m/.8)-this.k)*Math.min(1,e*8)}this.t+=e}else if(this.ph===2){if(this.t+=e,this.x+=e,s.mode==="shatter"){if(s.finished())return this.leave(!0)}else if(this.x>=s.lead+M0)return this.leave(!1)}else if(this.ph===3&&(this.tl+=e,this.tl>=s.tail))return this.sleep(),this.again(),!1;this.T+=e*this.k,n.cu.uT.value=this.T;let o=this.t,c=1-Dt(o/.5),l=1-c*c*c,f=1-tn(.1,.4,o),u=0;if(this.ph===2&&s.mode!=="shatter"){u=s.lead>0?Dt(this.x/s.lead):1;let m=this.x-s.lead;if(m>0){f=Math.max(f,tn(0,.26,m));let x=Dt((m-.1)/.42);l=Math.min(l,1-x*x*x)}}this.ph===3&&(l=0,f=1,u=1),n.cu.uInfl.value=l,n.cu.uInk.value=f,n.cu.uS.value=this.s;let h=this.ptr,p=(t.px-this.gx)/this.s,b=(this.gy-t.py)/this.s;if(this.hello>0&&this.ph===1&&(this.hello-=e)<=0&&s.hello&&!a){let m=s.hello();m&&(this.ghost=m,this.gt=0)}if(this.ghost){let m=this.ghost(this.gt+=e);m?(h.on||(h.x=m[0],h.y=m[1]),p=m[0],b=m[1]):this.ghost=null}if(a&&h.on&&e>0){let m=Math.min(1,e*18);h.vx+=((p-h.x)/e-h.vx)*m,h.vy+=((b-h.y)/e-h.vy)*m}else h.vx=0,h.vy=0;if(h.x=p,h.y=b,h.on=a,h.sp=Math.hypot(h.vx,h.vy),s.update({T:this.T,t:o,m:Math.max(0,o-.3),x:this.x,wd:u,infl:l,ink:f,ptr:h,s:this.s,exiting:this.ph===2,tailing:this.ph===3,still:t.calm,row:this,floor:(this.gy-t.H)/this.s+4},e),t.ready&&this.ph===1&&!this.going&&!this.blind){let m=!s.covers||s.covers();m!==this.cov&&(this.cov=m,n.span.classList.toggle("x",m),this.whole=!0,m&&t.front&&(this.front=!0,t.front(this.i)))}return!0}};async function cu(i={},e={}){let t=i.base||"w/",n=i.one,s=n!==void 0,r=document.querySelector(s?i.list||"h1":".services");if(!r)return null;let a=s?Array.from({length:au},(S,G)=>G===qi[n].li?r:null):[...r.querySelectorAll("li")].sort((x,y)=>(x.dataset.n||0)-(y.dataset.n||0));if(a.length!==au||!r.querySelector(".w3"))return null;let o=r.closest(".ww")||r.parentNode,c=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches,l=()=>document.documentElement.classList.contains("en")?"en":"tr",f=(S,G)=>(w=>typeof w=="function"?w(G):w||[])(e[S].tex);if(i.gate){let S=l();for(let G of qi)if(e[G.kind]&&!(c&&Zc.includes(G.kind))){let w=S==="en"?G.en:G.tr;for(let I of[w+".json",...e[G.kind].flat?[]:[w+".sdf.png"],...f(G.kind,w).map(z=>z.replace("@","")+".webp")])fetch(t+I,{priority:"low"}).then(z=>z.blob()).catch(()=>{})}await i.gate}let u=0,h=document.createElement("canvas");h.className="w3c",h.setAttribute("aria-hidden","true");let p;try{p=new fo({canvas:h,alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance",stencil:!1})}catch{return null}let b=p.getContext();if(!(b.getExtension("EXT_color_buffer_float")||b.getExtension("EXT_color_buffer_half_float")))return p.dispose(),null;p.setClearColor(0,0),p.toneMapping=Js,p.toneMappingExposure=1,p.outputColorSpace=Zt;let m={renderer:p,scene:new ci,cam:new un(20,1,10,5e3),tex:{},cube:null,pr:Math.min(window.devicePixelRatio||1,2),phone:c,msaa:b.getParameter(b.SAMPLES)>0,calm:!!i.calm||matchMedia("(prefers-reduced-motion: reduce)").matches,ready:!!i.ready,lazy:!!i.lazy,even:!!i.ready,shoot:!!i.shoot,clip:i.clip||null,back:i.back||null,front:i.front||null,T:0,W:1,H:1,ox:0,oy:0,px:-1e4,py:-1e4,pin:!1,hover:null,drag:null,dirty:!1,rows:[],acts:e,lang:null,canvas:h,vars:Object.assign({},i.vars),kinds:Object.assign({},i.kinds),mx:-1e4,my:-1e4,mt:-1e4},x=ru(p);m.scene.environment=x.pmrem,m.cube=x.cube,p.autoClear=!1;let d=new Xs(16777215,1.9);d.position.set(-.45,.8,.9),m.scene.add(d);let A=m.rows=qi.map((S,G)=>new $c(m,a[S.li],G)),R=S=>{let G=qi[S.i];return G.turn===void 0?G.li:G.turn},T={},F=m.bad={},C=(S,G)=>T[S]||(T[S]=su(t,S,G)),g=(S=A)=>{let G=0;[...S].sort((w,I)=>R(w)-R(I)).forEach(w=>{w.spent=!1,w.born=w.cur?m.T+(m.calm||m.ready?0:_0+E0*G++):1/0})};async function M(S){for(let G=0;G<4;G++){let w=A.filter(D=>e[D.kind()]&&D.span(S)&&!(m.ready&&c&&Zc.includes(D.kind()))).map(D=>{let X=D.id(S),J=X.split("|");return{r:D,id:X,k:J[1],tex:f(J[2],J[1]),own:J[1]===D.own(S)}}).filter(D=>!D.r.vars[D.id]);if(!w.length)break;let I=[...new Set(w.flatMap(D=>D.tex))].filter(D=>!m.tex[D]),[z,y]=await Promise.all([Promise.all(I.map(D=>D[0]==="@"?Ao(t+D.slice(1)+".webp",p):vo(t+D+".webp",p))),Promise.all(w.map(D=>C(D.k).catch(X=>{if(D.own)throw X;return F[D.k]=1,null})))]);I.forEach((D,X)=>{m.tex[D]=z[X]});let k=[];w.forEach((D,X)=>{y[X]&&!D.r.vars[D.id]&&(D.r.make(D.id,y[X]),k.push(D.r.vars[D.id]))}),k.forEach(D=>{D.group.visible=!0});try{p.compileAsync?await p.compileAsync(m.scene,m.cam):p.compile(m.scene,m.cam)}catch{}k.forEach(D=>{D.group.visible=!1})}m.lang=S,g(A.filter(G=>G.use(S))),O()}async function L(S){m.lang=S;let G=()=>new Promise(k=>{window.requestIdleCallback?requestIdleCallback(k,{timeout:160}):setTimeout(k,24)}),w=A.filter(k=>e[k.kind()]&&k.span(S)&&(m.shoot||!(c&&Zc.includes(k.kind())))).sort((k,D)=>ou.indexOf(k.i)-ou.indexOf(D.i)),I={},z=w.map(k=>{let D=k.own(S),X=k.kind();return Promise.all([C(D,e[X].flat),...f(X,D).map(J=>I[J]||(I[J]=(J[0]==="@"?Ao(t+J.slice(1)+".webp",p):vo(t+J+".webp",p)).then(E=>{m.tex[J]=E})))])});z.forEach(k=>k.catch(()=>{}));let y=0;for(let[k,D]of w.entries())try{let[X]=await z[k];if(await G(),u===-1)return;let J=D.id(S);D.make(J,X);let E=D.vars[J];E.group.visible=!0;try{p.compileAsync&&await p.compileAsync(E.group,m.cam,m.scene)}catch{}if(E.group.visible=!1,await G(),u===-1)return;D.use(S),D.layout(),D.spent=!1,D.born=m.T,D.hello=.5+.3*y++}catch(X){console.warn("w3d",D.kind(),X)}m.built=m.T}async function B(S){m.lang=S;let G=new Set(A.filter(z=>e[z.kind()]&&z.span(S))),w=()=>new Promise(z=>{window.requestIdleCallback?requestIdleCallback(z,{timeout:900}):setTimeout(z,60)}),I=z=>{let y=z.li.getBoundingClientRect();return Math.hypot(y.left+y.width/2-m.cx,y.top+y.height/2-m.cy)};for(;G.size&&u!==-1;){let z=G.has(m.hover)?m.hover:null;z||(await w(),z=G.has(m.hover)?m.hover:[...G].sort((y,k)=>I(y)-I(k))[0]),G.delete(z);try{let y=z.own(S),k=z.kind(),D=f(k,y).filter(v=>!m.tex[v]),[X]=await Promise.all([C(y,e[k].flat),...D.map(v=>(v[0]==="@"?Ao(t+v.slice(1)+".webp",p):vo(t+v+".webp",p)).then(Y=>{m.tex[v]=Y}))]),J=z.id(S);z.make(J,X);let E=z.vars[J];E.group.visible=!0;try{p.compileAsync&&await p.compileAsync(E.group,m.cam,m.scene)}catch{}E.group.visible=!1,z.born=1/0,z.use(S),z.layout(),vt()}catch(y){console.warn("w3d",z.kind(),y)}}m.built=m.T}function O(){let S=o.getBoundingClientRect(),G=r.getBoundingClientRect(),w=parseFloat(getComputedStyle(r).fontSize),I=document.documentElement.clientWidth,z=Math.round(Math.max(0,G.left-w*.5)),y=Math.min(I,G.right+w*1.1),k=Math.round(G.top-w*1.6),D=G.bottom+w*1.5,X=Math.max(2,Math.round(y-z)),J=Math.max(2,Math.round(D-k));h.style.left=z-S.left+"px",h.style.top=k-S.top+"px",h.style.width=X+"px",h.style.height=J+"px",(X!==m.W||J!==m.H)&&(p.setPixelRatio(m.pr),p.setSize(X,J,!1)),m.W=X,m.H=J,m.ox=z,m.oy=k,m.page=k+window.scrollY;let E=J/2/Math.tan(10*Math.PI/180),v=m.cam;v.aspect=X/J,v.position.set(X/2,-J/2,E),v.near=Math.max(10,E-1200),v.far=E+1200,v.lookAt(X/2,-J/2,0),v.updateProjectionMatrix(),v.updateMatrixWorld(),A.forEach(Y=>Y.layout()),m.dirty=!0}function q(S){let G=p.getPixelRatio(),w=h.width,I=h.height,z=[[0,0,w,I]];if(!S){z=[];for(let k of A)if(k.live){let D=k.dirty();if(D.some(X=>!X)){z=[[0,0,w,I]],S=!0;break}for(let X of D)z.push([Math.max(0,Math.floor(X[0]*G)),Math.max(0,Math.floor(X[1]*G)),Math.min(w,Math.ceil(X[2]*G)),Math.min(I,Math.ceil(X[3]*G))])}for(let k=0;k<z.length;k++)for(let D=k+1;D<z.length;D++){let X=z[k],J=z[D];if(X[0]<J[2]&&X[2]>J[0]&&X[1]<J[3]&&X[3]>J[1]){z[k]=[Math.min(X[0],J[0]),Math.min(X[1],J[1]),Math.max(X[2],J[2]),Math.max(X[3],J[3])],z.splice(D,1),k=-1;break}}}for(let k of A)k.cur&&(k.was=k.cur.group.visible);let y=0;for(let[k,D,X,J]of z)if(!(X<=k||J<=D)){if(!S)for(let E of A){let v=E.cur;if(!v||!E.was)continue;let Y=E.box();v.group.visible=!Y||Y[0]*G<X&&Y[2]*G>k&&Y[1]*G<J&&Y[3]*G>D,v.group.visible&&v.act.part&&v.act.part((k/G-E.gx)/E.s,(E.gy-J/G)/E.s,(X/G-E.gx)/E.s,(E.gy-D/G)/E.s)}p.setScissor(k/G,(I-J)/G,(X-k)/G,(J-D)/G),p.setScissorTest(!0),p.clear(),p.render(m.scene,m.cam),y+=(X-k)*(J-D)}p.setScissorTest(!1);for(let k of A)k.cur&&(k.cur.group.visible=k.was,k.cur.act.part&&k.cur.act.part(-1e9,-1e9,1e9,1e9));m.area=y/(w*I)}m.paint=q;function H(S,G=!0){m.T+=S;let w=!1;for(let I of A)w=I.update(S)||w;return G&&(m.dirty?(q(!0),m.dirty=!1):w&&q(!1)),w}getComputedStyle(o).position==="static"&&(o.style.position="relative"),o.appendChild(h);let U=m.lazy?null:m.ready?L(l()):M(l());m.ready||await U;let Q=S=>{U=U.then(()=>S===m.lang?0:M(S)).catch(()=>{})},ne=S=>{if(s)return A[n];let G=S&&S.closest?S.closest("li"):null,w=null,I=1e9;if(m.lazy)return A.find(z=>z.li===G)||null;if(G){for(let z of A)if(z.li===G&&z.cur){let y=z.cur.D.head.ink,k=Math.max(z.gx+y[0]*z.s-m.px,m.px-z.gx-y[2]*z.s,0);k<I&&(I=k,w=z)}}return w},K=S=>{let G=h.getBoundingClientRect();m.px=S.clientX-G.left,m.py=S.clientY-G.top},re=S=>{K(S),m.cx=S.clientX,m.cy=S.clientY,S.pointerType!=="touch"&&(m.pin=!0,m.hover=ne(S.target),m.hover&&vt())};r.addEventListener("pointermove",re,{passive:!0}),r.addEventListener("pointerleave",S=>{S.pointerType!=="touch"&&(m.pin=!1,m.hover=null)}),r.addEventListener("pointerdown",S=>{if(S.pointerType!=="touch")return;K(S);let G=ne(S.target);G&&(m.drag={row:G,id:S.pointerId},m.pin=!0,m.hover=G)},{passive:!0}),m.lazy||addEventListener("pointermove",S=>{let G=m.drag;G&&S.pointerId===G.id&&K(S);let w=h.getBoundingClientRect();m.mx=S.clientX-w.left,m.my=S.clientY-w.top,m.mt=m.T},{passive:!0});let ee=S=>{let G=m.drag;!G||S.pointerId!==G.id||(m.drag=null,m.pin=!1,m.hover=null)};addEventListener("pointerup",ee),addEventListener("pointercancel",ee),r.addEventListener("dragstart",S=>S.preventDefault()),m.reword=()=>(U=U.then(()=>M(m.lang)).catch(()=>{}),U),m.pick=(S,G)=>(m.kinds[S]=G,m.reword()),m.replay=S=>{let G=A[S];!G||!G.cur||(G.sleep(!0),G.spent=!1,G.born=m.T)};let W=0,fe=()=>{clearTimeout(W),W=setTimeout(O,60),A.some(S=>S.ph)&&(A.forEach(S=>{if(!S.ph||!S.cur)return;let G=S.cur.span.querySelectorAll("img,video");G.forEach(w=>{w.style.transition="none"}),S.sleep(!0),S.live=!1,S.born=1/0,setTimeout(()=>G.forEach(w=>{w.style.transition=""}),300)}),O(),q(!0),m.dirty=!1,m.calmAt=performance.now()+260)};if(addEventListener("resize",fe),window.ResizeObserver){let S=new ResizeObserver(fe);S.observe(r),S.observe(document.body)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(O),new MutationObserver(()=>Q(l())).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let ge=!0,Oe=()=>{m.dirty=!0};window.IntersectionObserver&&new IntersectionObserver(S=>{ge=S[0].isIntersecting,ge&&Oe()},{rootMargin:"200px"}).observe(r),document.addEventListener("visibilitychange",Oe),addEventListener("pageshow",Oe),addEventListener("focus",Oe);let ie=m.ready&&c&&window.devicePixelRatio>1.5?1.5:1,de=0,_e=!1,Fe=0,Ae=0,Pe=0,ht=null,Xe=!0,$=0,le=S=>{cancelAnimationFrame(u),u=-1,A.forEach(G=>G.sleep(!0)),h.style.display="none",S&&console.error("w3d",S)},oe={t:0,state:0,before:0,pr:0,base:i.beat||0};function qe(S){if(!m.lazy&&m.T<(m.built||1e9)+1)return;Pe=Pe?Pe+(S-Pe)*.12:S;let G=Math.max(1/38,oe.base*1.35),w=Math.max(1/21,oe.base*1.9);if(oe.state===0){if(oe.t=Pe>G?oe.t+S:0,oe.t<.9)return;oe.t=0,m.pr>ie?(oe.before=Pe,oe.pr=m.pr,oe.state=1,m.pr=ie,m.W=0,O()):oe.state=2}else if(oe.state===1){if((oe.t+=S)<1.1)return;oe.t=0,oe.state=2,Pe>oe.before*.85&&Pe<w&&(m.pr=oe.pr,m.W=0,O())}else oe.t=Pe>w?oe.t+S:0,oe.t>1.6&&Ne()}function Ne(){cancelAnimationFrame(u),u=-2,A.forEach(G=>G.sleep(!0)),setTimeout(()=>{u<0&&(h.style.visibility="hidden")},650);let S=G=>{let w=0,I=performance.now(),z=()=>{w++;let y=performance.now()-I;if(y<700){requestAnimationFrame(z);return}if(w/y*1e3<45){setTimeout(S,5e3);return}if(G===1){le();return}h.style.visibility="",oe.state=oe.t=Pe=0,oe.pr&&(m.pr=oe.pr),m.W=0,O(),m.lazy||A.forEach(k=>{k.cur&&(k.spent=!1,k.born=m.T)}),de=performance.now(),u=requestAnimationFrame(Je)};requestAnimationFrame(z)};S(1)}let Je=S=>{if(u<0||(u=requestAnimationFrame(Je),m.ready&&S-de<10.5))return;let G=(S-de)/1e3||0,w=Math.min(.05,G);if(de=S,_e||!ge||document.hidden)return;if(m.lazy&&!(m.pin&&m.hover)&&!A.some(z=>z.ph)){m.dirty&&(q(!0),m.dirty=!1),h.style.visibility="hidden",cancelAnimationFrame(u),u=0;return}if((Le+=G)>1.1)if(Le=0,A.some(Ve)){if(++et>1){console.warn("w3d: empty canvas, pictures back"),le();return}m.dirty=!0}else et=0;($+=G)>8&&($=0,m.dirty=!0);let I=!1;m.ready&&(m.view=[window.scrollY-m.page,window.scrollY-m.page+innerHeight]);try{I=H(w)}catch(z){le(z);return}I&&m.ready?qe(Math.min(G,.25)):I&&Xe&&G<.25&&(Pe=Pe?Pe+(G-Pe)*.1:G,ht?--ht.n<=0&&(Pe>ht.before*.85&&(m.pr=ht.pr,Xe=!1,m.W=0,O()),ht=null,Fe=0):G>1/38?(Ae=0,++Fe>45&&m.pr>ie&&(ht={before:Pe,pr:m.pr,n:45},m.pr=Math.max(ie,m.pr-.5),Fe=0,m.W=0,O())):++Ae>20&&(Fe=0))},Le=0,et=0,Ve=S=>{if(S.ph!==1||S.going||!S.cur||!S.cur.span.classList.contains("x")||!S.near())return!1;let G=p.getContext(),w=p.getPixelRatio(),I=S.cur.D.head.ink,z=h.width,y=h.height;if(G.isContextLost())return!0;let k=Math.max(0,Math.round((S.gx+I[0]*S.s)*w)),D=Math.min(z,Math.round((S.gx+I[2]*S.s)*w)),X=Math.round((S.gy-(I[1]+I[3])/2*S.s)*w),J=D-k;if(J<4||X<3||X>y-4)return!1;let E=new Uint8Array(J*5*4);G.bindFramebuffer(G.FRAMEBUFFER,null),G.readPixels(k,y-X-3,J,5,G.RGBA,G.UNSIGNED_BYTE,E);for(let v=3;v<E.length;v+=4)if(E[v]>12)return!1;return!0};h.addEventListener("webglcontextlost",S=>{S.preventDefault(),le()});function vt(){u===0&&(h.style.visibility="",Pe=0,oe.t=0,de=performance.now(),u=requestAnimationFrame(Je))}return m.lazy?(O(),i.event&&re(i.event),U=B(l())):u=requestAnimationFrame(Je),document.documentElement.classList.add("w3on"),m.test=(S,G,w)=>{m.view=null,w=w||{},typeof S=="string"&&(S=A.findIndex(D=>D.kind()===S)),_e=!0,A.forEach(D=>{D.sleep(!0),D.spent=!1,D.born=1/0}),m.T=0,m.hover=null,m.pin=!1,m.calm=!!w.calm,O();let I=A[S],z=I.cur,y=w.dt||1/60;if(!z)throw new Error("no material for word "+S);w.all?g():I.born=0;let k=D=>{m.px=I.gx+D[0]*I.s,m.py=I.gy-D[1]*I.s};for(let D=0;D<G-1e-6;D+=y){if(w.ptr&&D>=(w.from||0)&&(w.until===void 0||D<w.until)){let J=w.ptr,E=w.move;if(E&&D>=E.t0){let v=Math.min(1,(D-E.t0)/(E.t1-E.t0));J=[E.a[0]+(E.b[0]-E.a[0])*v,E.a[1]+(E.b[1]-E.a[1])*v]}k(J),m.pin=!0,m.hover=I}else m.pin=!1,m.hover=null;w.smash!==void 0&&D>=w.smash&&!I.smashed&&(I.smashed=1,z.act.smash(w.at?w.at[0]:z.cx,w.at?w.at[1]:z.cy)),H(y,!1)}return I.smashed=0,q(!0),{ph:I.ph,t:I.t,s:I.s,gx:I.gx,gy:I.gy,W:m.W,H:m.H,ink:z.D.head.ink,state:A.map(D=>D.ph?D.resting?"rest":"live":"plain")}},m.play=(S,G)=>{G=G||{},_e=!0,m.view=null;let w=G.dt||1/60;if(G.reset&&(A.forEach(y=>{y.sleep(!0)}),m.T=0,m.hover=null,m.pin=!1,m.drag=null,g(),O()),G.hover!==void 0){let y=G.hover===null?null:A[G.hover];m.hover=y,m.pin=!!y,y&&G.at&&(m.px=y.gx+G.at[0]*y.s,m.py=y.gy-G.at[1]*y.s)}let I=0,z=0;for(let y=0;y<S-1e-6;y+=w)m.area=0,H(w,!!G.draw)&&(I++,z+=m.area);return!G.draw&&!G.blind&&q(!0),{T:m.T,drawn:I,area:I?z/I:0,state:A.map(y=>y.ph?y.resting?"rest":"live":"plain")}},m.resume=()=>{_e=!1},m}var Ki=i=>new ot(i.head.sdf.x0,i.head.sdf.y0,i.head.sdf.w,i.head.sdf.h),bn=(i,e,t,n,s=0)=>{let r=new Kt;return r.setAttribute("position",new _t(new Float32Array([i,e,s,t,e,s,t,n,s,i,n,s]),3)),r.setAttribute("uv",new _t(new Float32Array([0,0,1,0,1,1,0,1]),2)),r.setIndex([0,1,2,0,2,3]),r},It=(i,e,t=0)=>{let n=new on(i,e);return n.frustumCulled=!1,n.renderOrder=t,n};function Ii(i,e,t,n){let s=i.head.ink,r=30,a={tSdf:{value:i.sdf},uSdf:{value:Ki(i)},uOp:{value:0},uBlur:{value:e},uIn:{value:.5},uOff:{value:new it(t,n)}},o=new Tt({uniforms:a,transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Gn,blendSrc:Di,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:fi+"uniform float uOp,uBlur,uIn; uniform vec2 uOff; varying vec2 vQ; void main(){ float a=smoothstep(-uBlur,uBlur*uIn,sdAt(vQ-uOff))*uOp; gl_FragColor=vec4(0.,0.,0.,a); }"}),c=It(bn(s[0]-r,s[1]-r-6,s[2]+r,s[3]+r),o,-10);return c.userData.u=a,c}var S0=12,B0=2.2,Qy=new it(17,5);var Xy=jt+`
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
  float n=floor(vK.x+.5); vec2 cell=vec2(mod(n,6.),floor(n/6.)); vec2 u=vec2((cell.x+vU.x*.5+.5)/6.,1.-(cell.y+.5-vU.y*.5)/4.); gl_FragColor=texture2D(tP,u,-.7)*vK.z*uOp; }`;function mu(i,e,t,n,s){let r=[],a=[];for(let c=0;c<=s;c++)for(let l=0;l<=s;l++)r.push(i+(t-i)*l/s,e+(n-e)*c/s,0);for(let c=0;c<s;c++)for(let l=0;l<s;l++){let f=c*(s+1)+l;a.push(f,f+1,f+s+2,f,f+s+2,f+s+1)}let o=new Kt;return o.setAttribute("position",new _t(new Float32Array(r),3)),o.setIndex(a),o}function N0(i,e,t,n,s){let r=n.split("_")[0],a=lu[s][r],o=i.tex,c=e.head.ink,l="@fo"+s+"_"+r,f=new ot(...a.R),u=$=>({value:$}),h=u(1),p=u(1),b=u(-1e3),m=o[l+".i"];m.minFilter!==Nt&&(m.minFilter=m.magFilter=Nt,m.generateMipmaps=!1,m.needsUpdate=!0);let x=7,d=($=1,le)=>{x=x*16807%2147483647;let oe=x/2147483647;return le===void 0?oe*$:$+(le-$)*oe},A=$=>$[Math.floor(d($.length))],R=Math.ceil(f.z),T=Math.ceil(f.w),F=(()=>{try{let $=document.createElement("canvas");$.width=R,$.height=T;let le=$.getContext("2d",{willReadFrequently:!0});return le.drawImage(o[l+".b"].image,0,0,R,T),le.getImageData(0,0,R,T).data}catch{return null}})(),C=($,le)=>{let oe=Math.floor($-f.x),qe=Math.floor(f.y+f.w-le);return oe>=0&&qe>=0&&oe<R&&qe<T&&(!F||F[(qe*R+oe)*4+3]>120)},g=u(Array.from({length:_o},()=>new ot(0,0,0,0))),M=[],L={tB:u(o[l+".b"]),tT:u(o[l+".t"]),tI:u(m),uR:u(f),uBite:g,uPx:h,uOp:p,uShine:b},B=u(a.letters.map(($,le,oe)=>new ot(le?(oe[le-1].type[1]+$.type[0])/2:$.type[0]-4,le<oe.length-1?($.type[1]+oe[le+1].type[0])/2:$.type[1]+4,1,0))),O=u(a.letters.map(()=>new ot(0,1,0,1))),q=($,le)=>($.renderOrder=le,M.push($),$);q(It(bn(c[0]-16,-10,c[2]+16,8),ei({uL:O,uOp:p},P0,pu)),0),e.sdf&&q(It(bn(c[0]-4,c[1]-3,c[2]+4,c[3]+3),ei({tSdf:u(e.sdf),uSdf:u(Ki(e)),uL:B,uPx:h,uOp:p},I0,pu)),1);let H=a.letters.map(($,le)=>{let[oe,qe,Ne,Je]=$.box,Le=D0[$.food==="apple"&&s===2?"apple2":$.food],et=$.food==="apple",Ve={i:le,food:$.food,x0:oe,y0:qe,x1:Ne,y1:Je,w:Ne-oe,h:Je,cx:(oe+Ne)/2,bits:Le.bits,t0:el+uu*le,tx:0,ty:0,vy:0,rot:0,turn:[-.42,.34,-.3,.38,-.34][le],sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,tops:[],eat:[]};Ve.u={uM:u(new ot),uS:u(new ot(1,1,0,Ve.cx)),uF:u(new ot(oe+Ve.w*.52,Je*.8,Ve.w*.5,Je*.5)),uH:u(new it(Je,Je*.5))},Ve.uIn=u(1);let vt={...L,...Ve.u,uIn:Ve.uIn,uFlesh:u(new ae(...Le.flesh)),uSkin:u(new ae(...Le.skin))};if(et){let G=$.body;Ve.uWhole=u(0),Ve.uEat=u(Array.from({length:6},()=>new ot(0,0,0,0))),Object.assign(vt,{tA:u(o["@fo.a"]),uWhole:Ve.uWhole,uEat:Ve.uEat,uAr:u(new ot(oe-.5,-.6,Ve.w+1,G+1.2)),uAu:u(new ot((5+(s===2?320:0))/640,4/330,310/640,322/330))}),Ve.plan=[[.98,.6,.3,.3],[.06,.66,.27,.56],[.46,.33,.25,.82],[1,.17,.3,1.08],[.4,.4,1.3,1.36]].map(w=>({x:oe+Ve.w*w[0],y:G*w[1],r:Ve.w*w[2],t:w[3]})),Ve.body=G}let S=ei(vt,F0,R0);return et&&(S.defines={WHOLE:1}),Ve.mesh=q(It(mu(oe-2,qe-1.5,Ne+2,Je+1.5,10),S),10+le*10),Ve});a.tops.forEach(([$,le,oe,qe,Ne],Je)=>{let Le=H[$],et={kind:le,x:oe,y:qe,r:Ne,ox:0,oy:0,rot:0,sx:1,sy:1,a:1,t0:Le.t0+Bs+.1+Le.tops.length*(le==="seed"?.07:.13),j:-1,up:14,vr:0,land:!1,u:{uC:u(new ot),uK:u(new ot(oe,qe,1,1)),uA:u(1),uDark:u(1)}},Ve=le==="leaf"?Ne+2:Ne+(le==="basil"?3:1);et.mesh=q(It(bn(oe-(le==="leaf"?3:Ve),qe-(le==="leaf"?5:Ve),oe+Ve,qe+Ve),ei({...L,...Le.u,...et.u,uCount:u(0)},fu,du)),11+$*10+Le.tops.length),Le.tops.push(et)});let U=H.find($=>$.food==="donut"),Q=a.sprinkles.length,ne=u(0);if(U){let $={uC:u(new ot),uK:u(new ot(0,0,1,1)),uA:u(1),uDark:u(1)},le=ei({...L,...U.u,...$,uCount:ne},fu,du);le.defines={SPRINKLE:1},q(It(mu(U.x0,U.y0,U.x1,U.y1,8),le),11+U.i*10)}let K=new pn;K.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),K.setIndex([0,1,2,0,2,3]);let re=["aP","aK","aC"].map($=>{let le=new zt(new Float32Array(bo*4),4);return le.setUsage(di),K.setAttribute($,le),le});K.instanceCount=0,q(It(K,ei({tP:u(o["@fo.p"]),uOp:p},U0,L0)),90);let ee=[],W=null,fe=null,ge=null,Oe=0,ie=($,le)=>{$.vs-=le,$.still=!1},de=($,le,oe,qe,Ne={})=>{for(let Je=0;Je<qe&&ee.length<bo;Je++){let Le=Ne.dir===void 0?d(-1,1)*1.25:Ne.dir+d(-.7,.7),et=d(90,230)*(Ne.v||1);ee.push({x:le+d(-3,3),y:oe+d(-2,3),vx:Math.sin(Le)*et,vy:Math.cos(Le)*et*(Ne.up||1),rot:d(6.28),vr:d(-11,11),s:d(2.6,4.7)*(Ne.s||1),n:Ne.n===void 0?A($.bits):Ne.n,t:0,life:d(.75,1.25)*(Ne.life||1),f:1})}},_e=$=>{for(let le=0;le<30;le++){let oe=d($.x0+6,$.x1-6),qe=d($.h*.35,$.h*.86);if(C(oe,qe)){ee.length<bo&&ee.push({x:oe,y:qe,vx:d(-85,85),vy:d(200,330),rot:d(6.28),vr:d(-9,9),s:d(6.6,8.8),n:Math.floor(d(4)),t:0,life:1.55,f:1,grow:.09}),ie($,.9);return}}},Fe=($,le,oe,qe,Ne)=>{let Je=W.bite.find(Le=>Le.r<=0)||W.bite.reduce((Le,et)=>et.t>Le.t?et:Le);Object.assign(Je,{x:le,y:oe,r:qe,t:0,l:$,w:d(6.28)}),ie($,2.6),$.vb+=(Ne||0)*.9,de($,le,oe,5,{v:.9}),$.tops.forEach(Le=>{Le.kind==="leaf"&&(Le.vr+=d(-5,5))})},Ae=($,le,oe,qe)=>{let Ne=null,Je=30,Le=(et,Ve)=>et>=$.x0&&et<=$.x1&&C(et,Ve);for(let et=0;et<24;et++){let Ve=Math.cos(et/24*6.2832),vt=Math.sin(et/24*6.2832);for(let S=1.5;S<Je;S+=1.5)if(!Le(le+Ve*S,oe+vt*S)){let G=S+([5,9,13,17,21].some(w=>Le(le+Ve*(S+w),oe+vt*(S+w)))?12:0);G<Je&&(Je=G,Ne=[le+Ve*(S-qe*.34),oe+vt*(S-qe*.34)]);break}}return Ne||[le,oe]},Pe=()=>({next:.8,last:-1,bite:Array.from({length:_o},()=>({x:0,y:0,r:0,t:0,w:0,l:null})),bx:-1e3,by:-1e3,wait:0,shine:0,glint:!1,rain:0,on:!1,hop:-1});W=Pe();let ht=el+uu*(H.length-1)+Bs+1.75;function Xe($){if($.food!=="apple"&&$.food!=="corn"&&d()<.3)for(let le=0;le<40;le++){let oe=d()<.5,qe=d($.h*.25,$.h*.9),Ne=oe?$.x1:$.x0,Je=0;for(;!C(Ne,qe)&&Je++<$.w;)Ne+=oe?-1:1;if(Je<$.w*.5){Fe($,Ne+(oe?2.5:-2.5),qe,8.5,oe?-1:1);return}}if($.food==="pizza"||$.food==="melon"){let le=A($.tops);le.j<0&&(le.j=0,le.up=$.food==="melon"?22:17,ie($,.8)),$.food==="pizza"&&d()<.6&&de($,le.x,le.y,2,{n:A([6,5]),v:.6,up:1.3,dir:0})}else $.food==="apple"?($.tops.forEach(le=>{le.vr+=d()<.5?9:-8}),ie($,1.1),de($,$.x1-3,$.body*.55,2,{n:$.bits[2],v:.5,s:.8})):$.food==="banana"?($.vf+=7,$.vb-=.5,$.still=!1):$.food==="corn"?(W.pops=3+Math.floor(d(3)),W.popT=0,W.popL=$):$.food==="donut"?(W.rain=9,W.rainT=0,ie($,.5)):($.vb+=d()<.5?2.1:-2.1,ie($,1.4));$.still=!1}return{build:ht,cool:1,lead:.4,mode:"deflate",tail:0,pivot:M,flat:[],first:.4,reset(){x=7,W=Pe(),ee=[],fe=ge=null,H.forEach($=>{Object.assign($,{tx:0,ty:0,vy:0,rot:0,sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,landed:0}),$.eat=[],$.tops.forEach(le=>Object.assign(le,{j:-1,land:!1,rot:0,vr:0,ox:0,oy:0,sx:1,sy:1,a:1}))}),g.value.forEach($=>$.set(0,0,0,0))},busy(){return!0},settle(){H.forEach($=>{$.down=$.still=!0,$.uIn.value=1,$.mesh.visible=!0,B.value[$.i].z=0,$.uWhole&&($.uWhole.value=0,$.uEat.value.forEach(le=>le.set(0,0,0,0))),$.tops.forEach(le=>{le.land=le.mesh.visible=!0,le.w=9,le.u.uA.value=1})}),ne.value=U?Q:0,W.rain1=Q,W.glint=!0,W.gap=2.6,W.next=2.2},hello(){W.hop=0,W.next=2.4},reach(){return[c[0]-30,-24,c[2]+30,yo+12]},dirty(){if(!Oe)return[];let $=[fe,ge].filter(Boolean);return $.length?[[Math.min(...$.map(le=>le[0])),Math.min(...$.map(le=>le[1])),Math.max(...$.map(le=>le[2])),Math.max(...$.map(le=>le[3]))]]:[]},update($,le){let oe=!!$.still,qe=oe?1e3:$.t,Ne=$.ptr;h.value=1/Math.max(.05,i.pr*$.s),p.value=$.exiting?1-$.ink:1;let Je=null,Le=(y,k,D,X)=>{Je=Je?[Math.min(Je[0],y),Math.min(Je[1],k),Math.max(Je[2],D),Math.max(Je[3],X)]:[y,k,D,X]},et=Math.min(le,.034),Ve=Math.max(1,Math.ceil(et/.009)),vt=et/Ve;if(W.hop>=0){let y=W.hop;W.hop+=le,H.forEach(D=>{let X=D.i*.13;y>X||W.hop<=X||!D.down||(D.vy=215,D.sq=.82,D.vs=3,D.still=!1,D.vb=D.turn*5,D.tops.forEach(J=>{J.kind==="leaf"&&(J.vr+=7)}),D.food==="corn"&&(W.pops=5,W.popT=0,W.popL=D),D.food==="donut"&&(W.rain=12,W.rainT=0),(D.food==="pizza"||D.food==="melon")&&D.tops.slice(0,2).forEach((J,E)=>{J.kind!=="seed"&&(J.j=0,J.up=20+E*6)}))});let k=H.find(D=>D.food==="apple");if(k&&y<=1.05&&W.hop>1.05){let D=Ae(k,k.x1-6,k.body*.8,9);Fe(k,D[0],D[1],9,-1)}W.hop>1.4&&(W.hop=-1)}for(let y of H){let k=(qe-y.t0)/Bs;if(!oe&&k<1){y.mesh.visible=k>0,B.value[y.i].z=1-.93*tn(.93,1,k);let D=Math.max(0,k);y.uIn.value=Dt(D*5),y.ty=yo*(1-D*D),y.rot=y.turn*(1-D),y.sq=1.07,y.flop=y.food==="banana"?1.25:0,y.tops.forEach(X=>{X.mesh.visible=X.kind==="leaf"&&k>0,X.u.uA.value=y.uIn.value}),k>0&&Le(y.x0-12,y.ty-8,y.x1+12,y.ty+y.h+14),k>.85&&Le(y.x0-14,-8,y.x1+14,y.h+6),O.value[y.i].set(y.cx,y.w/2,k>0?.3*D*D:0,1+1.6*(1-D)),y.still=!1,y.uWhole&&(y.uWhole.value=1)}else{if(!y.down)if(y.down=!0,y.uIn.value=1,y.mesh.visible=!0,y.ty=0,y.rot=0,B.value[y.i].z=0,oe)y.sq=1,y.uWhole&&(y.uWhole.value=0),y.tops.forEach(D=>{D.land=!0,D.mesh.visible=!0});else{y.sq=.66,y.vs=-2.5,y.vb=y.turn*3.2,y.vf=y.food==="banana"?2:0,y.still=!1;let D=y.food==="corn"||y.food==="apple"?4:5;de(y,y.x0+3,2,D,{dir:-1.05,v:.75}),de(y,y.x1-3,2,D,{dir:1.05,v:.75});for(let X of H)X!==y&&X.down&&(X.vy+=118/(1+Math.abs(X.i-y.i)*.8),X.still=!1);y.food==="corn"&&(W.pops=7,W.popT=-.12,W.popL=y),y.food==="donut"&&(W.fill=i.T+.12)}if(!y.still){for(let D=0;D<Ve;D++)(y.ty>0||y.vy>0)&&(y.vy-=hu*vt,y.ty+=y.vy*vt,y.ty<=0&&(y.vs-=Math.min(6,-y.vy*.032),y.ty=0,y.vy=0)),y.vs+=(-430*(y.sq-1)-15*y.vs)*vt,y.sq+=y.vs*vt,y.vb+=(-190*y.bend-(y.food==="aubergine"||y.food==="banana"?6:11)*y.vb)*vt,y.bend+=y.vb*vt,y.vf+=(-95*y.flop-6.5*y.vf)*vt,y.flop+=y.vf*vt;Le(y.x0-13,y.ty-5,y.x1+13,y.ty+y.h*Math.max(1,y.sq)+6),y.ty===0&&Math.abs(y.sq-1)+Math.abs(y.vs)*.05+Math.abs(y.bend)*2+Math.abs(y.vb)*.1+Math.abs(y.flop)+Math.abs(y.vf)*.1<.004&&(y.sq=1,y.vs=y.bend=y.vb=y.flop=y.vf=0,y.still=!0)}O.value[y.i].set(y.cx,y.w/2*(1+(1-y.sq)*.5),.34*Math.max(0,1-y.ty/70),1+y.ty/40),y.plan&&y.uWhole.value>.5&&y.plan.forEach((D,X)=>{let J=qe-y.t0-Bs-D.t,E=J<=0?0:D.r*Math.min(1,J/(X===4?.22:.05));y.uEat.value[X].set(D.x,D.y,E,1.7*X+.6),J>0&&!y.eat[X]&&(y.eat[X]=1,X<4&&(ie(y,3.4),y.vb+=(D.x>y.cx?-1:1)*.9,de(y,D.x,D.y,6,{dir:D.x>y.cx?.9:-.9}),y.tops.forEach(v=>{v.vr+=X%2?6:-6}))),X===4&&J>.24&&(y.uWhole.value=0),Le(y.x0-4,0,y.x1+4,y.h+6)})}y.u.uM.value.set(y.tx,y.ty,y.rot,y.bend),y.u.uS.value.set(1+(1-y.sq)*.62,y.sq,y.flop,y.cx);for(let D of y.tops)if(y.down){if(D.kind==="leaf")D.vr+=(-70*D.rot-5*D.vr)*et,D.rot+=D.vr*et,Math.abs(D.rot)+Math.abs(D.vr)>.01?Le(D.x-8,D.y-10,D.x+D.r+8,D.y+D.r+8):D.rot=D.vr=0;else{let X=(qe-D.t0)/.22;if(D.mesh.visible=X>0||oe,X<1&&!oe){let J=Math.max(0,X),E=y.food==="melon";D.oy=(E?34:62)*(1-J*J),D.ox=E?80*(1-J):0,D.sx=D.sy=E?1:1.75-.75*J,D.rot=(1-J)*(E?5:1.6),D.a=Dt(J*4),X>0&&Le(D.x-D.r*1.8-(E?0:2),D.y-D.r*1.8,D.x+D.ox+D.r*1.8+12,D.y+D.oy+D.r*1.8)}else{D.land||(D.land=!0,ie(y,1.5),!oe&&D.kind!=="seed"&&de(y,D.x,D.y,2,{n:D.kind==="basil"?5:6,v:.55,s:.75,up:1.2}),D.w=0),D.ox=D.oy=D.rot=0,D.a=1,D.w=(D.w||0)+le;let J=D.w<.5?Math.exp(-D.w*9)*Math.cos(D.w*26)*.28:0;if(D.sx=1+J,D.sy=1-J*.8,D.j>=0){D.j+=le/.56;let E=Math.min(1,D.j);D.oy=4*D.up*E*(1-E),D.sy=Math.cos(E*Math.PI*2),D.sx=1+.12*Math.sin(E*Math.PI),D.kind==="basil"&&(D.rot=Math.sin(E*Math.PI*2)*.6),D.j>=1&&(D.j=-1,D.w=0,ie(y,1.3)),Le(D.x-D.r-5,D.y-D.r-5,D.x+D.r+5,D.y+D.r+D.up+6)}else D.w<.52&&Le(D.x-D.r-4,D.y-D.r-4,D.x+D.r+4,D.y+D.r+4)}}D.u.uC.value.set(D.ox,D.oy,D.rot,0),D.u.uK.value.z=D.sx,D.u.uK.value.w=D.sy,D.u.uA.value=D.a,D.u.uDark.value=D.sy<0?.72:1}}if(U){if(oe)ne.value=Q;else if(!U.down)ne.value=0;else if(ne.value<Q){let y=W.rain1||0,k=qe-U.t0-Bs-.1,D=Math.min(Q,Math.floor(Math.max(0,k)/.85*Q));for(let X=y;X<D&&ee.length<bo;X++){let J=a.sprinkles[X];ee.push({x:J[0]+d(-5,5),y:J[1]+74,tx:J[0],ty:J[1],rot:J[2]+d(-4,4),tr:J[2],s:Math.max(2,J[3]/2),a:Math.max(.24,Math.min(.5,J[4]/J[3])),c:[J[5],J[6],J[7]],n:-1,t:0,life:9,idx:X,f:1})}W.rain1=D,Le(U.x0-4,-2,U.x1+4,U.h+84)}if(W.rain>0&&(W.rainT-=le)<0){W.rainT=.05,W.rain--;let y=A(a.sprinkles);ee.push({x:d(U.x0+6,U.x1-6),y:U.h+d(26,44),vx:d(-14,14),vy:-60,rot:d(6.28),vr:d(-9,9),s:2.5,a:.36,c:[y[5],y[6],y[7]],n:-1,t:0,life:1.5,f:1,hit:U})}}else ne.value=0;W.pops>0&&(W.popT+=le)>.085&&(W.popT=0,W.pops--,_e(W.popL));let S=Ne.on&&!oe&&!$.exiting&&qe>el+Bs?H.find(y=>y.down&&!(y.uWhole&&y.uWhole.value>.5)&&Ne.x>y.x0-2&&Ne.x<y.x1+2&&C(Ne.x,Ne.y)):null;if(W.wait-=le,S&&W.wait<=0&&(Math.hypot(Ne.x-W.bx,Ne.y-W.by)>11||!W.on)){let y=d(9.6,11.6),k=Ae(S,Ne.x,Ne.y,y);Fe(S,k[0],k[1],y,Ne.vx>20?1:Ne.vx<-20?-1:0),W.bx=Ne.x,W.by=Ne.y,W.wait=.11,W.on=!0}if(Ne.on||(W.on=!1,W.bx=-1e3),W.bite.forEach((y,k)=>{if(y.r<=0)return;y.t+=le;let D=y.r;if(y.t<.06?D*=.5+.5*y.t/.06:y.t<.16&&(D*=1+.07*Math.sin((y.t-.06)/.1*Math.PI)),y.t>tl){let X=(y.t-tl)/.34;D*=Math.max(0,1-X*X*(3-2*X)),X>=1&&(y.r=0,D=0,ie(y.l,1.1))}g.value[k].set(y.x,y.y,D,y.w),(y.t<.18||y.t>tl)&&Le(y.x-y.r-7,y.y-y.r-7,y.x+y.r+7,y.y+y.r+7)}),!oe&&qe>ht-.35){if(W.glint||(W.glint=!0,W.shine=.001,W.gap=7),W.shine>0?(W.shine+=le/.95,b.value=go(c[0]-30,c[2]+60,W.shine),Le(c[0]-4,0,c[2]+6,c[3]+12),W.shine>=1&&(W.shine=0,b.value=-1e3)):(W.gap-=le)<0&&(W.gap=d(7,11),W.shine=.001),qe>ht&&(W.next-=le)<0&&!S&&i.T-i.mt>-1){let y;do y=Math.floor(d(H.length));while(y===W.last);W.last=y,W.next=d(1.25,2.3),Xe(H[y])}}else oe&&(b.value=-1e3);let G=0,[w,I,z]=re;ee=ee.filter(y=>{y.t+=le;let k=1,D=y.s;if(y.tx!==void 0){let E=Math.min(1,y.t/.27);if(y.y=y.ty+74*(1-E*E),y.x+=(y.tx-y.x)*E*E,y.r=y.tr+(y.rot-y.tr)*(1-E),k=Dt(E*5),E>=1)return ne.value=Math.max(ne.value,y.idx+1),y.idx%5===0&&ie(U,.35),!1}else if(y.vy-=hu*le,y.x<c[0]-5&&y.vx<0&&(y.vx*=-.4),y.x+=y.vx*le,y.y+=y.vy*le,y.rot+=y.vr*le,y.grow&&(D*=Math.min(1,y.t/y.grow)),y.hit&&y.vy<0&&y.y<y.hit.h-4&&C(y.x,y.y)&&(y.vy=d(70,130),y.vx=d(-70,70),y.hit=null,ie(U,.25)),y.y<D*.6&&y.vy<0&&(y.y=D*.6,y.vy*=-.34,y.vx*=.55,y.vr*=.5,Math.abs(y.vy)<26&&(y.vy=0)),k=1-tn(y.life-.3,y.life,y.t),y.t>y.life)return!1;let X=D*1.5+2;Le(y.x-X,y.y-X,y.x+X,y.y+X);let J=G*4;return w.array[J]=y.x,w.array[J+1]=y.y,w.array[J+2]=y.tx!==void 0?y.r:y.rot,w.array[J+3]=D,I.array[J]=Math.max(0,y.n),I.array[J+1]=1,I.array[J+2]=k,I.array[J+3]=y.n<0?1:0,y.c&&(z.array[J]=y.c[0],z.array[J+1]=y.c[1],z.array[J+2]=y.c[2],z.array[J+3]=y.a),G++,!0}),K.instanceCount=G,G&&re.forEach(y=>{y.needsUpdate=!0}),ge=fe,fe=Je,Je&&Je[3]>yo+10&&(Je[3]=yo+10),Oe=Je||ge||oe&&!W.once?1:0,oe&&(W.once=1,fe=[c[0]-14,-8,c[2]+14,c[3]+14]),qe<.1&&(fe=[c[0]-14,-24,c[2]+14,c[3]+14],Oe=1)},dispose(){K.dispose()}}}var xu=i=>({kind:"food"+i,flat:!0,tex:e=>{let t=e.split("_")[0];return["@fo.a","@fo.p",...["b","t","i"].map(n=>"@fo"+i+"_"+t+"."+n)]},make:(e,t,n,s)=>N0(e,t,n,s,i)}),Au=xu(1),a_=xu(2);var bu=16762394,nl=9.8,yu=4.3,O0=1.5,k0=2.4,G0=20,H0=1.25,_u=.6,wu=30,il=1.5,Pi=6144,Eu=40,z0=.1,V0=.56,W0=3;function q0(i,e){let t=i.geo.userData,n=Math.round(e*2);if(t.loops||(t.loops={}),t.loops[n])return t.loops[n];e=n/2;let s=O0+e,r=s+e+1.5+G0,a=i.sdf.image,o=a.width,c=a.height,l=i.head.sdf,f=Math.ceil(r)+8,u=o+2*f,h=c+2*f,p=document.createElement("canvas");p.width=o,p.height=c;let b=p.getContext("2d",{willReadFrequently:!0});b.drawImage(a,0,0);let m=b.getImageData(0,0,o,c).data,x=new Uint8Array(u*h);for(let I=0;I<c;I++)for(let z=0;z<o;z++){let y=(I*o+z)*4;(m[y]*256+m[y+1])/65535*24-8>0&&(x[(I+f)*u+z+f]=1)}let d=I=>{let z=new Float32Array(u*h),y=1e6,k=1,D=1.4142;for(let X=0;X<u*h;X++)z[X]=I[X]?0:y;for(let X=0;X<h;X++)for(let J=0;J<u;J++){let E=X*u+J,v=z[E];v&&(J&&(v=Math.min(v,z[E-1]+k)),X&&(v=Math.min(v,z[E-u]+k),J&&(v=Math.min(v,z[E-u-1]+D)),J<u-1&&(v=Math.min(v,z[E-u+1]+D))),z[E]=v)}for(let X=h-1;X>=0;X--)for(let J=u-1;J>=0;J--){let E=X*u+J,v=z[E];v&&(J<u-1&&(v=Math.min(v,z[E+1]+k)),X<h-1&&(v=Math.min(v,z[E+u]+k),J<u-1&&(v=Math.min(v,z[E+u+1]+D)),J&&(v=Math.min(v,z[E+u-1]+D))),z[E]=v)}return z},A=d(x),R=new Uint8Array(u*h);for(let I=0;I<u*h;I++)R[I]=A[I]>r?1:0;let T=d(R),F=new Uint8Array(u*h);for(let I=0;I<u*h;I++)F[I]=T[I]>=r-s?1:0;let C=new Uint8Array(u*h),g=[0];for(C[0]=1;g.length;){let I=g.pop(),z=I%u,y=(I-z)/u;z&&!C[I-1]&&!F[I-1]&&(C[I-1]=1,g.push(I-1)),z<u-1&&!C[I+1]&&!F[I+1]&&(C[I+1]=1,g.push(I+1)),y&&!C[I-u]&&!F[I-u]&&(C[I-u]=1,g.push(I-u)),y<h-1&&!C[I+u]&&!F[I+u]&&(C[I+u]=1,g.push(I+u))}let M=(I,z)=>I>=0&&z>=0&&I<u&&z<h&&!C[z*u+I],L=new Int32Array(u*h),B=0,O=0,q=0;for(let I=0;I<u*h;I++)if(!C[I]&&!L[I]){q++;let z=0,y=[I];for(L[I]=q;y.length;){let k=y.pop(),D=k%u;z++;for(let X of[-1,1,-u,u]){let J=k+X;J<0||J>=u*h||X===-1&&!D||X===1&&D===u-1||!C[J]&&!L[J]&&(L[J]=q,y.push(J))}}z>O&&(O=z,B=q)}let H=(I,z)=>M(I,z)&&L[z*u+I]===B,U=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],Q=-1,ne=-1;for(let I=0;I<u*h&&Q<0;I++)L[I]===B&&(Q=I%u,ne=(I-Q)/u);let K=[],re=Q,ee=ne,W=5,fe=0;do{K.push([re,ee]);let I=!1;for(let z=0;z<8;z++){let y=(W+z)%8,k=re+U[y][0],D=ee+U[y][1];if(H(k,D)){re=k,ee=D,W=(y+(y%2?6:7))%8,I=!0;break}}if(!I)break}while((re!==Q||ee!==ne)&&++fe<4e4);let ge=K.map(I=>[I[0]-f+l.x0,l.y0-(I[1]-f)]);for(let I=0;I<8;I++){let z=ge.length,y=new Array(z);for(let k=0;k<z;k++){let D=0,X=0;for(let J=-4;J<=4;J++){let E=ge[(k+J+z)%z];D+=E[0],X+=E[1]}y[k]=[D/9,X/9]}ge=y}let Oe=0,ie=[0];for(let I=0;I<ge.length;I++){let z=ge[I],y=ge[(I+1)%ge.length];Oe+=Math.hypot(y[0]-z[0],y[1]-z[1]),ie.push(Oe)}let de=Math.max(40,Math.round(Oe/H0)),_e=new Float32Array(de),Fe=new Float32Array(de),Ae=0;for(let I=0;I<de;I++){let z=I/de*Oe;for(;ie[Ae+1]<z;)Ae++;let y=ge[Ae%ge.length],k=ge[(Ae+1)%ge.length],D=(z-ie[Ae])/Math.max(1e-6,ie[Ae+1]-ie[Ae]);_e[I]=y[0]+(k[0]-y[0])*D,Fe[I]=y[1]+(k[1]-y[1])*D}let Pe=new Float32Array(de),ht=new Float32Array(de),Xe=new Float32Array(de),$=Oe/de;for(let I=0;I<de;I++){let z=(I+de-1)%de,y=(I+1)%de,k=_e[y]-_e[z],D=Fe[y]-Fe[z],X=Math.hypot(k,D)||1;Pe[I]=k/X,ht[I]=D/X}for(let I=0;I<de;I++){let z=(I+de-3)%de,y=(I+3)%de;Xe[I]=(Pe[z]*ht[y]-ht[z]*Pe[y])/(6*$)}let le=1e9,oe=1e9,qe=-1e9,Ne=-1e9,Je=0;for(let I=0;I<de;I++)_e[I]<le&&(le=_e[I],Je=I),_e[I]>qe&&(qe=_e[I]),Fe[I]<oe&&(oe=Fe[I]),Fe[I]>Ne&&(Ne=Fe[I]);let Le=new Float32Array((de+1)*2*3),et=new Float32Array((de+1)*2*2),Ve=new Float32Array((de+1)*2*2),vt=[],S=0;for(let I=0;I<de;I++){let z=(I+1)%de;S+=_e[I]*Fe[z]-_e[z]*Fe[I]}let G=S>0?-1:1;for(let I=0;I<=de;I++)for(let z=0;z<2;z++){let y=(Je+I)%de,k=I*2+z;Le[k*3]=_e[y],Le[k*3+1]=Fe[y],Le[k*3+2]=0,Ve[k*2]=-ht[y],Ve[k*2+1]=Pe[y],et[k*2]=I/de,et[k*2+1]=z?1:-1}for(let I=0;I<de;I++){let z=I*2,y=z+2;vt.push(z,y,z+1,z+1,y,y+1)}let w=new Kt;return w.setAttribute("position",new _t(Le,3)),w.setAttribute("uv",new _t(et,2)),w.setAttribute("aN",new _t(Ve,2)),w.setIndex(vt),t.loops[n]={hf:e,N:de,X:_e,Y:Fe,TX:Pe,TY:ht,K:Xe,len:Oe,ds:$,left:Je,O:G,box:[le,oe,qe,Ne],geo:w}}var Eo={transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Gn,blendSrc:gn,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn},Mu="varying vec2 vQ; varying vec2 vUv; void main(){ vQ=position.xy; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",K0="attribute vec2 aN; uniform float uHalf; varying vec2 vQ; varying vec2 vUv; void main(){ float v=uv.y*(uHalf+.8); vec2 p=position.xy+aN*v; vQ=p; vUv=vec2(uv.x,v); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.); }",Q0=jt+`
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
void main(){ float r=mix(.9,3.,sqrt(uPf.x))*uPf.y, d=length(vQ), a=exp(-d*d/(r*r))*pow(1.-uPf.x,1.25)*.6*uOp; gl_FragColor=vec4(vec3(.75,.755,.775)*a,a); }`;function Z0(i,e,t){let n=e.head.ink,s=It(e.geo,xo({color:bu,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.14},"chasebody",{u:{...t}})),r=()=>{let S=i.vars&&i.vars.body;s.material.color.set(typeof S=="string"&&/^#[0-9a-f]{6}$/i.test(S)?S:bu)},a=Ii(e,4.5,1.5,-2.4);a.renderOrder=-7;let o={uLaid:{value:0},uOp:{value:1},uLen:{value:1},uHalf:{value:1},uPer:{value:10}},c=It(new Kt,new Tt({uniforms:o,vertexShader:K0,fragmentShader:Q0,...Eo}),-9),l=new Float32Array(Pi*8),f=new Float32Array(Pi*16),u=new Uint16Array(Pi*6),h=new Float32Array(Pi).fill(-1e9);for(let S=0;S<Pi;S++)u.set([S*4,S*4+1,S*4+2,S*4,S*4+2,S*4+3],S*6);let p=new _t(l,2),b=new _t(f,4);p.setUsage(di),b.setUsage(di);let m=new Kt;m.setAttribute("position",p),m.setAttribute("aM",b),m.setIndex(new _t(u,1)),m.setDrawRange(0,0),m.boundingSphere=new bi(new ae((n[0]+n[2])/2,(n[1]+n[3])/2,0),1e4);let x={uNow:{value:0},uHalf:{value:1},uOp:{value:1}},d=It(m,new Tt({uniforms:x,vertexShader:X0,fragmentShader:Y0,...Eo}),-8),A=0,R=0,T=0,F=!1,C=()=>{A=0,h.fill(-1e9),m.setDrawRange(0,0)},g=()=>({x:0,y:0,lx:0,ly:0,rx:0,ry:0,ux:1,uy:0,st:0,d:0,on:!1}),M=S=>{let G={uCar:{value:new ot},uOp:{value:0},uKind:{value:S},uInv:{value:1}};return{o:It(bn(-8,-8,8,8),new Tt({uniforms:G,vertexShader:Mu,fragmentShader:j0,...Eo}),12+S),u:G,kind:S,s:0,v:0,dir:1,slip:0,spin:0,spinS:1,z:0,lat:0,sq:0,x:0,y:0,px:0,py:0,head:0,on:!1,react:0,puffT:0,mk:0,burn:0,w:[g(),g()]}},L=M(0),B=M(1),O=[B,L],q=[];for(let S=0;S<Eu;S++){let G={uPf:{value:new it(1,1)},uOp:{value:1}},w=It(bn(-5,-5,5,5),new Tt({uniforms:G,vertexShader:Mu,fragmentShader:J0,...Eo}),11);w.visible=!1,q.push({o:w,u:G,age:1,life:.6,x:0,y:0,cs:1,dead:2})}let H=0,U=null,Q=1,ne=nl,K=yu,re=50,ee=0,W=[n[0]-80,n[1]-80,n[2]+80,n[3]+80],fe=S=>{let G=Math.max(16.5,Math.min(31,S*39));Q=Math.max(1.5,Math.min(4.4,G/(nl*S))),ne=nl*Q,K=yu*Q,re=50*Q;let w=Math.round((K/2+k0)*2)/2;if(!U||w!==U.hf){let y=U,k=ee;if(U=q0(e,w),ee=U.left*U.ds,c.geometry=U.geo,o.uLen.value=U.len,o.uHalf.value=U.hf,x.uHalf.value=U.hf,y){for(let D of O)D.s=ee+(D.s-k)*U.len/y.len,D.w.forEach(X=>{X.on=!1});C(),q.forEach(D=>{D.age=1,D.dead=2,D.o.visible=!1}),le=!1}}o.uPer.value=.62*ne;let I=U.box,z=U.hf+K+8.2*Q+1;W=[Math.min(I[0]-z,n[0]-10),Math.min(I[1]-z,n[1]-12),Math.max(I[2]+z,n[2]+12),Math.max(I[3]+z,n[3]+8)];for(let y of O)y.o.scale.setScalar(Q),y.u.uInv.value=1/Q},ge=S=>{let G=U.N,w=S/U.ds%G;w<0&&(w+=G);let I=Math.floor(w)%G,z=(I+1)%G,y=w-Math.floor(w),k=U.TX[I]+(U.TX[z]-U.TX[I])*y,D=U.TY[I]+(U.TY[z]-U.TY[I])*y,X=Math.hypot(k,D)||1;return[U.X[I]+(U.X[z]-U.X[I])*y,U.Y[I]+(U.Y[z]-U.Y[I])*y,k/X,D/X,U.K[I]+(U.K[z]-U.K[I])*y]},Oe=(S,G,w)=>{let I=U.N,z=Math.round(w/U.ds),y=Math.ceil((ne+10)/U.ds),k=1e9;for(let D=-y;D<=y;D+=2){let X=((z+D)%I+I)%I,J=U.X[X]-S,E=U.Y[X]-G,v=J*J+E*E;v<k&&(k=v)}return Math.sqrt(k)},ie=S=>(S%U.len+U.len)%U.len,de=(S,G)=>{let w=ge(S.s);return S.px=S.x,S.py=S.y,S.x=w[0]-w[3]*U.O*S.lat,S.y=w[1]+w[2]*U.O*S.lat,S.head=Math.atan2(w[3],w[2])+(S.dir<0?Math.PI:0)+S.slip+S.spin*S.spinS*Math.PI,S.o.position.set(S.x,S.y,.4),S.u.uCar.value.set(S.head,S.z,G*3.1,1),w},_e=(S,G,w,I,z,y,k)=>{let D=A%Pi;if(A>=Pi&&h[D]>R-wu-il){S.on=!1,S.x=G,S.y=w;return}let X=.66*Q,J=-z*X,E=I*X,v,Y,me,pe,we=S.st,De=S.d;S.on&&I*S.ux+z*S.uy>-.2?(v=S.lx,Y=S.ly,me=S.rx,pe=S.ry):(v=S.x+J,Y=S.y+E,me=S.x-J,pe=S.y-E,S.on||(we=0,De=k));let he=G+J,ue=w+E,Ce=G-J,Ke=w-E,N=D*8,ce=D*16;l[N]=v,l[N+1]=Y,l[N+2]=me,l[N+3]=pe,l[N+4]=Ce,l[N+5]=Ke,l[N+6]=he,l[N+7]=ue,f.set([1,R,we,De,-1,R,we,De,-1,R,y,k,1,R,y,k],ce),p.addUpdateRange(N,8),b.addUpdateRange(ce,16),p.needsUpdate=b.needsUpdate=!0,h[D]=R,A++,m.setDrawRange(0,Math.min(A,Pi)*6),S.lx=he,S.ly=ue,S.rx=Ce,S.ry=Ke,S.x=G,S.y=w,S.ux=I,S.uy=z,S.st=y,S.d=k,S.on=!0},Fe=(S,G)=>{let w=Math.cos(S.head),I=Math.sin(S.head),z=-2.9*Q,y=(G?-1.72:1.72)*Q;return[S.x+w*z-I*y,S.y+I*z+w*y]},Ae=S=>{let G=S.on&&S.z<.5?S.mk:0,w=.12*ne;for(let I=0;I<2;I++){let z=S.w[I],y=Fe(S,I);if(G<.03&&!z.on){z.x=y[0],z.y=y[1],z.st=0;continue}let k=y[0]-z.x,D=y[1]-z.y,X=Math.hypot(k,D);X<w||(_e(z,y[0],y[1],k/X,D/X,G<.03?0:G,Oe(y[0],y[1],S.s)),G<.03&&(z.on=!1))}},Pe=S=>{let G=q[H++%Eu],w=Fe(S,H&1);G.x=w[0]+(Math.random()-.5)*1.4*Q,G.y=w[1]+(Math.random()-.5)*1.4*Q,G.age=0,G.life=.55+Math.random()*.45,G.dead=0,G.o.position.set(G.x,G.y,.3),G.o.scale.setScalar(Q),G.cs=Q,G.o.visible=!0,G.u.uPf.value.set(0,.8+Math.random()*.4)},ht=(S,G,w)=>{let I=(G-w)/.42;return S.on=I>0,I<=0?(S.z=18,!1):(S.z=I<1?18*(1-I)*(1-I):I<1.5?1.5*Math.sin(Math.PI*(I-1)/.5):0,I>=1)},Xe=(S,G)=>{let w=ge(S.s-S.dir*.25*ne),I=ge(S.s+S.dir*(.6*ne+Math.min(S.v,re*1.3)*.06)),z=Math.atan2(w[2]*I[3]-w[3]*I[2],w[2]*I[2]+w[3]*I[3]);z=Math.sign(z)*Math.max(0,Math.abs(z)-.25);let y=Math.max(-_u,Math.min(_u,z*.62))*Dt(S.v/(re*.55));S.slip+=(y-S.slip)*Math.min(1,G*Math.max(20,S.v)/((Math.abs(y)>Math.abs(S.slip)?.42:2.1)*ne));let k=Math.max(-.3,Math.min(.2*K,-S.slip*S.dir*U.O*ne*.1))+S.sq;S.lat+=(k-S.lat)*Math.min(1,G*9);let D=Dt((Math.abs(S.slip)-.27)/.2);S.spin>0&&(D=1),S.burn>0&&(D=Math.max(D,Dt(S.burn*1.6)),S.burn=Math.max(0,S.burn-G/.6)),Le||(D*=1.75),S.mk+=(D-S.mk)*Math.min(1,G*16)},$=!1,le=!1,oe=[],qe=!1,Ne=0,Je=!1,Le=!1,et=0,Ve=!1,vt=()=>{L.s=ee,B.s=ee;for(let S of O)S.v=0,S.dir=1,S.slip=0,S.spin=0,S.z=18,S.lat=0,S.sq=0,S.on=!1,S.react=0,S.puffT=0,S.mk=0,S.burn=0,S.u.uOp.value=0,S.w.forEach(G=>{G.on=!1,G.st=0});q.forEach(S=>{S.age=1,S.dead=2,S.o.visible=!1}),C(),R=0,T=0,F=!1,x.uNow.value=0,o.uLaid.value=0,qe=!1,Ne=0,Je=Le=Ve=!1,et=0,le=!1,oe=[]};return fe(.6),vt(),r(),{warm:[0,5.6,1/60],build:4.8,cool:.5,lead:.5,mode:"deflate",tail:0,pivot:[s],flat:[a,c,d,...q.map(S=>S.o),B.o,L.o],busy(){return!$},reach(){return W},dirty(){return le&&!$&&!F?oe:null},peek(){return{cars:O.map(S=>[+S.x.toFixed(1),+S.y.toFixed(1),+S.v.toFixed(0),S.dir,+S.slip.toFixed(2),+S.spin.toFixed(2),+S.lat.toFixed(1)]),marks:A,cs:+Q.toFixed(2),half:U.hf,len:+U.len.toFixed(0),box:U.box.map(S=>+S.toFixed(1)),laid:Le,started:Ve}},path(){return{x:Array.from(U.X),y:Array.from(U.Y),k:Array.from(U.K),ds:U.ds,left:U.left,O:U.O}},reset(){vt(),r()},update(S,G){$=!!S.still,fe(S.s);let w=S.m,I=S.T,z=S.ptr,y=1-Wt(S.wd),k=S.infl*(1-S.ink)*y,D=U.len;if(a.userData.u.uOp.value=.26*S.infl*(1-S.ink*.6),o.uOp.value=y,x.uOp.value=y,$){o.uLaid.value=1.05,A&&C();for(let v of O)v.z=0,v.on=!0,v.slip=0,v.spin=0,v.dir=1,v.v=0,v.lat=0;L.s=ee+D*.36,B.s=L.s-1.7*ne;for(let v of O)de(v,0),v.u.uCar.value.z=.25,v.u.uOp.value=y;q.forEach(v=>{v.o.visible=!1}),le=!1;return}R+=G;{let v=Math.floor(R/il);F=v!==T,T=v,x.uNow.value=v*il}ht(L,w,z0)&&!Je&&w>=V0&&(Je=!0,L.burn=1),Je&&!Le&&(L.v+=(D/W0*1.06-L.v)*Math.min(1,G*5),L.s+=L.v*G,o.uLaid.value=Math.min(1.05,(L.s-ee+.12*ne)/D),L.s-ee>=D&&(Le=!0,et=w,B.s=L.s-1.9*ne));let J=!1;if(Le){o.uLaid.value=1.05;let v=ht(B,w,et+.04);Ve||(L.v+=(re*1.1-L.v)*Math.min(1,G*3),L.s+=L.v*G,v&&(Ve=J=!0,B.v=re*.4,B.burn=.8))}Ne=Math.max(0,Ne-G),Ve&&z.on&&!qe&&Ne<=0&&L.spin<=0&&(L.dir=-L.dir,L.spin=1,L.spinS=Math.random()<.5?1:-1,L.v*=.35,Ne=1.4,B.react=0),qe=z.on;let E=v=>z.on?Dt(1.25-Math.hypot(z.x-v.x,z.y-v.y)/(2.4*ne)):0;if(Ve&&!J){let v=Math.abs(ge(L.s)[4]),Y=i.even?0:1,me=re*(1+Y*(.14*Math.sin(I*.9)+.08*Math.sin(I*2.3+1)))*(1+.6*E(L))*(1-Math.min(.2,v*2));L.v+=(me-L.v)*Math.min(1,G*(L.spin>0?2.2:3.2)),L.s+=L.dir*L.v*G;let pe=ie((L.s-B.s)*L.dir);if(B.dir!==L.dir)B.react+=G,B.v+=(re*.4-B.v)*Math.min(1,G*4),B.burn=Math.max(B.burn,.5),B.spin<=0&&B.react>.3&&(pe<D/2||B.react>1.6)&&(B.dir=L.dir,B.spin=1,B.spinS=-L.spinS,B.v*=.3);else{let he=ne*(1.8+Y*(.46*Math.sin(I*.63)+.18*Math.sin(I*1.7))),ue=pe>D/2?pe-D:pe,Ce=Math.max(re*.3,Math.min(re*2.3,L.v+(ue-he)*1.5))*(1+.2*E(B));B.v+=(Ce-B.v)*Math.min(1,G*2.6)}B.s+=B.dir*B.v*G;let we=ie(L.s-B.s),De=B.dir!==L.dir?Dt(1.8-Math.min(we,D-we)/ne):0;L.sq+=(De*.74*K-L.sq)*Math.min(1,G*12),B.sq+=(-De*1.1-B.sq)*Math.min(1,G*12)}oe=[];for(let v of O)if(v.spin>0&&(v.spin=Math.max(0,v.spin-G/.55)),v.on&&v.z<.5&&(Je||Ve)&&Xe(v,G),de(v,I),v.u.uOp.value=v.on?k:0,Ae(v),v.on&&v.z<.5&&v.mk>.25&&(v.puffT-=G,v.puffT<=0&&(Pe(v),v.puffT=.04)),v.on){let Y=8.2*Q;oe.push([Math.min(v.x,v.px)-Y,Math.min(v.y,v.py)-Y,Math.max(v.x,v.px)+Y,Math.max(v.y,v.py)+Y])}for(let v of q)v.dead>1||(v.age<1?(v.age=Math.min(1,v.age+G/v.life),v.u.uPf.value.x=v.age,v.u.uOp.value=k):(v.dead++,v.o.visible=!1),oe.push([v.x-5.2*v.cs,v.y-5.2*v.cs,v.x+5.2*v.cs,v.y+5.2*v.cs]));le=Ve&&S.t>5.4&&!S.exiting&&!S.tailing}}}var Cu={kind:"chase",make:Z0};var sl=6.4,$0=`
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
}`;function rl(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function av(i,e,t,n,s,r){let a=i.geo.attributes.position.array,o=i.geo.attributes.normal.array,c=i.geo.index.array,l=[],f=[],u=0;for(let A=0;A<c.length;A+=3){let R=c[A]*3,T=c[A+1]*3,F=c[A+2]*3;if(o[R+2]+o[T+2]+o[F+2]<-.45)continue;let C=a[T]-a[R],g=a[T+1]-a[R+1],M=a[T+2]-a[R+2],L=a[F]-a[R],B=a[F+1]-a[R+1],O=a[F+2]-a[R+2];u+=.5*Math.hypot(g*O-M*B,M*L-C*O,C*B-g*L),l.push(A),f.push(u)}let h=()=>{let A=e()*u,R=0,T=f.length-1;for(;R<T;){let Q=R+T>>1;f[Q]<A?R=Q+1:T=Q}let F=l[R],C=c[F]*3,g=c[F+1]*3,M=c[F+2]*3,L=e(),B=e();L+B>1&&(L=1-L,B=1-B);let O=1-L-B,q=Q=>a[C+Q]*O+a[g+Q]*L+a[M+Q]*B,H=Q=>o[C+Q]*O+o[g+Q]*L+o[M+Q]*B,U=Math.hypot(H(0),H(1),H(2))||1;return{x:q(0),y:q(1),z:q(2),nx:H(0)/U,ny:H(1)/U,nz:H(2)/U}},p=(A,R,T)=>R.every(F=>(F.x-A.x)**2+(F.y-A.y)**2>T*T),b=A=>.5+.5*Math.sin(A.x*.047+1.3)*Math.cos(A.y*.071+.6),m=[],x=[],d=[];for(let A=0;A<9e3&&m.length<t;A++){let R=h();R.nz>.62&&e()<b(R)*.6+.4&&p(R,m,r)&&m.push(R)}for(let A=0;A<9e3&&x.length<n;A++){let R=h();R.nz>.62&&p(R,m,r*.8)&&p(R,x,r*.8)&&x.push(R)}for(let A=0;A<6e3&&d.length<s;A++){let R=h();R.nz>.5&&e()<(1-b(R))**2+.06&&p(R,d,2.2)&&p(R,m,5.5)&&p(R,x,4)&&d.push(R)}return{F:m,X:x,S:d}}function ov(i,e,t){let n=e.head.ink,s=i.phone,r=s?14:22,a=rl(20261223),o=s?1.45:1,{F:c,X:l,S:f}=av(e,a,s?10:18,s?6:12,s?30:52,13*o),u=c.length,h=u+l.length,p=h+f.length,b=[...c,...l].map(()=>new ot(0,0,1,0)),m={uInfl:t.uInfl,uInk:t.uInk,uT:{value:0},uLen:{value:sl},uSeed:{value:new it},uFront:{value:0},uWither:{value:0},uPtr:{value:new ae},tEnv:{value:i.cube},uFl:{value:b}},x=new pn;x.index=e.geo.index,x.setAttribute("position",e.geo.attributes.position),x.setAttribute("normal",e.geo.attributes.normal),x.instanceCount=r;let d={SHELLS:r.toFixed(1),NFL:h};i.msaa||(d.NOA2C=1),s||(d.SHADOW=1);let A=It(x,new Tt({uniforms:m,defines:d,vertexShader:ev,fragmentShader:tv,side:Dn,alphaToCoverage:!!i.msaa,blending:Gn,blendSrc:gn,blendDst:js,blendSrcAlpha:gn,blendDstAlpha:gn})),R=new Float32Array(p*3),T=new Float32Array(p*3),F=new Float32Array(p*4),C=new Float32Array(p*2),g=new Float32Array(p),M=new Float32Array(p*2),L=new Float32Array(p);[...c,...l,...f].forEach((Z,Re)=>{if(R.set([Z.x,Z.y,Z.z],Re*3),T.set([Z.nx,Z.ny,Z.nz],Re*3),Re<h){let Ue=a(),We=Ue<.36?0:Ue<.62?1:Ue<.82?2:3,be=(We===0?6.1+a()*1.9:We===1?5.5+a()*1.5:We===2?4.5+a()*1.2:3.9+a()*1)*(Re<u?1:.86);F.set([We,be*o,8.5+a()*3.5,a()],Re*4)}else F.set([4,.95+a()*.45,sl*.8+1.4+a()*2.6,a()],Re*4);L[Re]=a()});let B=new pn;B.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,0,1,1,0,1,1,1,1,-1,1,1]),3)),B.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),B.setAttribute("aB",new zt(R,3)),B.setAttribute("aN",new zt(T,3)),B.setAttribute("aA",new zt(F,4));let O=new zt(C,2);O.setUsage(di),B.setAttribute("aL",O);let q=new zt(g,1);B.setAttribute("aBorn",q),B.instanceCount=p;let H={uInfl:t.uInfl,uInk:t.uInk,uM:{value:0},uWither:{value:0}},U=It(B,new Tt({uniforms:H,vertexShader:nv,fragmentShader:iv,transparent:!0,depthWrite:!1,side:cn}),5),Q=Ii(e,7.5,3,-5.2),ne=1.9,K=.15,re=1.25+K*u+2.2,ee=2.6,W=!1,fe=300,ge=0,Oe=0,ie=0,de=1,_e=0,Fe=!1,Ae=i.ready&&s&&!i.shoot,Pe=!i.ready;function ht(Z){W=!0;let Re=Z.ptr.on,Ue=Re?Math.min(n[2],Math.max(n[0],Z.ptr.x)):n[0]+8,We=Re?Math.min(n[3],Math.max(n[1],Z.ptr.y)):n[1]+8;m.uSeed.value.set(Ue,We),fe=Math.max(Math.hypot(Ue-n[0],We-n[1]),Math.hypot(Ue-n[2],We-n[1]),Math.hypot(Ue-n[0],We-n[3]),Math.hypot(Ue-n[2],We-n[3]))+95;let be=Ye=>ne*(.18+.62*Math.hypot(R[Ye*3]-Ue,R[Ye*3+1]-We)/fe),st=[...Array(h).keys()].sort((Ye,nt)=>be(Ye)-be(nt)),dt=0;st.forEach((Ye,nt)=>{g[Ye]=Ye<u?1.25+K*dt+++L[Ye]*.08:1e9});for(let Ye=h;Ye<p;Ye++)g[Ye]=be(Ye)+.45+L[Ye]*.6;q.needsUpdate=!0}let Xe=s?2:3,$=s?14:9.8,le=Xe*2,oe=rl(20261225),qe=s?44:70,Ne=s?96:152,Je=s?64:94,Le=22,et=hr*$*1.1+1.5,Ve=hr*$*.8*1.23+1.5,vt=38*.33*.5,S=38*.33*.85,G=0,w=0,I=0,z=0,y=[{dir:1,sp:74,eight:0,ph:0,t0:Math.PI/2-1.25,of:[0,0,1,1]},{dir:-1,sp:60,eight:0,ph:2.1,t0:-Math.PI/2+1.1,of:[-.27,.14,.6,.7]},{dir:1,sp:68,eight:1,ph:4,t0:-.55,of:[.04,.06,1,0]}];function k(Z,Re,Ue,We){if(Math.abs(Z-G)+Math.abs(Re-w)+Math.abs(Ue-I)+Math.abs(We-z)<.01)return;G=Z,w=Math.max(Z+60,Re),I=Ue,z=Math.max(Ue+40,We);let be=(G+w)/2,st=(I+z)/2,dt=(w-G)/2,Ye=(z-I)/2,nt=Math.max(20,(dt-9)/1.07),P=Math.max(12,(Ye-3)/1.07);for(let rt of y){let wt=rt.of;rt.lap=null,rt.cx=be+wt[0]*dt,rt.cy=st+wt[1]*Ye,rt.rx=rt.eight?(dt-10)/1.07:nt*wt[2],rt.ry=rt.eight?Math.min(n[3]*.46+6,Ye-6):P*wt[3]}}let D=n[0]-qe+et,X=n[2]+Ne-Math.max(et,vt+Ve),J=-Le+Math.max(et,S+Ve),E=n[3]+Je-et;k(D,X,J,E);let v=9,Y=2*Math.PI/v,me=(Z,Re,Ue)=>{let We=1+(i.even?.045*Math.sin(Ue*Y+Z.ph*3):.07*Math.sin(Ue*.21+Z.ph*3));return[Z.cx+Z.rx*We*Math.cos(Re)+(Z.eight?0:9*Math.sin(2*Re+Z.ph)),Z.cy+(Z.eight?Z.ry*Math.sin(2*Re):Z.ry*We*Math.sin(Re))+3*Math.sin(Ue*(i.even?Y:.37)+Z.ph),Z.eight?24+12*Math.cos(Re):24-14*Math.sin(Re)]},pe=(Z,Re)=>{if(!Z.lap){let nt=Math.min(3,Z.rx/Z.ry/(Z.eight?2:1)),P=Pt=>me(Z,Pt,-Z.ph/Y),rt=[0],wt=P(0);for(let Pt=1;Pt<=200;Pt++){let at=P(Pt/200*2*Math.PI);rt.push(rt[Pt-1]+Math.hypot(at[0]-wt[0],(at[1]-wt[1])*nt)),wt=at}Z.lap=rt,Z.n=Math.max(1,Math.round(v*Z.sp/rt[200]))}let Ue=Z.lap,We=Ue.length-1,be=(Re-Math.floor(Re))*Ue[We],st=0,dt=We;for(;dt-st>1;){let Ye=st+dt>>1;Ue[Ye]<=be?st=Ye:dt=Ye}return(Math.floor(Re)+(st+(be-Ue[st])/(Ue[dt]-Ue[st]))/We)*2*Math.PI},we=(()=>{let Z=e.geo.attributes.position.array,Re=e.geo.attributes.normal.array,Ue=[],We=[];for(let be=0;be<Z.length;be+=3)Re[be+1]>.9&&Z[be+1]>n[3]-9&&Ue.push([Z[be],Z[be+1]]);Ue.sort((be,st)=>be[0]-st[0]);for(let be of Ue){let st=We[We.length-1];!st||be[0]-st[0]>26?We.push([be[0],be[1]]):be[1]>st[1]&&(st[1]=be[1])}return We.map(be=>[be[0],be[1]+2.2])})(),De=Z=>({i:Z,g:y[s&&Z?2:Z],tau:0,x:0,y:0,z:24,ox:0,oy:0,a:0,sc:1,mode:0,t:0,far:!1,psi:Math.PI,th:0,roll:0,rf:1,vx:0,vy:0,wp:0,amp:1,flapT:.6,glide:!1,fold:0,f0:1,side:0,ax:0,ay:0,flare:0,look:1,lookT:1,face:1,hop:-1,scare:0,next:0,dwell:3,p0:null,c1:null,pp:null,lb:null,D3:1.5}),he=[],ue=!0,Ce=[],Ke=n[2]+36,N=0,ce=new pn;ce.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),ce.setIndex([0,1,2,0,2,3]);let ve={};for(let Z of["aC","aK","aB","aT","aWr","aTp","aMd","aU"]){let Re=new zt(new Float32Array(le*4),4);Re.setUsage(di),ce.setAttribute(Z,Re),ve[Z]=Re}ce.setAttribute("aH",new zt(new Float32Array([...Array(le)].map((Z,Re)=>Re%Xe)),1)),ce.instanceCount=le;let Se=It(ce,new Tt({vertexShader:sv,fragmentShader:rv,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),12),Be=(Z,Re,Ue,We,be,st)=>{let dt=ve[Z].array;dt[Re*4]=Ue,dt[Re*4+1]=We,dt[Re*4+2]=be,dt[Re*4+3]=st},ke=(Z,Re,Ue,We)=>{let be=1-We;return[be*be*Z[0]+2*be*We*Re[0]+We*We*Ue[0],be*be*Z[1]+2*be*We*Re[1]+We*We*Ue[1]]},ct=Z=>{for(;Z>Math.PI;)Z-=2*Math.PI;for(;Z<-Math.PI;)Z+=2*Math.PI;return Z},xe=[],xt=46,tt=(Z,Re)=>{if(Re===Z.row||!Re.cur||Re.ph!==1)return null;let Ue=Re.box();if(!Ue)return null;let We=Z.row,be=Z.s;return[(Ue[0]-We.gx)/be,(We.gy-Ue[3])/be,(Ue[2]-We.gx)/be,(We.gy-Ue[1])/be]};function Ge(Z,Re){let Ue=3/Z.s+.5,We=-Z.row.gx/Z.s,be=(i.W-Z.row.gx)/Z.s,st=Z.row.gy/Z.s;for(let dt of i.rows||[]){let Ye=dt===Z.row?null:tt(Z,dt);Ye&&Ye[1]>n[3]&&Ye[0]<n[2]+Ne&&Ye[2]>n[0]-qe&&(st=Math.min(st,Math.max(n[3]+42,Ye[1])))}be>0&&k(Math.max(D,Math.min(n[0]-8,We+et+Ue)),Math.min(X,be-Math.max(et,vt+Ve)-Ue),J,Math.min(E,st-et-Ue));for(let dt of i.rows||[]){if(dt===Z.row)continue;let Ye=tt(Z,dt),nt=xe[dt.i],P=I;if(Ye){let rt=Ye[3]+S+Ve+Ue,wt=Ye[0]-Math.max(et,vt+Ve)-Ue,Pt=Ye[2]+et+Ue;rt>I&&rt<n[3]-10&&Pt>G&&wt<w&&(P=rt,nt||(nt=xe[dt.i]=[wt,Pt,I]),nt[0]=wt,nt[1]=Pt)}nt&&(nt[2]+=Math.max(-40*Re,Math.min(40*Re,P-nt[2])))}}let At=Z=>{let Re=I;for(let Ue of xe)if(Ue&&Ue[2]>I+.01){let We=Z<Ue[0]?(Ue[0]-Z)/xt:Z>Ue[1]?(Z-Ue[1])/xt:0;We<1&&(Re=Math.max(Re,I+(Ue[2]-I)*(1-We*We*(3-2*We))))}return Re},Ot=(Z,Re)=>{Z=Math.min(w,Math.max(G,Z));let Ue=At(Z),We=Re-Ue;return[Z,Math.min(z,Ue+.5*(We+Math.sqrt(We*We+36)))]},nn=[];function dr(Z,Re,Ue,We,be,st){if(Z.ax=Z.ay=0,!We){Z.side=0;return}let dt=Re.dir*13/Math.max(Ue,20),Ye=0,nt=1e9;for(let Ee=0;Ee<14;Ee++){let He=nn[Ee]=me(Re,Z.tau+(Ee-4)*dt,N),$e=(He[0]-be)**2+(He[1]-st)**2;He[3]=$e,$e<nt&&(nt=$e,Ye=Ee)}if(Ye<1||Ye>12||nt>2116){Z.side=0;return}let P=nn[Ye-1],rt=nn[Ye],wt=nn[Ye+1],Pt=P[3]-2*rt[3]+wt[3],at=Pt>1e-6?Math.max(-.5,Math.min(.5,.5*(P[3]-wt[3])/Pt)):0,ft=(wt[0]-P[0])/2,_=(wt[1]-P[1])/2,V=Math.hypot(ft,_)||1;ft/=V,_/=V;let se=(4-Ye-at)*V,j=(rt[1]+at*_*V-st)*ft-(rt[0]+at*ft*V-be)*_;if(Math.abs(se)>=52){Z.side=0;return}let te=(1-(se/52)**2)**2,ye=j>=0?1:-1,Te=Ee=>{let He=Ee*Math.max(38,Ee*j),$e=Ot(be-_*He,st+ft*He);return Math.hypot($e[0]-be,$e[1]-st)};Z.side?se<-22&&Te(Z.side)<27&&Te(-Z.side)>Te(Z.side)+8&&(Z.side=-Z.side):Z.side=Te(ye)>=27||Te(ye)>=Te(-ye)-4?ye:-ye;let Me=Z.side*Math.max(38,Z.side*j);Z.ax=-_*(Me-j)*te,Z.ay=ft*(Me-j)*te,te>.08&&(Z.scare=1.2)}let Qi=(Z,Re,Ue,We,be)=>{let st=Math.abs(Z-Ue)>3?Math.sign(Z-Ue):be;return We>Re+6?[Z+st*28,Re+5]:[Z+st*14,Re+22]};function Co(Z,Re,Ue){let We=3/Z.s+.5;for(let be of i.rows||[]){let st=tt(Z,be);if(st&&!(st[0]<n[2]&&st[2]>n[0]&&st[1]<n[3]+10&&st[3]>n[3]-10)&&st[2]>w&&st[1]<Ue+et+We&&st[3]>Re-S-Ve-We)return!1}return!0}function fr(Z,Re){let Ue=Math.cos(Z.psi),We=Math.sin(Z.psi),be=Math.cos(Z.th),st=Math.sin(Z.th),dt=Math.cos(Z.roll),Ye=Math.sin(Z.roll),nt=[be*Ue,st,be*We],P=[We,0,-Ue],rt=[-st*Ue,be,-st*We],wt=[P[0]*dt+rt[0]*Ye,P[1]*dt+rt[1]*Ye,P[2]*dt+rt[2]*Ye],Pt=[-P[0]*Ye+rt[0]*dt,-P[1]*Ye+rt[1]*dt,-P[2]*Ye+rt[2]*dt],at=(Ie,Qe,Ze)=>[nt[0]*Ie+wt[0]*Qe+Pt[0]*Ze,nt[1]*Ie+wt[1]*Qe+Pt[1]*Ze],ft=Z.fold,_=.17+.12*(1-Z.amp)+Z.amp*Math.sin(Z.wp),V=.42*Z.amp*Math.cos(Z.wp),se=Math.cos(_),j=Math.sin(_),te=Math.cos(_-V),ye=Math.sin(_-V),Te=(Ie,Qe)=>[Ie[0]+(Qe[0]-Ie[0])*ft,Ie[1]+(Qe[1]-Ie[1])*ft],Me=Ie=>{let Qe=Te(at(.24,Ie*.4*se,.4*j),at(.1,Ie*.11,.09)),Ze=Te(at(-.18,Ie*(.4*se+.62*te),.4*j+.62*ye),at(-.66,Ie*.05,0)),hn=Te(at(-.32,Ie*(.44*se+.1*te),.44*j+.1*ye),at(-.22,Ie*.11,-.07)),Rt=Ie*wt[0]*se+Pt[0]*j,Wn=Ie*wt[1]*se+Pt[1]*j;return{wr:Qe,tp:Ze,md:hn,top:Dt(.5+Ie*(nt[0]*Wn-nt[1]*Rt)*3+ft),near:Ie*wt[2]>0}},Ee=Me(1),He=Me(-1),$e=at(-.4,0,0),bt=at(.36,0,.05+.08*ft),je=1+.9*Z.flare,gt=at(-.9,.14*je,.035),Lt=at(-.9,-.14*je,-.075),St=Math.cos(.5*ft),Ct=Math.sin(.5*ft),Ut=at(St,0,-Ct);Ut[0]*=Z.look,Be("aB",Re,$e[0],$e[1],bt[0],bt[1]),Be("aT",Re,gt[0],gt[1],Lt[0],Lt[1]),Be("aWr",Re,Ee.wr[0],Ee.wr[1],He.wr[0],He.wr[1]),Be("aTp",Re,Ee.tp[0],Ee.tp[1],He.tp[0],He.tp[1]),Be("aMd",Re,Ee.md[0],Ee.md[1],He.md[0],He.md[1]),Be("aU",Re,Pt[0],Pt[1],Ut[0],Ut[1]),Be("aK",Re,1,Ee.top,He.top,Ee.near?1:0)}function pr(Z,Re){let Ue=Z.m,We=Z.ptr,be=Math.min(Re,.05);if(Ce=[],Ke=n[2]+36,!(Z.s>0))return;N+=be,Ge(Z,be);let st=i.pin&&Z.s>0&&!Z.row.blind,dt=st?(i.px-Z.row.gx)/Z.s:0,Ye=st?(Z.row.gy-i.py)/Z.s:0,nt=he.some(P=>P.mode>=3);for(let P of he){let rt=P.g,wt=P.x,Pt=P.y,at=P.x,ft=P.y,_=P.z;if(P.mode===0&&i.even){P.fr=rt.t0/(2*Math.PI)+P.i*.13,P.tau=pe(rt,P.fr);let Qe=me(rt,P.tau,N);P.x=at=wt=Qe[0],P.y=ft=Pt=Qe[1],P.z=_=Qe[2],P.mode=2,P.a=1,P.sc=1,P.next=1/0}if(P.mode===0){if(Ue<re-1.1+P.i*.8){Be("aC",Xe+P.i,0,0,1,0),Be("aC",P.i,0,0,1,0);continue}P.tau=rt.t0;let Qe=me(rt,P.tau,N),Ze=(i.W-Z.row.gx)/Z.s;P.far=!(Ze>0)||!Co(Z,Qe[1]-16,Qe[1]+26),P.p0=P.far?[Qe[0],Qe[1]]:[Ze+et+2,Qe[1]+6+8*oe()],P.D3=P.far?1.8:Math.max(1.4,(P.p0[0]-Qe[0])/78),P.mode=1,P.t=0,P.x=at=wt=P.p0[0],P.y=ft=Pt=P.p0[1],P.psi=Math.PI,P.vx=-60,P.vy=0,P.next=Ue+5+5*oe()+P.i*9}let V=Math.min(3,rt.rx/rt.ry/(rt.eight?2:1)),se=me(rt,P.tau,N),j=me(rt,P.tau+.01,N),te=Math.hypot(j[0]-se[0],(j[1]-se[1])*V)/.01,ye=1+.8*Dt(P.scare);P.scare=Math.max(0,P.scare-be),i.even?(pe(rt,0),P.fr+=rt.dir*rt.n/v*ye*be,P.tau=pe(rt,P.fr)):P.mode!==4&&(P.tau+=rt.dir*rt.sp*ye*(P.mode===3?.35:1)*be/Math.max(te,20));let Te=me(rt,P.tau,N);if(P.mode===2||P.mode===5){dr(P,rt,te,st,dt,Ye);let Qe=Math.min(1,be*7);P.ox+=(P.ax-P.ox)*Qe,P.oy+=(P.ay-P.oy)*Qe}if(P.mode===1){P.t+=be;let Qe=Wt(P.t/P.D3),Ze=Ot(Te[0],Te[1]);at=P.p0[0]+(Ze[0]-P.p0[0])*Qe,ft=P.p0[1]+(Ze[1]-P.p0[1])*Qe,_=Te[2],P.a=Dt(P.t/(P.far?1.2:.9)),P.sc=P.far?.25+.75*Qe:1,P.t>=P.D3&&(P.mode=2,P.sc=1,P.a=1)}else if(P.mode===2){let Qe=Ot(Te[0]+P.ox,Te[1]+P.oy);if(at=Qe[0],ft=Qe[1],_=Te[2],Ue>P.next&&!nt&&P.scare<=0&&we.length&&!We.on){let Ze=null,hn=1e9;for(let Rt of we){if(st&&Math.hypot(Rt[0]-dt,Rt[1]-Ye)<60)continue;let Wn=Math.hypot(Rt[0]-at,Rt[1]-ft)+30*oe();Wn>30&&Wn<hn&&(hn=Wn,Ze=Rt)}if(Ze){let Rt=at>Ze[0]?1:-1;P.pp=[Ze[0],Ze[1]+.2*$],P.p0=[at,ft],P.c1=[Ze[0]+Rt*24,Ze[1]+24],P.mode=3,P.t=0,P.face=-Rt,P.D3=1.3+Math.hypot(Ze[0]-at,Ze[1]-ft)/85,nt=!0}}}else if(P.mode===3){P.t+=be;let Qe=Dt(P.t/P.D3),Ze=ke(P.p0,P.c1,P.pp,1-(1-Qe)*(1-Qe));at=Ze[0],ft=Ze[1],_+=(11-_)*Math.min(1,be*3),P.fold=Wt((Qe-.82)/.18),P.flare=Wt((Qe-.5)/.3)*(1-P.fold),st&&Math.min(Math.hypot(at-dt,ft-Ye),Math.hypot(P.pp[0]-dt,P.pp[1]-Ye))<34?(P.mode=5,P.t=0,P.pp=[at,ft],P.c1=Qi(at,ft,dt,Ye,-P.face),P.f0=P.fold,P.scare=1.2,P.D3=Math.max(.7,Math.hypot(Te[0]-at,Te[1]-ft)/130)):Qe>=1&&(P.mode=4,P.t=0,P.dwell=2.6+3.2*oe(),P.look=1,P.lookT=.8+.8*oe(),P.hop=oe()<.7?.9+1.2*oe():-1,P.fold=1,P.flare=0)}else if(P.mode===4){if(P.t+=be,at=P.pp[0],ft=P.pp[1],_=11,P.t>P.lookT&&(P.look=-P.look,P.lookT=P.t+.5+1.1*oe()),P.hop>0&&P.t>P.hop){let Ze=(P.t-P.hop)/.26;Ze<1?(ft+=1.7*Math.sin(Math.PI*Ze),P.fold=1-.3*Math.sin(Math.PI*Ze)):(P.hop=-1,P.fold=1)}let Qe=st&&Math.hypot(at-dt,ft-Ye)<34;(P.t>P.dwell||Qe)&&(P.mode=5,P.t=0,P.c1=Qe?Qi(at,ft,dt,Ye,P.face):[at+P.face*18,ft+22],P.f0=1,P.look=1,Qe&&(P.scare=1.2),P.D3=Math.max(Qe?.7:1.2,Math.hypot(Te[0]-at,Te[1]-ft)/(Qe?130:72)))}else if(P.mode===5){P.t+=be;let Qe=Dt(P.t/P.D3),Ze=ke(P.pp,P.c1,Ot(Te[0]+P.ox,Te[1]+P.oy),P.f0<1?Qe*(2-Qe)*.5+Wt(Qe)*.5:Wt(Qe));at=Ze[0],ft=Ze[1],_+=(Te[2]-_)*Math.min(1,be*2),P.fold=P.f0*(1-Wt(Qe/.22)),P.flare=Wt(Qe/.15)*(1-Wt((Qe-.3)/.4)),Qe>=1&&(P.mode=2,P.next=Ue+18+22*oe(),P.fold=0,P.flare=0)}if((P.mode===3||P.mode===5)&&(at=Math.min(w,Math.max(G,at)),ft=Math.min(z,Math.max(ft,At(at)))),be>0&&P.mode!==4){let Qe=Math.min(1,be*10);P.vx+=((at-wt)/be-P.vx)*Qe,P.vy+=((ft-Pt)/be-P.vy)*Qe,P.rf+=((P.mode<=2?1:0)-P.rf)*Math.min(1,be*3);let Ze=-P.vy*V*P.rf,hn=Math.hypot(P.vx,Ze);if(hn>2){let Rt=ct(Math.atan2(Ze,P.vx)-P.psi)*Math.min(1,be*9);P.psi=ct(P.psi+Rt),P.roll+=(Math.max(-.75,Math.min(.75,Rt/be*.3))-P.roll)*Math.min(1,be*6)}P.th+=(Math.max(-.9,Math.min(.9,Math.atan2(P.vy*(1-P.rf),Math.max(hn,22))*.9))*(1-P.fold)+.72*P.fold-P.th)*Math.min(1,be*7)}else P.mode===4&&(P.psi=P.face>0?0:Math.PI,P.th+=(.72-P.th)*Math.min(1,be*8),P.roll+=-P.roll*Math.min(1,be*8),P.vx=P.vy=0);P.flapT-=be;let Me=P.flare>.1||P.scare>0||P.mode===1&&!P.far;if(i.even){let Qe=(N*4/v+P.i*.37)%1;P.glide=Qe>.66}else P.flapT<=0&&(P.glide=!P.glide,P.flapT=P.glide?.28+.45*oe():.55+.75*oe());let Ee=P.mode===4?0:Me?1.15:P.glide?0:1;P.amp+=(Ee-P.amp)*Math.min(1,be*14),i.even&&!Me?P.wp=2*Math.PI*(76/v)*N+P.i*2:P.amp>.03&&(P.wp+=2*Math.PI*(Me?10.5:8.5)*be),P.x=at,P.y=ft,P.z=_;let He=$*P.sc*(.86+.28*(_-10)/34),$e=Xe+P.i,bt=_*.33,je=at+bt*.5,gt=ft-bt*.85,Lt=$*P.sc*(.8-.2*P.fold)*(1+_*.006);Be("aC",$e,at,ft,He,P.a),fr(P,$e),Be("aC",P.i,je,gt,Lt,P.a*.24*(1-_/90)),Be("aK",P.i,0,0,0,0);let St=hr*He+1.5,Ct=hr*Lt+1.5,Ut=[Math.min(at-St,je-Ct),Math.min(ft-St,gt-Ct),Math.max(at+St,je+Ct),Math.max(ft+St,gt+Ct)],Ie=P.lb||Ut;Ce.push([Math.min(Ut[0],Ie[0]),Math.min(Ut[1],Ie[1]),Math.max(Ut[2],Ie[2]),Math.max(Ut[3],Ie[3])]),P.lb=Ut,Ke=Math.max(Ke,Ut[2]+6)}for(let P in ve)ve[P].needsUpdate=!0}return{build:re,cool:ee,lead:.75,mode:"deflate",tail:0,pivot:Ae?[Se]:[A,U,Se],flat:Ae?[]:[Q],covers(){return Pe},part(Z,Re,Ue,We){Ae||(A.visible=U.visible=Q.visible=Pe&&Z<n[2]+26&&Ue>n[0]-26&&Re<n[3]+34&&We>n[1]-30)},settle(){de=0,Pe=!!(i.shoot||i.lazy)},busy(){return ue},peek(){return he.map(Z=>[Z.mode,+Z.x.toFixed(1),+Z.y.toFixed(1),+Z.z.toFixed(1),+Z.amp.toFixed(2),+Z.roll.toFixed(2),+Z.a.toFixed(2)])},dirty(){return ue&&Fe?Ce:null},reach(){return[n[0]-qe-2,Math.min(n[1]-44,-40),Math.max(n[2]+Ne+2,Ke),n[3]+Je+2]},reset(){W=!1,ge=0,Oe=0,C.fill(0),M.fill(0),O.needsUpdate=!0,ie=0,de=1,_e=0,Fe=!1,N=0,Ce=[],Ke=n[2]+36,xe.length=0,oe=rl(20261225),he=[...Array(Xe)].map((Z,Re)=>De(Re));for(let Z in ve)ve[Z].array.fill(0),ve[Z].needsUpdate=!0},update(Z,Re){W||ht(Z),i.ready&&!Ae&&Z.ptr.on&&(Pe=!0),Ae||(A.visible=U.visible=Q.visible=Pe);let Ue=Z.m,We=Wt(Z.wd),be=Z.ptr;be.on?ie=ee:ie=Math.max(0,ie-Re);let st=be.on||Z.exiting?9:Math.max(re-Z.t,ie);Fe=st<=0&&de<.02,Fe||(de+=(Dt(st/.8)-de)*Math.min(1,Re*8),_e+=Re*de),m.uT.value=_e,Oe=We>=Oe?We:Math.max(We,Oe-Re*2.5),m.uFront.value=-30+(fe+30)*Wt(Ue/ne),m.uWither.value=Oe,H.uM.value=Ue,H.uWither.value=Oe,ge+=((be.on?1:0)-ge)*Math.min(1,Re*9),m.uPtr.value.set(be.x,be.y,ge);let dt=_e,Ye=Math.min(Re,1/30);if(!Fe&&Pe){for(let nt=0;nt<p;nt++){let P=R[nt*3],rt=R[nt*3+1],wt=nt<h,Pt=wt?52:110,at=wt?2.4:5,ft=Math.sin(dt*1.25+P*.045+L[nt]*6.3)*.07+Math.sin(dt*2.3+rt*.08)*.035,_=Math.cos(dt*.9+P*.03+L[nt]*4)*.03-.04;if(be.on){let V=P-be.x,se=rt-be.y,j=Math.hypot(V,se),te=wt?15:11;if(j<te){let ye=(1-j/te)**2*1.5/(j+.5);ft+=V*ye,_+=se*ye}wt&&j<13&&g[nt]>1e8&&Ue>1.4&&Oe<.01&&(g[nt]=Ue+L[nt]*.2,q.needsUpdate=!0)}if(M[nt*2]+=((ft-C[nt*2])*Pt-M[nt*2]*at)*Ye,M[nt*2+1]+=((_-C[nt*2+1])*Pt-M[nt*2+1]*at)*Ye,C[nt*2]+=M[nt*2]*Ye,C[nt*2+1]+=M[nt*2+1]*Ye,nt<h){let V=Ue-g[nt],se=Wt(V/.6)*(1-Oe),j=Wt((V-.35)/.95)*(1-Wt(Oe/.55)),te=T[nt*3]*.3+C[nt*2],ye=T[nt*3+1]*.3+C[nt*2+1],Te=T[nt*3+2]*.3+.7,Me=Math.hypot(te,ye,Te),Ee=F[nt*4+2]*se,He=Math.max(0,Ee*Te/Me-sl*.8),$e=F[nt*4+1]*(.3+.7*j)*1.12;b[nt].set(P+te/Me*Ee+He*.34,rt+ye/Me*Ee-He*.52,$e*$e,.5*Dt(j*1.5)*Dt(se))}}O.needsUpdate=!0}if(ue=!Z.still&&!Z.exiting&&!Z.tailing,ue)pr(Z,Re);else if(he.length){he=[],Ce=[];for(let nt in ve)ve[nt].array.fill(0),ve[nt].needsUpdate=!0}Q.userData.u.uOp.value=.32*Z.infl*(1-Z.ink*.6)}}}var Su={kind:"moss",tex:[],make:ov};var cv=7.6,ol=".0056",Bu="vec3(-.350,.622,.700)",lv=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},hv=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Mo=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},al=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=Mo(t,n),l=Mo(t+1,n),f=Mo(t,n+1),u=Mo(t+1,n+1);return c+(l-c)*a+(f-c)*o+(c-l-f+u)*a*o};function uv(i){let e=i.head.sdf,t=e.w,n=e.h;try{let s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i.sdf.image,0,0);let a=r.getImageData(0,0,t,n).data;return(o,c)=>{let l=Math.round(o-e.x0),f=Math.round(e.y0-c);if(l<0||f<0||l>=t||f>=n)return-8;let u=(f*t+l)*4;return(a[u]*256+a[u+1])/65535*24-8}}catch{return()=>8}}function dv(i,e){let t=i.geo.attributes.position.array,n=i.geo.attributes.normal.array,s=i.geo.index.array,r=s.length/3,a=lv(hv(i.head.key)^20973),o=uv(i),c=new Float32Array(r),l=0;for(let R=0;R<r;R++){let T=s[R*3]*3,F=s[R*3+1]*3,C=s[R*3+2]*3,g=t[F]-t[T],M=t[F+1]-t[T+1],L=t[F+2]-t[T+2],B=t[C]-t[T],O=t[C+1]-t[T+1],q=t[C+2]-t[T+2],H=.5*Math.hypot(M*q-L*O,L*B-g*q,g*O-M*B),U=(n[T+2]+n[F+2]+n[C+2])/3;H*=U<-.6?.1:U<-.2?.4:1,l+=H,c[R]=l}let f=e?6:7,u=Math.min(e?4400:9e3,Math.round(l*(e?.19:.3))),h=u*f,p=new Float32Array(h*3),b=new Float32Array(h*3),m=new Float32Array(h*3),x=new Float32Array(h*4),d=new Float32Array(h*4),A=0;for(let R=0;R<u;R++){let T=a()*l,F=0,C=r-1;for(;F<C;){let S=F+C>>1;c[S]<T?F=S+1:C=S}let g=s[F*3]*3,M=s[F*3+1]*3,L=s[F*3+2]*3,B=a(),O=a();B+O>1&&(B=1-B,O=1-O);let q=1-B-O,H=t[g]*q+t[M]*B+t[L]*O,U=t[g+1]*q+t[M+1]*B+t[L+1]*O,Q=t[g+2]*q+t[M+2]*B+t[L+2]*O,ne=n[g]*q+n[M]*B+n[L]*O,K=n[g+1]*q+n[M+1]*B+n[L+1]*O,re=n[g+2]*q+n[M+2]*B+n[L+2]*O,ee=Math.hypot(ne,K,re)||1;ne/=ee,K/=ee,re/=ee;let W,fe,ge;Math.abs(re)<.9?(W=K,fe=-ne,ge=0):(W=0,fe=re,ge=-K);let Oe=Math.hypot(W,fe,ge)||1;W/=Oe,fe/=Oe,ge/=Oe;let ie=K*ge-re*fe,de=re*W-ne*ge,_e=ne*fe-K*W,Fe=-Math.PI/2+.25+(al(H*.021+3,U*.021+7)-.5)*2.7+(al(H*.075+11,U*.075+5)-.5)*.6+(a()-.5)*.34,Ae=Math.cos(Fe),Pe=Math.sin(Fe),ht=Ae*ne+Pe*K,Xe=Ae-ne*ht,$=Pe-K*ht,le=-re*ht,oe=.55+.5*a(),qe=cv*(.74+.4*a()),Ne=ne*.68*qe+Xe*oe*qe,Je=K*.68*qe+$*oe*qe-.2*qe,Le=Math.hypot(Ne,Je);if(Le>1.5){let S=Ne/Le,G=Je/Le,w=-1;for(let I=.5;I<Le+16;I+=1){let z=o(H+S*I,U+G*I);if(w<0){if(z<-.6){if(I>Le)break;w=I}}else if(z>-.3){let y=I-w;if(y<30){let k=w+.28*y;Le>k&&(qe*=Math.max(.25,k/Le))}break}}}let et=Math.min(1,Math.max(0,.12+.76*al(H*.03+20,U*.03+9)+(a()-.5)*.22)),Ve=a(),vt=.9+.6*a();for(let S=0;S<f;S++,A++){let G=vt*Math.sqrt(a()),w=6.2832*a(),I=Math.cos(w)*G,z=Math.sin(w)*G,y=a()<.045,k=(a()-.5)*.5,D=(a()-.5)*.5,X=y?.55:1;p.set([H,U,Q],A*3),b.set([ne,K,re],A*3),m.set([W*I+ie*z,fe*I+de*z,ge*I+_e*z],A*3),x.set([Xe*oe*X+W*k+ie*D,$*oe*X+fe*k+de*D,le*oe*X+ge*k+_e*D,qe*(.8+.32*a())*(y?1.3:1)],A*4),d.set([y?0:.3+.4*a(),a(),Ve*.6+a()*.4,Math.min(1,Math.max(0,et+(a()-.5)*.14))],A*4)}}return{n:h,aRoot:p,aNrm:b,aOff:m,aFlow:x,aRnd:d,area:l}}var fv=`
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
}`;function vv(i,e,t){let n=e.head.ink,s=16,r=new ot(n[0]-s,n[1]-s,n[2]-n[0]+2*s,n[3]-n[1]+2*s),a=new Ss(i.renderer,Math.ceil(r.z/2),Math.ceil(r.w/2),`
    uniform sampler2D tPrev; uniform vec4 uR; uniform vec3 uPtr; uniform vec2 uVel; uniform float uDt; varying vec2 vUv;
    void main(){ vec2 p=uR.xy+vUv*uR.zw; vec2 c=texture2D(tPrev,vUv).xy; c*=exp(-uDt*.32);
      float d=distance(p,uPtr.xy); float b=exp(-d*d/(17.*17.))*uPtr.z;
      vec2 dir=uVel/340.; float l=length(dir); if(l>1.) dir/=l;
      c=mix(c,dir*1.5,b*min(1.,uDt*18.)*smoothstep(.03,.25,l));
      gl_FragColor=vec4(c,0.,1.); }`,{uR:{value:r},uPtr:{value:new ae},uVel:{value:new it},uDt:{value:.016}}),o=dv(e,i.phone),c=i.phone?4:5,l=new Float32Array((c+1)*6),f=[];for(let A=0;A<=c;A++)l.set([A/c,-1,0,A/c,1,0],A*6),A<c&&f.push(2*A,2*A+1,2*A+2,2*A+1,2*A+3,2*A+2);let u=new pn;u.setAttribute("position",new _t(l,3)),u.setIndex(f),u.setAttribute("aRoot",new zt(o.aRoot,3)),u.setAttribute("aNrm",new zt(o.aNrm,3)),u.setAttribute("aOff",new zt(o.aOff,3)),u.setAttribute("aFlow",new zt(o.aFlow,4)),u.setAttribute("aRnd",new zt(o.aRnd,4)),u.instanceCount=o.n;let h={uColA:{value:new pt("#ff1f8a")},uColB:{value:new pt("#0b3bff")},uX:{value:new it(n[0],n[2])}},p={...h,uInfl:t.uInfl,uInk:t.uInk,uT:t.uT,uTime:{value:0},uOut:{value:0},uPx:{value:2},uGrav:{value:.12},tComb:{value:a.tex},uCombR:{value:r}},b=It(u,new Tt({uniforms:p,vertexShader:fv,fragmentShader:pv,side:cn,defines:{WIND:".055",KINK:".05",WIDTH:i.phone?".36":".3",MINPX:".95"}})),m=It(e.geo,new Tt({uniforms:{...h,uInfl:t.uInfl,uInk:t.uInk,uTime:p.uTime,uOut:p.uOut},vertexShader:mv,fragmentShader:gv,side:Dn})),x=Ii(e,8.5,3,-5.6);Object.assign(x.material,{transparent:!1,blending:Gn,blendSrc:Di,blendDst:wn,blendSrcAlpha:gn,blendDstAlpha:wn,depthTest:!1,depthWrite:!1});let d=!0;return{build:2.8,cool:4.5,lead:.5,mode:"deflate",tail:0,pivot:[m,b],flat:[x],first:.25,reset(){a.clear()},covers(){return d},settle(){d=!!(i.shoot||i.lazy)},hello(){let A=n[1]+(n[3]-n[1])*.3,R=n[1]+(n[3]-n[1])*.72;return T=>T>1.5?null:T<.75?[n[0]-12+(n[2]-n[0]+24)*Wt(T/.75),R+Math.sin(T*9)*5]:[n[2]+12-(n[2]-n[0]+24)*Wt((T-.75)/.75),A+Math.sin(T*9)*5]},update(A,R){(A.ptr.on||!i.ready)&&(d=!0),m.visible=b.visible=x.visible=d,d&&(p.uTime.value=A.m,p.uOut.value=Wt(A.wd),p.uPx.value=i.pr*A.s,a.u.uPtr.value.set(A.ptr.x,A.ptr.y,A.ptr.on?1:0),a.u.uVel.value.set(A.ptr.vx,A.ptr.vy),a.u.uDt.value=R,a.step(),p.tComb.value=a.tex,x.userData.u.uOp.value=.27*A.infl*(1-A.ink*.6))},dispose(){a.dispose()}}}var Tu={kind:"fur",tex:[],make:vv};var Du={ai_gor:{1:"cw1oBcoNmwVzDc0FHA2bBRwNNgVzDQQFyg02BSYPaAV9D5sFJg/NBc8OmwXPDjYFJg8EBX0PNgUaFGgFbxSZBRoUygXFE5kFxRM3BRoUBgVvFDcFzRVoBSIWmQXNFcoFeBWZBXgVNwXNFQYFIhY3BXgcaAXPHJsFeBzNBSEcmwUhHDYFeBwEBc8cNgUrHmgFgh6bBSsezQXUHZsF1B02BSseBAWCHjYFmCRoBe8kmwWYJM0FQSSbBUEkNgWYJAQF7yQ2BUsmaAWiJpsFSybNBfQlmwX0JTYFSyYEBaImNgUGLWgFWy2ZBQYtygWxLJkFsSw3BQYtBgVbLTcFuS5oBQ4vmQW5LsoFZC6ZBWQuNwW5LgYFDi83BVkp8AREKm4F7Si0BXAqugWrKFsFgii1BdEp6ARJKgYFpipOBSgpXwX0KBMF8yk+BY4pOQXWKrAFsQHRAbIAOAGRBGgBQwGnASACeAUuAnYEugN1A5gE9gAJBBUB9QG8AyIFhACCBtoBCQS8A7cFRABOAQIDcgQqAKkBDAQkAUoBmAGwArgFPwLkA0QCgwaWBFwCwANJBHMAXgFkAp0DiAIiBpcAbQPLAZoDzgMeBssE6QQ7AeUAjAA3A88EZAIUAt0EMAC4BbgDbAFZAwYBSAJ9AycEzgNuBDEDeQGCBisEkwMeAvQBfAEMA1MESAUrANAAkgEFAesAhgbPACIGCwHuAOsBuQXGAMcCeAEgAs8BKAGsAh0GiAUDBd4AKARhA4gGXQI5BAwCYQLOBLgFKASXA3wBzASfAa8EkQCFBlUBgga/AxMCGQQaBg8DCAIbBW8CLQVVAZkA9QO7Av8BKQKMBE8C9wN1AU0EPQHGAWkE2AMZAxwG8QOKAbIDwQAuAN0D1QGDBtkCEgbkAeoBxAQ6BMgAkgFhAXoCGgR1A3gFtgV1BZECxQFHA5UDugEGAzABNQD+AZ8CygJyBRwGXwSiBPIB2QKsBLcFBAUdBjEFMQRvAmsEsgJlAzsDGwaBA5MCcgSyAUcCPgJiAx0GoQK6BUEByAIGBVwCeQEkAysFdgH9AB4GLgDJAhQC1wFhA60DyASCBk4DggPhAigD8gNRACsAtgXBAmYDgQQuAxUC6gMUBCgGPgKMAxwFtAW8AUQECAMfAgIDuAWWBHQAhACTAN4AgwYEBYQGdQV2AocFhgZFAP8CxgEeA4YFSwSvAVoBBQIgBn4BtwVAAzYiVgP9ILADBiMUAq8fAAELI2wF+x/QAKIiAgFDIAQB/x/2ApQgjALMIXUDsh9OArAg/AIJI0EAByM4AQYjqQE+IfUDvSIGBD4i7wKOID0B+R86AaQixQSAIMMDoiK9Am8irQM9IocCoyHMA14hewMOI1sDiiB4ACkgqwMFI+4CniBoA8gilgP7H6gBjyAYArkfEgSgIjADpSKFBY4gqAGgIuABCyPmBHwgGwQ8IqsBMSCMALEf4AGsIigFEiPgA0Ug4AG5Hy8ARCBxAfkhJAS7H44ACCPAAKIiLgCvHzMDOyKTBDwiOAFUIMkCOyJBALAfcgFJIFQC/h8ZAhcgMQA7IsAAoiKUAA8iwgM+IgUFoSJNAokg0wC7H6oDoSJxAaIiZwQ9InQF/iBLA/8fXAN+ICcAsR++AgojZgRYIh0EVCAzAwIgjAIYIBEElCElBDwiGwIHI4ACtBBFA68QhgETEYQDexWqAMEWTgNyFsoB4RWpAvgTQQI5FCUA4RO8AL8W3wLmEUADDhEFBD0WxAN1EWsBshBsArUWeQBxExkEkxQpAJQU1wDlE0YArxMgARARxAEFFGcBZRPBAPEUMgBsEbgDtxYnADMT1wF1EcIAGBGpAjMS8gP4EycD6xUPBBERiAAfERMDKxYDApYTBgKUE/ACrxCgAJkTkgGPEeYCnxPGA5MTYQNJFI4AwhSGAA4RUwGuEBEBMhO5AoQV/wB0Fn4DMhMuA9QSdQOwEPsBMBOuA78WlQG/FgIC+BO0AiIWkwG2FtEAsxDaAnQRFQEOEekA5hXpAH4RUwPjFZsDEhE3AuIVOQJ3EXIAMhNFAuAVywFSFhoEtRa9A3UWOQJ4EXwCNRNyAeAVHgOPEiQE/BOaA/YVjQA6FWgAdxG+AbMQrwOwEDQAdRaoApUTewLyExEEchYXA/kT0QE/ExcBkxNxACkW4QIRFcoAWBJ6AxIRLABUFo8AWBYvAKkSyAPuEaYDsBAWBB8WMgH3FS8AdhEYAm8RGARXFu0AtRYZBP0SFQRxFl0BMRQHASQWVQN4ESQAuhYsAcAWcAIrFnECyxVWAdkIyAKJC3gBJQu9AIcIigOtCGb/TQhe/78KqP5JCTv/6QsoA90J0wDtCwgBBQt4/ygJvgD0CcwDFguq/qAJOwBwCoX+MgiMASULHgJoC9/+GgujAQYK+f6NCEkBXgtM/3cJ9QDCCk8DCgsM/48JkwCxCCEDywl9AysIYwImCf0CIwuPAmIK9P6BCBMCgwvtAc4I1wMqCMwC3ghmAaIJE//pC9T/hgsQALUKxwAlC0oA7QsRBAAL7wIxCT4BCAl9AiML3//6CSIEhAjKALMKIv+GC34ARwqFA4cJwQN+C+kCWArWAO0LbgEJCkAAwwl2/nwIxQIICpAABwm1AQoJd/+WCLcBYwlUA6IKrAPqC0ICIwj1ATMJUgDpC7QCLQkOBCgLFgR9C6n/fQgS/9oKKgEqCawDuQjR/ocLagLwCBYCVwrzA08ILwOMC/MAsQsf/xoKjf5tCnIACAmp/kwJ5P62CcT+8QhjAzULQwOLCwAE6ws3AO4IF/86CzIB7AuiA9gLdf8qC64DlAkhBNoI+wDsC54Ajwt2A2MJi/7RCIIAnghqAuoL1wFHCCEBogwFARsNQwNaD2YDMg6eA1cPnwLWD9EANg1hAvUOkgB6DSIBAA2vA2APIQI9DhUEZAwoAmAPuwFFD1IAcAzJAe0OVwN6DGkBTw++AHcPygOUDp0DNRDrAXkNIgO1DFYDpw4TBEkNxgIuDikAzw+vAoQM8AJoDY0DGg3xAHAMigKmDsIAQg9aATMNAAKgD2MCmQ8JA4gPDgEiEIUBAA+zA7IPagHWDLIA2wy5AQAQIAMzDwMDSg2gASANdQAKDwABzw3GA5kPiACJDmwA6Q4uAN0PJgLHD3oD1gxSAdcMjwKKDhQAyQ3VAMsMJQIsDVMBdQ1GANkNeQA0DqYAyw1qA2MN8gPGD8wBcQ2yACkQvwIDECYB0A0dBBUPBwTpDPACMhBYAtANHwBhF5IAFRoOBGAXUQFdGc0DxBfuAV8X8gAnGCACoRrRAL4XlgOEGoACIxgQBH0aWAPKGbwDZxdEA6YacAANGjwBoRh5A/MamwAnGLwB6RroASUYgwIOGYUDXhesA4EaGwLXGUIDKRiWAOgatQLnGk0CwRcJBCcYWQHSGNkDpBpAAewafgF+GXUDghrlAmAXsAHDF1QCXxcTBF8XEgLDF9AAGhqzAd4aIQMmGpcDjBq5AV0XMQDyGgoBYRfiAukaLgBPGowAMRorA90XLwN2GtkDwxctAR4acwIUGjoAVBoAARwaEwJXGmwBwBcnACcY9wAMGsAApBkiBCEYoAN3GicAYBd5AscXeABZGDoDxBeMAcEajAMuGRcEExrTAjMY4wInGDEAxRfCAowosAISK3kBrirCABgooAM3KGf/1ydd/0oqqv7UKDv/0icuA2Mp1ABzKwoBkSp7/7UotwCKKcwDoSqr/iYpOQD9KYX+vieIAa0qJQL1KuD+oyqnAZIp+f7ZJyYB6ipP//0o9QDGKiADmCoN/x4pkgCAKHIDPyptA7EnWAJxKhADECvZAu4p9f4VKBgCCSvuAWwo5wMjKEgDOChNASwpE/9yK9j/DisUAD8qzQCvKk8ArioKBKYqogKzKDoBfihTAqwq4/+2KRMECyjOAEEqJf8OK4QA1CmEAx4pygNyK7AC4SnXAHQrbgGQKUEATil2/hso2AKXKZMAjiiVAZQod/8fKLIBXSmAAw0q0QNwK0ICsCfwAbwoUQC5J8AC1SgYBMAotQMGK63/BygS/2UqLQH4KGEDQyjS/gkrZwJ+KPUBdSsKBGgoDAMTK/YAPSsi/6YpjP6/KBED+ilzAJIoqP7XKOT+QSnE/nQrIAMRKxwEECu9A3ErPAB4KBj/wyo4AXUrlQNjK3n/rSqRA0YpJARnKPMAciujABgrVAPuKIr+WCiCABooeQJwK9cBSR7mAfUbSwIdH7ECGh+lABcfCgS9Hn4ASR5SAvQbjwNYHLsByx2UALMevwMXH38BFB/kAfEcdwBZHFADVR41AEsegAGPGzECEB7fAFIdtwBKHsACSx6iA1gcGASRG08DyR7PAhAeMgGQG5AC5xwbAJIeCgNXHLcDjhsWBL8e4ACQG/AC5hseAZcbewGMG9QB8hsHBPYbtQJuHF0BAxx8AbMeXwPxHNMAGR82AGoeEAFDHjcD9xsfAxkfEwHpG3QAPhwUARMfSQK2HicAnBz+AIsdXABZHBsCsh4bBF0enQCtHhICQB02AI4bHgGvHq8BuB5NATkcRgAtHLoAjByUAJAbsgMUHyMD8RvjAbkbxQBaHOYCrx3kABgflQNKHg8ErB52AlkcfwKPHCoAaSbmARUkSwI9J7ECOyeqADcnCgThJn4AaSZSAhQkjwN4JLwB6yWVANMmvwM3J38BNCfkARUleQB5JFADdSY0AGsmgAGvIzECNibeAHMluABqJsACayaiA3gkGASxI08D6ibQAjAmMgGwI5ACByUdALImCQN3JLcDriMWBN4m4ACwI/ACBiQeAbcjewGsI9QBEiQHBBYktQKNJF8BIyR9AdMmXwMPJdQAOic4AIsmEQFjJjcDFyQfAzgnFQEKJHQAXSQVATMnSQLWJigAuyT/AKwlXAB5JBsC0iYbBH8mmgDNJhICYCU2AK8jHQHPJq8B2CZNAVkkRgBNJLoArSSUALAjsgM0JyMDESTjAdojxAB6JOYC0yXlADcnlQNqJg8EzCZ3AnkkfwKvJCoA2C7rAYMsRgKmL7UCqC+sAKMvCgRRL4EA2C5XAoEsjgPmLKsBUC6NAEAvxAOiL4EBoC/kAZctggDkLE8D3y4zANguhAEfLCwCqC7YAOMtwgDZLsQC2i6iA+QsGAQfLE0DSi/FAqAuMgEfLIsCUy0kAC0vEAPjLLcDHSwVBEov4QAgLOsCcix1ARcsZgEeLMsBgCwHBIQssgIXLTsBwixOAUEvZgNrLd8ApS84APkuEgHVLjYDhCwfA6QvGQGULFcA/iznAKEvSwI/LyoALi2IAAcuVADlLBICPy8eBO0ulgA7LxACtS0nAC4sBwE7L68BRS9OAfEsMgCRLP4AxiyfAB8ssgOfLyMDhCzeAVUsqADmLOQCSS7nAKQvlQPZLg8EOy9vAuUseAI=",2:"sQ2mBTYNpgU2DSsFsQ0rBWQPpgXpDqYF6Q4rBWQPKwVVFKQF3hOkBd4TLQVVFC0FCBakBZEVpAWRFS0FCBYtBbYcpgU7HKYFOxwrBbYcKwVpHqYF7h2mBe4dKwVpHisF1iSmBVskpgVbJCsF1iQrBYkmpgUOJqYFDiYrBYkmKwVBLaQFyiykBcosLQVBLS0F9C6kBX0upAV9Li0F9C4tBbkotQWeKrQFnipNBS0qKAW4KEwFKikvBbQpPQWiKeYEuwU0BHwGQAD7BDgAzAVuBXUESAHQBVYBLwKRA7sFlgPWBdkBiwMOBMUBLAMcBqcCHgNcBM8CcQXBASECkQKLAfMDTwKqA7oCgwaCA4sFPAB8AwwC4ACsAcADbwQFAu0EcgMtAx4E0QFEAYoCbgY/Ar0B+wMgAUMBcQZtBdAFzwDfAZwCFwWsACEGDgUgBj4DhgGLA6wEvgFuBEEAWwIHBFYCAgJzAbgBBQZJALkF9gIBApMBawa7ASYCDQM1BMcAOAPAA4YCgAQeA40BFQEfAgEE2QMIA+YEhwL/BLkF0QSfA5EBmgC0ALEDiAPlBDIBjgPnBOcBcgRpBjwBgwbeAloAPABKBMICagbBAKcEuQDoAgIC0ABCAD4BvwCKATEBgwYnBCEG3QOFBssEfgRAArMAJgEcBD0DOQJuBQoESgEiBnsEXQNoBVgBAQPEBVcCOQFGAIUhhQPwIm8FPiKVAe0iZASIIhUDBSMwAjoiVgCjIkwBuh/tALwfTAKeInwC0R/3AhEhuwOQIpIDfiCTATkixwL+It8DPSL7AOIgSgNWIGkDgCA3As4fQwAiIJECGyBBAaIi5AFXInQFpCLyBAYjlwEZIOwBCyPnBM4fgwOiIjQAPSItAgAjxgIeIKYAByP6ADki+gTVHwcE6yEFBGkg+wNSInwEhiDdAnIhCwQSIngDcCBDAHIiBQS9H5sBoiK3AAEjUQMJI1YAgiDrAAUVxQDjExUDTxNzAiQU8QCcFucC+BRHAHET+QMYEbECbxNrA4gUtACnFsQAWREjAr0QaQKdFnQD6RFhAwUWdAHkEx0ClREMA5wWXgKgE4gAWRENBCIW1gBwEoUDWBGxAcEQjQPsEwwEHxEzA/IShgM9E/oBgRINBE8T5wCdE7QByBAJBLMTIgGcFkAABxb5AZ0WAASyEP0CyhDvAcEQPQB5EUQB4ROcAmYVlwA5E2sBWxGaA6gVBgEGFn4CBhRMAL0QcwGcFtQBmxZLAQ0RlQARESIBdhHBAAcWiQPrE5IDfBQuAH0RkAKuENoAEhLVAwsWSQAFFIQB+hIMBAcWCAQHFgUDRhPwAmMROQDVCBYCfwu/AvMIZ/8HCr4Aewuw/7EITwFnCFH/XwtnA5gKxwCFCw//VwlyA2gKuANoCQcEJQuQAIcLRwDWC3L/JAn0AtcIjwLoCyYB5gtjAvwJEgR5C2wBIAvBARQKh/47C/oDPQhLAuMLAQMlC/3/RgjAAasIugAqC1wCiAsNAtsJlwOGCc0AJgkYAd0LigM9Cl0ATwkd/3gL5ADLCmYDDAvwAkwILgEXCbD+HgltAEwI2AKzCPL+GAto/9ELCASrCUoA6Au/AZ8Kl/7oC/z/+QorAecLkwCOCZH+RAr1/r4KF//iCM0DcghqAyALw/77CKQBxgn2/ssILwPCDxQCYw+AAG4MUwK5D6wCxg/dABQQVQGJDOgCPw27AcIOCgRcD8EBAw9pA1IP/QKUDC8Bpw+AA2MOJgDvDGsBug3AAPoPEwPeDJ4CTA1tANcMBgLoDMUAQw/cA18PYQJcDR8Bqg9yATAOFAQpEHsC6w47AHQMvAFEDesCOQ1TAtINNgDTDrgAJQ27A4MOngODDVoDnw35AyoQ4QH6DZcD1gxUA0MOmwA7DxwBHhqVAnYX1wAEGJQDHxp8AXIa8gKEGjMB6BodAocaywFjF+8CUBgjAy4aQAANGJcBfRduAhwa4QDTFw0DDRoBBHEXfgN2F0gADRgXAgwYHAGGGREEhxpgAucagAF3F+oB/xj2A3cXBATTGkAAIBoNAjoZjwPkGrkCCximAOga3wCvGIcDPBp3AwwYCwSJGsUDFRiZArUZhwP6GRgDDRg1AHcXYgGAGqAAyRpJA1goHQIJK7wCfShn/4spvgAFK7D/NyhbAfAnUv/lKmQDHSrDABArEP+NKBID8Sm7A+4oBgSvKosAEStGAGArc//lKHADbiiWAm4rJAFrK1kCgSkSBP4qaAGnKrwBnimH/sUq+QPHJ1gCaiv6Aq8q+f/MJ8sBLyjCALcqVwIQK/8BaCmYAwopzwCrKB0BYyuGA78pWwDaKBz//SrkAFEqZQOVKu0C0yc3AZ4osf6eKHEA3ifhAjso9P6gKmf/WSsHBCwpSwBvK7cBKiqW/nAr/v9+KiYBbSuVABcpkf7OKfX+RioW/2soyQMNKGMDqirE/oUorAFRKfb+kRtmAgAfRgD4Hm4ClRtEAVsc+gICHG4BVxzJAfUbFQJjHpsCnhuPA3sdXgAIH9QAYx4jAoccuABjHqYBFx8DBBcf7QINHG0ACh9tAdUb1wCzHvwD9husAnAcKwGgHi4BSh4HBKkbCAR1Hq8AlRvPAY8b+wJYHGEChBw2AL4dwwBIHJIDsx4MAz4cCwQCH3wD+h7uAWUeiwP2GzkDAR03ACAeIQETHcEARx4UA24eOQCxI2YCICdGABknawK1I0QBeyT6AiIkbgF3JMkBFiQVAoMmlwK+I48DnCVeACgn1ACDJiECpiS3AIMmpgE3JwMENifqAi0kbQArJ2wB9SPXANMm/AMWJKwCkCQsAcEmLwFqJgcEySMIBJYmrwC1I9ABryP7AngkYQKkJDYA3yXEAGgkkgPSJgoDXiQLBCInewMaJ+oBhSaJAxYkOQMhJTcAQCYhATMlwQBnJhEDjiY5AB8sYwKHL0AAiS9XAiQsQQHmLPUCkixmAeIsxQGCLBMC9i6BAi8skAMDLlkAli/FAPIuAgIOLbYA8i5+AaAvBwSML9sCmixrAIgvUAFjLNUAQS/sA4IsqwICLSoBFy/aAN4uDgQ3LAkE9S5MACYsygEeLPwC4yxdAhAtNgBCLr0A1SyPA0AvSAPLLAkEny94A4gv1QHfLosDhCw4A4otNwClLgwBmy3BAOYu+gI=",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AMB+iEA/AMBjiIA/AMBIiMA/AMBtiMA/AMBSiQA/AMB3iQA/AMBciUA/AMBBiYA/AMBmiYA/AMBLicA/AMBwicA/AMBVigA/AMB6igA/AMBfikA/AMBEioA/AMBpioA/AMBOisA/AMBzisA/AMBYiwA/AMB9iwA/AMBii0A/AMBHi4A/AMBsi4A/AMBRi8A/AMB2i8A/AEBbjAA/O0AAjEA/MkAljEA/JsAKjIA/GoAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/EwCRCKB/EwC2CKB/EwCbCOB/EwCACSB/EwClCSB/EwCKCWB/EwCvCWB/EwCUCaB/EwC5CaB/EwCeCeB/EwCDCiB/EwCoCiB/EwCNCmB/EwCyCmB/EwCXCqB/EwC8CqB/EwChCuB/EwCGCyB/EwCrCyB/EwCQC2B/EwC1C2B/EwCaC6B/EwC/C6B/EwCkC+B/EwCJDCB/DcCuDCB/PUBTDGB/JYB4DGB/CkBdDKB/LoACDOB/FoA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/dED+iEB/dEDjiIB/dEDIiMB/dEDtiMB/dEDSiQB/dED3iQB/dEDciUB/dEDBiYB/dEDmiYB/dEDLicB/dEDwicB/dEDVigB/dED6igB/dEDfikB/dEDEioB/dEDpioB/dEDOisB/dEDzisB/dEDYiwB/dED9iwB/dEDii0B/dEDHi4B/dEDsi4B/dEDRi8B/dED2i8B/coDbjAB/X8DAjEB/fcCljEB/UoCKjIB/ZABvjIB/eEAUjMB/VcAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VQFaAmB/esE/AmB/bYEkAqB/d0EJAuB/UkFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/VoFOB6B/VoFzB6B/VoFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/VoFRCKB/VoF2CKB/VoFbCOB/VoFACSB/VoFlCSB/VoFKCWB/VoFvCWB/VoFUCaB/VoF5CaB/VoFeCeB/VoFDCiB/VoFoCiB/SoFNCmB/cQEyCmB/bgEXCqB/QwF8CqB/VoFhCuB/VoFGCyB/VoFrCyB/VoFQC2B/VoF1C2B/VoFaC6B/VoF/C6B/VoFkC+B/VoFJDCB/SgFuDCB/ZAETDGB/bMD4DGB/bMCdDKB/bIBCDOB/dMA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/pcGiggB/lIEHgkB/pgCsgkB/iACRgoB/hwC2goB/nYCbgsB/twDAgwB/jgGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/qwGWh0B/qwG7h0B/qwGgh4B/qwGFh8B/qwGqh8B/qwGPiAB/qwG0iAB/qwGZiEB/qwG+iEB/qwGjiIB/qwGIiMB/qwGtiMB/qwGSiQB/qwG3iQB/qwGciUB/qwGBiYB/qwGmiYB/qwGLicB/qwGwicB/r8FVigB/lcD6igB/kcCfikB/hgCEioB/jACpioB/usCOisB/uwEzisB/qwGYiwB/qwG9iwB/qwGii0B/qwGHi4B/qwGsi4B/qwGRi8B/qwG2i8B/qAGbjAB/h0GAjEB/i8FljEB/gAEKjIB/rsCvjIB/ooBUjMB/pgAlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/qIGQAiB/rUCuAuB/lICTAyB/oUF4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/pAHpB2B/pAHOB6B/pAHzB6B/pAHYB+B/pAH9B+B/pAHiCCB/pAHHCGB/pAHsCGB/pAHRCKB/pAH2CKB/pAHbCOB/pAHACSB/pAHlCSB/pAHKCWB/pAHvCWB/pAHUCaB/pAH5CaB/pAHeCeB/rEEhCuB/kIDGCyB/jYHrCyB/pAHQC2B/pAH1C2B/pAHaC6B/pAH/C6B/pAHkC+B/pAHJDCB/koHuDCB/nMGTDGB/joF4DGB/tEDdDKB/mYCCDOB/ioBnDOB/k0A3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/+oG9gcB/2UClgwB/2oFKg0B/9AHvg0B/7cHUg4B/40H5g4B/7wHeg8B/9AHDhAB/9AHohAB/84HNhEB/84HyhEB/88HXhIB/9AH8hIB/9AHhhMB/9AHGhQB/7wHrhQB/7UHQhUB/9AH1hUB/84HahYB/84H/hYB/84HkhcB/84HJhgB/84HuhgB/9AHThkB/9AH4hkB/84HdhoB/84HChsB/84HnhsB/9AHMhwB/9AHxhwB/60HWh0B/80H7h0B/9AHgh4B/84HFh8B/84Hqh8B/84HPiAB/84H0iAB/88HZiEB/9AH+iEB/84HjiIB/84HIiMB/84HtiMB/9AHSiQB/9AH3iQB/60HciUB/8sHBiYB/9AHmiYB/84HLicB/4MEzisB/8ICYiwB/38H9iwB/8IHii0B/7IHHi4B/9AHsi4B/84HRi8B/84H2i8B/78HbjAB/ygHAjEB/xIGljEB/68EKjIB/zIDvjIB/80BUjMB/7IAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC//4C/AmC/40C4AyC/00GdA2C//4DCA6C/xEDnA6C/xYDMA+C/x0ExA+C/3sGWBCC/+ED7BCC/64DgBGC/64DFBKC/zUFqBKC/9AHPBOC/4QG0BOC/wIEZBSC/zYD+BSC/78DjBWC/ykEIBaC/64DtBaC/64DSBeC/64D3BeC/64DcBiC/8IDBBmC/wgHmBmC/6gELBqC/64DwBqC/64DVBuC/zAE6BuC/wUFfByC/2IDEB2C/08DpB2C/7wEOB6C/64DzB6C/64DYB+C/8kD9B+C/64DiCCC/64DHCGC/x8FsCGC/9gERCKC/64D2CKC/64DbCOC/xAEACSC/ycFlCSC/24DKCWC/0oDvCWC/5wEUCaC/64D5CaC/64DNCmC/1sCyCmC/34CGCyC/5IDrCyC/zEEQC2C/zcD1C2C/50DaC6C/3UE/C6C/64DkC+C/64DJDCC/3MEuDCC/6oGTDGC/2cF4DGC//EDdDKC/3oCCDOC/zMBnDOC/1AAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCAO0DiggCAMEClgwCAH4DDhACACYDXhICAMwF8hICAIAEuhgCAMQCThkCAOAEnhsCAKcCZiECADYFtiMCAMcCBiYCAFgCwicCAKoCVigCAFgCEioCAFgCbjACAGYEAjECABIGljECAK8EKjICADIDvjICAM0BUjMCALIAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCAH0FFBKCAPkCqBKCADEEBBmCAHgFmBmCAH0CHCGCAOICsCGCAKECJDCCAGACuDCCAFsGTDGCAGcF4DGCAPEDdDKCAHoCCDOCADMBnDOCAFAA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUFXhICAYwFuhgCAcQCThkCAeAEZiECATYFbjACAWYEAjECARIGljECAa8EKjICATIDvjICAc0BUjMCAbIAlP+CAYgAKACCAdQAGAeCAcICrAeCAX8C/AmCAT0EkAqCAVkCCA6CAbkDnA6CAWkDFBKCAfkCqBKCAZEC+BSCAUgEBBmCAXgFmBmCAX0CEB2CAWwDpB2CAb4CHCGCAeICsCGCAaECKCWCATADvCWCAesCNCmCAa0CyCmCAdID1C2CAVQEJDCCAWACuDCCAVsGTDGCAWcF4DGCAfEDdDKCAXoCCDOCATMBnDOCAVAA3v8CAikBcgACAgYBYgcCAmMEsgkCAgQERgoCAn4Fvg0CAogCUg4CAk4H5g4CAmYCXhICAhMFrhQCAsoDQhUCAnMDuhgCAsQCThkCAuAExhwCAlgCWh0CAjcGZiECAjYFciUCAoMGfikCAqwGEioCAvsCii0CAjwDHi4CAgoEbjACAmYEAjECAhIGljECAq8EKjICAjIDvjICAs0BUjMCArIAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDAmUC/AmDAocGkAqDAp0CCA6DAosEnA6DAiQEFBKDAusCqBKDApEC+BSDAmUGBBmDAmwFmBmDAn0CEB2DAvkDpB2DAkoDHCGDAtACsCGDAqECKCWDAqwDvCWDApADNCmDAm0DyCmDAmEF1C2DAiUGaC6DAlgCJDCDAmACuDCDAlsGTDGDAmcF4DGDAvEDdDKDAnoCCDODAjMBnDODAlAA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA1AFsgkDA1gCRgoDA30CUg4DA80CXhIDA1gCrhQDA8oDQhUDA3MDThkDA3ECxhwDA1gCWh0DAzcGZiEDA1gCciUDA4MGfikDA6UCii0DAzwDHi4DAwoEbjADA2YEAjEDAxIGljEDA68EKjIDAzIDvjIDA80BUjMDA7IAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDAxAE+BSDA2UGEB2DA/kDpB2DA0oDKCWDA6wDvCWDA5AD1C2DAyUGaC6DA1gCJDCDA2ACuDCDA1sGTDGDA2cF4DGDA/EDdDKDA3oCCDODAzMBnDODA1AA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBHUF9gcDBCAElgwDBI4CDhADBLQCrhQDBMoDQhUDBHMDChsDBH0CxhwDBFgCWh0DBDcGciUDBIMGwicDBI8Cii0DBDwDHi4DBAoEbjADBGYEAjEDBBIGljEDBK8EKjIDBDIDvjIDBM0BUjMDBLIAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBLkHQAiDBKIF1AiDBMUCkAqDBPkCJAuDBFgCuAuDBFgCTAyDBHAC4AyDBK8DdA2DBHsCMA+DBIYCxA+DBOkDWBCDBGMC7BCDBFgCgBGDBFgCFBKDBIUCPBODBFgC0BODBFgCZBSDBIMC+BSDBFEFjBWDBHECIBaDBFgCtBaDBFgCSBeDBFgC3BeDBFgCcBiDBFsCBBmDBGMCLBqDBFsCwBqDBNwDVBuDBFgC6BuDBFgCfByDBFgCEB2DBMYDpB2DBHUDOB6DBFgCzB6DBFgCYB+DBFsC9B+DBFgCiCCDBFgCHCGDBI0CACSDBFgClCSDBFgCKCWDBJwDvCWDBJ0DUCaDBFgC5CaDBFgCeCeDBFkCDCiDBA0EoCiDBGICXCqDBF8C8CqDBFgChCuDBFgCGCyDBFgCrCyDBFgCQC2DBGYC1C2DBBkFaC6DBJcC/C6DBFgCkC+DBFgCJDCDBM4CuDCDBIAGTDGDBGcF4DGDBPEDdDKDBHoCCDODBDMBnDODBFAA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBdAHiggDBbkHHgkDBWcGsgkDBcgFRgoDBXgG2goDBVkGbgsDBUYGAgwDBUYGlgwDBbYCUg4DBY0CDhADBf0CohADBUYGNhEDBUYGyhEDBXEGXhIDBQEG8hIDBTcF/hYDBY4FkhcDBUYGJhgDBUYGuhgDBSQHThkDBfUF4hkDBeIFdhoDBQ0HChsDBeMGnhsDBaoCWh0DBYICFh8DBREDqh8DBUYGPiADBUYG0iADBWoGZiEDBTYFtiMDBdQCciUDBaICLicDBdwCwicDBVUGVigDBVwCOisDBUkDzisDBdAF2i8DBecEbjADBRcHAjEDBRIGljEDBa8EKjIDBTIDvjIDBc0BUjMDBbIAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBdAHuAuEBdAHTAyEBXoEWBCEBQEF7BCEBdAHgBGEBdAHFBKEBdAHqBKEBU8HPBOEBWcC+BSEBVkCtBaEBYMCSBeEBYIH3BeEBdAHcBiEBdAHBBmEBdAHmBmEBdAHLBqEBdAHwBqEBdAHVBuEBVwEYB+EBR4F9B+EBdAHiCCEBdAHHCGEBaQHsCGEBaECeCeEBcQEDCiEBWcChCuEBdkDGCyEBaECkC+EBVsCJDCEBd4GuDCEBaoGTDGEBWcF4DGEBfEDdDKEBXoCCDOEBTMBnDOEBVAA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBrsHAgwEBrQHlgwEBngDUg4EBjoDDhAEBtEDohAEBrsHNhEEBrsHyhEEBrsHXhIEBrsH8hIEBgUGhhMEBlQCrhQEBlMCQhUEBlICahYEBlwC/hYEBkwGkhcEBrsHJhgEBrsHuhgEBrsHThkEBrsH4hkEBrsHdhoEBrsHChsEBq8HnhsEBmUDWh0EBicDFh8EBukDqh8EBrsHPiAEBrsH0iAEBrsHZiEEBv8F+iEEBocCjiIEBn8CIiMEBn8CtiMEBqEDciUEBlsDLicEBqkDwicEBjIEfikEBtcCzisEBm4GYiwEBmoCHi4EBloCRi8EBlIC2i8EBrsFbjAEBhUHAjEEBgIGljEEBqMEKjIEBioDvjIEBskBUjMEBrAAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBhcHTAyEBhcH4AyEBg4FdA2EBscDCA6EBhQFnA6EBucEMA+EBscDxA+EBjsFWBCEBhcH7BCEBhcHgBGEBhcHFBKEBhcHqBKEBhcHPBOEBmkG0BOEBhkEZBSEBg4E+BSEBkAGjBWEBgEEIBaEBigEtBaEBocGSBeEBhcH3BeEBhcHcBiEBhcHBBmEBhcHmBmEBhcHLBqEBhcHwBqEBhcHVBuEBhcH6BuEBgEFfByEBscDEB2EBiEFpB2EBtoEOB6EBscDzB6EBkkFYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBtEGRCKEBmIG2CKEBmIGbCOEBosGACSEBigFlCSEBscDKCWEBv8EvCWEBv0EUCaEBscD5CaEBiUFeCeEBhcHDCiEBvQEoCiEBnkENCmEBokEyCmEBs0FXCqEBnkE8CqEBnkEhCuEBvYFGCyEBqYGrCyEBkAEQC2EBu4D1C2EBhsGaC6EBiME/C6EBgQEkC+EBkYGJDCEBtUGuDCEBgwGTDGEBucE4DGEBpMDdDKEBj8CCDOEBhcBnDOEBkgA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB/cF+iEEB/cFjiIEB/cFIiMEB/cFtiMEB/cFSiQEB/cF3iQEB/cFciUEB/cFBiYEB/cFmiYEB/cFLicEB/cFwicEB/cFVigEB/cF6igEB/cFfikEB/cFEioEB/cFpioEB/cFOisEB/cFzisEB/cFYiwEB/cF9iwEB/cFii0EB/cFHi4EB/cFsi4EB/cFRi8EB/cF2i8EB+wFbjAEB3cFAjEEB6IEljEEB5MDKjIEB3ECvjIEB2ABUjMEB4gAlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB48ERCKEB48E2CKEB48EbCOEB48EACSEB48ElCSEB48EKCWEB48EvCWEB48EUCaEB48E5CaEB48EeCeEB48EDCiEB48EoCiEB48ENCmEB48EyCmEB48EXCqEB48E8CqEB48EhCuEB48EGCyEB48ErCyEB48EQC2EB48E1C2EB48EaC6EB48E/C6EB48EkC+EB48EJDCEB2QEuDCEB+MDTDGEBycD4DGEB0wCdDKEB3IBCDOEB7MA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECBAD+iEECBADjiIECBADIiMECBADtiMECBADSiQECBAD3iQECBADciUECBADBiYECBADmiYECBADLicECBADwicECBADVigECBAD6igECBADfikECBADEioECBADpioECBADOisECBADzisECBADYiwECBAD9iwECBADii0ECBADHi4ECBADsi4ECBADRi8ECBAD2i8ECAsDbjAECM8CAjEECGECljEECNYBKjIECEEBvjIECLUAUjMECEYAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCK8BRCKFCK8B2CKFCK8BbCOFCK8BACSFCK8BlCSFCK8BKCWFCK8BvCWFCK8BUCaFCK8B5CaFCK8BeCeFCK8BDCiFCK8BoCiFCK8BNCmFCK8ByCmFCK8BXCqFCK8B8CqFCK8BhCuFCK8BGCyFCK8BrCyFCK8BQC2FCK8B1C2FCK8BaC6FCK8B/C6FCK8BkC+FCK8BJDCFCJ8BuDCFCG8BTDGFCCoB4DGFCNkAdDKFCIgACDOFCEIAcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZwA+iEFCZwAjiIFCZwAIiMFCZwAtiMFCZwASiQFCZwA3iQFCZwAciUFCZwABiYFCZwAmiYFCZwALicFCZwAwicFCZwAVigFCZwA6igFCZwAfikFCZwAEioFCZwApioFCZwAOisFCZwAzisFCZwAYiwFCZwA9iwFCZwAii0FCZwAHi4FCZwAsi4FCZwARi8FCZwA2i8FCZsAbjAFCY8AAjEFCXkAljEFCV0AKjIFCUAA"},ai_vis:{1:"nAxoBQANogWcDNwFOAyiBTgMLwWcDPUEAA0vBcIRaAUkEqEFwhHZBWARoQVgETAFwhH3BCQSMAVxF2gF0xehBXEX2QUPF6EFDxcwBXEX9wTTFzAFUhpoBbYaogVSGtwF7hmiBe4ZLwVSGvUEthovBbEB0QGyADgBkQRoAUMBpwEgAngFLgJ2BLoDdQOYBPYACQQVAfUBvAMiBYQAggbaAQkEvAO3BUQATgECA3IEKgCpAQwEJAFKAZgBsAK4BT8C5ANEAoMGlgRcAsADSQRzAF4BZAKdA4gCIgaXAG0DywGaA84DHgbLBOkEOwHlAIwANwPPBGQCFALdBDAAuAW4A2wBWQMGAUgCfQMnBM4DbgQxA3kBggYrBJMDHgL0AXwBDANTBEgFKwDQAJIBBQHrAIYGzwAiBgsB7gDrAbkFxgDHAngBIALPASgBrAIdBogFAwXeACgEYQOIBl0COQQMAmECzgS4BSgElwN8AcwEnwGvBJEAhQZVAYIGvwMTAhkEGgYPAwgCGwVvAi0FVQGZAPUDuwL/ASkCjARPAvcDdQFNBD0BxgFpBNgDGQMcBvEDigGyA8EALgDdA9UBgwbZAhIG5AHqAcQEOgTIAJIBYQF6AhoEdQN4BbYFdQWRAsUBRwOVA7oBBgMwATUA/gGfAsoCcgUcBl8EogTyAdkCrAS3BQQFHQYxBTEEbwJrBLICZQM7AxsGgQOTAnIEsgFHAj4CYgMdBqECugVBAcgCBgVcAnkBJAMrBXYB/QAeBi4AyQIUAtcBYQOtA8gEggZOA4ID4QIoA/IDUQArALYFwQJmA4EELgMVAuoDFAQoBj4CjAMcBbQFvAFEBAgDHwICA7gFlgR0AIQAkwDeAIMGBAWEBnUFdgKHBYYGRQD/AsYBHgOGBUsErwFaAQUCIAZ+AbcFQAPOEhUEuhVNAA0VcAAiE38CBBUXAI0W3QEjFjUDrBQwABwTEQPDFRgCPhbPAE8UeAOUEzAFzRLKApwTlAFvFZUA5RM3A60UmwP1FR4BbxWtA5ETYgJiFLsAphQPBM4S5AHOEi0FbBU6A8oSUwK+FXgCgRM5A50V0gJoEzMBZxYmARYWfgE0FpADLBN7Aw4VKQTIEkIDoBVcAdwV4QO6FKYALhMXAs4VGgOVExIElRN2BLMT0wJxFQcBEBSSAAAUlAO6FbkByRL+AGIVKgBzFhQDExM5AckSdwGUE4QFoBPaAEsU4QMyE+QDyBM7ATETpwHNEoUFMBN5BTITSwTOEnYEBBTsAAgWgQAXFsMClBOmA8wSLwDNEq8DJxZUAsUVyABbFFMAgRaBASwTPwAwE8QAhxOCAHcVEQQJFdIDMhOvBJAT9gHREpQAgxanApUT1QQcFc8AzhLTBDETEgVYE8kCjRY/Ao8TKgAnFuYByRV9AxQVdQN6GDQA3xh2AEQZNAB7GJ0A3hjWAEQZnQB7GAgB3hg9AUMZBAF7GHQB2ximAUMZZAF9GN0B4hgTAj8ZvwF8GEgC2hiBAj8ZaAJ7GLQC3RjrAkEZwQJ7GB8D3RhUA0MZHwN7GIsD2xi9A0EZfgN8GPQD4hgpBEAZ1gN9GF0E3BiXBEAZewR8GMYE3hgDBUEZ0gR9GCsF4Bh0BUEZLQV9GIUFQxmFBd8YIwBJGSkESRkTAlYemAK2GlQBbRz2AtEbfQCTHs4BURqHALIaVwPsHTf/8RkUBHYaMAAfHLYANiA2AbcaIwLsHBgA1B8mArIfxQApIE0DYR/z/8AeRgDvGeQCGR5eA68eCv+wHWgDVR54AfYemgCoG6oEPx2JAzMe3wFLHTkA+iBkA1AeHf/xGSYCphs/AVYaXALxHv4AbhxUAfQevP62HmYBuB/PAREeQwLDGjEAhRwkABIfWQFdIIsBzxyVA50e6wK3HnX/9hszAtceIQJTGpYBzx8IAAkgqwFbGhIEbhxfA9McFARRGt8AkSBcA1EaOQFrHK4E8B2mAkof8f4nH0EAqxtbA0oalQNTIJICDSDpAnUg5QHjHGsAIxxCAKQb7wJvHLkBdRyRAt8d6v6cHrEApxuBAh0ceAK3GroB7hloAXkc9QDmHuD/3xk1AI0fWwBpHxAB8BmCAiYaMgDPHQgD7hmeALoehgKxILwDpxs/BIEfR/81Ha0AgB5PA48dyQPPHRoEphumAacbEgVYHR8EDB84/9sgBgMYINIABRzOAqEbDwL0Hr0BoRrBA/odvgO2GvIAVhr4AbUakwBjHrQDWhuYA20cFQXvGbMDARuhAz8hGwQsHqD+rhvaALUa8wJTGsAC8B+GAg4cDARGILEDfx4TAUEbCwRrHCMCGh3cA3Ic0gMyH5b/Th+wAGggEwTVIBkECxwwA+0ZBAE3HvsCCxzcAY4eov6jH3EBDRycAw0cFwF1HjQCChyDBNkfKgG3GowCeRyIABshwAP0H24AQB4VBC8gJQKqH6T/rhvTA9UaFwSYIEUCuiCmAr4dnv5tHEMEURonAwocewEJHAMF0BzDAHMg+ALuGUoD7xnJAboQrwCcDw8EKRCoAD0PsAMNDisCFxARAXQOAAJ0D5IAkw9fAlgObQI7Dx4EmRCWAwAQ/wOyDpcCEhA5AN0NFgHFDqADzw9zAOYQdwHDD6kBbxAZAgMOKAPGDZEDPg8gApsN0ALpDiQAYQ7iAscOOwILDuEDew0SAbcPmwN+DtkAchCoAXMOSgMFDrUCFRBuAcQQ2QHYDhMEdRDqAKQNvwBCDh4BxBA5AwEQRwMaENwBLQ5FAM8PygAgD3UCbhBsABwPiwBbEDkDsg8GAkUQwAPhEBABvA1tAkcPIgAVDsUA6Q7iAVsPywGODi0AZA6GAMYOmQBzDgAEQg6VA6UPIQAHEEMC4Q15AJgNNQOBEEkBAQ3lARoJUgOdDCgCOQm5AZ8MhwI8DCkAfAkYAqIMuAM9Ce8CsgrNAbAMGgQ0DH0AqAhuAw0L3gH3CGYBcAoRAgMNMQDFCgEBXgrqAIcJ6ADCDNcAOQyCAjgMTwOQDI8AWgmDAkgLsAOjCsgCxQgRA54MTwMlC0UD9whtApwKkgAyCzgCAQ20AvIKAgQCDY8DjgpaARkJGgLRCNQBmwmuAYYMdQGoCEMCvgouA5ELWQOeDOgCDw0JAQENSwIzDNgAoAzKAQML0wI5DK8D9AsVBFsIKQPHDDsB9AkuAFMMEwTtCnEBuglGAaMMMQA2CJ4DCQgQBJUIyAMuCkYBWQlRAe4IvgJMCq0Bbwv3AkALGAS0C7cDLwxHAR8J+ACCCm4CAQ0fA0gJjQBMC5UCOAzrAjgMGAICDZQAbAoxADYMsgF4CS4A8QnpACkKigDdCpcDAAm1A90IFgQCDYEBuAmIANsKVAIHDQYEeAwJAWwIGASXCxUEhQi1AloRNAC/EXsAJBI0AFsRnQC/EdgAJBKdAFsRCAG/ET0BIxIIAVwRdAG/EagBIhJ0AVwR3QG+ERQCIhLdAVsRSAK/EX8CIxJIAlwRtAK/EeoCIhK0AlwRGgO/EVEDIhIbA1wRegO+EbQDIhJ6A1wR0gO+ERYEIRLPA78RJgAiEh8EWxEhBAkXNABuF3sA0xc0AAoXnQBuF9gA0xedAAoXCAFuFz0B0hcIAQsXdAFuF6gB0Rd0AQsX3QFtFxQC0RfdAQoXSAJuF38C0hdIAgsXtAJuF+oC0Re0AgsXGgNuF1ED0RcbAwsXegNtF7QD0Rd6AwsX0gNtFxYE0BfPA24XJgDRFx8EChchBA==",2:"5AywBVQMsAVUDCAF5AwgBQgSrwV7Ea8FexEiBQgSIgW3F68FKhevBSoXIgW3FyIFmhqwBQoasAUKGiAFmhogBbsFNAR8BkAA+wQ4AMwFbgV1BEgB0AVWAS8CkQO7BZYD1gXZAYsDDgTFASwDHAanAh4DXATPAnEFwQEhApECiwHzA08CqgO6AoMGggOLBTwAfAMMAuAArAHAA28EBQLtBHIDLQMeBNEBRAGKAm4GPwK9AfsDIAFDAXEGbQXQBc8A3wGcAhcFrAAhBg4FIAY+A4YBiwOsBL4BbgRBAFsCBwRWAgICcwG4AQUGSQC5BfYCAQKTAWsGuwEmAg0DNQTHADgDwAOGAoAEHgONARUBHwIBBNkDCAPmBIcC/wS5BdEEnwORAZoAtACxA4gD5QQyAY4D5wTnAXIEaQY8AYMG3gJaADwASgTCAmoGwQCnBLkA6AICAtAAQgA+Ab8AigExAYMGJwQhBt0DhQbLBH4EQAKzACYBHAQ9AzkCbgUKBEoBIgZ7BF0DaAVYAQEDxAVXAjkBRgB8EwoFohOPAboUmAPAFQICexOaBKATswJMEywDhxYNAioUlQN+FD8AjRVLADsWBQHlEnoE0xJUAXkTrAMEFvIClhX4ALMVmgI9FYcDSxMhAZEVLgN/FqkCHhayAeUSQQB4EyQC2BJjAv0VkgDYEugBfBN4BZYV9AM1E6sBthVtAeYS9QQIFS4AfRZ3ATQTogJvE6QAKBSpAPwVnwN/FP8DfBMkBFkWOwPnEv0DDBUSBB8WVQLlEnAF0hL2AnoTNgDfEoEDsRSnANATBgHPEzgDMBW5AN0SxgCNGEIA3BiqAIEY4gAlGTIBlhhkASwZrwGVGOcBKhkvApUYbgIrGbEClRjyAisZLwOUGHEDJhmoA5MY8APmGF0Efxh7BO0Y7gSBGP4E7Bh0BSoZOQCBGHUFShlYBUcZuQBHGbIEPhkcBDsgNAPvIIgD3R7AAVkcigRiHLoDPBxHANYeeP/ZHWcDqBs2Ak0e2AFAGvICwiAEA7scLgBfG5gDMB/D/54a5QF9HiL/0x/UAQoaGQLPG48AZR84/6cbpAFlHz4AoR7GAEUatAC8G4sE+Rn5A28cBwXnGVwAyRspA2sctAEcIMUC9xmdAqUcsgDsGVQDrx/C/wkcYQETHCMExR0FBIobEgQpHNMAIh2pALAa4ACXGl8BCByIAokf1AD4H08CIyEIBKgbvgKxGv8C/RkOAfMd4wKtGxAB4B9aADwgcAGWIH4CBBsJBFsagwMHHPMBChz9BA8g5wD8HtX+Zh5dA3oeUQGaGm8CaiD3AWkdngOsHBYEIB5fAmEczwJyHC4B1hqPA4ogDAR9GggEFh+nAEcaMgBrHEAC5BycA9cdqv5YHEMDtR5JAqUbBwXkG6UDrR9UAbMaTAD3HR3/ix7SAgYfNQFsHqX+Ox02ANYeLgBaIKMDQh7wAzgdDgQIGpQBCw7CAnwQlACMEPQBNw4CAdEPjQMfEJIBDxAqAqMPywGGD00C7A2uA4MPKgCcDQEBPBAbAakOqQDMEIUBChD2A7QQRANYDkoAiw4MAuUNjwCLDxYEgw6ZAs0QAQEIDj0C+w4aBG8QrQMMEEcAGA/qAaoNNwP/DmcC6A4qANkPtQBwDn4DVQ+xA2cO/QMqEDgDog2nAtgOqwNDDiADQQ+PAFIMqALpDAIEXAqgAScIEgRiCCUD6QquAVAMUgDDCjQBrwkaAR0LIQL1CJMCjwqgAmQLKAM2CKADjQmPAY4IoAKcCJ8Dkwq5ANEKEQPrCoQC+giiAXUJQgBRDCEC9QmtAIUKGwK8Cw8EVgwPBFAMkAHOCBsCFwsQBDYJ/gLmDEIAZgkAAlkJdALxCTcA5QzLAMkIDQQLCY0DUgyfA00LsgPoDH4D5gzkAaoLkQPnDHACbQpEAOgM+QIiCSkBTwz1AMwIGgNSCbMAOQojAVALsAJSDCgD4gqMA+UMVwFsEUIAuxGoAGER4gAEEi8BdRFkAQoSqwF0EecBCRIqAnQRbgIJEqoCdBHyAgkSIwN0EXUDDBKTA1gR/wO6Ef8DCRI4ACYSuAAiEgoEGxdCAGoXqAAQF+IAsxcvASQXZAG5F6sBIxfnAbgXKgIjF24CuBeqAiMX8gK4FyMDIxd1A7sXkwMHF/8DaRf/A7gXOADVF7gA0RcKBA==",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AAB+iEA/OwAjiIA/McAIiMA/JgAtiMA/GcAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/DQCRCKB/PEB2CKB/JABbCOB/CIBACSB/LQAlCSB/FYA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/cgD+iEB/XkDjiIB/e4CIiMB/T8CtiMB/YUBSiQB/dgA3iQB/VEAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VoFaAmB/VoF/AmB/VoFkAqB/VoFJAuB/VoFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/UcFOB6B/SEFzB6B/UUFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/SIFRCKB/YUE2CKB/aUDbCOB/aQCACSB/aQBlCSB/cgA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/qwGiggB/qwGHgkB/qwGsgkB/qwGRgoB/qwG2goB/qwGbgsB/qwGAgwB/qwGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/mAGWh0B/oID7h0B/pACgh4B/o0CFh8B/nkDqh8B/sQFPiAB/qwG0iAB/qwGZiEB/pwG+iEB/hIGjiIB/h8FIiMB/u4DtiMB/qkCSiQB/noB3iQB/o0AlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/pAHQAiB/pAH1AiB/pAHaAmB/pAH/AmB/pAHkAqB/pAHJAuB/pAHuAuB/pAHTAyB/pAH4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/hcD9B+B/sYEiCCB/pAHHCGB/pAHsCGB/kEHRCKB/mMG2CKB/icFbCOB/rsDACSB/lIClCSB/hoBKCWB/kQA3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/9AH9gcB/9AHiggB/9AHHgkB/9AHsgkB/84HRgoB/84H2goB/9AHbgsB/9AHAgwB/84HlgwB/84HKg0B/84Hvg0B/9AHUg4B/88H5g4B/5kHeg8B/5gHDhAB/88HohAB/9AHNhEB/84HyhEB/84HXhIB/84H8hIB/84HhhMB/84HGhQB/9AHrhQB/7EHQhUB/6YH1hUB/9AHahYB/9AH/hYB/84HkhcB/84HJhgB/88HuhgB/84HThkB/84H4hkB/84HdhoB/84HChsB/88HnhsB/9AHMhwB/8sHxhwB/w4HWh0B/2ACPiAB/5QE0iAB/9AHZiEB/70H+iEB/xsHjiIB//8FIiMB/5kEtiMB/x0DSiQB/7sB3iQB/6UAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC/9AHQAiC/9AH1AiC/2gFaAmC/64D/AmC/64DkAqC/64DJAuC/yEGuAuC/4IETAyC/64D4AyC/64DdA2C/08ECA6C/78EnA6C/1IDMA+C//wCxA+C/1YDWBCC/84E7BCC/zoEgBGC/64DFBKC/64DqBKC/64DPBOC/64D0BOC/7QDZBSC/+0D+BSC/xgDjBWC/5gDIBaC/8QFtBaC/+ADSBeC/64D3BeC/64DcBiC/64DBBmC/64DmBmC/9YDLBqC/64DwBqC/64DVBuC/0oF6BuC/54EfByC/0QDEB2C/0EDiCCC/3wFHCGC/9AHsCGC/34HRCKC/5kG2CKC/1IFbCOC/9sDACSC/2UClCSC/yMBKCWC/0cAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCANAHiggCAKgFbgsCAJgEvg0CAF8CohACAGECahYCACIDnhsCAG8C7h0CAAgD0iACAI4GZiECAL0H+iECABsHjiICAP8FIiMCAJkEtiMCAB0DSiQCALsB3iQCAKUAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCALkHQAiCALcG1AiCAFgCJAuCAI8CuAuCAGgCVBuCAFgCOB6CAFgCiCCCAIwCHCGCAGMHsCGCAH4HRCKCAJkG2CKCAFIFbCOCANsDACSCAGUClCSCACMBKCWCAEcA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUF9gcCAX8HiggCAaICbgsCAUQD7h0CAaoC0iACAT8DZiECAbkH+iECARsHjiICAf8FIiMCAZkEtiMCAR0DSiQCAbsB3iQCAaUAlP+CAYgAKACCAdQAGAeCAcICrAeCAbkHQAiCAWcDuAuCAWgCdA2CAVkCCA6CAVgCnA6CAVkCZBSCAacD+BSCAT8DEB2CASQDpB2CAXIDHCGCAT4EsCGCAX4HRCKCAZkG2CKCAVIFbCOCAdsDACSCAWUClCSCASMBKCWCAUcA3v8CAikBcgACAgYBYgcCAnUF9gcCAnUEGhQCApACrhQCAj0HQhUCAmECWh0CAoEEZiECAlUF+iECAhsHjiICAv8FIiMCApkEtiMCAh0DSiQCArsB3iQCAqUAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDApsF/AmDApsC7BCDAlgCZBSDAqAE+BSDAgkEEB2DAiQDYB+DApsCsCGDAjUGRCKDApkG2CKDAlIFbCODAtsDACSDAmUClCSDAiMBKCWDAkcA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA3UF9gcDA1gCsgkDA2AC5g4DA2wCeg8DA88CrhQDA68CWh0DA1gCFh8DA2kCZiEDA3wC+iEDA6sGjiIDA/8FIiMDA5kEtiMDAx0DSiQDA7sB3iQDA6UAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDA5wC/AmDAwcFYB+DAwEFsCGDAwsDRCKDA5MG2CKDA1IFbCODA9sDACSDA2UClCSDAyMBKCWDA0cA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBFwDsgkDBF8ERgoDBJwDahYDBGICFh8DBG4Eqh8DBJID+iEDBMcDjiIDBP8FIiMDBJkEtiMDBB0DSiQDBLsB3iQDBKUAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBFwCQAiDBFgC1AiDBFgCaAmDBEcD/AmDBIIHkAqDBM0CJAuDBFgCuAuDBFgCTAyDBFgC4AyDBFgCdA2DBKkCCA6DBO8CnA6DBFgCxA+DBFgCWBCDBPgC7BCDBJQCgBGDBFgCFBKDBFgCZBSDBG0CjBWDBFkCIBaDBKsDtBaDBGECSBeDBFgC3BeDBFgCLBqDBFgCwBqDBFgCEB2DBFgCpB2DBFgCOB6DBFgCzB6DBEsDYB+DBHkH9B+DBMQCiCCDBFgCHCGDBFgCsCGDBGECRCKDBNwF2CKDBFIFbCODBNsDACSDBGUClCSDBCMBKCWDBEcA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBUYGiggDBUYGHgkDBVMGsgkDBc8HRgoDBbMH2goDBUcGbgsDBcgEvg0DBWQEUg4DBbMG5g4DBdoFeg8DBdgFDhADBbIGohADBTMEGhQDBXoCrhQDBQAGQhUDBdsF1hUDBf8GahYDBVYDWh0DBQcG7h0DBUYGgh4DBVQGFh8DBc8Hqh8DBa8HPiADBUYG0iADBUYGZiEDBTcG+iEDBckGjiIDBf8FIiMDBZkEtiMDBR0DSiQDBbsB3iQDBaUAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBQIHuAuEBVgCCA6EBa8GnA6EBdAHMA+EBdAHxA+EBdAHWBCEBYIGZBSEBdUE+BSEBdAHjBWEBdAHIBaEBYYFVBuEBVoC6BuEBVgCfByEBVgCEB2EBaoDpB2EBdAHOB6EBdAHzB6EBdAHYB+EBdAH9B+EBdAHiCCEBdAHHCGEBdAHsCGEBX4HRCKEBZkG2CKEBVIFbCOEBdsDACSEBWUClCSEBSMBKCWEBUcA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBqYFAgwEBlICvg0EBkoFUg4EBrsH5g4EBrsHeg8EBrsHDhAEBrsHohAEBhsFXhIEBlIC8hIEBn8ChhMEBn8CGhQEBlcDrhQEBqYHQhUEBrsH1hUEBrsHahYEBjkEJhgEBnMCuhgEBn8CThkEBn8CChsEBnMCnhsEBh4GMhwEBh4GxhwEBkEGWh0EBrsH7h0EBrsHgh4EBrsHFh8EBrsHqh8EBrsHPiAEBrsH0iAEBrsHZiEEBqgH+iEEBgkHjiIEBu8FIiMEBo0EtiMEBhUDSiQEBrYB3iQEBqQAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBiwGTAyEBswD4AyEBrcDdA2EBv4FCA6EBhcHnA6EBhcHMA+EBhcHxA+EBhcHWBCEBhcH7BCEBuUFgBGEBqwDFBKEBtQDqBKEBkMGPBOEBmIG0BOEBmMGZBSEBhcH+BSEBhcHjBWEBhcHIBaEBhcHtBaEBmcFSBeEBokD3BeEBiEEcBiEBmIGBBmEBmIGmBmEBmEFLBqEBogDwBqEBiQEVBuEBrEG6BuEBhcHfByEBhcHEB2EBhcHpB2EBhcHOB6EBhcHzB6EBhcHYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBs0GRCKEBv0F2CKEBtQEbCOEBoADACSEBi0ClCSEBggBKCWEBkAA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB+gF+iEEB20FjiIEB5QEIiMEB4MDtiMEB2ACSiQEB1IB3iQEB34AlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB18ERCKEB9kD2CKEBxsDbCOEB0ACACSEB2YBlCSEB6oA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECAkD+iEECMoCjiIECFoCIiMECM4BtiMECDkBSiQECK4A3iQECEEAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCJ0BRCKFCGwB2CKFCCUBbCOFCNUAACSFCIQAlCSFCD8AcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZoA+iEFCY4AjiIFCXgAIiMFCVwAtiMFCT4A"}},Ru={1:2.42,2:3.12};var Iu=6,wo=2*Math.PI/Iu,ur=8,cl=.95,hl=.1,ll=.1,xv=`attribute vec4 aD; varying vec2 vU; varying vec4 vC; varying float vR;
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
void main(){ float age=uAge-(vQ.x-uX.x)*uX.y-h21(floor(vQ/3.1))*${hl.toFixed(2)}, a=smoothstep(-uPx*.55,uPx*.55,sdAt(vQ))*smoothstep(.07,.03,age); gl_FragColor=vec4(vec3(${Vn.toFixed(4)}),1.)*a*uOp; }`,yv="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Fu=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return new Int16Array(t.buffer)};function _v(i,e,t,n,s){let r=e.head.ink,a=Du[n],o=Fu(a[s]),c=Fu(a.sea),l=o.length/2,f=c.length/3,u=l+f,h=B=>({value:B}),p=new Float32Array(u*4),b=11,m=(B=1,O)=>{b=b*16807%2147483647;let q=b/2147483647;return O===void 0?q*B:B+(O-B)*q};for(let B=0;B<f;B++)p[B*4]=c[B*3]/20,p[B*4+1]=c[B*3+1]/20,p[B*4+2]=c[B*3+2]/2e3,p[B*4+3]=m();for(let B=0;B<l;B++){let O=(f+B)*4;p[O]=o[B*2]/20,p[O+1]=o[B*2+1]/20,p[O+2]=0,p[O+3]=m()}let x=new pn;x.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),x.setIndex([0,1,2,0,2,3]),x.setAttribute("aD",new zt(p,4)),x.instanceCount=u;let d={uPx:h(1),uOp:h(1),uAge:h(0),uX:h(new it(r[0],cl/(r[2]-r[0])))},A={...d,uT:h(0),uDot:h(Ru[s]),uScan:h(-1e4),uAmp:h(7.6),uBlack:h(1),uRing:h(Array.from({length:ur},()=>new ot(0,0,0,0))),uPtr:h({x:0,y:0,z:0})},R=e.sdf?It(bn(r[0]-4,r[1]-3,r[2]+4,r[3]+3),ei({...d,tSdf:h(e.sdf),uSdf:h(Ki(e))},bv,yv)):null,T=It(x,ei(A,Av,xv));T.renderOrder=1;let F=ll+cl+hl+1,C=[r[0]-34,-78,r[2]+70,138],g=()=>({t:0,rings:[],next:.5,scan:-1,last:0,px:0,py:0,on:0,rx:-1e3,ry:0,wait:0,once:!1,turn:0}),M=g(),L=(B,O,q)=>{M.rings.length>=ur&&M.rings.shift(),M.rings.push({x:B,y:O,r:0,w:q})};return{build:F,cool:1,lead:.3,mode:"deflate",tail:0,pivot:R?[R,T]:[T],flat:[],reset(){b=97,M=g(),A.uBlack.value=1,A.uScan.value=-1e4,A.uRing.value.forEach(B=>B.set(0,0,0,0)),A.uPtr.value.z=0},busy(){return!i.calm},settle(){A.uBlack.value=0,M.t0=-9,M.t=2.2,M.next=3.2},hello(){M.t0=M.at,M.next=2.4},reach(){return C},dirty(){return M.once?[]:null},update(B,O){let q=!!B.still,H=B.t,U=B.ptr;if(d.uPx.value=1/Math.max(.05,i.pr*B.s),d.uOp.value=B.exiting?1-B.ink:1,q){M.once=M.drawn,M.drawn=!0,d.uAge.value=1e3,A.uT.value=2.2,R&&(R.visible=!1);return}M.at=H,d.uAge.value=H-(M.t0===void 0?ll:M.t0),R&&(R.visible=H<ll+cl+.3),M.t+=O,A.uT.value=M.t;let Q=U.on&&!B.exiting,ne=1-Math.exp(-O*16);if(Q&&M.on<.02&&(M.px=U.x,M.py=U.y),M.px+=(U.x-M.px)*ne*(Q?1:0),M.py+=(U.y-M.py)*ne*(Q?1:0),M.on+=((Q?1:0)-M.on)*(1-Math.exp(-O*(Q?9:4.5))),Object.assign(A.uPtr.value,{x:M.px,y:M.py,z:M.on<.004?0:M.on}),M.wait-=O,Q&&M.wait<=0&&Math.hypot(U.x-M.rx,U.y-M.ry)>34&&(L(U.x,U.y,M.rx<-900?1:.72),M.rx=U.x,M.ry=U.y,M.wait=.16),Q||(M.rx=-1e3),H>F){let K=M.t%Iu,re=M.f;if(M.f=K,re<.5&&K>=.5&&(M.scan=0),re<3.1&&K>=3.1&&!Q){let ee=Math.floor(l*.37);L(o[ee*2]/20,o[ee*2+1]/20,1)}}M.scan>=0&&(M.scan+=O/1.25,A.uScan.value=go(r[0]-60,r[2]+110,M.scan),M.scan>=1&&(M.scan=-1,A.uScan.value=-1e4)),M.rings=M.rings.filter(K=>(K.r+=215*O,K.w*Math.exp(-K.r/150)>.02));for(let K=0;K<ur;K++){let re=M.rings[K];re?A.uRing.value[K].set(re.x,re.y,re.r,re.w*Math.exp(-re.r/150)*Dt(re.r/14)):A.uRing.value[K].w=0}},dispose(){x.dispose()}}}var Pu=i=>({kind:"dots"+i,flat:!0,tex:[],make:(e,t,n,s)=>_v(e,t,n,s,i)}),F_=Pu("1"),Lu=Pu("2");var ul=1.75,Ts=2.3,Uu=.5,Ev=30,Mv=.3,wv=48,Nu=`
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
}`;function Bv(i,e,t){let n=e.head.ink,s=i.phone?.7:1,r=new ot(n[0]-44,n[1]-10,n[2]-n[0]+88,n[3]-n[1]+10+108),a=Math.ceil(r.z*s),o=Math.ceil(r.w*s),c={uIgn:{value:new it(n[0]+14,2)},uBurnR:{value:0}},l={tSdf:{value:e.sdf},uSdf:{value:Ki(e)}},f={value:new ae},u={value:0},h={value:0},p={value:null},b={value:r},m=new Ss(i.renderer,a,o,Cv,{...l,...c,uR:b,uRes:{value:new it(a,o)},uT:t.uT,uDt:{value:.016},uPow:h,uGust:u,uFresh:{value:1},uOut:{value:0},uCeil:{value:1e4},uSmk:{value:1},uLow:{value:0},uTall:{value:0},uOpen:{value:e.head.key==="musteri"?1:0},uPtr:f,uWind:{value:new it}}),x={...t,...c,uPow:h,uEmber:{value:0},uAsh:{value:0},uGust:u,uPtr:f,tFire:p,uR:b},d=It(e.geo,xo({color:16777215,roughness:.9,metalness:0},"fire-coal",{u:x,fh:Nu+tu+`uniform float uPow,uEmber,uAsh,uGust; uniform vec3 uPtr; uniform sampler2D tFire; uniform vec4 uR;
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
    }`})),A={value:1},R=It(bn(r.x,r.y,r.x+r.z,r.y+r.w,-1),new Tt({uniforms:{tFire:p,uK:A},transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tFire; uniform float uK; varying vec2 vUv;
      void main(){ float g=texture2D(tFire,vUv).b; float a=(1.-exp(-g*1.5))*.36*uK; gl_FragColor=vec4(vec3(1.,.55,.15)*a,a); }`}),-5),T={tFire:p,...l,uR:b,uT:t.uT},F=It(bn(r.x,r.y,r.x+r.z,r.y+r.w,6.2*2+3),new Tt({uniforms:T,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Sv}),20),C=e.geo.attributes.position.array,g=e.geo.attributes.normal.array,M=C.length/3,L=i.phone?22:40,B=new Float32Array(L*3),O=new Float32Array(L*4);for(let fe=0,ge=0;fe<L&&ge<2e4;ge++){let Oe=Math.random()*M|0;g[Oe*3+1]<.25&&g[Oe*3+2]<.6||(B.set([C[Oe*3],C[Oe*3+1],C[Oe*3+2]],fe*3),O.set([Math.random(),Math.random(),Math.random(),Math.random()],fe*4),fe++)}let q=new pn;q.setAttribute("position",new _t(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),q.setIndex([0,1,2,0,2,3]),q.setAttribute("aO",new zt(B,3)),q.setAttribute("aR",new zt(O,4)),q.instanceCount=L;let H={...c,uT:t.uT,uPow:h,uW:{value:i.phone?2:1.25},uRise:{value:1}},U=It(q,new Tt({uniforms:H,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:jt+`attribute vec3 aO; attribute vec4 aR; uniform float uT,uPow,uBurnR,uW,uRise; uniform vec2 uIgn; varying float vAge; varying float vK; varying vec2 vQ;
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
        float a=core*(1.-smoothstep(.75,1.,vAge))*smoothstep(0.,.04,vAge)*vK; gl_FragColor=vec4(c*a,a); }`}),21),Q=Ii(e,6.5,2.6,-4.2),ne=600,K=0,re=!1,ee=r.y+r.w,W=(fe,ge)=>Math.max(-ge,Math.min(ge,fe));return{warm:[6.4,7.7,1/30],build:1,cool:.3,lead:1,mode:"deflate",tail:1.2,pivot:[d,F,U],flat:[Q,R],tailKeep:[F,U],reset(){m.clear(),h.value=0,c.uBurnR.value=0,K=0,ee=r.y+r.w,this.lit=!1},busy(){return!re},reach(){return[r.x-4,n[1]-44,r.x+r.z+4,ee+12]},update(fe,ge){if(!this.lit&&!fe.tailing){this.lit=!0;let Pe=fe.ptr.on?Math.min(n[2],Math.max(n[0],fe.ptr.x)):n[0]+14,ht=fe.ptr.on?Math.min(n[3],Math.max(n[1],fe.ptr.y)):2;c.uIgn.value.set(Pe,ht),ne=Math.max(Pe-n[0],n[2]-Pe)+75}let Oe=fe.tailing?1:fe.wd;re=!!fe.still;let ie=Math.max(0,Math.min(1,+i.vars.fire||0)),de=re?0:1-tn(Ts,Ts+2.2,fe.m),_e=tn(Ts+1.4,Ts+4.6,fe.m);c.uBurnR.value=ne*Wt(fe.m/ul),m.u.uFresh.value=1-tn(ul,ul+.9,fe.m),h.value=re?0:Dt(fe.m/.3)*(1-tn(0,.62,Oe))*(Uu+Mv*ie*(1-de)+(1-Uu)*de),m.u.uOut.value=fe.tailing?0:Math.max(tn(.15,.6,Oe)*(1-tn(.75,1,Oe)),.5*de*(1-de)*4*tn(Ts,Ts+1,fe.m))*Dt(fe.m/.6),m.u.uSmk.value=1-.7*_e,H.uRise.value=1-.7*_e*(1-.6*ie),m.u.uLow.value=1-de;let Fe=Ev+wv*ie*(2-ie);m.u.uTall.value=ie,ee=n[3]+Fe+(r.y+r.w-n[3]-Fe)*(1-_e),m.u.uCeil.value=_e>0?ee:1e4,x.uEmber.value=Dt(fe.m/.6)*(1-tn(.15,1,Oe)),x.uAsh.value=1-tn(.3,1,Oe),A.value=(1-tn(.45,.95,Oe))*(1-.3*_e);let Ae=fe.ptr.on?1:0;K+=(Dt(fe.ptr.sp/700)*Ae-K)*Math.min(1,ge*6),u.value=K,f.value.set(fe.ptr.x,fe.ptr.y,Ae),m.u.uWind.value.set(Ae?W(fe.ptr.vx*.38,210):0,Ae?W(fe.ptr.vy*.25,120):0),m.u.uDt.value=Math.min(ge,1/30),m.step(),p.value=m.tex,Q.userData.u.uOp.value=.3*fe.infl*(1-fe.ink*.6)*(1-.8*h.value)*(fe.tailing?0:1)},dispose(){m.dispose()}}}var Ou={kind:"fire",tex:[],make:Bv};var Tv={food1:Au,chase:Cu,moss:Su,fur:Tu,dots2:Lu,fire:Ou};window.W3D={start:i=>cu(i,Tv)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
