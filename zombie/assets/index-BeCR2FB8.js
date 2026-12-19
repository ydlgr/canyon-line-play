(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const pf="180",Y0=0,_u=1,$0=2,rp=1,mf=2,Oi=3,Wi=0,Mn=1,Pn=2,cs=0,ls=1,ac=2,xu=3,vu=4,J0=5,Is=100,Z0=101,Q0=102,em=103,tm=104,nm=200,im=201,sm=202,rm=203,Kl=204,Yl=205,am=206,om=207,cm=208,lm=209,hm=210,fm=211,um=212,dm=213,pm=214,$l=0,Jl=1,Zl=2,Tr=3,Ql=4,eh=5,th=6,nh=7,ap=0,mm=1,gm=2,hs=0,bm=1,_m=2,xm=3,op=4,vm=5,ym=6,Mm=7,yu="attached",Sm="detached",cp=300,wr=301,Ar=302,oc=303,ih=304,Lc=306,gs=1e3,gi=1001,cc=1002,Sn=1003,lp=1004,pa=1005,tn=1006,zo=1007,bi=1008,Ti=1009,hp=1010,fp=1011,Da=1012,gf=1013,Bs=1014,Ln=1015,_i=1016,bf=1017,_f=1018,Ua=1020,up=35902,dp=35899,pp=1021,mp=1022,Xn=1023,ka=1026,Na=1027,xf=1028,vf=1029,gp=1030,yf=1031,Mf=1033,Bo=33776,Ho=33777,Go=33778,Vo=33779,sh=35840,rh=35841,ah=35842,oh=35843,ch=36196,lh=37492,hh=37496,fh=37808,uh=37809,dh=37810,ph=37811,mh=37812,gh=37813,bh=37814,_h=37815,xh=37816,vh=37817,yh=37818,Mh=37819,Sh=37820,Eh=37821,Th=36492,wh=36494,Ah=36495,Rh=36283,Ch=36284,Ph=36285,Lh=36286,Em=2200,Tm=2201,wm=2202,Fa=2300,Oa=2301,$c=2302,mr=2400,gr=2401,lc=2402,Sf=2500,Am=2501,Rm=0,bp=1,Ih=2,Cm=3200,Pm=3201,_p=0,Lm=1,rs="",kt="srgb",gn="srgb-linear",hc="linear",vt="srgb",js=7680,Mu=519,Im=512,Dm=513,Um=514,xp=515,km=516,Nm=517,Fm=518,Om=519,Dh=35044,Su="300 es",xi=2e3,fc=2001;class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eu=1234567;const ya=Math.PI/180,Rr=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function zm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ma(i,e,t){return(1-t)*i+t*e}function Hm(i,e,t,n){return Ma(i,e,1-Math.exp(-t*n))}function Gm(i,e=1){return e-Math.abs(Ef(i,e*2)-e)}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xm(i,e){return i+Math.random()*(e-i)}function qm(i){return i*(.5-Math.random())}function Km(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*ya}function $m(i){return i*Rr}function Jm(i){return(i&i-1)===0&&i!==0}function Zm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eg(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*b,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*b,o*l);break;case"ZYZ":i.set(c*b,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bt={DEG2RAD:ya,RAD2DEG:Rr,generateUUID:ii,clamp:nt,euclideanModulo:Ef,mapLinear:zm,inverseLerp:Bm,lerp:Ma,damp:Hm,pingpong:Gm,smoothstep:Vm,smootherstep:Wm,randInt:jm,randFloat:Xm,randFloatSpread:qm,seededRandom:Km,degToRad:Ym,radToDeg:$m,isPowerOfTwo:Jm,ceilPowerOfTwo:Zm,floorPowerOfTwo:Qm,setQuaternionFromProperEuler:eg,normalize:_t,denormalize:ti};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],b=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=b,e[t+3]=_;return}if(f!==_||c!==u||l!==d||h!==b){let m=1-o;const p=c*u+l*d+h*b+f*_,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const T=Math.sqrt(v),C=Math.atan2(T,p*x);m=Math.sin(m*C)/T,o=Math.sin(o*C)/T}const y=o*x;if(c=c*m+u*y,l=l*m+d*y,h=h*m+b*y,f=f*m+_*y,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],b=r[a+3];return e[t]=o*b+h*f+c*d-l*u,e[t+1]=c*b+h*u+l*f-o*d,e[t+2]=l*b+h*d+o*u-c*f,e[t+3]=h*b-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*b,this._y=l*d*f-u*h*b,this._z=l*h*b+u*d*f,this._w=l*h*f-u*d*b;break;case"YXZ":this._x=u*h*f+l*d*b,this._y=l*d*f-u*h*b,this._z=l*h*b-u*d*f,this._w=l*h*f+u*d*b;break;case"ZXY":this._x=u*h*f-l*d*b,this._y=l*d*f+u*h*b,this._z=l*h*b+u*d*f,this._w=l*h*f-u*d*b;break;case"ZYX":this._x=u*h*f-l*d*b,this._y=l*d*f+u*h*b,this._z=l*h*b-u*d*f,this._w=l*h*f+u*d*b;break;case"YZX":this._x=u*h*f+l*d*b,this._y=l*d*f+u*h*b,this._z=l*h*b-u*d*f,this._w=l*h*f-u*d*b;break;case"XZY":this._x=u*h*f-l*d*b,this._y=l*d*f-u*h*b,this._z=l*h*b+u*d*f,this._w=l*h*f+u*d*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jc=new D,Tu=new On;class Qe{constructor(e,t,n,s,r,a,o,c,l){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],b=n[8],_=s[0],m=s[3],p=s[6],x=s[1],v=s[4],y=s[7],T=s[2],C=s[5],L=s[8];return r[0]=a*_+o*x+c*T,r[3]=a*m+o*v+c*C,r[6]=a*p+o*y+c*L,r[1]=l*_+h*x+f*T,r[4]=l*m+h*v+f*C,r[7]=l*p+h*y+f*L,r[2]=u*_+d*x+b*T,r[5]=u*m+d*v+b*C,r[8]=u*p+d*y+b*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,b=t*f+n*u+s*d;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/b;return e[0]=f*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zc=new Qe;function vp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tg(){const i=za("canvas");return i.style.display="block",i}const wu={};function Ba(i){i in wu||(wu[i]=!0,console.warn(i))}function ng(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Au=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){const i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?hc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ba("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ba("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:hc,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}const ct=ig();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xs;class sg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=za("canvas")),Xs.width=e.width,Xs.height=e.height;const s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rg=0;class Tf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qc(s[a].image)):r.push(Qc(s[a]))}else r=Qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ag=0;const el=new D;class qt extends Gs{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=gi,s=gi,r=tn,a=bi,o=Xn,c=Ti,l=qt.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=ii(),this.name="",this.source=new Tf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=cp;qt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],b=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(b+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,y=(d+1)/2,T=(p+1)/2,C=(h+u)/4,L=(f+_)/4,A=(b+m)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=L/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=L/r,s=A/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-b)*(m-b)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-b)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class og extends Gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tf(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends og{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class yp extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cg extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),to.subVectors(this.max,qr),qs.subVectors(e.a,qr),Ks.subVectors(e.b,qr),Ys.subVectors(e.c,qr),$i.subVectors(Ks,qs),Ji.subVectors(Ys,Ks),Ms.subVectors(qs,Ys);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-Ms.z,Ms.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,Ms.z,0,-Ms.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-Ms.y,Ms.x,0];return!tl(t,qs,Ks,Ys,to)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,qs,Ks,Ys,to))?!1:(no.crossVectors($i,Ji),t=[no.x,no.y,no.z],tl(t,qs,Ks,Ys,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new D,new D,new D,new D,new D,new D,new D,new D],Zn=new D,eo=new Ki,qs=new D,Ks=new D,Ys=new D,$i=new D,Ji=new D,Ms=new D,qr=new D,to=new D,no=new D,Ss=new D;function tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);const o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const lg=new Ki,Kr=new D,nl=new D;class oi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(nl)),this.expandByPoint(Kr.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Pi=new D,il=new D,io=new D,Zi=new D,sl=new D,so=new D,rl=new D;class Gr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){il.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(il);const r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=Zi.dot(this.direction),c=-Zi.dot(io),l=Zi.lengthSq(),h=Math.abs(1-a*a);let f,u,d,b;if(h>0)if(f=a*c-o,u=a*o-c,b=r*h,f>=0)if(u>=-b)if(u<=b){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-b?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=b?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(il).addScaledVector(io,u),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);const n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){sl.subVectors(t,e),so.subVectors(n,e),rl.crossVectors(sl,so);let a=this.direction.dot(rl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,e);const c=o*this.direction.dot(so.crossVectors(Zi,so));if(c<0)return null;const l=o*this.direction.dot(sl.cross(Zi));if(l<0||c+l>a)return null;const h=-o*Zi.dot(rl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,b,_,m){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,b,_,m)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,b,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=b,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*h,d=a*f,b=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+b*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=b+d*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,d=c*f,b=l*h,_=l*f;t[0]=u+_*o,t[4]=b*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-b,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,d=c*f,b=l*h,_=l*f;t[0]=u-_*o,t[4]=-a*f,t[8]=b+d*o,t[1]=d+b*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,d=a*f,b=o*h,_=o*f;t[0]=c*h,t[4]=b*l-d,t[8]=u*l+_,t[1]=c*f,t[5]=_*l+u,t[9]=d*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,d=a*l,b=o*c,_=o*l;t[0]=c*h,t[4]=_-u*f,t[8]=b*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+b,t[10]=u-_*f}else if(e.order==="XZY"){const u=a*c,d=a*l,b=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-b,t[2]=b*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,fg)}lookAt(e,t,n){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(n,Un),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(n,Un)),Qi.normalize(),ro.crossVectors(Un,Qi),s[0]=Qi.x,s[4]=ro.x,s[8]=Un.x,s[1]=Qi.y,s[5]=ro.y,s[9]=Un.y,s[2]=Qi.z,s[6]=ro.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],b=n[2],_=n[6],m=n[10],p=n[14],x=n[3],v=n[7],y=n[11],T=n[15],C=s[0],L=s[4],A=s[8],E=s[12],S=s[1],I=s[5],k=s[9],V=s[13],H=s[2],X=s[6],j=s[10],re=s[14],q=s[3],me=s[7],ge=s[11],Ce=s[15];return r[0]=a*C+o*S+c*H+l*q,r[4]=a*L+o*I+c*X+l*me,r[8]=a*A+o*k+c*j+l*ge,r[12]=a*E+o*V+c*re+l*Ce,r[1]=h*C+f*S+u*H+d*q,r[5]=h*L+f*I+u*X+d*me,r[9]=h*A+f*k+u*j+d*ge,r[13]=h*E+f*V+u*re+d*Ce,r[2]=b*C+_*S+m*H+p*q,r[6]=b*L+_*I+m*X+p*me,r[10]=b*A+_*k+m*j+p*ge,r[14]=b*E+_*V+m*re+p*Ce,r[3]=x*C+v*S+y*H+T*q,r[7]=x*L+v*I+y*X+T*me,r[11]=x*A+v*k+y*j+T*ge,r[15]=x*E+v*V+y*re+T*Ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],b=e[3],_=e[7],m=e[11],p=e[15];return b*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+_*(+t*c*d-t*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+m*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],b=e[12],_=e[13],m=e[14],p=e[15],x=f*m*l-_*u*l+_*c*d-o*m*d-f*c*p+o*u*p,v=b*u*l-h*m*l-b*c*d+a*m*d+h*c*p-a*u*p,y=h*_*l-b*f*l+b*o*d-a*_*d-h*o*p+a*f*p,T=b*f*c-h*_*c-b*o*u+a*_*u+h*o*m-a*f*m,C=t*x+n*v+s*y+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return e[0]=x*L,e[1]=(_*u*r-f*m*r-_*s*d+n*m*d+f*s*p-n*u*p)*L,e[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*p+n*c*p)*L,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*L,e[4]=v*L,e[5]=(h*m*r-b*u*r+b*s*d-t*m*d-h*s*p+t*u*p)*L,e[6]=(b*c*r-a*m*r-b*s*l+t*m*l+a*s*p-t*c*p)*L,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*d+t*c*d)*L,e[8]=y*L,e[9]=(b*f*r-h*_*r-b*n*d+t*_*d+h*n*p-t*f*p)*L,e[10]=(a*_*r-b*o*r+b*n*l-t*_*l-a*n*p+t*o*p)*L,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*d-t*o*d)*L,e[12]=T*L,e[13]=(h*_*s-b*f*s+b*n*u-t*_*u-h*n*m+t*f*m)*L,e[14]=(b*o*s-a*_*s-b*n*c+t*_*c+a*n*m-t*o*m)*L,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*L,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,b=r*f,_=a*h,m=a*f,p=o*f,x=c*l,v=c*h,y=c*f,T=n.x,C=n.y,L=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+y)*T,s[2]=(b-v)*T,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(u+p))*C,s[6]=(m+x)*C,s[7]=0,s[8]=(b+v)*L,s[9]=(m-x)*L,s[10]=(1-(u+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=$s.set(s[0],s[1],s[2]).length();const a=$s.set(s[4],s[5],s[6]).length(),o=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);const l=1/r,h=1/a,f=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=xi,c=!1){const l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let b,_;if(c)b=r/(a-r),_=a*r/(a-r);else if(o===xi)b=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===fc)b=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xi,c=!1){const l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s);let b,_;if(c)b=1/(a-r),_=a/(a-r);else if(o===xi)b=-2/(a-r),_=-(a+r)/(a-r);else if(o===fc)b=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=b,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $s=new D,Qn=new Ye,hg=new D(0,0,0),fg=new D(1,1,1),Qi=new D,ro=new D,Un=new D,Cu=new Ye,Pu=new On;class En{constructor(e=0,t=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Mp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ug=0;const Lu=new D,Js=new On,Li=new Ye,ao=new D,Yr=new D,dg=new D,pg=new On,Iu=new D(1,0,0),Du=new D(0,1,0),Uu=new D(0,0,1),ku={type:"added"},mg={type:"removed"},Zs={type:"childadded",child:null},al={type:"childremoved",child:null};class St extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new D,t=new En,n=new On,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Du,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Du,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Yr,ao,this.up):Li.lookAt(ao,Yr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Li),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mg),al.child=e,this.dispatchEvent(al),al.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}St.DEFAULT_UP=new D(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new D,Ii=new D,ol=new D,Di=new D,Qs=new D,er=new D,Nu=new D,cl=new D,ll=new D,hl=new D,fl=new pt,ul=new pt,dl=new pt;class jn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ii.subVectors(n,t),ol.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(Ii),c=ei.dot(ol),l=Ii.dot(Ii),h=Ii.dot(ol),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,b=(a*h-o*c)*u;return r.set(1-d-b,b,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fl.setScalar(0),ul.setScalar(0),dl.setScalar(0),fl.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(ul,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ii.subVectors(e,t),ei.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Qs.subVectors(s,n),er.subVectors(r,n),cl.subVectors(e,n);const c=Qs.dot(cl),l=er.dot(cl);if(c<=0&&l<=0)return t.copy(n);ll.subVectors(e,s);const h=Qs.dot(ll),f=er.dot(ll);if(h>=0&&f<=h)return t.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Qs,a);hl.subVectors(e,r);const d=Qs.dot(hl),b=er.dot(hl);if(b>=0&&d<=b)return t.copy(r);const _=d*l-c*b;if(_<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(er,o);const m=h*b-d*f;if(m<=0&&f-h>=0&&d-b>=0)return Nu.subVectors(r,s),o=(f-h)/(f-h+(d-b)),t.copy(s).addScaledVector(Nu,o);const p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},oo={h:0,s:0,l:0};function pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ef(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pl(a,r,e+1/3),this.g=pl(a,r,e),this.b=pl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ct.workingToColorSpace(on.copy(this),e),Math.round(nt(on.r*255,0,255))*65536+Math.round(nt(on.g*255,0,255))*256+Math.round(nt(on.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(on.copy(this),t);const n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=kt){ct.workingToColorSpace(on.copy(this),e);const t=on.r,n=on.g,s=on.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(oo);const n=Ma(es.h,oo.h,t),s=Ma(es.s,oo.s,t),r=Ma(es.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new We;We.NAMES=Sp;let gg=0;class Kn extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=ls,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Yl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Yl&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jt extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bi=bg();function bg(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function _g(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=nt(i,-65504,65504),Bi.floatView[0]=i;const e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function xg(i){const e=i>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(i&1023)]+Bi.exponentTable[e],Bi.floatView[0]}class co{static toHalfFloat(e){return _g(e)}static fromHalfFloat(e){return xg(e)}}const Ot=new D,lo=new je;let vg=0;class sn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dh&&(e.usage=this.usage),e}}class Ep extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tp extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ft extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let yg=0;const Gn=new Ye,ml=new St,tr=new D,kn=new Ki,$r=new Ki,Jt=new D;class rn extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?Tp:Ep)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(kn.min,$r.min),kn.expandByPoint(Jt),Jt.addVectors(kn.max,$r.max),kn.expandByPoint(Jt)):(kn.expandByPoint($r.min),kn.expandByPoint($r.max))}kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Jt.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(e,l),Jt.add(tr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new D,c[A]=new D;const l=new D,h=new D,f=new D,u=new je,d=new je,b=new je,_=new D,m=new D;function p(A,E,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,E),b.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(u),b.sub(u);const I=1/(d.x*b.y-b.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(b.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-b.x).multiplyScalar(I),o[A].add(_),o[E].add(_),o[S].add(_),c[A].add(m),c[E].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,E=x.length;A<E;++A){const S=x[A],I=S.start,k=S.count;for(let V=I,H=I+k;V<H;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const v=new D,y=new D,T=new D,C=new D;function L(A){T.fromBufferAttribute(s,A),C.copy(T);const E=o[A];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),y.crossVectors(C,E);const I=y.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,E=x.length;A<E;++A){const S=x[A],I=S.start,k=S.count;for(let V=I,H=I+k;V<H;V+=3)L(e.getX(V+0)),L(e.getX(V+1)),L(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){const b=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,b=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)u[b++]=l[d++]}return new sn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fu=new Ye,Es=new Gr,ho=new oi,Ou=new D,fo=new D,uo=new D,po=new D,gl=new D,mo=new D,zu=new D,go=new D;class rt extends St{constructor(e=new rn,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(gl.fromBufferAttribute(f,e),a?mo.addScaledVector(gl,h):mo.addScaledVector(gl.sub(t),h))}t.add(mo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(ho.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ho,Ou)===null||Es.origin.distanceToSquared(Ou)>(e.far-e.near)**2))&&(Fu.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Fu),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,_=u.length;b<_;b++){const m=u[b],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,T=v;y<T;y+=3){const C=o.getX(y),L=o.getX(y+1),A=o.getX(y+2);s=bo(this,p,e,n,l,h,f,C,L,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const b=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=b,p=_;m<p;m+=3){const x=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=bo(this,a,e,n,l,h,f,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,_=u.length;b<_;b++){const m=u[b],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,T=v;y<T;y+=3){const C=y,L=y+1,A=y+2;s=bo(this,p,e,n,l,h,f,C,L,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const b=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=b,p=_;m<p;m+=3){const x=m,v=m+1,y=m+2;s=bo(this,a,e,n,l,h,f,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Mg(i,e,t,n,s,r,a,o){let c;if(e.side===Mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wi,o),c===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(go);return l<t.near||l>t.far?null:{distance:l,point:go.clone(),object:i}}function bo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,fo),i.getVertexPosition(c,uo),i.getVertexPosition(l,po);const h=Mg(i,e,t,n,fo,uo,po,zu);if(h){const f=new D;jn.getBarycoord(zu,fo,uo,po,f),s&&(h.uv=jn.getInterpolatedAttribute(s,o,c,l,f,new je)),r&&(h.uv1=jn.getInterpolatedAttribute(r,o,c,l,f,new je)),a&&(h.normal=jn.getInterpolatedAttribute(a,o,c,l,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};jn.getNormal(fo,uo,po,u.normal),h.face=u,h.barycoord=f}return h}class wi extends rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(f,2));function b(_,m,p,x,v,y,T,C,L,A,E){const S=y/L,I=T/A,k=y/2,V=T/2,H=C/2,X=L+1,j=A+1;let re=0,q=0;const me=new D;for(let ge=0;ge<j;ge++){const Ce=ge*I-V;for(let Ee=0;Ee<X;Ee++){const De=Ee*S-k;me[_]=De*x,me[m]=Ce*v,me[p]=H,l.push(me.x,me.y,me.z),me[_]=0,me[m]=0,me[p]=C>0?1:-1,h.push(me.x,me.y,me.z),f.push(Ee/L),f.push(1-ge/A),re+=1}}for(let ge=0;ge<A;ge++)for(let Ce=0;Ce<L;Ce++){const Ee=u+Ce+X*ge,De=u+Ce+X*(ge+1),Je=u+(Ce+1)+X*(ge+1),ht=u+(Ce+1)+X*ge;c.push(Ee,De,ht),c.push(De,Je,ht),q+=6}o.addGroup(d,q,E),d+=q,u+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Cr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){const e={};for(let t=0;t<i.length;t++){const n=Cr(i[t]);for(const s in n)e[s]=n[s]}return e}function Sg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Eg={clone:Cr,merge:vn};var Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ap extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ts=new D,Bu=new je,Hu=new je;class Qt extends Ap{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,Hu),t.subVectors(Hu,Bu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const nr=-90,ir=1;class Ag extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(nr,ir,e,t);s.layers=this.layers,this.add(s);const r=new Qt(nr,ir,e,t);r.layers=this.layers,this.add(r);const a=new Qt(nr,ir,e,t);a.layers=this.layers,this.add(a);const o=new Qt(nr,ir,e,t);o.layers=this.layers,this.add(o);const c=new Qt(nr,ir,e,t);c.layers=this.layers,this.add(c);const l=new Qt(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}}class Rp extends qt{constructor(e=[],t=wr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rg extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:cs});r.uniforms.tEquirect.value=t;const a=new rt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=tn),new Ag(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Xt extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cg={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,b=.005;l.inputState.pinching&&u>d+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class wf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new wf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Af extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new D;class Ha{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ha(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rf extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const Jr=new D,rr=new D,ar=new D,or=new je,Zr=new je,Pp=new Ye,_o=new D,Qr=new D,xo=new D,Gu=new je,_l=new je,Vu=new je;class Lp extends St{constructor(e=new Rf){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new rn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cp(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Ha(n,3,0,!1)),sr.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new je(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-ar.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;vo(_o.set(-.5,-.5,0),ar,a,rr,s,r),vo(Qr.set(.5,-.5,0),ar,a,rr,s,r),vo(xo.set(.5,.5,0),ar,a,rr,s,r),Gu.set(0,0),_l.set(1,0),Vu.set(1,1);let o=e.ray.intersectTriangle(_o,Qr,xo,!1,Jr);if(o===null&&(vo(Qr.set(-.5,.5,0),ar,a,rr,s,r),_l.set(0,1),o=e.ray.intersectTriangle(_o,xo,Qr,!1,Jr),o===null))return;const c=e.ray.origin.distanceTo(Jr);c<e.near||c>e.far||t.push({distance:c,point:Jr.clone(),uv:jn.getInterpolation(Jr,_o,Qr,xo,Gu,_l,Vu,new je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vo(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*or.x-s*or.y,Zr.y=s*or.x+r*or.y):Zr.copy(or),i.copy(e),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(Pp)}const Wu=new D,ju=new pt,Xu=new pt,Pg=new D,qu=new Ye,yo=new D,xl=new oi,Ku=new Ye,vl=new Gr;class Ic extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ki),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(s),e.ray.intersectsSphere(xl)!==!1&&(Ku.copy(s).invert(),vl.copy(e.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;ju.fromBufferAttribute(s.attributes.skinIndex,e),Xu.fromBufferAttribute(s.attributes.skinWeight,e),Wu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Xu.getComponent(r);if(a!==0){const o=ju.getComponent(r);qu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pg.copy(Wu).applyMatrix4(qu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Dc extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Cf extends qt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Sn,h=Sn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yu=new Ye,Lg=new Ye;class Pf{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Lg;Yu.multiplyMatrices(o,t[r]),Yu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Pf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Cf(t,e,e,Xn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Dc),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Uh extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new Ye,$u=new Ye,Mo=[],Ju=new Ki,Ig=new Ye,ea=new rt,ta=new oi;class Lf extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Ju.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Ju)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),ta.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),$u.multiplyMatrices(n,cr),ea.matrixWorld=$u,ea.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){const c=Mo[a];c.instanceId=r,c.object=this,t.push(c)}Mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cf(new Float32Array(s*this.count),s,this.count,xf,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yl=new D,Dg=new D,Ug=new Qe;class Ps{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=yl.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new oi,kg=new je(.5,.5),So=new D;class If{constructor(e=new Ps,t=new Ps,n=new Ps,s=new Ps,r=new Ps,a=new Ps){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],b=r[8],_=r[9],m=r[10],p=r[11],x=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,p-b,T-x).normalize(),s[1].setComponents(l+a,d+h,p+b,T+x).normalize(),s[2].setComponents(l+o,d+f,p+_,T+v).normalize(),s[3].setComponents(l-o,d-f,p-_,T-v).normalize(),n)s[4].setComponents(c,u,m,y).normalize(),s[5].setComponents(l-c,d-u,p-m,T-y).normalize();else if(s[4].setComponents(l-c,d-u,p-m,T-y).normalize(),t===xi)s[5].setComponents(l+c,d+u,p+m,T+y).normalize();else if(t===fc)s[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);const t=kg.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ip extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uc=new D,dc=new D,Zu=new Ye,na=new Gr,Eo=new oi,Ml=new D,Qu=new D;class Df extends St{constructor(e=new rn,t=new Ip){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)uc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=uc.distanceTo(dc);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;Zu.copy(s).invert(),na.copy(e.ray).applyMatrix4(Zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let _=d,m=b-1;_<m;_+=l){const p=h.getX(_),x=h.getX(_+1),v=To(this,e,na,c,p,x,_);v&&t.push(v)}if(this.isLineLoop){const _=h.getX(b-1),m=h.getX(d),p=To(this,e,na,c,_,m,b-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let _=d,m=b-1;_<m;_+=l){const p=To(this,e,na,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=To(this,e,na,c,b-1,d,b-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function To(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(uc.fromBufferAttribute(o,s),dc.fromBufferAttribute(o,r),t.distanceSqToSegment(uc,dc,Ml,Qu)>n)return;Ml.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ml);if(!(l<e.near||l>e.far))return{distance:l,point:Qu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ed=new D,td=new D;class Ng extends Df{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ed.fromBufferAttribute(t,s),td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(td);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fg extends Df{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Uf extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nd=new Ye,kh=new Gr,wo=new oi,Ao=new D;class Dp extends St{constructor(e=new rn,t=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;nd.copy(s).invert(),kh.copy(e.ray).applyMatrix4(nd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let b=u,_=d;b<_;b++){const m=l.getX(b);Ao.fromBufferAttribute(f,m),id(Ao,m,c,s,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let b=u,_=d;b<_;b++)Ao.fromBufferAttribute(f,b),id(Ao,b,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function id(i,e,t,n,s,r,a){const o=kh.distanceSqToPoint(i);if(o<t){const c=new D;kh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ci extends qt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Up extends qt{constructor(e,t,n=Bs,s,r,a,o=Sn,c=Sn,l,h=ka,f=1){if(h!==ka&&h!==Na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kp extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yi extends rn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let b=0;const _=[],m=n/2;let p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(d,2));function x(){const y=new D,T=new D;let C=0;const L=(t-e)/n;for(let A=0;A<=r;A++){const E=[],S=A/r,I=S*(t-e)+e;for(let k=0;k<=s;k++){const V=k/s,H=V*c+o,X=Math.sin(H),j=Math.cos(H);T.x=I*X,T.y=-S*n+m,T.z=I*j,f.push(T.x,T.y,T.z),y.set(X,L,j).normalize(),u.push(y.x,y.y,y.z),d.push(V,1-S),E.push(b++)}_.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){const S=_[E][A],I=_[E+1][A],k=_[E+1][A+1],V=_[E][A+1];(e>0||E!==0)&&(h.push(S,I,V),C+=3),(t>0||E!==r-1)&&(h.push(I,k,V),C+=3)}l.addGroup(p,C,0),p+=C}function v(y){const T=b,C=new je,L=new D;let A=0;const E=y===!0?e:t,S=y===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),b++;const I=b;for(let k=0;k<=s;k++){const H=k/s*c+o,X=Math.cos(H),j=Math.sin(H);L.x=E*j,L.y=m*S,L.z=E*X,f.push(L.x,L.y,L.z),u.push(0,S,0),C.x=X*.5+.5,C.y=j*.5*S+.5,d.push(C.x,C.y),b++}for(let k=0;k<s;k++){const V=T+k,H=I+k;y===!0?h.push(H,H+1,V):h.push(H+1,H,V),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends Yi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Uc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kf extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const v=new D,y=new D,T=new D;for(let C=0;C<t.length;C+=3)d(t[C+0],v),d(t[C+1],y),d(t[C+2],T),c(v,y,T,x)}function c(x,v,y,T){const C=T+1,L=[];for(let A=0;A<=C;A++){L[A]=[];const E=x.clone().lerp(y,A/C),S=v.clone().lerp(y,A/C),I=C-A;for(let k=0;k<=I;k++)k===0&&A===C?L[A][k]=E:L[A][k]=E.clone().lerp(S,k/I)}for(let A=0;A<C;A++)for(let E=0;E<2*(C-A)-1;E++){const S=Math.floor(E/2);E%2===0?(u(L[A][S+1]),u(L[A+1][S]),u(L[A][S])):(u(L[A][S+1]),u(L[A+1][S+1]),u(L[A+1][S]))}}function l(x){const v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const x=new D;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];const y=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(y,1-T)}b(),f()}function f(){for(let x=0;x<a.length;x+=6){const v=a[x+0],y=a[x+2],T=a[x+4],C=Math.max(v,y,T),L=Math.min(v,y,T);C>.9&&L<.1&&(v<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,v){const y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function b(){const x=new D,v=new D,y=new D,T=new D,C=new je,L=new je,A=new je;for(let E=0,S=0;E<r.length;E+=9,S+=6){x.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),C.set(a[S+0],a[S+1]),L.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),T.copy(x).add(v).add(y).divideScalar(3);const I=m(T);_(C,S+0,x,I),_(L,S+2,v,I),_(A,S+4,y,I)}}function _(x,v,y,T){T<0&&x.x===1&&(a[v]=x.x-1),y.x===0&&y.z===0&&(a[v]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kf(e.vertices,e.indices,e.radius,e.details)}}class pn extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],b=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*u-a;for(let v=0;v<l;v++){const y=v*f-r;b.push(y,-x,0),_.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const v=x+l*p,y=x+l*(p+1),T=x+1+l*(p+1),C=x+1+l*p;d.push(v,y,C),d.push(y,T,C)}this.setIndex(d),this.setAttribute("position",new Ft(b,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pr extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new D,u=new D,d=[],b=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const C=T/t;f.x=-e*Math.cos(s+C*r)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(s+C*r)*Math.sin(a+v*o),b.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(C+y,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=h[p][x+1],y=h[p][x],T=h[p+1][x],C=h[p+1][x+1];(p!==0||a>0)&&d.push(v,y,C),(p!==n-1||c<Math.PI)&&d.push(y,T,C)}this.setIndex(d),this.setAttribute("position",new Ft(b,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nf extends kf{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nf(e.radius,e.detail)}}class Ka extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new D,f=new D,u=new D;for(let d=0;d<=n;d++)for(let b=0;b<=s;b++){const _=b/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(b/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let b=1;b<=s;b++){const _=(s+1)*d+b-1,m=(s+1)*(d-1)+b-1,p=(s+1)*(d-1)+b,x=(s+1)*d+b;a.push(_,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Og extends Kn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class wn extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ai extends wn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class zg extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bg extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ro(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Np(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ya{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Vg extends Ya{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:r=e,o=2*t-n;break;case lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,c=2*n-t;break;case lc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,b=(n-t)/(s-t),_=b*b,m=_*b,p=-u*m+2*u*_-u*b,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*b+1,v=(-1-d)*m+(1.5+d)*_+.5*b,y=d*m-d*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+x*a[l+T]+v*a[c+T]+y*a[f+T];return r}}class Fp extends Ya{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}}class Wg extends Ya{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class li{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Hg(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$c,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const f=o*n,u=f-n,d=f+n;for(let b=0;b!==n;++b){const _=t[f+b];if(_!==t[u+b]||_!==t[d+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Oa;class Vr extends li{constructor(e,t,n){super(e,t,n)}}Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Fa;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class Op extends li{constructor(e,t,n,s){super(e,t,n,s)}}Op.prototype.ValueTypeName="color";class Lr extends li{constructor(e,t,n,s){super(e,t,n,s)}}Lr.prototype.ValueTypeName="number";class jg extends Ya{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ir extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jg(this.times,this.values,this.getValueSize(),e)}}Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Wr extends li{constructor(e,t,n){super(e,t,n)}}Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Fa;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends li{constructor(e,t,n,s){super(e,t,n,s)}}Dr.prototype.ValueTypeName="vector";class Nh{constructor(e="",t=-1,n=[],s=Sf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(qg(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(li.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Gg(c);c=sd(c,1,h),l=sd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Lr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const f=h[1];let u=s[f];u||(s[f]=u=[]),u.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,d,b,_){if(d.length!==0){const m=[],p=[];Np(d,m,p,b),m.length!==0&&_.push(new f(u,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let b;for(b=0;b<u.length;b++)if(u[b].morphTargets)for(let _=0;_<u[b].morphTargets.length;_++)d[u[b].morphTargets[_]]=-1;for(const _ in d){const m=[],p=[];for(let x=0;x!==u[b].morphTargets.length;++x){const v=u[b];m.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new Lr(".morphTargetInfluence["+_+"]",m,p))}c=d.length*a}else{const d=".bones["+t[f].name+"]";n(Dr,d+".position",u,"pos",s),n(Ir,d+".quaternion",u,"rot",s),n(Dr,d+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Xg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Lr;case"vector":case"vector2":case"vector3":case"vector4":return Dr;case"color":return Op;case"quaternion":return Ir;case"bool":case"boolean":return Vr;case"string":return Wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Xg(i.type);if(i.times===void 0){const t=[],n=[];Np(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Kg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const d=l[f],b=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yg=new Kg;class Vs{constructor(e){this.manager=e!==void 0?e:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class $g extends Error{constructor(e,t){super(e),this.response=t}}class Ff extends Vs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Hi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Ui[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,b=d!==0;let _=0;const m=new ReadableStream({start(p){x();function x(){f.read().then(({done:v,value:y})=>{if(v)p.close();else{_+=y.byteLength;const T=new ProgressEvent("progress",{lengthComputable:b,loaded:_,total:d});for(let C=0,L=h.length;C<L;C++){const A=h[C];A.onProgress&&A.onProgress(T)}p.enqueue(y),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new $g(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(b=>d.decode(b))}}}).then(l=>{Hi.add(`file:${e}`,l);const h=Ui[e];delete Ui[e];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const lr=new WeakMap;class Jg extends Vs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=lr.get(a);f===void 0&&(f=[],lr.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=za("img");function c(){h(),t&&t(this);const f=lr.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),Hi.remove(`image:${e}`);const u=lr.get(this)||[];for(let d=0;d<u.length;d++){const b=u[d];b.onError&&b.onError(f)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Zg extends Vs{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new Cf,o=new Ff(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:gi,a.wrapT=l.wrapT!==void 0?l.wrapT:gi,a.magFilter=l.magFilter!==void 0?l.magFilter:tn,a.minFilter=l.minFilter!==void 0?l.minFilter:tn,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=bi),l.mipmapCount===1&&(a.minFilter=tn),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}}class zp extends Vs{constructor(e){super(e)}load(e,t,n,s){const r=new qt,a=new Jg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class kc extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bp extends kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sl=new Ye,rd=new D,ad=new D;class Of{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new If,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Qg extends Of{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class zf extends kc{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const od=new Ye,ia=new D,El=new D;class e1 extends Of{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ia.setFromMatrixPosition(e.matrixWorld),n.position.copy(ia),El.copy(n.position),El.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(El),n.updateMatrixWorld(),s.makeTranslation(-ia.x,-ia.y,-ia.z),od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od,n.coordinateSystem,n.reversedDepth)}}class Nc extends kc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new e1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Bf extends Ap{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class t1 extends Of{constructor(){super(new Bf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ga extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new t1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Sa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Tl=new WeakMap;class n1 extends Vs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Hi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Tl.has(a)===!0)s&&s(Tl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Tl.set(c,l),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class i1 extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class s1{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){On.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;On.multiplyQuaternionsFlat(e,a,e,t,e,n),On.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const Hf="\\[\\]\\.:\\/",r1=new RegExp("["+Hf+"]","g"),Gf="[^"+Hf+"]",a1="[^"+Hf.replace("\\.","")+"]",o1=/((?:WC+[\/:])*)/.source.replace("WC",Gf),c1=/(WCOD+)?/.source.replace("WCOD",a1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),f1=new RegExp("^"+o1+c1+l1+h1+"$"),u1=["material","materials","bones","map"];class d1{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(e){const t=f1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);u1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=d1;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class p1{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),c={endingStart:mr,endingEnd:mr};for(let l=0;l!==a;++l){const h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Tm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Am:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Sf:default:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===wm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Em){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=gr,s.endingEnd=gr):(e?s.endingStart=this.zeroSlopeAtStart?gr:mr:s.endingStart=lc,t?s.endingEnd=this.zeroSlopeAtEnd?gr:mr:s.endingEnd=lc)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}}const m1=new Float32Array(1);class Hp extends Gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let f=0;f!==r;++f){const u=s[f],d=u.name;let b=h[d];if(b!==void 0)++b.referenceCount,a[f]=b;else{if(b=a[f],b!==void 0){b._cacheIndex===null&&(++b.referenceCount,this._addInactiveBinding(b,c,d));continue}const _=t&&t._propertyBindings[f].binding.parsedPath;b=new s1(gt.create(n,d,_),u.ValueTypeName,u.getValueSize()),++b.referenceCount,this._addInactiveBinding(b,c,d),a[f]=b}o[f].resultBuffer=b.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Fp(new Float32Array(2),new Float32Array(2),1,m1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Nh.findByName(s,e):e;const o=a!==null?a.uuid:e,c=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Sf),c!==void 0){const f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const h=new p1(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Nh.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const h=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function cd(i,e,t,n){const s=g1(n);switch(t){case pp:return i*e;case xf:return i*e/s.components*s.byteLength;case vf:return i*e/s.components*s.byteLength;case gp:return i*e*2/s.components*s.byteLength;case yf:return i*e*2/s.components*s.byteLength;case mp:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Mf:return i*e*4/s.components*s.byteLength;case Bo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(i,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(i,8)*Math.max(e,8)/2;case ch:case lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Th:case wh:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g1(i){switch(i){case Ti:case hp:return{byteLength:1,components:1};case Da:case fp:case _i:return{byteLength:2,components:1};case bf:case _f:return{byteLength:2,components:4};case Bs:case gf:case Ln:return{byteLength:4,components:1};case up:case dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pf);function Gp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b1(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,b)=>d.start-b.start);let u=0;for(let d=1;d<f.length;d++){const b=f[u],_=f[d];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,b=f.length;d<b;d++){const _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E1=`#ifdef USE_AOMAP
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
#endif`,T1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,A1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L1=`#ifdef USE_IRIDESCENCE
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
#endif`,I1=`#ifdef USE_BUMPMAP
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,H1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,G1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,V1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rb=`#ifdef USE_GRADIENTMAP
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
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lb=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,hb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ab=`#if defined( USE_POINTS_UV )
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
#endif`,Rb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`#ifdef USE_MORPHTARGETS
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
#endif`,Ub=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bb=`#ifdef USE_NORMALMAP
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
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,k_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z_=`#define PHONG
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
}`,B_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,H_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,V_=`#define TOON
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
}`,W_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,K_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Y_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:_1,alphahash_pars_fragment:x1,alphamap_fragment:v1,alphamap_pars_fragment:y1,alphatest_fragment:M1,alphatest_pars_fragment:S1,aomap_fragment:E1,aomap_pars_fragment:T1,batching_pars_vertex:w1,batching_vertex:A1,begin_vertex:R1,beginnormal_vertex:C1,bsdfs:P1,iridescence_fragment:L1,bumpmap_pars_fragment:I1,clipping_planes_fragment:D1,clipping_planes_pars_fragment:U1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:N1,color_fragment:F1,color_pars_fragment:O1,color_pars_vertex:z1,color_vertex:B1,common:H1,cube_uv_reflection_fragment:G1,defaultnormal_vertex:V1,displacementmap_pars_vertex:W1,displacementmap_vertex:j1,emissivemap_fragment:X1,emissivemap_pars_fragment:q1,colorspace_fragment:K1,colorspace_pars_fragment:Y1,envmap_fragment:$1,envmap_common_pars_fragment:J1,envmap_pars_fragment:Z1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:hb,envmap_vertex:eb,fog_vertex:tb,fog_pars_vertex:nb,fog_fragment:ib,fog_pars_fragment:sb,gradientmap_pars_fragment:rb,lightmap_pars_fragment:ab,lights_lambert_fragment:ob,lights_lambert_pars_fragment:cb,lights_pars_begin:lb,lights_toon_fragment:fb,lights_toon_pars_fragment:ub,lights_phong_fragment:db,lights_phong_pars_fragment:pb,lights_physical_fragment:mb,lights_physical_pars_fragment:gb,lights_fragment_begin:bb,lights_fragment_maps:_b,lights_fragment_end:xb,logdepthbuf_fragment:vb,logdepthbuf_pars_fragment:yb,logdepthbuf_pars_vertex:Mb,logdepthbuf_vertex:Sb,map_fragment:Eb,map_pars_fragment:Tb,map_particle_fragment:wb,map_particle_pars_fragment:Ab,metalnessmap_fragment:Rb,metalnessmap_pars_fragment:Cb,morphinstance_vertex:Pb,morphcolor_vertex:Lb,morphnormal_vertex:Ib,morphtarget_pars_vertex:Db,morphtarget_vertex:Ub,normal_fragment_begin:kb,normal_fragment_maps:Nb,normal_pars_fragment:Fb,normal_pars_vertex:Ob,normal_vertex:zb,normalmap_pars_fragment:Bb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Gb,clearcoat_pars_fragment:Vb,iridescence_pars_fragment:Wb,opaque_fragment:jb,packing:Xb,premultiplied_alpha_fragment:qb,project_vertex:Kb,dithering_fragment:Yb,dithering_pars_fragment:$b,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:Zb,shadowmap_pars_fragment:Qb,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:a_,specularmap_fragment:o_,specularmap_pars_fragment:c_,tonemapping_fragment:l_,tonemapping_pars_fragment:h_,transmission_fragment:f_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:b_,background_frag:__,backgroundCube_vert:x_,backgroundCube_frag:v_,cube_vert:y_,cube_frag:M_,depth_vert:S_,depth_frag:E_,distanceRGBA_vert:T_,distanceRGBA_frag:w_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:I_,meshlambert_vert:D_,meshlambert_frag:U_,meshmatcap_vert:k_,meshmatcap_frag:N_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:z_,meshphong_frag:B_,meshphysical_vert:H_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:W_,points_vert:j_,points_frag:X_,shadow_vert:q_,shadow_frag:K_,sprite_vert:Y_,sprite_frag:$_},ve={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},di={basic:{uniforms:vn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:vn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:vn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:vn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:vn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:vn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:vn([ve.points,ve.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:vn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:vn([ve.common,ve.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:vn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:vn([ve.sprite,ve.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:vn([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:vn([ve.lights,ve.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Co={r:0,b:0,g:0},ws=new En,J_=new Ye;function Z_(i,e,t,n,s,r,a){const o=new We(0);let c=r===!0?0:1,l,h,f=null,u=0,d=null;function b(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1;const T=b(v);T===null?p(o,c):T&&T.isColor&&(p(T,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){const T=b(y);T&&(T.isCubeTexture||T.mapping===Lc)?(h===void 0&&(h=new rt(new wi(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Cr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(y.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(ws)),h.material.toneMapped=ct.getTransfer(T.colorSpace)!==vt,(f!==T||u!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new rt(new pn(2,2),new Yn({name:"BackgroundMaterial",uniforms:Cr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Co,wp(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,y,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:_,addToRenderList:m,dispose:x}}function Q_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(S,I,k,V,H){let X=!1;const j=f(V,k,I);r!==j&&(r=j,l(r.object)),X=d(S,V,k,H),X&&b(S,V,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(S,I,k,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,I,k){const V=k.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let X=H[I.id];X===void 0&&(X={},H[I.id]=X);let j=X[V];return j===void 0&&(j=u(c()),X[V]=j),j}function u(S){const I=[],k=[],V=[];for(let H=0;H<t;H++)I[H]=0,k[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,I,k,V){const H=r.attributes,X=I.attributes;let j=0;const re=k.getAttributes();for(const q in re)if(re[q].location>=0){const ge=H[q];let Ce=X[q];if(Ce===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Ce=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Ce=S.instanceColor)),ge===void 0||ge.attribute!==Ce||Ce&&ge.data!==Ce.data)return!0;j++}return r.attributesNum!==j||r.index!==V}function b(S,I,k,V){const H={},X=I.attributes;let j=0;const re=k.getAttributes();for(const q in re)if(re[q].location>=0){let ge=X[q];ge===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));const Ce={};Ce.attribute=ge,ge&&ge.data&&(Ce.data=ge.data),H[q]=Ce,j++}r.attributes=H,r.attributesNum=j,r.index=V}function _(){const S=r.newAttributes;for(let I=0,k=S.length;I<k;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const k=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;k[S]=1,V[S]===0&&(i.enableVertexAttribArray(S),V[S]=1),H[S]!==I&&(i.vertexAttribDivisor(S,I),H[S]=I)}function x(){const S=r.newAttributes,I=r.enabledAttributes;for(let k=0,V=I.length;k<V;k++)I[k]!==S[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function v(S,I,k,V,H,X,j){j===!0?i.vertexAttribIPointer(S,I,k,H,X):i.vertexAttribPointer(S,I,k,V,H,X)}function y(S,I,k,V){_();const H=V.attributes,X=k.getAttributes(),j=I.defaultAttributeValues;for(const re in X){const q=X[re];if(q.location>=0){let me=H[re];if(me===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),me!==void 0){const ge=me.normalized,Ce=me.itemSize,Ee=e.get(me);if(Ee===void 0)continue;const De=Ee.buffer,Je=Ee.type,ht=Ee.bytesPerElement,ne=Je===i.INT||Je===i.UNSIGNED_INT||me.gpuType===gf;if(me.isInterleavedBufferAttribute){const ce=me.data,Ae=ce.stride,Xe=me.offset;if(ce.isInstancedInterleavedBuffer){for(let Ne=0;Ne<q.locationSize;Ne++)p(q.location+Ne,ce.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)m(q.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Ne=0;Ne<q.locationSize;Ne++)v(q.location+Ne,Ce/q.locationSize,Je,ge,Ae*ht,(Xe+Ce/q.locationSize*Ne)*ht,ne)}else{if(me.isInstancedBufferAttribute){for(let ce=0;ce<q.locationSize;ce++)p(q.location+ce,me.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ce=0;ce<q.locationSize;ce++)m(q.location+ce);i.bindBuffer(i.ARRAY_BUFFER,De);for(let ce=0;ce<q.locationSize;ce++)v(q.location+ce,Ce/q.locationSize,Je,ge,Ce*ht,Ce/q.locationSize*ce*ht,ne)}}else if(j!==void 0){const ge=j[re];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(q.location,ge);break;case 3:i.vertexAttrib3fv(q.location,ge);break;case 4:i.vertexAttrib4fv(q.location,ge);break;default:i.vertexAttrib1fv(q.location,ge)}}}}x()}function T(){A();for(const S in n){const I=n[S];for(const k in I){const V=I[k];for(const H in V)h(V[H].object),delete V[H];delete I[k]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const k in I){const V=I[k];for(const H in V)h(V[H].object),delete V[H];delete I[k]}delete n[S.id]}function L(S){for(const I in n){const k=n[I];if(k[S.id]===void 0)continue;const V=k[S.id];for(const H in V)h(V[H].object),delete V[H];delete k[S.id]}}function A(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function ex(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let b=0;b<f;b++)d+=h[b];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let b=0;b<l.length;b++)a(l[b],h[b],u[b]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let b=0;for(let _=0;_<f;_++)b+=h[_]*u[_];t.update(b,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function tx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Xn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const A=L===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ti&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ln&&!A)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=b>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:C}}function nx(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ps,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const b=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||b===null||b.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,v=x*4;let y=p.clippingState||null;c.value=y,y=h(b,u,v,d);for(let T=0;T!==v;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,b){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=c.value,b!==!0||m===null){const p=d+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==_;++v,y+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ix(i){let e=new WeakMap;function t(a,o){return o===oc?a.mapping=wr:o===ih&&(a.mapping=Ar),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===oc||o===ih)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Rg(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const br=4,ld=[.125,.215,.35,.446,.526,.582],Ds=20,wl=new Bf,hd=new We;let Al=null,Rl=0,Cl=0,Pl=!1;const Ls=(1+Math.sqrt(5))/2,hr=1/Ls,fd=[new D(-Ls,hr,0),new D(Ls,hr,0),new D(-hr,0,Ls),new D(hr,0,Ls),new D(0,Ls,-hr),new D(0,Ls,hr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],sx=new D;class ud{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=sx}=r;Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,Po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:_i,format:Xn,colorSpace:gn,depthBuffer:!1},s=dd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ax(r,e,t)}return s}_compileMaterial(e){const t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,s,r){const c=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(hd),f.toneMapping=hs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new jt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new rt(new wi,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(hd),p=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const T=this._cubeSize;Po(s,y*T,v>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===wr||e.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Po(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,wl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fd[(s-r-1)%fd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new rt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),_=r/b,m=isFinite(r)?1+Math.floor(h*_):Ds;m>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);const p=[];let x=0;for(let L=0;L<Ds;++L){const A=L/_,E=Math.exp(-A*A/2);p.push(E),L===0?x+=E:L<m&&(x+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=b,u.mipInt.value=v-n;const y=this._sizeLods[s],T=3*y*(s>v-br?s-v+br:0),C=4*(this._cubeSize-y);Po(t,T,C,3*y,2*y),c.setRenderTarget(t),c.render(f,wl)}}function rx(i){const e=[],t=[],n=[];let s=i;const r=i-br+1+ld.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-br?c=ld[a-i+br-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,b=6,_=3,m=2,p=1,x=new Float32Array(_*b*d),v=new Float32Array(m*b*d),y=new Float32Array(p*b*d);for(let C=0;C<d;C++){const L=C%3*2/3-1,A=C>2?0:-1,E=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];x.set(E,_*b*C),v.set(u,m*b*C);const S=[C,C,C,C,C,C];y.set(S,p*b*C)}const T=new rn;T.setAttribute("position",new sn(x,_)),T.setAttribute("uv",new sn(v,m)),T.setAttribute("faceIndex",new sn(y,p)),e.push(T),s>br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dd(i,e,t){const n=new ji(i,e,t);return n.texture.mapping=Lc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ax(i,e,t){const n=new Float32Array(Ds),s=new D(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function pd(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function md(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Vf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ox(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===oc||c===ih,h=c===wr||c===Ar;if(l||h){let f=e.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new ud(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ud(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ba("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lx(i,e,t,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const b in u.attributes)e.remove(u.attributes[b]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){const u=f.attributes;for(const d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){const u=[],d=f.index,b=f.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let v=0,y=x.length;v<y;v+=3){const T=x[v+0],C=x[v+1],L=x[v+2];u.push(T,C,C,L,L,T)}}else if(b!==void 0){const x=b.array;_=b.version;for(let v=0,y=x.length/3-1;v<y;v+=3){const T=v+0,C=v+1,L=v+2;u.push(T,C,C,L,L,T)}}else return;const m=new(vp(u)?Tp:Ep)(u,1);m.version=_;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function hx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,b){b!==0&&(i.drawElementsInstanced(n,d,r,u*a,b),t.update(d,n,b))}function h(u,d,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,b);let m=0;for(let p=0;p<b;p++)m+=d[p];t.update(m,n,1)}function f(u,d,b,_){if(b===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,b);let p=0;for(let x=0;x<b;x++)p+=d[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function fx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,e,t){const n=new WeakMap,s=new pt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const b=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;b===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let T=o.attributes.position.count*y,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const L=new Float32Array(T*C*4*f),A=new yp(L,T,C,f);A.type=Ln,A.needsUpdate=!0;const E=y*4;for(let I=0;I<f;I++){const k=p[I],V=x[I],H=v[I],X=T*C*4*I;for(let j=0;j<k.count;j++){const re=j*E;b===!0&&(s.fromBufferAttribute(k,j),L[X+re+0]=s.x,L[X+re+1]=s.y,L[X+re+2]=s.z,L[X+re+3]=0),_===!0&&(s.fromBufferAttribute(V,j),L[X+re+4]=s.x,L[X+re+5]=s.y,L[X+re+6]=s.z,L[X+re+7]=0),m===!0&&(s.fromBufferAttribute(H,j),L[X+re+8]=s.x,L[X+re+9]=s.y,L[X+re+10]=s.z,L[X+re+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new je(T,C)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let b=0;for(let m=0;m<l.length;m++)b+=l[m];const _=o.morphTargetsRelative?1:1-b;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Vp=new qt,gd=new Up(1,1),Wp=new yp,jp=new cg,Xp=new Rp,bd=[],_d=[],xd=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function jr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function px(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function _x(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),$t(t,n)}}function xx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),$t(t,n)}}function vx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),$t(t,n)}}function yx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Tx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Cx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gd.compareFunction=xp,r=gd):r=Vp,t.setTexture2D(e||r,s)}function Px(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jp,s)}function Lx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xp,s)}function Ix(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wp,s)}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return bx;case 35674:return _x;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return wx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Ux(i,e){i.uniform1fv(this.addr,e)}function kx(i,e){const t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Nx(i,e){const t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function Fx(i,e){const t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ox(i,e){const t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zx(i,e){const t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bx(i,e){const t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hx(i,e){i.uniform1iv(this.addr,e)}function Gx(i,e){i.uniform2iv(this.addr,e)}function Vx(i,e){i.uniform3iv(this.addr,e)}function Wx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function Xx(i,e){i.uniform2uiv(this.addr,e)}function qx(i,e){i.uniform3uiv(this.addr,e)}function Kx(i,e){i.uniform4uiv(this.addr,e)}function Yx(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vp,r[a])}function $x(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jp,r[a])}function Jx(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xp,r[a])}function Zx(i,e,t){const n=this.cache,s=e.length,r=Fc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wp,r[a])}function Qx(i){switch(i){case 5126:return Ux;case 35664:return kx;case 35665:return Nx;case 35666:return Fx;case 35674:return Ox;case 35675:return zx;case 35676:return Bx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return jx;case 36294:return Xx;case 36295:return qx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Zx}}class ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}}class tv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qx(t.type)}}class nv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function iv(i,e,t){const n=i.name,s=n.length;for(Ll.lastIndex=0;;){const r=Ll.exec(n),a=Ll.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Md(t,l===void 0?new ev(o,i,e):new tv(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new nv(o),Md(t,f)),t=f}}}class Wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);iv(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Sd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sv=37297;let rv=0;function av(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ed=new Qe;function ov(i){ct._getMatrix(Ed,ct.workingColorSpace,i);const e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case hc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Td(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(e),o)}else return r}function cv(i,e){const t=ov(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lv(i,e){let t;switch(e){case bm:t="Linear";break;case _m:t="Reinhard";break;case xm:t="Cineon";break;case op:t="ACESFilmic";break;case ym:t="AgX";break;case Mm:t="Neutral";break;case vm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lo=new D;function hv(){ct.getLuminanceCoefficients(Lo);const i=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function uv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ma(i){return i!==""}function wd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(pv,gv)}const mv=new Map;function gv(i,e){let t=tt[e];if(t===void 0){const n=mv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fh(t)}const bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(bv,_v)}function _v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function xv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function vv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Ar:e="ENVMAP_TYPE_CUBE";break;case Lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ar&&(e="ENVMAP_MODE_REFRACTION"),e}function Mv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ap:e="ENVMAP_BLENDING_MULTIPLY";break;case mm:e="ENVMAP_BLENDING_MIX";break;case gm:e="ENVMAP_BLENDING_ADD";break}return e}function Sv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ev(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=xv(t),l=vv(t),h=yv(t),f=Mv(t),u=Sv(t),d=fv(t),b=uv(r),_=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ma).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?tt.tonemapping_pars_fragment:"",t.toneMapping!==hs?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=Fh(a),a=wd(a,t),a=Ad(a,t),o=Fh(o),o=wd(o,t),o=Ad(o,t),a=Rd(a),o=Rd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+a,y=x+p+o,T=Sd(s,s.VERTEX_SHADER,v),C=Sd(s,s.FRAGMENT_SHADER,y);s.attachShader(_,T),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(I){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(C)||"",X=k.trim(),j=V.trim(),re=H.trim();let q=!0,me=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,C);else{const ge=Td(s,T,"vertex"),Ce=Td(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ge+`
`+Ce)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(j===""||re==="")&&(me=!1);me&&(I.diagnostics={runnable:q,programLog:X,vertexShader:{log:j,prefix:m},fragmentShader:{log:re,prefix:p}})}s.deleteShader(T),s.deleteShader(C),A=new Wo(s,_),E=dv(s,_)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,sv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=C,this}let Tv=0;class wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Av(e),t.set(e,n)),n}}class Av{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}}function Rv(i,e,t,n,s,r,a){const o=new Mp,c=new wv,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,k,V){const H=k.fog,X=V.geometry,j=E.isMeshStandardMaterial?k.environment:null,re=(E.isMeshStandardMaterial?t:e).get(E.envMap||j),q=re&&re.mapping===Lc?re.image.height:null,me=b[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=ge!==void 0?ge.length:0;let Ee=0;X.morphAttributes.position!==void 0&&(Ee=1),X.morphAttributes.normal!==void 0&&(Ee=2),X.morphAttributes.color!==void 0&&(Ee=3);let De,Je,ht,ne;if(me){const mt=di[me];De=mt.vertexShader,Je=mt.fragmentShader}else De=E.vertexShader,Je=E.fragmentShader,c.update(E),ht=c.getVertexShaderID(E),ne=c.getFragmentShaderID(E);const ce=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Xe=V.isInstancedMesh===!0,Ne=V.isBatchedMesh===!0,at=!!E.map,Vt=!!E.matcap,w=!!re,Z=!!E.aoMap,K=!!E.lightMap,Q=!!E.bumpMap,se=!!E.normalMap,le=!!E.displacementMap,z=!!E.emissiveMap,ie=!!E.metalnessMap,Te=!!E.roughnessMap,Pe=E.anisotropy>0,P=E.clearcoat>0,M=E.dispersion>0,N=E.iridescence>0,ee=E.sheen>0,te=E.transmission>0,J=Pe&&!!E.anisotropyMap,Ue=P&&!!E.clearcoatMap,be=P&&!!E.clearcoatNormalMap,ke=P&&!!E.clearcoatRoughnessMap,Fe=N&&!!E.iridescenceMap,de=N&&!!E.iridescenceThicknessMap,Se=ee&&!!E.sheenColorMap,qe=ee&&!!E.sheenRoughnessMap,Oe=!!E.specularMap,ye=!!E.specularColorMap,Ze=!!E.specularIntensityMap,F=te&&!!E.transmissionMap,pe=te&&!!E.thicknessMap,_e=!!E.gradientMap,Re=!!E.alphaMap,fe=E.alphaTest>0,oe=!!E.alphaHash,Ie=!!E.extensions;let $e=hs;E.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&($e=i.toneMapping);const Et={shaderID:me,shaderType:E.type,shaderName:E.name,vertexShader:De,fragmentShader:Je,defines:E.defines,customVertexShaderID:ht,customFragmentShaderID:ne,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&V._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&V.instanceColor!==null,instancingMorph:Xe&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:gn,alphaToCoverage:!!E.alphaToCoverage,map:at,matcap:Vt,envMap:w,envMapMode:w&&re.mapping,envMapCubeUVHeight:q,aoMap:Z,lightMap:K,bumpMap:Q,normalMap:se,displacementMap:u&&le,emissiveMap:z,normalMapObjectSpace:se&&E.normalMapType===Lm,normalMapTangentSpace:se&&E.normalMapType===_p,metalnessMap:ie,roughnessMap:Te,anisotropy:Pe,anisotropyMap:J,clearcoat:P,clearcoatMap:Ue,clearcoatNormalMap:be,clearcoatRoughnessMap:ke,dispersion:M,iridescence:N,iridescenceMap:Fe,iridescenceThicknessMap:de,sheen:ee,sheenColorMap:Se,sheenRoughnessMap:qe,specularMap:Oe,specularColorMap:ye,specularIntensityMap:Ze,transmission:te,transmissionMap:F,thicknessMap:pe,gradientMap:_e,opaque:E.transparent===!1&&E.blending===ls&&E.alphaToCoverage===!1,alphaMap:Re,alphaTest:fe,alphaHash:oe,combine:E.combine,mapUv:at&&_(E.map.channel),aoMapUv:Z&&_(E.aoMap.channel),lightMapUv:K&&_(E.lightMap.channel),bumpMapUv:Q&&_(E.bumpMap.channel),normalMapUv:se&&_(E.normalMap.channel),displacementMapUv:le&&_(E.displacementMap.channel),emissiveMapUv:z&&_(E.emissiveMap.channel),metalnessMapUv:ie&&_(E.metalnessMap.channel),roughnessMapUv:Te&&_(E.roughnessMap.channel),anisotropyMapUv:J&&_(E.anisotropyMap.channel),clearcoatMapUv:Ue&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:qe&&_(E.sheenRoughnessMap.channel),specularMapUv:Oe&&_(E.specularMap.channel),specularColorMapUv:ye&&_(E.specularColorMap.channel),specularIntensityMapUv:Ze&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:pe&&_(E.thicknessMap.channel),alphaMapUv:Re&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(se||Pe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(at||Re),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:at&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===vt,decodeVideoTextureEmissive:z&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===vt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pn,flipSided:E.side===Mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ie&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&E.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(x(S,E),v(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function x(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function v(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const S=b[E.type];let I;if(S){const k=di[S];I=Eg.clone(k.uniforms)}else I=E.uniforms;return I}function T(E,S){let I;for(let k=0,V=h.length;k<V;k++){const H=h[k];if(H.cacheKey===S){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Ev(i,S,E,r),h.push(I)),I}function C(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function L(E){c.remove(E)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:A}}function Cv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ld(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,b,_,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:b,renderOrder:f.renderOrder,z:_,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=b,p.renderOrder=f.renderOrder,p.z=_,p.group=m),e++,p}function o(f,u,d,b,_,m){const p=a(f,u,d,b,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,b,_,m){const p=a(f,u,d,b,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||Pv),n.length>1&&n.sort(u||Pd),s.length>1&&s.sort(u||Pd)}function h(){for(let f=e,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Lv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ld,i.set(n,[a])):s>=r.length?(a=new Ld,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Uv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nv(i){const e=new Iv,t=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new Ye,a=new Ye;function o(l){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,b=0,_=0,m=0,p=0,x=0,v=0,y=0,T=0,C=0,L=0;l.sort(kv);for(let E=0,S=l.length;E<S;E++){const I=l[E],k=I.color,V=I.intensity,H=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*V,f+=k.g*V,u+=k.b*V;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],V);L++}else if(I.isDirectionalLight){const j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const re=I.shadow,q=t.get(I);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=I.shadow.matrix,x++}n.directional[d]=j,d++}else if(I.isSpotLight){const j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(k).multiplyScalar(V),j.distance=H,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[_]=j;const re=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,re.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=re.matrix,I.castShadow){const q=t.get(I);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=X,y++}_++}else if(I.isRectAreaLight){const j=e.get(I);j.color.copy(k).multiplyScalar(V),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=j,m++}else if(I.isPointLight){const j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){const re=I.shadow,q=t.get(I);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,q.shadowCameraNear=re.camera.near,q.shadowCameraFar=re.camera.far,n.pointShadow[b]=q,n.pointShadowMap[b]=X,n.pointShadowMatrix[b]=I.shadow.matrix,v++}n.point[b]=j,b++}else if(I.isHemisphereLight){const j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(V),j.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[p]=j,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==d||A.pointLength!==b||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==T||A.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=b,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,A.directionalLength=d,A.pointLength=b,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=T,A.numLightProbes=L,n.version=Uv++)}function c(l,h){let f=0,u=0,d=0,b=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const y=n.rectArea[b];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Id(i){const e=new Nv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Fv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Id(i),e.set(s,[o])):r>=a.length?(o=new Id(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bv(i,e,t){let n=new If;const s=new je,r=new je,a=new pt,o=new zg({depthPacking:Pm}),c=new Bg,l={},h=t.maxTextureSize,f={[Wi]:Mn,[Mn]:Wi,[Pn]:Pn},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Ov,fragmentShader:zv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const b=new rn;b.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rt(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rp;let p=this.type;this.render=function(C,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=p!==Oi&&this.type===Oi,H=p===Oi&&this.type!==Oi;for(let X=0,j=C.length;X<j;X++){const re=C[X],q=re.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const me=q.getFrameExtents();if(s.multiply(me),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,q.mapSize.y=r.y)),q.map===null||V===!0||H===!0){const Ce=this.type!==Oi?{minFilter:Sn,magFilter:Sn}:{};q.map!==null&&q.map.dispose(),q.map=new ji(s.x,s.y,Ce),q.map.texture.name=re.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const ge=q.getViewportCount();for(let Ce=0;Ce<ge;Ce++){const Ee=q.getViewport(Ce);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),k.viewport(a),q.updateMatrices(re,Ce),n=q.getFrustum(),y(L,A,q.camera,re,this.type)}q.isPointLightShadow!==!0&&this.type===Oi&&x(q,A),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,I)};function x(C,L){const A=e.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ji(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,A,u,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,A,d,_,null)}function v(C,L,A,E){let S=null;const I=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)S=I;else if(S=A.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const k=S.uuid,V=L.uuid;let H=l[k];H===void 0&&(H={},l[k]=H);let X=H[V];X===void 0&&(X=S.clone(),H[V]=X,L.addEventListener("dispose",T)),S=X}if(S.visible=L.visible,S.wireframe=L.wireframe,E===Oi?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:f[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=i.properties.get(S);k.light=A}return S}function y(C,L,A,E,S){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Oi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const V=e.update(C),H=C.material;if(Array.isArray(H)){const X=V.groups;for(let j=0,re=X.length;j<re;j++){const q=X[j],me=H[q.materialIndex];if(me&&me.visible){const ge=v(C,me,E,S);C.onBeforeShadow(i,C,L,A,V,ge,q),i.renderBufferDirect(A,null,V,ge,C,q),C.onAfterShadow(i,C,L,A,V,ge,q)}}}else if(H.visible){const X=v(C,H,E,S);C.onBeforeShadow(i,C,L,A,V,X,null),i.renderBufferDirect(A,null,V,X,C,null),C.onAfterShadow(i,C,L,A,V,X,null)}}const k=C.children;for(let V=0,H=k.length;V<H;V++)y(k[V],L,A,E,S)}function T(C){C.target.removeEventListener("dispose",T);for(const A in l){const E=l[A],S=C.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Hv={[$l]:Jl,[Zl]:th,[Ql]:nh,[Tr]:eh,[Jl]:$l,[th]:Zl,[nh]:Ql,[eh]:Tr};function Gv(i,e){function t(){let F=!1;const pe=new pt;let _e=null;const Re=new pt(0,0,0,0);return{setMask:function(fe){_e!==fe&&!F&&(i.colorMask(fe,fe,fe,fe),_e=fe)},setLocked:function(fe){F=fe},setClear:function(fe,oe,Ie,$e,Et){Et===!0&&(fe*=$e,oe*=$e,Ie*=$e),pe.set(fe,oe,Ie,$e),Re.equals(pe)===!1&&(i.clearColor(fe,oe,Ie,$e),Re.copy(pe))},reset:function(){F=!1,_e=null,Re.set(-1,0,0,0)}}}function n(){let F=!1,pe=!1,_e=null,Re=null,fe=null;return{setReversed:function(oe){if(pe!==oe){const Ie=e.get("EXT_clip_control");oe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),pe=oe;const $e=fe;fe=null,this.setClear($e)}},getReversed:function(){return pe},setTest:function(oe){oe?ce(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(oe){_e!==oe&&!F&&(i.depthMask(oe),_e=oe)},setFunc:function(oe){if(pe&&(oe=Hv[oe]),Re!==oe){switch(oe){case $l:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case eh:i.depthFunc(i.GEQUAL);break;case th:i.depthFunc(i.GREATER);break;case nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=oe}},setLocked:function(oe){F=oe},setClear:function(oe){fe!==oe&&(pe&&(oe=1-oe),i.clearDepth(oe),fe=oe)},reset:function(){F=!1,_e=null,Re=null,fe=null,pe=!1}}}function s(){let F=!1,pe=null,_e=null,Re=null,fe=null,oe=null,Ie=null,$e=null,Et=null;return{setTest:function(mt){F||(mt?ce(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(mt){pe!==mt&&!F&&(i.stencilMask(mt),pe=mt)},setFunc:function(mt,Ri,hi){(_e!==mt||Re!==Ri||fe!==hi)&&(i.stencilFunc(mt,Ri,hi),_e=mt,Re=Ri,fe=hi)},setOp:function(mt,Ri,hi){(oe!==mt||Ie!==Ri||$e!==hi)&&(i.stencilOp(mt,Ri,hi),oe=mt,Ie=Ri,$e=hi)},setLocked:function(mt){F=mt},setClear:function(mt){Et!==mt&&(i.clearStencil(mt),Et=mt)},reset:function(){F=!1,pe=null,_e=null,Re=null,fe=null,oe=null,Ie=null,$e=null,Et=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],b=null,_=!1,m=null,p=null,x=null,v=null,y=null,T=null,C=null,L=new We(0,0,0),A=0,E=!1,S=null,I=null,k=null,V=null,H=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,re=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=re>=2);let me=null,ge={};const Ce=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),De=new pt().fromArray(Ce),Je=new pt().fromArray(Ee);function ht(F,pe,_e,Re){const fe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(F,oe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<_e;Ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(pe+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return oe}const ne={};ne[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Tr),Q(!1),se(_u),ce(i.CULL_FACE),Z(cs);function ce(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ae(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Xe(F,pe){return f[F]!==pe?(i.bindFramebuffer(F,pe),f[F]=pe,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ne(F,pe){let _e=d,Re=!1;if(F){_e=u.get(pe),_e===void 0&&(_e=[],u.set(pe,_e));const fe=F.textures;if(_e.length!==fe.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ie=fe.length;oe<Ie;oe++)_e[oe]=i.COLOR_ATTACHMENT0+oe;_e.length=fe.length,Re=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Re=!0);Re&&i.drawBuffers(_e)}function at(F){return b!==F?(i.useProgram(F),b=F,!0):!1}const Vt={[Is]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[Q0]:i.FUNC_REVERSE_SUBTRACT};Vt[em]=i.MIN,Vt[tm]=i.MAX;const w={[nm]:i.ZERO,[im]:i.ONE,[sm]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[hm]:i.SRC_ALPHA_SATURATE,[cm]:i.DST_COLOR,[am]:i.DST_ALPHA,[rm]:i.ONE_MINUS_SRC_COLOR,[Yl]:i.ONE_MINUS_SRC_ALPHA,[lm]:i.ONE_MINUS_DST_COLOR,[om]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[um]:i.ONE_MINUS_CONSTANT_COLOR,[dm]:i.CONSTANT_ALPHA,[pm]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(F,pe,_e,Re,fe,oe,Ie,$e,Et,mt){if(F===cs){_===!0&&(Ae(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),F!==J0){if(F!==m||mt!==E){if((p!==Is||y!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,y=Is),mt)switch(F){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.ONE,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,v=null,T=null,C=null,L.set(0,0,0),A=0,m=F,E=mt}return}fe=fe||pe,oe=oe||_e,Ie=Ie||Re,(pe!==p||fe!==y)&&(i.blendEquationSeparate(Vt[pe],Vt[fe]),p=pe,y=fe),(_e!==x||Re!==v||oe!==T||Ie!==C)&&(i.blendFuncSeparate(w[_e],w[Re],w[oe],w[Ie]),x=_e,v=Re,T=oe,C=Ie),($e.equals(L)===!1||Et!==A)&&(i.blendColor($e.r,$e.g,$e.b,Et),L.copy($e),A=Et),m=F,E=!1}function K(F,pe){F.side===Pn?Ae(i.CULL_FACE):ce(i.CULL_FACE);let _e=F.side===Mn;pe&&(_e=!_e),Q(_e),F.blending===ls&&F.transparent===!1?Z(cs):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Re=F.stencilWrite;o.setTest(Re),Re&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),z(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function se(F){F!==Y0?(ce(i.CULL_FACE),F!==I&&(F===_u?i.cullFace(i.BACK):F===$0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),I=F}function le(F){F!==k&&(j&&i.lineWidth(F),k=F)}function z(F,pe,_e){F?(ce(i.POLYGON_OFFSET_FILL),(V!==pe||H!==_e)&&(i.polygonOffset(pe,_e),V=pe,H=_e)):Ae(i.POLYGON_OFFSET_FILL)}function ie(F){F?ce(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Te(F){F===void 0&&(F=i.TEXTURE0+X-1),me!==F&&(i.activeTexture(F),me=F)}function Pe(F,pe,_e){_e===void 0&&(me===null?_e=i.TEXTURE0+X-1:_e=me);let Re=ge[_e];Re===void 0&&(Re={type:void 0,texture:void 0},ge[_e]=Re),(Re.type!==F||Re.texture!==pe)&&(me!==_e&&(i.activeTexture(_e),me=_e),i.bindTexture(F,pe||ne[F]),Re.type=F,Re.texture=pe)}function P(){const F=ge[me];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(F){De.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),De.copy(F))}function qe(F){Je.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Je.copy(F))}function Oe(F,pe){let _e=l.get(pe);_e===void 0&&(_e=new WeakMap,l.set(pe,_e));let Re=_e.get(F);Re===void 0&&(Re=i.getUniformBlockIndex(pe,F.name),_e.set(F,Re))}function ye(F,pe){const Re=l.get(pe).get(F);c.get(pe)!==Re&&(i.uniformBlockBinding(pe,Re,F.__bindingPointIndex),c.set(pe,Re))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},me=null,ge={},f={},u=new WeakMap,d=[],b=null,_=!1,m=null,p=null,x=null,v=null,y=null,T=null,C=null,L=new We(0,0,0),A=0,E=!1,S=null,I=null,k=null,V=null,H=null,De.set(0,0,i.canvas.width,i.canvas.height),Je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ae,bindFramebuffer:Xe,drawBuffers:Ne,useProgram:at,setBlending:Z,setMaterial:K,setFlipSided:Q,setCullFace:se,setLineWidth:le,setPolygonOffset:z,setScissorTest:ie,activeTexture:Te,bindTexture:Pe,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:N,texImage2D:Fe,texImage3D:de,updateUBOMapping:Oe,uniformBlockBinding:ye,texStorage2D:be,texStorage3D:ke,texSubImage2D:ee,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:Ue,scissor:Se,viewport:qe,reset:Ze}}function Vv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,M){return d?new OffscreenCanvas(P,M):za("canvas")}function _(P,M,N){let ee=1;const te=Pe(P);if((te.width>N||te.height>N)&&(ee=N/Math.max(te.width,te.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(ee*te.width),Ue=Math.floor(ee*te.height);f===void 0&&(f=b(J,Ue));const be=M?b(J,Ue):f;return be.width=J,be.height=Ue,be.getContext("2d").drawImage(P,0,0,J,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Ue+")."),be}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,M,N,ee,te=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=M;if(M===i.RED&&(N===i.FLOAT&&(J=i.R32F),N===i.HALF_FLOAT&&(J=i.R16F),N===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.R8UI),N===i.UNSIGNED_SHORT&&(J=i.R16UI),N===i.UNSIGNED_INT&&(J=i.R32UI),N===i.BYTE&&(J=i.R8I),N===i.SHORT&&(J=i.R16I),N===i.INT&&(J=i.R32I)),M===i.RG&&(N===i.FLOAT&&(J=i.RG32F),N===i.HALF_FLOAT&&(J=i.RG16F),N===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RG8UI),N===i.UNSIGNED_SHORT&&(J=i.RG16UI),N===i.UNSIGNED_INT&&(J=i.RG32UI),N===i.BYTE&&(J=i.RG8I),N===i.SHORT&&(J=i.RG16I),N===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RGB8UI),N===i.UNSIGNED_SHORT&&(J=i.RGB16UI),N===i.UNSIGNED_INT&&(J=i.RGB32UI),N===i.BYTE&&(J=i.RGB8I),N===i.SHORT&&(J=i.RGB16I),N===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),N===i.UNSIGNED_INT&&(J=i.RGBA32UI),N===i.BYTE&&(J=i.RGBA8I),N===i.SHORT&&(J=i.RGBA16I),N===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){const Ue=te?hc:ct.getTransfer(ee);N===i.FLOAT&&(J=i.RGBA32F),N===i.HALF_FLOAT&&(J=i.RGBA16F),N===i.UNSIGNED_BYTE&&(J=Ue===vt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(P,M){let N;return P?M===null||M===Bs||M===Ua?N=i.DEPTH24_STENCIL8:M===Ln?N=i.DEPTH32F_STENCIL8:M===Da&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bs||M===Ua?N=i.DEPTH_COMPONENT24:M===Ln?N=i.DEPTH_COMPONENT32F:M===Da&&(N=i.DEPTH_COMPONENT16),N}function T(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==tn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function C(P){const M=P.target;M.removeEventListener("dispose",C),A(M),M.isVideoTexture&&h.delete(M)}function L(P){const M=P.target;M.removeEventListener("dispose",L),S(M)}function A(P){const M=n.get(P);if(M.__webglInit===void 0)return;const N=P.source,ee=u.get(N);if(ee){const te=ee[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(P),Object.keys(ee).length===0&&u.delete(N)}n.remove(P)}function E(P){const M=n.get(P);i.deleteTexture(M.__webglTexture);const N=P.source,ee=u.get(N);delete ee[M.__cacheKey],a.memory.textures--}function S(P){const M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let te=0;te<M.__webglFramebuffer[ee].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[ee][te]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const N=P.textures;for(let ee=0,te=N.length;ee<te;ee++){const J=n.get(N[ee]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(N[ee])}n.remove(P)}let I=0;function k(){I=0}function V(){const P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function H(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function X(P,M){const N=n.get(P);if(P.isVideoTexture&&ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&N.__version!==P.version){const ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(N,P,M);return}}else P.isExternalTexture&&(N.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}function j(P,M){const N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){ne(N,P,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)}function re(P,M){const N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){ne(N,P,M);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)}function q(P,M){const N=n.get(P);if(P.version>0&&N.__version!==P.version){ce(N,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)}const me={[gs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},ge={[Sn]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Im]:i.NEVER,[Om]:i.ALWAYS,[Dm]:i.LESS,[xp]:i.LEQUAL,[Um]:i.EQUAL,[Fm]:i.GEQUAL,[km]:i.GREATER,[Nm]:i.NOTEQUAL};function Ee(P,M){if(M.type===Ln&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===tn||M.magFilter===zo||M.magFilter===pa||M.magFilter===bi||M.minFilter===tn||M.minFilter===zo||M.minFilter===pa||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,me[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,me[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,me[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ge[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ge[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Sn||M.minFilter!==pa&&M.minFilter!==bi||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function De(P,M){let N=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",C));const ee=M.source;let te=u.get(ee);te===void 0&&(te={},u.set(ee,te));const J=H(M);if(J!==P.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),te[J].usedTimes++;const Ue=te[P.__cacheKey];Ue!==void 0&&(te[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&E(M)),P.__cacheKey=J,P.__webglTexture=te[J].texture}return N}function Je(P,M,N){return Math.floor(Math.floor(P/N)/M)}function ht(P,M,N,ee){const J=P.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,N,ee,M.data);else{J.sort((de,Se)=>de.start-Se.start);let Ue=0;for(let de=1;de<J.length;de++){const Se=J[Ue],qe=J[de],Oe=Se.start+Se.count,ye=Je(qe.start,M.width,4),Ze=Je(Se.start,M.width,4);qe.start<=Oe+1&&ye===Ze&&Je(qe.start+qe.count-1,M.width,4)===ye?Se.count=Math.max(Se.count,qe.start+qe.count-Se.start):(++Ue,J[Ue]=qe)}J.length=Ue+1;const be=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let de=0,Se=J.length;de<Se;de++){const qe=J[de],Oe=Math.floor(qe.start/4),ye=Math.ceil(qe.count/4),Ze=Oe%M.width,F=Math.floor(Oe/M.width),pe=ye,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Ze,F,pe,_e,N,ee,M.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function ne(P,M,N){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);const te=De(P,M),J=M.source;t.bindTexture(ee,P.__webglTexture,i.TEXTURE0+N);const Ue=n.get(J);if(J.version!==Ue.__version||te===!0){t.activeTexture(i.TEXTURE0+N);const be=ct.getPrimaries(ct.workingColorSpace),ke=M.colorSpace===rs?null:ct.getPrimaries(M.colorSpace),Fe=M.colorSpace===rs||be===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let de=_(M.image,!1,s.maxTextureSize);de=Te(M,de);const Se=r.convert(M.format,M.colorSpace),qe=r.convert(M.type);let Oe=v(M.internalFormat,Se,qe,M.colorSpace,M.isVideoTexture);Ee(ee,M);let ye;const Ze=M.mipmaps,F=M.isVideoTexture!==!0,pe=Ue.__version===void 0||te===!0,_e=J.dataReady,Re=T(M,de);if(M.isDepthTexture)Oe=y(M.format===Na,M.type),pe&&(F?t.texStorage2D(i.TEXTURE_2D,1,Oe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Oe,de.width,de.height,0,Se,qe,null));else if(M.isDataTexture)if(Ze.length>0){F&&pe&&t.texStorage2D(i.TEXTURE_2D,Re,Oe,Ze[0].width,Ze[0].height);for(let fe=0,oe=Ze.length;fe<oe;fe++)ye=Ze[fe],F?_e&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ye.width,ye.height,Se,qe,ye.data):t.texImage2D(i.TEXTURE_2D,fe,Oe,ye.width,ye.height,0,Se,qe,ye.data);M.generateMipmaps=!1}else F?(pe&&t.texStorage2D(i.TEXTURE_2D,Re,Oe,de.width,de.height),_e&&ht(M,de,Se,qe)):t.texImage2D(i.TEXTURE_2D,0,Oe,de.width,de.height,0,Se,qe,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Oe,Ze[0].width,Ze[0].height,de.depth);for(let fe=0,oe=Ze.length;fe<oe;fe++)if(ye=Ze[fe],M.format!==Xn)if(Se!==null)if(F){if(_e)if(M.layerUpdates.size>0){const Ie=cd(ye.width,ye.height,M.format,M.type);for(const $e of M.layerUpdates){const Et=ye.data.subarray($e*Ie/ye.data.BYTES_PER_ELEMENT,($e+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,$e,ye.width,ye.height,1,Se,Et)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ye.width,ye.height,de.depth,Se,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Oe,ye.width,ye.height,de.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ye.width,ye.height,de.depth,Se,qe,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Oe,ye.width,ye.height,de.depth,0,Se,qe,ye.data)}else{F&&pe&&t.texStorage2D(i.TEXTURE_2D,Re,Oe,Ze[0].width,Ze[0].height);for(let fe=0,oe=Ze.length;fe<oe;fe++)ye=Ze[fe],M.format!==Xn?Se!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ye.width,ye.height,Se,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Oe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ye.width,ye.height,Se,qe,ye.data):t.texImage2D(i.TEXTURE_2D,fe,Oe,ye.width,ye.height,0,Se,qe,ye.data)}else if(M.isDataArrayTexture)if(F){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Oe,de.width,de.height,de.depth),_e)if(M.layerUpdates.size>0){const fe=cd(de.width,de.height,M.format,M.type);for(const oe of M.layerUpdates){const Ie=de.data.subarray(oe*fe/de.data.BYTES_PER_ELEMENT,(oe+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,Se,qe,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,qe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,de.width,de.height,de.depth,0,Se,qe,de.data);else if(M.isData3DTexture)F?(pe&&t.texStorage3D(i.TEXTURE_3D,Re,Oe,de.width,de.height,de.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,qe,de.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,de.width,de.height,de.depth,0,Se,qe,de.data);else if(M.isFramebufferTexture){if(pe)if(F)t.texStorage2D(i.TEXTURE_2D,Re,Oe,de.width,de.height);else{let fe=de.width,oe=de.height;for(let Ie=0;Ie<Re;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Oe,fe,oe,0,Se,qe,null),fe>>=1,oe>>=1}}else if(Ze.length>0){if(F&&pe){const fe=Pe(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Re,Oe,fe.width,fe.height)}for(let fe=0,oe=Ze.length;fe<oe;fe++)ye=Ze[fe],F?_e&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Se,qe,ye):t.texImage2D(i.TEXTURE_2D,fe,Oe,Se,qe,ye);M.generateMipmaps=!1}else if(F){if(pe){const fe=Pe(de);t.texStorage2D(i.TEXTURE_2D,Re,Oe,fe.width,fe.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,qe,de)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Se,qe,de);m(M)&&p(ee),Ue.__version=J.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ce(P,M,N){if(M.image.length!==6)return;const ee=De(P,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+N);const J=n.get(te);if(te.version!==J.__version||ee===!0){t.activeTexture(i.TEXTURE0+N);const Ue=ct.getPrimaries(ct.workingColorSpace),be=M.colorSpace===rs?null:ct.getPrimaries(M.colorSpace),ke=M.colorSpace===rs||Ue===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const Fe=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let oe=0;oe<6;oe++)!Fe&&!de?Se[oe]=_(M.image[oe],!0,s.maxCubemapSize):Se[oe]=de?M.image[oe].image:M.image[oe],Se[oe]=Te(M,Se[oe]);const qe=Se[0],Oe=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),Ze=v(M.internalFormat,Oe,ye,M.colorSpace),F=M.isVideoTexture!==!0,pe=J.__version===void 0||ee===!0,_e=te.dataReady;let Re=T(M,qe);Ee(i.TEXTURE_CUBE_MAP,M);let fe;if(Fe){F&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ze,qe.width,qe.height);for(let oe=0;oe<6;oe++){fe=Se[oe].mipmaps;for(let Ie=0;Ie<fe.length;Ie++){const $e=fe[Ie];M.format!==Xn?Oe!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,Ze,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,0,0,$e.width,$e.height,Oe,ye,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie,Ze,$e.width,$e.height,0,Oe,ye,$e.data)}}}else{if(fe=M.mipmaps,F&&pe){fe.length>0&&Re++;const oe=Pe(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ze,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Se[oe].width,Se[oe].height,Oe,ye,Se[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ze,Se[oe].width,Se[oe].height,0,Oe,ye,Se[oe].data);for(let Ie=0;Ie<fe.length;Ie++){const Et=fe[Ie].image[oe].image;F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,0,0,Et.width,Et.height,Oe,ye,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,Ze,Et.width,Et.height,0,Oe,ye,Et.data)}}else{F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Oe,ye,Se[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ze,Oe,ye,Se[oe]);for(let Ie=0;Ie<fe.length;Ie++){const $e=fe[Ie];F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,0,0,Oe,ye,$e.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie+1,Ze,Oe,ye,$e.image[oe])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=te.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ae(P,M,N,ee,te,J){const Ue=r.convert(N.format,N.colorSpace),be=r.convert(N.type),ke=v(N.internalFormat,Ue,be,N.colorSpace),Fe=n.get(M),de=n.get(N);if(de.__renderTarget=M,!Fe.__hasExternalTextures){const Se=Math.max(1,M.width>>J),qe=Math.max(1,M.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,ke,Se,qe,M.depth,0,Ue,be,null):t.texImage2D(te,J,ke,Se,qe,0,Ue,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),z(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,te,de.__webglTexture,0,le(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,te,de.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(P,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){const ee=M.depthTexture,te=ee&&ee.isDepthTexture?ee.type:null,J=y(M.stencilBuffer,te),Ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=le(M);z(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,J,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,P)}else{const ee=M.textures;for(let te=0;te<ee.length;te++){const J=ee[te],Ue=r.convert(J.format,J.colorSpace),be=r.convert(J.type),ke=v(J.internalFormat,Ue,be,J.colorSpace),Fe=le(M);N&&z(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ke,M.width,M.height):z(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,ke,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ke,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const te=ee.__webglTexture,J=le(M);if(M.depthTexture.format===ka)z(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===Na)z(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function at(P){const M=n.get(P),N=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const ee=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",te)};ee.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=ee}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const ee=P.texture.mipmaps;ee&&ee.length>0?Ne(M.__webglFramebuffer[0],P):Ne(M.__webglFramebuffer,P)}else if(N){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),Xe(M.__webglDepthbuffer[ee],P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else{const ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Xe(M.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,M,N){const ee=n.get(P);M!==void 0&&Ae(ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&at(P)}function w(P){const M=P.texture,N=n.get(P),ee=n.get(M);P.addEventListener("dispose",L);const te=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ue=te.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,a.memory.textures++),J){N.__webglFramebuffer=[];for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[be]=[];for(let ke=0;ke<M.mipmaps.length;ke++)N.__webglFramebuffer[be][ke]=i.createFramebuffer()}else N.__webglFramebuffer[be]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let be=0;be<M.mipmaps.length;be++)N.__webglFramebuffer[be]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let be=0,ke=te.length;be<ke;be++){const Fe=n.get(te[be]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&z(P)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let be=0;be<te.length;be++){const ke=te[be];N.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[be]);const Fe=r.convert(ke.format,ke.colorSpace),de=r.convert(ke.type),Se=v(ke.internalFormat,Fe,de,ke.colorSpace,P.isXRRenderTarget===!0),qe=le(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,N.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(N.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,M);for(let be=0;be<6;be++)if(M.mipmaps&&M.mipmaps.length>0)for(let ke=0;ke<M.mipmaps.length;ke++)Ae(N.__webglFramebuffer[be][ke],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke);else Ae(N.__webglFramebuffer[be],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let be=0,ke=te.length;be<ke;be++){const Fe=te[be],de=n.get(Fe);let Se=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),Ee(Se,Fe),Ae(N.__webglFramebuffer,P,Fe,i.COLOR_ATTACHMENT0+be,Se,0),m(Fe)&&p(Se)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ee.__webglTexture),Ee(be,M),M.mipmaps&&M.mipmaps.length>0)for(let ke=0;ke<M.mipmaps.length;ke++)Ae(N.__webglFramebuffer[ke],P,M,i.COLOR_ATTACHMENT0,be,ke);else Ae(N.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,be,0);m(M)&&p(be),t.unbindTexture()}P.depthBuffer&&at(P)}function Z(P){const M=P.textures;for(let N=0,ee=M.length;N<ee;N++){const te=M[N];if(m(te)){const J=x(P),Ue=n.get(te).__webglTexture;t.bindTexture(J,Ue),p(J),t.unbindTexture()}}}const K=[],Q=[];function se(P){if(P.samples>0){if(z(P)===!1){const M=P.textures,N=P.width,ee=P.height;let te=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(P),be=M.length>1;if(be)for(let Fe=0;Fe<M.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const ke=P.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Fe=0;Fe<M.length;Fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);const de=n.get(M[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,N,ee,0,0,N,ee,te,i.NEAREST),c===!0&&(K.length=0,Q.length=0,K.push(i.COLOR_ATTACHMENT0+Fe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(K.push(J),Q.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Fe=0;Fe<M.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);const de=n.get(M[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function le(P){return Math.min(s.maxSamples,P.samples)}function z(P){const M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ie(P){const M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Te(P,M){const N=P.colorSpace,ee=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||N!==gn&&N!==rs&&(ct.getTransfer(N)===vt?(ee!==Xn||te!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=re,this.setTextureCube=q,this.rebindTextures=Vt,this.setupRenderTarget=w,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=z}function Wv(i,e){function t(n,s=rs){let r;const a=ct.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===bf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_f)return i.UNSIGNED_SHORT_5_5_5_1;if(n===up)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hp)return i.BYTE;if(n===fp)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===gf)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===pp)return i.ALPHA;if(n===mp)return i.RGB;if(n===Xn)return i.RGBA;if(n===ka)return i.DEPTH_COMPONENT;if(n===Na)return i.DEPTH_STENCIL;if(n===xf)return i.RED;if(n===vf)return i.RED_INTEGER;if(n===gp)return i.RG;if(n===yf)return i.RG_INTEGER;if(n===Mf)return i.RGBA_INTEGER;if(n===Bo||n===Ho||n===Go||n===Vo)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===ah||n===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===lh||n===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===lh)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===bh||n===_h||n===xh||n===vh||n===yh||n===Mh||n===Sh||n===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ph)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Th||n===wh||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Th)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rh||n===Ch||n===Ph||n===Lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ua?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`;class qv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yn({vertexShader:jv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kv extends Gs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,b=null;const _=typeof XRWebGLBinding<"u",m=new qv,p={},x=t.getContextAttributes();let v=null,y=null;const T=[],C=[],L=new je;let A=null;const E=new Qt;E.viewport=new pt;const S=new Qt;S.viewport=new pt;const I=[E,S],k=new i1;let V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ce=T[ne];return ce===void 0&&(ce=new bl,T[ne]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ne){let ce=T[ne];return ce===void 0&&(ce=new bl,T[ne]=ce),ce.getGripSpace()},this.getHand=function(ne){let ce=T[ne];return ce===void 0&&(ce=new bl,T[ne]=ce),ce.getHandSpace()};function X(ne){const ce=C.indexOf(ne.inputSource);if(ce===-1)return;const Ae=T[ce];Ae!==void 0&&(Ae.update(ne.inputSource,ne.frame,l||a),Ae.dispatchEvent({type:ne.type,data:ne.inputSource}))}function j(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",re);for(let ne=0;ne<T.length;ne++){const ce=C[ne];ce!==null&&(C[ne]=null,T[ne].disconnect(ce))}V=null,H=null,m.reset();for(const ne in p)delete p[ne];e.setRenderTarget(v),d=null,u=null,f=null,s=null,y=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",j),s.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Xe=null,Ne=null;x.depth&&(Ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=x.stencil?Na:ka,Xe=x.stencil?Ua:Bs);const at={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(at),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new ji(u.textureWidth,u.textureHeight,{format:Xn,type:Ti,depthTexture:new Up(u.textureWidth,u.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ji(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ne){for(let ce=0;ce<ne.removed.length;ce++){const Ae=ne.removed[ce],Xe=C.indexOf(Ae);Xe>=0&&(C[Xe]=null,T[Xe].disconnect(Ae))}for(let ce=0;ce<ne.added.length;ce++){const Ae=ne.added[ce];let Xe=C.indexOf(Ae);if(Xe===-1){for(let at=0;at<T.length;at++)if(at>=C.length){C.push(Ae),Xe=at;break}else if(C[at]===null){C[at]=Ae,Xe=at;break}if(Xe===-1)break}const Ne=T[Xe];Ne&&Ne.connect(Ae)}}const q=new D,me=new D;function ge(ne,ce,Ae){q.setFromMatrixPosition(ce.matrixWorld),me.setFromMatrixPosition(Ae.matrixWorld);const Xe=q.distanceTo(me),Ne=ce.projectionMatrix.elements,at=Ae.projectionMatrix.elements,Vt=Ne[14]/(Ne[10]-1),w=Ne[14]/(Ne[10]+1),Z=(Ne[9]+1)/Ne[5],K=(Ne[9]-1)/Ne[5],Q=(Ne[8]-1)/Ne[0],se=(at[8]+1)/at[0],le=Vt*Q,z=Vt*se,ie=Xe/(-Q+se),Te=ie*-Q;if(ce.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Te),ne.translateZ(ie),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ne[10]===-1)ne.projectionMatrix.copy(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Pe=Vt+ie,P=w+ie,M=le-Te,N=z+(Xe-Te),ee=Z*w/P*Pe,te=K*w/P*Pe;ne.projectionMatrix.makePerspective(M,N,ee,te,Pe,P),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Ce(ne,ce){ce===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ce.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ce=ne.near,Ae=ne.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),k.near=S.near=E.near=ce,k.far=S.far=E.far=Ae,(V!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,H=k.far),k.layers.mask=ne.layers.mask|6,E.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;const Xe=ne.parent,Ne=k.cameras;Ce(k,Xe);for(let at=0;at<Ne.length;at++)Ce(Ne[at],Xe);Ne.length===2?ge(k,E,S):k.projectionMatrix.copy(E.projectionMatrix),Ee(ne,k,Xe)};function Ee(ne,ce,Ae){Ae===null?ne.matrix.copy(ce.matrixWorld):(ne.matrix.copy(Ae.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ce.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Rr*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(ne){return p[ne]};let De=null;function Je(ne,ce){if(h=ce.getViewerPose(l||a),b=ce,h!==null){const Ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Xe=!1;Ae.length!==k.cameras.length&&(k.cameras.length=0,Xe=!0);for(let w=0;w<Ae.length;w++){const Z=Ae[w];let K=null;if(d!==null)K=d.getViewport(Z);else{const se=f.getViewSubImage(u,Z);K=se.viewport,w===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let Q=I[w];Q===void 0&&(Q=new Qt,Q.layers.enable(w),Q.viewport=new pt,I[w]=Q),Q.matrix.fromArray(Z.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Z.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(K.x,K.y,K.width,K.height),w===0&&(k.matrix.copy(Q.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Xe===!0&&k.cameras.push(Q)}const Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const w=f.getDepthInformation(Ae[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(Ne&&Ne.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let w=0;w<Ae.length;w++){const Z=Ae[w].camera;if(Z){let K=p[Z];K||(K=new kp,p[Z]=K);const Q=f.getCameraImage(Z);K.sourceTexture=Q}}}}for(let Ae=0;Ae<T.length;Ae++){const Xe=C[Ae],Ne=T[Ae];Xe!==null&&Ne!==void 0&&Ne.update(Xe,ce,l||a)}De&&De(ne,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),b=null}const ht=new Gp;ht.setAnimationLoop(Je),this.setAnimationLoop=function(ne){De=ne},this.dispose=function(){}}}const As=new En,Yv=new Ye;function $v(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),b(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,As.copy(y),As.x*=-1,As.y*=-1,As.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(As)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const y=v.program;n.uniformBlockBinding(x,y)}function l(x,v){let y=s[x.id];y===void 0&&(b(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(x,T);const C=e.render.frame;r[x.id]!==C&&(u(x),r[x.id]=C)}function h(x){const v=f();x.__bindingPointIndex=v;const y=i.createBuffer(),T=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const v=s[x.id],y=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,L=y.length;C<L;C++){const A=Array.isArray(y[C])?y[C]:[y[C]];for(let E=0,S=A.length;E<S;E++){const I=A[E];if(d(I,C,E,T)===!0){const k=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let H=0;for(let X=0;X<V.length;X++){const j=V[X],re=_(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,k+H,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,H),H+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,y,T){const C=x.value,L=v+"_"+y;if(T[L]===void 0)return typeof C=="number"||typeof C=="boolean"?T[L]=C:T[L]=C.clone(),!0;{const A=T[L];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return T[L]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function b(x){const v=x.uniforms;let y=0;const T=16;for(let L=0,A=v.length;L<A;L++){const E=Array.isArray(v[L])?v[L]:[v[L]];for(let S=0,I=E.length;S<I;S++){const k=E[S],V=Array.isArray(k.value)?k.value:[k.value];for(let H=0,X=V.length;H<X;H++){const j=V[H],re=_(j),q=y%T,me=q%re.boundary,ge=q+me;y+=me,ge!==0&&T-ge<re.storage&&(y+=T-ge),k.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=re.storage}}}const C=y%T;return C>0&&(y+=T-C),x.__size=y,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Zv{constructor(e={}){const{canvas:t=tg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const b=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let T=!1;this._outputColorSpace=kt;let C=0,L=0,A=null,E=-1,S=null;const I=new pt,k=new pt;let V=null;const H=new We(0);let X=0,j=t.width,re=t.height,q=1,me=null,ge=null;const Ce=new pt(0,0,j,re),Ee=new pt(0,0,j,re);let De=!1;const Je=new If;let ht=!1,ne=!1;const ce=new Ye,Ae=new D,Xe=new pt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Vt(){return A===null?q:1}let w=n;function Z(R,B){return t.getContext(R,B)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pf}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",fe,!1),w===null){const B="webgl2";if(w=Z(B,R),w===null)throw Z(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,Q,se,le,z,ie,Te,Pe,P,M,N,ee,te,J,Ue,be,ke,Fe,de,Se,qe,Oe,ye,Ze;function F(){K=new cx(w),K.init(),Oe=new Wv(w,K),Q=new tx(w,K,e,Oe),se=new Gv(w,K),Q.reversedDepthBuffer&&u&&se.buffers.depth.setReversed(!0),le=new fx(w),z=new Cv,ie=new Vv(w,K,se,z,Q,Oe,le),Te=new ix(y),Pe=new ox(y),P=new b1(w),ye=new Q_(w,P),M=new lx(w,P,le,ye),N=new dx(w,M,P,le),de=new ux(w,Q,ie),be=new nx(z),ee=new Rv(y,Te,Pe,K,Q,ye,be),te=new $v(y,z),J=new Lv,Ue=new Fv(K),Fe=new Z_(y,Te,Pe,se,N,d,c),ke=new Bv(y,N,Q),Ze=new Jv(w,le,Q,se),Se=new ex(w,K,le),qe=new hx(w,K,le),le.programs=ee.programs,y.capabilities=Q,y.extensions=K,y.properties=z,y.renderLists=J,y.shadowMap=ke,y.state=se,y.info=le}F();const pe=new Kv(y,w);this.xr=pe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(j,re,!1))},this.getSize=function(R){return R.set(j,re)},this.setSize=function(R,B,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,re=B,t.width=Math.floor(R*q),t.height=Math.floor(B*q),Y===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(j*q,re*q).floor()},this.setDrawingBufferSize=function(R,B,Y){j=R,re=B,q=Y,t.width=Math.floor(R*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Ce)},this.setViewport=function(R,B,Y,$){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,B,Y,$),se.viewport(I.copy(Ce).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(Ee)},this.setScissor=function(R,B,Y,$){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,B,Y,$),se.scissor(k.copy(Ee).multiplyScalar(q).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){se.setScissorTest(De=R)},this.setOpaqueSort=function(R){me=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Y=!0){let $=0;if(R){let G=!1;if(A!==null){const ue=A.texture.format;G=ue===Mf||ue===yf||ue===vf}if(G){const ue=A.texture.type,Me=ue===Ti||ue===Bs||ue===Da||ue===Ua||ue===bf||ue===_f,Le=Fe.getClearColor(),we=Fe.getClearAlpha(),Ve=Le.r,Ke=Le.g,ze=Le.b;Me?(b[0]=Ve,b[1]=Ke,b[2]=ze,b[3]=we,w.clearBufferuiv(w.COLOR,0,b)):(_[0]=Ve,_[1]=Ke,_[2]=ze,_[3]=we,w.clearBufferiv(w.COLOR,0,_))}else $|=w.COLOR_BUFFER_BIT}B&&($|=w.DEPTH_BUFFER_BIT),Y&&($|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Fe.dispose(),J.dispose(),Ue.dispose(),z.dispose(),Te.dispose(),Pe.dispose(),N.dispose(),ye.dispose(),Ze.dispose(),ee.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",hi),pe.removeEventListener("sessionend",uu),vs.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=le.autoReset,B=ke.enabled,Y=ke.autoUpdate,$=ke.needsUpdate,G=ke.type;F(),le.autoReset=R,ke.enabled=B,ke.autoUpdate=Y,ke.needsUpdate=$,ke.type=G}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const B=R.target;B.removeEventListener("dispose",oe),Ie(B)}function Ie(R){$e(R),z.remove(R)}function $e(R){const B=z.get(R).programs;B!==void 0&&(B.forEach(function(Y){ee.releaseProgram(Y)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,$,G,ue){B===null&&(B=Ne);const Me=G.isMesh&&G.matrixWorld.determinant()<0,Le=V0(R,B,Y,$,G);se.setMaterial($,Me);let we=Y.index,Ve=1;if($.wireframe===!0){if(we=M.getWireframeAttribute(Y),we===void 0)return;Ve=2}const Ke=Y.drawRange,ze=Y.attributes.position;let ot=Ke.start*Ve,xt=(Ke.start+Ke.count)*Ve;ue!==null&&(ot=Math.max(ot,ue.start*Ve),xt=Math.min(xt,(ue.start+ue.count)*Ve)),we!==null?(ot=Math.max(ot,0),xt=Math.min(xt,we.count)):ze!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,ze.count));const Ut=xt-ot;if(Ut<0||Ut===1/0)return;ye.setup(G,$,Le,Y,we);let At,yt=Se;if(we!==null&&(At=P.get(we),yt=qe,yt.setIndex(At)),G.isMesh)$.wireframe===!0?(se.setLineWidth($.wireframeLinewidth*Vt()),yt.setMode(w.LINES)):yt.setMode(w.TRIANGLES);else if(G.isLine){let He=$.linewidth;He===void 0&&(He=1),se.setLineWidth(He*Vt()),G.isLineSegments?yt.setMode(w.LINES):G.isLineLoop?yt.setMode(w.LINE_LOOP):yt.setMode(w.LINE_STRIP)}else G.isPoints?yt.setMode(w.POINTS):G.isSprite&&yt.setMode(w.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ba("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const He=G._multiDrawStarts,Lt=G._multiDrawCounts,ft=G._multiDrawCount,In=we?P.get(we).bytesPerElement:1,Ws=z.get($).currentProgram.getUniforms();for(let Dn=0;Dn<ft;Dn++)Ws.setValue(w,"_gl_DrawID",Dn),yt.render(He[Dn]/In,Lt[Dn])}else if(G.isInstancedMesh)yt.renderInstances(ot,Ut,G.count);else if(Y.isInstancedBufferGeometry){const He=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,He);yt.renderInstances(ot,Ut,Lt)}else yt.render(ot,Ut)};function Et(R,B,Y){R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Qa(R,B,Y),R.side=Wi,R.needsUpdate=!0,Qa(R,B,Y),R.side=Pn):Qa(R,B,Y)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),p=Ue.get(Y),p.init(B),v.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==Y&&R.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const $=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ue=G.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){const Le=ue[Me];Et(Le,Y,G),$.add(Le)}else Et(ue,Y,G),$.add(ue)}),p=v.pop(),$},this.compileAsync=function(R,B,Y=null){const $=this.compile(R,B,Y);return new Promise(G=>{function ue(){if($.forEach(function(Me){z.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){G(R);return}setTimeout(ue,10)}K.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let mt=null;function Ri(R){mt&&mt(R)}function hi(){vs.stop()}function uu(){vs.start()}const vs=new Gp;vs.setAnimationLoop(Ri),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(R){mt=R,pe.setAnimationLoop(R),R===null?vs.stop():vs.start()},pe.addEventListener("sessionstart",hi),pe.addEventListener("sessionend",uu),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,B,A),p=Ue.get(R,v.length),p.init(B),v.push(p),ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Je.setFromProjectionMatrix(ce,xi,B.reversedDepth),ne=this.localClippingEnabled,ht=be.init(this.clippingPlanes,ne),m=J.get(R,x.length),m.init(),x.push(m),pe.enabled===!0&&pe.isPresenting===!0){const ue=y.xr.getDepthSensingMesh();ue!==null&&Kc(ue,B,-1/0,y.sortObjects)}Kc(R,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(me,ge),at=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,at&&Fe.addToRenderList(m,R),this.info.render.frame++,ht===!0&&be.beginShadows();const Y=p.state.shadowsArray;ke.render(Y,R,B),ht===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,G=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ue=B.cameras;if(G.length>0)for(let Me=0,Le=ue.length;Me<Le;Me++){const we=ue[Me];pu($,G,R,we)}at&&Fe.render(R);for(let Me=0,Le=ue.length;Me<Le;Me++){const we=ue[Me];du(m,R,we,we.viewport)}}else G.length>0&&pu($,G,R,B),at&&Fe.render(R),du(m,R,B);A!==null&&L===0&&(ie.updateMultisampleRenderTarget(A),ie.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,B),ye.resetDefaultState(),E=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],ht===!0&&be.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Kc(R,B,Y,$){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Je.intersectsSprite(R)){$&&Xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ce);const Me=N.update(R),Le=R.material;Le.visible&&m.push(R,Me,Le,Y,Xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Je.intersectsObject(R))){const Me=N.update(R),Le=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xe.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Xe.copy(Me.boundingSphere.center)),Xe.applyMatrix4(R.matrixWorld).applyMatrix4(ce)),Array.isArray(Le)){const we=Me.groups;for(let Ve=0,Ke=we.length;Ve<Ke;Ve++){const ze=we[Ve],ot=Le[ze.materialIndex];ot&&ot.visible&&m.push(R,Me,ot,Y,Xe.z,ze)}}else Le.visible&&m.push(R,Me,Le,Y,Xe.z,null)}}const ue=R.children;for(let Me=0,Le=ue.length;Me<Le;Me++)Kc(ue[Me],B,Y,$)}function du(R,B,Y,$){const G=R.opaque,ue=R.transmissive,Me=R.transparent;p.setupLightsView(Y),ht===!0&&be.setGlobalState(y.clippingPlanes,Y),$&&se.viewport(I.copy($)),G.length>0&&Za(G,B,Y),ue.length>0&&Za(ue,B,Y),Me.length>0&&Za(Me,B,Y),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function pu(R,B,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ji(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?_i:Ti,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const ue=p.state.transmissionRenderTarget[$.id],Me=$.viewport||I;ue.setSize(Me.z*y.transmissionResolutionScale,Me.w*y.transmissionResolutionScale);const Le=y.getRenderTarget(),we=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),at&&Fe.render(Y);const Ke=y.toneMapping;y.toneMapping=hs;const ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ht===!0&&be.setGlobalState(y.clippingPlanes,$),Za(R,Y,$),ie.updateMultisampleRenderTarget(ue),ie.updateRenderTargetMipmap(ue),K.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let xt=0,Ut=B.length;xt<Ut;xt++){const At=B[xt],yt=At.object,He=At.geometry,Lt=At.material,ft=At.group;if(Lt.side===Pn&&yt.layers.test($.layers)){const In=Lt.side;Lt.side=Mn,Lt.needsUpdate=!0,mu(yt,Y,$,He,Lt,ft),Lt.side=In,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(ie.updateMultisampleRenderTarget(ue),ie.updateRenderTargetMipmap(ue))}y.setRenderTarget(Le,we,Ve),y.setClearColor(H,X),ze!==void 0&&($.viewport=ze),y.toneMapping=Ke}function Za(R,B,Y){const $=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ue=R.length;G<ue;G++){const Me=R[G],Le=Me.object,we=Me.geometry,Ve=Me.group;let Ke=Me.material;Ke.allowOverride===!0&&$!==null&&(Ke=$),Le.layers.test(Y.layers)&&mu(Le,B,Y,we,Ke,Ve)}}function mu(R,B,Y,$,G,ue){R.onBeforeRender(y,B,Y,$,G,ue),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,B,Y,$,R,ue),G.transparent===!0&&G.side===Pn&&G.forceSinglePass===!1?(G.side=Mn,G.needsUpdate=!0,y.renderBufferDirect(Y,B,$,G,R,ue),G.side=Wi,G.needsUpdate=!0,y.renderBufferDirect(Y,B,$,G,R,ue),G.side=Pn):y.renderBufferDirect(Y,B,$,G,R,ue),R.onAfterRender(y,B,Y,$,G,ue)}function Qa(R,B,Y){B.isScene!==!0&&(B=Ne);const $=z.get(R),G=p.state.lights,ue=p.state.shadowsArray,Me=G.state.version,Le=ee.getParameters(R,G.state,ue,B,Y),we=ee.getProgramCacheKey(Le);let Ve=$.programs;$.environment=R.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(R.isMeshStandardMaterial?Pe:Te).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",oe),Ve=new Map,$.programs=Ve);let Ke=Ve.get(we);if(Ke!==void 0){if($.currentProgram===Ke&&$.lightsStateVersion===Me)return bu(R,Le),Ke}else Le.uniforms=ee.getUniforms(R),R.onBeforeCompile(Le,y),Ke=ee.acquireProgram(Le,we),Ve.set(we,Ke),$.uniforms=Le.uniforms;const ze=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=be.uniform),bu(R,Le),$.needsLights=j0(R),$.lightsStateVersion=Me,$.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Ke,$.uniformsList=null,Ke}function gu(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=Wo.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function bu(R,B){const Y=z.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function V0(R,B,Y,$,G){B.isScene!==!0&&(B=Ne),ie.resetTextureUnits();const ue=B.fog,Me=$.isMeshStandardMaterial?B.environment:null,Le=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gn,we=($.isMeshStandardMaterial?Pe:Te).get($.envMap||Me),Ve=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ke=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,xt=!!Y.morphAttributes.color;let Ut=hs;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ut=y.toneMapping);const At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=At!==void 0?At.length:0,He=z.get($),Lt=p.state.lights;if(ht===!0&&(ne===!0||R!==S)){const bn=R===S&&$.id===E;be.setState($,R,bn)}let ft=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Lt.state.version||He.outputColorSpace!==Le||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==we||$.fog===!0&&He.fog!==ue||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==be.numPlanes||He.numIntersection!==be.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==Ke||He.morphTargets!==ze||He.morphNormals!==ot||He.morphColors!==xt||He.toneMapping!==Ut||He.morphTargetsCount!==yt)&&(ft=!0):(ft=!0,He.__version=$.version);let In=He.currentProgram;ft===!0&&(In=Qa($,B,G));let Ws=!1,Dn=!1,Xr=!1;const It=In.getUniforms(),Bn=He.uniforms;if(se.useProgram(In.program)&&(Ws=!0,Dn=!0,Xr=!0),$.id!==E&&(E=$.id,Dn=!0),Ws||S!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),It.setValue(w,"projectionMatrix",R.projectionMatrix),It.setValue(w,"viewMatrix",R.matrixWorldInverse);const Tn=It.map.cameraPosition;Tn!==void 0&&Tn.setValue(w,Ae.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&It.setValue(w,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&It.setValue(w,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Dn=!0,Xr=!0)}if(G.isSkinnedMesh){It.setOptional(w,G,"bindMatrix"),It.setOptional(w,G,"bindMatrixInverse");const bn=G.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),It.setValue(w,"boneTexture",bn.boneTexture,ie))}G.isBatchedMesh&&(It.setOptional(w,G,"batchingTexture"),It.setValue(w,"batchingTexture",G._matricesTexture,ie),It.setOptional(w,G,"batchingIdTexture"),It.setValue(w,"batchingIdTexture",G._indirectTexture,ie),It.setOptional(w,G,"batchingColorTexture"),G._colorsTexture!==null&&It.setValue(w,"batchingColorTexture",G._colorsTexture,ie));const Hn=Y.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&de.update(G,Y,In),(Dn||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,It.setValue(w,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Bn.envMap.value=we,Bn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(Bn.envMapIntensity.value=B.environmentIntensity),Dn&&(It.setValue(w,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&W0(Bn,Xr),ue&&$.fog===!0&&te.refreshFogUniforms(Bn,ue),te.refreshMaterialUniforms(Bn,$,q,re,p.state.transmissionRenderTarget[R.id]),Wo.upload(w,gu(He),Bn,ie)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wo.upload(w,gu(He),Bn,ie),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&It.setValue(w,"center",G.center),It.setValue(w,"modelViewMatrix",G.modelViewMatrix),It.setValue(w,"normalMatrix",G.normalMatrix),It.setValue(w,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const bn=$.uniformsGroups;for(let Tn=0,Yc=bn.length;Tn<Yc;Tn++){const ys=bn[Tn];Ze.update(ys,In),Ze.bind(ys,In)}}return In}function W0(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function j0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,Y){const $=z.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),z.get(R.texture).__webglTexture=B,z.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){const Y=z.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};const X0=w.createFramebuffer();this.setRenderTarget=function(R,B=0,Y=0){A=R,C=B,L=Y;let $=!0,G=null,ue=!1,Me=!1;if(R){const we=z.get(R);if(we.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(w.FRAMEBUFFER,null),$=!1;else if(we.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(we.__hasExternalTextures)ie.rebindTextures(R,z.get(R.texture).__webglTexture,z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(we.__boundDepthTexture!==ze){if(ze!==null&&z.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}const Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Me=!0);const Ke=z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?G=Ke[B][Y]:G=Ke[B],ue=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?G=z.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?G=Ke[Y]:G=Ke,I.copy(R.viewport),k.copy(R.scissor),V=R.scissorTest}else I.copy(Ce).multiplyScalar(q).floor(),k.copy(Ee).multiplyScalar(q).floor(),V=De;if(Y!==0&&(G=X0),se.bindFramebuffer(w.FRAMEBUFFER,G)&&$&&se.drawBuffers(R,G),se.viewport(I),se.scissor(k),se.setScissorTest(V),ue){const we=z.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,Y)}else if(Me){const we=B;for(let Ve=0;Ve<R.textures.length;Ve++){const Ke=z.get(R.textures[Ve]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ve,Ke.__webglTexture,Y,we)}}else if(R!==null&&Y!==0){const we=z.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,we.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(R,B,Y,$,G,ue,Me,Le=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){se.bindFramebuffer(w.FRAMEBUFFER,we);try{const Ve=R.textures[Le],Ke=Ve.format,ze=Ve.type;if(!Q.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-$&&Y>=0&&Y<=R.height-G&&(R.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Le),w.readPixels(B,Y,$,G,Oe.convert(Ke),Oe.convert(ze),ue))}finally{const Ve=A!==null?z.get(A).__webglFramebuffer:null;se.bindFramebuffer(w.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,B,Y,$,G,ue,Me,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we)if(B>=0&&B<=R.width-$&&Y>=0&&Y<=R.height-G){se.bindFramebuffer(w.FRAMEBUFFER,we);const Ve=R.textures[Le],Ke=Ve.format,ze=Ve.type;if(!Q.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ot),w.bufferData(w.PIXEL_PACK_BUFFER,ue.byteLength,w.STREAM_READ),R.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Le),w.readPixels(B,Y,$,G,Oe.convert(Ke),Oe.convert(ze),0);const xt=A!==null?z.get(A).__webglFramebuffer:null;se.bindFramebuffer(w.FRAMEBUFFER,xt);const Ut=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await ng(w,Ut,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ot),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ue),w.deleteBuffer(ot),w.deleteSync(Ut),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Y=0){const $=Math.pow(2,-Y),G=Math.floor(R.image.width*$),ue=Math.floor(R.image.height*$),Me=B!==null?B.x:0,Le=B!==null?B.y:0;ie.setTexture2D(R,0),w.copyTexSubImage2D(w.TEXTURE_2D,Y,0,0,Me,Le,G,ue),se.unbindTexture()};const q0=w.createFramebuffer(),K0=w.createFramebuffer();this.copyTextureToTexture=function(R,B,Y=null,$=null,G=0,ue=null){ue===null&&(G!==0?(Ba("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let Me,Le,we,Ve,Ke,ze,ot,xt,Ut;const At=R.isCompressedTexture?R.mipmaps[ue]:R.image;if(Y!==null)Me=Y.max.x-Y.min.x,Le=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ke=Y.min.y,ze=Y.isBox3?Y.min.z:0;else{const Hn=Math.pow(2,-G);Me=Math.floor(At.width*Hn),Le=Math.floor(At.height*Hn),R.isDataArrayTexture?we=At.depth:R.isData3DTexture?we=Math.floor(At.depth*Hn):we=1,Ve=0,Ke=0,ze=0}$!==null?(ot=$.x,xt=$.y,Ut=$.z):(ot=0,xt=0,Ut=0);const yt=Oe.convert(B.format),He=Oe.convert(B.type);let Lt;B.isData3DTexture?(ie.setTexture3D(B,0),Lt=w.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ie.setTexture2DArray(B,0),Lt=w.TEXTURE_2D_ARRAY):(ie.setTexture2D(B,0),Lt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,B.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,B.unpackAlignment);const ft=w.getParameter(w.UNPACK_ROW_LENGTH),In=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ws=w.getParameter(w.UNPACK_SKIP_PIXELS),Dn=w.getParameter(w.UNPACK_SKIP_ROWS),Xr=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,At.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,At.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ve),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ke),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ze);const It=R.isDataArrayTexture||R.isData3DTexture,Bn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){const Hn=z.get(R),bn=z.get(B),Tn=z.get(Hn.__renderTarget),Yc=z.get(bn.__renderTarget);se.bindFramebuffer(w.READ_FRAMEBUFFER,Tn.__webglFramebuffer),se.bindFramebuffer(w.DRAW_FRAMEBUFFER,Yc.__webglFramebuffer);for(let ys=0;ys<we;ys++)It&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,z.get(R).__webglTexture,G,ze+ys),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,z.get(B).__webglTexture,ue,Ut+ys)),w.blitFramebuffer(Ve,Ke,Me,Le,ot,xt,Me,Le,w.DEPTH_BUFFER_BIT,w.NEAREST);se.bindFramebuffer(w.READ_FRAMEBUFFER,null),se.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||z.has(R)){const Hn=z.get(R),bn=z.get(B);se.bindFramebuffer(w.READ_FRAMEBUFFER,q0),se.bindFramebuffer(w.DRAW_FRAMEBUFFER,K0);for(let Tn=0;Tn<we;Tn++)It?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Hn.__webglTexture,G,ze+Tn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Hn.__webglTexture,G),Bn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,bn.__webglTexture,ue,Ut+Tn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,bn.__webglTexture,ue),G!==0?w.blitFramebuffer(Ve,Ke,Me,Le,ot,xt,Me,Le,w.COLOR_BUFFER_BIT,w.NEAREST):Bn?w.copyTexSubImage3D(Lt,ue,ot,xt,Ut+Tn,Ve,Ke,Me,Le):w.copyTexSubImage2D(Lt,ue,ot,xt,Ve,Ke,Me,Le);se.bindFramebuffer(w.READ_FRAMEBUFFER,null),se.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Bn?R.isDataTexture||R.isData3DTexture?w.texSubImage3D(Lt,ue,ot,xt,Ut,Me,Le,we,yt,He,At.data):B.isCompressedArrayTexture?w.compressedTexSubImage3D(Lt,ue,ot,xt,Ut,Me,Le,we,yt,At.data):w.texSubImage3D(Lt,ue,ot,xt,Ut,Me,Le,we,yt,He,At):R.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ue,ot,xt,Me,Le,yt,He,At.data):R.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ue,ot,xt,At.width,At.height,yt,At.data):w.texSubImage2D(w.TEXTURE_2D,ue,ot,xt,Me,Le,yt,He,At);w.pixelStorei(w.UNPACK_ROW_LENGTH,ft),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,In),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ws),w.pixelStorei(w.UNPACK_SKIP_ROWS,Dn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Xr),ue===0&&B.generateMipmaps&&w.generateMipmap(Lt),se.unbindTexture()},this.initRenderTarget=function(R){z.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){C=0,L=0,A=null,se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}function zn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const jo=[[-39,-36,38,26],[-39,26,0,215],[0,171,126,183],[48,98,82,215],[0,81,119,104],[36,26,104,81],[38,3,118,20],[105,20,119,171],[104,20,105,82]],ga=[[-29,26,-10,215],[56,98,74,215],[-10,87,105,98]],Oh=[[-29,171,-10,183],[-29,81,-10,87],[56,174,74,180],[74,87,82,98],[-29,41,-10,47],[-10,87,0,98]],ba=[[-15,47,-10,64],[-15,65,-10,80],[-15,112,-10,138],[69,124,74,141],[-29,115,-24,133],[56,101,61,123]],Qv=[[-9,-22,9,-7],[54,40,74,69],[36,26,52,75],[82,26,104,75]],pc=[[-8,33],[-8,70],[-8,99],[-8,128],[-8,152],[-31,54],[-31,107],[-31,159],[76,110],[76,150],[54,115],[54,149],[109,40],[109,116],[16,21],[-24,14]],Oc=[];for(const i of[-30,-9,55,75])for(let e=i<0?29:106;e<211;e+=13)e>=79&&e<105||e>=167&&e<186||pc.some(([t,n])=>Math.abs(t-i)<2&&Math.abs(e-n)<3)||Oc.push([i,e]);Oc.push([-25,-8],[25,-14],[17,11],[-13,4],[12,102],[33,102],[90,102],[97,79],[107,60],[117,143]);const fs=[...Qv,...pc.map(([i,e])=>[i-1,e-2.2,i+1,e+2.2]),...Oc.map(([i,e])=>[i-.34,e-.34,i+.34,e+.34])];let us=!1;function qp(i){us=i}function si(i,e,[t,n,s,r],a=0){return i>=t-a&&i<=s+a&&e>=n-a&&e<=r+a}function vi(i,e){return ga.some(t=>si(i,e,t))&&!Oh.some((t,n)=>(n!==2||!us)&&si(i,e,t))&&!ba.some(t=>si(i,e,t))}const zh=[],Bh=(i,e)=>Math.floor(i/4)+Math.floor(e/4)*48+520;function ey(){zh.length=0;for(const i of fs)for(let e=Bh(i[0]-.6,0);e<=Bh(i[2]+.6,0);e++)for(let t=Math.floor((i[1]-.6)/4);t<=Math.floor((i[3]+.6)/4);t++)(zh[e+t*48]??=[]).push(i)}function Ur(i,e,t=.32){if(us&&si(i,e,[56,174,74,180],t)||zh[Bh(i,e)]?.some(n=>si(i,e,n,t)))return!1;for(const n of[i-t,i+t])for(const s of[e-t,e+t])if(!jo.some(r=>si(n,s,r)))return!1;return!0}function kr(i,e,t,n=!1){const s=Math.ceil(Math.hypot(e,t)/.2);for(let r=0;r<s;r++){const a=i.x+e/s,o=i.z+t/s;Ur(a,i.z)&&(!n||!vi(a,i.z))&&(i.x=a),Ur(i.x,o)&&(!n||!vi(i.x,o))&&(i.z=o)}}function Si(i,e,t,n,s=!1){const r=Math.ceil(Math.hypot(t-i,n-e)/.45);for(let a=1;a<r;a++){const o=i+(t-i)*a/r,c=e+(n-e)*a/r;if(!Ur(o,c,s?.32:0)||s&&vi(o,c))return!1}return!0}const Wf=new URLSearchParams(location.search).get("scene")==="dilim",et=new Af,xe=new Qt(68,1,.035,225),Be=new Zv({antialias:innerHeight<950&&!(Wf&&devicePixelRatio>=1.75),powerPreference:"high-performance"});document.body.prepend(Be.domElement);const yn={time:{value:0},flash:{value:0},lamp:{value:0},look:{value:new D},fire:{value:new D(70,1,163)},blue:{value:new D(78,1,185)},fog:{value:new D(.17,.277,.37)},power:{value:1}},jf=`
uniform float time,flash,lamp,power;
uniform vec3 look,fire,blue,fog;
varying vec3 w;
float rng(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 mist(vec3 c,float d){return mix(c,fog,1.-exp(-d*.0041));}
vec3 lights(vec3 p){
 vec3 v=p-cameraPosition;
 float d=length(v),a=dot(normalize(v),look);
 float f=length(fire-p),b=length(blue-p);
 return vec3(1.,.345,.068)*((.9+.13*sin(time*17.)+.1*cos(time*26.))*40./(9.+f*f)+flash*18./(2.+d*d))
 +vec3(.08,.38,1.)*pow(max(0.,sin(time*10.)),3.)*60./(4.+b*b)
 +vec3(1.,.96,.79)*lamp*smoothstep(.88,.985,a)*84./(12.+d*d);
}`,Xf=`
 varying vec2 uv0;varying vec3 w,n,col;
 void main(){
 uv0=uv;
 mat4 m=modelMatrix;
 col=vec3(1.);
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 #endif
 #ifdef USE_INSTANCING_COLOR
 col=instanceColor;
 #endif
 #ifdef USE_COLOR
 col*=color;
 #endif
 n=normalize(mat3(m)*normal);
 vec4 v=m*vec4(position,1.);w=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;
 }`;function qf(i){return new Yn({uniforms:{...yn,atlas:{value:i}},vertexShader:Xf,fragmentShader:jf+`
 varying vec2 uv0;varying vec3 col,n;
 uniform sampler2D atlas;
 void main(){
 vec3 c=col;
 float emissive=step(.994,c.r)*step(c.b+.25,c.r);
 ${i?"vec4 t=texture2D(atlas,uv0);c*=t.rgb;emissive=smoothstep(.62,.95,t.r)*step(t.b+.13,t.r)*power;":""}
 float d=distance(w,cameraPosition);
 float sun=max(0.,dot(n,normalize(vec3(.58,.8,-.4))));
 vec3 shade=vec3(.26,.345,.455)+vec3(.25,.32,.385)*sun+lights(w)*.73;
 shade+=vec3(.303,.31,.33)*step(.994,c.r)*step(.75,c.b);
 shade*=.64+.36*smoothstep(-.4,1.7,w.y);
 if(${i?"false":"true"} && c.r>c.g*1.35 && abs(n.y)<.2 && w.y>0.){vec2 brick=vec2((w.x+w.z)*3.3,w.y*10.);brick.x+=mod(floor(brick.y),2.)*.5;c*=.76+.26*rng(floor(brick))+.16*step(fract(brick.y),.1);}
 vec3 lit=c*shade+vec3(.018,.021,.033);
 gl_FragColor=vec4(mist(mix(lit,c,emissive),d),1.);
 }`})}const Kp=qf(),Yp=new wi,mn=new Pr(.5,8,6),lt=new Yi(.5,.5,1,10),Nr=new Uc(.5,1,10),mc=new Ka(.5,.032,5,16);function Kf(i){return new We().setRGB((i>>16)/255,(i>>8&255)/255,(i&255)/255)}const sa=new St;class qn{constructor(e=!0){this.split=e}split;parts=new Map;parent=new Xt;root=new Ye;at(e=0,t=0,n=0,s=0,r=0,a=0){this.root.makeRotationFromEuler(new En(r,s,a,"YXZ")).setPosition(e,t,n)}add(e,t,n,s,r,a,o,c,l=0,h=0,f=0,u=Kp){sa.position.set(n,s,r),sa.scale.set(a,o,c),sa.rotation.set(l,h,f,"YXZ"),sa.updateMatrix();const d=sa.matrix.clone().premultiply(this.root);if(Wf&&this.split&&d.elements[14]<121&&d.elements[13]<19)return;const b=e.id+":"+u.uuid+(this.split?":"+Math.floor(d.elements[12]/44)+":"+Math.floor(d.elements[14]/44):"");let _=this.parts.get(b);_||(_={geo:e,mat:u,poses:[],colors:[]},this.parts.set(b,_)),_.poses.push(d),_.colors.push(Kf(t))}box(e,t,n,s,r,a,o,c=0,l=0,h=0){this.add(Yp,e,t,n,s,r,a,o,c,l,h)}rod(e,t,n,s,r,a,o,c=.045){const l=new D(r-t,a-n,o-s),h=l.length(),f=new En().setFromQuaternion(new On().setFromUnitVectors(new D(0,1,0),l.normalize()),"YXZ");this.box(e,(t+r)/2,(n+a)/2,(s+o)/2,c,h,c,f.x,f.y,f.z)}flush(e=et){for(const{geo:t,mat:n,poses:s,colors:r}of this.parts.values()){const a=new Lf(t,n,s.length);s.forEach((o,c)=>{a.setMatrixAt(c,o),a.setColorAt(c,r[c])}),this.parent.add(a)}return this.parts.clear(),e.add(this.parent),this.parent}}const U=new qn;function Jn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}const Dd=zn(311);function ty(){const i=Jn(1024,1024);i.fillStyle="#413d40",i.fillRect(0,0,1024,1024);for(let n=-36;n<38;n++)for(let s=-20;s<22;s++){const r=(n+2*s)*32,a=(2*s-n)*32;i.save(),i.translate(r,a);for(let o=0;o<2;o++){i.save(),o&&(i.translate(96,0),i.rotate(Math.PI/2));const c=65+Dd()*60;i.fillStyle="rgb("+c+","+c*.81+","+c*.78+")",i.fillRect(1,1,62,30),i.strokeStyle="#ffffff22",i.strokeRect(2,2,60,28),i.restore()}i.restore()}const e=i.getImageData(0,0,1024,1024);for(let n=0;n<e.data.length;n+=4){const s=Dd()*47-24;for(let r=0;r<3;r++)e.data[n+r]+=s}i.putImageData(e,0,0);const t=new ci(i.canvas);return t.wrapS=t.wrapT=gs,t.anisotropy=4,t}const Yf=new ji(1,1),Io=xe.clone(),gc=new Xt;et.add(gc);const Xo=new je,ny=ty(),xr=Jn(1024,1536);xr.fillStyle="#160f08";xr.fillRect(0,0,1024,1536);const $p=new ci(xr.canvas);function zc(i,e,t,n){const s=(i+42)*6,r=(e+38)*6,a=xr.createRadialGradient(s,r,0,s,r,t*6);a.addColorStop(0,n),a.addColorStop(1,n+"00"),xr.fillStyle=a,xr.fillRect(s-t*6,r-t*6,t*12,t*12),$p.needsUpdate=!0}function Jp(i){return new Yn({uniforms:{...yn,baked:{value:$p},refl:{value:Yf.texture},tiles:{value:ny},size:{value:Xo}},vertexShader:Xf,fragmentShader:jf+`
 uniform sampler2D refl,tiles,baked;uniform vec2 size;
 void main(){
 float d=distance(w,cameraPosition);
 vec2 p=w.xz;
 vec2 uv=gl_FragCoord.xy/size;uv.y=1.-uv.y;
 float t=time;
 vec3 brick=texture2D(tiles,mat2(.707,.707,-.707,.707)*p/3.6).rgb;
 float wet=texture2D(tiles,p*.033).r;
 float r=sin(p.x*6.+t)*.5+sin(p.y*34.+p.x*2.+t*2.)*.7+sin(p.y*48.-t)*.23;
 float f=${i?"r*.018+(brick.r-.33)*.14":"(brick.r-.33)*.23"};
 uv+=vec2(f*.18,f);
 vec3 c=texture2D(refl,uv).rgb*.5+texture2D(refl,uv+vec2(.001,.013)).rgb*.25+texture2D(refl,uv-vec2(.002,.021)).rgb*.25;
 vec3 base=mist(${i?"vec3(.018,.055,.071)":"brick*vec3(.225,.285,.36)"},d);
 float fres=1.-abs(normalize(w-cameraPosition).y);
 vec3 lit=lights(w)*(.2+brick.r)+texture2D(baked,vec2(0.,1.)+(p+vec2(42.,38.))*vec2(6./1024.,-6./1536.)).rgb*brick*power*.76;
 gl_FragColor=vec4(base+lit+c*${i?".68":"(.12+smoothstep(.29,.54,wet)*.38)*fres"}+c*c*.37,1.);
 }`})}const iy=Jp(!1),sy=Jp(!0);function Il(i,e,t,n,s=0,r=!1){const a=new rt(new pn(t-i,n-e),r?sy:iy);return a.rotation.x=-Math.PI/2,a.position.set((i+t)/2,s,(e+n)/2),gc.add(a),a}const $f=new rt(new Pr(195,40,24),new Yn({side:Mn,depthWrite:!1,uniforms:yn,vertexShader:Xf,fragmentShader:jf+`
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(rng(i),rng(i+vec2(1,0)),u.x),mix(rng(i+vec2(0,1)),rng(i+1.),u.x),u.y);}
 void main(){
 vec3 v=normalize(w-cameraPosition);
 vec2 p=v.xz/(abs(v.y)+.08)*2.+time*.004;
 float a=noise(p)*.5+noise(p*2.)*.25+noise(p*5.)*.17+noise(p*11.)*.08;
 float moon=distance(v,normalize(vec3(.21,.39,-1.)));
 vec3 c=mix(fog*1.48,vec3(.023,.055,.12),smoothstep(.0,.68,v.y));
 c*=.53+1.12*a;
 c+=vec3(.64,.83,1.)*(.032/(moon+.06)+1.-smoothstep(.036,.038,moon))*(.48+a);
 gl_FragColor=vec4(c,1.);
 }`}));$f.renderOrder=10;et.add($f);const Bc=Jn(128,128),Zp=Bc.createRadialGradient(64,64,0,64,64,64);for(const[i,e]of[[0,1],[.08,.7],[.24,.29],[.48,.11],[1,0]])Zp.addColorStop(i,"rgba(255,255,255,"+e+")");Bc.fillStyle=Zp;Bc.fillRect(0,0,128,128);const Va=new ci(Bc.canvas);function Ht(i,e,t,n,s,r=.6){const a=new Lp(new Rf({map:Va,color:Kf(s),blending:ac,opacity:r,depthWrite:!1}));return a.scale.setScalar(n),a.position.set(i,e,t),et.add(a),a}function Jf(){const i=innerWidth,e=innerHeight;Be.setPixelRatio(Math.min(Wf?2:1.25,devicePixelRatio)*Number(localStorage.scale||1)),Be.setSize(i,e),Be.getDrawingBufferSize(Xo),Yf.setSize(Math.min(960,Math.round(Xo.x*.56)),Math.min(540,Math.round(Xo.y*.56))),xe.aspect=i/e,xe.updateProjectionMatrix()}Jf();addEventListener("resize",Jf);function Qp(i){yn.time.value=i,xe.getWorldDirection(yn.look.value),$f.position.copy(xe.position),xe.position.y>.1&&(Io.copy(xe,!1),Io.position.y=-xe.position.y,Io.rotation.set(-xe.rotation.x,xe.rotation.y,-xe.rotation.z,"YXZ"),gc.visible=!1,Be.setRenderTarget(Yf),Be.render(et,Io),Be.shadowMap.needsUpdate=!1,gc.visible=!0,Be.setRenderTarget(null)),Be.render(et,xe)}const wt=[{name:"TABANCA",cap:12,stock:48,delay:.23,load:1.35,kick:.042,damage:43},{name:"POMPALI",cap:6,stock:18,delay:.89,load:2.1,kick:.115,damage:24},{name:"TAARRUZ",cap:30,stock:60,delay:.097,load:1.85,kick:.029,damage:32},{name:"LEVYE",cap:0,stock:0,delay:.58,load:0,kick:.018,damage:64}],Kt=new Set,g={x:1,z:17,y:1.68,yaw:0,pitch:0,kick:0,sway:0,run:0,hp:100,energy:100,gun:0,mag:wt.map(i=>i.cap),stock:wt.map(i=>i.stock),cool:0,reload:0,light:!1,aim:!1,shoot:!1,step:0};function $a(i){i!==g.gun&&(g.gun=i,g.reload=0,g.cool=.28,g.shoot=!1,g.aim=!1)}function xs(){const i=g.gun,e=wt[i];!g.reload&&g.mag[i]<e.cap&&g.stock[i]>0&&(g.reload=e.load)}function Hc(i,e,t){const n=b=>+Kt.has(b),s=g.gun,r=wt[s],a=n("KeyW")-n("KeyS"),o=n("KeyD")-n("KeyA"),c=n("KeyC")||n("ControlLeft"),l=vi(g.x,g.z),h=n("ShiftLeft")&&a>0&&!c&&!l&&!g.aim&&g.energy>1;g.energy=Math.max(0,Math.min(100,g.energy+(h?-12:8)*i));const f=i*(l?1.95:c?1.75:h?t?.sprint??5.8:g.aim?t?3.9:2.45:t?.walk??3.55)/Math.max(1,Math.hypot(a,o));g.run+=(a||o?i*10:0)*(h?1.5:1);const u=Math.sin(g.yaw),d=Math.cos(g.yaw);if(kr(g,(o*d-a*u)*f,(-o*u-a*d)*f),g.y+=((l?-.52:c?1:1.68)-g.y)*Math.min(1,i*8),g.kick*=Math.exp(-i*10),g.cool=Math.max(0,g.cool-i),g.reload>0&&(g.reload=Math.max(0,g.reload-i))===0){const b=Math.min(r.cap-g.mag[s],g.stock[s]);g.mag[s]+=b,g.stock[s]-=b}g.shoot&&!g.cool&&!g.reload&&(g.mag[s]||s===3?(s!==3&&g.mag[s]--,e(),g.kick+=r.kick,g.cool=r.delay):xs(),s!==2&&(g.shoot=!1))}function Ud(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new rn;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let b=0;b<d.count;++b)f.push(d.getX(b)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=kd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);const b=kd(d);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(b)}}return c}function kd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new sn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/t;for(let u=0,d=h.count;u<d;u++)for(let b=0;b<t;b++){const _=h.getComponent(u,b);o.setComponent(u+f,b,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Nd(i,e){if(e===Rm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ih||e===bp){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Ih)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class ry extends Vs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hy(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Ey(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Sa.extractUrlBase(e);a=Sa.resolveURL(l,this.path)}else a=Sa.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ff(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===e0){try{a[st.KHR_BINARY_GLTF]=new Ty(e)}catch(f){s&&s(f);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Oy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case st.KHR_MATERIALS_UNLIT:a[f]=new cy;break;case st.KHR_DRACO_MESH_COMPRESSION:a[f]=new wy(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[f]=new Ay;break;case st.KHR_MESH_QUANTIZATION:a[f]=new Ry;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function ay(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class oy{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ga(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Nc(h),l.distance=f;break;case"spot":l=new zf(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class cy{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){const s=[];e.color=new We(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}}class ly{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class hy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(o,o)}return Promise.all(r)}}class fy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class uy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class dy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],gn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,kt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class py{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class my{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(o[0],o[1],o[2],gn),Promise.all(r)}}class gy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class by{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(o[0],o[1],o[2],gn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,kt)),Promise.all(r)}}class _y{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class xy{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class vy{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class yy{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class My{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Sy{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}}class Ey{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(const b of f){const _=new Ye,m=new D,p=new On,x=new D(1,1,1),v=new Lf(b.geometry,b.material,u);for(let y=0;y<u;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,_.compose(m,p,x));for(const y in c)if(y==="_COLOR_0"){const T=c[y];v.instanceColor=new Uh(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&b.geometry.setAttribute(y,c[y]);St.prototype.copy.call(v,b),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const e0="glTF",ra=12,Fd={JSON:1313821514,BIN:5130562};class Ty{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==e0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ra,r=new DataView(e,ra);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Fd.JSON){const l=new Uint8Array(e,ra+a,o);this.content=n.decode(l)}else if(c===Fd.BIN){const l=ra+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class wy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const f=Hh[h]||h.toLowerCase();o[f]=a[h]}for(const h in e.attributes){const f=Hh[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],d=vr[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(const b in d.attributes){const _=d.attributes[b],m=c[b];m!==void 0&&(_.normalized=m)}f(d)},o,l,gn,u)})})}}class Ay{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Ry{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class t0 extends Ya{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,b=e*l,_=b-l,m=-2*d+3*u,p=d-u,x=1-m,v=p-u+f;for(let y=0;y!==o;y++){const T=a[_+y+o],C=a[_+y+c]*h,L=a[b+y+o],A=a[b+y]*h;r[y]=x*T+v*C+m*L+p*A}return r}}const Cy=new On;class Py extends t0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Cy.fromArray(r).normalize().toArray(r),r}}const Vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Od={9728:Sn,9729:tn,9984:lp,9985:zo,9986:pa,9987:bi},zd={33071:gi,33648:cc,10497:gs},Dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ly={CUBICSPLINE:void 0,LINEAR:Oa,STEP:Fa},Ul={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Iy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),i.DefaultMaterial}function Rs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const f=e[l];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Uy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ky(i){let e;const t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kl(t.attributes):e=i.indices+":"+kl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+kl(i.targets[n]);return e}function kl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ny(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Fy=new Ye;class Oy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ay,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new zp(this.options.manager):this.textureLoader=new n1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ff(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rs(r,o,s),ui(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Sa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Dl[s.type],o=vr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new sn(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Dl[s.type],l=vr[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0;let _,m;if(d&&d!==f){const p=Math.floor(u/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=t.cache.get(x);v||(_=new l(o,p*d,s.count*d/h),v=new Cp(_,d/h),t.cache.add(x,v)),m=new Ha(v,c,u%d/h,b)}else o===null?_=new l(s.count*c):_=new l(o,u,s.count*c),m=new sn(_,c,b);if(s.sparse!==void 0){const p=Dl.SCALAR,x=vr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new x(a[1],v,s.sparse.count*p),C=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new sn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,A=T.length;L<A;L++){const E=T[L];if(m.setX(E,C[L*c]),c>=2&&m.setY(E,C[L*c+1]),c>=3&&m.setZ(E,C[L*c+2]),c>=4&&m.setW(E,C[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Od[u.magFilter]||tn,h.minFilter=Od[u.minFilter]||bi,h.wrapS=zd[u.wrapS]||gs,h.wrapT=zd[u.wrapT]||gs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Sn&&h.minFilter!==tn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const u=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(f){return new Promise(function(u,d){let b=u;t.isImageBitmapLoader===!0&&(b=function(_){const m=new qt(_);m.needsUpdate=!0,u(m)}),t.load(Sa.resolveURL(f,r.path),b,void 0,d)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),ui(f,a),f.userData.mimeType=a.mimeType||Ny(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Uf,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Ip,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return wn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){const f=s[st.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new We(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],gn),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,kt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Pn);const h=r.alphaMode||Ul.OPAQUE;if(h===Ul.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ul.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==jt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==jt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==jt){const f=r.emissiveFactor;o.emissive=new We().setRGB(f[0],f[1],f[2],gn)}return r.emissiveTexture!==void 0&&a!==jt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){const f=new a(o);return r.name&&(f.name=r.name),ui(f,r),t.associations.set(f,{materials:e}),r.extensions&&Rs(s,f,r),f})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Bd(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=ky(l),f=s[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Bd(new rn,l,t),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Iy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,b=h.length;d<b;d++){const _=h[d],m=a[d];let p;const x=l[d];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ic(_,x):new rt(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?p.geometry=Nd(p.geometry,bp):m.mode===Vn.TRIANGLE_FAN&&(p.geometry=Nd(p.geometry,Ih));else if(m.mode===Vn.LINES)p=new Ng(_,x);else if(m.mode===Vn.LINE_STRIP)p=new Df(_,x);else if(m.mode===Vn.LINE_LOOP)p=new Fg(_,x);else if(m.mode===Vn.POINTS)p=new Dp(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Uy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ui(p,r),m.extensions&&Rs(s,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,b=f.length;d<b;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Rs(s,f[0],r),f[0];const u=new Xt;r.extensions&&Rs(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,b=f.length;d<b;d++)u.add(f[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Bf(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const f=a[l];if(f){o.push(f);const u=new Ye;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pf(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){const d=s.channels[f],b=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[b.input]:b.input,x=s.parameters!==void 0?s.parameters[b.output]:b.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(b),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){const u=f[0],d=f[1],b=f[2],_=f[3],m=f[4],p=[];for(let v=0,y=u.length;v<y;v++){const T=u[v],C=d[v],L=b[v],A=_[v],E=m[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const S=n._createAnimationTracks(T,C,L,A,E);if(S)for(let I=0;I<S.length;I++)p.push(S[I])}const x=new Nh(r,void 0,p);return ui(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Fy)});for(let d=0,b=f.length;d<b;d++)h.add(f[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Dc:l.length>1?h=new Xt:l.length===1?h=l[0]:h=new St,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=a),ui(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){const f=new Ye;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Xt;n.name&&(r.name=s.createUniqueName(n.name)),ui(r,n),n.extensions&&Rs(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++)r.add(c[h]);const l=h=>{const f=new Map;for(const[u,d]of s.associations)(u instanceof Kn||u instanceof qt)&&f.set(u,d);return h.traverse(u=>{const d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(ns[r.path]){case ns.weights:l=Lr;break;case ns.rotation:l=Ir;break;case ns.translation:case ns.scale:l=Dr;break;default:n.itemSize===1?l=Lr:l=Dr;break}const h=s.interpolation!==void 0?Ly[s.interpolation]:Oa,f=this._getArrayFromAccessor(n);for(let u=0,d=c.length;u<d;u++){const b=new l(c[u]+"."+ns[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Gh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ir?Py:t0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function zy(i,e,t){const n=e.attributes,s=new Ki;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const h=Gh(vr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){const f=r[l];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],d=u.min,b=u.max;if(d!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(b[2]))),u.normalized){const _=Gh(vr[u.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new oi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Bd(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Hh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),ui(i,e),zy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Dy(i,e.targets,t):i})}var By=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var y=p.charCodeAt(v);x[v]=y>96?y-97:y>64?y-39:y+4}for(var T=0,v=0;v<p.length;++v)x[T++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,T)}function c(p,x,v,y,T,C,L){var A=p.exports.sbrk,E=y+3&-4,S=A(E*T),I=A(C.length),k=new Uint8Array(p.exports.memory.buffer);k.set(C,I);var V=x(S,y,T,I,C.length);if(V==0&&L&&L(S,E,T),v.set(k.subarray(S,S+y*T)),A(S-A(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var y=v.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function b(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(v),T=f.length;T<p;++T)f[T]=d(y);for(var T=p;T<f.length;++T)f[T].object.postMessage({});f.length=p,URL.revokeObjectURL(y)}function _(p,x,v,y,T){for(var C=f[0],L=1;L<f.length;++L)f[L].pending<C.pending&&(C=f[L]);return new Promise(function(A,E){var S=new Uint8Array(v),I=++u;C.pending+=p,C.requests[I]={resolve:A,reject:E},C.object.postMessage({id:I,count:p,size:x,source:S,mode:y,filter:T},[S.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(v){try{var y=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],y,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:x.id,count:x.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,x,v,y,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,v,y,r.exports[l[T]])},decodeIndexBuffer:function(p,x,v,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,v,y)},decodeIndexSequence:function(p,x,v,y){c(r,r.exports.meshopt_decodeIndexSequence,p,x,v,y)},decodeGltfBuffer:function(p,x,v,y,T,C){c(r,r.exports[h[T]],p,x,v,y,r.exports[l[C]])},decodeGltfBufferAsync:function(p,x,v,y,T){return f.length>0?_(p,x,v,h[y],l[T]):a.then(function(){var C=new Uint8Array(p*x);return c(r,r.exports[h[y]],C,p,x,v,r.exports[l[T]]),C})}}})();class Hy extends Zg{constructor(e){super(e),this.type=_i}parse(e){const a=function(A,E){switch(A){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},f=function(A,E,S){E=E||1024;let k=A.pos,V=-1,H=0,X="",j=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));for(;0>(V=j.indexOf(`
`))&&H<E&&k<A.byteLength;)X+=j,H+=j.length,k+=128,j+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(k,k+128)));return-1<V?(A.pos+=H+V+1,X+j.slice(0,V)):!1},u=function(A){const E=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,V=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,H={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let X,j;for((A.pos>=A.byteLength||!(X=f(A)))&&a(1,"no header found"),(j=X.match(E))||a(3,"bad initial token"),H.valid|=1,H.programtype=j[1],H.string+=X+`
`;X=f(A),X!==!1;){if(H.string+=X+`
`,X.charAt(0)==="#"){H.comments+=X+`
`;continue}if((j=X.match(S))&&(H.gamma=parseFloat(j[1])),(j=X.match(I))&&(H.exposure=parseFloat(j[1])),(j=X.match(k))&&(H.valid|=2,H.format=j[1]),(j=X.match(V))&&(H.valid|=4,H.height=parseInt(j[1],10),H.width=parseInt(j[2],10)),H.valid&2&&H.valid&4)break}return H.valid&2||a(3,"missing format specifier"),H.valid&4||a(3,"missing image size specifier"),H},d=function(A,E,S){const I=E;if(I<8||I>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);I!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");const k=new Uint8Array(4*E*S);k.length||a(4,"unable to allocate buffer space");let V=0,H=0;const X=4*I,j=new Uint8Array(4),re=new Uint8Array(X);let q=S;for(;q>0&&H<A.byteLength;){H+4>A.byteLength&&a(1),j[0]=A[H++],j[1]=A[H++],j[2]=A[H++],j[3]=A[H++],(j[0]!=2||j[1]!=2||(j[2]<<8|j[3])!=I)&&a(3,"bad rgbe scanline format");let me=0,ge;for(;me<X&&H<A.byteLength;){ge=A[H++];const Ee=ge>128;if(Ee&&(ge-=128),(ge===0||me+ge>X)&&a(3,"bad scanline data"),Ee){const De=A[H++];for(let Je=0;Je<ge;Je++)re[me++]=De}else re.set(A.subarray(H,H+ge),me),me+=ge,H+=ge}const Ce=I;for(let Ee=0;Ee<Ce;Ee++){let De=0;k[V]=re[Ee+De],De+=I,k[V+1]=re[Ee+De],De+=I,k[V+2]=re[Ee+De],De+=I,k[V+3]=re[Ee+De],V+=4}q--}return k},b=function(A,E,S,I){const k=A[E+3],V=Math.pow(2,k-128)/255;S[I+0]=A[E+0]*V,S[I+1]=A[E+1]*V,S[I+2]=A[E+2]*V,S[I+3]=1},_=function(A,E,S,I){const k=A[E+3],V=Math.pow(2,k-128)/255;S[I+0]=co.toHalfFloat(Math.min(A[E+0]*V,65504)),S[I+1]=co.toHalfFloat(Math.min(A[E+1]*V,65504)),S[I+2]=co.toHalfFloat(Math.min(A[E+2]*V,65504)),S[I+3]=co.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=u(m),x=p.width,v=p.height,y=d(m.subarray(m.pos),x,v);let T,C,L;switch(this.type){case Ln:L=y.length/4;const A=new Float32Array(L*4);for(let S=0;S<L;S++)b(y,S*4,A,S*4);T=A,C=Ln;break;case _i:L=y.length/4;const E=new Uint16Array(L*4);for(let S=0;S<L;S++)_(y,S*4,E,S*4);T=E,C=_i;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:v,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:C}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case Ln:case _i:a.colorSpace=gn,a.minFilter=tn,a.magFilter=tn,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}}function Gy(i,e){const r=Array.from({length:3},()=>new Float32Array(307200)),a=[38,38,34,36,38,41,34,33];let o=2503;const c=()=>(o=o*16807%2147483647)/1073741824-1;for(let f=0;f<128;f++){const u=f*9600/4,d=f%16,b=f>>4,_=[0,6,8,11,14].includes(d),m=d===4||d===12||b===7&&d>=13,p=a[b]+(d===11?7:d===14?12:0),x=2*Math.PI*440*2**((p-69)/12);let v=0,y=0;for(let T=0;T<9600*2;T++){const C=(u+T)%307200,L=T/24e3,A=c();v+=.21*(A-v);const E=Math.min(1,L*120);if(_&&(r[1][C]+=.68*Math.sin(315*L+17*(1-Math.exp(-45*L)))*Math.exp(-13*L)),m&&(r[1][C]+=(v*1.52+.27*Math.sin(1110*L))*Math.exp(-16*L)),(d%2===0||b%2)&&(r[1][C]+=(A-y)*.08*Math.exp(-L*(d===10?22:65))),y=A,(d===0||d===8||d===6||d===14)&&(r[0][C]+=E*Math.sin(L*x)*.34*Math.exp(-5*L),r[0][C]+=Math.sin(L*x*1.5)*.045*Math.exp(-L*3)*E),_||d===3||d===15){const S=Math.sin(L*x*2)+.55*Math.sin(L*x*3.007)+.15*Math.sin(L*x*6);r[2][C]+=.22*E*Math.tanh(S*3.2)*Math.exp(-L*(_?11:21))}}}const l=r.map(f=>{const u=i.createBufferSource(),d=i.createGain(),b=i.createBuffer(1,307200,24e3);return b.copyToChannel(f,0),u.buffer=b,u.loop=!0,u.connect(d).connect(e),d.gain.value=0,{amp:d,stream:u}});let h=!1;return(f,u)=>{if(!h){const b=i.currentTime+.02;l.forEach(({stream:_})=>_.start(b)),h=!0}const d=[.22+f*.24,.07+f*.54,Math.max(0,f-.22)*.67];l.forEach(({amp:b,stream:_},m)=>{b.gain.setTargetAtTime(d[m],i.currentTime,.18),_.playbackRate.setTargetAtTime(u,i.currentTime,.21)})}}let Wt,Us,qo,Xi=Number(localStorage.volume??.58);function Vh(i){Xi=i,localStorage.volume=i,Us&&(Us.gain.value=i)}function Vy(){if(Wt){Wt.resume();return}Wt=new AudioContext,Us=Wt.createGain(),Us.gain.value=Xi;const i=Wt.createDynamicsCompressor();Us.connect(i),i.connect(Wt.destination),qo=Wt.createBuffer(1,Wt.sampleRate*3,Wt.sampleRate);const e=qo.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;const t=Wt.createBufferSource(),n=Wt.createBiquadFilter(),s=Wt.createGain();n.frequency.value=245,s.gain.value=.18,t.buffer=qo,t.loop=!0,t.connect(n),n.connect(s),s.connect(Us),t.start()}function Pt(i,e,t,n,s=0,r="sine"){if(!Wt)return;const a=Wt.createGain(),o=Wt.currentTime+s;a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(n,o+.009),a.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(Us);let c,l;if(r==="noise"){c=Wt.createBufferSource(),c.buffer=qo;const h=Wt.createBiquadFilter();c.connect(h),h.connect(a),l=h.frequency}else c=Wt.createOscillator(),c.type=r,c.connect(a),l=c.frequency;l.setValueAtTime(i,o),l.exponentialRampToValueAtTime(e,o+t),c.start(o),c.stop(o+t)}function Wh(i=1){Pt(130,24,.93,.8),Pt(720,42,2.1,i,.01,"noise")}function Wy(i){if(i===3){Pt(700,3e3,.28,.57,0,"noise");return}const e=[.43,.95,.32][i];Pt(9200,120,e,.91,0,"noise"),Pt(160,34,e,.89),Pt(1760,180,e*1.6,.28,.093,"noise"),Pt(2380,1520,.31,.043,.19),i===1&&(Pt(2600,410,.22,.52,.45,"noise"),Pt(3100,1200,.2,.4,.69,"noise"))}function jy(){for(const i of[1,1.51,2,2.76,3.98,5.4])Pt(181*i,181*i,5,.3/i),Pt(181*i+1,181*i+1,4,.21/i)}function jh(){for(const i of[0,.28,.68,.84])Pt(3570,500,.17,.48,i,"noise")}let Do=0,Nl=0,Fl=0;function Xy(i,e,t){if(Wt){if(Do>i+1&&(Do=Nl=Fl=0),i>Do){const n=t?.27:Math.max(0,.162-Math.abs(8-i%62)*.021);n>0&&(Pt(89,49,.136,n),Pt(300,88,.19,n,0,"noise")),Do=i+.108}e&&i>Fl&&(Pt(112,46,.83,.112,0,"sawtooth"),Pt(490,120,.97,.18,.08,"noise"),Fl=i+2.9),i>Nl&&(Pt(510,910,1.6,.062,0,"triangle"),Pt(915,510,1.6,.064,1.3,"triangle"),Nl=i+23)}}const bs={};let bc;function Xh(i){const e=An.createOscillator(),t=An.createGain(),n=An.currentTime;e.frequency.setValueAtTime(i?175:132,n),e.frequency.exponentialRampToValueAtTime(39,n+.12),t.gain.setValueAtTime(.72,n),t.gain.exponentialRampToValueAtTime(.001,n+.18),e.connect(t).connect(yr),e.start(),e.stop(n+.19)}const n0={},qy="bell_toll blood_splat_1 dry_fire fire glass impact_flesh_1 impact_stone_1 pistol_mag_in pistol_mag_out pistol_shot_1 pump shell_drop_1 step_stone_1 step_stone_2 zombie_attack_1 zombie_death_1 zombie_hurt_1 zombie_idle_1 zombie_idle_3 zombie_run_1".split(" ");let An,yr,Hd=!1;function ds(i,e,t,n){const s=An.listener;s.setPosition(i,1.56,e),s.setOrientation(-Math.sin(t),0,-Math.cos(t),0,1,0),yr.gain.value=n?Xi:0}function Zf(){An.resume(),Hd||(Ge("fire",14,181,.86,1,!0),Hd=!0)}function Ge(i,e,t=0,n=1,s=1,r=!1){const a=An.createBufferSource(),o=An.createGain();if(a.buffer=n0[i],a.playbackRate.value=s,o.gain.value=n,a.loop=r,e!==void 0){const c=An.createPanner();c.panningModel="HRTF",c.refDistance=3,c.setPosition(e,1.3,t),a.connect(c).connect(o)}else a.connect(o);o.connect(yr),a.start()}function Ky(i){const e=i.map,t=i.name.includes("head"),n=zn(i.name.charCodeAt(0)*59),s=Jn(768,768);s.drawImage(e.image,0,0,768,768);const r=s.getImageData(0,0,768,768);for(let c=0;c<r.data.length;c+=4){const[l,h,f]=[r.data[c],r.data[c+1],r.data[c+2]],u=(l+h+f)/3,d=t?.82:.4,b=.9+n()*.16;r.data[c]=(l*(1-d)+u*d)*b,r.data[c+1]=(h*(1-d)+u*d)*b,r.data[c+2]=(f*(1-d)+u*d)*b*.91}s.putImageData(r,0,0),s.scale(768,768);function a(c,l,h,f,u){s.save(),s.translate(c,l),s.scale(h,f);const d=s.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,u),d.addColorStop(1,"transparent"),s.fillStyle=d,s.fillRect(-1,-1,2,2),s.restore()}if(t){const c=i.name.startsWith("Clerk")?.286:i.name.startsWith("Runner")?.26:.27;for(const l of[.43,.56])a(l,c,.082,.067,"#170815");a(.26,.927,.059,.059,"#ede6bd"),a(.5,c+.13,.088,.05,"#230910")}for(let c=0;c<(t?13:45);c++){const l=t?.35+.28*n():n(),h=t?.32+.23*n():n();a(l,h,.042,.063,"#451216ad");for(let f=0;f<90;f++){const u=l+(n()-.5)*.11*n(),d=h+n()*.15*n();s.fillStyle=n()<.45?"#3b0c0ace":"#77120bb0",s.beginPath(),s.ellipse(u,d,5e-4+n()*.004,.001+n()**5*.022,.1,0,7),s.fill()}}const o=new ci(s.canvas);o.colorSpace=kt,o.flipY=!1,i.map=o}async function Qf(i,e=!1){An=new AudioContext,yr=An.createGain(),yr.connect(An.createDynamicsCompressor()).connect(An.destination),e&&(bc=Gy(An,yr));const t=new ry().setMeshoptDecoder(By);let n=0;const s=e?"pistol_shot_2 pistol_shot_3 rifle_shot_1 rifle_shot_2 rifle_shot_3 rifle_shot_4 pump1 pump12 zombie_death_2 zombie_death_3".split(" "):[],r=[...e?[t.loadAsync("./his/m4a1.glb").then(a=>bs.rifle=a)]:[],...["pistol","pump","bar","cast"].map(async a=>{(bs[a]=await t.loadAsync("./dilim/"+a+".glb")).scene.traverse(c=>{if(!(c instanceof rt))return;c.frustumCulled=a==="cast",a==="cast"&&c instanceof Ic&&(c.boundingSphere=new oi(new D(0,.92,0),2.1));const l=c.material;/^(Clerk|Runner|Wailer)_(head|body)/.test(l.name)&&Ky(l),a==="cast"&&(c.castShadow=!0,c.receiveShadow=!0),l.name.startsWith("City_")&&(l.metalness=0,l.roughness=1,l.color.setRGB(1.76,2.1,2.1)),l.map&&(l.map.anisotropy=4)})}),new Hy().loadAsync("./dilim/sky.hdr").then(a=>{a.mapping=oc,et.environment=a}),...[...qy,...s].map(async a=>{const o=await fetch((s.includes(a)?"./his/":"./dilim/sfx/")+a+".mp3");n0[a]=await An.decodeAudioData(await o.arrayBuffer())})];await Promise.all(r.map(a=>a.then(()=>i(++n/r.length))))}function eu(i){const e=new Map,t=new Map,n=i.clone();return i0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function i0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)i0(i.children[n],e.children[n],t)}function Yy(i){const e=eu(bs.rifle.scene);e.scale.setScalar(.52);const t=e.getObjectByName("Magazine"),n=t.position.clone(),s=e.getObjectByName("Hand_L"),r=s.parent,a=r.parent,o=a.quaternion.clone(),c=r.quaternion.clone();return i.add(e),(l,h,f,u)=>{if(e.visible=g.gun===2,!e.visible)return;const d=Math.exp(-u*24),b=g.reload?1-g.reload/wt[2].load:0,_=Math.sin(Math.PI*b),m=d*.031;e.position.set(.138-h*.132+Math.sin(g.run)*.004,-.217+h*.084+.003*Math.sin(l*2)+.018*_,-.49+m+_*.074),e.rotation.set(.014+d*.044+_*.17,.058-h*.054+_*.15,-.065+h*.062-.56*_+(f?.011*Math.sin(g.run):0),"YXZ");const p=Bt.smoothstep(b,0,.26)-Bt.smoothstep(b,.7,1),x=Bt.smoothstep(b,.26,.45)-Bt.smoothstep(b,.51,.72);t.position.copy(n),t.position.y-=x*.52,a.quaternion.copy(o),r.quaternion.copy(c),a.rotateX(p*.36),r.rotateY(-p*.5),r.rotateX(x*.55)}}const tu=["Patient","Runner","Wailer","Clerk","Ada","Piet"],Fs=.52,_c=1.04,Ea=D,qh=On,zi=new Ea,s0=["Left","Right"],Kh={Hips:.128,Spine:.118,Spine1:.139,Spine2:.14,Neck:.097,Head:.119,HeadTop_End:.042};for(const i of s0)for(const[e,t]of Object.entries({UpLeg:.097,Leg:.078,Foot:.084,ToeBase:.035,Shoulder:.089,Arm:.088,ForeArm:.063,Hand:.045}))Kh[i+e]=t;function Gd(i,e,t,n){const s=i.clone().sub(e).normalize(),r=s.clone().cross(t.clone().sub(n)).normalize();return new qh().setFromRotationMatrix(new Ye().makeBasis(s,r.clone().cross(s),r))}class $y{constructor(e,t,n){this.actor=e;const{root:s,bones:r}=e,a=s.matrixWorld.clone().invert();this.ground=-s.position.y/s.scale.y;const o=new Ea(n.dx,0,n.dz).normalize().applyQuaternion(s.quaternion.clone().invert()),c=n.gun===1,l=t==="Head",h=t.endsWith("Leg"),f=(c?5.9:n.gun===2?2.45:n.gun===3?2.95:1.9)*(n.force??1),u=n.velocity*(c?.16:.81);s.traverse(b=>{if(!(b instanceof Dc))return;const _=b.name.replace("CityDeadOutfit","");if(!Kh[_])return;const m=a.clone().multiply(b.matrixWorld),p=new Ea().setFromMatrixPosition(m),x=Math.max(.08,p.y-this.ground),y=_===t||t==="Chest"&&_.startsWith("Spine")?1.7:h?.22:l?.28:.28+.45*x,T=o.clone().multiplyScalar(f*y);T.z+=u*Math.min(1,x+.13),T.y=c?.7*x:l?-2.25*x:-.65,(_.endsWith("Leg")||_.endsWith("Foot"))&&(T.z+=h?-.98:l?.78:0),_.endsWith("Leg")&&!_.includes("Up")&&(T.z+=l?2.35:.52),_.endsWith("Hand")&&(T.x+=_.startsWith("Left")?1.3:-1.3,T.y-=1.4);const C={bone:b,pos:p,initial:p.clone(),prev:p.clone().addScaledVector(T,-1/120),orientation:new qh().setFromRotationMatrix(m),r:Kh[_],weight:/Hips|Spine/.test(_)?.48:1};this.joints[_]=C,this.list.push(C);const L=this.joints[b.parent.name.replace("CityDeadOutfit","")];L&&(this.connect(L,C),(!L.tip||_==="Spine"||_==="Neck")&&(L.tip=C))});const d=this.joints;this.connect(d.LeftUpLeg,d.RightUpLeg),this.connect(d.LeftArm,d.RightArm),this.connect(d.Hips,d.Neck,.82,1.04),this.connect(d.Spine2,d.Head,.92,1.09),this.connect(d.Neck,d.HeadTop_End,.83,1.05),this.connect(d.LeftLeg,d.RightLeg,.45,10);for(const b of s0){const _=b==="Left"?"Right":"Left";for(const[m,p]of[[b+"UpLeg","Spine1"],[b+"Shoulder","Neck"],[b+"Arm","Spine1"],[b+"Arm","Neck"],[b+"Arm",_+"Shoulder"],[b+"Arm",_+"UpLeg"]])this.connect(d[m],d[p],.94,1.04);this.connect(d[b+"UpLeg"],d[b+"Foot"],.56,1.1),this.connect(d[b+"Leg"],d[b+"ToeBase"],.81,1.17),this.connect(d[b+"Arm"],d[b+"Hand"],.48,1.45),this.connect(d[b+"Leg"],d[_+"UpLeg"],.74,2),this.connect(d[b+"ForeArm"],d.Spine2,.58,2)}}actor;joints={};list=[];links=[];ticks=0;ground;connect(e,t,n=1,s=1){const r=e.initial.distanceTo(t.initial);this.links.push({a:e,b:t,min:r*n,max:r*s})}step(){const e=this.ticks>95?.76:.994;for(const{pos:t,prev:n}of this.list)zi.subVectors(t,n),n.copy(t),t.addScaledVector(zi,e),t.y-=19/14400;for(let t=0;t<7;t++){for(const{a:n,b:s,min:r,max:a}of this.links){zi.subVectors(n.pos,s.pos);const o=zi.length()||1;o>=r&&o<=a||(zi.multiplyScalar((Bt.clamp(o,r,a)/o-1)/(n.weight+s.weight)),n.pos.addScaledVector(zi,n.weight),s.pos.addScaledVector(zi,-s.weight))}for(const{pos:n,prev:s,r}of this.list)n.y<this.ground+r&&(n.y=this.ground+r,s.x+=(n.x-s.x)*.34,s.z+=(n.z-s.z)*.34,s.y=n.y)}this.ticks++}sample(e){const t=Math.round(Math.min(_c,e)*120);if(t<=this.ticks)return;for(;this.ticks<t;)this.step();const n=this.joints,s=(h,f)=>f?Gd(n.LeftUpLeg[h],n.RightUpLeg[h],n.Spine1[h],n.Hips[h]):Gd(n.LeftArm[h],n.RightArm[h],n.Neck[h],n.Spine1[h]),r=s("pos",!0).multiply(s("initial",!0).invert()),a=s("pos",!1).multiply(s("initial",!1).invert()),o=this.actor.root,c=new Ye,l=new Ea(1,1,1);for(const h of this.list){const{bone:f,tip:u}=h,d=new qh;if(h===n.Hips)d.copy(r);else if(h===n.Spine2||h===n.Spine1)d.copy(a);else if(u)d.setFromUnitVectors(u.initial.clone().sub(h.initial).normalize(),u.pos.clone().sub(h.pos).normalize());else continue;d.multiply(h.orientation),c.compose(h.pos,d,l).premultiply(o.matrixWorld).premultiply(f.parent.matrixWorld.clone().invert()),c.decompose(f.position,f.quaternion,f.scale),f.updateWorldMatrix(!1,!1)}o.updateMatrixWorld(!0),t===Math.round(_c*120)&&(o.position.y+=.004-this.actor.lowestVertex(),o.updateMatrixWorld(!0))}}class Jy{constructor(e,t){this.kind=e,this.root=eu(t.scene),this.mixer=new Hp(this.root),tu.forEach((n,s)=>{s!==e&&this.root.getObjectByName(n).removeFromParent()}),this.root.traverse(n=>{n instanceof Dc&&(this.bones[n.name.replace("CityDeadOutfit","")]=n,this.clean.push({b:n,q:n.quaternion.clone(),p:n.position.clone(),s:n.scale.clone()}))});for(const n of t.animations)this.actions[n.name]=this.mixer.clipAction(n);this.root.scale.set([1,.86,.92,1.13,.91,1][e],[1.025,.94,.96,1.06,.93,.99][e],1)}kind;root;bones={};mixer;actions={};current="";fall;clean=[];lowestVertex(){let e=1/0;return this.root.traverse(t=>{if(t instanceof Ic)for(let n=0;n<t.geometry.attributes.position.count;n++)e=Math.min(e,t.getVertexPosition(n,zi).applyMatrix4(t.matrixWorld).y)}),e}point(e){return new Ea().setFromMatrixPosition(this.bones[e].matrixWorld)}pose(e,t,n,s,r,a,o="",c){const{root:l,bones:h,mixer:f,actions:u,kind:d}=this;if(l.visible=!0,s==="die"){this.fall||(this.current||this.pose(e,t,n,"idle",0,0),this.fall=new $y(this,o,c??{gun:0,dx:0,dz:-1,velocity:0})),this.fall.sample(r);return}for(const{b:v,q:y,p:T,s:C}of this.clean)v.quaternion.copy(y),v.position.copy(T),v.scale.copy(C);this.fall&&(this.fall=void 0,f.stopAllAction(),this.current="");let b=s,_=r;s==="emerge"&&(b="walk"),s==="attack"&&(_=r<=Fs?.15+.95*r/Fs:1.1+(r-Fs)*2.8),s==="run"&&(_=r*1.52%.833),s==="walk"&&(_=r*[1.45,1,1.22,1.28][d]),s==="civil"&&(_=r*(d===4?.76:.68)),s==="hit"&&(_=r*2.35);const m=u[b];if(this.current!==b){const v=u[this.current];v&&v.fadeOut(.105),m.reset().play(),v&&m.fadeIn(.105),this.current=b}m.time=_%m.getClip().duration,m.paused=!0,f.update(a);for(const{b:v,q:y,p:T,s:C}of this.clean)y.copy(v.quaternion),T.copy(v.position),C.copy(v.scale);if(l.position.set(e,0,t),l.rotation.set(0,n,0,"YXZ"),s==="walk"&&(d===3&&(h.Spine2.rotateX(.21),h.LeftArm.rotateZ(-.64),h.Head.rotateZ(.26)),d===2&&(h.Spine2.rotateX(-.18),h.Head.rotateZ(-.24),h.RightArm.rotateZ(.75))),s==="hit"){const v=Math.sin(Math.min(1,(r+.045)/.35)*Math.PI);o==="Head"&&h.Head.rotateX(-v*.78),o.endsWith("Arm")&&(h[o].rotateX(-v*1.1),h.Spine2.rotateY((o==="LeftArm"?1:-1)*v*.57)),o.endsWith("Leg")&&(h[o].rotateX(v*.78),h.Spine.rotateX(v*.36))}l.updateMatrixWorld(!0);const p=["LeftFoot","RightFoot","LeftToeBase","RightToeBase"];let x=1/0;for(const v of p)x=Math.min(x,zi.setFromMatrixPosition(h[v].matrixWorld).y-(v.includes("Toe")?.021:.099));l.position.y=-x,l.updateMatrixWorld(!0)}}const Zy=D,Vd=new Zy,Qy=[["Head","Head","Head",.16],["Chest","Neck","Spine1",.224],["Chest","Spine1","Hips",.19],...["Left","Right"].flatMap(i=>[[i+"Arm",i+"Arm",i+"ForeArm",.1],[i+"Arm",i+"ForeArm",i+"Hand",.093],[i+"Leg",i+"UpLeg",i+"Leg",.125],[i+"Leg",i+"Leg",i+"Foot",.092]])],eM=new pn(1.42,1.42),tM=new jt({map:Va,color:65800,transparent:!0,opacity:.93,depthWrite:!1}),Wd=()=>{const i=new rt(eM,tM);return i.rotation.x=-Math.PI/2,et.add(i),i};class nu extends Jy{shadows=[Wd(),Wd()];constructor(e){super(e,bs.cast),et.add(this.root)}hide(){this.root.visible=!1;for(const e of this.shadows)e.visible=!1}pose(e,t,n,s,r,a,o="",c){super.pose(e,t,n,s,r,a,o,c);const l=["LeftFoot","RightFoot"];this.shadows.forEach((h,f)=>{const u=this.point(s==="die"?f?"Head":"Hips":l[f]);h.position.set(u.x,.039,u.z),h.visible=!0,h.scale.setScalar(s==="die"?1.65:Math.max(.44,1-u.y))})}intersect(e,t=0,n=!1){let s=1/0,r="";for(const[a,o,c,l]of Qy){const h=this.point(o),f=this.point(c);a==="Head"&&(h.y+=.105,f.y+=.035);const u=n&&a==="Head"?.136+Math.min(.012,t):l+t;if(e.distanceSqToSegment(h,f,Vd)<u**2){const d=e.origin.distanceTo(Vd);d<s&&(s=d,r=a)}}return{distance:s,part:r}}}function Ko(i){const e=bs[i==="bar"?"pistol":i],t=eu(e.scene),n=new Hp(t),s=e.animations.map(r=>n.clipAction(r));if(i==="bar"){t.traverse(a=>{a instanceof rt&&(a.visible=a.name==="Object_9")});const r=bs.bar.scene.clone();r.position.set(-.056,.133,.361),r.rotation.set(-.32,Math.PI,.17),t.add(r)}return{root:t,mixer:n,actions:s}}function iu(){const i=new Af,e=new Qt(59,1,.012,4);i.environment=et.environment,i.environmentIntensity=.58;const t=bs.rifle?Yy(i):null,n=[Ko("pistol"),Ko("pump"),Ko("bar")];for(const{root:f}of n)i.add(f);const s=new Ga(12442879,2.1),r=new Nc(16749631,.28,2);s.position.set(-2,3,-3),r.position.set(-.38,.22,-.48);const a=Jn(256,256);a.translate(128,128);const o=a.createRadialGradient(0,0,0,0,0,121);o.addColorStop(0,"#fffae4"),o.addColorStop(.24,"#ffb129ed"),o.addColorStop(1,"#ff530000"),a.fillStyle=o;for(let f=0;f<10;f++)a.rotate(.628+.15*Math.sin(f*17)),a.filter="blur(6px)",a.beginPath(),a.moveTo(-18,0),a.lineTo(0,f%3?106:57),a.lineTo(12,0),a.fill();const c=new Lp(new Rf({map:new ci(a.canvas),blending:ac,depthWrite:!1,depthTest:!1}));c.renderOrder=10,i.add(s,r,c);let l,h=0;return function(f,u,d,b,_){const m=g.gun,p=m===3;if(h+=(+g.aim-h)*Math.min(1,_*14),t?.(f,h,d,u),m===2){for(const x of n)x.root.visible=!1;l?.stop(),l=void 0}else{const{root:x,mixer:v,actions:y}=n[p?2:m];for(const E of n)E.root.visible=E.root===x;const T=g.reload?m?3:4:!p&&u<(m?.975:.224)?2:d?1:0,C=y[T];C!==l&&(l?.stop(),C.reset().play(),l=C),C.paused=!0,C.time=g.reload?(1-g.reload/wt[m].load)*C.getClip().duration:T===2?u:f%C.getClip().duration,v.update(_);const L=p?Math.sin(Math.PI*Math.min(1,u/.48)):0;x.rotation.set(-g.kick*.74+L*.58,Math.PI+L*.6,-.035-L*.56,"YXZ"),x.position.set((m===1?.035:.038)-h*.085+.004*Math.sin(g.run),(m===1?-.303:-.244)+h*.06+.004*Math.sin(f*2)-L*.045,-.02+g.kick*.31+h*.028);const A=p?0:Bt.smoothstep(g.reload,0,.37)*Bt.smoothstep(wt[m].load-g.reload,0,.27);x.position.y+=A*(m?.052:.127),x.position.z-=A*.014}e.aspect=xe.aspect,e.updateProjectionMatrix(),c.position.set((m===2?.081:m?.073:.059)-h*.08,(m===2?-.14:m?-.1:-.105)+h*.06,m===2?-.91:m?-1.14:-.55),c.visible=b>0,c.material.rotation=f*38,c.material.opacity=b*1.18,c.scale.setScalar(m?.38:.192),r.intensity=.15+b*3,Be.autoClear=!1,Be.clearDepth(),Be.render(i,e),Be.autoClear=!0}}const ks=D,en=Math.random,r0=new pn,nM=new Yi(.009,.009,.038,9),iM=new Nf(.088),Ta=[],Mr=[],wa=Jn(256,256);wa.fillStyle="#650605";for(let i=0;i<460;i++){const e=en()*6.28,t=en()**2*116;wa.beginPath(),wa.arc(128+Math.cos(e)*t,128+Math.sin(e)*t,(1+en()**4*18)*(1-t/128),0,7),wa.fill()}const Yh=new ci(wa.canvas);Yh.colorSpace=kt;const a0={red:new jt({map:Yh,transparent:!0,opacity:.87,depthWrite:!1,side:Pn}),hole:new jt({color:1051403,map:Va,transparent:!0,depthWrite:!1,side:Pn}),shell:new jt({color:16760138}),drop:new jt({color:9899014}),spray:new jt({map:Yh,transparent:!0,opacity:.76,depthWrite:!1}),smoke:new jt({map:Va,transparent:!0,depthWrite:!1,color:12305862,opacity:.21}),glass:new jt({color:10672106}),trace:new jt({color:16760154,transparent:!0,opacity:.63,depthWrite:!1})};function jd(i,e,t=!1){const n=new rt(r0,a0[e?"red":"hole"]);n.position.copy(i),t||(n.position.y=.044,n.rotation.x=-Math.PI/2),n.rotateZ(en()*6),n.scale.setScalar(e?.6+en()*.65:.24),Ta.push(n),et.add(n),Ta.length>76&&Ta.shift().removeFromParent()}function Sr(i,e,t,n){const s=new rt(t==="shell"?nM:t==="glass"||t==="drop"?iM:r0,a0[t]);return s.position.copy(i),et.add(s),Mr.push({obj:s,v:e,age:0,life:n,type:t}),s}function xc(i){const e=new ks(i?.075:.068,-.102,i?-1.07:-.51).applyQuaternion(xe.quaternion).add(xe.position),t=xe.getWorldDirection(new ks);for(let s=0;s<6;s++)Sr(e,t.clone().multiplyScalar(en()*2).add(new ks(en()*.18,.29,0)),"smoke",.55+en()*.37);Sr(e.clone().addScaledVector(t,-.26),new ks(1.7,1.3,-.25).applyQuaternion(xe.quaternion),"shell",2.45);const n=Sr(e.clone().addScaledVector(t,2.4),t.clone().multiplyScalar(44),"trace",.065);n.quaternion.copy(xe.quaternion),n.rotateX(Math.PI/2),n.scale.set(.008,4.6,1)}function Fr(i,e,t,n=!1){if(t){jd(i,!0);const a=Sr(i.clone().addScaledVector(e,-.21),e.clone().multiplyScalar(-.65),"spray",n?.143:.084);a.quaternion.copy(xe.quaternion),a.scale.setScalar(n?.64:.32);for(let o=0;o<(n?36:15);o++){const c=new ks(en()*3-1.5,en()*3,en()*3-1.5).addScaledVector(e,en()*6-2);Sr(i,c,"drop",.66).scale.set(n?.24:.14,n?.59:.33,n?.24:.14)}}let s=1/0,r=!1;e.y<0&&(s=-i.y/e.y);for(const a of[171.44,182.56]){const o=(a-i.z)/e.z;o>0&&o<s&&(!t||o<7)&&(s=o,r=!0)}if(s<55&&(!t||r)){const a=i.clone().addScaledVector(e,s);jd(a,t,r),t||Ge("impact_stone_1",a.x,a.z,.73)}}function vc(i,e){for(let t=0;t<42;t++)Sr(new ks(i+en()*5-2.5,en()*2.36,e),new ks(en()*3-1.5,en()*3,en()*4),"glass",1.22).scale.set(.15,en()*2,.78)}function yc(){for(const{obj:i}of Mr)i.removeFromParent();for(const i of Ta)i.removeFromParent();Mr.length=Ta.length=0}function su(i){for(let e=Mr.length-1;e>=0;e--){const t=Mr[e],{obj:n,v:s,type:r,life:a}=t;if(t.age+=i,t.age>=a){n.removeFromParent(),Mr.splice(e,1);continue}r==="spray"?n.scale.multiplyScalar(1+i*4):r==="smoke"?(n.quaternion.copy(xe.quaternion),n.scale.setScalar(.05+.4*Math.sin(t.age/a*Math.PI))):r!=="trace"&&(s.y-=i*9.8,n.rotation.z+=i*14,n.position.y<.044&&(r==="shell"&&s.y<-2&&Ge("shell_drop_1",n.position.x,n.position.z,.68),n.rotation.z=1.57,n.position.y=.044,s.y=Math.abs(s.y)*.27,s.x*=.45,s.z*=.45)),n.position.addScaledVector(s,i)}}const un=zn(2918),sM=Math.PI,ki=15654590,rM=["CAFÉ DE KRAAI","KAAS • HET WIEL","BLOEMEN VAN LOT","FIETSEN DE BEER","APOTHEEK MAAN","COFFEESHOP LUCHT"],aM=["#753e34","#573335","#8b4937","#482f32","#51302d","#834136","#392d30","#62372d","#a15b43","#362f30"],ln=Jn(4096,4096),o0=new ci(ln.canvas);o0.anisotropy=4;const oM=qf(o0);function bt(i,e,t,n,s){ln.fillStyle=i,ln.fillRect(e,t,n,s)}function fr(i,e,t,n,s){bt("#221d21",i-11,e-6,t+22,n+20),bt("#cdbda6",i-6,e-5,t+12,n+10),bt("#444142",i-2,e-2,t+4,n+4);const r=ln.createLinearGradient(i,e,i+t*.4,e+n);if(r.addColorStop(0,s?"#ffcd79":"#324358"),r.addColorStop(.58,s?"#ff983c":"#15202b"),r.addColorStop(1,s?"#863617":"#0a1119"),ln.fillStyle=r,ln.fillRect(i,e,t,n),s){bt("#682d17aa",i,e,t*.18,n),bt("#682d1799",i+t*.82,e,t*.18,n);for(let a=0;a<6;a++)bt("#321b18ad",i+t*un(),e+n*.78,6,n*.22)}else bt("#a3bed21f",i,e,t,n*.36);for(let a=1;a<5;a++)bt("#c8beaa",i,e+n*a/5,t,a===2?5:2);for(let a=1;a<3;a++)bt("#c8beaa",i+a*t/3,e,2,n);bt("#e0d5c2",i-11,e+n+5,t+22,6)}const cM=Array.from({length:32},(i,e)=>{const t=2+(e%3?1:0),n=3+e%3,s=e<12,r=e%8*512,a=(e>>3)*1024,o=aM[e*3%10];ln.save(),ln.translate(r,a),ln.beginPath(),ln.rect(0,0,512,1024),ln.clip(),bt(o,0,0,512,1024);for(let f=0;f<1024;f+=6)for(let u=f%12?-10:0;u<512;u+=20)bt("#ebc6a324",u,f,20,1),bt("#f3d9b21a",u,f,1,6),bt("rgba(10,6,6,"+un()*.24+")",u+1,f+1,19,5);bt("#19151b99",0,0,11,1024),bt("#1b161a66",498,0,14,1024),bt("#262529",0,945,512,79);const c=746/(n-1);for(let f=0;f<n-1;f++){for(let u=0;u<t;u++){const d=t===2?126:96,b=c*(.54+.05*f),_=(u+.5)*512/t-d/2,m=(f+1)*c-b-32;fr(_,m,d,b,un()<.26),e%2&&bt("#c4ac92",_-12,m-13,d+24,8)}e%4===0&&bt("#ceb8a9",0,c*(f+1)-9,512,4)}if(s)bt(["#163529","#542429","#25343a"][e%3],6,736,500,284),fr(37,818,286,155,!0),fr(369,818,105,155,un()<.5),bt("#c88c48",12,739,488,5),bt("#c88c48",12,797,488,4),ln.font="bold 34px Georgia",ln.textAlign="center",ln.fillStyle="#ffdd98",ln.fillText(rM[e%6],256,783,454);else{fr(55,767,99,150,un()<.34),fr(210,767,99,150,un()<.34),bt("#121f20",46,962,118,46),bt("#121f20",200,962,118,46),bt("#c6bda8",350,750,133,236),bt("#102623",359,757,115,225),fr(370,766,94,34,un()<.4);for(let f=0;f<2;f++)for(let u=0;u<2;u++)bt("#305342",371+u*47,820+f*76,41,72),bt("#102621",375+u*47,824+f*76,34,64);bt("#c59a53",391,910,52,7)}ln.restore();const l=new pn,h=l.attributes.uv;for(let f=0;f<4;f++)h.setXY(f,(r+3+h.getX(f)*506)/4096,1-(a+3+(1-h.getY(f))*1018)/4096);return{geo:l,shop:s,brick:parseInt(o.slice(1),16),floors:n,cols:t}}),ru=new Yi(.7,.7,1,4,1,!1,Math.PI/4);ru.rotateX(Math.PI/2);ru.rotateZ(Math.PI/4);function lM(i,e,t,n,s,r,a){const{geo:o,brick:c,floors:l,shop:h}=cM[s],f=3.35*l+.25+un()*1.45;U.at(i,-.035,e,t,un()*.022,un()*.021-.0105),U.box(c,0,f/2,-a/2,n,f,a),U.add(o,16777215,0,f/2,.016,n,f,1,0,0,0,oM),U.box(2498602,0,f-.2,.09,n+.03,.3,.2),U.box(ki,0,f,.08,n+.07,.175,.32),U.box(ki,0,.19,.04,n,.32,.13),U.box(4735301,-n*.49,f/2,.1,.092,f,.09);const u=r===3?.2:2.9+un()*.9;U.add(ru,4600632,0,f,-a*.5,n*.99,u*1.95,a*.96);const d=r===0?5:r===3?1:10;let b=n;for(let _=0;_<d;_++){const m=_/d,p=r===0?1-m*.87:r===1?.36+.64*Math.pow(1-Math.min(1,m*1.85),2):r===2?.33+.67*(1-Math.sin(m*1.57)):r===3?1:1-.81*m,x=n*p,v=f+(_+.5)*u/d;if(U.box(c,0,v,-.28,x,u/d+.01,.72),r===0||_===d-1)U.box(ki,0,v+u/d/2,.013,x+.13,.14,.4);else for(const y of[-1,1])U.rod(ki,y*b/2,v-u/d/2,.105,y*x/2,v+u/d/2,.105,.115);b=x}if(r!==3&&(U.box(ki,0,f+1,.15,1.08,1.5,.1),U.box(1516075,0,f+1,.22,.89,1.34,.1),U.box(ki,0,f+1,.28,.05,1.34,.03),U.box(ki,0,f+1,.28,.96,.06,.03),(r===1||r===2)&&U.box(ki,0,f+u+.18,0,b+.48,.19,.46)),U.box(3220778,0,f+u-.49,.75,.19,.24,1.88),U.box(ki,0,f+u-.49,1.7,.21,.23,.09),U.rod(1513241,0,f+u-.5,1.48,0,f+u-.94,1.48,.055),U.add(hM,1513241,0,f+u-.98,1.48,.22,.22,.2),U.box(c,n*.32,f+1.23,-4,.59,2.95,.74),h)U.box(s%2?8729900:3298373,0,f*.217,.55,n-.2,.105,1.25,.25),U.box(2563875,0,f*.217-.23,1.13,n-.19,.2,.08),zc(i+Math.sin(t),e+Math.cos(t),4.8,"#bc6220"),Ht(i+Math.sin(t),1.33,e+Math.cos(t),4.8,16745514,.17);else{for(let _=0;_<3;_++)U.box(9077120,n*.31,.095*(_+1),.6-_*.155,1.48,.19*(_+1),1.2-.31*_);for(const _ of[-.65,.65])U.rod(1251356,n*.31+_,.9,1.1,n*.31+_,1.42,.09,.062),U.box(1119514,n*.31+_,.48,1.1,.06,.96,.06)}}const hM=new Ka(.45,.065,4,8,Math.PI*1.6);let Ol=-1,Xd=-1;function ut(i,e,t,n,s=12){const r=Math.round(n/6.1),a=sM*.5*t;let o=0;for(let c=0;c<r;c++){let l,h;do l=un()<.26?Math.floor(un()*12):12+Math.floor(un()*20);while(l===Ol||l%10===Ol%10);do h=Math.floor(un()*5);while(h===Xd);const f=(n-o)/(r-c)+(c<r-1?(un()-.5)*1.44:0),u=o+f/2;lM(i+Math.cos(a)*u,e-Math.sin(a)*u,a,f+.04,l,h,s),o+=f,Ol=l,Xd=h}}const Rt=16772819,as=2701377,ur=1975593,Mc=9459014,dn=Math.PI,Aa=new Yi(.5,.5,1,8,1,!1,dn/8),fM=new Yi(.17,.5,1,8,1,!1,dn/8);function c0(i,e,t,n,s){U.at(i,e,t,n),U.add(lt,1383719,0,0,0,s,.16,s,dn/2),U.add(mc,16759891,0,0,.1,s,s,s);for(let r=0;r<12;r++)U.box(16760661,Math.sin(r*dn/6)*s*.415,Math.cos(r*dn/6)*s*.415,.12,.064,.23,.09,0,0,-r*dn/6);U.rod(Rt,0,0,.14,s*.31,s*.18,.14,.105),U.rod(Rt,0,0,.14,-s*.13,s*.19,.14,.09)}function Ns(i,e,t,n,s){U.box(Rt,i,e,t,n,s,.12),U.add(lt,Rt,i,e+s/2,t,n,.12,n,dn/2),U.box(2503230,i,e,t+.055,n*.85,s,.13),U.add(lt,2503230,i,e+s/2,t+.055,n*.85,.13,n*.85,dn/2);for(let r=-1;r<2;r++)U.box(Rt,i+r*n*.21,e,t+.13,.066,s,.08)}function uM(){U.at(64,0,54.5),U.box(Mc,0,7,0,20,14,29);for(let t=-1;t<=1;t++){U.box(as,t*6.66,14,0,4.7,4.7,29,0,0,dn/4),U.box(Mc,t*6.66,14,14.48,4.65,4.65,.45,0,0,dn/4),Ns(t*6.66,7,14.67,3.8,9);for(const n of[-3,3])U.box(Rt,t*6.66+n,7,14.6,.41,14.4,.51)}for(const t of[-1,1])for(let n=0;n<5;n++)U.at(64+10*t,0,43+n*5.6,dn/2*t),Ns(0,7,.05,3.4,8);const i=65,e=63;U.at(i,0,e),U.box(9787467,0,15,0,8.6,30,8.6);for(const t of[-4,4])for(const n of[-4,4])U.box(Rt,t,15,n,.71,30,.71);for(const t of[5,14,18,24,29,30])U.box(Rt,0,t,0,9.25,.42,9.25);for(let t=0;t<4;t++){U.at(i,0,e,t*dn/2);for(const n of[-1.6,1.6])Ns(n,21,4.37,1.66,4.4);Ns(0,3,4.38,4,5)}U.at(i,0,e);for(const t of[30.5,31,37.4,38,44,44.5,49,53])U.add(Aa,Rt,0,t,0,t<40?10:7.7,.45,t<40?10:7.7);U.add(Aa,4277843,0,34,0,8.9,6.6,8.9);for(let t=0;t<8;t++){const n=t*dn/4,s=Math.sin(n),r=Math.cos(n);c0(i+4.18*s,34.2,e+4.18*r,n,3.18),U.at(i,0,e,n+dn/8),U.add(lt,Rt,0,34.2,4.53,.47,6.8,.47),U.add(lt,Rt,0,41,3.29,.49,6,.49),U.add(lt,Rt,0,47,2.77,.36,5,.36),U.add(Nr,as,0,40,4.5,.7,4,.7),U.add(mn,16758090,0,42,4.5,.36,.36,.36)}U.at(i,0,e),U.add(Aa,4468512,0,41,0,4.1,5,4.1),U.add(fM,as,0,51,0,7.8,4.2,7.8),U.add(mn,as,0,54.6,0,5.2,4.6,5.2),U.add(Nr,as,0,58,0,3,6,3),U.add(lt,Rt,0,62,0,.15,4,.15),U.add(mn,14851388,0,61.5,0,.86,.86,.86),U.box(Rt,0,63,0,1.52,.13,.13),Ht(i,41,e+1,9,16755784,.6);for(const t of[-3,3])Ht(i+t,19,e+4.6,8,16754506,.27)}function dM(){U.at(0,0,-14.5),U.box(8734007,0,5.5,0,15,11,12),U.box(as,0,11,0,15,8.45,8.45,0,0,dn/4);for(let i=-2;i<3;i++)Ns(i*2.7,7,6.1,1.4,2.1);Ns(0,1.6,6.12,3,3);for(const i of[-1,1])for(const e of[-1,1]){U.at(i*7,0,-14.5+5.5*e);const t=e<0?14:11.8;U.add(lt,Mc,0,t/2,0,4.35,t,4.35),U.add(Nr,as,0,t+4.5,0,5.35,9.2,5.35),U.add(lt,Rt,0,t+9.3,0,.1,2.2,.1),U.add(mn,15310402,0,t+9.47,0,.4,.4,.4);for(const n of[1,5,t-.25,t])U.add(lt,Rt,0,n,0,4.5,.18,4.5);for(let n=0;n<8;n++){U.at(i*7,0,-14.5+5.5*e,n*dn/4);for(const s of[3.3,8.5])Ns(0,s,2.18,.74,1.56)}}U.at(0,0,-14),U.add(Aa,Mc,0,14,0,6.6,9,6.6),U.add(Aa,Rt,0,18,0,7,.4,7),U.add(Nr,as,0,22.9,0,7.35,9.45,7.35),U.add(lt,Rt,0,28,0,.14,3,.14),c0(0,16,-10.9,0,2.42)}const l0=[];function pM(){for(const i of[-1,1]){const e=65+i*6;U.at(e,0,177);for(const s of[-1,1])U.box(Rt,0,3.55,3*s,.49,7.45,.49),U.box(ur,0,.45,3*s,.65,1.24,.65),U.box(Rt,0,7.2,3*s,.66,.28,.66),U.rod(Rt,0,4.28,s*3,0,6.4,s*1,.26),U.rod(Rt,0,6,s*3,i*3,0,s*3,.27);U.box(Rt,0,6.48,0,.52,.52,6.66);const t=new qn(!1);t.box(4798773,-i*1.5,-.05,0,9,.29,6);for(const s of[-1,1]){t.box(Rt,i*.82,7,s*3,13,.4,.4,0,0,-i*.095),t.rod(ur,-i*5.65,7.5,s*3,-i*5.65,0,s*3,.095);for(let r=-5;r<4;r++)t.box(ur,r*i,.65,s*2.92,.075,1.26,.075);for(const r of[.46,1.2])t.box(ur,-1.5*i,r,s*2.92,9,.075,.075)}t.box(Rt,i*6.75,6.46,0,1.28,.6,6.36),t.rod(ur,-i*5.5,7.5,3,i*6.5,6.4,-3,.067),t.rod(ur,-i*5.5,7.5,-3,i*6.5,6.4,3,.067);const n=t.flush();n.position.set(e,0,177),l0.push(n)}U.at()}const hn=zn(365),Ei=Math.PI,Rn=1318179,Sc=15390897,h0=[];function qd(i,e){zc(i,e,6,"#efab52"),U.at(i,0,e),U.add(lt,Rn,0,1.9,0,.117,3.8,.117),U.add(lt,Rn,0,.47,0,.24,.94,.24);for(const n of[.12,.92,3.4,3.6,4.35])U.add(lt,Rn,0,n,0,n>3?.48:.35,.09,n>3?.48:.35);U.add(lt,16764787,0,3.97,0,.4,.7,.4),U.add(Nr,Rn,0,4.55,0,.69,.45,.69),U.add(mn,Rn,0,4.84,0,.14,.24,.14);for(const n of[-1,1])for(const s of[-1,1])U.rod(Rn,n*.121,3.6,s*.121,n*.219,4.35,s*.219,.038);h0.push(Ht(i,3.99,e,5.3,16755786,.76));const t=Ht(i,.025,e,6,16750907,.29);t.material.rotation=0,t.scale.setY(.48)}function Ec(i,e,t,n=!1,s=!1){U.at(i,n?.27:0,e,t,n?1.32:.13);const r=[1053205,2506310,7944233,4080963][Math.floor(hn()*4)];for(const a of[-1,1]){U.add(mc,Rn,.58*a,.36,0,.69,.69,.7),U.add(mc,11512738,.58*a,.36,0,.614,.614,.2),U.rod(Rn,.58*a,.36,0,a*.32,.88,0,.05);for(let o=0;o<4;o++)U.box(7700608,a*.58,.36,.01,.64,.009,.009,0,0,o*Ei/4)}U.rod(r,-.58,.36,0,0,.32,0),U.rod(r,-.25,.84,0,0,.32,0),U.rod(r,0,.32,0,.37,.79,0),U.rod(r,-.25,.8,0,.37,.79,0),U.box(Rn,-.29,.94,0,.29,.085,.15),U.box(Rn,.32,.94,0,.042,.41,.042),U.box(Rn,.32,1.13,0,.064,.064,.5),s&&U.box(10121025,.76,.74,0,.94,.48,.66)}function Kd(i,e,t,n=!1){U.at(i,n?-1.35:0,e,t%2?Ei:0,n?.65:0,n?-.27:0);const s=t%5?[8599096,5658976,2633270,11380120][t%4]:15197915;U.box(s,0,.58,0,1.88,.75,4.22),U.box(1911607,0,1.17,.18,1.62,.63,2.4),U.box(s,0,1.5,.18,1.65,.112,2.45);for(const r of[-1,1]){U.box(s,r*.819,1.17,.19,.09,.63,.1),U.box(1381403,0,.35,r*2.15,1.94,.18,.11),t%5||U.box(2309512,r*.95,.68,0,.025,.21,4.18,-.045);for(const a of[-1,1])U.add(lt,1052695,.91*r,.34,a*1.34,.69,.24,.69,0,0,Ei/2),U.add(lt,6777195,1.04*r,.34,a*1.34,.41,.035,.41,0,0,Ei/2),U.box(s,r*.789,1.19,.18+a*1.15,.095,.69,.1),U.box(a>0?12722966:Sc,r*.64,.77,a*2.12,.47,.21,.059)}U.box(15773490,0,.63,2.13,.53,.14,.04),t%5||(U.box(618225,0,1.64,.15,1.32,.2,.29),f0.push(Ht(i,1.76,e,9,31743,.9)))}const _a=Jn(256,256),zl=zn(113);for(let i=0;i<2e3;i++){const e=zl()*Ei*2,t=Math.sqrt(zl())*120;_a.fillStyle=["#856f30","#304323","#536337","#142e20","#3b552e"][i%5],_a.beginPath(),_a.ellipse(128+Math.cos(e)*t,128+Math.sin(e)*t,3+zl()*6,3,e,0,Ei*2),_a.fill()}const Wa=qf(new ci(_a.canvas));Wa.side=Pn;Wa.fragmentShader=Wa.fragmentShader.replace("c*=t.rgb;","if(t.a<.32)discard;c*=t.rgb;");const Yd=new pn;function mM(i,e){U.at(i,0,e),U.add(lt,4733490,0,2.4,0,.47,4.8,.47);for(let t=0;t<8;t++){const n=hn()*Ei*2,s=2*Math.sin(n),r=2*Math.cos(n),a=5+hn()*4;U.rod(4798768,0,2.5+hn()*2,0,s,a,r,.156),U.add(Yd,16777215,s,a,r,4,4+hn()*2,1,hn()*.51,n,0,Wa);for(let o=0;o<4;o++)U.add(Yd,16777215,s+hn()*3-1.5,a+hn()*4-2,r+hn()*3-1.5,2.4,2.3,1,o*.42,n+o*.95,0,Wa)}}function gM(i,e,t,n){const s=n-e;U.at((i+t)/2,0,(e+n)/2),U.box(1579806,0,-.96,0,4.9,1.47,s),U.box(6965298,0,-.24,0,4.94,.33,s),U.box(3688515,0,.64,0,3.32,1.67,s-4),U.box(2236712,0,1.53,0,3.6,.18,s-3.68),U.add(lt,Rn,1,1.96,0,.28,1,.28);for(const r of[-1,1]){for(let a=0;a<s-5;a+=2)U.box(Sc,1.67*r,.76,a-s/2+3.4,.09,.96,1.65),U.box(a%3?3156524:16752448,1.73*r,.76,a-s/2+3.4,.09,.82,1.49);U.box(Sc,0,.78,(s/2-2)*r,2.8,.92,.1),U.box(11363620,0,.78,(s/2-1.93)*r,2.6,.83,.08),U.add(mc,13977380,1,.54,(s/2-1.85)*r,.68,.68,2)}}function bM(){const i=Jn(128,192),e=i.createLinearGradient(0,0,0,192);return e.addColorStop(0,"#ff440000"),e.addColorStop(.24,"#ff6100a0"),e.addColorStop(.75,"#ffb22a"),e.addColorStop(1,"#fff47944"),i.fillStyle=e,i.filter="blur(3px)",i.beginPath(),i.moveTo(50,191),i.bezierCurveTo(9,148,89,116,48,59),i.quadraticCurveTo(73,77,69,92),i.bezierCurveTo(94,59,46,54,94,0),i.bezierCurveTo(72,59,143,128,76,191),i.fill(),new ci(i.canvas)}const _M=bM(),f0=[],xM=[],u0=[],Tc=[[71,164],[-26,125],[18,-8],[96,176],[109,87],[-32,44],[31,78]];function vM(){const i=[...new Set([...jo,...ga].flatMap(t=>[t[0],t[2]]))].sort((t,n)=>t-n),e=[...new Set([...jo,...ga].flatMap(t=>[t[1],t[3]]))].sort((t,n)=>t-n);for(let t=1;t<i.length;t++)for(let n=1;n<e.length;n++){const s=(i[t]+i[t-1])/2,r=(e[n]+e[n-1])/2;jo.some(a=>si(s,r,a))&&!ga.some(a=>si(s,r,a))&&Il(i[t-1],e[n-1],i[t],e[n])}for(const[t,n,s,r]of ga){Il(t,n,s,r,-1.16,!0);const a=s-t<r-n;for(const o of[0,1]){U.at(a&&o?s:t,0,a?n:o?r:n,a?0:Ei/2);const c=a?r-n:s-t;U.box(7354673,0,-.78,c/2,.27,1.54,c),U.box(10984841,0,-.043,c/2,.42,.14,c);for(let l=.75;l<c;l+=2.6){const h=a?o?s:t:t+l,f=a?n+l:o?r:n;if(!Oh.some(u=>si(h,f,u,1))){U.add(lt,8862251,0,.43,l,.16,.86,.16),U.add(mn,7351588,0,.85,l,.166,.14,.166);for(let u=0;u<3;u++)for(const d of[-1,1])U.box(Sc,0,.5+u*.113,l,.016,.111,.17,0,0,d*.72)}}}}Oh.forEach(([t,n,s,r],a)=>{if(a===2)return;Il(t,n,s,r),U.at((t+s)/2,0,(n+r)/2,a===3||a===5?Ei/2:0);const o=a===3||a===5?r-n:s-t,c=a===3||a===5?s-t:r-n;for(const l of[-1,1]){U.box(8668974,0,-.24,l*c/2,o,.51,.28);for(let h=0;h<o;h++)U.box(Rn,h-o/2,.53,l*c/2,.08,1.1,.08);for(let h=0;h<3;h++)U.box(Rn,0,.45+.32*h,l*c/2,o,.08,.08);for(const h of[-1,1])U.rod(8537908,h*o/2,-1.45,l*c/2,h*o/4,-.33,l*c/2,1.08)}}),ba.push([69,155,74,171]),ba.forEach(t=>gM(...t));for(const[t,n,s,r]of ba)fs.push([t+.84,n+2,s-.84,r-2]);ba.push([59,206,71,215]),U.at(65,0,210.5),U.box(5650222,0,-.58,0,12,1.14,9);for(let t=0;t<20;t++)U.box(7950657,0,-.03,t*.45-4.25,12,.06,.424);pM(),uM(),dM(),ut(48,215,1,32),ut(48,171,1,67),ut(82,104,3,67,11),ut(82,183,3,32),ut(82,215,2,34),ut(0,104,3,67),ut(0,26,3,55),ut(0,183,3,32),ut(-39,215,1,251),ut(-39,-36,0,77),ut(38,-36,3,39),ut(0,215,2,39),ut(0,171,0,48),ut(48,183,2,48),ut(82,171,0,23,10),ut(126,183,2,44),ut(126,171,3,12),ut(0,81,0,36),ut(48,104,2,48),ut(105,104,2,23),ut(38,3,0,80),ut(105,20,2,67),ut(119,20,3,151),ut(105,171,1,67,11),ut(105,81,1,55,10),ut(52,75,1,49),ut(82,26,3,49),ut(36,75,0,16),ut(82,75,0,23),ut(52,26,0,30,6),ut(38,26,2,38),Oc.forEach(([t,n])=>mM(t,n)),pc.forEach(([t,n],s)=>Kd(t,n,s)),Kd(-14,90,3,!0);for(const[t,n]of[[-11,32],[56,132],[55,189],[74,188],[-10,117],[-28,91],[73,112]])U.at(t,-.85,n),U.add(mn,7617574,0,0,0,2.8,.91,6.6),U.add(mn,2106155,0,.26,0,2.44,.63,6.1);for(const t of[-32,-7,53,77,116])for(let n=t<0||t>100?29:106;n<213;n+=21)t>100&&n>170||Math.abs(n-177)<6||pc.some(([s,r])=>Math.abs(s-t)<2&&Math.abs(n-r)<4)||qd(t,n);for(const[t,n]of[[54,181],[75,181],[79,98],[77,83],[13,13],[-12,13],[25,-12],[-18,-20],[19,172],[41,182],[97,172],[41,85],[28,103],[93,8],[42,8],[59,71],[71,71]])qd(t,n);for(const t of[-30,-9,55,75])for(let n=t<0?27:107;n<209;n+=9)if(Math.abs(n-177)>6)for(let s=0;s<3;s++)Ec(t+hn()-.5,n+s*.65,Ei/2+hn()*.8,hn()<.25,s===0&&hn()<.21);for(const[t,n]of[[17,175],[35,176],[-8,22],[22,4],[108,76],[67,74],[50,186]])for(let s=0;s<6;s++)Ec(t+hn()*2,n+hn()*2,hn()*3,!0);for(const[t,n]of Tc){zc(t,n,10,"#f9530d"),xM.push(Ht(t,2,n,19,16734216,.91));for(let s=0;s<20;s++){const r=Ht(t,0,n,2,16734216,1);u0.push(r),s<9&&(r.material.map=_M,r.material.color.setHex(16777215)),s>10&&(r.material.blending=ls,r.material.color.setHex(1053723))}}U.at(),U.flush()}function d0(i,e,t){let n=1/0;for(const[r,a]of Tc){const o=Math.hypot(r-e,a-t);o<n&&(n=o,yn.fire.value.set(r,1.6,a))}n=1/0,f0.forEach((r,a)=>{r.material.opacity=.1+.88*Math.pow(Math.max(0,Math.sin(i*10+a)),3);const o=Math.hypot(r.position.x-e,r.position.z-t);o<n&&(n=o,yn.blue.value.copy(r.position))});const s=i%17<.59?Math.floor(i*13)%2:1;yn.power.value=s,h0.forEach(r=>r.material.opacity=s*.72),u0.forEach((r,a)=>{const[o,c]=Tc[Math.floor(a/20)],l=a%20>10,h=(i*(l?.21:.87)+a*.381)%1;r.position.set(o+Math.sin(a*63)*1.57+(l?h*4:0),l?2+h*15:.9+h*3.1,c+Math.sin(a*11)),l?(r.scale.setScalar(6+h*13),r.material.opacity=.8*(1-h)):(r.scale.set(2.5-h,4+Math.sin(a+i*13)-h,1),r.material.rotation=Math.sin(a+i*7)*.34,r.material.opacity=(1-h)*1.8)})}const Zt=2303275,Bl=15029283,$h=[[-9,48,"Bisiklet zilini çal"],[-8,99,"Alarmı çalıştır"],[-1.4,147,"Yükü bırak"],[39,172.5,"Yükü bırak"],[55,159,"Bisiklet zilini çal"],[76,177,"Köprüyü kaldır"],[76,110,"Alarmı çalıştır"],[109,40,"Alarmı çalıştır"],[16,21,"Alarmı çalıştır"],[12,-1,"Bisiklet zilini çal"],[54,177,"Köprüyü kaldır"],[116,134,"Yükü bırak"]],Gc=new Map,p0=[[12,16],[-4,62],[-13,78],[-3,143],[26,179],[50,165],[80,135],[95,101],[43,86],[78,57],[113,30],[66,7],[-18,9],[26,-4],[2,-29],[-23,-15]],ps=[],pi=new Xt,Jh=new Xt;function yM(){const i=zn(5);for(const[s,r]of[[-11,19],[8,11],[24,-1],[-20,-4],[-5,105],[78,118],[112,67],[47,178],[22,178]]){U.at(s,0,r),fs.push([s-1.8,r-.46,s+1.8,r+.46]);for(const a of[-1.4,1.4])U.box(Zt,a,.55,0,.08,1.1,.09),U.box(Zt,a,.04,0,.16,.08,.91);U.box(15656914,0,.84,0,3.56,.36,.15);for(let a=-1.52;a<1.6;a+=.55)U.box(Bl,a,.84,0,.26,.4,.165,0,0,.45)}for(const[s,r]of[[-13,6],[9,-4],[52,188],[7,173],[110,27],[93,13],[-4,125]]){for(let a=0;a<7;a++){U.at(s+a*.54,a>4?.67:0,r+i(),i()*3,a>4?1.5:0),U.box(7882550,0,.44,0,.54,.08,.49);for(const o of[-1,1])for(const c of[-1,1])U.box(Zt,o*.22,c===1?.49:.22,c*.21,.043,c===1?.98:.45,.048);U.box(8538161,0,.83,.21,.54,.18,.06)}fs.push([s-.25,r,s+3.55,r+1])}for(let s=0;s<320;s++){const[r,a]=[[0,9],[-6,77],[36,177],[75,111],[113,45],[55,14],[7,-9]][s%7];U.at(r+i()*12-6,.018,a+i()*22-11,i()*6),U.box(s%3?9799029:4399652,0,0,0,.18+i()*.16,.01,.17)}$h.forEach(([s,r,a],o)=>{if(U.at(s,0,r),a==="Yükü bırak"){const c=new qn(!1);c.box(9918765,0,0,0,2.56,1.86,2.3);for(const h of[-1,1])c.box(Zt,h*.77,0,0,.11,1.92,2.4);c.box(Zt,0,3.2,0,.07,5,.07);const l=c.flush();l.position.set(s,5,r),Gc.set(o,l),U.box(3744029,0,10,0,.31,.31,5)}else if(a.startsWith("Köprü"))U.box(Zt,0,.63,0,.39,1.25,.36),U.box(Bl,0,1.27,0,.5,.38,.53);else if(a.startsWith("Bisiklet")){for(const c of[-.52,.52])U.add(lt,Zt,0,.34,c,.65,.075,.65,0,0,Math.PI/2),U.rod(Zt,0,.34,c,0,1,c*.76,.062);U.box(Bl,0,.78,0,.065,.09,.91),U.box(Zt,0,1,.41,.58,.06,.06)}});for(const[s,r]of p0){const a=new qn(!1);a.box(3360064,0,.25,0,.97,.5,.6),a.box(1581346,0,.49,0,1,.12,.65);for(const c of[-1,1])a.box(13622475,0,.23,.31*c,.27,.078,.021),a.box(13622475,0,.23,.31*c,.078,.27,.022);const o=a.flush();o.position.set(s,0,r),ps.push(o)}const e=new qn(!1);e.add(mn,1318185,0,0,0,2.4,2.2,5.8),e.add(mn,3426643,0,.14,-1.23,2.3,1.88,3.71),e.box(Zt,0,1,0,1.66,.82,2.74),e.box(Zt,0,1.5,0,.19,.81,.2),e.rod(Zt,0,0,2,0,.66,8,.49),e.box(Zt,0,1.3,7.77,.17,2.24,1,.47),e.box(Zt,0,.6,6,3,.097,.57);for(const s of[-1,1]){e.box(Zt,s,-1.42,0,.12,.1,4);for(const r of[-1,1])e.rod(Zt,.7*s,-.6,r,s,-1.42,r,.085)}e.flush(pi);const t=new qn(!1);for(let s=0;s<2;s++)t.box(1119254,0,1.83,0,.22,.057,13,0,s*Math.PI/2);t.flush(Jh),pi.add(Jh);const n=Ht(0,0,0,2,16720384,1);pi.add(n),n.position.set(0,2.5,8),et.add(pi),U.at()}const _s=new qn(!1);_s.box(2633264,0,.39,0,.76,.78,.62);_s.box(15110969,0,.74,0,.81,.11,.67);_s.box(Zt,0,.91,0,.68,.26,.56);_s.add(lt,Zt,.26,1.35,.17,.032,.91,.032);for(const i of[-1,1]){_s.box(5862242,0,.89,i*.286,.42,.14,.014);for(let e=0;e<4;e++)_s.box(1316377,0,.25+.062*e,i*.32,.4,.026,.014)}_s.add(lt,16753726,0,1.12,0,.22,.21,.22);const Hs=_s.flush(),wc=Ht(0,0,0,1.74,16750381,.74);Hs.add(wc);wc.position.set(0,1.21,0);Hs.visible=!1;function MM(i,e,t,n,s){Hs.visible=n,Hs.position.set(i,0,e),wc.scale.setScalar(s?12:2.2),wc.material.opacity=.62+.29*Math.sin(t*7)}const cn=170,Er=cn*256,Yo=new Uint8Array(Er),Hl=new Int32Array(Er),Ra=(i,e)=>Math.floor(i)+41+cn*(Math.floor(e)+38),Ca=i=>[i%cn-40.5,Math.floor(i/cn)-37.5];function Vc(){ey();for(let i=0;i<Er;i++){const[e,t]=Ca(i);Yo[i]=+(Ur(e,t)&&!vi(e,t))}}class Wc{dist=new Int32Array(Er);next=new Int32Array(Er);start=-1;solve(e,t){let n=Ra(e,t);if(n===this.start)return;if(this.start=n,!Yo[n]){let r=1/0;for(let a=0;a<Er;a++)if(Yo[a]){const o=a%cn-this.start%cn,c=Math.floor(a/cn)-Math.floor(this.start/cn),l=o*o+c*c;l<r&&(r=l,n=a)}}this.dist.fill(-1),this.dist[n]=0,Hl[0]=n,this.next[n]=n;let s=1;for(let r=0;r<s;r++){const a=Hl[r];for(const o of[-1,1,cn,-cn]){const c=a+o;Yo[c]&&this.dist[c]===-1&&(this.next[c]=a,this.dist[c]=this.dist[a]+1,Hl[s++]=c)}}}target(e,t){const n=Ra(e,t);if(this.dist[n]<0){for(const a of[-1,1,cn,-cn,cn-1,cn+1,-cn-1,1-cn])if(this.dist[n+a]>=0)return Ca(n+a);return[e,t]}const[s,r]=Ca(this.next[n]);return Ur((s+e)/2,(r+t)/2)?[s,r]:Ca(n)}}const Nt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),$o=Bt.clamp,Gl=D,Os=[[16,182,3],[10,182,2.4],[27,172,3],[34,182,3],[42,172,6],[51,186,3],[51,168,3],[45,182,2.7],[29,182,2.5],[24,182,2.3],[37,182,2.45],[52.8,181,2.25],[53.6,171,2.3]],Fn={x:31,z:181},Or={x:34,z:174},Ni={x:39,z:176},m0={x:12,z:181},g0={x:26,z:179},SM={x:21,z:173},Zh=[37.72,174.85,40.28,177.15],jc=new Wc,ja=new Wc,EM=[[0,0,3,1],[1,1,1],[2,2,0],[3,3,0,1],[4,0,3,0,3,0,3,0,0,3],[5,1,0],[6,2,3,1],[7,1,0],[8,0,1],[9,1,3],[10,2,0],[11,1,0,1],[12,3,1]];class TM{constructor(e,t,n,s){this.kind=e,this.x=t,this.z=n,this.id=s;const r=Qh.findIndex(a=>a.kind===e);this.body=r<0?new nu(e):Qh.splice(r,1)[0],this.body.hide(),this.hp=[100,68,72,125,110,110][e]}kind;x;z;id;body;hp;action="idle";age=0;yaw=0;part="";disability=0;strike;freeze=0;death=0;victim=g;noise=0;called=!1;distracted=!1;set(e){e!==this.action&&(this.action=e,this.age=0)}pose(e){this.body.pose(this.x,this.z,this.yaw,this.action,this.age,e,this.part,this.strike)}}const ri=[],$n=[],b0=()=>({t:0,mode:"ready",note:"",until:0,hurt:0,direction:0,hit:0,flash:0,trigger:-10,pump:!1,ammo:!1,cache:!1,released:!1,open:0,bell:0,rang:!1,fall:-1,crushed:0,kills:0,shots:0,melee:0,drawn:0,called:0,cause:"",walking:!1,gates:Os.map(()=>-1),swing:0,magOut:!1,magIn:!1,steps:0,broken:!1}),W=b0(),Qh=[];function Jo(i,e,t,n=!1){const s=new TM(i,e,t,n?$n.length:ri.length);return n?$n.push(s):ri.push(s),s.yaw=n?0:Math.atan2(g.x-e,g.z-t),s.pose(0),s}function $d(i=""){for(const e of[...ri,...$n])e.body.hide(),Qh.push(e.body);if(ri.length=$n.length=0,Object.assign(W,b0()),yc(),fs.includes(Zh)&&fs.splice(fs.indexOf(Zh),1),Vc(),jc.start=ja.start=-1,ja.solve(Fn.x,Fn.z),Object.assign(g,{x:2,z:176.6,y:1.68,yaw:-Math.PI/2,pitch:-.04,run:0,hp:100,energy:100,gun:0,kick:0,mag:[12,0,0,0],stock:[0,0,0,0],cool:0,reload:0,aim:!1,shoot:!1,light:!1}),wt[0].load=1.65,wt[1].load=3.45,wt[1].delay=1,i){const e=i==="01";Object.assign(g,e?{x:1,z:16,yaw:0,pitch:-.16}:{x:8,z:178,yaw:-1.47,pitch:.012}),W.t=e?9:2.1;for(const[t,n,s]of[[-.66,2.25,0],[.4,3.8,1],[1.3,4,3],[-1.3,5.3,2]]){const r=Jo(s,g.x+t*Math.cos(g.yaw)-n*Math.sin(g.yaw),g.z-t*Math.sin(g.yaw)-n*Math.cos(g.yaw));r.set(s===1?"run":"walk"),r.age=s+.45,r.pose(.15)}if(e)return}Jo(4,20.54,172,!0),Jo(5,21.64,172,!0)}function _0(i){W.note=i,W.until=W.t+3.3}function Ac(i){W.mode="lost",W.cause=i}function Nn(i){if(W.gates[i]>=0)return;W.gates[i]=0;const[e,t]=Os[i];Ge(i===4?"zombie_run_1":"zombie_idle_3",e,t,2.2,i===4?.65:1)}function Zo(){return!W.pump&&Nt(g,m0)<2.05?"Pompalı":!W.cache&&Nt(g,{x:43,z:175.5})<2.1?"Polis çantası":!W.ammo&&Nt(g,g0)<2.15?"Yedek şarjör":!W.released&&Nt(g,SM)<2.8?"Kepengi kaldır":!W.rang&&Nt(g,Fn)<2.45?"Bisiklet zili":W.fall<0&&Nt(g,Or)<2.6?"Vinç freni":""}function wM(){switch(Zo()){case"Pompalı":W.pump=!0,g.mag[1]=5,ef(1),Nn(1);break;case"Polis çantası":W.cache=!0,g.stock[0]+=9,g.hp=Math.min(100,g.hp+25);break;case"Yedek şarjör":W.ammo=!0,g.stock[0]+=12;break;case"Kepengi kaldır":W.released=!0,Nn(2),_0("Ada   /   Piet yürüyebiliyor. Yakınımızda kal!");break;case"Bisiklet zili":W.bell=38,W.rang=!0,Nn(8);break;case"Vinç freni":W.fall=0,Ge("pistol_mag_out",Or.x,Or.z,1.3,.46);break;default:return}Ge("pistol_mag_in")}function ef(i){i===2||i===1&&!W.pump||W.swing||g.gun!==i&&($a(i),W.trigger=-10,W.magIn=W.magOut=!1)}function AM(){g.cool||xs()}function RM(i){const e=Math.min(...$n.map(t=>t.x));(g.x>6||W.t>6)&&Nn(0),W.released&&(W.open=Math.min(1,W.open+i),e>23.7&&Nn(3),(e>28.4||g.x>34)&&Nn(4),e>32&&Nn(9),e>36&&Nn(5),e>40&&Nn(10),e>48&&Nn(11),e>51.8&&Nn(12),e>44&&Nn(6));for(const[t,...n]of EM){const s=W.gates[t];if(s<0)continue;W.gates[t]+=i;const[r,a,o]=Os[t],c=t===4;s<1.42&&W.gates[t]>=1.42&&(c&&(vc(r,a+.69),W.broken=!0),Ge(c?"glass":"impact_stone_1",r,a,2.8,c?.92:.52)),n.forEach((l,h)=>{const f=1.5+(c?Math.floor(h/5)*.8:h*.95);s<f&&W.gates[t]>=f&&Jo(l,$o(r+(c?(h%5-2)*1.03:h%2?.42:-.42),r-o/2,r+o/2),a).set("emerge")})}if(W.bell>0&&(Math.floor(W.bell/1.45)!==Math.floor((W.bell-i)/1.45)&&Ge("bell_toll",Fn.x,Fn.z,1.8,2.8),W.bell=Math.max(0,W.bell-i)),W.fall>=0&&W.fall<.84&&(W.fall+=i,W.fall>=.84)){Ge("impact_stone_1",Ni.x,Ni.z,4,.34),Ge("pump",Ni.x,Ni.z,1.25,.58),vc(Ni.x,Ni.z);for(const t of ri)t.hp>0&&Nt(t,Ni)<3.85&&(x0(t,"LeftLeg"),W.crushed++);Nt(g,Ni)<2&&Ac("Vinç yükünün altında kaldın."),$n.some(t=>Nt(t,Ni)<2)&&Ac("Yük sivillerin üzerine düştü."),fs.push(Zh),Vc(),jc.start=ja.start=-1,ja.solve(Fn.x,Fn.z)}}function x0(i,e){i.strike={gun:g.gun,dx:-Math.sin(g.yaw),dz:-Math.cos(g.yaw),velocity:i.action==="run"?4.6:0},i.hp=0,i.set("die"),i.part=e,i.death=e.endsWith("Leg")?0:e==="Head"?1:2+i.id%2,W.kills++,Ge("zombie_death_1",i.x,i.z,.63,.89+i.kind*.11)}function CM(){const i=g.gun===3;if(W.trigger=W.t,i){W.swing=.22,W.melee++;return}W.shots++,W.flash=.086,Ge(g.gun?"pump":"pistol_shot_1",void 0,0,1.23),xc(g.gun),v0()}function PM(i,e,t){for(let n=.1;n<i;n+=.14){const s=e.clone().addScaledVector(t,n);if(W.fall>=.84&&s.y<1.9&&Math.abs(s.x-39)<1.28&&Math.abs(s.z-176)<1.15||s.y<1.03&&Math.abs(s.z-178)<.15&&(Math.abs(s.x-22)<1.8||Math.abs(s.x-47)<1.8))return!0}return!1}function v0(){const i=new Gl(g.x,g.y,g.z),e=new Gl(0,0,-1).applyEuler(new En(g.pitch+g.kick,g.yaw,0,"YXZ")),t=new Gr(i,e),n=g.gun===3;let s=0;const r=ri.filter(a=>a.hp>0&&a.action!=="emerge").map(a=>({a,...a.body.intersect(t,n?.21:g.gun?.14:0)})).sort((a,o)=>a.distance-o.distance);for(const{a,distance:o,part:c}of r){if(o>(n?2.16:g.gun?15:55)||PM(o,i,e))continue;const l=t.at(o,new Gl);Fr(l,e,!0),W.hit=.17,a.freeze=n?.055:.035,Ge("impact_flesh_1",a.x,a.z,1.32,.88),Ge("blood_splat_1",a.x,a.z,.73);const h=n?64:g.gun?o<8?155:89:48;if(a.distracted=!1,a.hp-=h*(c==="Head"?2.8:c==="Chest"?1:.86),a.hp<=0?x0(a,c):(a.part=c,a.set("hit"),a.age=0,c.endsWith("Leg")&&(a.disability=5),Ge("zombie_hurt_1",a.x,a.z,.71,1+a.kind*.11),kr(a,e.x*.25,e.z*.25,!0)),++s>=(g.gun===1?3:1))break}!s&&!n&&Fr(i,e,!1)}function y0(i,e,t,n,s){let{x:r,z:a}=e;s&&!Si(i.x,i.z,r,a,!0)&&([r,a]=s.target(i.x,i.z));const o=Math.hypot(r-i.x,a-i.z)||1;i.yaw=Math.atan2(r-i.x,a-i.z);const c=Math.min(t*n,o);kr(i,(r-i.x)/o*c,(a-i.z)/o*c,!0)}function LM(i,e){if(i.freeze>0){i.freeze-=e;return}if(i.age+=e,i.hp<=0){i.age-e<_c?i.pose(e):Nt(i,g)>16?i.body.hide():i.body.root.visible||i.pose(e);return}const t=i.kind===1,n=W.bell>0&&i.kind!==2&&Nt(i,Fn)<17;let s=g;if(W.released)for(const o of $n)Nt(i,o)+1.4<Nt(i,s)&&(s=o);const r=Nt(i,s);if(i.distracted&&!n){if(r>8){i.set("idle"),i.pose(e);return}i.distracted=!1}if(i.disability-=e,i.noise-=e,i.action==="emerge"){const o=i.z<177?1:-1;i.yaw=o>0?0:Math.PI,i.z+=e*o*1.72,i.age>.66&&i.set("walk")}else if(i.action==="attack"){if(i.age>=Fs&&i.age-e<Fs){i.pose(e);const o=i.body.point("RightHand"),c=i.victim;Math.hypot(o.x-c.x,o.z-c.z)<.645&&Si(i.x,i.z,c.x,c.z)&&(c.hp-=t?29:22,Ge("impact_flesh_1",c.x,c.z,1.55,.65),c===g?(W.direction=g.yaw-Math.atan2(g.x-i.x,g.z-i.z),W.hurt=.68,g.hp<=0&&Ac((t?"Koşan":"Saldırgan")+(Math.cos(W.direction)<0?" arkandan":" yakından")+" vurdu. Kolunu kaldırınca geri çekil.")):c.hp<=0&&Ac((c===$n[0]?"Ada":"Piet")+" sürünün arasında kaldı."))}i.age>1.38&&i.set("idle")}else if(!(i.action==="hit"&&i.age<.54))if(i.action==="scream")i.age>2.16&&(i.called=!0,W.called++,Nn(7),i.set("walk"));else if(i.kind===2&&!i.called&&r<13)i.set("scream"),Ge("zombie_attack_1",i.x,i.z,2.35,1.43);else if(!n&&r<1.21&&Si(i.x,i.z,s.x,s.z))i.set("attack"),i.victim=s,i.yaw=Math.atan2(s.x-i.x,s.z-i.z),Ge("zombie_attack_1",i.x,i.z,.78,t?1.32:.94);else{const o=!n||Nt(i,Fn)>1;n&&!i.distracted&&(i.distracted=!0,W.drawn++),i.set(o?t?"run":"walk":"idle"),o&&y0(i,n?Fn:s,(i.disability>0?.48:t?4.6:i.kind===3?1.08:1.34)*(n?1.45:1),e,n?ja:s===g?jc:void 0),i.noise<0&&(Ge(t?"zombie_run_1":i.id%2?"zombie_idle_1":"zombie_idle_3",i.x,i.z,.75,.88+i.kind*.1),i.noise=3.4+i.id%4*.69);for(const c of ri){if(c===i||c.hp<=0)continue;const l=Nt(i,c);l<.71&&l>.001&&kr(i,(i.x-c.x)*e*3,(i.z-c.z)*e*3,!0)}}const a=Nt(i,g);a<.71&&a>.001&&kr(g,(g.x-i.x)*(.71-a)/a,(g.z-i.z)*(.71-a)/a,!0),i.pose(e)}function IM(i,e){i.age+=e;const t=ri.some(s=>s.hp>0&&Nt(s,i)<3.24),n=Nt(i,g)>9;if(W.open===1&&!n&&!t&&i.x<57){const s=i.x<22?174.6:i.x<42?W.fall>=0?172.98:173.7:176,r=i.z<173.28?{x:i.x,z:175}:{x:i.x+1.6,z:s+i.id*.96};i.set("civil"),y0(i,r,i.id?.327:.333,e)}else i.set("idle"),i.yaw=Math.atan2(g.x-i.x,g.z-i.z),W.released&&W.t>W.until+2&&i.x<57&&(n||t)&&_0(t?"Piet   /   Çok yakınlar!":"Ada   /   Seni kaybettik!");i.pose(e)}function DM(i){if(W.mode!=="play")return;W.t+=i,W.hit-=i,W.hurt-=i,W.flash-=i;const e=g.run;Hc(i,CM),W.walking=e!==g.run,g.run>W.steps+4.3&&(Ge(W.steps%2?"step_stone_1":"step_stone_2",void 0,0,.4,.92+Math.random()*.15),W.steps=Math.floor(g.run)),g.x=$o(g.x,1,59),g.z=$o(g.z,173-(g.x<48?1.6:0),g.x<48?182.6:181);for(const[t,n,s]of[...Os,[21,172,3.85]])Math.abs(g.x-t)<s/2+.24&&Math.abs(g.z-n)<1.02&&(g.z=n+(n<177?1.03:-1.03));for(const t of[Or,m0,Fn,g0])if(Nt(g,t)<.55){const n=Math.atan2(g.x-t.x,g.z-t.z);g.x=t.x+Math.sin(n)*.55,g.z=t.z+Math.cos(n)*.55}if(Nt(g,{x:14,z:181})<.86){const t=Math.atan2(g.x-14,g.z-181);g.x=14+Math.sin(t)*.86,g.z=181+Math.cos(t)*.86}g.x>55&&(g.z=$o(g.z,174.5,179.5)),W.swing>0&&(W.swing-=i)<=0&&(W.swing=0,v0()),g.reload?(W.magOut||(W.magOut=!0,Ge("pistol_mag_out")),!W.magIn&&g.reload<.57&&(W.magIn=!0,Ge("pistol_mag_in"))):W.magIn=W.magOut=!1,RM(i),jc.solve(g.x,g.z);for(const t of ri)LM(t,i);for(const t of $n)IM(t,i);W.mode==="play"&&g.x>=56&&$n.every(t=>t.x>=56)&&(W.mode="won")}const xn=2503478,Uo=16755753,UM=15018518;function dr(i,e,t,n,s,r,a,o,c=0){const l=Jn(1024,180);l.fillStyle=a,l.fillRect(0,0,1024,180),l.strokeStyle=o,l.lineWidth=4,l.strokeRect(12,12,1e3,156),l.fillStyle=o,l.textAlign="center",l.font="bold 118px Georgia",l.fillText(r,512,130,950);const h=new ci(l.canvas);h.colorSpace=kt,h.anisotropy=8;const f=new rt(new pn(n,s),new jt({map:h}));f.rotation.y=c,f.position.set(i,e,t),et.add(f)}function M0(i=!1){const e=new Xt;et.add(e),e.position.set(14,.14,181);const t=new Yn({uniforms:{time:yn.time},side:Pn,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){
 vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(a),hash(a+vec2(1,0)),u.x),mix(hash(a+vec2(0,1)),hash(a+1.),u.x),u.y);}
 void main(){
 vec2 uv=vec2(v.x*2.-1.,v.y);
 vec2 p=uv*vec2(3.,4.)-vec2(.26,time*2.7);
 float noise=.55*n(p)+.31*n(p*2.2)+.14*n(p*4.8);
 float x=abs(uv.x+.31*(n(p*.6)-.5)+.22*sin(uv.y*8.-time*3.)*uv.y);
 float f=.81-x*.84-uv.y+1.23*(noise-.5);
 float a=smoothstep(.04,.26,f)*smoothstep(0.,.17,v.y)*(1.-smoothstep(.77,1.,v.y))*(1.-smoothstep(.67,.96,x));
 vec3 c=mix(vec3(.71,.065,.016),vec3(1.,.39,.034),smoothstep(.1,.48,f));
 c=mix(c,vec3(1.,.88,.43),smoothstep(.49,.9,f));
 gl_FragColor=vec4(c,a*.91);
 ${i?`gl_FragColor.rgb*=vec3(3.2,1.3,0.42);
#include <tonemapping_fragment>
#include <colorspace_fragment>`:""}
 }`});for(let o=0;o<6;o++){const c=new rt(new pn(1.75,2.4+o%3*.45),t);c.rotation.y=o*1.93,c.position.set(Math.sin(o*2)*.37,1.02+o%3*.19,Math.cos(o*2)*.4),e.add(c)}i&&(e.position.y=.54,e.scale.set(.56,.72,.56));const n=Array.from({length:13},()=>Ht(14,1,181,2,1384233,.8));for(const o of n)o.material.blending=ls;const s=new Float32Array(378),r=new rn;r.setAttribute("position",new sn(s,3));const a=new Dp(r,new Uf({color:16751154,size:.024}));return e.add(a),Ht(14,1,181,5,16733705,.63),o=>{n.forEach((c,l)=>{const h=(o*.26+l*.387)%1;c.position.set(14+h*2+Math.sin(l*8)*.4,1.2+h*7,181+Math.cos(l*2)*.4),c.scale.setScalar(2+h*6),c.material.opacity=(i?.83:1.36)*Math.sin(h*Math.PI)});for(let c=0;c<s.length;c+=3){const l=(o*(.38+.17*Math.cos(c))+c*.376)%1;s[c]=Math.sin(c)*.56+l*l*1.6,s[c+1]=.36+l*(3+Math.sin(c)),s[c+2]=.44*Math.cos(c+l*3)}r.attributes.position.needsUpdate=!0}}function ko(i,e,t,n,s,r,a,o=1.06){const c=new zf(r,a,18,o,.59,1.75);return c.position.set(i,e,t),c.target.position.set(n,.1,s),c.castShadow=!0,c.shadow.mapSize.set(512,512),c.shadow.bias=-45e-5,c.shadow.normalBias=.021,c.shadow.camera.near=.17,et.add(c,c.target),c}function kM(){Hs.visible=!1,et.environmentIntensity=.34,Be.shadowMap.enabled=!0,Be.shadowMap.type=mf,Be.shadowMap.autoUpdate=!1,Be.info.autoReset=!1;const i=ko(19,3.98,172,16,176,16759925,66),e=ko(21,2.72,171.7,21,176,16757592,45),t=ko(14,1.82,181,11,176,16740404,48,1.26),n=ko(g.x,g.y,g.z,10,177,16770758,0,.49),s=new Ga(16768194,1.3);et.add(s,s.target);const r=new Ga(12180479,1.46);r.position.set(3,5,-4);const a=new Nc(16751938,0,8);et.add(r,a,new Bp(10930431,13732966,.95));for(const[_,m,p,x]of[[28,177,56,11.9],[1,15,12,14]]){const v=new rt(new pn(p,x),new Og({opacity:.58,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(_,.034,m),v.receiveShadow=!0,et.add(v)}const o=M0();for(const[_,m,p]of[[5,181,.21],[6.3,182,-.46],[18,173,-.55],[27,180,.65],[45,173,-.12]])Ec(_,m,p);for(const _ of[6,22,32,46]){U.at(_,0,177);for(let m=0;m<12;m++){const p=x=>6.1+.024*(x-6)**2;U.rod(xn,0,p(m),m-6,0,p(m+1),m-5,.025)}}for(const _ of[-1,1]){U.at(39,0,176);for(let m=-3;m<=3;m++)U.box(14262332,_*1.76,.054,m*.51,.16,.012,.33,0,.3);U.box(14262332,0,.056,_*1.87,3.54,.012,.14)}const c=[...Os,[21,172,3.85]].map(([_,m,p],x)=>{const v=x===Os.length,y=x===4,T=m<177?1:-1,C=T===1?0:Math.PI;U.at(_,0,m,C),U.box(726039,0,1.53,-.42,p,3.06,.21);for(const S of[-1,1])U.box(v?3430738:xn,p*S*.5,1.5,0,.19,3.1,1.64);U.box(v?3233359:xn,0,3.02,0,p+.29,.57,1.86);const L=v?3436902:y?6108208:3424838;for(const S of[-1,1]){const I=p*S*.5;for(const k of[.11,.24,2.63,2.72,3.32])U.box(L,I,k,0,.32,.076,1.87);U.box(L,I,1.48,.835,.154,2.64,.12),U.box(7693133,I,1.48,.909,.038,2.54,.012);for(let k=0;k<7;k++)U.box(L,I+S*.108,1.5,-.69+k*.223,.05,2.45,.052)}if(U.box(xn,0,3.38,0,p+.56,.12,2.08),U.box(11768933,0,2.73,.928,p+.42,.042,.032),!v&&!y){const S=["CAFÉ   •   HET ANKER","SLOTENMAKER","DRUKKERIJ","H O T E L","","KOFFIE","GALERIE","CAFÉ  DE  BRUG","FIETSEN","SOUVENIRS","W I J N","TAXI","HOTEL"][x];dr(_,3.02,m+T*.94,p,.48,S,"#202e30","#eab787",C),dr(_+.03,1.54,m,.97,.56,"×  ×  ×","#631f14","#ecdba1",C+Math.PI*.5);for(let I=0;I<2;I++)U.box(1909027,p*(I-.5)*.8,2.48,.94,.33,.23,.22),U.box(16760688,p*(I-.5)*.8,2.48,1.061,.26,.061,.03)}const A=new qn(!1);if(y||v){for(let I=-1;I<=1;I++)A.box(xn,p*I*.27,1.36,0,.047,2.72,.05);for(let I=0;I<=(v?6:1);I++)A.box(xn,0,.24+I*.37,0,p,.06,.05);const S=new rt(new pn(p,2.72),new jt({color:10013920,transparent:!0,opacity:.16}));S.position.y=1.36,A.parent.add(S)}else for(let S=0;S<21;S++)A.box(S%2?4606022:xn,0,S*.133+.068,0,p,.13,.06);if(v)dr(_,3.04,m+.94,p,.52,"DE  NACHTAPOTHEEK","#103e38","#ffe4aa"),U.box(10742481,-1.96,2.45,.95,.7,.21,.14),U.box(10742481,-1.96,2.45,.95,.21,.7,.14),Ht(19,2.46,173,2.4,6684605,.71),zc(_,m+1,6,"#ffb74f");else if(y){dr(_,3.04,m+.94,p,.53,"B O E K H A N D E L","#571715","#ebce9b");for(let S=0;S<57;S++)U.box([8662316,5849122,3358779][S%3],(S%19-9)*.26,.43+Math.floor(S/19)*.53,-.25,.229,.36+S%5*.032,.22)}const E=A.flush();return E.position.set(_,0,m+T*.74),E.rotation.y=C,E});U.at(31,0,181),Ec(31,181,-.42,!1,!0),U.add(mn,Uo,.32,1.2,.17,.19,.15,.19),U.box(16763689,.8,.93,.01,.68,.13,.56);const l=Ht(Fn.x+.29,1.22,Fn.z+.23,1.28,16761180),h=Gc.get(3);h.position.set(39,5,176);const f=new qn(!1);for(let _=-5;_<=5;_++)f.box(_%2?Uo:xn,_*.227,-.62,1.17,.23,.35,.08,0,0,-.31);for(const _ of[-1,1]){f.box(xn,_*1.31,0,0,.1,.4,2.39);for(let m=-4;m<=4;m++)f.box(m%2?Uo:xn,_*1.37,0,m*.24,.04,.39,.23,.36)}f.flush(h),U.at(39,0,176),U.box(12813090,0,9.97,-2.36,.44,.53,6),U.rod(xn,0,7,-4.68,0,10,0,.13),U.rod(xn,0,10,0,-5,2,-2,.033),U.box(Uo,-5,.61,-2,.2,1.22,.21),U.box(xn,-5,1.05,-2,.34,.4,.32),U.add(mn,UM,-5.22,1.12,-2,.23,.24,.25);const u=Ht(Or.x-.26,1.12,Or.z,1.09,16728353);U.at(12,0,181),U.box(3425605,0,.36,0,1.81,.69,.74),U.box(xn,0,.73,0,1.89,.1,.82);for(const _ of[-1,1])U.box(1844265,_*.74,.39,0,.082,.76,.756),U.box(14201724,_*.52,.48,-.4,.24,.046,.09);dr(12,.34,180.605,1.12,.19,"POLITIE","#142952","#f5eee3",Math.PI),dr(11.086,.4,181,.63,.24,"POLITIE","#142952","#f5eee3",-Math.PI/2);const d=Ko("pump");d.root.traverse(_=>{_ instanceof rt&&(_.visible=_.name==="Object_92")}),d.actions[0].play(),d.mixer.update(.001),d.root.position.set(11.43,.97,181),d.root.rotation.y=1.25,et.add(d.root);const b=Ht(12,1,181,.86,16764266);U.at(14,0,181),U.add(lt,4466465,0,.37,0,1.25,.74,1.25);for(const _ of[.14,.58,.74])U.add(lt,xn,0,_,0,1.3,.08,1.3);for(let _=0;_<12;_++){const m=_*Math.PI/6;U.box(2432284,.6*Math.cos(m),.39,.6*Math.sin(m),.09,.68,.052,0,-m)}return U.flush(),()=>{const{t:_}=W;s.position.copy(xe.position),s.position.y+=1,s.target.position.copy(xe.position).addScaledVector(xe.getWorldDirection(new D),3),o(_);const m=.6+.34*Math.sin(_*5);d.root.visible=b.visible=!W.pump,b.material.opacity=m,ps[4].visible=!W.ammo,ps[5].visible=!W.cache,ps[5].position.set(43,0,175.5),l.material.opacity=W.bell?.87+Math.sin(_*15)*.64:W.rang?0:m,u.material.opacity=W.fall<0?m:0,h.position.y=W.fall<0?5:Math.max(.94,5-5.8*W.fall*W.fall),c.forEach((y,T)=>{const C=W.gates[T];y.visible=T!==4||!W.broken,y.position.y=2.66*(T===Os.length?W.open:Bt.clamp((C-1.42)*2.6,0,1)),C>0&&C<1.38&&(y.position.y=.044+.04*Math.cos(C*42))});const p=Math.max(0,W.flash/.086);yn.fire.value.set(14,1.22,181),yn.flash.value=p*.96,yn.lamp.value=+g.light*.69;const x=W.gates[4]>1.44&&W.gates[4]<5.1?.05:1;yn.power.value=x;const v=g.x>30;i.position.set(v?41:19,3.98,v?182:172),i.target.position.set(v?39:16,.1,176),i.intensity=66*x*Math.min(1,Math.abs(g.x-30)/3),e.intensity=45*x,t.intensity=50+9*Math.sin(_*23),n.position.copy(xe.position),n.target.position.copy(xe.position).add(xe.getWorldDirection(new D)),n.intensity=g.light?87:0,a.position.copy(xe.position).addScaledVector(xe.getWorldDirection(new D),.6),a.intensity=p*34;for(const y of[i,t,e,n])y.shadow.autoUpdate=!1,y.shadow.needsUpdate=y.intensity>0&&y.position.distanceTo(xe.position)<27;Be.shadowMap.needsUpdate=!0}}const is=zn(907),Fi=Math.PI,NM=["Bricks006","Bricks003","PavingStones013","PaintedWood007A","Metal019","Concrete002"];async function S0(){const i=new zp;return Promise.all(NM.map(async e=>{const[t,n,s]=await Promise.all(["Color","NormalGL","Roughness"].map(async r=>{const a=await i.loadAsync("./his/"+e+"_"+r+".webp");return a.wrapS=a.wrapT=gs,a.anisotropy=4,r==="Color"&&(a.colorSpace=kt),a}));return{map:t,normalMap:n,roughnessMap:s}}))}function E0(i,e=!1){Be.toneMapping=op,Be.toneMappingExposure=1.07,Be.shadowMap.enabled=!0,Be.shadowMap.type=mf,Be.shadowMap.autoUpdate=!1,Be.info.autoReset=!1,et.environmentIntensity=.22,et.environmentRotation.y=2.1,et.background=new We(5467783),et.fog=new wf(4613507,.045);function t(w,Z,K=.92,Q=0,se=1){return new wn({...i[w],color:Z,roughness:K,metalness:Q,normalScale:new je(se,se)})}const n=t(0,12555917),s=t(1,9600119),r=t(5,11118754),a=t(5,5002592,.76),o=t(3,10212045,.8),c=t(3,9925475,.83),l=t(4,5593438,.76,.63),h=t(4,16759648,.58,.6),f=t(5,15324591,.82,0,.28),u=new wn({color:928564,metalness:.45,roughness:.27,transparent:!0,opacity:.32,depthWrite:!1,envMapIntensity:1.75}),d=new wn({color:1452341,metalness:.45,roughness:.24,envMapIntensity:1.5}),b=new wn({color:10310688,emissive:16756313,emissiveIntensity:1.18}),_=new wn({color:16766335,emissive:16759905,emissiveIntensity:5.7}),m=new Map;function p(w,Z,K,Q,se,le=0,z=0,ie=0){if(Z.index&&(Z=Z.toNonIndexed()),Z.rotateX(le),Z.rotateY(z),Z.rotateZ(ie),Z.translate(K,Q,se),w!==u&&w!==b&&w!==_){const{position:Te,normal:Pe,uv:P}=Z.attributes,M=w===n||w===s?2.45:w===c||w===o?1.26:1.7;for(let N=0;N<Te.count;N++){const ee=Te.getX(N),te=Te.getY(N),J=Te.getZ(N);P.setXY(N,(Math.abs(Pe.getX(N))>.7?J:ee)/M,(Math.abs(Pe.getY(N))>.7?J:te)/M)}}m.has(w)||m.set(w,[]),m.get(w).push(Z)}function x(w,Z,K,Q,se,le,z,ie=0,Te=0,Pe=0){p(w,new wi(se,le,z),Z,K,Q,ie,Te,Pe)}function v(w,Z,K,Q,se,le,z=0,ie=0){p(w,new Yi(se,se,le,18),Z,K,Q,z,0,ie)}function y(w,Z,K,Q,se,le,z=0){p(w,new Ka(se,le,6,24),Z,K,Q,z)}function T(w,Z,K,Q,se,le,z,ie,Te="Georgia",Pe=Fi){const P=Jn(1024,Math.max(112,Math.floor(1024*se/Q))),M=P.canvas.height;z&&(P.fillStyle=z,P.fillRect(0,0,1024,M),P.lineWidth=5,P.strokeStyle=ie,P.strokeRect(12,12,1e3,M-24)),P.fillStyle=ie,P.textAlign="center",P.textBaseline="middle",P.font="bold "+M*.62+"px "+Te;const N=le.split("|");N.forEach((J,Ue)=>{P.font="bold "+M*(N.length===1?.64:.52/N.length)+"px "+Te,P.fillText(J,512,(Ue+.53)*M/N.length,941)});for(let J=0;J<1700;J++)P.clearRect(is()*1024,is()*M,is()*4,is()*2);const ee=new ci(P.canvas);ee.colorSpace=kt,ee.anisotropy=8;const te=new rt(new pn(Q,se),new wn({map:ee,transparent:!0,depthWrite:!1,roughness:.52}));te.rotation.y=Pe,te.position.set(w,Z,K),te.receiveShadow=!0,et.add(te)}const C=new jt({color:328712,map:Va,transparent:!0,opacity:.96,depthWrite:!1});function L(w,Z,K,Q){const se=new rt(new pn(K,Q),C);se.rotation.x=-Fi/2,se.position.set(w,.012,Z),et.add(se)}function A(w,Z,K,Q){y(h,w,Z,K,.095*Q,.024*Q),x(h,w,Z-.22*Q,K,.043*Q,.29*Q,.04*Q);for(const se of[0,1])x(h,w+.04*Q,Z-(.35-se*.06)*Q,K,.09*Q,.043*Q,.04*Q)}function E(w,Z,K){x(l,w,Z+.31,K+.19,.055,.05,.48),v(l,w,Z+.25,K,.033,.21),v(_,w,Z,K,.125,.32);for(const Q of[-1,1]){v(l,w,Z+.174*Q,K,.16,.036);for(const se of[-1,1])v(l,w+Q*.09,Z,K+se*.09,.013,.34)}p(l,new Uc(.197,.14,8),w,Z+.25,K),Ht(w,Z,K-.13,1.68,16755547,.67)}function S(w,Z,K,Q,se,le){const z=ie=>Z+Q*ie;x(se,w,3.54+le*1.57,z(-.216),K,le*3.14,.36),x(a,w,3.54,z(.02),K,.17,.34);for(let ie=0;ie<le;ie++){const Te=5.04+ie*3.14;for(const Pe of[-.314,0,.314]){const P=w+K*Pe,M=K*.193,N=2.04;x(a,P,Te,z(.018),M+.22,N+.16,.17);const ee=is()<.21;if(x(ee?b:d,P,Te,z(.11),M,N,.024),ee){for(let te=0;te<7;te++)x(c,P,Te+.925-te*.061,z(.131),M,.029,.016,.15);x(c,P+.29*M,Te-.21,z(.132),M*.16,1.52,.02)}for(const te of[-1,1])x(f,P+M*.5*te,Te,z(.151),.075,N+.12,.102),x(f,P,Te+N*.5*te,z(.148),M+.1,.071,.103);x(f,P,Te,z(.153),.034,N,.05);for(const te of[-.5,0,.5])x(f,P,Te+te,z(.155),M,te===0?.073:.031,.058);x(r,P,Te-1.11,z(.153),M+.34,.139,.41);for(const te of[-1,1])x(r,P+te*M*.53,Te+1.12,z(.096),.22,.21,.23)}}for(const ie of[0,.16,.27])x(f,w,3.54+le*3.14+ie,z(.13),K,.119,.3+ie);v(l,w+K*.5-.129,5.75,z(.14),.057,11.5);for(let ie=0;ie<6;ie++)v(l,w+K*.5-.129,.55+ie*2,z(.14),.078,.066)}function I(w,Z,K,Q=183,se=-1){const le=M=>Q+se*M,z=K==="SLOTENMAKER",ie=z?o:c;S(w,Q,Z,se,is()>.42?s:n,3+Math.round(is())),x(s,w,1.7,le(-1.6),Z,3.5,.25),x(a,w,.05,le(-.64),Z,.1,1.8),x(c,w,2.77,le(-.68),Z,.17,1.64);for(const M of[-1,1]){const N=w+M*(Z/2-.216);x(n,N,1.78,le(-.53),.43,3.54,1.13),x(r,N,.225,le(.04),.477,.45,.26),x(r,N,2.685,le(.043),.449,.145,.32),x(ie,N-M*.242,1.58,le(.052),.123,2.46,.26),x(h,N-M*.24,1.56,le(.186),.026,2.34,.019)}const Te=w-Z*.5+1.16,Pe=w+.72,P=Z-2.44;x(a,w,3.14,le(-.03),Z-.64,.76,.3),x(ie,w,3.14,le(.128),Z-.81,.644,.064);for(const M of[2.78,3.48])x(ie,w,M,le(.17),Z-.56,.098,.32),x(h,w,M-.056,le(.24),Z-.62,.023,.174);if(T(w,3.13,le(.166),Z-1.42,.545,K,"","#f4c783","Georgia",se<0?Fi:0),z)for(const M of[-1,1])A(w+2.36*M,3.23,le(.194),.9);x(ie,Te,1.49,le(-.18),1.25,2.58,.15),x(d,Te,1.85,le(-.097),.97,1.3,.032);for(const M of[-1,1])x(ie,Te+M*.62,1.49,le(.033),.107,2.64,.34),x(f,Te+M*.49,1.85,le(-.054),.033,1.32,.031),x(ie,Te+.235*M,.75,le(-.08),.39,.66,.095);for(const M of[1.2,2.07,2.49])x(f,Te,M,le(-.054),.99,.038,.045);x(h,Te,1.03,le(-.013),.34,.074,.04),x(h,Te,.354,le(-.059),1.11,.16,.094),v(h,Te+.47,1.197,le(.048),.023,.285);for(let M=0;M<2;M++)x(r,Te,.06+.116*M,le(.22-.16*M),1.49,.12,.87-.32*M);L(Te,le(.55),2.88,1.39),x(ie,Pe,.396,le(-.03),P,.785,.21),x(r,Pe,.76,le(.084),P+.12,.118,.41),x(u,Pe,1.753,le(-.062),P,1.91,.042);for(let M=0;M<=4;M++){const N=Pe-P/2+M*P/4;x(ie,N,1.728,le(.014),.066,1.88,.159),x(ie,N,.393,le(.101),.068,.66,.098)}x(ie,Pe,2.28,le(.02),P,.081,.17);for(let M=0;M<12;M++)x(ie,Pe-P*.5+(M+.5)*P/12,2.49,le(.021),.027,.366,.1);if(se<0){for(let M=0;M<3;M++){x(c,Pe,.85+M*.5,le(-.77),P,.052,.77);for(let N=0;N<14;N++){const ee=Pe-P*.48+(N+.45)*P*.96/14,te=.14+is()*.291;z&&M===2?A(ee,2.2,le(-.59),.53):x([h,c,l,r][N%4],ee,.88+M*.5+te/2,le(-.75),P*.048,te,.27)}}if(z){T(Pe+.37,1.61,le(.049),1.42,.23,"S L E U T E L S","","#ffdd9e");for(let M=0;M<17;M++)x(l,Pe-P*.373,2.66-M*.111,le(.119),P*.27,.103,.08,.17);T(Te,1.75,le(-.026),.68,.22,"GESLOTEN","#741c14","#fff7cf"),E(Te+.77,2.23,le(.474))}else{for(let M=0;M<19;M++)x(M%2?c:f,w-Z*.436+(M+.5)*Z*.872/19,2.61,le(.479),Z*.872/19,.048,1.034,-.3);x(c,w,2.36,le(.968),Z*.88,.207,.054)}}else for(let M=0;M<20;M++)x(l,Pe,2.6-M*.097,le(.074),P,.091,.102,.15)}for(const w of[-1,1]){const Z=w<0?183:171;for(const[K,Q,se]of[[-1.8,6.2,"DE HAVEN"],[4.35,6.1,"BOEKEN"],[10.45,6.1,"SLOTENMAKER"],[16.65,6.3,"CAFÉ  HET  ANKER"],[22.8,6,"BLOEMEN"],[29,6.4,"HOTEL"]])I(K,Q,w<0?se:e?K===22.8?"APOTHEEK":K===16.65?"DE  WIT":K===10.45?"HOTEL":K===29?"BAKKERIJ":"STAALSTRAAT":"STAALSTRAAT",Z,w);if(e)for(const[K,Q]of[[35.15,"MEUBELS"],[41.15,"OUDE BOEKEN"],[47.15,"DE  BRUG"],[79,"BRUGHUIS"],[85,"KOFFIE"],[91,"ATELIER"]])I(K,6,Q,Z,w);for(let K=0;K<(e?60:38);K++)x(K%3?a:r,K*.86-2,.055,Z+w*.943,.851,.11,.235);x(a,e?24:13,.029,Z+w*.442,e?52:33,.057,.79)}v(l,14,.458,181,.418,.916);for(const w of[.35,.58])v(c,14,w,181,.42,.092);for(const w of[.035,.28,.63,.916])v(l,14,w,181,.439,.041);for(let w=0;w<20;w++)v(h,14+.423*Math.cos(w*Fi/10),.846,181+.423*Math.sin(w*Fi/10),.01,.026);L(14,181,2.38,2.38);for(const[w,Z,K]of[[15.48,.32,181.6],[16.27,.32,181.6],[15.74,.966,181.53],[6.3,.32,172.5]]){x(c,w,Z,K,.716,.602,.682);for(const Q of[-1,1])x(l,w+Q*.263,Z,K,.052,.628,.708),x(c,w,Z+Q*.27,K,.754,.092,.742);x(c,w,Z,K-.357,.81,.083,.045,0,0,.626),L(w,K,2,1.87)}for(const w of e?[5.4,16.9,22.35,31]:[5.4,16.9,22.35]){const Z=w===31?181:172.64;for(const K of[-1,1]){y(l,w+.55*K,.365,Z,.335,.027),y(h,w+.55*K,.365,Z,.305,.008);for(let Q=0;Q<8;Q++)x(l,w+.55*K,.365,Z,.61,.006,.008,0,0,Q*Fi/8);x(l,w+.438*K,.615,Z,.044,.63,.05,0,0,K*.354)}x(l,w,.76,Z,.773,.048,.042),x(l,w,.53,Z,.8,.046,.052,0,0,.62),x(l,w-.32,.91,Z,.251,.075,.132),v(l,w+.343,1.04,Z,.026,.441,Fi/2),L(w,Z,2.87,.98)}for(const w of e?[1,88]:[1,26]){x(s,w,6.45,177,1,6,12.4);for(const Q of[-1,1])x(s,w,1.7,177+Q*5,1,3.54,2.16);x(l,w,3.49,177,1.2,.22,8.34);const Z=w+(w===1?-7:7),K=w===1?1:-1;for(const Q of[-3,-2,-1,0,1,2,3])v(l,Z,1.75,177+Q,.04,3.5);for(const Q of[.3,1.26,3.15])x(l,Z,Q,177,.091,.087,9);x(s,Z-K*1.35,5,177,.6,10,19);for(const Q of[-3,0,3]){x(l,Z-K*.97,1.77,177+Q,.18,3.34,2.1),x(Q===0?d:b,Z-K*.84,1.9,177+Q,.09,2.79,1.75);for(let se=0;se<5;se++)x(c,Z-K*.78,.54+se*.645,177+Q,.04,.063,1.88)}for(let Q=0;Q<5;Q++)x(a,w,3.41,174+Q*1.52,1.33,.16,.098)}if(e)for(const w of[165,189])for(const Z of[49.94,76.19]){x(s,Z,7,w,.45,14,12.5);for(let K=0;K<5;K++)for(let Q=0;Q<4;Q++){const se=Z>70?-1:1;x(l,Z+se*.25,1.9+Q*3.25,w-4.75+K*2.4,.15,2.1,1.3),x((K+Q)%4===0?b:d,Z+se*.35,1.9+Q*3.25,w-4.75+K*2.4,.08,1.86,1.18),x(f,Z+se*.4,1.96+Q*3.25,w-4.75+K*2.4,.08,.065,1.22),x(f,Z+se*.4,1.96+Q*3.25,w-4.75+K*2.4,.08,1.88,.059)}}const k=new Xt,V=new Xt,H=new Xt,X=new Xt,j=new Xt;if(e){let w=function(z,ie,Te,Pe,P,M,N,ee,te=0){const J=new rt(new wi(M,N,ee),ie);J.position.set(Te,Pe,P),J.rotation.z=te,J.castShadow=J.receiveShadow=!0,z.add(J)};et.add(k,V,H,X,j);const Z=t(4,16753956,.75,.22),K=t(4,15023654,.77,.24),Q=new wn({emissive:2686873,emissiveIntensity:2.55}),se=new wn({emissive:16723475,emissiveIntensity:4.4});x(l,22.2,3.74,171.92,.1,.1,2.4);for(const z of[1,-1])x(Q,22.2,3.16,172.77,.17,z===1?.37:1.15,z===1?1.15:.37),x(Q,22.2,3.16,172.77,z===1?.37:1.15,z===1?1.15:.37,.17);Ht(22.2,3.16,172.85,2.4,3342261,.46);for(const z of[23.9,32.4,51.7]){x(o,z,.42,172.29,1.52,.81,.99),x(l,z,.84,172.29,1.59,.094,1.09);for(const ie of[-.54,.54])x(h,z+ie,.44,172.79,.084,.81,.055);T(z,.44,172.805,.63,.36,"+","#9b2211","#ffffff","Arial",0),L(z,172.3,2.48,2.01)}for(const z of[-1,1])for(const ie of[-1,1])x(Z,35+z*.47,4,172.57+ie*.47,.147,8,.147);for(let z=0;z<8;z++)x(Z,35,z+.5,173.04,.115,1.36,.108,0,0,z%2?.76:-.76),x(l,35,z,172.57,1.12,.15,1.1);for(const z of[7.47,8.29])x(Z,37.57,z,174.78,8.55,.18,.58,0,-.69);for(let z=-1;z<7;z++)x(Z,35+z*.772,7.88,172.66+z*.632,.121,1.22,.11,0,-.69,z%2?.83:-.83);x(se,35,8.56,172.57,.28,.22,.28);for(const z of[34,76]){const ie=z===34?173.8:174.48;x(l,z,.76,ie,.55,1.52,.45),x(Z,z,1.34,ie,.7,.56,.58);for(const Te of[-.2,.2])x(l,z+Te,1.35,ie,.12,.55,.586,0,0,-.32);v(se,z,1.69,ie,.135,.18),Ht(z,1.75,ie,1.19,16737315,.78),T(z,1.01,ie+.24,.49,.21,z===34?"KRAAN":"BRUG","#14191e","#fff4ad","Arial",0)}H.position.set(39,5.3,176),X.position.set(39,7.4,176);for(const z of[-1,1])w(X,l,z*.95,-1,0,.045,2,.045),w(H,l,0,-.48,z*.73,2.8,.22,.2),w(H,Z,z*1.03,0,0,.144,1.19,1.87);w(H,c,0,0,0,2.67,1.09,1.8);for(let z=0;z<5;z++)w(H,l,0,-.46+z*.217,0,2.69,.035,1.815);const le=t(5,1655125,.28,.49,1.18);x(le,65,-1.23,177,21,.14,142),x(r,86,-.48,177,24,.96,119),x(s,51,-.85,177,10,1.68,119);for(const z of[-1,1]){for(let ie=0;ie<7;ie++){const Te=177+z*(11+6*ie);x(ie%2?s:n,z===1?79:51,5.5,Te,6,11+ie%3*1.2,6);for(let Pe=0;Pe<3;Pe++)for(const P of[-1.6,0,1.6])x((Pe+ie+P)%3===0?b:d,z===1?75.94:54.04,2+Pe*3,Te+P,.12,1.85,1.16)}for(const ie of[55.72,74.28]){for(let Te=0;Te<9;Te++){const Pe=177+z*(3.25+1.52*Te);v(l,ie,.49,Pe,.067,1),x(l,ie,.96,Pe+.76*z,.093,.092,1.56)}v(l,ie,1.96,177+z*3.1,.105,3.92),v(h,ie,3.5,177+z*3.1,.246,.13),v(_,ie,3.85,177+z*3.1,.202,.6),v(l,ie,4.23,177+z*3.1,.325,.16),Ht(ie,3.83,177+z*3.1,2.3,16764040,.85)}}k.position.set(74,0,177),V.position.set(74,6.95,177),w(k,c,-9,-.15,0,18,.3,6);for(let z=0;z<36;z++)w(k,a,-.24-z*.5,.004,0,.018,.01,6);for(const z of[-1,1]){x(f,74,3.64,177+z*3.19,.51,7.28,.45),x(l,74,6.94,177+z*3.19,.77,.74,.57);for(let ie=0;ie<12;ie++)w(k,f,-.42-ie*1.54,.57,z*2.88,.085,1.14,.093);for(const ie of[.26,.63,1.12])w(k,ie===1.12?o:f,-9,ie,z*2.88,18,.083,.086);w(V,f,-1.9,0,z*3.16,10,.42,.3),w(V,o,2.32,0,z*3.16,1.73,1.04,.62),w(j,l,55,.62,177+z*2.7,.16,1.24,.16)}for(const z of[6.43,7.22])x(f,74,z,177,.29,.26,6.77);T(73.72,6.85,177,4.3,.51,"GROENBURGWAL","#17232b","#e3dfc5","Georgia",-Fi/2),w(j,f,55,1,177,.123,.27,5.52);for(let z=0;z<7;z++)w(j,K,55,1,174.6+z*.8,.133,.28,.44)}for(const w of[V,k,j,H,X]){const Z=new Map;for(const K of[...w.children])K instanceof rt&&(K.updateMatrix(),Z.has(K.material)||Z.set(K.material,[]),Z.get(K.material).push(K.geometry.applyMatrix4(K.matrix)),K.removeFromParent());for(const[K,Q]of Z){const se=new rt(Ud(Q),K);se.receiveShadow=se.castShadow=!0,w.add(se),Q.forEach(le=>le.dispose())}}for(const[w,Z]of m){const K=new rt(Ud(Z),w);K.castShadow=w!==u&&w!==b&&w!==_,K.receiveShadow=!0,et.add(K),Z.forEach(Q=>Q.dispose())}const re=new ji(e?384:640,e?240:400,{type:_i}),q=new Qt,me=t(2,10197147,.62,0,.48),ge=new je;me.onBeforeCompile=w=>{w.uniforms.street={value:re.texture},w.uniforms.viewport={value:ge},w.fragmentShader=`uniform sampler2D street;uniform vec2 viewport;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 coord=gl_FragCoord.xy/viewport;coord.y=1.-coord.y;
 vec3 dn=normal-geometryNormal;
 float facing=1.-max(0.,dot(normal,normalize(vViewPosition)));
 float damp=1.-smoothstep(.17,.5,roughnessFactor);
 vec2 uv=coord+dn.xy*vec2(.045,.126);
 vec3 refl=texture2D(street,uv).rgb*.5+texture2D(street,uv+vec2(.002,-.008)).rgb*.25+texture2D(street,uv-vec2(.002,-.008)).rgb*.25;
 outgoingLight+=min(refl,vec3(3.))*damp*(.04+pow(facing,2.)*.55);
 #include <opaque_fragment>`)};const Ce=new pn(e?66:48,18);i[2].map.repeat.set(e?22:16,6),i[2].normalMap.repeat.set(e?22:16,6),i[2].roughnessMap.repeat.set(e?22:16,6);const Ee=new rt(Ce,me);Ee.rotation.x=-Fi/2,Ee.position.set(e?23:13,0,177),Ee.receiveShadow=!0,et.add(Ee);function De(w,Z,K,Q,se,le){const z=new Nc(Q,se,le,2);return z.position.set(w,Z,K),et.add(z),z}function Je(w,Z,K,Q,se,le,z,ie,Te){const Pe=new zf(z,ie,18,Te,.52,1.85);return Pe.position.set(w,Z,K),Pe.target.position.set(Q,se,le),Pe.castShadow=!0,Pe.shadow.mapSize.set(512,512),Pe.shadow.bias=-2e-4,Pe.shadow.normalBias=.018,et.add(Pe,Pe.target),Pe}const ht=Je(14,1.53,180.95,12.3,1.2,182.4,16750650,22,1.47),ne=Je(9.8,4.7,178.4,10.6,1.37,182.76,16768943,48,1.24),ce=Je(0,0,0,0,0,0,16774095,0,.445),Ae=De(0,1,0,16758369,0,9);De(14,1.57,180.94,16742694,9,5.6),De(13.71,.59,180.36,13919785,.63,1.33),De(8.92,2.19,182.37,16758880,3.1,3.22);for(const w of e?[11.31,17.42]:[5.1,11.31,17.42,23.48])De(w,2.21,183.43,16759143,5,3.5);De(22,2.96,175,9423615,42,12),De(4,2.3,176,8836863,26,10),e&&(De(21.3,2.7,172.6,5569971,19,7),De(35.4,4,174,16759648,51,10),De(54,4,178,16750906,61,11),De(76,3.8,177,16764293,60,11));const Xe=new Ga(11652351,.82);Xe.position.set(-5,9,-3),et.add(Xe,new Bp(12114687,11109239,.58));const Ne=M0(!0);let at=0,Vt=-1;return(w,Z,K=0,Q=-1,se=0)=>{if(e){const z=Bt.smoothstep(K,0,1)*1.32;if(k.rotation.z=-z,V.rotation.z=-z,H.position.y=Q<0?5.3:Math.max(.63,5.3-9*Q*Q),X.scale.y=1+(5.3-H.position.y)/1.9,j.position.y=se>=5?-3:0,g.x>19){const ie=Math.min(77,g.x+3);ne.position.set(ie,6.1,177),ne.target.position.set(ie,0,177),ne.color.setHex(11853055)}}Ne(w),ht.intensity=25+Math.sin(23*w)*4+Math.sin(w*37)*3;const le=xe.getWorldDirection(new D);ce.position.copy(xe.position),ce.target.position.copy(xe.position).add(le),ce.intensity=g.light?69:0,Ae.position.copy(xe.position).addScaledVector(le,.72),Ae.intensity=Z*48,Be.getDrawingBufferSize(ge),Be.info.reset(),Be.shadowMap.needsUpdate=!0,(!e||at++%2===0||Math.abs(Vt-w)>.035||q.quaternion.angleTo(xe.quaternion)>.09||q.position.x!==xe.position.x)&&(Vt=w,q.copy(xe,!1),q.position.y=-xe.position.y,q.rotation.set(-xe.rotation.x,xe.rotation.y,-xe.rotation.z,"YXZ"),Ee.visible=!1,Be.setRenderTarget(re),Be.render(et,q),Be.setRenderTarget(null),Ee.visible=!0),Be.render(et,xe)}}const qi=[{name:"Sürü",walk:5,sprint:7.5,first:6,batch:6,gap:.56,rest:2.1,speed:4.15,damage:12,cap:15,force:1,kick:1,tempo:1,delay:[.169,.65,.085],power:[58,174,34]},{name:"Darbe",walk:5,sprint:7.5,first:3,batch:3,gap:1.04,rest:2.45,speed:3.55,damage:35,cap:9,force:1.49,kick:1.6,tempo:.83,delay:[.28,.87,.145],power:[78,252,48]},{name:"Hücum",walk:6.25,sprint:9,first:9,batch:9,gap:.32,rest:.67,speed:5.3,damage:7,cap:21,force:.95,kick:.68,tempo:1.14,delay:[.116,.44,.058],power:[61,185,39]}],au=qi[0],Dt=1/60,ms=(i,e,t)=>Math.max(e,Math.min(t,i)),Cn=(i,e)=>Math.hypot(i-g.x,e-g.z),FM=["Staalstraat","Vitrin","Eczane","Vinç","Rıhtım","Groenburgwal","Karşı kıyı"],Xa=[12,41,71,61,44,0,9],T0=[[2,176.6],[18,177],[21,174],[34,174.8],[53,177],[76,175.6],[77,177]],w0=()=>({seed:0,t:0,phase:0,age:0,checkpoint:0,savedAt:-9,kills:0,shots:0,trigger:-10,hit:"",marker:0,angle:0,hurt:0,immune:0,flash:0,held:!1,queued:!1,step:0,walking:!1,rifle:!1,bell:0,rang:!1,load:-1,crushed:0,wave:0,release:0,lift:0,won:!1,caption:"",speaker:"",until:0,serial:0}),O=w0(),Ct=[],Vi=[],Pa=[];let Wn=zn(0);const Gt=(i,e=g.x,t=g.z,n=0,s="")=>Pa.push({type:i,x:e,z:t,value:n,part:s});function os(i,e,t=3.6){O.speaker=i,O.caption=e,O.until=O.t+t,Gt("radio")}function tf(i,e,t){const n=i===3,s=i===1||!n&&Wn()<.69;return{kind:i,x:e,z:t,id:++O.serial,look:Math.floor(Wn()*4),yaw:Math.atan2(g.x-e,g.z-t),hp:n?380:i===1?96:100,speed:n?2.45:s?3.7+Wn()*.91:1.75,age:0,action:"idle",part:"",stun:0,wait:0,hit:!1,door:0}}function mi(i,e){i.action!==e&&(i.action=e,i.age=0,i.hit=!1)}function OM(){const{seed:i,phase:e,t,kills:n,shots:s,rifle:r,rang:a,crushed:o}=O;return{seed:i,phase:e,t,kills:n,shots:s,rifle:r,rang:a,crushed:o,stock:[...g.stock],mag:[...g.mag]}}function Vl(i,e){Ct.length=Pa.length=Vi.length=0,Kt.clear(),Object.assign(O,w0(),{seed:i});for(let r=0;r<3;r++)Object.assign(wt[r],{cap:[12,6,36][r],kick:[.032,.094,.016][r],load:[1.17,2.1,1.37][r],delay:au.delay[r]});const t=e?.phase??0,[n,s]=T0[t===2?1:t===3?2:t===5?4:0];Object.assign(g,{x:n,z:s,y:1.68,yaw:-1.58,pitch:-.035,gun:0,run:0,hp:100,energy:100,kick:0,cool:0,reload:0,mag:[12,6,0,0],stock:[96,26,0,0],aim:!1,shoot:!1,light:!1}),Wn=zn(i),Vi.push(tf(4,20.53,171.7),tf(5,21.32,171.7)),e&&(Object.assign(O,{kills:e.kills,shots:e.shots,t:e.t,rifle:e.rifle,rang:e.rang,crushed:e.crushed,load:t===5?5:-1}),g.stock=[...e.stock],g.mag=[...e.mag],g.gun=e.rifle?2:0,t===5&&Vi.forEach((r,a)=>{r.x=55+a,r.z=177+a})),ou(t,!!e)}function ou(i,e=!1){O.phase=i,O.age=O.wave=0,Wn=zn(O.seed*17389+i*237163>>>0),O.release=i===5?.1:.01,[2,3,5].includes(i)&&(O.checkpoint=i,O.savedAt=O.t,e||(g.hp=Math.min(100,g.hp+30),g.stock[0]+=24,g.stock[1]+=6,i===5&&(g.stock[2]+=72)),Gt("save")),i===0&&os("DAAN  /  TELSİZ","Kuledeyim. Merdivenler dolu, aşağı inemiyorum.",4),i===1&&Gt("glass",16,172),i===2&&os("ADA  /  ECZANE","Piet yaralı. Sargıyı bitirene kadar onları tut!"),i===3&&os("PIET","Vinçte polis tüfeği var. Kasayı üzerlerine indir!"),i===4&&os("ADA","Köprünün frenini açıyorum. Rıhtımı koru!"),i===5&&(os("PIET","Koş! Kırmızı kol karşı kıyıda.",2.6),Gt("bell")),i===6&&(O.lift=.001,Gt("lift"),O.hurt=0,g.yaw=Math.PI/2,g.pitch=.085,g.aim=!1)}function nf(i){i===2&&!O.rifle||g.gun===i||i<0||i>3||($a(i),g.cool=.115,O.trigger=-8,O.held=O.queued=!1)}function Qo(){return O.phase===5&&Cn(76,175.6)<3.05&&g.x>74.5&&Vi.every(i=>i.x>74)?"Köprüyü kaldır":O.phase===3&&!O.rifle&&Cn(34,174)<3.3?"Taarruz tüfeğini al":O.phase===3&&O.rifle&&O.load<0&&O.age>4.6&&Cn(34,174)<3.6?"Yükü indir":!O.rang&&O.phase===3&&Cn(31,181)<2.5?"Bisiklet zilini çal":""}function Jd(){const i=Qo();if(i){if(i==="Köprüyü kaldır"){ou(6);return}if(i==="Bisiklet zilini çal"){O.rang=!0,O.bell=6,Gt("bike",31,181);for(let e=0;e<4;e++)xa(26+e*.66,171.6,1,0)}else O.rifle?(O.load=0,Gt("drop",39,176)):(O.rifle=!0,g.mag[2]=36,g.stock[2]=216,nf(2),Gt("gun"))}}function zM(){return O.phase===3&&O.rifle&&O.load<0&&O.age<=4.6?"Yükün altındaki kepengi izle.":O.phase===2&&O.age>=Xa[2]&&g.x<17?"Ada ile Piet’in yanına dön.":O.phase===1&&O.age>=Xa[1]&&!Ct.some(i=>i.hp)?"Eczaneye yaklaş.":O.phase===4&&g.x<48?"Ada ve Piet’le rıhtıma koş.":["Eczanenin yeşil ışığına ilerle.","Vitrinden çıkanları durdur.","Ada, Piet’i sararken eczaneyi savun.",O.rifle?O.load<0?"Sürüyü vincin yüküyle ez.":"Rıhtıma geçit aç.":"Sarı vincin yanındaki tüfeği al.","Köprü açılana kadar rıhtımı savun.","Karşı kıyıya koş ve köprüyü kaldır.",O.won?"Ada ve Piet güvende.":"Sürüyü geride bırak."][O.phase]}function xa(i,e,t,n){const s=tf(t,i,e);s.wait=n,s.action="emerge",Ct.push(s)}const BM=[5,10,16,22,28,34,40,46,51];function HM(){const i=O.phase,e=O.wave++;if(i===5){for(let f=0;f<23;f++)xa(39-f%6*1.13,175+f%5*1.04,1,0);O.release=1/0;return}const t=[0,10,16,14,10][i],n=[2,1,3,2,2,4,1,2,3,1][e%10],s=i>=3&&e%3===1,r=BM.filter(f=>Math.abs(g.x-f)<7.1);let a=r[Math.floor(Wn()*r.length)]||51,o=Wn()<.5?171.74:182.21;if((a===22||a===34)&&(o=182.21),(a===16||a===10)&&(o=171.74),Ct.some(f=>f.wait>0&&Math.abs(f.x-a)<2&&Math.abs(f.z-o)<2)){const f=r.find(u=>u!==a&&!Ct.some(d=>d.wait>0&&Math.abs(d.x-u)<2));f&&(a=f)}const c=i===3&&e===0,l=i===1&&e===0?.36:i===1&&e===1?2.45:i===1&&e===2?3.7:i===1&&e===3?4.7:5.29+Wn()*.46;e===0&&i===1&&(a=16,o=171.74),c&&(a=40,o=171.74);for(let f=0;f<n;f++){const u=f===0&&s?3:Wn()<.58?1:Wn()<.1?0:2;xa(a+(f-(n-1)/2)*.79,o,u,l+f*.22),Ct[Ct.length-1].door=a}(e===(i===4?5:4)||e===8)&&(i===4?xa(51,e===5?166:188,1,0):xa(Math.max(1,g.x-9.4),175.3+Wn()*3.5,1,0)),Gt("rush",a,o);const h=Xa[i]-7.45;O.release=e+1>=t?1/0:h*(e+1)/(t-1)+Wn()*.21-(i===3&&e===0?.37:i===4&&e===4?.64:0)}const GM=i=>[1.64,1.51,1.55,1.74][i.kind];function A0(i,e,t){i.hp=0,i.part=e,i.strike={gun:t,dx:-Math.sin(g.yaw),dz:-Math.cos(g.yaw),velocity:i.action==="run"?i.speed:0},mi(i,"die"),i.age=.033,O.kills++,Gt("death",i.x,i.z,i.kind,e)}function VM(){const i=g.gun,e=i===1,t=i===3;O.shots++,O.trigger=O.t,O.flash=t?0:1,Gt("shot",g.x,g.z,i);let n=0;const s=-Math.sin(g.yaw),r=-Math.cos(g.yaw);for(const a of Ct.filter(o=>o.hp).sort((o,c)=>Cn(o.x,o.z)-Cn(c.x,c.z))){const o=a.x-g.x,c=a.z-g.z,l=o*s+c*r,h=o*r-c*s;if(l<0||l>(t?2.1:e?14:40))continue;const f=g.y+Math.tan(g.pitch+g.kick)*l,u=GM(a),d=(a.kind===3?.34:.27)+(e?Math.min(.86,.06+l*.116):t?.23:0);if(Math.abs(h)>d||f<0||f>u+.17)continue;if(a.wait>0){for(const m of Ct)m.door===a.door&&m.z===a.z&&m.wait>0&&(m.wait=Math.min(.12,m.wait));Gt("drop",a.x,a.z);continue}const b=Math.abs(h)<.16&&Math.abs(f-u)<.165;if(!b&&f>u-.12&&!e&&!t)continue;const _=b?"Head":f<u*.49?h>0?"RightLeg":"LeftLeg":Math.abs(h)>.204&&!e?h>0?"RightArm":"LeftArm":"Chest";if(a.hp=Math.max(0,a.hp-(t?74:au.power[i])*(b?3.5:_==="Chest"?1:.86)*(e&&l>8?.48:1)),a.part=_,a.hp?(mi(a,"hit"),a.age=.024):A0(a,_,i),a.stun=.022,(!n||!a.hp)&&(O.hit=a.hp?b?"head":"hit":b?"fatal":"kill"),O.marker=.19,Gt("impact",a.x,a.z,Math.min(u,f),_),++n>=(e?5:1))break}}function WM(){O.held=O.queued=!0}function jM(i){if(i.wait>0&&i.hp){i.wait-=Dt,i.yaw=i.z<177?0:Math.PI,mi(i,"attack"),i.age=(i.age+Dt)%1.03,i.wait<=0&&(Gt("glass",i.x,i.z),mi(i,"run"));return}if(i.stun>0){i.stun-=Dt;return}if(i.age+=Dt,!i.hp)return;if(O.phase===6&&(i.x>56&&i.x<74&&(i.x=55.8),i.x>=55)){mi(i,"attack"),i.age>1&&(i.age=0);return}const e=O.bell>0&&i.x>28,t=O.phase===6?55.5:e?31:g.x,n=e?181:g.z;let s=t-i.x,r=n-i.z;i.x<55&&t>56&&(r=ms(n,175,179)-i.z),(i.z<171.4||i.z>182.65)&&i.x>49&&(s=51-i.x);const a=Math.hypot(s,r)||.001;if(i.action==="attack"){!i.hit&&i.age>=.52&&(i.hit=!0,!e&&Cn(i.x,i.z)<1.56&&O.immune<=0&&O.phase!==6&&(g.hp=Math.max(0,g.hp-(i.kind===3?23:12)),O.hurt=.5,O.immune=.45,O.angle=g.yaw-Math.atan2(g.x-i.x,g.z-i.z),Gt("ouch"))),i.age>1.16&&mi(i,"run");return}if(i.action==="hit"&&i.age<.18)return;if(i.yaw=Math.atan2(s,r),a<1.17){mi(i,"attack"),Gt("swipe",i.x,i.z);return}mi(i,i.speed>=3?"run":"walk");const o=Dt*(O.phase>=5?5.8:i.speed)*(O.bell>0?1.32:1);i.x+=s/a*o,i.z+=r/a*o;for(const c of Ct){if(i===c||!c.hp||c.wait>0)continue;const l=i.x-c.x,h=i.z-c.z,f=l*l+h*h;if(f<.59&&f>1e-5){const u=(.77/Math.sqrt(f)-1)*.19;i.x+=l*u,i.z+=h*u}}i.x>55&&(i.z=ms(i.z,174.59,179.41)),O.phase===6&&(i.x=Math.min(55.8,i.x))}function XM(){Vi.forEach((i,e)=>{i.age+=Dt;let[t,n]=O.phase<2?[20.6+e*.87,171.95]:O.phase===2?[23.42+e*.81,171.61]:O.phase===3?[31.95+e*.86,171.61]:O.phase===4?[53+e*.93,178.6]:[77.5+e*.32,177.64+e*.94];if(O.phase===4&&i.x<40&&(n=179),O.phase===5&&i.x<74&&(n=176.44+e*1.1),Math.hypot(t-i.x,n-i.z)<.17){mi(i,"idle"),i.yaw=O.phase>=5?-1.98:.7;return}mi(i,"run"),i.yaw=Math.atan2(t-i.x,n-i.z),i.x+=Math.sin(i.yaw)*Dt*8.15,i.z+=Math.cos(i.yaw)*Dt*8.15})}function qM(){if(g.hp<=0||O.won)return;O.t+=Dt,O.age+=Dt,O.hurt-=Dt,O.marker-=Dt,O.immune-=Dt,O.flash=Math.max(0,O.flash-14*Dt);const i=g.run,e=O.shots;if(O.phase<6){g.shoot=O.queued||O.held&&g.gun===2,Hc(Dt,VM,au),(O.shots!==e||g.reload)&&(O.queued=!1),g.gun!==3&&!g.mag[g.gun]&&!g.cool&&xs(),O.walking=i!==g.run,g.run>O.step+3.46&&(O.step=g.run,Gt("foot")),g.x=ms(g.x,2,[10,22,28.5,49,55,80][O.phase]),g.z=ms(g.z,g.x>55&&g.x<74.3?174.48:172.33,g.x>55&&g.x<74.3?179.52:181.74);for(const[t,n,s]of[[14,181,.83],[15.86,181.6,.96],[34,173.8,.64],[35,172.57,1.08],[23.9,172.29,1],[32.4,172.29,1],[51.7,172.29,1],[76,174.48,.67],[39,176,O.load>=.72?1.69:0]]){const r=Cn(t,n);r<s&&r>.001&&(g.x=t+(g.x-t)*s/r,g.z=n+(g.z-n)*s/r)}if(O.load>=0&&(O.load+=Dt,O.load>=.72&&O.load<.72+Dt)){Gt("slam",39,176);for(const t of Ct)t.hp&&Math.hypot(t.x-39,t.z-176)<5.4&&t.wait<.5&&(A0(t,"Chest",1),O.crushed++);g.stock[2]+=54}O.bell=Math.max(0,O.bell-Dt),O.phase===0?(O.age>=4.2&&O.age<4.2+Dt&&os("POLİS","Daan, beni duyuyor musun? Staalstraat’tayım.",3.65),O.age>=8.4&&O.age<8.4+Dt&&(os("ADA  /  SOKAKTAN","Memur bey! Eczanedeyiz.",3),Gt("bell"))):O.age>=O.release&&Ct.filter(t=>t.hp).length<18&&HM(),O.phase<5&&O.age+1e-8>=Xa[O.phase]&&Ct.every(t=>!t.hp)&&(O.phase!==3||O.load>=.72)&&g.x>=[0,15,17,31,48][O.phase]&&ou(O.phase+1)}else O.lift=ms((O.age-.78)/3.65,0,1),O.age>3.9&&O.age<3.9+Dt&&os("PIET","İkimiz de geçtik. Kardeşini bulalım.",3.7),O.age>=9-1e-8&&(O.won=!0,Gt("finish"));for(const t of Ct)jM(t);for(let t=Ct.length-1;t>=0;t--)Ct[t].hp===0&&Ct[t].age>3&&Ct.splice(t,1);XM()}const KM=[11963236,5674897,8227240,11423828],YM=[16770775,11965304,14921099,9856601];class Zd extends nu{scale;clothes=[];hair;wound;constructor(e){super(e),this.scale=this.root.scale.clone(),!(e>=4)&&(this.root.traverse(t=>{t instanceof Ic&&(t.material=t.material.clone(),this.clothes.push(t.material))}),this.hair=new rt(new Pr(.111,10,7,0,Math.PI*2,0,1.66),new wn({color:2236188,roughness:.98})),this.hair.position.set(0,.122,.003),this.bones.Head.add(this.hair),this.wound=new rt(new Pr(.061,8,6),new wn({color:5311752,roughness:.6})),this.bones.Spine2.add(this.wound))}dress(e){if(e.kind>=4)return;const t=e.look;this.root.scale.copy(this.scale).multiply(new D(e.kind===3?1.26:.96+.032*t,.98+t*.014,1));for(const n of this.clothes)n.color.set(/head|skin/i.test(n.name)?YM[t]:KM[t]),e.kind===0&&n.color.setRGB(1.63,2.1,2.1);this.hair.visible=t!==1,this.hair.scale.set(1,t===3?1.28:.89,1.13),this.hair.material.color.set([2497819,0,6574916,3483931][t]),this.wound.position.set(t%2?.103:-.093,.066,.132),this.wound.scale.set(.8,1+t*.36,.53)}}function $M(){const i=[],e=new Map;for(let c=0;c<6;c++)for(let l=0;l<[2,23,4,3,1,1][c];l++){const h=new Zd(c);h.hide(),i.push(h)}const t=new Map,n=new wn({color:8556955,metalness:.61,roughness:.43}),s=new wi(1,1,1);function r(c,l){const h=new Xt;for(let f=0;f<13;f++){const u=new rt(s,n);u.scale.set(3.14,.046,.048),u.position.y=.12+f*.19,h.add(u)}for(const f of[-1.52,0,1.52]){const u=new rt(s,n);u.scale.set(.044,2.5,.052),u.position.set(f,1.25,0),h.add(u)}return h.position.set(c,0,l<177?172.19:181.74),et.add(h),h}const a=bs.rifle.scene.getObjectByName("Magazine"),o=new Xt;for(const[c,l,h,f]of[[0,0,.49,.136],[.45,.025,.52,.06],[-.34,0,.235,.097],[-.04,-.134,.096,.2],[.13,-.101,.125,.18],[.06,.099,.203,.07]]){const u=new rt(new wi(h,f,.086),n);u.position.set(c,l,0),o.add(u)}return o.position.set(33.64,1.96,174.12),o.rotation.z=.16,et.add(o),c=>{const l=Ct.concat(Vi);for(const[h,f]of e)l.includes(h)||(f.hide(),i.push(f),e.delete(h));for(const h of t.values())h.visible=!1;o.visible=O.phase===3&&!O.rifle&&!!a;for(const h of l){let f=e.get(h);if(!f){const u=i.findIndex(d=>d.kind===h.kind);f=u<0?new Zd(h.kind):i.splice(u,1)[0],f.dress(h),e.set(h,f),f.pose(h.x,h.z,h.yaw,"idle",0,.18)}if(h.wait>0&&h.hp){const u=h.door,d=u+"/"+h.z;t.has(d)||t.set(d,r(u,h.z));const b=t.get(d);b.visible=!0,b.position.y=.026*Math.abs(Math.sin(h.age*9))+2.45*Bt.smoothstep(.35-h.wait,0,.35)}f.pose(h.x,h.z,h.yaw,h.action,h.age,c,h.part,h.strike)}}}const dt=i=>document.getElementById(i),qa=new URLSearchParams(location.search),aa=qa.has("capture")&&qa.has("debug"),ec="songece.staalstraat.v1",JM=()=>qa.has("seed")?Number(qa.get("seed"))>>>0:crypto.getRandomValues(new Uint32Array(1))[0];function ZM(){try{const i=JSON.parse(localStorage.getItem(ec)||"null");if(i&&[2,3,5].includes(i.phase)&&i.mag.length===4&&i.stock.length===4)return i}catch{}}async function QM(i,e){document.body.classList.add("his","story"),document.title="III · Staalstraat — Son Gece Amsterdam",et.clear(),dt("over").textContent="HİKÂYE   /   BÖLÜM  03",dt("corner").lastElementChild.textContent="STAALSTRAAT   /   02:41",dt("options").replaceChildren();for(const A of["direction","chapter","bar","danger"]){const E=document.createElement("div");E.id=A,dt("hud").append(E)}const[t]=await Promise.all([S0(),Qf(A=>dt("result").textContent="Staalstraat hazırlanıyor   "+Math.round(100*A)+"%",!0)]),n=E0(t,!0),s=iu(),r=$M();"speechSynthesis"in window&&speechSynthesis.getVoices();let a="ready",o=0,c=0,l=0,h=0,f=0,u=0,d=performance.now();function b(){return{...O,mode:a,x:g.x,z:g.z,hp:g.hp,yaw:g.yaw,pitch:g.pitch,kick:g.kick,gun:g.gun,ammo:[...g.mag],stock:[...g.stock],reload:g.reload,cool:g.cool,near:Qo(),people:Ct,friends:Vi,fps:f,calls:Be.info.render.calls,triangles:Be.info.render.triangles}}function _(){for(const{type:A,x:E,z:S,value:I,part:k}of Pa){if(A==="save"&&(localStorage.setItem(ec,JSON.stringify(OM())),Ge("pistol_mag_in")),A==="finish"&&(localStorage.setItem("songece.chapters",JSON.stringify({completed:[3],maps:["Staalstraat"],mag:g.mag,stock:g.stock,rifle:O.rifle})),localStorage.removeItem(ec)),A==="shot"){if(I===3){Ge("impact_stone_1",void 0,0,.5,.75);continue}Ge(I===1?["pump","pump1","pump12"][O.shots%3]:(I===2?"rifle_shot_":"pistol_shot_")+(1+O.shots%(I===2?4:3)),void 0,0,I===1?1.52:1.14,.96+Math.random()*.09),xc(I)}if(A==="impact"&&(Fr(new D(E,I,S),xe.getWorldDirection(new D),!0,k==="Head"),Ge("impact_flesh_1",void 0,0,.91),Ge("blood_splat_1",E,S,.88)),A==="death"&&(Xh(k==="Head"),Ge("zombie_death_"+(1+O.kills%3),E,S,.87)),A==="rush"&&Ge("zombie_run_1",E,S,1.36),A==="foot"&&Ge("step_stone_"+(1+Math.floor(g.run/3.5)%2),void 0,0,.54),A==="swipe"&&Ge("zombie_attack_1",E,S,1.23),A==="ouch"&&Ge("impact_flesh_1",void 0,0,1.52,.62),(A==="drop"||A==="gun")&&Ge("pistol_mag_in",void 0,0,1.5,.5),(A==="lift"||A==="slam")&&(Ge("impact_stone_1",void 0,0,2,.19),Xh(!1)),(A==="bell"||A==="bike")&&Ge("bell_toll",void 0,0,1.63,A==="bike"?2.9:.87),A==="glass"&&(vc(E,S),Ge("glass",E,S,1.2)),A==="radio"&&(Ge("pistol_mag_out",void 0,0,.36,1.65),!aa&&"speechSynthesis"in window&&Xi>0)){const V=speechSynthesis.getVoices().find(H=>H.lang.startsWith("tr"));if(V){speechSynthesis.cancel();const H=new SpeechSynthesisUtterance(O.caption);H.voice=V,H.lang="tr-TR",H.rate=1.1,H.pitch=O.speaker.startsWith("ADA")?1.22:O.speaker==="PIET"?.74:.99,H.volume=Xi,speechSynthesis.speak(H)}}}Pa.length=0,g.reload&&!h&&Ge("pistol_mag_out"),!g.reload&&h&&Ge("pistol_mag_in"),h=g.reload}function m(A){const E=O.phase===6,S=l!==O.shots;l=O.shots;const I=S&&g.gun!==3?1:O.flash;if(xe.position.set(g.x,g.y+.018*Math.cos(2*g.run),g.z),xe.rotation.set(g.pitch+g.kick,g.yaw,Math.sin(g.run)*.004,"YXZ"),E){const Ee=Bt.smoothstep(O.age,.48,3.88),De=Bt.smoothstep(O.age,3.6,6.2),Je=Bt.lerp;xe.position.set(Je(Je(g.x,80.14,Ee),75.24,De),1.68+1.93*Ee*(1-De),Je(Je(g.z,172.58,Ee),175.35,De)),xe.lookAt(Je(Je(55,71.2,Ee),77.66,De),Je(Je(1.59,6.88,Ee),1.33,De),Je(177,178.14,De))}xe.fov=g.aim?53:68,xe.updateProjectionMatrix(),r(A),su(A),n(O.t,I,O.lift,O.load,O.phase),E||s(O.t,S?.015:O.t-O.trigger,O.walking,I,A);const[k,V]=dt("task").children;k.textContent=O.t-O.savedAt<2.8?"✓ KAYDEDİLDİ":"03   /   "+FM[O.phase].toLocaleUpperCase("tr"),V.textContent=zM(),dt("hud").classList.toggle("safe",E),dt("health").children[1].textContent=String(g.hp),dt("energy").style.width=g.energy+"%",dt("ammo").innerHTML="<small>"+wt[g.gun].name+"</small>"+(g.gun===3?"":g.mag[g.gun]+" <span>/ "+g.stock[g.gun]+"</span>"),dt("bar").style.width=(O.phase>0&&O.phase<5?Math.min(1,O.age/Xa[O.phase])*100:0)+"%",dt("blood").style.opacity=String(Math.max(0,O.hurt)),dt("direction").style.transform="translate(-50%, -50%) rotate("+O.angle+"rad)",dt("direction").style.opacity=String(Math.max(0,O.hurt*2));const H=Ct.filter(Ee=>Ee.hp&&Ee.wait<1.6&&Cn(Ee.x,Ee.z)<10).sort((Ee,De)=>Cn(Ee.x,Ee.z)-Cn(De.x,De.z))[0],X=H?g.yaw-Math.atan2(g.x-H.x,g.z-H.z):0;dt("danger").hidden=O.phase>=5||!H||Math.cos(X)>.67,dt("danger").style.transform="translate(-50%, -50%) rotate("+X+"rad)",dt("cross").className=O.marker>0?O.hit:"",dt("action").textContent=Qo()?"[ E ]  "+Qo():g.reload?"Dolduruluyor…":g.gun!==3&&!g.mag[g.gun]&&!g.stock[g.gun]?"[ 4 ]  Levye":"",dt("toast").innerHTML=O.t<O.until?"<b>"+O.speaker+"</b>"+O.caption:"",dt("chapter").innerHTML=O.t<5.7?"<b>03  /  AMSTERDAM   ·   02:41</b>STAALSTRAAT":O.won?"<b>BÖLÜM 03   /   TAMAMLANDI   ·   ENTER  ›  MENÜ</b>İKİSİ DE GÜVENDE":"";const[j,re]=O.phase===3&&O.load>=0?[46,177]:T0[O.phase],q=dt("pointer"),me=new D(j,1.4,re).project(xe),ge=Math.atan2(g.x-j,g.z-re)-g.yaw,Ce=Math.abs(me.x)>.91||Math.cos(ge)<0;q.style.left=50+(Ce?Math.sin(ge)>0?-43:43:me.x*50)+"%",q.style.top=(Ce?49:ms(50-me.y*50-11,24,71))+"%",q.innerHTML=Cn(j,re)<3||O.phase===0||O.phase===6?"":"<b>"+(Ce?Math.sin(ge)>0?"‹":"›":"◇")+"</b><br>"+Math.round(Cn(j,re))+" m"}function p(){Kt.clear(),O.held=O.queued=g.shoot=g.aim=!1}function x(A=!1,E){p(),A||(yc(),E||localStorage.removeItem(ec),Vl(E?.seed??JM(),E),l=O.shots,h=c=0),a="play",o=performance.now(),dt("menu").hidden=!0,dt("hud").hidden=!1,Zf(),ds(g.x,g.z,g.yaw,!0),_(),bc(.1,1),aa||Be.domElement.requestPointerLock()?.catch(()=>{})}function v(A,E){const S=document.createElement("button");S.textContent=A,S.onclick=E,dt("options").append(S)}function y(A){a=A,p(),ds(g.x,g.z,g.yaw,!1),"speechSynthesis"in window&&speechSynthesis.cancel(),document.pointerLockElement&&document.exitPointerLock(),dt("menu").hidden=!1,dt("hud").hidden=!0,dt("options").replaceChildren();const E=ZM(),S=a==="pause",I=a==="lost";dt("title").innerHTML=S?"MOLA":I?"YAKALANDIN":"SON GECE<strong>AMSTERDAM</strong>",dt("result").textContent=S||I?"Staalstraat   /   "+O.kills+" öldürme":"03   ·   Staalstraat     /     02:41",S?v("DEVAM ET",()=>x(!0)):E&&v("KAYITTAN DEVAM",()=>x(!1,E)),v(E||S||I||localStorage.getItem("songece.chapters")?"BÖLÜMÜ TEKRARLA":"STAALSTRAAT’A GİR",()=>x()),v("HAYATTA KALMA",()=>location.assign("?scene=his")),v("AYARLAR",i),v("KÜNYE",e)}const T=()=>{a==="play"&&y(O.won?"ready":"pause")};onblur=T,document.onpointerlockchange=()=>{document.pointerLockElement||T()},onkeydown=A=>{if(!(A.repeat||document.querySelector("dialog[open]"))){if(a!=="play"){A.code==="Enter"&&!(document.activeElement instanceof HTMLButtonElement)&&(A.preventDefault(),dt("options").querySelector("button")?.click());return}if(A.code==="KeyP"||A.code==="Escape"){T();return}if(O.won&&A.code==="Enter"){y("ready");return}O.phase!==6&&(Kt.add(A.code),A.code==="KeyE"&&Jd(),A.code==="KeyF"&&(g.light=!g.light),A.code==="KeyR"&&xs(),/^Digit[1234]$/.test(A.code)&&nf(Number(A.code.slice(-1))-1))}},onkeyup=A=>Kt.delete(A.code),onwheel=A=>{if(a!=="play"||O.phase===6)return;const E=A.deltaY>0?1:3;let S=(g.gun+E)%4;S===2&&!O.rifle&&(S=(S+E)%4),nf(S)},onmousemove=A=>{if(a!=="play"||O.phase===6||!aa&&!document.pointerLockElement)return;const E=.0021*Number(localStorage.sensitivity??1)*(g.aim?.58:1);g.yaw-=A.movementX*E,g.pitch=ms(g.pitch-A.movementY*E,-1.43,1.43)},onmousedown=A=>{a!=="play"||O.phase===6||(!aa&&!document.pointerLockElement&&Be.domElement.requestPointerLock()?.catch(()=>{}),A.button===0&&WM(),A.button===2&&(g.aim=!0))},onmouseup=A=>{A.button||(O.held=!1),A.button===2&&(g.aim=!1)};function C(A,E=!0){if(a!=="play")return;for(c+=A;c>=Dt-1e-8;)qM(),_(),c-=Dt;const S=Ct.filter(I=>I.hp&&Cn(I.x,I.z)<10).length;ds(g.x,g.z,g.yaw,!0),bc(O.phase===6?.06:ms(S*.16+(O.t-O.trigger<1?.29:0),.04,1),1),E&&m(A),g.hp||y("lost")}function L(A){a==="play"&&!O.won&&(u++,A-d>=1e3&&(f=u*1e3/(A-d),u=0,d=A),C(Math.max(0,Math.min(.15,(A-o)/1e3)))),o=A,requestAnimationFrame(L)}dt("result").textContent="Işıklar ve karakterler hazırlanıyor…",Vl(32),g.yaw=-2.06,Pa.length=0;for(let A=0;A<4;A++)Ct.push({...Vi[0],x:8+A,z:177+A,kind:A,look:A});xc(0),Fr(new D(10,1,177),new D(1,0,0),!0,!0),vc(10,177),await Be.compileAsync(et,xe);for(const A of[2,1,3,0])g.gun=A,m(.016);yc(),Ct.length=0,m(.016),y("ready"),aa?Object.assign(window,{advance:C,render:m,p:g,begin:Vl,s:O,people:Ct,friends:Vi,interact:Jd}):requestAnimationFrame(L),qa.has("debug")&&Object.assign(window,{snapshot:b}),addEventListener("resize",()=>m(.016))}const tc=Bt.clamp;let yi=zn(43);const R0=()=>({t:0,profile:0,wave:1,kills:0,shots:0,hit:"",hitLeft:0,hurt:0,angle:0,trigger:-1,flash:0,walking:!1,next:0,count:0,step:0,pressure:0,id:0,held:!1,magIn:!1,magOut:!1,queued:!1}),he=R0(),e2=[[14,181,.74],[15.48,181.6,.81],[16.27,181.6,.8],[6.3,172.5,.75]];function C0(i){for(const[e,t,n]of e2){const s=i.x-e,r=i.z-t,a=Math.hypot(s,r);a<n&&a>.001&&(i.x=e+s*n/a,i.z=t+r*n/a)}}class t2{constructor(e,t,n,s,r){this.id=e,this.kind=t,this.x=n,this.z=s,this.runner=r;const a=sf.findIndex(o=>o.kind===t);this.body=a<0?new nu(t):sf.splice(a,1)[0],this.hp=[100,96,98,114][t],this.turn(),this.action=r?"run":"walk",this.speed=r?qi[he.profile].speed:0,this.age=yi()*.77,this.pose(.15)}id;kind;x;z;runner;hp;age=0;action="run";part="";strike;freeze=0;yaw=0;speed=0;body;attackDone=!1;turn(){this.yaw=Math.atan2(g.x-this.x,g.z-this.z)}set(e){this.action=e,this.age=0,this.attackDone=!1}pose(e){this.body.pose(this.x,this.z,this.yaw,this.action,this.age,e,this.part,this.strike)}}const ai=[],sf=[];function P0(i){i.body.hide(),sf.push(i.body),ai.splice(ai.indexOf(i),1)}function L0(i=!1){const e=he.id++,t=he.profile,n=[[13.48,179.6],[15.18,180.07],[7.94,179.8],[17,178.32],[19.9,175.3],[5,175.6],[21,177.4],[4.3,178.3],[22.5,179.6]],[s,r]=i?n[e]:[(e%4===0?g.x<13:g.x>13)?-1.6:28.6,173.7+yi()*6.45],a=t===1?e%3===0:t===2||e%4!==1,o=new t2(e,[1,3,2,1,0,3,2,1,3][e%9],s,r,a);ai.push(o),(!i||e===0)&&Ge(a?"zombie_run_1":"zombie_idle_3",s,r,1.3,.85+yi()*.37)}function No(i,e=!1){for(const n of ai.slice())P0(n);yc(),yi=zn(77),Object.assign(he,R0(),{profile:i,next:i===1?2.45:1.4}),Kt.clear(),Object.assign(g,{x:10,z:174.6,y:1.68,yaw:e?-2.79:-2.54,pitch:e?.065:-.065,run:0,hp:100,energy:100,gun:e?0:2,kick:0,mag:[12,6,36,0],stock:[999,999,999,0],cool:0,reload:0,aim:!1,shoot:!1,light:!1});const t=qi[i];for(let n=0;n<3;n++)wt[n].cap=[12,6,36][n],wt[n].kick=[.032,.094,.016][n]*t.kick,wt[n].delay=t.delay[n],wt[n].load=[1.17,2.1,1.37][n]*(i===2?.73:1);if(!e)for(let n=0;n<t.first;n++)L0(!0)}function Qd(i){i<0||i>=3||g.gun===i||($a(i),g.cool=.115,he.trigger=-1,he.held=he.queued=!1)}function n2(i){const e=["","hit","head","kill","fatal"];(he.hitLeft<=0||e.indexOf(i)>=e.indexOf(he.hit))&&(he.hit=i),he.hitLeft=i==="kill"||i==="fatal"?.21:.136}function I0(){const i=qi[he.profile],e=g.gun,t=e===1,n=he.shots++;he.trigger=he.t,he.flash=1;const s=e===1?["pump","pump1","pump12"][n%3]:(e===2?"rifle_shot_":"pistol_shot_")+(1+n%(e===2?4:3));Ge(s,void 0,0,t?1.52:1.14,(.96+yi()*.09)*(he.profile===1?.85:1)),xc(e);const r=new Gr(new D(g.x,g.y+.018*Math.cos(2*g.run),g.z),new D(0,0,-1).applyEuler(new En(g.pitch+g.kick,g.yaw,0,"YXZ"))),a=ai.filter(c=>c.hp>0).map(c=>{const l=Math.hypot(c.x-g.x,c.z-g.z);return{a:c,...c.body.intersect(r,t?Math.min(.86,.06+l*.116):.014,!0)}}).sort((c,l)=>c.distance-l.distance);let o=0;for(const{a:c,distance:l,part:h}of a){if(!isFinite(l)||l>(t?14:36))continue;const f=h==="Head";c.hp=Math.max(0,c.hp-i.power[e]*(f?3.5:h==="Chest"?1:.86)*(t&&l>8?.48:1));const u=c.hp===0;n2(u?f?"fatal":"kill":f?"head":"hit");const d=f?c.body.point("Head"):r.at(l,new D);if(t&&!f&&d.lerp(c.body.point("Spine2"),.65),Fr(d,r.direction,!0,f),Ge("impact_flesh_1",void 0,0,u?1.1:.62,f?.91:1.1),Ge("blood_splat_1",c.x,c.z,f?1.4:.82,.92+yi()*.2),c.part=h,u?(he.kills++,g.hp=Math.min(100,g.hp+(f?5:3)),c.strike={gun:e,dx:r.direction.x,dz:r.direction.z,velocity:c.runner?c.speed:0,force:i.force},c.set("die"),o||Xh(f),Ge("zombie_death_"+(1+he.kills%3),c.x,c.z,.89,.86+yi()*.28)):(c.set("hit"),Ge("zombie_hurt_1",c.x,c.z,.56,.81+yi()*.45)),c.age=u?.033:.024,c.pose(.045),c.freeze=he.profile===1?.046:.022,++o>=(t?5:1))break}o||Fr(r.origin,r.direction,!1)}function i2(){he.held=!0,he.queued=!0,g.cool<=0&&!g.reload&&(g.mag[g.gun]?(g.mag[g.gun]--,I0(),g.cool=wt[g.gun].delay,g.kick+=wt[g.gun].kick):xs(),he.queued=!1)}function s2(i,e){if(i.freeze>0){i.freeze-=e;return}if(i.age+=e,i.hp===0){i.age-e<_c&&i.pose(e),(i.age>4.8||i.age>1.3&&ai.length>29)&&P0(i);return}const t=qi[he.profile],n=Math.hypot(i.x-g.x,i.z-g.z);if(i.action==="attack"){if(!i.attackDone&&i.age>=Fs){i.attackDone=!0;const s=i.age;i.age=Fs,i.pose(e),i.age=s;const r=i.body.point("RightHand");Math.hypot(r.x-g.x,r.z-g.z)<.645&&(g.hp=Math.max(0,g.hp-t.damage),he.hurt=.54,he.angle=g.yaw-Math.atan2(g.x-i.x,g.z-i.z),Ge("impact_flesh_1",void 0,0,1.48,.67))}i.age>1.05&&i.set("run")}else if(i.action!=="hit"||i.age>.18)if(i.turn(),n<1.17)i.speed=0,i.set("attack"),Ge("zombie_attack_1",i.x,i.z,.89,.81+yi()*.45);else{const s=i.runner?"run":"walk";i.action!==s&&i.set(s),i.speed=t.speed*(i.runner?1:.57),i.x+=Math.sin(i.yaw)*e*i.speed,i.z+=Math.cos(i.yaw)*e*i.speed;for(const r of ai){if(r===i||!r.hp)continue;const a=i.x-r.x,o=i.z-r.z,c=Math.hypot(a,o);if(c<.78&&c>.001){const l=Math.min(1,e*11)*(.78-c)/c;i.x+=a*l,i.z+=o*l}}}n<.71&&n>.001&&(i.x+=(i.x-g.x)*(.71-n)/n,i.z+=(i.z-g.z)*(.71-n)/n),C0(i),i.z=tc(i.z,172,181.98),i.pose(e)}function r2(i){const e=qi[he.profile];he.t+=i,he.hurt-=i,he.hitLeft-=i,he.flash=Math.max(0,he.flash-i*14);const t=g.run;g.shoot=he.queued||he.held&&g.gun===2;const n=he.shots;Hc(i,I0,e),(he.shots!==n||g.reload)&&(he.queued=!1),he.walking=t!==g.run,g.run>he.step+3.46&&(Ge(he.step%2?"step_stone_1":"step_stone_2",void 0,0,.4,1+yi()*.12),he.step=Math.floor(g.run)),g.x=tc(g.x,2.45,24.35),g.z=tc(g.z,172.1,181.95),C0(g),g.reload>0?(he.magOut||(Ge("pistol_mag_out"),he.magOut=!0),!he.magIn&&g.reload<.37&&(Ge("pistol_mag_in"),he.magIn=!0)):(he.magIn=he.magOut=!1,g.stock[g.gun]=999,!g.mag[g.gun]&&!g.cool&&xs());const s=ai.filter(a=>a.hp>0);he.t>=he.next&&s.length<e.cap&&(L0(),++he.count>=e.batch?(he.count=0,he.wave++,he.next=he.t+e.rest):he.next=he.t+e.gap);for(const a of ai.slice())s2(a,i);const r=s.filter(a=>Math.hypot(a.x-g.x,a.z-g.z)<7).length;he.pressure=tc(.05+r*.138+(he.trigger>0&&he.t-he.trigger<1?.39:0),0,1)}function Wl(){bc(he.pressure,qi[he.profile].tempo)}const Tt=i=>document.getElementById(i),Xc=new URLSearchParams(location.search),nc=Xc.get("debug")==="1",oa=nc&&Xc.has("capture"),jl=Xc.has("kare"),Xl=()=>String.fromCharCode(65+he.profile);async function a2(i,e){document.body.classList.add("his"),document.title="Son Gece • Staalstraat / His odası",et.clear(),Tt("over").textContent="STAALSTRAAT   /   HİS ODASI",Tt("corner").lastElementChild.textContent="STAALSTRAAT   /   02:41",Tt("options").replaceChildren();const[t]=await Promise.all([S0(),Qf(T=>Tt("result").textContent="Sokak yükleniyor   "+Math.round(100*T)+"%",!0)]),n=E0(t),s=iu(),r=document.createElement("div");r.id="direction",Tt("hud").append(r);const a=document.createElement("pre");a.id="metrics",nc&&document.body.append(a);let o="ready",c=0,l=0,h=performance.now(),f=h,u=0;function d(){return{mode:o,preset:Xl(),...he,hp:g.hp,x:g.x,z:g.z,yaw:g.yaw,pitch:g.pitch,kick:g.kick,gun:g.gun,ammo:[...g.mag],reload:g.reload,cool:g.cool,fps:c,calls:Be.info.render.calls,enemies:ai.map(T=>({id:T.id,name:tu[T.kind],x:T.x,z:T.z,action:T.action,age:T.age,hp:T.hp,part:T.part,head:T.body.point("Head").toArray(),chest:T.body.point("Spine2").toArray()}))}}function b(T){const C=he.t-he.trigger,L=u!==he.shots;u=he.shots;const A=L?1:he.flash;xe.position.set(g.x,g.y+.018*Math.cos(2*g.run),g.z),xe.rotation.set(g.pitch+g.kick,g.yaw,Math.sin(g.run)*.004+Math.min(.016,g.kick*.21),"YXZ"),xe.fov=g.aim?53:68,xe.updateProjectionMatrix(),su(T),n(he.t,A),s(he.t,L?.015:C,he.walking,A,T);const[E,S]=Tt("task").children;E.textContent=Xl()+"  /  "+qi[he.profile].name.toLocaleUpperCase("tr")+"    [ N ]",S.textContent="Dalga "+he.wave+"   ·   "+he.kills+" öldürme",Tt("ammo").innerHTML="<small>"+wt[g.gun].name+"</small>"+g.mag[g.gun]+" <span>/ ∞</span>",Tt("action").textContent=g.reload?"Dolduruluyor…":"",Tt("health").children[1].textContent=String(g.hp),Tt("energy").style.width=g.energy+"%",Tt("blood").style.opacity=String(Math.max(0,he.hurt)),r.style.transform="translate(-50%, -50%) rotate("+he.angle+"rad)",r.style.opacity=String(Math.max(0,he.hurt*2)),Tt("cross").className=he.hitLeft>0?he.hit:"",nc&&(a.textContent=c.toFixed(1)+" FPS   "+Be.info.render.calls+` çizim
`+ai.filter(I=>I.hp).length+" canlı   "+he.shots+" atış")}function _(){Kt.clear(),he.held=he.queued=g.shoot=g.aim=!1}function m(){o!=="pause"&&(No(he.profile),u=0),o="play",_(),f=performance.now(),Tt("menu").hidden=!0,Tt("hud").hidden=!1,Zf(),ds(g.x,g.z,g.yaw,!0),Wl(),oa||Be.domElement.requestPointerLock()?.catch(()=>{Tt("toast").textContent="Fare kontrolü için sahneye tıkla."})}function p(T){o=T,_(),ds(g.x,g.z,g.yaw,!1),document.pointerLockElement&&document.exitPointerLock(),Tt("menu").hidden=!1,Tt("hud").hidden=!0,Tt("options").replaceChildren();const C=o==="pause",L=o==="lost";Tt("title").innerHTML=C?"DURAKLATILDI":L?"YAKALANDIN":"SON GECE<strong>AMSTERDAM</strong>",Tt("title").style.fontSize=L||C?"min(7.7vw,12vh)":"",Tt("result").textContent=(L?he.kills+" öldürme  ·  "+he.wave+". dalga  /  ":"")+Xl()+"  "+qi[he.profile].name+"    ·    N ile ayar değiştir";for(const[A,E]of[[C?"DEVAM ET":L?"TEKRAR DENE":"SOKAĞA GİR",m],["HİKÂYE   ·   STAALSTRAAT",()=>location.assign("?scene=hikaye")],["AYARLAR",i],["KÜNYE",e]]){const S=document.createElement("button");S.textContent=A,S.onclick=E,Tt("options").append(S)}}function x(){o==="play"&&p("pause")}onblur=x,document.onpointerlockchange=()=>{document.pointerLockElement?Tt("toast").textContent="":x()},onkeydown=T=>{if(!(jl||document.querySelector("dialog[open]"))&&!T.repeat){if(T.code==="KeyN"){const C=(he.profile+1)%3;o==="play"?(No(C),u=0,Wl()):(he.profile=C,p("ready"));return}if(o!=="play"){T.code==="Enter"&&(T.preventDefault(),m());return}Kt.add(T.code),(T.code==="KeyP"||T.code==="Escape")&&x(),T.code==="KeyF"&&(g.light=!g.light),T.code==="KeyR"&&!g.cool&&xs(),/^Digit[123]$/.test(T.code)&&Qd(Number(T.code.slice(-1))-1)}},onkeyup=T=>Kt.delete(T.code),onwheel=T=>{o==="play"&&Qd((g.gun+(T.deltaY>0?1:2))%3)},onmousemove=T=>{if(o!=="play"||!oa&&!document.pointerLockElement)return;const C=.0021*Number(localStorage.sensitivity??1)*(g.aim?.58:1);g.yaw-=T.movementX*C,g.pitch=Bt.clamp(g.pitch-T.movementY*C,-1.43,1.43)},onmousedown=T=>{o==="play"&&(!oa&&!document.pointerLockElement&&Be.domElement.requestPointerLock()?.catch(()=>{}),T.button===0&&i2(),T.button===2&&(g.aim=!0))},onmouseup=T=>{T.button||(he.held=!1),T.button===2&&(g.aim=!1)};function v(T,C=!0){if(o!=="play")return;const L=he.t;for(;T>1e-6&&g.hp>0;){const A=Math.min(.008333333333333333,T);r2(A),T-=A}ds(g.x,g.z,g.yaw,!0),Wl(),C&&b(he.t-L),g.hp<=0&&p("lost")}function y(T){o==="play"&&(T-h>=1e3&&(c=l*1e3/(T-h),l=0,h=T),l++,v(Math.min(.13,(T-f)/1e3))),f=T,requestAnimationFrame(y)}Tt("result").textContent="Işıklar ve silahlar hazırlanıyor…",jl||(No(0),b(.016),g.gun=1,b(.016)),No(Math.max(0,["A","B","C"].indexOf(Xc.get("ayar")||"A")),!0),b(.016),jl?(Tt("menu").hidden=!0,Tt("hud").hidden=!0):(p("ready"),oa||requestAnimationFrame(y)),addEventListener("resize",()=>{o!=="play"&&b(.016)}),nc&&Object.assign(window,{snapshot:d,...oa?{advance:v}:{}})}const Mt=i=>document.getElementById(i),Rc=new URLSearchParams(location.search),ic=Rc.get("debug")==="1",ca=ic&&Rc.has("capture"),la=Rc.get("scene")==="dilim"?"":Rc.get("scene");async function o2(i,e){Mt("over").textContent="STAALSTRAAT   /   02:41",Mt("title").innerHTML="SON GECE<strong>AMSTERDAM</strong>",Mt("corner").lastElementChild.textContent="STAALSTRAAT  /  GROENBURGWAL",Mt("options").replaceChildren(),Mt("result").textContent="Sokak hazırlanıyor…",await Qf(v=>Mt("result").textContent="Yükleniyor   "+Math.round(v*100)+"%");const t=kM(),n=iu();$d(la);let s=performance.now(),r=0,a=0,o=0;const c=document.createElement("div");c.style.cssText="left:50%;top:50%;width:26vh;height:26vh;border-radius:100%;border:5px solid transparent;border-top-color:#ff462e;filter:drop-shadow(0 0 7px red)",Mt("hud").append(c);const l=document.createElement("pre");l.style.cssText="position:fixed;right:1em;top:1em;color:white;background:#09101ad9;font:12px monospace;padding:.7em;pointer-events:none",ic&&document.body.append(l);function h(){return{mode:W.mode,t:W.t,hp:g.hp,x:g.x,z:g.z,y:g.y,yaw:g.yaw,pitch:g.pitch,kick:g.kick,gun:g.gun,ammo:g.mag,stock:g.stock,cool:g.cool,reload:g.reload,near:Zo(),kills:W.kills,shots:W.shots,melee:W.melee,bell:W.bell,drawn:W.drawn,crushed:W.crushed,called:W.called,open:W.open,fall:W.fall,gates:W.gates,fps:r,calls:Be.info.render.calls,triangles:Be.info.render.triangles,people:[...$n,...ri].map(v=>({id:v.id,name:tu[v.kind],x:v.x,z:v.z,hp:v.hp,action:v.action,age:v.age,part:v.part,death:v.death,distracted:v.distracted,head:v.body.point("Head").toArray(),chest:v.body.point("Spine2").toArray()}))}}function f(){if(la==="01"){Mt("task").children[0].textContent="NIEUWMARKT",Mt("task").children[1].textContent="De Waag",Mt("ammo").innerHTML="<small>TABANCA</small>12 <span>/ 0</span>",Mt("health").children[1].textContent="100",c.style.opacity="0";return}const v=g.gun;Mt("task").children[0].textContent="STAALSTRAAT  /  "+(W.released?$n.map((y,T)=>(T?"PIET ":"ADA ")+Math.ceil(100*y.hp/110)+"%").join("   "):"02:41"),Mt("task").children[1].textContent=W.released?"Ada ve Piet’i köprüye çıkar":"Eczanedeki iki kişiyi kurtar",Mt("health").children[1].textContent=String(Math.max(0,Math.ceil(g.hp))),Mt("energy").style.width=g.energy+"%",Mt("ammo").innerHTML="<small>"+wt[v].name+"</small>"+(v===3?"":g.reload?"•••":g.mag[v]+" <span>/ "+g.stock[v]+"</span>"),Mt("cross").className=W.hit>0?"hit":"",Mt("toast").textContent=W.t<W.until?W.note:"",Mt("action").textContent=Zo()?"[ E ]  "+Zo():v!==3&&!g.mag[v]&&!g.reload?g.stock[v]?"[ R ]  Şarjörü değiştir":"[ 4 ]  Levye":"",Mt("blood").style.opacity=String(Math.max(0,W.hurt)),c.style.transform="translate(-50%,-50%) rotate("+W.direction+"rad)",c.style.opacity=String(Math.max(0,W.hurt*2)),ic&&(l.textContent="STAALSTRAAT   "+W.t.toFixed(1)+` s
`+g.x.toFixed(1)+" / "+g.z.toFixed(1)+" m   "+ri.filter(y=>y.hp>0).length+` düşman
`+r.toFixed(1)+" FPS   "+Be.info.render.calls+" çizim")}function u(v){xe.position.set(g.x,g.y+Math.cos(g.run*2)*.018,g.z),xe.rotation.set(g.pitch+g.kick,g.yaw,Math.sin(g.run)*.004,"YXZ"),xe.fov=g.aim?50:68,xe.updateProjectionMatrix(),d0(W.t,g.x,g.z),su(v),t(),Be.info.reset(),Qp(W.t),n(W.t,W.t-W.trigger,W.walking,Math.max(0,W.flash/.086),v),f()}function d(){Kt.clear(),g.shoot=g.aim=!1}function b(){(W.mode==="lost"||W.mode==="won")&&$d(),Zf(),d(),W.mode="play",s=performance.now(),ca||Be.domElement.requestPointerLock()?.catch(()=>{}),m()}function _(){W.mode==="play"&&(W.mode="pause",m())}function m(){const v=W.mode==="play"||!!la;if(Mt("menu").hidden=v,Mt("hud").hidden=!v,ds(g.x,g.z,g.yaw,v),v)return;d(),document.pointerLockElement&&document.exitPointerLock();const y=W.mode==="ready",T=W.mode==="pause",C=W.mode==="lost";Mt("title").innerHTML=y?"SON GECE<strong>AMSTERDAM</strong>":T?"DURAKLATILDI":C?"KAYIP":"KURTULDUN",Mt("title").style.fontSize=y?"":"min(7.7vw,12vh)",Mt("result").textContent=y?"Ada ve Piet’i eczaneden köprüye götür.":T?"Staalstraat":C?W.cause:"İkisi de güvende.  "+Math.round(W.t)+" sn  /  "+W.kills+" zombi",Mt("options").replaceChildren();for(const[L,A]of[[y?"SOKAĞA GİR":T?"DEVAM ET":"TEKRAR DENE",b],["AYARLAR",i],["KÜNYE",e],["ANA MENÜ",()=>location.assign("./")]]){const E=document.createElement("button");E.textContent=L,E.onclick=A,Mt("options").append(E)}}onblur=_,document.onpointerlockchange=()=>{document.pointerLockElement||_()},onkeydown=v=>{if(W.mode!=="play"){v.code==="Enter"&&!la&&!document.querySelector("dialog[open]")&&b();return}Kt.add(v.code),!v.repeat&&((v.code==="Escape"||v.code==="KeyP")&&_(),v.code==="KeyF"&&(g.light=!g.light),v.code==="KeyR"&&AM(),v.code==="KeyE"&&wM(),+v.key>=1&&+v.key<=4&&ef(+v.key-1))},onkeyup=v=>Kt.delete(v.code),onwheel=v=>{if(W.mode!=="play")return;const y=W.pump?[0,1,3]:[0,3];ef(y[(y.indexOf(g.gun)+(v.deltaY>0?1:y.length-1))%y.length])},onmousemove=v=>{if(W.mode!=="play"||!ca&&!document.pointerLockElement)return;const y=.0021*Number(localStorage.sensitivity??1)*(g.aim?.58:1);g.yaw-=v.movementX*y,g.pitch=Bt.clamp(g.pitch-v.movementY*y,-1.44,1.44)},onmousedown=v=>{W.mode==="play"&&(!ca&&!document.pointerLockElement&&Be.domElement.requestPointerLock()?.catch(()=>{}),v.button===0&&!g.reload&&g.cool<.1&&(!g.mag[g.gun]&&g.gun!==3&&Ge("dry_fire"),g.shoot=!0),v.button===2&&(g.aim=!0))},onmouseup=v=>{v.button===2&&(g.aim=!1)};function p(v,y=!0){const T=W.t;for(;v>1e-6&&W.mode==="play";){const C=Math.min(.016666666666666666,v);DM(C),v-=C}ds(g.x,g.z,g.yaw,W.mode==="play"),y&&u(W.t-T),(W.mode==="lost"||W.mode==="won")&&m()}function x(v){const y=(v-s)/1e3;s=v,W.mode==="play"&&(a++,o+=y,o>=1&&(r=a/o,o=a=0),p(Math.min(.18,y))),requestAnimationFrame(x)}m(),u(.016),ic&&Object.assign(window,{snapshot:h,...ca?{advance:p}:{}}),!ca&&!la&&requestAnimationFrame(x)}const fn=[[1,-4,"Nieuwmarkt","Polis telsizini al",0,"Merkez • De Waag tahliyesi için üç röleyi aç. İlk ekip kanal kıyısında."],[-5,30,"Kloveniersburgwal","Kanal yoluna gir",0,"Sağında yüzen evler var. Arka güverteleri kullanabilirsin."],[-12.5,63,"Kloveniersburgwal","Güvertedeki bataryayı al",0,"Birinci röle eskiden teknelere güç veriyordu. Kuzeybatıdaki anahtarı bul."],[-34,45,"Kloveniersburgwal","Bakım anahtarını al",0,"Küçük köprüyü kullanıp kanalın öbür kıyısına dön."],[-5,84,"Kloveniersburgwal","İlk röleyi devreye al",65,"Sinyal aranıyor. Bisiklet zilleri ve alarmlar onları oyalayabilir."],[-3,151,"Kloveniersburgwal","Kayıp ekibin çantasını bul",0,"Staalstraat’a sola dön. Mahsur kalan bir grup var."],[11,180,"Staalstraat","Sığınak kapısının kartını bul",0,"Kapı sıkışmış. Dışarıdaki paneli aç."],[23,177,"Staalstraat","Siviller için kapıyı aç",80,"Siviller geçene kadar hayatta kal. Vinç yükünü üzerlerine düşürebilirsin."],[52,114,"Groenburgwal • Batı","Köprü kumandasını al",0,"Köprüye dön. Doğu kıyısındaki röleden hâlâ sinyal geliyor."],[53,177,"Staalmeestersbrug","Köprünün kilidini çöz",0,"Karşıya geç. Arkandan köprüyü kaldırarak takibi kesebilirsin."],[78,177,"Groenburgwal","Doğu yakasına geç",0,"Kuleye doğru ilerle. Sudan gelenlere dikkat et."],[78,120,"Groenburgwal","İkinci röleyi aç",75,"Bu frekansta bir ses var. Birisi çanı durdursun!"],[78,101,"Raamgracht","Raamgracht’a ulaş",0,"Kilise karanlık. Kanalın güney kıyısında bir yakıt bidonu olmalı."],[30,101,"Raamgracht","Jeneratör için yakıt bul",0,"Yakıtı kuleye götür. Doğudaki köprüyü kullan."],[78,84,"Raamgracht","Kuzey kıyısına geç",0,"Kule kapısına ilerle."],[55,79,"Zuiderkerk","Kabloyu bağla",0,"Jeneratör hazır. Düğme kule girişinde."],[65,72,"Zuiderkerk","Jeneratörü çalıştır",90,"Güç toplanıyor. Çan çaldığında hareket et."],[78,78,"Zuiderkerk","Doğu geçidine dön",0,"Ana caddeye çık. Son röle barikatın arkasında."],[112,80,"Sint Antoniesbreestraat","Barikata ulaş",0,"Önce güneye git. Kodu aldıktan sonra ana caddeye dön."],[115,147,"Sint Antoniesbreestraat","Polis konvoyundan kodu al",0,"Şifre çözüldü. Kuzeye dön ve son röleyi aç."],[112,34,"Sint Antoniesbreestraat","Son röleyi aç",75,"Tahliye çağrısı iletiliyor. Meydana dönüşe hazırlan."],[112,12,"Sint Antoniesbreestraat","Meydana dön",0,"Batıya dön. Helikopter De Waag’ın önüne inecek."],[34,11,"Nieuwmarkt","Tahliye alanına gir",0,"Batı barikatındaki işaret fişeğini al."],[-26,-11,"Nieuwmarkt","İşaret fişeğini bul",0,"Pilot • Fişeği meydanın ortasında yak. Çatılara dikkat!"],[0,5,"De Waag","İşaret fişeğini yak",165,"Pilot • İniş için hazırlanıyoruz. Meydanda kal ve dayan!"],[0,5,"De Waag","Helikoptere bin",0,""]],ae={mode:"menu",t:0,stage:0,hold:0,kills:0,hurt:0,hit:0,flash:0,msg:"",until:0,nextBell:36,wave:0,spawn:10,alarm:0,bridge:0,boom:24,lastHit:-10},nn=[],zr=new Set,Br=new Wc,La=new Wc;let Cc=0,Pc=0,ep=0,tp=0;const va=()=>ae.stage===fn.length-2&&ae.hold>0,ni=(i,e)=>Math.hypot(g.x-i,g.z-e);function Mi(i,e=5){ae.msg=i,ae.until=ae.t+e}function qc(i,e,t,n=15){for(const s of nn)Math.hypot(s.x-i,s.z-e)<t&&(s.alert=n)}function rf(i,e,t,n=0){!Ur(i,e)||vi(i,e)||nn.push({x:i,z:e,y:t===2?-2:0,a:Math.random()*6.28,type:t,hp:[90,71,87,117][t],alert:n,attack:0,hit:0,walk:Math.random()*6,dead:0,climb:t===2?2:0,speed:[1.14,3.54,1.8,1.23][t]*(.88+Math.random()*.23),call:0,dx:0,dz:0})}function c2(i,e){const t=ni(i,e);return t>9&&(g.x-i)*Math.sin(g.yaw)+(g.z-e)*Math.cos(g.yaw)<t*.12}function af(i){let e=Math.min(i,39-nn.filter(t=>t.hp>0&&ni(t.x,t.z)<55).length);for(let t=0;t<130&&e>0;t++){const n=Math.random()*6.28,s=14+Math.random()*24;let[r,a]=Ca(Ra(g.x+s*Math.cos(n),g.z+s*Math.sin(n)));if(Br.dist[Ra(r,a)]<0||Br.dist[Ra(r,a)]>49||!c2(r,a)||nn.some(c=>Math.hypot(c.x-r,c.z-a)<1))continue;const o=vi(r+1,a)||vi(r-1,a)||vi(r,a+1)||vi(r,a-1)?2:Math.random()<.14?3:Math.random()<.23?1:0;rf(r,a,o,42),e--}}function of(i,e){i.hp<=0||(i.hp-=e,i.alert=16,i.hit=.18,ae.hit=.15,Pt(260,82,.16,.52,0,"noise"),i.hp<=0&&(i.dead=.001,ae.kills++,Pt(135,36,.48,.21,.18)))}function l2(){const i=g.gun,e=wt[i];Wy(i),ae.flash=i===3?0:.092,qc(g.x,g.z,i===3?4:i===1?48:30);for(let t=0;t<(i===1?9:1);t++){let n=i===3?2.36:i===1?29:76,s,r=!1;const a=i===1?.121:i===3?0:g.aim?.002:.014,o=g.yaw+a*(Math.random()-.5),c=g.pitch+g.kick+a*(Math.random()-.5);for(const l of nn){if(l.hp<=0)continue;const h=g.x-l.x,f=g.z-l.z,u=h*Math.sin(o)+f*Math.cos(o);if(u<0||u>n)continue;const d=Math.abs(h*Math.cos(o)-f*Math.sin(o)),b=g.y+u*Math.tan(c)-l.y;d>(i===3?.79:b>1.5?.22:.34)||i!==3&&(b<0||b>1.88)||!Si(g.x,g.z,l.x,l.z)||(n=u,s=l,r=b>1.47)}s&&of(s,e.damage*(r&&i!==3?2.65:1))}}function D0(i){ae.t-ae.lastHit<.52||(ae.lastHit=ae.t,g.hp=Math.max(0,g.hp-i),ae.hurt=.6,Pt(140,32,.48,.8,0,"triangle"),g.hp||(ae.mode="dead",document.exitPointerLock()))}function U0(){const{stage:i,t:e,kills:t}=ae,n=Number(us);localStorage.sonGece=JSON.stringify({stage:i,t:e,kills:t,bridge:n,x:g.x,z:g.z,yaw:g.yaw,mag:g.mag,stock:g.stock,spent:[...zr],items:ps.map(s=>s.visible)})}function h2(i=!1){const e=i&&localStorage.sonGece?JSON.parse(localStorage.sonGece):null;Object.assign(ae,{mode:"play",t:e?.t??0,stage:e?.stage??0,hold:0,kills:e?.kills??0,bridge:e?.bridge??0,hurt:0,hit:0,flash:0,wave:0,alarm:0,lastHit:-10}),Object.assign(g,{x:e?.x??1,z:e?.z??20,y:1.68,yaw:e?.yaw??0,hp:100,energy:100,pitch:0,kick:0,cool:0,reload:0,aim:!1,shoot:!1,gun:0,light:!1,mag:e?.mag??wt.map(t=>t.cap),stock:e?.stock??[30,6,25,0]}),Kt.clear(),nn.length=0,zr.clear();for(const t of e?.spent??[])zr.add(t);for(const t of Gc.values())t.visible=!0;ps.forEach((t,n)=>t.visible=e?.items[n]??!0),qp(ae.bridge>0),Vc(),Br.start=-1,La.start=-1,ae.nextBell=ae.t+34,ae.spawn=ae.t+12,ae.boom=ae.t+18;for(const[t,n]of[[-5,49],[-3,58],[-4,89],[-6,143],[10,177],[49,179],[79,148],[77,112],[76,85],[61,78],[112,61],[113,38],[81,9],[41,11],[-28,-11]])if(!(ni(t,n)<13))for(let s=0;s<4;s++)rf(t+Math.random()*4-2,n+Math.random()*6-3,s===3?1:0);for(const[t,n]of[[-9.5,53],[-9.5,124],[74.6,141],[55.5,162]])rf(t,n,2);e?Mi("Kayıt noktasına dönüldü."):(U0(),Mi("02.17  •  Telsizden bir ses geliyor. De Waag’ın önüne git.",7))}function k0(){const i=fn[ae.stage++];if(ae.stage===fn.length){ae.mode="win",document.exitPointerLock(),localStorage.removeItem("sonGece");return}i[4]?Mi("Bağlantı kuruldu  •  Kayıt noktası",4):Mi(i[5],7),g.hp=Math.min(100,g.hp+15),i[4]&&(g.stock[0]+=12,g.stock[1]+=4,g.stock[2]+=15),U0(),Pt(550,830,.34,.19)}function N0(){const[i,e]=fn[ae.stage]||fn[0];if(!ae.hold&&ni(i,e)<3.15&&Si(i,e,g.x,g.z))return{text:fn[ae.stage][3],act:()=>{ae.stage===fn.length-1||!fn[ae.stage][4]?k0():(ae.hold=fn[ae.stage][4],Mi(fn[ae.stage][5],7),ae.spawn=ae.t+4,af(5),jh())}};const t=p0.findIndex(([o,c],l)=>ps[l].visible&&ni(o,c)<2.6&&Si(o,c,g.x,g.z));if(t>=0)return{text:"Mühimmat ve ilk yardım",act:()=>{ps[t].visible=!1,g.hp=Math.min(100,g.hp+38),g.stock[0]+=19,g.stock[1]+=6,g.stock[2]+=28,jh(),Mi("Mühimmat alındı  •  +38 sağlık")}};const n=$h.findIndex(([o,c],l)=>!zr.has(l)&&ni(o,c)<3.4);if(n<0)return null;const[s,r,a]=$h[n];return{text:us&&a.startsWith("Köprü")?"Köprüyü indir":a,act:()=>{if(a.startsWith("Köprü")){if(si(g.x,g.z,[56,174,74,180],.5)){Mi("Önce rıhtıma çık.");return}if(qp(!us),Vc(),Br.start=La.start=-1,Wh(.21),ae.alarm>0&&La.solve(Cc,Pc),us)for(const o of nn)si(o.x,o.z,[56,174,74,180],.35)&&of(o,500)}else if(a==="Yükü bırak"){zr.add(n),Wh(.6);for(const o of nn)Math.hypot(o.x-s,o.z-r)<4.8&&Si(s,r,o.x,o.z)&&of(o,999)}else{Cc=s,Pc=r,La.solve(s,r),ae.alarm=14,qc(s,r,45);for(let o=0;o<6;o++)Pt(a.startsWith("Bis")?1450:710,a.startsWith("Bis")?1440:1150,.87,.27,o*.46,"triangle");Mi("Sürü sese yöneldi.",3)}}}}function f2(i,e){const t=ni(i.x,i.z);if(i.hit=Math.max(0,i.hit-e),i.attack-=e,i.call-=e,i.climb>0){(t<13||i.alert)&&(i.climb=Math.max(0,i.climb-e),i.y=-i.climb);return}const n=((g.x-i.x)*Math.sin(g.yaw)+(g.z-i.z)*Math.cos(g.yaw))/t;if(t<(g.light&&n>.87?33:Kt.has("ShiftLeft")?19:Kt.has("KeyC")?5:12)&&Si(i.x,i.z,g.x,g.z)&&(i.alert=11),i.alert<=0&&ae.wave<=0)return;i.alert-=e;const s=ae.alarm>0&&Math.hypot(i.x-Cc,i.z-Pc)<45&&t>1.7,r=s?La:Br;let a=s?Cc:g.x,o=s?Pc:g.z;if(!s&&i.type===3&&i.call<=0&&t<22&&(i.call=15,qc(i.x,i.z,36),Pt(240,826,1.38,.22,0,"sawtooth")),!s&&t<1.34&&Si(i.x,i.z,g.x,g.z)){i.attack<=0&&i.hit<=0&&(D0(i.type===1?12:16),i.attack=1.27);return}(t>11||!Si(i.x,i.z,a,o,!0))&&([a,o]=r.target(i.x,i.z));let c=a-i.x,l=o-i.z;const h=Math.max(.15,Math.hypot(c,l));c/=h,l/=h;let f=0;for(const d of nn){if(d===i||d.hp<=0)continue;const b=i.x-d.x,_=i.z-d.z,m=b*b+_*_;if(m<.61){const p=(.79-Math.sqrt(m))*2.5/Math.max(.05,Math.sqrt(m));c+=b*p,l+=_*p,m<.29&&f++}}if(f>=3&&(i.hp-=e*12),i.hp<=0){i.dead=.01;return}i.a=Math.atan2(c,l);const u=e*i.speed*(ae.wave>0?1.32:1)*(i.hit>0?.09:1)/Math.max(1,Math.hypot(c,l));kr(i,c*u,l*u,!0),i.walk+=u*4.4}function u2(i){ae.t+=i;const e=ae.t;if(ae.hit=Math.max(0,ae.hit-i),ae.hurt=Math.max(0,ae.hurt-i),ae.flash=Math.max(0,ae.flash-i),ae.alarm-=i,ae.wave-=i,ae.bridge=Math.min(1,Math.max(0,ae.bridge+(us?1:-1)*i*.55)),Hc(i,l2),g.reload>tp&&jh(),tp=g.reload,Math.floor(g.run/4.2)!==ep&&(ep=Math.floor(g.run/4.2),Pt(350,70,.2,.29,0,"noise")),Br.solve(g.x,g.z),e>ae.nextBell&&(jy(),ae.wave=12,ae.nextBell=e+32+Math.random()*35,qc(g.x,g.z,59,24),af(3)),e>ae.boom&&(Wh(.32),ae.boom=e+21+Math.random()*26),ae.hold){const[t,n]=fn[ae.stage];ni(t,n)<(va()?32:25)?(ae.hold=Math.max(0,ae.hold-i),ae.hold||k0()):Mi("Bağlantı kesildi. İşaretli alana dön.",.3)}e>ae.spawn&&ae.stage<fn.length-1&&(af(va()?5:ae.hold?3:2),ae.spawn=e+(va()?10:ae.hold?13:24));for(let t=nn.length-1;t>=0;t--){const n=nn[t],s=ni(n.x,n.z);n.dead?(n.dead+=i,n.dead>7&&nn.splice(t,1)):s<54?f2(n,i):s>87&&nn.length>90&&nn.splice(t,1)}for(const[t,n]of Tc)ni(t,n)<1.9&&D0(8);Xy(e,nn.some(t=>t.hp>0&&ni(t.x,t.z)<8),va()&&ae.hold<24),e-ae.lastHit>9&&g.hp<60&&g.hp>0&&(g.hp+=i*2);for(const[t,n]of Gc)zr.has(t)?(n.position.y=Math.max(0,n.position.y-12*i),n.position.y||(n.visible=!1)):n.position.y=5}const d2=[Yp,mn,lt],cf=d2.map(i=>{const e=new Lf(i,Kp,4600);return e.frustumCulled=!1,et.add(e),e}),ql=new Map,F0=new Ye,ha=new St;function zt(i,e,t,n,s,r,a,o,c=0,l=0){ha.position.set(t,n,s),ha.scale.set(r,a,o),ha.rotation.set(c,0,l),ha.updateMatrix(),ql.has(e)||ql.set(e,Kf(e));const h=cf[i];h.setMatrixAt(h.count,ha.matrix.premultiply(F0)),h.setColorAt(h.count++,ql.get(e))}function pr(i,e,t,n,s,r,a=0,o=0,c=0){const l=r<0,h=l?11499609:r===2?6521464:9798774,f=5641235,u=[4999495,7743271,2704447,9929321][r]??(r===-1?11564583:6775618),d=Math.min(1,o*2.7),b=r===1?.26:.14;F0.makeRotationFromEuler(new En(-d*1.56,n,a*1.25,"YXZ")).setPosition(i,e+.04*Math.sin(s*2)+d*.16,t),zt(1,u,0,1.19,0,.54,.79,.38,b),zt(1,2500148,0,.87,-.035,.42,.29,.32),zt(1,h,0,1.629,.134,.274,.362,.31,.36,r===0?.19:0),zt(1,h,0,1.483,.075,.18,.23,.175),zt(1,h,0,1.594,.284,.055,.086,.055,.4),r!==3&&zt(1,2169882,0,1.746,.1,.282,.206,.32,.27),l||(zt(1,f,0,1.541,.263,.114,r===3?.16:.057,.038,.34,.23),r===3&&zt(1,3151122,0,1.525,.275,.08,.113,.04),zt(0,f,.034,1.495,.239,.028,.125,.02,.4),zt(1,f,-.1,1.649,.198,.064,.148,.098,.38),zt(1,f,-.06,1.31,.184,.23,.26,.056),zt(1,f,.09,1.42,.19,.09,.13,.06));for(const _ of[-1,1]){const m=Math.sin(s)*_*(r===1||l?.68:.41);zt(1,2697779,_*.122,.64,-.03+m*.19,.212,.55,.24,-m),zt(1,3420984,_*.134,.27,-.052+m*.55,.165,.49,.179,-m*.62),zt(1,1513241,_*.13,.09,.012+m*.69,.193,.18,.32);const p=r===-2?2.54+m:l?.11-m:c>1?1.69:.98+m*.61,x=Math.sin(p),v=Math.cos(p);zt(1,u,_*.252,1.36-.187*v,.042+.18*x,.182,.49,.188,-p,_*.19),zt(1,h,_*.3,1.36-.52*v,.04+.52*x,.128,.401,.147,-p),zt(1,l?h:f,_*.301,1.36-.73*v,.04+.73*x,.117,.18,.112,-p),l||(zt(1,2367010,_*.065,1.659,.268,.101,.061,.041,0,.24*_),zt(1,16738340,_*.065,1.659,.289,.037,.019,.023))}}function p2(i,e=!1){for(const n of cf)n.count=0;if(e)for(const[n,s,r]of[[62,177,.4],[63.2,176,2],[68,178,-.7],[70,176,-1],[51,181,1]])pr(n,0,s,r,i,0);else{for(const n of nn)Math.hypot(n.x-g.x,n.z-g.z)<64&&n.dead<5&&pr(n.x,n.y,n.z,n.a,n.walk,n.type,n.hit,n.dead,n.attack);for(const[n,s,r,a]of[[-1,4.76,41,-1.57],[49,5.1,151,1.57],[19,4.9,171.4,0],[105.5,4.7,51,1.57],[27,4.9,-35,0]])pr(n,s,r,a,i*5,-2);for(let n=0;n<3;n++){const s=(i*4+n*2)%70;s<43&&pr(-30+s,0,-1.7+n*.47,1.57,i*12+n,-1),s<38&&pr(s+4,0,175+n*.42,1.57,i*11+n,-1),s<50&&pr(114+n*.6,0,76-s,Math.PI,i*12+n,-1)}}for(const n of cf)n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0);if(!e&&(ae.stage>=fn.length-1||va()&&ae.hold<24)){const n=ae.hold/24;pi.position.set(-n*50,2.1+n*23,5+n*20),pi.rotation.y=-1.24}else if(e)pi.position.set(51,26,136),pi.rotation.y=1.22;else{const n=i%62;pi.position.set(g.x+(n-8)*9,21+Math.sin(i)*1.6,g.z-40),pi.rotation.y=-1.57}Jh.rotation.y=i*27,l0.forEach((n,s)=>n.rotation.z=(s?-1:1)*ae.bridge*1.32)}const Ia=new Af,fa=new Qt(59,1,.01,4),O0=wt.map(()=>new qn(!1)),Fo=3224636,ua=7831177,Cs=1513500,m2=9720369;function g2(i){const e=new qn(!1),t=O0[i];if(i===3)e.add(lt,10432549,0,.16,-.25,.04,.77,.04,-.35),e.rod(ua,0,.51,-.373,0,.59,-.34,.042),e.rod(ua,0,.59,-.34,0,.56,-.25,.039);else{const n=[.35,.86,.78][i];e.box(Cs,0,-.076,.005,.089,.215,.102,-.24);const s=i===0?t:e;s.box(Fo,0,0,-.123,.091,.106,.354),s.box(ua,0,.052,-.123,.075,.014,.338),s.box(2434866,0,.061,-.123,.061,.008,.322),e.box(Cs,0,.007,.057,.065,.062,.015);for(const r of[-1,1]){for(let a=0;a<7;a++)s.box(Cs,.046*r,.023,.023-a*.012,.004,.058,.005,.14);e.box(Cs,.029*r,.076,.013,.024,.027,.039),e.box(14994565,.029*r,.08,.034,.008,.008,.003),e.box(ua,.046*r,-.013,-.118,.007,.009,.334)}if(e.add(lt,Fo,0,.01,-n*.5,.066,n,.066,Math.PI/2),e.box(Cs,0,.067,-n+.032,.018,.036,.022),e.box(16733469,0,.074,-n+.044,.01,.014,.003),i===1){t.add(lt,m2,0,-.049,-.45,.096,.285,.096,Math.PI/2),e.add(lt,Fo,0,-.05,-.5,.052,.57,.052,Math.PI/2);for(let r=0;r<11;r++)t.add(lt,4599331,0,-.049,-.35-r*.019,.099,.009,.099,Math.PI/2)}else if(i===2){t.box(Fo,0,-.137,-.187,.066,.235,.127,.19),e.box(Cs,0,0,-.411,.094,.1,.246);for(let r=0;r<18;r++)e.box(ua,0,.068,-r*.026,.081,.013,.012);e.add(lt,Cs,0,.115,-.127,.106,.14,.106,Math.PI/2),e.add(lt,4085845,0,.115,-.055,.083,.01,.083,Math.PI/2)}}e.add(mn,3354155,0,-.107,.046,.16,.175,.164),e.add(lt,3685954,.036,-.207,.178,.174,.322,.174,-.97,0,.22);for(let n=0;n<4;n++)e.add(mn,5720640,-.046,-.06-.025*n,-.015,.083,.048,.118);return(i===1||i===2)&&(t.add(mn,4274994,-.042,-.104,-.372,.16,.15,.166),t.rod(3619900,-.069,-.143,-.34,-.32,-.36,.1,.145)),t.flush(e.parent),e.flush(Ia)}const b2=wt.map((i,e)=>g2(e)),z0=new qn(!1);for(let i=0;i<9;i++)z0.add(Nr,16762174,0,0,0,.09,.21,.095,Math.PI/2+i*.64,i*1.5);const np=z0.flush(Ia);function _2(i){const e=wt[g.gun],t=g.gun===3,n=g.kick*2.9,s=Math.sin(Math.PI*g.reload/(e.load||1)),r=t?Math.sin(g.cool/.58*Math.PI):0;b2.forEach((a,o)=>{if(a.visible=o===g.gun,!a.visible)return;const c=g.aim&&!t,l=O0[o].parent;o===0&&(l.position.z=.044*Math.min(1,n*8)),o===1&&(l.position.z=g.cool<.54?.14*Math.sin(Math.PI*g.cool/.54):0),o===2&&(l.position.y=-.44*s**3),a.position.set((c?0:.219)+.009*Math.sin(g.run)-r*.35,(c?o===2?-.202:-.125:-.205)+.007*Math.cos(g.run*2)+.003*Math.cos(i*2)-s*.166,-.411+n*.26),a.rotation.set(n+s*.57-r*1.34,c?0:.158,s*-.82+r*.67,"YXZ"),np.position.copy(a.position).add(new D(0,0,-[.39,.92,.84,0][o]).applyEuler(a.rotation))}),np.visible=ae.flash>.032,fa.aspect=xe.aspect,fa.updateProjectionMatrix(),fa.position.copy(xe.position),fa.rotation.copy(xe.rotation),Ia.position.copy(xe.position),Ia.quaternion.copy(xe.quaternion),Be.autoClear=!1,Be.clearDepth(),Be.render(Ia,fa),Be.autoClear=!0}const it=i=>document.querySelector("#"+i),Oo=new URLSearchParams(location.search),Hr=["hikaye","3","story"].includes(Oo.get("scene")||"")||!Oo.has("scene")&&!Oo.has("test")&&!Oo.has("debug"),zs=new URLSearchParams(location.search).get("scene")==="his",lf=new URLSearchParams(location.search).get("scene")==="dilim",cu=it("panel"),fi=zn(435);let hf=Number(localStorage.sensitivity??1),ss="",ff=performance.now(),B0=0,ip=0;const x2={play:'<path fill="currentColor" d="M6 4l13 8-13 8Z"/>',settings:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.6 2.8 2.1 1.1 2.8-.9 2 3.4-2.2 2.1v3l2.2 2.1-2 3.4-2.8-.9-2.1 1.1L14 22h-4l-.6-2.8-2.1-1.1-2.8.9-2-3.4 2.2-2.1v-3L2.5 8.4l2-3.4 2.8.9 2.1-1.1Z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',exit:'<path d="M10 4H4v16h6m-1-8h12l-5-5m5 5-5 5"/>',volume:'<path d="M3 9h4l6-5v16l-6-5H3zM16 9q3 3 0 6M19 6q6 6 0 12"/>',mute:'<path d="M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'},lu=i=>'<svg viewBox="0 0 24 24">'+x2[i]+"</svg>";function v2(){const i=Jn(480,360),e=i.createImageData(480,360);for(let n=0;n<e.data.length;n+=4){const s=fi()*255;e.data.set([s,s,s,255],n)}i.putImageData(e,0,0);const t=n=>document.documentElement.style.setProperty("--"+n,"url("+i.canvas.toDataURL()+")");t("grain"),i.fillStyle="#fff",i.fillRect(0,0,480,360);for(let n=0;n<8500;n++)i.clearRect(fi()*480,fi()*360,fi()*1.8,fi()*1.2);t("wear");for(let n=0;n<68;n++){const s=document.createElement("i"),r=1+fi()*2.2;s.style.cssText="left:"+fi()*99+"%;top:"+(fi()*60+47)+"%;width:"+r+"px;height:"+r*.6+"px;animation-duration:"+(3+fi()*6)+"s;animation-delay:-"+fi()*9+"s",it("embers").append(s)}}function sc(){it("body").innerHTML=`<h2>AYARLAR</h2><label>Ses düzeyi<input id="vol" type="range" min="0" max="1" step=".01" value="${Xi}"></label>
 <label>Fare hassasiyeti<input id="sens" type="range" min=".2" max="3" step=".05" value="${hf}"></label>
 <label>Görüntü ölçeği<input id="scale" type="range" min=".45" max="1" step=".05" value="${localStorage.scale||1}"></label>
 <p>W A S D · Hareket &nbsp; Shift · Koş &nbsp; C · Eğil<br>Sol tık · Ateş &nbsp; Sağ tık · Nişan<br>${Hr?"1 Tabanca · 2 Pompalı · 3 Taarruz · 4 Levye":zs?"1 Tabanca · 2 Pompalı · 3 Taarruz":lf?"1 Tabanca · 2 Pompalı · 4 Levye":"1–4 · Silah seç"} &nbsp; R · Doldur &nbsp; F · Fener<br>${zs?"N · Ayar değiştir":"E · Etkileşim"} &nbsp; Esc · Duraklat</p>
 <p>${Hr?"E ile vinci ve köprüyü çalıştır. Koşmak için Shift tuşunu basılı tut.":zs?"N ile A, B ve C arasında geçiş yap. Her değişiklikte canın yenilenir ve ilk dalga yeniden başlar.":lf?"Ada ve Piet tehlike geçtiğinde yürür. Uzaklaşırsan seni beklerler.":"Suya düşersen kıyıya yüz. Rıhtıma otomatik çıkarsın. Çan çalınca sürü hızlanır."}</p>`,it("vol").oninput=i=>{Vh(+i.target.value),hu()},it("sens").oninput=i=>localStorage.sensitivity=hf=+i.target.value,it("scale").onchange=i=>{localStorage.scale=i.target.value,Jf(),ae.mode==="pause"&&df()},cu.showModal()}function rc(){it("body").innerHTML="<h2>KÜNYE</h2><p>SON GECE  /  AMSTERDAM</p><p>Nieuwmarkt, salgının ilk gecesi. Tahliye için röleleri çalıştır ve De Waag’a geri dön.</p><p>Özgün modeller, dokular ve Web Audio ile üretilen sesler. Rota elle düzenlendi, mesafeler kısaltıldı. Dükkânlar kurgusaldır.</p><p>Three.js · MIT<br>Anton, Oswald, IBM Plex Mono · SIL OFL 1.1</p>",(lf||zs||Hr)&&(it("body").innerHTML="<h2>KÜNYE</h2><p>SON GECE  /  STAALSTRAAT</p>"),it("body").innerHTML+=`<p>Staalstraat · Male City Zombie, Rikindle3D (CC0) · Microsoft Rocketbox (MIT) · Mixamo hareketleri · Cransh, bumstrum, raimeiyonke ve tris09 (CC BY 4.0) · Poly Haven (CC0)</p>
  ${zs||Hr?"<p>Staalstraat · ambientCG (CC0) · M4A1 Firewarden, FPS Arms bumstrum / DJMaesen (CC BY 4.0) · Özgün uyarlamalı müzik</p>":""}
  <p>Ses kayıtları (CC0) · Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney, Chasersgaming, Darsycho, Fantozzi, GrayJoy, Kenney, LFA, MaddieCooper, PagDev, StarNinjas, Vikra9409, Vurca, ianzazz, rubberduck, serøutōnin--deprivəd, zer0_sol</p>
  <p>Three.js ve Meshoptimizer (MIT) · Anton, Oswald, IBM Plex Mono (OFL 1.1)</p>
  <p><a style="color:#ffce86" href="./CREDITS.md" target="_blank" rel="noopener">Dosya bazında kaynak ve lisanslar ↗</a></p>`,cu.showModal()}function hu(){it("sound").innerHTML=lu(Xi?"volume":"mute")}hu();it("sound").onclick=()=>{Xi?(ip=Xi,Vh(0)):Vh(ip||.58),hu()};it("full").innerHTML=lu("full");it("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})};it("back").onclick=()=>cu.close();function da(i=!1,e=!1){Vy(),e||h2(i),ae.mode="play",Kt.clear(),g.shoot=!1,g.aim=!1,Be.domElement.requestPointerLock()?.catch(()=>Mi("Fareyi yakalamak için sahneye tıkla.")),ff=performance.now(),Ja()}function fu(){ae.mode==="play"&&(ae.mode="pause",Kt.clear(),g.shoot=!1,g.aim=!1,document.pointerLockElement&&document.exitPointerLock(),Ja())}function Ja(){if(ss=ae.mode,it("menu").hidden=ss==="play",it("hud").hidden=ss!=="play",ss==="play")return;const i=ss==="menu",e=ss==="pause",t=ss==="dead";it("title").innerHTML=i?"SON GECE<strong>AMSTERDAM</strong>":e?"DURAKLATILDI":t?"ÖLDÜN":"KURTULDUN",it("title").style.fontSize=i?"":"min(7.7vw,12vh)",it("over").textContent=i?"SALGININ İLK GECESİ":e?"SON GECE":t?"TAHLİYE BAŞARISIZ":"TAHLİYE TAMAMLANDI",it("result").textContent=i?"":H0(ae.t)+"  /  "+ae.kills+" zombi",it("options").replaceChildren();function n(s,r,a){const o=document.createElement("button");o.innerHTML=lu(r)+s,o.onclick=a,it("options").append(o)}e&&n("DEVAM ET","play",()=>da(!0,!0)),t&&n("KAYITTAN DÖN","play",()=>da(!0)),i&&localStorage.sonGece&&n("DEVAM ET","play",()=>da(!0)),(i||!t&&!e)&&n(localStorage.sonGece?"YENİ OYUN":"OYUNA BAŞLA","play",()=>da()),e&&n("KAYITTAN DÖN","exit",()=>da(!0)),(i||e)&&n("AYARLAR","settings",sc),i?n("KÜNYE","info",rc):n("ANA MENÜ","exit",()=>{ae.mode="menu",Ja()})}const H0=i=>Math.floor(i/60).toString().padStart(2,"0")+":"+Math.floor(i%60).toString().padStart(2,"0");function y2(){const[i,e,t,n]=fn[ae.stage];it("task").children[0].textContent=t.toLocaleUpperCase("nl-NL"),it("task").children[1].textContent=ae.hold?"Dayan  ·  "+H0(Math.ceil(ae.hold)):n,it("blood").style.opacity=String(ae.hurt*1.52),it("toast").textContent=ae.t<ae.until?ae.msg:"",it("health").children[1].textContent=String(Math.ceil(g.hp)),it("energy").style.width=g.energy+"%";const s=g.gun;it("ammo").innerHTML="<small>"+wt[s].name+"</small>"+(s===3?"":g.reload?"•••":g.mag[s]+" <span>/ "+g.stock[s]+"</span>"),it("cross").className=ae.hit>0?"hit":"";const r=N0();it("action").textContent=r?"[ E ]  "+r.text:!g.mag[s]&&s!==3&&!g.reload?g.stock[s]?"[ R ]  Şarjörü değiştir":"[ 4 ]  Levyeye geç":"";const a=new D(i,2.1,e).project(xe),o=Math.atan2(g.x-i,g.z-e)-g.yaw,c=Math.cos(o)<0,l=c||Math.abs(a.x)>.92,h=l?(Math.sin(o)>0?-1:1)*.92:a.x;!l&&Math.abs(h)<.13&&Math.abs(a.y)<.22&&(a.y=.27),it("pointer").style.left=50+h*50+"%",it("pointer").style.top=50-(l?0:Bt.clamp(a.y,-.46,.65))*50+"%",it("pointer").innerHTML=r&&Math.hypot(i-g.x,e-g.z)<3.15?"":"<b>"+(l?h<0?"‹":"›":"◇")+"</b><br>"+Math.round(Math.hypot(i-g.x,e-g.z))+" m"}onkeydown=i=>{if(ae.mode==="play"){if(i.code==="Escape"||i.code==="KeyP"){fu();return}Kt.add(i.code),!i.repeat&&(i.code==="KeyE"&&N0()?.act(),i.code==="KeyR"&&xs(),i.code==="KeyF"&&(g.light=!g.light),+i.key>=1&&+i.key<=4&&$a(+i.key-1))}};onkeyup=i=>Kt.delete(i.code);onblur=fu;document.onpointerlockchange=()=>{document.pointerLockElement||fu()};oncontextmenu=i=>i.preventDefault();onmousedown=i=>{ae.mode==="play"&&(document.pointerLockElement||Be.domElement.requestPointerLock()?.catch(()=>{}),i.button===0&&(g.gun===2||!g.reload&&g.cool<.1)&&(g.shoot=!0),i.button===2&&(g.aim=!0))};onmouseup=i=>{!i.button&&g.gun===2&&(g.shoot=!1),i.button===2&&(g.aim=!1)};onwheel=i=>{ae.mode==="play"&&$a((g.gun+(i.deltaY>0?1:3))%4)};onmousemove=i=>{if(ae.mode!=="play"||!document.pointerLockElement)return;const e=.0021*hf*(g.aim?.58:1);g.yaw-=i.movementX*e,g.pitch=Bt.clamp(g.pitch-i.movementY*e,-1.44,1.44)};function uf(i,e=!1){d0(i,xe.position.x,xe.position.z),p2(i,e),yn.flash.value=e?0:ae.flash*9,yn.lamp.value=+(!e&&g.light),xe.updateProjectionMatrix(),Qp(i)}function M2(i){Hs.visible=!1,xe.position.set(65,1.88,209),xe.rotation.set(.118,.275,0,"YXZ"),xe.fov=43,uf(1.38+B0,i===-1)}function df(){const i=fn[ae.stage];if(i?MM(i[0],i[1],ae.t,!/gir$|geç$|ulaş$|dön$|bin$/.test(i[3]),ae.stage===fn.length-2&&ae.hold>0):Hs.visible=!1,ae.mode==="win"){xe.position.set(12,2.1,14),xe.rotation.set(.16,1.12,0,"YXZ"),xe.fov=65,uf(ae.t);return}xe.position.set(g.x,g.y+Math.cos(g.run*2)*.018,g.z),xe.rotation.set(g.pitch+g.kick,g.yaw,Math.sin(g.run)*.004,"YXZ"),xe.fov=g.aim?50:68,uf(ae.t),_2(ae.t),ae.mode==="play"&&y2()}function G0(i){let e=Math.min(.18,(i-ff)/1e3);if(ff=i,ae.mode==="play"){for(;e>0&&ae.mode==="play";){const t=Math.min(.033,e);u2(t),e-=t}df()}else ae.mode==="menu"&&(B0+=e,M2(-1));ss!==ae.mode&&(ae.mode==="win"&&df(),Ja()),requestAnimationFrame(G0)}v2();!zs&&!Hr&&(yM(),vM(),Ja());const sp=new URLSearchParams(location.search);Hr?QM(sc,rc).catch(i=>{it("result").textContent="Staalstraat yüklenemedi. Sayfayı yenile.",console.error(i)}):zs?a2(sc,rc).catch(i=>{it("result").textContent="Yüklenemedi. Sayfayı yenile.",console.error(i)}):["dilim","01","02"].includes(sp.get("scene")||"")?o2(sc,rc).catch(i=>{it("result").textContent="Yükleme başarısız. Sayfayı yenile.",console.error(i)}):(sp.get("debug")==="1"&&Object.assign(window,{snapshot:()=>({...ae,player:{...g},enemies:nn.length,calls:Be.info.render.calls})}),requestAnimationFrame(G0));
