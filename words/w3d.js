(()=>{var Ol=0,tc=1,kl=2;var Js=1,Gl=2,bs=3,Fn=0,nn=1,hn=2,Vi=0,_s=1,nc=2,ic=3,sc=4,zn=5;var Di=100,Hl=101,zl=102,Vl=103,rc=104,Zs=200,vn=201,Wl=202,ql=203,Ri=204,Sn=205,Kl=206,Ql=207,Xl=208,ac=209,Yl=210,jl=211,Jl=212,Zl=213,$l=214,Wr=0,qr=1,Kr=2,ls=3,Qr=4,Xr=5,Yr=6,jr=7,oc=0,eh=1,th=2,In=0,cc=1,lc=2,hc=3,uc=4,dc=5,fc=6,$s=7;var pc=300,di=301,Fi=302,er=303,tr=304,Jr=1e3,cn=1001,hs=1002,Ut=1003,Ma=1004;var mc=1005;var zt=1006,nh=1007;var Vn=1008;var xn=1009,gc=1010,vc=1011,ys=1012,wa=1013,Wn=1014,Pn=1015,gn=1016,Ca=1017,Sa=1018,Wi=1020,xc=35902,Ac=35899,bc=1021,_c=1022,An=1023,Yn=1026,Zn=1027,yc=1028,Ba=1029,Ii=1030,Ta=1031;var Da=1033,nr=33776,ir=33777,sr=33778,rr=33779,Ra=35840,Fa=35841,Ia=35842,Pa=35843,La=36196,Ua=37492,Na=37496,Oa=37488,ka=37489,ar=37490,Ga=37491,Ha=37808,za=37809,Va=37810,Wa=37811,qa=37812,Ka=37813,Qa=37814,Xa=37815,Ya=37816,ja=37817,Ja=37818,Za=37819,$a=37820,eo=37821,to=36492,no=36494,io=36495,so=36283,ro=36284,or=36285,ao=36286;var Us=2300,Zr=2301,Hr=2302,Xo=2303,Yo=2400,jo=2401,Jo=2402;var ih=3200;var oo=0,sh=1,Ln="",en="srgb",Ns="srgb-linear",Os="linear",Rt="srgb";var zr=7680;var rh=519,ah=512,oh=513,ch=514,Ec=515,lh=516,hh=517,Mc=518,wc=519,uh=35044,fi=35048;var Cc="300 es",Tn=2e3,us=2001;function Uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Nu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nu.Float16Array=Float16Array);function Ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dh(){let i=ds("canvas");return i.style.display="block",i}var ul={},fs=null;function Sc(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function fh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=fh(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=fh(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dn(...i){let e=i.join(" ");e in ul||(ul[e]=!0,ut(...i))}function ph(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mh={[Wr]:Wr,[Kr]:Yr,[Qr]:Qr,[ls]:Xr,[qr]:qr,[Yr]:Kr,[jr]:jr,[Xr]:ls},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,$r=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function ku(i,e){return(i%e+e)%e}function wo(i,e,t){return(1-t)*i+t*e}function co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ic=class Ic{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ic.prototype.isVector2=!0;var nt=Ic,Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3],l=r[a+0],m=r[a+1],x=r[a+2],b=r[a+3];if(u!==b||c!==l||h!==m||d!==x){let g=c*l+h*m+d*x+u*b;g<0&&(l=-l,m=-m,x=-x,b=-b,g=-g);let f=1-o;if(g<.9995){let A=Math.acos(g),B=Math.sin(A);f=Math.sin(f*A)/B,o=Math.sin(o*A)/B,c=c*f+l*o,h=h*f+m*o,d=d*f+x*o,u=u*f+b*o}else{c=c*f+l*o,h=h*f+m*o,d=d*f+x*o,u=u*f+b*o;let A=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=A,h*=A,d*=A,u*=A}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a],l=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+d*u+c*m-h*l,e[t+1]=c*x+d*l+h*u-o*m,e[t+2]=h*x+d*m+o*l-c*u,e[t+3]=d*x-o*u-c*l-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),d=o(s/2),u=o(r/2),l=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=l*d*u+h*m*x,this._y=h*m*u-l*d*x,this._z=h*d*x+l*m*u,this._w=h*d*u-l*m*x;break;case"YXZ":this._x=l*d*u+h*m*x,this._y=h*m*u-l*d*x,this._z=h*d*x-l*m*u,this._w=h*d*u+l*m*x;break;case"ZXY":this._x=l*d*u-h*m*x,this._y=h*m*u+l*d*x,this._z=h*d*x+l*m*u,this._w=h*d*u-l*m*x;break;case"ZYX":this._x=l*d*u-h*m*x,this._y=h*m*u+l*d*x,this._z=h*d*x-l*m*u,this._w=h*d*u+l*m*x;break;case"YZX":this._x=l*d*u+h*m*x,this._y=h*m*u+l*d*x,this._z=h*d*x-l*m*u,this._w=h*d*u-l*m*x;break;case"XZY":this._x=l*d*u-h*m*x,this._y=h*m*u-l*d*x,this._z=h*d*x+l*m*u,this._w=h*d*u+l*m*x;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],d=t[6],u=t[10],l=n+o+u;if(l>0){let m=.5/Math.sqrt(l+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,d=t._w;return this._x=n*d+a*o+s*h-r*c,this._y=s*d+a*c+r*o-n*h,this._z=r*d+a*h+n*c-s*o,this._w=a*d-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);c=Math.sin(c*h)/d,t=Math.sin(t*h)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pc=class Pc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-o*d,this.y=n+c*d+o*h-r*u,this.z=s+c*u+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;var se=Pc,Co=new se,dl=new Jn,Lc=class Lc{constructor(e,t,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],d=n[4],u=n[7],l=n[2],m=n[5],x=n[8],b=s[0],g=s[3],f=s[6],A=s[1],B=s[4],S=s[7],T=s[2],M=s[5],p=s[8];return r[0]=a*b+o*A+c*T,r[3]=a*g+o*B+c*M,r[6]=a*f+o*S+c*p,r[1]=h*b+d*A+u*T,r[4]=h*g+d*B+u*M,r[7]=h*f+d*S+u*p,r[2]=l*b+m*A+x*T,r[5]=l*g+m*B+x*M,r[8]=l*f+m*S+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],d=e[8];return t*a*d-t*o*h-n*r*d+n*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],d=e[8],u=d*a-o*h,l=o*c-d*r,m=h*r-a*c,x=t*u+n*l+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=u*b,e[1]=(s*h-d*n)*b,e[2]=(o*n-s*a)*b,e[3]=l*b,e[4]=(d*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(n*c-h*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;var ft=Lc,So=new ft,fl=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:e,whitePoint:n,transfer:Os,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Ct=zu();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=ds("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vu=0,ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Wu=0,To=new se,pn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=cn,s=cn,r=zt,a=Vn,o=An,c=xn,h=i.DEFAULT_ANISOTROPY,d=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=cr(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=pc;pn.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],d=c[4],u=c[8],l=c[1],m=c[5],x=c[9],b=c[2],g=c[6],f=c[10];if(Math.abs(d-l)<.01&&Math.abs(u-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+l)<.1&&Math.abs(u+b)<.1&&Math.abs(x+g)<.1&&Math.abs(h+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(h+1)/2,S=(m+1)/2,T=(f+1)/2,M=(d+l)/4,p=(u+b)/4,y=(x+g)/4;return B>S&&B>T?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=M/n,r=p/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=y/r),this.set(n,s,r,t),this}let A=Math.sqrt((g-x)*(g-x)+(u-b)*(u-b)+(l-d)*(l-d));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(u-b)/A,this.z=(l-d)/A,this.w=Math.acos((h+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var rt=Uc,ta=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ks=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ea=class Ea{constructor(e,t,n,s,r,a,o,c,h,d,u,l,m,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,d,u,l,m,x,b,g)}set(e,t,n,s,r,a,o,c,h,d,u,l,m,x,b,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=h,f[6]=d,f[10]=u,f[14]=l,f[3]=m,f[7]=x,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ea().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let l=a*d,m=a*u,x=o*d,b=o*u;t[0]=c*d,t[4]=-c*u,t[8]=h,t[1]=m+x*h,t[5]=l-b*h,t[9]=-o*c,t[2]=b-l*h,t[6]=x+m*h,t[10]=a*c}else if(e.order==="YXZ"){let l=c*d,m=c*u,x=h*d,b=h*u;t[0]=l+b*o,t[4]=x*o-m,t[8]=a*h,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=m*o-x,t[6]=b+l*o,t[10]=a*c}else if(e.order==="ZXY"){let l=c*d,m=c*u,x=h*d,b=h*u;t[0]=l-b*o,t[4]=-a*u,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*d,t[9]=b-l*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let l=a*d,m=a*u,x=o*d,b=o*u;t[0]=c*d,t[4]=x*h-m,t[8]=l*h+b,t[1]=c*u,t[5]=b*h+l,t[9]=m*h-x,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let l=a*c,m=a*h,x=o*c,b=o*h;t[0]=c*d,t[4]=b-l*u,t[8]=x*u+m,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-h*d,t[6]=m*u+x,t[10]=l-b*u}else if(e.order==="XZY"){let l=a*c,m=a*h,x=o*c,b=o*h;t[0]=c*d,t[4]=-u,t[8]=h*d,t[1]=l*u+b,t[5]=a*d,t[9]=m*u-x,t[2]=x*u-m,t[6]=o*d,t[10]=b*u+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qu,e,Ku)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),gi.crossVectors(n,En),gi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),gi.crossVectors(n,En)),gi.normalize(),gr.crossVectors(En,gi),s[0]=gi.x,s[4]=gr.x,s[8]=En.x,s[1]=gi.y,s[5]=gr.y,s[9]=En.y,s[2]=gi.z,s[6]=gr.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],d=n[1],u=n[5],l=n[9],m=n[13],x=n[2],b=n[6],g=n[10],f=n[14],A=n[3],B=n[7],S=n[11],T=n[15],M=s[0],p=s[4],y=s[8],R=s[12],w=s[1],G=s[5],W=s[9],O=s[13],I=s[2],q=s[6],$=s[10],K=s[14],ie=s[3],J=s[7],V=s[11],he=s[15];return r[0]=a*M+o*w+c*I+h*ie,r[4]=a*p+o*G+c*q+h*J,r[8]=a*y+o*W+c*$+h*V,r[12]=a*R+o*O+c*K+h*he,r[1]=d*M+u*w+l*I+m*ie,r[5]=d*p+u*G+l*q+m*J,r[9]=d*y+u*W+l*$+m*V,r[13]=d*R+u*O+l*K+m*he,r[2]=x*M+b*w+g*I+f*ie,r[6]=x*p+b*G+g*q+f*J,r[10]=x*y+b*W+g*$+f*V,r[14]=x*R+b*O+g*K+f*he,r[3]=A*M+B*w+S*I+T*ie,r[7]=A*p+B*G+S*q+T*J,r[11]=A*y+B*W+S*$+T*V,r[15]=A*R+B*O+S*K+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],d=e[2],u=e[6],l=e[10],m=e[14],x=e[3],b=e[7],g=e[11],f=e[15],A=c*m-h*l,B=o*m-h*u,S=o*l-c*u,T=a*m-h*d,M=a*l-c*d,p=a*u-o*d;return t*(b*A-g*B+f*S)-n*(x*A-g*T+f*M)+s*(x*B-b*T+f*p)-r*(x*S-b*M+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],d=e[10];return t*(a*d-o*h)-n*(r*d-o*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],d=e[8],u=e[9],l=e[10],m=e[11],x=e[12],b=e[13],g=e[14],f=e[15],A=t*o-n*a,B=t*c-s*a,S=t*h-r*a,T=n*c-s*o,M=n*h-r*o,p=s*h-r*c,y=d*b-u*x,R=d*g-l*x,w=d*f-m*x,G=u*g-l*b,W=u*f-m*b,O=l*f-m*g,I=A*O-B*W+S*G+T*w-M*R+p*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*O-c*W+h*G)*q,e[1]=(s*W-n*O-r*G)*q,e[2]=(b*p-g*M+f*T)*q,e[3]=(l*M-u*p-m*T)*q,e[4]=(c*w-a*O-h*R)*q,e[5]=(t*O-s*w+r*R)*q,e[6]=(g*S-x*p-f*B)*q,e[7]=(d*p-l*S+m*B)*q,e[8]=(a*W-o*w+h*y)*q,e[9]=(n*w-t*W-r*y)*q,e[10]=(x*M-b*S+f*A)*q,e[11]=(u*S-d*M-m*A)*q,e[12]=(o*R-a*G-c*y)*q,e[13]=(t*G-n*R+s*y)*q,e[14]=(b*B-x*T-g*A)*q,e[15]=(d*T-u*B+l*A)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,d*o+n,d*c-s*a,0,h*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,d=a+a,u=o+o,l=r*h,m=r*d,x=r*u,b=a*d,g=a*u,f=o*u,A=c*h,B=c*d,S=c*u,T=n.x,M=n.y,p=n.z;return s[0]=(1-(b+f))*T,s[1]=(m+S)*T,s[2]=(x-B)*T,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(l+f))*M,s[6]=(g+A)*M,s[7]=0,s[8]=(x+B)*p,s[9]=(g-A)*p,s[10]=(1-(l+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let h=1/a,d=1/o,u=1/c;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Tn,c=!1){let h=this.elements,d=2*r/(t-e),u=2*r/(n-s),l=(t+e)/(t-e),m=(n+s)/(n-s),x,b;if(c)x=r/(a-r),b=a*r/(a-r);else if(o===Tn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===us)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,c=!1){let h=this.elements,d=2/(t-e),u=2/(n-s),l=-(t+e)/(t-e),m=-(n+s)/(n-s),x,b;if(c)x=1/(a-r),b=a/(a-r);else if(o===Tn)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===us)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=x,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ea.prototype.isMatrix4=!0;var kt=Ea,Yi=new se,Nn=new kt,qu=new se(0,0,0),Ku=new se(1,1,1),gi=new se,gr=new se,En=new se,ml=new kt,gl=new Jn,ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],d=s[9],u=s[2],l=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,vl=new se,ji=new Jn,ni=new kt,vr=new se,Fs=new se,Xu=new se,Yu=new Jn,xl=new se(1,0,0),Al=new se(0,1,0),bl=new se(0,0,1),_l={type:"added"},ju={type:"removed"},Ji={type:"childadded",child:null},Do={type:"childremoved",child:null},Ro=!0,Fo=!0,wn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new ci,n=new Jn,s=new se(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new ft}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Ro,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Fs,vr,this.up):ni.lookAt(vr,Fs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(ni),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_l),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),Do.child=e,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_l),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Yu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),d=a(e.images),u=a(e.shapes),l=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let h in o){let d=o[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ro}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ro=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=e}};wn.DEFAULT_UP=new se(0,1,0);var Rn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ju={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),f=this._getHandJoint(h,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],l=d.position.distanceTo(u.position),m=.02,x=.005;h.inputState.pinching&&l>m+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&l<=m-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ju)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function Io(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=ku(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Io(a,r,e+1/3),this.g=Io(a,r,e),this.b=Io(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Ct.workingToColorSpace(on.copy(this),e),Math.round(wt(on.r*255,0,255))*65536+Math.round(wt(on.g*255,0,255))*256+Math.round(wt(on.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,d=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=en){Ct.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Oi),On.s===0&&(On.h=Oi.h),Oi.s===0&&(Oi.h=On.h);let n=wo(On.h,Oi.h,t),s=wo(On.s,Oi.s,t),r=wo(On.l,Oi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new dt;dt.NAMES=gh;var li=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new se,ii=new se,Po=new se,si=new se,Zi=new se,$i=new se,yl=new se,Lo=new se,Uo=new se,No=new se,Oo=new rt,ko=new rt,Go=new rt,Hs=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),ii.subVectors(n,t),Po.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(ii),c=kn.dot(Po),h=ii.dot(ii),d=ii.dot(Po),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let l=1/u,m=(h*c-o*d)*l,x=(a*d-o*c)*l;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oo.setScalar(0),ko.setScalar(0),Go.setScalar(0),Oo.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),Go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(ko,r.y),a.addScaledVector(Go,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),ii.subVectors(e,t),kn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),kn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),$i.subVectors(r,n),Lo.subVectors(e,n);let c=Zi.dot(Lo),h=$i.dot(Lo);if(c<=0&&h<=0)return t.copy(n);Uo.subVectors(e,s);let d=Zi.dot(Uo),u=$i.dot(Uo);if(d>=0&&u<=d)return t.copy(s);let l=c*u-d*h;if(l<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Zi,a);No.subVectors(e,r);let m=Zi.dot(No),x=$i.dot(No);if(x>=0&&m<=x)return t.copy(r);let b=m*h-c*x;if(b<=0&&h>=0&&x<=0)return o=h/(h-x),t.copy(n).addScaledVector($i,o);let g=d*x-m*u;if(g<=0&&u-d>=0&&m-x>=0)return yl.subVectors(r,s),o=(u-d)/(u-d+(m-x)),t.copy(s).addScaledVector(yl,o);let f=1/(g+b+l);return a=b*f,o=l*f,t.copy(n).addScaledVector(Zi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Is),Ar.subVectors(this.max,Is),es.subVectors(e.a,Is),ts.subVectors(e.b,Is),ns.subVectors(e.c,Is),!Ho(Zu,es,ts,ns,Ar)))return!1;vi.subVectors(ts,es),xi.subVectors(ns,ts),ki.subVectors(es,ns);let t=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-ki.z,ki.y,vi.z,0,-vi.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return Ho(t,es,ts,ns,Ar)?(br.crossVectors(vi,xi),t=[br.x,br.y,br.z],Ho(t,es,ts,ns,Ar)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new se,new se,new se,new se,new se,new se,new se,new se],Gn=new se,xr=new bi,es=new se,ts=new se,ns=new se,vi=new se,xi=new se,ki=new se,Is=new se,Ar=new se,br=new se,Gi=new se,Zu=[1,0,0,0,1,0,0,0,1];function Ho(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),h=t.dot(Gi),d=n.dot(Gi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>o)return!1}return!0}var Kt=new se,_r=new nt,$u=0,Et=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Bc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.array)}};var zs=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var fn=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},ed=new bi,Ps=new se,zo=new se,_i=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ed.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);let t=Ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(zo)),this.expandByPoint(Ps.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},td=0,Bn=new kt,Vo=new wn,is=new se,Mn=new bi,Ls=new bi,Qn=new se,yr=new se,Er=new se,Qt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?Vs:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,Mn.min),Er.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(Mn.min,Ls.min),Er.addVectors(Mn.max,Ls.max),Mn.expandByPoint(yr),Mn.expandByPoint(Er)):(Mn.expandByPoint(Ls.min),Mn.expandByPoint(Ls.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)Qn.fromBufferAttribute(o,h),c&&(is.fromBufferAttribute(e,h),Qn.add(is)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new se,c[R]=new se;let d=new se,u=new se,l=new se,m=new nt,x=new nt,b=new nt,g=new se,f=new se;function A(R,w,G){h[R]=h[w]=h[G]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),l.fromBufferAttribute(n,G),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,w),b.fromBufferAttribute(r,G),u.sub(d),l.sub(d),x.sub(m),b.sub(m);let W=1/(x.x*b.y-b.x*x.y);isFinite(W)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(l,-x.y).multiplyScalar(W),f.copy(l).multiplyScalar(x.x).addScaledVector(u,-b.x).multiplyScalar(W),o[R].add(g),o[w].add(g),o[G].add(g),c[R].add(f),c[w].add(f),c[G].add(f))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let R=0,w=B.length;R<w;++R){let G=B[R],W=G.start,O=G.count;for(let I=W,q=Math.min(e.count,W+O);I<q;I+=3)A(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new se,T=new se,M=new se,p=new se;function y(R){M.fromBufferAttribute(s,R),p.copy(M);let w=o[R];S.copy(w),S.sub(M.multiplyScalar(M.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),T.crossVectors(p,w);let W=T.dot(c[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,W)}for(let R=0,w=n.count;R<w;++R)h[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,m=n.count;l<m;l++)n.setXYZ(l,0,0,0);let s=new se,r=new se,a=new se,o=new se,c=new se,h=new se,d=new se,u=new se;if(e)for(let l=0,m=e.count;l<m;l+=3){let x=e.getX(l+0),b=e.getX(l+1),g=e.getX(l+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,g),o.add(d),c.add(d),h.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let l=0,m=t.count;l<m;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),a.fromBufferAttribute(t,l+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(l+0,d.x,d.y,d.z),n.setXYZ(l+1,d.x,d.y,d.z),n.setXYZ(l+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(o,c){let h=o.array,d=o.itemSize,u=o.normalized,l=new h.constructor(c.length*d),m=0,x=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?m=c[b]*o.data.stride+o.offset:m=c[b]*d;for(let f=0;f<d;f++)l[x++]=h[m++]}return new Et(l,d,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let d=0,u=h.length;d<u;d++){let l=h[d],m=e(l,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let u=0,l=h.length;u<l;u++){let m=h[u];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],u=r[h];for(let l=0,m=u.length;l<m;l++)d.push(u[l].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,d=a.length;h<d;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=new se,nd=new se,id=new ft,Hn=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wo.subVectors(n,t).cross(nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||id.getNormalMatrix(e),s=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sd=0,yi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=_s,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ri,this.blendDst=Sn,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new se,qo=new se,Mr=new se,wr=new se,ia=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qo.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=wr.dot(this.direction),c=-wr.dot(Mr),h=wr.lengthSq(),d=Math.abs(1-a*a),u,l,m,x;if(d>0)if(u=a*c-o,l=a*o-c,x=r*d,u>=0)if(l>=-x)if(l<=x){let b=1/d;u*=b,l*=b,m=u*(u+a*l+2*o)+l*(a*u+l+2*c)+h}else l=r,u=Math.max(0,-(a*l+o)),m=-u*u+l*(l+2*c)+h;else l=-r,u=Math.max(0,-(a*l+o)),m=-u*u+l*(l+2*c)+h;else l<=-x?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+l*(l+2*c)+h):l<=x?(u=0,l=Math.min(Math.max(-r,-c),r),m=l*(l+2*c)+h):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+l*(l+2*c)+h);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),m=-u*u+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qo).addScaledVector(Mr,l),m}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,l=this.origin;return h>=0?(n=(e.min.x-l.x)*h,s=(e.max.x-l.x)*h):(n=(e.max.x-l.x)*h,s=(e.min.x-l.x)*h),d>=0?(r=(e.min.y-l.y)*d,a=(e.max.y-l.y)*d):(r=(e.max.y-l.y)*d,a=(e.min.y-l.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-l.z)*u,c=(e.max.z-l.z)*u):(o=(e.max.z-l.z)*u,c=(e.min.z-l.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,d=o.z,u=e.x-a.x,l=e.y-a.y,m=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,f=n.x-a.x,A=n.y-a.y,B=n.z-a.z,S=Math.abs(c),T=Math.abs(h),M=Math.abs(d),p,y,R,w,G,W,O,I,q,$,K,ie;if(S>=T&&S>=M?(R=c,W=u,q=x,ie=f,c>=0?(p=h,y=d,w=l,G=m,O=b,I=g,$=A,K=B):(p=d,y=h,w=m,G=l,O=g,I=b,$=B,K=A)):T>=M?(R=h,W=l,q=b,ie=A,h>=0?(p=d,y=c,w=m,G=u,O=g,I=x,$=B,K=f):(p=c,y=d,w=u,G=m,O=x,I=g,$=f,K=B)):(R=d,W=m,q=g,ie=B,d>=0?(p=c,y=h,w=u,G=l,O=x,I=b,$=f,K=A):(p=h,y=c,w=l,G=u,O=b,I=x,$=A,K=f)),R===0)return null;let J=p/R,V=y/R,he=1/R,be=w-J*W,ke=G-V*W,ee=O-J*q,fe=I-V*q,Ce=$-J*ie,Pe=K-V*ie,Me=Ce*fe-Pe*ee,Xe=be*Pe-ke*Ce,pt=ee*ke-fe*be;if(s){if(Me<0||Xe<0||pt<0)return null}else if((Me<0||Xe<0||pt<0)&&(Me>0||Xe>0||pt>0))return null;let je=Me+Xe+pt;if(je===0)return null;let F=he*(Me*W+Xe*q+pt*ie);return(je>0?F<0:F>0)?null:this.at(F/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},El=new kt,Hi=new ia,Cr=new _i,Ml=new se,Sr=new se,Br=new se,Tr=new se,wl=new se,Cl=new se,Sl=new se,Dr=new nt,Rr=new nt,Fr=new nt,Ko=new rt,Ir=new rt,Bl=new se,Pr=new se,ln=class extends wn{constructor(e=new Qt,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Ir.setScalar(0);for(let h=0,d=a.length;h<d;h++){let u=c[h];u!==0&&(Ko.fromBufferAttribute(a[h],t),o?Ir.addScaledVector(Ko,u):Ir.addScaledVector(Ko.sub(n),u))}n.add(Ir)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Cr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Cr,Ml)===null||Hi.origin.distanceToSquared(Ml)>(e.far-e.near)**2))&&(El.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(El),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,l=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=l.length;x<b;x++){let g=l[x],f=a[g.materialIndex],A=Math.max(g.start,m.start),B=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let S=A,T=B;S<T;S+=3){let M=o.getX(S),p=o.getX(S+1),y=o.getX(S+2);s=Lr(this,f,e,n,h,d,u,M,p,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=x,f=b;g<f;g+=3){let A=o.getX(g),B=o.getX(g+1),S=o.getX(g+2);s=Lr(this,a,e,n,h,d,u,A,B,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=l.length;x<b;x++){let g=l[x],f=a[g.materialIndex],A=Math.max(g.start,m.start),B=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let S=A,T=B;S<T;S+=3){let M=S,p=S+1,y=S+2;s=Lr(this,f,e,n,h,d,u,M,p,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let g=x,f=b;g<f;g+=3){let A=g,B=g+1,S=g+2;s=Lr(this,a,e,n,h,d,u,A,B,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rd(i,e,t,n,s,r,a,o){let c;if(e.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Fn,o),c===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Pr);return h<t.near||h>t.far?null:{distance:h,point:Pr.clone(),object:i}}function Lr(i,e,t,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Sr),i.getVertexAttribute("position",c,Br),i.getVertexAttribute("position",h,Tr);let d=rd(i,e,t,n,Sr,Br,Tr,Bl);if(d){let u=new se;Hs.getBarycoord(Bl,Sr,Br,Tr,u),s&&(i.getVertexAttribute("uv",o,Dr),i.getVertexAttribute("uv",c,Rr),i.getVertexAttribute("uv",h,Fr),d.uv=new nt().addScaledVector(Dr,u.x).addScaledVector(Rr,u.y).addScaledVector(Fr,u.z)),r&&(i.getVertexAttribute("uv1",o,Dr),i.getVertexAttribute("uv1",c,Rr),i.getVertexAttribute("uv1",h,Fr),d.uv1=new nt().addScaledVector(Dr,u.x).addScaledVector(Rr,u.y).addScaledVector(Fr,u.z)),a&&(i.getVertexAttribute("normal",o,wl),i.getVertexAttribute("normal",c,Cl),i.getVertexAttribute("normal",h,Sl),d.normal=new se().addScaledVector(wl,u.x).addScaledVector(Cl,u.y).addScaledVector(Sl,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new se,materialIndex:0};Hs.getNormal(Sr,Br,Tr,l.normal),d.face=l,d.barycoord=u}return d}var sa=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,c,h=Ut,d=Ut,u,l){super(null,a,o,c,h,d,s,r,u,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var zi=new _i,ad=new nt(.5,.5),Ur=new se,Ei=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],d=r[4],u=r[5],l=r[6],m=r[7],x=r[8],b=r[9],g=r[10],f=r[11],A=r[12],B=r[13],S=r[14],T=r[15];if(s[0].setComponents(h-a,m-d,f-x,T-A).normalize(),s[1].setComponents(h+a,m+d,f+x,T+A).normalize(),s[2].setComponents(h+o,m+u,f+b,T+B).normalize(),s[3].setComponents(h-o,m-u,f-b,T-B).normalize(),n)s[4].setComponents(c,l,g,S).normalize(),s[5].setComponents(h-c,m-l,f-g,T-S).normalize();else if(s[4].setComponents(h-c,m-l,f-g,T-S).normalize(),t===Tn)s[5].setComponents(h+c,m+l,f+g,T+S).normalize();else if(t===us)s[5].setComponents(c,l,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=ad.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tl=new kt,ra=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ws=class extends pn{constructor(e=[],t=di,n,s,r,a,o,c,h,d){super(e,t,n,s,r,a,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var hi=class extends pn{constructor(e,t,n=Wn,s,r,a,o=Ut,c=Ut,h,d=Yn,u=1){if(d!==Yn&&d!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:u};super(l,s,r,a,o,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qs=class extends hi{constructor(e,t=Wn,n=di,s,r,a=Ut,o=Ut,c,h=Yn){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ks=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],u=[],l=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(d,3)),this.setAttribute("uv",new fn(u,2));function x(b,g,f,A,B,S,T,M,p,y,R){let w=S/p,G=T/y,W=S/2,O=T/2,I=M/2,q=p+1,$=y+1,K=0,ie=0,J=new se;for(let V=0;V<$;V++){let he=V*G-O;for(let be=0;be<q;be++){let ke=be*w-W;J[b]=ke*A,J[g]=he*B,J[f]=I,h.push(J.x,J.y,J.z),J[b]=0,J[g]=0,J[f]=M>0?1:-1,d.push(J.x,J.y,J.z),u.push(be/p),u.push(1-V/y),K+=1}}for(let V=0;V<y;V++)for(let he=0;he<p;he++){let be=l+he+q*V,ke=l+he+q*(V+1),ee=l+(he+1)+q*(V+1),fe=l+(he+1)+q*V;c.push(be,ke,fe),c.push(ke,ee,fe),ie+=6}o.addGroup(m,ie,R),m+=ie,l+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ui=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,d=c+1,u=e/o,l=t/c,m=[],x=[],b=[],g=[];for(let f=0;f<d;f++){let A=f*l-a;for(let B=0;B<h;B++){let S=B*u-r;x.push(S,-A,0),b.push(0,0,1),g.push(B/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<o;A++){let B=A+h*f,S=A+h*(f+1),T=A+1+h*(f+1),M=A+1+h*f;m.push(B,S,M),m.push(S,T,M)}this.setIndex(m),this.setAttribute("position",new fn(x,3)),this.setAttribute("normal",new fn(b,3)),this.setAttribute("uv",new fn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qs=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,d=[],u=new se,l=new se,m=[],x=[],b=[],g=[];for(let f=0;f<=n;f++){let A=[],B=f/n,S=a+B*o,T=e*Math.cos(S),M=Math.sqrt(e*e-T*T),p=0;f===0&&a===0?p=.5/t:f===n&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let R=y/t,w=s+R*r;u.x=-M*Math.cos(w),u.y=T,u.z=M*Math.sin(w),x.push(u.x,u.y,u.z),l.copy(u).normalize(),b.push(l.x,l.y,l.z),g.push(R+p,1-B),A.push(h++)}d.push(A)}for(let f=0;f<n;f++)for(let A=0;A<t;A++){let B=d[f][A+1],S=d[f][A],T=d[f+1][A],M=d[f+1][A+1];(f!==0||a>0)&&m.push(B,S,M),(f!==n-1||c<Math.PI)&&m.push(S,T,M)}this.setIndex(m),this.setAttribute("position",new fn(x,3)),this.setAttribute("normal",new fn(b,3)),this.setAttribute("uv",new fn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dl(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function Dl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var vh={clone:qi,merge:un},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new se().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oa=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends oa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ca=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jo:r=e,o=2*t-n;break;case Jo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jo:a=e,c=2*n-t;break;case Jo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,f=-l*g+2*l*b-l*x,A=(1+l)*g+(-1.5-2*l)*b+(-.5+l)*x+1,B=(-1-m)*g+(1.5+m)*b+.5*x,S=m*g-m*b;for(let T=0;T!==o;++T)r[T]=f*a[d+T]+A*a[h+T]+B*a[c+T]+S*a[u+T];return r}},ua=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=(n-t)/(s-t),u=1-d;for(let l=0;l!==o;++l)r[l]=a[h+l]*u+a[c+l]*d;return r}},da=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fa=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let x=(n-t)/(s-t),b=1-x;for(let g=0;g!==o;++g)r[g]=a[h+g]*b+a[c+g]*x;return r}let l=o*2,m=e-1;for(let x=0;x!==o;++x){let b=a[h+x],g=a[c+x],f=m*l+x*2,A=u[f],B=u[f+1],S=e*l+x*2,T=d[S],M=d[S+1],p=ud(n,t,A,T,s);r[x]=xh(p,b,B,M,g)}return r}};function xh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ud(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=xh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=hd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Nr(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break;case Xo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Nr(this.settings)&&(Rl(this.settings.inTangents,e),Rl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Nr(this.settings)&&(Fl(this.settings.inTangents,e),Fl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ht("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ou(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){ht("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],d=e[o+1];if(h!==d&&(o!==1||h!==e[0]))if(s)c=!0;else{let u=o*n,l=u-n,m=u+n;for(let x=0;x!==n;++x){let b=t[u+x];if(b!==t[l+x]||b!==t[m+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,l=a*n;for(let m=0;m!==n;++m)t[l+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Zr;var wi=class extends Cn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Us;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),h=e*o;for(let d=h+o;h!==d;h+=4)Jn.slerpFlat(r,0,a,h-o,a,h,c);return r}},Xs=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Us;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="vector";var Vr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Il(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Il(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Il(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){let u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,l=h.length;u<l;u+=2){let m=h[u],x=h[u+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new xa,As=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=new WeakMap,Aa=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Vr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ds("img");function c(){d(),t&&t(this);let u=rs.get(this)||[];for(let l=0;l<u.length;l++){let m=u[l];m.onLoad&&m.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function h(u){d(),s&&s(u),Vr.remove(`image:${e}`);let l=rs.get(this)||[];for(let m=0;m<l.length;m++){let x=l[m];x.onError&&x.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Si=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new Aa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ba=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Qo=new kt,Pl=new se,Ll=new se,_a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pl),Ll.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ll),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===us||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Or=new se,kr=new Jn,Xn=new se,Ys=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Or,kr,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,kr,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Or,kr,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,kr,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new se,Ul=new nt,Nl=new nt,dn=class extends Ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Ul,Nl),t.subVectors(Nl,Ul)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bi=class extends Ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zo=class extends _a{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Zo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mn=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var as=-90,os=1,Ti=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(as,os,e,t);s.layers=this.layers,this.add(s);let r=new dn(as,os,e,t);r.layers=this.layers,this.add(r);let a=new dn(as,os,e,t);a.layers=this.layers,this.add(a);let o=new dn(as,os,e,t);o.layers=this.layers,this.add(o);let c=new dn(as,os,e,t);c.layers=this.layers,this.add(c);let h=new dn(as,os,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,d]=this.children,u=e.getRenderTarget(),l=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,l,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ya=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",dd=new RegExp("["+Dc+"]","g"),Rc="[^"+Dc+"]",fd="[^"+Dc.replace("\\.","")+"]",pd=/((?:WC+[\/:])*)/.source.replace("WC",Rc),md=/(WCOD+)?/.source.replace("WCOD",fd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),xd=new RegExp("^"+pd+md+gd+vd+"$"),Ad=["material","materials","bones","map"],Gr=["__proto__","constructor","prototype"],$o=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dd,"")}static parseTrackName(e){let t=xd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ad.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gr.includes(n)||Gr.includes(t.objectIndex)||Gr.includes(s)||Gr.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=$o;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);var Nc=class Nc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nc.prototype.isMatrix2=!0;var ec=Nc;function Fc(i,e,t,n){let s=bd(n);switch(t){case bc:return i*e;case yc:return i*e/s.components*s.byteLength;case Ba:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case _c:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case La:case Ua:case Oa:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case ar:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case to:case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case or:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bd(i){switch(i){case xn:case gc:return{byteLength:1,components:1};case ys:case vc:case gn:return{byteLength:2,components:1};case Ca:case Sa:return{byteLength:2,components:4};case Wn:case wa:case Pn:return{byteLength:4,components:1};case xc:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Md(i){let e=new WeakMap;function t(c,h){let d=c.array,u=c.usage,l=d.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,d,u),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,h,d){let u=h.array,l=h.updateRanges;if(i.bindBuffer(d,c),l.length===0)i.bufferSubData(d,0,u);else{l.sort(s);let m=0;for(let x=1;x<l.length;x++){let b=l[m],g=l[x];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++m,l[m]=g)}l.length=m+1;for(let x=0,b=l.length;x<b;x++){let g=l[x];i.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:o}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vf=`#ifdef USE_ANISOTROPY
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yf=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
}`,Mf=`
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform float backgroundBlurriness;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:wd,alphahash_pars_fragment:Cd,alphamap_fragment:Sd,alphamap_pars_fragment:Bd,alphatest_fragment:Td,alphatest_pars_fragment:Dd,aomap_fragment:Rd,aomap_pars_fragment:Fd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Ud,bsdfs:Nd,iridescence_fragment:Od,bumpmap_pars_fragment:kd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Vd,color_fragment:Wd,color_pars_fragment:qd,color_pars_vertex:Kd,color_vertex:Qd,common:Xd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:jd,displacementmap_vertex:Jd,emissivemap_fragment:Zd,emissivemap_pars_fragment:$d,colorspace_fragment:ef,colorspace_pars_fragment:tf,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:rf,envmap_pars_vertex:af,envmap_physical_pars_fragment:vf,envmap_vertex:of,fog_vertex:cf,fog_pars_vertex:lf,fog_fragment:hf,fog_pars_fragment:uf,gradientmap_pars_fragment:df,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:xf,lights_toon_pars_fragment:Af,lights_phong_fragment:bf,lights_phong_pars_fragment:_f,lights_physical_fragment:yf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Mf,lights_fragment_maps:wf,lights_fragment_end:Cf,lightprobes_pars_fragment:Sf,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:Tf,logdepthbuf_pars_vertex:Df,logdepthbuf_vertex:Rf,map_fragment:Ff,map_pars_fragment:If,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Of,morphcolor_vertex:kf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Hf,morphtarget_vertex:zf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:qf,normal_pars_vertex:Kf,normal_vertex:Qf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Zf,opaque_fragment:$f,packing:ep,premultiplied_alpha_fragment:tp,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:cp,shadowmap_vertex:lp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:vp,tonemapping_pars_fragment:xp,transmission_fragment:Ap,transmission_pars_fragment:bp,uv_pars_fragment:_p,uv_pars_vertex:yp,uv_vertex:Ep,worldpos_vertex:Mp,background_vert:wp,background_frag:Cp,backgroundCube_vert:Sp,backgroundCube_frag:Bp,cube_vert:Tp,cube_frag:Dp,depth_vert:Rp,depth_frag:Fp,distance_vert:Ip,distance_frag:Pp,equirect_vert:Lp,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Op,meshbasic_vert:kp,meshbasic_frag:Gp,meshlambert_vert:Hp,meshlambert_frag:zp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:qp,meshnormal_frag:Kp,meshphong_vert:Qp,meshphong_frag:Xp,meshphysical_vert:Yp,meshphysical_frag:jp,meshtoon_vert:Jp,meshtoon_frag:Zp,points_vert:$p,points_frag:em,shadow_vert:tm,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Ki=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new ln(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=zt),new Ti(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ti(1,10,null),this._boxMesh=new ln(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===di||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fo(i,e,t){return new Ki(i,{minFilter:Vn,generateMipmaps:e,type:gn,colorSpace:Ns,depthBuffer:t})}function ws(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:nn,blending:Vi,depthTest:!1,depthWrite:!1})}function bh(i){return ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _h(i){return ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rm=256,yh=256,am=512,Gc=class{constructor(e){this._cubeMapGenerator=new uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(co(6/r),16),rm),o=Math.min(2*a,yh),c=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fo(a,!1,!1),n.texture.minFilter=zt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=om());let l=this._blurMaterial.uniforms;return l.envMap.value=u.texture,l.falloff.value=-.5/(d*d),l.level.value=Math.log2(u.width/o),l.sourceSize.value=o,l.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===di||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(co(s),yh),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function om(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qe={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},ei={basic:{uniforms:un([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:un([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:un([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:un([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:un([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new dt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:un([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:un([Qe.points,Qe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:un([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:un([Qe.common,Qe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:un([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:un([Qe.sprite,Qe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:un([Qe.common,Qe.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:un([Qe.lights,Qe.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};ei.physical={uniforms:un([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var lo={r:0,b:0,g:0},cm=new kt,zh=new ft;zh.set(-1,0,0,0,1,0,0,0,1);function lm(i,e,t,n,s,r){let a=new dt(0),o=s===!0?0:1,c,h,d=null,u=0,l=null,m=new WeakMap,x=null;function b(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let p=M.mapping;(p===di||p===Fi||p===er||p===tr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=e.get(M)}return M}function g(T){let M=T.background,p=m.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(T,p));let y=T.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==y){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Gc(i)),p.renderTarget=x.fromTexture(M,y,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function f(T){let M=!1,p=b(T);p===null?B(a,o):p&&p.isColor&&(B(p,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(T,M){let p=b(M);p&&p.isCubeTexture?(h===void 0&&(h=new ln(new vs(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:qi(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(zh),h.material.toneMapped=Ct.getTransfer(p.colorSpace)!==Rt,(d!==p||u!==p.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,d=p,u=p.version,l=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new ln(new ui(2,2),new Tt({name:"BackgroundMaterial",uniforms:qi(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(p.colorSpace)!==Rt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||u!==p.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,u=p.version,l=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function B(T,M){T.getRGB(lo,Tc(i)),t.buffers.color.setClear(lo.r,lo.g,lo.b,M,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,B(a,o)},render:f,addToRenderList:A,dispose:S}}function hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(G,W,O,I,q){let $=!1,K=u(G,I,O,W);r!==K&&(r=K,h(r.object)),$=m(G,I,O,q),$&&x(G,I,O,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(G,W,O,I),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function h(G){return i.bindVertexArray(G)}function d(G){return i.deleteVertexArray(G)}function u(G,W,O,I){let q=I.wireframe===!0,$=n[W.id];$===void 0&&($={},n[W.id]=$);let K=G.isInstancedMesh===!0?G.id:0,ie=$[K];ie===void 0&&(ie={},$[K]=ie);let J=ie[O.id];J===void 0&&(J={},ie[O.id]=J);let V=J[q];return V===void 0&&(V=l(c()),J[q]=V),V}function l(G){let W=[],O=[],I=[];for(let q=0;q<t;q++)W[q]=0,O[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:O,attributeDivisors:I,object:G,attributes:{},index:null}}function m(G,W,O,I){let q=r.attributes,$=W.attributes,K=0,ie=O.getAttributes();for(let J in ie)if(ie[J].location>=0){let he=q[J],be=$[J];if(be===void 0&&(J==="instanceMatrix"&&G.instanceMatrix&&(be=G.instanceMatrix),J==="instanceColor"&&G.instanceColor&&(be=G.instanceColor)),he===void 0||he.attribute!==be||be&&he.data!==be.data)return!0;K++}return r.attributesNum!==K||r.index!==I}function x(G,W,O,I){let q={},$=W.attributes,K=0,ie=O.getAttributes();for(let J in ie)if(ie[J].location>=0){let he=$[J];he===void 0&&(J==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),J==="instanceColor"&&G.instanceColor&&(he=G.instanceColor));let be={};be.attribute=he,he&&he.data&&(be.data=he.data),q[J]=be,K++}r.attributes=q,r.attributesNum=K,r.index=I}function b(){let G=r.newAttributes;for(let W=0,O=G.length;W<O;W++)G[W]=0}function g(G){f(G,0)}function f(G,W){let O=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;O[G]=1,I[G]===0&&(i.enableVertexAttribArray(G),I[G]=1),q[G]!==W&&(i.vertexAttribDivisor(G,W),q[G]=W)}function A(){let G=r.newAttributes,W=r.enabledAttributes;for(let O=0,I=W.length;O<I;O++)W[O]!==G[O]&&(i.disableVertexAttribArray(O),W[O]=0)}function B(G,W,O,I,q,$,K){K===!0?i.vertexAttribIPointer(G,W,O,q,$):i.vertexAttribPointer(G,W,O,I,q,$)}function S(G,W,O,I){b();let q=I.attributes,$=O.getAttributes(),K=W.defaultAttributeValues;for(let ie in $){let J=$[ie];if(J.location>=0){let V=q[ie];if(V===void 0&&(ie==="instanceMatrix"&&G.instanceMatrix&&(V=G.instanceMatrix),ie==="instanceColor"&&G.instanceColor&&(V=G.instanceColor)),V!==void 0){let he=V.normalized,be=V.itemSize,ke=e.get(V);if(ke===void 0)continue;let ee=ke.buffer,fe=ke.type,Ce=ke.bytesPerElement,Pe=fe===i.INT||fe===i.UNSIGNED_INT||V.gpuType===wa;if(V.isInterleavedBufferAttribute){let Me=V.data,Xe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,pt=V.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let je=0;je<J.locationSize;je++)f(J.location+je,Me.meshPerAttribute);G.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let je=0;je<J.locationSize;je++)g(J.location+je);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let je=0;je<J.locationSize;je++)B(J.location+je,be/J.locationSize,fe,he,Xe*Ce,(pt+be/J.locationSize*je)*Ce,Pe)}else{if(V.isInstancedBufferAttribute){for(let Me=0;Me<J.locationSize;Me++)f(J.location+Me,V.meshPerAttribute);G.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Me=0;Me<J.locationSize;Me++)g(J.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Me=0;Me<J.locationSize;Me++)B(J.location+Me,be/J.locationSize,fe,he,be*Ce,be/J.locationSize*Me*Ce,Pe)}}else if(K!==void 0){let he=K[ie];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(J.location,he);break;case 3:i.vertexAttrib3fv(J.location,he);break;case 4:i.vertexAttrib4fv(J.location,he);break;default:i.vertexAttrib1fv(J.location,he)}}}}A()}function T(){R();for(let G in n){let W=n[G];for(let O in W){let I=W[O];for(let q in I){let $=I[q];for(let K in $)d($[K].object),delete $[K];delete I[q]}}delete n[G]}}function M(G){if(n[G.id]===void 0)return;let W=n[G.id];for(let O in W){let I=W[O];for(let q in I){let $=I[q];for(let K in $)d($[K].object),delete $[K];delete I[q]}}delete n[G.id]}function p(G){for(let W in n){let O=n[W];for(let I in O){let q=O[I];if(q[G.id]===void 0)continue;let $=q[G.id];for(let K in $)d($[K].object),delete $[K];delete q[G.id]}}}function y(G){for(let W in n){let O=n[W],I=G.isInstancedMesh===!0?G.id:0,q=O[I];if(q!==void 0){for(let $ in q){let K=q[$];for(let ie in K)d(K[ie].object),delete K[ie];delete q[$]}delete O[I],Object.keys(O).length===0&&delete n[W]}}}function R(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:g,disableUnusedAttributes:A}}function um(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let l=0;for(let m=0;m<d;m++)l+=h[m];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==An&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==xn&&p!==Pn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=c(h);d!==h&&(ut("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:A,maxVaryings:B,maxFragmentUniforms:S,maxSamples:T,samples:M}}function fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Hn,o=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let m=u.length!==0||l||n!==0||s;return s=l,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){t=d(u,l,0)},this.setState=function(u,l,m){let x=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?d(null):h();else{let A=r?0:n,B=A*4,S=f.clippingState||null;c.value=S,S=d(x,l,B,m);for(let T=0;T!==B;++T)S[T]=t[T];f.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,l,m,x){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,x!==!0||g===null){let f=m+b*4,A=l.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<f)&&(g=new Float32Array(f));for(let B=0,S=m;B!==b;++B,S+=4)a.copy(u[B]).applyMatrix4(A,o),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Eh=256,pm=3,mm=20,Vh=256,Wh=16,gm=3,vm=new se,xm=new dt,Ms=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=vm}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,l=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(xm));let g=new Ti(n,s,d);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=l,c.autoClearDepth=m,c.autoClearStencil=x,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eh,co(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Fi?this._setSize(e.image.length===0?Eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fo(e,!1,!1),n=Math.log2(e)-pm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Am(),this._integrationMaterial=bm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Vh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Am(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vh}u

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
	`)}function bm(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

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
	`)}function _m(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`)}function ym(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,m=!1){return l==null?null:m?a(l):r(l)}function r(l){if(l&&l.isTexture){let m=l.mapping;if(m===er||m===tr)if(e.has(l)){let x=e.get(l).texture;return o(x,l.mapping)}else{let x=l.image;if(x&&x.height>0){let b=new Ki(x.height);return b.fromEquirectangularTexture(i,l),e.set(l,b),l.addEventListener("dispose",h),o(b.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let m=l.mapping,x=m===er||m===tr,b=m===di||m===Fi;if(x||b){let g=t.get(l),f=g!==void 0?g.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return n===null&&(n=new Ms(i)),g=x?n.fromEquirectangular(l,g):n.fromCubemap(l,g),g.texture.pmremVersion=l.pmremVersion,t.set(l,g),g.texture;if(g!==void 0)return g.texture;{let A=l.image;return x&&A&&A.height>0||b&&A&&c(A)?(n===null&&(n=new Ms(i)),g=x?n.fromEquirectangular(l):n.fromCubemap(l),g.texture.pmremVersion=l.pmremVersion,t.set(l,g),l.addEventListener("dispose",d),g.texture):null}}}return l}function o(l,m){return m===er?l.mapping=di:m===tr&&(l.mapping=Fi),l}function c(l){let m=0,x=6;for(let b=0;b<x;b++)l[b]!==void 0&&m++;return m===x}function h(l){let m=l.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function d(l){let m=l.target;m.removeEventListener("dispose",d);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function d(x){let b=x.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(x){let b=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let A=b!==null?b.count:g.count-1,B=g.count>=65535?Vs:zs,S=new B(Math.ceil(A/3)*6,1),T=S.array;if(b!==null){let p=b.array;f=b.version;for(let y=0,R=0;y<A;y+=3){let w=p[y+0],G=p[y+1],W=p[y+2];T[R++]=w,T[R++]=G,T[R++]=G,T[R++]=W,T[R++]=W,T[R++]=w}}else{f=g.version;for(let p=0,y=0;p<A;p+=3){let R=p+0,w=p+1,G=p+2;T[y++]=R,T[y++]=w,T[y++]=w,T[y++]=G,T[y++]=G,T[y++]=R}}S.version=f;let M=r.get(x);M&&e.remove(M),r.set(x,S)}function l(x){let b=r.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&u(x)}else u(x);return r.get(x)}function m(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:h,update:d,getWireframeAttribute:l,dispose:m}}function wm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,l){i.drawElements(n,l,r,u*a),t.update(l,n,1)}function h(u,l,m){m!==0&&(i.drawElementsInstanced(n,l,r,u*a,m),t.update(l,n,m))}function d(u,l,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,m);let b=0;for(let g=0;g<m;g++)b+=l[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Cm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,l=n.get(o);if(l===void 0||l.count!==u){let R=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",R)};l!==void 0&&l.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],B=0;m===!0&&(B=1),x===!0&&(B=2),b===!0&&(B=3);let S=o.attributes.position.count*B,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*T*4*u),p=new ks(M,S,T,u);p.type=Pn,p.needsUpdate=!0;let y=B*4;for(let w=0;w<u;w++){let G=g[w],W=f[w],O=A[w],I=S*T*4*w;for(let q=0;q<G.count;q++){let $=q*y;m===!0&&(s.fromBufferAttribute(G,q),M[I+$+0]=s.x,M[I+$+1]=s.y,M[I+$+2]=s.z,M[I+$+3]=0),x===!0&&(s.fromBufferAttribute(W,q),M[I+$+4]=s.x,M[I+$+5]=s.y,M[I+$+6]=s.z,M[I+$+7]=0),b===!0&&(s.fromBufferAttribute(O,q),M[I+$+8]=s.x,M[I+$+9]=s.y,M[I+$+10]=s.z,M[I+$+11]=O.itemSize===4?s.w:1)}}l={count:u,texture:p,size:new nt(S,T)},n.set(o,l),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Bm(i,e,t,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,u=h.geometry,l=e.get(h,u);if(r.get(l)!==d&&(e.update(l),r.set(l,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return l}function o(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Tm={[cc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[$s]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function Dm(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,d=new Qt;d.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new fn([0,2,0,0,2,0],2));let u=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ln(d,u),m=new Bi(-1,1,1,-1,0,1),x=null,b=null,g=!1,f,A=null,B=[],S=!1,T=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),c!==null&&c.setSize(M,p);for(let y=0;y<B.length;y++){let R=B[y];R.setSize&&R.setSize(M,p)}},this.setEffects=function(M){B=M,S=B.length>0&&B[0].isRenderPass===!0;let p=a.width,y=a.height;B.length>0&&o===null&&(o=new tn(p,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new tn(p,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&B.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&h===null&&(h=new hi(p,y),r===!0&&(h.format=Zn,h.type=Wi)),a.dispose(),a.depthTexture=R?h:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<B.length;w++){let G=B[w];G.setSize&&G.setSize(p,y),R&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(M,p){if(g||M.toneMapping===In&&B.length===0)return!1;if(A=p,p!==null){let y=p.width,R=p.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return S===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=In,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=f,g=!0;let p=performance.now(),y=(p-T)/1e3;T=p;let R=a,w=o;for(let G=0;G<B.length;G++){let W=B[G];W.enabled!==!1&&(W.render(M,w,R,y),W.needsSwap!==!1&&(R=w,w=w===o?c:o))}if(x!==M.outputColorSpace||b!==M.toneMapping){x=M.outputColorSpace,b=M.toneMapping,u.defines={},Ct.getTransfer(x)===Rt&&(u.defines.SRGB_TRANSFER="");let G=Tm[b];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(A),M.render(l,m),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),u.dispose()}}var qh=new pn,Kh=new hi(1,1),Qh=new qs(1),Xh=new ks,Yh=new na,jh=new Ws,Mh=[],wh=[],Ch=new Float32Array(16),Sh=new Float32Array(9),Bh=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mo(i,e){let t=wh[e];t===void 0&&(t=new Int32Array(e),wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Jt(t,n)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),Jt(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Jt(t,n)}}function Om(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function go(i){return i.version===0&&(i.compareFunction=wc,i.needsUpdate=!0),i}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=go(Kh):r=qh,t.setTexture2D(e||r,s)}function Qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yh,s)}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=go(Qh):r=jh,t.setTextureCube(e||r,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xh,s)}function jm(i){switch(i){case 5126:return Rm;case 35664:return Fm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Om;case 35667:case 35671:return km;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return zm;case 36294:return Vm;case 36295:return Wm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Jm(i,e){i.uniform1fv(this.addr,e)}function Zm(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function $m(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function eg(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function tg(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ng(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ig(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sg(i,e){i.uniform1iv(this.addr,e)}function rg(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function og(i,e){i.uniform4iv(this.addr,e)}function cg(i,e){i.uniform1uiv(this.addr,e)}function lg(i,e){i.uniform2uiv(this.addr,e)}function hg(i,e){i.uniform3uiv(this.addr,e)}function ug(i,e){i.uniform4uiv(this.addr,e)}function dg(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=go(Kh):a=qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fg(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yh,r[a])}function pg(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=go(Qh):a=jh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function mg(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xh,r[a])}function gg(i){switch(i){case 5126:return Jm;case 35664:return Zm;case 35665:return $m;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return cg;case 36294:return lg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}var Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Th(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Th(t,h===void 0?new Hc(o,i,e):new zc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Vc(o),Th(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);vg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xg=37297,Ag=0;function bg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Rh=new ft;function _g(i){Ct._getMatrix(Rh,Ct.workingColorSpace,i);let e=`mat3( ${Rh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Os:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(e),o)}else return r}function yg(i,e){let t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[cc]:"Linear",[lc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[fc]:"AgX",[$s]:"Neutral",[dc]:"Custom"};function Mg(i,e){let t=Eg[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new se;function wg(){Ct.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Sg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hr(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(Tg,Dg)}function Dg(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wc(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(Rg,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ig={[Js]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function Pg(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[Fi]:"ENVMAP_MODE_REFRACTION"};function Ug(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ng={[oc]:"ENVMAP_BLENDING_MULTIPLY",[eh]:"ENVMAP_BLENDING_MIX",[th]:"ENVMAP_BLENDING_ADD"};function Og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function kg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Pg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ug(t),u=Og(t),l=Cg(t),m=Sg(r),x=s.createProgram(),b,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hr).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`)):(b=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),g=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?yt.tonemapping_pars_fragment:"",t.toneMapping!==In?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),a=Wc(a),a=Ih(a,t),a=Ph(a,t),o=Wc(o),o=Ih(o,t),o=Ph(o,t),a=Lh(a),o=Lh(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=f+b+a,B=f+g+o,S=Dh(s,s.VERTEX_SHADER,A),T=Dh(s,s.FRAGMENT_SHADER,B);s.attachShader(x,S),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(w){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(T)||"",I=G.trim(),q=W.trim(),$=O.trim(),K=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let J=Fh(s,S,"vertex"),V=Fh(s,T,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+J+`
`+V)}else I!==""?ut("WebGLProgram: Program Info Log:",I):(q===""||$==="")&&(ie=!1);ie&&(w.diagnostics={runnable:K,programLog:I,vertexShader:{log:q,prefix:b},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(T),p=new Es(s,x),y=Bg(s,x)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,xg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var Gg=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}};function Hg(i){return i===Ii||i===ar||i===or}function zg(i,e,t,n,s,r){let a=new Gs,o=new qc,c=new Set,h=[],d=new Map,u=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,y,R,w,G,W){let O=w.fog,I=G.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,K=e.get(p.envMap||q,$),ie=l[p.type],J=n.precision;p.precision!==null&&(J=n.getMaxPrecision(p.precision),J!==p.precision&&ut("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,he=V!==void 0?V.length:0,be=0;I.morphAttributes.position!==void 0&&(be=1),I.morphAttributes.normal!==void 0&&(be=2),I.morphAttributes.color!==void 0&&(be=3);let ke,ee,fe,Ce;if(ie){let Ge=ei[ie];ke=Ge.vertexShader,ee=Ge.fragmentShader}else{ke=p.vertexShader,ee=p.fragmentShader;let Ge=o.getVertexShaderStage(p),At=o.getFragmentShaderStage(p);o.update(p,Ge,At),fe=Ge.id,Ce=At.id}let Pe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Xe=G.isInstancedMesh===!0,pt=G.isBatchedMesh===!0,je=!!p.map,F=!!p.matcap,k=!!K,X=k&&K.isPMREMTexture===!0,Ae=!!p.aoMap,ve=!!p.lightMap,De=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,ae=!!p.displacementMap,xe=!!p.emissiveMap,Le=!!p.metalnessMap,P=!!p.roughnessMap,ge=p.anisotropy>0,D=p.clearcoat>0,z=p.diffuseRoughness>0,re=p.dispersion>0,E=p.retroreflectivity>0,j=p.iridescence>0,U=p.sheen>0,ce=p.transmission>0,me=ge&&!!p.anisotropyMap,C=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,Y=D&&!!p.clearcoatRoughnessMap,_e=z&&!!p.diffuseRoughnessMap,pe=j&&!!p.iridescenceMap,Be=j&&!!p.iridescenceThicknessMap,Re=U&&!!p.sheenColorMap,de=U&&!!p.sheenRoughnessMap,ue=!!p.specularMap,Fe=!!p.specularColorMap,Ve=!!p.specularIntensityMap,L=ce&&!!p.transmissionMap,oe=ce&&!!p.thicknessMap,ye=!!p.gradientMap,Ie=!!p.alphaMap,Ue=p.alphaTest>0,He=!!p.alphaHash,st=!!p.extensions,we=In;p.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(we=i.toneMapping);let vt=X?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ze={shaderID:ie,shaderType:p.type,shaderName:p.name,vertexShader:ke,fragmentShader:ee,defines:p.defines,customVertexShaderID:fe,customFragmentShaderID:Ce,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:pt,batchingColor:pt&&G._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&G.instanceColor!==null,instancingMorph:Xe&&G.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:je,matcap:F,envMap:k,envMapMode:k&&K.mapping,envMapPMREM:X,envMapMaxLod:X?vt.length-1:null,envMapSize:X?vt[0].width:null,aoMap:Ae,lightMap:ve,bumpMap:De,normalMap:le,displacementMap:ae,emissiveMap:xe,normalMapObjectSpace:le&&p.normalMapType===sh,normalMapTangentSpace:le&&p.normalMapType===oo,packedNormalMap:le&&p.normalMapType===oo&&Hg(p.normalMap.format),metalnessMap:Le,roughnessMap:P,anisotropy:ge,anisotropyMap:me,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:Y,diffuseRoughness:z,diffuseRoughnessMap:_e,dispersion:re,retroreflection:E,iridescence:j,iridescenceMap:pe,iridescenceThicknessMap:Be,sheen:U,sheenColorMap:Re,sheenRoughnessMap:de,specularMap:ue,specularColorMap:Fe,specularIntensityMap:Ve,transmission:ce,transmissionMap:L,thicknessMap:oe,gradientMap:ye,opaque:p.transparent===!1&&p.blending===_s&&p.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Ue,alphaHash:He,combine:p.combine,mapUv:je&&m(p.map.channel),aoMapUv:Ae&&m(p.aoMap.channel),lightMapUv:ve&&m(p.lightMap.channel),bumpMapUv:De&&m(p.bumpMap.channel),normalMapUv:le&&m(p.normalMap.channel),displacementMapUv:ae&&m(p.displacementMap.channel),emissiveMapUv:xe&&m(p.emissiveMap.channel),metalnessMapUv:Le&&m(p.metalnessMap.channel),roughnessMapUv:P&&m(p.roughnessMap.channel),anisotropyMapUv:me&&m(p.anisotropyMap.channel),clearcoatMapUv:C&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:de&&m(p.sheenRoughnessMap.channel),specularMapUv:ue&&m(p.specularMap.channel),specularColorMapUv:Fe&&m(p.specularColorMap.channel),specularIntensityMapUv:Ve&&m(p.specularIntensityMap.channel),transmissionMapUv:L&&m(p.transmissionMap.channel),thicknessMapUv:oe&&m(p.thicknessMap.channel),alphaMapUv:Ie&&m(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(le||ge),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!I.attributes.uv&&(je||Ie),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:be,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:je&&p.map.isVideoTexture===!0&&Ct.getTransfer(p.map.colorSpace)===Rt,decodeVideoTextureEmissive:xe&&p.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(p.emissiveMap.colorSpace)===Rt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===hn,flipSided:p.side===nn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:st&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&p.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function b(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)y.push(R),y.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(g(y,p),f(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function f(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function A(p){let y=l[p.type],R;if(y){let w=ei[y];R=vh.clone(w.uniforms)}else R=p.uniforms;return R}function B(p,y){let R=d.get(y);return R!==void 0?++R.usedTimes:(R=new kg(i,y,p,s),h.push(R),d.set(y,R)),R}function S(p){if(--p.usedTimes===0){let y=h.indexOf(p);h[y]=h[h.length-1],h.pop(),d.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:A,acquireProgram:B,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:M}}function Vg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(l){let m=0;return l.isInstancedMesh&&(m+=2),l.isSkinnedMesh&&(m+=1),m}function o(l,m,x,b,g,f){let A=i[e];return A===void 0?(A={id:l.id,object:l,geometry:m,material:x,materialVariant:a(l),groupOrder:b,renderOrder:l.renderOrder,z:g,group:f},i[e]=A):(A.id=l.id,A.object=l,A.geometry=m,A.material=x,A.materialVariant=a(l),A.groupOrder=b,A.renderOrder=l.renderOrder,A.z=g,A.group=f),e++,A}function c(l,m,x,b,g,f,A){A.reversedDepth===!0&&(g=-g);let B=o(l,m,x,b,g,f);x.transmission>0?n.push(B):x.transparent===!0?s.push(B):t.push(B)}function h(l,m,x,b,g,f){let A=o(l,m,x,b,g,f);x.transmission>0?n.unshift(A):x.transparent===!0?s.unshift(A):t.unshift(A)}function d(l,m){t.length>1&&t.sort(l||Wg),n.length>1&&n.sort(m||Nh),s.length>1&&s.sort(m||Nh)}function u(){for(let l=e,m=i.length;l<m;l++){let x=i[l];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:d}}function qg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new dt};break;case"SpotLight":t={position:new se,direction:new se,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function Qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jg(i){let e=new Kg,t=Qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new se,r=new kt,a=new kt;function o(h){let d=0,u=0,l=0,m=0,x=0,b=0,g=0,f=0,A=0,B=0,S=0,T=0,M=0,p=0,y=0,R=0;h.sort(Yg);for(let G=0,W=h.length;G<W;G++){let O=h[G],I=O.color,q=O.intensity,$=O.distance,K=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ii?K=O.shadow.map.texture:K=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=I.r*q,u+=I.g*q,l+=I.b*q;else if(O.isSunLight){let ie=e.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,V=t.get(O);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[x]=V,n.sunShadowMap[x]=K;let he=J.getViewportCount();for(let be=0;be<he;be++)n.sunShadowMatrix[b+be]=J.getMatrix(be),n.sunShadowCascade[b+be]=J._cascadeData[be];b+=he,x++}n.sun[m]=ie,m++}else if(O.isDirectionalLight){let ie=e.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,V=t.get(O);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=O.shadow.matrix,T++}n.directional[g]=ie,g++}else if(O.isSpotLight){let ie=e.get(O);ie.position.setFromMatrixPosition(O.matrixWorld),ie.color.copy(I).multiplyScalar(q),ie.distance=$,ie.coneCos=Math.cos(O.angle),ie.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ie.decay=O.decay,n.spot[A]=ie;let J=O.shadow;if(O.map&&(n.spotLightMap[y]=O.map,y++,J.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[A]=J.matrix,O.castShadow){let V=t.get(O);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[A]=V,n.spotShadowMap[A]=K,p++}A++}else if(O.isRectAreaLight){let ie=e.get(O);ie.color.copy(I).multiplyScalar(q),ie.halfWidth.set(O.width*.5,0,0),ie.halfHeight.set(0,O.height*.5,0),n.rectArea[B]=ie,B++}else if(O.isPointLight){let ie=e.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),ie.distance=O.distance,ie.decay=O.decay,O.castShadow){let J=O.shadow,V=t.get(O);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[f]=V,n.pointShadowMap[f]=K,n.pointShadowMatrix[f]=O.shadow.matrix,M++}n.point[f]=ie,f++}else if(O.isHemisphereLight){let ie=e.get(O);ie.skyColor.copy(O.color).multiplyScalar(q),ie.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[S]=ie,S++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qe.LTC_FLOAT_1,n.rectAreaLTC2=Qe.LTC_FLOAT_2):(n.rectAreaLTC1=Qe.LTC_HALF_1,n.rectAreaLTC2=Qe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=l;let w=n.hash;(w.sunLength!==m||w.directionalLength!==g||w.pointLength!==f||w.spotLength!==A||w.rectAreaLength!==B||w.hemiLength!==S||w.numSunShadows!==x||w.numDirectionalShadows!==T||w.numPointShadows!==M||w.numSpotShadows!==p||w.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=g,n.spot.length=A,n.rectArea.length=B,n.point.length=f,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,w.sunLength=m,w.directionalLength=g,w.pointLength=f,w.spotLength=A,w.rectAreaLength=B,w.hemiLength=S,w.numSunShadows=x,w.numDirectionalShadows=T,w.numPointShadows=M,w.numSpotShadows=p,w.numSpotMaps=y,n.version=Xg++)}function c(h,d){let u=0,l=0,m=0,x=0,b=0,g=0,f=d.matrixWorldInverse;for(let A=0,B=h.length;A<B;A++){let S=h[A];if(S.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),u++}else if(S.isDirectionalLight){let T=n.directional[l];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),l++}else if(S.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),x++}else if(S.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function kh(i){let e=new jg(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,l)=>u.priority-l.priority||u.id-l.id)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Jg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new kh(i),e.set(s,[o])):r>=a.length?(o=new kh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,e0=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],t0=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Gh=new kt,lr=new se,kc=new se;function n0(i,e,t){let n=new Ei,s=new nt,r=new nt,a=new rt,o=new ca,c=new la,h={},d=t.maxTextureSize,u={[Fn]:nn,[nn]:Fn,[hn]:hn},l=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Zg,fragmentShader:$g}),m=l.clone();m.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ln(x,l),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let f=this.type;this.render=function(M,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Gl&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Vi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=f!==this.type;O&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=M.length;I<q;I++){let $=M[I],K=$.shadow;if(K===void 0){ut("WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ie=K.getFrameExtents();s.multiply(ie),r.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,K.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,K.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=J,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===bs){if($.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new tn(s.x,s.y,{format:Ii,type:gn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),K.map.texture.name=$.name+".shadowMap",K.map.depthTexture=new hi(s.x,s.y,Pn),K.map.depthTexture.name=$.name+".shadowMapDepth",K.map.depthTexture.format=Yn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ut,K.map.depthTexture.magFilter=Ut}else $.isPointLight?(K.map=new Ki(s.x),K.map.depthTexture=new qs(s.x,Wn)):(K.map=new tn(s.x,s.y),K.map.depthTexture=new hi(s.x,s.y,Wn)),K.map.depthTexture.name=$.name+".shadowMap",K.map.depthTexture.format=Yn,this.type===Js?(K.map.depthTexture.compareFunction=J?Mc:Ec,K.map.depthTexture.minFilter=zt,K.map.depthTexture.magFilter=zt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ut,K.map.depthTexture.magFilter=Ut);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let V=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();$.isPointLight!==!0&&K.updateMatrices($,y);let he=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:y.layers;for(let be=0;be<V;be++){let ke=K.getCamera(be);if($.isPointLight){let ee=K.camera,fe=K.matrix,Ce=$.distance||ee.far;Ce!==ee.far&&(ee.far=Ce,ee.updateProjectionMatrix()),lr.setFromMatrixPosition($.matrixWorld),ee.position.copy(lr),kc.copy(ee.position),kc.add(e0[be]),ee.up.copy(t0[be]),ee.lookAt(kc),ee.updateMatrixWorld(),fe.makeTranslation(-lr.x,-lr.y,-lr.z),Gh.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Gh,ee.coordinateSystem,ee.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,be),i.clear();else{be===0&&(i.setRenderTarget(K.map),i.clear());let ee=K.getViewport(be);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),W.viewport(a)}n=K.getFrustum(be),S(p,y,ke,$,he,this.type)}K.isPointLightShadow!==!0&&this.type===bs&&A(K,y),K.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(R,w,G)};function A(M,p){let y=e.update(b);l.defines.VSM_SAMPLES!==M.blurSamples&&(l.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,l.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new tn(s.x,s.y,{format:Ii,type:gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),l.uniforms.shadow_pass.value=M.map.depthTexture,l.uniforms.resolution.value.set(M.map.width,M.map.height),l.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,y,l,b,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,y,m,b,null)}function B(M,p,y,R){let w=null,G=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)w=G;else if(w=y.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let W=w.uuid,O=p.uuid,I=h[W];I===void 0&&(I={},h[W]=I);let q=I[O];q===void 0&&(q=w.clone(),I[O]=q,p.addEventListener("dispose",T)),w=q}if(w.visible=p.visible,w.wireframe=p.wireframe,R===bs?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:u[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let W=i.properties.get(w);W.light=y}return w}function S(M,p,y,R,w,G){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===bs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let I=e.update(M),q=M.material;if(Array.isArray(q)){let $=I.groups;for(let K=0,ie=$.length;K<ie;K++){let J=$[K],V=q[J.materialIndex];if(V&&V.visible){let he=B(M,V,R,G);M.onBeforeShadow(i,M,p,y,I,he,J),i.renderBufferDirect(y,null,I,he,M,J),M.onAfterShadow(i,M,p,y,I,he,J)}}}else if(q.visible){let $=B(M,q,R,G);M.onBeforeShadow(i,M,p,y,I,$,null),i.renderBufferDirect(y,null,I,$,M,null),M.onAfterShadow(i,M,p,y,I,$,null)}}let O=M.children;for(let I=0,q=O.length;I<q;I++)S(O[I],p,y,R,w,G)}function T(M){M.target.removeEventListener("dispose",T);for(let y in h){let R=h[y],w=M.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function i0(i,e){function t(){let L=!1,oe=new rt,ye=null,Ie=new rt(0,0,0,0);return{setMask:function(Ue){ye!==Ue&&!L&&(i.colorMask(Ue,Ue,Ue,Ue),ye=Ue)},setLocked:function(Ue){L=Ue},setClear:function(Ue,He,st,we,vt){vt===!0&&(Ue*=we,He*=we,st*=we),oe.set(Ue,He,st,we),Ie.equals(oe)===!1&&(i.clearColor(Ue,He,st,we),Ie.copy(oe))},reset:function(){L=!1,ye=null,Ie.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,ye=null,Ie=null,Ue=null;return{setReversed:function(He){if(oe!==He){let st=e.get("EXT_clip_control");He?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),oe=He;let we=Ue;Ue=null,this.setClear(we)}},getReversed:function(){return oe},setTest:function(He){He?Me(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(He){ye!==He&&!L&&(i.depthMask(He),ye=He)},setFunc:function(He){if(oe&&(He=mh[He]),Ie!==He){switch(He){case Wr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=He}},setLocked:function(He){L=He},setClear:function(He){Ue!==He&&(Ue=He,oe&&(He=1-He),i.clearDepth(He))},reset:function(){L=!1,ye=null,Ie=null,Ue=null,oe=!1}}}function s(){let L=!1,oe=null,ye=null,Ie=null,Ue=null,He=null,st=null,we=null,vt=null;return{setTest:function(Ze){L||(Ze?Me(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ze){oe!==Ze&&!L&&(i.stencilMask(Ze),oe=Ze)},setFunc:function(Ze,Ge,At){(ye!==Ze||Ie!==Ge||Ue!==At)&&(i.stencilFunc(Ze,Ge,At),ye=Ze,Ie=Ge,Ue=At)},setOp:function(Ze,Ge,At){(He!==Ze||st!==Ge||we!==At)&&(i.stencilOp(Ze,Ge,At),He=Ze,st=Ge,we=At)},setLocked:function(Ze){L=Ze},setClear:function(Ze){vt!==Ze&&(i.clearStencil(Ze),vt=Ze)},reset:function(){L=!1,oe=null,ye=null,Ie=null,Ue=null,He=null,st=null,we=null,vt=null}}}let r=new t,a=new n,o=new s,c={},h=new WeakMap,d={},u={},l={},m=new WeakMap,x=[],b=null,g=!1,f=null,A=null,B=null,S=null,T=null,M=null,p=null,y=new dt(0,0,0),R=0,w=!1,G=null,W=null,O=null,I=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ie=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=ie>=1):J.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=ie>=2);let V=null,he={},be=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),ee=new rt().fromArray(be),fe=new rt().fromArray(ke);function Ce(L,oe,ye,Ie){let Ue=new Uint8Array(4),He=i.createTexture();i.bindTexture(L,He),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<ye;st++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(oe+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return He}let Pe={};Pe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(ls),le(!1),ae(tc),Me(i.CULL_FACE),ve(Vi);function Me(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function Xe(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function pt(L,oe){return L===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===oe&&l[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),l[i.DRAW_FRAMEBUFFER]=oe,l[i.READ_FRAMEBUFFER]=oe,!0):l[L]===oe?!1:(i.bindFramebuffer(L,oe),l[L]=oe,!0)}function je(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),l[L]||null}function F(L,oe){let ye=x,Ie=!1;if(L){ye=m.get(oe),ye===void 0&&(ye=[],m.set(oe,ye));let Ue=L.textures;if(ye.length!==Ue.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let He=0,st=Ue.length;He<st;He++)ye[He]=i.COLOR_ATTACHMENT0+He;ye.length=Ue.length,Ie=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ye)}function k(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let X={[Di]:i.FUNC_ADD,[Hl]:i.FUNC_SUBTRACT,[zl]:i.FUNC_REVERSE_SUBTRACT};X[Vl]=i.MIN,X[rc]=i.MAX;let Ae={[Zs]:i.ZERO,[vn]:i.ONE,[Wl]:i.SRC_COLOR,[Ri]:i.SRC_ALPHA,[Yl]:i.SRC_ALPHA_SATURATE,[Xl]:i.DST_COLOR,[Kl]:i.DST_ALPHA,[ql]:i.ONE_MINUS_SRC_COLOR,[Sn]:i.ONE_MINUS_SRC_ALPHA,[ac]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[jl]:i.CONSTANT_COLOR,[Jl]:i.ONE_MINUS_CONSTANT_COLOR,[Zl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(L,oe,ye,Ie,Ue,He,st,we,vt,Ze){if(L===Vi){g===!0&&(Xe(i.BLEND),g=!1);return}if(g===!1&&(Me(i.BLEND),g=!0),L!==zn){if(L!==f||Ze!==w){if((A!==Di||T!==Di)&&(i.blendEquation(i.FUNC_ADD),A=Di,T=Di),Ze)switch(L){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",L);break}else switch(L){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",L);break}B=null,S=null,M=null,p=null,y.set(0,0,0),R=0,f=L,w=Ze}return}Ue=Ue||oe,He=He||ye,st=st||Ie,(oe!==A||Ue!==T)&&(i.blendEquationSeparate(X[oe],X[Ue]),A=oe,T=Ue),(ye!==B||Ie!==S||He!==M||st!==p)&&(i.blendFuncSeparate(Ae[ye],Ae[Ie],Ae[He],Ae[st]),B=ye,S=Ie,M=He,p=st),(we.equals(y)===!1||vt!==R)&&(i.blendColor(we.r,we.g,we.b,vt),y.copy(we),R=vt),f=L,w=!1}function De(L,oe){L.side===hn?Xe(i.CULL_FACE):Me(i.CULL_FACE);let ye=L.side===nn;oe&&(ye=!ye),le(ye),L.blending===_s&&L.transparent===!1?ve(Vi):ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ie=L.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(L){G!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),G=L)}function ae(L){L!==Ol?(Me(i.CULL_FACE),L!==W&&(L===tc?i.cullFace(i.BACK):L===kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),W=L}function xe(L){L!==O&&(K&&i.lineWidth(L),O=L)}function Le(L,oe,ye){L?(Me(i.POLYGON_OFFSET_FILL),(I!==oe||q!==ye)&&(I=oe,q=ye,a.getReversed()&&(oe=-oe,ye=-ye),i.polygonOffset(oe,ye))):Xe(i.POLYGON_OFFSET_FILL)}function P(L){L?Me(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function ge(L){L===void 0&&(L=i.TEXTURE0+$-1),V!==L&&(i.activeTexture(L),V=L)}function D(L,oe,ye){ye===void 0&&(V===null?ye=i.TEXTURE0+$-1:ye=V);let Ie=he[ye];Ie===void 0&&(Ie={type:void 0,texture:void 0},he[ye]=Ie),(Ie.type!==L||Ie.texture!==oe)&&(V!==ye&&(i.activeTexture(ye),V=ye),i.bindTexture(L,oe||Pe[L]),Ie.type=L,Ie.texture=oe)}function z(){let L=he[V];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function j(){try{i.texSubImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function U(){try{i.texSubImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){ht("WebGLState:",L)}}function _e(){try{i.texImage3D(...arguments)}catch(L){ht("WebGLState:",L)}}function pe(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Be(L,oe){u[L]!==oe&&(i.pixelStorei(L,oe),u[L]=oe)}function Re(L){ee.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function de(L){fe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),fe.copy(L))}function ue(L,oe){let ye=h.get(oe);ye===void 0&&(ye=new WeakMap,h.set(oe,ye));let Ie=ye.get(L);Ie===void 0&&(Ie=i.getUniformBlockIndex(oe,L.name),i.uniformBlockBinding(oe,Ie,Ie),ye.set(L,Ie))}function Fe(L,oe,ye){let Ue=h.get(oe).get(L);c[Ue]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,ye),c[Ue]=ye)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},V=null,he={},l={},c={},m=new WeakMap,x=[],b=null,g=!1,f=null,A=null,B=null,S=null,T=null,M=null,p=null,y=new dt(0,0,0),R=0,w=!1,G=null,W=null,O=null,I=null,q=null,ee.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Xe,bindFramebuffer:pt,getBoundFramebuffer:je,drawBuffers:F,useProgram:k,setBlending:ve,setMaterial:De,setFlipSided:le,setCullFace:ae,setLineWidth:xe,setPolygonOffset:Le,setScissorTest:P,activeTexture:ge,bindTexture:D,unbindTexture:z,compressedTexImage2D:re,compressedTexImage3D:E,texImage2D:Y,texImage3D:_e,pixelStorei:Be,getParameter:pe,updateUBOMapping:ue,uniformBlockBinding:Fe,texStorage2D:C,texStorage3D:v,texSubImage2D:j,texSubImage3D:U,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Re,viewport:de,reset:Ve}}function s0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new nt,d=new WeakMap,u=new Set,l,m=new WeakMap,x=new Set,b=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,v){return g?new OffscreenCanvas(C,v):ds("canvas")}function A(C,v,Y){let _e=1,pe=me(C);if((pe.width>Y||pe.height>Y)&&(_e=Y/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Be=Math.floor(_e*pe.width),Re=Math.floor(_e*pe.height);l===void 0&&(l=f(Be,Re));let de=v?f(Be,Re):l;return de.width=Be,de.height=Re,de.getContext("2d").drawImage(C,0,0,Be,Re),ut("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Be+"x"+Re+")."),de}else return"data"in C&&ut("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),C;return C}function B(C){return C.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,v,Y,_e,pe,Be=!1){if(C!==null){if(i[C]!==void 0)return i[C];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Re;_e&&(Re=e.get("EXT_texture_norm16"),Re||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=v;if(v===i.RED&&(Y===i.FLOAT&&(de=i.R32F),Y===i.HALF_FLOAT&&(de=i.R16F),Y===i.UNSIGNED_BYTE&&(de=i.R8),Y===i.UNSIGNED_SHORT&&Re&&(de=Re.R16_EXT),Y===i.SHORT&&Re&&(de=Re.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(de=i.R8UI),Y===i.UNSIGNED_SHORT&&(de=i.R16UI),Y===i.UNSIGNED_INT&&(de=i.R32UI),Y===i.BYTE&&(de=i.R8I),Y===i.SHORT&&(de=i.R16I),Y===i.INT&&(de=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(de=i.RG32F),Y===i.HALF_FLOAT&&(de=i.RG16F),Y===i.UNSIGNED_BYTE&&(de=i.RG8),Y===i.UNSIGNED_SHORT&&Re&&(de=Re.RG16_EXT),Y===i.SHORT&&Re&&(de=Re.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(de=i.RG8UI),Y===i.UNSIGNED_SHORT&&(de=i.RG16UI),Y===i.UNSIGNED_INT&&(de=i.RG32UI),Y===i.BYTE&&(de=i.RG8I),Y===i.SHORT&&(de=i.RG16I),Y===i.INT&&(de=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(de=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(de=i.RGB16UI),Y===i.UNSIGNED_INT&&(de=i.RGB32UI),Y===i.BYTE&&(de=i.RGB8I),Y===i.SHORT&&(de=i.RGB16I),Y===i.INT&&(de=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),Y===i.UNSIGNED_INT&&(de=i.RGBA32UI),Y===i.BYTE&&(de=i.RGBA8I),Y===i.SHORT&&(de=i.RGBA16I),Y===i.INT&&(de=i.RGBA32I)),v===i.RGB&&(Y===i.UNSIGNED_SHORT&&Re&&(de=Re.RGB16_EXT),Y===i.SHORT&&Re&&(de=Re.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),v===i.RGBA){let ue=Be?Os:Ct.getTransfer(pe);Y===i.FLOAT&&(de=i.RGBA32F),Y===i.HALF_FLOAT&&(de=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(de=ue===Rt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Re&&(de=Re.RGBA16_EXT),Y===i.SHORT&&Re&&(de=Re.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function p(C,v){let Y;return C?v===null||v===Wn||v===Wi?Y=i.DEPTH24_STENCIL8:v===Pn?Y=i.DEPTH32F_STENCIL8:v===ys&&(Y=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===Wi?Y=i.DEPTH_COMPONENT24:v===Pn?Y=i.DEPTH_COMPONENT32F:v===ys&&(Y=i.DEPTH_COMPONENT16),Y}function y(C,v){return B(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ut&&C.minFilter!==zt?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function R(C){let v=new WeakRef(C);n.get(C).__ref=v,x.add(v),b.register(C,v,v)}function w(C){let v=n.get(C).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function G(C){O(C.target)}function W(C){I(C.target)}function O(C){C.removeEventListener("dispose",G),w(C),$(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",W),w(C),ie(C)}function q(){for(let C of x){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):O(v))}x.clear(),u.clear()}function $(C){let v=n.get(C);if(v.__webglInit===void 0)return;let Y=C.source,_e=m.get(Y);if(_e){let pe=_e[v.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&K(C),Object.keys(_e).length===0&&m.delete(Y)}n.remove(C)}function K(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let Y=C.source,_e=m.get(Y);delete _e[v.__cacheKey],a.memory.textures--}function ie(C){let v=n.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&O(Y),C.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(v.__webglFramebuffer[pe]))for(let Be=0;Be<v.__webglFramebuffer[pe].length;Be++)i.deleteFramebuffer(v.__webglFramebuffer[pe][Be]);else i.deleteFramebuffer(v.__webglFramebuffer[pe]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[pe])}else{if(Array.isArray(v.__webglFramebuffer))for(let pe=0;pe<v.__webglFramebuffer.length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[pe]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let pe=0;pe<v.__webglColorRenderbuffer.length;pe++)v.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[pe]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let _e=C.textures;for(let pe=0,Be=_e.length;pe<Be;pe++){let Re=n.get(_e[pe]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(_e[pe])}n.remove(C)}let J=0;function V(){J=0}function he(){return J}function be(C){J=C}function ke(){let C=J;return C>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,C}function ee(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function fe(C,v){let Y=n.get(C);if(C.isVideoTexture&&U(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let _e=C.image;if(_e===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,C,v);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function Ce(C,v){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ve(Y,C,v);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function Pe(C,v){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ve(Y,C,v);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function Me(C,v){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){De(Y,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let Xe={[Jr]:i.REPEAT,[cn]:i.CLAMP_TO_EDGE,[hs]:i.MIRRORED_REPEAT},pt={[Ut]:i.NEAREST,[Ma]:i.NEAREST_MIPMAP_NEAREST,[mc]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},je={[ah]:i.NEVER,[wc]:i.ALWAYS,[oh]:i.LESS,[Ec]:i.LEQUAL,[ch]:i.EQUAL,[Mc]:i.GEQUAL,[lh]:i.GREATER,[hh]:i.NOTEQUAL};function F(C,v){let Y=v.magFilter,_e=v.minFilter;if(v.type===Pn&&v.format!==Yn&&v.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((Y!==Ut||_e!==Ut&&_e!==Ma)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ut,_e=_e!==Ut&&_e!==zt&&v.mipmaps.length>0?Ma:Ut),i.texParameteri(C,i.TEXTURE_WRAP_S,Xe[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xe[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xe[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pt[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pt[_e]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,je[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ut||v.minFilter!==mc&&v.minFilter!==Vn||v.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function k(C,v){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",G),R(v));let _e=v.source,pe=m.get(_e);pe===void 0&&(pe={},m.set(_e,pe));let Be=ee(v);if(Be!==C.__cacheKey){pe[Be]===void 0&&(pe[Be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),pe[Be].usedTimes++;let Re=pe[C.__cacheKey];Re!==void 0&&(pe[C.__cacheKey].usedTimes--,Re.usedTimes===0&&K(v)),C.__cacheKey=Be,C.__webglTexture=pe[Be].texture}return Y}function X(C,v,Y){return Math.floor(Math.floor(C/Y)/v)}function Ae(C,v,Y,_e){let Be=C.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Y,_e,v.data);else{Be.sort((Ve,L)=>Ve.start-L.start);let Re=0;for(let Ve=1;Ve<Be.length;Ve++){let L=Be[Re],oe=Be[Ve],ye=L.start+L.count,Ie=X(oe.start,v.width,4),Ue=X(L.start,v.width,4);oe.start<=ye+1&&Ie===Ue&&X(oe.start+oe.count-1,v.width,4)===Ie?L.count=Math.max(L.count,oe.start+oe.count-L.start):(++Re,Be[Re]=oe)}Be.length=Re+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ve=0,L=Be.length;Ve<L;Ve++){let oe=Be[Ve],ye=Math.floor(oe.start/4),Ie=Math.ceil(oe.count/4),Ue=ye%v.width,He=Math.floor(ye/v.width),st=Ie,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Ue,He,st,we,Y,_e,v.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function ve(C,v,Y){let _e=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=k(C,v),Be=v.source;t.bindTexture(_e,C.__webglTexture,i.TEXTURE0+Y);let Re=n.get(Be);if(Be.version!==Re.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let we=Ct.getPrimaries(Ct.workingColorSpace),vt=v.colorSpace===Ln?null:Ct.getPrimaries(v.colorSpace),Ze=v.colorSpace===Ln||we===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ue=A(v.image,!1,s.maxTextureSize);ue=ce(v,ue);let Fe=r.convert(v.format,v.colorSpace),Ve=r.convert(v.type),L=M(v.internalFormat,Fe,Ve,v.normalized,v.colorSpace,v.isVideoTexture);F(_e,v);let oe,ye=v.mipmaps,Ie=v.isVideoTexture!==!0,Ue=Re.__version===void 0||pe===!0,He=Be.dataReady,st=y(v,ue);if(v.isDepthTexture)L=p(v.format===Zn,v.type),Ue&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,L,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,L,ue.width,ue.height,0,Fe,Ve,null));else if(v.isDataTexture)if(ye.length>0){Ie&&Ue&&t.texStorage2D(i.TEXTURE_2D,st,L,ye[0].width,ye[0].height);for(let we=0,vt=ye.length;we<vt;we++)oe=ye[we],Ie?He&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,oe.width,oe.height,Fe,Ve,oe.data):t.texImage2D(i.TEXTURE_2D,we,L,oe.width,oe.height,0,Fe,Ve,oe.data);v.generateMipmaps=!1}else Ie?(Ue&&t.texStorage2D(i.TEXTURE_2D,st,L,ue.width,ue.height),He&&Ae(v,ue,Fe,Ve)):t.texImage2D(i.TEXTURE_2D,0,L,ue.width,ue.height,0,Fe,Ve,ue.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ie&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,L,ye[0].width,ye[0].height,ue.depth);for(let we=0,vt=ye.length;we<vt;we++)if(oe=ye[we],v.format!==An)if(Fe!==null)if(Ie){if(He)if(v.layerUpdates.size>0){let Ze=Fc(oe.width,oe.height,v.format,v.type);for(let Ge of v.layerUpdates){let At=oe.data.subarray(Ge*Ze/oe.data.BYTES_PER_ELEMENT,(Ge+1)*Ze/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Ge,oe.width,oe.height,1,Fe,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,oe.width,oe.height,ue.depth,Fe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,L,oe.width,oe.height,ue.depth,0,oe.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,oe.width,oe.height,ue.depth,Fe,Ve,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,L,oe.width,oe.height,ue.depth,0,Fe,Ve,oe.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ie&&Ue&&t.texStorage2D(i.TEXTURE_2D,st,L,ye[0].width,ye[0].height);for(let we=0,vt=ye.length;we<vt;we++)oe=ye[we],v.format!==An?Fe!==null?Ie?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,oe.width,oe.height,Fe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,we,L,oe.width,oe.height,0,oe.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?He&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,oe.width,oe.height,Fe,Ve,oe.data):t.texImage2D(i.TEXTURE_2D,we,L,oe.width,oe.height,0,Fe,Ve,oe.data)}else if(v.isDataArrayTexture)if(Ie){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,L,ue.width,ue.height,ue.depth),He)if(v.layerUpdates.size>0){let we=Fc(ue.width,ue.height,v.format,v.type);for(let vt of v.layerUpdates){let Ze=ue.data.subarray(vt*we/ue.data.BYTES_PER_ELEMENT,(vt+1)*we/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,ue.width,ue.height,1,Fe,Ve,Ze)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Fe,Ve,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,ue.width,ue.height,ue.depth,0,Fe,Ve,ue.data);else if(v.isData3DTexture)Ie?(Ue&&t.texStorage3D(i.TEXTURE_3D,st,L,ue.width,ue.height,ue.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Fe,Ve,ue.data)):t.texImage3D(i.TEXTURE_3D,0,L,ue.width,ue.height,ue.depth,0,Fe,Ve,ue.data);else if(v.isFramebufferTexture){if(Ue)if(Ie)t.texStorage2D(i.TEXTURE_2D,st,L,ue.width,ue.height);else{let we=ue.width,vt=ue.height;for(let Ze=0;Ze<st;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,L,we,vt,0,Fe,Ve,null),we>>=1,vt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let we=i.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==we){we.appendChild(ue),u.add(v),we.onpaint=At=>{let Ht=At.changedElements;for(let yn of u)Ht.includes(yn.image)&&(yn.needsUpdate=!0)},we.requestPaint();return}let vt;try{vt=we.getElementImageDefaultSize(ue)}catch(At){if(At.name!=="InvalidStateError")throw At;we.requestPaint();return}let Ze=Math.ceil(vt.width),Ge=Math.ceil(vt.height);if(Ze===0||Ge===0)return;(Ue||C.__width!==Ze||C.__height!==Ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ze,Ge,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ze,C.__height=Ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:Ze,height:Ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Ie&&Ue){let we=me(ye[0]);t.texStorage2D(i.TEXTURE_2D,st,L,we.width,we.height)}for(let we=0,vt=ye.length;we<vt;we++)oe=ye[we],Ie?He&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Fe,Ve,oe):t.texImage2D(i.TEXTURE_2D,we,L,Fe,Ve,oe);v.generateMipmaps=!1}else if(Ie){if(Ue){let we=me(ue);t.texStorage2D(i.TEXTURE_2D,st,L,we.width,we.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,Ve,ue)}else t.texImage2D(i.TEXTURE_2D,0,L,Fe,Ve,ue);B(v)&&v.mipmapsAutoUpdate===!0&&S(_e),Re.__version=Be.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function De(C,v,Y){if(v.image.length!==6)return;let _e=k(C,v),pe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let Be=n.get(pe);if(pe.version!==Be.__version||_e===!0){t.activeTexture(i.TEXTURE0+Y);let Re=Ct.getPrimaries(Ct.workingColorSpace),de=v.colorSpace===Ln?null:Ct.getPrimaries(v.colorSpace),ue=v.colorSpace===Ln||Re===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ve=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Ge=0;Ge<6;Ge++)!Fe&&!Ve?L[Ge]=A(v.image[Ge],!0,s.maxCubemapSize):L[Ge]=Ve?v.image[Ge].image:v.image[Ge],L[Ge]=ce(v,L[Ge]);let oe=L[0],ye=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),Ue=M(v.internalFormat,ye,Ie,v.normalized,v.colorSpace),He=v.isVideoTexture!==!0,st=Be.__version===void 0||_e===!0,we=pe.dataReady,vt=y(v,oe);F(i.TEXTURE_CUBE_MAP,v);let Ze;if(v.isDepthTexture){if(Ue=p(v.format===Zn,v.type),st)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,oe.width,oe.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,oe.width,oe.height,0,ye,Ie,null)}else if(Fe){He&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ue,oe.width,oe.height);for(let Ge=0;Ge<6;Ge++){Ze=L[Ge].mipmaps;for(let At=0;At<Ze.length;At++){let Ht=Ze[At];v.format!==An?ye!==null?He?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,0,0,Ht.width,Ht.height,ye,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,Ue,Ht.width,Ht.height,0,Ht.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,0,0,Ht.width,Ht.height,ye,Ie,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,Ue,Ht.width,Ht.height,0,ye,Ie,Ht.data)}}}else{if(Ze=v.mipmaps,He&&st){Ze.length>0&&vt++;let Ge=me(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Ue,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Ve){He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,L[Ge].width,L[Ge].height,ye,Ie,L[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,L[Ge].width,L[Ge].height,0,ye,Ie,L[Ge].data);for(let At=0;At<Ze.length;At++){let yn=Ze[At].image[Ge].image;He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,0,0,yn.width,yn.height,ye,Ie,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,Ue,yn.width,yn.height,0,ye,Ie,yn.data)}}else{He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ye,Ie,L[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,ye,Ie,L[Ge]);for(let At=0;At<Ze.length;At++){let Ht=Ze[At];He?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,0,0,ye,Ie,Ht.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,Ue,ye,Ie,Ht.image[Ge])}}}B(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Be.__version=pe.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function le(C,v,Y,_e,pe,Be){let Re=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),ue=M(Y.internalFormat,Re,de,Y.normalized,Y.colorSpace),Fe=n.get(v),Ve=n.get(Y);if(Ve.__renderTarget=v,!Fe.__hasExternalTextures){let L=Math.max(1,v.width>>Be),oe=Math.max(1,v.height>>Be);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Be,ue,L,oe,v.depth,0,Re,de,null):t.texImage2D(pe,Be,ue,L,oe,0,Re,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),j(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,Ve.__webglTexture,0,E(v)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,Ve.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(C,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let _e=v.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,Be=p(v.stencilBuffer,pe),Re=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;j(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E(v),Be,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,E(v),Be,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Be,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,C)}else{let _e=v.textures;for(let pe=0;pe<_e.length;pe++){let Be=_e[pe],Re=r.convert(Be.format,Be.colorSpace),de=r.convert(Be.type),ue=M(Be.internalFormat,Re,de,Be.normalized,Be.colorSpace);j(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E(v),ue,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,E(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,v,Y){let _e=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(v.depthTexture);pe.__renderTarget=v;let Be=_e?v.depthTexture.image[0]:v.depthTexture.image;(!pe.__webglTexture||Be.width!==v.width||Be.height!==v.height)&&(Be.width=v.width,Be.height=v.height,v.depthTexture.needsUpdate=!0),_e?Me(v.depthTexture,0):fe(v.depthTexture,0);let Re=pe.__webglTexture,de=E(v),ue=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Fe=v.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yn)j(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ue,Re,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ue,Re,0);else if(v.depthTexture.format===Zn)j(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ue,Re,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ue,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(C){let v=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let _e=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),_e){let pe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),v.__depthDisposeCallback=pe}v.__boundDepthTexture=_e}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(Y)for(let _e=0;_e<6;_e++)xe(v.__webglFramebuffer[_e],C,_e);else C.texture.mipmaps.length>0?xe(v.__webglFramebuffer[0],C,0):xe(v.__webglFramebuffer,C,0);else if(Y){v.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[_e]),v.__webglDepthbuffer[_e]===void 0)v.__webglDepthbuffer[_e]=i.createRenderbuffer(),ae(v.__webglDepthbuffer[_e],C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=v.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Be)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ae(v.__webglDepthbuffer,C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(C,v,Y){let _e=n.get(C);v!==void 0&&le(_e.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Le(C)}function ge(C){let v=C.texture,Y=n.get(C),_e=n.get(v);C.addEventListener("dispose",W),R(C);let pe=C.textures,Be=C.isWebGLCubeRenderTarget===!0,Re=pe.length>1;if(Re||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=v.version,a.memory.textures++),Be){Y.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps.length>0){Y.__webglFramebuffer[de]=[];for(let ue=0;ue<v.mipmaps.length;ue++)Y.__webglFramebuffer[de][ue]=i.createFramebuffer()}else Y.__webglFramebuffer[de]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)Y.__webglFramebuffer[de]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Re)for(let de=0,ue=pe.length;de<ue;de++){let Fe=n.get(pe[de]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&j(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let de=0;de<pe.length;de++){let ue=pe[de];Y.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[de]);let Fe=r.convert(ue.format,ue.colorSpace),Ve=r.convert(ue.type),L=M(ue.internalFormat,Fe,Ve,ue.normalized,ue.colorSpace,C.isXRRenderTarget===!0),oe=E(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Y.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),F(i.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps.length>0)for(let ue=0;ue<v.mipmaps.length;ue++)le(Y.__webglFramebuffer[de][ue],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ue);else le(Y.__webglFramebuffer[de],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);B(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let de=0,ue=pe.length;de<ue;de++){let Fe=pe[de],Ve=n.get(Fe),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ve.__webglTexture),F(L,Fe),le(Y.__webglFramebuffer,C,Fe,i.COLOR_ATTACHMENT0+de,L,0),B(Fe)&&S(L)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,_e.__webglTexture),F(de,v),v.mipmaps.length>0)for(let ue=0;ue<v.mipmaps.length;ue++)le(Y.__webglFramebuffer[ue],C,v,i.COLOR_ATTACHMENT0,de,ue);else le(Y.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,de,0);B(v)?S(de):v.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Le(C)}function D(C){let v=C.textures;for(let Y=0,_e=v.length;Y<_e;Y++){let pe=v[Y];if(B(pe)&&pe.mipmapsAutoUpdate===!0){let Be=T(C),Re=n.get(pe).__webglTexture;t.bindTexture(Be,Re),S(Be),t.unbindTexture()}}}let z=[];function re(C){if(C.samples>0){if(j(C)===!1){let v=C.textures,Y=C.width,_e=C.height,pe=i.COLOR_BUFFER_BIT,Be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(C),de=v.length>1;if(de)for(let Fe=0;Fe<v.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Fe=0;Fe<v.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Fe]);let Ve=n.get(v[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,Y,_e,0,0,Y,_e,pe,i.NEAREST),c===!0&&(z.length=0,z.push(i.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&z.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Fe=0;Fe<v.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Fe]);let Ve=n.get(v[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function E(C){return Math.min(s.maxSamples,C.samples)}function j(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function U(C){let v=a.render.frame;d.get(C)!==v&&(d.set(C,v),C.update())}function ce(C,v){let Y=C.colorSpace,_e=C.format,pe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Ns&&Y!==Ln&&(Ct.getTransfer(Y)===Rt?(_e!==An||pe!==xn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",Y)),v}function me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=ke,this.resetTextureUnits=V,this.getTextureUnits=he,this.setTextureUnits=be,this.setTexture2D=fe,this.setTexture2DArray=Ce,this.setTexture3D=Pe,this.setTextureCube=Me,this.rebindTextures=P,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=le,this.useMultisampledRTT=j,this.dispose=q}function r0(i,e){function t(n,s=Ln){let r,a=Ct.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===vc)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===_c)return i.RGB;if(n===An)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Fa||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Ua||n===Na||n===Oa||n===ka||n===ar||n===Ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Ua)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return r.COMPRESSED_R11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ar)return r.COMPRESSED_RG11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ha||n===za||n===Va||n===Wa||n===qa||n===Ka||n===Qa||n===Xa||n===Ya||n===ja||n===Ja||n===Za||n===$a||n===eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===to)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===or||n===ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var a0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o0=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:a0,fragmentShader:o0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,d=null,u=null,l=null,m=null,x=null,b=typeof XRWebGLBinding<"u",g=new Qc,f={},A=t.getContextAttributes(),B=null,S=null,T=[],M=[],p=new nt,y=null,R=null,w=new dn;w.viewport=new rt;let G=new dn;G.viewport=new rt;let W=[w,G],O=new ya,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let fe=T[ee];return fe===void 0&&(fe=new ms,T[ee]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ee){let fe=T[ee];return fe===void 0&&(fe=new ms,T[ee]=fe),fe.getGripSpace()},this.getHand=function(ee){let fe=T[ee];return fe===void 0&&(fe=new ms,T[ee]=fe),fe.getHandSpace()};function $(ee){let fe=M.indexOf(ee.inputSource);if(fe===-1)return;let Ce=T[fe];Ce!==void 0&&(Ce.update(ee.inputSource,ee.frame,h||a),Ce.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<T.length;ee++){let fe=M[ee];fe!==null&&(M[ee]=null,T[ee].disconnect(fe))}I=null,q=null,g.reset();for(let ee in f)delete f[ee];if(e.setRenderTarget(B),m=null,l=null,u=null,s=null,S=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),R!==null){let ee=R.camera;ee.fov=R.fov,ee.zoom=R.zoom,ee.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return l!==null?l:m},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(B=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ie),A.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Pe=null,Me=null;A.depth&&(Me=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=A.stencil?Zn:Yn,Pe=A.stencil?Wi:Wn);let Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),l=u.createProjectionLayer(Xe),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),S=new tn(l.textureWidth,l.textureHeight,{format:An,type:xn,depthTexture:new hi(l.textureWidth,l.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let Ce={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new tn(m.framebufferWidth,m.framebufferHeight,{format:An,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(ee){for(let fe=0;fe<ee.removed.length;fe++){let Ce=ee.removed[fe],Pe=M.indexOf(Ce);Pe>=0&&(M[Pe]=null,T[Pe].disconnect(Ce))}for(let fe=0;fe<ee.added.length;fe++){let Ce=ee.added[fe],Pe=M.indexOf(Ce);if(Pe===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=M.length){M.push(Ce),Pe=Xe;break}else if(M[Xe]===null){M[Xe]=Ce,Pe=Xe;break}if(Pe===-1)break}let Me=T[Pe];Me&&Me.connect(Ce)}}function J(ee,fe){fe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(fe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let fe=ee.near,Ce=ee.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),O.near=G.near=w.near=fe,O.far=G.far=w.far=Ce,(I!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,q=O.far),O.layers.mask=ee.layers.mask|6,w.layers.mask=O.layers.mask&-5,G.layers.mask=O.layers.mask&-3;let Pe=ee.parent,Me=O.cameras;J(O,Pe);for(let Xe=0;Xe<Me.length;Xe++)J(Me[Xe],Pe);O.projectionMatrix.copy(w.projectionMatrix),O.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&ee.isPerspectiveCamera&&(R={camera:ee,fov:ee.fov,zoom:ee.zoom}),V(ee,O,Pe)};function V(ee,fe,Ce){Ce===null?ee.matrix.copy(fe.matrixWorld):(ee.matrix.copy(Ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(fe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=$r*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(l===null&&m===null))return c},this.setFoveation=function(ee){c=ee,l!==null&&(l.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(ee){return f[ee]};let he=null;function be(ee,fe){if(d=fe.getViewerPose(h||a),x=fe,d!==null){let Ce=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Pe=!1;Ce.length!==O.cameras.length&&(O.cameras.length=0,Pe=!0);for(let je=0;je<Ce.length;je++){let F=Ce[je],k=null;if(m!==null)k=m.getViewport(F);else{let Ae=u.getViewSubImage(l,F);k=Ae.viewport,je===0&&(e.setRenderTargetTextures(S,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(S))}let X=W[je];X===void 0&&(X=new dn,X.layers.enable(je),X.viewport=new rt,W[je]=X),X.matrix.fromArray(F.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(F.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(k.x,k.y,k.width,k.height),je===0&&(O.matrix.copy(X.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pe===!0&&O.cameras.push(X)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let je=u.getDepthInformation(Ce[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<Ce.length;je++){let F=Ce[je].camera;if(F){let k=f[F];k||(k=new Ks,f[F]=k);let X=u.getCameraImage(F);k.sourceTexture=X}}}}for(let Ce=0;Ce<T.length;Ce++){let Pe=M[Ce],Me=T[Ce];Pe!==null&&Me!==void 0&&Me.update(Pe,fe,h||a)}he&&he(ee,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let ke=new Hh;ke.setAnimationLoop(be),this.setAnimationLoop=function(ee){he=ee},this.dispose=function(){}}},c0=new kt,Jh=new ft;Jh.set(-1,0,0,0,1,0,0,0,1);function l0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Tc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,A,B,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),l(g,f),f.isMeshPhysicalMaterial&&m(g,f,S)):f.isMeshMatcapMaterial?(r(g,f),x(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),b(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,A,B):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===nn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===nn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let A=e.get(f),B=A.envMap,S=A.envMapRotation;B&&(g.envMap.value=B,g.envMapRotation.value.setFromMatrix4(c0.makeRotationFromEuler(S)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jh),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,A,B){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*A,g.scale.value=B*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function l(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,A){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===nn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function b(g,f){let A=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h0(i,e,t,n){let s={},r={};function a(A,B){let S=B.program;n.uniformBlockBinding(A,S,s[A.id])}function o(A,B){let S=s[A.id];S===void 0&&(x(A),S=c(A),s[A.id]=S,A.addEventListener("dispose",g));let T=B.program;n.updateUBOMapping(A,T);let M=e.render.frame;r[A.id]!==M&&(h(A),r[A.id]=M)}function c(A){let B=i.createBuffer(),S=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function h(A){let B=s[A.id],S=A.uniforms,T=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let M=0,p=S.length;M<p;M++){let y=S[M];if(Array.isArray(y))for(let R=0,w=y.length;R<w;R++)d(y[R],M,R,T);else d(y,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,B,S,T){if(l(A,B,S,T)===!0){let M=A.__offset,p=A.value;if(Array.isArray(p)){let y=0;for(let R=0;R<p.length;R++){let w=p[R],G=b(w,!0);u(w,A.__data,y),y+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,A.__data)}}function u(A,B,S){typeof A=="number"||typeof A=="boolean"?B[S]=A:A.isMatrix3?(B[S]=A.elements[0],B[S+1]=A.elements[1],B[S+2]=A.elements[2],B[S+3]=0,B[S+4]=A.elements[3],B[S+5]=A.elements[4],B[S+6]=A.elements[5],B[S+7]=0,B[S+8]=A.elements[6],B[S+9]=A.elements[7],B[S+10]=A.elements[8],B[S+11]=0):ArrayBuffer.isView(A)?B.set(A.subarray(0,B.length-S),S):A.toArray(B,S)}function l(A,B,S,T){let M=A.value,p=B+"_"+S;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let y=T[p],R=!1;for(let w=0;w<M.length;w++)m(M[w],y,w)===!0&&(R=!0);return R}return m(M,T,p)}function m(A,B,S){if(B[S]===void 0)return typeof A=="number"||typeof A=="boolean"?B[S]=A:ArrayBuffer.isView(A)?B[S]=A.slice():B[S]=A.clone(),!0;{let T=B[S];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return B[S]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(T.equals(A)===!1)return T.copy(A),!0}}return!1}function x(A){let B=A.uniforms,S=0,T=16;for(let p=0,y=B.length;p<y;p++){let R=Array.isArray(B[p])?B[p]:[B[p]];for(let w=0,G=R.length;w<G;w++){let W=R[w],O=Array.isArray(W.value)?W.value:[W.value],I=Array.isArray(B[p])||Array.isArray(W.value),q=S;for(let K=0,ie=O.length;K<ie;K++){let J=O[K],V=b(J,I),he=S%T,be=he%V.boundary,ke=he+be;S+=be,ke!==0&&T-ke<V.storage&&(S+=T-ke),K===0&&(q=S),S+=V.storage}let $=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new $((S-q)/Float32Array.BYTES_PER_ELEMENT),W.__offset=q}}let M=S%T;return M>0&&(S+=T-M),A.__size=S,A.__cache={},this}function b(A,B){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=16,S.storage=48):A.isMatrix4?(S.boundary=16,S.storage=64):A.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(S.boundary=16,S.storage=A.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",A),B===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(A){let B=A.target;B.removeEventListener("dispose",g),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:f}}var u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function d0(){return $n===null&&($n=new sa(u0,16,16,Ii,gn),$n.name="DFG_LUT",$n.minFilter=zt,$n.magFilter=zt,$n.wrapS=cn,$n.wrapT=cn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var po=class{constructor(e={}){let{canvas:t=dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:l=!1,outputBufferType:m=xn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=m,g=new Set([Da,Ta,Ba]),f=new Set([xn,Wn,ys,Wi,Ca,Sa]),A=new Uint32Array(4),B=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,p=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,G=!1,W=null,O=null,I=null,q=null;this._outputColorSpace=en;let $=0,K=0,ie=null,J=-1,V=null,he=new rt,be=new rt,ke=null,ee=new dt(0),fe=0,Ce=t.width,Pe=t.height,Me=1,Xe=null,pt=null,je=new rt(0,0,Ce,Pe),F=new rt(0,0,Ce,Pe),k=!1,X=new Ei,Ae=new ra,ve=!1,De=!1,le=new kt,ae=new se,xe=new rt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function ge(){return ie===null?Me:1}let D=n;function z(_,H){return t.getContext(_,H)}let re,E,j,U,ce,me,C,v,Y,_e,pe,Be,Re,de,ue,Fe,Ve,L,oe,ye,Ie,Ue,He;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),D===null){let H="webgl2";if(D=z(H,_),D===null)throw z(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(_){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ht("WebGLRenderer: "+_.message),_}function st(){re=new Em(D),re.init(),Ie=new r0(D,re),E=new dm(D,re,e,Ie),j=new i0(D,re),E.reversedDepthBuffer&&l&&j.buffers.depth.setReversed(!0),O=D.createFramebuffer(),I=D.createFramebuffer(),q=D.createFramebuffer(),U=new Cm(D),ce=new Vg,me=new s0(D,re,j,ce,E,Ie,U),C=new ym(w),v=new Md(D),Ue=new hm(D,v),Y=new Mm(D,v,U,Ue),_e=new Bm(D,Y,v,Ue,U),L=new Sm(D,E,me),ue=new fm(ce),pe=new zg(w,C,re,E,Ue,ue),Be=new l0(w,ce),Re=new qg,de=new Jg(re),Ve=new lm(w,C,j,_e,x,c),Fe=new n0(w,_e,E),He=new h0(D,U,E,j),oe=new um(D,re,U),ye=new wm(D,re,U),U.programs=pe.programs,w.capabilities=E,w.extensions=re,w.properties=ce,w.renderLists=Re,w.shadowMap=Fe,w.state=j,w.info=U}b!==xn&&(R=new Dm(b,t.width,t.height,o,s,r));let we=new Xc(w,D);this.xr=we,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=re.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=re.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(_){_===void 0||_===Me||(Me=_,this.setSize(Ce,Pe,!1))},this.getSize=function(_){return _.set(Ce,Pe)},this.setSize=function(_,H,te=!0){if(we.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=_,Pe=H,t.width=Math.floor(_*Me),t.height=Math.floor(H*Me),te===!0&&(t.style.width=_+"px",t.style.height=H+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,_,H)},this.getDrawingBufferSize=function(_){return _.set(Ce*Me,Pe*Me).floor()},this.setDrawingBufferSize=function(_,H,te){Ce=_,Pe=H,Me=te,t.width=Math.floor(_*te),t.height=Math.floor(H*te),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,_,H)},this.setEffects=function(_){if(b===xn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let H=0;H<_.length;H++)if(_[H].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(he)},this.getViewport=function(_){return _.copy(je)},this.setViewport=function(_,H,te,Q){_.isVector4?je.set(_.x,_.y,_.z,_.w):je.set(_,H,te,Q),j.viewport(he.copy(je).multiplyScalar(ge()).round())},this.getScissor=function(_){return _.copy(F)},this.setScissor=function(_,H,te,Q){_.isVector4?F.set(_.x,_.y,_.z,_.w):F.set(_,H,te,Q),j.scissor(be.copy(F).multiplyScalar(ge()).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(_){j.setScissorTest(k=_)},this.setOpaqueSort=function(_){Xe=_},this.setTransparentSort=function(_){pt=_},this.getClearColor=function(_){return _.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(_=!0,H=!0,te=!0){let Q=0;if(_){let Z=!1;if(ie!==null){let Ee=ie.texture.format;Z=g.has(Ee)}if(Z){let Ee=ie.texture.type,Oe=f.has(Ee),Se=Ve.getClearColor(),ze=Ve.getClearAlpha(),tt=Se.r,it=Se.g,_t=Se.b;Oe?(A[0]=tt,A[1]=it,A[2]=_t,A[3]=ze,D.clearBufferuiv(D.COLOR,0,A)):(B[0]=tt,B[1]=it,B[2]=_t,B[3]=ze,D.clearBufferiv(D.COLOR,0,B))}else Q|=D.COLOR_BUFFER_BIT}H&&(Q|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),W=_},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),R!==null&&R.dispose(),Ve.dispose(),Re.dispose(),de.dispose(),me.dispose(),ce.dispose(),C.dispose(),_e.dispose(),Y.dispose(),Ue.dispose(),He.dispose(),pe.dispose(),we.dispose(),we.removeEventListener("sessionstart",Ne),we.removeEventListener("sessionend",We),Ke.stop()};function vt(_){_.preventDefault(),Sc("WebGLRenderer: Context Lost."),G=!0}function Ze(){Sc("WebGLRenderer: Context Restored."),G=!1;let _=U.autoReset,H=Fe.enabled,te=Fe.autoUpdate,Q=Fe.needsUpdate,Z=Fe.type;st(),U.autoReset=_,Fe.enabled=H,Fe.autoUpdate=te,Fe.needsUpdate=Q,Fe.type=Z}function Ge(_){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function At(_){let H=_.target;H.removeEventListener("dispose",At),Ht(H)}function Ht(_){yn(_),ce.remove(_)}function yn(_){let H=ce.get(_).programs;H!==void 0&&(H.forEach(function(te){pe.releaseProgram(te)}),(_.isShaderMaterial||_.isNodeMaterial)&&pe.releaseShaderCache(_))}this.renderBufferDirect=function(_,H,te,Q,Z,Ee){H===null&&(H=Le);let Oe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Se=mt(_,H,te,Q,Z);j.setMaterial(Q,Oe);let ze=te.index,tt=1;if(Q.wireframe===!0){if(ze=Y.getWireframeAttribute(te),ze===void 0)return;tt=2}let it=te.drawRange,_t=te.attributes.position,Je=it.start*tt,gt=(it.start+it.count)*tt;Ee!==null&&(Je=Math.max(Je,Ee.start*tt),gt=Math.min(gt,(Ee.start+Ee.count)*tt)),ze!==null?(Je=Math.max(Je,0),gt=Math.min(gt,ze.count)):_t!=null&&(Je=Math.max(Je,0),gt=Math.min(gt,_t.count));let St=gt-Je;if(St<0||St===1/0)return;Ue.setup(Z,Q,Se,te,ze);let ot,qe=oe;if(ze!==null&&(ot=v.get(ze),qe=ye,qe.setIndex(ot)),Z.isMesh)Q.wireframe===!0?(j.setLineWidth(Q.wireframeLinewidth*ge()),qe.setMode(D.LINES)):qe.setMode(D.TRIANGLES);else if(Z.isLine){let ct=Q.linewidth;ct===void 0&&(ct=1),j.setLineWidth(ct*ge()),Z.isLineSegments?qe.setMode(D.LINES):Z.isLineLoop?qe.setMode(D.LINE_LOOP):qe.setMode(D.LINE_STRIP)}else Z.isPoints?qe.setMode(D.POINTS):Z.isSprite&&qe.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(re.get("WEBGL_multi_draw"))qe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ct=Z._multiDrawStarts,Ye=Z._multiDrawCounts,Lt=Z._multiDrawCount,Mt=ze?v.get(ze).bytesPerElement:1,Ui=ce.get(Q).currentProgram.getUniforms();for(let rn=0;rn<Lt;rn++)Ui.setValue(D,"_gl_DrawID",rn),qe.render(ct[rn]/Mt,Ye[rn])}else if(Z.isInstancedMesh)qe.renderInstances(Je,St,Z.count);else if(te.isInstancedBufferGeometry){let ct=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ye=Math.min(te.instanceCount,ct);qe.renderInstances(Je,St,Ye)}else qe.render(Je,St)};function pr(_,H,te,Q){W!==null&&_.isNodeMaterial&&W.setObject(Q,_),ve===!0&&ue.setState(_,te,!1),_.transparent===!0&&_.side===hn&&_.forceSinglePass===!1?(_.side=nn,_.needsUpdate=!0,xt(_,H,Q),_.side=Fn,_.needsUpdate=!0,xt(_,H,Q),_.side=hn):xt(_,H,Q)}this.compile=function(_,H,te=null){te===null&&(te=_),W!==null&&W.renderStart(_,H,te),M=de.get(te),M.init(H),y.push(M),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),_!==te&&_.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),W!==null&&W.updateLights(M.state.lightsArray),De=this.localClippingEnabled,ve=ue.init(this.clippingPlanes,De),ve===!0&&ue.setGlobalState(this.clippingPlanes,H),W!==null&&Fe.render(M.state.shadowsArray,te,H);let Q=new Set;return _.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let Oe=0;Oe<Ee.length;Oe++){let Se=Ee[Oe];pr(Se,te,H,Z),Q.add(Se)}else pr(Ee,te,H,Z),Q.add(Ee)}),M=y.pop(),W!==null&&W.renderEnd(),Q},this.compileAsync=function(_,H,te=null){let Q=this.compile(_,H,te);return new Promise(Z=>{function Ee(){if(Q.forEach(function(Oe){let ze=ce.get(Oe).currentProgram;(ze===void 0||ze.isReady())&&Q.delete(Oe)}),Q.size===0){Z(_);return}setTimeout(Ee,10)}re.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Rs=null;function ne(_){Rs&&Rs(_)}function Ne(){Ke.stop()}function We(){Ke.start()}let Ke=new Hh;Ke.setAnimationLoop(ne),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(_){Rs=_,we.setAnimationLoop(_),_===null?Ke.stop():Ke.start()},we.addEventListener("sessionstart",Ne),we.addEventListener("sessionend",We),this.render=function(_,H){if(H!==void 0&&H.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(_,H);let te=we.enabled===!0&&we.isPresenting===!0,Q=R!==null&&(ie===null||te)&&R.begin(w,ie);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(H),H=we.getCamera()),_.isScene===!0&&_.onBeforeRender(w,_,H,ie),M=de.get(_,y.length),M.init(H),M.state.textureUnits=me.getTextureUnits(),y.push(M),le.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ae.setFromArrayCamera(H):X.setFromProjectionMatrix(le,Tn,H.reversedDepth),De=this.localClippingEnabled,ve=ue.init(this.clippingPlanes,De),T=Re.get(_,p.length),T.init(),p.push(T),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Oe=w.xr.getDepthSensingMesh();Oe!==null&&Te(Oe,H,-1/0,w.sortObjects)}Te(_,H,0,w.sortObjects),T.finish(),W!==null&&W.updateLights(M.state.lightsArray),w.sortObjects===!0&&T.sort(Xe,pt),P=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,P&&Ve.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ue.beginShadows();let Z=M.state.shadowsArray;if(Fe.render(Z,_,H),ve===!0&&ue.endShadows(),(Q&&R.hasRenderPass())===!1){let Oe=T.opaque,Se=T.transmissive;if(M.setupLights(),H.isArrayCamera){let ze=H.cameras;if(Se.length>0)for(let tt=0,it=ze.length;tt<it;tt++){let _t=ze[tt];bt(Oe,Se,_,_t)}P&&Ve.render(_);for(let tt=0,it=ze.length;tt<it;tt++){let _t=ze[tt];at(T,_,_t,_t.viewport)}}else Se.length>0&&bt(Oe,Se,_,H),P&&Ve.render(_),at(T,_,H)}ie!==null&&K===0&&(me.updateMultisampleRenderTarget(ie),me.updateRenderTargetMipmap(ie)),Q&&R.end(w),_.isScene===!0&&_.onAfterRender(w,_,H),Ue.resetDefaultState(),J=-1,V=null,y.pop(),y.length>0?(M=y[y.length-1],me.setTextureUnits(M.state.textureUnits),ve===!0&&ue.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,W!==null&&W.renderEnd()};function Te(_,H,te,Q){if(_.visible===!1)return;if(_.layers.test(H.layers)){if(_.isGroup)te=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(H);else if(_.isLight)M.pushLight(_),_.castShadow&&M.pushShadow(_);else if(_.isSprite){let Oe=H.isArrayCamera?Ae:X;if(!_.frustumCulled||_.intersectsFrustum(Oe)){Q&&xe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le);let Se=_e.update(_),ze=_.material;ze.visible&&T.push(_,Se,ze,te,xe.z,null,H)}}else if(_.isMesh||_.isLine||_.isPoints){let Oe=H.isArrayCamera?Ae:X;if(!_.frustumCulled||_.intersectsFrustum(Oe)){let Se=_e.update(_),ze=_.material;if(Q&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),xe.copy(_.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),xe.copy(Se.boundingSphere.center)),xe.applyMatrix4(_.matrixWorld).applyMatrix4(le)),Array.isArray(ze)){let tt=Se.groups;for(let it=0,_t=tt.length;it<_t;it++){let Je=tt[it],gt=ze[Je.materialIndex];gt&&gt.visible&&T.push(_,Se,gt,te,xe.z,Je,H)}}else ze.visible&&T.push(_,Se,ze,te,xe.z,null,H)}}}let Ee=_.children;for(let Oe=0,Se=Ee.length;Oe<Se;Oe++)Te(Ee[Oe],H,te,Q)}function at(_,H,te,Q){let{opaque:Z,transmissive:Ee,transparent:Oe}=_;M.setupLightsView(te),ve===!0&&ue.setGlobalState(w.clippingPlanes,te),Q&&j.viewport(he.copy(Q)),Z.length>0&&$e(Z,H,te),Ee.length>0&&$e(Ee,H,te),Oe.length>0&&$e(Oe,H,te),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function bt(_,H,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Je=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new tn(1,1,{generateMipmaps:!0,type:Je?gn:xn,minFilter:Vn,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[Q.id],Oe=Q.viewport||he;Ee.setSize(Oe.z*w.transmissionResolutionScale,Oe.w*w.transmissionResolutionScale);let Se=w.getRenderTarget(),ze=w.getActiveCubeFace(),tt=w.getActiveMipmapLevel();w.setRenderTarget(Ee),w.getClearColor(ee),fe=w.getClearAlpha(),fe<1&&w.setClearColor(16777215,.5),w.clear(),P&&Ve.render(te);let it=w.toneMapping;w.toneMapping=In;let _t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),ve===!0&&ue.setGlobalState(w.clippingPlanes,Q),$e(_,te,Q),me.updateMultisampleRenderTarget(Ee),me.updateRenderTargetMipmap(Ee),re.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let gt=0,St=H.length;gt<St;gt++){let ot=H[gt],{object:qe,geometry:ct,material:Ye,group:Lt}=ot;if(Ye.side===hn&&qe.layers.test(Q.layers)){let Mt=Ye.side;Ye.side=nn,Ye.needsUpdate=!0,et(qe,te,Q,ct,Ye,Lt),Ye.side=Mt,Ye.needsUpdate=!0,Je=!0}}Je===!0&&(me.updateMultisampleRenderTarget(Ee),me.updateRenderTargetMipmap(Ee))}w.setRenderTarget(Se,ze,tt),w.setClearColor(ee,fe),_t!==void 0&&(Q.viewport=_t),w.toneMapping=it}function $e(_,H,te){let Q=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Ee=_.length;Z<Ee;Z++){let Oe=_[Z],{object:Se,geometry:ze,group:tt}=Oe,it=Oe.material;it.allowOverride===!0&&Q!==null&&(it=Q),Se.layers.test(te.layers)&&et(Se,H,te,ze,it,tt)}}function et(_,H,te,Q,Z,Ee){W!==null&&Z.isNodeMaterial&&W.setObject(_,Z),_.onBeforeRender(w,H,te,Q,Z,Ee),_.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Z.onBeforeRender(w,H,te,Q,_,Ee),Z.transparent===!0&&Z.side===hn&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,w.renderBufferDirect(te,H,Q,Z,_,Ee),Z.side=Fn,Z.needsUpdate=!0,w.renderBufferDirect(te,H,Q,Z,_,Ee),Z.side=hn):w.renderBufferDirect(te,H,Q,Z,_,Ee),_.onAfterRender(w,H,te,Q,Z,Ee)}function N(_){let H=0;for(let te of _)te.texture!==null&&H++;return H}function xt(_,H,te){H.isScene!==!0&&(H=Le);let Q=ce.get(_),Z=M.state.lights,Ee=M.state.shadowsArray,Oe=Z.state.version,Se=pe.getParameters(_,Z.state,Ee,H,te,M.state.lightProbeGridArray),ze=pe.getProgramCacheKey(Se),tt=Q.programs;Q.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let it=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;Q.envMap=C.get(_.envMap||Q.environment,it),Q.envMapRotation=Q.environment!==null&&_.envMap===null?H.environmentRotation:_.envMapRotation,tt===void 0&&(_.addEventListener("dispose",At),tt=new Map,Q.programs=tt,Q.programVariants=new Map);let _t=tt.get(ze);if(_t!==void 0){if(Q.currentProgram===_t&&Q.lightsStateVersion===Oe)return lt(_,Se),_t}else Se.uniforms=pe.getUniforms(_),W!==null&&_.isNodeMaterial&&W.build(_,te,Se),_.onBeforeCompile(Se,w),_t=pe.acquireProgram(Se,ze),tt.set(ze,_t),Q.uniforms=Se.uniforms;let Je=Q.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Je.clippingPlanes=ue.uniform),lt(_,Se),Q.needsLights=Xt(_),Q.lightsStateVersion=Oe,Q.needsLights&&(Je.ambientLightColor.value=Z.state.ambient,Je.sunLights.value=Z.state.sun,Je.sunLightShadows.value=Z.state.sunShadow,Je.directionalLights.value=Z.state.directional,Je.directionalLightShadows.value=Z.state.directionalShadow,Je.spotLights.value=Z.state.spot,Je.spotLightShadows.value=Z.state.spotShadow,Je.rectAreaLights.value=Z.state.rectArea,Je.ltc_1.value=Z.state.rectAreaLTC1,Je.ltc_2.value=Z.state.rectAreaLTC2,Je.pointLights.value=Z.state.point,Je.pointLightShadows.value=Z.state.pointShadow,Je.hemisphereLights.value=Z.state.hemi,Je.sunShadowMatrix.value=Z.state.sunShadowMatrix,Je.sunShadowCascade.value=Z.state.sunShadowCascade,Je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Je.spotLightMatrix.value=Z.state.spotLightMatrix,Je.spotLightMap.value=Z.state.spotLightMap,Je.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.numLightProbeGrids=N(M.state.lightProbeGridArray),Q.currentProgram=_t,Q.uniformsList=null,_t}function It(_,H,te,Q,Z){let Ee=ce.get(_),Oe=Ee.currentProgram.id+","+Q+","+Z,Se=Ee.programVariants.get(Oe);return Se===void 0?(Se=xt(_,H,te),Ee.programVariants.set(Oe,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=Q,Ee.toneMapping=Z),Se}function Wt(_){if(_.uniformsList===null){let H=_.currentProgram.getUniforms();_.uniformsList=Es.seqWithValue(H.seq,_.uniforms)}return _.uniformsList}function lt(_,H){let te=ce.get(_);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function mt(_,H,te,Q,Z){H.isScene!==!0&&(H=Le),me.resetTextureUnits();let Ee=H.fog,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,Se=ie===null?w.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ct.workingColorSpace,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,tt=C.get(Q.envMap||Oe,ze),it=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,_t=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Je=!!te.morphAttributes.position,gt=!!te.morphAttributes.normal,St=!!te.morphAttributes.color,ot=In;Q.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ot=w.toneMapping);let qe=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ct=qe!==void 0?qe.length:0,Ye=ce.get(Q),Lt=M.state.lights;if(ve===!0&&(De===!0||_!==V)){let Nt=_===V&&Q.id===J;ue.setState(Q,_,Nt)}let Mt=!1,Ui=!1;Q.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Lt.state.version||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==tt||Q.fog===!0&&Ye.fog!==Ee||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ue.numPlanes||Ye.numIntersection!==ue.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==_t||Ye.morphTargets!==Je||Ye.morphNormals!==gt||Ye.morphColors!==St||Ye.morphTargetsCount!==ct||Ye.numLightProbeGrids!==N(M.state.lightProbeGridArray)?Mt=!0:(Ye.outputColorSpace!==Se||Ye.toneMapping!==ot)&&(Ui=!0):(Mt=!0,Ye.__version=Q.version);let rn=Ye.currentProgram;(Mt===!0||Ui===!0)&&(rn=Ui===!0?It(Q,H,Z,Se,ot):xt(Q,H,Z),W&&Q.isNodeMaterial&&W.onUpdateProgram(Q,rn,Ye));let mr=!1,mi=!1,Ni=!1,Bt=rn.getUniforms(),$t=Ye.uniforms;if(j.useProgram(rn.program)&&(mr=!0,mi=!0,Ni=!0),Q.id!==J&&(J=Q.id,mi=!0),mr||V!==_){j.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Bt.setValue(D,"projectionMatrix",_.projectionMatrix),Bt.setValue(D,"viewMatrix",_.matrixWorldInverse);let Yt=Bt.map.cameraPosition;Yt!==void 0&&Yt.setValue(D,ae.setFromMatrixPosition(_.matrixWorld)),E.logarithmicDepthBuffer&&Bt.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Bt.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),V!==_&&(V=_,mi=!0,Ni=!0)}if(Ye.needsLights&&(Lt.state.sunShadowMap.length>0&&Bt.setValue(D,"sunShadowMap",Lt.state.sunShadowMap,me),Lt.state.directionalShadowMap.length>0&&Bt.setValue(D,"directionalShadowMap",Lt.state.directionalShadowMap,me),Lt.state.spotShadowMap.length>0&&Bt.setValue(D,"spotShadowMap",Lt.state.spotShadowMap,me),Lt.state.pointShadowMap.length>0&&Bt.setValue(D,"pointShadowMap",Lt.state.pointShadowMap,me)),Z.isSkinnedMesh){Bt.setOptional(D,Z,"bindMatrix"),Bt.setOptional(D,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Bt.setValue(D,"boneTexture",Nt.boneTexture,me))}Z.isBatchedMesh&&(Bt.setOptional(D,Z,"batchingTexture"),Bt.setValue(D,"batchingTexture",Z._matricesTexture,me),Bt.setOptional(D,Z,"batchingIdTexture"),Bt.setValue(D,"batchingIdTexture",Z._indirectTexture,me),Bt.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Bt.setValue(D,"batchingColorTexture",Z._colorsTexture,me));let Un=te.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&L.update(Z,te,rn),(mi||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,Bt.setValue(D,"receiveShadow",Z.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&($t.envMapIntensity.value=H.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=d0()),mi){if(Bt.setValue(D,"toneMappingExposure",w.toneMappingExposure),Ye.needsLights&&Pt($t,Ni),Ee&&Q.fog===!0&&Be.refreshFogUniforms($t,Ee),Be.refreshMaterialUniforms($t,Q,Me,Pe,M.state.transmissionRenderTarget[_.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Nt=S,Yt=0;for(let Kn of M.state.lightProbeGridArray)Kn.texture!==null&&(Nt.textures[Yt]=Kn.texture,Nt.min[Yt]=Kn.boundingBox.min,Nt.max[Yt]=Kn.boundingBox.max,Nt.resolution[Yt]=Kn.resolution,Nt.intensity[Yt]=Kn.intensity,Yt++);for(let Kn in Nt)Nt[Kn].length=Yt;$t.probesSH.value=Nt.textures,$t.probesMin.value=Nt.min,$t.probesMax.value=Nt.max,$t.probesResolution.value=Nt.resolution,$t.probesIntensity.value=Nt.intensity}Es.upload(D,Wt(Ye),$t,me)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Es.upload(D,Wt(Ye),$t,me),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Bt.setValue(D,"center",Z.center),Bt.setValue(D,"modelViewMatrix",Z.modelViewMatrix),Bt.setValue(D,"normalMatrix",Z.normalMatrix),Bt.setValue(D,"modelMatrix",Z.matrixWorld),Q.uniformsGroups!==void 0){let Nt=Q.uniformsGroups;for(let Yt=0,Kn=Nt.length;Yt<Kn;Yt++){let hl=Nt[Yt];He.update(hl,rn),He.bind(hl,rn)}}return rn}function Pt(_,H){_.ambientLightColor.needsUpdate=H,_.sunLights.needsUpdate=H,_.sunLightShadows.needsUpdate=H,_.directionalLights.needsUpdate=H,_.directionalLightShadows.needsUpdate=H,_.pointLights.needsUpdate=H,_.pointLightShadows.needsUpdate=H,_.spotLights.needsUpdate=H,_.spotLightShadows.needsUpdate=H,_.rectAreaLights.needsUpdate=H,_.hemisphereLights.needsUpdate=H}function Xt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(_,H,te){let Q=ce.get(_);Q.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ce.get(_.texture).__webglTexture=H,ce.get(_.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,H){let te=ce.get(_);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(_,H=0,te=0){ie=_,$=H,K=te;let Q=null,Z=!1,Ee=!1;if(_){let Se=ce.get(_);if(Se.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(D.FRAMEBUFFER,Se.__webglFramebuffer),he.copy(_.viewport),be.copy(_.scissor),ke=_.scissorTest,j.viewport(he),j.scissor(be),j.setScissorTest(ke),J=-1;return}else if(Se.__webglFramebuffer===void 0)me.setupRenderTarget(_);else if(Se.__hasExternalTextures)me.rebindTextures(_,ce.get(_.texture).__webglTexture,ce.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let it=_.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&ce.has(it)&&(_.width!==it.image.width||_.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(_)}}let ze=_.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ee=!0);let tt=ce.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(tt[H])?Q=tt[H][te]:Q=tt[H],Z=!0):_.samples>0&&me.useMultisampledRTT(_)===!1?Q=ce.get(_).__webglMultisampledFramebuffer:Array.isArray(tt)?Q=tt[te]:Q=tt,he.copy(_.viewport),be.copy(_.scissor),ke=_.scissorTest}else he.copy(je).multiplyScalar(Me).round(),be.copy(F).multiplyScalar(Me).round(),ke=k;if(te!==0&&(Q=O),j.bindFramebuffer(D.FRAMEBUFFER,Q)&&j.drawBuffers(_,Q),j.viewport(he),j.scissor(be),j.setScissorTest(ke),Z){let Se=ce.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Se.__webglTexture,te)}else if(Ee){let Se=H;for(let ze=0;ze<_.textures.length;ze++){let tt=ce.get(_.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,tt.__webglTexture,te,Se)}}else if(_!==null&&te!==0){let Se=ce.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,te)}J=-1};function qt(_){let H=ce.get(_);return(H.__readFormat!==_.format||H.__readType!==_.type)&&(H.__readFormat=_.format,H.__readType=_.type,H.__formatReadable=E.textureFormatReadable(_.format),H.__typeReadable=E.textureTypeReadable(_.type)),H}this.readRenderTargetPixels=function(_,H,te,Q,Z,Ee,Oe,Se=0){if(!(_&&_.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),Array.isArray(ze)&&(ze=ze[0]),ze){let tt=j.getBoundFramebuffer(D.READ_FRAMEBUFFER);j.bindFramebuffer(D.READ_FRAMEBUFFER,ze);try{let it=_.textures[Se],_t=it.format,Je=it.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let gt=qt(it);if(gt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=_.width-Q&&te>=0&&te<=_.height-Z&&D.readPixels(H,te,Q,Z,Ie.convert(_t),Ie.convert(Je),Ee)}finally{j.bindFramebuffer(D.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(_,H,te,Q,Z,Ee,Oe,Se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(H>=0&&H<=_.width-Q&&te>=0&&te<=_.height-Z){let tt=j.getBoundFramebuffer(D.READ_FRAMEBUFFER);j.bindFramebuffer(D.READ_FRAMEBUFFER,ze);let it=_.textures[Se],_t=it.format,Je=it.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let gt=qt(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.bufferData(D.PIXEL_PACK_BUFFER,Ee.byteLength,D.STREAM_READ),D.readPixels(H,te,Q,Z,Ie.convert(_t),Ie.convert(Je),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),j.bindFramebuffer(D.READ_FRAMEBUFFER,tt);let ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ph(D,ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ee),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(St),D.deleteSync(ot),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,H=null,te=0){let Q=Math.pow(2,-te),Z=Math.floor(_.image.width*Q),Ee=Math.floor(_.image.height*Q),Oe=H!==null?H.x:0,Se=H!==null?H.y:0;me.setTexture2D(_,0),j.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,Oe,Se,Z,Ee),j.unbindTexture()},this.copyTextureToTexture=function(_,H,te=null,Q=null,Z=0,Ee=0){let Oe,Se,ze,tt,it,_t,Je,gt,St,ot=_.isCompressedTexture?_.mipmaps[Ee]:_.image;if(te!==null)Oe=te.max.x-te.min.x,Se=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,tt=te.min.x,it=te.min.y,_t=te.isBox3?te.min.z:0;else{let Bt=Math.pow(2,-Z);Oe=Math.floor(_.width*Bt),Se=Math.floor(_.height*Bt),_.isDataArrayTexture?ze=ot.depth:_.isData3DTexture?ze=Math.floor(ot.depth*Bt):ze=1,tt=0,it=0,_t=0}Q!==null?(Je=Q.x,gt=Q.y,St=Q.z):(Je=0,gt=0,St=0);let qe=Ie.convert(H.format),ct=Ie.convert(H.type),Ye;H.isData3DTexture?(me.setTexture3D(H,0),Ye=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(me.setTexture2DArray(H,0),Ye=D.TEXTURE_2D_ARRAY):(me.setTexture2D(H,0),Ye=D.TEXTURE_2D),j.activeTexture(D.TEXTURE0),j.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),j.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),j.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let Lt=j.getParameter(D.UNPACK_ROW_LENGTH),Mt=j.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=j.getParameter(D.UNPACK_SKIP_PIXELS),rn=j.getParameter(D.UNPACK_SKIP_ROWS),mr=j.getParameter(D.UNPACK_SKIP_IMAGES);j.pixelStorei(D.UNPACK_ROW_LENGTH,ot.width),j.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ot.height),j.pixelStorei(D.UNPACK_SKIP_PIXELS,tt),j.pixelStorei(D.UNPACK_SKIP_ROWS,it),j.pixelStorei(D.UNPACK_SKIP_IMAGES,_t);let mi=_.isDataArrayTexture||_.isData3DTexture,Ni=H.isDataArrayTexture||H.isData3DTexture;if(_.isDepthTexture){let Bt=ce.get(_),$t=ce.get(H),Un=ce.get(Bt.__renderTarget),Nt=ce.get($t.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,Un.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Yt=0;Yt<ze;Yt++)mi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(_).__webglTexture,Z,_t+Yt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(H).__webglTexture,Ee,St+Yt)),D.blitFramebuffer(tt,it,tt+Oe,it+Se,Je,gt,Je+Oe,gt+Se,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||_.isRenderTargetTexture||ce.has(_)){let Bt=ce.get(_),$t=ce.get(H);j.bindFramebuffer(D.READ_FRAMEBUFFER,I),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,q);for(let Un=0;Un<ze;Un++)mi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.__webglTexture,Z,_t+Un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bt.__webglTexture,Z),Ni?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,Ee,St+Un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,Ee),Z!==0?D.blitFramebuffer(tt,it,tt+Oe,it+Se,Je,gt,Je+Oe,gt+Se,D.COLOR_BUFFER_BIT,D.NEAREST):Ni?D.copyTexSubImage3D(Ye,Ee,Je,gt,St+Un,tt,it,Oe,Se):D.copyTexSubImage2D(Ye,Ee,Je,gt,tt,it,Oe,Se);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ni?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(Ye,Ee,Je,gt,St,Oe,Se,ze,qe,ct,ot.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Ye,Ee,Je,gt,St,ot.width,ot.height,ze,qe,ot.data):D.texSubImage3D(Ye,Ee,Je,gt,St,Oe,Se,ze,qe,ct,ot):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ee,Je,gt,Oe,Se,qe,ct,ot.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ee,Je,gt,ot.width,ot.height,qe,ot.data):D.texSubImage2D(D.TEXTURE_2D,Ee,Je,gt,Oe,Se,qe,ct,ot);j.pixelStorei(D.UNPACK_ROW_LENGTH,Lt),j.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt),j.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),j.pixelStorei(D.UNPACK_SKIP_ROWS,rn),j.pixelStorei(D.UNPACK_SKIP_IMAGES,mr),Ee===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&D.generateMipmap(Ye),j.unbindTexture()},this.initRenderTarget=function(_){ce.get(_).__webglFramebuffer===void 0&&me.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?me.setTextureCube(_,0):_.isData3DTexture?me.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?me.setTexture2DArray(_,0):me.setTexture2D(_,0),j.unbindTexture()},this.resetState=function(){$=0,K=0,ie=null,j.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var ur=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var A=new Uint8Array(f.length),B=0;B<f.length;++B){var S=f.charCodeAt(B);A[B]=S>96?S-97:S>64?S-39:S+4}for(var T=0,B=0;B<f.length;++B)A[T++]=A[B]<60?n[A[B]]:(A[B]-60)*64+A[++B];return A.buffer.slice(0,T)}function c(f,A,B,S,T,M,p){var y=f.exports.sbrk,R=S+3&-4,w=y(R*T),G=y(M.length),W=new Uint8Array(f.exports.memory.buffer);W.set(M,G);var O=A(w,S,T,G,M.length);if(O==0&&p&&p(w,R,T),B.set(W.subarray(w,w+S*T)),y(w-y(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],l=0;function m(f){var A={object:new Worker(f),pending:0,requests:{}};return A.object.onmessage=function(B){var S=B.data;A.pending-=S.count,A.requests[S.id][S.action](S.value),delete A.requests[S.id]},A}function x(f){for(var A="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),B=new Blob([A],{type:"text/javascript"}),S=URL.createObjectURL(B),T=u.length;T<f;++T)u[T]=m(S);for(var T=f;T<u.length;++T)u[T].object.postMessage({});u.length=f,URL.revokeObjectURL(S)}function b(f,A,B,S,T){for(var M=u[0],p=1;p<u.length;++p)u[p].pending<M.pending&&(M=u[p]);return new Promise(function(y,R){var w=new Uint8Array(B),G=++l;M.pending+=f,M.requests[G]={resolve:y,reject:R},M.object.postMessage({id:G,count:f,size:A,source:w,mode:S,filter:T},[w.buffer])})}function g(f){var A=f.data;self.ready.then(function(B){if(!A.id)return self.close();try{var S=new Uint8Array(A.count*A.size);c(B,B.exports[A.mode],S,A.count,A.size,A.source,B.exports[A.filter]),self.postMessage({id:A.id,count:A.count,action:"resolve",value:S},[S.buffer])}catch(T){self.postMessage({id:A.id,count:A.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(f){x(f)},decodeVertexBuffer:function(f,A,B,S,T){c(r,r.exports.meshopt_decodeVertexBuffer,f,A,B,S,r.exports[h[T]])},decodeIndexBuffer:function(f,A,B,S){c(r,r.exports.meshopt_decodeIndexBuffer,f,A,B,S)},decodeIndexSequence:function(f,A,B,S){c(r,r.exports.meshopt_decodeIndexSequence,f,A,B,S)},decodeGltfBuffer:function(f,A,B,S,T,M){c(r,r.exports[d[T]],f,A,B,S,r.exports[h[M]])},decodeGltfBufferAsync:function(f,A,B,S,T){return u.length>0?b(f,A,B,d[S],h[T]):a.then(function(){var M=new Uint8Array(f*A);return c(r,r.exports[d[S]],M,f,A,B,r.exports[h[T]]),M})}}})();var Zt=`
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
`,pi=`
uniform sampler2D tSdf; uniform vec4 uSdf;
float sdAt(vec2 p){
  vec2 uv=vec2((p.x-uSdf.x+.5)/uSdf.z,(uSdf.y-p.y+.5)/uSdf.w);
  vec2 o=abs(uv-.5)-.5; if(max(o.x,o.y)>0.) return -8.;
  vec4 t=texture2D(tSdf,uv); return (t.r*65280.+t.g*255.)/65535.*24.-8.;
}
vec2 sdGrad(vec2 p){ const float e=.75;
  return vec2(sdAt(p+vec2(e,0.))-sdAt(p-vec2(e,0.)), sdAt(p+vec2(0.,e))-sdAt(p-vec2(0.,e)))/(2.*e); }
`,Zh=`
vec3 bumpN(vec3 n, vec3 vp, float h){
  vec3 dpx=dFdx(vp), dpy=dFdy(vp); float hx=dFdx(h), hy=dFdy(h);
  vec3 r1=cross(dpy,n), r2=cross(n,dpx); float det=dot(dpx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*n-g);
}
`;var $h=`
float crack2(vec2 p){ vec2 i=floor(p), f=fract(p); float d1=9., d2=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y)); vec2 r=g+h22(i+g)-f; float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;} else if(d<d2) d2=d; }
  return sqrt(d2)-sqrt(d1); }
`;var qn=17/255,Dt=i=>i<0?0:i>1?1:i,Vt=i=>(i=Dt(i),i*i*(3-2*i)),sn=(i,e,t)=>Vt((t-i)/(e-i)),vo=(i,e,t)=>i+(e-i)*t;function eu(i,e,t,n){let s=i.n,r=i.ni,a=new Uint16Array(s*4),o=new Int8Array(s*4),c=new Uint32Array(r);ur.decodeVertexBuffer(new Uint8Array(a.buffer),s,8,e[t]),ur.decodeVertexBuffer(new Uint8Array(o.buffer),s,4,e[t+1]),ur.decodeIndexBuffer(new Uint8Array(c.buffer),r,4,e[t+2]);let h=new Float32Array(s*3),d=new Float32Array(s*3);for(let l=0;l<s;l++){let m=o[l*4],x=o[l*4+1],b=o[l*4+2],g=Math.hypot(m,x,b)||1;for(let f=0;f<3;f++)h[l*3+f]=i.min[f]+a[l*4+f]*i.scale;d[l*3]=m/g,d[l*3+1]=x/g,d[l*3+2]=b/g}let u=new Qt;if(u.setAttribute("position",new Et(h,3)),u.setAttribute("normal",new Et(d,3)),n){let l=new Float32Array(s*3);for(let m=0;m<s;m++){let x=o[m*4+3]+128;l[m*3]=x>>1,l[m*3+1]=x&1,l[m*3+2]=a[m*4+3]/65535*16}u.setAttribute("aS",new Et(l,3))}return u.setIndex(new Et(s<65536?new Uint16Array(c):c,1)),u}var tu=i=>(i.flipY=!1,i.colorSpace=Ln,i.generateMipmaps=!1,i.minFilter=i.magFilter=zt,i.wrapS=i.wrapT=cn,i.needsUpdate=!0,i);async function nu(i,e,t){if(t){let m=await fetch(i+e+".json");if(!m.ok)throw new Error("model "+e);let x=await m.json();if(x.head)return{head:x.head,sdf:null,far:null,farInfo:null,cut:null,geo:null,sgeo:null}}let n=null,s=null,r=null,[a,o]=await Promise.all([fetch(i+e+".json").then(m=>{if(!m.ok)throw new Error("model "+e);return m.json()}).then(async m=>{m.cut&&(r=m.cut),m.far&&(s=m.far,n=tu(await new Si().loadAsync(i+e+".far.png")));let x=atob(m.wm),b=x.length,g=new Uint8Array(b);for(let f=0;f<b;f++)g[f]=x.charCodeAt(f);return g.buffer}),new Si().loadAsync(i+e+".sdf.png")]),c=new DataView(a),h=c.getUint32(4,!0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,h))),u=8+h,l=d.blobs.map(m=>{let x=new Uint8Array(a,u,m);return u+=m+(4-m%4)%4,x});return await ur.ready,tu(o),{head:d,sdf:o,far:n,farInfo:s,cut:r,geo:eu(d.mesh,l,0,!1),sgeo:d.shards?eu(d.shards,l,3,!0):null}}async function Yc(i,e){let t=await new Si().loadAsync(i);return t.colorSpace=en,t.wrapS=t.wrapT=hs,t.minFilter=Vn,t.magFilter=zt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t}function iu(i){let e=new li;e.add(new ln(new Qs(60,48,24),new Tt({side:nn,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n=normalize(d);
      float page=smoothstep(.10,-.22,n.z); float up=n.y*.5+.5;
      vec3 studio=mix(vec3(.028,.03,.038),vec3(.17,.18,.21),pow(clamp(up,0.,1.),1.6));
      gl_FragColor=vec4(mix(studio,vec3(.9),page),1.); }`})));let t=(c,h,d,u,l,m,x=16777215)=>{let b=new ln(new ui(c,h),new gs({color:new dt(x).multiplyScalar(m),side:hn}));b.position.set(d,u,l),b.lookAt(0,0,0),e.add(b)};t(36,17,-15,27,30,6.5),t(5,38,35,3,15,4.6),t(3,30,-37,-5,11,2),t(44,5,0,-31,19,1.3),t(9,9,17,17,42,2.2,16773340);let n=i.toneMapping;i.toneMapping=In;let s=new Ms(i),r=s.fromScene(e,.015).texture;s.dispose();let a=new Ki(256,{type:gn,generateMipmaps:!0,minFilter:Vn,magFilter:zt});return new Ti(.1,200,a).update(i,e),i.toneMapping=n,e.traverse(c=>{c.isMesh&&(c.geometry.dispose(),c.material.dispose())}),{pmrem:r,cube:a.texture}}var p0=`uniform float uInfl; varying vec3 vP; varying vec3 vN0;
#define HH ${6.2.toFixed(2)}
`+Zt,m0=`vN0=objectNormal; objectNormal=normalize(vec3(objectNormal.xy*max(uInfl,.02),objectNormal.z+1e-4));
`,g0=`vP=transformed; transformed.z=(transformed.z+HH)*uInfl;
`,v0=`uniform float uInk,uT,uS; varying vec3 vP; varying vec3 vN0;
#define HH ${6.2.toFixed(2)}
`+Zt+Zh+`
// planar pattern coordinates that keep going round the rounded rim instead of smearing
vec2 wrapXY(){ vec3 n=normalize(vN0); float th=acos(clamp(n.z,-1.,1.)); vec2 d=n.xy/max(length(n.xy),1e-4); return vP.xy+d*${(7*.94).toFixed(2)}*(th-sin(th)); }
`,x0=`gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${qn.toFixed(5)}),uInk);
`;function xo(i,e,t){let n=new xs(i);return t.defines&&Object.assign(n.defines,t.defines),n.onBeforeCompile=s=>{Object.assign(s.uniforms,t.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+p0+(t.vh||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+m0+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+g0+(t.vb||"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+v0+(t.fh||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.fc||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.fr||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.fn||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.fe||"")).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(t.fm||"")).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
`+x0)},n.customProgramCacheKey=()=>e,n}var Ss=class{constructor(e,t,n,s,r){this.r=e;let a={type:gn,format:An,minFilter:zt,magFilter:zt,depthBuffer:!1,stencilBuffer:!1,wrapS:cn,wrapT:cn};this.a=new tn(t,n,a),this.b=new tn(t,n,a),this.u=Object.assign({tPrev:{value:null}},r),this.mat=new Tt({uniforms:this.u,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:s}),this.mesh=new ln(new ui(2,2),this.mat),this.mesh.frustumCulled=!1,this.scene=new li,this.scene.add(this.mesh),this.cam=new Bi(-1,1,1,-1,0,1),this.clear()}step(){this.u.tPrev.value=this.a.texture;let e=this.r.getRenderTarget();this.r.setRenderTarget(this.b),this.r.render(this.scene,this.cam),this.r.setRenderTarget(e);let t=this.a;this.a=this.b,this.b=t}clear(){let e=this.r.getRenderTarget(),t=new dt;this.r.getClearColor(t);let n=this.r.getClearAlpha();this.r.setClearColor(0,0);for(let s of[this.a,this.b])this.r.setRenderTarget(s),this.r.clear();this.r.setClearColor(t,n),this.r.setRenderTarget(e)}get tex(){return this.a.texture}dispose(){this.a.dispose(),this.b.dispose(),this.mat.dispose(),this.mesh.geometry.dispose()}};async function jc(i,e){let t=await new Si().loadAsync(i);return t.colorSpace=Ln,t.premultiplyAlpha=!0,t.wrapS=t.wrapT=cn,t.minFilter=Vn,t.magFilter=zt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t.needsUpdate=!0,t}var Bs=[{li:0,tr:"marka_b",en:"brand_b",kind:"food1"},{li:1,tr:"kimligi",en:"identity",kind:"chase"},{li:2,tr:"seo",en:"seo",kind:"moss"},{li:3,tr:"sosyal",en:"social",kind:"fur"},{li:4,tr:"ai_gor",en:"ai_vis",kind:"dots2"},{li:5,tr:"lead",en:"lead",kind:"fire"}],A0=6,b0=.35,_0=.7,y0=.55,su=["fur"],ru=[0,4,5,3,1,2],Jc=class{constructor(e,t,n){this.E=e,this.li=t,this.i=n,this.vars={},this.cur=null,this.ph=0,this.t=0,this.x=0,this.tl=0,this.born=1/0,this.spent=!1,this.hot=0,this.k=1,this.T=0,this.resting=!1,this.live=!1,this.ptr={x:0,y:0,vx:0,vy:0,sp:0,on:!1},this.gx=0,this.gy=0,this.s=1}span(e){let t=Bs[this.i].sel||".w3";return this.li.querySelector('[data-l="'+e+'"] '+t)||this.li.querySelector(t)}kind(){return this.E.kinds[this.i]||Bs[this.i].kind}own(e){let t=Bs[this.i],n=t.of&&t.of[this.kind()];return n?n[e==="en"?1:0]:t[e==="en"?"en":"tr"]}key(e){let t=this.span(e),n=t&&t.getAttribute("data-w");return n&&!this.E.bad[n]?n:this.own(e)}id(e){return e+"|"+this.key(e)+"|"+this.kind()}make(e,t){let n=this.E,[s,r,a]=e.split("|"),o=this.span(s);if(t.cut&&o&&o.getAttribute("data-cut")!==r){let g=o.textContent;o.setAttribute("data-cut",r),o.style.cssText+=";"+t.cut.span,o.textContent="",[...g].forEach((f,A)=>{let B=document.createElement("span");B.style.cssText=t.cut.css[A]||"",B.textContent=f,o.appendChild(B)})}let c={uInfl:{value:0},uInk:{value:1},uS:{value:1},uT:{value:0}},h=n.acts[a].make(n,t,c,r),d=new Rn,u=new Rn,l=new Rn,m=t.head.ink,x=(m[0]+m[2])/2,b=(m[1]+m[3])/2;u.position.set(x,b,6.2),l.position.set(-x,-b,-6.2),u.add(l),h.flat.forEach(g=>d.add(g)),h.pivot.forEach(g=>l.add(g)),d.add(u),d.visible=!1,d.position.set(-1e5,0,0),n.scene.add(d),this.vars[e]={span:o,D:t,act:h,cu:c,group:d,cx:x,cy:b,def:[m[0]-36,m[1]-44,m[2]+36,m[3]+36]}}use(e){let t=this.vars[this.id(e)]||null;return t===this.cur?!1:(this.cur&&this.ph&&this.sleep(!0),this.cur=t,!0)}layout(){let e=this.cur;if(!e)return;let t=this.E,n=e.span,s=n.getBoundingClientRect(),r=document.createElement("i");r.style.cssText="display:inline-block;width:0;height:0",n.appendChild(r);let a=r.getBoundingClientRect().bottom;n.removeChild(r),this.s=parseFloat(getComputedStyle(n).fontSize)/100;let o=window.devicePixelRatio||1;this.gx=s.left-t.ox,this.gy=Math.round(a*o)/o-t.oy,e.group.position.set(this.gx,-this.gy,0),e.group.scale.setScalar(this.s)}enter(){let e=this.cur,t=e.act;if(this.ph=1,this.x=0,this.tl=0,this.hot=0,this.k=1,this.resting=!1,this.t=this.E.calm?(t.build||3)+2:0,this.layout(),t.after&&t.after(),t.reset(),e.group.visible=!0,t.pivot.forEach(n=>{n.visible=!0}),t.flat.forEach(n=>{n.visible=!0}),this.E.ready&&!this.E.calm){let n=t.warm||[(t.build||3)+.02,0,.016666666666666666];for(this.t=n[0],t.settle&&t.settle();this.t<n[1];)this.step(n[2]);this.cov=void 0;return}e.span.classList.remove("fd"),e.span.classList.add("x")}leave(e){let t=this.cur,n=t.act;return t.span.classList.toggle("fd",!!e),t.span.classList.remove("x"),n.tail>0?(this.ph=3,this.tl=0,n.pivot.forEach(s=>{s.visible=n.tailKeep.includes(s)}),n.flat.forEach(s=>{s.visible=!1})):(this.sleep(),this.again()),!0}sleep(e){let t=this.cur;this.ph=0,this.resting=!1,t&&(t.group.visible=!1,e&&t.span.classList.remove("x","fd"),this.E.dirty=!0)}again(){this.spent=!1,this.born=this.E.T+(this.cur.act.again||.8)}box(){let e=this.cur,t=e.act;if(this.ph!==1)return null;let n=t.reach?t.reach():e.def;if(!n)return null;let s=this.s,r=9;return[this.gx+n[0]*s-r,this.gy-n[3]*s-r,this.gx+n[2]*s+r,this.gy-n[1]*s+r]}spend(){this.spent=!0}dirty(){let e=this.cur.act;if(this.whole)return this.whole=!1,e.dirty&&e.dirty(),[this.box()];if(this.ph!==1||!e.dirty)return[this.box()];let t=e.dirty();if(!t)return[this.box()];let n=this.s,s=3;return t.map(r=>[this.gx+r[0]*n-s,this.gy-r[3]*n-s,this.gx+r[2]*n+s,this.gy-r[1]*n+s])}near(){let e=this.E.view;return!e||!this.cur||this.gy-160*this.s<e[1]+40&&this.gy+90*this.s>e[0]-40}update(e){return this.live=this.near()&&this.step(e)}step(e){let t=this.E,n=this.cur;if(!n)return!1;let s=n.act,r=!this.spent&&t.T>=this.born;this.ghost&&t.hover===this&&t.pin&&(this.ghost=null);let a=t.hover===this&&t.pin||!!this.ghost;if(this.ph===0){if(!r)return!1;this.enter()}else if(this.ph===1){if(!r)this.ph=2,this.x=0,this.k=1,this.resting=!1;else{a?this.hot=s.cool||1:this.hot=Math.max(0,this.hot-e);let b=a||this.hello>0||s.busy&&s.busy()?9:Math.max((s.build||3)-this.t,this.hot);if(b<=0&&this.k<.02){let g=this.ptr;return g.on=!1,g.vx=g.vy=g.sp=0,this.resting=!0,!1}this.resting=!1,this.k+=(Dt(b/.8)-this.k)*Math.min(1,e*8)}this.t+=e}else if(this.ph===2){if(this.t+=e,this.x+=e,s.mode==="shatter"){if(s.finished())return this.leave(!0)}else if(this.x>=s.lead+y0)return this.leave(!1)}else if(this.ph===3&&(this.tl+=e,this.tl>=s.tail))return this.sleep(),this.again(),!1;this.T+=e*this.k,n.cu.uT.value=this.T;let o=this.t,c=1-Dt(o/.5),h=1-c*c*c,d=1-sn(.1,.4,o),u=0;if(this.ph===2&&s.mode!=="shatter"){u=s.lead>0?Dt(this.x/s.lead):1;let b=this.x-s.lead;if(b>0){d=Math.max(d,sn(0,.26,b));let g=Dt((b-.1)/.42);h=Math.min(h,1-g*g*g)}}this.ph===3&&(h=0,d=1,u=1),n.cu.uInfl.value=h,n.cu.uInk.value=d,n.cu.uS.value=this.s;let l=this.ptr,m=(t.px-this.gx)/this.s,x=(this.gy-t.py)/this.s;if(this.hello>0&&this.ph===1&&(this.hello-=e)<=0&&s.hello&&!a){let b=s.hello();b&&(this.ghost=b,this.gt=0)}if(this.ghost){let b=this.ghost(this.gt+=e);b?(l.on||(l.x=b[0],l.y=b[1]),m=b[0],x=b[1]):this.ghost=null}if(a&&l.on&&e>0){let b=Math.min(1,e*18);l.vx+=((m-l.x)/e-l.vx)*b,l.vy+=((x-l.y)/e-l.vy)*b}else l.vx=0,l.vy=0;if(l.x=m,l.y=x,l.on=a,l.sp=Math.hypot(l.vx,l.vy),s.update({T:this.T,t:o,m:Math.max(0,o-.3),x:this.x,wd:u,infl:h,ink:d,ptr:l,s:this.s,exiting:this.ph===2,tailing:this.ph===3,still:t.calm,row:this,floor:(this.gy-t.H)/this.s+4},e),t.ready&&this.ph===1){let b=!s.covers||s.covers();b!==this.cov&&(this.cov=b,n.span.classList.toggle("x",b),this.whole=!0)}return!0}};async function au(i={},e={}){let t=i.base||"w/",n=document.querySelector(".services");if(!n)return null;let s=[...n.querySelectorAll("li")];if(s.length!==A0||!n.querySelector(".w3"))return null;let r=n.closest(".ww")||n.parentNode,a=matchMedia("(max-width:760px)").matches||matchMedia("(pointer:coarse)").matches,o=()=>document.documentElement.classList.contains("en")?"en":"tr",c=(F,k)=>(X=>typeof X=="function"?X(k):X||[])(e[F].tex);if(i.gate){let F=o();for(let k of Bs)if(e[k.kind]&&!(a&&su.includes(k.kind))){let X=F==="en"?k.en:k.tr;for(let Ae of[X+".json",...e[k.kind].flat?[]:[X+".sdf.png"],...c(k.kind,X).map(ve=>ve.replace("@","")+".webp")])fetch(t+Ae,{priority:"low"}).then(ve=>ve.blob()).catch(()=>{})}await i.gate}let h=document.createElement("canvas");h.className="w3c",h.setAttribute("aria-hidden","true");let d;try{d=new po({canvas:h,alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance",stencil:!1})}catch{return null}let u=d.getContext();if(!(u.getExtension("EXT_color_buffer_float")||u.getExtension("EXT_color_buffer_half_float")))return d.dispose(),null;d.setClearColor(0,0),d.toneMapping=$s,d.toneMappingExposure=1,d.outputColorSpace=en;let l={renderer:d,scene:new li,cam:new dn(20,1,10,5e3),tex:{},cube:null,pr:Math.min(window.devicePixelRatio||1,2),phone:a,msaa:u.getParameter(u.SAMPLES)>0,calm:!!i.calm||matchMedia("(prefers-reduced-motion: reduce)").matches,ready:!!i.ready,shoot:!!i.shoot,T:0,W:1,H:1,ox:0,oy:0,px:-1e4,py:-1e4,pin:!1,hover:null,drag:null,dirty:!1,rows:[],acts:e,lang:null,canvas:h,vars:Object.assign({},i.vars),kinds:Object.assign({},i.kinds),mx:-1e4,my:-1e4,mt:-1e4},m=iu(d);l.scene.environment=m.pmrem,l.cube=m.cube,d.autoClear=!1;let x=new js(16777215,1.9);x.position.set(-.45,.8,.9),l.scene.add(x);let b=l.rows=Bs.map((F,k)=>new Jc(l,s[F.li],k)),g=F=>{let k=Bs[F.i];return k.turn===void 0?k.li:k.turn},f={},A=l.bad={},B=(F,k)=>f[F]||(f[F]=nu(t,F,k)),S=(F=b)=>{let k=0;[...F].sort((X,Ae)=>g(X)-g(Ae)).forEach(X=>{X.spent=!1,X.born=X.cur?l.T+(l.calm||l.ready?0:b0+_0*k++):1/0})};async function T(F){for(let k=0;k<4;k++){let X=b.filter(ae=>e[ae.kind()]&&ae.span(F)).map(ae=>{let xe=ae.id(F),Le=xe.split("|");return{r:ae,id:xe,k:Le[1],tex:c(Le[2],Le[1]),own:Le[1]===ae.own(F)}}).filter(ae=>!ae.r.vars[ae.id]);if(!X.length)break;let Ae=[...new Set(X.flatMap(ae=>ae.tex))].filter(ae=>!l.tex[ae]),[ve,De]=await Promise.all([Promise.all(Ae.map(ae=>ae[0]==="@"?jc(t+ae.slice(1)+".webp",d):Yc(t+ae+".webp",d))),Promise.all(X.map(ae=>B(ae.k).catch(xe=>{if(ae.own)throw xe;return A[ae.k]=1,null})))]);Ae.forEach((ae,xe)=>{l.tex[ae]=ve[xe]});let le=[];X.forEach((ae,xe)=>{De[xe]&&!ae.r.vars[ae.id]&&(ae.r.make(ae.id,De[xe]),le.push(ae.r.vars[ae.id]))}),le.forEach(ae=>{ae.group.visible=!0});try{d.compileAsync?await d.compileAsync(l.scene,l.cam):d.compile(l.scene,l.cam)}catch{}le.forEach(ae=>{ae.group.visible=!1})}l.lang=F,S(b.filter(k=>k.use(F))),p()}async function M(F){l.lang=F;let k=()=>new Promise(le=>{window.requestIdleCallback?requestIdleCallback(le,{timeout:160}):setTimeout(le,24)}),X=b.filter(le=>e[le.kind()]&&le.span(F)&&(l.shoot||!(a&&su.includes(le.kind())))).sort((le,ae)=>ru.indexOf(le.i)-ru.indexOf(ae.i)),Ae={},ve=X.map(le=>{let ae=le.own(F),xe=le.kind();return Promise.all([B(ae,e[xe].flat),...c(xe,ae).map(Le=>Ae[Le]||(Ae[Le]=(Le[0]==="@"?jc(t+Le.slice(1)+".webp",d):Yc(t+Le+".webp",d)).then(P=>{l.tex[Le]=P})))])});ve.forEach(le=>le.catch(()=>{}));let De=0;for(let[le,ae]of X.entries())try{let[xe]=await ve[le];if(await k(),he<0)return;let Le=ae.id(F);ae.make(Le,xe);let P=ae.vars[Le];P.group.visible=!0;try{d.compileAsync&&await d.compileAsync(P.group,l.cam,l.scene)}catch{}if(P.group.visible=!1,await k(),he<0)return;ae.use(F),ae.layout(),ae.spent=!1,ae.born=l.T,ae.hello=.5+.3*De++}catch(xe){console.warn("w3d",ae.kind(),xe)}}function p(){let F=r.getBoundingClientRect(),k=n.getBoundingClientRect(),X=parseFloat(getComputedStyle(n).fontSize),Ae=document.documentElement.clientWidth,ve=Math.round(Math.max(0,k.left-X*.5)),De=Math.min(Ae,k.right+X*1.1),le=Math.round(k.top-X*1.6),ae=k.bottom+X*1.5,xe=Math.max(2,Math.round(De-ve)),Le=Math.max(2,Math.round(ae-le));h.style.left=ve-F.left+"px",h.style.top=le-F.top+"px",h.style.width=xe+"px",h.style.height=Le+"px",(xe!==l.W||Le!==l.H)&&(d.setPixelRatio(l.pr),d.setSize(xe,Le,!1)),l.W=xe,l.H=Le,l.ox=ve,l.oy=le,l.page=le+window.scrollY;let P=Le/2/Math.tan(10*Math.PI/180),ge=l.cam;ge.aspect=xe/Le,ge.position.set(xe/2,-Le/2,P),ge.near=Math.max(10,P-1200),ge.far=P+1200,ge.lookAt(xe/2,-Le/2,0),ge.updateProjectionMatrix(),ge.updateMatrixWorld(),b.forEach(D=>D.layout()),l.dirty=!0}function y(F){let k=d.getPixelRatio(),X=h.width,Ae=h.height,ve=[[0,0,X,Ae]];if(!F){ve=[];for(let le of b)if(le.live){let ae=le.dirty();if(ae.some(xe=>!xe)){ve=[[0,0,X,Ae]],F=!0;break}for(let xe of ae)ve.push([Math.max(0,Math.floor(xe[0]*k)),Math.max(0,Math.floor(xe[1]*k)),Math.min(X,Math.ceil(xe[2]*k)),Math.min(Ae,Math.ceil(xe[3]*k))])}for(let le=0;le<ve.length;le++)for(let ae=le+1;ae<ve.length;ae++){let xe=ve[le],Le=ve[ae];if(xe[0]<Le[2]&&xe[2]>Le[0]&&xe[1]<Le[3]&&xe[3]>Le[1]){ve[le]=[Math.min(xe[0],Le[0]),Math.min(xe[1],Le[1]),Math.max(xe[2],Le[2]),Math.max(xe[3],Le[3])],ve.splice(ae,1),le=-1;break}}}for(let le of b)le.cur&&(le.was=le.cur.group.visible);let De=0;for(let[le,ae,xe,Le]of ve)if(!(xe<=le||Le<=ae)){if(!F)for(let P of b){let ge=P.cur;if(!ge||!P.was)continue;let D=P.box();ge.group.visible=!D||D[0]*k<xe&&D[2]*k>le&&D[1]*k<Le&&D[3]*k>ae,ge.group.visible&&ge.act.part&&ge.act.part((le/k-P.gx)/P.s,(P.gy-Le/k)/P.s,(xe/k-P.gx)/P.s,(P.gy-ae/k)/P.s)}d.setScissor(le/k,(Ae-Le)/k,(xe-le)/k,(Le-ae)/k),d.setScissorTest(!0),d.clear(),d.render(l.scene,l.cam),De+=(xe-le)*(Le-ae)}d.setScissorTest(!1);for(let le of b)le.cur&&(le.cur.group.visible=le.was,le.cur.act.part&&le.cur.act.part(-1e9,-1e9,1e9,1e9));l.area=De/(X*Ae)}l.paint=y;function R(F,k=!0){l.T+=F;let X=!1;for(let Ae of b)X=Ae.update(F)||X;return k&&(l.dirty?(y(!0),l.dirty=!1):X&&y(!1)),X}getComputedStyle(r).position==="static"&&(r.style.position="relative"),r.appendChild(h);let w=l.ready?M(o()):T(o());l.ready||await w;let G=F=>{w=w.then(()=>F===l.lang?0:T(F)).catch(()=>{})},W=F=>{let k=F&&F.closest?F.closest("li"):null,X=null,Ae=1e9;if(k){for(let ve of b)if(ve.li===k&&ve.cur){let De=ve.cur.D.head.ink,le=Math.max(ve.gx+De[0]*ve.s-l.px,l.px-ve.gx-De[2]*ve.s,0);le<Ae&&(Ae=le,X=ve)}}return X},O=F=>{let k=h.getBoundingClientRect();l.px=F.clientX-k.left,l.py=F.clientY-k.top};n.addEventListener("pointermove",F=>{O(F),F.pointerType!=="touch"&&(l.pin=!0,l.hover=W(F.target))},{passive:!0}),n.addEventListener("pointerleave",F=>{F.pointerType!=="touch"&&(l.pin=!1,l.hover=null)}),n.addEventListener("pointerdown",F=>{if(F.pointerType!=="touch")return;O(F);let k=W(F.target);k&&(l.drag={row:k,id:F.pointerId},l.pin=!0,l.hover=k)},{passive:!0}),addEventListener("pointermove",F=>{let k=l.drag;k&&F.pointerId===k.id&&O(F);let X=h.getBoundingClientRect();l.mx=F.clientX-X.left,l.my=F.clientY-X.top,l.mt=l.T},{passive:!0});let I=F=>{let k=l.drag;!k||F.pointerId!==k.id||(l.drag=null,l.pin=!1,l.hover=null)};addEventListener("pointerup",I),addEventListener("pointercancel",I),n.addEventListener("dragstart",F=>F.preventDefault()),l.reword=()=>(w=w.then(()=>T(l.lang)).catch(()=>{}),w),l.pick=(F,k)=>(l.kinds[F]=k,l.reword()),l.replay=F=>{let k=b[F];!k||!k.cur||(k.sleep(!0),k.spent=!1,k.born=l.T)};let q=0,$=()=>{clearTimeout(q),q=setTimeout(p,60)};addEventListener("resize",$),window.ResizeObserver&&new ResizeObserver($).observe(n),document.fonts&&document.fonts.ready&&document.fonts.ready.then(p),new MutationObserver(()=>G(o())).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let K=!0,ie=()=>{l.dirty=!0};window.IntersectionObserver&&new IntersectionObserver(F=>{K=F[0].isIntersecting,K&&ie()},{rootMargin:"200px"}).observe(n),document.addEventListener("visibilitychange",ie),addEventListener("pageshow",ie),addEventListener("focus",ie);let J=l.ready&&a&&window.devicePixelRatio>1.5?1.5:1,V=0,he=0,be=!1,ke=0,ee=0,fe=0,Ce=null,Pe=!0,Me=0,Xe=0,pt=F=>{cancelAnimationFrame(he),he=-1,b.forEach(k=>k.sleep(!0)),h.style.display="none",F&&console.error("w3d",F)},je=F=>{if(he<0||(he=requestAnimationFrame(je),l.ready&&F-V<10.5))return;let k=(F-V)/1e3||0,X=Math.min(.05,k);if(V=F,be||!K||document.hidden)return;(Me+=k)>8&&(Me=0,l.dirty=!0);let Ae=!1;l.ready&&(l.view=[window.scrollY-l.page,window.scrollY-l.page+innerHeight]);try{Ae=R(X)}catch(ve){pt(ve);return}if(Ae&&Pe&&k<.25){if(fe=fe?fe+(k-fe)*.1:k,l.ready&&fe>1/21){if(++Xe>70){pt();return}}else Xe=0;Ce?--Ce.n<=0&&(fe>Ce.before*.85&&(l.pr=Ce.pr,Pe=!1,l.W=0,p()),Ce=null,ke=0):k>1/38?(ee=0,++ke>45&&l.pr>J&&(Ce={before:fe,pr:l.pr,n:45},l.pr=Math.max(J,l.pr-.5),ke=0,l.W=0,p())):++ee>20&&(ke=0)}};return h.addEventListener("webglcontextlost",F=>{F.preventDefault(),pt()}),he=requestAnimationFrame(je),document.documentElement.classList.add("w3on"),l.test=(F,k,X)=>{l.view=null,X=X||{},typeof F=="string"&&(F=b.findIndex(ae=>ae.kind()===F)),be=!0,b.forEach(ae=>{ae.sleep(!0),ae.spent=!1,ae.born=1/0}),l.T=0,l.hover=null,l.pin=!1,l.calm=!!X.calm,p();let Ae=b[F],ve=Ae.cur,De=X.dt||1/60;if(!ve)throw new Error("no material for word "+F);X.all?S():Ae.born=0;let le=ae=>{l.px=Ae.gx+ae[0]*Ae.s,l.py=Ae.gy-ae[1]*Ae.s};for(let ae=0;ae<k-1e-6;ae+=De){if(X.ptr&&ae>=(X.from||0)&&(X.until===void 0||ae<X.until)){let Le=X.ptr,P=X.move;if(P&&ae>=P.t0){let ge=Math.min(1,(ae-P.t0)/(P.t1-P.t0));Le=[P.a[0]+(P.b[0]-P.a[0])*ge,P.a[1]+(P.b[1]-P.a[1])*ge]}le(Le),l.pin=!0,l.hover=Ae}else l.pin=!1,l.hover=null;X.smash!==void 0&&ae>=X.smash&&!Ae.smashed&&(Ae.smashed=1,ve.act.smash(X.at?X.at[0]:ve.cx,X.at?X.at[1]:ve.cy)),R(De,!1)}return Ae.smashed=0,y(!0),{ph:Ae.ph,t:Ae.t,s:Ae.s,gx:Ae.gx,gy:Ae.gy,W:l.W,H:l.H,ink:ve.D.head.ink,state:b.map(ae=>ae.ph?ae.resting?"rest":"live":"plain")}},l.play=(F,k)=>{k=k||{},be=!0,l.view=null;let X=k.dt||1/60;if(k.reset&&(b.forEach(De=>{De.sleep(!0)}),l.T=0,l.hover=null,l.pin=!1,l.drag=null,S(),p()),k.hover!==void 0){let De=k.hover===null?null:b[k.hover];l.hover=De,l.pin=!!De,De&&k.at&&(l.px=De.gx+k.at[0]*De.s,l.py=De.gy-k.at[1]*De.s)}let Ae=0,ve=0;for(let De=0;De<F-1e-6;De+=X)l.area=0,R(X,!!k.draw)&&(Ae++,ve+=l.area);return!k.draw&&!k.blind&&y(!0),{T:l.T,drawn:Ae,area:Ae?ve/Ae:0,state:b.map(De=>De.ph?De.resting?"rest":"live":"plain")}},l.resume=()=>{be=!1},l}var Qi=i=>new rt(i.head.sdf.x0,i.head.sdf.y0,i.head.sdf.w,i.head.sdf.h),_n=(i,e,t,n,s=0)=>{let r=new Qt;return r.setAttribute("position",new Et(new Float32Array([i,e,s,t,e,s,t,n,s,i,n,s]),3)),r.setAttribute("uv",new Et(new Float32Array([0,0,1,0,1,1,0,1]),2)),r.setIndex([0,1,2,0,2,3]),r},Ft=(i,e,t=0)=>{let n=new ln(i,e);return n.frustumCulled=!1,n.renderOrder=t,n};function Pi(i,e,t,n){let s=i.head.ink,r=30,a={tSdf:{value:i.sdf},uSdf:{value:Qi(i)},uOp:{value:0},uBlur:{value:e},uIn:{value:.5},uOff:{value:new nt(t,n)}},o=new Tt({uniforms:a,transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:zn,blendSrc:Ri,blendDst:Sn,blendSrcAlpha:vn,blendDstAlpha:Sn,vertexShader:"varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:pi+"uniform float uOp,uBlur,uIn; uniform vec2 uOff; varying vec2 vQ; void main(){ float a=smoothstep(-uBlur,uBlur*uIn,sdAt(vQ-uOff))*uOp; gl_FragColor=vec4(0.,0.,0.,a); }"}),c=Ft(_n(s[0]-r,s[1]-r-6,s[2]+r,s[3]+r),o,-10);return c.userData.u=a,c}var E0=12,M0=2.2,V_=new nt(17,5);var W_=Zt+`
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
}`,q_=`uniform sampler2D tB; uniform float uNow; varying vec2 vUv; void main(){ gl_FragColor=vec4(0.,0.,0.,step(uNow-texture2D(tB,vUv).a,${(E0+M0).toFixed(1)})); }`;var w0="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",K_=Zt+`
varying vec2 vQ; uniform vec2 uN; uniform float uRad,uOn,uSeed,uPx; uniform vec3 uCol;
void main(){ float L=length(uN); vec2 d=uN/L; float u=dot(vQ,d)/L, v=dot(vQ,vec2(-d.y,d.x)), w=mix(uRad*.8,1.4,clamp(u,0.,1.));
  float jet=exp(-v*v/(w*w)*2.)*smoothstep(-.7,.25,u)*smoothstep(1.02,.93,u)*mix(.45,1.,clamp(u,0.,1.)), puff=exp(-dot(vQ,vQ)/(uRad*uRad)*1.5)*.55;
  float n=.5+.9*fbm2(vQ*.16+vec2(uSeed*3.7,uSeed*2.3)), gr=mix(.8,step(.45,h21(floor(vQ*1.7)+uSeed))*1.5,.5*smoothstep(2.,.8,uPx));
  float a=clamp(max(jet,puff)*n*gr,0.,1.)*.78*uOn; gl_FragColor=vec4(mix(uCol,vec3(1.),.18)*a,a); }`;var ti=(i,e,t=w0,n={})=>new Tt({uniforms:i,vertexShader:t,fragmentShader:e,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,...n});var ou={1:{marka:{R:[-10.5,-14.077,315.577,118.077],letters:[{food:"pizza",box:[3,.39,76.24,76.72],type:[3.5,87.25]},{food:"apple",body:63.74,box:[79.44,.39,131.17,70.91],type:[89.62,141.88]},{food:"aubergine",box:[134.37,.58,176.8,62.19],type:[147,181.75]},{food:"corn",box:[180,.19,233.28,82.54],type:[185.5,237.5]},{food:"donut",box:[236.48,-.19,291.5,63.55],type:[238.75,291]}],tops:[[0,"pepperoni",60.25,56.28,10.66],[0,"pepperoni",17.05,30.9,10.75],[0,"basil",27.41,47.86,7.94],[0,"basil",61.51,28.29,9.11],[1,"leaf",100.94,65.1,26.33]],sprinkles:[[273.54,56.24,-.88,5.22,2.36,.922,.094,.082],[267.81,56.64,-2,2.68,1.46,.984,.769,.796],[259.89,60.82,-3,4.36,.83,.984,.584,.655],[253.08,46.47,-1.44,3.2,1.98,.988,.722,.153],[273.5,48.14,-.89,5.38,3.47,.992,.78,.29],[264.28,52.37,-2.85,5.2,2.42,.098,.373,.694],[278.87,48.29,-.86,10.13,2.47,.341,.412,.176],[280.21,52.93,-.88,5.87,1.72,.953,.914,.898],[284.45,42.91,-1.43,6.03,2.95,.443,.584,.49],[269.37,53.59,-2.64,3.82,2.48,.208,.42,.733],[277.63,41.05,2.39,5.46,2.44,.961,.886,.878],[257.3,49.84,-2.86,4.22,3.76,.965,.82,.718],[281.11,35.18,-1.35,5.36,2.26,.906,.067,.063],[285.99,31.69,-1.17,5.38,1.77,.933,.859,.833],[262.85,30.81,-2.34,3.08,2.45,.953,.788,.816],[251.03,42.62,-2.87,2.03,1.22,.988,.475,.549],[269.08,34.75,-2.64,12.96,4.38,.98,.78,.753],[283.52,25.76,-1,6.39,2.07,.276,.363,.09],[282.33,21.74,-1.53,3.61,2.13,.173,.408,.643],[278.55,18.47,-1.11,5.32,2.18,.067,.345,.665],[250.88,24.98,-2.05,9.44,3.68,.984,.337,.094],[277.86,29.89,-1.46,9.47,3.34,.976,.886,.875],[253.06,12.02,2.73,6.18,3.52,.222,.29,.416],[247.03,11.49,2.98,4.6,2.01,.973,.89,.871],[275.48,24.17,-1.72,3.98,1.91,.984,.82,.843],[283.69,13.73,-1.83,8.74,2.92,.988,.749,.224],[243.6,16.65,-2.12,3.99,2.65,.463,.337,.275],[255.49,7.12,-1.49,5.16,1.61,.973,.914,.898],[275.83,14.17,-1.46,3.34,2.29,.239,.31,.549],[248.58,19.15,2.42,8.32,2.43,.992,.749,.239],[259.29,9.74,-1.31,7.89,3.88,.839,.443,.278],[279.09,10.21,-.96,4.03,2.18,.996,.712,.212]]},brand:{R:[-10.5,-14.077,295.769,118.077],letters:[{food:"pizza",box:[3,-.17,64.06,76.33],type:[3.5,62]},{food:"aubergine",box:[67.96,-.17,107.04,59.61],type:[65.75,98]},{food:"apple",body:55.65,box:[110.94,-.17,162.59,64.27],type:[99.25,151.5]},{food:"corn",box:[166.49,-.17,215.86,54.45],type:[156.5,211.5]},{food:"donut",box:[219.76,-.17,271.75,72.54],type:[214.75,271.25]}],tops:[[0,"pepperoni",20.62,59.1,8.87],[0,"pepperoni",19.75,16.97,8.7],[0,"pepperoni",47.31,24.72,8.79],[0,"basil",45.48,58.58,8.61],[0,"basil",18.53,35.23,7.84],[2,"leaf",140.78,57.37,22.67]],sprinkles:[[262.77,68.26,-3.08,3.34,1.91,.976,.827,.831],[259.54,64.18,-1.24,4.94,3.68,.735,.606,.682],[259.38,57.59,-2.48,4.88,1.54,.961,.827,.69],[265.79,61.15,2.88,2.99,2.85,.961,.827,.82],[265.62,66.15,-2.35,4.14,1.77,.635,.71,.443],[261.93,54.6,-.85,3.28,1.41,.514,.475,.337],[266.19,50.2,-1.04,4.16,1.59,.735,.569,.435],[249.65,46.2,-2.33,2.44,2.15,.98,.816,.718],[265.48,56.5,-2.45,2.78,1.65,.612,.545,.333],[261.93,47.8,-.98,3.12,1.76,.392,.416,.549],[259.1,52.56,-.82,4.24,2.09,.945,.763,.776],[245.23,41.27,-1.92,1.89,1.13,.965,.553,.294],[247.18,47.32,3.05,1.71,1.13,.973,.857,.82],[258.64,46.76,-1.14,5.06,1.73,.945,.767,.761],[264.9,40.91,-1.24,2.83,2.48,.812,.365,.224],[266.66,53.92,-2.13,1.52,1.32,.914,.578,.329],[231.05,40.48,2.87,4.2,1.71,.729,.325,.302],[259.36,40.38,-2,2.7,2.28,.969,.847,.792],[242.73,46.96,3.04,7.27,3.46,.976,.8,.804],[236.77,45.1,2.88,4.45,2.99,.984,.702,.435],[239.92,39.65,-1.1,6.63,2.72,.61,.471,.588],[254.8,44.44,2.54,4.62,3.77,.525,.592,.769],[234.32,33.04,2.4,4.08,1.97,.518,.52,.396],[265.45,45.32,-2.43,3.43,1.82,.965,.847,.808],[266.32,36.88,-2.62,2.88,1.63,.957,.851,.839],[233.82,42.57,-2.67,3.75,2.5,.984,.784,.804],[262.6,31.96,-1.18,3.24,1.66,.961,.847,.824],[227.88,31.95,-.86,4.59,1.88,.396,.516,.657],[253.28,38.42,2.43,4.06,2.86,.824,.598,.537],[249.02,41.28,-2.01,5.52,1.74,.945,.839,.8],[266.31,32.99,2.45,2.82,2.03,.357,.439,.571],[237.2,36.24,-.98,2.56,1.53,.965,.763,.604],[233.29,27.27,-1.22,4.08,3.25,.925,.675,.463],[227.63,26.19,-1.15,4.17,2.69,.965,.757,.655],[259.08,35.46,-2.63,5.01,1.59,.653,.547,.216],[229.29,36.59,3.03,3.27,1.94,.961,.902,.882],[259.78,29.14,-2.83,3.84,2.47,.298,.424,.696],[234.32,21.39,-2.46,4.56,2.22,.973,.839,.802],[258.6,23.8,-1.09,3.98,1.63,.949,.753,.714],[264.01,20.61,2.38,4.34,1.82,.375,.494,.325],[237.63,16.47,-2.4,4.64,2.02,.98,.859,.827],[265.69,26.5,-2.51,6.81,2.92,.949,.624,.604],[228.68,16.99,-2.18,4.38,1.63,.949,.745,.525],[266.13,15.73,-2.3,4.52,1.78,.743,.625,.416],[257.58,20.74,2.53,2.27,1.32,.973,.741,.573],[228.12,22.64,2.42,2.95,1.31,.973,.588,.288],[237.69,10.26,-2.4,5.33,1.9,.235,.4,.643],[259.43,8.67,-2.03,2.61,1.98,.953,.827,.659],[263.94,8.76,-.97,3.85,1.53,.886,.29,.188],[246.58,13.62,-2.08,5.85,3.28,.667,.729,.471],[255.49,18,-2.53,3.34,2.09,.973,.71,.514],[241.16,15,-1.86,2.89,2.19,.984,.898,.902],[251.51,14.54,-.99,3.8,2.02,.98,.824,.792],[259.18,14.69,-2.24,8.22,2.46,.973,.682,.435],[243.16,7.52,-.99,4.76,1.63,.933,.855,.843],[265.22,11.24,3.04,3,1.55,.984,.829,.839],[249.47,7.69,-1.35,3.53,2.3,.875,.553,.176],[232.38,12.21,-2.07,4.66,1.67,.957,.78,.545],[231.48,15.52,-1.94,2.34,1.65,.718,.482,.278],[253.44,9.57,-1.32,3.04,2.1,.961,.847,.682]]}},2:{marka:{R:[-10.5,-14.077,315.577,118.077],letters:[{food:"melon",box:[3,.18,80.13,76.68],type:[3.5,87.25]},{food:"apple",body:57.38,box:[84.03,0,136.34,66.05],type:[89.62,141.88]},{food:"banana",box:[140.24,0,180.6,60.56],type:[147,181.75]},{food:"aubergine",box:[184.5,0,233.59,79.16],type:[185.5,237.5]},{food:"donut",box:[237.49,0,291.5,56.84],type:[238.75,291]}],tops:[[0,"seed",65.52,59.22,3.19],[0,"seed",18.15,56.32,3.19],[0,"seed",64.59,41.95,3.19],[0,"seed",22.9,37.44,3.19],[0,"seed",38.28,31.08,3.19],[1,"leaf",111.51,58.79,25]],sprinkles:[[252.64,52.56,-2.74,4.96,1.11,.988,.647,.71],[283.16,42.26,-2.6,3.42,2.15,.145,.49,.137],[250.73,48.52,-1.1,2.4,2.24,.945,.625,.188],[249.87,39.22,-.87,6.1,2.2,.973,.663,.49],[273.86,39.58,-2.44,3.92,1.83,.157,.42,.139],[275.65,48.76,2.97,6.61,6.2,.992,.651,.451],[261.45,45.71,-3.14,4.84,3.02,.498,.357,.094],[277.57,38.83,-1.64,4.15,2.34,.094,.32,.653],[244.73,42.77,-2.51,3.3,2.16,.365,.478,.176],[269.51,44.5,-1.8,4.1,2.43,.988,.612,.086],[274.69,34.32,3.05,2.95,1.52,.992,.694,.749],[284.57,31.5,2.66,3.06,1.72,.988,.655,.141],[254.12,43.17,2.65,3.97,3.18,.057,.206,.612],[279.07,43.44,2.82,2.45,1.51,.992,.788,.796],[264.15,29.11,2.99,6.33,1.33,.988,.718,.776],[271.22,29.47,-2.23,10.03,3.64,.988,.796,.835],[244.67,37.07,-2.69,3.48,1.93,.11,.424,.718],[281.32,34.2,-1.41,3.62,2.48,.802,.053,.02],[257.36,29.12,-3.12,6.04,2.48,.992,.669,.586],[243.86,21.18,2.91,4.38,1.9,.965,.473,.171],[249.58,27.53,-2.64,7.4,3.21,.988,.816,.835],[278.16,25.7,-2.4,10.74,2.7,.98,.792,.808],[253.75,23.86,-2.24,5.79,2.01,.114,.357,.584],[275.98,18.11,-1.49,3.85,3.16,.91,.327,.129],[245.09,15.28,-2.18,3.19,2.74,.745,.322,.094],[275.53,28.55,-2.2,4.9,2.76,.914,.153,.173],[282.11,14.63,-1.9,3.84,3.04,.969,.694,.576],[279.32,21.72,-1.57,1.59,1.34,.992,.824,.824],[246.43,11.16,-2.51,4.35,1.91,.09,.51,.251],[283.75,23,-2.65,4.08,2.2,.047,.302,.694],[249.52,19.17,-.79,6.28,1.83,.988,.71,.433],[252.62,14.12,-1.1,6.71,1.91,.965,.816,.796],[266.9,12.64,-2.47,12.54,4.89,.988,.808,.839],[258.46,8.58,-1.13,3.75,2,.988,.835,.537],[275.8,10.32,2.7,9.31,3.12,.988,.565,.153],[257.82,14.35,2.61,3.65,2.52,.09,.282,.559],[243.32,12.3,-1.09,2.75,1.07,.992,.576,.647],[285.09,11.46,-1.97,2.76,2.02,.992,.506,.078],[252.7,6.32,-2.39,5.05,2.11,.902,.141,.163]]},brand:{R:[-10.5,-14.077,295.769,118.077],letters:[{food:"melon",box:[3,0,62.07,74.5],type:[3.5,62]},{food:"banana",box:[65.27,.18,105.88,59.24],type:[65.75,98]},{food:"apple",body:56.76,box:[109.08,.53,162.47,62.44],type:[99.25,151.5]},{food:"aubergine",box:[165.67,.53,214.27,71.13],type:[156.5,211.5]},{food:"donut",box:[217.47,.18,271.75,75.21],type:[214.75,271.25]}],tops:[[0,"seed",43.07,63.82,3.19],[0,"seed",22.24,39.68,3.19],[0,"seed",48.76,32.41,3.19],[0,"seed",19.61,23.91,3.19],[0,"seed",47.39,20.97,3.19],[2,"leaf",139.06,58.53,25.48]],sprinkles:[[264.73,70.07,-2.21,3.49,1.81,.949,.537,.286],[265.65,66.52,-1.55,2.33,1.34,.988,.871,.812],[259.5,70.23,-1.79,5.68,4.86,.961,.792,.804],[256.47,64.33,-2.61,5.52,2.99,.957,.6,.459],[267.64,63.32,2.36,2.71,1.68,.29,.382,.382],[258.74,60.29,3.02,4.54,2.39,.976,.729,.614],[262.78,64.03,2.37,3.91,1.48,.298,.429,.596],[251.18,49.03,2.43,2.43,2.11,.525,.504,.543],[255.91,50.74,-2.8,5.33,1.92,.941,.494,.349],[265.02,57.51,-1.85,4.96,1.99,.91,.58,.318],[259.38,55.48,-2.66,4.92,2.11,.569,.427,.341],[254.88,53.71,-2.51,2.53,2.18,.992,.788,.816],[257.84,43.9,-1.06,3.5,1.78,.976,.743,.576],[246.77,43.63,-1.97,2.17,1.31,.965,.643,.329],[260.44,50.19,-1.86,3.13,1.99,.973,.702,.402],[261.28,39.76,-1.71,1.87,1.03,.988,.686,.4],[265.26,51.29,-2.27,1.84,1.38,.992,.702,.38],[252.56,44.05,-.8,4.2,1.96,.478,.345,.306],[257.81,37.92,-1.79,3.9,2.74,.51,.443,.345],[265.8,38.28,2.42,2.72,1.66,.257,.402,.58],[241.99,44.64,-2.45,3.37,1.82,.953,.745,.765],[256.04,47.02,2.8,1.84,1.43,.992,.769,.761],[262.69,45.86,3.14,3.3,2.29,.365,.416,.224],[237.56,42.11,-1.11,2.18,1.38,.933,.529,.192],[266.15,48.11,-.96,2.54,1.92,.451,.467,.569],[236.24,46.12,-3.09,2.57,2.06,.333,.416,.602],[225.48,33.05,-1.69,2.05,1.51,.984,.671,.298],[265.31,41.76,-2.35,3.45,1.37,.957,.753,.549],[229.13,35.15,-1.75,2.59,1.34,.569,.384,.38],[231.71,42.13,-1.13,2.89,1,.992,.769,.486],[259.23,32.54,-2.2,5.26,2.35,.961,.725,.557],[262.42,27.91,-.84,3.99,1.58,.241,.408,.414],[226.12,39.29,-2.09,10.71,3.17,.776,.651,.671],[231.17,25.11,-2.8,2.18,1.4,.957,.773,.814],[229.11,28.45,3.03,5.14,2.06,.529,.427,.392],[231.61,36.18,-.95,3.77,1.91,.459,.451,.537],[265.27,32.91,-.96,4,1.6,.925,.737,.69],[263.39,21.23,2.64,2.08,1.65,.969,.776,.675],[258.17,27.1,-2.03,4.05,1.22,.984,.696,.61],[266.6,22.47,-2.8,2.12,1.35,.482,.314,.341],[222.77,32.08,-1.25,3.11,1.62,.69,.616,.635],[224.08,27.61,-2.4,3.1,1.67,.451,.5,.339],[225.4,19.41,3.03,3.07,2,.539,.51,.431],[260.03,16.47,-1.38,3.23,2,.412,.375,.259],[237.7,16.17,-3.06,8.95,2.35,.898,.604,.451],[258.66,23.92,-.83,3.2,1.29,.988,.812,.757],[230.88,20.58,2.76,3.97,1.88,.29,.42,.302],[257.07,19.85,-2.76,1.81,1.16,.984,.6,.306],[244.44,12.85,-2.42,2.41,1.39,.98,.833,.843],[264.81,16.6,-3.05,1.99,1.43,.961,.61,.314],[225.17,22.87,-2.15,2.6,1.69,.996,.671,.298],[266.23,25.48,-2.26,1.99,.99,.969,.667,.408],[256.34,23.19,-1.24,1.59,1.25,.988,.78,.816],[232.11,11.89,-1.95,3.37,2.02,.267,.433,.406],[238.98,9.35,-2.28,4.19,1.64,.282,.376,.22],[247.88,9.15,-1.36,3.74,2.7,.62,.533,.541],[264.4,12.27,2.41,3.43,1.71,.953,.769,.62],[234.9,19.33,-2.92,1.93,1.16,.976,.765,.606],[263.31,8.4,2.36,2.81,2.22,.863,.392,.137],[237.01,12.91,-1.73,1.89,1.37,.98,.694,.345],[228.54,15.82,-2,4.09,1.89,.965,.8,.757],[244.33,7.87,-2.58,4.12,1.97,.951,.729,.684],[258.76,9.92,2.41,2.13,1.09,.98,.722,.639],[258.79,7.31,-1.05,2.74,2.02,.951,.61,.275],[250.64,16.65,-2.67,10.45,3.72,.973,.78,.792],[255.17,13.82,3.01,2.62,1.66,.988,.68,.306],[241.81,12.16,-1.4,2.13,1.51,.976,.569,.255],[234.85,8.6,-1.19,1.91,1.2,.98,.667,.298],[252.86,10.69,2.36,3.68,2.04,.363,.435,.675]]}}};var _o=10,Ao=150,cu=760,Zc=.12,lu=.4,Ts=.36,bo=150,$c=2.3,C0={pizza:{flesh:[.98,.88,.62],skin:[.74,.2,.08],bits:[6,7,6,4,5]},melon:{flesh:[1,.52,.46],skin:[.88,.1,.12],bits:[12,13,12,17]},apple:{flesh:[1,.965,.84],skin:[.6,.06,.06],bits:[8,8,17]},apple2:{flesh:[1,.985,.87],skin:[.42,.62,.06],bits:[9,9,18]},aubergine:{flesh:[.955,.945,.8],skin:[.2,.06,.24],bits:[16,15,16]},banana:{flesh:[1,.955,.8],skin:[.94,.76,.16],bits:[14,19,14]},corn:{flesh:[.985,.94,.72],skin:[.9,.66,.08],bits:[10,10,10]},donut:{flesh:[.955,.77,.46],skin:[.96,.46,.63],bits:[11,20,11,21,23]}},pu=`uniform vec4 uBite[${_o}];
// distance to the nearest bite (positive: still there), with the marks of teeth in its rim; n points into the bite
float bites(vec2 p,out vec2 n){ float b=1e3; n=vec2(0.,1.); for(int i=0;i<${_o};i++){ vec4 c=uBite[i]; if(c.z<=.01) continue; vec2 d=p-c.xy; float l=length(d), a=atan(d.y,d.x), e=l-c.z*(.90+.13*abs(sin(a*4.5+c.w))); if(e<b){ b=e; n=-d/max(l,1e-3); } } return b; }
`,mu=`uniform vec4 uM,uS,uF; uniform vec2 uH;
// the letter as a soft thing: uM moved by x,y, turned, bent; uS wide, high, how far its loose end is lifted, middle; uF the hinge of that end and its length; uH height, where it turns
vec2 place(vec2 p){
  if(uS.z!=0.){ float w=clamp((p.x-uF.x)/uF.z,0.,1.); if(p.y>uF.w&&w>0.){ float a=uS.z*w*(2.-w)*smoothstep(0.,8.,p.y-uF.w), s=sin(a), c=cos(a); vec2 d=p-uF.xy; p=uF.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c); } }
  vec2 d=vec2(p.x-uS.w,p.y); float h=clamp(p.y/uH.x,-.1,1.2);
  d.x*=uS.x+(1.-uS.y)*.45*(1.-h)*step(uS.y,1.); d.y*=uS.y; d.x+=uM.w*h*h*uH.x;
  float s=sin(uM.z), c=cos(uM.z); d.y-=uH.y; d=vec2(d.x*c-d.y*s,d.x*s+d.y*c); d.y+=uH.y; return vec2(uS.w,0.)+d+uM.xy; }
`,S0=`varying vec2 vQ; ${mu} void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(place(position.xy),0.,1.); }`,B0=Zt+pu+`varying vec2 vQ; uniform sampler2D tB; uniform vec4 uR; uniform vec3 uFlesh,uSkin; uniform float uPx,uOp,uShine,uIn;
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
}`,hu=`varying vec2 vQ; uniform vec4 uC,uK; ${mu} void main(){ vQ=position.xy; vec2 d=(position.xy-uK.xy)*uK.zw; float s=sin(uC.z), c=cos(uC.z); vec2 p=uK.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c)+uC.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(place(p),0.,1.); }`,uu=pu+`varying vec2 vQ; uniform sampler2D tT,tI; uniform vec4 uR; uniform float uPx,uOp,uA,uCount,uDark;
void main(){ vec2 u=(vQ-uR.xy)/uR.zw; vec4 t=texture2D(tT,u,-.6);
#ifdef SPRINKLE
  t*=step(.5/255.,texture2D(tI,u).r)*step(texture2D(tI,u).r*255.,uCount+.5);
#endif
  vec2 n; float e=bites(vQ,n)-2.6; t.rgb*=uDark; gl_FragColor=t*(uA*uOp*smoothstep(-uPx*.6,uPx*.6,e)); }`,T0=pi+`varying vec2 vQ; uniform vec4 uL[5]; uniform float uPx,uOp; void main(){ float a=0.; for(int i=0;i<5;i++){ vec4 l=uL[i]; if(vQ.x>=l.x&&vQ.x<l.y&&l.z>.03) a=smoothstep(-uPx*.55,uPx*.55,sdAt(vec2(vQ.x,vQ.y/l.z))); } gl_FragColor=vec4(vec3(${qn.toFixed(4)}),1.)*a*uOp; }`,D0="varying vec2 vQ; uniform vec4 uL[5]; uniform float uOp; void main(){ float a=0.; for(int i=0;i<5;i++){ vec4 l=uL[i]; if(l.z<=0.) continue; float x=max(abs(vQ.x-l.x)-l.y*.86,0.)/(l.y*.16+3.*l.w), y=(vQ.y+.9)/(2.3*l.w); a+=l.z*exp(-x*x-y*y); } a=min(a,.6); gl_FragColor=vec4(0.,0.,0.,a*uOp); }",du="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",R0="attribute vec4 aP,aK; attribute vec4 aC; varying vec2 vU; varying vec4 vK,vC; void main(){ vU=position.xy; vK=aK; vC=aC; float s=sin(aP.z), c=cos(aP.z); vec2 d=position.xy*aP.w*vec2(aK.y,1.); gl_Position=projectionMatrix*modelViewMatrix*vec4(aP.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c),0.,1.); }",F0=`varying vec2 vU; varying vec4 vK,vC; uniform sampler2D tP; uniform float uOp;
void main(){ if(vK.w>.5){ vec2 q=vU; float r=vC.a, d=length(vec2(max(abs(q.x)-(1.-r),0.),q.y))-r, w=fwidth(d); float a=smoothstep(w*.6,-w*.6,d)*vK.z; vec3 c=vC.rgb*(.86+.30*q.y/r)+.35*smoothstep(.45*r,.1*r,abs(q.y-.38*r)); gl_FragColor=vec4(clamp(c,0.,1.)*a,a)*uOp; return; }
  float n=floor(vK.x+.5); vec2 cell=vec2(mod(n,6.),floor(n/6.)); vec2 u=vec2((cell.x+vU.x*.5+.5)/6.,1.-(cell.y+.5-vU.y*.5)/4.); gl_FragColor=texture2D(tP,u,-.7)*vK.z*uOp; }`;function fu(i,e,t,n,s){let r=[],a=[];for(let c=0;c<=s;c++)for(let h=0;h<=s;h++)r.push(i+(t-i)*h/s,e+(n-e)*c/s,0);for(let c=0;c<s;c++)for(let h=0;h<s;h++){let d=c*(s+1)+h;a.push(d,d+1,d+s+2,d,d+s+2,d+s+1)}let o=new Qt;return o.setAttribute("position",new Et(new Float32Array(r),3)),o.setIndex(a),o}function I0(i,e,t,n,s){let r=n.split("_")[0],a=ou[s][r],o=i.tex,c=e.head.ink,h="@fo"+s+"_"+r,d=new rt(...a.R),u=F=>({value:F}),l=u(1),m=u(1),x=u(-1e3),b=o[h+".i"];b.minFilter!==Ut&&(b.minFilter=b.magFilter=Ut,b.generateMipmaps=!1,b.needsUpdate=!0);let g=7,f=(F=1,k)=>{g=g*16807%2147483647;let X=g/2147483647;return k===void 0?X*F:F+(k-F)*X},A=F=>F[Math.floor(f(F.length))],B=Math.ceil(d.z),S=Math.ceil(d.w),T=(()=>{try{let F=document.createElement("canvas");F.width=B,F.height=S;let k=F.getContext("2d",{willReadFrequently:!0});return k.drawImage(o[h+".b"].image,0,0,B,S),k.getImageData(0,0,B,S).data}catch{return null}})(),M=(F,k)=>{let X=Math.floor(F-d.x),Ae=Math.floor(d.y+d.w-k);return X>=0&&Ae>=0&&X<B&&Ae<S&&(!T||T[(Ae*B+X)*4+3]>120)},p=u(Array.from({length:_o},()=>new rt(0,0,0,0))),y=[],R={tB:u(o[h+".b"]),tT:u(o[h+".t"]),tI:u(b),uR:u(d),uBite:p,uPx:l,uOp:m,uShine:x},w=u(a.letters.map((F,k,X)=>new rt(k?(X[k-1].type[1]+F.type[0])/2:F.type[0]-4,k<X.length-1?(F.type[1]+X[k+1].type[0])/2:F.type[1]+4,1,0))),G=u(a.letters.map(()=>new rt(0,1,0,1))),W=(F,k)=>(F.renderOrder=k,y.push(F),F);W(Ft(_n(c[0]-16,-10,c[2]+16,8),ti({uL:G,uOp:m},D0,du)),0),e.sdf&&W(Ft(_n(c[0]-4,c[1]-3,c[2]+4,c[3]+3),ti({tSdf:u(e.sdf),uSdf:u(Qi(e)),uL:w,uPx:l,uOp:m},T0,du)),1);let O=a.letters.map((F,k)=>{let[X,Ae,ve,De]=F.box,le=C0[F.food==="apple"&&s===2?"apple2":F.food],ae=F.food==="apple",xe={i:k,food:F.food,x0:X,y0:Ae,x1:ve,y1:De,w:ve-X,h:De,cx:(X+ve)/2,bits:le.bits,t0:Zc+lu*k,tx:0,ty:0,vy:0,rot:0,turn:[-.42,.34,-.3,.38,-.34][k],sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,tops:[],eat:[]};xe.u={uM:u(new rt),uS:u(new rt(1,1,0,xe.cx)),uF:u(new rt(X+xe.w*.52,De*.8,xe.w*.5,De*.5)),uH:u(new nt(De,De*.5))},xe.uIn=u(1);let Le={...R,...xe.u,uIn:xe.uIn,uFlesh:u(new se(...le.flesh)),uSkin:u(new se(...le.skin))};if(ae){let ge=F.body;xe.uWhole=u(0),xe.uEat=u(Array.from({length:6},()=>new rt(0,0,0,0))),Object.assign(Le,{tA:u(o["@fo.a"]),uWhole:xe.uWhole,uEat:xe.uEat,uAr:u(new rt(X-.5,-.6,xe.w+1,ge+1.2)),uAu:u(new rt((5+(s===2?320:0))/640,4/330,310/640,322/330))}),xe.plan=[[.98,.6,.3,.3],[.06,.66,.27,.56],[.46,.33,.25,.82],[1,.17,.3,1.08],[.4,.4,1.3,1.36]].map(D=>({x:X+xe.w*D[0],y:ge*D[1],r:xe.w*D[2],t:D[3]})),xe.body=ge}let P=ti(Le,B0,S0);return ae&&(P.defines={WHOLE:1}),xe.mesh=W(Ft(fu(X-2,Ae-1.5,ve+2,De+1.5,10),P),10+k*10),xe});a.tops.forEach(([F,k,X,Ae,ve],De)=>{let le=O[F],ae={kind:k,x:X,y:Ae,r:ve,ox:0,oy:0,rot:0,sx:1,sy:1,a:1,t0:le.t0+Ts+.1+le.tops.length*(k==="seed"?.07:.13),j:-1,up:14,vr:0,land:!1,u:{uC:u(new rt),uK:u(new rt(X,Ae,1,1)),uA:u(1),uDark:u(1)}},xe=k==="leaf"?ve+2:ve+(k==="basil"?3:1);ae.mesh=W(Ft(_n(X-(k==="leaf"?3:xe),Ae-(k==="leaf"?5:xe),X+xe,Ae+xe),ti({...R,...le.u,...ae.u,uCount:u(0)},uu,hu)),11+F*10+le.tops.length),le.tops.push(ae)});let I=O.find(F=>F.food==="donut"),q=a.sprinkles.length,$=u(0);if(I){let F={uC:u(new rt),uK:u(new rt(0,0,1,1)),uA:u(1),uDark:u(1)},k=ti({...R,...I.u,...F,uCount:$},uu,hu);k.defines={SPRINKLE:1},W(Ft(fu(I.x0,I.y0,I.x1,I.y1,8),k),11+I.i*10)}let K=new mn;K.setAttribute("position",new Et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),K.setIndex([0,1,2,0,2,3]);let ie=["aP","aK","aC"].map(F=>{let k=new Gt(new Float32Array(Ao*4),4);return k.setUsage(fi),K.setAttribute(F,k),k});K.instanceCount=0,W(Ft(K,ti({tP:u(o["@fo.p"]),uOp:m},F0,R0)),90);let J=[],V=null,he=null,be=null,ke=0,ee=(F,k)=>{F.vs-=k,F.still=!1},fe=(F,k,X,Ae,ve={})=>{for(let De=0;De<Ae&&J.length<Ao;De++){let le=ve.dir===void 0?f(-1,1)*1.25:ve.dir+f(-.7,.7),ae=f(90,230)*(ve.v||1);J.push({x:k+f(-3,3),y:X+f(-2,3),vx:Math.sin(le)*ae,vy:Math.cos(le)*ae*(ve.up||1),rot:f(6.28),vr:f(-11,11),s:f(2.6,4.7)*(ve.s||1),n:ve.n===void 0?A(F.bits):ve.n,t:0,life:f(.75,1.25)*(ve.life||1),f:1})}},Ce=F=>{for(let k=0;k<30;k++){let X=f(F.x0+6,F.x1-6),Ae=f(F.h*.35,F.h*.86);if(M(X,Ae)){J.length<Ao&&J.push({x:X,y:Ae,vx:f(-85,85),vy:f(200,330),rot:f(6.28),vr:f(-9,9),s:f(6.6,8.8),n:Math.floor(f(4)),t:0,life:1.55,f:1,grow:.09}),ee(F,.9);return}}},Pe=(F,k,X,Ae,ve)=>{let De=V.bite.find(le=>le.r<=0)||V.bite.reduce((le,ae)=>ae.t>le.t?ae:le);Object.assign(De,{x:k,y:X,r:Ae,t:0,l:F,w:f(6.28)}),ee(F,2.6),F.vb+=(ve||0)*.9,fe(F,k,X,5,{v:.9}),F.tops.forEach(le=>{le.kind==="leaf"&&(le.vr+=f(-5,5))})},Me=(F,k,X,Ae)=>{let ve=null,De=30,le=(ae,xe)=>ae>=F.x0&&ae<=F.x1&&M(ae,xe);for(let ae=0;ae<24;ae++){let xe=Math.cos(ae/24*6.2832),Le=Math.sin(ae/24*6.2832);for(let P=1.5;P<De;P+=1.5)if(!le(k+xe*P,X+Le*P)){let ge=P+([5,9,13,17,21].some(D=>le(k+xe*(P+D),X+Le*(P+D)))?12:0);ge<De&&(De=ge,ve=[k+xe*(P-Ae*.34),X+Le*(P-Ae*.34)]);break}}return ve||[k,X]},Xe=()=>({next:.8,last:-1,bite:Array.from({length:_o},()=>({x:0,y:0,r:0,t:0,w:0,l:null})),bx:-1e3,by:-1e3,wait:0,shine:0,glint:!1,rain:0,on:!1,hop:-1});V=Xe();let pt=Zc+lu*(O.length-1)+Ts+1.75;function je(F){if(F.food!=="apple"&&F.food!=="corn"&&f()<.3)for(let k=0;k<40;k++){let X=f()<.5,Ae=f(F.h*.25,F.h*.9),ve=X?F.x1:F.x0,De=0;for(;!M(ve,Ae)&&De++<F.w;)ve+=X?-1:1;if(De<F.w*.5){Pe(F,ve+(X?2.5:-2.5),Ae,8.5,X?-1:1);return}}if(F.food==="pizza"||F.food==="melon"){let k=A(F.tops);k.j<0&&(k.j=0,k.up=F.food==="melon"?22:17,ee(F,.8)),F.food==="pizza"&&f()<.6&&fe(F,k.x,k.y,2,{n:A([6,5]),v:.6,up:1.3,dir:0})}else F.food==="apple"?(F.tops.forEach(k=>{k.vr+=f()<.5?9:-8}),ee(F,1.1),fe(F,F.x1-3,F.body*.55,2,{n:F.bits[2],v:.5,s:.8})):F.food==="banana"?(F.vf+=7,F.vb-=.5,F.still=!1):F.food==="corn"?(V.pops=3+Math.floor(f(3)),V.popT=0,V.popL=F):F.food==="donut"?(V.rain=9,V.rainT=0,ee(F,.5)):(F.vb+=f()<.5?2.1:-2.1,ee(F,1.4));F.still=!1}return{build:pt,cool:1,lead:.4,mode:"deflate",tail:0,pivot:y,flat:[],reset(){g=7,V=Xe(),J=[],he=be=null,O.forEach(F=>{Object.assign(F,{tx:0,ty:0,vy:0,rot:0,sq:1,vs:0,bend:0,vb:0,flop:0,vf:0,down:!1,still:!0,landed:0}),F.eat=[],F.tops.forEach(k=>Object.assign(k,{j:-1,land:!1,rot:0,vr:0,ox:0,oy:0,sx:1,sy:1,a:1}))}),p.value.forEach(F=>F.set(0,0,0,0))},busy(){return!0},settle(){O.forEach(F=>{F.down=F.still=!0,F.uIn.value=1,F.mesh.visible=!0,w.value[F.i].z=0,F.uWhole&&(F.uWhole.value=0,F.uEat.value.forEach(k=>k.set(0,0,0,0))),F.tops.forEach(k=>{k.land=k.mesh.visible=!0,k.w=9,k.u.uA.value=1})}),$.value=I?q:0,V.rain1=q,V.glint=!0,V.gap=2.6,V.next=2.2},hello(){V.hop=0,V.next=2.4},reach(){return[c[0]-30,-24,c[2]+30,bo+12]},dirty(){if(!ke)return[];let F=[he,be].filter(Boolean);return F.length?[[Math.min(...F.map(k=>k[0])),Math.min(...F.map(k=>k[1])),Math.max(...F.map(k=>k[2])),Math.max(...F.map(k=>k[3]))]]:[]},update(F,k){let X=!!F.still,Ae=X?1e3:F.t,ve=F.ptr;l.value=1/Math.max(.05,i.pr*F.s),m.value=F.exiting?1-F.ink:1;let De=null,le=(E,j,U,ce)=>{De=De?[Math.min(De[0],E),Math.min(De[1],j),Math.max(De[2],U),Math.max(De[3],ce)]:[E,j,U,ce]},ae=Math.min(k,.034),xe=Math.max(1,Math.ceil(ae/.009)),Le=ae/xe;if(V.hop>=0){let E=V.hop;V.hop+=k,O.forEach(U=>{let ce=U.i*.13;E>ce||V.hop<=ce||!U.down||(U.vy=215,U.sq=.82,U.vs=3,U.still=!1,U.vb=U.turn*5,U.tops.forEach(me=>{me.kind==="leaf"&&(me.vr+=7)}),U.food==="corn"&&(V.pops=5,V.popT=0,V.popL=U),U.food==="donut"&&(V.rain=12,V.rainT=0),(U.food==="pizza"||U.food==="melon")&&U.tops.slice(0,2).forEach((me,C)=>{me.kind!=="seed"&&(me.j=0,me.up=20+C*6)}))});let j=O.find(U=>U.food==="apple");if(j&&E<=1.05&&V.hop>1.05){let U=Me(j,j.x1-6,j.body*.8,9);Pe(j,U[0],U[1],9,-1)}V.hop>1.4&&(V.hop=-1)}for(let E of O){let j=(Ae-E.t0)/Ts;if(!X&&j<1){E.mesh.visible=j>0,w.value[E.i].z=1-.93*sn(.93,1,j);let U=Math.max(0,j);E.uIn.value=Dt(U*5),E.ty=bo*(1-U*U),E.rot=E.turn*(1-U),E.sq=1.07,E.flop=E.food==="banana"?1.25:0,E.tops.forEach(ce=>{ce.mesh.visible=ce.kind==="leaf"&&j>0,ce.u.uA.value=E.uIn.value}),j>0&&le(E.x0-12,E.ty-8,E.x1+12,E.ty+E.h+14),j>.85&&le(E.x0-14,-8,E.x1+14,E.h+6),G.value[E.i].set(E.cx,E.w/2,j>0?.3*U*U:0,1+1.6*(1-U)),E.still=!1,E.uWhole&&(E.uWhole.value=1)}else{if(!E.down)if(E.down=!0,E.uIn.value=1,E.mesh.visible=!0,E.ty=0,E.rot=0,w.value[E.i].z=0,X)E.sq=1,E.uWhole&&(E.uWhole.value=0),E.tops.forEach(U=>{U.land=!0,U.mesh.visible=!0});else{E.sq=.66,E.vs=-2.5,E.vb=E.turn*3.2,E.vf=E.food==="banana"?2:0,E.still=!1;let U=E.food==="corn"||E.food==="apple"?4:5;fe(E,E.x0+3,2,U,{dir:-1.05,v:.75}),fe(E,E.x1-3,2,U,{dir:1.05,v:.75});for(let ce of O)ce!==E&&ce.down&&(ce.vy+=118/(1+Math.abs(ce.i-E.i)*.8),ce.still=!1);E.food==="corn"&&(V.pops=7,V.popT=-.12,V.popL=E),E.food==="donut"&&(V.fill=i.T+.12)}if(!E.still){for(let U=0;U<xe;U++)(E.ty>0||E.vy>0)&&(E.vy-=cu*Le,E.ty+=E.vy*Le,E.ty<=0&&(E.vs-=Math.min(6,-E.vy*.032),E.ty=0,E.vy=0)),E.vs+=(-430*(E.sq-1)-15*E.vs)*Le,E.sq+=E.vs*Le,E.vb+=(-190*E.bend-(E.food==="aubergine"||E.food==="banana"?6:11)*E.vb)*Le,E.bend+=E.vb*Le,E.vf+=(-95*E.flop-6.5*E.vf)*Le,E.flop+=E.vf*Le;le(E.x0-13,E.ty-5,E.x1+13,E.ty+E.h*Math.max(1,E.sq)+6),E.ty===0&&Math.abs(E.sq-1)+Math.abs(E.vs)*.05+Math.abs(E.bend)*2+Math.abs(E.vb)*.1+Math.abs(E.flop)+Math.abs(E.vf)*.1<.004&&(E.sq=1,E.vs=E.bend=E.vb=E.flop=E.vf=0,E.still=!0)}G.value[E.i].set(E.cx,E.w/2*(1+(1-E.sq)*.5),.34*Math.max(0,1-E.ty/70),1+E.ty/40),E.plan&&E.uWhole.value>.5&&E.plan.forEach((U,ce)=>{let me=Ae-E.t0-Ts-U.t,C=me<=0?0:U.r*Math.min(1,me/(ce===4?.22:.05));E.uEat.value[ce].set(U.x,U.y,C,1.7*ce+.6),me>0&&!E.eat[ce]&&(E.eat[ce]=1,ce<4&&(ee(E,3.4),E.vb+=(U.x>E.cx?-1:1)*.9,fe(E,U.x,U.y,6,{dir:U.x>E.cx?.9:-.9}),E.tops.forEach(v=>{v.vr+=ce%2?6:-6}))),ce===4&&me>.24&&(E.uWhole.value=0),le(E.x0-4,0,E.x1+4,E.h+6)})}E.u.uM.value.set(E.tx,E.ty,E.rot,E.bend),E.u.uS.value.set(1+(1-E.sq)*.62,E.sq,E.flop,E.cx);for(let U of E.tops)if(E.down){if(U.kind==="leaf")U.vr+=(-70*U.rot-5*U.vr)*ae,U.rot+=U.vr*ae,Math.abs(U.rot)+Math.abs(U.vr)>.01?le(U.x-8,U.y-10,U.x+U.r+8,U.y+U.r+8):U.rot=U.vr=0;else{let ce=(Ae-U.t0)/.22;if(U.mesh.visible=ce>0||X,ce<1&&!X){let me=Math.max(0,ce),C=E.food==="melon";U.oy=(C?34:62)*(1-me*me),U.ox=C?80*(1-me):0,U.sx=U.sy=C?1:1.75-.75*me,U.rot=(1-me)*(C?5:1.6),U.a=Dt(me*4),ce>0&&le(U.x-U.r*1.8-(C?0:2),U.y-U.r*1.8,U.x+U.ox+U.r*1.8+12,U.y+U.oy+U.r*1.8)}else{U.land||(U.land=!0,ee(E,1.5),!X&&U.kind!=="seed"&&fe(E,U.x,U.y,2,{n:U.kind==="basil"?5:6,v:.55,s:.75,up:1.2}),U.w=0),U.ox=U.oy=U.rot=0,U.a=1,U.w=(U.w||0)+k;let me=U.w<.5?Math.exp(-U.w*9)*Math.cos(U.w*26)*.28:0;if(U.sx=1+me,U.sy=1-me*.8,U.j>=0){U.j+=k/.56;let C=Math.min(1,U.j);U.oy=4*U.up*C*(1-C),U.sy=Math.cos(C*Math.PI*2),U.sx=1+.12*Math.sin(C*Math.PI),U.kind==="basil"&&(U.rot=Math.sin(C*Math.PI*2)*.6),U.j>=1&&(U.j=-1,U.w=0,ee(E,1.3)),le(U.x-U.r-5,U.y-U.r-5,U.x+U.r+5,U.y+U.r+U.up+6)}else U.w<.52&&le(U.x-U.r-4,U.y-U.r-4,U.x+U.r+4,U.y+U.r+4)}}U.u.uC.value.set(U.ox,U.oy,U.rot,0),U.u.uK.value.z=U.sx,U.u.uK.value.w=U.sy,U.u.uA.value=U.a,U.u.uDark.value=U.sy<0?.72:1}}if(I){if(X)$.value=q;else if(!I.down)$.value=0;else if($.value<q){let E=V.rain1||0,j=Ae-I.t0-Ts-.1,U=Math.min(q,Math.floor(Math.max(0,j)/.85*q));for(let ce=E;ce<U&&J.length<Ao;ce++){let me=a.sprinkles[ce];J.push({x:me[0]+f(-5,5),y:me[1]+74,tx:me[0],ty:me[1],rot:me[2]+f(-4,4),tr:me[2],s:Math.max(2,me[3]/2),a:Math.max(.24,Math.min(.5,me[4]/me[3])),c:[me[5],me[6],me[7]],n:-1,t:0,life:9,idx:ce,f:1})}V.rain1=U,le(I.x0-4,-2,I.x1+4,I.h+84)}if(V.rain>0&&(V.rainT-=k)<0){V.rainT=.05,V.rain--;let E=A(a.sprinkles);J.push({x:f(I.x0+6,I.x1-6),y:I.h+f(26,44),vx:f(-14,14),vy:-60,rot:f(6.28),vr:f(-9,9),s:2.5,a:.36,c:[E[5],E[6],E[7]],n:-1,t:0,life:1.5,f:1,hit:I})}}else $.value=0;V.pops>0&&(V.popT+=k)>.085&&(V.popT=0,V.pops--,Ce(V.popL));let P=ve.on&&!X&&!F.exiting&&Ae>Zc+Ts?O.find(E=>E.down&&!(E.uWhole&&E.uWhole.value>.5)&&ve.x>E.x0-2&&ve.x<E.x1+2&&M(ve.x,ve.y)):null;if(V.wait-=k,P&&V.wait<=0&&(Math.hypot(ve.x-V.bx,ve.y-V.by)>11||!V.on)){let E=f(9.6,11.6),j=Me(P,ve.x,ve.y,E);Pe(P,j[0],j[1],E,ve.vx>20?1:ve.vx<-20?-1:0),V.bx=ve.x,V.by=ve.y,V.wait=.11,V.on=!0}if(ve.on||(V.on=!1,V.bx=-1e3),V.bite.forEach((E,j)=>{if(E.r<=0)return;E.t+=k;let U=E.r;if(E.t<.06?U*=.5+.5*E.t/.06:E.t<.16&&(U*=1+.07*Math.sin((E.t-.06)/.1*Math.PI)),E.t>$c){let ce=(E.t-$c)/.34;U*=Math.max(0,1-ce*ce*(3-2*ce)),ce>=1&&(E.r=0,U=0,ee(E.l,1.1))}p.value[j].set(E.x,E.y,U,E.w),(E.t<.18||E.t>$c)&&le(E.x-E.r-7,E.y-E.r-7,E.x+E.r+7,E.y+E.r+7)}),!X&&Ae>pt-.35){if(V.glint||(V.glint=!0,V.shine=.001,V.gap=7),V.shine>0?(V.shine+=k/.95,x.value=vo(c[0]-30,c[2]+60,V.shine),le(c[0]-4,0,c[2]+6,c[3]+12),V.shine>=1&&(V.shine=0,x.value=-1e3)):(V.gap-=k)<0&&(V.gap=f(7,11),V.shine=.001),Ae>pt&&(V.next-=k)<0&&!P&&i.T-i.mt>-1){let E;do E=Math.floor(f(O.length));while(E===V.last);V.last=E,V.next=f(1.25,2.3),je(O[E])}}else X&&(x.value=-1e3);let ge=0,[D,z,re]=ie;J=J.filter(E=>{E.t+=k;let j=1,U=E.s;if(E.tx!==void 0){let C=Math.min(1,E.t/.27);if(E.y=E.ty+74*(1-C*C),E.x+=(E.tx-E.x)*C*C,E.r=E.tr+(E.rot-E.tr)*(1-C),j=Dt(C*5),C>=1)return $.value=Math.max($.value,E.idx+1),E.idx%5===0&&ee(I,.35),!1}else if(E.vy-=cu*k,E.x<c[0]-5&&E.vx<0&&(E.vx*=-.4),E.x+=E.vx*k,E.y+=E.vy*k,E.rot+=E.vr*k,E.grow&&(U*=Math.min(1,E.t/E.grow)),E.hit&&E.vy<0&&E.y<E.hit.h-4&&M(E.x,E.y)&&(E.vy=f(70,130),E.vx=f(-70,70),E.hit=null,ee(I,.25)),E.y<U*.6&&E.vy<0&&(E.y=U*.6,E.vy*=-.34,E.vx*=.55,E.vr*=.5,Math.abs(E.vy)<26&&(E.vy=0)),j=1-sn(E.life-.3,E.life,E.t),E.t>E.life)return!1;let ce=U*1.5+2;le(E.x-ce,E.y-ce,E.x+ce,E.y+ce);let me=ge*4;return D.array[me]=E.x,D.array[me+1]=E.y,D.array[me+2]=E.tx!==void 0?E.r:E.rot,D.array[me+3]=U,z.array[me]=Math.max(0,E.n),z.array[me+1]=1,z.array[me+2]=j,z.array[me+3]=E.n<0?1:0,E.c&&(re.array[me]=E.c[0],re.array[me+1]=E.c[1],re.array[me+2]=E.c[2],re.array[me+3]=E.a),ge++,!0}),K.instanceCount=ge,ge&&ie.forEach(E=>{E.needsUpdate=!0}),be=he,he=De,De&&De[3]>bo+10&&(De[3]=bo+10),ke=De||be||X&&!V.once?1:0,X&&(V.once=1,he=[c[0]-14,-8,c[2]+14,c[3]+14]),Ae<.1&&(he=[c[0]-14,-24,c[2]+14,c[3]+14],ke=1)},dispose(){K.dispose()}}}var gu=i=>({kind:"food"+i,flat:!0,tex:e=>{let t=e.split("_")[0];return["@fo.a","@fo.p",...["b","t","i"].map(n=>"@fo"+i+"_"+t+"."+n)]},make:(e,t,n,s)=>I0(e,t,n,s,i)}),vu=gu(1),ny=gu(2);var xu=16762394,el=9.8,Au=4.3,P0=1.5,L0=2.4,U0=20,N0=1.25,bu=.6,Eu=30,tl=1.5,Li=6144,_u=40,O0=.1,k0=.56,G0=3;function H0(i,e){let t=i.geo.userData,n=Math.round(e*2);if(t.loops||(t.loops={}),t.loops[n])return t.loops[n];e=n/2;let s=P0+e,r=s+e+1.5+U0,a=i.sdf.image,o=a.width,c=a.height,h=i.head.sdf,d=Math.ceil(r)+8,u=o+2*d,l=c+2*d,m=document.createElement("canvas");m.width=o,m.height=c;let x=m.getContext("2d",{willReadFrequently:!0});x.drawImage(a,0,0);let b=x.getImageData(0,0,o,c).data,g=new Uint8Array(u*l);for(let z=0;z<c;z++)for(let re=0;re<o;re++){let E=(z*o+re)*4;(b[E]*256+b[E+1])/65535*24-8>0&&(g[(z+d)*u+re+d]=1)}let f=z=>{let re=new Float32Array(u*l),E=1e6,j=1,U=1.4142;for(let ce=0;ce<u*l;ce++)re[ce]=z[ce]?0:E;for(let ce=0;ce<l;ce++)for(let me=0;me<u;me++){let C=ce*u+me,v=re[C];v&&(me&&(v=Math.min(v,re[C-1]+j)),ce&&(v=Math.min(v,re[C-u]+j),me&&(v=Math.min(v,re[C-u-1]+U)),me<u-1&&(v=Math.min(v,re[C-u+1]+U))),re[C]=v)}for(let ce=l-1;ce>=0;ce--)for(let me=u-1;me>=0;me--){let C=ce*u+me,v=re[C];v&&(me<u-1&&(v=Math.min(v,re[C+1]+j)),ce<l-1&&(v=Math.min(v,re[C+u]+j),me<u-1&&(v=Math.min(v,re[C+u+1]+U)),me&&(v=Math.min(v,re[C+u-1]+U))),re[C]=v)}return re},A=f(g),B=new Uint8Array(u*l);for(let z=0;z<u*l;z++)B[z]=A[z]>r?1:0;let S=f(B),T=new Uint8Array(u*l);for(let z=0;z<u*l;z++)T[z]=S[z]>=r-s?1:0;let M=new Uint8Array(u*l),p=[0];for(M[0]=1;p.length;){let z=p.pop(),re=z%u,E=(z-re)/u;re&&!M[z-1]&&!T[z-1]&&(M[z-1]=1,p.push(z-1)),re<u-1&&!M[z+1]&&!T[z+1]&&(M[z+1]=1,p.push(z+1)),E&&!M[z-u]&&!T[z-u]&&(M[z-u]=1,p.push(z-u)),E<l-1&&!M[z+u]&&!T[z+u]&&(M[z+u]=1,p.push(z+u))}let y=(z,re)=>z>=0&&re>=0&&z<u&&re<l&&!M[re*u+z],R=new Int32Array(u*l),w=0,G=0,W=0;for(let z=0;z<u*l;z++)if(!M[z]&&!R[z]){W++;let re=0,E=[z];for(R[z]=W;E.length;){let j=E.pop(),U=j%u;re++;for(let ce of[-1,1,-u,u]){let me=j+ce;me<0||me>=u*l||ce===-1&&!U||ce===1&&U===u-1||!M[me]&&!R[me]&&(R[me]=W,E.push(me))}}re>G&&(G=re,w=W)}let O=(z,re)=>y(z,re)&&R[re*u+z]===w,I=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],q=-1,$=-1;for(let z=0;z<u*l&&q<0;z++)R[z]===w&&(q=z%u,$=(z-q)/u);let K=[],ie=q,J=$,V=5,he=0;do{K.push([ie,J]);let z=!1;for(let re=0;re<8;re++){let E=(V+re)%8,j=ie+I[E][0],U=J+I[E][1];if(O(j,U)){ie=j,J=U,V=(E+(E%2?6:7))%8,z=!0;break}}if(!z)break}while((ie!==q||J!==$)&&++he<4e4);let be=K.map(z=>[z[0]-d+h.x0,h.y0-(z[1]-d)]);for(let z=0;z<8;z++){let re=be.length,E=new Array(re);for(let j=0;j<re;j++){let U=0,ce=0;for(let me=-4;me<=4;me++){let C=be[(j+me+re)%re];U+=C[0],ce+=C[1]}E[j]=[U/9,ce/9]}be=E}let ke=0,ee=[0];for(let z=0;z<be.length;z++){let re=be[z],E=be[(z+1)%be.length];ke+=Math.hypot(E[0]-re[0],E[1]-re[1]),ee.push(ke)}let fe=Math.max(40,Math.round(ke/N0)),Ce=new Float32Array(fe),Pe=new Float32Array(fe),Me=0;for(let z=0;z<fe;z++){let re=z/fe*ke;for(;ee[Me+1]<re;)Me++;let E=be[Me%be.length],j=be[(Me+1)%be.length],U=(re-ee[Me])/Math.max(1e-6,ee[Me+1]-ee[Me]);Ce[z]=E[0]+(j[0]-E[0])*U,Pe[z]=E[1]+(j[1]-E[1])*U}let Xe=new Float32Array(fe),pt=new Float32Array(fe),je=new Float32Array(fe),F=ke/fe;for(let z=0;z<fe;z++){let re=(z+fe-1)%fe,E=(z+1)%fe,j=Ce[E]-Ce[re],U=Pe[E]-Pe[re],ce=Math.hypot(j,U)||1;Xe[z]=j/ce,pt[z]=U/ce}for(let z=0;z<fe;z++){let re=(z+fe-3)%fe,E=(z+3)%fe;je[z]=(Xe[re]*pt[E]-pt[re]*Xe[E])/(6*F)}let k=1e9,X=1e9,Ae=-1e9,ve=-1e9,De=0;for(let z=0;z<fe;z++)Ce[z]<k&&(k=Ce[z],De=z),Ce[z]>Ae&&(Ae=Ce[z]),Pe[z]<X&&(X=Pe[z]),Pe[z]>ve&&(ve=Pe[z]);let le=new Float32Array((fe+1)*2*3),ae=new Float32Array((fe+1)*2*2),xe=new Float32Array((fe+1)*2*2),Le=[],P=0;for(let z=0;z<fe;z++){let re=(z+1)%fe;P+=Ce[z]*Pe[re]-Ce[re]*Pe[z]}let ge=P>0?-1:1;for(let z=0;z<=fe;z++)for(let re=0;re<2;re++){let E=(De+z)%fe,j=z*2+re;le[j*3]=Ce[E],le[j*3+1]=Pe[E],le[j*3+2]=0,xe[j*2]=-pt[E],xe[j*2+1]=Xe[E],ae[j*2]=z/fe,ae[j*2+1]=re?1:-1}for(let z=0;z<fe;z++){let re=z*2,E=re+2;Le.push(re,E,re+1,re+1,E,E+1)}let D=new Qt;return D.setAttribute("position",new Et(le,3)),D.setAttribute("uv",new Et(ae,2)),D.setAttribute("aN",new Et(xe,2)),D.setIndex(Le),t.loops[n]={hf:e,N:fe,X:Ce,Y:Pe,TX:Xe,TY:pt,K:je,len:ke,ds:F,left:De,O:ge,box:[k,X,Ae,ve],geo:D}}var yo={transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:zn,blendSrc:vn,blendDst:Sn,blendSrcAlpha:vn,blendDstAlpha:Sn},yu="varying vec2 vQ; varying vec2 vUv; void main(){ vQ=position.xy; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",z0="attribute vec2 aN; uniform float uHalf; varying vec2 vQ; varying vec2 vUv; void main(){ float v=uv.y*(uHalf+.8); vec2 p=position.xy+aN*v; vQ=p; vUv=vec2(uv.x,v); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.); }",V0=Zt+`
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
}`,W0="attribute vec4 aM; varying vec4 vM; void main(){ vM=aM; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,0.,1.); }",q0=`
uniform float uNow,uHalf,uOp; varying vec4 vM;
void main(){
  float life=1.-clamp((uNow-vM.y)/${Eu.toFixed(1)},0.,1.);
  float a=min(.9,vM.z*.5)*life*(1.-smoothstep(.45,1.,abs(vM.x)))*(1.-smoothstep(uHalf-1.,uHalf-.15,vM.w))*uOp;      // never past the kerb
  gl_FragColor=vec4(vec3(.075,.07,.075)*a,a);
}`,K0=`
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
}`,Q0=`
uniform vec2 uPf; uniform float uOp; varying vec2 vQ;      // age 0..1, size
void main(){ float r=mix(.9,3.,sqrt(uPf.x))*uPf.y, d=length(vQ), a=exp(-d*d/(r*r))*pow(1.-uPf.x,1.25)*.6*uOp; gl_FragColor=vec4(vec3(.75,.755,.775)*a,a); }`;function X0(i,e,t){let n=e.head.ink,s=Ft(e.geo,xo({color:xu,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.14},"chasebody",{u:{...t}})),r=()=>{let P=i.vars&&i.vars.body;s.material.color.set(typeof P=="string"&&/^#[0-9a-f]{6}$/i.test(P)?P:xu)},a=Pi(e,4.5,1.5,-2.4);a.renderOrder=-7;let o={uLaid:{value:0},uOp:{value:1},uLen:{value:1},uHalf:{value:1},uPer:{value:10}},c=Ft(new Qt,new Tt({uniforms:o,vertexShader:z0,fragmentShader:V0,...yo}),-9),h=new Float32Array(Li*8),d=new Float32Array(Li*16),u=new Uint16Array(Li*6),l=new Float32Array(Li).fill(-1e9);for(let P=0;P<Li;P++)u.set([P*4,P*4+1,P*4+2,P*4,P*4+2,P*4+3],P*6);let m=new Et(h,2),x=new Et(d,4);m.setUsage(fi),x.setUsage(fi);let b=new Qt;b.setAttribute("position",m),b.setAttribute("aM",x),b.setIndex(new Et(u,1)),b.setDrawRange(0,0),b.boundingSphere=new _i(new se((n[0]+n[2])/2,(n[1]+n[3])/2,0),1e4);let g={uNow:{value:0},uHalf:{value:1},uOp:{value:1}},f=Ft(b,new Tt({uniforms:g,vertexShader:W0,fragmentShader:q0,...yo}),-8),A=0,B=0,S=0,T=!1,M=()=>{A=0,l.fill(-1e9),b.setDrawRange(0,0)},p=()=>({x:0,y:0,lx:0,ly:0,rx:0,ry:0,ux:1,uy:0,st:0,d:0,on:!1}),y=P=>{let ge={uCar:{value:new rt},uOp:{value:0},uKind:{value:P},uInv:{value:1}};return{o:Ft(_n(-8,-8,8,8),new Tt({uniforms:ge,vertexShader:yu,fragmentShader:K0,...yo}),12+P),u:ge,kind:P,s:0,v:0,dir:1,slip:0,spin:0,spinS:1,z:0,lat:0,sq:0,x:0,y:0,px:0,py:0,head:0,on:!1,react:0,puffT:0,mk:0,burn:0,w:[p(),p()]}},R=y(0),w=y(1),G=[w,R],W=[];for(let P=0;P<_u;P++){let ge={uPf:{value:new nt(1,1)},uOp:{value:1}},D=Ft(_n(-5,-5,5,5),new Tt({uniforms:ge,vertexShader:yu,fragmentShader:Q0,...yo}),11);D.visible=!1,W.push({o:D,u:ge,age:1,life:.6,x:0,y:0,cs:1,dead:2})}let O=0,I=null,q=1,$=el,K=Au,ie=50,J=0,V=[n[0]-80,n[1]-80,n[2]+80,n[3]+80],he=P=>{let ge=Math.max(16.5,Math.min(31,P*39));q=Math.max(1.5,Math.min(4.4,ge/(el*P))),$=el*q,K=Au*q,ie=50*q;let D=Math.round((K/2+L0)*2)/2;if(!I||D!==I.hf){let E=I,j=J;if(I=H0(e,D),J=I.left*I.ds,c.geometry=I.geo,o.uLen.value=I.len,o.uHalf.value=I.hf,g.uHalf.value=I.hf,E){for(let U of G)U.s=J+(U.s-j)*I.len/E.len,U.w.forEach(ce=>{ce.on=!1});M(),W.forEach(U=>{U.age=1,U.dead=2,U.o.visible=!1}),k=!1}}o.uPer.value=.62*$;let z=I.box,re=I.hf+K+8.2*q+1;V=[Math.min(z[0]-re,n[0]-10),Math.min(z[1]-re,n[1]-12),Math.max(z[2]+re,n[2]+12),Math.max(z[3]+re,n[3]+8)];for(let E of G)E.o.scale.setScalar(q),E.u.uInv.value=1/q},be=P=>{let ge=I.N,D=P/I.ds%ge;D<0&&(D+=ge);let z=Math.floor(D)%ge,re=(z+1)%ge,E=D-Math.floor(D),j=I.TX[z]+(I.TX[re]-I.TX[z])*E,U=I.TY[z]+(I.TY[re]-I.TY[z])*E,ce=Math.hypot(j,U)||1;return[I.X[z]+(I.X[re]-I.X[z])*E,I.Y[z]+(I.Y[re]-I.Y[z])*E,j/ce,U/ce,I.K[z]+(I.K[re]-I.K[z])*E]},ke=(P,ge,D)=>{let z=I.N,re=Math.round(D/I.ds),E=Math.ceil(($+10)/I.ds),j=1e9;for(let U=-E;U<=E;U+=2){let ce=((re+U)%z+z)%z,me=I.X[ce]-P,C=I.Y[ce]-ge,v=me*me+C*C;v<j&&(j=v)}return Math.sqrt(j)},ee=P=>(P%I.len+I.len)%I.len,fe=(P,ge)=>{let D=be(P.s);return P.px=P.x,P.py=P.y,P.x=D[0]-D[3]*I.O*P.lat,P.y=D[1]+D[2]*I.O*P.lat,P.head=Math.atan2(D[3],D[2])+(P.dir<0?Math.PI:0)+P.slip+P.spin*P.spinS*Math.PI,P.o.position.set(P.x,P.y,.4),P.u.uCar.value.set(P.head,P.z,ge*3.1,1),D},Ce=(P,ge,D,z,re,E,j)=>{let U=A%Li;if(A>=Li&&l[U]>B-Eu-tl){P.on=!1,P.x=ge,P.y=D;return}let ce=.66*q,me=-re*ce,C=z*ce,v,Y,_e,pe,Be=P.st,Re=P.d;P.on&&z*P.ux+re*P.uy>-.2?(v=P.lx,Y=P.ly,_e=P.rx,pe=P.ry):(v=P.x+me,Y=P.y+C,_e=P.x-me,pe=P.y-C,P.on||(Be=0,Re=j));let de=ge+me,ue=D+C,Fe=ge-me,Ve=D-C,L=U*8,oe=U*16;h[L]=v,h[L+1]=Y,h[L+2]=_e,h[L+3]=pe,h[L+4]=Fe,h[L+5]=Ve,h[L+6]=de,h[L+7]=ue,d.set([1,B,Be,Re,-1,B,Be,Re,-1,B,E,j,1,B,E,j],oe),m.addUpdateRange(L,8),x.addUpdateRange(oe,16),m.needsUpdate=x.needsUpdate=!0,l[U]=B,A++,b.setDrawRange(0,Math.min(A,Li)*6),P.lx=de,P.ly=ue,P.rx=Fe,P.ry=Ve,P.x=ge,P.y=D,P.ux=z,P.uy=re,P.st=E,P.d=j,P.on=!0},Pe=(P,ge)=>{let D=Math.cos(P.head),z=Math.sin(P.head),re=-2.9*q,E=(ge?-1.72:1.72)*q;return[P.x+D*re-z*E,P.y+z*re+D*E]},Me=P=>{let ge=P.on&&P.z<.5?P.mk:0,D=.12*$;for(let z=0;z<2;z++){let re=P.w[z],E=Pe(P,z);if(ge<.03&&!re.on){re.x=E[0],re.y=E[1],re.st=0;continue}let j=E[0]-re.x,U=E[1]-re.y,ce=Math.hypot(j,U);ce<D||(Ce(re,E[0],E[1],j/ce,U/ce,ge<.03?0:ge,ke(E[0],E[1],P.s)),ge<.03&&(re.on=!1))}},Xe=P=>{let ge=W[O++%_u],D=Pe(P,O&1);ge.x=D[0]+(Math.random()-.5)*1.4*q,ge.y=D[1]+(Math.random()-.5)*1.4*q,ge.age=0,ge.life=.55+Math.random()*.45,ge.dead=0,ge.o.position.set(ge.x,ge.y,.3),ge.o.scale.setScalar(q),ge.cs=q,ge.o.visible=!0,ge.u.uPf.value.set(0,.8+Math.random()*.4)},pt=(P,ge,D)=>{let z=(ge-D)/.42;return P.on=z>0,z<=0?(P.z=18,!1):(P.z=z<1?18*(1-z)*(1-z):z<1.5?1.5*Math.sin(Math.PI*(z-1)/.5):0,z>=1)},je=(P,ge)=>{let D=be(P.s-P.dir*.25*$),z=be(P.s+P.dir*(.6*$+Math.min(P.v,ie*1.3)*.06)),re=Math.atan2(D[2]*z[3]-D[3]*z[2],D[2]*z[2]+D[3]*z[3]);re=Math.sign(re)*Math.max(0,Math.abs(re)-.25);let E=Math.max(-bu,Math.min(bu,re*.62))*Dt(P.v/(ie*.55));P.slip+=(E-P.slip)*Math.min(1,ge*Math.max(20,P.v)/((Math.abs(E)>Math.abs(P.slip)?.42:2.1)*$));let j=Math.max(-.3,Math.min(.2*K,-P.slip*P.dir*I.O*$*.1))+P.sq;P.lat+=(j-P.lat)*Math.min(1,ge*9);let U=Dt((Math.abs(P.slip)-.27)/.2);P.spin>0&&(U=1),P.burn>0&&(U=Math.max(U,Dt(P.burn*1.6)),P.burn=Math.max(0,P.burn-ge/.6)),le||(U*=1.75),P.mk+=(U-P.mk)*Math.min(1,ge*16)},F=!1,k=!1,X=[],Ae=!1,ve=0,De=!1,le=!1,ae=0,xe=!1,Le=()=>{R.s=J,w.s=J;for(let P of G)P.v=0,P.dir=1,P.slip=0,P.spin=0,P.z=18,P.lat=0,P.sq=0,P.on=!1,P.react=0,P.puffT=0,P.mk=0,P.burn=0,P.u.uOp.value=0,P.w.forEach(ge=>{ge.on=!1,ge.st=0});W.forEach(P=>{P.age=1,P.dead=2,P.o.visible=!1}),M(),B=0,S=0,T=!1,g.uNow.value=0,o.uLaid.value=0,Ae=!1,ve=0,De=le=xe=!1,ae=0,k=!1,X=[]};return he(.6),Le(),r(),{warm:[0,5.6,1/60],build:4.8,cool:.5,lead:.5,mode:"deflate",tail:0,pivot:[s],flat:[a,c,f,...W.map(P=>P.o),w.o,R.o],busy(){return!F},reach(){return V},dirty(){return k&&!F&&!T?X:null},peek(){return{cars:G.map(P=>[+P.x.toFixed(1),+P.y.toFixed(1),+P.v.toFixed(0),P.dir,+P.slip.toFixed(2),+P.spin.toFixed(2),+P.lat.toFixed(1)]),marks:A,cs:+q.toFixed(2),half:I.hf,len:+I.len.toFixed(0),box:I.box.map(P=>+P.toFixed(1)),laid:le,started:xe}},path(){return{x:Array.from(I.X),y:Array.from(I.Y),k:Array.from(I.K),ds:I.ds,left:I.left,O:I.O}},reset(){Le(),r()},update(P,ge){F=!!P.still,he(P.s);let D=P.m,z=P.T,re=P.ptr,E=1-Vt(P.wd),j=P.infl*(1-P.ink)*E,U=I.len;if(a.userData.u.uOp.value=.26*P.infl*(1-P.ink*.6),o.uOp.value=E,g.uOp.value=E,F){o.uLaid.value=1.05,A&&M();for(let v of G)v.z=0,v.on=!0,v.slip=0,v.spin=0,v.dir=1,v.v=0,v.lat=0;R.s=J+U*.36,w.s=R.s-1.7*$;for(let v of G)fe(v,0),v.u.uCar.value.z=.25,v.u.uOp.value=E;W.forEach(v=>{v.o.visible=!1}),k=!1;return}B+=ge;{let v=Math.floor(B/tl);T=v!==S,S=v,g.uNow.value=v*tl}pt(R,D,O0)&&!De&&D>=k0&&(De=!0,R.burn=1),De&&!le&&(R.v+=(U/G0*1.06-R.v)*Math.min(1,ge*5),R.s+=R.v*ge,o.uLaid.value=Math.min(1.05,(R.s-J+.12*$)/U),R.s-J>=U&&(le=!0,ae=D,w.s=R.s-1.9*$));let me=!1;if(le){o.uLaid.value=1.05;let v=pt(w,D,ae+.04);xe||(R.v+=(ie*1.1-R.v)*Math.min(1,ge*3),R.s+=R.v*ge,v&&(xe=me=!0,w.v=ie*.4,w.burn=.8))}ve=Math.max(0,ve-ge),xe&&re.on&&!Ae&&ve<=0&&R.spin<=0&&(R.dir=-R.dir,R.spin=1,R.spinS=Math.random()<.5?1:-1,R.v*=.35,ve=1.4,w.react=0),Ae=re.on;let C=v=>re.on?Dt(1.25-Math.hypot(re.x-v.x,re.y-v.y)/(2.4*$)):0;if(xe&&!me){let v=Math.abs(be(R.s)[4]),Y=ie*(1+.14*Math.sin(z*.9)+.08*Math.sin(z*2.3+1))*(1+.6*C(R))*(1-Math.min(.2,v*2));R.v+=(Y-R.v)*Math.min(1,ge*(R.spin>0?2.2:3.2)),R.s+=R.dir*R.v*ge;let _e=ee((R.s-w.s)*R.dir);if(w.dir!==R.dir)w.react+=ge,w.v+=(ie*.4-w.v)*Math.min(1,ge*4),w.burn=Math.max(w.burn,.5),w.spin<=0&&w.react>.3&&(_e<U/2||w.react>1.6)&&(w.dir=R.dir,w.spin=1,w.spinS=-R.spinS,w.v*=.3);else{let Re=$*(1.8+.46*Math.sin(z*.63)+.18*Math.sin(z*1.7)),de=_e>U/2?_e-U:_e,ue=Math.max(ie*.3,Math.min(ie*2.3,R.v+(de-Re)*1.5))*(1+.2*C(w));w.v+=(ue-w.v)*Math.min(1,ge*2.6)}w.s+=w.dir*w.v*ge;let pe=ee(R.s-w.s),Be=w.dir!==R.dir?Dt(1.8-Math.min(pe,U-pe)/$):0;R.sq+=(Be*.74*K-R.sq)*Math.min(1,ge*12),w.sq+=(-Be*1.1-w.sq)*Math.min(1,ge*12)}X=[];for(let v of G)if(v.spin>0&&(v.spin=Math.max(0,v.spin-ge/.55)),v.on&&v.z<.5&&(De||xe)&&je(v,ge),fe(v,z),v.u.uOp.value=v.on?j:0,Me(v),v.on&&v.z<.5&&v.mk>.25&&(v.puffT-=ge,v.puffT<=0&&(Xe(v),v.puffT=.04)),v.on){let Y=8.2*q;X.push([Math.min(v.x,v.px)-Y,Math.min(v.y,v.py)-Y,Math.max(v.x,v.px)+Y,Math.max(v.y,v.py)+Y])}for(let v of W)v.dead>1||(v.age<1?(v.age=Math.min(1,v.age+ge/v.life),v.u.uPf.value.x=v.age,v.u.uOp.value=j):(v.dead++,v.o.visible=!1),X.push([v.x-5.2*v.cs,v.y-5.2*v.cs,v.x+5.2*v.cs,v.y+5.2*v.cs]));k=xe&&P.t>5.4&&!P.exiting&&!P.tailing}}}var Mu={kind:"chase",make:X0};var nl=6.4,Y0=`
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
`,j0=`
uniform float uLen,uInfl,uT; uniform vec3 uPtr;
varying vec3 vP0; varying vec3 vN0; varying vec3 vNv; varying vec3 vVv; varying float vH;
#define HH ${6.2.toFixed(2)}
`+Zt+`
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
}`,J0=`
uniform float uInk,uT,uFront,uWither; uniform vec2 uSeed; uniform vec3 uPtr; uniform samplerCube tEnv; uniform mat3 normalMatrix;
#if NFL>0
uniform vec4 uFl[NFL];
#endif
varying vec3 vP0; varying vec3 vN0; varying vec3 vNv; varying vec3 vVv; varying float vH;
`+Zt+Y0+`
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
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${qn.toFixed(5)}),uInk);
  #ifndef NOA2C
  // coverage is taken from alpha, and alpha is written too: on the fringe, which stands over the bare page,
  // the square root of it makes both come out right (no pale halo round the word)
  float fr=smoothstep(.8,.35,N0.z), sa=mix(a,sqrt(a),fr); gl_FragColor=vec4(gl_FragColor.rgb*mix(1.,sa,fr),sa);
  #endif
}`,Z0=`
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
}`,$0=`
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
}`,dr=1.5,ev=`
attribute vec4 aC,aK,aB,aT,aWr,aTp,aMd,aU; attribute float aH;
varying vec2 vP; varying vec4 vK,vB,vT,vWr,vTp,vMd,vU; varying float vA,vH;
void main(){
  vH=aH; vP=position.xy*${dr.toFixed(2)}; vK=aK; vB=aB; vT=aT; vWr=aWr; vTp=aTp; vMd=aMd; vU=aU; vA=aC.w;
  gl_Position=aC.w<.004?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(aC.xy+vP*aC.z,0.,1.);
}`,tv=`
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
}`;function il(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nv(i,e,t,n,s,r){let a=i.geo.attributes.position.array,o=i.geo.attributes.normal.array,c=i.geo.index.array,h=[],d=[],u=0;for(let A=0;A<c.length;A+=3){let B=c[A]*3,S=c[A+1]*3,T=c[A+2]*3;if(o[B+2]+o[S+2]+o[T+2]<-.45)continue;let M=a[S]-a[B],p=a[S+1]-a[B+1],y=a[S+2]-a[B+2],R=a[T]-a[B],w=a[T+1]-a[B+1],G=a[T+2]-a[B+2];u+=.5*Math.hypot(p*G-y*w,y*R-M*G,M*w-p*R),h.push(A),d.push(u)}let l=()=>{let A=e()*u,B=0,S=d.length-1;for(;B<S;){let q=B+S>>1;d[q]<A?B=q+1:S=q}let T=h[B],M=c[T]*3,p=c[T+1]*3,y=c[T+2]*3,R=e(),w=e();R+w>1&&(R=1-R,w=1-w);let G=1-R-w,W=q=>a[M+q]*G+a[p+q]*R+a[y+q]*w,O=q=>o[M+q]*G+o[p+q]*R+o[y+q]*w,I=Math.hypot(O(0),O(1),O(2))||1;return{x:W(0),y:W(1),z:W(2),nx:O(0)/I,ny:O(1)/I,nz:O(2)/I}},m=(A,B,S)=>B.every(T=>(T.x-A.x)**2+(T.y-A.y)**2>S*S),x=A=>.5+.5*Math.sin(A.x*.047+1.3)*Math.cos(A.y*.071+.6),b=[],g=[],f=[];for(let A=0;A<9e3&&b.length<t;A++){let B=l();B.nz>.62&&e()<x(B)*.6+.4&&m(B,b,r)&&b.push(B)}for(let A=0;A<9e3&&g.length<n;A++){let B=l();B.nz>.62&&m(B,b,r*.8)&&m(B,g,r*.8)&&g.push(B)}for(let A=0;A<6e3&&f.length<s;A++){let B=l();B.nz>.5&&e()<(1-x(B))**2+.06&&m(B,f,2.2)&&m(B,b,5.5)&&m(B,g,4)&&f.push(B)}return{F:b,X:g,S:f}}function iv(i,e,t){let n=e.head.ink,s=i.phone,r=s?14:22,a=il(20261223),o=s?1.45:1,{F:c,X:h,S:d}=nv(e,a,s?10:18,s?6:12,s?30:52,13*o),u=c.length,l=u+h.length,m=l+d.length,x=[...c,...h].map(()=>new rt(0,0,1,0)),b={uInfl:t.uInfl,uInk:t.uInk,uT:{value:0},uLen:{value:nl},uSeed:{value:new nt},uFront:{value:0},uWither:{value:0},uPtr:{value:new se},tEnv:{value:i.cube},uFl:{value:x}},g=new mn;g.index=e.geo.index,g.setAttribute("position",e.geo.attributes.position),g.setAttribute("normal",e.geo.attributes.normal),g.instanceCount=r;let f={SHELLS:r.toFixed(1),NFL:l};i.msaa||(f.NOA2C=1),s||(f.SHADOW=1);let A=Ft(g,new Tt({uniforms:b,defines:f,vertexShader:j0,fragmentShader:J0,side:Fn,alphaToCoverage:!!i.msaa,blending:zn,blendSrc:vn,blendDst:Zs,blendSrcAlpha:vn,blendDstAlpha:vn})),B=new Float32Array(m*3),S=new Float32Array(m*3),T=new Float32Array(m*4),M=new Float32Array(m*2),p=new Float32Array(m),y=new Float32Array(m*2),R=new Float32Array(m);[...c,...h,...d].forEach((ne,Ne)=>{if(B.set([ne.x,ne.y,ne.z],Ne*3),S.set([ne.nx,ne.ny,ne.nz],Ne*3),Ne<l){let We=a(),Ke=We<.36?0:We<.62?1:We<.82?2:3,Te=(Ke===0?6.1+a()*1.9:Ke===1?5.5+a()*1.5:Ke===2?4.5+a()*1.2:3.9+a()*1)*(Ne<u?1:.86);T.set([Ke,Te*o,8.5+a()*3.5,a()],Ne*4)}else T.set([4,.95+a()*.45,nl*.8+1.4+a()*2.6,a()],Ne*4);R[Ne]=a()});let w=new mn;w.setAttribute("position",new Et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,0,1,1,0,1,1,1,1,-1,1,1]),3)),w.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),w.setAttribute("aB",new Gt(B,3)),w.setAttribute("aN",new Gt(S,3)),w.setAttribute("aA",new Gt(T,4));let G=new Gt(M,2);G.setUsage(fi),w.setAttribute("aL",G);let W=new Gt(p,1);w.setAttribute("aBorn",W),w.instanceCount=m;let O={uInfl:t.uInfl,uInk:t.uInk,uM:{value:0},uWither:{value:0}},I=Ft(w,new Tt({uniforms:O,vertexShader:Z0,fragmentShader:$0,transparent:!0,depthWrite:!1,side:hn}),5),q=Pi(e,7.5,3,-5.2),$=1.9,K=.15,ie=1.25+K*u+2.2,J=2.6,V=!1,he=300,be=0,ke=0,ee=0,fe=1,Ce=0,Pe=!1,Me=i.ready&&s&&!i.shoot,Xe=!i.ready;function pt(ne){V=!0;let Ne=ne.ptr.on,We=Ne?Math.min(n[2],Math.max(n[0],ne.ptr.x)):n[0]+8,Ke=Ne?Math.min(n[3],Math.max(n[1],ne.ptr.y)):n[1]+8;b.uSeed.value.set(We,Ke),he=Math.max(Math.hypot(We-n[0],Ke-n[1]),Math.hypot(We-n[2],Ke-n[1]),Math.hypot(We-n[0],Ke-n[3]),Math.hypot(We-n[2],Ke-n[3]))+95;let Te=$e=>$*(.18+.62*Math.hypot(B[$e*3]-We,B[$e*3+1]-Ke)/he),at=[...Array(l).keys()].sort(($e,et)=>Te($e)-Te(et)),bt=0;at.forEach(($e,et)=>{p[$e]=$e<u?1.25+K*bt+++R[$e]*.08:1e9});for(let $e=l;$e<m;$e++)p[$e]=Te($e)+.45+R[$e]*.6;W.needsUpdate=!0}let je=s?2:3,F=s?14:9.8,k=je*2,X=il(20261225),Ae=s?44:70,ve=s?96:152,De=s?64:94,le=22,ae=dr*F*1.1+1.5,xe=dr*F*.8*1.23+1.5,Le=38*.33*.5,P=38*.33*.85,ge=0,D=0,z=0,re=0,E=[{dir:1,sp:74,eight:0,ph:0,t0:Math.PI/2-1.25,of:[0,0,1,1]},{dir:-1,sp:60,eight:0,ph:2.1,t0:-Math.PI/2+1.1,of:[-.27,.14,.6,.7]},{dir:1,sp:68,eight:1,ph:4,t0:-.55,of:[.04,.06,1,0]}];function j(ne,Ne,We,Ke){if(Math.abs(ne-ge)+Math.abs(Ne-D)+Math.abs(We-z)+Math.abs(Ke-re)<.01)return;ge=ne,D=Math.max(ne+60,Ne),z=We,re=Math.max(We+40,Ke);let Te=(ge+D)/2,at=(z+re)/2,bt=(D-ge)/2,$e=(re-z)/2,et=Math.max(20,(bt-9)/1.07),N=Math.max(12,($e-3)/1.07);for(let xt of E){let It=xt.of;xt.cx=Te+It[0]*bt,xt.cy=at+It[1]*$e,xt.rx=xt.eight?(bt-10)/1.07:et*It[2],xt.ry=xt.eight?Math.min(n[3]*.46+6,$e-6):N*It[3]}}let U=n[0]-Ae+ae,ce=n[2]+ve-Math.max(ae,Le+xe),me=-le+Math.max(ae,P+xe),C=n[3]+De-ae;j(U,ce,me,C);let v=(ne,Ne,We)=>{let Ke=1+.07*Math.sin(We*.21+ne.ph*3);return[ne.cx+ne.rx*Ke*Math.cos(Ne)+(ne.eight?0:9*Math.sin(2*Ne+ne.ph)),ne.cy+(ne.eight?ne.ry*Math.sin(2*Ne):ne.ry*Ke*Math.sin(Ne))+3*Math.sin(We*.37+ne.ph),ne.eight?24+12*Math.cos(Ne):24-14*Math.sin(Ne)]},Y=(()=>{let ne=e.geo.attributes.position.array,Ne=e.geo.attributes.normal.array,We=[],Ke=[];for(let Te=0;Te<ne.length;Te+=3)Ne[Te+1]>.9&&ne[Te+1]>n[3]-9&&We.push([ne[Te],ne[Te+1]]);We.sort((Te,at)=>Te[0]-at[0]);for(let Te of We){let at=Ke[Ke.length-1];!at||Te[0]-at[0]>26?Ke.push([Te[0],Te[1]]):Te[1]>at[1]&&(at[1]=Te[1])}return Ke.map(Te=>[Te[0],Te[1]+2.2])})(),_e=ne=>({i:ne,g:E[s&&ne?2:ne],tau:0,x:0,y:0,z:24,ox:0,oy:0,a:0,sc:1,mode:0,t:0,far:!1,psi:Math.PI,th:0,roll:0,rf:1,vx:0,vy:0,wp:0,amp:1,flapT:.6,glide:!1,fold:0,f0:1,side:0,ax:0,ay:0,flare:0,look:1,lookT:1,face:1,hop:-1,scare:0,next:0,dwell:3,p0:null,c1:null,pp:null,lb:null,D3:1.5}),pe=[],Be=!0,Re=[],de=n[2]+36,ue=0,Fe=new mn;Fe.setAttribute("position",new Et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),Fe.setIndex([0,1,2,0,2,3]);let Ve={};for(let ne of["aC","aK","aB","aT","aWr","aTp","aMd","aU"]){let Ne=new Gt(new Float32Array(k*4),4);Ne.setUsage(fi),Fe.setAttribute(ne,Ne),Ve[ne]=Ne}Fe.setAttribute("aH",new Gt(new Float32Array([...Array(k)].map((ne,Ne)=>Ne%je)),1)),Fe.instanceCount=k;let L=Ft(Fe,new Tt({vertexShader:ev,fragmentShader:tv,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),12),oe=(ne,Ne,We,Ke,Te,at)=>{let bt=Ve[ne].array;bt[Ne*4]=We,bt[Ne*4+1]=Ke,bt[Ne*4+2]=Te,bt[Ne*4+3]=at},ye=(ne,Ne,We,Ke)=>{let Te=1-Ke;return[Te*Te*ne[0]+2*Te*Ke*Ne[0]+Ke*Ke*We[0],Te*Te*ne[1]+2*Te*Ke*Ne[1]+Ke*Ke*We[1]]},Ie=ne=>{for(;ne>Math.PI;)ne-=2*Math.PI;for(;ne<-Math.PI;)ne+=2*Math.PI;return ne},Ue=[],He=46,st=(ne,Ne)=>{if(Ne===ne.row||!Ne.cur||Ne.ph!==1)return null;let We=Ne.box();if(!We)return null;let Ke=ne.row,Te=ne.s;return[(We[0]-Ke.gx)/Te,(Ke.gy-We[3])/Te,(We[2]-Ke.gx)/Te,(Ke.gy-We[1])/Te]};function we(ne,Ne){let We=3/ne.s+.5,Ke=-ne.row.gx/ne.s,Te=(i.W-ne.row.gx)/ne.s,at=ne.row.gy/ne.s;for(let bt of i.rows||[]){let $e=bt===ne.row?null:st(ne,bt);$e&&$e[1]>n[3]&&$e[0]<n[2]+ve&&$e[2]>n[0]-Ae&&(at=Math.min(at,Math.max(n[3]+42,$e[1])))}Te>0&&j(Math.max(U,Math.min(n[0]-8,Ke+ae+We)),Math.min(ce,Te-Math.max(ae,Le+xe)-We),me,Math.min(C,at-ae-We));for(let bt of i.rows||[]){if(bt===ne.row)continue;let $e=st(ne,bt),et=Ue[bt.i],N=z;if($e){let xt=$e[3]+P+xe+We,It=$e[0]-Math.max(ae,Le+xe)-We,Wt=$e[2]+ae+We;xt>z&&xt<n[3]-10&&Wt>ge&&It<D&&(N=xt,et||(et=Ue[bt.i]=[It,Wt,z]),et[0]=It,et[1]=Wt)}et&&(et[2]+=Math.max(-40*Ne,Math.min(40*Ne,N-et[2])))}}let vt=ne=>{let Ne=z;for(let We of Ue)if(We&&We[2]>z+.01){let Ke=ne<We[0]?(We[0]-ne)/He:ne>We[1]?(ne-We[1])/He:0;Ke<1&&(Ne=Math.max(Ne,z+(We[2]-z)*(1-Ke*Ke*(3-2*Ke))))}return Ne},Ze=(ne,Ne)=>{ne=Math.min(D,Math.max(ge,ne));let We=vt(ne),Ke=Ne-We;return[ne,Math.min(re,We+.5*(Ke+Math.sqrt(Ke*Ke+36)))]},Ge=[];function At(ne,Ne,We,Ke,Te,at){if(ne.ax=ne.ay=0,!Ke){ne.side=0;return}let bt=Ne.dir*13/Math.max(We,20),$e=0,et=1e9;for(let Ee=0;Ee<14;Ee++){let Oe=Ge[Ee]=v(Ne,ne.tau+(Ee-4)*bt,ue),Se=(Oe[0]-Te)**2+(Oe[1]-at)**2;Oe[3]=Se,Se<et&&(et=Se,$e=Ee)}if($e<1||$e>12||et>2116){ne.side=0;return}let N=Ge[$e-1],xt=Ge[$e],It=Ge[$e+1],Wt=N[3]-2*xt[3]+It[3],lt=Wt>1e-6?Math.max(-.5,Math.min(.5,.5*(N[3]-It[3])/Wt)):0,mt=(It[0]-N[0])/2,Pt=(It[1]-N[1])/2,Xt=Math.hypot(mt,Pt)||1;mt/=Xt,Pt/=Xt;let qt=(4-$e-lt)*Xt,_=(xt[1]+lt*Pt*Xt-at)*mt-(xt[0]+lt*mt*Xt-Te)*Pt;if(Math.abs(qt)>=52){ne.side=0;return}let H=(1-(qt/52)**2)**2,te=_>=0?1:-1,Q=Ee=>{let Oe=Ee*Math.max(38,Ee*_),Se=Ze(Te-Pt*Oe,at+mt*Oe);return Math.hypot(Se[0]-Te,Se[1]-at)};ne.side?qt<-22&&Q(ne.side)<27&&Q(-ne.side)>Q(ne.side)+8&&(ne.side=-ne.side):ne.side=Q(te)>=27||Q(te)>=Q(-te)-4?te:-te;let Z=ne.side*Math.max(38,ne.side*_);ne.ax=-Pt*(Z-_)*H,ne.ay=mt*(Z-_)*H,H>.08&&(ne.scare=1.2)}let Ht=(ne,Ne,We,Ke,Te)=>{let at=Math.abs(ne-We)>3?Math.sign(ne-We):Te;return Ke>Ne+6?[ne+at*28,Ne+5]:[ne+at*14,Ne+22]};function yn(ne,Ne,We){let Ke=3/ne.s+.5;for(let Te of i.rows||[]){let at=st(ne,Te);if(at&&!(at[0]<n[2]&&at[2]>n[0]&&at[1]<n[3]+10&&at[3]>n[3]-10)&&at[2]>D&&at[1]<We+ae+Ke&&at[3]>Ne-P-xe-Ke)return!1}return!0}function pr(ne,Ne){let We=Math.cos(ne.psi),Ke=Math.sin(ne.psi),Te=Math.cos(ne.th),at=Math.sin(ne.th),bt=Math.cos(ne.roll),$e=Math.sin(ne.roll),et=[Te*We,at,Te*Ke],N=[Ke,0,-We],xt=[-at*We,Te,-at*Ke],It=[N[0]*bt+xt[0]*$e,N[1]*bt+xt[1]*$e,N[2]*bt+xt[2]*$e],Wt=[-N[0]*$e+xt[0]*bt,-N[1]*$e+xt[1]*bt,-N[2]*$e+xt[2]*bt],lt=(ot,qe,ct)=>[et[0]*ot+It[0]*qe+Wt[0]*ct,et[1]*ot+It[1]*qe+Wt[1]*ct],mt=ne.fold,Pt=.17+.12*(1-ne.amp)+ne.amp*Math.sin(ne.wp),Xt=.42*ne.amp*Math.cos(ne.wp),qt=Math.cos(Pt),_=Math.sin(Pt),H=Math.cos(Pt-Xt),te=Math.sin(Pt-Xt),Q=(ot,qe)=>[ot[0]+(qe[0]-ot[0])*mt,ot[1]+(qe[1]-ot[1])*mt],Z=ot=>{let qe=Q(lt(.24,ot*.4*qt,.4*_),lt(.1,ot*.11,.09)),ct=Q(lt(-.18,ot*(.4*qt+.62*H),.4*_+.62*te),lt(-.66,ot*.05,0)),Ye=Q(lt(-.32,ot*(.44*qt+.1*H),.44*_+.1*te),lt(-.22,ot*.11,-.07)),Lt=ot*It[0]*qt+Wt[0]*_,Mt=ot*It[1]*qt+Wt[1]*_;return{wr:qe,tp:ct,md:Ye,top:Dt(.5+ot*(et[0]*Mt-et[1]*Lt)*3+mt),near:ot*It[2]>0}},Ee=Z(1),Oe=Z(-1),Se=lt(-.4,0,0),ze=lt(.36,0,.05+.08*mt),tt=1+.9*ne.flare,it=lt(-.9,.14*tt,.035),_t=lt(-.9,-.14*tt,-.075),Je=Math.cos(.5*mt),gt=Math.sin(.5*mt),St=lt(Je,0,-gt);St[0]*=ne.look,oe("aB",Ne,Se[0],Se[1],ze[0],ze[1]),oe("aT",Ne,it[0],it[1],_t[0],_t[1]),oe("aWr",Ne,Ee.wr[0],Ee.wr[1],Oe.wr[0],Oe.wr[1]),oe("aTp",Ne,Ee.tp[0],Ee.tp[1],Oe.tp[0],Oe.tp[1]),oe("aMd",Ne,Ee.md[0],Ee.md[1],Oe.md[0],Oe.md[1]),oe("aU",Ne,Wt[0],Wt[1],St[0],St[1]),oe("aK",Ne,1,Ee.top,Oe.top,Ee.near?1:0)}function Rs(ne,Ne){let We=ne.m,Ke=ne.ptr,Te=Math.min(Ne,.05);if(Re=[],de=n[2]+36,!(ne.s>0))return;ue+=Te,we(ne,Te);let at=i.pin&&ne.s>0,bt=at?(i.px-ne.row.gx)/ne.s:0,$e=at?(ne.row.gy-i.py)/ne.s:0,et=pe.some(N=>N.mode>=3);for(let N of pe){let xt=N.g,It=N.x,Wt=N.y,lt=N.x,mt=N.y,Pt=N.z;if(N.mode===0){if(We<ie-1.1+N.i*.8){oe("aC",je+N.i,0,0,1,0),oe("aC",N.i,0,0,1,0);continue}N.tau=xt.t0;let qe=v(xt,N.tau,ue),ct=(i.W-ne.row.gx)/ne.s;N.far=!(ct>0)||!yn(ne,qe[1]-16,qe[1]+26),N.p0=N.far?[qe[0],qe[1]]:[ct+ae+2,qe[1]+6+8*X()],N.D3=N.far?1.8:Math.max(1.4,(N.p0[0]-qe[0])/78),N.mode=1,N.t=0,N.x=lt=It=N.p0[0],N.y=mt=Wt=N.p0[1],N.psi=Math.PI,N.vx=-60,N.vy=0,N.next=We+5+5*X()+N.i*9}let Xt=Math.min(3,xt.rx/xt.ry/(xt.eight?2:1)),qt=v(xt,N.tau,ue),_=v(xt,N.tau+.01,ue),H=Math.hypot(_[0]-qt[0],(_[1]-qt[1])*Xt)/.01,te=1+.8*Dt(N.scare);N.scare=Math.max(0,N.scare-Te),N.mode!==4&&(N.tau+=xt.dir*xt.sp*te*(N.mode===3?.35:1)*Te/Math.max(H,20));let Q=v(xt,N.tau,ue);if(N.mode===2||N.mode===5){At(N,xt,H,at,bt,$e);let qe=Math.min(1,Te*7);N.ox+=(N.ax-N.ox)*qe,N.oy+=(N.ay-N.oy)*qe}if(N.mode===1){N.t+=Te;let qe=Vt(N.t/N.D3),ct=Ze(Q[0],Q[1]);lt=N.p0[0]+(ct[0]-N.p0[0])*qe,mt=N.p0[1]+(ct[1]-N.p0[1])*qe,Pt=Q[2],N.a=Dt(N.t/(N.far?1.2:.9)),N.sc=N.far?.25+.75*qe:1,N.t>=N.D3&&(N.mode=2,N.sc=1,N.a=1)}else if(N.mode===2){let qe=Ze(Q[0]+N.ox,Q[1]+N.oy);if(lt=qe[0],mt=qe[1],Pt=Q[2],We>N.next&&!et&&N.scare<=0&&Y.length&&!Ke.on){let ct=null,Ye=1e9;for(let Lt of Y){if(at&&Math.hypot(Lt[0]-bt,Lt[1]-$e)<60)continue;let Mt=Math.hypot(Lt[0]-lt,Lt[1]-mt)+30*X();Mt>30&&Mt<Ye&&(Ye=Mt,ct=Lt)}if(ct){let Lt=lt>ct[0]?1:-1;N.pp=[ct[0],ct[1]+.2*F],N.p0=[lt,mt],N.c1=[ct[0]+Lt*24,ct[1]+24],N.mode=3,N.t=0,N.face=-Lt,N.D3=1.3+Math.hypot(ct[0]-lt,ct[1]-mt)/85,et=!0}}}else if(N.mode===3){N.t+=Te;let qe=Dt(N.t/N.D3),ct=ye(N.p0,N.c1,N.pp,1-(1-qe)*(1-qe));lt=ct[0],mt=ct[1],Pt+=(11-Pt)*Math.min(1,Te*3),N.fold=Vt((qe-.82)/.18),N.flare=Vt((qe-.5)/.3)*(1-N.fold),at&&Math.min(Math.hypot(lt-bt,mt-$e),Math.hypot(N.pp[0]-bt,N.pp[1]-$e))<34?(N.mode=5,N.t=0,N.pp=[lt,mt],N.c1=Ht(lt,mt,bt,$e,-N.face),N.f0=N.fold,N.scare=1.2,N.D3=Math.max(.7,Math.hypot(Q[0]-lt,Q[1]-mt)/130)):qe>=1&&(N.mode=4,N.t=0,N.dwell=2.6+3.2*X(),N.look=1,N.lookT=.8+.8*X(),N.hop=X()<.7?.9+1.2*X():-1,N.fold=1,N.flare=0)}else if(N.mode===4){if(N.t+=Te,lt=N.pp[0],mt=N.pp[1],Pt=11,N.t>N.lookT&&(N.look=-N.look,N.lookT=N.t+.5+1.1*X()),N.hop>0&&N.t>N.hop){let ct=(N.t-N.hop)/.26;ct<1?(mt+=1.7*Math.sin(Math.PI*ct),N.fold=1-.3*Math.sin(Math.PI*ct)):(N.hop=-1,N.fold=1)}let qe=at&&Math.hypot(lt-bt,mt-$e)<34;(N.t>N.dwell||qe)&&(N.mode=5,N.t=0,N.c1=qe?Ht(lt,mt,bt,$e,N.face):[lt+N.face*18,mt+22],N.f0=1,N.look=1,qe&&(N.scare=1.2),N.D3=Math.max(qe?.7:1.2,Math.hypot(Q[0]-lt,Q[1]-mt)/(qe?130:72)))}else if(N.mode===5){N.t+=Te;let qe=Dt(N.t/N.D3),ct=ye(N.pp,N.c1,Ze(Q[0]+N.ox,Q[1]+N.oy),N.f0<1?qe*(2-qe)*.5+Vt(qe)*.5:Vt(qe));lt=ct[0],mt=ct[1],Pt+=(Q[2]-Pt)*Math.min(1,Te*2),N.fold=N.f0*(1-Vt(qe/.22)),N.flare=Vt(qe/.15)*(1-Vt((qe-.3)/.4)),qe>=1&&(N.mode=2,N.next=We+18+22*X(),N.fold=0,N.flare=0)}if((N.mode===3||N.mode===5)&&(lt=Math.min(D,Math.max(ge,lt)),mt=Math.min(re,Math.max(mt,vt(lt)))),Te>0&&N.mode!==4){let qe=Math.min(1,Te*10);N.vx+=((lt-It)/Te-N.vx)*qe,N.vy+=((mt-Wt)/Te-N.vy)*qe,N.rf+=((N.mode<=2?1:0)-N.rf)*Math.min(1,Te*3);let ct=-N.vy*Xt*N.rf,Ye=Math.hypot(N.vx,ct);if(Ye>2){let Lt=Ie(Math.atan2(ct,N.vx)-N.psi)*Math.min(1,Te*9);N.psi=Ie(N.psi+Lt),N.roll+=(Math.max(-.75,Math.min(.75,Lt/Te*.3))-N.roll)*Math.min(1,Te*6)}N.th+=(Math.max(-.9,Math.min(.9,Math.atan2(N.vy*(1-N.rf),Math.max(Ye,22))*.9))*(1-N.fold)+.72*N.fold-N.th)*Math.min(1,Te*7)}else N.mode===4&&(N.psi=N.face>0?0:Math.PI,N.th+=(.72-N.th)*Math.min(1,Te*8),N.roll+=-N.roll*Math.min(1,Te*8),N.vx=N.vy=0);N.flapT-=Te;let Z=N.flare>.1||N.scare>0||N.mode===1&&!N.far;N.flapT<=0&&(N.glide=!N.glide,N.flapT=N.glide?.28+.45*X():.55+.75*X());let Ee=N.mode===4?0:Z?1.15:N.glide?0:1;N.amp+=(Ee-N.amp)*Math.min(1,Te*14),N.amp>.03&&(N.wp+=2*Math.PI*(Z?10.5:8.5)*Te),N.x=lt,N.y=mt,N.z=Pt;let Oe=F*N.sc*(.86+.28*(Pt-10)/34),Se=je+N.i,ze=Pt*.33,tt=lt+ze*.5,it=mt-ze*.85,_t=F*N.sc*(.8-.2*N.fold)*(1+Pt*.006);oe("aC",Se,lt,mt,Oe,N.a),pr(N,Se),oe("aC",N.i,tt,it,_t,N.a*.24*(1-Pt/90)),oe("aK",N.i,0,0,0,0);let Je=dr*Oe+1.5,gt=dr*_t+1.5,St=[Math.min(lt-Je,tt-gt),Math.min(mt-Je,it-gt),Math.max(lt+Je,tt+gt),Math.max(mt+Je,it+gt)],ot=N.lb||St;Re.push([Math.min(St[0],ot[0]),Math.min(St[1],ot[1]),Math.max(St[2],ot[2]),Math.max(St[3],ot[3])]),N.lb=St,de=Math.max(de,St[2]+6)}for(let N in Ve)Ve[N].needsUpdate=!0}return{build:ie,cool:J,lead:.75,mode:"deflate",tail:0,pivot:Me?[L]:[A,I,L],flat:Me?[]:[q],covers(){return Xe},part(ne,Ne,We,Ke){Me||(A.visible=I.visible=q.visible=Xe&&ne<n[2]+26&&We>n[0]-26&&Ne<n[3]+34&&Ke>n[1]-30)},settle(){fe=0,Xe=!!i.shoot},busy(){return Be},peek(){return pe.map(ne=>[ne.mode,+ne.x.toFixed(1),+ne.y.toFixed(1),+ne.z.toFixed(1),+ne.amp.toFixed(2),+ne.roll.toFixed(2),+ne.a.toFixed(2)])},dirty(){return Be&&Pe?Re:null},reach(){return[n[0]-Ae-2,Math.min(n[1]-44,-40),Math.max(n[2]+ve+2,de),n[3]+De+2]},reset(){V=!1,be=0,ke=0,M.fill(0),y.fill(0),G.needsUpdate=!0,ee=0,fe=1,Ce=0,Pe=!1,ue=0,Re=[],de=n[2]+36,Ue.length=0,X=il(20261225),pe=[...Array(je)].map((ne,Ne)=>_e(Ne));for(let ne in Ve)Ve[ne].array.fill(0),Ve[ne].needsUpdate=!0},update(ne,Ne){V||pt(ne),i.ready&&!Me&&ne.ptr.on&&(Xe=!0),Me||(A.visible=I.visible=q.visible=Xe);let We=ne.m,Ke=Vt(ne.wd),Te=ne.ptr;Te.on?ee=J:ee=Math.max(0,ee-Ne);let at=Te.on||ne.exiting?9:Math.max(ie-ne.t,ee);Pe=at<=0&&fe<.02,Pe||(fe+=(Dt(at/.8)-fe)*Math.min(1,Ne*8),Ce+=Ne*fe),b.uT.value=Ce,ke=Ke>=ke?Ke:Math.max(Ke,ke-Ne*2.5),b.uFront.value=-30+(he+30)*Vt(We/$),b.uWither.value=ke,O.uM.value=We,O.uWither.value=ke,be+=((Te.on?1:0)-be)*Math.min(1,Ne*9),b.uPtr.value.set(Te.x,Te.y,be);let bt=Ce,$e=Math.min(Ne,1/30);if(!Pe&&Xe){for(let et=0;et<m;et++){let N=B[et*3],xt=B[et*3+1],It=et<l,Wt=It?52:110,lt=It?2.4:5,mt=Math.sin(bt*1.25+N*.045+R[et]*6.3)*.07+Math.sin(bt*2.3+xt*.08)*.035,Pt=Math.cos(bt*.9+N*.03+R[et]*4)*.03-.04;if(Te.on){let Xt=N-Te.x,qt=xt-Te.y,_=Math.hypot(Xt,qt),H=It?15:11;if(_<H){let te=(1-_/H)**2*1.5/(_+.5);mt+=Xt*te,Pt+=qt*te}It&&_<13&&p[et]>1e8&&We>1.4&&ke<.01&&(p[et]=We+R[et]*.2,W.needsUpdate=!0)}if(y[et*2]+=((mt-M[et*2])*Wt-y[et*2]*lt)*$e,y[et*2+1]+=((Pt-M[et*2+1])*Wt-y[et*2+1]*lt)*$e,M[et*2]+=y[et*2]*$e,M[et*2+1]+=y[et*2+1]*$e,et<l){let Xt=We-p[et],qt=Vt(Xt/.6)*(1-ke),_=Vt((Xt-.35)/.95)*(1-Vt(ke/.55)),H=S[et*3]*.3+M[et*2],te=S[et*3+1]*.3+M[et*2+1],Q=S[et*3+2]*.3+.7,Z=Math.hypot(H,te,Q),Ee=T[et*4+2]*qt,Oe=Math.max(0,Ee*Q/Z-nl*.8),Se=T[et*4+1]*(.3+.7*_)*1.12;x[et].set(N+H/Z*Ee+Oe*.34,xt+te/Z*Ee-Oe*.52,Se*Se,.5*Dt(_*1.5)*Dt(qt))}}G.needsUpdate=!0}if(Be=!ne.still&&!ne.exiting&&!ne.tailing,Be)Rs(ne,Ne);else if(pe.length){pe=[],Re=[];for(let et in Ve)Ve[et].array.fill(0),Ve[et].needsUpdate=!0}q.userData.u.uOp.value=.32*ne.infl*(1-ne.ink*.6)}}}var wu={kind:"moss",tex:[],make:iv};var sv=7.6,rl=".0056",Cu="vec3(-.350,.622,.700)",rv=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},av=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Eo=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},sl=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=Eo(t,n),h=Eo(t+1,n),d=Eo(t,n+1),u=Eo(t+1,n+1);return c+(h-c)*a+(d-c)*o+(c-h-d+u)*a*o};function ov(i){let e=i.head.sdf,t=e.w,n=e.h;try{let s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i.sdf.image,0,0);let a=r.getImageData(0,0,t,n).data;return(o,c)=>{let h=Math.round(o-e.x0),d=Math.round(e.y0-c);if(h<0||d<0||h>=t||d>=n)return-8;let u=(d*t+h)*4;return(a[u]*256+a[u+1])/65535*24-8}}catch{return()=>8}}function cv(i,e){let t=i.geo.attributes.position.array,n=i.geo.attributes.normal.array,s=i.geo.index.array,r=s.length/3,a=rv(av(i.head.key)^20973),o=ov(i),c=new Float32Array(r),h=0;for(let B=0;B<r;B++){let S=s[B*3]*3,T=s[B*3+1]*3,M=s[B*3+2]*3,p=t[T]-t[S],y=t[T+1]-t[S+1],R=t[T+2]-t[S+2],w=t[M]-t[S],G=t[M+1]-t[S+1],W=t[M+2]-t[S+2],O=.5*Math.hypot(y*W-R*G,R*w-p*W,p*G-y*w),I=(n[S+2]+n[T+2]+n[M+2])/3;O*=I<-.6?.1:I<-.2?.4:1,h+=O,c[B]=h}let d=e?6:7,u=Math.min(e?4400:9e3,Math.round(h*(e?.19:.3))),l=u*d,m=new Float32Array(l*3),x=new Float32Array(l*3),b=new Float32Array(l*3),g=new Float32Array(l*4),f=new Float32Array(l*4),A=0;for(let B=0;B<u;B++){let S=a()*h,T=0,M=r-1;for(;T<M;){let P=T+M>>1;c[P]<S?T=P+1:M=P}let p=s[T*3]*3,y=s[T*3+1]*3,R=s[T*3+2]*3,w=a(),G=a();w+G>1&&(w=1-w,G=1-G);let W=1-w-G,O=t[p]*W+t[y]*w+t[R]*G,I=t[p+1]*W+t[y+1]*w+t[R+1]*G,q=t[p+2]*W+t[y+2]*w+t[R+2]*G,$=n[p]*W+n[y]*w+n[R]*G,K=n[p+1]*W+n[y+1]*w+n[R+1]*G,ie=n[p+2]*W+n[y+2]*w+n[R+2]*G,J=Math.hypot($,K,ie)||1;$/=J,K/=J,ie/=J;let V,he,be;Math.abs(ie)<.9?(V=K,he=-$,be=0):(V=0,he=ie,be=-K);let ke=Math.hypot(V,he,be)||1;V/=ke,he/=ke,be/=ke;let ee=K*be-ie*he,fe=ie*V-$*be,Ce=$*he-K*V,Pe=-Math.PI/2+.25+(sl(O*.021+3,I*.021+7)-.5)*2.7+(sl(O*.075+11,I*.075+5)-.5)*.6+(a()-.5)*.34,Me=Math.cos(Pe),Xe=Math.sin(Pe),pt=Me*$+Xe*K,je=Me-$*pt,F=Xe-K*pt,k=-ie*pt,X=.55+.5*a(),Ae=sv*(.74+.4*a()),ve=$*.68*Ae+je*X*Ae,De=K*.68*Ae+F*X*Ae-.2*Ae,le=Math.hypot(ve,De);if(le>1.5){let P=ve/le,ge=De/le,D=-1;for(let z=.5;z<le+16;z+=1){let re=o(O+P*z,I+ge*z);if(D<0){if(re<-.6){if(z>le)break;D=z}}else if(re>-.3){let E=z-D;if(E<30){let j=D+.28*E;le>j&&(Ae*=Math.max(.25,j/le))}break}}}let ae=Math.min(1,Math.max(0,.12+.76*sl(O*.03+20,I*.03+9)+(a()-.5)*.22)),xe=a(),Le=.9+.6*a();for(let P=0;P<d;P++,A++){let ge=Le*Math.sqrt(a()),D=6.2832*a(),z=Math.cos(D)*ge,re=Math.sin(D)*ge,E=a()<.045,j=(a()-.5)*.5,U=(a()-.5)*.5,ce=E?.55:1;m.set([O,I,q],A*3),x.set([$,K,ie],A*3),b.set([V*z+ee*re,he*z+fe*re,be*z+Ce*re],A*3),g.set([je*X*ce+V*j+ee*U,F*X*ce+he*j+fe*U,k*X*ce+be*j+Ce*U,Ae*(.8+.32*a())*(E?1.3:1)],A*4),f.set([E?0:.3+.4*a(),a(),xe*.6+a()*.4,Math.min(1,Math.max(0,ae+(a()-.5)*.14))],A*4)}}return{n:l,aRoot:m,aNrm:x,aOff:b,aFlow:g,aRnd:f,area:h}}var lv=`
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
}`,hv=`
uniform float uInk,uOut; uniform vec3 uColA,uColB;
varying float vT; varying vec3 vTan; varying vec3 vNrm; varying vec3 vView; varying vec4 vK;
void main(){
  vec3 T=normalize(vTan), V=normalize(vView), N=normalize(vNrm), L=${Cu}, H=normalize(L+V);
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
  c=mix(vec3(${rl}),c,1.-smoothstep(vK.z-.35,vK.z,vT));     // the colour climbs up from the root
  c=mix(c,vec3(${rl}),smoothstep(.25,.92,uOut));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${qn.toFixed(5)}),uInk);
}`,uv=`
uniform float uInfl; varying vec3 vN; varying float vX;
#define HH ${6.2.toFixed(2)}
void main(){ vec3 n=normalize(vec3(normal.xy*max(uInfl,.02),normal.z+1e-4)); vN=normalMatrix*n; vX=position.x;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,(position.z+HH)*uInfl,1.); }`,dv=`
uniform float uInk,uTime,uOut; uniform vec3 uColA,uColB; uniform vec2 uX; varying vec3 vN; varying float vX;
void main(){
  vec3 base=mix(uColA,uColB,smoothstep(.02,.98,(vX-uX.x)/(uX.y-uX.x)));
  vec3 c=base*.42*(.5+.7*(dot(normalize(vN),${Cu})*.5+.5));
  c=mix(vec3(${rl}),c,smoothstep(.15,1.,uTime)*(1.-smoothstep(.2,.85,uOut)));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(${qn.toFixed(5)}),uInk);
}`;function fv(i,e,t){let n=e.head.ink,s=16,r=new rt(n[0]-s,n[1]-s,n[2]-n[0]+2*s,n[3]-n[1]+2*s),a=new Ss(i.renderer,Math.ceil(r.z/2),Math.ceil(r.w/2),`
    uniform sampler2D tPrev; uniform vec4 uR; uniform vec3 uPtr; uniform vec2 uVel; uniform float uDt; varying vec2 vUv;
    void main(){ vec2 p=uR.xy+vUv*uR.zw; vec2 c=texture2D(tPrev,vUv).xy; c*=exp(-uDt*.32);
      float d=distance(p,uPtr.xy); float b=exp(-d*d/(17.*17.))*uPtr.z;
      vec2 dir=uVel/340.; float l=length(dir); if(l>1.) dir/=l;
      c=mix(c,dir*1.5,b*min(1.,uDt*18.)*smoothstep(.03,.25,l));
      gl_FragColor=vec4(c,0.,1.); }`,{uR:{value:r},uPtr:{value:new se},uVel:{value:new nt},uDt:{value:.016}}),o=cv(e,i.phone),c=i.phone?4:5,h=new Float32Array((c+1)*6),d=[];for(let A=0;A<=c;A++)h.set([A/c,-1,0,A/c,1,0],A*6),A<c&&d.push(2*A,2*A+1,2*A+2,2*A+1,2*A+3,2*A+2);let u=new mn;u.setAttribute("position",new Et(h,3)),u.setIndex(d),u.setAttribute("aRoot",new Gt(o.aRoot,3)),u.setAttribute("aNrm",new Gt(o.aNrm,3)),u.setAttribute("aOff",new Gt(o.aOff,3)),u.setAttribute("aFlow",new Gt(o.aFlow,4)),u.setAttribute("aRnd",new Gt(o.aRnd,4)),u.instanceCount=o.n;let l={uColA:{value:new dt("#ff1f8a")},uColB:{value:new dt("#0b3bff")},uX:{value:new nt(n[0],n[2])}},m={...l,uInfl:t.uInfl,uInk:t.uInk,uT:t.uT,uTime:{value:0},uOut:{value:0},uPx:{value:2},uGrav:{value:.12},tComb:{value:a.tex},uCombR:{value:r}},x=Ft(u,new Tt({uniforms:m,vertexShader:lv,fragmentShader:hv,side:hn,defines:{WIND:".055",KINK:".05",WIDTH:i.phone?".36":".3",MINPX:".95"}})),b=Ft(e.geo,new Tt({uniforms:{...l,uInfl:t.uInfl,uInk:t.uInk,uTime:m.uTime,uOut:m.uOut},vertexShader:uv,fragmentShader:dv,side:Fn})),g=Pi(e,8.5,3,-5.6);Object.assign(g.material,{transparent:!1,blending:zn,blendSrc:Ri,blendDst:Sn,blendSrcAlpha:vn,blendDstAlpha:Sn,depthTest:!1,depthWrite:!1});let f=!0;return{build:2.8,cool:4.5,lead:.5,mode:"deflate",tail:0,pivot:[b,x],flat:[g],reset(){a.clear()},covers(){return f},settle(){f=!!i.shoot},hello(){let A=n[1]+(n[3]-n[1])*.3,B=n[1]+(n[3]-n[1])*.72;return S=>S>1.5?null:S<.75?[n[0]-12+(n[2]-n[0]+24)*Vt(S/.75),B+Math.sin(S*9)*5]:[n[2]+12-(n[2]-n[0]+24)*Vt((S-.75)/.75),A+Math.sin(S*9)*5]},update(A,B){(A.ptr.on||!i.ready)&&(f=!0),b.visible=x.visible=g.visible=f,f&&(m.uTime.value=A.m,m.uOut.value=Vt(A.wd),m.uPx.value=i.pr*A.s,a.u.uPtr.value.set(A.ptr.x,A.ptr.y,A.ptr.on?1:0),a.u.uVel.value.set(A.ptr.vx,A.ptr.vy),a.u.uDt.value=B,a.step(),m.tComb.value=a.tex,g.userData.u.uOp.value=.27*A.infl*(1-A.ink*.6))},dispose(){a.dispose()}}}var Su={kind:"fur",tex:[],make:fv};var Bu={ai_gor:{1:"cw1oBcoNmwVzDc0FHA2bBRwNNgVzDQQFyg02BSYPaAV9D5sFJg/NBc8OmwXPDjYFJg8EBX0PNgUaFGgFbxSZBRoUygXFE5kFxRM3BRoUBgVvFDcFzRVoBSIWmQXNFcoFeBWZBXgVNwXNFQYFIhY3BXgcaAXPHJsFeBzNBSEcmwUhHDYFeBwEBc8cNgUrHmgFgh6bBSsezQXUHZsF1B02BSseBAWCHjYFmCRoBe8kmwWYJM0FQSSbBUEkNgWYJAQF7yQ2BUsmaAWiJpsFSybNBfQlmwX0JTYFSyYEBaImNgUGLWgFWy2ZBQYtygWxLJkFsSw3BQYtBgVbLTcFuS5oBQ4vmQW5LsoFZC6ZBWQuNwW5LgYFDi83BVkp8AREKm4F7Si0BXAqugWrKFsFgii1BdEp6ARJKgYFpipOBSgpXwX0KBMF8yk+BY4pOQXWKrAFsQHRAbIAOAGRBGgBQwGnASACeAUuAnYEugN1A5gE9gAJBBUB9QG8AyIFhACCBtoBCQS8A7cFRABOAQIDcgQqAKkBDAQkAUoBmAGwArgFPwLkA0QCgwaWBFwCwANJBHMAXgFkAp0DiAIiBpcAbQPLAZoDzgMeBssE6QQ7AeUAjAA3A88EZAIUAt0EMAC4BbgDbAFZAwYBSAJ9AycEzgNuBDEDeQGCBisEkwMeAvQBfAEMA1MESAUrANAAkgEFAesAhgbPACIGCwHuAOsBuQXGAMcCeAEgAs8BKAGsAh0GiAUDBd4AKARhA4gGXQI5BAwCYQLOBLgFKASXA3wBzASfAa8EkQCFBlUBgga/AxMCGQQaBg8DCAIbBW8CLQVVAZkA9QO7Av8BKQKMBE8C9wN1AU0EPQHGAWkE2AMZAxwG8QOKAbIDwQAuAN0D1QGDBtkCEgbkAeoBxAQ6BMgAkgFhAXoCGgR1A3gFtgV1BZECxQFHA5UDugEGAzABNQD+AZ8CygJyBRwGXwSiBPIB2QKsBLcFBAUdBjEFMQRvAmsEsgJlAzsDGwaBA5MCcgSyAUcCPgJiAx0GoQK6BUEByAIGBVwCeQEkAysFdgH9AB4GLgDJAhQC1wFhA60DyASCBk4DggPhAigD8gNRACsAtgXBAmYDgQQuAxUC6gMUBCgGPgKMAxwFtAW8AUQECAMfAgIDuAWWBHQAhACTAN4AgwYEBYQGdQV2AocFhgZFAP8CxgEeA4YFSwSvAVoBBQIgBn4BtwVAAzYiVgP9ILADBiMUAq8fAAELI2wF+x/QAKIiAgFDIAQB/x/2ApQgjALMIXUDsh9OArAg/AIJI0EAByM4AQYjqQE+IfUDvSIGBD4i7wKOID0B+R86AaQixQSAIMMDoiK9Am8irQM9IocCoyHMA14hewMOI1sDiiB4ACkgqwMFI+4CniBoA8gilgP7H6gBjyAYArkfEgSgIjADpSKFBY4gqAGgIuABCyPmBHwgGwQ8IqsBMSCMALEf4AGsIigFEiPgA0Ug4AG5Hy8ARCBxAfkhJAS7H44ACCPAAKIiLgCvHzMDOyKTBDwiOAFUIMkCOyJBALAfcgFJIFQC/h8ZAhcgMQA7IsAAoiKUAA8iwgM+IgUFoSJNAokg0wC7H6oDoSJxAaIiZwQ9InQF/iBLA/8fXAN+ICcAsR++AgojZgRYIh0EVCAzAwIgjAIYIBEElCElBDwiGwIHI4ACtBBFA68QhgETEYQDexWqAMEWTgNyFsoB4RWpAvgTQQI5FCUA4RO8AL8W3wLmEUADDhEFBD0WxAN1EWsBshBsArUWeQBxExkEkxQpAJQU1wDlE0YArxMgARARxAEFFGcBZRPBAPEUMgBsEbgDtxYnADMT1wF1EcIAGBGpAjMS8gP4EycD6xUPBBERiAAfERMDKxYDApYTBgKUE/ACrxCgAJkTkgGPEeYCnxPGA5MTYQNJFI4AwhSGAA4RUwGuEBEBMhO5AoQV/wB0Fn4DMhMuA9QSdQOwEPsBMBOuA78WlQG/FgIC+BO0AiIWkwG2FtEAsxDaAnQRFQEOEekA5hXpAH4RUwPjFZsDEhE3AuIVOQJ3EXIAMhNFAuAVywFSFhoEtRa9A3UWOQJ4EXwCNRNyAeAVHgOPEiQE/BOaA/YVjQA6FWgAdxG+AbMQrwOwEDQAdRaoApUTewLyExEEchYXA/kT0QE/ExcBkxNxACkW4QIRFcoAWBJ6AxIRLABUFo8AWBYvAKkSyAPuEaYDsBAWBB8WMgH3FS8AdhEYAm8RGARXFu0AtRYZBP0SFQRxFl0BMRQHASQWVQN4ESQAuhYsAcAWcAIrFnECyxVWAdkIyAKJC3gBJQu9AIcIigOtCGb/TQhe/78KqP5JCTv/6QsoA90J0wDtCwgBBQt4/ygJvgD0CcwDFguq/qAJOwBwCoX+MgiMASULHgJoC9/+GgujAQYK+f6NCEkBXgtM/3cJ9QDCCk8DCgsM/48JkwCxCCEDywl9AysIYwImCf0CIwuPAmIK9P6BCBMCgwvtAc4I1wMqCMwC3ghmAaIJE//pC9T/hgsQALUKxwAlC0oA7QsRBAAL7wIxCT4BCAl9AiML3//6CSIEhAjKALMKIv+GC34ARwqFA4cJwQN+C+kCWArWAO0LbgEJCkAAwwl2/nwIxQIICpAABwm1AQoJd/+WCLcBYwlUA6IKrAPqC0ICIwj1ATMJUgDpC7QCLQkOBCgLFgR9C6n/fQgS/9oKKgEqCawDuQjR/ocLagLwCBYCVwrzA08ILwOMC/MAsQsf/xoKjf5tCnIACAmp/kwJ5P62CcT+8QhjAzULQwOLCwAE6ws3AO4IF/86CzIB7AuiA9gLdf8qC64DlAkhBNoI+wDsC54Ajwt2A2MJi/7RCIIAnghqAuoL1wFHCCEBogwFARsNQwNaD2YDMg6eA1cPnwLWD9EANg1hAvUOkgB6DSIBAA2vA2APIQI9DhUEZAwoAmAPuwFFD1IAcAzJAe0OVwN6DGkBTw++AHcPygOUDp0DNRDrAXkNIgO1DFYDpw4TBEkNxgIuDikAzw+vAoQM8AJoDY0DGg3xAHAMigKmDsIAQg9aATMNAAKgD2MCmQ8JA4gPDgEiEIUBAA+zA7IPagHWDLIA2wy5AQAQIAMzDwMDSg2gASANdQAKDwABzw3GA5kPiACJDmwA6Q4uAN0PJgLHD3oD1gxSAdcMjwKKDhQAyQ3VAMsMJQIsDVMBdQ1GANkNeQA0DqYAyw1qA2MN8gPGD8wBcQ2yACkQvwIDECYB0A0dBBUPBwTpDPACMhBYAtANHwBhF5IAFRoOBGAXUQFdGc0DxBfuAV8X8gAnGCACoRrRAL4XlgOEGoACIxgQBH0aWAPKGbwDZxdEA6YacAANGjwBoRh5A/MamwAnGLwB6RroASUYgwIOGYUDXhesA4EaGwLXGUIDKRiWAOgatQLnGk0CwRcJBCcYWQHSGNkDpBpAAewafgF+GXUDghrlAmAXsAHDF1QCXxcTBF8XEgLDF9AAGhqzAd4aIQMmGpcDjBq5AV0XMQDyGgoBYRfiAukaLgBPGowAMRorA90XLwN2GtkDwxctAR4acwIUGjoAVBoAARwaEwJXGmwBwBcnACcY9wAMGsAApBkiBCEYoAN3GicAYBd5AscXeABZGDoDxBeMAcEajAMuGRcEExrTAjMY4wInGDEAxRfCAowosAISK3kBrirCABgooAM3KGf/1ydd/0oqqv7UKDv/0icuA2Mp1ABzKwoBkSp7/7UotwCKKcwDoSqr/iYpOQD9KYX+vieIAa0qJQL1KuD+oyqnAZIp+f7ZJyYB6ipP//0o9QDGKiADmCoN/x4pkgCAKHIDPyptA7EnWAJxKhADECvZAu4p9f4VKBgCCSvuAWwo5wMjKEgDOChNASwpE/9yK9j/DisUAD8qzQCvKk8ArioKBKYqogKzKDoBfihTAqwq4/+2KRMECyjOAEEqJf8OK4QA1CmEAx4pygNyK7AC4SnXAHQrbgGQKUEATil2/hso2AKXKZMAjiiVAZQod/8fKLIBXSmAAw0q0QNwK0ICsCfwAbwoUQC5J8AC1SgYBMAotQMGK63/BygS/2UqLQH4KGEDQyjS/gkrZwJ+KPUBdSsKBGgoDAMTK/YAPSsi/6YpjP6/KBED+ilzAJIoqP7XKOT+QSnE/nQrIAMRKxwEECu9A3ErPAB4KBj/wyo4AXUrlQNjK3n/rSqRA0YpJARnKPMAciujABgrVAPuKIr+WCiCABooeQJwK9cBSR7mAfUbSwIdH7ECGh+lABcfCgS9Hn4ASR5SAvQbjwNYHLsByx2UALMevwMXH38BFB/kAfEcdwBZHFADVR41AEsegAGPGzECEB7fAFIdtwBKHsACSx6iA1gcGASRG08DyR7PAhAeMgGQG5AC5xwbAJIeCgNXHLcDjhsWBL8e4ACQG/AC5hseAZcbewGMG9QB8hsHBPYbtQJuHF0BAxx8AbMeXwPxHNMAGR82AGoeEAFDHjcD9xsfAxkfEwHpG3QAPhwUARMfSQK2HicAnBz+AIsdXABZHBsCsh4bBF0enQCtHhICQB02AI4bHgGvHq8BuB5NATkcRgAtHLoAjByUAJAbsgMUHyMD8RvjAbkbxQBaHOYCrx3kABgflQNKHg8ErB52AlkcfwKPHCoAaSbmARUkSwI9J7ECOyeqADcnCgThJn4AaSZSAhQkjwN4JLwB6yWVANMmvwM3J38BNCfkARUleQB5JFADdSY0AGsmgAGvIzECNibeAHMluABqJsACayaiA3gkGASxI08D6ibQAjAmMgGwI5ACByUdALImCQN3JLcDriMWBN4m4ACwI/ACBiQeAbcjewGsI9QBEiQHBBYktQKNJF8BIyR9AdMmXwMPJdQAOic4AIsmEQFjJjcDFyQfAzgnFQEKJHQAXSQVATMnSQLWJigAuyT/AKwlXAB5JBsC0iYbBH8mmgDNJhICYCU2AK8jHQHPJq8B2CZNAVkkRgBNJLoArSSUALAjsgM0JyMDESTjAdojxAB6JOYC0yXlADcnlQNqJg8EzCZ3AnkkfwKvJCoA2C7rAYMsRgKmL7UCqC+sAKMvCgRRL4EA2C5XAoEsjgPmLKsBUC6NAEAvxAOiL4EBoC/kAZctggDkLE8D3y4zANguhAEfLCwCqC7YAOMtwgDZLsQC2i6iA+QsGAQfLE0DSi/FAqAuMgEfLIsCUy0kAC0vEAPjLLcDHSwVBEov4QAgLOsCcix1ARcsZgEeLMsBgCwHBIQssgIXLTsBwixOAUEvZgNrLd8ApS84APkuEgHVLjYDhCwfA6QvGQGULFcA/iznAKEvSwI/LyoALi2IAAcuVADlLBICPy8eBO0ulgA7LxACtS0nAC4sBwE7L68BRS9OAfEsMgCRLP4AxiyfAB8ssgOfLyMDhCzeAVUsqADmLOQCSS7nAKQvlQPZLg8EOy9vAuUseAI=",2:"sQ2mBTYNpgU2DSsFsQ0rBWQPpgXpDqYF6Q4rBWQPKwVVFKQF3hOkBd4TLQVVFC0FCBakBZEVpAWRFS0FCBYtBbYcpgU7HKYFOxwrBbYcKwVpHqYF7h2mBe4dKwVpHisF1iSmBVskpgVbJCsF1iQrBYkmpgUOJqYFDiYrBYkmKwVBLaQFyiykBcosLQVBLS0F9C6kBX0upAV9Li0F9C4tBbkotQWeKrQFnipNBS0qKAW4KEwFKikvBbQpPQWiKeYEuwU0BHwGQAD7BDgAzAVuBXUESAHQBVYBLwKRA7sFlgPWBdkBiwMOBMUBLAMcBqcCHgNcBM8CcQXBASECkQKLAfMDTwKqA7oCgwaCA4sFPAB8AwwC4ACsAcADbwQFAu0EcgMtAx4E0QFEAYoCbgY/Ar0B+wMgAUMBcQZtBdAFzwDfAZwCFwWsACEGDgUgBj4DhgGLA6wEvgFuBEEAWwIHBFYCAgJzAbgBBQZJALkF9gIBApMBawa7ASYCDQM1BMcAOAPAA4YCgAQeA40BFQEfAgEE2QMIA+YEhwL/BLkF0QSfA5EBmgC0ALEDiAPlBDIBjgPnBOcBcgRpBjwBgwbeAloAPABKBMICagbBAKcEuQDoAgIC0ABCAD4BvwCKATEBgwYnBCEG3QOFBssEfgRAArMAJgEcBD0DOQJuBQoESgEiBnsEXQNoBVgBAQPEBVcCOQFGAIUhhQPwIm8FPiKVAe0iZASIIhUDBSMwAjoiVgCjIkwBuh/tALwfTAKeInwC0R/3AhEhuwOQIpIDfiCTATkixwL+It8DPSL7AOIgSgNWIGkDgCA3As4fQwAiIJECGyBBAaIi5AFXInQFpCLyBAYjlwEZIOwBCyPnBM4fgwOiIjQAPSItAgAjxgIeIKYAByP6ADki+gTVHwcE6yEFBGkg+wNSInwEhiDdAnIhCwQSIngDcCBDAHIiBQS9H5sBoiK3AAEjUQMJI1YAgiDrAAUVxQDjExUDTxNzAiQU8QCcFucC+BRHAHET+QMYEbECbxNrA4gUtACnFsQAWREjAr0QaQKdFnQD6RFhAwUWdAHkEx0ClREMA5wWXgKgE4gAWRENBCIW1gBwEoUDWBGxAcEQjQPsEwwEHxEzA/IShgM9E/oBgRINBE8T5wCdE7QByBAJBLMTIgGcFkAABxb5AZ0WAASyEP0CyhDvAcEQPQB5EUQB4ROcAmYVlwA5E2sBWxGaA6gVBgEGFn4CBhRMAL0QcwGcFtQBmxZLAQ0RlQARESIBdhHBAAcWiQPrE5IDfBQuAH0RkAKuENoAEhLVAwsWSQAFFIQB+hIMBAcWCAQHFgUDRhPwAmMROQDVCBYCfwu/AvMIZ/8HCr4Aewuw/7EITwFnCFH/XwtnA5gKxwCFCw//VwlyA2gKuANoCQcEJQuQAIcLRwDWC3L/JAn0AtcIjwLoCyYB5gtjAvwJEgR5C2wBIAvBARQKh/47C/oDPQhLAuMLAQMlC/3/RgjAAasIugAqC1wCiAsNAtsJlwOGCc0AJgkYAd0LigM9Cl0ATwkd/3gL5ADLCmYDDAvwAkwILgEXCbD+HgltAEwI2AKzCPL+GAto/9ELCASrCUoA6Au/AZ8Kl/7oC/z/+QorAecLkwCOCZH+RAr1/r4KF//iCM0DcghqAyALw/77CKQBxgn2/ssILwPCDxQCYw+AAG4MUwK5D6wCxg/dABQQVQGJDOgCPw27AcIOCgRcD8EBAw9pA1IP/QKUDC8Bpw+AA2MOJgDvDGsBug3AAPoPEwPeDJ4CTA1tANcMBgLoDMUAQw/cA18PYQJcDR8Bqg9yATAOFAQpEHsC6w47AHQMvAFEDesCOQ1TAtINNgDTDrgAJQ27A4MOngODDVoDnw35AyoQ4QH6DZcD1gxUA0MOmwA7DxwBHhqVAnYX1wAEGJQDHxp8AXIa8gKEGjMB6BodAocaywFjF+8CUBgjAy4aQAANGJcBfRduAhwa4QDTFw0DDRoBBHEXfgN2F0gADRgXAgwYHAGGGREEhxpgAucagAF3F+oB/xj2A3cXBATTGkAAIBoNAjoZjwPkGrkCCximAOga3wCvGIcDPBp3AwwYCwSJGsUDFRiZArUZhwP6GRgDDRg1AHcXYgGAGqAAyRpJA1goHQIJK7wCfShn/4spvgAFK7D/NyhbAfAnUv/lKmQDHSrDABArEP+NKBID8Sm7A+4oBgSvKosAEStGAGArc//lKHADbiiWAm4rJAFrK1kCgSkSBP4qaAGnKrwBnimH/sUq+QPHJ1gCaiv6Aq8q+f/MJ8sBLyjCALcqVwIQK/8BaCmYAwopzwCrKB0BYyuGA78pWwDaKBz//SrkAFEqZQOVKu0C0yc3AZ4osf6eKHEA3ifhAjso9P6gKmf/WSsHBCwpSwBvK7cBKiqW/nAr/v9+KiYBbSuVABcpkf7OKfX+RioW/2soyQMNKGMDqirE/oUorAFRKfb+kRtmAgAfRgD4Hm4ClRtEAVsc+gICHG4BVxzJAfUbFQJjHpsCnhuPA3sdXgAIH9QAYx4jAoccuABjHqYBFx8DBBcf7QINHG0ACh9tAdUb1wCzHvwD9husAnAcKwGgHi4BSh4HBKkbCAR1Hq8AlRvPAY8b+wJYHGEChBw2AL4dwwBIHJIDsx4MAz4cCwQCH3wD+h7uAWUeiwP2GzkDAR03ACAeIQETHcEARx4UA24eOQCxI2YCICdGABknawK1I0QBeyT6AiIkbgF3JMkBFiQVAoMmlwK+I48DnCVeACgn1ACDJiECpiS3AIMmpgE3JwMENifqAi0kbQArJ2wB9SPXANMm/AMWJKwCkCQsAcEmLwFqJgcEySMIBJYmrwC1I9ABryP7AngkYQKkJDYA3yXEAGgkkgPSJgoDXiQLBCInewMaJ+oBhSaJAxYkOQMhJTcAQCYhATMlwQBnJhEDjiY5AB8sYwKHL0AAiS9XAiQsQQHmLPUCkixmAeIsxQGCLBMC9i6BAi8skAMDLlkAli/FAPIuAgIOLbYA8i5+AaAvBwSML9sCmixrAIgvUAFjLNUAQS/sA4IsqwICLSoBFy/aAN4uDgQ3LAkE9S5MACYsygEeLPwC4yxdAhAtNgBCLr0A1SyPA0AvSAPLLAkEny94A4gv1QHfLosDhCw4A4otNwClLgwBmy3BAOYu+gI=",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AMB+iEA/AMBjiIA/AMBIiMA/AMBtiMA/AMBSiQA/AMB3iQA/AMBciUA/AMBBiYA/AMBmiYA/AMBLicA/AMBwicA/AMBVigA/AMB6igA/AMBfikA/AMBEioA/AMBpioA/AMBOisA/AMBzisA/AMBYiwA/AMB9iwA/AMBii0A/AMBHi4A/AMBsi4A/AMBRi8A/AMB2i8A/AEBbjAA/O0AAjEA/MkAljEA/JsAKjIA/GoAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/EwCRCKB/EwC2CKB/EwCbCOB/EwCACSB/EwClCSB/EwCKCWB/EwCvCWB/EwCUCaB/EwC5CaB/EwCeCeB/EwCDCiB/EwCoCiB/EwCNCmB/EwCyCmB/EwCXCqB/EwC8CqB/EwChCuB/EwCGCyB/EwCrCyB/EwCQC2B/EwC1C2B/EwCaC6B/EwC/C6B/EwCkC+B/EwCJDCB/DcCuDCB/PUBTDGB/JYB4DGB/CkBdDKB/LoACDOB/FoA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/dED+iEB/dEDjiIB/dEDIiMB/dEDtiMB/dEDSiQB/dED3iQB/dEDciUB/dEDBiYB/dEDmiYB/dEDLicB/dEDwicB/dEDVigB/dED6igB/dEDfikB/dEDEioB/dEDpioB/dEDOisB/dEDzisB/dEDYiwB/dED9iwB/dEDii0B/dEDHi4B/dEDsi4B/dEDRi8B/dED2i8B/coDbjAB/X8DAjEB/fcCljEB/UoCKjIB/ZABvjIB/eEAUjMB/VcAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VQFaAmB/esE/AmB/bYEkAqB/d0EJAuB/UkFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/VoFOB6B/VoFzB6B/VoFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/VoFRCKB/VoF2CKB/VoFbCOB/VoFACSB/VoFlCSB/VoFKCWB/VoFvCWB/VoFUCaB/VoF5CaB/VoFeCeB/VoFDCiB/VoFoCiB/SoFNCmB/cQEyCmB/bgEXCqB/QwF8CqB/VoFhCuB/VoFGCyB/VoFrCyB/VoFQC2B/VoF1C2B/VoFaC6B/VoF/C6B/VoFkC+B/VoFJDCB/SgFuDCB/ZAETDGB/bMD4DGB/bMCdDKB/bIBCDOB/dMA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/pcGiggB/lIEHgkB/pgCsgkB/iACRgoB/hwC2goB/nYCbgsB/twDAgwB/jgGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/qwGWh0B/qwG7h0B/qwGgh4B/qwGFh8B/qwGqh8B/qwGPiAB/qwG0iAB/qwGZiEB/qwG+iEB/qwGjiIB/qwGIiMB/qwGtiMB/qwGSiQB/qwG3iQB/qwGciUB/qwGBiYB/qwGmiYB/qwGLicB/qwGwicB/r8FVigB/lcD6igB/kcCfikB/hgCEioB/jACpioB/usCOisB/uwEzisB/qwGYiwB/qwG9iwB/qwGii0B/qwGHi4B/qwGsi4B/qwGRi8B/qwG2i8B/qAGbjAB/h0GAjEB/i8FljEB/gAEKjIB/rsCvjIB/ooBUjMB/pgAlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/qIGQAiB/rUCuAuB/lICTAyB/oUF4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/pAHpB2B/pAHOB6B/pAHzB6B/pAHYB+B/pAH9B+B/pAHiCCB/pAHHCGB/pAHsCGB/pAHRCKB/pAH2CKB/pAHbCOB/pAHACSB/pAHlCSB/pAHKCWB/pAHvCWB/pAHUCaB/pAH5CaB/pAHeCeB/rEEhCuB/kIDGCyB/jYHrCyB/pAHQC2B/pAH1C2B/pAHaC6B/pAH/C6B/pAHkC+B/pAHJDCB/koHuDCB/nMGTDGB/joF4DGB/tEDdDKB/mYCCDOB/ioBnDOB/k0A3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/+oG9gcB/2UClgwB/2oFKg0B/9AHvg0B/7cHUg4B/40H5g4B/7wHeg8B/9AHDhAB/9AHohAB/84HNhEB/84HyhEB/88HXhIB/9AH8hIB/9AHhhMB/9AHGhQB/7wHrhQB/7UHQhUB/9AH1hUB/84HahYB/84H/hYB/84HkhcB/84HJhgB/84HuhgB/9AHThkB/9AH4hkB/84HdhoB/84HChsB/84HnhsB/9AHMhwB/9AHxhwB/60HWh0B/80H7h0B/9AHgh4B/84HFh8B/84Hqh8B/84HPiAB/84H0iAB/88HZiEB/9AH+iEB/84HjiIB/84HIiMB/84HtiMB/9AHSiQB/9AH3iQB/60HciUB/8sHBiYB/9AHmiYB/84HLicB/4MEzisB/8ICYiwB/38H9iwB/8IHii0B/7IHHi4B/9AHsi4B/84HRi8B/84H2i8B/78HbjAB/ygHAjEB/xIGljEB/68EKjIB/zIDvjIB/80BUjMB/7IAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC//4C/AmC/40C4AyC/00GdA2C//4DCA6C/xEDnA6C/xYDMA+C/x0ExA+C/3sGWBCC/+ED7BCC/64DgBGC/64DFBKC/zUFqBKC/9AHPBOC/4QG0BOC/wIEZBSC/zYD+BSC/78DjBWC/ykEIBaC/64DtBaC/64DSBeC/64D3BeC/64DcBiC/8IDBBmC/wgHmBmC/6gELBqC/64DwBqC/64DVBuC/zAE6BuC/wUFfByC/2IDEB2C/08DpB2C/7wEOB6C/64DzB6C/64DYB+C/8kD9B+C/64DiCCC/64DHCGC/x8FsCGC/9gERCKC/64D2CKC/64DbCOC/xAEACSC/ycFlCSC/24DKCWC/0oDvCWC/5wEUCaC/64D5CaC/64DNCmC/1sCyCmC/34CGCyC/5IDrCyC/zEEQC2C/zcD1C2C/50DaC6C/3UE/C6C/64DkC+C/64DJDCC/3MEuDCC/6oGTDGC/2cF4DGC//EDdDKC/3oCCDOC/zMBnDOC/1AAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCAO0DiggCAMEClgwCAH4DDhACACYDXhICAMwF8hICAIAEuhgCAMQCThkCAOAEnhsCAKcCZiECADYFtiMCAMcCBiYCAFgCwicCAKoCVigCAFgCEioCAFgCbjACAGYEAjECABIGljECAK8EKjICADIDvjICAM0BUjMCALIAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCAH0FFBKCAPkCqBKCADEEBBmCAHgFmBmCAH0CHCGCAOICsCGCAKECJDCCAGACuDCCAFsGTDGCAGcF4DGCAPEDdDKCAHoCCDOCADMBnDOCAFAA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUFXhICAYwFuhgCAcQCThkCAeAEZiECATYFbjACAWYEAjECARIGljECAa8EKjICATIDvjICAc0BUjMCAbIAlP+CAYgAKACCAdQAGAeCAcICrAeCAX8C/AmCAT0EkAqCAVkCCA6CAbkDnA6CAWkDFBKCAfkCqBKCAZEC+BSCAUgEBBmCAXgFmBmCAX0CEB2CAWwDpB2CAb4CHCGCAeICsCGCAaECKCWCATADvCWCAesCNCmCAa0CyCmCAdID1C2CAVQEJDCCAWACuDCCAVsGTDGCAWcF4DGCAfEDdDKCAXoCCDOCATMBnDOCAVAA3v8CAikBcgACAgYBYgcCAmMEsgkCAgQERgoCAn4Fvg0CAogCUg4CAk4H5g4CAmYCXhICAhMFrhQCAsoDQhUCAnMDuhgCAsQCThkCAuAExhwCAlgCWh0CAjcGZiECAjYFciUCAoMGfikCAqwGEioCAvsCii0CAjwDHi4CAgoEbjACAmYEAjECAhIGljECAq8EKjICAjIDvjICAs0BUjMCArIAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDAmUC/AmDAocGkAqDAp0CCA6DAosEnA6DAiQEFBKDAusCqBKDApEC+BSDAmUGBBmDAmwFmBmDAn0CEB2DAvkDpB2DAkoDHCGDAtACsCGDAqECKCWDAqwDvCWDApADNCmDAm0DyCmDAmEF1C2DAiUGaC6DAlgCJDCDAmACuDCDAlsGTDGDAmcF4DGDAvEDdDKDAnoCCDODAjMBnDODAlAA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA1AFsgkDA1gCRgoDA30CUg4DA80CXhIDA1gCrhQDA8oDQhUDA3MDThkDA3ECxhwDA1gCWh0DAzcGZiEDA1gCciUDA4MGfikDA6UCii0DAzwDHi4DAwoEbjADA2YEAjEDAxIGljEDA68EKjIDAzIDvjIDA80BUjMDA7IAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDAxAE+BSDA2UGEB2DA/kDpB2DA0oDKCWDA6wDvCWDA5AD1C2DAyUGaC6DA1gCJDCDA2ACuDCDA1sGTDGDA2cF4DGDA/EDdDKDA3oCCDODAzMBnDODA1AA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBHUF9gcDBCAElgwDBI4CDhADBLQCrhQDBMoDQhUDBHMDChsDBH0CxhwDBFgCWh0DBDcGciUDBIMGwicDBI8Cii0DBDwDHi4DBAoEbjADBGYEAjEDBBIGljEDBK8EKjIDBDIDvjIDBM0BUjMDBLIAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBLkHQAiDBKIF1AiDBMUCkAqDBPkCJAuDBFgCuAuDBFgCTAyDBHAC4AyDBK8DdA2DBHsCMA+DBIYCxA+DBOkDWBCDBGMC7BCDBFgCgBGDBFgCFBKDBIUCPBODBFgC0BODBFgCZBSDBIMC+BSDBFEFjBWDBHECIBaDBFgCtBaDBFgCSBeDBFgC3BeDBFgCcBiDBFsCBBmDBGMCLBqDBFsCwBqDBNwDVBuDBFgC6BuDBFgCfByDBFgCEB2DBMYDpB2DBHUDOB6DBFgCzB6DBFgCYB+DBFsC9B+DBFgCiCCDBFgCHCGDBI0CACSDBFgClCSDBFgCKCWDBJwDvCWDBJ0DUCaDBFgC5CaDBFgCeCeDBFkCDCiDBA0EoCiDBGICXCqDBF8C8CqDBFgChCuDBFgCGCyDBFgCrCyDBFgCQC2DBGYC1C2DBBkFaC6DBJcC/C6DBFgCkC+DBFgCJDCDBM4CuDCDBIAGTDGDBGcF4DGDBPEDdDKDBHoCCDODBDMBnDODBFAA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBdAHiggDBbkHHgkDBWcGsgkDBcgFRgoDBXgG2goDBVkGbgsDBUYGAgwDBUYGlgwDBbYCUg4DBY0CDhADBf0CohADBUYGNhEDBUYGyhEDBXEGXhIDBQEG8hIDBTcF/hYDBY4FkhcDBUYGJhgDBUYGuhgDBSQHThkDBfUF4hkDBeIFdhoDBQ0HChsDBeMGnhsDBaoCWh0DBYICFh8DBREDqh8DBUYGPiADBUYG0iADBWoGZiEDBTYFtiMDBdQCciUDBaICLicDBdwCwicDBVUGVigDBVwCOisDBUkDzisDBdAF2i8DBecEbjADBRcHAjEDBRIGljEDBa8EKjIDBTIDvjIDBc0BUjMDBbIAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBdAHuAuEBdAHTAyEBXoEWBCEBQEF7BCEBdAHgBGEBdAHFBKEBdAHqBKEBU8HPBOEBWcC+BSEBVkCtBaEBYMCSBeEBYIH3BeEBdAHcBiEBdAHBBmEBdAHmBmEBdAHLBqEBdAHwBqEBdAHVBuEBVwEYB+EBR4F9B+EBdAHiCCEBdAHHCGEBaQHsCGEBaECeCeEBcQEDCiEBWcChCuEBdkDGCyEBaECkC+EBVsCJDCEBd4GuDCEBaoGTDGEBWcF4DGEBfEDdDKEBXoCCDOEBTMBnDOEBVAA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBrsHAgwEBrQHlgwEBngDUg4EBjoDDhAEBtEDohAEBrsHNhEEBrsHyhEEBrsHXhIEBrsH8hIEBgUGhhMEBlQCrhQEBlMCQhUEBlICahYEBlwC/hYEBkwGkhcEBrsHJhgEBrsHuhgEBrsHThkEBrsH4hkEBrsHdhoEBrsHChsEBq8HnhsEBmUDWh0EBicDFh8EBukDqh8EBrsHPiAEBrsH0iAEBrsHZiEEBv8F+iEEBocCjiIEBn8CIiMEBn8CtiMEBqEDciUEBlsDLicEBqkDwicEBjIEfikEBtcCzisEBm4GYiwEBmoCHi4EBloCRi8EBlIC2i8EBrsFbjAEBhUHAjEEBgIGljEEBqMEKjIEBioDvjIEBskBUjMEBrAAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBhcHTAyEBhcH4AyEBg4FdA2EBscDCA6EBhQFnA6EBucEMA+EBscDxA+EBjsFWBCEBhcH7BCEBhcHgBGEBhcHFBKEBhcHqBKEBhcHPBOEBmkG0BOEBhkEZBSEBg4E+BSEBkAGjBWEBgEEIBaEBigEtBaEBocGSBeEBhcH3BeEBhcHcBiEBhcHBBmEBhcHmBmEBhcHLBqEBhcHwBqEBhcHVBuEBhcH6BuEBgEFfByEBscDEB2EBiEFpB2EBtoEOB6EBscDzB6EBkkFYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBtEGRCKEBmIG2CKEBmIGbCOEBosGACSEBigFlCSEBscDKCWEBv8EvCWEBv0EUCaEBscD5CaEBiUFeCeEBhcHDCiEBvQEoCiEBnkENCmEBokEyCmEBs0FXCqEBnkE8CqEBnkEhCuEBvYFGCyEBqYGrCyEBkAEQC2EBu4D1C2EBhsGaC6EBiME/C6EBgQEkC+EBkYGJDCEBtUGuDCEBgwGTDGEBucE4DGEBpMDdDKEBj8CCDOEBhcBnDOEBkgA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB/cF+iEEB/cFjiIEB/cFIiMEB/cFtiMEB/cFSiQEB/cF3iQEB/cFciUEB/cFBiYEB/cFmiYEB/cFLicEB/cFwicEB/cFVigEB/cF6igEB/cFfikEB/cFEioEB/cFpioEB/cFOisEB/cFzisEB/cFYiwEB/cF9iwEB/cFii0EB/cFHi4EB/cFsi4EB/cFRi8EB/cF2i8EB+wFbjAEB3cFAjEEB6IEljEEB5MDKjIEB3ECvjIEB2ABUjMEB4gAlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB48ERCKEB48E2CKEB48EbCOEB48EACSEB48ElCSEB48EKCWEB48EvCWEB48EUCaEB48E5CaEB48EeCeEB48EDCiEB48EoCiEB48ENCmEB48EyCmEB48EXCqEB48E8CqEB48EhCuEB48EGCyEB48ErCyEB48EQC2EB48E1C2EB48EaC6EB48E/C6EB48EkC+EB48EJDCEB2QEuDCEB+MDTDGEBycD4DGEB0wCdDKEB3IBCDOEB7MA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECBAD+iEECBADjiIECBADIiMECBADtiMECBADSiQECBAD3iQECBADciUECBADBiYECBADmiYECBADLicECBADwicECBADVigECBAD6igECBADfikECBADEioECBADpioECBADOisECBADzisECBADYiwECBAD9iwECBADii0ECBADHi4ECBADsi4ECBADRi8ECBAD2i8ECAsDbjAECM8CAjEECGECljEECNYBKjIECEEBvjIECLUAUjMECEYAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCK8BRCKFCK8B2CKFCK8BbCOFCK8BACSFCK8BlCSFCK8BKCWFCK8BvCWFCK8BUCaFCK8B5CaFCK8BeCeFCK8BDCiFCK8BoCiFCK8BNCmFCK8ByCmFCK8BXCqFCK8B8CqFCK8BhCuFCK8BGCyFCK8BrCyFCK8BQC2FCK8B1C2FCK8BaC6FCK8B/C6FCK8BkC+FCK8BJDCFCJ8BuDCFCG8BTDGFCCoB4DGFCNkAdDKFCIgACDOFCEIAcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZwA+iEFCZwAjiIFCZwAIiMFCZwAtiMFCZwASiQFCZwA3iQFCZwAciUFCZwABiYFCZwAmiYFCZwALicFCZwAwicFCZwAVigFCZwA6igFCZwAfikFCZwAEioFCZwApioFCZwAOisFCZwAzisFCZwAYiwFCZwA9iwFCZwAii0FCZwAHi4FCZwAsi4FCZwARi8FCZwA2i8FCZsAbjAFCY8AAjEFCXkAljEFCV0AKjIFCUAA"},ai_vis:{1:"nAxoBQANogWcDNwFOAyiBTgMLwWcDPUEAA0vBcIRaAUkEqEFwhHZBWARoQVgETAFwhH3BCQSMAVxF2gF0xehBXEX2QUPF6EFDxcwBXEX9wTTFzAFUhpoBbYaogVSGtwF7hmiBe4ZLwVSGvUEthovBbEB0QGyADgBkQRoAUMBpwEgAngFLgJ2BLoDdQOYBPYACQQVAfUBvAMiBYQAggbaAQkEvAO3BUQATgECA3IEKgCpAQwEJAFKAZgBsAK4BT8C5ANEAoMGlgRcAsADSQRzAF4BZAKdA4gCIgaXAG0DywGaA84DHgbLBOkEOwHlAIwANwPPBGQCFALdBDAAuAW4A2wBWQMGAUgCfQMnBM4DbgQxA3kBggYrBJMDHgL0AXwBDANTBEgFKwDQAJIBBQHrAIYGzwAiBgsB7gDrAbkFxgDHAngBIALPASgBrAIdBogFAwXeACgEYQOIBl0COQQMAmECzgS4BSgElwN8AcwEnwGvBJEAhQZVAYIGvwMTAhkEGgYPAwgCGwVvAi0FVQGZAPUDuwL/ASkCjARPAvcDdQFNBD0BxgFpBNgDGQMcBvEDigGyA8EALgDdA9UBgwbZAhIG5AHqAcQEOgTIAJIBYQF6AhoEdQN4BbYFdQWRAsUBRwOVA7oBBgMwATUA/gGfAsoCcgUcBl8EogTyAdkCrAS3BQQFHQYxBTEEbwJrBLICZQM7AxsGgQOTAnIEsgFHAj4CYgMdBqECugVBAcgCBgVcAnkBJAMrBXYB/QAeBi4AyQIUAtcBYQOtA8gEggZOA4ID4QIoA/IDUQArALYFwQJmA4EELgMVAuoDFAQoBj4CjAMcBbQFvAFEBAgDHwICA7gFlgR0AIQAkwDeAIMGBAWEBnUFdgKHBYYGRQD/AsYBHgOGBUsErwFaAQUCIAZ+AbcFQAPOEhUEuhVNAA0VcAAiE38CBBUXAI0W3QEjFjUDrBQwABwTEQPDFRgCPhbPAE8UeAOUEzAFzRLKApwTlAFvFZUA5RM3A60UmwP1FR4BbxWtA5ETYgJiFLsAphQPBM4S5AHOEi0FbBU6A8oSUwK+FXgCgRM5A50V0gJoEzMBZxYmARYWfgE0FpADLBN7Aw4VKQTIEkIDoBVcAdwV4QO6FKYALhMXAs4VGgOVExIElRN2BLMT0wJxFQcBEBSSAAAUlAO6FbkByRL+AGIVKgBzFhQDExM5AckSdwGUE4QFoBPaAEsU4QMyE+QDyBM7ATETpwHNEoUFMBN5BTITSwTOEnYEBBTsAAgWgQAXFsMClBOmA8wSLwDNEq8DJxZUAsUVyABbFFMAgRaBASwTPwAwE8QAhxOCAHcVEQQJFdIDMhOvBJAT9gHREpQAgxanApUT1QQcFc8AzhLTBDETEgVYE8kCjRY/Ao8TKgAnFuYByRV9AxQVdQN6GDQA3xh2AEQZNAB7GJ0A3hjWAEQZnQB7GAgB3hg9AUMZBAF7GHQB2ximAUMZZAF9GN0B4hgTAj8ZvwF8GEgC2hiBAj8ZaAJ7GLQC3RjrAkEZwQJ7GB8D3RhUA0MZHwN7GIsD2xi9A0EZfgN8GPQD4hgpBEAZ1gN9GF0E3BiXBEAZewR8GMYE3hgDBUEZ0gR9GCsF4Bh0BUEZLQV9GIUFQxmFBd8YIwBJGSkESRkTAlYemAK2GlQBbRz2AtEbfQCTHs4BURqHALIaVwPsHTf/8RkUBHYaMAAfHLYANiA2AbcaIwLsHBgA1B8mArIfxQApIE0DYR/z/8AeRgDvGeQCGR5eA68eCv+wHWgDVR54AfYemgCoG6oEPx2JAzMe3wFLHTkA+iBkA1AeHf/xGSYCphs/AVYaXALxHv4AbhxUAfQevP62HmYBuB/PAREeQwLDGjEAhRwkABIfWQFdIIsBzxyVA50e6wK3HnX/9hszAtceIQJTGpYBzx8IAAkgqwFbGhIEbhxfA9McFARRGt8AkSBcA1EaOQFrHK4E8B2mAkof8f4nH0EAqxtbA0oalQNTIJICDSDpAnUg5QHjHGsAIxxCAKQb7wJvHLkBdRyRAt8d6v6cHrEApxuBAh0ceAK3GroB7hloAXkc9QDmHuD/3xk1AI0fWwBpHxAB8BmCAiYaMgDPHQgD7hmeALoehgKxILwDpxs/BIEfR/81Ha0AgB5PA48dyQPPHRoEphumAacbEgVYHR8EDB84/9sgBgMYINIABRzOAqEbDwL0Hr0BoRrBA/odvgO2GvIAVhr4AbUakwBjHrQDWhuYA20cFQXvGbMDARuhAz8hGwQsHqD+rhvaALUa8wJTGsAC8B+GAg4cDARGILEDfx4TAUEbCwRrHCMCGh3cA3Ic0gMyH5b/Th+wAGggEwTVIBkECxwwA+0ZBAE3HvsCCxzcAY4eov6jH3EBDRycAw0cFwF1HjQCChyDBNkfKgG3GowCeRyIABshwAP0H24AQB4VBC8gJQKqH6T/rhvTA9UaFwSYIEUCuiCmAr4dnv5tHEMEURonAwocewEJHAMF0BzDAHMg+ALuGUoD7xnJAboQrwCcDw8EKRCoAD0PsAMNDisCFxARAXQOAAJ0D5IAkw9fAlgObQI7Dx4EmRCWAwAQ/wOyDpcCEhA5AN0NFgHFDqADzw9zAOYQdwHDD6kBbxAZAgMOKAPGDZEDPg8gApsN0ALpDiQAYQ7iAscOOwILDuEDew0SAbcPmwN+DtkAchCoAXMOSgMFDrUCFRBuAcQQ2QHYDhMEdRDqAKQNvwBCDh4BxBA5AwEQRwMaENwBLQ5FAM8PygAgD3UCbhBsABwPiwBbEDkDsg8GAkUQwAPhEBABvA1tAkcPIgAVDsUA6Q7iAVsPywGODi0AZA6GAMYOmQBzDgAEQg6VA6UPIQAHEEMC4Q15AJgNNQOBEEkBAQ3lARoJUgOdDCgCOQm5AZ8MhwI8DCkAfAkYAqIMuAM9Ce8CsgrNAbAMGgQ0DH0AqAhuAw0L3gH3CGYBcAoRAgMNMQDFCgEBXgrqAIcJ6ADCDNcAOQyCAjgMTwOQDI8AWgmDAkgLsAOjCsgCxQgRA54MTwMlC0UD9whtApwKkgAyCzgCAQ20AvIKAgQCDY8DjgpaARkJGgLRCNQBmwmuAYYMdQGoCEMCvgouA5ELWQOeDOgCDw0JAQENSwIzDNgAoAzKAQML0wI5DK8D9AsVBFsIKQPHDDsB9AkuAFMMEwTtCnEBuglGAaMMMQA2CJ4DCQgQBJUIyAMuCkYBWQlRAe4IvgJMCq0Bbwv3AkALGAS0C7cDLwxHAR8J+ACCCm4CAQ0fA0gJjQBMC5UCOAzrAjgMGAICDZQAbAoxADYMsgF4CS4A8QnpACkKigDdCpcDAAm1A90IFgQCDYEBuAmIANsKVAIHDQYEeAwJAWwIGASXCxUEhQi1AloRNAC/EXsAJBI0AFsRnQC/EdgAJBKdAFsRCAG/ET0BIxIIAVwRdAG/EagBIhJ0AVwR3QG+ERQCIhLdAVsRSAK/EX8CIxJIAlwRtAK/EeoCIhK0AlwRGgO/EVEDIhIbA1wRegO+EbQDIhJ6A1wR0gO+ERYEIRLPA78RJgAiEh8EWxEhBAkXNABuF3sA0xc0AAoXnQBuF9gA0xedAAoXCAFuFz0B0hcIAQsXdAFuF6gB0Rd0AQsX3QFtFxQC0RfdAQoXSAJuF38C0hdIAgsXtAJuF+oC0Re0AgsXGgNuF1ED0RcbAwsXegNtF7QD0Rd6AwsX0gNtFxYE0BfPA24XJgDRFx8EChchBA==",2:"5AywBVQMsAVUDCAF5AwgBQgSrwV7Ea8FexEiBQgSIgW3F68FKhevBSoXIgW3FyIFmhqwBQoasAUKGiAFmhogBbsFNAR8BkAA+wQ4AMwFbgV1BEgB0AVWAS8CkQO7BZYD1gXZAYsDDgTFASwDHAanAh4DXATPAnEFwQEhApECiwHzA08CqgO6AoMGggOLBTwAfAMMAuAArAHAA28EBQLtBHIDLQMeBNEBRAGKAm4GPwK9AfsDIAFDAXEGbQXQBc8A3wGcAhcFrAAhBg4FIAY+A4YBiwOsBL4BbgRBAFsCBwRWAgICcwG4AQUGSQC5BfYCAQKTAWsGuwEmAg0DNQTHADgDwAOGAoAEHgONARUBHwIBBNkDCAPmBIcC/wS5BdEEnwORAZoAtACxA4gD5QQyAY4D5wTnAXIEaQY8AYMG3gJaADwASgTCAmoGwQCnBLkA6AICAtAAQgA+Ab8AigExAYMGJwQhBt0DhQbLBH4EQAKzACYBHAQ9AzkCbgUKBEoBIgZ7BF0DaAVYAQEDxAVXAjkBRgB8EwoFohOPAboUmAPAFQICexOaBKATswJMEywDhxYNAioUlQN+FD8AjRVLADsWBQHlEnoE0xJUAXkTrAMEFvIClhX4ALMVmgI9FYcDSxMhAZEVLgN/FqkCHhayAeUSQQB4EyQC2BJjAv0VkgDYEugBfBN4BZYV9AM1E6sBthVtAeYS9QQIFS4AfRZ3ATQTogJvE6QAKBSpAPwVnwN/FP8DfBMkBFkWOwPnEv0DDBUSBB8WVQLlEnAF0hL2AnoTNgDfEoEDsRSnANATBgHPEzgDMBW5AN0SxgCNGEIA3BiqAIEY4gAlGTIBlhhkASwZrwGVGOcBKhkvApUYbgIrGbEClRjyAisZLwOUGHEDJhmoA5MY8APmGF0Efxh7BO0Y7gSBGP4E7Bh0BSoZOQCBGHUFShlYBUcZuQBHGbIEPhkcBDsgNAPvIIgD3R7AAVkcigRiHLoDPBxHANYeeP/ZHWcDqBs2Ak0e2AFAGvICwiAEA7scLgBfG5gDMB/D/54a5QF9HiL/0x/UAQoaGQLPG48AZR84/6cbpAFlHz4AoR7GAEUatAC8G4sE+Rn5A28cBwXnGVwAyRspA2sctAEcIMUC9xmdAqUcsgDsGVQDrx/C/wkcYQETHCMExR0FBIobEgQpHNMAIh2pALAa4ACXGl8BCByIAokf1AD4H08CIyEIBKgbvgKxGv8C/RkOAfMd4wKtGxAB4B9aADwgcAGWIH4CBBsJBFsagwMHHPMBChz9BA8g5wD8HtX+Zh5dA3oeUQGaGm8CaiD3AWkdngOsHBYEIB5fAmEczwJyHC4B1hqPA4ogDAR9GggEFh+nAEcaMgBrHEAC5BycA9cdqv5YHEMDtR5JAqUbBwXkG6UDrR9UAbMaTAD3HR3/ix7SAgYfNQFsHqX+Ox02ANYeLgBaIKMDQh7wAzgdDgQIGpQBCw7CAnwQlACMEPQBNw4CAdEPjQMfEJIBDxAqAqMPywGGD00C7A2uA4MPKgCcDQEBPBAbAakOqQDMEIUBChD2A7QQRANYDkoAiw4MAuUNjwCLDxYEgw6ZAs0QAQEIDj0C+w4aBG8QrQMMEEcAGA/qAaoNNwP/DmcC6A4qANkPtQBwDn4DVQ+xA2cO/QMqEDgDog2nAtgOqwNDDiADQQ+PAFIMqALpDAIEXAqgAScIEgRiCCUD6QquAVAMUgDDCjQBrwkaAR0LIQL1CJMCjwqgAmQLKAM2CKADjQmPAY4IoAKcCJ8Dkwq5ANEKEQPrCoQC+giiAXUJQgBRDCEC9QmtAIUKGwK8Cw8EVgwPBFAMkAHOCBsCFwsQBDYJ/gLmDEIAZgkAAlkJdALxCTcA5QzLAMkIDQQLCY0DUgyfA00LsgPoDH4D5gzkAaoLkQPnDHACbQpEAOgM+QIiCSkBTwz1AMwIGgNSCbMAOQojAVALsAJSDCgD4gqMA+UMVwFsEUIAuxGoAGER4gAEEi8BdRFkAQoSqwF0EecBCRIqAnQRbgIJEqoCdBHyAgkSIwN0EXUDDBKTA1gR/wO6Ef8DCRI4ACYSuAAiEgoEGxdCAGoXqAAQF+IAsxcvASQXZAG5F6sBIxfnAbgXKgIjF24CuBeqAiMX8gK4FyMDIxd1A7sXkwMHF/8DaRf/A7gXOADVF7gA0RcKBA==",sea:"cgAA/G8ABgEA/LkAmgEA/PIALgIA/AMBwgIA/AMBVgMA/AMB6gMA/AMBfgQA/AMBEgUA/AMBpgUA/AMBOgYA/AMBzgYA/AMBYgcA/AMB9gcA/AMBiggA/AMBHgkA/AMBsgkA/AMBRgoA/AMB2goA/AMBbgsA/AMBAgwA/AMBlgwA/AMBKg0A/AMBvg0A/AMBUg4A/AMB5g4A/AMBeg8A/AMBDhAA/AMBohAA/AMBNhEA/AMByhEA/AMBXhIA/AMB8hIA/AMBhhMA/AMBGhQA/AMBrhQA/AMBQhUA/AMB1hUA/AMBahYA/AMB/hYA/AMBkhcA/AMBJhgA/AMBuhgA/AMBThkA/AMB4hkA/AMBdhoA/AMBChsA/AMBnhsA/AMBMhwA/AMBxhwA/AMBWh0A/AMB7h0A/AMBgh4A/AMBFh8A/AMBqh8A/AMBPiAA/AMB0iAA/AMBZiEA/AAB+iEA/OwAjiIA/McAIiMA/JgAtiMA/GcAKACB/KoAvACB/FIBUAGB/OwB5AGB/EYCeAKB/EwCDAOB/EwCoAOB/EwCNASB/EwCyASB/EwCXAWB/EwC8AWB/EwChAaB/EwCGAeB/EwCrAeB/EwCQAiB/EwC1AiB/EwCaAmB/EwC/AmB/EwCkAqB/EwCJAuB/EwCuAuB/EwCTAyB/EwC4AyB/EwCdA2B/EwCCA6B/EwCnA6B/EwCMA+B/EwCxA+B/EwCWBCB/EwC7BCB/EwCgBGB/EwCFBKB/EwCqBKB/EwCPBOB/EwC0BOB/EwCZBSB/EwC+BSB/EwCjBWB/EwCIBaB/EwCtBaB/EwCSBeB/EwC3BeB/EwCcBiB/EwCBBmB/EwCmBmB/EwCLBqB/EwCwBqB/EwCVBuB/EwC6BuB/EwCfByB/EwCEB2B/EwCpB2B/EwCOB6B/EwCzB6B/EwCYB+B/EwC9B+B/EwCiCCB/EwCHCGB/EwCsCGB/DQCRCKB/PEB2CKB/JABbCOB/CIBACSB/LQAlCSB/FYA3v8B/aEAcgAB/aMBBgEB/boCmgEB/ZADLgIB/dEDwgIB/dEDVgMB/dED6gMB/dEDfgQB/dEDEgUB/dEDpgUB/dEDOgYB/dEDzgYB/dEDYgcB/dED9gcB/dEDiggB/dEDHgkB/dEDsgkB/dEDRgoB/dED2goB/dEDbgsB/dEDAgwB/dEDlgwB/dEDKg0B/dEDvg0B/dEDUg4B/dED5g4B/dEDeg8B/dEDDhAB/dEDohAB/dEDNhEB/dEDyhEB/dEDXhIB/dED8hIB/dEDhhMB/dEDGhQB/dEDrhQB/dEDQhUB/dED1hUB/dEDahYB/dED/hYB/dEDkhcB/dEDJhgB/dEDuhgB/dEDThkB/dED4hkB/dEDdhoB/dEDChsB/dEDnhsB/dEDMhwB/dEDxhwB/dEDWh0B/dED7h0B/dEDgh4B/dEDFh8B/dEDqh8B/dEDPiAB/dED0iAB/dEDZiEB/cgD+iEB/XkDjiIB/e4CIiMB/T8CtiMB/YUBSiQB/dgA3iQB/VEAlP+B/V8AKACB/YwBvACB/RMDUAGB/XsE5AGB/UsFeAKB/VoFDAOB/VoFoAOB/VoFNASB/VoFyASB/VoFXAWB/VoF8AWB/VoFhAaB/VoFGAeB/VoFrAeB/VoFQAiB/VoF1AiB/VoFaAmB/VoF/AmB/VoFkAqB/VoFJAuB/VoFuAuB/VoFTAyB/VoF4AyB/VoFdA2B/VoFCA6B/VoFnA6B/VoFMA+B/VoFxA+B/VoFWBCB/VoF7BCB/VoFgBGB/VoFFBKB/VoFqBKB/VoFPBOB/VoF0BOB/VoFZBSB/VoF+BSB/VoFjBWB/VoFIBaB/VoFtBaB/VoFSBeB/VoF3BeB/VoFcBiB/VoFBBmB/VoFmBmB/VoFLBqB/VoFwBqB/VoFVBuB/VoF6BuB/VoFfByB/VoFEB2B/VoFpB2B/UcFOB6B/SEFzB6B/UUFYB+B/VoF9B+B/VoFiCCB/VoFHCGB/VoFsCGB/SIFRCKB/YUE2CKB/aUDbCOB/aQCACSB/aQBlCSB/cgA3v8B/hoBcgAB/t0CBgEB/sUEmgEB/joGLgIB/qwGwgIB/qwGVgMB/qwG6gMB/qwGfgQB/qwGEgUB/qwGpgUB/qwGOgYB/qwGzgYB/qwGYgcB/qwG9gcB/qwGiggB/qwGHgkB/qwGsgkB/qwGRgoB/qwG2goB/qwGbgsB/qwGAgwB/qwGlgwB/qwGKg0B/qwGvg0B/qwGUg4B/qwG5g4B/qwGeg8B/qwGDhAB/qwGohAB/qwGNhEB/qwGyhEB/qwGXhIB/qwG8hIB/qwGhhMB/qwGGhQB/qwGrhQB/qwGQhUB/qwG1hUB/qwGahYB/qwG/hYB/qwGkhcB/qwGJhgB/qwGuhgB/qwGThkB/qwG4hkB/qwGdhoB/qwGChsB/qwGnhsB/qwGMhwB/qwGxhwB/mAGWh0B/oID7h0B/pACgh4B/o0CFh8B/nkDqh8B/sQFPiAB/qwG0iAB/qwGZiEB/pwG+iEB/hIGjiIB/h8FIiMB/u4DtiMB/qkCSiQB/noB3iQB/o0AlP+B/oYAKACB/i8CvACB/lkEUAGB/lYG5AGB/nwHeAKB/pAHDAOB/pAHoAOB/pAHNASB/pAHyASB/pAHXAWB/pAH8AWB/pAHhAaB/pAHGAeB/pAHrAeB/pAHQAiB/pAH1AiB/pAHaAmB/pAH/AmB/pAHkAqB/pAHJAuB/pAHuAuB/pAHTAyB/pAH4AyB/pAHdA2B/pAHCA6B/pAHnA6B/pAHMA+B/pAHxA+B/pAHWBCB/pAH7BCB/pAHgBGB/pAHFBKB/pAHqBKB/pAHPBOB/pAH0BOB/pAHZBSB/pAH+BSB/pAHjBWB/pAHIBaB/pAHtBaB/pAHSBeB/pAH3BeB/pAHcBiB/pAHBBmB/pAHmBmB/pAHLBqB/pAHwBqB/pAHVBuB/pAH6BuB/pAHfByB/pAHEB2B/hcD9B+B/sYEiCCB/pAHHCGB/pAHsCGB/kEHRCKB/mMG2CKB/icFbCOB/rsDACSB/lIClCSB/hoBKCWB/kQA3v8B/0oBcgAB/1kDBgEB/5QFmgEB/0oHLgIB/9AHwgIB/9AHVgMB/9AH6gMB/9AHfgQB/84HEgUB/84HpgUB/84HOgYB/84HzgYB/88HYgcB/9AH9gcB/9AHiggB/9AHHgkB/9AHsgkB/84HRgoB/84H2goB/9AHbgsB/9AHAgwB/84HlgwB/84HKg0B/84Hvg0B/9AHUg4B/88H5g4B/5kHeg8B/5gHDhAB/88HohAB/9AHNhEB/84HyhEB/84HXhIB/84H8hIB/84HhhMB/84HGhQB/9AHrhQB/7EHQhUB/6YH1hUB/9AHahYB/9AH/hYB/84HkhcB/84HJhgB/88HuhgB/84HThkB/84H4hkB/84HdhoB/84HChsB/88HnhsB/9AHMhwB/8sHxhwB/w4HWh0B/2ACPiAB/5QE0iAB/9AHZiEB/70H+iEB/xsHjiIB//8FIiMB/5kEtiMB/x0DSiQB/7sB3iQB/6UAlP+C/2UAKACC/xABvACC/x0CUAGC/xUD5AGC/x8GeAKC/9AHDAOC/9AHoAOC/6oGNASC/7EDyASC/64DXAWC/64D8AWC/64DhAaC/64DGAeC//4ErAeC/9AHQAiC/9AH1AiC/2gFaAmC/64D/AmC/64DkAqC/64DJAuC/yEGuAuC/4IETAyC/64D4AyC/64DdA2C/08ECA6C/78EnA6C/1IDMA+C//wCxA+C/1YDWBCC/84E7BCC/zoEgBGC/64DFBKC/64DqBKC/64DPBOC/64D0BOC/7QDZBSC/+0D+BSC/xgDjBWC/5gDIBaC/8QFtBaC/+ADSBeC/64D3BeC/64DcBiC/64DBBmC/64DmBmC/9YDLBqC/64DwBqC/64DVBuC/0oF6BuC/54EfByC/0QDEB2C/0EDiCCC/3wFHCGC/9AHsCGC/34HRCKC/5kG2CKC/1IFbCOC/9sDACSC/2UClCSC/yMBKCWC/0cAmgECADACLgICALYGwgICANAHVgMCADQH6gMCAG4CYgcCAHUF9gcCANAHiggCAKgFbgsCAJgEvg0CAF8CohACAGECahYCACIDnhsCAG8C7h0CAAgD0iACAI4GZiECAL0H+iECABsHjiICAP8FIiMCAJkEtiMCAB0DSiQCALsB3iQCAKUAlP+CAFcA5AGCAKcCeAKCALQGDAOCALQGoAOCABcDGAeCAMICrAeCALkHQAiCALcG1AiCAFgCJAuCAI8CuAuCAGgCVBuCAFgCOB6CAFgCiCCCAIwCHCGCAGMHsCGCAH4HRCKCAJkG2CKCAFIFbCOCANsDACSCAGUClCSCACMBKCWCAEcA3v8CAaAALgICAWUCwgICAWUCVgMCAWUCYgcCAXUF9gcCAX8HiggCAaICbgsCAUQD7h0CAaoC0iACAT8DZiECAbkH+iECARsHjiICAf8FIiMCAZkEtiMCAR0DSiQCAbsB3iQCAaUAlP+CAYgAKACCAdQAGAeCAcICrAeCAbkHQAiCAWcDuAuCAWgCdA2CAVkCCA6CAVgCnA6CAVkCZBSCAacD+BSCAT8DEB2CASQDpB2CAXIDHCGCAT4EsCGCAX4HRCKCAZkG2CKCAVIFbCOCAdsDACSCAWUClCSCASMBKCWCAUcA3v8CAikBcgACAgYBYgcCAnUF9gcCAnUEGhQCApACrhQCAj0HQhUCAmECWh0CAoEEZiECAlUF+iECAhsHjiICAv8FIiMCApkEtiMCAh0DSiQCArsB3iQCAqUAlP+DAooAKACDAr8BeAKDAl0CDAODAl0CGAeDAsICrAeDApsF/AmDApsC7BCDAlgCZBSDAqAE+BSDAgkEEB2DAiQDYB+DApsCsCGDAjUGRCKDApkG2CKDAlIFbCODAtsDACSDAmUClCSDAiMBKCWDAkcA3v8DA0oBcgADAxgCwgIDAwMDEgUDA0ADYgcDA3UF9gcDA1gCsgkDA2AC5g4DA2wCeg8DA88CrhQDA68CWh0DA1gCFh8DA2kCZiEDA3wC+iEDA6sGjiIDA/8FIiMDA5kEtiMDAx0DSiQDA7sB3iQDA6UAlP+DA4oAKACDA0ICvACDAygCyASDAzYDGAeDA8ICrAeDA5wC/AmDAwcFYB+DAwEFsCGDAwsDRCKDA5MG2CKDA1IFbCODA9sDACSDA2UClCSDAyMBKCWDA0cA3v8DBEoBcgADBEoDBgEDBAkCfgQDBIYCEgUDBEADYgcDBFwDsgkDBF8ERgoDBJwDahYDBGICFh8DBG4Eqh8DBJID+iEDBMcDjiIDBP8FIiMDBJkEtiMDBB0DSiQDBLsB3iQDBKUAlP+DBIoAKACDBEICvACDBAcEUAGDBP0ByASDBCoGGAeDBMICrAeDBFwCQAiDBFgC1AiDBFgCaAmDBEcD/AmDBIIHkAqDBM0CJAuDBFgCuAuDBFgCTAyDBFgC4AyDBFgCdA2DBKkCCA6DBO8CnA6DBFgCxA+DBFgCWBCDBPgC7BCDBJQCgBGDBFgCFBKDBFgCZBSDBG0CjBWDBFkCIBaDBKsDtBaDBGECSBeDBFgC3BeDBFgCLBqDBFgCwBqDBFgCEB2DBFgCpB2DBFgCOB6DBFgCzB6DBEsDYB+DBHkH9B+DBMQCiCCDBFgCHCGDBFgCsCGDBGECRCKDBNwF2CKDBFIFbCODBNsDACSDBGUClCSDBCMBKCWDBEcA3v8DBUoBcgADBVoDBgEDBUoEfgQDBVwFEgUDBUADYgcDBXUF9gcDBUYGiggDBUYGHgkDBVMGsgkDBc8HRgoDBbMH2goDBUcGbgsDBcgEvg0DBWQEUg4DBbMG5g4DBdoFeg8DBdgFDhADBbIGohADBTMEGhQDBXoCrhQDBQAGQhUDBdsF1hUDBf8GahYDBVYDWh0DBQcG7h0DBUYGgh4DBVQGFh8DBc8Hqh8DBa8HPiADBUYG0iADBUYGZiEDBTcG+iEDBckGjiIDBf8FIiMDBZkEtiMDBR0DSiQDBbsB3iQDBaUAlP+EBYoAKACEBUICvACEBX0EUAGEBQ0ENASEBTMEyASEBSoGGAeEBcICrAeEBbkHQAiEBdAH1AiEBdAHaAmEBdAH/AmEBdAHkAqEBdAHJAuEBQIHuAuEBVgCCA6EBa8GnA6EBdAHMA+EBdAHxA+EBdAHWBCEBYIGZBSEBdUE+BSEBdAHjBWEBdAHIBaEBYYFVBuEBVoC6BuEBVgCfByEBVgCEB2EBaoDpB2EBdAHOB6EBdAHzB6EBdAHYB+EBdAH9B+EBdAHiCCEBdAHHCGEBdAHsCGEBX4HRCKEBZkG2CKEBVIFbCOEBdsDACSEBWUClCSEBSMBKCWEBUcA3v8EBkcBcgAEBlIDBgEEBocFmgEEBrkDLgIEBn8CwgIEBn8CVgMEBn8C6gMEBoQDfgQEBrUHEgUEBj8EpgUEBn8COgYEBn8CzgYEBo0CYgcEBjMG9gcEBrsHiggEBrsHHgkEBrsHsgkEBrsHRgoEBrsH2goEBrsHbgsEBqYFAgwEBlICvg0EBkoFUg4EBrsH5g4EBrsHeg8EBrsHDhAEBrsHohAEBhsFXhIEBlIC8hIEBn8ChhMEBn8CGhQEBlcDrhQEBqYHQhUEBrsH1hUEBrsHahYEBjkEJhgEBnMCuhgEBn8CThkEBn8CChsEBnMCnhsEBh4GMhwEBh4GxhwEBkEGWh0EBrsH7h0EBrsHgh4EBrsHFh8EBrsHqh8EBrsHPiAEBrsH0iAEBrsHZiEEBqgH+iEEBgkHjiIEBu8FIiMEBo0EtiMEBhUDSiQEBrYB3iQEBqQAlP+EBn0AKACEBgwCvACEBhMEUAGEBvAF5AGEBmIGeAKEBmIGDAOEBmIGoAOEBmYGNASEBhcHyASEBhcHXAWEBnwG8AWEBmIGhAaEBmIGGAeEBtwGrAeEBhcHQAiEBhcH1AiEBhcHaAmEBhcH/AmEBhcHkAqEBhcHJAuEBhcHuAuEBiwGTAyEBswD4AyEBrcDdA2EBv4FCA6EBhcHnA6EBhcHMA+EBhcHxA+EBhcHWBCEBhcH7BCEBuUFgBGEBqwDFBKEBtQDqBKEBkMGPBOEBmIG0BOEBmMGZBSEBhcH+BSEBhcHjBWEBhcHIBaEBhcHtBaEBmcFSBeEBokD3BeEBiEEcBiEBmIGBBmEBmIGmBmEBmEFLBqEBogDwBqEBiQEVBuEBrEG6BuEBhcHfByEBhcHEB2EBhcHpB2EBhcHOB6EBhcHzB6EBhcHYB+EBhcH9B+EBhcHiCCEBhcHHCGEBhcHsCGEBs0GRCKEBv0F2CKEBtQEbCOEBoADACSEBi0ClCSEBggBKCWEBkAA3v8EB/wAcgAEB48CBgEEB0MEmgEEB5EFLgIEB/cFwgIEB/cFVgMEB/cF6gMEB/cFfgQEB/cFEgUEB/cFpgUEB/cFOgYEB/cFzgYEB/cFYgcEB/cF9gcEB/cFiggEB/cFHgkEB/cFsgkEB/cFRgoEB/cF2goEB/cFbgsEB/cFAgwEB/cFlgwEB/cFKg0EB/cFvg0EB/cFUg4EB/cF5g4EB/cFeg8EB/cFDhAEB/cFohAEB/cFNhEEB/cFyhEEB/cFXhIEB/cF8hIEB/cFhhMEB/cFGhQEB/cFrhQEB/cFQhUEB/cF1hUEB/cFahYEB/cF/hYEB/cFkhcEB/cFJhgEB/cFuhgEB/cFThkEB/cF4hkEB/cFdhoEB/cFChsEB/cFnhsEB/cFMhwEB/cFxhwEB/cFWh0EB/cF7h0EB/cFgh4EB/cFFh8EB/cFqh8EB/cFPiAEB/cF0iAEB/cFZiEEB+gF+iEEB20FjiIEB5QEIiMEB4MDtiMEB2ACSiQEB1IB3iQEB34AlP+EB1EAKACEB1EBvACEB58CUAGEB9ED5AGEB4IEeAKEB48EDAOEB48EoAOEB48ENASEB48EyASEB48EXAWEB48E8AWEB48EhAaEB48EGAeEB48ErAeEB48EQAiEB48E1AiEB48EaAmEB48E/AmEB48EkAqEB48EJAuEB48EuAuEB48ETAyEB48E4AyEB48EdA2EB48ECA6EB48EnA6EB48EMA+EB48ExA+EB48EWBCEB48E7BCEB48EgBGEB48EFBKEB48EqBKEB48EPBOEB48E0BOEB48EZBSEB48E+BSEB48EjBWEB48EIBaEB48EtBaEB48ESBeEB48E3BeEB48EcBiEB48EBBmEB48EmBmEB48ELBqEB48EwBqEB48EVBuEB48E6BuEB48EfByEB48EEB2EB48EpB2EB48EOB6EB48EzB6EB48EYB+EB48E9B+EB48EiCCEB48EHCGEB48EsCGEB18ERCKEB9kD2CKEBxsDbCOEB0ACACSEB2YBlCSEB6oA3v8ECIIAcgAECFEBBgEECDECmgEECNwCLgIECBADwgIECBADVgMECBAD6gMECBADfgQECBADEgUECBADpgUECBADOgYECBADzgYECBADYgcECBAD9gcECBADiggECBADHgkECBADsgkECBADRgoECBAD2goECBADbgsECBADAgwECBADlgwECBADKg0ECBADvg0ECBADUg4ECBAD5g4ECBADeg8ECBADDhAECBADohAECBADNhEECBADyhEECBADXhIECBAD8hIECBADhhMECBADGhQECBADrhQECBADQhUECBAD1hUECBADahYECBAD/hYECBADkhcECBADJhgECBADuhgECBADThkECBAD4hkECBADdhoECBADChsECBADnhsECBADMhwECBADxhwECBADWh0ECBAD7h0ECBADgh4ECBADFh8ECBADqh8ECBADPiAECBAD0iAECBADZiEECAkD+iEECMoCjiIECFoCIiMECM4BtiMECDkBSiQECK4A3iQECEEAKACFCHwAvACFCPgAUAGFCGkB5AGFCKoBeAKFCK8BDAOFCK8BoAOFCK8BNASFCK8ByASFCK8BXAWFCK8B8AWFCK8BhAaFCK8BGAeFCK8BrAeFCK8BQAiFCK8B1AiFCK8BaAmFCK8B/AmFCK8BkAqFCK8BJAuFCK8BuAuFCK8BTAyFCK8B4AyFCK8BdA2FCK8BCA6FCK8BnA6FCK8BMA+FCK8BxA+FCK8BWBCFCK8B7BCFCK8BgBGFCK8BFBKFCK8BqBKFCK8BPBOFCK8B0BOFCK8BZBSFCK8B+BSFCK8BjBWFCK8BIBaFCK8BtBaFCK8BSBeFCK8B3BeFCK8BcBiFCK8BBBmFCK8BmBmFCK8BLBqFCK8BwBqFCK8BVBuFCK8B6BuFCK8BfByFCK8BEB2FCK8BpB2FCK8BOB6FCK8BzB6FCK8BYB+FCK8B9B+FCK8BiCCFCK8BHCGFCK8BsCGFCJ0BRCKFCGwB2CKFCCUBbCOFCNUAACSFCIQAlCSFCD8AcgAFCUMABgEFCW8AmgEFCZIALgIFCZwAwgIFCZwAVgMFCZwA6gMFCZwAfgQFCZwAEgUFCZwApgUFCZwAOgYFCZwAzgYFCZwAYgcFCZwA9gcFCZwAiggFCZwAHgkFCZwAsgkFCZwARgoFCZwA2goFCZwAbgsFCZwAAgwFCZwAlgwFCZwAKg0FCZwAvg0FCZwAUg4FCZwA5g4FCZwAeg8FCZwADhAFCZwAohAFCZwANhEFCZwAyhEFCZwAXhIFCZwA8hIFCZwAhhMFCZwAGhQFCZwArhQFCZwAQhUFCZwA1hUFCZwAahYFCZwA/hYFCZwAkhcFCZwAJhgFCZwAuhgFCZwAThkFCZwA4hkFCZwAdhoFCZwAChsFCZwAnhsFCZwAMhwFCZwAxhwFCZwAWh0FCZwA7h0FCZwAgh4FCZwAFh8FCZwAqh8FCZwAPiAFCZwA0iAFCZwAZiEFCZoA+iEFCY4AjiIFCXgAIiMFCVwAtiMFCT4A"}},Tu={1:2.42,2:3.12};var fr=8,al=.95,cl=.1,ol=.1,pv=`attribute vec4 aD; varying vec2 vU; varying vec4 vC; varying float vR;
uniform float uT,uAge,uDot,uPx,uScan,uAmp,uBlack; uniform vec4 uRing[${fr}]; uniform vec3 uPtr; uniform vec2 uX;
const vec3 DEEP=vec3(.030,.115,.76), BLUE=vec3(.043,.231,1.), SKY=vec3(.14,.58,1.), CYAN=vec3(.16,.82,1.);
float h1(float n){ return fract(sin(n*127.1+3.7)*43758.5453); }
void main(){
  bool sea=aD.z>0.; vec2 o=aD.xy, mv; float id=aD.w, age=uAge-(o.x-uX.x)*uX.y-id*${cl.toFixed(2)};      // seconds since the front passed
  // one long swell, a shorter one across it, a slow one from the side
  float a1=o.x*.0205+o.y*.012-uT*2.15, a2=o.x*.046-o.y*.030-uT*2.9+1.3, a3=o.x*.010+o.y*.050+uT*1.4, h=.58*sin(a1)+.28*sin(a2)+.14*sin(a3);
  mv=vec2(.58*cos(a1)*4.2+.28*cos(a2)*2.,h*uAmp); float glow=0.;
  for(int i=0;i<${fr};i++){ vec4 c=uRing[i]; if(c.w<=.004) continue; vec2 d=o-c.xy; float l=length(d), e=(l-c.z)/(11.+c.z*.05), g=exp(-e*e)*c.w; glow+=g; mv+=d/max(l,1.)*g*4.5; mv.y+=g*5.5; }
  float s=(o.x+o.y*.25-uScan)/15., k=exp(-s*s)*(s>0.?1.:.0)+exp(-s*s*.22)*(s>0.?0.:1.); glow+=k*.95; mv.y+=k*6.;      // the signal: sharp in front, with a tail
  vec2 d=o+mv-uPtr.xy; float l=length(d), g=uPtr.z*exp(-l*l/760.); mv+=d/max(l,.01)*g*14.*smoothstep(0.,7.,l); glow+=g*.75;
  float q=.5+.5*h, tw=pow(max(0.,sin(uT*(1.1+id)+id*44.)),70.), r, a=1.; vec3 c=mix(DEEP,BLUE,smoothstep(.05,.5,q)); c=mix(c,SKY,smoothstep(.62,1.,q)); glow=min(glow,1.25);
  if(sea){ a=aD.z*max(1.-uBlack,smoothstep(.25,1.3,age))*clamp(.40+.52*h+.75*glow,.16,1.); r=(.80+.62*max(h,0.)+.9*glow)*mix(.75,1.,aD.z); c=mix(c,SKY,.35); }
  else {
    float in_=max(1.-uBlack,smoothstep(.22,1.1,age)), up=clamp(age/(.50+.34*h1(id)),0.,1.); mv*=in_;
    mv+=vec2((h1(id+2.)-.5)*22.,14.+34.*h1(id+5.))*4.*up*(1.-up)*(.35+.65*h1(id+7.));      // the leap out of the black letter
    r=uDot*(.795+.205*h)*(1.+.18*min(glow,1.)+.30*tw); glow+=tw+1.1*exp(-pow((up-.72)/.24,2.))*step(up,.999);
    if(uBlack>.5){ r=mix(uDot*1.42,r,smoothstep(0.,.30,age)); c=mix(vec3(${qn.toFixed(4)}),c,smoothstep(.03,.26,age)); glow*=smoothstep(.05,.3,age); if(age<0.) r=0.; }      // (uBlack: it comes out of the black word)
  }
  c=mix(c,CYAN,clamp(glow,0.,1.)*.86);
  float m=uPx*.62, R=max(r,m); a*=(r/R)*(r/R); vR=R; vC=vec4(c,a); vU=position.xy*(R+uPx);      // finer than a pixel: fainter, not smaller
  gl_Position=r<=0.||a<=.004?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(o+mv+vU,0.,1.);
}`,mv=`varying vec2 vU; varying vec4 vC; varying float vR; uniform float uPx,uOp;
void main(){ float l=length(vU), a=smoothstep(uPx*.6,-uPx*.6,l-vR)*vC.a, b=smoothstep(1.9,3.4,vR/uPx); vec2 n=vU/vR; vec3 c=vC.rgb;
  c+=b*((1.-c)*.55*smoothstep(.60,.05,length(n-vec2(-.30,.36)))-c*.20*smoothstep(.55,1.35,length(n-vec2(-.30,.36))));      // a small ball, where there are pixels enough to show one
  gl_FragColor=vec4(clamp(c,0.,1.)*a,a)*uOp; }`,gv=pi+Zt+`varying vec2 vQ; uniform float uPx,uOp,uAge; uniform vec2 uX;
void main(){ float age=uAge-(vQ.x-uX.x)*uX.y-h21(floor(vQ/3.1))*${cl.toFixed(2)}, a=smoothstep(-uPx*.55,uPx*.55,sdAt(vQ))*smoothstep(.07,.03,age); gl_FragColor=vec4(vec3(${qn.toFixed(4)}),1.)*a*uOp; }`,vv="varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Du=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return new Int16Array(t.buffer)};function xv(i,e,t,n,s){let r=e.head.ink,a=Bu[n],o=Du(a[s]),c=Du(a.sea),h=o.length/2,d=c.length/3,u=h+d,l=w=>({value:w}),m=new Float32Array(u*4),x=11,b=(w=1,G)=>{x=x*16807%2147483647;let W=x/2147483647;return G===void 0?W*w:w+(G-w)*W};for(let w=0;w<d;w++)m[w*4]=c[w*3]/20,m[w*4+1]=c[w*3+1]/20,m[w*4+2]=c[w*3+2]/2e3,m[w*4+3]=b();for(let w=0;w<h;w++){let G=(d+w)*4;m[G]=o[w*2]/20,m[G+1]=o[w*2+1]/20,m[G+2]=0,m[G+3]=b()}let g=new mn;g.setAttribute("position",new Et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("aD",new Gt(m,4)),g.instanceCount=u;let f={uPx:l(1),uOp:l(1),uAge:l(0),uX:l(new nt(r[0],al/(r[2]-r[0])))},A={...f,uT:l(0),uDot:l(Tu[s]),uScan:l(-1e4),uAmp:l(7.6),uBlack:l(1),uRing:l(Array.from({length:fr},()=>new rt(0,0,0,0))),uPtr:l({x:0,y:0,z:0})},B=e.sdf?Ft(_n(r[0]-4,r[1]-3,r[2]+4,r[3]+3),ti({...f,tSdf:l(e.sdf),uSdf:l(Qi(e))},gv,vv)):null,S=Ft(g,ti(A,mv,pv));S.renderOrder=1;let T=ol+al+cl+1,M=[r[0]-34,-78,r[2]+70,138],p=()=>({t:0,rings:[],next:.5,scan:-1,last:0,px:0,py:0,on:0,rx:-1e3,ry:0,wait:0,once:!1,turn:0}),y=p(),R=(w,G,W)=>{y.rings.length>=fr&&y.rings.shift(),y.rings.push({x:w,y:G,r:0,w:W})};return{build:T,cool:1,lead:.3,mode:"deflate",tail:0,pivot:B?[B,S]:[S],flat:[],reset(){x=97,y=p(),A.uBlack.value=1,A.uScan.value=-1e4,A.uRing.value.forEach(w=>w.set(0,0,0,0)),A.uPtr.value.z=0},busy(){return!i.calm},settle(){A.uBlack.value=0,y.t0=-9,y.t=2.2,y.next=3.2},hello(){y.t0=y.at,y.next=2.4},reach(){return M},dirty(){return y.once?[]:null},update(w,G){let W=!!w.still,O=w.t,I=w.ptr;if(f.uPx.value=1/Math.max(.05,i.pr*w.s),f.uOp.value=w.exiting?1-w.ink:1,W){y.once=y.drawn,y.drawn=!0,f.uAge.value=1e3,A.uT.value=2.2,B&&(B.visible=!1);return}y.at=O,f.uAge.value=O-(y.t0===void 0?ol:y.t0),B&&(B.visible=O<ol+al+.3),y.t+=G,A.uT.value=y.t;let q=I.on&&!w.exiting,$=1-Math.exp(-G*16);if(q&&y.on<.02&&(y.px=I.x,y.py=I.y),y.px+=(I.x-y.px)*$*(q?1:0),y.py+=(I.y-y.py)*$*(q?1:0),y.on+=((q?1:0)-y.on)*(1-Math.exp(-G*(q?9:4.5))),Object.assign(A.uPtr.value,{x:y.px,y:y.py,z:y.on<.004?0:y.on}),y.wait-=G,q&&y.wait<=0&&Math.hypot(I.x-y.rx,I.y-y.ry)>34&&(R(I.x,I.y,y.rx<-900?1:.72),y.rx=I.x,y.ry=I.y,y.wait=.16),q||(y.rx=-1e3),O>T&&(y.next-=G)<0){if(y.next=b(2.4,4.2),y.turn++%3===0)y.scan=0;else if(!q){let K=Math.floor(b(h));R(o[K*2]/20,o[K*2+1]/20,1)}}y.scan>=0&&(y.scan+=G/1.25,A.uScan.value=vo(r[0]-60,r[2]+110,y.scan),y.scan>=1&&(y.scan=-1,A.uScan.value=-1e4)),y.rings=y.rings.filter(K=>(K.r+=215*G,K.w*Math.exp(-K.r/150)>.02));for(let K=0;K<fr;K++){let ie=y.rings[K];ie?A.uRing.value[K].set(ie.x,ie.y,ie.r,ie.w*Math.exp(-ie.r/150)*Dt(ie.r/14)):A.uRing.value[K].w=0}},dispose(){g.dispose()}}}var Ru=i=>({kind:"dots"+i,flat:!0,tex:[],make:(e,t,n,s)=>xv(e,t,n,s,i)}),By=Ru("1"),Fu=Ru("2");var ll=1.75,Ds=2.3,Iu=.5,Av=30,bv=.3,_v=48,Pu=`
uniform vec2 uIgn; uniform float uBurnR;
float burnD(vec2 p){ return distance(p,uIgn)+(fbm2(p*.07)-.5)*46.; }
`,yv=Zt+pi+Pu+`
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
}`,Ev=Zt+pi+`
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
}`;function Mv(i,e,t){let n=e.head.ink,s=i.phone?.7:1,r=new rt(n[0]-44,n[1]-10,n[2]-n[0]+88,n[3]-n[1]+10+108),a=Math.ceil(r.z*s),o=Math.ceil(r.w*s),c={uIgn:{value:new nt(n[0]+14,2)},uBurnR:{value:0}},h={tSdf:{value:e.sdf},uSdf:{value:Qi(e)}},d={value:new se},u={value:0},l={value:0},m={value:null},x={value:r},b=new Ss(i.renderer,a,o,yv,{...h,...c,uR:x,uRes:{value:new nt(a,o)},uT:t.uT,uDt:{value:.016},uPow:l,uGust:u,uFresh:{value:1},uOut:{value:0},uCeil:{value:1e4},uSmk:{value:1},uLow:{value:0},uTall:{value:0},uPtr:d,uWind:{value:new nt}}),g={...t,...c,uPow:l,uEmber:{value:0},uAsh:{value:0},uGust:u,uPtr:d,tFire:m,uR:x},f=Ft(e.geo,xo({color:16777215,roughness:.9,metalness:0},"fire-coal",{u:g,fh:Pu+$h+`uniform float uPow,uEmber,uAsh,uGust; uniform vec3 uPtr; uniform sampler2D tFire; uniform vec4 uR;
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
    }`})),A={value:1},B=Ft(_n(r.x,r.y,r.x+r.z,r.y+r.w,-1),new Tt({uniforms:{tFire:m,uK:A},transparent:!0,premultipliedAlpha:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tFire; uniform float uK; varying vec2 vUv;
      void main(){ float g=texture2D(tFire,vUv).b; float a=(1.-exp(-g*1.5))*.36*uK; gl_FragColor=vec4(vec3(1.,.55,.15)*a,a); }`}),-5),S={tFire:m,...h,uR:x,uT:t.uT},T=Ft(_n(r.x,r.y,r.x+r.z,r.y+r.w,6.2*2+3),new Tt({uniforms:S,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ev}),20),M=e.geo.attributes.position.array,p=e.geo.attributes.normal.array,y=M.length/3,R=i.phone?22:40,w=new Float32Array(R*3),G=new Float32Array(R*4);for(let he=0,be=0;he<R&&be<2e4;be++){let ke=Math.random()*y|0;p[ke*3+1]<.25&&p[ke*3+2]<.6||(w.set([M[ke*3],M[ke*3+1],M[ke*3+2]],he*3),G.set([Math.random(),Math.random(),Math.random(),Math.random()],he*4),he++)}let W=new mn;W.setAttribute("position",new Et(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),W.setIndex([0,1,2,0,2,3]),W.setAttribute("aO",new Gt(w,3)),W.setAttribute("aR",new Gt(G,4)),W.instanceCount=R;let O={...c,uT:t.uT,uPow:l,uW:{value:i.phone?2:1.25},uRise:{value:1}},I=Ft(W,new Tt({uniforms:O,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:Zt+`attribute vec3 aO; attribute vec4 aR; uniform float uT,uPow,uBurnR,uW,uRise; uniform vec2 uIgn; varying float vAge; varying float vK; varying vec2 vQ;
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
        float a=core*(1.-smoothstep(.75,1.,vAge))*smoothstep(0.,.04,vAge)*vK; gl_FragColor=vec4(c*a,a); }`}),21),q=Pi(e,6.5,2.6,-4.2),$=600,K=0,ie=!1,J=r.y+r.w,V=(he,be)=>Math.max(-be,Math.min(be,he));return{warm:[6.4,7.7,1/30],build:1,cool:.3,lead:1,mode:"deflate",tail:1.2,pivot:[f,T,I],flat:[q,B],tailKeep:[T,I],reset(){b.clear(),l.value=0,c.uBurnR.value=0,K=0,J=r.y+r.w,this.lit=!1},busy(){return!ie},reach(){return[r.x-4,n[1]-44,r.x+r.z+4,J+12]},update(he,be){if(!this.lit&&!he.tailing){this.lit=!0;let Xe=he.ptr.on?Math.min(n[2],Math.max(n[0],he.ptr.x)):n[0]+14,pt=he.ptr.on?Math.min(n[3],Math.max(n[1],he.ptr.y)):2;c.uIgn.value.set(Xe,pt),$=Math.max(Xe-n[0],n[2]-Xe)+75}let ke=he.tailing?1:he.wd;ie=!!he.still;let ee=Math.max(0,Math.min(1,+i.vars.fire||0)),fe=ie?0:1-sn(Ds,Ds+2.2,he.m),Ce=sn(Ds+1.4,Ds+4.6,he.m);c.uBurnR.value=$*Vt(he.m/ll),b.u.uFresh.value=1-sn(ll,ll+.9,he.m),l.value=ie?0:Dt(he.m/.3)*(1-sn(0,.62,ke))*(Iu+bv*ee*(1-fe)+(1-Iu)*fe),b.u.uOut.value=he.tailing?0:Math.max(sn(.15,.6,ke)*(1-sn(.75,1,ke)),.5*fe*(1-fe)*4*sn(Ds,Ds+1,he.m))*Dt(he.m/.6),b.u.uSmk.value=1-.7*Ce,O.uRise.value=1-.7*Ce*(1-.6*ee),b.u.uLow.value=1-fe;let Pe=Av+_v*ee*(2-ee);b.u.uTall.value=ee,J=n[3]+Pe+(r.y+r.w-n[3]-Pe)*(1-Ce),b.u.uCeil.value=Ce>0?J:1e4,g.uEmber.value=Dt(he.m/.6)*(1-sn(.15,1,ke)),g.uAsh.value=1-sn(.3,1,ke),A.value=(1-sn(.45,.95,ke))*(1-.3*Ce);let Me=he.ptr.on?1:0;K+=(Dt(he.ptr.sp/700)*Me-K)*Math.min(1,be*6),u.value=K,d.value.set(he.ptr.x,he.ptr.y,Me),b.u.uWind.value.set(Me?V(he.ptr.vx*.38,210):0,Me?V(he.ptr.vy*.25,120):0),b.u.uDt.value=Math.min(be,1/30),b.step(),m.value=b.tex,q.userData.u.uOp.value=.3*he.infl*(1-he.ink*.6)*(1-.8*l.value)*(he.tailing?0:1)},dispose(){b.dispose()}}}var Lu={kind:"fire",tex:[],make:Mv};var wv={food1:vu,chase:Mu,moss:wu,fur:Su,dots2:Fu,fire:Lu};window.W3D={start:i=>au(i,wv)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
