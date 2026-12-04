var Oh=0,hc=1,Bh=2;var ds=1,zh=2,sr=3,Zi=0,on=1,En=2,fs=0,rr=1,or=2,uc=3,dc=4,kh=5;var ps=100,Hh=101,Gh=102,Vh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,fc=204,pc=205,Jh=206,Kh=207,jh=208,Qh=209,$h=210,eu=211,tu=212,nu=213,iu=214,Zo=0,Jo=1,Ko=2,Gs=3,jo=4,Qo=5,$o=6,ea=7,mc=0,su=1,ru=2,ci=0,gc=1,xc=2,yc=3,vc=4,Mc=5,Sc=6,eo=7;var _c=300,ms=301,ar=302,Ca=303,Pa=304,Vs=1e3,ri=1001,ta=1002,jt=1003,ou=1004;var to=1005;var Sn=1006,Ia=1007;var Ai=1008;var An=1009,bc=1010,Ec=1011,lr=1012,La=1013,Qn=1014,Vn=1015,$n=1016,Da=1017,Na=1018,gs=1020,Ac=35902,Tc=35899,wc=1021,Rc=1022,ei=1023,bi=1026,Ti=1027,Ua=1028,Fa=1029,Ji=1030,Oa=1031;var Ba=1033,no=33776,io=33777,so=33778,ro=33779,za=35840,ka=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,oo=37490,Za=37491,Ja=37808,Ka=37809,ja=37810,Qa=37811,$a=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,ao=36285,pl=36286;var Tr=2300,na=2301,Xo=2302,tc=2303,nc=2400,ic=2401,sc=2402;var au=3200;var ml=0,lu=1,wi="",pn="srgb",wr="srgb-linear",Rr="linear",bt="srgb";var qo=7680;var cu=519,hu=512,uu=513,du=514,Cc=515,fu=516,pu=517,Pc=518,Ic=519,mu=35044;var Lc="300 es",kn=2e3,Ws=2001;function Td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=Xs("canvas");return i.style.display="block",i}var lh={},qs=null;function Dc(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function xu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=xu(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=xu(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ls(...i){let e=i.join(" ");e in lh||(lh[e]=!0,Ve(...i))}function yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vu={[Zo]:Zo,[Ko]:$o,[jo]:jo,[Gs]:Qo,[Jo]:Jo,[$o]:Ko,[ea]:ea,[Qo]:Gs},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,ia=180/Math.PI;function lo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Rd(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function Mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cd(i,e){if(e.constructor===Float32Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pd(i,e){if(e.constructor===Float32Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],M=r[o+3];if(d!==M||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*M;m<0&&(u=-u,f=-f,g=-g,M=-M,m=-m);let p=1-a;if(m<.9995){let S=Math.acos(m),w=Math.sin(S);p=Math.sin(p*S)/w,a=Math.sin(a*S)/w,c=c*p+u*a,l=l*p+f*a,h=h*p+g*a,d=d*p+M*a}else{c=c*p+u*a,l=l*p+f*a,h=h*p+g*a,d=d*p+M*a;let S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new D,ch=new Hn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],M=s[0],m=s[3],p=s[6],S=s[1],w=s[4],b=s[7],C=s[2],A=s[5],y=s[8];return r[0]=o*M+a*S+c*C,r[3]=o*m+a*w+c*A,r[6]=o*p+a*b+c*y,r[1]=l*M+h*S+d*C,r[4]=l*m+h*w+d*A,r[7]=l*p+h*b+d*y,r[2]=u*M+f*S+g*C,r[5]=u*m+f*w+g*A,r[8]=u*p+f*b+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=d*M,e[1]=(s*l-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=u*M,e[4]=(h*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=f*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Ke,hh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var dt=Id();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ld=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Dd=0,Ul=new D,gn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=Sn,o=Ai,a=ei,c=An,l=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=lo(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=_c;gn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,b=(f+1)/2,C=(p+1)/2,A=(h+u)/4,y=(d+M)/4,E=(g+m)/4;return w>b&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=y/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=y/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,d,u,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,u,f,g,M,m)}set(e,t,n,s,r,o,a,c,l,h,d,u,f,g,M,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,M=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-M*l,t[9]=-a*c,t[2]=M-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,M=l*d;t[0]=u+M*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=M+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,M=l*d;t[0]=u-M*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,M=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+M,t[1]=c*d,t[5]=M*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,g=a*c,M=a*l;t[0]=c*h,t[4]=M-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-M*d}else if(e.order==="XZY"){let u=o*c,f=o*l,g=a*c,M=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+M,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Ud)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ui.crossVectors(n,Cn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ui.crossVectors(n,Cn)),Ui.normalize(),Eo.crossVectors(Cn,Ui),s[0]=Ui.x,s[4]=Eo.x,s[8]=Cn.x,s[1]=Ui.y,s[5]=Eo.y,s[9]=Cn.y,s[2]=Ui.z,s[6]=Eo.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],S=n[3],w=n[7],b=n[11],C=n[15],A=s[0],y=s[4],E=s[8],F=s[12],P=s[1],B=s[5],z=s[9],Y=s[13],L=s[2],W=s[6],j=s[10],X=s[14],oe=s[3],J=s[7],ie=s[11],re=s[15];return r[0]=o*A+a*P+c*L+l*oe,r[4]=o*y+a*B+c*W+l*J,r[8]=o*E+a*z+c*j+l*ie,r[12]=o*F+a*Y+c*X+l*re,r[1]=h*A+d*P+u*L+f*oe,r[5]=h*y+d*B+u*W+f*J,r[9]=h*E+d*z+u*j+f*ie,r[13]=h*F+d*Y+u*X+f*re,r[2]=g*A+M*P+m*L+p*oe,r[6]=g*y+M*B+m*W+p*J,r[10]=g*E+M*z+m*j+p*ie,r[14]=g*F+M*Y+m*X+p*re,r[3]=S*A+w*P+b*L+C*oe,r[7]=S*y+w*B+b*W+C*J,r[11]=S*E+w*z+b*j+C*ie,r[15]=S*F+w*Y+b*X+C*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15],S=c*f-l*u,w=a*f-l*d,b=a*u-c*d,C=o*f-l*h,A=o*u-c*h,y=o*d-a*h;return t*(M*S-m*w+p*b)-n*(g*S-m*C+p*A)+s*(g*w-M*C+p*y)-r*(g*b-M*A+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],S=t*a-n*o,w=t*c-s*o,b=t*l-r*o,C=n*c-s*a,A=n*l-r*a,y=s*l-r*c,E=h*M-d*g,F=h*m-u*g,P=h*p-f*g,B=d*m-u*M,z=d*p-f*M,Y=u*p-f*m,L=S*Y-w*z+b*B+C*P-A*F+y*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return e[0]=(a*Y-c*z+l*B)*W,e[1]=(s*z-n*Y-r*B)*W,e[2]=(M*y-m*A+p*C)*W,e[3]=(u*A-d*y-f*C)*W,e[4]=(c*P-o*Y-l*F)*W,e[5]=(t*Y-s*P+r*F)*W,e[6]=(m*b-g*y-p*w)*W,e[7]=(h*y-u*b+f*w)*W,e[8]=(o*z-a*P+l*E)*W,e[9]=(n*P-t*z-r*E)*W,e[10]=(g*A-M*b+p*S)*W,e[11]=(d*b-h*A-f*S)*W,e[12]=(a*F-o*B-c*E)*W,e[13]=(t*B-n*F+s*E)*W,e[14]=(M*w-g*C-m*S)*W,e[15]=(h*C-d*w+u*S)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,M=o*h,m=o*d,p=a*d,S=c*l,w=c*h,b=c*d,C=n.x,A=n.y,y=n.z;return s[0]=(1-(M+p))*C,s[1]=(f+b)*C,s[2]=(g-w)*C,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(u+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+w)*y,s[9]=(m-S)*y,s[10]=(1-(u+M))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),c=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let l=1/o,h=1/a,d=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,M;if(c)g=r/(o-r),M=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ws)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,M;if(c)g=1/(o-r),M=o/(o-r);else if(a===kn)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ws)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new D,Yn=new _t,Nd=new D(0,0,0),Ud=new D(1,1,1),Ui=new D,Eo=new D,Cn=new D,dh=new _t,fh=new Hn,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,ph=new D,Rs=new Hn,gi=new _t,Ao=new D,yr=new D,Od=new D,Bd=new Hn,mh=new D(1,0,0),gh=new D(0,1,0),xh=new D(0,0,1),yh={type:"added"},zd={type:"removed"},Cs={type:"childadded",child:null},Fl={type:"childremoved",child:null},xn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new jn,n=new Hn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ke}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(yr,Ao,this.up):gi.lookAt(Ao,yr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(gi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new D(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},To={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Rd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return dt.workingToColorSpace(fn.copy(this),e),Math.round(st(fn.r*255,0,255))*65536+Math.round(st(fn.g*255,0,255))*256+Math.round(st(fn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=pn){dt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(To);let n=Il(Fi.h,To.h,t),s=Il(Fi.s,To.s,t),r=Il(Fi.l,To.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Qe;Qe.NAMES=Su;var Ir=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new D,xi=new D,Bl=new D,yi=new D,Ps=new D,Is=new D,vh=new D,zl=new D,kl=new D,Hl=new D,Gl=new Lt,Vl=new Lt,Wl=new Lt,ki=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),xi.subVectors(n,t),Bl.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(xi),c=Zn.dot(Bl),l=xi.dot(xi),h=xi.dot(Bl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),xi.subVectors(e,t),Zn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),zl.subVectors(e,n);let c=Ps.dot(zl),l=Is.dot(zl);if(c<=0&&l<=0)return t.copy(n);kl.subVectors(e,s);let h=Ps.dot(kl),d=Is.dot(kl);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Ps,o);Hl.subVectors(e,r);let f=Ps.dot(Hl),g=Is.dot(Hl);if(g>=0&&f<=g)return t.copy(r);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Is,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return vh.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(vh,a);let p=1/(m+M+u);return o=M*p,a=u*p,t.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),Ro.subVectors(this.max,vr),Ls.subVectors(e.a,vr),Ds.subVectors(e.b,vr),Ns.subVectors(e.c,vr),Oi.subVectors(Ds,Ls),Bi.subVectors(Ns,Ds),ss.subVectors(Ls,Ns);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];return!Xl(t,Ls,Ds,Ns,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,Ls,Ds,Ns,Ro))?!1:(Co.crossVectors(Oi,Bi),t=[Co.x,Co.y,Co.z],Xl(t,Ls,Ds,Ns,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new D,new D,new D,new D,new D,new D,new D,new D],Jn=new D,wo=new ai,Ls=new D,Ds=new D,Ns=new D,Oi=new D,Bi=new D,ss=new D,vr=new D,Ro=new D,Co=new D,rs=new D;function Xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=e.dot(rs),l=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vt=new D,Po=new De,Hd=0,In=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pd(e,this.array)}};var Lr=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gd=new ai,Mr=new D,ql=new D,Hi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(ql)),this.expandByPoint(Mr.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vd=0,zn=new _t,Yl=new xn,Us=new D,Pn=new ai,Sr=new ai,Kt=new D,nn=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Pn.min,Sr.min),Pn.expandByPoint(Kt),Kt.addVectors(Pn.max,Sr.max),Pn.expandByPoint(Kt)):(Pn.expandByPoint(Sr.min),Pn.expandByPoint(Sr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(e,l),Kt.add(Us)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new D,c[F]=new D;let h=new D,d=new D,u=new D,f=new De,g=new De,M=new De,m=new D,p=new D;function S(F,P,B){l[F]=l[P]=l[B]=1,h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,B),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,P),M.fromBufferAttribute(r,B),d.sub(h),u.sub(h),g.sub(f),M.sub(f);let z=1/(g.x*M.y-M.x*g.y);isFinite(z)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(z),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(z),a[F].add(m),a[P].add(m),a[B].add(m),c[F].add(p),c[P].add(p),c[B].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,P=w.length;F<P;++F){let B=w[F],z=B.start,Y=B.count;for(let L=z,W=z+Y;L<W;L+=3)S(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new D,C=new D,A=new D,y=new D;function E(F){A.fromBufferAttribute(s,F),y.copy(A);let P=a[F];b.copy(P),b.sub(A.multiplyScalar(A.dot(P))).normalize(),C.crossVectors(y,P);let z=C.dot(c[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,z)}for(let F=0,P=n.count;F<P;++F)l[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?f=c[M]*a.data.stride+a.offset:f=c[M]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new In(u,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new D,Wd=new D,Xd=new Ke,Kn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(Wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xd.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qd=0,Gi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=rr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new D,Jl=new D,Io=new D,Lo=new D,aa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jl.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(Jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Lo.dot(this.direction),c=-Lo.dot(Io),l=Lo.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let M=1/h;d*=M,u*=M,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jl).addScaledVector(Io,u),f}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,M=t.y-o.y,m=t.z-o.z,p=n.x-o.x,S=n.y-o.y,w=n.z-o.z,b=Math.abs(c),C=Math.abs(l),A=Math.abs(h),y,E,F,P,B,z,Y,L,W,j,X,oe;if(b>=C&&b>=A?(F=c,z=d,W=g,oe=p,c>=0?(y=l,E=h,P=u,B=f,Y=M,L=m,j=S,X=w):(y=h,E=l,P=f,B=u,Y=m,L=M,j=w,X=S)):C>=A?(F=l,z=u,W=M,oe=S,l>=0?(y=h,E=c,P=f,B=d,Y=m,L=g,j=w,X=p):(y=c,E=h,P=d,B=f,Y=g,L=m,j=p,X=w)):(F=h,z=f,W=m,oe=w,h>=0?(y=c,E=l,P=d,B=u,Y=g,L=M,j=p,X=S):(y=l,E=c,P=u,B=d,Y=M,L=g,j=S,X=p)),F===0)return null;let J=y/F,ie=E/F,re=1/F,Ie=P-J*z,qe=B-ie*z,ee=Y-J*W,_e=L-ie*W,Pe=j-J*oe,ke=X-ie*oe,Ee=Pe*_e-ke*ee,Ye=Ie*ke-qe*Pe,Et=ee*qe-_e*Ie;if(s){if(Ee<0||Ye<0||Et<0)return null}else if((Ee<0||Ye<0||Et<0)&&(Ee>0||Ye>0||Et>0))return null;let Ae=Ee+Ye+Et;if(Ae===0)return null;let yt=re*(Ee*z+Ye*W+Et*oe);return(Ae>0?yt<0:yt>0)?null:this.at(yt/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mh=new _t,os=new aa,Do=new Hi,Sh=new D,No=new D,Uo=new D,Fo=new D,Kl=new D,Oo=new D,_h=new D,Bo=new D,sn=class extends xn{constructor(e=new nn,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Kl.fromBufferAttribute(d,e),o?Oo.addScaledVector(Kl,h):Oo.addScaledVector(Kl.sub(t),h))}t.add(Oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(Do.containsPoint(os.origin)===!1&&(os.intersectSphere(Do,Sh)===null||os.origin.distanceToSquared(Sh)>(e.far-e.near)**2))&&(Mh.copy(r).invert(),os.copy(e.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,C=w;b<C;b+=3){let A=a.getX(b),y=a.getX(b+1),E=a.getX(b+2);s=zo(this,p,e,n,l,h,d,A,y,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let S=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=zo(this,o,e,n,l,h,d,S,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,C=w;b<C;b+=3){let A=b,y=b+1,E=b+2;s=zo(this,p,e,n,l,h,d,A,y,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let S=m,w=m+1,b=m+2;s=zo(this,o,e,n,l,h,d,S,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yd(i,e,t,n,s,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Zi,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Bo);return l<t.near||l>t.far?null:{distance:l,point:Bo.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Uo),i.getVertexPosition(l,Fo);let h=Yd(i,e,t,n,No,Uo,Fo,_h);if(h){let d=new D;ki.getBarycoord(_h,No,Uo,Fo,d),s&&(h.uv=ki.getInterpolatedAttribute(s,a,c,l,d,new De)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,c,l,d,new De)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};ki.getNormal(No,Uo,Fo,u.normal),h.face=u,h.barycoord=d}return h}var Nr=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=jt,h=jt,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends In{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new _t,bh=new _t,ko=[],Eh=new ai,Zd=new _t,_r=new sn,br=new Hi,Ur=class extends sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Eh.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),br.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),bh.multiplyMatrices(n,Fs),_r.matrixWorld=bh,_r.raycast(e,ko);for(let o=0,a=ko.length;o<a;o++){let c=ko[o];c.instanceId=r,c.object=this,t.push(c)}ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,Ua,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},as=new Hi,Jd=new De(.5,.5),Ho=new D,Vi=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],M=r[9],m=r[10],p=r[11],S=r[12],w=r[13],b=r[14],C=r[15];if(s[0].setComponents(l-o,f-h,p-g,C-S).normalize(),s[1].setComponents(l+o,f+h,p+g,C+S).normalize(),s[2].setComponents(l+a,f+d,p+M,C+w).normalize(),s[3].setComponents(l-a,f-d,p-M,C-w).normalize(),n)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,f-u,p-m,C-b).normalize();else if(s[4].setComponents(l-c,f-u,p-m,C-b).normalize(),t===kn)s[5].setComponents(l+c,f+u,p+m,C+b).normalize();else if(t===Ws)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=Jd.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new _t,la=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fr=class extends gn{constructor(e=[],t=ms,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Or=class extends gn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends gn{constructor(e,t,n=Qn,s,r,o,a=jt,c=jt,l,h=bi,d=1){if(h!==bi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends Ei{constructor(e,t=Qn,n=ms,s,r,o=jt,a=jt,c,l=bi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function g(M,m,p,S,w,b,C,A,y,E,F){let P=b/y,B=C/E,z=b/2,Y=C/2,L=A/2,W=y+1,j=E+1,X=0,oe=0,J=new D;for(let ie=0;ie<j;ie++){let re=ie*B-Y;for(let Ie=0;Ie<W;Ie++){let qe=Ie*P-z;J[M]=qe*S,J[m]=re*w,J[p]=L,l.push(J.x,J.y,J.z),J[M]=0,J[m]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),d.push(Ie/y),d.push(1-ie/E),X+=1}}for(let ie=0;ie<E;ie++)for(let re=0;re<y;re++){let Ie=u+re+W*ie,qe=u+re+W*(ie+1),ee=u+(re+1)+W*(ie+1),_e=u+(re+1)+W*ie;c.push(Ie,qe,_e),c.push(qe,ee,_e),oe+=6}a.addGroup(f,oe,F),f+=oe,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},js=class i extends nn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,M=s+1,m=new D,p=new D;for(let S=0;S<=g;S++){let w=0,b=0,C=0,A=0;if(S<=n){let F=S/n,P=F*Math.PI/2;b=-h-e*Math.cos(P),C=e*Math.sin(P),A=-e*Math.cos(P),w=F*d}else if(S<=n+r){let F=(S-n)/r;b=-h+F*t,C=e,A=0,w=d+F*u}else{let F=(S-n-r)/n,P=F*Math.PI/2;b=h+e*Math.sin(P),C=e*Math.cos(P),A=e*Math.sin(P),w=d+u+F*d}let y=Math.max(0,Math.min(1,w/f)),E=0;S===0?E=.5/s:S===g&&(E=-.5/s);for(let F=0;F<=s;F++){let P=F/s,B=P*Math.PI*2,z=Math.sin(B),Y=Math.cos(B);p.x=-C*Y,p.y=b,p.z=C*z,a.push(p.x,p.y,p.z),m.set(-C*Y,A,C*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(P+E,y)}if(S>0){let F=(S-1)*M;for(let P=0;P<s;P++){let B=F+P,z=F+P+1,Y=S*M+P,L=S*M+P+1;o.push(B,z,Y),o.push(z,L,Y)}}}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qs=class i extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,h=new De;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kr=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,M=[],m=n/2,p=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function S(){let b=new D,C=new D,A=0,y=(t-e)/n;for(let E=0;E<=r;E++){let F=[],P=E/r,B=P*(t-e)+e;for(let z=0;z<=s;z++){let Y=z/s,L=Y*c+a,W=Math.sin(L),j=Math.cos(L);C.x=B*W,C.y=-P*n+m,C.z=B*j,d.push(C.x,C.y,C.z),b.set(W,y,j).normalize(),u.push(b.x,b.y,b.z),f.push(Y,1-P),F.push(g++)}M.push(F)}for(let E=0;E<s;E++)for(let F=0;F<r;F++){let P=M[F][E],B=M[F+1][E],z=M[F+1][E+1],Y=M[F][E+1];(e>0||F!==0)&&(h.push(P,B,Y),A+=3),(t>0||F!==r-1)&&(h.push(B,z,Y),A+=3)}l.addGroup(p,A,0),p+=A}function w(b){let C=g,A=new De,y=new D,E=0,F=b===!0?e:t,P=b===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),g++;let B=g;for(let z=0;z<=s;z++){let L=z/s*c+a,W=Math.cos(L),j=Math.sin(L);y.x=F*j,y.y=m*P,y.z=F*W,d.push(y.x,y.y,y.z),u.push(0,P,0),A.x=W*.5+.5,A.y=j*.5*P+.5,f.push(A.x,A.y),g++}for(let z=0;z<s;z++){let Y=C+z,L=B+z;b===!0?h.push(L,L+1,Y):h.push(L+1,L,Y),E+=3}l.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new De:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new _t;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends Hr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Th=new D,wh=new D,jl=new Uc,Ql=new Uc,$l=new Uc,Wi=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wh.subVectors(s[0],s[1]).add(s[0]),l=wh);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Th.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Th),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),jl.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,M,m),Ql.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,M,m),$l.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ql.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),$l.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(jl.calc(c),Ql.calc(c),$l.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){let t=1-i;return t*t*e}function jd(i,e){return 2*(1-i)*i*e}function Qd(i,e){return i*i*e}function Er(i,e,t,n){return Kd(i,e)+jd(i,t)+Qd(i,n)}function $d(i,e){let t=1-i;return t*t*t*e}function ef(i,e){let t=1-i;return 3*t*t*i*e}function tf(i,e){return 3*(1-i)*i*i*e}function nf(i,e){return i*i*i*e}function Ar(i,e,t,n,s){return $d(i,e)+ef(i,t)+tf(i,n)+nf(i,s)}var ha=class extends Dn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Dn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y),Ar(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Dn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends Dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Dn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cs=class extends Dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Rh(a,c.x,l.x,h.x,d.x),Rh(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:Wi,CubicBezierCurve:ha,CubicBezierCurve3:ua,EllipseCurve:Hr,LineCurve:da,LineCurve3:$s,QuadraticBezierCurve:fa,QuadraticBezierCurve3:cs,SplineCurve:pa}),Gr=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};var Vr=class i extends nn{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,d=new D,u=new De,f=new D,g=new D,M=new D,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,M.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),c.push(f.x,f.y,f.z),M.copy(g)}for(let S=0;S<=t;S++){let w=n+S*h*s,b=Math.sin(w),C=Math.cos(w);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*b,d.y=e[A].y,d.z=e[A].x*C,o.push(d.x,d.y,d.z),u.x=S/t,u.y=A/(e.length-1),a.push(u.x,u.y);let y=c[3*A+0]*b,E=c[3*A+1],F=c[3*A+0]*C;l.push(y,E,F)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){let b=w+S*e.length,C=b,A=b+e.length,y=b+e.length+1,E=b+1;r.push(C,A,E),r.push(y,E,A)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nn=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let S=p*u-o;for(let w=0;w<l;w++){let b=w*d-r;g.push(b,-S,0),M.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let w=S+l*p,b=S+l*(p+1),C=S+1+l*(p+1),A=S+1+l*p;f.push(w,b,A),f.push(b,C,A)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wr=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,u=new D,f=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){let S=[],w=p/n,b=o+w*a,C=e*Math.cos(b),A=Math.sqrt(e*e-C*C),y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let F=E/t,P=s+F*r;d.x=-A*Math.cos(P),d.y=C,d.z=A*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(F+y,1-w),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let w=h[p][S+1],b=h[p][S],C=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&f.push(w,b,A),(p!==n-1||c<Math.PI)&&f.push(b,C,A)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new D,f=new D,g=new D;for(let M=0;M<=n;M++){let m=o+M/n*a;for(let p=0;p<=s;p++){let S=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let p=(s+1)*M+m-1,S=(s+1)*(M-1)+m-1,w=(s+1)*(M-1)+m,b=(s+1)*M+m;c.push(p,S,b),c.push(S,w,b)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var hs=class i extends nn{constructor(e=new cs(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new De,h=new D,d=[],u=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function M(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),S(),p()}function m(w){h=e.getPointAt(w/t,h);let b=o.normals[w],C=o.binormals[w];for(let A=0;A<=s;A++){let y=A/s*Math.PI*2,E=Math.sin(y),F=-Math.cos(y);c.x=F*b.x+E*C.x,c.y=F*b.y+E*C.y,c.z=F*b.z+E*C.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let C=(s+1)*(w-1)+(b-1),A=(s+1)*w+(b-1),y=(s+1)*w+b,E=(s+1)*(w-1)+b;g.push(C,A,E),g.push(A,y,E)}}function S(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)l.x=w/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ch(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ch(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ch(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var _u={clone:xs,merge:yn},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ma=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},us=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qr=class extends us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ga=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ya=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=e,a=2*t-n;break;case sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,c=2*n-t;break;case sc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,p=-u*m+2*u*M-u*g,S=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*g+1,w=(-1-f)*m+(1.5+f)*M+.5*g,b=f*m-f*M;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+S*o[l+C]+w*o[c+C]+b*o[d+C];return r}},va=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Ma=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sa=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),M=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*M+o[c+m]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let M=o[l+g],m=o[c+g],p=f*u+g*2,S=d[p],w=d[p+1],b=e*u+g*2,C=h[b],A=h[b+1],y=lf(n,t,S,C,s);r[g]=bu(y,M,w,A,m)}return r}};function bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function af(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function lf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=bu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=af(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Go(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Go(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Go(this.settings)&&(Ih(this.settings.inTangents,e),Ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let M=t[d+g];if(M!==t[u+g]||M!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=na;var qi=class extends Un{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Tr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var ba=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="number";var Ea=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Un{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Tr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="vector";var Yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ta=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new Ta,er=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,wa=class extends er{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Bs.get(o);d===void 0&&(d=[],Bs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Xs("img");function c(){h(),t&&t(this);let d=Bs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Yo.remove(`image:${e}`);let u=Bs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Zr=class extends er{constructor(e){super(e)}load(e,t,n,s){let r=new gn,o=new wa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},tr=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jr=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ec=new _t,Dh=new D,Nh=new D,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dh),Nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vo=new D,Wo=new Hn,si=new D,jr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vo,Wo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vo,Wo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new D,Uh=new De,Fh=new De,mn=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Uh,Fh),t.subVectors(Fh,Uh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oc=class extends Kr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Qr=class extends tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=class extends Kr{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zs=-90,ks=1,ir=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(zs,ks,e,t);s.layers=this.layers,this.add(s);let r=new mn(zs,ks,e,t);r.layers=this.layers,this.add(r);let o=new mn(zs,ks,e,t);o.layers=this.layers,this.add(o);let a=new mn(zs,ks,e,t);a.layers=this.layers,this.add(a);let c=new mn(zs,ks,e,t);c.layers=this.layers,this.add(c);let l=new mn(zs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ra=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",cf=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",hf="[^"+Oc.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",Bc),df=/(WCOD+)?/.source.replace("WCOD",hf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),mf=new RegExp("^"+uf+df+ff+pf+"$"),gf=["material","materials","bones","map"],lc=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=lc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var cc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zc(i,e,t,n){let s=xf(n);switch(t){case wc:return i*e;case Ua:return i*e/s.components*s.byteLength;case Fa:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Rc:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Ba:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(e,8)/2;case Va:case Wa:case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case oo:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xf(i){switch(i){case An:case bc:return{byteLength:1,components:1};case lr:case Ec:case $n:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case Qn:case La:case Vn:return{byteLength:4,components:1};case Ac:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Af(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],M=d[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let M=d[f];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ep=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,it={alphahash_fragment:Tf,alphahash_pars_fragment:wf,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:Bf,iridescence_fragment:zf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:Yf,color_vertex:Zf,common:Jf,defaultnormal_vertex:Kf,displacementmap_pars_vertex:jf,displacementmap_vertex:Qf,emissivemap_fragment:$f,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:xp,envmap_vertex:ap,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_pars_fragment:fp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:yp,lights_toon_pars_fragment:vp,lights_phong_fragment:Mp,lights_phong_pars_fragment:Sp,lights_physical_fragment:_p,lights_physical_pars_fragment:bp,lights_fragment_begin:Ep,lights_fragment_maps:Ap,lights_fragment_end:Tp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:zp,morphnormal_vertex:kp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Gp,normal_fragment_begin:Vp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Qp,opaque_fragment:$p,packing:e0,premultiplied_alpha_fragment:t0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:y0,transmission_fragment:v0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:_0,uv_vertex:b0,worldpos_vertex:E0,background_vert:A0,background_frag:T0,backgroundCube_vert:w0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:I0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:H0,meshlambert_frag:G0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:$0,points_frag:em,shadow_vert:tm,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},we={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ui={basic:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:yn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:yn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Qe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:yn([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:yn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:yn([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:yn([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:yn([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:yn([we.lights,we.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ui.physical={uniforms:yn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var gl={r:0,b:0,g:0},rm=new _t,Yu=new Ke;Yu.set(-1,0,0,0,1,0,0,0,1);function om(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let b=S.backgroundBlurriness>0;w=e.get(w,b)}return w}function g(S){let w=!1,b=f(S);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,w){let b=f(w);b&&b.isCubeTexture?(l===void 0&&(l=new sn(new rn(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:xs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yu),l.material.toneMapped=dt.getTransfer(b.colorSpace)!==bt,(h!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new sn(new Nn(2,2),new li({name:"BackgroundMaterial",uniforms:xs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=dt.getTransfer(b.colorSpace)!==bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,w){S.getRGB(gl,Fc(i)),t.buffers.color.setClear(gl.r,gl.g,gl.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:g,addToRenderList:M,dispose:p}}function am(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,z,Y,L,W){let j=!1,X=d(B,L,Y,z);r!==X&&(r=X,l(r.object)),j=f(B,L,Y,W),j&&g(B,L,Y,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(B,z,Y,L),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function d(B,z,Y,L){let W=L.wireframe===!0,j=n[z.id];j===void 0&&(j={},n[z.id]=j);let X=B.isInstancedMesh===!0?B.id:0,oe=j[X];oe===void 0&&(oe={},j[X]=oe);let J=oe[Y.id];J===void 0&&(J={},oe[Y.id]=J);let ie=J[W];return ie===void 0&&(ie=u(c()),J[W]=ie),ie}function u(B){let z=[],Y=[],L=[];for(let W=0;W<t;W++)z[W]=0,Y[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:L,object:B,attributes:{},index:null}}function f(B,z,Y,L){let W=r.attributes,j=z.attributes,X=0,oe=Y.getAttributes();for(let J in oe)if(oe[J].location>=0){let re=W[J],Ie=j[J];if(Ie===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Ie=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Ie=B.instanceColor)),re===void 0||re.attribute!==Ie||Ie&&re.data!==Ie.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function g(B,z,Y,L){let W={},j=z.attributes,X=0,oe=Y.getAttributes();for(let J in oe)if(oe[J].location>=0){let re=j[J];re===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(re=B.instanceColor));let Ie={};Ie.attribute=re,re&&re.data&&(Ie.data=re.data),W[J]=Ie,X++}r.attributes=W,r.attributesNum=X,r.index=L}function M(){let B=r.newAttributes;for(let z=0,Y=B.length;z<Y;z++)B[z]=0}function m(B){p(B,0)}function p(B,z){let Y=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;Y[B]=1,L[B]===0&&(i.enableVertexAttribArray(B),L[B]=1),W[B]!==z&&(i.vertexAttribDivisor(B,z),W[B]=z)}function S(){let B=r.newAttributes,z=r.enabledAttributes;for(let Y=0,L=z.length;Y<L;Y++)z[Y]!==B[Y]&&(i.disableVertexAttribArray(Y),z[Y]=0)}function w(B,z,Y,L,W,j,X){X===!0?i.vertexAttribIPointer(B,z,Y,W,j):i.vertexAttribPointer(B,z,Y,L,W,j)}function b(B,z,Y,L){M();let W=L.attributes,j=Y.getAttributes(),X=z.defaultAttributeValues;for(let oe in j){let J=j[oe];if(J.location>=0){let ie=W[oe];if(ie===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(ie=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(ie=B.instanceColor)),ie!==void 0){let re=ie.normalized,Ie=ie.itemSize,qe=e.get(ie);if(qe===void 0)continue;let ee=qe.buffer,_e=qe.type,Pe=qe.bytesPerElement,ke=_e===i.INT||_e===i.UNSIGNED_INT||ie.gpuType===La;if(ie.isInterleavedBufferAttribute){let Ee=ie.data,Ye=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Et=ie.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Ae=0;Ae<J.locationSize;Ae++)p(J.location+Ae,Ee.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)m(J.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ae=0;Ae<J.locationSize;Ae++)w(J.location+Ae,Ie/J.locationSize,_e,re,Ye*Pe,(Et+Ie/J.locationSize*Ae)*Pe,ke)}else{if(ie.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)p(J.location+Ee,ie.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)m(J.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ee=0;Ee<J.locationSize;Ee++)w(J.location+Ee,Ie/J.locationSize,_e,re,Ie*Pe,Ie/J.locationSize*Ee*Pe,ke)}}else if(X!==void 0){let re=X[oe];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(J.location,re);break;case 3:i.vertexAttrib3fv(J.location,re);break;case 4:i.vertexAttrib4fv(J.location,re);break;default:i.vertexAttrib1fv(J.location,re)}}}}S()}function C(){F();for(let B in n){let z=n[B];for(let Y in z){let L=z[Y];for(let W in L){let j=L[W];for(let X in j)h(j[X].object),delete j[X];delete L[W]}}delete n[B]}}function A(B){if(n[B.id]===void 0)return;let z=n[B.id];for(let Y in z){let L=z[Y];for(let W in L){let j=L[W];for(let X in j)h(j[X].object),delete j[X];delete L[W]}}delete n[B.id]}function y(B){for(let z in n){let Y=n[z];for(let L in Y){let W=Y[L];if(W[B.id]===void 0)continue;let j=W[B.id];for(let X in j)h(j[X].object),delete j[X];delete W[B.id]}}}function E(B){for(let z in n){let Y=n[z],L=B.isInstancedMesh===!0?B.id:0,W=Y[L];if(W!==void 0){for(let j in W){let X=W[j];for(let oe in X)h(X[oe].object),delete X[oe];delete W[j]}delete Y[L],Object.keys(Y).length===0&&delete n[z]}}}function F(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function lm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ei&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let E=y===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==An&&y!==Vn&&!E&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:b,maxSamples:C,samples:A}}function hm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,w=S*4,b=p.clippingState||null;c.value=b,b=h(g,u,w,f);for(let C=0;C!==w;++C)b[C]=t[C];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=c.value,g!==!0||m===null){let p=f+M*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=f;w!==M;++w,b+=4)o.copy(d[w]).applyMatrix4(S,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var uo=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:fs});r.uniforms.tEquirect.value=t;let o=new sn(s,r),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Sn),new ir(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Au=256,um=3,dm=20,Zu=256,Ju=16,fm=3,pm=new D,mm=new Qe,hr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new sn(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=pm}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(mm));let m=new ir(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Au,Mu(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===ar?this._setSize(e.image.length===0?Au:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tu(e,!1,!1),n=Math.log2(e)-um;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gm(),this._integrationMaterial=xm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ju);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fm)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Zu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Tu(i,e,t){return new uo(i,{minFilter:Ai,generateMipmaps:e,type:$n,colorSpace:wr,depthBuffer:t})}function fo(i,e,t){return new li({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:on,blending:fs,depthTest:!1,depthWrite:!1})}function gm(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function xm(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function ym(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dm}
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
	`)}function wu(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ca||f===Pa)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new uo(g.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",l),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ca||f===Pa,M=f===ms||f===ar;if(g||M){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new hr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return g&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new hr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Ca?u.mapping=ms:f===Pa&&(u.mapping=ar),u}function c(u){let f=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Mm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function Sm(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function d(g){let M=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let S=M!==null?M.array.length:m.array.length/3-1,w=m.count>=65535?Dr:Lr,b=new w(Math.ceil(S/3)*6,1),C=b.array;if(M!==null){let y=M.array;p=M.version;for(let E=0,F=0;E<S;E+=3){let P=y[E+0],B=y[E+1],z=y[E+2];C[F++]=P,C[F++]=B,C[F++]=B,C[F++]=z,C[F++]=z,C[F++]=P}}else{p=m.version;for(let y=0,E=0;y<S;y+=3){let F=y+0,P=y+1,B=y+2;C[E++]=F,C[E++]=P,C[E++]=P,C[E++]=B,C[E++]=B,C[E++]=F}}b.version=p;let A=r.get(g);A&&e.remove(A),r.set(g,b)}function u(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function _m(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,e,t){let n=new WeakMap,s=new Lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let F=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),M===!0&&(w=3);let b=a.attributes.position.count*w,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*C*4*d),y=new Cr(A,b,C,d);y.type=Vn,y.needsUpdate=!0;let E=w*4;for(let P=0;P<d;P++){let B=m[P],z=p[P],Y=S[P],L=b*C*4*P;for(let W=0;W<B.count;W++){let j=W*E;f===!0&&(s.fromBufferAttribute(B,W),A[L+j+0]=s.x,A[L+j+1]=s.y,A[L+j+2]=s.z,A[L+j+3]=0),g===!0&&(s.fromBufferAttribute(z,W),A[L+j+4]=s.x,A[L+j+5]=s.y,A[L+j+6]=s.z,A[L+j+7]=0),M===!0&&(s.fromBufferAttribute(Y,W),A[L+j+8]=s.x,A[L+j+9]=s.y,A[L+j+10]=s.z,A[L+j+11]=Y.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new De(b,C)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Am(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Tm={[gc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[eo]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function wm(i,e,t,n,s,r){let o=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new nn;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new sn(h,d),f=new $r(-1,1,1,-1,0,1),g=null,M=null,m=!1,p,S=null,w=[],b=!1;this.setSize=function(C,A){o.setSize(C,A),a!==null&&a.setSize(C,A),c!==null&&c.setSize(C,A);for(let y=0;y<w.length;y++){let E=w[y];E.setSize&&E.setSize(C,A)}},this.setEffects=function(C){w=C,b=w.length>0&&w[0].isRenderPass===!0;let A=o.width,y=o.height;w.length>0&&a===null&&(a=new Ln(A,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(A,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(F=>F.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new Ei(A,y),r===!0&&(l.format=Ti,l.type=gs)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let F=0;F<w.length;F++){let P=w[F];P.setSize&&P.setSize(A,y),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(C,A){if(m||C.toneMapping===ci&&w.length===0)return!1;if(S=A,A!==null){let y=A.width,E=A.height;(o.width!==y||o.height!==E)&&this.setSize(y,E)}return b===!1&&C.setRenderTarget(o),p=C.toneMapping,C.toneMapping=ci,!0},this.hasRenderPass=function(){return b},this.end=function(C,A){C.toneMapping=p,m=!0;let y=o,E=a;for(let F=0;F<w.length;F++){let P=w[F];P.enabled!==!1&&(P.render(C,E,y,A),P.needsSwap!==!1&&(y=E,E=E===a?c:a))}if(g!==C.outputColorSpace||M!==C.toneMapping){g=C.outputColorSpace,M=C.toneMapping,d.defines={},dt.getTransfer(g)===bt&&(d.defines.SRGB_TRANSFER="");let F=Tm[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(S),C.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ku=new gn,ju=new Ei(1,1),Qu=new Br(1),$u=new Cr,ed=new oa,td=new Fr,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Yt(t,n)}}function Dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Yt(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Yt(t,n)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Ml(i){return i.version===0&&(i.compareFunction=Ic,i.needsUpdate=!0),i}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(ju):r=Ku,t.setTexture2D(e||r,s)}function Wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(Qu):r=td,t.setTextureCube(e||r,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$u,s)}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Hm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(i,e){i.uniform1fv(this.addr,e)}function Jm(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Km(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function jm(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Qm(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $m(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eg(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tg(i,e){i.uniform1iv(this.addr,e)}function ng(i,e){i.uniform2iv(this.addr,e)}function ig(i,e){i.uniform3iv(this.addr,e)}function sg(i,e){i.uniform4iv(this.addr,e)}function rg(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function ag(i,e){i.uniform3uiv(this.addr,e)}function lg(i,e){i.uniform4uiv(this.addr,e)}function cg(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ml(ju):o=Ku;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hg(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ed,r[o])}function ug(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ml(Qu):o=td;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function dg(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$u,r[o])}function fg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return jm;case 35674:return Qm;case 35675:return $m;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,e){i.seq.push(e),i.map[e.id]=e}function pg(i,e,t){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nu(t,l===void 0?new Gc(a,i,e):new Vc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Wc(a),Nu(t,d)),t=d}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);pg(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mg=37297,gg=0;function xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fu=new Ke;function yg(i){dt._getMatrix(Fu,dt.workingColorSpace,i);let e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(e),a)}else return r}function vg(i,e){let t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mg={[gc]:"Linear",[xc]:"Reinhard",[yc]:"Cineon",[vc]:"ACESFilmic",[Sc]:"AgX",[eo]:"Neutral",[Mc]:"Custom"};function Sg(i,e){let t=Mg[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new D;function _g(){dt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Eg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ag(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function Bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Tg,wg)}function wg(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(Rg,Cg)}function Cg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Pg={[ds]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Ig(i){return Pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[ar]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ng={[mc]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Fg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ig(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dg(t),d=Ug(t),u=bg(t),f=Eg(r),g=s.createProgram(),M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(M=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?it.tonemapping_pars_fragment:"",t.toneMapping!==ci?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,vg("linearToOutputTexel",t.outputColorSpace),_g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=Xc(o),o=Bu(o,t),o=zu(o,t),a=Xc(a),a=Bu(a,t),a=zu(a,t),o=ku(o),a=ku(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+M+o,w=p+m+a,b=Uu(s,s.VERTEX_SHADER,S),C=Uu(s,s.FRAGMENT_SHADER,w);s.attachShader(g,b),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(b)||"",Y=s.getShaderInfoLog(C)||"",L=B.trim(),W=z.trim(),j=Y.trim(),X=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,C);else{let J=Ou(s,b,"vertex"),ie=Ou(s,C,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+J+`
`+ie)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(W===""||j==="")&&(oe=!1);oe&&(P.diagnostics={runnable:X,programLog:L,vertexShader:{log:W,prefix:M},fragmentShader:{log:j,prefix:m}})}s.deleteShader(b),s.deleteShader(C),y=new cr(s,g),E=Ag(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,mg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=C,this}var Og=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Bg(i){return i===Ji||i===oo||i===ao}function zg(i,e,t,n,s,r){let o=new Pr,a=new qc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,E,F,P,B,z){let Y=P.fog,L=B.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||W,j),oe=u[y.type],J=n.precision;y.precision!==null&&(J=n.getMaxPrecision(y.precision),J!==y.precision&&Ve("WebGLProgram.getParameters:",y.precision,"not supported, using",J,"instead."));let ie=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=ie!==void 0?ie.length:0,Ie=0;L.morphAttributes.position!==void 0&&(Ie=1),L.morphAttributes.normal!==void 0&&(Ie=2),L.morphAttributes.color!==void 0&&(Ie=3);let qe,ee,_e,Pe;if(oe){let be=ui[oe];qe=be.vertexShader,ee=be.fragmentShader}else{qe=y.vertexShader,ee=y.fragmentShader;let be=a.getVertexShaderStage(y),Mt=a.getFragmentShaderStage(y);a.update(y,be,Mt),_e=be.id,Pe=Mt.id}let ke=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ye=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,Ae=!!y.map,yt=!!y.matcap,vt=!!X,ot=vt&&X.isPMREMTexture===!0,Xt=!!y.aoMap,Bt=!!y.lightMap,an=!!y.bumpMap&&y.wireframe===!1,Ct=!!y.normalMap,bn=!!y.displacementMap,zt=!!y.emissiveMap,kt=!!y.metalnessMap,Dt=!!y.roughnessMap,ln=y.anisotropy>0,O=y.clearcoat>0,cn=y.diffuseRoughness>0,at=y.dispersion>0,wt=y.retroreflectivity>0,Me=y.iridescence>0,Ut=y.sheen>0,Ge=y.transmission>0,Ze=ln&&!!y.anisotropyMap,T=O&&!!y.clearcoatMap,v=O&&!!y.clearcoatNormalMap,H=O&&!!y.clearcoatRoughnessMap,ae=cn&&!!y.diffuseRoughnessMap,ne=Me&&!!y.iridescenceMap,ge=Me&&!!y.iridescenceThicknessMap,ye=Ut&&!!y.sheenColorMap,Q=Ut&&!!y.sheenRoughnessMap,$=!!y.specularMap,xe=!!y.specularColorMap,I=!!y.specularIntensityMap,K=Ge&&!!y.transmissionMap,Z=Ge&&!!y.thicknessMap,me=!!y.gradientMap,le=!!y.alphaMap,fe=y.alphaTest>0,Oe=!!y.alphaHash,et=!!y.extensions,ue=ci;y.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ue=i.toneMapping);let He=ot?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,je={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:qe,fragmentShader:ee,defines:y.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:J,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&B.instanceColor!==null,instancingMorph:Ye&&B.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:yt,envMap:vt,envMapMode:vt&&X.mapping,envMapPMREM:ot,envMapMaxLod:ot?He.length-1:null,envMapSize:ot?He[0].width:null,aoMap:Xt,lightMap:Bt,bumpMap:an,normalMap:Ct,displacementMap:bn,emissiveMap:zt,normalMapObjectSpace:Ct&&y.normalMapType===lu,normalMapTangentSpace:Ct&&y.normalMapType===ml,packedNormalMap:Ct&&y.normalMapType===ml&&Bg(y.normalMap.format),metalnessMap:kt,roughnessMap:Dt,anisotropy:ln,anisotropyMap:Ze,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:cn,diffuseRoughnessMap:ae,dispersion:at,retroreflection:wt,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:Ut,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:$,specularColorMap:xe,specularIntensityMap:I,transmission:Ge,transmissionMap:K,thicknessMap:Z,gradientMap:me,opaque:y.transparent===!1&&y.blending===rr&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Oe,combine:y.combine,mapUv:Ae&&f(y.map.channel),aoMapUv:Xt&&f(y.aoMap.channel),lightMapUv:Bt&&f(y.lightMap.channel),bumpMapUv:an&&f(y.bumpMap.channel),normalMapUv:Ct&&f(y.normalMap.channel),displacementMapUv:bn&&f(y.displacementMap.channel),emissiveMapUv:zt&&f(y.emissiveMap.channel),metalnessMapUv:kt&&f(y.metalnessMap.channel),roughnessMapUv:Dt&&f(y.roughnessMap.channel),anisotropyMapUv:Ze&&f(y.anisotropyMap.channel),clearcoatMapUv:T&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:$&&f(y.specularMap.channel),specularColorMapUv:xe&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:K&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:le&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ct||ln),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(Ae||le),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Ct===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function M(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)E.push(F),E.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(m(E,y),p(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function p(y,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let E=u[y.type],F;if(E){let P=ui[E];F=_u.clone(P.uniforms)}else F=y.uniforms;return F}function w(y,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new Fg(i,E,y,s),l.push(F),h.set(E,F)),F}function b(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function C(y){a.remove(y)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:C,programs:l,dispose:A}}function kg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,M,m,p){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},i[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=g,S.materialVariant=o(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=p),e++,S}function c(u,f,g,M,m,p,S){S.reversedDepth===!0&&(m=-m);let w=a(u,f,g,M,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function l(u,f,g,M,m,p){let S=a(u,f,g,M,m,p);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,f){t.length>1&&t.sort(u||Hg),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Gg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vu,i.set(n,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Qe};break;case"SpotLight":t={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xg=0;function qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yg(i){let e=new Vg,t=Wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new _t,o=new _t;function a(l){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,S=0,w=0,b=0,C=0,A=0,y=0,E=0,F=0,P=0;l.sort(qg);for(let z=0,Y=l.length;z<Y;z++){let L=l[z],W=L.color,j=L.intensity,X=L.distance,oe=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ji?oe=L.shadow.map.texture:oe=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*j,d+=W.g*j,u+=W.b*j;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],j);P++}else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ie=L.shadow,re=t.get(L);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[g]=re,n.sunShadowMap[g]=oe;let Ie=ie.getViewportCount();for(let qe=0;qe<Ie;qe++)n.sunShadowMatrix[M+qe]=ie.getMatrix(qe),n.sunShadowCascade[M+qe]=ie._cascadeData[qe];M+=Ie,g++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ie=L.shadow,re=t.get(L);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=L.shadow.matrix,C++}n.directional[m]=J,m++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(W).multiplyScalar(j),J.distance=X,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[S]=J;let ie=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,ie.updateMatrices(L),L.castShadow&&F++),n.spotLightMatrix[S]=ie.matrix,L.castShadow){let re=t.get(L);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,n.spotShadow[S]=re,n.spotShadowMap[S]=oe,y++}S++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(W).multiplyScalar(j),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=J,w++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let ie=L.shadow,re=t.get(L);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,n.pointShadow[p]=re,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=L.shadow.matrix,A++}n.point[p]=J,p++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(j),J.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[b]=J,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let B=n.hash;(B.sunLength!==f||B.directionalLength!==m||B.pointLength!==p||B.spotLength!==S||B.rectAreaLength!==w||B.hemiLength!==b||B.numSunShadows!==g||B.numDirectionalShadows!==C||B.numPointShadows!==A||B.numSpotShadows!==y||B.numSpotMaps!==E||B.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=w,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,B.sunLength=f,B.directionalLength=m,B.pointLength=p,B.spotLength=S,B.rectAreaLength=w,B.hemiLength=b,B.numSunShadows=g,B.numDirectionalShadows=C,B.numPointShadows=A,B.numSpotShadows=y,B.numSpotMaps=E,B.numLightProbes=P,n.version=Xg++)}function c(l,h){let d=0,u=0,f=0,g=0,M=0,m=0,p=h.matrixWorldInverse;for(let S=0,w=l.length;S<w;S++){let b=l[S];if(b.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(b.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function Wu(i){let e=new Yg(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Zg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wu(i),e.set(s,[a])):r>=o.length?(a=new Wu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Qg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Xu=new _t,co=new D,Hc=new D;function $g(i,e,t){let n=new Vi,s=new De,r=new De,o=new Lt,a=new ga,c=new xa,l={},h=t.maxTextureSize,d={[Zi]:on,[on]:Zi,[En]:En},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Jg,fragmentShader:Kg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new sn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let p=this.type;this.render=function(A,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===zh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),z=i.state;z.setBlending(fs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Y=p!==this.type;Y&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=A.length;L<W;L++){let j=A[L],X=j.shadow;if(X===void 0){Ve("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let oe=X.getFrameExtents();s.multiply(oe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||Y===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===sr){if(j.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ln(s.x,s.y,{format:Ji,type:$n,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Ei(s.x,s.y,Vn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt}else j.isPointLight?(X.map=new uo(s.x),X.map.depthTexture=new Br(s.x,Qn)):(X.map=new Ln(s.x,s.y),X.map.depthTexture=new Ei(s.x,s.y,Qn)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=bi,this.type===ds?(X.map.depthTexture.compareFunction=J?Pc:Cc,X.map.depthTexture.minFilter=Sn,X.map.depthTexture.magFilter=Sn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,E);let re=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Ie=0;Ie<ie;Ie++){let qe=X.getCamera(Ie);if(j.isPointLight){let ee=X.camera,_e=X.matrix,Pe=j.distance||ee.far;Pe!==ee.far&&(ee.far=Pe,ee.updateProjectionMatrix()),co.setFromMatrixPosition(j.matrixWorld),ee.position.copy(co),Hc.copy(ee.position),Hc.add(jg[Ie]),ee.up.copy(Qg[Ie]),ee.lookAt(Hc),ee.updateMatrixWorld(),_e.makeTranslation(-co.x,-co.y,-co.z),Xu.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Xu,ee.coordinateSystem,ee.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(X.map),i.clear());let ee=X.getViewport(Ie);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),z.viewport(o)}n=X.getFrustum(Ie),b(y,E,qe,j,re,this.type)}X.isPointLightShadow!==!0&&this.type===sr&&S(X,E),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,P,B)};function S(A,y){let E=e.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ln(s.x,s.y,{format:Ji,type:$n}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,E,u,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,E,f,M,null)}function w(A,y,E,F){let P=null,B=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(B!==void 0)P=B;else if(P=E.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=P.uuid,Y=y.uuid,L=l[z];L===void 0&&(L={},l[z]=L);let W=L[Y];W===void 0&&(W=P.clone(),L[Y]=W,y.addEventListener("dispose",C)),P=W}if(P.visible=y.visible,P.wireframe=y.wireframe,F===sr?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:d[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=E}return P}function b(A,y,E,F,P,B){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===sr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let L=e.update(A),W=A.material;if(Array.isArray(W)){let j=L.groups;for(let X=0,oe=j.length;X<oe;X++){let J=j[X],ie=W[J.materialIndex];if(ie&&ie.visible){let re=w(A,ie,F,B);A.onBeforeShadow(i,A,y,E,L,re,J),i.renderBufferDirect(E,null,L,re,A,J),A.onAfterShadow(i,A,y,E,L,re,J)}}}else if(W.visible){let j=w(A,W,F,B);A.onBeforeShadow(i,A,y,E,L,j,null),i.renderBufferDirect(E,null,L,j,A,null),A.onAfterShadow(i,A,y,E,L,j,null)}}let Y=A.children;for(let L=0,W=Y.length;L<W;L++)b(Y[L],y,E,F,P,B)}function C(A){A.target.removeEventListener("dispose",C);for(let E in l){let F=l[E],P=A.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function ex(i,e){function t(){let I=!1,K=new Lt,Z=null,me=new Lt(0,0,0,0);return{setMask:function(le){Z!==le&&!I&&(i.colorMask(le,le,le,le),Z=le)},setLocked:function(le){I=le},setClear:function(le,fe,Oe,et,ue){ue===!0&&(le*=et,fe*=et,Oe*=et),K.set(le,fe,Oe,et),me.equals(K)===!1&&(i.clearColor(le,fe,Oe,et),me.copy(K))},reset:function(){I=!1,Z=null,me.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,Z=null,me=null,le=null;return{setReversed:function(fe){if(K!==fe){let Oe=e.get("EXT_clip_control");fe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),K=fe;let et=le;le=null,this.setClear(et)}},getReversed:function(){return K},setTest:function(fe){fe?Ee(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!I&&(i.depthMask(fe),Z=fe)},setFunc:function(fe){if(K&&(fe=vu[fe]),me!==fe){switch(fe){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=fe}},setLocked:function(fe){I=fe},setClear:function(fe){le!==fe&&(le=fe,K&&(fe=1-fe),i.clearDepth(fe))},reset:function(){I=!1,Z=null,me=null,le=null,K=!1}}}function s(){let I=!1,K=null,Z=null,me=null,le=null,fe=null,Oe=null,et=null,ue=null;return{setTest:function(He){I||(He?Ee(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(He){K!==He&&!I&&(i.stencilMask(He),K=He)},setFunc:function(He,je,be){(Z!==He||me!==je||le!==be)&&(i.stencilFunc(He,je,be),Z=He,me=je,le=be)},setOp:function(He,je,be){(fe!==He||Oe!==je||et!==be)&&(i.stencilOp(He,je,be),fe=He,Oe=je,et=be)},setLocked:function(He){I=He},setClear:function(He){ue!==He&&(i.clearStencil(He),ue=He)},reset:function(){I=!1,K=null,Z=null,me=null,le=null,fe=null,Oe=null,et=null,ue=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],M=null,m=!1,p=null,S=null,w=null,b=null,C=null,A=null,y=null,E=new Qe(0,0,0),F=0,P=!1,B=null,z=null,Y=null,L=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,oe=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=oe>=1):J.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=oe>=2);let ie=null,re={},Ie=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),ee=new Lt().fromArray(Ie),_e=new Lt().fromArray(qe);function Pe(I,K,Z,me){let le=new Uint8Array(4),fe=i.createTexture();i.bindTexture(I,fe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Z;Oe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(K+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return fe}let ke={};ke[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(i.DEPTH_TEST),o.setFunc(Gs),an(!1),Ct(hc),Ee(i.CULL_FACE),Xt(fs);function Ee(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ye(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Et(I,K){return u[I]!==K?(i.bindFramebuffer(I,K),u[I]=K,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ae(I,K){let Z=g,me=!1;if(I){Z=f.get(K),Z===void 0&&(Z=[],f.set(K,Z));let le=I.textures;if(Z.length!==le.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Oe=le.length;fe<Oe;fe++)Z[fe]=i.COLOR_ATTACHMENT0+fe;Z.length=le.length,me=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,me=!0);me&&i.drawBuffers(Z)}function yt(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let vt={[ps]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};vt[Vh]=i.MIN,vt[Wh]=i.MAX;let ot={[Xh]:i.ZERO,[qh]:i.ONE,[Yh]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(I,K,Z,me,le,fe,Oe,et,ue,He){if(I===fs){m===!0&&(Ye(i.BLEND),m=!1);return}if(m===!1&&(Ee(i.BLEND),m=!0),I!==kh){if(I!==p||He!==P){if((S!==ps||C!==ps)&&(i.blendEquation(i.FUNC_ADD),S=ps,C=ps),He)switch(I){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",I);break}else switch(I){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",I);break}w=null,b=null,A=null,y=null,E.set(0,0,0),F=0,p=I,P=He}return}le=le||K,fe=fe||Z,Oe=Oe||me,(K!==S||le!==C)&&(i.blendEquationSeparate(vt[K],vt[le]),S=K,C=le),(Z!==w||me!==b||fe!==A||Oe!==y)&&(i.blendFuncSeparate(ot[Z],ot[me],ot[fe],ot[Oe]),w=Z,b=me,A=fe,y=Oe),(et.equals(E)===!1||ue!==F)&&(i.blendColor(et.r,et.g,et.b,ue),E.copy(et),F=ue),p=I,P=!1}function Bt(I,K){I.side===En?Ye(i.CULL_FACE):Ee(i.CULL_FACE);let Z=I.side===on;K&&(Z=!Z),an(Z),I.blending===rr&&I.transparent===!1?Xt(fs):Xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let me=I.stencilWrite;a.setTest(me),me&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function an(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function Ct(I){I!==Oh?(Ee(i.CULL_FACE),I!==z&&(I===hc?i.cullFace(i.BACK):I===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),z=I}function bn(I){I!==Y&&(X&&i.lineWidth(I),Y=I)}function zt(I,K,Z){I?(Ee(i.POLYGON_OFFSET_FILL),(L!==K||W!==Z)&&(L=K,W=Z,o.getReversed()&&(K=-K,Z=-Z),i.polygonOffset(K,Z))):Ye(i.POLYGON_OFFSET_FILL)}function kt(I){I?Ee(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function Dt(I){I===void 0&&(I=i.TEXTURE0+j-1),ie!==I&&(i.activeTexture(I),ie=I)}function ln(I,K,Z){Z===void 0&&(ie===null?Z=i.TEXTURE0+j-1:Z=ie);let me=re[Z];me===void 0&&(me={type:void 0,texture:void 0},re[Z]=me),(me.type!==I||me.texture!==K)&&(ie!==Z&&(i.activeTexture(Z),ie=Z),i.bindTexture(I,K||ke[I]),me.type=I,me.texture=K)}function O(){let I=re[ie];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function wt(){try{i.texSubImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function Me(){try{i.texSubImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function Ze(){try{i.texStorage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function T(){try{i.texStorage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function H(){try{i.texImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function ae(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function ne(I,K){d[I]!==K&&(i.pixelStorei(I,K),d[I]=K)}function ge(I){ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function ye(I){_e.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),_e.copy(I))}function Q(I,K){let Z=l.get(K);Z===void 0&&(Z=new WeakMap,l.set(K,Z));let me=Z.get(I);me===void 0&&(me=i.getUniformBlockIndex(K,I.name),i.uniformBlockBinding(K,me,me),Z.set(I,me))}function $(I,K,Z){let le=l.get(K).get(I);c[le]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Z),c[le]=Z)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,re={},u={},c={},f=new WeakMap,g=[],M=null,m=!1,p=null,S=null,w=null,b=null,C=null,A=null,y=null,E=new Qe(0,0,0),F=0,P=!1,B=null,z=null,Y=null,L=null,W=null,ee.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:Ye,bindFramebuffer:Et,drawBuffers:Ae,useProgram:yt,setBlending:Xt,setMaterial:Bt,setFlipSided:an,setCullFace:Ct,setLineWidth:bn,setPolygonOffset:zt,setScissorTest:kt,activeTexture:Dt,bindTexture:ln,unbindTexture:O,compressedTexImage2D:cn,compressedTexImage3D:at,texImage2D:v,texImage3D:H,pixelStorei:ne,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:$,texStorage2D:Ze,texStorage3D:T,texSubImage2D:wt,texSubImage3D:Me,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ge,scissor:ge,viewport:ye,reset:xe}}function tx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,M=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return m?new OffscreenCanvas(T,v):Xs("canvas")}function S(T,v,H){let ae=1,ne=Ze(T);if((ne.width>H||ne.height>H)&&(ae=H/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ge=Math.floor(ae*ne.width),ye=Math.floor(ae*ne.height);u===void 0&&(u=p(ge,ye));let Q=v?p(ge,ye):u;return Q.width=ge,Q.height=ye,Q.getContext("2d").drawImage(T,0,0,ge,ye),Ve("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+ye+")."),Q}else return"data"in T&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function w(T){return T.generateMipmaps}function b(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,v,H,ae,ne,ge=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),H===i.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),v===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),H===i.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(H===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),H===i.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let $=ge?Rr:dt.getTransfer(ne);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=$===bt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),H===i.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(T,v){let H;return T?v===null||v===Qn||v===gs?H=i.DEPTH24_STENCIL8:v===Vn?H=i.DEPTH32F_STENCIL8:v===lr&&(H=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===gs?H=i.DEPTH_COMPONENT24:v===Vn?H=i.DEPTH_COMPONENT32F:v===lr&&(H=i.DEPTH_COMPONENT16),H}function E(T,v){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==jt&&T.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function F(T){let v=new WeakRef(T);n.get(T).__ref=v,g.add(v),M.register(T,v,v)}function P(T){let v=n.get(T).__ref;v!==void 0&&(g.delete(v),M.unregister(v))}function B(T){Y(T.target)}function z(T){L(T.target)}function Y(T){T.removeEventListener("dispose",B),P(T),j(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function L(T){T.removeEventListener("dispose",z),P(T),oe(T)}function W(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):Y(v))}g.clear(),d.clear()}function j(T){let v=n.get(T);if(v.__webglInit===void 0)return;let H=T.source,ae=f.get(H);if(ae){let ne=ae[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(T),Object.keys(ae).length===0&&f.delete(H)}n.remove(T)}function X(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let H=T.source,ae=f.get(H);delete ae[v.__cacheKey],o.memory.textures--}function oe(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&Y(H),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let ge=0;ge<v.__webglFramebuffer[ne].length;ge++)i.deleteFramebuffer(v.__webglFramebuffer[ne][ge]);else i.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)i.deleteFramebuffer(v.__webglFramebuffer[ne]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=T.textures;for(let ne=0,ge=ae.length;ne<ge;ne++){let ye=n.get(ae[ne]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(ae[ne])}n.remove(T)}let J=0;function ie(){J=0}function re(){return J}function Ie(T){J=T}function qe(){let T=J;return T>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,T}function ee(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function _e(T,v){let H=n.get(T);if(T.isVideoTexture&&Ut(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let ae=T.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(H,T,v);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function Pe(T,v){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Bt(H,T,v);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function ke(T,v){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Bt(H,T,v);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function Ee(T,v){let H=n.get(T);if(T.version>0&&H.__version!==T.version){an(H,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}let Ye={[Vs]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},Et={[jt]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Ae={[hu]:i.NEVER,[Ic]:i.ALWAYS,[uu]:i.LESS,[Cc]:i.LEQUAL,[du]:i.EQUAL,[Pc]:i.GEQUAL,[fu]:i.GREATER,[pu]:i.NOTEQUAL};function yt(T,v){if(v.type===Vn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Sn||v.magFilter===Ia||v.magFilter===to||v.magFilter===Ai||v.minFilter===Sn||v.minFilter===Ia||v.minFilter===to||v.minFilter===Ai)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ye[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ye[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ye[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Et[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Et[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ae[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==to&&v.minFilter!==Ai||v.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function vt(T,v){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",B),F(v));let ae=v.source,ne=f.get(ae);ne===void 0&&(ne={},f.set(ae,ne));let ge=ee(v);if(ge!==T.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[ge].usedTimes++;let ye=ne[T.__cacheKey];ye!==void 0&&(ne[T.__cacheKey].usedTimes--,ye.usedTimes===0&&X(v)),T.__cacheKey=ge,T.__webglTexture=ne[ge].texture}return H}function ot(T,v,H){return Math.floor(Math.floor(T/H)/v)}function Xt(T,v,H,ae){let ge=T.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,H,ae,v.data);else{ge.sort((I,K)=>I.start-K.start);let ye=0;for(let I=1;I<ge.length;I++){let K=ge[ye],Z=ge[I],me=K.start+K.count,le=ot(Z.start,v.width,4),fe=ot(K.start,v.width,4);Z.start<=me+1&&le===fe&&ot(Z.start+Z.count-1,v.width,4)===le?K.count=Math.max(K.count,Z.start+Z.count-K.start):(++ye,ge[ye]=Z)}ge.length=ye+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,K=ge.length;I<K;I++){let Z=ge[I],me=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),fe=me%v.width,Oe=Math.floor(me/v.width),et=le,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,fe,Oe,et,ue,H,ae,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Bt(T,v,H){let ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=i.TEXTURE_3D);let ne=vt(T,v),ge=v.source;t.bindTexture(ae,T.__webglTexture,i.TEXTURE0+H);let ye=n.get(ge);if(ge.version!==ye.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),He=v.colorSpace===wi?null:dt.getPrimaries(v.colorSpace),je=v.colorSpace===wi||ue===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=S(v.image,!1,s.maxTextureSize);$=Ge(v,$);let xe=r.convert(v.format,v.colorSpace),I=r.convert(v.type),K=A(v.internalFormat,xe,I,v.normalized,v.colorSpace,v.isVideoTexture);yt(ae,v);let Z,me=v.mipmaps,le=v.isVideoTexture!==!0,fe=ye.__version===void 0||ne===!0,Oe=ge.dataReady,et=E(v,$);if(v.isDepthTexture)K=y(v.format===Ti,v.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,K,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,K,$.width,$.height,0,xe,I,null));else if(v.isDataTexture)if(me.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,et,K,me[0].width,me[0].height);for(let ue=0,He=me.length;ue<He;ue++)Z=me[ue],le?Oe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,xe,I,Z.data):t.texImage2D(i.TEXTURE_2D,ue,K,Z.width,Z.height,0,xe,I,Z.data);v.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,et,K,$.width,$.height),Oe&&Xt(v,$,xe,I)):t.texImage2D(i.TEXTURE_2D,0,K,$.width,$.height,0,xe,I,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,K,me[0].width,me[0].height,$.depth);for(let ue=0,He=me.length;ue<He;ue++)if(Z=me[ue],v.format!==ei)if(xe!==null)if(le){if(Oe)if(v.layerUpdates.size>0){let je=zc(Z.width,Z.height,v.format,v.type);for(let be of v.layerUpdates){let Mt=Z.data.subarray(be*je/Z.data.BYTES_PER_ELEMENT,(be+1)*je/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,be,Z.width,Z.height,1,xe,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Z.width,Z.height,$.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,K,Z.width,Z.height,$.depth,0,Z.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Z.width,Z.height,$.depth,xe,I,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,K,Z.width,Z.height,$.depth,0,xe,I,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,et,K,me[0].width,me[0].height);for(let ue=0,He=me.length;ue<He;ue++)Z=me[ue],v.format!==ei?xe!==null?le?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,K,Z.width,Z.height,0,Z.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Oe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,xe,I,Z.data):t.texImage2D(i.TEXTURE_2D,ue,K,Z.width,Z.height,0,xe,I,Z.data)}else if(v.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,K,$.width,$.height,$.depth),Oe)if(v.layerUpdates.size>0){let ue=zc($.width,$.height,v.format,v.type);for(let He of v.layerUpdates){let je=$.data.subarray(He*ue/$.data.BYTES_PER_ELEMENT,(He+1)*ue/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,$.width,$.height,1,xe,I,je)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,xe,I,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,$.width,$.height,$.depth,0,xe,I,$.data);else if(v.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,et,K,$.width,$.height,$.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,xe,I,$.data)):t.texImage3D(i.TEXTURE_3D,0,K,$.width,$.height,$.depth,0,xe,I,$.data);else if(v.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,et,K,$.width,$.height);else{let ue=$.width,He=$.height;for(let je=0;je<et;je++)t.texImage2D(i.TEXTURE_2D,je,K,ue,He,0,xe,I,null),ue>>=1,He>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),$.parentNode!==ue){ue.appendChild($),d.add(v),ue.onpaint=He=>{let je=He.changedElements;for(let be of d)je.includes(be.image)&&(be.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let je=i.RGBA,be=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,be,Mt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&fe){let ue=Ze(me[0]);t.texStorage2D(i.TEXTURE_2D,et,K,ue.width,ue.height)}for(let ue=0,He=me.length;ue<He;ue++)Z=me[ue],le?Oe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,xe,I,Z):t.texImage2D(i.TEXTURE_2D,ue,K,xe,I,Z);v.generateMipmaps=!1}else if(le){if(fe){let ue=Ze($);t.texStorage2D(i.TEXTURE_2D,et,K,ue.width,ue.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,I,$)}else t.texImage2D(i.TEXTURE_2D,0,K,xe,I,$);w(v)&&v.mipmapsAutoUpdate===!0&&b(ae),ye.__version=ge.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function an(T,v,H){if(v.image.length!==6)return;let ae=vt(T,v),ne=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let ge=n.get(ne);if(ne.version!==ge.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);let ye=dt.getPrimaries(dt.workingColorSpace),Q=v.colorSpace===wi?null:dt.getPrimaries(v.colorSpace),$=v.colorSpace===wi||ye===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,K=[];for(let be=0;be<6;be++)!xe&&!I?K[be]=S(v.image[be],!0,s.maxCubemapSize):K[be]=I?v.image[be].image:v.image[be],K[be]=Ge(v,K[be]);let Z=K[0],me=r.convert(v.format,v.colorSpace),le=r.convert(v.type),fe=A(v.internalFormat,me,le,v.normalized,v.colorSpace),Oe=v.isVideoTexture!==!0,et=ge.__version===void 0||ae===!0,ue=ne.dataReady,He=E(v,Z);yt(i.TEXTURE_CUBE_MAP,v);let je;if(v.isDepthTexture){if(fe=y(v.format===Ti,v.type),et)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,Z.width,Z.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,Z.width,Z.height,0,me,le,null)}else if(xe){Oe&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,fe,Z.width,Z.height);for(let be=0;be<6;be++){je=K[be].mipmaps;for(let Mt=0;Mt<je.length;Mt++){let Ht=je[Mt];v.format!==ei?me!==null?Oe?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,Ht.width,Ht.height,me,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,fe,Ht.width,Ht.height,0,Ht.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,Ht.width,Ht.height,me,le,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,fe,Ht.width,Ht.height,0,me,le,Ht.data)}}}else{if(je=v.mipmaps,Oe&&et){je.length>0&&He++;let be=Ze(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,fe,be.width,be.height)}for(let be=0;be<6;be++)if(I){Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,K[be].width,K[be].height,me,le,K[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,K[be].width,K[be].height,0,me,le,K[be].data);for(let Mt=0;Mt<je.length;Mt++){let x=je[Mt].image[be].image;Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,x.width,x.height,me,le,x.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,fe,x.width,x.height,0,me,le,x.data)}}else{Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,me,le,K[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,me,le,K[be]);for(let Mt=0;Mt<je.length;Mt++){let Ht=je[Mt];Oe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,me,le,Ht.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,fe,me,le,Ht.image[be])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ge.__version=ne.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ct(T,v,H,ae,ne,ge){let ye=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),$=A(H.internalFormat,ye,Q,H.normalized,H.colorSpace),xe=n.get(v),I=n.get(H);if(I.__renderTarget=v,!xe.__hasExternalTextures){let K=Math.max(1,v.width>>ge),Z=Math.max(1,v.height>>ge);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,$,K,Z,v.depth,0,ye,Q,null):t.texImage2D(ne,ge,$,K,Z,0,ye,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Me(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,I.__webglTexture,0,wt(v)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,I.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(T,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ae=v.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,ge=y(v.stencilBuffer,ne),ye=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),ge,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ge,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,T)}else{let ae=v.textures;for(let ne=0;ne<ae.length;ne++){let ge=ae[ne],ye=r.convert(ge.format,ge.colorSpace),Q=r.convert(ge.type),$=A(ge.internalFormat,ye,Q,ge.normalized,ge.colorSpace);Me(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),$,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(T,v,H){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(v.depthTexture);ne.__renderTarget=v;let ge=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ne.__webglTexture||ge.width!==v.width||ge.height!==v.height)&&(ge.width=v.width,ge.height=v.height,v.depthTexture.needsUpdate=!0),ae?Ee(v.depthTexture,0):_e(v.depthTexture,0);let ye=ne.__webglTexture,Q=wt(v),$=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,xe=v.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===bi)Me(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,$,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,$,ye,0);else if(v.depthTexture.format===Ti)Me(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,$,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,$,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(T){let v=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ae=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=ae}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)zt(v.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?zt(v.__webglFramebuffer[0],T,0):zt(v.__webglFramebuffer,T,0);else if(H){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=i.createRenderbuffer(),bn(v.__webglDepthbuffer[ae],T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),bn(v.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(T,v,H){let ae=n.get(T);v!==void 0&&Ct(ae.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&kt(T)}function ln(T){let v=T.texture,H=n.get(T),ae=n.get(v);T.addEventListener("dispose",z),F(T);let ne=T.textures,ge=T.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=v.version,o.memory.textures++),ge){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let $=0;$<v.mipmaps.length;$++)H.__webglFramebuffer[Q][$]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Q=0,$=ne.length;Q<$;Q++){let xe=n.get(ne[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Me(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let $=ne[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let xe=r.convert($.format,$.colorSpace),I=r.convert($.type),K=A($.internalFormat,xe,I,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Z=wt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),bn(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),yt(i.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)Ct(H.__webglFramebuffer[Q][$],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else Ct(H.__webglFramebuffer[Q],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,$=ne.length;Q<$;Q++){let xe=ne[Q],I=n.get(xe),K=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,I.__webglTexture),yt(K,xe),Ct(H.__webglFramebuffer,T,xe,i.COLOR_ATTACHMENT0+Q,K,0),w(xe)&&b(K)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),yt(Q,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)Ct(H.__webglFramebuffer[$],T,v,i.COLOR_ATTACHMENT0,Q,$);else Ct(H.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Q,0);w(v)?b(Q):v.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&kt(T)}function O(T){let v=T.textures;for(let H=0,ae=v.length;H<ae;H++){let ne=v[H];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let ge=C(T),ye=n.get(ne).__webglTexture;t.bindTexture(ge,ye),b(ge),t.unbindTexture()}}}let cn=[];function at(T){if(T.samples>0){if(Me(T)===!1){let v=T.textures,H=T.width,ae=T.height,ne=i.COLOR_BUFFER_BIT,ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(T),Q=v.length>1;if(Q)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let I=n.get(v[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,ne,i.NEAREST),c===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&cn.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let I=n.get(v[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function wt(T){return Math.min(s.maxSamples,T.samples)}function Me(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ut(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Ge(T,v){let H=T.colorSpace,ae=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==wr&&H!==wi&&(dt.getTransfer(H)===bt?(ae!==ei||ne!==An)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",H)),v}function Ze(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=qe,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=Ie,this.setTexture2D=_e,this.setTexture2DArray=Pe,this.setTexture3D=ke,this.setTextureCube=Ee,this.rebindTextures=Dt,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Me,this.dispose=W}function nx(i,e){function t(n,s=wi){let r,o=dt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Rc)return i.RGB;if(n===ei)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Ha||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===oo||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Ka||n===ja||n===Qa||n===$a||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===fl||n===ao||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new li({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,M=typeof XRWebGLBinding<"u",m=new Zc,p={},S=t.getContextAttributes(),w=null,b=null,C=[],A=[],y=new De,E=null,F=null,P=new mn;P.viewport=new Lt;let B=new mn;B.viewport=new Lt;let z=[P,B],Y=new Ra,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let _e=C[ee];return _e===void 0&&(_e=new Zs,C[ee]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ee){let _e=C[ee];return _e===void 0&&(_e=new Zs,C[ee]=_e),_e.getGripSpace()},this.getHand=function(ee){let _e=C[ee];return _e===void 0&&(_e=new Zs,C[ee]=_e),_e.getHandSpace()};function j(ee){let _e=A.indexOf(ee.inputSource);if(_e===-1)return;let Pe=C[_e];Pe!==void 0&&(Pe.update(ee.inputSource,ee.frame,l||o),Pe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",oe);for(let ee=0;ee<C.length;ee++){let _e=A[ee];_e!==null&&(A[ee]=null,C[ee].disconnect(_e))}L=null,W=null,m.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,b=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),F!==null){let ee=F.camera;ee.fov=F.fov,ee.zoom=F.zoom,ee.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,ke=null,Ee=null;S.depth&&(Ee=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=S.stencil?Ti:bi,ke=S.stencil?gs:Qn);let Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ln(u.textureWidth,u.textureHeight,{format:ei,type:An,depthTexture:new Ei(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ln(f.framebufferWidth,f.framebufferHeight,{format:ei,type:An,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(ee){for(let _e=0;_e<ee.removed.length;_e++){let Pe=ee.removed[_e],ke=A.indexOf(Pe);ke>=0&&(A[ke]=null,C[ke].disconnect(Pe))}for(let _e=0;_e<ee.added.length;_e++){let Pe=ee.added[_e],ke=A.indexOf(Pe);if(ke===-1){for(let Ye=0;Ye<C.length;Ye++)if(Ye>=A.length){A.push(Pe),ke=Ye;break}else if(A[Ye]===null){A[Ye]=Pe,ke=Ye;break}if(ke===-1)break}let Ee=C[ke];Ee&&Ee.connect(Pe)}}function J(ee,_e){_e===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(_e.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let _e=ee.near,Pe=ee.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),Y.near=B.near=P.near=_e,Y.far=B.far=P.far=Pe,(L!==Y.near||W!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),L=Y.near,W=Y.far),Y.layers.mask=ee.layers.mask|6,P.layers.mask=Y.layers.mask&-5,B.layers.mask=Y.layers.mask&-3;let ke=ee.parent,Ee=Y.cameras;J(Y,ke);for(let Ye=0;Ye<Ee.length;Ye++)J(Ee[Ye],ke);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&ee.isPerspectiveCamera&&(F={camera:ee,fov:ee.fov,zoom:ee.zoom}),ie(ee,Y,ke)};function ie(ee,_e,Pe){Pe===null?ee.matrix.copy(_e.matrixWorld):(ee.matrix.copy(Pe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(_e.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(_e.projectionMatrix),ee.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ia*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(ee){return p[ee]};let re=null;function Ie(ee,_e){if(h=_e.getViewerPose(l||o),g=_e,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ke=!1;Pe.length!==Y.cameras.length&&(Y.cameras.length=0,ke=!0);for(let Ae=0;Ae<Pe.length;Ae++){let yt=Pe[Ae],vt=null;if(f!==null)vt=f.getViewport(yt);else{let Xt=d.getViewSubImage(u,yt);vt=Xt.viewport,Ae===0&&(e.setRenderTargetTextures(b,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(b))}let ot=z[Ae];ot===void 0&&(ot=new mn,ot.layers.enable(Ae),ot.viewport=new Lt,z[Ae]=ot),ot.matrix.fromArray(yt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(yt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(vt.x,vt.y,vt.width,vt.height),Ae===0&&(Y.matrix.copy(ot.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),ke===!0&&Y.cameras.push(ot)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Ae=d.getDepthInformation(Pe[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(Ee&&Ee.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<Pe.length;Ae++){let yt=Pe[Ae].camera;if(yt){let vt=p[yt];vt||(vt=new zr,p[yt]=vt);let ot=d.getCameraImage(yt);vt.sourceTexture=ot}}}}for(let Pe=0;Pe<C.length;Pe++){let ke=A[Pe],Ee=C[Pe];ke!==null&&Ee!==void 0&&Ee.update(ke,_e,l||o)}re&&re(ee,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let qe=new qu;qe.setAnimationLoop(Ie),this.setAnimationLoop=function(ee){re=ee},this.dispose=function(){}}},rx=new _t,nd=new Ke;nd.set(-1,0,0,0,1,0,0,0,1);function ox(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),w=S.envMap,b=S.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,e,t,n){let s={},r={};function o(S,w){let b=w.program;n.uniformBlockBinding(S,b,s[S.id])}function a(S,w){let b=s[S.id];b===void 0&&(g(S),b=c(S),s[S.id]=b,S.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(S,C);let A=e.render.frame;r[S.id]!==A&&(l(S),r[S.id]=A)}function c(S){let w=i.createBuffer(),b=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(S){let w=s[S.id],b=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,y=b.length;A<y;A++){let E=b[A];if(Array.isArray(E))for(let F=0,P=E.length;F<P;F++)h(E[F],A,F,C);else h(E,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,w,b,C){if(u(S,w,b,C)===!0){let A=S.__offset,y=S.value;if(Array.isArray(y)){let E=0;for(let F=0;F<y.length;F++){let P=y[F],B=M(P,!0);d(P,S.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function d(S,w,b){typeof S=="number"||typeof S=="boolean"?w[b]=S:S.isMatrix3?(w[b]=S.elements[0],w[b+1]=S.elements[1],w[b+2]=S.elements[2],w[b+3]=0,w[b+4]=S.elements[3],w[b+5]=S.elements[4],w[b+6]=S.elements[5],w[b+7]=0,w[b+8]=S.elements[6],w[b+9]=S.elements[7],w[b+10]=S.elements[8],w[b+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-b),b):S.toArray(w,b)}function u(S,w,b,C){let A=S.value,y=w+"_"+b;if(Array.isArray(A)){C[y]===void 0&&(C[y]=[]);let E=C[y],F=!1;for(let P=0;P<A.length;P++)f(A[P],E,P)===!0&&(F=!0);return F}return f(A,C,y)}function f(S,w,b){if(w[b]===void 0)return typeof S=="number"||typeof S=="boolean"?w[b]=S:ArrayBuffer.isView(S)?w[b]=S.slice():w[b]=S.clone(),!0;{let C=w[b];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function g(S){let w=S.uniforms,b=0,C=16;for(let y=0,E=w.length;y<E;y++){let F=Array.isArray(w[y])?w[y]:[w[y]];for(let P=0,B=F.length;P<B;P++){let z=F[P],Y=Array.isArray(z.value)?z.value:[z.value],L=Array.isArray(w[y])||Array.isArray(z.value),W=b;for(let X=0,oe=Y.length;X<oe;X++){let J=Y[X],ie=M(J,L),re=b%C,Ie=re%ie.boundary,qe=re+Ie;b+=Ie,qe!==0&&C-qe<ie.storage&&(b+=C-qe),X===0&&(W=b),b+=ie.storage}let j=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new j((b-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}let A=b%C;return A>0&&(b+=C-A),S.__size=b,S.__cache={},this}function M(S,w){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let w=S.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:p}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function cx(){return hi===null&&(hi=new Nr(lx,16,16,Ji,$n),hi.name="DFG_LUT",hi.minFilter=Sn,hi.magFilter=Sn,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var yl=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=f,m=new Set([Ba,Oa,Fa]),p=new Set([An,Qn,lr,gs,Da,Na]),S=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},C=null,A=null,y=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,z=null,Y=null,L=null,W=null;this._outputColorSpace=pn;let j=0,X=0,oe=null,J=-1,ie=null,re=new Lt,Ie=new Lt,qe=null,ee=new Qe(0),_e=0,Pe=t.width,ke=t.height,Ee=1,Ye=null,Et=null,Ae=new Lt(0,0,Pe,ke),yt=new Lt(0,0,Pe,ke),vt=!1,ot=new Vi,Xt=new la,Bt=!1,an=!1,Ct=new _t,bn=new D,zt=new Lt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function ln(){return oe===null?Ee:1}let O=n;function cn(_,N){return t.getContext(_,N)}let at,wt,Me,Ut,Ge,Ze,T,v,H,ae,ne,ge,ye,Q,$,xe,I,K,Z,me,le,fe,Oe;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let N="webgl2";if(O=cn(N,_),O===null)throw cn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(_){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Je("WebGLRenderer: "+_.message),_}function et(){at=new Mm(O),at.init(),le=new nx(O,at),wt=new cm(O,at,e,le),Me=new ex(O,at),wt.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),Y=O.createFramebuffer(),L=O.createFramebuffer(),W=O.createFramebuffer(),Ut=new bm(O),Ge=new kg,Ze=new tx(O,at,Me,Ge,wt,le,Ut),T=new vm(P),v=new Af(O),fe=new am(O,v),H=new Sm(O,v,Ut,fe),ae=new Am(O,H,v,fe,Ut),K=new Em(O,wt,Ze),$=new hm(Ge),ne=new zg(P,T,at,wt,fe,$),ge=new ox(P,Ge),ye=new Gg,Q=new Zg(at),I=new om(P,T,Me,ae,g,c),xe=new $g(P,ae,wt),Oe=new ax(O,Ut,wt,Me),Z=new lm(O,at,Ut),me=new _m(O,at,Ut),Ut.programs=ne.programs,P.capabilities=wt,P.extensions=at,P.properties=Ge,P.renderLists=ye,P.shadowMap=xe,P.state=Me,P.info=Ut}M!==An&&(F=new wm(M,t.width,t.height,a,s,r));let ue=new Jc(P,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let _=at.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=at.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(_){_!==void 0&&(Ee=_,this.setSize(Pe,ke,!1))},this.getSize=function(_){return _.set(Pe,ke)},this.setSize=function(_,N,q=!0){if(ue.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=_,ke=N,t.width=Math.floor(_*Ee),t.height=Math.floor(N*Ee),q===!0&&(t.style.width=_+"px",t.style.height=N+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(Pe*Ee,ke*Ee).floor()},this.setDrawingBufferSize=function(_,N,q){Pe=_,ke=N,Ee=q,t.width=Math.floor(_*q),t.height=Math.floor(N*q),this.setViewport(0,0,_,N)},this.setEffects=function(_){if(M===An){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let N=0;N<_.length;N++)if(_[N].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(re)},this.getViewport=function(_){return _.copy(Ae)},this.setViewport=function(_,N,q,G){_.isVector4?Ae.set(_.x,_.y,_.z,_.w):Ae.set(_,N,q,G),Me.viewport(re.copy(Ae).multiplyScalar(ln()).round())},this.getScissor=function(_){return _.copy(yt)},this.setScissor=function(_,N,q,G){_.isVector4?yt.set(_.x,_.y,_.z,_.w):yt.set(_,N,q,G),Me.scissor(Ie.copy(yt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(_){Me.setScissorTest(vt=_)},this.setOpaqueSort=function(_){Ye=_},this.setTransparentSort=function(_){Et=_},this.getClearColor=function(_){return _.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,q=!0){let G=0;if(_){let V=!1;if(oe!==null){let Se=oe.texture.format;V=m.has(Se)}if(V){let Se=oe.texture.type,Le=p.has(Se),ve=I.getClearColor(),Re=I.getClearAlpha(),Be=ve.r,$e=ve.g,ht=ve.b;Le?(S[0]=Be,S[1]=$e,S[2]=ht,S[3]=Re,O.clearBufferuiv(O.COLOR,0,S)):(w[0]=Be,w[1]=$e,w[2]=ht,w[3]=Re,O.clearBufferiv(O.COLOR,0,w))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),z=_},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I.dispose(),ye.dispose(),Q.dispose(),Ze.dispose(),Ge.dispose(),T.dispose(),ae.dispose(),H.dispose(),fe.dispose(),Oe.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",he),ue.removeEventListener("sessionend",pe),ze.stop()};function He(_){_.preventDefault(),Dc("WebGLRenderer: Context Lost."),B=!0}function je(){Dc("WebGLRenderer: Context Restored."),B=!1;let _=Ut.autoReset,N=xe.enabled,q=xe.autoUpdate,G=xe.needsUpdate,V=xe.type;et(),Ut.autoReset=_,xe.enabled=N,xe.autoUpdate=q,xe.needsUpdate=G,xe.type=V}function be(_){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Mt(_){let N=_.target;N.removeEventListener("dispose",Mt),Ht(N)}function Ht(_){x(_),Ge.remove(_)}function x(_){let N=Ge.get(_).programs;N!==void 0&&(N.forEach(function(q){ne.releaseProgram(q)}),_.isShaderMaterial&&ne.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,q,G,V,Se){N===null&&(N=kt);let Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,ve=As(_,N,q,G,V);Me.setMaterial(G,Le);let Re=q.index,Be=1;if(G.wireframe===!0){if(Re=H.getWireframeAttribute(q),Re===void 0)return;Be=2}let $e=q.drawRange,ht=q.attributes.position,Ne=$e.start*Be,ut=($e.start+$e.count)*Be;Se!==null&&(Ne=Math.max(Ne,Se.start*Be),ut=Math.min(ut,(Se.start+Se.count)*Be)),Re!==null?(Ne=Math.max(Ne,0),ut=Math.min(ut,Re.count)):ht!=null&&(Ne=Math.max(Ne,0),ut=Math.min(ut,ht.count));let Gt=ut-Ne;if(Gt<0||Gt===1/0)return;fe.setup(V,G,ve,q,Re);let Rt,Tt=Z;if(Re!==null&&(Rt=v.get(Re),Tt=me,Tt.setIndex(Rt)),V.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*ln()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(V.isLine){let hn=G.linewidth;hn===void 0&&(hn=1),Me.setLineWidth(hn*ln()),V.isLineSegments?Tt.setMode(O.LINES):V.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else V.isPoints?Tt.setMode(O.POINTS):V.isSprite&&Tt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let hn=V._multiDrawStarts,Ue=V._multiDrawCounts,Mn=V._multiDrawCount,St=Re?v.get(Re).bytesPerElement:1,ns=Ge.get(G).currentProgram.getUniforms();for(let un=0;un<Mn;un++)ns.setValue(O,"_gl_DrawID",un),Tt.render(hn[un]/St,Ue[un])}else if(V.isInstancedMesh)Tt.renderInstances(Ne,Gt,V.count);else if(q.isInstancedBufferGeometry){let hn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ue=Math.min(q.instanceCount,hn);Tt.renderInstances(Ne,Gt,Ue)}else Tt.render(Ne,Gt)};function U(_,N,q,G){z!==null&&_.isNodeMaterial&&z.setObject(G,_),Bt===!0&&$.setState(_,q,!1),_.transparent===!0&&_.side===En&&_.forceSinglePass===!1?(_.side=on,_.needsUpdate=!0,Bn(_,N,G),_.side=Zi,_.needsUpdate=!0,Bn(_,N,G),_.side=En):Bn(_,N,G)}this.compile=function(_,N,q=null){q===null&&(q=_),z!==null&&z.renderStart(_,N,q),A=Q.get(q),A.init(N),E.push(A),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),_!==q&&_.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),an=this.localClippingEnabled,Bt=$.init(this.clippingPlanes,an),Bt===!0&&$.setGlobalState(this.clippingPlanes,N),z!==null&&xe.render(A.state.shadowsArray,q,N);let G=new Set;return _.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Se=V.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let ve=Se[Le];U(ve,q,N,V),G.add(ve)}else U(Se,q,N,V),G.add(Se)}),A=E.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(_,N,q=null){let G=this.compile(_,N,q);return new Promise(V=>{function Se(){if(G.forEach(function(Le){let Re=Ge.get(Le).currentProgram;(Re===void 0||Re.isReady())&&G.delete(Le)}),G.size===0){V(_);return}setTimeout(Se,10)}at.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let te=null;function ce(_){te&&te(_)}function he(){ze.stop()}function pe(){ze.start()}let ze=new qu;ze.setAnimationLoop(ce),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(_){te=_,ue.setAnimationLoop(_),_===null?ze.stop():ze.start()},ue.addEventListener("sessionstart",he),ue.addEventListener("sessionend",pe),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;z!==null&&z.renderStart(_,N);let q=ue.enabled===!0&&ue.isPresenting===!0,G=F!==null&&(oe===null||q)&&F.begin(P,oe);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(N),N=ue.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,N,oe),A=Q.get(_,E.length),A.init(N),A.state.textureUnits=Ze.getTextureUnits(),E.push(A),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Xt.setFromArrayCamera(N):ot.setFromProjectionMatrix(Ct,kn,N.reversedDepth),an=this.localClippingEnabled,Bt=$.init(this.clippingPlanes,an),C=ye.get(_,y.length),C.init(),y.push(C),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Le=P.xr.getDepthSensingMesh();Le!==null&&nt(Le,N,-1/0,P.sortObjects)}nt(_,N,0,P.sortObjects),C.finish(),z!==null&&z.updateLights(A.state.lightsArray),P.sortObjects===!0&&C.sort(Ye,Et),Dt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Dt&&I.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&$.beginShadows();let V=A.state.shadowsArray;if(xe.render(V,_,N),Bt===!0&&$.endShadows(),(G&&F.hasRenderPass())===!1){let Le=C.opaque,ve=C.transmissive;if(A.setupLights(),N.isArrayCamera){let Re=N.cameras;if(ve.length>0)for(let Be=0,$e=Re.length;Be<$e;Be++){let ht=Re[Be];ft(Le,ve,_,ht)}Dt&&I.render(_);for(let Be=0,$e=Re.length;Be<$e;Be++){let ht=Re[Be];ct(C,_,ht,ht.viewport)}}else ve.length>0&&ft(Le,ve,_,N),Dt&&I.render(_),ct(C,_,N)}oe!==null&&X===0&&(Ze.updateMultisampleRenderTarget(oe),Ze.updateRenderTargetMipmap(oe)),G&&F.end(P),_.isScene===!0&&_.onAfterRender(P,_,N),fe.resetDefaultState(),J=-1,ie=null,E.pop(),E.length>0?(A=E[E.length-1],Ze.setTextureUnits(A.state.textureUnits),Bt===!0&&$.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,z!==null&&z.renderEnd()};function nt(_,N,q,G){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)A.pushLight(_),_.castShadow&&A.pushShadow(_);else if(_.isSprite){let Le=N.isArrayCamera?Xt:ot;if(!_.frustumCulled||_.intersectsFrustum(Le)){G&&zt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ct);let ve=ae.update(_),Re=_.material;Re.visible&&C.push(_,ve,Re,q,zt.z,null,N)}}else if(_.isMesh||_.isLine||_.isPoints){let Le=N.isArrayCamera?Xt:ot;if(!_.frustumCulled||_.intersectsFrustum(Le)){let ve=ae.update(_),Re=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),zt.copy(_.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),zt.copy(ve.boundingSphere.center)),zt.applyMatrix4(_.matrixWorld).applyMatrix4(Ct)),Array.isArray(Re)){let Be=ve.groups;for(let $e=0,ht=Be.length;$e<ht;$e++){let Ne=Be[$e],ut=Re[Ne.materialIndex];ut&&ut.visible&&C.push(_,ve,ut,q,zt.z,Ne,N)}}else Re.visible&&C.push(_,ve,Re,q,zt.z,null,N)}}}let Se=_.children;for(let Le=0,ve=Se.length;Le<ve;Le++)nt(Se[Le],N,q,G)}function ct(_,N,q,G){let{opaque:V,transmissive:Se,transparent:Le}=_;A.setupLightsView(q),Bt===!0&&$.setGlobalState(P.clippingPlanes,q),G&&Me.viewport(re.copy(G)),V.length>0&&lt(V,N,q),Se.length>0&&lt(Se,N,q),Le.length>0&&lt(Le,N,q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ft(_,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Ne=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Ln(1,1,{generateMipmaps:!0,type:Ne?$n:An,minFilter:Ai,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Se=A.state.transmissionRenderTarget[G.id],Le=G.viewport||re;Se.setSize(Le.z*P.transmissionResolutionScale,Le.w*P.transmissionResolutionScale);let ve=P.getRenderTarget(),Re=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(Se),P.getClearColor(ee),_e=P.getClearAlpha(),_e<1&&P.setClearColor(16777215,.5),P.clear(),Dt&&I.render(q);let $e=P.toneMapping;P.toneMapping=ci;let ht=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Bt===!0&&$.setGlobalState(P.clippingPlanes,G),lt(_,q,G),Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ut=0,Gt=N.length;ut<Gt;ut++){let Rt=N[ut],{object:Tt,geometry:hn,material:Ue,group:Mn}=Rt;if(Ue.side===En&&Tt.layers.test(G.layers)){let St=Ue.side;Ue.side=on,Ue.needsUpdate=!0,pt(Tt,q,G,hn,Ue,Mn),Ue.side=St,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se))}P.setRenderTarget(ve,Re,Be),P.setClearColor(ee,_e),ht!==void 0&&(G.viewport=ht),P.toneMapping=$e}function lt(_,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,Se=_.length;V<Se;V++){let Le=_[V],{object:ve,geometry:Re,group:Be}=Le,$e=Le.material;$e.allowOverride===!0&&G!==null&&($e=G),ve.layers.test(q.layers)&&pt(ve,N,q,Re,$e,Be)}}function pt(_,N,q,G,V,Se){z!==null&&V.isNodeMaterial&&z.setObject(_,V),_.onBeforeRender(P,N,q,G,V,Se),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),V.onBeforeRender(P,N,q,G,_,Se),V.transparent===!0&&V.side===En&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,P.renderBufferDirect(q,N,G,V,_,Se),V.side=Zi,V.needsUpdate=!0,P.renderBufferDirect(q,N,G,V,_,Se),V.side=En):P.renderBufferDirect(q,N,G,V,_,Se),_.onAfterRender(P,N,q,G,V,Se)}function en(_){let N=0;for(let q of _)q.texture!==null&&N++;return N}function Bn(_,N,q){N.isScene!==!0&&(N=kt);let G=Ge.get(_),V=A.state.lights,Se=A.state.shadowsArray,Le=V.state.version,ve=ne.getParameters(_,V.state,Se,N,q,A.state.lightProbeGridArray),Re=ne.getProgramCacheKey(ve),Be=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let $e=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=T.get(_.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,Be===void 0&&(_.addEventListener("dispose",Mt),Be=new Map,G.programs=Be,G.programVariants=new Map);let ht=Be.get(Re);if(ht!==void 0){if(G.currentProgram===ht&&G.lightsStateVersion===Le)return pi(_,ve),ht}else ve.uniforms=ne.getUniforms(_),z!==null&&_.isNodeMaterial&&z.build(_,q,ve),_.onBeforeCompile(ve,P),ht=ne.acquireProgram(ve,Re),Be.set(Re,ht),G.uniforms=ve.uniforms;let Ne=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ne.clippingPlanes=$.uniform),pi(_,ve),G.needsLights=Rn(_),G.lightsStateVersion=Le,G.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.sunLights.value=V.state.sun,Ne.sunLightShadows.value=V.state.sunShadow,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.sunShadowMatrix.value=V.state.sunShadowMatrix,Ne.sunShadowCascade.value=V.state.sunShadowCascade,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=en(A.state.lightProbeGridArray),G.currentProgram=ht,G.uniformsList=null,ht}function ii(_,N,q,G,V){let Se=Ge.get(_),Le=Se.currentProgram.id+","+G+","+V,ve=Se.programVariants.get(Le);return ve===void 0?(ve=Bn(_,N,q),Se.programVariants.set(Le,ve)):(Se.currentProgram=ve,Se.uniformsList=null,Se.outputColorSpace=G,Se.toneMapping=V),ve}function fi(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=cr.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function pi(_,N){let q=Ge.get(_);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function As(_,N,q,G,V){N.isScene!==!0&&(N=kt),Ze.resetTextureUnits();let Se=N.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ve=oe===null?P.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:dt.workingColorSpace,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Be=T.get(G.envMap||Le,Re),$e=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ht=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,Gt=!!q.morphAttributes.color,Rt=ci;G.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let Tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,hn=Tt!==void 0?Tt.length:0,Ue=Ge.get(G),Mn=A.state.lights;if(Bt===!0&&(an===!0||_!==ie)){let Nt=_===ie&&G.id===J;$.setState(G,_,Nt)}let St=!1,ns=!1;G.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Mn.state.version||V.isBatchedMesh&&Ue.batching===!1||!V.isBatchedMesh&&Ue.batching===!0||V.isBatchedMesh&&Ue.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ue.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ue.instancing===!1||!V.isInstancedMesh&&Ue.instancing===!0||V.isSkinnedMesh&&Ue.skinning===!1||!V.isSkinnedMesh&&Ue.skinning===!0||V.isInstancedMesh&&Ue.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ue.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ue.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ue.instancingMorph===!1&&V.morphTexture!==null||Ue.envMap!==Be||G.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==$.numPlanes||Ue.numIntersection!==$.numIntersection)||Ue.vertexAlphas!==$e||Ue.vertexTangents!==ht||Ue.morphTargets!==Ne||Ue.morphNormals!==ut||Ue.morphColors!==Gt||Ue.morphTargetsCount!==hn||Ue.numLightProbeGrids!==en(A.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==ve||Ue.toneMapping!==Rt)&&(ns=!0):(St=!0,Ue.__version=G.version);let un=Ue.currentProgram;(St===!0||ns===!0)&&(un=ns===!0?ii(G,N,V,ve,Rt):Bn(G,N,V),z&&G.isNodeMaterial&&z.onUpdateProgram(G,un,Ue));let bo=!1,Ni=!1,is=!1,xt=un.getUniforms(),tn=Ue.uniforms;if(Me.useProgram(un.program)&&(bo=!0,Ni=!0,is=!0),G.id!==J&&(J=G.id,Ni=!0),bo||ie!==_){Me.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),xt.setValue(O,"projectionMatrix",_.projectionMatrix),xt.setValue(O,"viewMatrix",_.matrixWorldInverse);let Jt=xt.map.cameraPosition;Jt!==void 0&&Jt.setValue(O,bn.setFromMatrixPosition(_.matrixWorld)),wt.logarithmicDepthBuffer&&xt.setValue(O,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xt.setValue(O,"isOrthographic",_.isOrthographicCamera===!0),ie!==_&&(ie=_,Ni=!0,is=!0)}if(Ue.needsLights&&(Mn.state.sunShadowMap.length>0&&xt.setValue(O,"sunShadowMap",Mn.state.sunShadowMap,Ze),Mn.state.directionalShadowMap.length>0&&xt.setValue(O,"directionalShadowMap",Mn.state.directionalShadowMap,Ze),Mn.state.spotShadowMap.length>0&&xt.setValue(O,"spotShadowMap",Mn.state.spotShadowMap,Ze),Mn.state.pointShadowMap.length>0&&xt.setValue(O,"pointShadowMap",Mn.state.pointShadowMap,Ze)),V.isSkinnedMesh){xt.setOptional(O,V,"bindMatrix"),xt.setOptional(O,V,"bindMatrixInverse");let Nt=V.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),xt.setValue(O,"boneTexture",Nt.boneTexture,Ze))}V.isBatchedMesh&&(xt.setOptional(O,V,"batchingTexture"),xt.setValue(O,"batchingTexture",V._matricesTexture,Ze),xt.setOptional(O,V,"batchingIdTexture"),xt.setValue(O,"batchingIdTexture",V._indirectTexture,Ze),xt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&xt.setValue(O,"batchingColorTexture",V._colorsTexture,Ze));let qn=q.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&K.update(V,q,un),(Ni||Ue.receiveShadow!==V.receiveShadow)&&(Ue.receiveShadow=V.receiveShadow,xt.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(tn.envMapIntensity.value=N.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=cx()),Ni){if(xt.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&_o(tn,is),Se&&G.fog===!0&&ge.refreshFogUniforms(tn,Se),ge.refreshMaterialUniforms(tn,G,Ee,ke,A.state.transmissionRenderTarget[_.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Nt=b,Jt=0;for(let mi of A.state.lightProbeGridArray)mi.texture!==null&&(Nt.textures[Jt]=mi.texture,Nt.min[Jt]=mi.boundingBox.min,Nt.max[Jt]=mi.boundingBox.max,Nt.resolution[Jt]=mi.resolution,Jt++);for(let mi in Nt)Nt[mi].length=Jt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution}cr.upload(O,fi(Ue),tn,Ze)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(cr.upload(O,fi(Ue),tn,Ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xt.setValue(O,"center",V.center),xt.setValue(O,"modelViewMatrix",V.modelViewMatrix),xt.setValue(O,"normalMatrix",V.normalMatrix),xt.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Nt=G.uniformsGroups;for(let Jt=0,mi=Nt.length;Jt<mi;Jt++){let ah=Nt[Jt];Oe.update(ah,un),Oe.bind(ah,un)}}return un}function _o(_,N){_.ambientLightColor.needsUpdate=N,_.lightProbe.needsUpdate=N,_.sunLights.needsUpdate=N,_.sunLightShadows.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function Rn(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(_,N,q){let G=Ge.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ge.get(_.texture).__webglTexture=N,Ge.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let q=Ge.get(_);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(_,N=0,q=0){oe=_,j=N,X=q;let G=null,V=!1,Se=!1;if(_){let ve=Ge.get(_);if(ve.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),re.copy(_.viewport),Ie.copy(_.scissor),qe=_.scissorTest,Me.viewport(re),Me.scissor(Ie),Me.setScissorTest(qe),J=-1;return}else if(ve.__webglFramebuffer===void 0)Ze.setupRenderTarget(_);else if(ve.__hasExternalTextures)Ze.rebindTextures(_,Ge.get(_.texture).__webglTexture,Ge.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let $e=_.depthTexture;if(ve.__boundDepthTexture!==$e){if($e!==null&&Ge.has($e)&&(_.width!==$e.image.width||_.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(_)}}let Re=_.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);let Be=Ge.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?G=Be[N][q]:G=Be[N],V=!0):_.samples>0&&Ze.useMultisampledRTT(_)===!1?G=Ge.get(_).__webglMultisampledFramebuffer:Array.isArray(Be)?G=Be[q]:G=Be,re.copy(_.viewport),Ie.copy(_.scissor),qe=_.scissorTest}else re.copy(Ae).multiplyScalar(Ee).floor(),Ie.copy(yt).multiplyScalar(Ee).floor(),qe=vt;if(q!==0&&(G=Y),Me.bindFramebuffer(O.FRAMEBUFFER,G)&&Me.drawBuffers(_,G),Me.viewport(re),Me.scissor(Ie),Me.setScissorTest(qe),V){let ve=Ge.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,q)}else if(Se){let ve=N;for(let Re=0;Re<_.textures.length;Re++){let Be=Ge.get(_.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,Be.__webglTexture,q,ve)}}else if(_!==null&&q!==0){let ve=Ge.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,q)}J=-1};function ts(_){let N=Ge.get(_);return(N.__readFormat!==_.format||N.__readType!==_.type)&&(N.__readFormat=_.format,N.__readType=_.type,N.__formatReadable=wt.textureFormatReadable(_.format),N.__typeReadable=wt.textureTypeReadable(_.type)),N}this.readRenderTargetPixels=function(_,N,q,G,V,Se,Le,ve=0){if(!(_&&_.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re){Me.bindFramebuffer(O.FRAMEBUFFER,Re);try{let Be=_.textures[ve],$e=Be.format,ht=Be.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let Ne=ts(Be);if(Ne.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-G&&q>=0&&q<=_.height-V&&O.readPixels(N,q,G,V,le.convert($e),le.convert(ht),Se)}finally{let Be=oe!==null?Ge.get(oe).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(_,N,q,G,V,Se,Le,ve=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re)if(N>=0&&N<=_.width-G&&q>=0&&q<=_.height-V){Me.bindFramebuffer(O.FRAMEBUFFER,Re);let Be=_.textures[ve],$e=Be.format,ht=Be.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let Ne=ts(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,Se.byteLength,O.STREAM_READ),O.readPixels(N,q,G,V,le.convert($e),le.convert(ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Gt=oe!==null?Ge.get(oe).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Gt);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await yu(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Se),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(Rt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,q=0){let G=Math.pow(2,-q),V=Math.floor(_.image.width*G),Se=Math.floor(_.image.height*G),Le=N!==null?N.x:0,ve=N!==null?N.y:0;Ze.setTexture2D(_,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Le,ve,V,Se),Me.unbindTexture()},this.copyTextureToTexture=function(_,N,q=null,G=null,V=0,Se=0){let Le,ve,Re,Be,$e,ht,Ne,ut,Gt,Rt=_.isCompressedTexture?_.mipmaps[Se]:_.image;if(q!==null)Le=q.max.x-q.min.x,ve=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,$e=q.min.y,ht=q.isBox3?q.min.z:0;else{let xt=Math.pow(2,-V);Le=Math.floor(Rt.width*xt),ve=Math.floor(Rt.height*xt),_.isDataArrayTexture?Re=Rt.depth:_.isData3DTexture?Re=Math.floor(Rt.depth*xt):Re=1,Be=0,$e=0,ht=0}G!==null?(Ne=G.x,ut=G.y,Gt=G.z):(Ne=0,ut=0,Gt=0);let Tt=le.convert(N.format),hn=le.convert(N.type),Ue;N.isData3DTexture?(Ze.setTexture3D(N,0),Ue=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ze.setTexture2DArray(N,0),Ue=O.TEXTURE_2D_ARRAY):(Ze.setTexture2D(N,0),Ue=O.TEXTURE_2D),Me.activeTexture(O.TEXTURE0),Me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),Me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Me.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Mn=Me.getParameter(O.UNPACK_ROW_LENGTH),St=Me.getParameter(O.UNPACK_IMAGE_HEIGHT),ns=Me.getParameter(O.UNPACK_SKIP_PIXELS),un=Me.getParameter(O.UNPACK_SKIP_ROWS),bo=Me.getParameter(O.UNPACK_SKIP_IMAGES);Me.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),Me.pixelStorei(O.UNPACK_SKIP_ROWS,$e),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let Ni=_.isDataArrayTexture||_.isData3DTexture,is=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let xt=Ge.get(_),tn=Ge.get(N),qn=Ge.get(xt.__renderTarget),Nt=Ge.get(tn.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,qn.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Jt=0;Jt<Re;Jt++)Ni&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(_).__webglTexture,V,ht+Jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,Se,Gt+Jt)),O.blitFramebuffer(Be,$e,Be+Le,$e+ve,Ne,ut,Ne+Le,ut+ve,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||_.isRenderTargetTexture||Ge.has(_)){let xt=Ge.get(_),tn=Ge.get(N);Me.bindFramebuffer(O.READ_FRAMEBUFFER,L),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let qn=0;qn<Re;qn++)Ni?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,V,ht+qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,V),is?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tn.__webglTexture,Se,Gt+qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tn.__webglTexture,Se),V!==0?O.blitFramebuffer(Be,$e,Be+Le,$e+ve,Ne,ut,Ne+Le,ut+ve,O.COLOR_BUFFER_BIT,O.NEAREST):is?O.copyTexSubImage3D(Ue,Se,Ne,ut,Gt+qn,Be,$e,Le,ve):O.copyTexSubImage2D(Ue,Se,Ne,ut,Be,$e,Le,ve);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else is?_.isDataTexture||_.isData3DTexture?O.texSubImage3D(Ue,Se,Ne,ut,Gt,Le,ve,Re,Tt,hn,Rt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ue,Se,Ne,ut,Gt,Le,ve,Re,Tt,Rt.data):O.texSubImage3D(Ue,Se,Ne,ut,Gt,Le,ve,Re,Tt,hn,Rt):_.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Se,Ne,ut,Le,ve,Tt,hn,Rt.data):_.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Se,Ne,ut,Rt.width,Rt.height,Tt,Rt.data):O.texSubImage2D(O.TEXTURE_2D,Se,Ne,ut,Le,ve,Tt,hn,Rt);Me.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,ns),Me.pixelStorei(O.UNPACK_SKIP_ROWS,un),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,bo),Se===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(_){Ge.get(_).__webglFramebuffer===void 0&&Ze.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ze.setTextureCube(_,0):_.isData3DTexture?Ze.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ze.setTexture2DArray(_,0):Ze.setTexture2D(_,0),Me.unbindTexture()},this.resetState=function(){j=0,X=0,oe=null,Me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var po=new D;function Wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;po.copy(e),po[n]=0,po.normalize();let l=.5*o/(o+a),h=1-po.angleTo(i)/c;return Math.sign(po[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Sl=class i extends rn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,M=new D,m=.5/o;for(let p=0,S=0;p<d.length;p+=3,S+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:M.set(1,0,0),f[S+0]=Wn(M,l,"z","y",r,n),f[S+1]=1-Wn(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),f[S+0]=1-Wn(M,l,"z","y",r,n),f[S+1]=1-Wn(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),f[S+0]=1-Wn(M,l,"x","z",r,e),f[S+1]=Wn(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),f[S+0]=1-Wn(M,l,"x","z",r,e),f[S+1]=1-Wn(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),f[S+0]=1-Wn(M,l,"x","y",r,e),f[S+1]=1-Wn(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),f[S+0]=Wn(M,l,"x","y",r,e),f[S+1]=1-Wn(M,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Kc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new nn;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=id(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][u]);let g=id(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function id(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new In(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let M=h.getComponent(u,g);a.setComponent(u+d,g,M)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var sd="data:image/webp;base64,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";var Te=Math.PI,Pi=new URLSearchParams(location.search),$i=Pi.has("stop"),Ce={paper:15919832,green:2309423,greenMid:4156242,blue:4155560,red:13124654,yellow:15318591,ink:2369579,white:16052712,cream:15722454,hop:8367690,hopDark:5209908,malt:14268282},ux=document.getElementById("scene"),di=new yl({canvas:ux,antialias:!0,powerPreference:"high-performance"});di.setPixelRatio(Math.min(window.devicePixelRatio||1,2));di.shadowMap.enabled=!0;di.shadowMap.type=ds;di.toneMapping=eo;di.toneMappingExposure=.92;var Tn=new Js;Tn.background=new Qe(Ce.paper);Tn.fog=new Ir(Ce.paper,38,78);function dx(){let i=new Js,e=(s,r=1)=>new Gn({color:new Qe(s).multiplyScalar(r),side:on}),t=new sn(new rn(40,20,40),[e(3881527),e(3881527),e(7828331),e(10327946),e(4999751),e(3820355)]);t.position.y=6,i.add(t);let n=(s,r,o,a,c,l,h=16777215)=>{let d=new sn(new Nn(s,r),new Gn({color:new Qe(h).multiplyScalar(l),side:En}));d.position.set(o,a,c),d.lookAt(0,3,0),i.add(d)};return n(3.2,14,-9,6,19.5,5.5,16774368),n(1.8,14,1.5,6,19.8,5),n(2.4,14,11,6,19,3.2,15134719),n(2.6,14,-19.5,6,4,4.5),n(2,14,19.5,6,-3,3),n(22,2.2,0,15.8,6,5,16773336),n(22,1.4,0,15.8,-8,3),n(7,8,0,7,-19.5,2.2,13624302),i}Tn.environment=new hr(di).fromScene(dx(),.015).texture;Tn.environmentIntensity=1;var Qi=new mn(42,1,.1,200);Tn.add(new Jr(16775406,11774874,.9));var es=new nr(16774630,2.3);es.position.set(-10,17,14);es.castShadow=!0;es.shadow.mapSize.set(2048,2048);Object.assign(es.shadow.camera,{left:-27,right:27,top:15,bottom:-11,near:1,far:55});es.shadow.bias=-5e-4;es.shadow.normalBias=.035;es.shadow.radius=4;Tn.add(es);var cd=new nr(14674431,.35);cd.position.set(14,6,16);Tn.add(cd);var ni=i=>()=>((i=i*16807%2147483647)-1)/2147483646;function Wt(i,e,t,{repeat:n=[1,1],srgb:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new Or(r);return o.wrapS=o.wrapT=Vs,o.repeat.set(n[0],n[1]),s&&(o.colorSpace=pn),o.anisotropy=8,o}var rt={};rt.brushed=Wt(512,512,(i,e,t)=>{i.fillStyle="#9a9a9a",i.fillRect(0,0,e,t);let n=ni(11);for(let s=0;s<3400;s++){let r=n()*t,o=70+n()*150|0,a=n()*e,c=e*(.15+n()*.7);i.strokeStyle=`rgba(${o},${o},${o},${.05+n()*.13})`,i.lineWidth=.6+n()*1.3;for(let l of[0,-e])i.beginPath(),i.moveTo(a+l,r),i.lineTo(a+c+l,r),i.stroke()}},{repeat:[2,2]});rt.dimple=Wt(128,128,(i,e)=>{i.fillStyle="#b4b4b4",i.fillRect(0,0,e,e);for(let[t,n]of[[32,32],[96,96],[-32,96],[160,96],[96,-32],[96,160],[32,160],[32,-96]]){let s=i.createRadialGradient(t,n,2,t,n,30);s.addColorStop(0,"#3c3c3c"),s.addColorStop(.6,"#909090"),s.addColorStop(1,"rgba(180,180,180,0)"),i.fillStyle=s,i.beginPath(),i.arc(t,n,30,0,7),i.fill()}},{repeat:[19,2.6]});rt.noise=Wt(256,256,(i,e,t)=>{i.fillStyle="#808080",i.fillRect(0,0,e,t);let n=ni(7);for(let s=0;s<1500;s++){let r=100+n()*56|0;i.fillStyle=`rgba(${r},${r},${r},0.14)`,i.beginPath(),i.ellipse(n()*e,n()*t,3+n()*14,2+n()*8,n()*3.14,0,7),i.fill()}},{repeat:[2,2]});rt.mottle=Wt(512,512,(i,e,t)=>{i.fillStyle="#ffffff",i.fillRect(0,0,e,t);let n=ni(23);for(let s=0;s<700;s++){let r=n();i.fillStyle=r<.55?`rgba(120,62,30,${.03+n()*.06})`:r<.92?`rgba(255,214,170,${.03+n()*.05})`:`rgba(70,130,110,${.03+n()*.04})`,i.beginPath(),i.ellipse(n()*e,n()*t,8+n()*46,6+n()*30,n()*3.14,0,7),i.fill()}},{repeat:[2,1],srgb:!0});rt.wood=Wt(512,512,(i,e,t)=>{i.fillStyle="#c59258",i.fillRect(0,0,e,t);let n=ni(5);for(let s=0;s<260;s++){let r=n()*e,o=n()*6,a=n()<.75;i.strokeStyle=a?`rgba(84,48,22,${.05+n()*.2})`:`rgba(255,224,178,${.05+n()*.1})`,i.lineWidth=.7+n()*2.6,i.beginPath();for(let c=0;c<=t;c+=16){let l=r+Math.sin(c*.012+o)*5+Math.sin(c*.05+o*2)*1.5;c?i.lineTo(l,c):i.moveTo(l,c)}i.stroke()}for(let s=0;s<3;s++){let r=n()*e,o=n()*t;for(let a=5;a>0;a--)i.strokeStyle=`rgba(70,38,16,${.12})`,i.lineWidth=1.4,i.beginPath(),i.ellipse(r,o,a*3,a*5.5,0,0,7),i.stroke()}},{srgb:!0});function hd(i,e,t,n,s){let c=ni(s),l=[];for(let M=0;M<16;M++)l.push((c()-.5)*12);let h=(M,m)=>{for(let p=0;p<4;p++)for(let S=0;S<4;S++)m(S*128+t,p*128+t,128-2*t,l[p*4+S])},d=Wt(512,512,M=>{M.fillStyle=e,M.fillRect(0,0,512,512),h(M,(m,p,S,w)=>{M.fillStyle=`rgb(${i[0]+w|0},${i[1]+w|0},${i[2]+w|0})`,M.fillRect(m,p,S,S);let b=M.createLinearGradient(m,p,m+S,p+S);b.addColorStop(0,"rgba(255,255,255,0.10)"),b.addColorStop(1,"rgba(0,0,0,0.05)"),M.fillStyle=b,M.fillRect(m,p,S,S)})},{srgb:!0}),u=Math.round(n*255),f=Wt(512,512,M=>{M.fillStyle="#f0f0f0",M.fillRect(0,0,512,512),h(M,(m,p,S,w)=>{let b=u+w*2|0;M.fillStyle=`rgb(${b},${b},${b})`,M.fillRect(m,p,S,S)})}),g=Wt(512,512,M=>{M.fillStyle="#505050",M.fillRect(0,0,512,512),h(M,(m,p,S)=>{M.fillStyle="#909090",M.fillRect(m,p,S,S),M.fillStyle="#c8c8c8",M.fillRect(m+3,p+3,S-6,S-6)})});return{map:d,rough:f,bump:g}}rt.floor=hd([222,219,209],"#b4afa2",3,.34,3);rt.wall=hd([240,238,231],"#cbc6b9",3,.16,9);rt.grate=Wt(128,128,i=>{i.fillStyle="#8a9296",i.fillRect(0,0,128,128),i.fillStyle="#1b1e20";for(let e=0;e<4;e++)for(let t=0;t<2;t++)i.beginPath(),i.roundRect(8+t*64+e%2*0,6+e*32,48,20,9),i.fill()},{srgb:!0});rt.foam=Wt(256,256,(i,e,t)=>{i.fillStyle="#8c8c8c",i.fillRect(0,0,e,t);let n=ni(31);for(let s=0;s<900;s++){let r=60+n()*150|0;i.strokeStyle=`rgba(${r},${r},${r},0.5)`,i.lineWidth=1,i.beginPath(),i.arc(n()*e,n()*t,1.5+n()*7,0,7),i.stroke()}},{repeat:[2,2]});rt.sky=Wt(8,128,i=>{let e=i.createLinearGradient(0,0,0,128);e.addColorStop(0,"#f6fbff"),e.addColorStop(1,"#cfe3ee"),i.fillStyle=e,i.fillRect(0,0,8,128)},{srgb:!0});function Ri(i,e={}){let{w:t=512,h:n=256,bg:s="#F4F0E6",fg:r="#233D2F",font:o="Anton",size:a=110,weight:c=400,border:l=0,lh:h=1.12}=e;return Wt(t,n,d=>{d.fillStyle=s,d.fillRect(0,0,t,n),l&&(d.strokeStyle=r,d.lineWidth=l,d.strokeRect(l*1.6,l*1.6,t-l*3.2,n-l*3.2)),d.fillStyle=r,d.textAlign="center",d.textBaseline="middle";let u=[].concat(i);u.forEach((f,g)=>{d.font=`${c} ${a}px "${o}", sans-serif`,d.fillText(f,t/2,n/2+(g-(u.length-1)/2)*a*h+a*.04)})},{srgb:!0})}var vs=i=>new qr(i),At=i=>new us(i),k={steel:At({color:14081249,metalness:1,roughness:.5,roughnessMap:rt.brushed,bumpMap:rt.brushed,bumpScale:.05,envMapIntensity:1.45}),jacket:vs({color:13686491,metalness:1,roughness:.36,bumpMap:rt.dimple,bumpScale:1.6,envMapIntensity:1.3}),polished:At({color:15265007,metalness:1,roughness:.16,envMapIntensity:1.35}),steelDark:At({color:8753045,metalness:1,roughness:.42,envMapIntensity:1.1}),chrome:At({color:16777215,metalness:1,roughness:.06,envMapIntensity:1.5}),copper:vs({color:14387790,metalness:1,roughness:.3,map:rt.mottle,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:1.3}),copperDark:At({color:10838063,metalness:1,roughness:.4,envMapIntensity:1.1}),brass:At({color:14200406,metalness:1,roughness:.28,envMapIntensity:1.2}),gold:At({color:16042837,metalness:1,roughness:.24,envMapIntensity:2}),floor:At({map:rt.floor.map,roughnessMap:rt.floor.rough,bumpMap:rt.floor.bump,bumpScale:.7,roughness:1,envMapIntensity:.75}),wallTile:At({map:rt.wall.map,roughnessMap:rt.wall.rough,bumpMap:rt.wall.bump,bumpScale:.6,roughness:1,envMapIntensity:.9}),grate:At({map:rt.grate,bumpMap:rt.grate,bumpScale:1.5,metalness:.85,roughness:.5}),wood:At({map:rt.wood,roughness:.62,envMapIntensity:.5}),barFront:At({map:rt.wood,color:12159582,roughness:.5,envMapIntensity:.5}),barTop:vs({map:rt.wood,color:8014634,roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.9}),bottle:At({color:5911058,roughness:.1,metalness:0,envMapIntensity:1.7}),rubber:At({color:1908513,roughness:.85,envMapIntensity:.3}),foam:At({color:16775400,roughness:.95,bumpMap:rt.foam,bumpScale:2.2,envMapIntensity:.3}),glassSoft:vs({color:0,roughness:.08,metalness:0,transparent:!0,blending:or,depthWrite:!1,envMapIntensity:.55,ior:1.52}),glassTint:At({color:13624038,transparent:!0,opacity:.13,roughness:.05,depthWrite:!1,side:En,envMapIntensity:1}),glassShine:vs({color:0,roughness:.03,metalness:0,transparent:!0,blending:or,depthWrite:!1,envMapIntensity:2,ior:1.52}),window:new Gn({map:rt.sky}),bulb:new Gn({color:16773316})},jc=new Map;function We(i,e={}){let t=i+JSON.stringify(e);return jc.has(t)||jc.set(t,At({color:i,roughness:.58,metalness:0,bumpMap:rt.noise,bumpScale:.22,envMapIntensity:.5,...e})),jc.get(t)}var Xe=i=>We(i,{roughness:.22,envMapIntensity:.9,bumpScale:0}),ys=(i,e=.28)=>We(i,{roughness:.12,bumpScale:0,emissive:i,emissiveIntensity:e*.45,envMapIntensity:.5}),_l=i=>new Gn({color:i});function R(i,e,t,n=0,s=0,r=0){let o=new sn(i,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,(t||Tn).add(o),o}function Fe(i=0,e=0,t=0,n){let s=new Si;return s.position.set(i,e,t),(n||Tn).add(s),s}var Ft=(i,e=40)=>new Vr(i.map(t=>new De(t[0],t[1])),e),se=(i,e,t,n=28,s=!1)=>new kr(i,e,t,n,1,s),de=(i,e,t,n=.06)=>new Sl(i,e,t,3,Math.min(n,i/2-.001,e/2-.001,t/2-.001)),Qt=(i,e=18)=>new Wr(i,e,Math.max(8,e*.7|0)),vn=(i,e,t=44)=>new Xr(i,e,12,t),fx=new D(0,1,0);function Ot(i,e,t,n,s,r=10){let o=new D(...i),a=new D(...e),c=a.clone().sub(o),l=R(se(t,t,c.length(),r),n,s,(o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2);return l.quaternion.setFromUnitVectors(fx,c.normalize()),l}function dr(i,e,t,n,s=.28){let r=i.map(l=>new D(...l)),o=new Gr,a=r[0].clone(),c=(l,h)=>{l.distanceTo(h)>.001&&o.add(new $s(l.clone(),h.clone()))};for(let l=1;l<r.length-1;l++){let h=r[l].clone().sub(r[l-1]),d=r[l+1].clone().sub(r[l]),u=Math.min(s,h.length()/2.01,d.length()/2.01),f=r[l].clone().sub(h.normalize().multiplyScalar(u)),g=r[l].clone().add(d.normalize().multiplyScalar(u));c(a,f),o.add(new cs(f,r[l].clone(),g)),a=g}return c(a,r[r.length-1]),R(new hs(o,Math.max(10,Math.ceil(o.getLength()*7)),e,12,!1),t,n)}function Ki(i,e,t,n){let s=new Wi(i.map(r=>new D(...r)),!1,"catmullrom",.4);return R(new hs(s,i.length*14,e,10),t,n)}function Ci(i,e,t,n,s=k.polished,r=0,o=0){let a=R(vn(e,t),s,i,r,n,o);return a.rotation.x=Te/2,a}function ji(i,e,t,n,s,r,o=k.polished){let a=R(vn(r+.035,.035,24),o,i,e,t,n);return s==="y"&&(a.rotation.x=Te/2),s==="x"&&(a.rotation.y=Te/2),a}function $t(i,e,t,n,s,r,o,a={}){let c=R(a.round?new Qs(e/2,40):new Nn(e,t),a.lit?new Gn({map:i}):At({map:i,roughness:a.rough??.75,envMapIntensity:.4}),n,s,r,o);return c.castShadow=!1,a.ry&&(c.rotation.y=a.ry),a.rx&&(c.rotation.x=a.rx),c}function Fn(i,e,t=0,n=0,s=0){let r=Fe(t,n,s,e),o=R(i,k.glassTint,r);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=R(i,k.glassShine,r);return a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=4,r}function rd(i,e,t,n,s,r){let o=Fe(e,t,n,i);R(vn(s,s*.14,28),r,o);for(let a=0;a<3;a++){let c=R(de(s*2,s*.16,s*.16,.01),r,o);c.rotation.z=a*Te/3}return R(Qt(s*.26,10),k.polished,o),o}function bl(i,e,t,n,s,r){let o=Fe(e,t,n,i);return s==="x"&&(o.rotation.z=Te/2),s==="z"&&(o.rotation.x=Te/2),R(se(r+.07,r+.07,.1,20),k.polished,o),R(se(.03,.03,.2,8),k.polished,o,r+.12,0,0).rotation.z=Te/2,R(de(.34,.05,.08,.02),Xe(Ce.blue),o,r+.3,.02,0),o}function px(i,e,t,n,s,r=0){let o=Fe(e,t,n,i);o.rotation.y=r,R(se(s,s,.1,28),k.brass,o).rotation.x=Te/2,$t(rt.gauge,s*1.8,s*1.8,o,0,0,.052,{round:!0}),R(vn(s,s*.12,28),k.brass,o,0,0,.05);let a=Fe(0,0,.06,o);return a.userData.dyn=!0,R(de(s*.07,s*.8,.012,.004),We(Ce.red),a,0,s*.32,0).castShadow=!1,R(se(s*.1,s*.1,.02,10),We(Ce.ink),a).rotation.x=Te/2,a}var fr=[],wl=[],_n=(i,e,t,n,s)=>wl.push({stop:i,p:new D(...e),t,x:n,act:s}),th=Pi.has("rec"),ud=0,_s=()=>th?ud:performance.now(),gt={t0:-1,level:$i?1:0,foam:$i?1:0,from:0,fromFoam:0,busy:!1,started:$i},dd=()=>{},tt={on:!1,hold:!1,L:0,o:0,t1:-1,c:.76,ring:!1,spill:!1,over:()=>{}};async function mx(){await Promise.race([Promise.all([document.fonts.load('400 60px "Anton"',"CKT \u017D\u0160\xCD"),document.fonts.load('700 40px "Space Grotesk"',"\xB0C \u011B"),document.fonts.load('600 40px "Caveat"',"\u011B\u017E")]),new Promise(x=>setTimeout(x,1800))]),rt.gauge=Wt(256,256,x=>{x.fillStyle="#f6f3ea",x.beginPath(),x.arc(128,128,126,0,7),x.fill(),x.strokeStyle="#24282b",x.fillStyle="#24282b";for(let U=0;U<=20;U++){let te=Te*.75+U/20*Te*1.5,ce=U%5?100:88;x.lineWidth=U%5?3:6,x.beginPath(),x.moveTo(128+Math.cos(te)*ce,128+Math.sin(te)*ce),x.lineTo(128+Math.cos(te)*114,128+Math.sin(te)*114),x.stroke()}x.font='700 26px "Space Grotesk", sans-serif',x.textAlign="center",x.fillText("\xB0C",128,190),x.strokeStyle="#C8442E",x.lineWidth=7,x.beginPath(),x.arc(128,128,108,Te*2,Te*2.25),x.stroke()},{srgb:!0}),rt.koza=Wt(512,512,x=>{x.fillStyle="#F2EAD8",x.fillRect(0,0,512,512),x.strokeStyle="#233D2F",x.fillStyle="#233D2F",x.lineCap="round",x.lineJoin="round",x.lineWidth=16,x.beginPath(),x.arc(256,256,238,0,7),x.stroke(),x.lineWidth=4,x.beginPath(),x.arc(256,256,214,0,7),x.stroke(),x.save(),x.translate(256,196),x.scale(1.25,1.25),x.lineWidth=11;for(let U of[-1,1])x.beginPath(),x.moveTo(U*13,-40),x.quadraticCurveTo(U*20,-84,U*46,-96),x.stroke();for(let U of[-1,1])x.beginPath(),x.ellipse(U*46,-22,21,9,U*.45,0,7),x.fill();x.beginPath(),x.moveTo(-30,-40),x.quadraticCurveTo(0,-52,30,-40),x.quadraticCurveTo(34,0,17,34),x.quadraticCurveTo(0,46,-17,34),x.quadraticCurveTo(-34,0,-30,-40),x.fill(),x.beginPath(),x.moveTo(-9,40),x.lineTo(0,68),x.lineTo(9,40),x.closePath(),x.fill(),x.fillStyle="#F2EAD8";for(let U of[-1,1])x.beginPath(),x.arc(U*13,-14,4.5,0,7),x.fill(),x.beginPath(),x.ellipse(U*5,24,2.2,3.4,0,0,7),x.fill();x.restore(),x.fillStyle="#233D2F",x.textAlign="center",x.textBaseline="middle",x.font='400 62px "Anton", sans-serif',x.fillText("PODSKALSK\xC1",256,348),x.font='400 84px "Anton", sans-serif',x.fillText("KOZA",256,424)},{srgb:!0}),R(de(46,.8,15,.3),We(13881023),null,0,-.42,.5);let i=R(new Nn(45.6,14.6),k.floor,null,0,.001,.5);i.rotation.x=-Te/2,i.castShadow=!1;for(let x of["map","roughnessMap","bumpMap"])k.floor[x].repeat.set(10,3.2);let e=R(new Nn(44,.34),k.grate,null,0,.006,2.35);e.rotation.x=-Te/2,e.castShadow=!1,rt.grate.repeat.set(120,1),R(new rn(46,9.3,.7),We(Ce.greenMid,{roughness:.8}),null,0,4.25,-5.4);let t=R(new Nn(46,3.1),k.wallTile,null,0,1.55,-5.04);t.castShadow=!1;for(let x of["map","roughnessMap","bumpMap"])k.wallTile[x].repeat.set(46/2.2,3.1/2.2*1);R(de(46,.16,.12,.03),Xe(Ce.green),null,0,3.17,-5),R(de(46,.36,.1,.03),Xe(Ce.green),null,0,.18,-5);for(let x of[-17,0,8.5,17]){let U=Fe(x,6.45,-5.03);R(vn(1.2,.13,56),Xe(Ce.green),U);let te=R(new Qs(1.14,48),k.window,U,0,0,0);te.castShadow=!1,R(de(2.3,.09,.1,.02),Xe(Ce.green),U,0,0,.04),R(de(.09,2.3,.1,.02),Xe(Ce.green),U,0,0,.04),R(de(1.5,.08,.32,.03),Xe(Ce.green),U,0,-1.28,.12)}{let x=Fe(-8.6,6.45,-5.02),U=new Zr().load(sd);U.colorSpace=pn,U.anisotropy=8,R(se(1.3,1.3,.08,64),Xe(Ce.cream),x).rotation.x=Te/2,R(vn(1.3,.07,64),Xe(Ce.green),x,0,0,.03),R(new Nn(1.95,1.95),At({map:U,alphaTest:.5,roughness:.3,metalness:.15,envMapIntensity:.8}),x,0,-.02,.06).castShadow=!1}for(let x of[-10.6,-4.2,5,15.4]){let U=Fe(x,0,1);Ot([0,9.4,0],[0,7.75,0],.02,k.rubber,U,6),R(Ft([[.08,.5],[.1,.4],[.3,.3],[.72,.02],[.78,0],[.7,.03],[.28,.24],[.06,.3]],36),We(Ce.green,{side:En,roughness:.3,envMapIntensity:.9,bumpScale:0}),U,0,7.3,0),R(Qt(.17,14),k.bulb,U,0,7.36,0).castShadow=!1;let te=new Qr(16768174,55,15,2);te.position.set(x,6.8,1.2),Tn.add(te)}let n=Fe(-13.5,0,-1.2);function s(x,U,te,ce){let he=Fe(x,0,U,n);he.scale.setScalar(te),R(Ft([[0,.3],[1.7,.3],[1.78,.5],[1.78,2.3],[1.74,2.5],[1.56,2.98],[1.18,3.42],[.74,3.74],[.5,3.9],[.44,4.05],[.42,4.4],[.42,ce],[.5,ce+.05],[.5,ce+.16],[0,ce+.16]],64),k.copper,he),R(se(1.62,1.72,.32,56),We(12432804,{roughness:.9}),he,0,.16,0);for(let lt of[.6,2.33]){R(se(1.8,1.8,.17,64),k.brass,he,0,lt,0);for(let pt=0;pt<44;pt++){let en=pt/44*2*Te;R(Qt(.034,8),k.copperDark,he,Math.cos(en)*1.815,lt,Math.sin(en)*1.815)}}Ci(he,.5,.05,3.93,k.brass),Ci(he,.45,.035,5.7,k.brass);let pe=Fe(0,3.2,1.37,he);pe.rotation.x=-.86,R(vn(.5,.07,36),k.brass,pe),R(se(.46,.46,.09,36),k.copperDark,pe).rotation.x=Te/2,R(se(.22,.22,.1,28),We(1711900,{roughness:.1,envMapIntensity:1.6,bumpScale:0}),pe,0,0,.02).rotation.x=Te/2,R(vn(.22,.03,24),k.brass,pe,0,0,.06);for(let lt=0;lt<8;lt++){let pt=lt/8*2*Te;R(se(.04,.04,.06,6),k.brass,pe,Math.cos(pt)*.5,Math.sin(pt)*.5,.05).rotation.x=Te/2}R(de(.12,.3,.1,.02),k.brass,pe,-.56,0,.02);let ze=R(vn(.09,.02,16),k.polished,pe,.3,-.12,.1);ze.rotation.y=Te/2;let nt=px(he,.95,1.5,1.56,.2,.55),ct=x;fr.push(lt=>{nt.rotation.z=-.5+Math.sin(lt*.7+ct)*.35}),R(se(.09,.09,.5,14),k.copperDark,he,-.9,.55,1.62).rotation.x=Te/2;let ft=rd(he,-.9,.55,1.95,.17,Xe(Ce.red));return he}s(-2.2,-1.2,1,7.6),s(2,-1.6,.86,7.5);let r=R(new rn(3.3,.07,1.5),k.grate,n,.1,1.3,1.3);rt.grate.repeat.set(120,1);let o=Xe(Ce.green);for(let x of[.57,2.03])R(de(3.36,.16,.08,.02),o,n,.1,1.21,x);for(let x of[-1.55,1.75])R(de(.08,.16,1.5,.02),o,n,x,1.21,1.3);for(let[x,U]of[[-1.5,.62],[1.7,.62],[-1.5,1.98],[1.7,1.98]])R(de(.1,1.2,.1,.02),o,n,x,.6,U),R(de(.24,.03,.24,.01),k.steelDark,n,x,.015,U);for(let x of[-1.5,.1,1.7])Ot([x,1.3,2],[x,2.35,2],.035,k.polished,n);for(let x of[1.85,2.35])Ot([-1.5,x,2],[1.7,x,2],.035,k.polished,n);for(let x of[1.85,2.35])Ot([-1.5,x,2],[-1.5,x,.62],.035,k.polished,n);Ot([-1.5,1.3,.62],[-1.5,2.35,.62],.035,k.polished,n);for(let x of[.9,1.7]){let U=R(de(2.08,.16,.05,.02),o,n,2.52,.64,x);U.rotation.z=-.705}for(let x=0;x<4;x++)R(new rn(.3,.05,.8),k.grate,n,2+x*.31,1.04-x*.26,1.3);Ot([1.75,2.35,1.72],[3.3,1.05,1.72],.035,k.polished,n),Ot([3.3,0,1.72],[3.3,1.05,1.72],.035,k.polished,n);let a=Fe(-4.35,0,1.05,n);R(de(1.3,.08,.6,.02),k.steelDark,a,0,.04,0);let c=R(se(.27,.27,.72,28),Xe(Ce.blue),a,-.2,.4,0);c.rotation.z=Te/2;for(let x=0;x<6;x++){let U=R(vn(.275,.02,24),Xe(Ce.blue),a,-.45+x*.1,.4,0);U.rotation.y=Te/2}R(se(.2,.2,.08,20),k.rubber,a,-.6,.4,0).rotation.z=Te/2,R(de(.2,.14,.2,.02),k.steelDark,a,-.2,.72,0),R(se(.31,.31,.24,28),k.polished,a,.32,.4,0).rotation.z=Te/2,R(se(.34,.34,.05,28),k.polished,a,.2,.4,0).rotation.z=Te/2,dr([[-3.1,.55,.42],[-3.1,.55,1.05],[-3.9,.4,1.05]],.08,k.polished,n,.2),dr([[-4.03,.6,1.05],[-4.03,1.3,1.05],[-4.03,1.3,-3.2],[-4.03,8,-3.2],[-3,8,-3.2]],.08,k.polished,n,.3),ji(n,-4.03,1,1.05,"y",.08),ji(n,-4.03,4.2,-3.2,"y",.08),bl(n,-4.03,2.3,-3.2,"y",.08);let l=Fe(5,0,2.5,n);l.rotation.y=-.2;for(let x of[-.55,0,.55])R(de(1.9,.09,.16,.01),k.wood,l,0,.045,x);for(let x=0;x<6;x++)R(de(.24,.035,1.4,.008),k.wood,l,-.8+x*.32,.11,0);let h=Ri(["SLAD","PLZE\u0147SK\xDD"],{w:256,h:160,bg:"#d9b77a",fg:"#233D2F",size:58,border:5});for(let[x,U,te,ce]of[[-.42,.34,-.1,.05],[.5,.34,.05,-.08],[.02,.76,0,.3]]){let he=R(de(.86,.44,1.15,.2),We(Ce.malt,{bumpScale:.8,roughness:.9}),l,x,U,te);he.rotation.y=ce,$t(h,.5,.31,he,0,.223,.1,{rx:-Te/2,rough:.95}),R(de(.8,.05,.06,.02),We(12820580,{roughness:.95}),he,0,.02,.6)}let d=Fe(-6.6,0,-3.35,n);d.rotation.z=-.12,R(se(.035,.035,2.5,10),k.wood,d,0,1.55,0),R(de(.34,.5,.04,.02),k.wood,d,0,.3,0);for(let[x,U,te]of[[-2.2,-1.2,7.9],[2,-1.6,6.7]])for(let ce=0;ce<5;ce++){let he=new us({color:16777215,roughness:1,transparent:!0,opacity:.6,depthWrite:!1}),pe=R(Qt(.5,14),he,n,x,te,U);pe.castShadow=!1,pe.receiveShadow=!1,pe.userData.dyn=!0,pe.renderOrder=2,fr.push(ze=>{let nt=(ze*.16+ce/5)%1;pe.position.set(x+Math.sin(nt*4+ce*2)*.4*nt,te+nt*2.6,U+Math.cos(nt*3+ce)*.2*nt),pe.scale.setScalar(.5+nt*1.3),he.opacity=.55*Math.sin(Math.min(1,nt*1.15)*Te)**.7})}let u=Fe(4.75,2.45,-3.62,n);R(de(1.3,1.8,.34,.04),We(13618112,{roughness:.45,envMapIntensity:.7}),u),R(de(.012,1.7,.02,.002),We(7039846),u,.52,0,.172),R(de(.05,.22,.05,.01),k.polished,u,.42,-.1,.19),$t(Ri(["RMUT  62 \xB0C","CHMELOVAR  98 \xB0C"],{w:512,h:220,bg:"#0d1a14",fg:"#7dffa9",font:"Space Grotesk",weight:700,size:46,lh:1.5}),.66,.28,u,-.16,.38,.176,{lit:!0}),[[3790458,-.4],[15909424,-.18],[14699061,.04]].forEach(([x,U])=>{R(se(.055,.055,.05,14),k.steelDark,u,U,.72,.18).rotation.x=Te/2,R(Qt(.045,10),_l(x),u,U,.72,.205).castShadow=!1}),R(de(.26,.26,.02,.01),Xe(Ce.yellow),u,-.3,-.2,.175),R(se(.08,.08,.07,16),Xe(Ce.red),u,-.3,-.2,.21).rotation.x=Te/2,R(de(.05,.16,.05,.01),Xe(Ce.red),u,-.3,-.2,.25);for(let x=0;x<3;x++)R(se(.05,.05,.03,12),Xe([3120728,Ce.ink,Ce.ink][x]),u,.1+x*.16-.16,-.2,.18).rotation.x=Te/2;for(let x of[-.3,.3])Ot([x,.9,-.05],[x,2.3,-.05],.035,k.steelDark,u),Ot([x,2.3,-.05],[x,2.3,-.45],.035,k.steelDark,u);_n("kdo",[-15.7,3.25,-1],"Rmutov\xE1n\xED","Rozemlet\xFD slad se m\xEDch\xE1 s teplou vodou a postupn\u011B oh\u0159\xEDv\xE1, hlavn\u011B na 62 a 72 \xB0C. P\u0159i t\u011Bchto teplot\xE1ch enzymy ze sladu \u0161t\u011Bp\xED \u0161krob na cukry. Bez nich by kvasinky nem\u011Bly co kvasit."),_n("kdo",[-11.5,2.85,-1.55],"Chmelovar","Sladk\xE1 tekutina ze sladu se zhruba hodinu a\u017E dv\u011B va\u0159\xED s chmelem. Chmel d\xE1 pivu ho\u0159kost a v\u016Fni a var ho z\xE1rove\u0148 sterilizuje."),_n("kdo",[-15.7,5.75,-1.95],"Pro\u010D je varna z m\u011Bdi","Varny se d\u0159\xEDv stav\u011Bly z m\u011Bdi, proto\u017Ee v\xFDborn\u011B vede teplo. Dnes se stav\xED hlavn\u011B z nerezov\xE9 oceli, kter\xE1 se sn\xE1z \u010Dist\xED."),dr([[-16.5,8,-4.4],[13.2,8,-4.4],[13.2,1.05,-4.4],[13.2,1.05,-2]],.09,k.polished,null,.35);for(let x of[-14,-9.4,-5.3,-2.5,2,6.5,10.8])ji(null,x,8,-4.4,"x",.09),!(x!==-9.4&&x!==6.5)&&(Ot([x+.4,8,-4.4],[x+.4,8,-5.05],.03,k.steelDark),R(vn(.13,.025,20),k.steelDark,null,x+.4,8,-4.4).rotation.y=Te/2);ji(null,13.2,5.2,-4.4,"y",.09),bl(null,13.2,3.6,-4.4,"y",.09);let f=Fe(-4.2,0,-1.6);function g(x,U,te,ce,he){let pe=Fe(x,0,U,f),ze=2.3+te,nt=3.2+te;R(Ft([[0,1],[.1,1],[.13,1.06],[1.2,2.3],[1.2,ze],[1.14,ze+.22],[.9,ze+.52],[.5,ze+.72],[.2,ze+.8],[.17,nt],[0,nt]],72),k.steel,pe);let ct=te*.3;for(let Rn of[2.3+te*.13,2.3+te*.57])R(se(1.224,1.224,ct,72,!0),k.jacket,pe,0,Rn+ct/2,0),Ci(pe,1.224,.016,Rn,k.steelDark),Ci(pe,1.224,.016,Rn+ct,k.steelDark);Ci(pe,1.203,.022,2.3,k.steelDark),Ci(pe,1.203,.022,ze,k.steelDark);for(let Rn=0;Rn<4;Rn++){let ts=Rn*Te/2+Te/4,_=Math.cos(ts)*1.02,N=Math.sin(ts)*1.02;R(se(.075,.075,2.7,14),k.polished,pe,_,1.35,N),R(se(.15,.17,.05,16),k.steelDark,pe,_,.025,N),R(se(.035,.035,.12,8),k.steelDark,pe,_,.1,N)}Ci(pe,1.02,.03,.72,k.polished),R(se(.075,.075,.32,14),k.polished,pe,0,.86,0),ji(pe,0,.98,0,"y",.075),ji(pe,0,.76,0,"y",.075),bl(pe,0,.66,0,"y",.075),dr([[0,.6,0],[0,.38,0],[0,.38,.62]],.07,k.polished,pe,.14),ji(pe,0,.38,.62,"z",.07),R(se(.1,.1,.03,16),k.polished,pe,0,.38,.66).rotation.x=Te/2;let ft=Fe(0,0,0,pe);ft.rotation.y=.7,Ot([0,1.72,.6],[0,1.6,1.08],.045,k.polished,ft),R(se(.075,.075,.1,12),k.polished,ft,0,1.6,1.1).rotation.x=Te/2-.25,R(de(.05,.22,.06,.02),Xe(Ce.red),ft,0,1.74,1.1);let lt=Fe(0,0,0,pe);lt.rotation.y=-.38,R(se(.04,.04,.2,10),k.polished,lt,0,2.75,1.26).rotation.x=Te/2,R(se(.022,.018,.14,8),k.polished,lt,0,2.68,1.34),R(de(.035,.035,.16,.01),Xe(Ce.blue),lt,0,2.81,1.33);let pt=Fe(0,0,0,pe);pt.rotation.y=.52;let en=Fe(0,3.05,1.2,pt),Bn=R(vn(.37,.05,36),k.polished,en);Bn.scale.y=1.28;let ii=R(se(.35,.35,.09,36),k.steel,en,0,0,.02);ii.rotation.x=Te/2,ii.scale.z=1.28,R(de(.07,1,.05,.02),k.polished,en,0,0,.09),rd(en,0,0,.15,.13,k.polished),R(de(.1,.2,.1,.02),k.steelDark,en,-.42,.25,0),R(de(.1,.2,.1,.02),k.steelDark,en,-.42,-.25,0);let fi=Fe(0,0,0,pe);fi.rotation.y=-.52;let pi=Fe(0,4,1.21,fi);R(de(.42,.32,.13,.03),We(4147020,{roughness:.4}),pi,0,0,.06),$t(Ri([he+" \xB0C"],{w:256,h:110,bg:"#07130d",fg:"#63f59b",font:"Space Grotesk",weight:700,size:64}),.28,.12,pi,0,.05,.127,{lit:!0}),R(Qt(.022,8),_l(3790458),pi,-.12,-.09,.125).castShadow=!1,R(se(.025,.025,.02,8),We(9080722),pi,.02,-.09,.128).rotation.x=Te/2,R(se(.025,.025,.02,8),We(9080722),pi,.1,-.09,.128).rotation.x=Te/2,Ki([[.21,0,.06],[.3,-.3,.02],[.28,-.9,.01],[.3,-1.5,0]],.014,k.rubber,pi),$t(Ri(["CKT "+ce],{w:256,h:110,bg:"#eef0f1",fg:"#24282b",size:78,border:4}),.5,.215,pe,0,2.3+te*.5,1.212,{rough:.4});for(let[Rn,ts]of[[-.22,.08],[.22,.08],[-.22,-.08],[.22,-.08]])R(Qt(.012,6),k.polished,pe,Rn,2.3+te*.5+ts,1.215);R(se(.05,.05,.22,10),k.polished,pe,.55,ze+.74,.1),R(se(.075,.075,.1,12),Xe(Ce.red),pe,.55,ze+.88,.1);let As=Fe(0,0,0,pe);As.rotation.y=1.1,Fn(se(.035,.035,te-.5,12),As,0,2.5+(te-.5)/2,1.3);let _o=(te-.5)*.72;R(se(.024,.024,_o,8),ys(14852146,.5),As,0,2.5+_o/2,1.3).castShadow=!1;for(let Rn of[2.5,2+te])R(de(.1,.09,.16,.02),k.polished,As,0,Rn,1.26);return ji(pe,0,nt,0,"y",.09),dr([[x-4.2+0,nt+.02,U-1.6],[x-4.2,8,U-1.6],[x-4.2,8,-4.4]],.09,k.polished,null,.3),bl(null,x-4.2,nt+.45,U-1.6,"y",.09),pe}g(-2.5,-1.4,3.4,1,"11,5"),g(.3,-1.6,3.6,2,"10,8"),g(3.1,-1.4,3.4,3,"2,0");let M=Fe(-1.2,0,1.75,f);M.scale.setScalar(.62),R(Ft([[0,0],[.3,0],[.38,.52],[.4,.54],[.36,.54],[.28,.05],[0,.05]],28),Xe(Ce.blue),M);let m=R(vn(.39,.012,24),k.polished,M,0,.56,0);m.rotation.y=.5,m.scale.y=.9,R(se(.34,.3,.3,24),ys(13625070,.05),M,0,.2,0),Ki([[.3,.38,-.92],[.34,.2,-.5],[.8,.05,.3],[-.2,.05,1.1],[-.9,.2,1.62],[-1.12,.38,1.73],[-1.17,.2,1.75]],.04,Xe(3115602),f);let p=Fe(5.3,1.75,-3.25,f);R(Ft([[0,0],[.16,0],[.17,.03],[.17,.6],[.12,.72],[.05,.76],[.05,.84],[0,.84]],24),Xe(Ce.red),p,0,-.42,0),R(de(.12,.05,.05,.01),k.rubber,p,.04,.45,0),Ki([[0,.4,.04],[-.2,.3,.1],[-.22,-.2,.1]],.02,k.rubber,p),$t(Ri(["HASIC\xCD"],{w:256,h:80,bg:"#C8442E",fg:"#ffffff",size:56}),.4,.125,p,0,.75,-.14),_n("vzdelani",[-3.9,5,-1.95],"Jak pivo kvas\xED","Do zchlazen\xE9 mladiny se p\u0159idaj\xED kvasinky. Le\u017E\xE1k kvas\xED p\u0159i teplot\xE1ch kolem 10 \xB0C zhruba t\xFDden. Kvasinky p\u0159itom m\u011Bn\xED cukr na alkohol a oxid uhli\u010Dit\xFD."),_n("vzdelani",[-1.7,4,-1.8],"Pro\u010D se \u0159\xEDk\xE1 le\u017E\xE1k","Po kva\u0161en\xED pivo cel\xE9 t\xFDdny le\u017E\xED v chladu p\u0159i teplot\u011B do 2 \xB0C. Odtud m\xE1 le\u017E\xE1k jm\xE9no. N\u011Bmeck\xE9 slovo Lager znamen\xE1 tot\xE9\u017E."),_n("vzdelani",[-6.7,1.8,-2.3],"K \u010Demu je ku\u017Eel","CKT znamen\xE1 cylindrok\xF3nick\xFD tank, tedy v\xE1lec s ku\u017Eelem dole. V ku\u017Eelu se usad\xED kvasnice, kter\xE9 se daj\xED vypustit a pou\u017E\xEDt do dal\u0161\xED v\xE1rky."),_n("vzdelani",[-6.1,4,-1.85],"Co znamen\xE1 dvan\xE1ctka","Dvan\xE1ctka neznamen\xE1 12 % alkoholu. \u010C\xEDslo \u0159\xEDk\xE1, kolik procent extraktu, hlavn\u011B cukr\u016F, m\u011Bla mladina p\u0159ed kva\u0161en\xEDm. Alkoholu m\xE1 dvan\xE1ctka kolem 5 %.");let S=Fe(5,0,-1.9),w=1.88,b=w*.77,C=vs({color:2896181,roughness:.28,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:.9}),A=Fe(0,0,0,S);A.scale.y=.77,R(de(5.15,.14,2,.03),C,A,-.525,w-.07,0),R(de(.2,.14,2,.03),C,A,3,w-.07,0),R(de(.85,.14,.45,.03),C,A,2.475,w-.07,-.775),R(de(.85,.14,.45,.03),C,A,2.475,w-.07,.775),R(de(5.95,1.56,1.78,.03),Xe(15855334),A,0,.96,-.04),R(de(5.8,.18,1.6,.02),We(2764079),A,0,.09,-.08);let y=Xe(16250350);for(let x of[-2.95,.98])for(let U=0;U<2;U++){let te=x+.5+U*.985,ce=te+(U?-.36:.36);R(de(.95,1.4,.05,.03),y,A,te,.98,.86),R(se(.022,.022,.46,10),k.polished,A,ce,1.15,.92);for(let he of[.94,1.36])R(se(.012,.012,.06,6),k.polished,A,ce,he,.9).rotation.x=Te/2}for(let x=0;x<3;x++){let U=1.45-x*.47;R(de(1.9,.43,.05,.03),y,A,0,U,.86),R(se(.022,.022,.7,10),k.polished,A,0,U+.08,.92).rotation.z=Te/2}let E=Fe(2.475,0,0,A);R(de(.85,.03,1.1,.01),k.polished,E,0,1.66,0);for(let[x,U,te,ce]of[[.85,.03,0,-.535],[.85,.03,0,.535],[.03,1.1,-.41,0],[.03,1.1,.41,0]])R(de(x,.22,U,.01),k.polished,E,te,1.76,ce);R(se(.06,.06,.01,14),k.steelDark,E,0,1.68,.1),dr([[0,w,-.75],[0,w+.75,-.75],[0,w+.75,-.3],[0,w+.6,-.3]],.035,k.chrome,E,.16),R(se(.055,.065,.1,14),k.chrome,E,0,w+.05,-.75);for(let x of[-.18,.18])R(se(.04,.045,.08,12),k.chrome,E,x,w+.04,-.75),R(de(.04,.03,.16,.01),Xe(x<0?Ce.blue:Ce.red),E,x,w+.1,-.7);let F=(x,U,te=1,ce=0)=>{let he=Fe(x*.45-.35,b,U*.5,S);return he.scale.setScalar(.38*te),he.rotation.y=ce,he},P=F(.3,0,1.15,-.5),B=Xe(15789800),z=We(2764337,{roughness:.35,envMapIntensity:.8,bumpScale:.1});R(de(1.02,.15,.74,.06),z,P,.05,.075,0),R(se(.14,.16,.07,24),z,P,.2,.185,0),R(se(.1,.1,.012,20),_l(16774088),P,.2,.224,0).castShadow=!1,Ki([[-.4,.14,0],[-.47,.5,0],[-.45,.95,0],[-.3,1.24,0],[-.08,1.36,0]],.105,B,P),R(de(.66,.05,.62,.02),z,P,.16,.63,0),R(se(.085,.07,.15,16),z,P,.2,.53,0),R(se(.05,.05,.03,12),k.polished,P,.2,.44,0),R(new rn(.34,.012,.11),At({color:15267062,roughness:.05,transparent:!0,opacity:.6,envMapIntensity:2}),P,.2,.662,0).castShadow=!1,R(se(.03,.03,.006,12),We(13191034),P,.2,.671,0);for(let x of[-.14,.14]){let U=R(de(.3,.012,.025,.004),k.polished,P,.08,.668,x);U.rotation.y=x>0?-.25:.25}for(let x of[-.37,.37])R(se(.13,.13,.1,24),z,P,-.4,.42,x).rotation.x=Te/2,R(se(.07,.07,.07,18),k.polished,P,-.4,.42,x+Math.sign(x)*.08).rotation.x=Te/2;R(se(.035,.035,.22,10),k.polished,P,.4,.5,.36),R(se(.055,.055,.05,12),z,P,.4,.4,.36);let Y=Fe(.06,1.34,0,P);Y.rotation.z=.12,R(de(.4,.3,.34,.08),B,Y);let L=Fe(.2,1.12,0,P);R(se(.17,.14,.08,24),z,L),[[0,0,15318591,.3],[.5,1,4155560,.24],[-.5,-1,16052712,.2]].forEach(([x,U,te,ce])=>{let he=Fe(0,-.03,U*.07,L);he.rotation.x=x,R(se(.05,.042,ce,16),k.polished,he,0,-ce/2,0),R(se(.052,.052,.03,16),Xe(te),he,0,-ce*.45,0),R(se(.03,.02,.04,12),k.steelDark,he,0,-ce-.02,0)});for(let x of[-.085,.085]){let U=Fe(-.1,1.48,x,P);U.rotation.z=.85,R(se(.052,.052,.36,16),z,U,0,.18,0),R(se(.065,.058,.07,16),k.rubber,U,0,.39,0),R(se(.04,.04,.005,12),At({color:2109498,roughness:.05,envMapIntensity:2}),U,0,.427,0)}Ki([[-.45,.08,-.2],[-.75,.03,-.45],[-.9,.02,-.9]],.018,k.rubber,P);let W=F(-2.55,-.25);R(de(.72,.05,.46,.02),Xe(16052712),W,0,.025,.1),R(se(.024,.024,2.2,10),k.polished,W,0,1.1,-.08),R(de(.1,.1,.1,.02),Xe(Ce.blue),W,0,1.45,-.08),Ot([0,1.45,-.08],[0,1.45,.22],.016,k.polished,W),R(de(.14,.07,.07,.02),Xe(Ce.blue),W,0,1.45,.25),Fn(se(.042,.042,1.4,14),W,0,1.45,.25),R(se(.03,.03,.85,10),ys(14282482,.1),W,0,1.2,.25).castShadow=!1,R(de(.2,.035,.035,.01),Xe(Ce.blue),W,0,.7,.25),R(se(.026,.026,.06,10),k.polished,W,0,.7,.25).rotation.x=Te/2,Fn(se(.018,.008,.18,8),W,0,.6,.25);{let x=Fe(0,.05,.25,W),U=.3,te=.5-(U-.1)*(.34/.75);x.scale.setScalar(.48),R(Ft([[0,.03],[.43,.03],[.47,.1],[te-.03,U],[0,U]],28),ys(15043504),x).castShadow=!1,Fn(Ft([[0,0],[.45,0],[.5,.1],[.16,.85],[.16,1.08],[.2,1.12],[.21,1.12]],32),x)}let j=F(-1.72,.42);Fn(Ft([[0,0],[.27,0],[.28,.03],[.28,.56],[.3,.6]],28),j),R(se(.26,.26,.34,24),ys(14191122,.4),j,0,.19,0).castShadow=!1,R(se(.262,.262,.06,24),k.foam,j,0,.39,0).castShadow=!1;let X=F(-1.35,-.5);R(se(.2,.22,.05,6),Xe(Ce.blue),X,0,.025,0),Fn(Ft([[0,.05],[.115,.05],[.115,1.2],[.14,1.24]],20),X),R(se(.1,.1,.9,16),ys(13599764,.4),X,0,.52,0).castShadow=!1,Fn(new js(.045,.3,4,10),X,0,.6,.02),Fn(se(.016,.016,.7,8),X,0,1.15,.02),R(se(.011,.011,.5,6),We(16645104),X,0,1.2,.02),R(se(.012,.012,.03,6),We(Ce.red),X,0,1,.02);let oe=F(-.62,-.5,1,.15);for(let x of[.05,.52])R(de(1.1,.06,.34,.02),k.wood,oe,0,x,0);for(let x of[-.5,.5])R(de(.06,.5,.3,.02),k.wood,oe,x,.28,0);[14191122,12085532,6173716,15120698].forEach((x,U)=>{let te=-.36+U*.24;R(se(.058,.058,.3+U*.04,12),ys(x,.35),oe,te,.25+U*.02,0).castShadow=!1,Fn(new js(.075,.62,4,12),oe,te,.46,0)});for(let[x,U,te]of[[1.28,.5,15324298],[2,.62,15919561]]){let ce=F(x,U);R(se(.33,.33,.035,28),We(te,{roughness:.3,bumpScale:0}),ce,0,.022,0),Fn(Ft([[0,0],[.36,0],[.365,.09],[.355,.09],[.35,.012]],28),ce);let he=ni(x*100|0);for(let pe=0;pe<16;pe++){let ze=he()*6.28,nt=he()*.27,ct=.018+he()*.035,ft=[16183772,13226874,15311419,16183772][pe%4],lt=R(Qt(ct,8),We(ft,{roughness:.5}),ce,Math.cos(ze)*nt,.04,Math.sin(ze)*nt);lt.scale.y=.45,lt.castShadow=!1}}{let x=F(1.25,.9);Ot([-.3,.02,-.04],[.3,.02,.04],.012,k.polished,x,6),R(se(.022,.022,.26,8),Xe(Ce.blue),x,-.37,.02,-.05).rotation.z=Te/2-.13}let J=F(1.45,-.5,1,-.12);R(de(.72,.2,.86,.04),Xe(15131869),J,0,.1,0),$t(Ri(["0,000 g"],{w:256,h:96,bg:"#0a1611",fg:"#7dffa9",font:"Space Grotesk",weight:700,size:58}),.34,.11,J,0,.1,.432,{lit:!0}),R(se(.2,.2,.02,24),k.polished,J,0,.25,-.12),R(se(.03,.03,.05,8),k.polished,J,0,.22,-.12);let ie=At({color:14676211,transparent:!0,opacity:.16,roughness:.04,depthWrite:!1,envMapIntensity:2.5});for(let[x,U,te,ce,he,pe]of[[.62,.6,.012,0,.5,.2],[.62,.6,.012,0,.5,-.42],[.012,.6,.62,-.31,.5,-.11],[.012,.6,.62,.31,.5,-.11],[.64,.012,.64,0,.8,-.11]]){let ze=R(new rn(x,U,te),ie,J,ce,he,pe);ze.castShadow=!1,ze.renderOrder=3}for(let[x,U]of[[-.31,.2],[.31,.2],[-.31,-.42],[.31,-.42]])R(de(.025,.62,.025,.005),We(3817282),J,x,.5,U);let re=F(1.95,-.7);R(Ft([[0,0],[.13,0],[.14,.03],[.14,.42],[.06,.52],[.06,.56]],20),We(15987434,{roughness:.35,bumpScale:0}),re),R(se(.075,.075,.07,14),Xe(Ce.blue),re,0,.59,0),Ki([[0,.62,0],[0,.74,0],[.1,.8,0],[.26,.72,0]],.012,Xe(Ce.blue),re);let Ie=F(-.75,.75,1,.2);R(de(.92,.03,.66,.01),Xe(Ce.green),Ie,0,.015,0),$t(Wt(256,180,x=>{x.fillStyle="#fbf8ee",x.fillRect(0,0,256,180),x.strokeStyle="#b9c7d6",x.lineWidth=1;for(let te=22;te<180;te+=14)x.beginPath(),x.moveTo(8,te),x.lineTo(248,te),x.stroke();x.strokeStyle="#8d8d8d",x.beginPath(),x.moveTo(128,0),x.lineTo(128,180),x.stroke(),x.strokeStyle="#27415f",x.lineWidth=1.6;let U=ni(4);for(let te=22;te<150;te+=14)for(let ce of[14,140]){x.beginPath(),x.moveTo(ce,te-3);let he=ce;for(;he<ce+60+U()*40;)he+=4+U()*5,x.lineTo(he,te-3+(U()-.5)*5);x.stroke()}},{srgb:!0}),.86,.6,Ie,0,.034,0,{rx:-Te/2});let qe=R(se(.018,.018,.5,8),Xe(Ce.red),Ie,.2,.06,.1);qe.rotation.z=Te/2,qe.rotation.y=.5;let ee=Wt(512,300,x=>{x.fillStyle="#fdfcf7",x.fillRect(0,0,512,300),x.strokeStyle="#d9dcd5",x.lineWidth=1;for(let U=0;U<9;U++)x.beginPath(),x.moveTo(60+U*52,40),x.lineTo(60+U*52,250),x.stroke();for(let U=0;U<6;U++)x.beginPath(),x.moveTo(60,40+U*42),x.lineTo(476,40+U*42),x.stroke();x.strokeStyle="#24282b",x.lineWidth=3,x.beginPath(),x.moveTo(60,36),x.lineTo(60,250),x.lineTo(480,250),x.stroke(),x.strokeStyle="#C8442E",x.lineWidth=5,x.beginPath();for(let U=0;U<=40;U++){let te=U/40,ce=60+180/(1+Math.exp(-(te-.35)*11));U?x.lineTo(60+te*410,ce):x.moveTo(60,ce)}x.stroke(),x.strokeStyle="#3F68A8",x.beginPath();for(let U=0;U<=40;U++){let te=U/40,ce=150-Math.sin(te*3.1)*55+te*40;U?x.lineTo(60+te*410,ce):x.moveTo(60,ce)}x.stroke(),x.fillStyle="#24282b",x.font='700 22px "Space Grotesk", sans-serif',x.fillText("Kva\u0161en\xED: extrakt a teplota",62,26),x.font='400 17px "Space Grotesk", sans-serif',x.fillText("dny",440,276),x.fillStyle="#C8442E",x.fillText("\xB0P",20,70),x.fillStyle="#3F68A8",x.fillText("\xB0C",20,150)},{srgb:!0});{let x=Fe(1.3,b,.1,S),U=We(10134184,{metalness:.9,roughness:.35,bumpScale:0,envMapIntensity:.9});x.rotation.y=-.3,R(de(.54,.022,.37,.008),U,x,0,.011,0),R(new rn(.46,.004,.19),We(2764079),x,0,.024,-.04),R(new rn(.16,.003,.09),We(8752531),x,0,.0235,.12);let te=Fe(0,.022,-.185,x);te.rotation.x=-.32,R(de(.54,.36,.014,.006),U,te,0,.18,0),$t(ee,.5,.3,te,0,.185,.0075,{lit:!0})}let _e=Fe(-1.2,3.35,-3.07,S);R(de(2.5,1.5,.05,.02),Xe(16513782),_e),R(de(2.6,.06,.09,.01),k.polished,_e,0,-.76,.02),$t(ee,2.36,1.38,_e,0,0,.028),R(de(2.3,.06,.34,.02),k.wood,S,1.75,2.92,-2.95);for(let x of[.85,2.65])R(de(.04,.3,.04,.01),k.steelDark,S,x,2.75,-3.09),Ot([x,2.62,-3.09],[x,2.9,-2.82],.014,k.steelDark,S);let Pe=Ri(["NaOH","0,1 M"],{w:128,h:128,bg:"#fbf8ee",fg:"#24282b",font:"Space Grotesk",weight:700,size:34,border:3,lh:1.25});[[.85,5911058,1],[1.1,5911058,.8],[1.33,14674410,.9],[1.6,5911058,1.05],[1.88,3104650,.85],[2.12,14674410,.75],[2.35,5911058,.95],[2.6,3104650,.7]].forEach(([x,U,te])=>{let ce=Fe(x,2.95,-2.95,S);ce.scale.setScalar(te*.5),R(Ft([[0,0],[.17,0],[.19,.03],[.19,.5],[.16,.6],[.08,.68],[.08,.8],[.1,.82],[0,.82]],22),At({color:U,roughness:.1,envMapIntensity:1.6}),ce),R(se(.085,.085,.07,12),We(Ce.ink),ce,0,.85,0),$t(Pe,.24,.24,ce,0,.28,.192,{rough:.9})});let ke=Fe(2.6,4.5,-3.08,S);ke.scale.setScalar(.7),R(se(.55,.55,.08,40),Xe(Ce.green),ke).rotation.x=Te/2,$t(Wt(256,256,x=>{x.fillStyle="#fbf8ee",x.fillRect(0,0,256,256),x.strokeStyle="#24282b";for(let U=0;U<60;U++){let te=U/60*2*Te,ce=U%5?112:98;x.lineWidth=U%5?2:6,x.beginPath(),x.moveTo(128+Math.cos(te)*ce,128+Math.sin(te)*ce),x.lineTo(128+Math.cos(te)*120,128+Math.sin(te)*120),x.stroke()}},{srgb:!0}),.98,.98,ke,0,0,.042,{round:!0});let Ee=Fe(0,0,.05,ke),Ye=Fe(0,0,.056,ke);Ee.userData.dyn=Ye.userData.dyn=!0,R(de(.045,.28,.01,.004),We(Ce.ink),Ee,0,.11,0).castShadow=!1,R(de(.03,.42,.01,.004),We(Ce.ink),Ye,0,.17,0).castShadow=!1,R(se(.03,.03,.03,10),We(Ce.red),ke,0,0,.06).rotation.x=Te/2,fr.push(()=>{let x=new Date,U=x.getMinutes()+x.getSeconds()/60,te=x.getHours()%12+U/60;Ye.rotation.z=-U/60*2*Te,Ee.rotation.z=-te/12*2*Te});let Et=Fe(-2.3,0,1.75,S);R(se(.44,.4,.14,28),We(2969471,{roughness:.7}),Et,0,1,0),R(se(.38,.38,.04,24),We(Ce.ink),Et,0,.91,0),R(se(.045,.045,.5,12),k.chrome,Et,0,.65,0),R(se(.07,.07,.3,12),We(Ce.ink),Et,0,.3,0),Ci(Et,.34,.022,.48,k.chrome);for(let x=0;x<5;x++){let U=x/5*2*Te;Ot([0,.18,0],[Math.cos(U)*.5,.1,Math.sin(U)*.5],.035,k.chrome,Et),R(Qt(.06,10),k.rubber,Et,Math.cos(U)*.5,.06,Math.sin(U)*.5),x<3&&Ot([0,.48,0],[Math.cos(U*5/3)*.34,.48,Math.sin(U*5/3)*.34],.015,k.chrome,Et,6)}_n("zkusenosti",[4.8,2.1,-1.85],"Co je vid\u011Bt pod mikroskopem","Pod mikroskopem se po\u010D\xEDtaj\xED kvasinky a kontroluje se, kolik jich \u017Eije. Obarv\xED se methylenovou mod\u0159\xED: mrtv\xE9 bu\u0148ky zmodraj\xED, \u017Eiv\xE9 z\u016Fstanou bezbarv\xE9."),_n("zkusenosti",[4.04,2,-2.15],"K \u010Demu je hustom\u011Br","V odm\u011Brn\xE9m v\xE1lci plave hustom\u011Br. \u010C\xEDm v\xEDc cukru v mladin\u011B je, t\xEDm v\xFD\u0161 plave. Sl\xE1dek podle n\u011Bj pozn\xE1 stup\u0148ovitost i to, jak daleko je kva\u0161en\xED."),_n("zkusenosti",[5.24,1.6,-1.62],"Petriho misky","Na \u017Eivn\xE9 p\u016Fd\u011B v misk\xE1ch se hledaj\xED mikroorganismy, kter\xE9 do piva nepat\u0159\xED. \u010Cistota je v pivovaru z\xE1klad. \u0158\xEDk\xE1 se, \u017Ee va\u0159it pivo znamen\xE1 hlavn\u011B um\xFDvat.");let Ae=Fe(14.2,0,-1.4),yt=Fe(-4.55,0,-1.15,Ae);for(let x of[-.75,0,.75])R(de(2.4,.1,.18,.01),k.wood,yt,0,.05,x);for(let x=0;x<7;x++)R(de(.26,.04,1.8,.008),k.wood,yt,-1.05+x*.35,.12,0);function vt(x,U,te,ce,he){let pe=Fe(x,U,te,Ae);pe.rotation.y=ce,pe.scale.setScalar(.74),R(Ft([[0,.07],[.36,.07],[.4,0],[.47,0],[.5,.03],[.5,.12],[.47,.16],[.5,.24],[.515,.4],[.5,.5],[.535,.53],[.535,.57],[.5,.6],[.5,.7],[.535,.73],[.535,.77],[.5,.8],[.515,.9],[.5,1.02],[.47,1.07],[.5,1.1],[.5,1.2],[.47,1.23],[.44,1.2],[.42,1.12],[.3,1.1],[.1,1.1],[.1,1.15],[0,1.15]],40),k.steel,pe),R(se(.52,.52,.09,40,!0),Xe(he),pe,0,.36,0),R(se(.06,.06,.04,12),We(Ce.ink),pe,0,1.16,0);for(let ze of[-1,1])R(de(.09,.07,.24,.03),We(1382426),pe,ze*.485,1.15,0);return pe}[Ce.blue,Ce.green,Ce.green,Ce.blue,Ce.red,Ce.green].forEach((x,U)=>vt(-4.55+(U%3-1)*.8,.14,-1.15+(U<3?-.42:.42),U*1.3,x)),vt(-4.95,1.05,-1.15,.7,Ce.red),vt(-4.15,1.05,-1.15,2.1,Ce.blue);let ot=At({color:14200406,metalness:1,roughness:.3}),Xt=We(15854034,{roughness:.8}),Bt=Ft([[0,0],[.105,0],[.115,.02],[.115,.42],[.1,.5],[.05,.66],[.045,.8],[.055,.81],[.055,.84],[0,.84]],16),an=se(.058,.058,.03,12),Ct=se(.118,.118,.2,16,!0);function bn(x,U,te,ce,he,pe=20){let ze=Fe(x,U,te,Ae);ze.rotation.y=ce,ze.scale.setScalar(.55);let nt=We(he,{roughness:.42,envMapIntensity:.7,bumpScale:.1});R(de(1.34,.05,1.08,.02),nt,ze,0,.025,0);for(let ct of[-.515,.515])R(de(1.34,.72,.05,.02),nt,ze,0,.36,ct),R(de(.42,.12,.06,.03),We(1776927),ze,0,.58,ct);for(let ct of[-.645,.645])R(de(.05,.72,1.08,.02),nt,ze,ct,.36,0),R(de(.06,.12,.36,.03),We(1776927),ze,ct,.58,0);for(let ct=0;ct<5;ct++)for(let ft=0;ft<4;ft++){if(ct*4+ft>=pe)continue;let lt=-.5+ct*.25,pt=-.375+ft*.25;R(Bt,k.bottle,ze,lt,.06,pt),R(an,ot,ze,lt,.915,pt),R(Ct,Xt,ze,lt,.33,pt).castShadow=!1}return ze}let zt=.72*.55;for(let x=0;x<3;x++)bn(-2.75,x*zt,.95,.3-x*.05,Ce.yellow,x===2?20:0);for(let x=0;x<2;x++)bn(-3.62,x*zt,1.2,-.15+x*.08,3115602,x===1?14:0);bn(-4.55,0,1.7,-.35,Ce.red,20);let kt=Fe(-6.35,0,-2.75,Ae);kt.rotation.y=.5,kt.rotation.x=-.24;for(let x of[-.3,.3])Ot([x,.12,0],[x,2,0],.03,Xe(Ce.red),kt),R(vn(.2,.075,24),k.rubber,kt,x*1.35,.2,-.12).rotation.y=Te/2,R(se(.09,.09,.1,12),k.polished,kt,x*1.35,.2,-.12).rotation.z=Te/2;for(let x of[.5,1.1,1.7])Ot([-.3,x,0],[.3,x,0],.025,Xe(Ce.red),kt);R(de(.74,.03,.42,.01),k.steelDark,kt,0,.1,.2),Ki([[-.3,2,0],[-.3,2.2,-.12],[.3,2.2,-.12],[.3,2,0]],.03,Xe(Ce.red),kt),_n("projekty",[10.05,2.08,-2.5],"Kolik piv je v sudu","Pades\xE1tilitrov\xFD sud vysta\u010D\xED p\u0159esn\u011B na sto p\u016Fllitr\u016F. Sudy jsou z nerezov\xE9 oceli a pivo z nich do v\xFD\u010Depu vytla\u010Duje oxid uhli\u010Dit\xFD."),_n("projekty",[11.45,1.45,-.42],"Pro\u010D jsou lahve hn\u011Bd\xE9","Pivo nesn\xE1\u0161\xED sv\u011Btlo. Na slunci chmelov\xE9 l\xE1tky rychle z\xEDskaj\xED nep\u0159\xEDjemnou pachu\u0165. Hn\u011Bd\xE9 sklo v\u011Bt\u0161inu \u0161kodliv\xE9ho sv\u011Btla zadr\u017E\xED.");let Dt=Fe(10.6,3.5,-5.04);R(de(2,.07,.44,.02),k.wood,Dt,0,0,.23);for(let x of[-.75,.75])R(de(.05,.3,.05,.01),k.steelDark,Dt,x,-.18,.04),Ot([x,-.3,.04],[x,-.04,.4],.018,k.steelDark,Dt);R(de(.28,.1,.28,.015),We(2827296,{roughness:.35}),Dt,-.05,.085,.26),$t(Ri(["MIST\u0158I PRAHY"],{w:256,h:64,bg:"#E8B93C",fg:"#3a2a08",size:40}),.22,.055,Dt,-.05,.085,.402,{rough:.4}),R(Ft([[0,0],[.1,0],[.11,.02],[.04,.05],[.03,.1],[.03,.2],[.06,.24],[.17,.3],[.215,.42],[.225,.56],[.205,.56],[.195,.42],[.15,.32],[0,.27]],36),k.gold,Dt,-.05,.135,.26);for(let x of[-1,1])R(vn(.085,.014,24),k.gold,Dt,-.05+x*.235,.565,.26).scale.set(.75,1.1,1);{let x=Fe(.62,.035,.18,Dt);x.rotation.set(-.2,-.25,.1),R(de(.055,.2,.035,.012),k.wood,x,0,.1,0),R(se(.17,.17,.016,36),k.wood,x,0,.35,0).rotation.x=Te/2,R(se(.165,.165,.012,36),We(Ce.red,{roughness:.75}),x,0,.35,.013).rotation.x=Te/2,R(se(.165,.165,.012,36),We(1908513,{roughness:.75}),x,0,.35,-.013).rotation.x=Te/2}let ln=Fe(.28,.075,.33,Dt);ln.userData.dyn=!0,R(Qt(.04,14),Xe(16777215),ln).castShadow=!1,fr.push(x=>{ln.position.y=.075+Math.abs(Math.sin(x*3.4))*.2});{let x=Fe(-.66,.035,.16,Dt);x.rotation.set(-.2,.28,0),R(de(.33,.54,.028,.012),We(1776927,{roughness:.3,bumpScale:0}),x,0,.27,0),$t(Wt(256,420,U=>{let te=U.createLinearGradient(0,0,0,240);te.addColorStop(0,"#3F68A8"),te.addColorStop(1,"#233D2F"),U.fillStyle="#16211c",U.fillRect(0,0,256,420),U.fillStyle=te,U.fillRect(0,0,256,240),U.fillStyle="rgba(255,255,255,.92)",U.beginPath(),U.arc(128,120,46,0,7),U.fill(),U.fillStyle="#233D2F",U.beginPath(),U.moveTo(113,96),U.lineTo(153,120),U.lineTo(113,144),U.closePath(),U.fill(),U.fillStyle="#F1CF63",U.textAlign="center",U.font='400 66px "Anton", sans-serif',U.fillText("820 000",128,326),U.fillStyle="#F2EAD8",U.font='700 30px "Space Grotesk", sans-serif',U.fillText("zhl\xE9dnut\xED",128,374)},{srgb:!0}),.3,.49,x,0,.27,.0155,{lit:!0})}R(de(5.4,1.56,1.5,.05),k.barFront,Ae,1.2,.8,.3),R(de(5.3,.14,1.4,.02),We(2764079),Ae,1.2,.07,.28);for(let x of[-.75,.55,1.85,3.15])R(de(1.12,1.05,.05,.03),At({map:rt.wood,color:10120519,roughness:.5}),Ae,x,.84,1.06),R(de(1,.92,.03,.02),k.barFront,Ae,x,.84,1.085);R(de(5.8,.13,1.95,.05),k.barTop,Ae,1.2,1.635,.32),R(de(5.84,.05,.05,.02),k.brass,Ae,1.2,1.6,1.3),Ot([-1.4,.34,1.34],[3.8,.34,1.34],.04,k.brass,Ae,14);for(let x of[-1.2,1.2,3.6])Ot([x,.34,1.34],[x,.34,1.06],.025,k.brass,Ae,8),R(Qt(.055,10),k.brass,Ae,x,.34,1.34);let O=1.7,cn=.62,at=Fe(.6,O,-.05,Ae);at.scale.setScalar(cn),R(se(.2,.22,.05,28),k.chrome,at,0,.025,0),R(se(.1,.12,.95,24),k.chrome,at,0,.5,0),R(se(.095,.095,1.5,24),k.chrome,at,0,1,0).rotation.z=Te/2;for(let x of[-1,1])R(Qt(.097,16),k.chrome,at,x*.75,1,0);let wt=Ft([[0,0],[.03,0],[.036,.04],[.052,.3],[.045,.38],[0,.4]],16),Me=null;[-.5,0,.5].forEach((x,U)=>{R(se(.04,.04,.22,12),k.chrome,at,x,1,.16).rotation.x=Te/2,R(Qt(.065,14),k.chrome,at,x,1,.29),R(se(.032,.022,.2,12),k.chrome,at,x,.88,.32).rotation.x=.2;let te=Fe(x,1.06,.29,at);te.rotation.x=-.22,U===1&&(te.userData.dyn=!0,Me=te),R(wt,Xe([16052712,Ce.green,1908513][U]),te),R(se(.05,.05,.05,12),k.brass,te,0,.16,0)}),R(se(.05,.05,.3,12),k.chrome,at,0,1.2,0);let Ut=Fe(0,1.62,0,at);R(se(.3,.3,.14,40),k.chrome,Ut).rotation.x=Te/2,$t(rt.koza,.55,.55,Ut,0,0,.072,{lit:!0,round:!0}),R(de(1.7,.05,.62,.02),k.chrome,at,0,.03,.42);{let x=R(new Nn(1.6,.52),At({map:rt.grate,metalness:.9,roughness:.35,bumpMap:rt.grate,bumpScale:1}),at,0,.057,.42);x.rotation.x=-Te/2,x.castShadow=!1}let Ge=Wt(4,128,x=>{let U=x.createLinearGradient(0,0,0,128);U.addColorStop(.15,"#d38a0c"),U.addColorStop(.5,"#b56a05"),U.addColorStop(.85,"#8a4702"),x.fillStyle=U,x.fillRect(0,0,4,128)},{srgb:!0}),Ze=vs({map:Ge,roughness:.1,emissive:10113536,emissiveIntensity:.22,envMapIntensity:.6,clearcoat:.5}),T=.28,v=Ft([[0,0],[.42,0],[.47,.03],[.48,.1],[.5,.5],[.485,.98],[.47,1],[.455,.98],[.46,.5],[.445,.13],[.41,.1],[0,.1]],40),H=Ft([[0,0],[.4,0],[.42,.04],[.435,.4],[.42,.8],[0,.8]],36),ae=new hs(new Wi([[.47,.82,0],[.7,.86,0],[.84,.66,0],[.84,.4,0],[.7,.22,0],[.47,.24,0]].map(x=>new D(...x))),28,.065,12),ne=Kc(Array.from({length:24},(x,U)=>{let te=U/12|0,ce=U%12/12*2*Te+te*.26,he=Qt(.085,12);return he.applyMatrix4(new _t().compose(new D(Math.cos(ce)*.47,.42+te*.3,Math.sin(ce)*.47),new Hn().setFromEuler(new jn(0,-ce+Te/2,0)),new D(1,1.5,.35))),he})),ge=Ft([[0,0],[.44,0],[.455,.08],[.44,.18],[.3,.28],[0,.32]],32),ye=Qt(1,12);function Q(x,U,te,ce,he){let pe=Fe(x,U,te,Ae);pe.scale.setScalar(T),pe.rotation.y=ce;let ze=R(H,Ze,pe,0,.112,0);ze.castShadow=!1,ze.userData.dyn=he,Fn(v,pe,0,.012,0),Fn(ae,pe);let nt=R(ne,k.glassSoft,pe);nt.castShadow=!1,nt.receiveShadow=!1,nt.renderOrder=4;let ct=Fe(0,.892,0,pe);ct.userData.dyn=he,R(ge,k.foam,ct);let ft=ni(77);for(let en=0;en<26;en++){let Bn=ft()*6.28,ii=.1+ft()*.34,fi=.07+ft()*.11;R(ye,k.foam,ct,Math.cos(Bn)*ii,.18+ft()*.12-ii*.1,Math.sin(Bn)*ii).scale.setScalar(fi)}[[.46,.06,.16,.1],[.5,-.04,.18,.075],[.51,-.14,.2,.05],[-.3,.09,.38,.09],[-.34,0,.4,.05]].forEach(([en,Bn,ii,fi])=>R(ye,k.foam,ct,en,Bn,ii).scale.setScalar(fi));let lt=null,pt=null;return he&&(lt=R(se(.428,.428,1,32),k.foam,pe,0,.5,0),lt.userData.dyn=!0,lt.castShadow=!1,lt.visible=!1,pt=R(vn(.512,.016,48),_l(15847267),pe),pt.rotation.x=Te/2,pt.userData.dyn=!0,pt.castShadow=!1,pt.visible=!1),{g:pe,beer:ze,fm:ct,col:lt,ringT:pt}}let $=(x,U,te,ce=.008)=>{let he=R(de(.2,ce,.2,.004),We(15195330,{roughness:.9}),Ae,x,O+ce/2,U);he.rotation.y=te,$t(rt.koza,.18,.18,Ae,x,O+ce+.001,U,{rx:-Te/2,round:!0,rough:.9}).rotation.z=te};$(.22,.6,.3),Q(.22,O+.009,.6,2.5,!1),$(1.5,.7,-.4,.05),$(1.72,.52,.2);let xe=O+.036,I=-.05+.34*cn,K=Q(.6,xe,I,-.5,!0),Z=R(se(.011,.008,1,8),At({color:14721066,emissive:12745226,emissiveIntensity:.6,roughness:.15}),Ae,.6,O+.3,I);Z.userData.dyn=!0,Z.castShadow=!1,Z.visible=!1;let me=40,le=new Ur(Qt(.012,6),new Gn({color:16773304}),me);le.userData.dyn=!0,le.castShadow=!1,K.g.add(le);{let x=ni(13),U=[];for(let ce=0;ce<me;ce++)U.push([x()*6.28,.12+x()*.28,x(),.5+x()*.9]);let te=new _t;fr.push(ce=>{if(le.visible){for(let he=0;he<me;he++){let[pe,ze,nt,ct]=U[he],ft=(ce*.11*ct+nt)%1;te.makeTranslation(Math.cos(pe+ft)*ze,.14+ft*.72*gt.shown,Math.sin(pe+ft)*ze),le.setMatrixAt(he,te)}le.instanceMatrix.needsUpdate=!0}})}let fe=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x)),Oe=O+.775*cn,et=0;gt.shown=gt.level,dd=x=>{let U=Math.min(250,Math.max(0,x-et));et=x;let te=0,ce=!1,he,pe,ze=0;if(tt.on){tt.hold&&(tt.L+=U*34e-5,tt.L>1.05&&tt.over()),tt.o+=((tt.hold?1:0)-tt.o)*Math.min(1,U/90),te=tt.o,ce=tt.hold,he=Math.min(1,tt.L);let ft=tt.hold||tt.t1<0?0:fe((x-tt.t1)/700),lt=tt.L>.03;ze=lt?(1-he)*.8*ft:0,pe=lt?tt.hold?.4:.4+((tt.spill?1.12:he>.95?.3:1)-.4)*ft:0}else{if(gt.t0>=0&&x>=gt.t0){let ft=gt.from>.02?450:0,lt=x-gt.t0;if(lt<ft){let pt=1-lt/ft;gt.level=gt.from*pt,gt.foam=gt.fromFoam*pt}else{let pt=lt-ft;gt.level=fe((pt-250)/3200),gt.foam=fe((pt-1500)/2300),ce=pt>250&&pt<3450,te=pt<3450?fe(pt/250):1-fe((pt-3450)/300),pt>3800&&(gt.t0=-1,gt.busy=!1,gt.level=gt.foam=1,di.shadowMap.needsUpdate=!0,document.body.classList.remove("pouring"))}}he=gt.level,pe=gt.foam}gt.shown=he;let nt=.112+.8*he;K.beer.scale.y=Math.max(.002,he),K.beer.visible=he>.01,K.col.visible=ze>.004,K.col.scale.y=Math.max(.004,ze),K.col.position.y=nt+ze/2,K.fm.position.y=tt.on?nt+ze-.02:.112+.78*he,K.fm.scale.setScalar(Math.max(.001,pe)),K.fm.visible=pe>.02,le.visible=he>.15,K.ringT.visible=tt.on&&tt.ring,K.ringT.position.y=.112+.8*tt.c;let ct=xe+nt*T;Z.visible=ce,Z.scale.y=Math.max(.01,Oe-ct),Z.position.y=(Oe+ct)/2,Me.rotation.x=-.22+.85*te};let ue=Ft([[0,0],[.16,0],[.18,.03],[.2,.36],[.235,.62],[.225,.66],[.19,.36],[.165,.05],[0,.05]],24);R(de(.66,.02,.4,.008),k.chrome,Ae,2.25,O+.01,0);for(let[x,U]of[[2.03,-.08],[2.25,-.1],[2.47,-.07],[2.14,.09],[2.37,.1]])Fn(ue,Ae,x,O+.02,U).scale.setScalar(.4);for(let[x,U]of[[-.6,2.35],[3.2,2.45]]){let te=Fe(x,0,U,Ae);R(Ft([[0,1.22],[.36,1.22],[.4,1.26],[.4,1.3],[.34,1.34],[0,1.36]],28),k.barTop,te);for(let ce=0;ce<4;ce++){let he=ce*Te/2+Te/4;Ot([Math.cos(he)*.26,1.22,Math.sin(he)*.26],[Math.cos(he)*.42,0,Math.sin(he)*.42],.03,k.steelDark,te)}Ci(te,.37,.022,.42,k.brass)}let He=Fe(1.5,4.4,-3.3,Ae);R(de(3.9,1.15,.14,.06),Xe(Ce.green),He),R(de(4.02,1.27,.08,.05),k.brass,He,0,0,-.03),$t(Ri(["NA ZDRAV\xCD!"],{w:1024,h:256,bg:"#233D2F",fg:"#F2EAD8",size:168}),3.66,.915,He,0,0,.075,{rough:.5});let je=Fe(3.75,2.75,-3.32,Ae);je.scale.setScalar(.8),R(de(1.9,2.5,.1,.03),k.wood,je),$t(Wt(380,512,x=>{x.fillStyle="#1e2a25",x.fillRect(0,0,380,512),x.fillStyle="rgba(255,255,255,0.05)";let U=ni(3);for(let te=0;te<60;te++)x.fillRect(U()*380,U()*512,40+U()*120,2+U()*5);x.fillStyle="#f3efe4",x.textAlign="center",x.font='600 62px "Caveat", cursive',x.fillText("Dnes na \u010Depu",190,78),x.strokeStyle="#f3efe4",x.lineWidth=3,x.beginPath(),x.moveTo(60,100),x.lineTo(320,104),x.stroke(),x.font='600 50px "Caveat", cursive',x.fillStyle="#F1CF63",x.fillText("Podskalsk\xE1 koza",190,172),x.font='600 36px "Caveat", cursive',x.fillStyle="#f3efe4",x.fillText("sv\u011Btl\xFD le\u017E\xE1k 12\xB0",190,214),x.font='600 44px "Caveat", cursive',[["Polotmav\xE9","13\xB0"],["P\u0161eni\u010Dn\xE9","11\xB0"],["Tmav\xFD speci\xE1l","14\xB0"]].forEach(([te,ce],he)=>{x.textAlign="left",x.fillStyle="#f3efe4",x.fillText(te,36,310+he*72),x.textAlign="right",x.fillStyle="#F1CF63",x.fillText(ce,346,310+he*72)})},{srgb:!0}),1.68,2.26,je,0,0,.052,{rough:.95});let be=[[-6.2,7.6,-3.42],[-3.5,6.7,-3.42],[-.5,7.5,-3.42],[2.4,6.6,-3.42],[5.6,7.6,-3.42]];Ki(be,.03,We(Ce.hopDark),Ae);let Mt=new Wi(be.map(x=>new D(...x))),Ht=Qt(.075,8);for(let x=0;x<=36;x++){let U=Mt.getPoint(x/36),te=(.8+x*37%10/20)*.6,ce=Fe(U.x,U.y-.08,U.z+x%2*.08,Ae);ce.scale.setScalar(te),ce.rotation.z=Math.sin(x*1.7)*.25;for(let he=0;he<5;he++){let pe=[.07,.115,.125,.1,.05][he],ze=[4,6,6,5,3][he];for(let nt=0;nt<ze;nt++){let ct=nt/ze*2*Te+he*.5,ft=R(Ht,We(he%2?Ce.hop:9420117,{roughness:.7}),ce,Math.cos(ct)*pe,-he*.085,Math.sin(ct)*pe);ft.scale.set(1,1.25,.6),ft.rotation.y=-ct+Te/2,ft.rotation.x=.35}}if(x%3===0){let he=R(Qt(.16,8),We(Ce.hopDark,{roughness:.7}),ce,.14,.1,0);he.scale.set(1,.08,.7),he.rotation.z=.5}}for(let[x,U,te]of[[5.5,-1.75,.3],[6.55,.05,1.2]]){let ce=Fe(x,0,U,Ae);ce.rotation.y=te;let he=At({map:rt.wood,roughness:.6,color:13804398});R(Ft([[0,.03],[.6,.03],[.64,0],[.7,.2],[.8,.6],[.84,1],[.8,1.4],[.7,1.8],[.64,2],[.6,1.97],[0,1.97]],36),he,ce);for(let[pe,ze]of[[.14,.69],[.5,.785],[1.5,.785],[1.86,.69]])R(se(ze,ze+(pe<1?.02:-.02),.09,36,!0),k.steelDark,ce,0,pe,0);R(se(.05,.05,.16,10),k.brass,ce,0,.5,.82).rotation.x=Te/2,R(de(.04,.14,.04,.01),k.brass,ce,0,.6,.88)}_n("kontakt",[14.49,2.5,-1.27],"Hladinka, \u0161nyt, ml\xEDko","V \u010Cesku se \u010Depuje n\u011Bkolika zp\u016Fsoby. Hladinka je klasika s hustou p\u011Bnou zhruba na t\u0159i prsty. \u0160nyt je men\u0161\xED pivo s vy\u0161\u0161\xED p\u011Bnou. Ml\xEDko je skoro sam\xE1 p\u011Bna."),_n("kontakt",[15.11,2.5,-1.27],"Z\xE1kon o \u010Distot\u011B piva","Bavorsk\xFD z\xE1kon o \u010Distot\u011B piva z roku 1516 povoloval jen vodu, je\u010Dmen a chmel. O kvasink\xE1ch se tehdy je\u0161t\u011B nev\u011Bd\u011Blo."),_n("kontakt",[14.8,2.22,-1.2],"Nato\u010Dit si s\xE1m","","pour"),gx()}function gx(){Tn.updateMatrixWorld(!0);let i=new Map;Tn.traverse(s=>{if(!s.isMesh||s.isInstancedMesh)return;let r=s.material;if(r.transparent)return;for(let a=s;a;a=a.parent)if(a.userData.dyn)return;let o=r.uuid+(s.castShadow?"c":"")+(s.receiveShadow?"r":"");i.has(o)||i.set(o,[]),i.get(o).push(s)});let e=0,t=0,n=0;for(let s of i.values()){e+=s.length;let r=s.map(c=>{let l=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let h of Object.keys(l.attributes))["position","normal","uv"].includes(h)||l.deleteAttribute(h);return l.applyMatrix4(c.matrixWorld),l}),o=Kc(r,!1);if(r.forEach(c=>c.dispose()),!o){t+=s.length;continue}let a=new sn(o,s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,a.matrixAutoUpdate=!1,Tn.add(a),s.forEach(c=>c.parent.remove(c)),t++,n+=o.attributes.position.count/3}window.__stats={before:e,after:t,tris:Math.round(n)}}var Li=[{key:"intro",p:{pos:[-27,9.5,17],look:[-8,2.6,-1.5]},l:{pos:[-22,7.5,16],look:[-6,2.8,-2]}},{key:"kdo",p:{pos:[-13.6,4.8,18],look:[-13.6,2.4,-1.5]},l:{pos:[-16.3,3.8,12],look:[-16.3,3.5,-2]}},{key:"vzdelani",p:{pos:[-5.3,4.9,19.2],look:[-5.3,2.2,-2.5]},l:{pos:[-7.3,3.9,11.5],look:[-7.3,3.7,-2.5]}},{key:"zkusenosti",p:{pos:[4.62,2.75,2.9],look:[4.62,1.6,-1.9]},l:{pos:[3.3,2.6,3.4],look:[3.3,2.1,-1.9]}},{key:"projekty",p:{pos:[10.4,3.4,8.2],look:[10.4,.4,-1.5]},l:{pos:[8,2.6,6.2],look:[8,1.6,-1.5]}},{key:"uspechy",p:{pos:[10.6,3.6,.6],look:[10.6,3.27,-4.8]},l:{pos:[9,3.7,.8],look:[9,3.6,-4.8]}},{key:"kontakt",p:{pos:[14.8,2.5,2.3],look:[14.8,2,-1.3]},l:{pos:[14.15,2.45,1.3],look:[14.15,2.2,-1.3]}}],xx={p:{pos:[-36,18,36],look:[-6,2.5,-2]},l:{pos:[-31,15,32],look:[-4,2.8,-2]}},bs=Li.length-1,od=+Pi.get("hold")||0,fd=3e3,pd=[3200,12500,12e3,13500,12500,11e3,1e9].map((i,e)=>od&&e<bs?od:i),Es=[...document.querySelectorAll("main .card")],Rl=document.getElementById("dots"),yx=document.getElementById("hot"),md=document.getElementById("fact");Li.forEach((i,e)=>{let t=document.createElement("button");t.setAttribute("aria-label","Zast\xE1vka "+(e+1)),t.onclick=()=>Di(e,!0),Rl.appendChild(t)});var vx=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Al=!($i||vx),mr=!0,It=0,gr=null,Ms=null,nh=0,ih=fd,sh=1,Xn=!1,vo=!$i,$c=0,mo=0,go=1,Ii=null,ti={pos:new D,look:new D},On=new D,Ss=new D,Qc=new De,gd=new De,El=new D,xd=i=>({pos:new D(...i.pos),look:new D(...i.look)}),Mx={kdo:[-13.6,1.25,.1],vzdelani:[-5.3,.9,-3],zkusenosti:[4.62,1.45,-1.45],projekty:[10.4,0,.7],kontakt:[14.8,1.68,-.75]};function Mo(i){let e=xd(Li[i][mr?"p":"l"]),t=Mx[Li[i].key];if(mr&&t){let n=Es[i].offsetTop/window.innerHeight-.035,s=Math.tan(Qi.fov*Te/360),r=c=>Math.hypot(c.x-e.pos.x,c.z-e.pos.z),o=Math.atan2(e.look.y-e.pos.y,r(e.look)),a=Math.atan2(t[1]-e.pos.y,Math.hypot(t[0]-e.pos.x,t[2]-e.pos.z));.5-Math.tan(a-o)/(2*s)>n&&(e.look.y=e.pos.y+Math.tan(Math.max(a-Math.atan((.5-n)*2*s),o-.35))*r(e.look))}return e}var Sx=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function So(i){vo=i,document.body.classList.toggle("paused",!i),i&&(mo=_s(),go=2200)}function _x(i=0){gt.busy||(gt.busy=!0,gt.from=gt.level,gt.fromFoam=gt.foam,gt.t0=_s()+i,document.body.classList.add("pouring"))}function yd(i){Es.forEach((e,t)=>e.classList.toggle("on",t===i&&!Ii&&!tt.on)),[...Rl.children].forEach((e,t)=>e.classList.toggle("on",t===i)),document.getElementById("prev").disabled=i===0,document.getElementById("next").disabled=i===bs,document.body.dataset.stop=Li[i].key,Li[i].key==="kontakt"&&!gt.started&&(gt.started=!0,_x(500))}function xr(i=!0){Ii&&(Ii.el.classList.remove("open"),Ii=null,md.classList.remove("on"),i&&!Xn&&Es[It].classList.add("on"))}function vd(i){Ii&&Ii.el.classList.remove("open"),Ii=i,i.el.classList.add("open"),So(!1),document.getElementById("factt").textContent=i.t,document.getElementById("factp").textContent=i.x,Es.forEach(e=>e.classList.remove("on")),md.classList.add("on")}function Di(i,e){i=Math.max(0,Math.min(bs,i)),!(i===It&&!Xn)&&(e&&So(!1),xr(!1),oh(!1),gr={pos:On.clone(),look:Ss.clone()},Ms=Mo(i),It=i,nh=_s(),ih=Al?fd:1,sh=1,Xn=!0,Es.forEach(t=>t.classList.remove("on")),[...Rl.children].forEach((t,n)=>t.classList.toggle("on",n===i)))}function Md(){let i=window.innerWidth,e=window.innerHeight;if(mr=e>i*1.05,di.setSize(i,e,!1),Qi.aspect=i/e,Qi.fov=mr?46:40,Qi.updateProjectionMatrix(),document.body.classList.toggle("portrait",mr),Xn)Ms=Mo(It);else{let t=Mo(It);ti.pos.copy(t.pos),ti.look.copy(t.look)}}window.addEventListener("resize",Md);document.getElementById("next").onclick=()=>Di(It+1,!0);document.getElementById("prev").onclick=()=>Di(It-1,!0);document.getElementById("play").onclick=()=>{vo?So(!1):(xr(),So(!0),It===bs&&Di(0,!1))};document.getElementById("factx").onclick=()=>xr();document.getElementById("pour").onclick=()=>rh();var Sd=document.getElementById("game"),wn=document.getElementById("hold"),xo=document.getElementById("gnext"),Zt={round:0,stars:0,state:"off"},Tl=[{t:"hladinku",c:.76,h:.08,d:"Hladinka je klasika: piva zhruba do t\u0159\xED \u010Dtvrtin a naho\u0159e hust\xE1 p\u011Bna."},{t:"\u0161nyt",c:.42,h:.1,d:"\u0160nyt je men\u0161\xED pivo: piva jen kolem poloviny a nad n\xEDm vysok\xE1 p\u011Bna."},{t:"ml\xEDko",c:.14,h:.08,d:"Ml\xEDko je skoro sam\xE1 p\u011Bna: piva jen trocha na dn\u011B."}],yo=(i,e)=>{document.getElementById(i).textContent=e};function _d(i){let e=document.getElementById("gs");e.hidden=i<0,e.innerHTML="";for(let t=0;t<3;t++){let n=document.createElement("i");t<i&&(n.className="f"),e.appendChild(n)}}function eh(i){let e=Tl[i];Zt.round=i,Zt.state="ready",Object.assign(tt,{hold:!1,L:0,t1:-1,c:e.c,ring:!0,spill:!1}),yo("gr",i+1),yo("gt","Nato\u010Dte "+e.t),yo("gd",e.d+" Dr\u017Ete tla\u010D\xEDtko a pus\u0165te, a\u017E pivo dos\xE1hne \u017Elut\xE9 rysky."),_d(-1),wn.hidden=!1,wn.textContent="Dr\u017Eet a \u010Depovat",wn.classList.remove("down"),xo.hidden=!0}function rh(){Xn||Li[It].key!=="kontakt"||tt.on||(So(!1),xr(!1),gt.t0=-1,gt.busy=!1,document.body.classList.remove("pouring"),document.body.classList.add("gaming"),tt.on=!0,tt.o=0,Zt.stars=0,Es.forEach(i=>i.classList.remove("on")),Sd.classList.add("on"),eh(0))}function oh(i=!0){tt.on&&(tt.on=!1,tt.hold=!1,Zt.state="off",gt.level=gt.foam=1,document.body.classList.remove("gaming"),Sd.classList.remove("on"),i&&!Xn&&Es[It].classList.add("on"))}function Cl(i){if(Zt.state!=="pouring")return;Zt.state="done",tt.hold=!1,tt.spill=!!i,tt.t1=_s(),tt.ring=!1,wn.classList.remove("down");let e=Tl[Zt.round],t=tt.L,n=Math.abs(t-e.c),s,r;i?(s=0,r="P\u0159eteklo. Kohout je pot\u0159eba zav\u0159\xEDt d\u0159\xEDv."):t<.03?(s=0,r="Skoro nic nenateklo. Tla\u010D\xEDtko je pot\u0159eba podr\u017Eet d\xE9le."):n<=e.h?(s=3,r=["P\u0159esn\u011B tak. Uk\xE1zkov\xE1 hladinka.","P\u0159esn\u011B tak. Uk\xE1zkov\xFD \u0161nyt.","P\u0159esn\u011B tak. Uk\xE1zkov\xE9 ml\xEDko."][Zt.round]):n<=e.h+.08?(s=2,r=t>e.c?"T\u011Bsn\u011B vedle, piva je o trochu v\xEDc.":"T\u011Bsn\u011B vedle, piva je o trochu m\xED\u0148."):(s=1,r=t<=.27?"Vy\u0161lo z toho sp\xED\u0161 ml\xEDko.":t<=.62?"Vy\u0161el z toho sp\xED\u0161 \u0161nyt.":t<=.9?"Vy\u0161la z toho sp\xED\u0161 hladinka.":"Vy\u0161el z toho \u010Dochtan, pivo skoro bez p\u011Bny."),Zt.stars+=s,_d(s),wn.hidden=!0,xo.hidden=!1,Zt.round<Tl.length-1?(xo.textContent="Dal\u0161\xED kolo",yo("gd",r)):(xo.textContent="Hr\xE1t znovu",yo("gd",r+" Celkem "+Zt.stars+" z 9 bod\u016F: "+(Zt.stars>=8?"v\xFD\u010Depn\xED mistr.":Zt.stars>=5?"\u0161ikovn\xFD v\xFD\u010Depn\xED.":"u\u010De\u0148 u p\xEDpy.")))}tt.over=()=>Cl(!0);var bd=i=>{if(Zt.state==="ready"){if(i&&i.pointerId!=null)try{wn.setPointerCapture(i.pointerId)}catch{}Zt.state="pouring",tt.hold=!0,wn.classList.add("down"),wn.textContent="Pus\u0165te v\u010Das"}};wn.addEventListener("pointerdown",i=>{i.preventDefault(),bd(i)});for(let i of["pointerup","pointercancel"])wn.addEventListener(i,()=>Cl(!1));wn.addEventListener("keydown",i=>{(i.key===" "||i.key==="Enter")&&!i.repeat&&(i.preventDefault(),bd())});wn.addEventListener("keyup",i=>{(i.key===" "||i.key==="Enter")&&Cl(!1)});wn.addEventListener("contextmenu",i=>i.preventDefault());xo.onclick=()=>{Zt.round<Tl.length-1?eh(Zt.round+1):(Zt.stars=0,eh(0))};document.getElementById("gamex").onclick=()=>oh();window.addEventListener("keydown",i=>{if(i.key==="Escape")return oh(),xr();tt.on&&i.target===wn||(["ArrowRight","ArrowDown","PageDown"].includes(i.key)&&Di(It+1,!0),["ArrowLeft","ArrowUp","PageUp"].includes(i.key)&&Di(It-1,!0))});var ad=0;window.addEventListener("wheel",i=>{if(tt.on)return;let e=performance.now();e<ad||Math.abs(i.deltaY)<12||(ad=e+900,Di(It+(i.deltaY>0?1:-1),!0))},{passive:!0});var Ed=0,Ad=0;window.addEventListener("touchstart",i=>{Ed=i.touches[0].clientX,Ad=i.touches[0].clientY},{passive:!0});window.addEventListener("touchend",i=>{if(tt.on)return;let e=i.changedTouches[0].clientX-Ed,t=i.changedTouches[0].clientY-Ad;if(Math.max(Math.abs(e),Math.abs(t))<45)return;let n=Math.abs(e)>Math.abs(t)?e<0:t<0;Di(It+(n?1:-1),!0)},{passive:!0});window.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&gd.set(i.clientX/window.innerWidth*2-1,i.clientY/window.innerHeight*2-1)},{passive:!0});await mx();wl.forEach(i=>{let e=document.createElement("div"),t=document.createElement("button");e.className="hs"+(i.act?" act":""),t.type="button",i.act?t.textContent=i.t:(t.setAttribute("aria-label","Zaj\xEDmavost: "+i.t),t.appendChild(document.createElement("i"))),t.onclick=()=>{Xn||i.stop!==Li[It].key||(i.act==="pour"?rh():Ii===i?xr():vd(i))},e.appendChild(t),yx.appendChild(e),i.el=e});Pi.has("fact")&&setTimeout(()=>vd(wl[+Pi.get("fact")]),50);Pi.has("game")&&setTimeout(()=>{rh(),+Pi.get("game")>0&&(Zt.state="pouring",tt.L=+Pi.get("game"),Cl(!1),tt.t1=_s()-2e3)},80);Md();It=$i?Math.max(0,Math.min(bs,+Pi.get("stop")||0)):0;{let i=Mo(It);ti.pos.copy(i.pos),ti.look.copy(i.look),On.copy(i.pos),Ss.copy(i.look)}document.body.classList.toggle("paused",!vo&&!$i);yd(It);Al?(gr=xd(xx[mr?"p":"l"]),Ms=Mo(0),On.copy(gr.pos),Ss.copy(gr.look),nh=_s(),ih=3600,sh=0,Xn=!0):($c=mo=_s(),go=pd[It]);var ld=0;function pr(i){if(ud=i,Xn){let o=Math.min(1,(i-nh)/ih),a=Sx(o),c=Math.sin(Te*a)*sh;On.lerpVectors(gr.pos,Ms.pos,a),Ss.lerpVectors(gr.look,Ms.look,a),On.y+=c*.8,On.z+=c*1.6,o>=1&&(Xn=!1,ti.pos.copy(Ms.pos),ti.look.copy(Ms.look),yd(It),$c=mo=i,go=pd[It])}else{let o=(i-$c)/1e3,a=ti.pos.distanceTo(ti.look),c=Al?1:0;On.copy(ti.pos).lerp(ti.look,.045*(1-Math.exp(-o/5))*c),On.x+=Math.sin(o*.33)*.012*a*c,On.y+=Math.sin(o*.26)*.004*a*c,Ss.copy(ti.look),vo&&!Ii&&i>mo+go&&It<bs&&Di(It+1,!1)}Qc.lerp(gd,.06);let e=On.distanceTo(Ss)*(Al?1:0);Qi.position.set(On.x+Qc.x*.022*e,On.y-Qc.y*.012*e,On.z),Qi.lookAt(Ss);let t=$i?3.2:i/1e3;fr.forEach(o=>o(t)),dd(i),di.render(Tn,Qi);let n=window.innerWidth,s=window.innerHeight,r=Li[It].key;for(let o of wl){let a=!Xn&&o.stop===r&&!(o.act&&gt.busy)&&!tt.on;a&&(El.copy(o.p).project(Qi),a=El.z<1,o.el.style.transform=`translate(${((El.x*.5+.5)*n).toFixed(1)}px,${((-El.y*.5+.5)*s).toFixed(1)}px)`),o.el.classList.toggle("show",a)}Rl.style.setProperty("--p",Xn?0:vo&&It<bs?Math.min(1,Math.max(0,(i-mo)/go)).toFixed(3):1),++ld===3&&(document.body.classList.add("ready"),window.__ready=!0),ld===6&&(di.shadowMap.autoUpdate=!1),th||requestAnimationFrame(pr)}th?(window.__frame=i=>pr(i),pr(0),pr(0),pr(0)):requestAnimationFrame(pr);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
