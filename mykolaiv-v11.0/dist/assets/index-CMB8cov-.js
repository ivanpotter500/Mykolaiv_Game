(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=e(r);fetch(r.href,a)}})();const Wl="180",As={ROTATE:0,DOLLY:1,PAN:2},ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yf=0,th=1,Mf=2,Tu=1,bu=2,ci=3,Pi=0,sn=1,Gn=2,bi=0,Ps=1,eh=2,nh=3,ih=4,Sf=5,Vi=100,Ef=101,wf=102,Tf=103,bf=104,Af=200,Pf=201,Cf=202,Rf=203,Ja=204,$a=205,Lf=206,If=207,Df=208,Nf=209,Uf=210,Of=211,Ff=212,Bf=213,zf=214,Qa=0,tl=1,el=2,Rs=3,nl=4,il=5,sl=6,rl=7,Au=0,kf=1,Hf=2,Ai=0,Vf=1,Gf=2,Wf=3,Pu=4,Xf=5,Zf=6,qf=7,Cu=300,Ls=301,Is=302,ol=303,al=304,Uo=306,bo=1e3,Wi=1001,ll=1002,gn=1003,Yf=1004,Vr=1005,Wn=1006,ha=1007,Xi=1008,Yn=1009,Ru=1010,Lu=1011,_r=1012,Xl=1013,Zi=1014,Xn=1015,wr=1016,Zl=1017,ql=1018,gr=1020,Iu=35902,Du=35899,Nu=1021,Uu=1022,Dn=1023,vr=1026,xr=1027,Yl=1028,Kl=1029,Ou=1030,jl=1031,Jl=1033,xo=33776,yo=33777,Mo=33778,So=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,_l=37808,gl=37809,vl=37810,xl=37811,yl=37812,Ml=37813,Sl=37814,El=37815,wl=37816,Tl=37817,bl=37818,Al=37819,Pl=37820,Cl=37821,Rl=36492,Ll=36494,Il=36495,Dl=36283,Nl=36284,Ul=36285,Ol=36286,Kf=3200,jf=3201,Fu=0,Jf=1,Ti="",cn="srgb",Ds="srgb-linear",Ao="linear",Re="srgb",as=7680,sh=519,$f=512,Qf=513,tp=514,Bu=515,ep=516,np=517,ip=518,sp=519,rh=35044,oh="300 es",Zn=2e3,Po=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ah=1234567;const ur=Math.PI/180,Ns=180/Math.PI;function Ji(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function $l(s,t){return(s%t+t)%t}function rp(s,t,e,i,r){return i+(s-t)*(r-i)/(e-t)}function op(s,t,e){return s!==t?(e-s)/(t-s):0}function dr(s,t,e){return(1-e)*s+e*t}function ap(s,t,e,i){return dr(s,t,1-Math.exp(-e*i))}function lp(s,t=1){return t-Math.abs($l(s,t*2)-t)}function cp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function hp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function up(s,t){return s+Math.floor(Math.random()*(t-s+1))}function dp(s,t){return s+Math.random()*(t-s)}function fp(s){return s*(.5-Math.random())}function pp(s){s!==void 0&&(ah=s);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mp(s){return s*ur}function _p(s){return s*Ns}function gp(s){return(s&s-1)===0&&s!==0}function vp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function xp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yp(s,t,e,i,r){const a=Math.cos,l=Math.sin,h=a(e/2),u=l(e/2),d=a((t+i)/2),p=l((t+i)/2),m=a((t-i)/2),_=l((t-i)/2),g=a((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":s.set(h*p,u*m,u*_,h*d);break;case"YZY":s.set(u*_,h*p,u*m,h*d);break;case"ZXZ":s.set(u*m,u*_,h*p,h*d);break;case"XZX":s.set(h*p,u*M,u*g,h*d);break;case"YXY":s.set(u*g,h*p,u*M,h*d);break;case"ZYZ":s.set(u*M,u*g,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Es(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ql={DEG2RAD:ur,RAD2DEG:Ns,generateUUID:Ji,clamp:le,euclideanModulo:$l,mapLinear:rp,inverseLerp:op,lerp:dr,damp:ap,pingpong:lp,smoothstep:cp,smootherstep:hp,randInt:up,randFloat:dp,randFloatSpread:fp,seededRandom:pp,degToRad:mp,radToDeg:_p,isPowerOfTwo:gp,ceilPowerOfTwo:vp,floorPowerOfTwo:xp,setQuaternionFromProperEuler:yp,normalize:en,denormalize:Es};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*i-l*r+t.x,this.y=a*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qi{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,l,h){let u=i[r+0],d=i[r+1],p=i[r+2],m=i[r+3];const _=a[l+0],g=a[l+1],M=a[l+2],S=a[l+3];if(h===0){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(h===1){t[e+0]=_,t[e+1]=g,t[e+2]=M,t[e+3]=S;return}if(m!==S||u!==_||d!==g||p!==M){let v=1-h;const x=u*_+d*g+p*M+m*S,P=x>=0?1:-1,A=1-x*x;if(A>Number.EPSILON){const D=Math.sqrt(A),N=Math.atan2(D,x*P);v=Math.sin(v*N)/D,h=Math.sin(h*N)/D}const E=h*P;if(u=u*v+_*E,d=d*v+g*E,p=p*v+M*E,m=m*v+S*E,v===1-h){const D=1/Math.sqrt(u*u+d*d+p*p+m*m);u*=D,d*=D,p*=D,m*=D}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,r,a,l){const h=i[r],u=i[r+1],d=i[r+2],p=i[r+3],m=a[l],_=a[l+1],g=a[l+2],M=a[l+3];return t[e]=h*M+p*m+u*g-d*_,t[e+1]=u*M+p*_+d*m-h*g,t[e+2]=d*M+p*g+h*_-u*m,t[e+3]=p*M-h*m-u*_-d*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,a=t._z,l=t._order,h=Math.cos,u=Math.sin,d=h(i/2),p=h(r/2),m=h(a/2),_=u(i/2),g=u(r/2),M=u(a/2);switch(l){case"XYZ":this._x=_*p*m+d*g*M,this._y=d*g*m-_*p*M,this._z=d*p*M+_*g*m,this._w=d*p*m-_*g*M;break;case"YXZ":this._x=_*p*m+d*g*M,this._y=d*g*m-_*p*M,this._z=d*p*M-_*g*m,this._w=d*p*m+_*g*M;break;case"ZXY":this._x=_*p*m-d*g*M,this._y=d*g*m+_*p*M,this._z=d*p*M+_*g*m,this._w=d*p*m-_*g*M;break;case"ZYX":this._x=_*p*m-d*g*M,this._y=d*g*m+_*p*M,this._z=d*p*M-_*g*m,this._w=d*p*m+_*g*M;break;case"YZX":this._x=_*p*m+d*g*M,this._y=d*g*m+_*p*M,this._z=d*p*M-_*g*m,this._w=d*p*m-_*g*M;break;case"XZY":this._x=_*p*m-d*g*M,this._y=d*g*m-_*p*M,this._z=d*p*M+_*g*m,this._w=d*p*m+_*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],a=e[8],l=e[1],h=e[5],u=e[9],d=e[2],p=e[6],m=e[10],_=i+h+m;if(_>0){const g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(p-u)*g,this._y=(a-d)*g,this._z=(l-r)*g}else if(i>h&&i>m){const g=2*Math.sqrt(1+i-h-m);this._w=(p-u)/g,this._x=.25*g,this._y=(r+l)/g,this._z=(a+d)/g}else if(h>m){const g=2*Math.sqrt(1+h-i-m);this._w=(a-d)/g,this._x=(r+l)/g,this._y=.25*g,this._z=(u+p)/g}else{const g=2*Math.sqrt(1+m-i-h);this._w=(l-r)/g,this._x=(a+d)/g,this._y=(u+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,a=t._z,l=t._w,h=e._x,u=e._y,d=e._z,p=e._w;return this._x=i*p+l*h+r*d-a*u,this._y=r*p+l*u+a*h-i*d,this._z=a*p+l*d+i*u-r*h,this._w=l*p-i*h-r*u-a*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,a=this._z,l=this._w;let h=l*t._w+i*t._x+r*t._y+a*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=l,this._x=i,this._y=r,this._z=a,this;const u=1-h*h;if(u<=Number.EPSILON){const g=1-e;return this._w=g*l+e*this._w,this._x=g*i+e*this._x,this._y=g*r+e*this._y,this._z=g*a+e*this._z,this.normalize(),this}const d=Math.sqrt(u),p=Math.atan2(d,h),m=Math.sin((1-e)*p)/d,_=Math.sin(e*p)/d;return this._w=l*m+this._w*_,this._x=i*m+this._x*_,this._y=r*m+this._y*_,this._z=a*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*l,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,a=t.x,l=t.y,h=t.z,u=t.w,d=2*(l*r-h*i),p=2*(h*e-a*r),m=2*(a*i-l*e);return this.x=e+u*d+l*m-h*p,this.y=i+u*p+h*d-a*m,this.z=r+u*m+a*p-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,a=t.z,l=e.x,h=e.y,u=e.z;return this.x=r*u-a*h,this.y=a*l-i*u,this.z=i*h-r*l,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new k,lh=new qi;class ae{constructor(t,e,i,r,a,l,h,u,d){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,h,u,d)}set(t,e,i,r,a,l,h,u,d){const p=this.elements;return p[0]=t,p[1]=r,p[2]=h,p[3]=e,p[4]=a,p[5]=u,p[6]=i,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,l=i[0],h=i[3],u=i[6],d=i[1],p=i[4],m=i[7],_=i[2],g=i[5],M=i[8],S=r[0],v=r[3],x=r[6],P=r[1],A=r[4],E=r[7],D=r[2],N=r[5],U=r[8];return a[0]=l*S+h*P+u*D,a[3]=l*v+h*A+u*N,a[6]=l*x+h*E+u*U,a[1]=d*S+p*P+m*D,a[4]=d*v+p*A+m*N,a[7]=d*x+p*E+m*U,a[2]=_*S+g*P+M*D,a[5]=_*v+g*A+M*N,a[8]=_*x+g*E+M*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8];return e*l*p-e*h*d-i*a*p+i*h*u+r*a*d-r*l*u}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=p*l-h*d,_=h*u-p*a,g=d*a-l*u,M=e*m+i*_+r*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=m*S,t[1]=(r*d-p*i)*S,t[2]=(h*i-r*l)*S,t[3]=_*S,t[4]=(p*e-r*u)*S,t[5]=(r*a-h*e)*S,t[6]=g*S,t[7]=(i*u-d*e)*S,t[8]=(l*e-i*a)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,l,h){const u=Math.cos(a),d=Math.sin(a);return this.set(i*u,i*d,-i*(u*l+d*h)+l+t,-r*d,r*u,-r*(-d*l+u*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const da=new ae;function zu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mp(){const s=Co("canvas");return s.style.display="block",s}const ch={};function yr(s){s in ch||(ch[s]=!0,console.warn(s))}function Sp(s,t,e){return new Promise(function(i,r){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const hh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){const s={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===Re&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Re&&(r.r=Cs(r.r),r.g=Cs(r.g),r.b=Cs(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ti?Ao:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ds]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}const Ee=Ep();function di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ls;class wp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Co("canvas")),ls.width=t.width,ls.height=t.height;const r=ls.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Co("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=di(a[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tp=0;class tc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?a.push(fa(r[l].image)):a.push(fa(r[l]))}else a=fa(r);i.url=a}return e||(t.images[this.uuid]=i),i}}function fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bp=0;const pa=new k;class Qe extends ji{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,i=Wi,r=Wi,a=Wn,l=Xi,h=Dn,u=Yn,d=Qe.DEFAULT_ANISOTROPY,p=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Ji(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pa).x}get height(){return this.source.getSize(pa).y}get depth(){return this.source.getSize(pa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Cu;Qe.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,i=0,r=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*a,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*a,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*a,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a;const u=t.elements,d=u[0],p=u[4],m=u[8],_=u[1],g=u[5],M=u[9],S=u[2],v=u[6],x=u[10];if(Math.abs(p-_)<.01&&Math.abs(m-S)<.01&&Math.abs(M-v)<.01){if(Math.abs(p+_)<.1&&Math.abs(m+S)<.1&&Math.abs(M+v)<.1&&Math.abs(d+g+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(d+1)/2,E=(g+1)/2,D=(x+1)/2,N=(p+_)/4,U=(m+S)/4,z=(M+v)/4;return A>E&&A>D?A<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(A),r=N/i,a=U/i):E>D?E<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(E),i=N/r,a=z/r):D<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(D),i=U/a,r=z/a),this.set(i,r,a,e),this}let P=Math.sqrt((v-M)*(v-M)+(m-S)*(m-S)+(_-p)*(_-p));return Math.abs(P)<.001&&(P=1),this.x=(v-M)/P,this.y=(m-S)/P,this.z=(_-p)/P,this.w=Math.acos((d+g+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ap extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const r={width:t,height:e,depth:i.depth},a=new Qe(r);this.textures=[];const l=i.count;for(let h=0;h<l;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new tc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends Ap{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class ku extends Qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pp extends Qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=a.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,An):An.fromBufferAttribute(a,l),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const r=t.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Wr.subVectors(this.max,er),cs.subVectors(t.a,er),hs.subVectors(t.b,er),us.subVectors(t.c,er),vi.subVectors(hs,cs),xi.subVectors(us,hs),Ni.subVectors(cs,us);let e=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Ni.y,Ni.x,0];return!ma(e,cs,hs,us,Wr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,cs,hs,us,Wr))?!1:(Xr.crossVectors(vi,xi),e=[Xr.x,Xr.y,Xr.z],ma(e,cs,hs,us,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,Gr=new $i,cs=new k,hs=new k,us=new k,vi=new k,xi=new k,Ni=new k,er=new k,Wr=new k,Xr=new k,Ui=new k;function ma(s,t,e,i,r){for(let a=0,l=s.length-3;a<=l;a+=3){Ui.fromArray(s,a);const h=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),u=t.dot(Ui),d=e.dot(Ui),p=i.dot(Ui);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}const Cp=new $i,nr=new k,_a=new k;class zs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Cp.setFromPoints(t).getCenter(i);let r=0;for(let a=0,l=t.length;a<l;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(nr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(_a)),this.expandByPoint(nr.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ii=new k,ga=new k,Zr=new k,yi=new k,va=new k,qr=new k,xa=new k;class ec{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ga.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(ga);const a=t.distanceTo(e)*.5,l=-this.direction.dot(Zr),h=yi.dot(this.direction),u=-yi.dot(Zr),d=yi.lengthSq(),p=Math.abs(1-l*l);let m,_,g,M;if(p>0)if(m=l*u-h,_=l*h-u,M=a*p,m>=0)if(_>=-M)if(_<=M){const S=1/p;m*=S,_*=S,g=m*(m+l*_+2*h)+_*(l*m+_+2*u)+d}else _=a,m=Math.max(0,-(l*_+h)),g=-m*m+_*(_+2*u)+d;else _=-a,m=Math.max(0,-(l*_+h)),g=-m*m+_*(_+2*u)+d;else _<=-M?(m=Math.max(0,-(-l*a+h)),_=m>0?-a:Math.min(Math.max(-a,-u),a),g=-m*m+_*(_+2*u)+d):_<=M?(m=0,_=Math.min(Math.max(-a,-u),a),g=_*(_+2*u)+d):(m=Math.max(0,-(l*a+h)),_=m>0?a:Math.min(Math.max(-a,-u),a),g=-m*m+_*(_+2*u)+d);else _=l>0?-a:a,m=Math.max(0,-(l*_+h)),g=-m*m+_*(_+2*u)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(ga).addScaledVector(Zr,_),g}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const i=ii.dot(this.direction),r=ii.dot(ii)-i*i,a=t.radius*t.radius;if(r>a)return null;const l=Math.sqrt(a-r),h=i-l,u=i+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,l,h,u;const d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,_=this.origin;return d>=0?(i=(t.min.x-_.x)*d,r=(t.max.x-_.x)*d):(i=(t.max.x-_.x)*d,r=(t.min.x-_.x)*d),p>=0?(a=(t.min.y-_.y)*p,l=(t.max.y-_.y)*p):(a=(t.max.y-_.y)*p,l=(t.min.y-_.y)*p),i>l||a>r||((a>i||isNaN(i))&&(i=a),(l<r||isNaN(r))&&(r=l),m>=0?(h=(t.min.z-_.z)*m,u=(t.max.z-_.z)*m):(h=(t.max.z-_.z)*m,u=(t.min.z-_.z)*m),i>u||h>r)||((h>i||i!==i)&&(i=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,r,a){va.subVectors(e,t),qr.subVectors(i,t),xa.crossVectors(va,qr);let l=this.direction.dot(xa),h;if(l>0){if(r)return null;h=1}else if(l<0)h=-1,l=-l;else return null;yi.subVectors(this.origin,t);const u=h*this.direction.dot(qr.crossVectors(yi,qr));if(u<0)return null;const d=h*this.direction.dot(va.cross(yi));if(d<0||u+d>l)return null;const p=-h*yi.dot(xa);return p<0?null:this.at(p/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(t,e,i,r,a,l,h,u,d,p,m,_,g,M,S,v){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,h,u,d,p,m,_,g,M,S,v)}set(t,e,i,r,a,l,h,u,d,p,m,_,g,M,S,v){const x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=r,x[1]=a,x[5]=l,x[9]=h,x[13]=u,x[2]=d,x[6]=p,x[10]=m,x[14]=_,x[3]=g,x[7]=M,x[11]=S,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/ds.setFromMatrixColumn(t,0).length(),a=1/ds.setFromMatrixColumn(t,1).length(),l=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,a=t.z,l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){const _=l*p,g=l*m,M=h*p,S=h*m;e[0]=u*p,e[4]=-u*m,e[8]=d,e[1]=g+M*d,e[5]=_-S*d,e[9]=-h*u,e[2]=S-_*d,e[6]=M+g*d,e[10]=l*u}else if(t.order==="YXZ"){const _=u*p,g=u*m,M=d*p,S=d*m;e[0]=_+S*h,e[4]=M*h-g,e[8]=l*d,e[1]=l*m,e[5]=l*p,e[9]=-h,e[2]=g*h-M,e[6]=S+_*h,e[10]=l*u}else if(t.order==="ZXY"){const _=u*p,g=u*m,M=d*p,S=d*m;e[0]=_-S*h,e[4]=-l*m,e[8]=M+g*h,e[1]=g+M*h,e[5]=l*p,e[9]=S-_*h,e[2]=-l*d,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){const _=l*p,g=l*m,M=h*p,S=h*m;e[0]=u*p,e[4]=M*d-g,e[8]=_*d+S,e[1]=u*m,e[5]=S*d+_,e[9]=g*d-M,e[2]=-d,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){const _=l*u,g=l*d,M=h*u,S=h*d;e[0]=u*p,e[4]=S-_*m,e[8]=M*m+g,e[1]=m,e[5]=l*p,e[9]=-h*p,e[2]=-d*p,e[6]=g*m+M,e[10]=_-S*m}else if(t.order==="XZY"){const _=l*u,g=l*d,M=h*u,S=h*d;e[0]=u*p,e[4]=-m,e[8]=d*p,e[1]=_*m+S,e[5]=l*p,e[9]=g*m-M,e[2]=M*m-g,e[6]=h*p,e[10]=S*m+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Lp)}lookAt(t,e,i){const r=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Mi.crossVectors(i,pn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Mi.crossVectors(i,pn)),Mi.normalize(),Yr.crossVectors(pn,Mi),r[0]=Mi.x,r[4]=Yr.x,r[8]=pn.x,r[1]=Mi.y,r[5]=Yr.y,r[9]=pn.y,r[2]=Mi.z,r[6]=Yr.z,r[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,l=i[0],h=i[4],u=i[8],d=i[12],p=i[1],m=i[5],_=i[9],g=i[13],M=i[2],S=i[6],v=i[10],x=i[14],P=i[3],A=i[7],E=i[11],D=i[15],N=r[0],U=r[4],z=r[8],C=r[12],b=r[1],O=r[5],V=r[9],$=r[13],it=r[2],et=r[6],tt=r[10],at=r[14],W=r[3],wt=r[7],rt=r[11],yt=r[15];return a[0]=l*N+h*b+u*it+d*W,a[4]=l*U+h*O+u*et+d*wt,a[8]=l*z+h*V+u*tt+d*rt,a[12]=l*C+h*$+u*at+d*yt,a[1]=p*N+m*b+_*it+g*W,a[5]=p*U+m*O+_*et+g*wt,a[9]=p*z+m*V+_*tt+g*rt,a[13]=p*C+m*$+_*at+g*yt,a[2]=M*N+S*b+v*it+x*W,a[6]=M*U+S*O+v*et+x*wt,a[10]=M*z+S*V+v*tt+x*rt,a[14]=M*C+S*$+v*at+x*yt,a[3]=P*N+A*b+E*it+D*W,a[7]=P*U+A*O+E*et+D*wt,a[11]=P*z+A*V+E*tt+D*rt,a[15]=P*C+A*$+E*at+D*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],l=t[1],h=t[5],u=t[9],d=t[13],p=t[2],m=t[6],_=t[10],g=t[14],M=t[3],S=t[7],v=t[11],x=t[15];return M*(+a*u*m-r*d*m-a*h*_+i*d*_+r*h*g-i*u*g)+S*(+e*u*g-e*d*_+a*l*_-r*l*g+r*d*p-a*u*p)+v*(+e*d*m-e*h*g-a*l*m+i*l*g+a*h*p-i*d*p)+x*(-r*h*p-e*u*m+e*h*_+r*l*m-i*l*_+i*u*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=t[9],_=t[10],g=t[11],M=t[12],S=t[13],v=t[14],x=t[15],P=m*v*d-S*_*d+S*u*g-h*v*g-m*u*x+h*_*x,A=M*_*d-p*v*d-M*u*g+l*v*g+p*u*x-l*_*x,E=p*S*d-M*m*d+M*h*g-l*S*g-p*h*x+l*m*x,D=M*m*u-p*S*u-M*h*_+l*S*_+p*h*v-l*m*v,N=e*P+i*A+r*E+a*D;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return t[0]=P*U,t[1]=(S*_*a-m*v*a-S*r*g+i*v*g+m*r*x-i*_*x)*U,t[2]=(h*v*a-S*u*a+S*r*d-i*v*d-h*r*x+i*u*x)*U,t[3]=(m*u*a-h*_*a-m*r*d+i*_*d+h*r*g-i*u*g)*U,t[4]=A*U,t[5]=(p*v*a-M*_*a+M*r*g-e*v*g-p*r*x+e*_*x)*U,t[6]=(M*u*a-l*v*a-M*r*d+e*v*d+l*r*x-e*u*x)*U,t[7]=(l*_*a-p*u*a+p*r*d-e*_*d-l*r*g+e*u*g)*U,t[8]=E*U,t[9]=(M*m*a-p*S*a-M*i*g+e*S*g+p*i*x-e*m*x)*U,t[10]=(l*S*a-M*h*a+M*i*d-e*S*d-l*i*x+e*h*x)*U,t[11]=(p*h*a-l*m*a-p*i*d+e*m*d+l*i*g-e*h*g)*U,t[12]=D*U,t[13]=(p*S*r-M*m*r+M*i*_-e*S*_-p*i*v+e*m*v)*U,t[14]=(M*h*r-l*S*r-M*i*u+e*S*u+l*i*v-e*h*v)*U,t[15]=(l*m*r-p*h*r+p*i*u-e*m*u-l*i*_+e*h*_)*U,this}scale(t){const e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),a=1-i,l=t.x,h=t.y,u=t.z,d=a*l,p=a*h;return this.set(d*l+i,d*h-r*u,d*u+r*h,0,d*h+r*u,p*h+i,p*u-r*l,0,d*u-r*h,p*u+r*l,a*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,l){return this.set(1,i,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,a=e._x,l=e._y,h=e._z,u=e._w,d=a+a,p=l+l,m=h+h,_=a*d,g=a*p,M=a*m,S=l*p,v=l*m,x=h*m,P=u*d,A=u*p,E=u*m,D=i.x,N=i.y,U=i.z;return r[0]=(1-(S+x))*D,r[1]=(g+E)*D,r[2]=(M-A)*D,r[3]=0,r[4]=(g-E)*N,r[5]=(1-(_+x))*N,r[6]=(v+P)*N,r[7]=0,r[8]=(M+A)*U,r[9]=(v-P)*U,r[10]=(1-(_+S))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let a=ds.set(r[0],r[1],r[2]).length();const l=ds.set(r[4],r[5],r[6]).length(),h=ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],Pn.copy(this);const d=1/a,p=1/l,m=1/h;return Pn.elements[0]*=d,Pn.elements[1]*=d,Pn.elements[2]*=d,Pn.elements[4]*=p,Pn.elements[5]*=p,Pn.elements[6]*=p,Pn.elements[8]*=m,Pn.elements[9]*=m,Pn.elements[10]*=m,e.setFromRotationMatrix(Pn),i.x=a,i.y=l,i.z=h,this}makePerspective(t,e,i,r,a,l,h=Zn,u=!1){const d=this.elements,p=2*a/(e-t),m=2*a/(i-r),_=(e+t)/(e-t),g=(i+r)/(i-r);let M,S;if(u)M=a/(l-a),S=l*a/(l-a);else if(h===Zn)M=-(l+a)/(l-a),S=-2*l*a/(l-a);else if(h===Po)M=-l/(l-a),S=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=m,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=S,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,r,a,l,h=Zn,u=!1){const d=this.elements,p=2/(e-t),m=2/(i-r),_=-(e+t)/(e-t),g=-(i+r)/(i-r);let M,S;if(u)M=1/(l-a),S=l/(l-a);else if(h===Zn)M=-2/(l-a),S=-(l+a)/(l-a);else if(h===Po)M=-1/(l-a),S=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=m,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=M,d[14]=S,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ds=new k,Pn=new Ne,Rp=new k(0,0,0),Lp=new k(1,1,1),Mi=new k,Yr=new k,pn=new k,dh=new Ne,fh=new qi;class Kn{constructor(t=0,e=0,i=0,r=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,a=r[0],l=r[4],h=r[8],u=r[1],d=r[5],p=r[9],m=r[2],_=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,g),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(le(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-le(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(h,g));break;case"XZY":this._z=Math.asin(-le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,a)):(this._x=Math.atan2(-p,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Hu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ip=0;const ph=new k,fs=new qi,si=new Ne,Kr=new k,ir=new k,Dp=new k,Np=new qi,mh=new k(1,0,0),_h=new k(0,1,0),gh=new k(0,0,1),vh={type:"added"},Up={type:"removed"},ps={type:"childadded",child:null},ya={type:"childremoved",child:null};class Ue extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new k,e=new Kn,i=new qi,r=new k(1,1,1);function a(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ae}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ir,Kr,this.up):si.lookAt(Kr,ir,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(si),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const u=h.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){const m=u[d];a(t.shapes,m)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(a(t.materials,this.material[u]));r.material=h}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){const u=this.animations[h];r.animations.push(a(t.animations,u))}}if(e){const h=l(t.geometries),u=l(t.materials),d=l(t.textures),p=l(t.images),m=l(t.shapes),_=l(t.skeletons),g=l(t.animations),M=l(t.nodes);h.length>0&&(i.geometries=h),u.length>0&&(i.materials=u),d.length>0&&(i.textures=d),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),_.length>0&&(i.skeletons=_),g.length>0&&(i.animations=g),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(h){const u=[];for(const d in h){const p=h[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ue.DEFAULT_UP=new k(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new k,ri=new k,Ma=new k,oi=new k,ms=new k,_s=new k,xh=new k,Sa=new k,Ea=new k,wa=new k,Ta=new Be,ba=new Be,Aa=new Be;class In{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Cn.subVectors(t,e),r.cross(Cn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){Cn.subVectors(r,e),ri.subVectors(i,e),Ma.subVectors(t,e);const l=Cn.dot(Cn),h=Cn.dot(ri),u=Cn.dot(Ma),d=ri.dot(ri),p=ri.dot(Ma),m=l*d-h*h;if(m===0)return a.set(0,0,0),null;const _=1/m,g=(d*u-h*p)*_,M=(l*p-h*u)*_;return a.set(1-g-M,M,g)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,r,a,l,h,u){return this.getBarycoord(t,e,i,r,oi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,oi.x),u.addScaledVector(l,oi.y),u.addScaledVector(h,oi.z),u)}static getInterpolatedAttribute(t,e,i,r,a,l){return Ta.setScalar(0),ba.setScalar(0),Aa.setScalar(0),Ta.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,i),Aa.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Ta,a.x),l.addScaledVector(ba,a.y),l.addScaledVector(Aa,a.z),l}static isFrontFacing(t,e,i,r){return Cn.subVectors(i,e),ri.subVectors(t,e),Cn.cross(ri).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Cn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return In.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return In.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return In.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return In.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return In.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,a=this.c;let l,h;ms.subVectors(r,i),_s.subVectors(a,i),Sa.subVectors(t,i);const u=ms.dot(Sa),d=_s.dot(Sa);if(u<=0&&d<=0)return e.copy(i);Ea.subVectors(t,r);const p=ms.dot(Ea),m=_s.dot(Ea);if(p>=0&&m<=p)return e.copy(r);const _=u*m-p*d;if(_<=0&&u>=0&&p<=0)return l=u/(u-p),e.copy(i).addScaledVector(ms,l);wa.subVectors(t,a);const g=ms.dot(wa),M=_s.dot(wa);if(M>=0&&g<=M)return e.copy(a);const S=g*d-u*M;if(S<=0&&d>=0&&M<=0)return h=d/(d-M),e.copy(i).addScaledVector(_s,h);const v=p*M-g*m;if(v<=0&&m-p>=0&&g-M>=0)return xh.subVectors(a,r),h=(m-p)/(m-p+(g-M)),e.copy(r).addScaledVector(xh,h);const x=1/(v+S+_);return l=S*x,h=_*x,e.copy(i).addScaledVector(ms,l).addScaledVector(_s,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Pa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ue{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=$l(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,l=2*i-a;this.r=Pa(l,a,t+1/3),this.g=Pa(l,a,t),this.b=Pa(l,a,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=cn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Ee.workingToColorSpace($e.copy(this),t),Math.round(le($e.r*255,0,255))*65536+Math.round(le($e.g*255,0,255))*256+Math.round(le($e.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace($e.copy(this),e);const i=$e.r,r=$e.g,a=$e.b,l=Math.max(i,r,a),h=Math.min(i,r,a);let u,d;const p=(h+l)/2;if(h===l)u=0,d=0;else{const m=l-h;switch(d=p<=.5?m/(l+h):m/(2-l-h),l){case i:u=(r-a)/m+(r<a?6:0);break;case r:u=(a-i)/m+2;break;case a:u=(i-r)/m+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=cn){Ee.workingToColorSpace($e.copy(this),t);const e=$e.r,i=$e.g,r=$e.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(jr);const i=dr(Si.h,jr.h,e),r=dr(Si.s,jr.s,e),a=dr(Si.l,jr.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new ue;ue.NAMES=Vu;let Op=0;class ks extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ps,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==$a&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const l=[];for(const h in a){const u=a[h];delete u.metadata,l.push(u)}return l}if(e){const a=r(t.textures),l=r(t.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ro extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new k,Jr=new xt;let Fp=0;class rn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),r=en(r,this.array),a=en(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}}class Gu extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Wu extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Bp=0;const Mn=new Ne,Ca=new Ue,gs=new k,mn=new $i,sr=new $i,Ze=new k;class ze extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Wu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ae().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,i){return Mn.makeTranslation(t,e,i),this.applyMatrix4(Mn),this}scale(t,e,i){return Mn.makeScale(t,e,i),this.applyMatrix4(Mn),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,a=t.length;r<a;r++){const l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new be(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];mn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){const h=e[a];sr.setFromBufferAttribute(h),this.morphTargetsRelative?(Ze.addVectors(mn.min,sr.min),mn.expandByPoint(Ze),Ze.addVectors(mn.max,sr.max),mn.expandByPoint(Ze)):(mn.expandByPoint(sr.min),mn.expandByPoint(sr.max))}mn.getCenter(i);let r=0;for(let a=0,l=t.count;a<l;a++)Ze.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(Ze));if(e)for(let a=0,l=e.length;a<l;a++){const h=e[a],u=this.morphTargetsRelative;for(let d=0,p=h.count;d<p;d++)Ze.fromBufferAttribute(h,d),u&&(gs.fromBufferAttribute(t,d),Ze.add(gs)),r=Math.max(r,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));const l=this.getAttribute("tangent"),h=[],u=[];for(let z=0;z<i.count;z++)h[z]=new k,u[z]=new k;const d=new k,p=new k,m=new k,_=new xt,g=new xt,M=new xt,S=new k,v=new k;function x(z,C,b){d.fromBufferAttribute(i,z),p.fromBufferAttribute(i,C),m.fromBufferAttribute(i,b),_.fromBufferAttribute(a,z),g.fromBufferAttribute(a,C),M.fromBufferAttribute(a,b),p.sub(d),m.sub(d),g.sub(_),M.sub(_);const O=1/(g.x*M.y-M.x*g.y);isFinite(O)&&(S.copy(p).multiplyScalar(M.y).addScaledVector(m,-g.y).multiplyScalar(O),v.copy(m).multiplyScalar(g.x).addScaledVector(p,-M.x).multiplyScalar(O),h[z].add(S),h[C].add(S),h[b].add(S),u[z].add(v),u[C].add(v),u[b].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let z=0,C=P.length;z<C;++z){const b=P[z],O=b.start,V=b.count;for(let $=O,it=O+V;$<it;$+=3)x(t.getX($+0),t.getX($+1),t.getX($+2))}const A=new k,E=new k,D=new k,N=new k;function U(z){D.fromBufferAttribute(r,z),N.copy(D);const C=h[z];A.copy(C),A.sub(D.multiplyScalar(D.dot(C))).normalize(),E.crossVectors(N,C);const O=E.dot(u[z])<0?-1:1;l.setXYZW(z,A.x,A.y,A.z,O)}for(let z=0,C=P.length;z<C;++z){const b=P[z],O=b.start,V=b.count;for(let $=O,it=O+V;$<it;$+=3)U(t.getX($+0)),U(t.getX($+1)),U(t.getX($+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,g=i.count;_<g;_++)i.setXYZ(_,0,0,0);const r=new k,a=new k,l=new k,h=new k,u=new k,d=new k,p=new k,m=new k;if(t)for(let _=0,g=t.count;_<g;_+=3){const M=t.getX(_+0),S=t.getX(_+1),v=t.getX(_+2);r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,S),l.fromBufferAttribute(e,v),p.subVectors(l,a),m.subVectors(r,a),p.cross(m),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,v),h.add(p),u.add(p),d.add(p),i.setXYZ(M,h.x,h.y,h.z),i.setXYZ(S,u.x,u.y,u.z),i.setXYZ(v,d.x,d.y,d.z)}else for(let _=0,g=e.count;_<g;_+=3)r.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),p.subVectors(l,a),m.subVectors(r,a),p.cross(m),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(h,u){const d=h.array,p=h.itemSize,m=h.normalized,_=new d.constructor(u.length*p);let g=0,M=0;for(let S=0,v=u.length;S<v;S++){h.isInterleavedBufferAttribute?g=u[S]*h.data.stride+h.offset:g=u[S]*p;for(let x=0;x<p;x++)_[M++]=d[g++]}return new rn(_,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,i=this.index.array,r=this.attributes;for(const h in r){const u=r[h],d=t(u,i);e.setAttribute(h,d)}const a=this.morphAttributes;for(const h in a){const u=[],d=a[h];for(let p=0,m=d.length;p<m;p++){const _=d[p],g=t(_,i);u.push(g)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let h=0,u=l.length;h<u;h++){const d=l[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const u in i){const d=i[u];t.data.attributes[u]=d.toJSON(t.data)}const r={};let a=!1;for(const u in this.morphAttributes){const d=this.morphAttributes[u],p=[];for(let m=0,_=d.length;m<_;m++){const g=d[m];p.push(g.toJSON(t.data))}p.length>0&&(r[u]=p,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const d in r){const p=r[d];this.setAttribute(d,p.clone(e))}const a=t.morphAttributes;for(const d in a){const p=[],m=a[d];for(let _=0,g=m.length;_<g;_++)p.push(m[_].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;const l=t.groups;for(let d=0,p=l.length;d<p;d++){const m=l[d];this.addGroup(m.start,m.count,m.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yh=new Ne,Oi=new ec,$r=new zs,Mh=new k,Qr=new k,to=new k,eo=new k,Ra=new k,no=new k,Sh=new k,io=new k;class we extends Ue{constructor(t=new ze,e=new Ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,l=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const h=this.morphTargetInfluences;if(a&&h){no.set(0,0,0);for(let u=0,d=a.length;u<d;u++){const p=h[u],m=a[u];p!==0&&(Ra.fromBufferAttribute(m,t),l?no.addScaledVector(Ra,p):no.addScaledVector(Ra.sub(e),p))}e.add(no)}return e}raycast(t,e){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(a),Oi.copy(t.ray).recast(t.near),!($r.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere($r,Mh)===null||Oi.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(yh.copy(a).invert(),Oi.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,i){let r;const a=this.geometry,l=this.material,h=a.index,u=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,_=a.groups,g=a.drawRange;if(h!==null)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const v=_[M],x=l[v.materialIndex],P=Math.max(v.start,g.start),A=Math.min(h.count,Math.min(v.start+v.count,g.start+g.count));for(let E=P,D=A;E<D;E+=3){const N=h.getX(E),U=h.getX(E+1),z=h.getX(E+2);r=so(this,x,t,i,d,p,m,N,U,z),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{const M=Math.max(0,g.start),S=Math.min(h.count,g.start+g.count);for(let v=M,x=S;v<x;v+=3){const P=h.getX(v),A=h.getX(v+1),E=h.getX(v+2);r=so(this,l,t,i,d,p,m,P,A,E),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const v=_[M],x=l[v.materialIndex],P=Math.max(v.start,g.start),A=Math.min(u.count,Math.min(v.start+v.count,g.start+g.count));for(let E=P,D=A;E<D;E+=3){const N=E,U=E+1,z=E+2;r=so(this,x,t,i,d,p,m,N,U,z),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{const M=Math.max(0,g.start),S=Math.min(u.count,g.start+g.count);for(let v=M,x=S;v<x;v+=3){const P=v,A=v+1,E=v+2;r=so(this,l,t,i,d,p,m,P,A,E),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}}function zp(s,t,e,i,r,a,l,h){let u;if(t.side===sn?u=i.intersectTriangle(l,a,r,!0,h):u=i.intersectTriangle(r,a,l,t.side===Pi,h),u===null)return null;io.copy(h),io.applyMatrix4(s.matrixWorld);const d=e.ray.origin.distanceTo(io);return d<e.near||d>e.far?null:{distance:d,point:io.clone(),object:s}}function so(s,t,e,i,r,a,l,h,u,d){s.getVertexPosition(h,Qr),s.getVertexPosition(u,to),s.getVertexPosition(d,eo);const p=zp(s,t,e,i,Qr,to,eo,Sh);if(p){const m=new k;In.getBarycoord(Sh,Qr,to,eo,m),r&&(p.uv=In.getInterpolatedAttribute(r,h,u,d,m,new xt)),a&&(p.uv1=In.getInterpolatedAttribute(a,h,u,d,m,new xt)),l&&(p.normal=In.getInterpolatedAttribute(l,h,u,d,m,new k),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const _={a:h,b:u,c:d,normal:new k,materialIndex:0};In.getNormal(Qr,to,eo,_.normal),p.face=_,p.barycoord=m}return p}class Un extends ze{constructor(t=1,e=1,i=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:l};const h=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);const u=[],d=[],p=[],m=[];let _=0,g=0;M("z","y","x",-1,-1,i,e,t,l,a,0),M("z","y","x",1,-1,i,e,-t,l,a,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,a,4),M("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(u),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(m,2));function M(S,v,x,P,A,E,D,N,U,z,C){const b=E/U,O=D/z,V=E/2,$=D/2,it=N/2,et=U+1,tt=z+1;let at=0,W=0;const wt=new k;for(let rt=0;rt<tt;rt++){const yt=rt*O-$;for(let Xt=0;Xt<et;Xt++){const Qt=Xt*b-V;wt[S]=Qt*P,wt[v]=yt*A,wt[x]=it,d.push(wt.x,wt.y,wt.z),wt[S]=0,wt[v]=0,wt[x]=N>0?1:-1,p.push(wt.x,wt.y,wt.z),m.push(Xt/U),m.push(1-rt/z),at+=1}}for(let rt=0;rt<z;rt++)for(let yt=0;yt<U;yt++){const Xt=_+yt+et*rt,Qt=_+yt+et*(rt+1),$t=_+(yt+1)+et*(rt+1),Ft=_+(yt+1)+et*rt;u.push(Xt,Qt,Ft),u.push(Qt,$t,Ft),W+=6}h.addGroup(g,W,C),g+=W,_+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const r=s[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function nn(s){const t={};for(let e=0;e<s.length;e++){const i=Us(s[e]);for(const r in i)t[r]=i[r]}return t}function kp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Hp={clone:Us,merge:nn};var Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Zu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new k,Eh=new xt,wh=new xt;class _n extends Zu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,wh),e.subVectors(wh,Eh)}setViewOffset(t,e,i,r,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const u=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/u,e-=l.offsetY*i/d,r*=l.width/u,i*=l.height/d}const h=this.filmOffset;h!==0&&(a+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vs=-90,xs=1;class Wp extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new _n(vs,xs,t,e);r.layers=this.layers,this.add(r);const a=new _n(vs,xs,t,e);a.layers=this.layers,this.add(a);const l=new _n(vs,xs,t,e);l.layers=this.layers,this.add(l);const h=new _n(vs,xs,t,e);h.layers=this.layers,this.add(h);const u=new _n(vs,xs,t,e);u.layers=this.layers,this.add(u);const d=new _n(vs,xs,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,a,l,h,u]=e;for(const d of e)this.remove(d);if(t===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,l,h,u,d,p]=this.children,m=t.getRenderTarget(),_=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,l),t.setRenderTarget(i,2,r),t.render(e,h),t.setRenderTarget(i,3,r),t.render(e,u),t.setRenderTarget(i,4,r),t.render(e,d),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,r),t.render(e,p),t.setRenderTarget(m,_,g),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class qu extends Qe{constructor(t=[],e=Ls,i,r,a,l,h,u,d,p){super(t,e,i,r,a,l,h,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xp extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new qu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Un(5,5,5),a=new pi({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:bi});a.uniforms.tEquirect.value=e;const l=new we(r,a),h=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Wn),new Wp(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(a)}}class qn extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zp={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,l=null;const h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(const S of t.hand.values()){const v=e.getJointPose(S,i),x=this._getHandJoint(d,S);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}const p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],_=p.position.distanceTo(m.position),g=.02,M=.005;d.inputState.pinching&&_>g+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&_<=g-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));h!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Lo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new Lo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qp extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yp extends Qe{constructor(t=null,e=1,i=1,r,a,l,h,u,d=gn,p=gn,m,_){super(null,l,h,u,d,p,r,a,m,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Th extends rn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new Ne,bh=new Ne,ro=[],Ah=new $i,Kp=new Ne,rr=new we,or=new zs;class Eo extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Th(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),Ah.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),or.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,l=t*a+1;for(let h=0;h<i.length;h++)i[h]=r[l+h]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),t.ray.intersectsSphere(or)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ys),bh.multiplyMatrices(i,ys),rr.matrixWorld=bh,rr.raycast(t,ro);for(let l=0,h=ro.length;l<h;l++){const u=ro[l];u.instanceId=a,u.object=this,e.push(u)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Th(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yp(new Float32Array(r*this.count),r,this.count,Yl,Xn));const a=this.morphTexture.source.data.data;let l=0;for(let d=0;d<i.length;d++)l+=i[d];const h=this.geometry.morphTargetsRelative?1:1-l,u=r*t;a[u]=h,a.set(i,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ia=new k,jp=new k,Jp=new ae;class wi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ia.subVectors(i,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ia),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Jp.getNormalMatrix(t),r=this.coplanarPoint(Ia).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new zs,$p=new xt(.5,.5),oo=new k;class nc{constructor(t=new wi,e=new wi,i=new wi,r=new wi,a=new wi,l=new wi){this.planes=[t,e,i,r,a,l]}set(t,e,i,r,a,l){const h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(r),h[4].copy(a),h[5].copy(l),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zn,i=!1){const r=this.planes,a=t.elements,l=a[0],h=a[1],u=a[2],d=a[3],p=a[4],m=a[5],_=a[6],g=a[7],M=a[8],S=a[9],v=a[10],x=a[11],P=a[12],A=a[13],E=a[14],D=a[15];if(r[0].setComponents(d-l,g-p,x-M,D-P).normalize(),r[1].setComponents(d+l,g+p,x+M,D+P).normalize(),r[2].setComponents(d+h,g+m,x+S,D+A).normalize(),r[3].setComponents(d-h,g-m,x-S,D-A).normalize(),i)r[4].setComponents(u,_,v,E).normalize(),r[5].setComponents(d-u,g-_,x-v,D-E).normalize();else if(r[4].setComponents(d-u,g-_,x-v,D-E).normalize(),e===Zn)r[5].setComponents(d+u,g+_,x+v,D+E).normalize();else if(e===Po)r[5].setComponents(u,_,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);const e=$p.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(oo.x=r.normal.x>0?t.max.x:t.min.x,oo.y=r.normal.y>0?t.max.y:t.min.y,oo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yu extends ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ph=new Ne,Fl=new ec,ao=new zs,lo=new k;class Qp extends Ue{constructor(t=new ze,e=new Yu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(r),ao.radius+=a,t.ray.intersectsSphere(ao)===!1)return;Ph.copy(r).invert(),Fl.copy(t.ray).applyMatrix4(Ph);const h=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=h*h,d=i.index,m=i.attributes.position;if(d!==null){const _=Math.max(0,l.start),g=Math.min(d.count,l.start+l.count);for(let M=_,S=g;M<S;M++){const v=d.getX(M);lo.fromBufferAttribute(m,v),Ch(lo,v,u,r,t,e,this)}}else{const _=Math.max(0,l.start),g=Math.min(m.count,l.start+l.count);for(let M=_,S=g;M<S;M++)lo.fromBufferAttribute(m,M),Ch(lo,M,u,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function Ch(s,t,e,i,r,a,l){const h=Fl.distanceSqToPoint(s);if(h<e){const u=new k;Fl.closestPointToPoint(s,u),u.applyMatrix4(i);const d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;a.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}class tm extends Qe{constructor(t,e,i,r,a,l,h,u,d){super(t,e,i,r,a,l,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ku extends Qe{constructor(t,e,i=Zi,r,a,l,h=gn,u=gn,d,p=vr,m=1){if(p!==vr&&p!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:e,depth:m};super(_,r,a,l,h,u,p,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ju extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oo extends ze{constructor(t=1,e=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:a},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const l=[],h=[],u=[],d=[],p=e/2,m=Math.PI/2*t,_=e,g=2*m+_,M=i*2+a,S=r+1,v=new k,x=new k;for(let P=0;P<=M;P++){let A=0,E=0,D=0,N=0;if(P<=i){const C=P/i,b=C*Math.PI/2;E=-p-t*Math.cos(b),D=t*Math.sin(b),N=-t*Math.cos(b),A=C*m}else if(P<=i+a){const C=(P-i)/a;E=-p+C*e,D=t,N=0,A=m+C*_}else{const C=(P-i-a)/i,b=C*Math.PI/2;E=p+t*Math.sin(b),D=t*Math.cos(b),N=t*Math.sin(b),A=m+_+C*m}const U=Math.max(0,Math.min(1,A/g));let z=0;P===0?z=.5/r:P===M&&(z=-.5/r);for(let C=0;C<=r;C++){const b=C/r,O=b*Math.PI*2,V=Math.sin(O),$=Math.cos(O);x.x=-D*$,x.y=E,x.z=D*V,h.push(x.x,x.y,x.z),v.set(-D*$,N,D*V),v.normalize(),u.push(v.x,v.y,v.z),d.push(b+z,U)}if(P>0){const C=(P-1)*S;for(let b=0;b<r;b++){const O=C+b,V=C+b+1,$=P*S+b,it=P*S+b+1;l.push(O,V,$),l.push(V,it,$)}}}this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Os extends ze{constructor(t=1,e=1,i=1,r=32,a=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:h,thetaLength:u};const d=this;r=Math.floor(r),a=Math.floor(a);const p=[],m=[],_=[],g=[];let M=0;const S=[],v=i/2;let x=0;P(),l===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(p),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(g,2));function P(){const E=new k,D=new k;let N=0;const U=(e-t)/i;for(let z=0;z<=a;z++){const C=[],b=z/a,O=b*(e-t)+t;for(let V=0;V<=r;V++){const $=V/r,it=$*u+h,et=Math.sin(it),tt=Math.cos(it);D.x=O*et,D.y=-b*i+v,D.z=O*tt,m.push(D.x,D.y,D.z),E.set(et,U,tt).normalize(),_.push(E.x,E.y,E.z),g.push($,1-b),C.push(M++)}S.push(C)}for(let z=0;z<r;z++)for(let C=0;C<a;C++){const b=S[C][z],O=S[C+1][z],V=S[C+1][z+1],$=S[C][z+1];(t>0||C!==0)&&(p.push(b,O,$),N+=3),(e>0||C!==a-1)&&(p.push(O,V,$),N+=3)}d.addGroup(x,N,0),x+=N}function A(E){const D=M,N=new xt,U=new k;let z=0;const C=E===!0?t:e,b=E===!0?1:-1;for(let V=1;V<=r;V++)m.push(0,v*b,0),_.push(0,b,0),g.push(.5,.5),M++;const O=M;for(let V=0;V<=r;V++){const it=V/r*u+h,et=Math.cos(it),tt=Math.sin(it);U.x=C*tt,U.y=v*b,U.z=C*et,m.push(U.x,U.y,U.z),_.push(0,b,0),N.x=et*.5+.5,N.y=tt*.5*b+.5,g.push(N.x,N.y),M++}for(let V=0;V<r;V++){const $=D+V,it=O+V;E===!0?p.push(it,it+1,$):p.push(it+1,it,$),z+=3}d.addGroup(x,z,E===!0?1:2),x+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ic extends ze{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const a=[],l=[];h(r),d(i),p(),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(a.slice(),3)),this.setAttribute("uv",new be(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(P){const A=new k,E=new k,D=new k;for(let N=0;N<e.length;N+=3)g(e[N+0],A),g(e[N+1],E),g(e[N+2],D),u(A,E,D,P)}function u(P,A,E,D){const N=D+1,U=[];for(let z=0;z<=N;z++){U[z]=[];const C=P.clone().lerp(E,z/N),b=A.clone().lerp(E,z/N),O=N-z;for(let V=0;V<=O;V++)V===0&&z===N?U[z][V]=C:U[z][V]=C.clone().lerp(b,V/O)}for(let z=0;z<N;z++)for(let C=0;C<2*(N-z)-1;C++){const b=Math.floor(C/2);C%2===0?(_(U[z][b+1]),_(U[z+1][b]),_(U[z][b])):(_(U[z][b+1]),_(U[z+1][b+1]),_(U[z+1][b]))}}function d(P){const A=new k;for(let E=0;E<a.length;E+=3)A.x=a[E+0],A.y=a[E+1],A.z=a[E+2],A.normalize().multiplyScalar(P),a[E+0]=A.x,a[E+1]=A.y,a[E+2]=A.z}function p(){const P=new k;for(let A=0;A<a.length;A+=3){P.x=a[A+0],P.y=a[A+1],P.z=a[A+2];const E=v(P)/2/Math.PI+.5,D=x(P)/Math.PI+.5;l.push(E,1-D)}M(),m()}function m(){for(let P=0;P<l.length;P+=6){const A=l[P+0],E=l[P+2],D=l[P+4],N=Math.max(A,E,D),U=Math.min(A,E,D);N>.9&&U<.1&&(A<.2&&(l[P+0]+=1),E<.2&&(l[P+2]+=1),D<.2&&(l[P+4]+=1))}}function _(P){a.push(P.x,P.y,P.z)}function g(P,A){const E=P*3;A.x=t[E+0],A.y=t[E+1],A.z=t[E+2]}function M(){const P=new k,A=new k,E=new k,D=new k,N=new xt,U=new xt,z=new xt;for(let C=0,b=0;C<a.length;C+=9,b+=6){P.set(a[C+0],a[C+1],a[C+2]),A.set(a[C+3],a[C+4],a[C+5]),E.set(a[C+6],a[C+7],a[C+8]),N.set(l[b+0],l[b+1]),U.set(l[b+2],l[b+3]),z.set(l[b+4],l[b+5]),D.copy(P).add(A).add(E).divideScalar(3);const O=v(D);S(N,b+0,P,O),S(U,b+2,A,O),S(z,b+4,E,O)}}function S(P,A,E,D){D<0&&P.x===1&&(l[A]=P.x-1),E.x===0&&E.z===0&&(l[A]=D/2/Math.PI+.5)}function v(P){return Math.atan2(P.z,-P.x)}function x(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ic(t.vertices,t.indices,t.radius,t.details)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const a=i.length;let l;e?l=e:l=t*i[a-1];let h=0,u=a-1,d;for(;h<=u;)if(r=Math.floor(h+(u-h)/2),d=i[r]-l,d<0)h=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,i[r]===l)return r/(a-1);const p=i[r],_=i[r+1]-p,g=(l-p)/_;return(r+g)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);const l=this.getPoint(r),h=this.getPoint(a),u=e||(l.isVector2?new xt:new k);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new k,r=[],a=[],l=[],h=new k,u=new Ne;for(let g=0;g<=t;g++){const M=g/t;r[g]=this.getTangentAt(M,new k)}a[0]=new k,l[0]=new k;let d=Number.MAX_VALUE;const p=Math.abs(r[0].x),m=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=d&&(d=p,i.set(1,0,0)),m<=d&&(d=m,i.set(0,1,0)),_<=d&&i.set(0,0,1),h.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],h),l[0].crossVectors(r[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),l[g]=l[g-1].clone(),h.crossVectors(r[g-1],r[g]),h.length()>Number.EPSILON){h.normalize();const M=Math.acos(le(r[g-1].dot(r[g]),-1,1));a[g].applyMatrix4(u.makeRotationAxis(h,M))}l[g].crossVectors(r[g],a[g])}if(e===!0){let g=Math.acos(le(a[0].dot(a[t]),-1,1));g/=t,r[0].dot(h.crossVectors(a[0],a[t]))>0&&(g=-g);for(let M=1;M<=t;M++)a[M].applyMatrix4(u.makeRotationAxis(r[M],g*M)),l[M].crossVectors(r[M],a[M])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sc extends jn{constructor(t=0,e=0,i=1,r=1,a=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new xt){const i=e,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);const h=this.aStartAngle+t*a;let u=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),_=u-this.aX,g=d-this.aY;u=_*p-g*m+this.aX,d=_*m+g*p+this.aY}return i.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class em extends sc{constructor(t,e,i,r,a,l){super(t,e,i,i,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}}function rc(){let s=0,t=0,e=0,i=0;function r(a,l,h,u){s=a,t=h,e=-3*a+3*l-2*h-u,i=2*a-2*l+h+u}return{initCatmullRom:function(a,l,h,u,d){r(l,h,d*(h-a),d*(u-l))},initNonuniformCatmullRom:function(a,l,h,u,d,p,m){let _=(l-a)/d-(h-a)/(d+p)+(h-l)/p,g=(h-l)/p-(u-l)/(p+m)+(u-h)/m;_*=p,g*=p,r(l,h,_,g)},calc:function(a){const l=a*a,h=l*a;return s+t*a+e*l+i*h}}}const co=new k,Da=new rc,Na=new rc,Ua=new rc;class nm extends jn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new k){const i=e,r=this.points,a=r.length,l=(a-(this.closed?0:1))*t;let h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:u===0&&h===a-1&&(h=a-2,u=1);let d,p;this.closed||h>0?d=r[(h-1)%a]:(co.subVectors(r[0],r[1]).add(r[0]),d=co);const m=r[h%a],_=r[(h+1)%a];if(this.closed||h+2<a?p=r[(h+2)%a]:(co.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=co),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let M=Math.pow(d.distanceToSquared(m),g),S=Math.pow(m.distanceToSquared(_),g),v=Math.pow(_.distanceToSquared(p),g);S<1e-4&&(S=1),M<1e-4&&(M=S),v<1e-4&&(v=S),Da.initNonuniformCatmullRom(d.x,m.x,_.x,p.x,M,S,v),Na.initNonuniformCatmullRom(d.y,m.y,_.y,p.y,M,S,v),Ua.initNonuniformCatmullRom(d.z,m.z,_.z,p.z,M,S,v)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(d.x,m.x,_.x,p.x,this.tension),Na.initCatmullRom(d.y,m.y,_.y,p.y,this.tension),Ua.initCatmullRom(d.z,m.z,_.z,p.z,this.tension));return i.set(Da.calc(u),Na.calc(u),Ua.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new k().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rh(s,t,e,i,r){const a=(i-t)*.5,l=(r-e)*.5,h=s*s,u=s*h;return(2*e-2*i+a+l)*u+(-3*e+3*i-2*a-l)*h+a*s+e}function im(s,t){const e=1-s;return e*e*t}function sm(s,t){return 2*(1-s)*s*t}function rm(s,t){return s*s*t}function fr(s,t,e,i){return im(s,t)+sm(s,e)+rm(s,i)}function om(s,t){const e=1-s;return e*e*e*t}function am(s,t){const e=1-s;return 3*e*e*s*t}function lm(s,t){return 3*(1-s)*s*s*t}function cm(s,t){return s*s*s*t}function pr(s,t,e,i,r){return om(s,t)+am(s,e)+lm(s,i)+cm(s,r)}class Ju extends jn{constructor(t=new xt,e=new xt,i=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new xt){const i=e,r=this.v0,a=this.v1,l=this.v2,h=this.v3;return i.set(pr(t,r.x,a.x,l.x,h.x),pr(t,r.y,a.y,l.y,h.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hm extends jn{constructor(t=new k,e=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new k){const i=e,r=this.v0,a=this.v1,l=this.v2,h=this.v3;return i.set(pr(t,r.x,a.x,l.x,h.x),pr(t,r.y,a.y,l.y,h.y),pr(t,r.z,a.z,l.z,h.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $u extends jn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class um extends jn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends jn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){const i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(fr(t,r.x,a.x,l.x),fr(t,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dm extends jn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(fr(t,r.x,a.x,l.x),fr(t,r.y,a.y,l.y),fr(t,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const i=e,r=this.points,a=(r.length-1)*t,l=Math.floor(a),h=a-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],m=r[l>r.length-3?r.length-1:l+2];return i.set(Rh(h,u.x,d.x,p.x,m.x),Rh(h,u.y,d.y,p.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new xt().fromArray(r))}return this}}var Bl=Object.freeze({__proto__:null,ArcCurve:em,CatmullRomCurve3:nm,CubicBezierCurve:Ju,CubicBezierCurve3:hm,EllipseCurve:sc,LineCurve:$u,LineCurve3:um,QuadraticBezierCurve:Qu,QuadraticBezierCurve3:dm,SplineCurve:td});class fm extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=i){const l=r[a]-i,h=this.curves[a],u=h.getLength(),d=u===0?0:1-l/u;return h.getPointAt(d,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,a=this.curves;r<a.length;r++){const l=a[r],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let d=0;d<u.length;d++){const p=u[d];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Bl[r.type]().fromJSON(r))}return this}}class Lh extends fm{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new $u(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const a=new Qu(this.currentPoint.clone(),new xt(t,e),new xt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,l){const h=new Ju(this.currentPoint.clone(),new xt(t,e),new xt(i,r),new xt(a,l));return this.curves.push(h),this.currentPoint.set(a,l),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new td(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,l){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,i,r,a,l),this}absarc(t,e,i,r,a,l){return this.absellipse(t,e,i,i,r,a,l),this}ellipse(t,e,i,r,a,l,h,u){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+d,e+p,i,r,a,l,h,u),this}absellipse(t,e,i,r,a,l,h,u){const d=new sc(t,e,i,r,a,l,h,u);if(this.curves.length>0){const m=d.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(d);const p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oc extends Lh{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Lh().fromJSON(r))}return this}}function pm(s,t,e=2){const i=t&&t.length,r=i?t[0]*e:s.length;let a=ed(s,0,r,e,!0);const l=[];if(!a||a.next===a.prev)return l;let h,u,d;if(i&&(a=xm(s,t,a,e)),s.length>80*e){h=1/0,u=1/0;let p=-1/0,m=-1/0;for(let _=e;_<r;_+=e){const g=s[_],M=s[_+1];g<h&&(h=g),M<u&&(u=M),g>p&&(p=g),M>m&&(m=M)}d=Math.max(p-h,m-u),d=d!==0?32767/d:0}return Mr(a,l,e,h,u,d,0),l}function ed(s,t,e,i,r){let a;if(r===Rm(s,t,e,i)>0)for(let l=t;l<e;l+=i)a=Ih(l/i|0,s[l],s[l+1],a);else for(let l=e-i;l>=t;l-=i)a=Ih(l/i|0,s[l],s[l+1],a);return a&&Fs(a,a.next)&&(Er(a),a=a.next),a}function Ki(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Fs(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Mr(s,t,e,i,r,a,l){if(!s)return;!l&&a&&wm(s,i,r,a);let h=s;for(;s.prev!==s.next;){const u=s.prev,d=s.next;if(a?_m(s,i,r,a):mm(s)){t.push(u.i,s.i,d.i),Er(s),s=d.next,h=d.next;continue}if(s=d,s===h){l?l===1?(s=gm(Ki(s),t),Mr(s,t,e,i,r,a,2)):l===2&&vm(s,t,e,i,r,a):Mr(Ki(s),t,e,i,r,a,1);break}}}function mm(s){const t=s.prev,e=s,i=s.next;if(Fe(t,e,i)>=0)return!1;const r=t.x,a=e.x,l=i.x,h=t.y,u=e.y,d=i.y,p=Math.min(r,a,l),m=Math.min(h,u,d),_=Math.max(r,a,l),g=Math.max(h,u,d);let M=i.next;for(;M!==t;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&lr(r,h,a,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function _m(s,t,e,i){const r=s.prev,a=s,l=s.next;if(Fe(r,a,l)>=0)return!1;const h=r.x,u=a.x,d=l.x,p=r.y,m=a.y,_=l.y,g=Math.min(h,u,d),M=Math.min(p,m,_),S=Math.max(h,u,d),v=Math.max(p,m,_),x=zl(g,M,t,e,i),P=zl(S,v,t,e,i);let A=s.prevZ,E=s.nextZ;for(;A&&A.z>=x&&E&&E.z<=P;){if(A.x>=g&&A.x<=S&&A.y>=M&&A.y<=v&&A!==r&&A!==l&&lr(h,p,u,m,d,_,A.x,A.y)&&Fe(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=g&&E.x<=S&&E.y>=M&&E.y<=v&&E!==r&&E!==l&&lr(h,p,u,m,d,_,E.x,E.y)&&Fe(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=x;){if(A.x>=g&&A.x<=S&&A.y>=M&&A.y<=v&&A!==r&&A!==l&&lr(h,p,u,m,d,_,A.x,A.y)&&Fe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=P;){if(E.x>=g&&E.x<=S&&E.y>=M&&E.y<=v&&E!==r&&E!==l&&lr(h,p,u,m,d,_,E.x,E.y)&&Fe(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function gm(s,t){let e=s;do{const i=e.prev,r=e.next.next;!Fs(i,r)&&id(i,e,e.next,r)&&Sr(i,r)&&Sr(r,i)&&(t.push(i.i,e.i,r.i),Er(e),Er(e.next),e=s=r),e=e.next}while(e!==s);return Ki(e)}function vm(s,t,e,i,r,a){let l=s;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&Am(l,h)){let u=sd(l,h);l=Ki(l,l.next),u=Ki(u,u.next),Mr(l,t,e,i,r,a,0),Mr(u,t,e,i,r,a,0);return}h=h.next}l=l.next}while(l!==s)}function xm(s,t,e,i){const r=[];for(let a=0,l=t.length;a<l;a++){const h=t[a]*i,u=a<l-1?t[a+1]*i:s.length,d=ed(s,h,u,i,!1);d===d.next&&(d.steiner=!0),r.push(bm(d))}r.sort(ym);for(let a=0;a<r.length;a++)e=Mm(r[a],e);return e}function ym(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const i=(s.next.y-s.y)/(s.next.x-s.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Mm(s,t){const e=Sm(s,t);if(!e)return t;const i=sd(e,s);return Ki(i,i.next),Ki(e,e.next)}function Sm(s,t){let e=t;const i=s.x,r=s.y;let a=-1/0,l;if(Fs(s,e))return e;do{if(Fs(s,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>a&&(a=m,l=e.x<e.next.x?e:e.next,m===i))return l}e=e.next}while(e!==t);if(!l)return null;const h=l,u=l.x,d=l.y;let p=1/0;e=l;do{if(i>=e.x&&e.x>=u&&i!==e.x&&nd(r<d?i:a,r,u,d,r<d?a:i,r,e.x,e.y)){const m=Math.abs(r-e.y)/(i-e.x);Sr(e,s)&&(m<p||m===p&&(e.x>l.x||e.x===l.x&&Em(l,e)))&&(l=e,p=m)}e=e.next}while(e!==h);return l}function Em(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function wm(s,t,e,i){let r=s;do r.z===0&&(r.z=zl(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,Tm(r)}function Tm(s){let t,e=1;do{let i=s,r;s=null;let a=null;for(t=0;i;){t++;let l=i,h=0;for(let d=0;d<e&&(h++,l=l.nextZ,!!l);d++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,h--):(r=l,l=l.nextZ,u--),a?a.nextZ=r:s=r,r.prevZ=a,a=r;i=l}a.nextZ=null,e*=2}while(t>1);return s}function zl(s,t,e,i,r){return s=(s-e)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function bm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function nd(s,t,e,i,r,a,l,h){return(r-l)*(t-h)>=(s-l)*(a-h)&&(s-l)*(i-h)>=(e-l)*(t-h)&&(e-l)*(a-h)>=(r-l)*(i-h)}function lr(s,t,e,i,r,a,l,h){return!(s===l&&t===h)&&nd(s,t,e,i,r,a,l,h)}function Am(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Pm(s,t)&&(Sr(s,t)&&Sr(t,s)&&Cm(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||Fs(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fs(s,t){return s.x===t.x&&s.y===t.y}function id(s,t,e,i){const r=uo(Fe(s,t,e)),a=uo(Fe(s,t,i)),l=uo(Fe(e,i,s)),h=uo(Fe(e,i,t));return!!(r!==a&&l!==h||r===0&&ho(s,e,t)||a===0&&ho(s,i,t)||l===0&&ho(e,s,i)||h===0&&ho(e,t,i))}function ho(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function uo(s){return s>0?1:s<0?-1:0}function Pm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&id(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Sr(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function Cm(s,t){let e=s,i=!1;const r=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function sd(s,t){const e=kl(s.i,s.x,s.y),i=kl(t.i,t.x,t.y),r=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=r,r.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Ih(s,t,e,i){const r=kl(s,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Er(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function kl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(s,t,e,i){let r=0;for(let a=t,l=e-i;a<e;a+=i)r+=(s[l]-s[a])*(s[a+1]+s[l+1]),l=a;return r}class Lm{static triangulate(t,e,i=2){return pm(t,e,i)}}class hi{static area(t){const e=t.length;let i=0;for(let r=e-1,a=0;a<e;r=a++)i+=t[r].x*t[a].y-t[a].x*t[r].y;return i*.5}static isClockWise(t){return hi.area(t)<0}static triangulateShape(t,e){const i=[],r=[],a=[];Dh(t),Nh(i,t);let l=t.length;e.forEach(Dh);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,Nh(i,e[u]);const h=Lm.triangulate(i,r);for(let u=0;u<h.length;u+=3)a.push(h.slice(u,u+3));return a}}function Dh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Nh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ac extends ze{constructor(t=new oc([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],a=[];for(let h=0,u=t.length;h<u;h++){const d=t[h];l(d)}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(a,2)),this.computeVertexNormals();function l(h){const u=[],d=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1;let _=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:g-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:Im;let A,E=!1,D,N,U,z;x&&(A=x.getSpacedPoints(p),E=!0,_=!1,D=x.computeFrenetFrames(p,!1),N=new k,U=new k,z=new k),_||(v=0,g=0,M=0,S=0);const C=h.extractPoints(d);let b=C.shape;const O=C.holes;if(!hi.isClockWise(b)){b=b.reverse();for(let ft=0,lt=O.length;ft<lt;ft++){const ot=O[ft];hi.isClockWise(ot)&&(O[ft]=ot.reverse())}}function $(ft){const ot=10000000000000001e-36;let st=ft[0];for(let St=1;St<=ft.length;St++){const pt=St%ft.length,Et=ft[pt],ie=Et.x-st.x,ne=Et.y-st.y,I=ie*ie+ne*ne,w=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(st.x),Math.abs(st.y)),Z=ot*w*w;if(I<=Z){ft.splice(pt,1),St--;continue}st=Et}}$(b),O.forEach($);const it=O.length,et=b;for(let ft=0;ft<it;ft++){const lt=O[ft];b=b.concat(lt)}function tt(ft,lt,ot){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(lt,ot)}const at=b.length;function W(ft,lt,ot){let st,St,pt;const Et=ft.x-lt.x,ie=ft.y-lt.y,ne=ot.x-ft.x,I=ot.y-ft.y,w=Et*Et+ie*ie,Z=Et*I-ie*ne;if(Math.abs(Z)>Number.EPSILON){const Q=Math.sqrt(w),ut=Math.sqrt(ne*ne+I*I),nt=lt.x-ie/Q,kt=lt.y+Et/Q,Mt=ot.x-I/ut,Ut=ot.y+ne/ut,Bt=((Mt-nt)*I-(Ut-kt)*ne)/(Et*I-ie*ne);st=nt+Et*Bt-ft.x,St=kt+ie*Bt-ft.y;const mt=st*st+St*St;if(mt<=2)return new xt(st,St);pt=Math.sqrt(mt/2)}else{let Q=!1;Et>Number.EPSILON?ne>Number.EPSILON&&(Q=!0):Et<-Number.EPSILON?ne<-Number.EPSILON&&(Q=!0):Math.sign(ie)===Math.sign(I)&&(Q=!0),Q?(st=-ie,St=Et,pt=Math.sqrt(w)):(st=Et,St=ie,pt=Math.sqrt(w/2))}return new xt(st/pt,St/pt)}const wt=[];for(let ft=0,lt=et.length,ot=lt-1,st=ft+1;ft<lt;ft++,ot++,st++)ot===lt&&(ot=0),st===lt&&(st=0),wt[ft]=W(et[ft],et[ot],et[st]);const rt=[];let yt,Xt=wt.concat();for(let ft=0,lt=it;ft<lt;ft++){const ot=O[ft];yt=[];for(let st=0,St=ot.length,pt=St-1,Et=st+1;st<St;st++,pt++,Et++)pt===St&&(pt=0),Et===St&&(Et=0),yt[st]=W(ot[st],ot[pt],ot[Et]);rt.push(yt),Xt=Xt.concat(yt)}let Qt;if(v===0)Qt=hi.triangulateShape(et,O);else{const ft=[],lt=[];for(let ot=0;ot<v;ot++){const st=ot/v,St=g*Math.cos(st*Math.PI/2),pt=M*Math.sin(st*Math.PI/2)+S;for(let Et=0,ie=et.length;Et<ie;Et++){const ne=tt(et[Et],wt[Et],pt);Gt(ne.x,ne.y,-St),st===0&&ft.push(ne)}for(let Et=0,ie=it;Et<ie;Et++){const ne=O[Et];yt=rt[Et];const I=[];for(let w=0,Z=ne.length;w<Z;w++){const Q=tt(ne[w],yt[w],pt);Gt(Q.x,Q.y,-St),st===0&&I.push(Q)}st===0&&lt.push(I)}}Qt=hi.triangulateShape(ft,lt)}const $t=Qt.length,Ft=M+S;for(let ft=0;ft<at;ft++){const lt=_?tt(b[ft],Xt[ft],Ft):b[ft];E?(U.copy(D.normals[0]).multiplyScalar(lt.x),N.copy(D.binormals[0]).multiplyScalar(lt.y),z.copy(A[0]).add(U).add(N),Gt(z.x,z.y,z.z)):Gt(lt.x,lt.y,0)}for(let ft=1;ft<=p;ft++)for(let lt=0;lt<at;lt++){const ot=_?tt(b[lt],Xt[lt],Ft):b[lt];E?(U.copy(D.normals[ft]).multiplyScalar(ot.x),N.copy(D.binormals[ft]).multiplyScalar(ot.y),z.copy(A[ft]).add(U).add(N),Gt(z.x,z.y,z.z)):Gt(ot.x,ot.y,m/p*ft)}for(let ft=v-1;ft>=0;ft--){const lt=ft/v,ot=g*Math.cos(lt*Math.PI/2),st=M*Math.sin(lt*Math.PI/2)+S;for(let St=0,pt=et.length;St<pt;St++){const Et=tt(et[St],wt[St],st);Gt(Et.x,Et.y,m+ot)}for(let St=0,pt=O.length;St<pt;St++){const Et=O[St];yt=rt[St];for(let ie=0,ne=Et.length;ie<ne;ie++){const I=tt(Et[ie],yt[ie],st);E?Gt(I.x,I.y+A[p-1].y,A[p-1].x+ot):Gt(I.x,I.y,m+ot)}}}Y(),ht();function Y(){const ft=r.length/3;if(_){let lt=0,ot=at*lt;for(let st=0;st<$t;st++){const St=Qt[st];Nt(St[2]+ot,St[1]+ot,St[0]+ot)}lt=p+v*2,ot=at*lt;for(let st=0;st<$t;st++){const St=Qt[st];Nt(St[0]+ot,St[1]+ot,St[2]+ot)}}else{for(let lt=0;lt<$t;lt++){const ot=Qt[lt];Nt(ot[2],ot[1],ot[0])}for(let lt=0;lt<$t;lt++){const ot=Qt[lt];Nt(ot[0]+at*p,ot[1]+at*p,ot[2]+at*p)}}i.addGroup(ft,r.length/3-ft,0)}function ht(){const ft=r.length/3;let lt=0;Rt(et,lt),lt+=et.length;for(let ot=0,st=O.length;ot<st;ot++){const St=O[ot];Rt(St,lt),lt+=St.length}i.addGroup(ft,r.length/3-ft,1)}function Rt(ft,lt){let ot=ft.length;for(;--ot>=0;){const st=ot;let St=ot-1;St<0&&(St=ft.length-1);for(let pt=0,Et=p+v*2;pt<Et;pt++){const ie=at*pt,ne=at*(pt+1),I=lt+st+ie,w=lt+St+ie,Z=lt+St+ne,Q=lt+st+ne;ce(I,w,Z,Q)}}}function Gt(ft,lt,ot){u.push(ft),u.push(lt),u.push(ot)}function Nt(ft,lt,ot){xe(ft),xe(lt),xe(ot);const st=r.length/3,St=P.generateTopUV(i,r,st-3,st-2,st-1);F(St[0]),F(St[1]),F(St[2])}function ce(ft,lt,ot,st){xe(ft),xe(lt),xe(st),xe(lt),xe(ot),xe(st);const St=r.length/3,pt=P.generateSideWallUV(i,r,St-6,St-3,St-2,St-1);F(pt[0]),F(pt[1]),F(pt[3]),F(pt[1]),F(pt[2]),F(pt[3])}function xe(ft){r.push(u[ft*3+0]),r.push(u[ft*3+1]),r.push(u[ft*3+2])}function F(ft){a.push(ft.x),a.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Dm(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,l=t.shapes.length;a<l;a++){const h=e[t.shapes[a]];i.push(h)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Bl[r.type]().fromJSON(r)),new ac(i,t.options)}}const Im={generateTopUV:function(s,t,e,i,r){const a=t[e*3],l=t[e*3+1],h=t[i*3],u=t[i*3+1],d=t[r*3],p=t[r*3+1];return[new xt(a,l),new xt(h,u),new xt(d,p)]},generateSideWallUV:function(s,t,e,i,r,a){const l=t[e*3],h=t[e*3+1],u=t[e*3+2],d=t[i*3],p=t[i*3+1],m=t[i*3+2],_=t[r*3],g=t[r*3+1],M=t[r*3+2],S=t[a*3],v=t[a*3+1],x=t[a*3+2];return Math.abs(h-p)<Math.abs(l-d)?[new xt(l,1-u),new xt(d,1-m),new xt(_,1-M),new xt(S,1-x)]:[new xt(h,1-u),new xt(p,1-m),new xt(g,1-M),new xt(v,1-x)]}};function Dm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,r=s.length;i<r;i++){const a=s[i];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class lc extends ic{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}class Hs extends ze{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const a=t/2,l=e/2,h=Math.floor(i),u=Math.floor(r),d=h+1,p=u+1,m=t/h,_=e/u,g=[],M=[],S=[],v=[];for(let x=0;x<p;x++){const P=x*_-l;for(let A=0;A<d;A++){const E=A*m-a;M.push(E,-P,0),S.push(0,0,1),v.push(A/h),v.push(1-x/u)}}for(let x=0;x<u;x++)for(let P=0;P<h;P++){const A=P+d*x,E=P+d*(x+1),D=P+1+d*(x+1),N=P+1+d*x;g.push(A,E,N),g.push(E,D,N)}this.setIndex(g),this.setAttribute("position",new be(M,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.widthSegments,t.heightSegments)}}class mr extends ze{constructor(t=new oc([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],r=[],a=[],l=[];let h=0,u=0;if(Array.isArray(t)===!1)d(t);else for(let p=0;p<t.length;p++)d(t[p]),this.addGroup(h,u,p),h+=u,u=0;this.setIndex(i),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2));function d(p){const m=r.length/3,_=p.extractPoints(e);let g=_.shape;const M=_.holes;hi.isClockWise(g)===!1&&(g=g.reverse());for(let v=0,x=M.length;v<x;v++){const P=M[v];hi.isClockWise(P)===!0&&(M[v]=P.reverse())}const S=hi.triangulateShape(g,M);for(let v=0,x=M.length;v<x;v++){const P=M[v];g=g.concat(P)}for(let v=0,x=g.length;v<x;v++){const P=g[v];r.push(P.x,P.y,0),a.push(0,0,1),l.push(P.x,P.y)}for(let v=0,x=S.length;v<x;v++){const P=S[v],A=P[0]+m,E=P[1]+m,D=P[2]+m;i.push(A,E,D),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Nm(e,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const l=e[t.shapes[r]];i.push(l)}return new mr(i,t.curveSegments)}}function Nm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){const r=s[e];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t}class ui extends ze{constructor(t=1,e=32,i=16,r=0,a=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:a,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const u=Math.min(l+h,Math.PI);let d=0;const p=[],m=new k,_=new k,g=[],M=[],S=[],v=[];for(let x=0;x<=i;x++){const P=[],A=x/i;let E=0;x===0&&l===0?E=.5/e:x===i&&u===Math.PI&&(E=-.5/e);for(let D=0;D<=e;D++){const N=D/e;m.x=-t*Math.cos(r+N*a)*Math.sin(l+A*h),m.y=t*Math.cos(l+A*h),m.z=t*Math.sin(r+N*a)*Math.sin(l+A*h),M.push(m.x,m.y,m.z),_.copy(m).normalize(),S.push(_.x,_.y,_.z),v.push(N+E,1-A),P.push(d++)}p.push(P)}for(let x=0;x<i;x++)for(let P=0;P<e;P++){const A=p[x][P+1],E=p[x][P],D=p[x+1][P],N=p[x+1][P+1];(x!==0||l>0)&&g.push(A,E,N),(x!==i-1||u<Math.PI)&&g.push(E,D,N)}this.setIndex(g),this.setAttribute("position",new be(M,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Te extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rd extends Te{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Um extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Om extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class cc extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fm extends cc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oa=new Ne,Uh=new k,Oh=new k;class od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bm extends od{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Ns*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(i!==e.fov||r!==e.aspect||a!==e.far)&&(e.fov=i,e.aspect=r,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zm extends cc{constructor(t,e,i=0,r=Math.PI/3,a=0,l=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=i,this.angle=r,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new Bm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ad extends Zu{constructor(t=-1,e=1,i=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-t,l=i+t,h=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class km extends od{constructor(){super(new ad(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hm extends cc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vm extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Gm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class Fh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wm extends ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Bh(s,t,e,i){const r=Xm(i);switch(e){case Nu:return s*t;case Yl:return s*t/r.components*r.byteLength;case Kl:return s*t/r.components*r.byteLength;case Ou:return s*t*2/r.components*r.byteLength;case jl:return s*t*2/r.components*r.byteLength;case Uu:return s*t*3/r.components*r.byteLength;case Dn:return s*t*4/r.components*r.byteLength;case Jl:return s*t*4/r.components*r.byteLength;case xo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(s,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(s,8)*Math.max(t,8)/2;case fl:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Ll:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ul:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(s){switch(s){case Yn:case Ru:return{byteLength:1,components:1};case _r:case Lu:case wr:return{byteLength:2,components:1};case Zl:case ql:return{byteLength:2,components:4};case Zi:case Xl:case Xn:return{byteLength:4,components:1};case Iu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);function ld(){let s=null,t=!1,e=null,i=null;function r(a,l){e(a,l),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Zm(s){const t=new WeakMap;function e(h,u){const d=h.array,p=h.usage,m=d.byteLength,_=s.createBuffer();s.bindBuffer(u,_),s.bufferData(u,d,p),h.onUploadCallback();let g;if(d instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=s.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=s.SHORT;else if(d instanceof Uint32Array)g=s.UNSIGNED_INT;else if(d instanceof Int32Array)g=s.INT;else if(d instanceof Int8Array)g=s.BYTE;else if(d instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function i(h,u,d){const p=u.array,m=u.updateRanges;if(s.bindBuffer(d,h),m.length===0)s.bufferSubData(d,0,p);else{m.sort((g,M)=>g.start-M.start);let _=0;for(let g=1;g<m.length;g++){const M=m[_],S=m[g];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++_,m[_]=S)}m.length=_+1;for(let g=0,M=m.length;g<M;g++){const S=m[g];s.bufferSubData(d,S.start*p.BYTES_PER_ELEMENT,p,S.start,S.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);const u=t.get(h);u&&(s.deleteBuffer(u.buffer),t.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const p=t.get(h);(!p||p.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=t.get(h);if(d===void 0)t.set(h,e(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,h,u),d.version=h.version}}return{get:r,remove:a,update:l}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,t_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,__=`#define PI 3.141592653589793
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
} // validated`,g_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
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
}`,U_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,k_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`struct PhysicalMaterial {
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
}`,Z_=`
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,xv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Jm,alphatest_pars_fragment:$m,aomap_fragment:Qm,aomap_pars_fragment:t_,batching_pars_vertex:e_,batching_vertex:n_,begin_vertex:i_,beginnormal_vertex:s_,bsdfs:r_,iridescence_fragment:o_,bumpmap_pars_fragment:a_,clipping_planes_fragment:l_,clipping_planes_pars_fragment:c_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:u_,color_fragment:d_,color_pars_fragment:f_,color_pars_vertex:p_,color_vertex:m_,common:__,cube_uv_reflection_fragment:g_,defaultnormal_vertex:v_,displacementmap_pars_vertex:x_,displacementmap_vertex:y_,emissivemap_fragment:M_,emissivemap_pars_fragment:S_,colorspace_fragment:E_,colorspace_pars_fragment:w_,envmap_fragment:T_,envmap_common_pars_fragment:b_,envmap_pars_fragment:A_,envmap_pars_vertex:P_,envmap_physical_pars_fragment:z_,envmap_vertex:C_,fog_vertex:R_,fog_pars_vertex:L_,fog_fragment:I_,fog_pars_fragment:D_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:U_,lights_lambert_fragment:O_,lights_lambert_pars_fragment:F_,lights_pars_begin:B_,lights_toon_fragment:k_,lights_toon_pars_fragment:H_,lights_phong_fragment:V_,lights_phong_pars_fragment:G_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:Z_,lights_fragment_maps:q_,lights_fragment_end:Y_,logdepthbuf_fragment:K_,logdepthbuf_pars_fragment:j_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:$_,map_fragment:Q_,map_pars_fragment:tg,map_particle_fragment:eg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:og,morphnormal_vertex:ag,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:dg,normal_pars_vertex:fg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:Eg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Lg,skinbase_vertex:Ig,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Og,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:zg,transmission_fragment:kg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:Zg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Jg,depth_vert:$g,depth_frag:Qg,distanceRGBA_vert:tv,distanceRGBA_frag:ev,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:dv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:_v,meshphysical_frag:gv,meshtoon_vert:vv,meshtoon_frag:xv,points_vert:yv,points_frag:Mv,shadow_vert:Sv,shadow_frag:Ev,sprite_vert:wv,sprite_frag:Tv},Pt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:nn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ue(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:nn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:nn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:nn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ue(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:nn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:nn([Pt.points,Pt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:nn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:nn([Pt.common,Pt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:nn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:nn([Pt.sprite,Pt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:nn([Pt.common,Pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:nn([Pt.lights,Pt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const fo={r:0,b:0,g:0},Bi=new Kn,bv=new Ne;function Av(s,t,e,i,r,a,l){const h=new ue(0);let u=a===!0?0:1,d,p,m=null,_=0,g=null;function M(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?e:t).get(E)),E}function S(A){let E=!1;const D=M(A);D===null?x(h,u):D&&D.isColor&&(x(D,1),E=!0);const N=s.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,l):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(s.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(A,E){const D=M(E);D&&(D.isCubeTexture||D.mapping===Uo)?(p===void 0&&(p=new we(new Un(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Us(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(N,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Bi.copy(E.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Bi)),p.material.toneMapped=Ee.getTransfer(D.colorSpace)!==Re,(m!==D||_!==D.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,m=D,_=D.version,g=s.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(d===void 0&&(d=new we(new Hs(2,2),new pi({name:"BackgroundMaterial",uniforms:Us(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=D,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=Ee.getTransfer(D.colorSpace)!==Re,D.matrixAutoUpdate===!0&&D.updateMatrix(),d.material.uniforms.uvTransform.value.copy(D.matrix),(m!==D||_!==D.version||g!==s.toneMapping)&&(d.material.needsUpdate=!0,m=D,_=D.version,g=s.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function x(A,E){A.getRGB(fo,Xu(s)),i.buffers.color.setClear(fo.r,fo.g,fo.b,E,l)}function P(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(A,E=1){h.set(A),u=E,x(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,x(h,u)},render:S,addToRenderList:v,dispose:P}}function Pv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,l=!1;function h(b,O,V,$,it){let et=!1;const tt=m($,V,O);a!==tt&&(a=tt,d(a.object)),et=g(b,$,V,it),et&&M(b,$,V,it),it!==null&&t.update(it,s.ELEMENT_ARRAY_BUFFER),(et||l)&&(l=!1,E(b,O,V,$),it!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function u(){return s.createVertexArray()}function d(b){return s.bindVertexArray(b)}function p(b){return s.deleteVertexArray(b)}function m(b,O,V){const $=V.wireframe===!0;let it=i[b.id];it===void 0&&(it={},i[b.id]=it);let et=it[O.id];et===void 0&&(et={},it[O.id]=et);let tt=et[$];return tt===void 0&&(tt=_(u()),et[$]=tt),tt}function _(b){const O=[],V=[],$=[];for(let it=0;it<e;it++)O[it]=0,V[it]=0,$[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:$,object:b,attributes:{},index:null}}function g(b,O,V,$){const it=a.attributes,et=O.attributes;let tt=0;const at=V.getAttributes();for(const W in at)if(at[W].location>=0){const rt=it[W];let yt=et[W];if(yt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),rt===void 0||rt.attribute!==yt||yt&&rt.data!==yt.data)return!0;tt++}return a.attributesNum!==tt||a.index!==$}function M(b,O,V,$){const it={},et=O.attributes;let tt=0;const at=V.getAttributes();for(const W in at)if(at[W].location>=0){let rt=et[W];rt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const yt={};yt.attribute=rt,rt&&rt.data&&(yt.data=rt.data),it[W]=yt,tt++}a.attributes=it,a.attributesNum=tt,a.index=$}function S(){const b=a.newAttributes;for(let O=0,V=b.length;O<V;O++)b[O]=0}function v(b){x(b,0)}function x(b,O){const V=a.newAttributes,$=a.enabledAttributes,it=a.attributeDivisors;V[b]=1,$[b]===0&&(s.enableVertexAttribArray(b),$[b]=1),it[b]!==O&&(s.vertexAttribDivisor(b,O),it[b]=O)}function P(){const b=a.newAttributes,O=a.enabledAttributes;for(let V=0,$=O.length;V<$;V++)O[V]!==b[V]&&(s.disableVertexAttribArray(V),O[V]=0)}function A(b,O,V,$,it,et,tt){tt===!0?s.vertexAttribIPointer(b,O,V,it,et):s.vertexAttribPointer(b,O,V,$,it,et)}function E(b,O,V,$){S();const it=$.attributes,et=V.getAttributes(),tt=O.defaultAttributeValues;for(const at in et){const W=et[at];if(W.location>=0){let wt=it[at];if(wt===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),wt!==void 0){const rt=wt.normalized,yt=wt.itemSize,Xt=t.get(wt);if(Xt===void 0)continue;const Qt=Xt.buffer,$t=Xt.type,Ft=Xt.bytesPerElement,Y=$t===s.INT||$t===s.UNSIGNED_INT||wt.gpuType===Xl;if(wt.isInterleavedBufferAttribute){const ht=wt.data,Rt=ht.stride,Gt=wt.offset;if(ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<W.locationSize;Nt++)x(W.location+Nt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)v(W.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let Nt=0;Nt<W.locationSize;Nt++)A(W.location+Nt,yt/W.locationSize,$t,rt,Rt*Ft,(Gt+yt/W.locationSize*Nt)*Ft,Y)}else{if(wt.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)x(W.location+ht,wt.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let ht=0;ht<W.locationSize;ht++)v(W.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let ht=0;ht<W.locationSize;ht++)A(W.location+ht,yt/W.locationSize,$t,rt,yt*Ft,yt/W.locationSize*ht*Ft,Y)}}else if(tt!==void 0){const rt=tt[at];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(W.location,rt);break;case 3:s.vertexAttrib3fv(W.location,rt);break;case 4:s.vertexAttrib4fv(W.location,rt);break;default:s.vertexAttrib1fv(W.location,rt)}}}}P()}function D(){z();for(const b in i){const O=i[b];for(const V in O){const $=O[V];for(const it in $)p($[it].object),delete $[it];delete O[V]}delete i[b]}}function N(b){if(i[b.id]===void 0)return;const O=i[b.id];for(const V in O){const $=O[V];for(const it in $)p($[it].object),delete $[it];delete O[V]}delete i[b.id]}function U(b){for(const O in i){const V=i[O];if(V[b.id]===void 0)continue;const $=V[b.id];for(const it in $)p($[it].object),delete $[it];delete V[b.id]}}function z(){C(),l=!0,a!==r&&(a=r,d(a.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:z,resetDefaultState:C,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfProgram:U,initAttributes:S,enableAttribute:v,disableUnusedAttributes:P}}function Cv(s,t,e){let i;function r(d){i=d}function a(d,p){s.drawArrays(i,d,p),e.update(p,i,1)}function l(d,p,m){m!==0&&(s.drawArraysInstanced(i,d,p,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,p,0,m);let g=0;for(let M=0;M<m;M++)g+=p[M];e.update(g,i,1)}function u(d,p,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<d.length;M++)l(d[M],p[M],_[M]);else{g.multiDrawArraysInstancedWEBGL(i,d,0,p,0,_,0,m);let M=0;for(let S=0;S<m;S++)M+=p[S]*_[S];e.update(M,i,1)}}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rv(s,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(U){return!(U!==Dn&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){const z=U===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Yn&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Xn&&!z)}function u(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const p=u(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const m=e.logarithmicDepthBuffer===!0,_=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=M>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:P,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:D,maxSamples:N}}function Lv(s){const t=this;let e=null,i=0,r=!1,a=!1;const l=new wi,h=new ae,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const g=m.length!==0||_||i!==0||r;return r=_,i=m.length,g},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,_){e=p(m,_,0)},this.setState=function(m,_,g){const M=m.clippingPlanes,S=m.clipIntersection,v=m.clipShadows,x=s.get(m);if(!r||M===null||M.length===0||a&&!v)a?p(null):d();else{const P=a?0:i,A=P*4;let E=x.clippingState||null;u.value=E,E=p(M,_,A,g);for(let D=0;D!==A;++D)E[D]=e[D];x.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=P}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,_,g,M){const S=m!==null?m.length:0;let v=null;if(S!==0){if(v=u.value,M!==!0||v===null){const x=g+S*4,P=_.matrixWorldInverse;h.getNormalMatrix(P),(v===null||v.length<x)&&(v=new Float32Array(x));for(let A=0,E=g;A!==S;++A,E+=4)l.copy(m[A]).applyMatrix4(P,h),l.normal.toArray(v,E),v[E+3]=l.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}function Iv(s){let t=new WeakMap;function e(l,h){return h===ol?l.mapping=Ls:h===al&&(l.mapping=Is),l}function i(l){if(l&&l.isTexture){const h=l.mapping;if(h===ol||h===al)if(t.has(l)){const u=t.get(l).texture;return e(u,l.mapping)}else{const u=l.image;if(u&&u.height>0){const d=new Xp(u.height);return d.fromEquirectangularTexture(s,l),t.set(l,d),l.addEventListener("dispose",r),e(d.texture,l.mapping)}else return null}}return l}function r(l){const h=l.target;h.removeEventListener("dispose",r);const u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Ts=4,zh=[.125,.215,.35,.446,.526,.582],Gi=20,Fa=new ad,kh=new ue;let Ba=null,za=0,ka=0,Ha=!1;const Hi=(1+Math.sqrt(5))/2,Ms=1/Hi,Hh=[new k(-Hi,Ms,0),new k(Hi,Ms,0),new k(-Ms,0,Hi),new k(Ms,0,Hi),new k(0,Hi,-Ms),new k(0,Hi,Ms),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Dv=new k;class Vh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,a={}){const{size:l=256,position:h=Dv}=a;Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,i,r,u,h),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,za,ka),this._renderer.xr.enabled=Ha,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:wr,format:Dn,colorSpace:Ds,depthBuffer:!1},r=Gh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nv(a)),this._blurMaterial=Uv(a,t,e)}return r}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,i,r,a){const u=new _n(90,1,e,i),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,g=m.toneMapping;m.getClearColor(kh),m.toneMapping=Ai,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null));const S=new Ro({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),v=new we(new Un,S);let x=!1;const P=t.background;P?P.isColor&&(S.color.copy(P),t.background=null,x=!0):(S.color.copy(kh),x=!0);for(let A=0;A<6;A++){const E=A%3;E===0?(u.up.set(0,d[A],0),u.position.set(a.x,a.y,a.z),u.lookAt(a.x+p[A],a.y,a.z)):E===1?(u.up.set(0,0,d[A]),u.position.set(a.x,a.y,a.z),u.lookAt(a.x,a.y+p[A],a.z)):(u.up.set(0,d[A],0),u.position.set(a.x,a.y,a.z),u.lookAt(a.x,a.y,a.z+p[A]));const D=this._cubeSize;po(r,E*D,A>2?D:0,D,D),m.setRenderTarget(r),x&&m.render(v,u),m.render(t,u)}v.geometry.dispose(),v.material.dispose(),m.toneMapping=g,m.autoClear=_,t.background=P}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Ls||t.mapping===Is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());const a=r?this._cubemapMaterial:this._equirectMaterial,l=new we(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;const u=this._cubeSize;po(e,0,0,3*u,2*u),i.setRenderTarget(e),i.render(l,Fa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=Hh[(r-a-1)%Hh.length];this._blur(t,a-1,a,l,h)}e.autoClear=i}_blur(t,e,i,r,a){const l=this._pingPongRenderTarget;this._halfBlur(t,l,e,i,r,"latitudinal",a),this._halfBlur(l,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,l,h){const u=this._renderer,d=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new we(this._lodPlanes[r],d),_=d.uniforms,g=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*Gi-1),S=a/M,v=isFinite(a)?1+Math.floor(p*S):Gi;v>Gi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Gi}`);const x=[];let P=0;for(let U=0;U<Gi;++U){const z=U/S,C=Math.exp(-z*z/2);x.push(C),U===0?P+=C:U<v&&(P+=2*C)}for(let U=0;U<x.length;U++)x[U]=x[U]/P;_.envMap.value=t.texture,_.samples.value=v,_.weights.value=x,_.latitudinal.value=l==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:A}=this;_.dTheta.value=M,_.mipInt.value=A-i;const E=this._sizeLods[r],D=3*E*(r>A-Ts?r-A+Ts:0),N=4*(this._cubeSize-E);po(e,D,N,3*E,2*E),u.setRenderTarget(e),u.render(m,Fa)}}function Nv(s){const t=[],e=[],i=[];let r=s;const a=s-Ts+1+zh.length;for(let l=0;l<a;l++){const h=Math.pow(2,r);e.push(h);let u=1/h;l>s-Ts?u=zh[l-s+Ts-1]:l===0&&(u=0),i.push(u);const d=1/(h-2),p=-d,m=1+d,_=[p,p,m,p,m,m,p,p,m,m,p,m],g=6,M=6,S=3,v=2,x=1,P=new Float32Array(S*M*g),A=new Float32Array(v*M*g),E=new Float32Array(x*M*g);for(let N=0;N<g;N++){const U=N%3*2/3-1,z=N>2?0:-1,C=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];P.set(C,S*M*N),A.set(_,v*M*N);const b=[N,N,N,N,N,N];E.set(b,x*M*N)}const D=new ze;D.setAttribute("position",new rn(P,S)),D.setAttribute("uv",new rn(A,v)),D.setAttribute("faceIndex",new rn(E,x)),t.push(D),r>Ts&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gh(s,t,e){const i=new Yi(s,t,e);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(s,t,e,i,r){s.viewport.set(t,e,i,r),s.scissor.set(t,e,i,r)}function Uv(s,t,e){const i=new Float32Array(Gi),r=new k(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Wh(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Xh(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function Ov(s){let t=new WeakMap,e=null;function i(h){if(h&&h.isTexture){const u=h.mapping,d=u===ol||u===al,p=u===Ls||u===Is;if(d||p){let m=t.get(h);const _=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return e===null&&(e=new Vh(s)),m=d?e.fromEquirectangular(h,m):e.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const g=h.image;return d&&g&&g.height>0||p&&g&&r(g)?(e===null&&(e=new Vh(s)),m=d?e.fromEquirectangular(h):e.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",a),m.texture):null}}}return h}function r(h){let u=0;const d=6;for(let p=0;p<d;p++)h[p]!==void 0&&u++;return u===d}function a(h){const u=h.target;u.removeEventListener("dispose",a);const d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:l}}function Fv(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Bv(s,t,e,i){const r={},a=new WeakMap;function l(m){const _=m.target;_.index!==null&&t.remove(_.index);for(const M in _.attributes)t.remove(_.attributes[M]);_.removeEventListener("dispose",l),delete r[_.id];const g=a.get(_);g&&(t.remove(g),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(m,_){return r[_.id]===!0||(_.addEventListener("dispose",l),r[_.id]=!0,e.memory.geometries++),_}function u(m){const _=m.attributes;for(const g in _)t.update(_[g],s.ARRAY_BUFFER)}function d(m){const _=[],g=m.index,M=m.attributes.position;let S=0;if(g!==null){const P=g.array;S=g.version;for(let A=0,E=P.length;A<E;A+=3){const D=P[A+0],N=P[A+1],U=P[A+2];_.push(D,N,N,U,U,D)}}else if(M!==void 0){const P=M.array;S=M.version;for(let A=0,E=P.length/3-1;A<E;A+=3){const D=A+0,N=A+1,U=A+2;_.push(D,N,N,U,U,D)}}else return;const v=new(zu(_)?Wu:Gu)(_,1);v.version=S;const x=a.get(m);x&&t.remove(x),a.set(m,v)}function p(m){const _=a.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return a.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function zv(s,t,e){let i;function r(_){i=_}let a,l;function h(_){a=_.type,l=_.bytesPerElement}function u(_,g){s.drawElements(i,g,a,_*l),e.update(g,i,1)}function d(_,g,M){M!==0&&(s.drawElementsInstanced(i,g,a,_*l,M),e.update(g,i,M))}function p(_,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,_,0,M);let v=0;for(let x=0;x<M;x++)v+=g[x];e.update(v,i,1)}function m(_,g,M,S){if(M===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<_.length;x++)d(_[x]/l,g[x],S[x]);else{v.multiDrawElementsInstancedWEBGL(i,g,0,a,_,0,S,0,M);let x=0;for(let P=0;P<M;P++)x+=g[P]*S[P];e.update(x,i,1)}}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function kv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,h){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=h*(a/3);break;case s.LINES:e.lines+=h*(a/2);break;case s.LINE_STRIP:e.lines+=h*(a-1);break;case s.LINE_LOOP:e.lines+=h*a;break;case s.POINTS:e.points+=h*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Hv(s,t,e){const i=new WeakMap,r=new Be;function a(l,h,u){const d=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0;let _=i.get(h);if(_===void 0||_.count!==m){let b=function(){z.dispose(),i.delete(h),h.removeEventListener("dispose",b)};var g=b;_!==void 0&&_.texture.dispose();const M=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],A=h.morphAttributes.color||[];let E=0;M===!0&&(E=1),S===!0&&(E=2),v===!0&&(E=3);let D=h.attributes.position.count*E,N=1;D>t.maxTextureSize&&(N=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const U=new Float32Array(D*N*4*m),z=new ku(U,D,N,m);z.type=Xn,z.needsUpdate=!0;const C=E*4;for(let O=0;O<m;O++){const V=x[O],$=P[O],it=A[O],et=D*N*4*O;for(let tt=0;tt<V.count;tt++){const at=tt*C;M===!0&&(r.fromBufferAttribute(V,tt),U[et+at+0]=r.x,U[et+at+1]=r.y,U[et+at+2]=r.z,U[et+at+3]=0),S===!0&&(r.fromBufferAttribute($,tt),U[et+at+4]=r.x,U[et+at+5]=r.y,U[et+at+6]=r.z,U[et+at+7]=0),v===!0&&(r.fromBufferAttribute(it,tt),U[et+at+8]=r.x,U[et+at+9]=r.y,U[et+at+10]=r.z,U[et+at+11]=it.itemSize===4?r.w:1)}}_={count:m,texture:z,size:new xt(D,N)},i.set(h,_),h.addEventListener("dispose",b)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let M=0;for(let v=0;v<d.length;v++)M+=d[v];const S=h.morphTargetsRelative?1:1-M;u.getUniforms().setValue(s,"morphTargetBaseInfluence",S),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function Vv(s,t,e,i){let r=new WeakMap;function a(u){const d=i.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==d&&(t.update(m),r.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){const _=u.skeleton;r.get(_)!==d&&(_.update(),r.set(_,d))}return m}function l(){r=new WeakMap}function h(u){const d=u.target;d.removeEventListener("dispose",h),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}const cd=new Qe,Zh=new Ku(1,1),hd=new ku,ud=new Pp,dd=new qu,qh=[],Yh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Jh=new Float32Array(4);function Vs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const r=t*e;let a=qh[r];if(a===void 0&&(a=new Float32Array(r),qh[r]=a),t!==0){i.toArray(a,0);for(let l=1,h=0;l!==t;++l)h+=e,s[l].toArray(a,h)}return a}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Fo(s,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Gv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function Xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function Zv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function qv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Jh.set(i),s.uniformMatrix2fv(this.addr,!1,Jh),We(e,i)}}function Yv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;jh.set(i),s.uniformMatrix3fv(this.addr,!1,jh),We(e,i)}}function Kv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Kh.set(i),s.uniformMatrix4fv(this.addr,!1,Kh),We(e,i)}}function jv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function $v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function Qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function t0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function e0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function n0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function i0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function s0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?(Zh.compareFunction=Bu,a=Zh):a=cd,e.setTexture2D(t||a,r)}function r0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||ud,r)}function o0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||dd,r)}function a0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||hd,r)}function l0(s){switch(s){case 5126:return Gv;case 35664:return Wv;case 35665:return Xv;case 35666:return Zv;case 35674:return qv;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return Qv;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}function c0(s,t){s.uniform1fv(this.addr,t)}function h0(s,t){const e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function u0(s,t){const e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function d0(s,t){const e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function f0(s,t){const e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function p0(s,t){const e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function m0(s,t){const e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _0(s,t){s.uniform1iv(this.addr,t)}function g0(s,t){s.uniform2iv(this.addr,t)}function v0(s,t){s.uniform3iv(this.addr,t)}function x0(s,t){s.uniform4iv(this.addr,t)}function y0(s,t){s.uniform1uiv(this.addr,t)}function M0(s,t){s.uniform2uiv(this.addr,t)}function S0(s,t){s.uniform3uiv(this.addr,t)}function E0(s,t){s.uniform4uiv(this.addr,t)}function w0(s,t,e){const i=this.cache,r=t.length,a=Fo(e,r);Ge(i,a)||(s.uniform1iv(this.addr,a),We(i,a));for(let l=0;l!==r;++l)e.setTexture2D(t[l]||cd,a[l])}function T0(s,t,e){const i=this.cache,r=t.length,a=Fo(e,r);Ge(i,a)||(s.uniform1iv(this.addr,a),We(i,a));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||ud,a[l])}function b0(s,t,e){const i=this.cache,r=t.length,a=Fo(e,r);Ge(i,a)||(s.uniform1iv(this.addr,a),We(i,a));for(let l=0;l!==r;++l)e.setTextureCube(t[l]||dd,a[l])}function A0(s,t,e){const i=this.cache,r=t.length,a=Fo(e,r);Ge(i,a)||(s.uniform1iv(this.addr,a),We(i,a));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||hd,a[l])}function P0(s){switch(s){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return _0;case 35667:case 35671:return g0;case 35668:case 35672:return v0;case 35669:case 35673:return x0;case 5125:return y0;case 36294:return M0;case 36295:return S0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return A0}}class C0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=l0(e.type)}}class R0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P0(e.type)}}class L0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const h=r[a];h.setValue(t,e[h.id],i)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function $h(s,t){s.seq.push(t),s.map[t.id]=t}function I0(s,t,e){const i=s.name,r=i.length;for(Va.lastIndex=0;;){const a=Va.exec(i),l=Va.lastIndex;let h=a[1];const u=a[2]==="]",d=a[3];if(u&&(h=h|0),d===void 0||d==="["&&l+2===r){$h(e,d===void 0?new C0(h,s,t):new R0(h,s,t));break}else{let m=e.map[h];m===void 0&&(m=new L0(h),$h(e,m)),e=m}}}class wo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);I0(a,l,this)}}setValue(t,e,i,r){const a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,l=e.length;a!==l;++a){const h=e[a],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,a=t.length;r!==a;++r){const l=t[r];l.id in e&&i.push(l)}return i}}function Qh(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const D0=37297;let N0=0;function U0(s,t){const e=s.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=r;l<a;l++){const h=l+1;i.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return i.join(`
`)}const tu=new ae;function O0(s){Ee._getMatrix(tu,Ee.workingColorSpace,s);const t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(s)){case Ao:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function eu(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const h=parseInt(l[1]);return e.toUpperCase()+`

`+a+`

`+U0(s.getShaderSource(t),h)}else return a}function F0(s,t){const e=O0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B0(s,t){let e;switch(t){case Vf:e="Linear";break;case Gf:e="Reinhard";break;case Wf:e="Cineon";break;case Pu:e="ACESFilmic";break;case Zf:e="AgX";break;case qf:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mo=new k;function z0(){Ee.getLuminanceCoefficients(mo);const s=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function H0(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V0(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=s.getActiveAttrib(t,r),l=a.name;let h=1;a.type===s.FLOAT_MAT2&&(h=2),a.type===s.FLOAT_MAT3&&(h=3),a.type===s.FLOAT_MAT4&&(h=4),e[l]={type:a.type,location:s.getAttribLocation(t,l),locationSize:h}}return e}function cr(s){return s!==""}function nu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function iu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(s){return s.replace(G0,X0)}const W0=new Map;function X0(s,t){let e=he[t];if(e===void 0){const i=W0.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}const Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(s){return s.replace(Z0,q0)}function q0(s,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ru(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function K0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ls:case Is:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function J0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Au:t="ENVMAP_BLENDING_MULTIPLY";break;case kf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function $0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Q0(s,t,e,i){const r=s.getContext(),a=e.defines;let l=e.vertexShader,h=e.fragmentShader;const u=Y0(e),d=K0(e),p=j0(e),m=J0(e),_=$0(e),g=k0(e),M=H0(a),S=r.createProgram();let v,x,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(cr).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(cr).join(`
`),x.length>0&&(x+=`
`)):(v=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),x=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?he.tonemapping_pars_fragment:"",e.toneMapping!==Ai?B0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,F0("linearToOutputTexel",e.outputColorSpace),z0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),l=Hl(l),l=nu(l,e),l=iu(l,e),h=Hl(h),h=nu(h,e),h=iu(h,e),l=su(l),h=su(h),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const A=P+v+l,E=P+x+h,D=Qh(r,r.VERTEX_SHADER,A),N=Qh(r,r.FRAGMENT_SHADER,E);r.attachShader(S,D),r.attachShader(S,N),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function U(O){if(s.debug.checkShaderErrors){const V=r.getProgramInfoLog(S)||"",$=r.getShaderInfoLog(D)||"",it=r.getShaderInfoLog(N)||"",et=V.trim(),tt=$.trim(),at=it.trim();let W=!0,wt=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,S,D,N);else{const rt=eu(r,D,"vertex"),yt=eu(r,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+et+`
`+rt+`
`+yt)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(tt===""||at==="")&&(wt=!1);wt&&(O.diagnostics={runnable:W,programLog:et,vertexShader:{log:tt,prefix:v},fragmentShader:{log:at,prefix:x}})}r.deleteShader(D),r.deleteShader(N),z=new wo(r,S),C=V0(r,S)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(S,D0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N0++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=D,this.fragmentShader=N,this}let tx=0;class ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),l=this._getShaderCacheForMaterial(t);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new nx(t),e.set(t,i)),i}}class nx{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}}function ix(s,t,e,i,r,a,l){const h=new Hu,u=new ex,d=new Set,p=[],m=r.logarithmicDepthBuffer,_=r.vertexTextures;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(C){return d.add(C),C===0?"uv":`uv${C}`}function v(C,b,O,V,$){const it=V.fog,et=$.geometry,tt=C.isMeshStandardMaterial?V.environment:null,at=(C.isMeshStandardMaterial?e:t).get(C.envMap||tt),W=at&&at.mapping===Uo?at.image.height:null,wt=M[C.type];C.precision!==null&&(g=r.getMaxPrecision(C.precision),g!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",g,"instead."));const rt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,yt=rt!==void 0?rt.length:0;let Xt=0;et.morphAttributes.position!==void 0&&(Xt=1),et.morphAttributes.normal!==void 0&&(Xt=2),et.morphAttributes.color!==void 0&&(Xt=3);let Qt,$t,Ft,Y;if(wt){const ye=Vn[wt];Qt=ye.vertexShader,$t=ye.fragmentShader}else Qt=C.vertexShader,$t=C.fragmentShader,u.update(C),Ft=u.getVertexShaderID(C),Y=u.getFragmentShaderID(C);const ht=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Gt=$.isInstancedMesh===!0,Nt=$.isBatchedMesh===!0,ce=!!C.map,xe=!!C.matcap,F=!!at,ft=!!C.aoMap,lt=!!C.lightMap,ot=!!C.bumpMap,st=!!C.normalMap,St=!!C.displacementMap,pt=!!C.emissiveMap,Et=!!C.metalnessMap,ie=!!C.roughnessMap,ne=C.anisotropy>0,I=C.clearcoat>0,w=C.dispersion>0,Z=C.iridescence>0,Q=C.sheen>0,ut=C.transmission>0,nt=ne&&!!C.anisotropyMap,kt=I&&!!C.clearcoatMap,Mt=I&&!!C.clearcoatNormalMap,Ut=I&&!!C.clearcoatRoughnessMap,Bt=Z&&!!C.iridescenceMap,mt=Z&&!!C.iridescenceThicknessMap,At=Q&&!!C.sheenColorMap,Jt=Q&&!!C.sheenRoughnessMap,Ht=!!C.specularMap,bt=!!C.specularColorMap,re=!!C.specularIntensityMap,H=ut&&!!C.transmissionMap,vt=ut&&!!C.thicknessMap,Tt=!!C.gradientMap,Dt=!!C.alphaMap,_t=C.alphaTest>0,ct=!!C.alphaHash,zt=!!C.extensions;let se=Ai;C.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(se=s.toneMapping);const Pe={shaderID:wt,shaderType:C.type,shaderName:C.name,vertexShader:Qt,fragmentShader:$t,defines:C.defines,customVertexShaderID:Ft,customFragmentShaderID:Y,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:g,batching:Nt,batchingColor:Nt&&$._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&$.instanceColor!==null,instancingMorph:Gt&&$.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ds,alphaToCoverage:!!C.alphaToCoverage,map:ce,matcap:xe,envMap:F,envMapMode:F&&at.mapping,envMapCubeUVHeight:W,aoMap:ft,lightMap:lt,bumpMap:ot,normalMap:st,displacementMap:_&&St,emissiveMap:pt,normalMapObjectSpace:st&&C.normalMapType===Jf,normalMapTangentSpace:st&&C.normalMapType===Fu,metalnessMap:Et,roughnessMap:ie,anisotropy:ne,anisotropyMap:nt,clearcoat:I,clearcoatMap:kt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ut,dispersion:w,iridescence:Z,iridescenceMap:Bt,iridescenceThicknessMap:mt,sheen:Q,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:Ht,specularColorMap:bt,specularIntensityMap:re,transmission:ut,transmissionMap:H,thicknessMap:vt,gradientMap:Tt,opaque:C.transparent===!1&&C.blending===Ps&&C.alphaToCoverage===!1,alphaMap:Dt,alphaTest:_t,alphaHash:ct,combine:C.combine,mapUv:ce&&S(C.map.channel),aoMapUv:ft&&S(C.aoMap.channel),lightMapUv:lt&&S(C.lightMap.channel),bumpMapUv:ot&&S(C.bumpMap.channel),normalMapUv:st&&S(C.normalMap.channel),displacementMapUv:St&&S(C.displacementMap.channel),emissiveMapUv:pt&&S(C.emissiveMap.channel),metalnessMapUv:Et&&S(C.metalnessMap.channel),roughnessMapUv:ie&&S(C.roughnessMap.channel),anisotropyMapUv:nt&&S(C.anisotropyMap.channel),clearcoatMapUv:kt&&S(C.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&S(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&S(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&S(C.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&S(C.iridescenceThicknessMap.channel),sheenColorMapUv:At&&S(C.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&S(C.sheenRoughnessMap.channel),specularMapUv:Ht&&S(C.specularMap.channel),specularColorMapUv:bt&&S(C.specularColorMap.channel),specularIntensityMapUv:re&&S(C.specularIntensityMap.channel),transmissionMapUv:H&&S(C.transmissionMap.channel),thicknessMapUv:vt&&S(C.thicknessMap.channel),alphaMapUv:Dt&&S(C.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(st||ne),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!et.attributes.uv&&(ce||Dt),fog:!!it,useFog:C.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Rt,skinning:$.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:ce&&C.map.isVideoTexture===!0&&Ee.getTransfer(C.map.colorSpace)===Re,decodeVideoTextureEmissive:pt&&C.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(C.emissiveMap.colorSpace)===Re,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Gn,flipSided:C.side===sn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:zt&&C.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&C.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Pe.vertexUv1s=d.has(1),Pe.vertexUv2s=d.has(2),Pe.vertexUv3s=d.has(3),d.clear(),Pe}function x(C){const b=[];if(C.shaderID?b.push(C.shaderID):(b.push(C.customVertexShaderID),b.push(C.customFragmentShaderID)),C.defines!==void 0)for(const O in C.defines)b.push(O),b.push(C.defines[O]);return C.isRawShaderMaterial===!1&&(P(b,C),A(b,C),b.push(s.outputColorSpace)),b.push(C.customProgramCacheKey),b.join()}function P(C,b){C.push(b.precision),C.push(b.outputColorSpace),C.push(b.envMapMode),C.push(b.envMapCubeUVHeight),C.push(b.mapUv),C.push(b.alphaMapUv),C.push(b.lightMapUv),C.push(b.aoMapUv),C.push(b.bumpMapUv),C.push(b.normalMapUv),C.push(b.displacementMapUv),C.push(b.emissiveMapUv),C.push(b.metalnessMapUv),C.push(b.roughnessMapUv),C.push(b.anisotropyMapUv),C.push(b.clearcoatMapUv),C.push(b.clearcoatNormalMapUv),C.push(b.clearcoatRoughnessMapUv),C.push(b.iridescenceMapUv),C.push(b.iridescenceThicknessMapUv),C.push(b.sheenColorMapUv),C.push(b.sheenRoughnessMapUv),C.push(b.specularMapUv),C.push(b.specularColorMapUv),C.push(b.specularIntensityMapUv),C.push(b.transmissionMapUv),C.push(b.thicknessMapUv),C.push(b.combine),C.push(b.fogExp2),C.push(b.sizeAttenuation),C.push(b.morphTargetsCount),C.push(b.morphAttributeCount),C.push(b.numDirLights),C.push(b.numPointLights),C.push(b.numSpotLights),C.push(b.numSpotLightMaps),C.push(b.numHemiLights),C.push(b.numRectAreaLights),C.push(b.numDirLightShadows),C.push(b.numPointLightShadows),C.push(b.numSpotLightShadows),C.push(b.numSpotLightShadowsWithMaps),C.push(b.numLightProbes),C.push(b.shadowMapType),C.push(b.toneMapping),C.push(b.numClippingPlanes),C.push(b.numClipIntersection),C.push(b.depthPacking)}function A(C,b){h.disableAll(),b.supportsVertexTextures&&h.enable(0),b.instancing&&h.enable(1),b.instancingColor&&h.enable(2),b.instancingMorph&&h.enable(3),b.matcap&&h.enable(4),b.envMap&&h.enable(5),b.normalMapObjectSpace&&h.enable(6),b.normalMapTangentSpace&&h.enable(7),b.clearcoat&&h.enable(8),b.iridescence&&h.enable(9),b.alphaTest&&h.enable(10),b.vertexColors&&h.enable(11),b.vertexAlphas&&h.enable(12),b.vertexUv1s&&h.enable(13),b.vertexUv2s&&h.enable(14),b.vertexUv3s&&h.enable(15),b.vertexTangents&&h.enable(16),b.anisotropy&&h.enable(17),b.alphaHash&&h.enable(18),b.batching&&h.enable(19),b.dispersion&&h.enable(20),b.batchingColor&&h.enable(21),b.gradientMap&&h.enable(22),C.push(h.mask),h.disableAll(),b.fog&&h.enable(0),b.useFog&&h.enable(1),b.flatShading&&h.enable(2),b.logarithmicDepthBuffer&&h.enable(3),b.reversedDepthBuffer&&h.enable(4),b.skinning&&h.enable(5),b.morphTargets&&h.enable(6),b.morphNormals&&h.enable(7),b.morphColors&&h.enable(8),b.premultipliedAlpha&&h.enable(9),b.shadowMapEnabled&&h.enable(10),b.doubleSided&&h.enable(11),b.flipSided&&h.enable(12),b.useDepthPacking&&h.enable(13),b.dithering&&h.enable(14),b.transmission&&h.enable(15),b.sheen&&h.enable(16),b.opaque&&h.enable(17),b.pointsUvs&&h.enable(18),b.decodeVideoTexture&&h.enable(19),b.decodeVideoTextureEmissive&&h.enable(20),b.alphaToCoverage&&h.enable(21),C.push(h.mask)}function E(C){const b=M[C.type];let O;if(b){const V=Vn[b];O=Hp.clone(V.uniforms)}else O=C.uniforms;return O}function D(C,b){let O;for(let V=0,$=p.length;V<$;V++){const it=p[V];if(it.cacheKey===b){O=it,++O.usedTimes;break}}return O===void 0&&(O=new Q0(s,b,C,a),p.push(O)),O}function N(C){if(--C.usedTimes===0){const b=p.indexOf(C);p[b]=p[p.length-1],p.pop(),C.destroy()}}function U(C){u.remove(C)}function z(){u.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:E,acquireProgram:D,releaseProgram:N,releaseShaderCache:U,programs:p,dispose:z}}function sx(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let h=s.get(l);return h===void 0&&(h={},s.set(l,h)),h}function i(l){s.delete(l)}function r(l,h,u){s.get(l)[h]=u}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ou(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function au(){const s=[];let t=0;const e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function l(m,_,g,M,S,v){let x=s[t];return x===void 0?(x={id:m.id,object:m,geometry:_,material:g,groupOrder:M,renderOrder:m.renderOrder,z:S,group:v},s[t]=x):(x.id=m.id,x.object=m,x.geometry=_,x.material=g,x.groupOrder=M,x.renderOrder=m.renderOrder,x.z=S,x.group=v),t++,x}function h(m,_,g,M,S,v){const x=l(m,_,g,M,S,v);g.transmission>0?i.push(x):g.transparent===!0?r.push(x):e.push(x)}function u(m,_,g,M,S,v){const x=l(m,_,g,M,S,v);g.transmission>0?i.unshift(x):g.transparent===!0?r.unshift(x):e.unshift(x)}function d(m,_){e.length>1&&e.sort(m||rx),i.length>1&&i.sort(_||ou),r.length>1&&r.sort(_||ou)}function p(){for(let m=t,_=s.length;m<_;m++){const g=s[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:h,unshift:u,finish:p,sort:d}}function ox(){let s=new WeakMap;function t(i,r){const a=s.get(i);let l;return a===void 0?(l=new au,s.set(i,[l])):r>=a.length?(l=new au,a.push(l)):l=a[r],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function ax(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ue};break;case"SpotLight":e={position:new k,direction:new k,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function lx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let cx=0;function hx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ux(s){const t=new ax,e=lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new k);const r=new k,a=new Ne,l=new Ne;function h(d){let p=0,m=0,_=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let g=0,M=0,S=0,v=0,x=0,P=0,A=0,E=0,D=0,N=0,U=0;d.sort(hx);for(let C=0,b=d.length;C<b;C++){const O=d[C],V=O.color,$=O.intensity,it=O.distance,et=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)p+=V.r*$,m+=V.g*$,_+=V.b*$;else if(O.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(O.sh.coefficients[tt],$);U++}else if(O.isDirectionalLight){const tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const at=O.shadow,W=e.get(O);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=O.shadow.matrix,P++}i.directional[g]=tt,g++}else if(O.isSpotLight){const tt=t.get(O);tt.position.setFromMatrixPosition(O.matrixWorld),tt.color.copy(V).multiplyScalar($),tt.distance=it,tt.coneCos=Math.cos(O.angle),tt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),tt.decay=O.decay,i.spot[S]=tt;const at=O.shadow;if(O.map&&(i.spotLightMap[D]=O.map,D++,at.updateMatrices(O),O.castShadow&&N++),i.spotLightMatrix[S]=at.matrix,O.castShadow){const W=e.get(O);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,i.spotShadow[S]=W,i.spotShadowMap[S]=et,E++}S++}else if(O.isRectAreaLight){const tt=t.get(O);tt.color.copy(V).multiplyScalar($),tt.halfWidth.set(O.width*.5,0,0),tt.halfHeight.set(0,O.height*.5,0),i.rectArea[v]=tt,v++}else if(O.isPointLight){const tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),tt.distance=O.distance,tt.decay=O.decay,O.castShadow){const at=O.shadow,W=e.get(O);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,W.shadowCameraNear=at.camera.near,W.shadowCameraFar=at.camera.far,i.pointShadow[M]=W,i.pointShadowMap[M]=et,i.pointShadowMatrix[M]=O.shadow.matrix,A++}i.point[M]=tt,M++}else if(O.isHemisphereLight){const tt=t.get(O);tt.skyColor.copy(O.color).multiplyScalar($),tt.groundColor.copy(O.groundColor).multiplyScalar($),i.hemi[x]=tt,x++}}v>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=_;const z=i.hash;(z.directionalLength!==g||z.pointLength!==M||z.spotLength!==S||z.rectAreaLength!==v||z.hemiLength!==x||z.numDirectionalShadows!==P||z.numPointShadows!==A||z.numSpotShadows!==E||z.numSpotMaps!==D||z.numLightProbes!==U)&&(i.directional.length=g,i.spot.length=S,i.rectArea.length=v,i.point.length=M,i.hemi.length=x,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=E+D-N,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=U,z.directionalLength=g,z.pointLength=M,z.spotLength=S,z.rectAreaLength=v,z.hemiLength=x,z.numDirectionalShadows=P,z.numPointShadows=A,z.numSpotShadows=E,z.numSpotMaps=D,z.numLightProbes=U,i.version=cx++)}function u(d,p){let m=0,_=0,g=0,M=0,S=0;const v=p.matrixWorldInverse;for(let x=0,P=d.length;x<P;x++){const A=d[x];if(A.isDirectionalLight){const E=i.directional[m];E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(v),m++}else if(A.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(v),g++}else if(A.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),l.identity(),a.copy(A.matrixWorld),a.premultiply(v),l.extractRotation(a),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(l),E.halfHeight.applyMatrix4(l),M++}else if(A.isPointLight){const E=i.point[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),_++}else if(A.isHemisphereLight){const E=i.hemi[S];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(v),S++}}}return{setup:h,setupView:u,state:i}}function lu(s){const t=new ux(s),e=[],i=[];function r(p){d.camera=p,e.length=0,i.length=0}function a(p){e.push(p)}function l(p){i.push(p)}function h(){t.setup(e)}function u(p){t.setupView(e,p)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function dx(s){let t=new WeakMap;function e(r,a=0){const l=t.get(r);let h;return l===void 0?(h=new lu(s),t.set(r,[h])):a>=l.length?(h=new lu(s),l.push(h)):h=l[a],h}function i(){t=new WeakMap}return{get:e,dispose:i}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(s,t,e){let i=new nc;const r=new xt,a=new xt,l=new Be,h=new Um({depthPacking:jf}),u=new Om,d={},p=e.maxTextureSize,m={[Pi]:sn,[sn]:Pi,[Gn]:Gn},_=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:fx,fragmentShader:px}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const M=new ze;M.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new we(M,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let x=this.type;this.render=function(N,U,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;const C=s.getRenderTarget(),b=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),V=s.state;V.setBlending(bi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const $=x!==ci&&this.type===ci,it=x===ci&&this.type!==ci;for(let et=0,tt=N.length;et<tt;et++){const at=N[et],W=at.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const wt=W.getFrameExtents();if(r.multiply(wt),a.copy(W.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/wt.x),r.x=a.x*wt.x,W.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/wt.y),r.y=a.y*wt.y,W.mapSize.y=a.y)),W.map===null||$===!0||it===!0){const yt=this.type!==ci?{minFilter:gn,magFilter:gn}:{};W.map!==null&&W.map.dispose(),W.map=new Yi(r.x,r.y,yt),W.map.texture.name=at.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const rt=W.getViewportCount();for(let yt=0;yt<rt;yt++){const Xt=W.getViewport(yt);l.set(a.x*Xt.x,a.y*Xt.y,a.x*Xt.z,a.y*Xt.w),V.viewport(l),W.updateMatrices(at,yt),i=W.getFrustum(),E(U,z,W.camera,at,this.type)}W.isPointLightShadow!==!0&&this.type===ci&&P(W,z),W.needsUpdate=!1}x=this.type,v.needsUpdate=!1,s.setRenderTarget(C,b,O)};function P(N,U){const z=t.update(S);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Yi(r.x,r.y)),_.uniforms.shadow_pass.value=N.map.texture,_.uniforms.resolution.value=N.mapSize,_.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(U,null,z,_,S,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value=N.mapSize,g.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(U,null,z,g,S,null)}function A(N,U,z,C){let b=null;const O=z.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)b=O;else if(b=z.isPointLight===!0?u:h,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const V=b.uuid,$=U.uuid;let it=d[V];it===void 0&&(it={},d[V]=it);let et=it[$];et===void 0&&(et=b.clone(),it[$]=et,U.addEventListener("dispose",D)),b=et}if(b.visible=U.visible,b.wireframe=U.wireframe,C===ci?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:m[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const V=s.properties.get(b);V.light=z}return b}function E(N,U,z,C,b){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&b===ci)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,N.matrixWorld);const $=t.update(N),it=N.material;if(Array.isArray(it)){const et=$.groups;for(let tt=0,at=et.length;tt<at;tt++){const W=et[tt],wt=it[W.materialIndex];if(wt&&wt.visible){const rt=A(N,wt,C,b);N.onBeforeShadow(s,N,U,z,$,rt,W),s.renderBufferDirect(z,null,$,rt,N,W),N.onAfterShadow(s,N,U,z,$,rt,W)}}}else if(it.visible){const et=A(N,it,C,b);N.onBeforeShadow(s,N,U,z,$,et,null),s.renderBufferDirect(z,null,$,et,N,null),N.onAfterShadow(s,N,U,z,$,et,null)}}const V=N.children;for(let $=0,it=V.length;$<it;$++)E(V[$],U,z,C,b)}function D(N){N.target.removeEventListener("dispose",D);for(const z in d){const C=d[z],b=N.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}const _x={[Qa]:tl,[el]:sl,[nl]:rl,[Rs]:il,[tl]:Qa,[sl]:el,[rl]:nl,[il]:Rs};function gx(s,t){function e(){let H=!1;const vt=new Be;let Tt=null;const Dt=new Be(0,0,0,0);return{setMask:function(_t){Tt!==_t&&!H&&(s.colorMask(_t,_t,_t,_t),Tt=_t)},setLocked:function(_t){H=_t},setClear:function(_t,ct,zt,se,Pe){Pe===!0&&(_t*=se,ct*=se,zt*=se),vt.set(_t,ct,zt,se),Dt.equals(vt)===!1&&(s.clearColor(_t,ct,zt,se),Dt.copy(vt))},reset:function(){H=!1,Tt=null,Dt.set(-1,0,0,0)}}}function i(){let H=!1,vt=!1,Tt=null,Dt=null,_t=null;return{setReversed:function(ct){if(vt!==ct){const zt=t.get("EXT_clip_control");ct?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),vt=ct;const se=_t;_t=null,this.setClear(se)}},getReversed:function(){return vt},setTest:function(ct){ct?ht(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(ct){Tt!==ct&&!H&&(s.depthMask(ct),Tt=ct)},setFunc:function(ct){if(vt&&(ct=_x[ct]),Dt!==ct){switch(ct){case Qa:s.depthFunc(s.NEVER);break;case tl:s.depthFunc(s.ALWAYS);break;case el:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Dt=ct}},setLocked:function(ct){H=ct},setClear:function(ct){_t!==ct&&(vt&&(ct=1-ct),s.clearDepth(ct),_t=ct)},reset:function(){H=!1,Tt=null,Dt=null,_t=null,vt=!1}}}function r(){let H=!1,vt=null,Tt=null,Dt=null,_t=null,ct=null,zt=null,se=null,Pe=null;return{setTest:function(ye){H||(ye?ht(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(ye){vt!==ye&&!H&&(s.stencilMask(ye),vt=ye)},setFunc:function(ye,un,vn){(Tt!==ye||Dt!==un||_t!==vn)&&(s.stencilFunc(ye,un,vn),Tt=ye,Dt=un,_t=vn)},setOp:function(ye,un,vn){(ct!==ye||zt!==un||se!==vn)&&(s.stencilOp(ye,un,vn),ct=ye,zt=un,se=vn)},setLocked:function(ye){H=ye},setClear:function(ye){Pe!==ye&&(s.clearStencil(ye),Pe=ye)},reset:function(){H=!1,vt=null,Tt=null,Dt=null,_t=null,ct=null,zt=null,se=null,Pe=null}}}const a=new e,l=new i,h=new r,u=new WeakMap,d=new WeakMap;let p={},m={},_=new WeakMap,g=[],M=null,S=!1,v=null,x=null,P=null,A=null,E=null,D=null,N=null,U=new ue(0,0,0),z=0,C=!1,b=null,O=null,V=null,$=null,it=null;const et=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,at=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(W)[1]),tt=at>=1):W.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),tt=at>=2);let wt=null,rt={};const yt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),Qt=new Be().fromArray(yt),$t=new Be().fromArray(Xt);function Ft(H,vt,Tt,Dt){const _t=new Uint8Array(4),ct=s.createTexture();s.bindTexture(H,ct),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Tt;zt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(vt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return ct}const Y={};Y[s.TEXTURE_2D]=Ft(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ht(s.DEPTH_TEST),l.setFunc(Rs),ot(!1),st(th),ht(s.CULL_FACE),ft(bi);function ht(H){p[H]!==!0&&(s.enable(H),p[H]=!0)}function Rt(H){p[H]!==!1&&(s.disable(H),p[H]=!1)}function Gt(H,vt){return m[H]!==vt?(s.bindFramebuffer(H,vt),m[H]=vt,H===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=vt),H===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function Nt(H,vt){let Tt=g,Dt=!1;if(H){Tt=_.get(vt),Tt===void 0&&(Tt=[],_.set(vt,Tt));const _t=H.textures;if(Tt.length!==_t.length||Tt[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,zt=_t.length;ct<zt;ct++)Tt[ct]=s.COLOR_ATTACHMENT0+ct;Tt.length=_t.length,Dt=!0}}else Tt[0]!==s.BACK&&(Tt[0]=s.BACK,Dt=!0);Dt&&s.drawBuffers(Tt)}function ce(H){return M!==H?(s.useProgram(H),M=H,!0):!1}const xe={[Vi]:s.FUNC_ADD,[Ef]:s.FUNC_SUBTRACT,[wf]:s.FUNC_REVERSE_SUBTRACT};xe[Tf]=s.MIN,xe[bf]=s.MAX;const F={[Af]:s.ZERO,[Pf]:s.ONE,[Cf]:s.SRC_COLOR,[Ja]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[Df]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[Rf]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[Nf]:s.ONE_MINUS_DST_COLOR,[If]:s.ONE_MINUS_DST_ALPHA,[Of]:s.CONSTANT_COLOR,[Ff]:s.ONE_MINUS_CONSTANT_COLOR,[Bf]:s.CONSTANT_ALPHA,[zf]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(H,vt,Tt,Dt,_t,ct,zt,se,Pe,ye){if(H===bi){S===!0&&(Rt(s.BLEND),S=!1);return}if(S===!1&&(ht(s.BLEND),S=!0),H!==Sf){if(H!==v||ye!==C){if((x!==Vi||E!==Vi)&&(s.blendEquation(s.FUNC_ADD),x=Vi,E=Vi),ye)switch(H){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eh:s.blendFunc(s.ONE,s.ONE);break;case nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,A=null,D=null,N=null,U.set(0,0,0),z=0,v=H,C=ye}return}_t=_t||vt,ct=ct||Tt,zt=zt||Dt,(vt!==x||_t!==E)&&(s.blendEquationSeparate(xe[vt],xe[_t]),x=vt,E=_t),(Tt!==P||Dt!==A||ct!==D||zt!==N)&&(s.blendFuncSeparate(F[Tt],F[Dt],F[ct],F[zt]),P=Tt,A=Dt,D=ct,N=zt),(se.equals(U)===!1||Pe!==z)&&(s.blendColor(se.r,se.g,se.b,Pe),U.copy(se),z=Pe),v=H,C=!1}function lt(H,vt){H.side===Gn?Rt(s.CULL_FACE):ht(s.CULL_FACE);let Tt=H.side===sn;vt&&(Tt=!Tt),ot(Tt),H.blending===Ps&&H.transparent===!1?ft(bi):ft(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);const Dt=H.stencilWrite;h.setTest(Dt),Dt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),pt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(H){b!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),b=H)}function st(H){H!==yf?(ht(s.CULL_FACE),H!==O&&(H===th?s.cullFace(s.BACK):H===Mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),O=H}function St(H){H!==V&&(tt&&s.lineWidth(H),V=H)}function pt(H,vt,Tt){H?(ht(s.POLYGON_OFFSET_FILL),($!==vt||it!==Tt)&&(s.polygonOffset(vt,Tt),$=vt,it=Tt)):Rt(s.POLYGON_OFFSET_FILL)}function Et(H){H?ht(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function ie(H){H===void 0&&(H=s.TEXTURE0+et-1),wt!==H&&(s.activeTexture(H),wt=H)}function ne(H,vt,Tt){Tt===void 0&&(wt===null?Tt=s.TEXTURE0+et-1:Tt=wt);let Dt=rt[Tt];Dt===void 0&&(Dt={type:void 0,texture:void 0},rt[Tt]=Dt),(Dt.type!==H||Dt.texture!==vt)&&(wt!==Tt&&(s.activeTexture(Tt),wt=Tt),s.bindTexture(H,vt||Y[H]),Dt.type=H,Dt.texture=vt)}function I(){const H=rt[wt];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(H){Qt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),Qt.copy(H))}function Jt(H){$t.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),$t.copy(H))}function Ht(H,vt){let Tt=d.get(vt);Tt===void 0&&(Tt=new WeakMap,d.set(vt,Tt));let Dt=Tt.get(H);Dt===void 0&&(Dt=s.getUniformBlockIndex(vt,H.name),Tt.set(H,Dt))}function bt(H,vt){const Dt=d.get(vt).get(H);u.get(vt)!==Dt&&(s.uniformBlockBinding(vt,Dt,H.__bindingPointIndex),u.set(vt,Dt))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},wt=null,rt={},m={},_=new WeakMap,g=[],M=null,S=!1,v=null,x=null,P=null,A=null,E=null,D=null,N=null,U=new ue(0,0,0),z=0,C=!1,b=null,O=null,V=null,$=null,it=null,Qt.set(0,0,s.canvas.width,s.canvas.height),$t.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:ht,disable:Rt,bindFramebuffer:Gt,drawBuffers:Nt,useProgram:ce,setBlending:ft,setMaterial:lt,setFlipSided:ot,setCullFace:st,setLineWidth:St,setPolygonOffset:pt,setScissorTest:Et,activeTexture:ie,bindTexture:ne,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:Bt,texImage3D:mt,updateUBOMapping:Ht,uniformBlockBinding:bt,texStorage2D:Mt,texStorage3D:Ut,texSubImage2D:Q,texSubImage3D:ut,compressedTexSubImage2D:nt,compressedTexSubImage3D:kt,scissor:At,viewport:Jt,reset:re}}function vx(s,t,e,i,r,a,l){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new xt,p=new WeakMap;let m;const _=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,w){return g?new OffscreenCanvas(I,w):Co("canvas")}function S(I,w,Z){let Q=1;const ut=ne(I);if((ut.width>Z||ut.height>Z)&&(Q=Z/Math.max(ut.width,ut.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const nt=Math.floor(Q*ut.width),kt=Math.floor(Q*ut.height);m===void 0&&(m=M(nt,kt));const Mt=w?M(nt,kt):m;return Mt.width=nt,Mt.height=kt,Mt.getContext("2d").drawImage(I,0,0,nt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+nt+"x"+kt+")."),Mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function v(I){return I.generateMipmaps}function x(I){s.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(I,w,Z,Q,ut=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=w;if(w===s.RED&&(Z===s.FLOAT&&(nt=s.R32F),Z===s.HALF_FLOAT&&(nt=s.R16F),Z===s.UNSIGNED_BYTE&&(nt=s.R8)),w===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(nt=s.R8UI),Z===s.UNSIGNED_SHORT&&(nt=s.R16UI),Z===s.UNSIGNED_INT&&(nt=s.R32UI),Z===s.BYTE&&(nt=s.R8I),Z===s.SHORT&&(nt=s.R16I),Z===s.INT&&(nt=s.R32I)),w===s.RG&&(Z===s.FLOAT&&(nt=s.RG32F),Z===s.HALF_FLOAT&&(nt=s.RG16F),Z===s.UNSIGNED_BYTE&&(nt=s.RG8)),w===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(nt=s.RG8UI),Z===s.UNSIGNED_SHORT&&(nt=s.RG16UI),Z===s.UNSIGNED_INT&&(nt=s.RG32UI),Z===s.BYTE&&(nt=s.RG8I),Z===s.SHORT&&(nt=s.RG16I),Z===s.INT&&(nt=s.RG32I)),w===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),Z===s.UNSIGNED_INT&&(nt=s.RGB32UI),Z===s.BYTE&&(nt=s.RGB8I),Z===s.SHORT&&(nt=s.RGB16I),Z===s.INT&&(nt=s.RGB32I)),w===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),Z===s.UNSIGNED_INT&&(nt=s.RGBA32UI),Z===s.BYTE&&(nt=s.RGBA8I),Z===s.SHORT&&(nt=s.RGBA16I),Z===s.INT&&(nt=s.RGBA32I)),w===s.RGB&&(Z===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),w===s.RGBA){const kt=ut?Ao:Ee.getTransfer(Q);Z===s.FLOAT&&(nt=s.RGBA32F),Z===s.HALF_FLOAT&&(nt=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(nt=kt===Re?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function E(I,w){let Z;return I?w===null||w===Zi||w===gr?Z=s.DEPTH24_STENCIL8:w===Xn?Z=s.DEPTH32F_STENCIL8:w===_r&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zi||w===gr?Z=s.DEPTH_COMPONENT24:w===Xn?Z=s.DEPTH_COMPONENT32F:w===_r&&(Z=s.DEPTH_COMPONENT16),Z}function D(I,w){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function N(I){const w=I.target;w.removeEventListener("dispose",N),z(w),w.isVideoTexture&&p.delete(w)}function U(I){const w=I.target;w.removeEventListener("dispose",U),b(w)}function z(I){const w=i.get(I);if(w.__webglInit===void 0)return;const Z=I.source,Q=_.get(Z);if(Q){const ut=Q[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&C(I),Object.keys(Q).length===0&&_.delete(Z)}i.remove(I)}function C(I){const w=i.get(I);s.deleteTexture(w.__webglTexture);const Z=I.source,Q=_.get(Z);delete Q[w.__cacheKey],l.memory.textures--}function b(I){const w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let ut=0;ut<w.__webglFramebuffer[Q].length;ut++)s.deleteFramebuffer(w.__webglFramebuffer[Q][ut]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=I.textures;for(let Q=0,ut=Z.length;Q<ut;Q++){const nt=i.get(Z[Q]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),l.memory.textures--),i.remove(Z[Q])}i.remove(I)}let O=0;function V(){O=0}function $(){const I=O;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),O+=1,I}function it(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function et(I,w){const Z=i.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(Z,I,w);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+w)}function tt(I,w){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Y(Z,I,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+w)}function at(I,w){const Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Y(Z,I,w);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+w)}function W(I,w){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){ht(Z,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+w)}const wt={[bo]:s.REPEAT,[Wi]:s.CLAMP_TO_EDGE,[ll]:s.MIRRORED_REPEAT},rt={[gn]:s.NEAREST,[Yf]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[Wn]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},yt={[$f]:s.NEVER,[sp]:s.ALWAYS,[Qf]:s.LESS,[Bu]:s.LEQUAL,[tp]:s.EQUAL,[ip]:s.GEQUAL,[ep]:s.GREATER,[np]:s.NOTEQUAL};function Xt(I,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===ha||w.magFilter===Vr||w.magFilter===Xi||w.minFilter===Wn||w.minFilter===ha||w.minFilter===Vr||w.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,wt[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,wt[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,wt[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,rt[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==Vr&&w.minFilter!==Xi||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(I,w){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",N));const Q=w.source;let ut=_.get(Q);ut===void 0&&(ut={},_.set(Q,ut));const nt=it(w);if(nt!==I.__cacheKey){ut[nt]===void 0&&(ut[nt]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,Z=!0),ut[nt].usedTimes++;const kt=ut[I.__cacheKey];kt!==void 0&&(ut[I.__cacheKey].usedTimes--,kt.usedTimes===0&&C(w)),I.__cacheKey=nt,I.__webglTexture=ut[nt].texture}return Z}function $t(I,w,Z){return Math.floor(Math.floor(I/Z)/w)}function Ft(I,w,Z,Q){const nt=I.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Z,Q,w.data);else{nt.sort((mt,At)=>mt.start-At.start);let kt=0;for(let mt=1;mt<nt.length;mt++){const At=nt[kt],Jt=nt[mt],Ht=At.start+At.count,bt=$t(Jt.start,w.width,4),re=$t(At.start,w.width,4);Jt.start<=Ht+1&&bt===re&&$t(Jt.start+Jt.count-1,w.width,4)===bt?At.count=Math.max(At.count,Jt.start+Jt.count-At.start):(++kt,nt[kt]=Jt)}nt.length=kt+1;const Mt=s.getParameter(s.UNPACK_ROW_LENGTH),Ut=s.getParameter(s.UNPACK_SKIP_PIXELS),Bt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let mt=0,At=nt.length;mt<At;mt++){const Jt=nt[mt],Ht=Math.floor(Jt.start/4),bt=Math.ceil(Jt.count/4),re=Ht%w.width,H=Math.floor(Ht/w.width),vt=bt,Tt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,re),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,re,H,vt,Tt,Z,Q,w.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Mt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ut),s.pixelStorei(s.UNPACK_SKIP_ROWS,Bt)}}function Y(I,w,Z){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const ut=Qt(I,w),nt=w.source;e.bindTexture(Q,I.__webglTexture,s.TEXTURE0+Z);const kt=i.get(nt);if(nt.version!==kt.__version||ut===!0){e.activeTexture(s.TEXTURE0+Z);const Mt=Ee.getPrimaries(Ee.workingColorSpace),Ut=w.colorSpace===Ti?null:Ee.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ti||Mt===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let mt=S(w.image,!1,r.maxTextureSize);mt=ie(w,mt);const At=a.convert(w.format,w.colorSpace),Jt=a.convert(w.type);let Ht=A(w.internalFormat,At,Jt,w.colorSpace,w.isVideoTexture);Xt(Q,w);let bt;const re=w.mipmaps,H=w.isVideoTexture!==!0,vt=kt.__version===void 0||ut===!0,Tt=nt.dataReady,Dt=D(w,mt);if(w.isDepthTexture)Ht=E(w.format===xr,w.type),vt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Ht,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,mt.width,mt.height,0,At,Jt,null));else if(w.isDataTexture)if(re.length>0){H&&vt&&e.texStorage2D(s.TEXTURE_2D,Dt,Ht,re[0].width,re[0].height);for(let _t=0,ct=re.length;_t<ct;_t++)bt=re[_t],H?Tt&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,bt.width,bt.height,At,Jt,bt.data):e.texImage2D(s.TEXTURE_2D,_t,Ht,bt.width,bt.height,0,At,Jt,bt.data);w.generateMipmaps=!1}else H?(vt&&e.texStorage2D(s.TEXTURE_2D,Dt,Ht,mt.width,mt.height),Tt&&Ft(w,mt,At,Jt)):e.texImage2D(s.TEXTURE_2D,0,Ht,mt.width,mt.height,0,At,Jt,mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Ht,re[0].width,re[0].height,mt.depth);for(let _t=0,ct=re.length;_t<ct;_t++)if(bt=re[_t],w.format!==Dn)if(At!==null)if(H){if(Tt)if(w.layerUpdates.size>0){const zt=Bh(bt.width,bt.height,w.format,w.type);for(const se of w.layerUpdates){const Pe=bt.data.subarray(se*zt/bt.data.BYTES_PER_ELEMENT,(se+1)*zt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,se,bt.width,bt.height,1,At,Pe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,0,bt.width,bt.height,mt.depth,At,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_t,Ht,bt.width,bt.height,mt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,0,bt.width,bt.height,mt.depth,At,Jt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,_t,Ht,bt.width,bt.height,mt.depth,0,At,Jt,bt.data)}else{H&&vt&&e.texStorage2D(s.TEXTURE_2D,Dt,Ht,re[0].width,re[0].height);for(let _t=0,ct=re.length;_t<ct;_t++)bt=re[_t],w.format!==Dn?At!==null?H?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,_t,0,0,bt.width,bt.height,At,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,_t,Ht,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Tt&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,bt.width,bt.height,At,Jt,bt.data):e.texImage2D(s.TEXTURE_2D,_t,Ht,bt.width,bt.height,0,At,Jt,bt.data)}else if(w.isDataArrayTexture)if(H){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Ht,mt.width,mt.height,mt.depth),Tt)if(w.layerUpdates.size>0){const _t=Bh(mt.width,mt.height,w.format,w.type);for(const ct of w.layerUpdates){const zt=mt.data.subarray(ct*_t/mt.data.BYTES_PER_ELEMENT,(ct+1)*_t/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,mt.width,mt.height,1,At,Jt,zt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Jt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,mt.width,mt.height,mt.depth,0,At,Jt,mt.data);else if(w.isData3DTexture)H?(vt&&e.texStorage3D(s.TEXTURE_3D,Dt,Ht,mt.width,mt.height,mt.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Jt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,mt.width,mt.height,mt.depth,0,At,Jt,mt.data);else if(w.isFramebufferTexture){if(vt)if(H)e.texStorage2D(s.TEXTURE_2D,Dt,Ht,mt.width,mt.height);else{let _t=mt.width,ct=mt.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(s.TEXTURE_2D,zt,Ht,_t,ct,0,At,Jt,null),_t>>=1,ct>>=1}}else if(re.length>0){if(H&&vt){const _t=ne(re[0]);e.texStorage2D(s.TEXTURE_2D,Dt,Ht,_t.width,_t.height)}for(let _t=0,ct=re.length;_t<ct;_t++)bt=re[_t],H?Tt&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,At,Jt,bt):e.texImage2D(s.TEXTURE_2D,_t,Ht,At,Jt,bt);w.generateMipmaps=!1}else if(H){if(vt){const _t=ne(mt);e.texStorage2D(s.TEXTURE_2D,Dt,Ht,_t.width,_t.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Jt,mt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,At,Jt,mt);v(w)&&x(Q),kt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ht(I,w,Z){if(w.image.length!==6)return;const Q=Qt(I,w),ut=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Z);const nt=i.get(ut);if(ut.version!==nt.__version||Q===!0){e.activeTexture(s.TEXTURE0+Z);const kt=Ee.getPrimaries(Ee.workingColorSpace),Mt=w.colorSpace===Ti?null:Ee.getPrimaries(w.colorSpace),Ut=w.colorSpace===Ti||kt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Bt=w.isCompressedTexture||w.image[0].isCompressedTexture,mt=w.image[0]&&w.image[0].isDataTexture,At=[];for(let ct=0;ct<6;ct++)!Bt&&!mt?At[ct]=S(w.image[ct],!0,r.maxCubemapSize):At[ct]=mt?w.image[ct].image:w.image[ct],At[ct]=ie(w,At[ct]);const Jt=At[0],Ht=a.convert(w.format,w.colorSpace),bt=a.convert(w.type),re=A(w.internalFormat,Ht,bt,w.colorSpace),H=w.isVideoTexture!==!0,vt=nt.__version===void 0||Q===!0,Tt=ut.dataReady;let Dt=D(w,Jt);Xt(s.TEXTURE_CUBE_MAP,w);let _t;if(Bt){H&&vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,re,Jt.width,Jt.height);for(let ct=0;ct<6;ct++){_t=At[ct].mipmaps;for(let zt=0;zt<_t.length;zt++){const se=_t[zt];w.format!==Dn?Ht!==null?H?Tt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,se.width,se.height,Ht,se.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,re,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,se.width,se.height,Ht,bt,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,re,se.width,se.height,0,Ht,bt,se.data)}}}else{if(_t=w.mipmaps,H&&vt){_t.length>0&&Dt++;const ct=ne(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,re,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(mt){H?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,At[ct].width,At[ct].height,Ht,bt,At[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,re,At[ct].width,At[ct].height,0,Ht,bt,At[ct].data);for(let zt=0;zt<_t.length;zt++){const Pe=_t[zt].image[ct].image;H?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,Pe.width,Pe.height,Ht,bt,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,re,Pe.width,Pe.height,0,Ht,bt,Pe.data)}}else{H?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ht,bt,At[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,re,Ht,bt,At[ct]);for(let zt=0;zt<_t.length;zt++){const se=_t[zt];H?Tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,Ht,bt,se.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,re,Ht,bt,se.image[ct])}}}v(w)&&x(s.TEXTURE_CUBE_MAP),nt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Rt(I,w,Z,Q,ut,nt){const kt=a.convert(Z.format,Z.colorSpace),Mt=a.convert(Z.type),Ut=A(Z.internalFormat,kt,Mt,Z.colorSpace),Bt=i.get(w),mt=i.get(Z);if(mt.__renderTarget=w,!Bt.__hasExternalTextures){const At=Math.max(1,w.width>>nt),Jt=Math.max(1,w.height>>nt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,nt,Ut,At,Jt,w.depth,0,kt,Mt,null):e.texImage2D(ut,nt,Ut,At,Jt,0,kt,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),pt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ut,mt.__webglTexture,0,St(w)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ut,mt.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(I,w,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){const Q=w.depthTexture,ut=Q&&Q.isDepthTexture?Q.type:null,nt=E(w.stencilBuffer,ut),kt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=St(w);pt(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,nt,w.width,w.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,nt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,nt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,I)}else{const Q=w.textures;for(let ut=0;ut<Q.length;ut++){const nt=Q[ut],kt=a.convert(nt.format,nt.colorSpace),Mt=a.convert(nt.type),Ut=A(nt.internalFormat,kt,Mt,nt.colorSpace),Bt=St(w);Z&&pt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,Ut,w.width,w.height):pt(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt,Ut,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ut,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),et(w.depthTexture,0);const ut=Q.__webglTexture,nt=St(w);if(w.depthTexture.format===vr)pt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(w.depthTexture.format===xr)pt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function ce(I){const w=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const Q=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",ut)};Q.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=Q}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const Q=I.texture.mipmaps;Q&&Q.length>0?Nt(w.__webglFramebuffer[0],I):Nt(w.__webglFramebuffer,I)}else if(Z){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),Gt(w.__webglDepthbuffer[Q],I,!1);else{const ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,nt)}}else{const Q=I.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Gt(w.__webglDepthbuffer,I,!1);else{const ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,nt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(I,w,Z){const Q=i.get(I);w!==void 0&&Rt(Q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ce(I)}function F(I){const w=I.texture,Z=i.get(I),Q=i.get(w);I.addEventListener("dispose",U);const ut=I.textures,nt=I.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,l.memory.textures++),nt){Z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Mt]=[];for(let Ut=0;Ut<w.mipmaps.length;Ut++)Z.__webglFramebuffer[Mt][Ut]=s.createFramebuffer()}else Z.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)Z.__webglFramebuffer[Mt]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(kt)for(let Mt=0,Ut=ut.length;Mt<Ut;Mt++){const Bt=i.get(ut[Mt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),l.memory.textures++)}if(I.samples>0&&pt(I)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ut.length;Mt++){const Ut=ut[Mt];Z.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt]);const Bt=a.convert(Ut.format,Ut.colorSpace),mt=a.convert(Ut.type),At=A(Ut.internalFormat,Bt,mt,Ut.colorSpace,I.isXRRenderTarget===!0),Jt=St(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,At,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ut=0;Ut<w.mipmaps.length;Ut++)Rt(Z.__webglFramebuffer[Mt][Ut],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ut);else Rt(Z.__webglFramebuffer[Mt],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);v(w)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Mt=0,Ut=ut.length;Mt<Ut;Mt++){const Bt=ut[Mt],mt=i.get(Bt);let At=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(At=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,mt.__webglTexture),Xt(At,Bt),Rt(Z.__webglFramebuffer,I,Bt,s.COLOR_ATTACHMENT0+Mt,At,0),v(Bt)&&x(At)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Q.__webglTexture),Xt(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ut=0;Ut<w.mipmaps.length;Ut++)Rt(Z.__webglFramebuffer[Ut],I,w,s.COLOR_ATTACHMENT0,Mt,Ut);else Rt(Z.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,Mt,0);v(w)&&x(Mt),e.unbindTexture()}I.depthBuffer&&ce(I)}function ft(I){const w=I.textures;for(let Z=0,Q=w.length;Z<Q;Z++){const ut=w[Z];if(v(ut)){const nt=P(I),kt=i.get(ut).__webglTexture;e.bindTexture(nt,kt),x(nt),e.unbindTexture()}}}const lt=[],ot=[];function st(I){if(I.samples>0){if(pt(I)===!1){const w=I.textures,Z=I.width,Q=I.height;let ut=s.COLOR_BUFFER_BIT;const nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=i.get(I),Mt=w.length>1;if(Mt)for(let Bt=0;Bt<w.length;Bt++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Ut=I.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Bt=0;Bt<w.length;Bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);const mt=i.get(w[Bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,Z,Q,0,0,Z,Q,ut,s.NEAREST),u===!0&&(lt.length=0,ot.length=0,lt.push(s.COLOR_ATTACHMENT0+Bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(lt.push(nt),ot.push(nt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Bt=0;Bt<w.length;Bt++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);const mt=i.get(w[Bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Bt,s.TEXTURE_2D,mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&u){const w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function St(I){return Math.min(r.maxSamples,I.samples)}function pt(I){const w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Et(I){const w=l.render.frame;p.get(I)!==w&&(p.set(I,w),I.update())}function ie(I,w){const Z=I.colorSpace,Q=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Ds&&Z!==Ti&&(Ee.getTransfer(Z)===Re?(Q!==Dn||ut!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=$,this.resetTextureUnits=V,this.setTexture2D=et,this.setTexture2DArray=tt,this.setTexture3D=at,this.setTextureCube=W,this.rebindTextures=xe,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=pt}function xx(s,t){function e(i,r=Ti){let a;const l=Ee.getTransfer(r);if(i===Yn)return s.UNSIGNED_BYTE;if(i===Zl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ru)return s.BYTE;if(i===Lu)return s.SHORT;if(i===_r)return s.UNSIGNED_SHORT;if(i===Xl)return s.INT;if(i===Zi)return s.UNSIGNED_INT;if(i===Xn)return s.FLOAT;if(i===wr)return s.HALF_FLOAT;if(i===Nu)return s.ALPHA;if(i===Uu)return s.RGB;if(i===Dn)return s.RGBA;if(i===vr)return s.DEPTH_COMPONENT;if(i===xr)return s.DEPTH_STENCIL;if(i===Yl)return s.RED;if(i===Kl)return s.RED_INTEGER;if(i===Ou)return s.RG;if(i===jl)return s.RG_INTEGER;if(i===Jl)return s.RGBA_INTEGER;if(i===xo||i===yo||i===Mo||i===So)if(l===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===xo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===xo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===hl||i===ul||i===dl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===cl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===pl||i===ml)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===fl||i===pl)return l===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ml)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===gl||i===vl||i===xl||i===yl||i===Ml||i===Sl||i===El||i===wl||i===Tl||i===bl||i===Al||i===Pl||i===Cl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===_l)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Ll||i===Il)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Rl)return l===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Nl||i===Ul||i===Ol)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Dl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`;class Sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ju(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new pi({vertexShader:yx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends ji{constructor(t,e){super();const i=this;let r=null,a=1,l=null,h="local-floor",u=1,d=null,p=null,m=null,_=null,g=null,M=null;const S=typeof XRWebGLBinding<"u",v=new Sx,x={},P=e.getContextAttributes();let A=null,E=null;const D=[],N=[],U=new xt;let z=null;const C=new _n;C.viewport=new Be;const b=new _n;b.viewport=new Be;const O=[C,b],V=new Vm;let $=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=D[Y];return ht===void 0&&(ht=new La,D[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=D[Y];return ht===void 0&&(ht=new La,D[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=D[Y];return ht===void 0&&(ht=new La,D[Y]=ht),ht.getHandSpace()};function et(Y){const ht=N.indexOf(Y.inputSource);if(ht===-1)return;const Rt=D[ht];Rt!==void 0&&(Rt.update(Y.inputSource,Y.frame,d||l),Rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function tt(){r.removeEventListener("select",et),r.removeEventListener("selectstart",et),r.removeEventListener("selectend",et),r.removeEventListener("squeeze",et),r.removeEventListener("squeezestart",et),r.removeEventListener("squeezeend",et),r.removeEventListener("end",tt),r.removeEventListener("inputsourceschange",at);for(let Y=0;Y<D.length;Y++){const ht=N[Y];ht!==null&&(N[Y]=null,D[Y].disconnect(ht))}$=null,it=null,v.reset();for(const Y in x)delete x[Y];t.setRenderTarget(A),g=null,_=null,m=null,r=null,E=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(z),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(Y){d=Y},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",et),r.addEventListener("selectstart",et),r.addEventListener("selectend",et),r.addEventListener("squeeze",et),r.addEventListener("squeezestart",et),r.addEventListener("squeezeend",et),r.addEventListener("end",tt),r.addEventListener("inputsourceschange",at),P.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(U),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Gt=null,Nt=null;P.depth&&(Nt=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=P.stencil?xr:vr,Gt=P.stencil?gr:Zi);const ce={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:a};m=this.getBinding(),_=m.createProjectionLayer(ce),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),E=new Yi(_.textureWidth,_.textureHeight,{format:Dn,type:Yn,depthTexture:new Ku(_.textureWidth,_.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Rt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,e,Rt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Yi(g.framebufferWidth,g.framebufferHeight,{format:Dn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(h),Ft.setContext(r),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function at(Y){for(let ht=0;ht<Y.removed.length;ht++){const Rt=Y.removed[ht],Gt=N.indexOf(Rt);Gt>=0&&(N[Gt]=null,D[Gt].disconnect(Rt))}for(let ht=0;ht<Y.added.length;ht++){const Rt=Y.added[ht];let Gt=N.indexOf(Rt);if(Gt===-1){for(let ce=0;ce<D.length;ce++)if(ce>=N.length){N.push(Rt),Gt=ce;break}else if(N[ce]===null){N[ce]=Rt,Gt=ce;break}if(Gt===-1)break}const Nt=D[Gt];Nt&&Nt.connect(Rt)}}const W=new k,wt=new k;function rt(Y,ht,Rt){W.setFromMatrixPosition(ht.matrixWorld),wt.setFromMatrixPosition(Rt.matrixWorld);const Gt=W.distanceTo(wt),Nt=ht.projectionMatrix.elements,ce=Rt.projectionMatrix.elements,xe=Nt[14]/(Nt[10]-1),F=Nt[14]/(Nt[10]+1),ft=(Nt[9]+1)/Nt[5],lt=(Nt[9]-1)/Nt[5],ot=(Nt[8]-1)/Nt[0],st=(ce[8]+1)/ce[0],St=xe*ot,pt=xe*st,Et=Gt/(-ot+st),ie=Et*-ot;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Nt[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const ne=xe+Et,I=F+Et,w=St-ie,Z=pt+(Gt-ie),Q=ft*F/I*ne,ut=lt*F/I*ne;Y.projectionMatrix.makePerspective(w,Z,Q,ut,ne,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function yt(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ht=Y.near,Rt=Y.far;v.texture!==null&&(v.depthNear>0&&(ht=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),V.near=b.near=C.near=ht,V.far=b.far=C.far=Rt,($!==V.near||it!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),$=V.near,it=V.far),V.layers.mask=Y.layers.mask|6,C.layers.mask=V.layers.mask&3,b.layers.mask=V.layers.mask&5;const Gt=Y.parent,Nt=V.cameras;yt(V,Gt);for(let ce=0;ce<Nt.length;ce++)yt(Nt[ce],Gt);Nt.length===2?rt(V,C,b):V.projectionMatrix.copy(C.projectionMatrix),Xt(Y,V,Gt)};function Xt(Y,ht,Rt){Rt===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ns*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(_===null&&g===null))return u},this.setFoveation=function(Y){u=Y,_!==null&&(_.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(Y){return x[Y]};let Qt=null;function $t(Y,ht){if(p=ht.getViewerPose(d||l),M=ht,p!==null){const Rt=p.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let Gt=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,Gt=!0);for(let F=0;F<Rt.length;F++){const ft=Rt[F];let lt=null;if(g!==null)lt=g.getViewport(ft);else{const st=m.getViewSubImage(_,ft);lt=st.viewport,F===0&&(t.setRenderTargetTextures(E,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(E))}let ot=O[F];ot===void 0&&(ot=new _n,ot.layers.enable(F),ot.viewport=new Be,O[F]=ot),ot.matrix.fromArray(ft.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ft.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(lt.x,lt.y,lt.width,lt.height),F===0&&(V.matrix.copy(ot.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Gt===!0&&V.cameras.push(ot)}const Nt=r.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){m=i.getBinding();const F=m.getDepthInformation(Rt[0]);F&&F.isValid&&F.texture&&v.init(F,r.renderState)}if(Nt&&Nt.includes("camera-access")&&S){t.state.unbindTexture(),m=i.getBinding();for(let F=0;F<Rt.length;F++){const ft=Rt[F].camera;if(ft){let lt=x[ft];lt||(lt=new ju,x[ft]=lt);const ot=m.getCameraImage(ft);lt.sourceTexture=ot}}}}for(let Rt=0;Rt<D.length;Rt++){const Gt=N[Rt],Nt=D[Rt];Gt!==null&&Nt!==void 0&&Nt.update(Gt,ht,d||l)}Qt&&Qt(Y,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),M=null}const Ft=new ld;Ft.setAnimationLoop($t),this.setAnimationLoop=function(Y){Qt=Y},this.dispose=function(){}}}const zi=new Kn,wx=new Ne;function Tx(s,t){function e(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function i(v,x){x.color.getRGB(v.fogColor.value,Xu(s)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function r(v,x,P,A,E){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(v,x):x.isMeshToonMaterial?(a(v,x),m(v,x)):x.isMeshPhongMaterial?(a(v,x),p(v,x)):x.isMeshStandardMaterial?(a(v,x),_(v,x),x.isMeshPhysicalMaterial&&g(v,x,E)):x.isMeshMatcapMaterial?(a(v,x),M(v,x)):x.isMeshDepthMaterial?a(v,x):x.isMeshDistanceMaterial?(a(v,x),S(v,x)):x.isMeshNormalMaterial?a(v,x):x.isLineBasicMaterial?(l(v,x),x.isLineDashedMaterial&&h(v,x)):x.isPointsMaterial?u(v,x,P,A):x.isSpriteMaterial?d(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,e(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,e(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===sn&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,e(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===sn&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,e(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,e(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);const P=t.get(x),A=P.envMap,E=P.envMapRotation;A&&(v.envMap.value=A,zi.copy(E),zi.x*=-1,zi.y*=-1,zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),v.envMapRotation.value.setFromMatrix4(wx.makeRotationFromEuler(zi)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,v.aoMapTransform))}function l(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,e(x.map,v.mapTransform))}function h(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function u(v,x,P,A){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*P,v.scale.value=A*.5,x.map&&(v.map.value=x.map,e(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function d(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,e(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function p(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function m(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function _(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function g(v,x,P){v.ior.value=x.ior,x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===sn&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=P.texture,v.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,x){x.matcap&&(v.matcap.value=x.matcap)}function S(v,x){const P=t.get(x).light;v.referencePosition.value.setFromMatrixPosition(P.matrixWorld),v.nearDistance.value=P.shadow.camera.near,v.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function bx(s,t,e,i){let r={},a={},l=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function u(P,A){const E=A.program;i.uniformBlockBinding(P,E)}function d(P,A){let E=r[P.id];E===void 0&&(M(P),E=p(P),r[P.id]=E,P.addEventListener("dispose",v));const D=A.program;i.updateUBOMapping(P,D);const N=t.render.frame;a[P.id]!==N&&(_(P),a[P.id]=N)}function p(P){const A=m();P.__bindingPointIndex=A;const E=s.createBuffer(),D=P.__size,N=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,D,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,E),E}function m(){for(let P=0;P<h;P++)if(l.indexOf(P)===-1)return l.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(P){const A=r[P.id],E=P.uniforms,D=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let N=0,U=E.length;N<U;N++){const z=Array.isArray(E[N])?E[N]:[E[N]];for(let C=0,b=z.length;C<b;C++){const O=z[C];if(g(O,N,C,D)===!0){const V=O.__offset,$=Array.isArray(O.value)?O.value:[O.value];let it=0;for(let et=0;et<$.length;et++){const tt=$[et],at=S(tt);typeof tt=="number"||typeof tt=="boolean"?(O.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,V+it,O.__data)):tt.isMatrix3?(O.__data[0]=tt.elements[0],O.__data[1]=tt.elements[1],O.__data[2]=tt.elements[2],O.__data[3]=0,O.__data[4]=tt.elements[3],O.__data[5]=tt.elements[4],O.__data[6]=tt.elements[5],O.__data[7]=0,O.__data[8]=tt.elements[6],O.__data[9]=tt.elements[7],O.__data[10]=tt.elements[8],O.__data[11]=0):(tt.toArray(O.__data,it),it+=at.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(P,A,E,D){const N=P.value,U=A+"_"+E;if(D[U]===void 0)return typeof N=="number"||typeof N=="boolean"?D[U]=N:D[U]=N.clone(),!0;{const z=D[U];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return D[U]=N,!0}else if(z.equals(N)===!1)return z.copy(N),!0}return!1}function M(P){const A=P.uniforms;let E=0;const D=16;for(let U=0,z=A.length;U<z;U++){const C=Array.isArray(A[U])?A[U]:[A[U]];for(let b=0,O=C.length;b<O;b++){const V=C[b],$=Array.isArray(V.value)?V.value:[V.value];for(let it=0,et=$.length;it<et;it++){const tt=$[it],at=S(tt),W=E%D,wt=W%at.boundary,rt=W+wt;E+=wt,rt!==0&&D-rt<at.storage&&(E+=D-rt),V.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=at.storage}}}const N=E%D;return N>0&&(E+=D-N),P.__size=E,P.__cache={},this}function S(P){const A={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(A.boundary=4,A.storage=4):P.isVector2?(A.boundary=8,A.storage=8):P.isVector3||P.isColor?(A.boundary=16,A.storage=12):P.isVector4?(A.boundary=16,A.storage=16):P.isMatrix3?(A.boundary=48,A.storage=48):P.isMatrix4?(A.boundary=64,A.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),A}function v(P){const A=P.target;A.removeEventListener("dispose",v);const E=l.indexOf(A.__bindingPointIndex);l.splice(E,1),s.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function x(){for(const P in r)s.deleteBuffer(r[P]);l=[],r={},a={}}return{bind:u,update:d,dispose:x}}class Ax{constructor(t={}){const{canvas:e=Mp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=l;const M=new Uint32Array(4),S=new Int32Array(4);let v=null,x=null;const P=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1;this._outputColorSpace=cn;let N=0,U=0,z=null,C=-1,b=null;const O=new Be,V=new Be;let $=null;const it=new ue(0);let et=0,tt=e.width,at=e.height,W=1,wt=null,rt=null;const yt=new Be(0,0,tt,at),Xt=new Be(0,0,tt,at);let Qt=!1;const $t=new nc;let Ft=!1,Y=!1;const ht=new Ne,Rt=new k,Gt=new Be,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function xe(){return z===null?W:1}let F=i;function ft(R,G){return e.getContext(R,G)}try{const R={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wl}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){const G="webgl2";if(F=ft(G,R),F===null)throw ft(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let lt,ot,st,St,pt,Et,ie,ne,I,w,Z,Q,ut,nt,kt,Mt,Ut,Bt,mt,At,Jt,Ht,bt,re;function H(){lt=new Fv(F),lt.init(),Ht=new xx(F,lt),ot=new Rv(F,lt,t,Ht),st=new gx(F,lt),ot.reversedDepthBuffer&&_&&st.buffers.depth.setReversed(!0),St=new kv(F),pt=new sx,Et=new vx(F,lt,st,pt,ot,Ht,St),ie=new Iv(E),ne=new Ov(E),I=new Zm(F),bt=new Pv(F,I),w=new Bv(F,I,St,bt),Z=new Vv(F,w,I,St),mt=new Hv(F,ot,Et),Mt=new Lv(pt),Q=new ix(E,ie,ne,lt,ot,bt,Mt),ut=new Tx(E,pt),nt=new ox,kt=new dx(lt),Bt=new Av(E,ie,ne,st,Z,g,u),Ut=new mx(E,Z,ot),re=new bx(F,St,ot,st),At=new Cv(F,lt,St),Jt=new zv(F,lt,St),St.programs=Q.programs,E.capabilities=ot,E.extensions=lt,E.properties=pt,E.renderLists=nt,E.shadowMap=Ut,E.state=st,E.info=St}H();const vt=new Ex(E,F);this.xr=vt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(tt,at,!1))},this.getSize=function(R){return R.set(tt,at)},this.setSize=function(R,G,J=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,at=G,e.width=Math.floor(R*W),e.height=Math.floor(G*W),J===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(tt*W,at*W).floor()},this.setDrawingBufferSize=function(R,G,J){tt=R,at=G,W=J,e.width=Math.floor(R*J),e.height=Math.floor(G*J),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,G,J,K){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,G,J,K),st.viewport(O.copy(yt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Xt)},this.setScissor=function(R,G,J,K){R.isVector4?Xt.set(R.x,R.y,R.z,R.w):Xt.set(R,G,J,K),st.scissor(V.copy(Xt).multiplyScalar(W).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){st.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){wt=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,J=!0){let K=0;if(R){let X=!1;if(z!==null){const gt=z.texture.format;X=gt===Jl||gt===jl||gt===Kl}if(X){const gt=z.texture.type,Ct=gt===Yn||gt===Zi||gt===_r||gt===gr||gt===Zl||gt===ql,Ot=Bt.getClearColor(),It=Bt.getClearAlpha(),Kt=Ot.r,jt=Ot.g,Zt=Ot.b;Ct?(M[0]=Kt,M[1]=jt,M[2]=Zt,M[3]=It,F.clearBufferuiv(F.COLOR,0,M)):(S[0]=Kt,S[1]=jt,S[2]=Zt,S[3]=It,F.clearBufferiv(F.COLOR,0,S))}else K|=F.COLOR_BUFFER_BIT}G&&(K|=F.DEPTH_BUFFER_BIT),J&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Bt.dispose(),nt.dispose(),kt.dispose(),pt.dispose(),ie.dispose(),ne.dispose(),Z.dispose(),bt.dispose(),re.dispose(),Q.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",vn),vt.removeEventListener("sessionend",Tr),Jn.stop()};function Tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const R=St.autoReset,G=Ut.enabled,J=Ut.autoUpdate,K=Ut.needsUpdate,X=Ut.type;H(),St.autoReset=R,Ut.enabled=G,Ut.autoUpdate=J,Ut.needsUpdate=K,Ut.type=X}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){const G=R.target;G.removeEventListener("dispose",ct),zt(G)}function zt(R){se(R),pt.remove(R)}function se(R){const G=pt.get(R).programs;G!==void 0&&(G.forEach(function(J){Q.releaseProgram(J)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,J,K,X,gt){G===null&&(G=Nt);const Ct=X.isMesh&&X.matrixWorld.determinant()<0,Ot=br(R,G,J,K,X);st.setMaterial(K,Ct);let It=J.index,Kt=1;if(K.wireframe===!0){if(It=w.getWireframeAttribute(J),It===void 0)return;Kt=2}const jt=J.drawRange,Zt=J.attributes.position;let de=jt.start*Kt,ge=(jt.start+jt.count)*Kt;gt!==null&&(de=Math.max(de,gt.start*Kt),ge=Math.min(ge,(gt.start+gt.count)*Kt)),It!==null?(de=Math.max(de,0),ge=Math.min(ge,It.count)):Zt!=null&&(de=Math.max(de,0),ge=Math.min(ge,Zt.count));const qt=ge-de;if(qt<0||qt===1/0)return;bt.setup(X,K,Ot,J,It);let te,Me=At;if(It!==null&&(te=I.get(It),Me=Jt,Me.setIndex(te)),X.isMesh)K.wireframe===!0?(st.setLineWidth(K.wireframeLinewidth*xe()),Me.setMode(F.LINES)):Me.setMode(F.TRIANGLES);else if(X.isLine){let Wt=K.linewidth;Wt===void 0&&(Wt=1),st.setLineWidth(Wt*xe()),X.isLineSegments?Me.setMode(F.LINES):X.isLineLoop?Me.setMode(F.LINE_LOOP):Me.setMode(F.LINE_STRIP)}else X.isPoints?Me.setMode(F.POINTS):X.isSprite&&Me.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Wt=X._multiDrawStarts,Ae=X._multiDrawCounts,pe=X._multiDrawCount,Yt=It?I.get(It).bytesPerElement:1,Ce=pt.get(K).currentProgram.getUniforms();for(let Ye=0;Ye<pe;Ye++)Ce.setValue(F,"_gl_DrawID",Ye),Me.render(Wt[Ye]/Yt,Ae[Ye])}else if(X.isInstancedMesh)Me.renderInstances(de,qt,X.count);else if(J.isInstancedBufferGeometry){const Wt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,Wt);Me.renderInstances(de,qt,Ae)}else Me.render(de,qt)};function Pe(R,G,J){R.transparent===!0&&R.side===Gn&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Ri(R,G,J),R.side=Pi,R.needsUpdate=!0,Ri(R,G,J),R.side=Gn):Ri(R,G,J)}this.compile=function(R,G,J=null){J===null&&(J=R),x=kt.get(J),x.init(G),A.push(x),J.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights();const K=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){const Ot=gt[Ct];Pe(Ot,J,X),K.add(Ot)}else Pe(gt,J,X),K.add(gt)}),x=A.pop(),K},this.compileAsync=function(R,G,J=null){const K=this.compile(R,G,J);return new Promise(X=>{function gt(){if(K.forEach(function(Ct){pt.get(Ct).currentProgram.isReady()&&K.delete(Ct)}),K.size===0){X(R);return}setTimeout(gt,10)}lt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let ye=null;function un(R){ye&&ye(R)}function vn(){Jn.stop()}function Tr(){Jn.start()}const Jn=new ld;Jn.setAnimationLoop(un),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){ye=R,vt.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},vt.addEventListener("sessionstart",vn),vt.addEventListener("sessionend",Tr),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(G),G=vt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,G,z),x=kt.get(R,A.length),x.init(G),A.push(x),ht.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$t.setFromProjectionMatrix(ht,Zn,G.reversedDepth),Y=this.localClippingEnabled,Ft=Mt.init(this.clippingPlanes,Y),v=nt.get(R,P.length),v.init(),P.push(v),vt.enabled===!0&&vt.isPresenting===!0){const gt=E.xr.getDepthSensingMesh();gt!==null&&Gs(gt,G,-1/0,E.sortObjects)}Gs(R,G,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(wt,rt),ce=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ce&&Bt.addToRenderList(v,R),this.info.render.frame++,Ft===!0&&Mt.beginShadows();const J=x.state.shadowsArray;Ut.render(J,R,G),Ft===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=v.opaque,X=v.transmissive;if(x.setupLights(),G.isArrayCamera){const gt=G.cameras;if(X.length>0)for(let Ct=0,Ot=gt.length;Ct<Ot;Ct++){const It=gt[Ct];Vt(K,X,R,It)}ce&&Bt.render(R);for(let Ct=0,Ot=gt.length;Ct<Ot;Ct++){const It=gt[Ct];dn(v,R,It,It.viewport)}}else X.length>0&&Vt(K,X,R,G),ce&&Bt.render(R),dn(v,R,G);z!==null&&U===0&&(Et.updateMultisampleRenderTarget(z),Et.updateRenderTargetMipmap(z)),R.isScene===!0&&R.onAfterRender(E,R,G),bt.resetDefaultState(),C=-1,b=null,A.pop(),A.length>0?(x=A[A.length-1],Ft===!0&&Mt.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?v=P[P.length-1]:v=null};function Gs(R,G,J,K){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$t.intersectsSprite(R)){K&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);const Ct=Z.update(R),Ot=R.material;Ot.visible&&v.push(R,Ct,Ot,J,Gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$t.intersectsObject(R))){const Ct=Z.update(R),Ot=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Gt.copy(Ct.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Ot)){const It=Ct.groups;for(let Kt=0,jt=It.length;Kt<jt;Kt++){const Zt=It[Kt],de=Ot[Zt.materialIndex];de&&de.visible&&v.push(R,Ct,de,J,Gt.z,Zt)}}else Ot.visible&&v.push(R,Ct,Ot,J,Gt.z,null)}}const gt=R.children;for(let Ct=0,Ot=gt.length;Ct<Ot;Ct++)Gs(gt[Ct],G,J,K)}function dn(R,G,J,K){const X=R.opaque,gt=R.transmissive,Ct=R.transparent;x.setupLightsView(J),Ft===!0&&Mt.setGlobalState(E.clippingPlanes,J),K&&st.viewport(O.copy(K)),X.length>0&&Ci(X,G,J),gt.length>0&&Ci(gt,G,J),Ct.length>0&&Ci(Ct,G,J),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Vt(R,G,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[K.id]===void 0&&(x.state.transmissionRenderTarget[K.id]=new Yi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?wr:Yn,minFilter:Xi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const gt=x.state.transmissionRenderTarget[K.id],Ct=K.viewport||O;gt.setSize(Ct.z*E.transmissionResolutionScale,Ct.w*E.transmissionResolutionScale);const Ot=E.getRenderTarget(),It=E.getActiveCubeFace(),Kt=E.getActiveMipmapLevel();E.setRenderTarget(gt),E.getClearColor(it),et=E.getClearAlpha(),et<1&&E.setClearColor(16777215,.5),E.clear(),ce&&Bt.render(J);const jt=E.toneMapping;E.toneMapping=Ai;const Zt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),x.setupLightsView(K),Ft===!0&&Mt.setGlobalState(E.clippingPlanes,K),Ci(R,J,K),Et.updateMultisampleRenderTarget(gt),Et.updateRenderTargetMipmap(gt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let ge=0,qt=G.length;ge<qt;ge++){const te=G[ge],Me=te.object,Wt=te.geometry,Ae=te.material,pe=te.group;if(Ae.side===Gn&&Me.layers.test(K.layers)){const Yt=Ae.side;Ae.side=sn,Ae.needsUpdate=!0,Ws(Me,J,K,Wt,Ae,pe),Ae.side=Yt,Ae.needsUpdate=!0,de=!0}}de===!0&&(Et.updateMultisampleRenderTarget(gt),Et.updateRenderTargetMipmap(gt))}E.setRenderTarget(Ot,It,Kt),E.setClearColor(it,et),Zt!==void 0&&(K.viewport=Zt),E.toneMapping=jt}function Ci(R,G,J){const K=G.isScene===!0?G.overrideMaterial:null;for(let X=0,gt=R.length;X<gt;X++){const Ct=R[X],Ot=Ct.object,It=Ct.geometry,Kt=Ct.group;let jt=Ct.material;jt.allowOverride===!0&&K!==null&&(jt=K),Ot.layers.test(J.layers)&&Ws(Ot,G,J,It,jt,Kt)}}function Ws(R,G,J,K,X,gt){R.onBeforeRender(E,G,J,K,X,gt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(E,G,J,K,R,gt),X.transparent===!0&&X.side===Gn&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,E.renderBufferDirect(J,G,K,X,R,gt),X.side=Pi,X.needsUpdate=!0,E.renderBufferDirect(J,G,K,X,R,gt),X.side=Gn):E.renderBufferDirect(J,G,K,X,R,gt),R.onAfterRender(E,G,J,K,X,gt)}function Ri(R,G,J){G.isScene!==!0&&(G=Nt);const K=pt.get(R),X=x.state.lights,gt=x.state.shadowsArray,Ct=X.state.version,Ot=Q.getParameters(R,X.state,gt,G,J),It=Q.getProgramCacheKey(Ot);let Kt=K.programs;K.environment=R.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(R.isMeshStandardMaterial?ne:ie).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",ct),Kt=new Map,K.programs=Kt);let jt=Kt.get(It);if(jt!==void 0){if(K.currentProgram===jt&&K.lightsStateVersion===Ct)return ts(R,Ot),jt}else Ot.uniforms=Q.getUniforms(R),R.onBeforeCompile(Ot,E),jt=Q.acquireProgram(Ot,It),Kt.set(It,jt),K.uniforms=Ot.uniforms;const Zt=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),ts(R,Ot),K.needsLights=Ar(R),K.lightsStateVersion=Ct,K.needsLights&&(Zt.ambientLightColor.value=X.state.ambient,Zt.lightProbe.value=X.state.probe,Zt.directionalLights.value=X.state.directional,Zt.directionalLightShadows.value=X.state.directionalShadow,Zt.spotLights.value=X.state.spot,Zt.spotLightShadows.value=X.state.spotShadow,Zt.rectAreaLights.value=X.state.rectArea,Zt.ltc_1.value=X.state.rectAreaLTC1,Zt.ltc_2.value=X.state.rectAreaLTC2,Zt.pointLights.value=X.state.point,Zt.pointLightShadows.value=X.state.pointShadow,Zt.hemisphereLights.value=X.state.hemi,Zt.directionalShadowMap.value=X.state.directionalShadowMap,Zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Zt.spotShadowMap.value=X.state.spotShadowMap,Zt.spotLightMatrix.value=X.state.spotLightMatrix,Zt.spotLightMap.value=X.state.spotLightMap,Zt.pointShadowMap.value=X.state.pointShadowMap,Zt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=jt,K.uniformsList=null,jt}function Xs(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=wo.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function ts(R,G){const J=pt.get(R);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function br(R,G,J,K,X){G.isScene!==!0&&(G=Nt),Et.resetTextureUnits();const gt=G.fog,Ct=K.isMeshStandardMaterial?G.environment:null,Ot=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ds,It=(K.isMeshStandardMaterial?ne:ie).get(K.envMap||Ct),Kt=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,jt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Zt=!!J.morphAttributes.position,de=!!J.morphAttributes.normal,ge=!!J.morphAttributes.color;let qt=Ai;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(qt=E.toneMapping);const te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Me=te!==void 0?te.length:0,Wt=pt.get(K),Ae=x.state.lights;if(Ft===!0&&(Y===!0||R!==b)){const Oe=R===b&&K.id===C;Mt.setState(K,R,Oe)}let pe=!1;K.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ae.state.version||Wt.outputColorSpace!==Ot||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isBatchedMesh&&Wt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Wt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Wt.instancingMorph===!1&&X.morphTexture!==null||Wt.envMap!==It||K.fog===!0&&Wt.fog!==gt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Mt.numPlanes||Wt.numIntersection!==Mt.numIntersection)||Wt.vertexAlphas!==Kt||Wt.vertexTangents!==jt||Wt.morphTargets!==Zt||Wt.morphNormals!==de||Wt.morphColors!==ge||Wt.toneMapping!==qt||Wt.morphTargetsCount!==Me)&&(pe=!0):(pe=!0,Wt.__version=K.version);let Yt=Wt.currentProgram;pe===!0&&(Yt=Ri(K,G,X));let Ce=!1,Ye=!1,On=!1;const me=Yt.getUniforms(),on=Wt.uniforms;if(st.useProgram(Yt.program)&&(Ce=!0,Ye=!0,On=!0),K.id!==C&&(C=K.id,Ye=!0),Ce||b!==R){st.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(F,"projectionMatrix",R.projectionMatrix),me.setValue(F,"viewMatrix",R.matrixWorldInverse);const _e=me.map.cameraPosition;_e!==void 0&&_e.setValue(F,Rt.setFromMatrixPosition(R.matrixWorld)),ot.logarithmicDepthBuffer&&me.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&me.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Ye=!0,On=!0)}if(X.isSkinnedMesh){me.setOptional(F,X,"bindMatrix"),me.setOptional(F,X,"bindMatrixInverse");const Oe=X.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),me.setValue(F,"boneTexture",Oe.boneTexture,Et))}X.isBatchedMesh&&(me.setOptional(F,X,"batchingTexture"),me.setValue(F,"batchingTexture",X._matricesTexture,Et),me.setOptional(F,X,"batchingIdTexture"),me.setValue(F,"batchingIdTexture",X._indirectTexture,Et),me.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&me.setValue(F,"batchingColorTexture",X._colorsTexture,Et));const Ke=J.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&mt.update(X,J,Yt),(Ye||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,me.setValue(F,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),Ye&&(me.setValue(F,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&mi(on,On),gt&&K.fog===!0&&ut.refreshFogUniforms(on,gt),ut.refreshMaterialUniforms(on,K,W,at,x.state.transmissionRenderTarget[R.id]),wo.upload(F,Xs(Wt),on,Et)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(wo.upload(F,Xs(Wt),on,Et),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&me.setValue(F,"center",X.center),me.setValue(F,"modelViewMatrix",X.modelViewMatrix),me.setValue(F,"normalMatrix",X.normalMatrix),me.setValue(F,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Oe=K.uniformsGroups;for(let _e=0,wn=Oe.length;_e<wn;_e++){const fn=Oe[_e];re.update(fn,Yt),re.bind(fn,Yt)}}return Yt}function mi(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Ar(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,G,J){const K=pt.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),pt.get(R.texture).__webglTexture=G,pt.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const J=pt.get(R);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};const zo=F.createFramebuffer();this.setRenderTarget=function(R,G=0,J=0){z=R,N=G,U=J;let K=!0,X=null,gt=!1,Ct=!1;if(R){const It=pt.get(R);if(It.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(It.__webglFramebuffer===void 0)Et.setupRenderTarget(R);else if(It.__hasExternalTextures)Et.rebindTextures(R,pt.get(R.texture).__webglTexture,pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Zt=R.depthTexture;if(It.__boundDepthTexture!==Zt){if(Zt!==null&&pt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(R)}}const Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ct=!0);const jt=pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?X=jt[G][J]:X=jt[G],gt=!0):R.samples>0&&Et.useMultisampledRTT(R)===!1?X=pt.get(R).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[J]:X=jt,O.copy(R.viewport),V.copy(R.scissor),$=R.scissorTest}else O.copy(yt).multiplyScalar(W).floor(),V.copy(Xt).multiplyScalar(W).floor(),$=Qt;if(J!==0&&(X=zo),st.bindFramebuffer(F.FRAMEBUFFER,X)&&K&&st.drawBuffers(R,X),st.viewport(O),st.scissor(V),st.setScissorTest($),gt){const It=pt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,J)}else if(Ct){const It=G;for(let Kt=0;Kt<R.textures.length;Kt++){const jt=pt.get(R.textures[Kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Kt,jt.__webglTexture,J,It)}}else if(R!==null&&J!==0){const It=pt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,It.__webglTexture,J)}C=-1},this.readRenderTargetPixels=function(R,G,J,K,X,gt,Ct,Ot=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){st.bindFramebuffer(F.FRAMEBUFFER,It);try{const Kt=R.textures[Ot],jt=Kt.format,Zt=Kt.type;if(!ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-K&&J>=0&&J<=R.height-X&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(G,J,K,X,Ht.convert(jt),Ht.convert(Zt),gt))}finally{const Kt=z!==null?pt.get(z).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,G,J,K,X,gt,Ct,Ot=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It)if(G>=0&&G<=R.width-K&&J>=0&&J<=R.height-X){st.bindFramebuffer(F.FRAMEBUFFER,It);const Kt=R.textures[Ot],jt=Kt.format,Zt=Kt.type;if(!ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.bufferData(F.PIXEL_PACK_BUFFER,gt.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(G,J,K,X,Ht.convert(jt),Ht.convert(Zt),0);const ge=z!==null?pt.get(z).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,ge);const qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sp(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,gt),F.deleteBuffer(de),F.deleteSync(qt),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,J=0){const K=Math.pow(2,-J),X=Math.floor(R.image.width*K),gt=Math.floor(R.image.height*K),Ct=G!==null?G.x:0,Ot=G!==null?G.y:0;Et.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Ct,Ot,X,gt),st.unbindTexture()};const ko=F.createFramebuffer(),Ho=F.createFramebuffer();this.copyTextureToTexture=function(R,G,J=null,K=null,X=0,gt=null){gt===null&&(X!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=X,X=0):gt=0);let Ct,Ot,It,Kt,jt,Zt,de,ge,qt;const te=R.isCompressedTexture?R.mipmaps[gt]:R.image;if(J!==null)Ct=J.max.x-J.min.x,Ot=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,jt=J.min.y,Zt=J.isBox3?J.min.z:0;else{const Ke=Math.pow(2,-X);Ct=Math.floor(te.width*Ke),Ot=Math.floor(te.height*Ke),R.isDataArrayTexture?It=te.depth:R.isData3DTexture?It=Math.floor(te.depth*Ke):It=1,Kt=0,jt=0,Zt=0}K!==null?(de=K.x,ge=K.y,qt=K.z):(de=0,ge=0,qt=0);const Me=Ht.convert(G.format),Wt=Ht.convert(G.type);let Ae;G.isData3DTexture?(Et.setTexture3D(G,0),Ae=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Et.setTexture2DArray(G,0),Ae=F.TEXTURE_2D_ARRAY):(Et.setTexture2D(G,0),Ae=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const pe=F.getParameter(F.UNPACK_ROW_LENGTH),Yt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ce=F.getParameter(F.UNPACK_SKIP_PIXELS),Ye=F.getParameter(F.UNPACK_SKIP_ROWS),On=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,te.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);const me=R.isDataArrayTexture||R.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const Ke=pt.get(R),Oe=pt.get(G),_e=pt.get(Ke.__renderTarget),wn=pt.get(Oe.__renderTarget);st.bindFramebuffer(F.READ_FRAMEBUFFER,_e.__webglFramebuffer),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let fn=0;fn<It;fn++)me&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(R).__webglTexture,X,Zt+fn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(G).__webglTexture,gt,qt+fn)),F.blitFramebuffer(Kt,jt,Ct,Ot,de,ge,Ct,Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||pt.has(R)){const Ke=pt.get(R),Oe=pt.get(G);st.bindFramebuffer(F.READ_FRAMEBUFFER,ko),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ho);for(let _e=0;_e<It;_e++)me?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,X,Zt+_e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,X),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.__webglTexture,gt,qt+_e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Oe.__webglTexture,gt),X!==0?F.blitFramebuffer(Kt,jt,Ct,Ot,de,ge,Ct,Ot,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(Ae,gt,de,ge,qt+_e,Kt,jt,Ct,Ot):F.copyTexSubImage2D(Ae,gt,de,ge,Kt,jt,Ct,Ot);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ae,gt,de,ge,qt,Ct,Ot,It,Me,Wt,te.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,gt,de,ge,qt,Ct,Ot,It,Me,te.data):F.texSubImage3D(Ae,gt,de,ge,qt,Ct,Ot,It,Me,Wt,te):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,gt,de,ge,Ct,Ot,Me,Wt,te.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,gt,de,ge,te.width,te.height,Me,te.data):F.texSubImage2D(F.TEXTURE_2D,gt,de,ge,Ct,Ot,Me,Wt,te);F.pixelStorei(F.UNPACK_ROW_LENGTH,pe),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ce),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),F.pixelStorei(F.UNPACK_SKIP_IMAGES,On),gt===0&&G.generateMipmaps&&F.generateMipmap(Ae),st.unbindTexture()},this.initRenderTarget=function(R){pt.get(R).__webglFramebuffer===void 0&&Et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Et.setTextureCube(R,0):R.isData3DTexture?Et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Et.setTexture2DArray(R,0):Et.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){N=0,U=0,z=null,st.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}const cu={type:"change"},uc={type:"start"},fd={type:"end"},_o=new ec,hu=new wi,Px=Math.cos(70*Ql.DEG2RAD),Ve=new k,ln=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ga=1e-6;class Cx extends Wm{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:ws.ROTATE,TWO:ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new qi,this._lastTargetPosition=new k,this._quat=new qi().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fh,this._sphericalDelta=new Fh,this._scale=1,this._panOffset=new k,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new k,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lx.bind(this),this._onPointerDown=Rx.bind(this),this._onPointerUp=Ix.bind(this),this._onContextMenu=zx.bind(this),this._onMouseWheel=Ux.bind(this),this._onKeyDown=Ox.bind(this),this._onTouchStart=Fx.bind(this),this._onTouchMove=Bx.bind(this),this._onMouseDown=Dx.bind(this),this._onMouseMove=Nx.bind(this),this._interceptControlDown=kx.bind(this),this._interceptControlUp=Hx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cu),this.update(),this.state=Le.NONE}update(t=null){const e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=ln:i>Math.PI&&(i-=ln),r<-Math.PI?r+=ln:r>Math.PI&&(r-=ln),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=l!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){const h=Ve.length();l=this._clampDistance(h*this._scale);const u=h-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),a=!!u}else if(this.object.isOrthographicCamera){const h=new k(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=u!==this.object.zoom;const d=new k(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(h),this.object.updateMatrixWorld(),l=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(_o.origin.copy(this.object.position),_o.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_o.direction))<Px?this.object.lookAt(this.target):(hu.setFromNormalAndCoplanarPoint(this.object.up,this.target),_o.intersectPlane(hu,this.target))))}else if(this.object.isOrthographicCamera){const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ga||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ga||this._lastTargetPosition.distanceToSquared(this.target)>Ga?(this.dispatchEvent(cu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ve.copy(r).sub(this.target);let a=Ve.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=t-i.left,a=e-i.top,l=i.width,h=i.height;this._mouse.x=r/l*2-1,this._mouse.y=-(a/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const l=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(l,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Rx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Lx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ix(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fd),this.state=Le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Dx(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Le.DOLLY;break;case As.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Le.ROTATE}break;case As.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(uc)}function Nx(s){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ux(s){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(s.preventDefault(),this.dispatchEvent(uc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(fd))}function Ox(s){this.enabled!==!1&&this._handleKeyDown(s)}function Fx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Le.TOUCH_ROTATE;break;case ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Le.TOUCH_DOLLY_PAN;break;case ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(uc)}function Bx(s){switch(this._trackPointer(s),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Le.NONE}}function zx(s){this.enabled!==!1&&s.preventDefault()}function kx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Vx{renderer;constructor(t){this.renderer=new Ax({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)),this.renderer.setSize(innerWidth,innerHeight,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=bu,this.renderer.outputColorSpace=cn,this.renderer.toneMapping=Pu,this.renderer.toneMappingExposure=1}resize(){this.renderer.setSize(innerWidth,innerHeight,!1)}render(t,e){this.renderer.render(t,e)}}const uu=["#c9b9a2","#b9b2a5","#d0c8b8","#b6b9b4","#c7b5a5","#aeb6b4","#d4c9b4"];function Gx(s){let t=0;for(let e=0;e<s.length;e++)t=t*31+s.charCodeAt(e)>>>0;return t}function Wx(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");t.fillStyle="#b9b2a5",t.fillRect(0,0,512,512);for(let i=8;i<512;i+=54)for(let r=8;r<512;r+=48)t.fillStyle="#293d4d",t.fillRect(r,i,31,37),t.fillStyle="#a9c5cf",t.fillRect(r+3,i+3,25,30),t.fillStyle="rgba(255,255,255,.32)",t.fillRect(r+5,i+5,5,25),t.fillStyle="#786f62",t.fillRect(r-2,i+37,35,3);const e=new tm(s);return e.colorSpace=cn,e.wrapS=e.wrapT=bo,e.repeat.set(1,1.5),e}const pd=Wx(),Xx=new Te({map:pd,roughness:.86}),Zx={},Io=new rd({color:"#278aa5",roughness:.2,metalness:.04,transparent:!0,opacity:.72,depthWrite:!1,clearcoat:.9,clearcoatRoughness:.12,side:Gn});let du=0;Io.onBeforeCompile=s=>{s.uniforms.uWaterTime={value:0},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uWaterTime;
#ifndef USE_UV
attribute vec2 uv;
#endif
varying vec2 vWaterUv;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWaterUv=uv;
float phase=vWaterUv.y*.45-uWaterTime*1.7+sin(vWaterUv.x*6.283+uWaterTime*.35)*.45;
  float wave=sin(phase)*.28+sin(vWaterUv.y*.92-uWaterTime*2.2+vWaterUv.x*3.0)*.08;
transformed.y+=wave;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWaterTime;
varying vec2 vWaterUv;`),s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float caustic=sin(vWaterUv.x*22.0+vWaterUv.y*.04-uWaterTime)*sin(vWaterUv.y*.06+uWaterTime*.7);
diffuseColor.rgb*=1.0+caustic*.055;`),Io.userData.waterShader=s};function qx(s){du=s;const t=Io.userData.waterShader;t&&(t.uniforms.uWaterTime.value=du)}const De={building:Xx,roof:new Te({color:"#77736b",roughness:.92}),road:new Te({color:"#343a3e",roughness:.96}),roadEdgeLine:new Te({color:"#d7d2c7",roughness:.9}),roadMark:new Te({color:"#e6dfc9",roughness:.85}),crosswalk:new Te({color:"#f0eadc",roughness:.9}),bridge:new Te({color:"#565c60",roughness:.9}),sidewalk:new Te({color:"#aaa69c",roughness:1}),water:Io,waterBed:new Te({color:"#5b6a54",roughness:.92}),riverBank:new Te({color:"#85775c",roughness:.96}),grass:new Te({color:"#637c4d",roughness:1}),wood:new Te({color:"#315a39",roughness:1}),treeTrunk:new Te({color:"#594332",roughness:1}),treeLeaf:new Te({color:"#3e7044",roughness:1}),window:new rd({color:"#9ab9c5",roughness:.22,metalness:.15,clearcoat:.9}),batchedFacade:new Te({map:pd,roughness:.86,vertexColors:!0}),roadFor:s=>{const t=s==="concrete"?"concrete":s==="paving_stones"?"paving_stones":"asphalt";return Zx[t]??=new Te({color:t==="concrete"?"#777875":t==="paving_stones"?"#6f706d":"#343a3e",roughness:.94})},facadeColorFor:(s,t)=>{const e=new ue(uu[Gx(t)%uu.length]);return s==="industrial"&&e.set("#92938d"),(s==="retail"||s==="commercial")&&e.set("#c6b8a0"),e}},Ss=[{name:"Весна",ground:"#75845f",grass:"#718151",wood:"#45684a",leaves:"#64904c"},{name:"Літо",ground:"#71805d",grass:"#637c4d",wood:"#315a39",leaves:"#3e7044"},{name:"Осінь",ground:"#88744f",grass:"#8d7948",wood:"#65503a",leaves:"#a66b35"},{name:"Зима",ground:"#a8b3b4",grass:"#9aa5a0",wood:"#68756f",leaves:"#aab9ae"}];class Yx{constructor(t,e){this.groundMaterial=e,t.add(this.group,this.hemi,this.sun),this.sun.position.set(-450,700,-300),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.left=-500,this.sun.shadow.camera.right=500,this.sun.shadow.camera.top=500,this.sun.shadow.camera.bottom=-500,this.skyMaterial=new pi({side:sn,depthWrite:!1,uniforms:{uNight:{value:0}},vertexShader:"varying vec3 vWorld; void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform float uNight; varying vec3 vWorld; void main(){float h=normalize(vWorld).y;vec3 dayHorizon=vec3(0.78,0.84,0.91);vec3 dayZenith=vec3(0.12,0.34,0.62);vec3 nightHorizon=vec3(0.035,0.055,0.12);vec3 nightZenith=vec3(0.005,0.012,0.045);float f=smoothstep(-0.08,0.78,h);vec3 day=mix(dayHorizon,dayZenith,f);vec3 night=mix(nightHorizon,nightZenith,f);gl_FragColor=vec4(mix(day,night,uNight),1.0);}"});const i=new we(new ui(12e3,32,20),this.skyMaterial);i.name="procedural-atmosphere",this.group.add(i),this.sunDisc=new we(new ui(19,24,16),new Ro({color:16773316})),this.moonDisc=new we(new ui(13,20,14),new Ro({color:14280447})),this.group.add(this.sunDisc,this.moonDisc),t.background=new ue("#9abbd8"),t.fog=new Lo("#a9c5d8",22e-5),this.createClouds(),this.createPrecipitation(),this.applySeason(),this.setNight(!1,t)}groundMaterial;group=new qn;sun=new Hm(16770749,3.2);hemi=new Fm(12179711,6575943,1.35);skyMaterial;sunDisc;moonDisc;seasonIndex=1;night=!1;weatherIndex=0;precipitation=null;weatherNames=["Ясно","Дощ","Сніг"];weatherPositions=null;clouds=[];get timeName(){return this.night?"Ніч":"День"}get seasonName(){return Ss[this.seasonIndex].name}get weatherName(){return this.weatherNames[this.weatherIndex]}setSeason(t){this.seasonIndex=(t%Ss.length+Ss.length)%Ss.length,this.applySeason()}setWeather(t){this.weatherIndex=(t%this.weatherNames.length+this.weatherNames.length)%this.weatherNames.length,this.applyWeather()}setNightMode(t,e){this.setNight(t,e)}nextWeather(){this.weatherIndex=(this.weatherIndex+1)%this.weatherNames.length,this.applyWeather()}update(t,e){for(let r=0;r<this.clouds.length;r++){const a=this.clouds[r];a.position.x+=t*(2.4+r*.12),a.position.x>e.x+1800&&(a.position.x=e.x-1800)}if(!this.precipitation||this.weatherIndex===0)return;this.precipitation.position.set(e.x,0,e.z);const i=this.weatherPositions;for(let r=1;r<i.length;r+=3)i[r]-=t*(this.weatherIndex===1?18:5),i[r-1]+=t*(this.weatherIndex===1?1.5:.25),i[r]<0&&(i[r-1]=(Math.random()-.5)*700,i[r]=Math.random()*220+120,i[r+1]=(Math.random()-.5)*700);this.precipitation.geometry.attributes.position.needsUpdate=!0}createClouds(){const t=new Te({color:"#e4edf2",transparent:!0,opacity:.72,roughness:1,depthWrite:!1});for(let e=0;e<18;e++){const i=new we(new ui(36+Math.random()*28,12,8),t);i.scale.set(2.2,.45,1),i.position.set((Math.random()-.5)*2600,380+Math.random()*180,(Math.random()-.5)*2600),i.castShadow=!1,this.clouds.push(i),this.group.add(i)}}createPrecipitation(){this.weatherPositions=new Float32Array(1600*3);for(let r=0;r<1600;r++)this.weatherPositions[r*3]=(Math.random()-.5)*700,this.weatherPositions[r*3+1]=Math.random()*260,this.weatherPositions[r*3+2]=(Math.random()-.5)*700;const e=new ze;e.setAttribute("position",new rn(this.weatherPositions,3));const i=new Yu({color:"#dbeeff",size:.18,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});this.precipitation=new Qp(e,i),this.precipitation.visible=!1,this.group.add(this.precipitation)}applyWeather(){if(!this.precipitation)return;this.precipitation.visible=this.weatherIndex!==0;const t=this.precipitation.material;t.color.set(this.weatherIndex===1?"#c9e6ff":"#f2f5f7"),t.size=this.weatherIndex===1?.28:.55,t.opacity=this.weatherIndex===1?.62:.82}toggleTime(t){this.setNight(!this.night,t)}nextSeason(){this.seasonIndex=(this.seasonIndex+1)%Ss.length,this.applySeason()}applySeason(){const t=Ss[this.seasonIndex];this.groundMaterial.color.set(t.ground),De.grass.color.set(t.grass),De.wood.color.set(t.wood),De.treeLeaf.color.set(t.leaves)}setNight(t,e){this.night=t,this.skyMaterial.uniforms.uNight.value=t?1:0,this.sun.intensity=t?.08:3.2,this.sun.position.set(t?450:-450,t?-700:700,t?300:-300),this.hemi.intensity=t?.28:1.35,this.hemi.color.set(t?"#263b68":"#b9d8ff"),this.hemi.groundColor.set(t?"#121827":"#645747"),this.sunDisc.visible=!t,this.moonDisc.visible=t;const i=this.sun.position.clone().normalize().multiplyScalar(2600);this.sunDisc.position.copy(i),this.moonDisc.position.copy(i).negate(),De.window.emissive.set(t?"#ffbf68":"#000000"),De.window.emissiveIntensity=t?.75:0,e.background=new ue(t?"#10182b":"#9abbd8"),e.fog instanceof Lo&&e.fog.color.set(t?"#1a2540":"#a9c5d8")}}function Kx(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),a={},l={},h=s[0].morphTargetsRelative,u=new ze;let d=0;for(let p=0;p<s.length;++p){const m=s[p];let _=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in m.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(m.attributes[g]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(h!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in m.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;l[g]===void 0&&(l[g]=[]),l[g].push(m.morphAttributes[g])}if(t){let g;if(e)g=m.index.count;else if(m.attributes.position!==void 0)g=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(d,g,p),d+=g}}if(e){let p=0;const m=[];for(let _=0;_<s.length;++_){const g=s[_].index;for(let M=0;M<g.count;++M)m.push(g.getX(M)+p);p+=s[_].attributes.position.count}u.setIndex(m)}for(const p in a){const m=fu(a[p]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,m)}for(const p in l){const m=l[p][0].length;if(m===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let _=0;_<m;++_){const g=[];for(let S=0;S<l[p].length;++S)g.push(l[p][S][_]);const M=fu(g);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(M)}}return u}function fu(s){let t,e,i,r=-1,a=0;for(let d=0;d<s.length;++d){const p=s[d];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*e}const l=new t(a),h=new rn(l,e,i);let u=0;for(let d=0;d<s.length;++d){const p=s[d];if(p.isInterleavedBufferAttribute){const m=u/e;for(let _=0,g=p.count;_<g;_++)for(let M=0;M<e;M++){const S=p.getComponent(_,M);h.setComponent(_+m,M,S)}}else l.set(p.array,u);u+=p.count*e}return r!==void 0&&(h.gpuType=r),h}function go(s){const t=new oc;return s.forEach((e,i)=>i?t.lineTo(e.x,-e.y):t.moveTo(e.x,-e.y)),t.closePath(),t}function ki(s,t,e=.035){const i=[],r=[];for(let l=0;l<s.length;l++){const h=s[Math.max(0,l-1)],u=s[Math.min(s.length-1,l+1)],d=u.x-h.x,p=u.y-h.y,m=Math.hypot(d,p)||1,_=-p/m*t/2,g=d/m*t/2,M=s[l];if(i.push(M.x+_,e,M.y+g,M.x-_,e,M.y-g),l>0){const S=l*2;r.push(S-2,S,S-1,S-1,S,S+1)}}const a=new ze;return a.setAttribute("position",new be(i,3)),a.setIndex(r),a.computeVertexNormals(),a}function md(s,t,e=.08){const a=[],l=[0];for(let m=1;m<s.length;m++){const _=s[m-1],g=s[m],M=Math.hypot(g.x-_.x,g.y-_.y),S=Math.max(1,Math.ceil(M/8));for(let v=1;v<=S;v++){const x=v/S;a.push({x:_.x+(g.x-_.x)*x,y:_.y+(g.y-_.y)*x});const P=a[a.length-2]??s[0];l.push(l[l.length-1]+Math.hypot(a.at(-1).x-P.x,a.at(-1).y-P.y))}}a.unshift(s[0]);const h=[],u=[],d=[];for(let m=0;m<a.length;m++){const _=a[m],g=a[Math.max(0,m-1)],M=a[Math.min(a.length-1,m+1)],S=M.x-g.x,v=M.y-g.y,x=Math.hypot(S,v)||1,P=-v/x,A=S/x;for(let E=0;E<=8;E++){const D=E/8*2-1;if(h.push(_.x+P*t*.5*D,e,_.y+A*t*.5*D),u.push(E/8,l[m]/8),m>0&&E>0){const N=(m-1)*9+E-1,U=m*9+E-1,z=N+1,C=U+1;d.push(N,z,U,z,C,U)}}}const p=new ze;return p.setAttribute("position",new be(h,3)),p.setAttribute("uv",new be(u,2)),p.setIndex(d),p.computeVertexNormals(),p}function jx(s,t,e){const i=md(s,t,-.15),r=i.getAttribute("position"),a=8;for(let l=0;l<r.count;l++){const h=l%(a+1),u=Math.abs(h/a*2-1);r.setY(l,u<.68?-e:-e+(u-.68)/.32*(e-.22))}return r.needsUpdate=!0,i.computeVertexNormals(),i}function Jx(s,t=8e3,e=400){const i=new Float32Array((e+1)*(e+1)*3),r=[],a=t/2,l=t/e;for(let m=0;m<=e;m++)for(let _=0;_<=e;_++){const g=(m*(e+1)+_)*3;i[g]=-a+_*l,i[g+1]=-.2,i[g+2]=-a+m*l}const h=s.filter(m=>m.linear&&m.points.length>1).flatMap(m=>{const _=Math.max(8,(m.width||85)*.44+14);return m.points.slice(1).map((g,M)=>{const S=m.points[M],v=g.x-S.x,x=g.y-S.y;return{a:S,b:g,dx:v,dz:x,lengthSq:v*v+x*x,radius:_,minX:Math.min(S.x,g.x)-_,maxX:Math.max(S.x,g.x)+_,minZ:Math.min(S.y,g.y)-_,maxZ:Math.max(S.y,g.y)+_}})}),u=s.filter(m=>!m.linear&&m.points.length>=3).map(m=>{const _=m.points.map(M=>M.x),g=m.points.map(M=>M.y);return{points:m.points,minX:Math.min(..._),maxX:Math.max(..._),minZ:Math.min(...g),maxZ:Math.max(...g)}}),d=(m,_)=>{for(const g of h){if(m<g.minX||m>g.maxX||_<g.minZ||_>g.maxZ)continue;const M=g.lengthSq?Ql.clamp(((m-g.a.x)*g.dx+(_-g.a.y)*g.dz)/g.lengthSq,0,1):0,S=m-(g.a.x+g.dx*M),v=_-(g.a.y+g.dz*M);if(S*S+v*v<g.radius*g.radius)return!0}for(const g of u){if(m<g.minX||m>g.maxX||_<g.minZ||_>g.maxZ)continue;let M=!1;for(let S=0,v=g.points.length-1;S<g.points.length;v=S++){const x=g.points[S],P=g.points[v];x.y>_!=P.y>_&&m<(P.x-x.x)*(_-x.y)/(P.y-x.y)+x.x&&(M=!M)}if(M)return!0}return!1};for(let m=0;m<e;m++)for(let _=0;_<e;_++){const g=-a+(_+.5)*l,M=-a+(m+.5)*l;if(d(g,M))continue;const S=m*(e+1)+_,v=S+1,x=S+e+1,P=x+1;r.push(S,x,v,x,P,v)}const p=new ze;return p.setAttribute("position",new rn(i,3)),p.setIndex(r),p.computeVertexNormals(),p}function $x(s,t=8){const e=s.index?s.toNonIndexed():s,i=e.getAttribute("position"),r=[],a=[],l=[];for(let u=0;u<i.count;u+=3){const d=new k().fromBufferAttribute(i,u),p=new k().fromBufferAttribute(i,u+1),m=new k().fromBufferAttribute(i,u+2),_=[];for(let g=0;g<=t;g++){const M=[];for(let S=0;S<=t-g;S++){const v=d.clone().multiplyScalar(1-(g+S)/t).addScaledVector(p,g/t).addScaledVector(m,S/t);M.push(r.length/3),r.push(v.x,v.y,v.z),a.push(v.x/2,v.z/2)}_.push(M)}for(let g=0;g<t;g++)for(let M=0;M<t-g;M++){const S=_[g][M],v=_[g+1][M],x=_[g][M+1];l.push(S,v,x),M<t-g-1&&l.push(v,_[g+1][M+1],x)}}const h=new ze;return h.setAttribute("position",new be(r,3)),h.setAttribute("uv",new be(a,2)),h.setIndex(l),h.computeVertexNormals(),e.dispose(),h}function ar(s,t){return s.map((e,i)=>{const r=s[Math.max(0,i-1)],a=s[Math.min(s.length-1,i+1)],l=a.x-r.x,h=a.y-r.y,u=Math.hypot(l,h)||1;return{x:e.x-h/u*t,y:e.y+l/u*t}})}function Qx(s,t=3,e=3){const i=[],r=[];for(let l=1;l<s.length;l++){const h=s[l-1],u=s[l],d=u.x-h.x,p=u.y-h.y,m=Math.hypot(d,p);if(m<.1)continue;const _=d/m,g=p/m,M=-g*.065,S=_*.065;for(let v=0;v<m;v+=t+e){const x=Math.min(m,v+t),P=h.x+_*v,A=h.y+g*v,E=h.x+_*x,D=h.y+g*x,N=i.length/3;i.push(P+M,.075,A+S,P-M,.075,A-S,E+M,.075,D+S,E-M,.075,D-S),r.push(N,N+2,N+1,N+1,N+2,N+3)}}const a=new ze;return a.setAttribute("position",new be(i,3)),a.setIndex(r),a.computeVertexNormals(),a}function Wa(s){let t=1/0,e=-1/0,i=1/0,r=-1/0;for(const a of s)t=Math.min(t,a.x),e=Math.max(e,a.x),i=Math.min(i,a.y),r=Math.max(r,a.y);return`${Math.floor((t+e)/1e3)},${Math.floor((i+r)/1e3)}`}function _d(s,t){const e=t.geometries.splice(0,t.limit);if(!e.length)return;const i=e.map(l=>l.index?l.toNonIndexed():l.clone());e.forEach(l=>l.dispose());const r=Kx(i,!1);if(i.forEach(l=>l.dispose()),!r)throw new Error(`Не вдалося об'єднати геометрію шару ${t.name}.`);const a=new we(r,t.material);a.name=`${t.name}:${t.chunks++}`,a.castShadow=t.castShadow,a.receiveShadow=t.receiveShadow,s.add(a)}function ai(s,t,e,i,r,a,l=!1,h=!1){const u=`${a}:${e}`;let d=t.get(u);d||(d={geometries:[],material:r,name:a,castShadow:l,receiveShadow:h,limit:a==="buildings"?100:250,chunks:0},t.set(u,d)),d.geometries.push(i),d.geometries.length>=d.limit&&_d(s,d)}function pu(s,t){for(const e of t.values())for(;e.geometries.length;)_d(s,e);t.clear()}function ty(s){const t=[],e=[];for(const r of s.crossings){const a=r.direction.x,l=r.direction.y,h=-l,u=a,d=Math.min(r.width,12);for(let p=-2;p<=2;p++){const m=r.point.x+a*p,_=r.point.y+l*p,g=d*.42,M=.18,S=t.length/3;t.push(m+h*g-a*M,.078,_+u*g-l*M),t.push(m-h*g-a*M,.078,_-u*g-l*M),t.push(m+h*g+a*M,.078,_+u*g+l*M),t.push(m-h*g+a*M,.078,_-u*g+l*M),e.push(S,S+2,S+1,S+1,S+2,S+3)}}if(!t.length)return null;const i=new ze;return i.setAttribute("position",new be(t,3)),i.setIndex(e),i.computeVertexNormals(),i}class ey{group=new qn;trafficLampMaterials=[];updateTrafficLights(t){const e=t%24/24*3;for(let i=0;i<this.trafficLampMaterials.length;i++){const r=i%3,a=this.trafficLampMaterials[i],l=Math.floor(e)%2===0&&r===2||Math.floor(e)%2===1&&r===0;a.emissive.set(l?r===0?"#ff2e20":"#28dd67":"#000000"),a.emissiveIntensity=l?1.8:0}}build(t){this.clear();const e=new Map;for(const u of t.land){if(u.points.length<3)continue;const d=new mr(go(u.points));d.rotateX(-Math.PI/2),d.translate(0,-.105,0),ai(this.group,e,Wa(u.points),d,u.kind==="wood"?De.wood:De.grass,`land:${u.kind}`,!1,!0)}for(const u of t.roads){if(u.points.length<2)continue;const d=Wa(u.points);if(ai(this.group,e,d,ki(u.points,u.width),De.roadFor(u.surface),`road:${u.surface}`,!1,!0),!["footway","path","steps","pedestrian","cycleway","bridleway"].includes(u.highway)){const p=u.width/2+.55;ai(this.group,e,d,ki(ar(u.points,p),1.1,.018),De.sidewalk,"sidewalk",!1,!0),ai(this.group,e,d,ki(ar(u.points,-p),1.1,.018),De.sidewalk,"sidewalk",!1,!0)}if(!["footway","path","steps","pedestrian"].includes(u.highway)&&u.width>=6){const p=Math.max(0,u.width/2-.2);ai(this.group,e,d,ki(ar(u.points,p),.12,.068),De.roadEdgeLine,"road-edge",!1,!1),ai(this.group,e,d,ki(ar(u.points,-p),.12,.068),De.roadEdgeLine,"road-edge",!1,!1),(u.lanes>=2||["primary","secondary","trunk","motorway"].includes(u.highway))&&ai(this.group,e,d,Qx(u.points),De.roadMark,"road-mark",!1,!1)}u.bridge&&ai(this.group,e,d,ki(u.points,u.width+1.1,.09),De.bridge,"bridge",!1,!0)}pu(this.group,e);const i=ty(t);i&&this.group.add(new we(i,De.crosswalk));const r=new Un(1.05,1.18,.075),a=new Map,l=new Ue;for(const u of t.buildings){if(u.points.length<3)continue;const d=new ac(go(u.points),{depth:u.height,bevelEnabled:!1,curveSegments:1});d.rotateX(-Math.PI/2),d.translate(0,.02,0);const p=De.facadeColorFor(u.tags.building||"yes",u.id),m=new Uint8Array(d.getAttribute("position").count*3);for(let _=0;_<m.length;_+=3)m[_]=Math.round(p.r*255),m[_+1]=Math.round(p.g*255),m[_+2]=Math.round(p.b*255);if(d.setAttribute("color",new rn(m,3,!0)),ai(this.group,e,Wa(u.points),d,De.batchedFacade,"buildings",!0,!0),!(u.height<5))for(let _=0;_<u.points.length;_++){const g=u.points[_],M=u.points[(_+1)%u.points.length],S=M.x-g.x,v=M.y-g.y,x=Math.hypot(S,v);if(x<4)continue;const P=Math.max(1,Math.floor(x/3.5)),A=Math.min(24,Math.max(1,Math.floor(u.height/3.1)));for(let E=0;E<A;E++)for(let D=0;D<P;D++){const N=(D+.5)/P;l.position.set(g.x+S*N,1+E*3.1,g.y+v*N),l.rotation.set(0,-Math.atan2(v,S),0),l.scale.set(Math.min(1.05,x/P*.42),1,1),l.updateMatrix();const U=`${Math.floor(l.position.x/1e3)},${Math.floor(l.position.z/1e3)}`,z=a.get(U)??[];z.push(l.matrix.clone()),a.set(U,z)}}}pu(this.group,e);for(const[u,d]of a){const p=new Eo(r,De.window,d.length);d.forEach((m,_)=>p.setMatrixAt(_,m)),p.instanceMatrix.needsUpdate=!0,p.name=`facade-window-bays:${u}`,p.receiveShadow=!0,this.group.add(p)}for(const u of t.water)if(!(u.points.length<2)){if(u.linear){const d=Math.max(8,u.width||85),p=jx(u.points,d*.9,Math.max(1,u.depth||4)),m=new we(p,De.waterBed);m.name=`river-bed:${u.id}`,m.receiveShadow=!0;const _=new we(md(u.points,d*.88,.08),De.water);_.name=`river-surface:${u.id}`,_.renderOrder=2,this.group.add(m,_);for(const g of[-1,1]){const M=ar(u.points,g*(d*.44+14)),S=new we(ki(M,28,-.11),De.riverBank);S.name=`river-bank:${u.id}:${g}`,S.receiveShadow=!0,this.group.add(S)}}else if(u.points.length>=3){const d=new mr(go(u.points));d.rotateX(-Math.PI/2),d.translate(0,-Math.max(1,u.depth||4),0);const p=new we(d,De.waterBed);p.name=`water-bed:${u.id}`;const m=new mr(go(u.points));m.rotateX(-Math.PI/2),m.translate(0,.08,0);const _=new we($x(m),De.water);_.name=`water-surface:${u.id}`,_.renderOrder=2,this.group.add(p,_)}}const h=[...t.trees];if(h.length<280){let u=17;for(const d of t.roads)if(d.points.length){for(let p=1;p<d.points.length;p++){const m=d.points[p-1],_=d.points[p],g=_.x-m.x,M=_.y-m.y,S=Math.hypot(g,M);if(S<12)continue;u=u*1664525+1013904223>>>0;const v=(u>>>8)%100/100,x=g/S,P=M/S,A=-P,E=x,D=u&1?1:-1,N=d.width/2+6+(u>>>12)%18;if(h.push({x:m.x+g*v+A*N*D,y:m.y+M*v+E*N*D}),h.length>=280)break}if(h.length>=280)break}}if(h.length){const u=new Os(.13,.2,2.7,7),d=new lc(1.65,2),p=new Eo(u,De.treeTrunk,h.length),m=new Eo(d,De.treeLeaf,h.length),_=new Ue;h.forEach((g,M)=>{const S=.78+M%7*.075;_.position.set(g.x,1.25*S,g.y),_.scale.set(S,S,S),_.rotation.set(0,M*2.399%Math.PI,0),_.updateMatrix(),p.setMatrixAt(M,_.matrix),_.position.set(g.x,3.15*S,g.y),_.scale.set(S,S*1.12,S),_.updateMatrix(),m.setMatrixAt(M,_.matrix)}),p.name="osm-tree-trunks",m.name="osm-tree-canopies",p.castShadow=!0,m.castShadow=!0,p.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,this.group.add(p,m)}if(t.trafficLights.length){const u=new Os(.08,.12,3.4,8),d=new Un(.55,.95,.35);for(const p of t.trafficLights){const m=new qn;m.position.set(p.point.x,0,p.point.y);const _=new we(u,De.wood);_.position.y=1.7,_.castShadow=!0,m.add(_);const g=new we(d,new Te({color:"#1d2528",roughness:.7}));g.position.y=3.55,g.castShadow=!0,m.add(g);for(let M=0;M<3;M++){const S=new Te({color:M===0?"#ff2e20":M===1?"#ffc400":"#28dd67",emissive:M===2?"#28dd67":"#000000",emissiveIntensity:M===2?1.2:0}),v=new we(new ui(.12,10,8),S);this.trafficLampMaterials.push(S),v.position.set(0,3.82-M*.28,.19),m.add(v)}this.group.add(m)}}return this.group}clear(){this.trafficLampMaterials.length=0;const t=new Set;this.group.traverse(e=>{e instanceof we&&t.add(e.geometry)}),t.forEach(e=>e.dispose()),this.group.clear()}}const vo=120,Xa=220;function ny(s){if(s.points.length<2)return null;const t=[0];for(let i=1;i<s.points.length;i++)t.push(t[i-1]+Math.hypot(s.points[i].x-s.points[i-1].x,s.points[i].y-s.points[i-1].y));const e=t[t.length-1];return e>24?{points:s.points,cumulative:t,length:e,width:s.width,highway:s.highway}:null}function mu(s,t){let e=t.distance;t.direction<0&&(e=s.length-e);let i=0,r=s.cumulative.length-1;for(;i<r;){const M=i+r>>1;s.cumulative[M]<e?i=M+1:r=M}const a=Math.max(1,i),l=s.points[a-1],h=s.points[a],u=s.cumulative[a-1],d=s.cumulative[a]-u,p=d?(e-u)/d:0,m=Math.atan2(h.y-l.y,h.x-l.x)+(t.direction<0?Math.PI:0),_=-Math.sin(m),g=Math.cos(m);return{x:l.x+(h.x-l.x)*p+_*t.side,z:l.y+(h.y-l.y)*p+g*t.side,angle:m}}function iy(s){const t=s.reduce((i,r)=>i+r.length,0);let e=Math.random()*t;for(const i of s)if(e-=i.length,e<=0)return i;return s[s.length-1]}function _u(s,t,e){return s.length?Array.from({length:t},()=>{const i=iy(s),r=Math.random()<.5?1:-1;return{route:i,distance:Math.random()*i.length,direction:r,speed:e?8+Math.random()*7:1+Math.random()*.7,side:e?Math.min(1.2,i.width*.17):(Math.random()<.5?-1:1)*(i.width/2+.9)}}):[]}class sy{carBodies;carCabins;carWheels;pedestrianBodies;pedestrianHeads;vehicles=[];pedestrians=[];dummy=new Ue;get vehicleCount(){return this.vehicles.length}get pedestrianCount(){return this.pedestrians.length}constructor(t){const e=new Te({color:"#3c8d70",roughness:.65}),i=new Te({color:"#294453",roughness:.4,metalness:.1}),r=new Te({color:"#202326",roughness:.95}),a=new Te({color:"#bd654a",roughness:.85}),l=new Te({color:"#e4b996",roughness:.9});this.carBodies=this.makeMesh(t,new Un(3.2,.8,1.5),e,vo),this.carCabins=this.makeMesh(t,new Un(1.7,.65,1.3),i,vo),this.carWheels=this.makeMesh(t,new Os(.3,.3,.22,8),r,vo*4),this.pedestrianBodies=this.makeMesh(t,new Oo(.2,.52,3,6),a,Xa),this.pedestrianHeads=this.makeMesh(t,new ui(.14,8,6),l,Xa)}makeMesh(t,e,i,r){const a=new Eo(e,i,r);return a.count=0,a.frustumCulled=!1,t.add(a),a}setCity(t){const e=t.roads.map(ny).filter(h=>h!==null),i=e.filter(h=>!["footway","path","steps","pedestrian","cycleway"].includes(h.highway)),r=e.filter(h=>!["motorway","trunk","raceway"].includes(h.highway)),a=i.reduce((h,u)=>h+u.length,0),l=r.reduce((h,u)=>h+u.length,0);this.vehicles=_u(i,Math.min(vo,Math.max(1,Math.ceil(a/200))),!0),this.pedestrians=_u(r,Math.min(Xa,Math.max(1,Math.ceil(l/60))),!1),this.carBodies.count=this.carCabins.count=this.vehicles.length,this.carWheels.count=this.vehicles.length*4,this.pedestrianBodies.count=this.pedestrianHeads.count=this.pedestrians.length,this.update(0)}update(t){for(let e=0;e<this.vehicles.length;e++){const i=this.vehicles[e];i.distance+=i.speed*t*i.direction,i.distance>=i.route.length?(i.distance=i.route.length-(i.distance-i.route.length),i.direction=-1):i.distance<0&&(i.distance=-i.distance,i.direction=1);const r=mu(i.route,i),a=-r.angle;this.dummy.position.set(r.x,.72,r.z),this.dummy.rotation.set(0,a,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.carBodies.setMatrixAt(e,this.dummy.matrix),this.dummy.position.y=1.35,this.dummy.updateMatrix(),this.carCabins.setMatrixAt(e,this.dummy.matrix);let l=0;for(const h of[-.95,.95])for(const u of[-.78,.78])this.dummy.position.set(r.x+Math.cos(r.angle)*h-Math.sin(r.angle)*u,.3,r.z+Math.sin(r.angle)*h+Math.cos(r.angle)*u),this.dummy.rotation.set(0,a,Math.PI/2),this.dummy.updateMatrix(),this.carWheels.setMatrixAt(e*4+l++,this.dummy.matrix)}for(let e=0;e<this.pedestrians.length;e++){const i=this.pedestrians[e];i.distance+=i.speed*t*i.direction,i.distance>=i.route.length?(i.distance=i.route.length-(i.distance-i.route.length),i.direction=-1):i.distance<0&&(i.distance=-i.distance,i.direction=1);const r=mu(i.route,i),a=-r.angle;this.dummy.position.set(r.x,.64,r.z),this.dummy.rotation.set(0,a,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.pedestrianBodies.setMatrixAt(e,this.dummy.matrix),this.dummy.position.y=1.3,this.dummy.updateMatrix(),this.pedestrianHeads.setMatrixAt(e,this.dummy.matrix)}this.carBodies.instanceMatrix.needsUpdate=this.carCabins.instanceMatrix.needsUpdate=this.carWheels.instanceMatrix.needsUpdate=!0,this.pedestrianBodies.instanceMatrix.needsUpdate=this.pedestrianHeads.instanceMatrix.needsUpdate=!0}}const gu={lat:46.975,lon:31.9946};function gd(s){const t=s;if(!t||!Array.isArray(t.elements))throw new Error("Файл не схожий на OSM JSON: немає масиву elements.");const e={lat:t.meta?.lat||gu.lat,lon:t.meta?.lon||gu.lon},i=111320*Math.cos(e.lat*Math.PI/180),r=110540,a=(S,v)=>({x:(v-e.lon)*i,y:-(S-e.lat)*r}),l=[],h=[],u=[],d=[],p=[],m=[],_=[];for(const S of t.elements){const v=S.tags||{};if(S.type==="node"){const D=S;(v.natural==="tree"||v.natural==="tree_row")&&d.push(a(D.lat,D.lon)),v.highway==="traffic_signals"&&m.push({point:a(D.lat,D.lon),name:"Світлофор"}),(v.amenity||v.tourism||v.historic||v.shop)&&_.push({point:a(D.lat,D.lon),name:v["name:uk"]||v.name||v.amenity||v.tourism||v.historic||v.shop||"Цікаве місце",kind:v.amenity||v.tourism||v.historic||v.shop||"poi"});continue}const x=S;if(!x.geometry||x.geometry.length<2)continue;const P=x.geometry.map(D=>a(D.lat,D.lon)),A=String(x.id??`${S.type}-${l.length+h.length+u.length+p.length}`),E=P.length>3&&Math.hypot(P[0].x-P.at(-1).x,P[0].y-P.at(-1).y)<2.5;if(v.building||v["building:part"]){const D=Math.max(1,Number(v["building:levels"]||2)),N=Math.max(3,Number(v.height)||D*3.1);l.push({id:A,points:E?P.slice(0,-1):P,height:N,levels:D,name:v["name:uk"]||v.name||"",tags:v})}else if(v.highway){const D=v.highway,N={motorway:14,trunk:12,primary:10,secondary:8,tertiary:7,residential:6.2,unclassified:5.5,service:4,living_street:4,footway:1.8,path:1.5,pedestrian:4,steps:1.5},U=Number(v.width)||N[D]||5.5;h.push({id:A,points:P,width:U,highway:D,name:v["name:uk"]||v.name||"",bridge:!!v.bridge&&v.bridge!=="no",lanes:Math.max(1,Number(v.lanes)||1),surface:v.surface||"unknown"})}else if(v.natural==="water"||v.waterway==="riverbank"||v.landuse==="reservoir"||v.waterway==="canal"||v.waterway==="river"){const D=v.name?.includes("Буг")?360:v.name?.includes("Інгул")?230:240,N=Number.parseFloat(v.width||"")||(v.waterway==="river"?D:v.waterway==="canal"?24:v.natural==="water"?140:120),U=v.waterway==="river"?5.5:v.waterway==="canal"?3.2:4;u.push({id:A,points:P,linear:!E,name:v.name||"",width:N,depth:U})}else if(E&&(v.landuse||v.leisure||v.natural==="wood")){const D=v.landuse||v.leisure||v.natural;p.push({id:A,points:P.slice(0,-1),kind:D})}}const g=new Map;for(const S of h)for(let v=0;v<S.points.length;v++){const x=S.points[v],P=S.points[Math.max(0,v-1)],A=S.points[Math.min(S.points.length-1,v+1)],E=A.x-P.x,D=A.y-P.y,N=Math.hypot(E,D);if(N<.1)continue;const U=`${x.x.toFixed(1)},${x.y.toFixed(1)}`;let z=g.get(U);z||(z={point:x,roads:new Map},g.set(U,z)),z.roads.set(S.id,{direction:{x:E/N,y:D/N},width:S.width})}const M=[];for(const S of g.values()){const v=[...S.roads.values()];let x=null;for(let P=0;P<v.length;P++)for(let A=P+1;A<v.length;A++){const E=v[P],D=v[A],N=Math.abs(E.direction.x*D.direction.y-E.direction.y*D.direction.x);if(N<.3)continue;const U=E.width>=D.width?E:D,z=U.width*N;(!x||z>x.score)&&(x={road:U,score:z})}x&&x.road.width>=6.5&&M.push({point:S.point,direction:x.road.direction,width:x.road.width})}return{origin:e,buildings:l,roads:h,water:u,trees:d,crossings:M,land:p,trafficLights:m,pointsOfInterest:_}}function vu(s,t,e){let i={x:t,y:e,angle:0},r=1/0;for(const a of s.roads)for(let l=1;l<a.points.length;l++){const h=a.points[l-1],u=a.points[l],d=u.x-h.x,p=u.y-h.y,m=d*d+p*p,_=m?Ql.clamp(((t-h.x)*d+(e-h.y)*p)/m,0,1):0,g=h.x+d*_,M=h.y+p*_,S=(g-t)**2+(M-e)**2;S<r&&(r=S,i={x:g,y:M,angle:Math.atan2(p,d)})}return i}function ry(s,t,e){let i=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const l=e[r],h=e[a];l.y>t!=h.y>t&&s<(h.x-l.x)*(t-l.y)/(h.y-l.y)+l.x&&(i=!i)}return i}class oy{group=new qn;car=new qn;person=new qn;keys=new Set;collisionGrid=new Map;activePositionValue=new k;city=null;carX=0;carZ=0;carAngle=0;carSpeed=0;personX=0;personZ=0;personAngle=0;inCar=!0;firstPerson=!1;headlights=[];constructor(t){this.group.name="player-and-vehicle",this.car.name="temporary-player-car",this.person.name="temporary-player-character",this.createCar(),this.createPerson(),this.group.add(this.car,this.person),t.add(this.group);for(const e of[-.75,.75]){const i=new zm("#ffe8bd",0,55,Math.PI/7,.55,1.4);i.position.set(2,.82,e),i.castShadow=!1;const r=new Ue;r.position.set(16,.2,e),this.car.add(i,r),i.target=r,this.headlights.push(i)}}createCar(){const t=new we(new Un(4.2,1,2),new Te({color:"#d8a52c",roughness:.65}));t.position.y=.9,t.castShadow=!0,t.receiveShadow=!0,this.car.add(t);const e=new we(new Un(2.2,.85,1.72),new Te({color:"#37566a",roughness:.35,metalness:.12}));e.position.set(-.25,1.72,0),e.castShadow=!0,this.car.add(e);const i=new Os(.42,.42,.3,12),r=new Te({color:"#202326",roughness:.95});for(const a of[-1.25,1.25])for(const l of[-1.08,1.08]){const h=new we(i,r);h.rotation.z=Math.PI/2,h.position.set(a,.43,l),h.castShadow=!0,this.car.add(h)}}createPerson(){const t=new we(new Oo(.32,.68,4,8),new Te({color:"#287db0",roughness:.8}));t.position.y=.86,t.castShadow=!0,this.person.add(t);const e=new we(new ui(.23,12,8),new Te({color:"#e4b996",roughness:.9}));e.position.y=1.57,e.castShadow=!0,this.person.add(e)}setCity(t){this.city=t,this.collisionGrid.clear();for(const i of t.buildings){if(i.points.length<3)continue;let r=1/0,a=-1/0,l=1/0,h=-1/0;for(const d of i.points)r=Math.min(r,d.x),a=Math.max(a,d.x),l=Math.min(l,d.y),h=Math.max(h,d.y);const u={points:i.points,minX:r,maxX:a,minY:l,maxY:h};for(let d=Math.floor(u.minX/100);d<=Math.floor(u.maxX/100);d++)for(let p=Math.floor(u.minY/100);p<=Math.floor(u.maxY/100);p++){const m=`${d},${p}`,_=this.collisionGrid.get(m)??[];_.push(u),this.collisionGrid.set(m,_)}}const e=vu(t,0,0);this.carX=e.x,this.carZ=e.y,this.carAngle=e.angle,this.carSpeed=0,this.personX=e.x-Math.sin(e.angle)*2.5,this.personZ=e.y+Math.cos(e.angle)*2.5,this.personAngle=e.angle,this.inCar=!0,this.syncVisuals()}setKey(t,e){e?this.keys.add(t):this.keys.delete(t)}clearKeys(){this.keys.clear()}get isInCar(){return this.inCar}get isFirstPerson(){return this.firstPerson}setFirstPerson(t){this.firstPerson=t,this.syncVisuals()}setHeadlights(t){for(const e of this.headlights)e.intensity=t?180:0}teleport(t,e){this.city&&(this.inCar?(this.carX=t,this.carZ=e):(this.personX=t,this.personZ=e),this.syncVisuals())}get activePosition(){return this.activePositionValue.set(this.inCar?this.carX:this.personX,0,this.inCar?this.carZ:this.personZ)}get activeHeading(){return this.inCar?this.carAngle:this.personAngle}toggleVehicle(){if(!this.city)return!1;if(this.inCar){if(Math.abs(this.carSpeed)>4)return!1;this.inCar=!1,this.personX=this.carX-Math.sin(this.carAngle)*2.5,this.personZ=this.carZ+Math.cos(this.carAngle)*2.5,this.personAngle=this.carAngle}else if(Math.hypot(this.personX-this.carX,this.personZ-this.carZ)<6)this.inCar=!0;else return!1;return this.syncVisuals(),!0}recoverToRoad(){if(!this.city)return;const t=vu(this.city,this.inCar?this.carX:this.personX,this.inCar?this.carZ:this.personZ);this.carX=t.x,this.carZ=t.y,this.carAngle=t.angle,this.carSpeed=0,this.personX=t.x-Math.sin(t.angle)*2.5,this.personZ=t.y+Math.cos(t.angle)*2.5,this.personAngle=t.angle,this.syncVisuals()}update(t){if(!this.city)return;const e=this.keys.has("KeyW")||this.keys.has("ArrowUp"),i=this.keys.has("KeyS")||this.keys.has("ArrowDown"),r=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),a=this.keys.has("KeyD")||this.keys.has("ArrowRight"),l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");if(this.inCar){const h=l?36:25,u=l?28:19;if(e?this.carSpeed=Math.min(h,this.carSpeed+u*t):i?this.carSpeed=Math.max(-10,this.carSpeed-22*t):this.carSpeed*=Math.pow(.15,t),Math.abs(this.carSpeed)>.3){const m=this.carSpeed>0?1:-1;r&&(this.carAngle-=2.5*m*t),a&&(this.carAngle+=2.5*m*t)}const d=this.carX+Math.cos(this.carAngle)*this.carSpeed*t,p=this.carZ+Math.sin(this.carAngle)*this.carSpeed*t;this.collides(d,p,this.carAngle,!0)?this.carSpeed=-this.carSpeed*.25:(this.carX=d,this.carZ=p),this.personX=this.carX-Math.sin(this.carAngle)*2.5,this.personZ=this.carZ+Math.cos(this.carAngle)*2.5,this.personAngle=this.carAngle}else{r&&(this.personAngle-=3.2*t),a&&(this.personAngle+=3.2*t);const h=(e?1:0)-(i?.6:0),u=l?12:6.5;if(h){const d=this.personX+Math.cos(this.personAngle)*h*u*t,p=this.personZ+Math.sin(this.personAngle)*h*u*t;this.collides(d,p,this.personAngle,!1)||(this.personX=d,this.personZ=p)}}this.syncVisuals()}collides(t,e,i,r){const a=r?[[0,0],[1.7,.72],[1.7,-.72],[-1.7,.72],[-1.7,-.72]]:[[0,0],[.22,0],[-.22,0],[0,.22],[0,-.22]],l=new Set;for(let h=Math.floor((t-4)/100);h<=Math.floor((t+4)/100);h++)for(let u=Math.floor((e-4)/100);u<=Math.floor((e+4)/100);u++)for(const d of this.collisionGrid.get(`${h},${u}`)??[])l.add(d);for(const h of l)if(!(t<h.minX-3||t>h.maxX+3||e<h.minY-3||e>h.maxY+3))for(const[u,d]of a){const p=t+Math.cos(i)*u-Math.sin(i)*d,m=e+Math.sin(i)*u+Math.cos(i)*d;if(p>=h.minX&&p<=h.maxX&&m>=h.minY&&m<=h.maxY&&ry(p,m,h.points))return!0}return!1}syncVisuals(){this.car.position.set(this.carX,0,this.carZ),this.car.rotation.y=-this.carAngle,this.person.position.set(this.personX,0,this.personZ),this.person.rotation.y=-this.personAngle,this.person.visible=!this.inCar&&!this.firstPerson,this.car.visible=!0}}var hr={exports:{}};var ay=hr.exports,xu;function ly(){return xu||(xu=1,(function(s,t){(function(e,i){i(t)})(ay,(function(e){var i="1.9.4";function r(n){var o,c,f,y;for(c=1,f=arguments.length;c<f;c++){y=arguments[c];for(o in y)n[o]=y[o]}return n}var a=Object.create||(function(){function n(){}return function(o){return n.prototype=o,new n}})();function l(n,o){var c=Array.prototype.slice;if(n.bind)return n.bind.apply(n,c.call(arguments,1));var f=c.call(arguments,2);return function(){return n.apply(o,f.length?f.concat(c.call(arguments)):arguments)}}var h=0;function u(n){return"_leaflet_id"in n||(n._leaflet_id=++h),n._leaflet_id}function d(n,o,c){var f,y,T,B;return B=function(){f=!1,y&&(T.apply(c,y),y=!1)},T=function(){f?y=arguments:(n.apply(c,arguments),setTimeout(B,o),f=!0)},T}function p(n,o,c){var f=o[1],y=o[0],T=f-y;return n===f&&c?n:((n-y)%T+T)%T+y}function m(){return!1}function _(n,o){if(o===!1)return n;var c=Math.pow(10,o===void 0?6:o);return Math.round(n*c)/c}function g(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function M(n){return g(n).split(/\s+/)}function S(n,o){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?a(n.options):{});for(var c in o)n.options[c]=o[c];return n.options}function v(n,o,c){var f=[];for(var y in n)f.push(encodeURIComponent(c?y.toUpperCase():y)+"="+encodeURIComponent(n[y]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var x=/\{ *([\w_ -]+) *\}/g;function P(n,o){return n.replace(x,function(c,f){var y=o[f];if(y===void 0)throw new Error("No value provided for variable "+c);return typeof y=="function"&&(y=y(o)),y})}var A=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function E(n,o){for(var c=0;c<n.length;c++)if(n[c]===o)return c;return-1}var D="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function N(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var U=0;function z(n){var o=+new Date,c=Math.max(0,16-(o-U));return U=o+c,window.setTimeout(n,c)}var C=window.requestAnimationFrame||N("RequestAnimationFrame")||z,b=window.cancelAnimationFrame||N("CancelAnimationFrame")||N("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function O(n,o,c){if(c&&C===z)n.call(o);else return C.call(window,l(n,o))}function V(n){n&&b.call(window,n)}var $={__proto__:null,extend:r,create:a,bind:l,get lastId(){return h},stamp:u,throttle:d,wrapNum:p,falseFn:m,formatNum:_,trim:g,splitWords:M,setOptions:S,getParamString:v,template:P,isArray:A,indexOf:E,emptyImageUrl:D,requestFn:C,cancelFn:b,requestAnimFrame:O,cancelAnimFrame:V};function it(){}it.extend=function(n){var o=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},c=o.__super__=this.prototype,f=a(c);f.constructor=o,o.prototype=f;for(var y in this)Object.prototype.hasOwnProperty.call(this,y)&&y!=="prototype"&&y!=="__super__"&&(o[y]=this[y]);return n.statics&&r(o,n.statics),n.includes&&(et(n.includes),r.apply(null,[f].concat(n.includes))),r(f,n),delete f.statics,delete f.includes,f.options&&(f.options=c.options?a(c.options):{},r(f.options,n.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){c.callInitHooks&&c.callInitHooks.call(this),this._initHooksCalled=!0;for(var T=0,B=f._initHooks.length;T<B;T++)f._initHooks[T].call(this)}},o},it.include=function(n){var o=this.prototype.options;return r(this.prototype,n),n.options&&(this.prototype.options=o,this.mergeOptions(n.options)),this},it.mergeOptions=function(n){return r(this.prototype.options,n),this},it.addInitHook=function(n){var o=Array.prototype.slice.call(arguments,1),c=typeof n=="function"?n:function(){this[n].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(c),this};function et(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=A(n)?n:[n];for(var o=0;o<n.length;o++)n[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,o,c){if(typeof n=="object")for(var f in n)this._on(f,n[f],o);else{n=M(n);for(var y=0,T=n.length;y<T;y++)this._on(n[y],o,c)}return this},off:function(n,o,c){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var f in n)this._off(f,n[f],o);else{n=M(n);for(var y=arguments.length===1,T=0,B=n.length;T<B;T++)y?this._off(n[T]):this._off(n[T],o,c)}return this},_on:function(n,o,c,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(n,o,c)===!1){c===this&&(c=void 0);var y={fn:o,ctx:c};f&&(y.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(y)}},_off:function(n,o,c){var f,y,T;if(this._events&&(f=this._events[n],!!f)){if(arguments.length===1){if(this._firingCount)for(y=0,T=f.length;y<T;y++)f[y].fn=m;delete this._events[n];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var B=this._listens(n,o,c);if(B!==!1){var q=f[B];this._firingCount&&(q.fn=m,this._events[n]=f=f.slice()),f.splice(B,1)}}},fire:function(n,o,c){if(!this.listens(n,c))return this;var f=r({},o,{type:n,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var y=this._events[n];if(y){this._firingCount=this._firingCount+1||1;for(var T=0,B=y.length;T<B;T++){var q=y[T],j=q.fn;q.once&&this.off(n,j,q.ctx),j.call(q.ctx||this,f)}this._firingCount--}}return c&&this._propagateEvent(f),this},listens:function(n,o,c,f){typeof n!="string"&&console.warn('"string" type argument expected');var y=o;typeof o!="function"&&(f=!!o,y=void 0,c=void 0);var T=this._events&&this._events[n];if(T&&T.length&&this._listens(n,y,c)!==!1)return!0;if(f){for(var B in this._eventParents)if(this._eventParents[B].listens(n,o,c,f))return!0}return!1},_listens:function(n,o,c){if(!this._events)return!1;var f=this._events[n]||[];if(!o)return!!f.length;c===this&&(c=void 0);for(var y=0,T=f.length;y<T;y++)if(f[y].fn===o&&f[y].ctx===c)return y;return!1},once:function(n,o,c){if(typeof n=="object")for(var f in n)this._on(f,n[f],o,!0);else{n=M(n);for(var y=0,T=n.length;y<T;y++)this._on(n[y],o,c,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[u(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[u(n)],this},_propagateEvent:function(n){for(var o in this._eventParents)this._eventParents[o].fire(n.type,r({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var at=it.extend(tt);function W(n,o,c){this.x=c?Math.round(n):n,this.y=c?Math.round(o):o}var wt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};W.prototype={clone:function(){return new W(this.x,this.y)},add:function(n){return this.clone()._add(rt(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(rt(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new W(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new W(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=wt(this.x),this.y=wt(this.y),this},distanceTo:function(n){n=rt(n);var o=n.x-this.x,c=n.y-this.y;return Math.sqrt(o*o+c*c)},equals:function(n){return n=rt(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=rt(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function rt(n,o,c){return n instanceof W?n:A(n)?new W(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new W(n.x,n.y):new W(n,o,c)}function yt(n,o){if(n)for(var c=o?[n,o]:n,f=0,y=c.length;f<y;f++)this.extend(c[f])}yt.prototype={extend:function(n){var o,c;if(!n)return this;if(n instanceof W||typeof n[0]=="number"||"x"in n)o=c=rt(n);else if(n=Xt(n),o=n.min,c=n.max,!o||!c)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=c.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(c.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(c.y,this.max.y)),this},getCenter:function(n){return rt((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return rt(this.min.x,this.max.y)},getTopRight:function(){return rt(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var o,c;return typeof n[0]=="number"||n instanceof W?n=rt(n):n=Xt(n),n instanceof yt?(o=n.min,c=n.max):o=c=n,o.x>=this.min.x&&c.x<=this.max.x&&o.y>=this.min.y&&c.y<=this.max.y},intersects:function(n){n=Xt(n);var o=this.min,c=this.max,f=n.min,y=n.max,T=y.x>=o.x&&f.x<=c.x,B=y.y>=o.y&&f.y<=c.y;return T&&B},overlaps:function(n){n=Xt(n);var o=this.min,c=this.max,f=n.min,y=n.max,T=y.x>o.x&&f.x<c.x,B=y.y>o.y&&f.y<c.y;return T&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var o=this.min,c=this.max,f=Math.abs(o.x-c.x)*n,y=Math.abs(o.y-c.y)*n;return Xt(rt(o.x-f,o.y-y),rt(c.x+f,c.y+y))},equals:function(n){return n?(n=Xt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function Xt(n,o){return!n||n instanceof yt?n:new yt(n,o)}function Qt(n,o){if(n)for(var c=o?[n,o]:n,f=0,y=c.length;f<y;f++)this.extend(c[f])}Qt.prototype={extend:function(n){var o=this._southWest,c=this._northEast,f,y;if(n instanceof Ft)f=n,y=n;else if(n instanceof Qt){if(f=n._southWest,y=n._northEast,!f||!y)return this}else return n?this.extend(Y(n)||$t(n)):this;return!o&&!c?(this._southWest=new Ft(f.lat,f.lng),this._northEast=new Ft(y.lat,y.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),c.lat=Math.max(y.lat,c.lat),c.lng=Math.max(y.lng,c.lng)),this},pad:function(n){var o=this._southWest,c=this._northEast,f=Math.abs(o.lat-c.lat)*n,y=Math.abs(o.lng-c.lng)*n;return new Qt(new Ft(o.lat-f,o.lng-y),new Ft(c.lat+f,c.lng+y))},getCenter:function(){return new Ft((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Ft(this.getNorth(),this.getWest())},getSouthEast:function(){return new Ft(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof Ft||"lat"in n?n=Y(n):n=$t(n);var o=this._southWest,c=this._northEast,f,y;return n instanceof Qt?(f=n.getSouthWest(),y=n.getNorthEast()):f=y=n,f.lat>=o.lat&&y.lat<=c.lat&&f.lng>=o.lng&&y.lng<=c.lng},intersects:function(n){n=$t(n);var o=this._southWest,c=this._northEast,f=n.getSouthWest(),y=n.getNorthEast(),T=y.lat>=o.lat&&f.lat<=c.lat,B=y.lng>=o.lng&&f.lng<=c.lng;return T&&B},overlaps:function(n){n=$t(n);var o=this._southWest,c=this._northEast,f=n.getSouthWest(),y=n.getNorthEast(),T=y.lat>o.lat&&f.lat<c.lat,B=y.lng>o.lng&&f.lng<c.lng;return T&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,o){return n?(n=$t(n),this._southWest.equals(n.getSouthWest(),o)&&this._northEast.equals(n.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function $t(n,o){return n instanceof Qt?n:new Qt(n,o)}function Ft(n,o,c){if(isNaN(n)||isNaN(o))throw new Error("Invalid LatLng object: ("+n+", "+o+")");this.lat=+n,this.lng=+o,c!==void 0&&(this.alt=+c)}Ft.prototype={equals:function(n,o){if(!n)return!1;n=Y(n);var c=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return c<=(o===void 0?1e-9:o)},toString:function(n){return"LatLng("+_(this.lat,n)+", "+_(this.lng,n)+")"},distanceTo:function(n){return Rt.distance(this,Y(n))},wrap:function(){return Rt.wrapLatLng(this)},toBounds:function(n){var o=180*n/40075017,c=o/Math.cos(Math.PI/180*this.lat);return $t([this.lat-o,this.lng-c],[this.lat+o,this.lng+c])},clone:function(){return new Ft(this.lat,this.lng,this.alt)}};function Y(n,o,c){return n instanceof Ft?n:A(n)&&typeof n[0]!="object"?n.length===3?new Ft(n[0],n[1],n[2]):n.length===2?new Ft(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new Ft(n.lat,"lng"in n?n.lng:n.lon,n.alt):o===void 0?null:new Ft(n,o,c)}var ht={latLngToPoint:function(n,o){var c=this.projection.project(n),f=this.scale(o);return this.transformation._transform(c,f)},pointToLatLng:function(n,o){var c=this.scale(o),f=this.transformation.untransform(n,c);return this.projection.unproject(f)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var o=this.projection.bounds,c=this.scale(n),f=this.transformation.transform(o.min,c),y=this.transformation.transform(o.max,c);return new yt(f,y)},infinite:!1,wrapLatLng:function(n){var o=this.wrapLng?p(n.lng,this.wrapLng,!0):n.lng,c=this.wrapLat?p(n.lat,this.wrapLat,!0):n.lat,f=n.alt;return new Ft(c,o,f)},wrapLatLngBounds:function(n){var o=n.getCenter(),c=this.wrapLatLng(o),f=o.lat-c.lat,y=o.lng-c.lng;if(f===0&&y===0)return n;var T=n.getSouthWest(),B=n.getNorthEast(),q=new Ft(T.lat-f,T.lng-y),j=new Ft(B.lat-f,B.lng-y);return new Qt(q,j)}},Rt=r({},ht,{wrapLng:[-180,180],R:6371e3,distance:function(n,o){var c=Math.PI/180,f=n.lat*c,y=o.lat*c,T=Math.sin((o.lat-n.lat)*c/2),B=Math.sin((o.lng-n.lng)*c/2),q=T*T+Math.cos(f)*Math.cos(y)*B*B,j=2*Math.atan2(Math.sqrt(q),Math.sqrt(1-q));return this.R*j}}),Gt=6378137,Nt={R:Gt,MAX_LATITUDE:85.0511287798,project:function(n){var o=Math.PI/180,c=this.MAX_LATITUDE,f=Math.max(Math.min(c,n.lat),-c),y=Math.sin(f*o);return new W(this.R*n.lng*o,this.R*Math.log((1+y)/(1-y))/2)},unproject:function(n){var o=180/Math.PI;return new Ft((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*o,n.x*o/this.R)},bounds:(function(){var n=Gt*Math.PI;return new yt([-n,-n],[n,n])})()};function ce(n,o,c,f){if(A(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=o,this._c=c,this._d=f}ce.prototype={transform:function(n,o){return this._transform(n.clone(),o)},_transform:function(n,o){return o=o||1,n.x=o*(this._a*n.x+this._b),n.y=o*(this._c*n.y+this._d),n},untransform:function(n,o){return o=o||1,new W((n.x/o-this._b)/this._a,(n.y/o-this._d)/this._c)}};function xe(n,o,c,f){return new ce(n,o,c,f)}var F=r({},Rt,{code:"EPSG:3857",projection:Nt,transformation:(function(){var n=.5/(Math.PI*Nt.R);return xe(n,.5,-n,.5)})()}),ft=r({},F,{code:"EPSG:900913"});function lt(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function ot(n,o){var c="",f,y,T,B,q,j;for(f=0,T=n.length;f<T;f++){for(q=n[f],y=0,B=q.length;y<B;y++)j=q[y],c+=(y?"L":"M")+j.x+" "+j.y;c+=o?Vt.svg?"z":"x":""}return c||"M0 0"}var st=document.documentElement.style,St="ActiveXObject"in window,pt=St&&!document.addEventListener,Et="msLaunchUri"in navigator&&!("documentMode"in document),ie=dn("webkit"),ne=dn("android"),I=dn("android 2")||dn("android 3"),w=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Z=ne&&dn("Google")&&w<537&&!("AudioNode"in window),Q=!!window.opera,ut=!Et&&dn("chrome"),nt=dn("gecko")&&!ie&&!Q&&!St,kt=!ut&&dn("safari"),Mt=dn("phantom"),Ut="OTransition"in st,Bt=navigator.platform.indexOf("Win")===0,mt=St&&"transition"in st,At="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!I,Jt="MozPerspective"in st,Ht=!window.L_DISABLE_3D&&(mt||At||Jt)&&!Ut&&!Mt,bt=typeof orientation<"u"||dn("mobile"),re=bt&&ie,H=bt&&At,vt=!window.PointerEvent&&window.MSPointerEvent,Tt=!!(window.PointerEvent||vt),Dt="ontouchstart"in window||!!window.TouchEvent,_t=!window.L_NO_TOUCH&&(Dt||Tt),ct=bt&&Q,zt=bt&&nt,se=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Pe=(function(){var n=!1;try{var o=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",m,o),window.removeEventListener("testPassiveEventSupport",m,o)}catch{}return n})(),ye=(function(){return!!document.createElement("canvas").getContext})(),un=!!(document.createElementNS&&lt("svg").createSVGRect),vn=!!un&&(function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Tr=!un&&(function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var o=n.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}})(),Jn=navigator.platform.indexOf("Mac")===0,Gs=navigator.platform.indexOf("Linux")===0;function dn(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Vt={ie:St,ielt9:pt,edge:Et,webkit:ie,android:ne,android23:I,androidStock:Z,opera:Q,chrome:ut,gecko:nt,safari:kt,phantom:Mt,opera12:Ut,win:Bt,ie3d:mt,webkit3d:At,gecko3d:Jt,any3d:Ht,mobile:bt,mobileWebkit:re,mobileWebkit3d:H,msPointer:vt,pointer:Tt,touch:_t,touchNative:Dt,mobileOpera:ct,mobileGecko:zt,retina:se,passiveEvents:Pe,canvas:ye,svg:un,vml:Tr,inlineSvg:vn,mac:Jn,linux:Gs},Ci=Vt.msPointer?"MSPointerDown":"pointerdown",Ws=Vt.msPointer?"MSPointerMove":"pointermove",Ri=Vt.msPointer?"MSPointerUp":"pointerup",Xs=Vt.msPointer?"MSPointerCancel":"pointercancel",ts={touchstart:Ci,touchmove:Ws,touchend:Ri,touchcancel:Xs},br={touchstart:X,touchmove:K,touchend:K,touchcancel:K},mi={},Ar=!1;function zo(n,o,c){return o==="touchstart"&&J(),br[o]?(c=br[o].bind(this,c),n.addEventListener(ts[o],c,!1),c):(console.warn("wrong event specified:",o),m)}function ko(n,o,c){if(!ts[o]){console.warn("wrong event specified:",o);return}n.removeEventListener(ts[o],c,!1)}function Ho(n){mi[n.pointerId]=n}function R(n){mi[n.pointerId]&&(mi[n.pointerId]=n)}function G(n){delete mi[n.pointerId]}function J(){Ar||(document.addEventListener(Ci,Ho,!0),document.addEventListener(Ws,R,!0),document.addEventListener(Ri,G,!0),document.addEventListener(Xs,G,!0),Ar=!0)}function K(n,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var c in mi)o.touches.push(mi[c]);o.changedTouches=[o],n(o)}}function X(n,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&je(o),K(n,o)}function gt(n){var o={},c,f;for(f in n)c=n[f],o[f]=c&&c.bind?c.bind(n):c;return n=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var Ct=200;function Ot(n,o){n.addEventListener("dblclick",o);var c=0,f;function y(T){if(T.detail!==1){f=T.detail;return}if(!(T.pointerType==="mouse"||T.sourceCapabilities&&!T.sourceCapabilities.firesTouchEvents)){var B=_c(T);if(!(B.some(function(j){return j instanceof HTMLLabelElement&&j.attributes.for})&&!B.some(function(j){return j instanceof HTMLInputElement||j instanceof HTMLSelectElement}))){var q=Date.now();q-c<=Ct?(f++,f===2&&o(gt(T))):f=1,c=q}}}return n.addEventListener("click",y),{dblclick:o,simDblclick:y}}function It(n,o){n.removeEventListener("dblclick",o.dblclick),n.removeEventListener("click",o.simDblclick)}var Kt=Ke(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),jt=Ke(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Zt=jt==="webkitTransition"||jt==="OTransition"?jt+"End":"transitionend";function de(n){return typeof n=="string"?document.getElementById(n):n}function ge(n,o){var c=n.style[o]||n.currentStyle&&n.currentStyle[o];if((!c||c==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(n,null);c=f?f[o]:null}return c==="auto"?null:c}function qt(n,o,c){var f=document.createElement(n);return f.className=o||"",c&&c.appendChild(f),f}function te(n){var o=n.parentNode;o&&o.removeChild(n)}function Me(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function Wt(n){var o=n.parentNode;o&&o.lastChild!==n&&o.appendChild(n)}function Ae(n){var o=n.parentNode;o&&o.firstChild!==n&&o.insertBefore(n,o.firstChild)}function pe(n,o){if(n.classList!==void 0)return n.classList.contains(o);var c=On(n);return c.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(c)}function Yt(n,o){if(n.classList!==void 0)for(var c=M(o),f=0,y=c.length;f<y;f++)n.classList.add(c[f]);else if(!pe(n,o)){var T=On(n);Ye(n,(T?T+" ":"")+o)}}function Ce(n,o){n.classList!==void 0?n.classList.remove(o):Ye(n,g((" "+On(n)+" ").replace(" "+o+" "," ")))}function Ye(n,o){n.className.baseVal===void 0?n.className=o:n.className.baseVal=o}function On(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function me(n,o){"opacity"in n.style?n.style.opacity=o:"filter"in n.style&&on(n,o)}function on(n,o){var c=!1,f="DXImageTransform.Microsoft.Alpha";try{c=n.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),c?(c.Enabled=o!==100,c.Opacity=o):n.style.filter+=" progid:"+f+"(opacity="+o+")"}function Ke(n){for(var o=document.documentElement.style,c=0;c<n.length;c++)if(n[c]in o)return n[c];return!1}function Oe(n,o,c){var f=o||new W(0,0);n.style[Kt]=(Vt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(c?" scale("+c+")":"")}function _e(n,o){n._leaflet_pos=o,Vt.any3d?Oe(n,o):(n.style.left=o.x+"px",n.style.top=o.y+"px")}function wn(n){return n._leaflet_pos||new W(0,0)}var fn,Zs,Vo;if("onselectstart"in document)fn=function(){oe(window,"selectstart",je)},Zs=function(){Ie(window,"selectstart",je)};else{var qs=Ke(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);fn=function(){if(qs){var n=document.documentElement.style;Vo=n[qs],n[qs]="none"}},Zs=function(){qs&&(document.documentElement.style[qs]=Vo,Vo=void 0)}}function Go(){oe(window,"dragstart",je)}function Wo(){Ie(window,"dragstart",je)}var Pr,Xo;function Zo(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(Cr(),Pr=n,Xo=n.style.outlineStyle,n.style.outlineStyle="none",oe(window,"keydown",Cr))}function Cr(){Pr&&(Pr.style.outlineStyle=Xo,Pr=void 0,Xo=void 0,Ie(window,"keydown",Cr))}function pc(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function qo(n){var o=n.getBoundingClientRect();return{x:o.width/n.offsetWidth||1,y:o.height/n.offsetHeight||1,boundingClientRect:o}}var Td={__proto__:null,TRANSFORM:Kt,TRANSITION:jt,TRANSITION_END:Zt,get:de,getStyle:ge,create:qt,remove:te,empty:Me,toFront:Wt,toBack:Ae,hasClass:pe,addClass:Yt,removeClass:Ce,setClass:Ye,getClass:On,setOpacity:me,testProp:Ke,setTransform:Oe,setPosition:_e,getPosition:wn,get disableTextSelection(){return fn},get enableTextSelection(){return Zs},disableImageDrag:Go,enableImageDrag:Wo,preventOutline:Zo,restoreOutline:Cr,getSizedParentNode:pc,getScale:qo};function oe(n,o,c,f){if(o&&typeof o=="object")for(var y in o)Ko(n,y,o[y],c);else{o=M(o);for(var T=0,B=o.length;T<B;T++)Ko(n,o[T],c,f)}return this}var Fn="_leaflet_events";function Ie(n,o,c,f){if(arguments.length===1)mc(n),delete n[Fn];else if(o&&typeof o=="object")for(var y in o)jo(n,y,o[y],c);else if(o=M(o),arguments.length===2)mc(n,function(q){return E(o,q)!==-1});else for(var T=0,B=o.length;T<B;T++)jo(n,o[T],c,f);return this}function mc(n,o){for(var c in n[Fn]){var f=c.split(/\d/)[0];(!o||o(f))&&jo(n,f,null,null,c)}}var Yo={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Ko(n,o,c,f){var y=o+u(c)+(f?"_"+u(f):"");if(n[Fn]&&n[Fn][y])return this;var T=function(q){return c.call(f||n,q||window.event)},B=T;!Vt.touchNative&&Vt.pointer&&o.indexOf("touch")===0?T=zo(n,o,T):Vt.touch&&o==="dblclick"?T=Ot(n,T):"addEventListener"in n?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?n.addEventListener(Yo[o]||o,T,Vt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(T=function(q){q=q||window.event,$o(n,q)&&B(q)},n.addEventListener(Yo[o],T,!1)):n.addEventListener(o,B,!1):n.attachEvent("on"+o,T),n[Fn]=n[Fn]||{},n[Fn][y]=T}function jo(n,o,c,f,y){y=y||o+u(c)+(f?"_"+u(f):"");var T=n[Fn]&&n[Fn][y];if(!T)return this;!Vt.touchNative&&Vt.pointer&&o.indexOf("touch")===0?ko(n,o,T):Vt.touch&&o==="dblclick"?It(n,T):"removeEventListener"in n?n.removeEventListener(Yo[o]||o,T,!1):n.detachEvent("on"+o,T),n[Fn][y]=null}function Li(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function Jo(n){return Ko(n,"wheel",Li),this}function Ys(n){return oe(n,"mousedown touchstart dblclick contextmenu",Li),n._leaflet_disable_click=!0,this}function je(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function Ii(n){return je(n),Li(n),this}function _c(n){if(n.composedPath)return n.composedPath();for(var o=[],c=n.target;c;)o.push(c),c=c.parentNode;return o}function gc(n,o){if(!o)return new W(n.clientX,n.clientY);var c=qo(o),f=c.boundingClientRect;return new W((n.clientX-f.left)/c.x-o.clientLeft,(n.clientY-f.top)/c.y-o.clientTop)}var bd=Vt.linux&&Vt.chrome?window.devicePixelRatio:Vt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function vc(n){return Vt.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/bd:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function $o(n,o){var c=o.relatedTarget;if(!c)return!0;try{for(;c&&c!==n;)c=c.parentNode}catch{return!1}return c!==n}var Ad={__proto__:null,on:oe,off:Ie,stopPropagation:Li,disableScrollPropagation:Jo,disableClickPropagation:Ys,preventDefault:je,stop:Ii,getPropagationPath:_c,getMousePosition:gc,getWheelDelta:vc,isExternalTarget:$o,addListener:oe,removeListener:Ie},xc=at.extend({run:function(n,o,c,f){this.stop(),this._el=n,this._inProgress=!0,this._duration=c||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=wn(n),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=O(this._animate,this),this._step()},_step:function(n){var o=+new Date-this._startTime,c=this._duration*1e3;o<c?this._runFrame(this._easeOut(o/c),n):(this._runFrame(1),this._complete())},_runFrame:function(n,o){var c=this._startPos.add(this._offset.multiplyBy(n));o&&c._round(),_e(this._el,c),this.fire("step")},_complete:function(){V(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),ve=at.extend({options:{crs:F,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,o){o=S(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=l(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(Y(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=jt&&Vt.any3d&&!Vt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),oe(this._proxy,Zt,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,o,c){if(o=o===void 0?this._zoom:this._limitZoom(o),n=this._limitCenter(Y(n),o,this.options.maxBounds),c=c||{},this._stop(),this._loaded&&!c.reset&&c!==!0){c.animate!==void 0&&(c.zoom=r({animate:c.animate},c.zoom),c.pan=r({animate:c.animate,duration:c.duration},c.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,o,c.zoom):this._tryAnimatedPan(n,c.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(n,o,c.pan&&c.pan.noMoveStart),this},setZoom:function(n,o){return this._loaded?this.setView(this.getCenter(),n,{zoom:o}):(this._zoom=n,this)},zoomIn:function(n,o){return n=n||(Vt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,o)},zoomOut:function(n,o){return n=n||(Vt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,o)},setZoomAround:function(n,o,c){var f=this.getZoomScale(o),y=this.getSize().divideBy(2),T=n instanceof W?n:this.latLngToContainerPoint(n),B=T.subtract(y).multiplyBy(1-1/f),q=this.containerPointToLatLng(y.add(B));return this.setView(q,o,{zoom:c})},_getBoundsCenterZoom:function(n,o){o=o||{},n=n.getBounds?n.getBounds():$t(n);var c=rt(o.paddingTopLeft||o.padding||[0,0]),f=rt(o.paddingBottomRight||o.padding||[0,0]),y=this.getBoundsZoom(n,!1,c.add(f));if(y=typeof o.maxZoom=="number"?Math.min(o.maxZoom,y):y,y===1/0)return{center:n.getCenter(),zoom:y};var T=f.subtract(c).divideBy(2),B=this.project(n.getSouthWest(),y),q=this.project(n.getNorthEast(),y),j=this.unproject(B.add(q).divideBy(2).add(T),y);return{center:j,zoom:y}},fitBounds:function(n,o){if(n=$t(n),!n.isValid())throw new Error("Bounds are not valid.");var c=this._getBoundsCenterZoom(n,o);return this.setView(c.center,c.zoom,o)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,o){return this.setView(n,this._zoom,{pan:o})},panBy:function(n,o){if(n=rt(n).round(),o=o||{},!n.x&&!n.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new xc,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){Yt(this._mapPane,"leaflet-pan-anim");var c=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,c,o.duration||.25,o.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,o,c){if(c=c||{},c.animate===!1||!Vt.any3d)return this.setView(n,o,c);this._stop();var f=this.project(this.getCenter()),y=this.project(n),T=this.getSize(),B=this._zoom;n=Y(n),o=o===void 0?B:o;var q=Math.max(T.x,T.y),j=q*this.getZoomScale(B,o),dt=y.distanceTo(f)||1,Lt=1.42,ee=Lt*Lt;function fe(ke){var Hr=ke?-1:1,_f=ke?j:q,gf=j*j-q*q+Hr*ee*ee*dt*dt,vf=2*_f*ee*dt,ca=gf/vf,Qc=Math.sqrt(ca*ca+1)-ca,xf=Qc<1e-9?-18:Math.log(Qc);return xf}function tn(ke){return(Math.exp(ke)-Math.exp(-ke))/2}function Xe(ke){return(Math.exp(ke)+Math.exp(-ke))/2}function yn(ke){return tn(ke)/Xe(ke)}var an=fe(0);function os(ke){return q*(Xe(an)/Xe(an+Lt*ke))}function df(ke){return q*(Xe(an)*yn(an+Lt*ke)-tn(an))/ee}function ff(ke){return 1-Math.pow(1-ke,1.5)}var pf=Date.now(),Jc=(fe(1)-an)/Lt,mf=c.duration?1e3*c.duration:1e3*Jc*.8;function $c(){var ke=(Date.now()-pf)/mf,Hr=ff(ke)*Jc;ke<=1?(this._flyToFrame=O($c,this),this._move(this.unproject(f.add(y.subtract(f).multiplyBy(df(Hr)/dt)),B),this.getScaleZoom(q/os(Hr),B),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}return this._moveStart(!0,c.noMoveStart),$c.call(this),this},flyToBounds:function(n,o){var c=this._getBoundsCenterZoom(n,o);return this.flyTo(c.center,c.zoom,o)},setMaxBounds:function(n){return n=$t(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var o=this.options.minZoom;return this.options.minZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var o=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,o){this._enforcingBounds=!0;var c=this.getCenter(),f=this._limitCenter(c,this._zoom,$t(n));return c.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(n,o){o=o||{};var c=rt(o.paddingTopLeft||o.padding||[0,0]),f=rt(o.paddingBottomRight||o.padding||[0,0]),y=this.project(this.getCenter()),T=this.project(n),B=this.getPixelBounds(),q=Xt([B.min.add(c),B.max.subtract(f)]),j=q.getSize();if(!q.contains(T)){this._enforcingBounds=!0;var dt=T.subtract(q.getCenter()),Lt=q.extend(T).getSize().subtract(j);y.x+=dt.x<0?-Lt.x:Lt.x,y.y+=dt.y<0?-Lt.y:Lt.y,this.panTo(this.unproject(y),o),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=r({animate:!1,pan:!0},n===!0?{animate:!0}:n);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var c=this.getSize(),f=o.divideBy(2).round(),y=c.divideBy(2).round(),T=f.subtract(y);return!T.x&&!T.y?this:(n.animate&&n.pan?this.panBy(T):(n.pan&&this._rawPanBy(T),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(l(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:c}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=r({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=l(this._handleGeolocationResponse,this),c=l(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,c,n):navigator.geolocation.getCurrentPosition(o,c,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var o=n.code,c=n.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+c+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var o=n.coords.latitude,c=n.coords.longitude,f=new Ft(o,c),y=f.toBounds(n.coords.accuracy*2),T=this._locateOptions;if(T.setView){var B=this.getBoundsZoom(y);this.setView(f,T.maxZoom?Math.min(B,T.maxZoom):B)}var q={latlng:f,bounds:y,timestamp:n.timestamp};for(var j in n.coords)typeof n.coords[j]=="number"&&(q[j]=n.coords[j]);this.fire("locationfound",q)}},addHandler:function(n,o){if(!o)return this;var c=this[n]=new o(this);return this._handlers.push(c),this.options[n]&&c.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),te(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(V(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)te(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,o){var c="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),f=qt("div",c,o||this._mapPane);return n&&(this._panes[n]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),o=this.unproject(n.getBottomLeft()),c=this.unproject(n.getTopRight());return new Qt(o,c)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,o,c){n=$t(n),c=rt(c||[0,0]);var f=this.getZoom()||0,y=this.getMinZoom(),T=this.getMaxZoom(),B=n.getNorthWest(),q=n.getSouthEast(),j=this.getSize().subtract(c),dt=Xt(this.project(q,f),this.project(B,f)).getSize(),Lt=Vt.any3d?this.options.zoomSnap:1,ee=j.x/dt.x,fe=j.y/dt.y,tn=o?Math.max(ee,fe):Math.min(ee,fe);return f=this.getScaleZoom(tn,f),Lt&&(f=Math.round(f/(Lt/100))*(Lt/100),f=o?Math.ceil(f/Lt)*Lt:Math.floor(f/Lt)*Lt),Math.max(y,Math.min(T,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new W(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,o){var c=this._getTopLeftPoint(n,o);return new yt(c,c.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,o){var c=this.options.crs;return o=o===void 0?this._zoom:o,c.scale(n)/c.scale(o)},getScaleZoom:function(n,o){var c=this.options.crs;o=o===void 0?this._zoom:o;var f=c.zoom(n*c.scale(o));return isNaN(f)?1/0:f},project:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(Y(n),o)},unproject:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(rt(n),o)},layerPointToLatLng:function(n){var o=rt(n).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(n){var o=this.project(Y(n))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(Y(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds($t(n))},distance:function(n,o){return this.options.crs.distance(Y(n),Y(o))},containerPointToLayerPoint:function(n){return rt(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return rt(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var o=this.containerPointToLayerPoint(rt(n));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(Y(n)))},mouseEventToContainerPoint:function(n){return gc(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var o=this._container=de(n);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");oe(o,"scroll",this._onScroll,this),this._containerId=u(o)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Vt.any3d,Yt(n,"leaflet-container"+(Vt.touch?" leaflet-touch":"")+(Vt.retina?" leaflet-retina":"")+(Vt.ielt9?" leaflet-oldie":"")+(Vt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=ge(n,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),_e(this._mapPane,new W(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Yt(n.markerPane,"leaflet-zoom-hide"),Yt(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,o,c){_e(this._mapPane,new W(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var y=this._zoom!==o;this._moveStart(y,c)._move(n,o)._moveEnd(y),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(n,o){return n&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(n,o,c,f){o===void 0&&(o=this._zoom);var y=this._zoom!==o;return this._zoom=o,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),f?c&&c.pinch&&this.fire("zoom",c):((y||c&&c.pinch)&&this.fire("zoom",c),this.fire("move",c)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return V(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){_e(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[u(this._container)]=this;var o=n?Ie:oe;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Vt.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){V(this._resizeRequest),this._resizeRequest=O(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,o){for(var c=[],f,y=o==="mouseout"||o==="mouseover",T=n.target||n.srcElement,B=!1;T;){if(f=this._targets[u(T)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){B=!0;break}if(f&&f.listens(o,!0)&&(y&&!$o(T,n)||(c.push(f),y))||T===this._container)break;T=T.parentNode}return!c.length&&!B&&!y&&this.listens(o,!0)&&(c=[this]),c},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var o=n.target||n.srcElement;if(!(!this._loaded||o._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(o))){var c=n.type;c==="mousedown"&&Zo(o),this._fireDOMEvent(n,c)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,o,c){if(n.type==="click"){var f=r({},n);f.type="preclick",this._fireDOMEvent(f,f.type,c)}var y=this._findEventTargets(n,o);if(c){for(var T=[],B=0;B<c.length;B++)c[B].listens(o,!0)&&T.push(c[B]);y=T.concat(y)}if(y.length){o==="contextmenu"&&je(n);var q=y[0],j={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var dt=q.getLatLng&&(!q._radius||q._radius<=10);j.containerPoint=dt?this.latLngToContainerPoint(q.getLatLng()):this.mouseEventToContainerPoint(n),j.layerPoint=this.containerPointToLayerPoint(j.containerPoint),j.latlng=dt?q.getLatLng():this.layerPointToLatLng(j.layerPoint)}for(B=0;B<y.length;B++)if(y[B].fire(o,j,!0),j.originalEvent._stopped||y[B].options.bubblingMouseEvents===!1&&E(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,o=this._handlers.length;n<o;n++)this._handlers[n].disable()},whenReady:function(n,o){return this._loaded?n.call(o||this,{target:this}):this.on("load",n,o),this},_getMapPanePos:function(){return wn(this._mapPane)||new W(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,o){var c=n&&o!==void 0?this._getNewPixelOrigin(n,o):this.getPixelOrigin();return c.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,o){var c=this.getSize()._divideBy(2);return this.project(n,o)._subtract(c)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,o,c){var f=this._getNewPixelOrigin(c,o);return this.project(n,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(n,o,c){var f=this._getNewPixelOrigin(c,o);return Xt([this.project(n.getSouthWest(),o)._subtract(f),this.project(n.getNorthWest(),o)._subtract(f),this.project(n.getSouthEast(),o)._subtract(f),this.project(n.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,o,c){if(!c)return n;var f=this.project(n,o),y=this.getSize().divideBy(2),T=new yt(f.subtract(y),f.add(y)),B=this._getBoundsOffset(T,c,o);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?n:this.unproject(f.add(B),o)},_limitOffset:function(n,o){if(!o)return n;var c=this.getPixelBounds(),f=new yt(c.min.add(n),c.max.add(n));return n.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(n,o,c){var f=Xt(this.project(o.getNorthEast(),c),this.project(o.getSouthWest(),c)),y=f.min.subtract(n.min),T=f.max.subtract(n.max),B=this._rebound(y.x,-T.x),q=this._rebound(y.y,-T.y);return new W(B,q)},_rebound:function(n,o){return n+o>0?Math.round(n-o)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(o))},_limitZoom:function(n){var o=this.getMinZoom(),c=this.getMaxZoom(),f=Vt.any3d?this.options.zoomSnap:1;return f&&(n=Math.round(n/f)*f),Math.max(o,Math.min(c,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ce(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,o){var c=this._getCenterOffset(n)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(c)?!1:(this.panBy(c,o),!0)},_createAnimProxy:function(){var n=this._proxy=qt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(o){var c=Kt,f=this._proxy.style[c];Oe(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[c]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){te(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),o=this.getZoom();Oe(this._proxy,this.project(n,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,o,c){if(this._animatingZoom)return!0;if(c=c||{},!this._zoomAnimated||c.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),y=this._getCenterOffset(n)._divideBy(1-1/f);return c.animate!==!0&&!this.getSize().contains(y)?!1:(O(function(){this._moveStart(!0,c.noMoveStart||!1)._animateZoom(n,o,!0)},this),!0)},_animateZoom:function(n,o,c,f){this._mapPane&&(c&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=o,Yt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(l(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ce(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Pd(n,o){return new ve(n,o)}var Tn=it.extend({options:{position:"topright"},initialize:function(n){S(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var o=this._map;return o&&o.removeControl(this),this.options.position=n,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var o=this._container=this.onAdd(n),c=this.getPosition(),f=n._controlCorners[c];return Yt(o,"leaflet-control"),c.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(te(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),Ks=function(n){return new Tn(n)};ve.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},o="leaflet-",c=this._controlContainer=qt("div",o+"control-container",this._container);function f(y,T){var B=o+y+" "+o+T;n[y+T]=qt("div",B,c)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)te(this._controlCorners[n]);te(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var yc=Tn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,o,c,f){return c<f?-1:f<c?1:0}},initialize:function(n,o,c){S(this,c),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in n)this._addLayer(n[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return Tn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,o){return this._addLayer(n,o),this._map?this._update():this},addOverlay:function(n,o){return this._addLayer(n,o,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var o=this._getLayer(u(n));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){Yt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Yt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Ce(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ce(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",o=this._container=qt("div",n),c=this.options.collapsed;o.setAttribute("aria-haspopup",!0),Ys(o),Jo(o);var f=this._section=qt("section",n+"-list");c&&(this._map.on("click",this.collapse,this),oe(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var y=this._layersLink=qt("a",n+"-toggle",o);y.href="#",y.title="Layers",y.setAttribute("role","button"),oe(y,{keydown:function(T){T.keyCode===13&&this._expandSafely()},click:function(T){je(T),this._expandSafely()}},this),c||this.expand(),this._baseLayersList=qt("div",n+"-base",f),this._separator=qt("div",n+"-separator",f),this._overlaysList=qt("div",n+"-overlays",f),o.appendChild(f)},_getLayer:function(n){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&u(this._layers[o].layer)===n)return this._layers[o]},_addLayer:function(n,o,c){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:o,overlay:c}),this.options.sortLayers&&this._layers.sort(l(function(f,y){return this.options.sortFunction(f.layer,y.layer,f.name,y.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Me(this._baseLayersList),Me(this._overlaysList),this._layerControlInputs=[];var n,o,c,f,y=0;for(c=0;c<this._layers.length;c++)f=this._layers[c],this._addItem(f),o=o||f.overlay,n=n||!f.overlay,y+=f.overlay?0:1;return this.options.hideSingleBase&&(n=n&&y>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=o&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var o=this._getLayer(u(n.target)),c=o.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;c&&this._map.fire(c,o)},_createRadioElement:function(n,o){var c='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=c,f.firstChild},_addItem:function(n){var o=document.createElement("label"),c=this._map.hasLayer(n.layer),f;n.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=c):f=this._createRadioElement("leaflet-base-layers_"+u(this),c),this._layerControlInputs.push(f),f.layerId=u(n.layer),oe(f,"click",this._onInputClick,this);var y=document.createElement("span");y.innerHTML=" "+n.name;var T=document.createElement("span");o.appendChild(T),T.appendChild(f),T.appendChild(y);var B=n.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,o,c,f=[],y=[];this._handlingClick=!0;for(var T=n.length-1;T>=0;T--)o=n[T],c=this._getLayer(o.layerId).layer,o.checked?f.push(c):o.checked||y.push(c);for(T=0;T<y.length;T++)this._map.hasLayer(y[T])&&this._map.removeLayer(y[T]);for(T=0;T<f.length;T++)this._map.hasLayer(f[T])||this._map.addLayer(f[T]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,o,c,f=this._map.getZoom(),y=n.length-1;y>=0;y--)o=n[y],c=this._getLayer(o.layerId).layer,o.disabled=c.options.minZoom!==void 0&&f<c.options.minZoom||c.options.maxZoom!==void 0&&f>c.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,oe(n,"click",je),this.expand();var o=this;setTimeout(function(){Ie(n,"click",je),o._preventClick=!1})}}),Cd=function(n,o,c){return new yc(n,o,c)},Qo=Tn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var o="leaflet-control-zoom",c=qt("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",c,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",c,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),c},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,o,c,f,y){var T=qt("a",c,f);return T.innerHTML=n,T.href="#",T.title=o,T.setAttribute("role","button"),T.setAttribute("aria-label",o),Ys(T),oe(T,"click",Ii),oe(T,"click",y,this),oe(T,"click",this._refocusOnMap,this),T},_updateDisabled:function(){var n=this._map,o="leaflet-disabled";Ce(this._zoomInButton,o),Ce(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Yt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Yt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});ve.mergeOptions({zoomControl:!0}),ve.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Qo,this.addControl(this.zoomControl))});var Rd=function(n){return new Qo(n)},Mc=Tn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var o="leaflet-control-scale",c=qt("div",o),f=this.options;return this._addScales(f,o+"-line",c),n.on(f.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),c},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,o,c){n.metric&&(this._mScale=qt("div",o,c)),n.imperial&&(this._iScale=qt("div",o,c))},_update:function(){var n=this._map,o=n.getSize().y/2,c=n.distance(n.containerPointToLatLng([0,o]),n.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(c)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var o=this._getRoundNum(n),c=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,c,o/n)},_updateImperial:function(n){var o=n*3.2808399,c,f,y;o>5280?(c=o/5280,f=this._getRoundNum(c),this._updateScale(this._iScale,f+" mi",f/c)):(y=this._getRoundNum(o),this._updateScale(this._iScale,y+" ft",y/o))},_updateScale:function(n,o,c){n.style.width=Math.round(this.options.maxWidth*c)+"px",n.innerHTML=o},_getRoundNum:function(n){var o=Math.pow(10,(Math.floor(n)+"").length-1),c=n/o;return c=c>=10?10:c>=5?5:c>=3?3:c>=2?2:1,o*c}}),Ld=function(n){return new Mc(n)},Id='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',ta=Tn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Vt.inlineSvg?Id+" ":"")+"Leaflet</a>"},initialize:function(n){S(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=qt("div","leaflet-control-attribution"),Ys(this._container);for(var o in n._layers)n._layers[o].getAttribution&&this.addAttribution(n._layers[o].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var o in this._attributions)this._attributions[o]&&n.push(o);var c=[];this.options.prefix&&c.push(this.options.prefix),n.length&&c.push(n.join(", ")),this._container.innerHTML=c.join(' <span aria-hidden="true">|</span> ')}}});ve.mergeOptions({attributionControl:!0}),ve.addInitHook(function(){this.options.attributionControl&&new ta().addTo(this)});var Dd=function(n){return new ta(n)};Tn.Layers=yc,Tn.Zoom=Qo,Tn.Scale=Mc,Tn.Attribution=ta,Ks.layers=Cd,Ks.zoom=Rd,Ks.scale=Ld,Ks.attribution=Dd;var Bn=it.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});Bn.addTo=function(n,o){return n.addHandler(o,this),this};var Nd={Events:tt},Sc=Vt.touch?"touchstart mousedown":"mousedown",_i=at.extend({options:{clickTolerance:3},initialize:function(n,o,c,f){S(this,f),this._element=n,this._dragStartTarget=o||n,this._preventOutline=c},enable:function(){this._enabled||(oe(this._dragStartTarget,Sc,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(_i._dragging===this&&this.finishDrag(!0),Ie(this._dragStartTarget,Sc,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!pe(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){_i._dragging===this&&this.finishDrag();return}if(!(_i._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(_i._dragging=this,this._preventOutline&&Zo(this._element),Go(),fn(),!this._moving)){this.fire("down");var o=n.touches?n.touches[0]:n,c=pc(this._element);this._startPoint=new W(o.clientX,o.clientY),this._startPos=wn(this._element),this._parentScale=qo(c);var f=n.type==="mousedown";oe(document,f?"mousemove":"touchmove",this._onMove,this),oe(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var o=n.touches&&n.touches.length===1?n.touches[0]:n,c=new W(o.clientX,o.clientY)._subtract(this._startPoint);!c.x&&!c.y||Math.abs(c.x)+Math.abs(c.y)<this.options.clickTolerance||(c.x/=this._parentScale.x,c.y/=this._parentScale.y,je(n),this._moved||(this.fire("dragstart"),this._moved=!0,Yt(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Yt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(c),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),_e(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Ce(document.body,"leaflet-dragging"),this._lastTarget&&(Ce(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ie(document,"mousemove touchmove",this._onMove,this),Ie(document,"mouseup touchend touchcancel",this._onUp,this),Wo(),Zs();var o=this._moved&&this._moving;this._moving=!1,_i._dragging=!1,o&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function Ec(n,o,c){var f,y=[1,4,2,8],T,B,q,j,dt,Lt,ee,fe;for(T=0,Lt=n.length;T<Lt;T++)n[T]._code=Di(n[T],o);for(q=0;q<4;q++){for(ee=y[q],f=[],T=0,Lt=n.length,B=Lt-1;T<Lt;B=T++)j=n[T],dt=n[B],j._code&ee?dt._code&ee||(fe=Rr(dt,j,ee,o,c),fe._code=Di(fe,o),f.push(fe)):(dt._code&ee&&(fe=Rr(dt,j,ee,o,c),fe._code=Di(fe,o),f.push(fe)),f.push(j));n=f}return n}function wc(n,o){var c,f,y,T,B,q,j,dt,Lt;if(!n||n.length===0)throw new Error("latlngs not passed");xn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var ee=Y([0,0]),fe=$t(n),tn=fe.getNorthWest().distanceTo(fe.getSouthWest())*fe.getNorthEast().distanceTo(fe.getNorthWest());tn<1700&&(ee=ea(n));var Xe=n.length,yn=[];for(c=0;c<Xe;c++){var an=Y(n[c]);yn.push(o.project(Y([an.lat-ee.lat,an.lng-ee.lng])))}for(q=j=dt=0,c=0,f=Xe-1;c<Xe;f=c++)y=yn[c],T=yn[f],B=y.y*T.x-T.y*y.x,j+=(y.x+T.x)*B,dt+=(y.y+T.y)*B,q+=B*3;q===0?Lt=yn[0]:Lt=[j/q,dt/q];var os=o.unproject(rt(Lt));return Y([os.lat+ee.lat,os.lng+ee.lng])}function ea(n){for(var o=0,c=0,f=0,y=0;y<n.length;y++){var T=Y(n[y]);o+=T.lat,c+=T.lng,f++}return Y([o/f,c/f])}var Ud={__proto__:null,clipPolygon:Ec,polygonCenter:wc,centroid:ea};function Tc(n,o){if(!o||!n.length)return n.slice();var c=o*o;return n=Bd(n,c),n=Fd(n,c),n}function bc(n,o,c){return Math.sqrt(js(n,o,c,!0))}function Od(n,o,c){return js(n,o,c)}function Fd(n,o){var c=n.length,f=typeof Uint8Array<"u"?Uint8Array:Array,y=new f(c);y[0]=y[c-1]=1,na(n,y,o,0,c-1);var T,B=[];for(T=0;T<c;T++)y[T]&&B.push(n[T]);return B}function na(n,o,c,f,y){var T=0,B,q,j;for(q=f+1;q<=y-1;q++)j=js(n[q],n[f],n[y],!0),j>T&&(B=q,T=j);T>c&&(o[B]=1,na(n,o,c,f,B),na(n,o,c,B,y))}function Bd(n,o){for(var c=[n[0]],f=1,y=0,T=n.length;f<T;f++)zd(n[f],n[y])>o&&(c.push(n[f]),y=f);return y<T-1&&c.push(n[T-1]),c}var Ac;function Pc(n,o,c,f,y){var T=f?Ac:Di(n,c),B=Di(o,c),q,j,dt;for(Ac=B;;){if(!(T|B))return[n,o];if(T&B)return!1;q=T||B,j=Rr(n,o,q,c,y),dt=Di(j,c),q===T?(n=j,T=dt):(o=j,B=dt)}}function Rr(n,o,c,f,y){var T=o.x-n.x,B=o.y-n.y,q=f.min,j=f.max,dt,Lt;return c&8?(dt=n.x+T*(j.y-n.y)/B,Lt=j.y):c&4?(dt=n.x+T*(q.y-n.y)/B,Lt=q.y):c&2?(dt=j.x,Lt=n.y+B*(j.x-n.x)/T):c&1&&(dt=q.x,Lt=n.y+B*(q.x-n.x)/T),new W(dt,Lt,y)}function Di(n,o){var c=0;return n.x<o.min.x?c|=1:n.x>o.max.x&&(c|=2),n.y<o.min.y?c|=4:n.y>o.max.y&&(c|=8),c}function zd(n,o){var c=o.x-n.x,f=o.y-n.y;return c*c+f*f}function js(n,o,c,f){var y=o.x,T=o.y,B=c.x-y,q=c.y-T,j=B*B+q*q,dt;return j>0&&(dt=((n.x-y)*B+(n.y-T)*q)/j,dt>1?(y=c.x,T=c.y):dt>0&&(y+=B*dt,T+=q*dt)),B=n.x-y,q=n.y-T,f?B*B+q*q:new W(y,T)}function xn(n){return!A(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function Cc(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),xn(n)}function Rc(n,o){var c,f,y,T,B,q,j,dt;if(!n||n.length===0)throw new Error("latlngs not passed");xn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Lt=Y([0,0]),ee=$t(n),fe=ee.getNorthWest().distanceTo(ee.getSouthWest())*ee.getNorthEast().distanceTo(ee.getNorthWest());fe<1700&&(Lt=ea(n));var tn=n.length,Xe=[];for(c=0;c<tn;c++){var yn=Y(n[c]);Xe.push(o.project(Y([yn.lat-Lt.lat,yn.lng-Lt.lng])))}for(c=0,f=0;c<tn-1;c++)f+=Xe[c].distanceTo(Xe[c+1])/2;if(f===0)dt=Xe[0];else for(c=0,T=0;c<tn-1;c++)if(B=Xe[c],q=Xe[c+1],y=B.distanceTo(q),T+=y,T>f){j=(T-f)/y,dt=[q.x-j*(q.x-B.x),q.y-j*(q.y-B.y)];break}var an=o.unproject(rt(dt));return Y([an.lat+Lt.lat,an.lng+Lt.lng])}var kd={__proto__:null,simplify:Tc,pointToSegmentDistance:bc,closestPointOnSegment:Od,clipSegment:Pc,_getEdgeIntersection:Rr,_getBitCode:Di,_sqClosestPointOnSegment:js,isFlat:xn,_flat:Cc,polylineCenter:Rc},ia={project:function(n){return new W(n.lng,n.lat)},unproject:function(n){return new Ft(n.y,n.x)},bounds:new yt([-180,-90],[180,90])},sa={R:6378137,R_MINOR:6356752314245179e-9,bounds:new yt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var o=Math.PI/180,c=this.R,f=n.lat*o,y=this.R_MINOR/c,T=Math.sqrt(1-y*y),B=T*Math.sin(f),q=Math.tan(Math.PI/4-f/2)/Math.pow((1-B)/(1+B),T/2);return f=-c*Math.log(Math.max(q,1e-10)),new W(n.lng*o*c,f)},unproject:function(n){for(var o=180/Math.PI,c=this.R,f=this.R_MINOR/c,y=Math.sqrt(1-f*f),T=Math.exp(-n.y/c),B=Math.PI/2-2*Math.atan(T),q=0,j=.1,dt;q<15&&Math.abs(j)>1e-7;q++)dt=y*Math.sin(B),dt=Math.pow((1-dt)/(1+dt),y/2),j=Math.PI/2-2*Math.atan(T*dt)-B,B+=j;return new Ft(B*o,n.x*o/c)}},Hd={__proto__:null,LonLat:ia,Mercator:sa,SphericalMercator:Nt},Vd=r({},Rt,{code:"EPSG:3395",projection:sa,transformation:(function(){var n=.5/(Math.PI*sa.R);return xe(n,.5,-n,.5)})()}),Lc=r({},Rt,{code:"EPSG:4326",projection:ia,transformation:xe(1/180,1,-1/180,.5)}),Gd=r({},ht,{projection:ia,transformation:xe(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,o){var c=o.lng-n.lng,f=o.lat-n.lat;return Math.sqrt(c*c+f*f)},infinite:!0});ht.Earth=Rt,ht.EPSG3395=Vd,ht.EPSG3857=F,ht.EPSG900913=ft,ht.EPSG4326=Lc,ht.Simple=Gd;var bn=at.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[u(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[u(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var o=n.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var c=this.getEvents();o.on(c,this),this.once("remove",function(){o.off(c,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});ve.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var o=u(n);return this._layers[o]?this:(this._layers[o]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var o=u(n);return this._layers[o]?(this._loaded&&n.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return u(n)in this._layers},eachLayer:function(n,o){for(var c in this._layers)n.call(o,this._layers[c]);return this},_addLayers:function(n){n=n?A(n)?n:[n]:[];for(var o=0,c=n.length;o<c;o++)this.addLayer(n[o])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[u(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var o=u(n);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,o=-1/0,c=this._getZoomSpan();for(var f in this._zoomBoundLayers){var y=this._zoomBoundLayers[f].options;n=y.minZoom===void 0?n:Math.min(n,y.minZoom),o=y.maxZoom===void 0?o:Math.max(o,y.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=n===1/0?void 0:n,c!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var es=bn.extend({initialize:function(n,o){S(this,o),this._layers={};var c,f;if(n)for(c=0,f=n.length;c<f;c++)this.addLayer(n[c])},addLayer:function(n){var o=this.getLayerId(n);return this._layers[o]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var o=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(n){var o=typeof n=="number"?n:this.getLayerId(n);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var o=Array.prototype.slice.call(arguments,1),c,f;for(c in this._layers)f=this._layers[c],f[n]&&f[n].apply(f,o);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,o){for(var c in this._layers)n.call(o,this._layers[c]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return u(n)}}),Wd=function(n,o){return new es(n,o)},$n=es.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),es.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),es.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new Qt;for(var o in this._layers){var c=this._layers[o];n.extend(c.getBounds?c.getBounds():c.getLatLng())}return n}}),Xd=function(n,o){return new $n(n,o)},ns=it.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){S(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,o){var c=this._getIconUrl(n);if(!c){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(c,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(n,o){var c=this.options,f=c[o+"Size"];typeof f=="number"&&(f=[f,f]);var y=rt(f),T=rt(o==="shadow"&&c.shadowAnchor||c.iconAnchor||y&&y.divideBy(2,!0));n.className="leaflet-marker-"+o+" "+(c.className||""),T&&(n.style.marginLeft=-T.x+"px",n.style.marginTop=-T.y+"px"),y&&(n.style.width=y.x+"px",n.style.height=y.y+"px")},_createImg:function(n,o){return o=o||document.createElement("img"),o.src=n,o},_getIconUrl:function(n){return Vt.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function Zd(n){return new ns(n)}var Js=ns.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof Js.imagePath!="string"&&(Js.imagePath=this._detectIconPath()),(this.options.imagePath||Js.imagePath)+ns.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var o=function(c,f,y){var T=f.exec(c);return T&&T[y]};return n=o(n,/^url\((['"])?(.+)\1\)$/,2),n&&o(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=qt("div","leaflet-default-icon-path",document.body),o=ge(n,"background-image")||ge(n,"backgroundImage");if(document.body.removeChild(n),o=this._stripUrl(o),o)return o;var c=document.querySelector('link[href$="leaflet.css"]');return c?c.href.substring(0,c.href.length-11-1):""}}),Ic=Bn.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new _i(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Yt(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ce(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var o=this._marker,c=o._map,f=this._marker.options.autoPanSpeed,y=this._marker.options.autoPanPadding,T=wn(o._icon),B=c.getPixelBounds(),q=c.getPixelOrigin(),j=Xt(B.min._subtract(q).add(y),B.max._subtract(q).subtract(y));if(!j.contains(T)){var dt=rt((Math.max(j.max.x,T.x)-j.max.x)/(B.max.x-j.max.x)-(Math.min(j.min.x,T.x)-j.min.x)/(B.min.x-j.min.x),(Math.max(j.max.y,T.y)-j.max.y)/(B.max.y-j.max.y)-(Math.min(j.min.y,T.y)-j.min.y)/(B.min.y-j.min.y)).multiplyBy(f);c.panBy(dt,{animate:!1}),this._draggable._newPos._add(dt),this._draggable._startPos._add(dt),_e(o._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=O(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(V(this._panRequest),this._panRequest=O(this._adjustPan.bind(this,n)))},_onDrag:function(n){var o=this._marker,c=o._shadow,f=wn(o._icon),y=o._map.layerPointToLatLng(f);c&&_e(c,f),o._latlng=y,n.latlng=y,n.oldLatLng=this._oldLatLng,o.fire("move",n).fire("drag",n)},_onDragEnd:function(n){V(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),Lr=bn.extend({options:{icon:new Js,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,o){S(this,o),this._latlng=Y(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var o=this._latlng;return this._latlng=Y(n),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),c=n.icon.createIcon(this._icon),f=!1;c!==this._icon&&(this._icon&&this._removeIcon(),f=!0,n.title&&(c.title=n.title),c.tagName==="IMG"&&(c.alt=n.alt||"")),Yt(c,o),n.keyboard&&(c.tabIndex="0",c.setAttribute("role","button")),this._icon=c,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&oe(c,"focus",this._panOnFocus,this);var y=n.icon.createShadow(this._shadow),T=!1;y!==this._shadow&&(this._removeShadow(),T=!0),y&&(Yt(y,o),y.alt=""),this._shadow=y,n.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),y&&T&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ie(this._icon,"focus",this._panOnFocus,this),te(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&te(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&_e(this._icon,n),this._shadow&&_e(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(Yt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Ic)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Ic(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&me(this._icon,n),this._shadow&&me(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var o=this.options.icon.options,c=o.iconSize?rt(o.iconSize):rt(0,0),f=o.iconAnchor?rt(o.iconAnchor):rt(0,0);n.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:c.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function qd(n,o){return new Lr(n,o)}var gi=bn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return S(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Ir=gi.extend({options:{fill:!0,radius:10},initialize:function(n,o){S(this,o),this._latlng=Y(n),this._radius=this.options.radius},setLatLng:function(n){var o=this._latlng;return this._latlng=Y(n),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var o=n&&n.radius||this._radius;return gi.prototype.setStyle.call(this,n),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,o=this._radiusY||n,c=this._clickTolerance(),f=[n+c,o+c];this._pxBounds=new yt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Yd(n,o){return new Ir(n,o)}var ra=Ir.extend({initialize:function(n,o,c){if(typeof o=="number"&&(o=r({},c,{radius:o})),S(this,o),this._latlng=Y(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new Qt(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:gi.prototype.setStyle,_project:function(){var n=this._latlng.lng,o=this._latlng.lat,c=this._map,f=c.options.crs;if(f.distance===Rt.distance){var y=Math.PI/180,T=this._mRadius/Rt.R/y,B=c.project([o+T,n]),q=c.project([o-T,n]),j=B.add(q).divideBy(2),dt=c.unproject(j).lat,Lt=Math.acos((Math.cos(T*y)-Math.sin(o*y)*Math.sin(dt*y))/(Math.cos(o*y)*Math.cos(dt*y)))/y;(isNaN(Lt)||Lt===0)&&(Lt=T/Math.cos(Math.PI/180*o)),this._point=j.subtract(c.getPixelOrigin()),this._radius=isNaN(Lt)?0:j.x-c.project([dt,n-Lt]).x,this._radiusY=j.y-B.y}else{var ee=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=c.latLngToLayerPoint(this._latlng),this._radius=this._point.x-c.latLngToLayerPoint(ee).x}this._updateBounds()}});function Kd(n,o,c){return new ra(n,o,c)}var Qn=gi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,o){S(this,o),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var o=1/0,c=null,f=js,y,T,B=0,q=this._parts.length;B<q;B++)for(var j=this._parts[B],dt=1,Lt=j.length;dt<Lt;dt++){y=j[dt-1],T=j[dt];var ee=f(n,y,T,!0);ee<o&&(o=ee,c=f(n,y,T))}return c&&(c.distance=Math.sqrt(o)),c},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Rc(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,o){return o=o||this._defaultShape(),n=Y(n),o.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new Qt,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return xn(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var o=[],c=xn(n),f=0,y=n.length;f<y;f++)c?(o[f]=Y(n[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(n[f]);return o},_project:function(){var n=new yt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),o=new W(n,n);this._rawPxBounds&&(this._pxBounds=new yt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(n,o,c){var f=n[0]instanceof Ft,y=n.length,T,B;if(f){for(B=[],T=0;T<y;T++)B[T]=this._map.latLngToLayerPoint(n[T]),c.extend(B[T]);o.push(B)}else for(T=0;T<y;T++)this._projectLatlngs(n[T],o,c)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,c,f,y,T,B,q,j;for(c=0,y=0,T=this._rings.length;c<T;c++)for(j=this._rings[c],f=0,B=j.length;f<B-1;f++)q=Pc(j[f],j[f+1],n,f,!0),q&&(o[y]=o[y]||[],o[y].push(q[0]),(q[1]!==j[f+1]||f===B-2)&&(o[y].push(q[1]),y++))}},_simplifyPoints:function(){for(var n=this._parts,o=this.options.smoothFactor,c=0,f=n.length;c<f;c++)n[c]=Tc(n[c],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,o){var c,f,y,T,B,q,j=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(c=0,T=this._parts.length;c<T;c++)for(q=this._parts[c],f=0,B=q.length,y=B-1;f<B;y=f++)if(!(!o&&f===0)&&bc(n,q[y],q[f])<=j)return!0;return!1}});function jd(n,o){return new Qn(n,o)}Qn._flat=Cc;var is=Qn.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return wc(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var o=Qn.prototype._convertLatLngs.call(this,n),c=o.length;return c>=2&&o[0]instanceof Ft&&o[0].equals(o[c-1])&&o.pop(),o},_setLatLngs:function(n){Qn.prototype._setLatLngs.call(this,n),xn(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return xn(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,o=this.options.weight,c=new W(o,o);if(n=new yt(n.min.subtract(c),n.max.add(c)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,y=this._rings.length,T;f<y;f++)T=Ec(this._rings[f],n,!0),T.length&&this._parts.push(T)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var o=!1,c,f,y,T,B,q,j,dt;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(T=0,j=this._parts.length;T<j;T++)for(c=this._parts[T],B=0,dt=c.length,q=dt-1;B<dt;q=B++)f=c[B],y=c[q],f.y>n.y!=y.y>n.y&&n.x<(y.x-f.x)*(n.y-f.y)/(y.y-f.y)+f.x&&(o=!o);return o||Qn.prototype._containsPoint.call(this,n,!0)}});function Jd(n,o){return new is(n,o)}var ti=$n.extend({initialize:function(n,o){S(this,o),this._layers={},n&&this.addData(n)},addData:function(n){var o=A(n)?n:n.features,c,f,y;if(o){for(c=0,f=o.length;c<f;c++)y=o[c],(y.geometries||y.geometry||y.features||y.coordinates)&&this.addData(y);return this}var T=this.options;if(T.filter&&!T.filter(n))return this;var B=Dr(n,T);return B?(B.feature=Or(n),B.defaultOptions=B.options,this.resetStyle(B),T.onEachFeature&&T.onEachFeature(n,B),this.addLayer(B)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=r({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(o){this._setLayerStyle(o,n)},this)},_setLayerStyle:function(n,o){n.setStyle&&(typeof o=="function"&&(o=o(n.feature)),n.setStyle(o))}});function Dr(n,o){var c=n.type==="Feature"?n.geometry:n,f=c?c.coordinates:null,y=[],T=o&&o.pointToLayer,B=o&&o.coordsToLatLng||oa,q,j,dt,Lt;if(!f&&!c)return null;switch(c.type){case"Point":return q=B(f),Dc(T,n,q,o);case"MultiPoint":for(dt=0,Lt=f.length;dt<Lt;dt++)q=B(f[dt]),y.push(Dc(T,n,q,o));return new $n(y);case"LineString":case"MultiLineString":return j=Nr(f,c.type==="LineString"?0:1,B),new Qn(j,o);case"Polygon":case"MultiPolygon":return j=Nr(f,c.type==="Polygon"?1:2,B),new is(j,o);case"GeometryCollection":for(dt=0,Lt=c.geometries.length;dt<Lt;dt++){var ee=Dr({geometry:c.geometries[dt],type:"Feature",properties:n.properties},o);ee&&y.push(ee)}return new $n(y);case"FeatureCollection":for(dt=0,Lt=c.features.length;dt<Lt;dt++){var fe=Dr(c.features[dt],o);fe&&y.push(fe)}return new $n(y);default:throw new Error("Invalid GeoJSON object.")}}function Dc(n,o,c,f){return n?n(o,c):new Lr(c,f&&f.markersInheritOptions&&f)}function oa(n){return new Ft(n[1],n[0],n[2])}function Nr(n,o,c){for(var f=[],y=0,T=n.length,B;y<T;y++)B=o?Nr(n[y],o-1,c):(c||oa)(n[y]),f.push(B);return f}function aa(n,o){return n=Y(n),n.alt!==void 0?[_(n.lng,o),_(n.lat,o),_(n.alt,o)]:[_(n.lng,o),_(n.lat,o)]}function Ur(n,o,c,f){for(var y=[],T=0,B=n.length;T<B;T++)y.push(o?Ur(n[T],xn(n[T])?0:o-1,c,f):aa(n[T],f));return!o&&c&&y.length>0&&y.push(y[0].slice()),y}function ss(n,o){return n.feature?r({},n.feature,{geometry:o}):Or(o)}function Or(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var la={toGeoJSON:function(n){return ss(this,{type:"Point",coordinates:aa(this.getLatLng(),n)})}};Lr.include(la),ra.include(la),Ir.include(la),Qn.include({toGeoJSON:function(n){var o=!xn(this._latlngs),c=Ur(this._latlngs,o?1:0,!1,n);return ss(this,{type:(o?"Multi":"")+"LineString",coordinates:c})}}),is.include({toGeoJSON:function(n){var o=!xn(this._latlngs),c=o&&!xn(this._latlngs[0]),f=Ur(this._latlngs,c?2:o?1:0,!0,n);return o||(f=[f]),ss(this,{type:(c?"Multi":"")+"Polygon",coordinates:f})}}),es.include({toMultiPoint:function(n){var o=[];return this.eachLayer(function(c){o.push(c.toGeoJSON(n).geometry.coordinates)}),ss(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(n){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(n);var c=o==="GeometryCollection",f=[];return this.eachLayer(function(y){if(y.toGeoJSON){var T=y.toGeoJSON(n);if(c)f.push(T.geometry);else{var B=Or(T);B.type==="FeatureCollection"?f.push.apply(f,B.features):f.push(B)}}}),c?ss(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function Nc(n,o){return new ti(n,o)}var $d=Nc,Fr=bn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,o,c){this._url=n,this._bounds=$t(o),S(this,c)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Yt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){te(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&Wt(this._image),this},bringToBack:function(){return this._map&&Ae(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=$t(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",o=this._image=n?this._url:qt("img");if(Yt(o,"leaflet-image-layer"),this._zoomAnimated&&Yt(o,"leaflet-zoom-animated"),this.options.className&&Yt(o,this.options.className),o.onselectstart=m,o.onmousemove=m,o.onload=l(this.fire,this,"load"),o.onerror=l(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(n){var o=this._map.getZoomScale(n.zoom),c=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;Oe(this._image,c,o)},_reset:function(){var n=this._image,o=new yt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),c=o.getSize();_e(n,o.min),n.style.width=c.x+"px",n.style.height=c.y+"px"},_updateOpacity:function(){me(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Qd=function(n,o,c){return new Fr(n,o,c)},Uc=Fr.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",o=this._image=n?this._url:qt("video");if(Yt(o,"leaflet-image-layer"),this._zoomAnimated&&Yt(o,"leaflet-zoom-animated"),this.options.className&&Yt(o,this.options.className),o.onselectstart=m,o.onmousemove=m,o.onloadeddata=l(this.fire,this,"load"),n){for(var c=o.getElementsByTagName("source"),f=[],y=0;y<c.length;y++)f.push(c[y].src);this._url=c.length>0?f:[o.src];return}A(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var T=0;T<this._url.length;T++){var B=qt("source");B.src=this._url[T],o.appendChild(B)}}});function tf(n,o,c){return new Uc(n,o,c)}var Oc=Fr.extend({_initImage:function(){var n=this._image=this._url;Yt(n,"leaflet-image-layer"),this._zoomAnimated&&Yt(n,"leaflet-zoom-animated"),this.options.className&&Yt(n,this.options.className),n.onselectstart=m,n.onmousemove=m}});function ef(n,o,c){return new Oc(n,o,c)}var zn=bn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,o){n&&(n instanceof Ft||A(n))?(this._latlng=Y(n),S(this,o)):(S(this,n),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&me(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&me(this._container,1),this.bringToFront(),this.options.interactive&&(Yt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(me(this._container,0),this._removeTimeout=setTimeout(l(te,void 0,this._container),200)):te(this._container),this.options.interactive&&(Ce(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=Y(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Wt(this._container),this},bringToBack:function(){return this._map&&Ae(this._container),this},_prepareOpen:function(n){var o=this._source;if(!o._map)return!1;if(o instanceof $n){o=null;var c=this._source._layers;for(var f in c)if(c[f]._map){o=c[f];break}if(!o)return!1;this._source=o}if(!n)if(o.getCenter)n=o.getCenter();else if(o.getLatLng)n=o.getLatLng();else if(o.getBounds)n=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")n.innerHTML=o;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),o=rt(this.options.offset),c=this._getAnchor();this._zoomAnimated?_e(this._container,n.add(c)):o=o.add(n).add(c);var f=this._containerBottom=-o.y,y=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=y+"px"}},_getAnchor:function(){return[0,0]}});ve.include({_initOverlay:function(n,o,c,f){var y=o;return y instanceof n||(y=new n(f).setContent(o)),c&&y.setLatLng(c),y}}),bn.include({_initOverlay:function(n,o,c,f){var y=c;return y instanceof n?(S(y,f),y._source=this):(y=o&&!f?o:new n(f,this),y.setContent(c)),y}});var Br=zn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,zn.prototype.openOn.call(this,n)},onAdd:function(n){zn.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof gi||this._source.on("preclick",Li))},onRemove:function(n){zn.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof gi||this._source.off("preclick",Li))},getEvents:function(){var n=zn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",o=this._container=qt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),c=this._wrapper=qt("div",n+"-content-wrapper",o);if(this._contentNode=qt("div",n+"-content",c),Ys(o),Jo(this._contentNode),oe(o,"contextmenu",Li),this._tipContainer=qt("div",n+"-tip-container",o),this._tip=qt("div",n+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=qt("a",n+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',oe(f,"click",function(y){je(y),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,o=n.style;o.width="",o.whiteSpace="nowrap";var c=n.offsetWidth;c=Math.min(c,this.options.maxWidth),c=Math.max(c,this.options.minWidth),o.width=c+1+"px",o.whiteSpace="",o.height="";var f=n.offsetHeight,y=this.options.maxHeight,T="leaflet-popup-scrolled";y&&f>y?(o.height=y+"px",Yt(n,T)):Ce(n,T),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),c=this._getAnchor();_e(this._container,o.add(c))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,o=parseInt(ge(this._container,"marginBottom"),10)||0,c=this._container.offsetHeight+o,f=this._containerWidth,y=new W(this._containerLeft,-c-this._containerBottom);y._add(wn(this._container));var T=n.layerPointToContainerPoint(y),B=rt(this.options.autoPanPadding),q=rt(this.options.autoPanPaddingTopLeft||B),j=rt(this.options.autoPanPaddingBottomRight||B),dt=n.getSize(),Lt=0,ee=0;T.x+f+j.x>dt.x&&(Lt=T.x+f-dt.x+j.x),T.x-Lt-q.x<0&&(Lt=T.x-q.x),T.y+c+j.y>dt.y&&(ee=T.y+c-dt.y+j.y),T.y-ee-q.y<0&&(ee=T.y-q.y),(Lt||ee)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([Lt,ee]))}},_getAnchor:function(){return rt(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),nf=function(n,o){return new Br(n,o)};ve.mergeOptions({closePopupOnClick:!0}),ve.include({openPopup:function(n,o,c){return this._initOverlay(Br,n,o,c).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),bn.include({bindPopup:function(n,o){return this._popup=this._initOverlay(Br,this._popup,n,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof $n||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){Ii(n);var o=n.layer||n.target;if(this._popup._source===o&&!(o instanceof gi)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=o,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var zr=zn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){zn.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){zn.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=zn.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",o=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=qt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var o,c,f=this._map,y=this._container,T=f.latLngToContainerPoint(f.getCenter()),B=f.layerPointToContainerPoint(n),q=this.options.direction,j=y.offsetWidth,dt=y.offsetHeight,Lt=rt(this.options.offset),ee=this._getAnchor();q==="top"?(o=j/2,c=dt):q==="bottom"?(o=j/2,c=0):q==="center"?(o=j/2,c=dt/2):q==="right"?(o=0,c=dt/2):q==="left"?(o=j,c=dt/2):B.x<T.x?(q="right",o=0,c=dt/2):(q="left",o=j+(Lt.x+ee.x)*2,c=dt/2),n=n.subtract(rt(o,c,!0)).add(Lt).add(ee),Ce(y,"leaflet-tooltip-right"),Ce(y,"leaflet-tooltip-left"),Ce(y,"leaflet-tooltip-top"),Ce(y,"leaflet-tooltip-bottom"),Yt(y,"leaflet-tooltip-"+q),_e(y,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&me(this._container,n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(o)},_getAnchor:function(){return rt(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),sf=function(n,o){return new zr(n,o)};ve.include({openTooltip:function(n,o,c){return this._initOverlay(zr,n,o,c).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),bn.include({bindTooltip:function(n,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(zr,this._tooltip,n,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var o=n?"off":"on",c={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?c.add=this._openTooltip:(c.mouseover=this._openTooltip,c.mouseout=this.closeTooltip,c.click=this._openTooltip,this._map?this._addFocusListeners():c.add=this._addFocusListeners),this._tooltip.options.sticky&&(c.mousemove=this._moveTooltip),this[o](c),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof $n||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&(oe(o,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),oe(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var o=n.latlng,c,f;this._tooltip.options.sticky&&n.originalEvent&&(c=this._map.mouseEventToContainerPoint(n.originalEvent),f=this._map.containerPointToLayerPoint(c),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var Fc=ns.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var o=n&&n.tagName==="DIV"?n:document.createElement("div"),c=this.options;if(c.html instanceof Element?(Me(o),o.appendChild(c.html)):o.innerHTML=c.html!==!1?c.html:"",c.bgPos){var f=rt(c.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function rf(n){return new Fc(n)}ns.Default=Js;var $s=bn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Vt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){S(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),te(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Wt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Ae(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=d(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof W?n:new W(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var o=this.getPane().children,c=-n(-1/0,1/0),f=0,y=o.length,T;f<y;f++)T=o[f].style.zIndex,o[f]!==this._container&&T&&(c=n(c,+T));isFinite(c)&&(this.options.zIndex=c+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Vt.ielt9){me(this._container,this.options.opacity);var n=+new Date,o=!1,c=!1;for(var f in this._tiles){var y=this._tiles[f];if(!(!y.current||!y.loaded)){var T=Math.min(1,(n-y.loaded)/200);me(y.el,T),T<1?o=!0:(y.active?c=!0:this._onOpaqueTile(y),y.active=!0)}}c&&!this._noPrune&&this._pruneTiles(),o&&(V(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this))}},_onOpaqueTile:m,_initContainer:function(){this._container||(this._container=qt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,o=this.options.maxZoom;if(n!==void 0){for(var c in this._levels)c=Number(c),this._levels[c].el.children.length||c===n?(this._levels[c].el.style.zIndex=o-Math.abs(n-c),this._onUpdateLevel(c)):(te(this._levels[c].el),this._removeTilesAtZoom(c),this._onRemoveLevel(c),delete this._levels[c]);var f=this._levels[n],y=this._map;return f||(f=this._levels[n]={},f.el=qt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=y.project(y.unproject(y.getPixelOrigin()),n).round(),f.zoom=n,this._setZoomTransform(f,y.getCenter(),y.getZoom()),m(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:m,_onRemoveLevel:m,_onCreateLevel:m,_pruneTiles:function(){if(this._map){var n,o,c=this._map.getZoom();if(c>this.options.maxZoom||c<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)o=this._tiles[n],o.retain=o.current;for(n in this._tiles)if(o=this._tiles[n],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var o in this._tiles)this._tiles[o].coords.z===n&&this._removeTile(o)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)te(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,o,c,f){var y=Math.floor(n/2),T=Math.floor(o/2),B=c-1,q=new W(+y,+T);q.z=+B;var j=this._tileCoordsToKey(q),dt=this._tiles[j];return dt&&dt.active?(dt.retain=!0,!0):(dt&&dt.loaded&&(dt.retain=!0),B>f?this._retainParent(y,T,B,f):!1)},_retainChildren:function(n,o,c,f){for(var y=2*n;y<2*n+2;y++)for(var T=2*o;T<2*o+2;T++){var B=new W(y,T);B.z=c+1;var q=this._tileCoordsToKey(B),j=this._tiles[q];if(j&&j.active){j.retain=!0;continue}else j&&j.loaded&&(j.retain=!0);c+1<f&&this._retainChildren(y,T,c+1,f)}},_resetView:function(n){var o=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var o=this.options;return o.minNativeZoom!==void 0&&n<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<n?o.maxNativeZoom:n},_setView:function(n,o,c,f){var y=Math.round(o);this.options.maxZoom!==void 0&&y>this.options.maxZoom||this.options.minZoom!==void 0&&y<this.options.minZoom?y=void 0:y=this._clampZoom(y);var T=this.options.updateWhenZooming&&y!==this._tileZoom;(!f||T)&&(this._tileZoom=y,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),y!==void 0&&this._update(n),c||this._pruneTiles(),this._noPrune=!!c),this._setZoomTransforms(n,o)},_setZoomTransforms:function(n,o){for(var c in this._levels)this._setZoomTransform(this._levels[c],n,o)},_setZoomTransform:function(n,o,c){var f=this._map.getZoomScale(c,n.zoom),y=n.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,c)).round();Vt.any3d?Oe(n.el,y,f):_e(n.el,y)},_resetGrid:function(){var n=this._map,o=n.options.crs,c=this._tileSize=this.getTileSize(),f=this._tileZoom,y=this._map.getPixelWorldBounds(this._tileZoom);y&&(this._globalTileRange=this._pxBoundsToTileRange(y)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,o.wrapLng[0]],f).x/c.x),Math.ceil(n.project([0,o.wrapLng[1]],f).x/c.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([o.wrapLat[0],0],f).y/c.x),Math.ceil(n.project([o.wrapLat[1],0],f).y/c.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var o=this._map,c=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(c,this._tileZoom),y=o.project(n,this._tileZoom).floor(),T=o.getSize().divideBy(f*2);return new yt(y.subtract(T),y.add(T))},_update:function(n){var o=this._map;if(o){var c=this._clampZoom(o.getZoom());if(n===void 0&&(n=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(n),y=this._pxBoundsToTileRange(f),T=y.getCenter(),B=[],q=this.options.keepBuffer,j=new yt(y.getBottomLeft().subtract([q,-q]),y.getTopRight().add([q,-q]));if(!(isFinite(y.min.x)&&isFinite(y.min.y)&&isFinite(y.max.x)&&isFinite(y.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var dt in this._tiles){var Lt=this._tiles[dt].coords;(Lt.z!==this._tileZoom||!j.contains(new W(Lt.x,Lt.y)))&&(this._tiles[dt].current=!1)}if(Math.abs(c-this._tileZoom)>1){this._setView(n,c);return}for(var ee=y.min.y;ee<=y.max.y;ee++)for(var fe=y.min.x;fe<=y.max.x;fe++){var tn=new W(fe,ee);if(tn.z=this._tileZoom,!!this._isValidTile(tn)){var Xe=this._tiles[this._tileCoordsToKey(tn)];Xe?Xe.current=!0:B.push(tn)}}if(B.sort(function(an,os){return an.distanceTo(T)-os.distanceTo(T)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var yn=document.createDocumentFragment();for(fe=0;fe<B.length;fe++)this._addTile(B[fe],yn);this._level.el.appendChild(yn)}}}},_isValidTile:function(n){var o=this._map.options.crs;if(!o.infinite){var c=this._globalTileRange;if(!o.wrapLng&&(n.x<c.min.x||n.x>c.max.x)||!o.wrapLat&&(n.y<c.min.y||n.y>c.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(n);return $t(this.options.bounds).overlaps(f)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var o=this._map,c=this.getTileSize(),f=n.scaleBy(c),y=f.add(c),T=o.unproject(f,n.z),B=o.unproject(y,n.z);return[T,B]},_tileCoordsToBounds:function(n){var o=this._tileCoordsToNwSe(n),c=new Qt(o[0],o[1]);return this.options.noWrap||(c=this._map.wrapLatLngBounds(c)),c},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var o=n.split(":"),c=new W(+o[0],+o[1]);return c.z=+o[2],c},_removeTile:function(n){var o=this._tiles[n];o&&(te(o.el),delete this._tiles[n],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Yt(n,"leaflet-tile");var o=this.getTileSize();n.style.width=o.x+"px",n.style.height=o.y+"px",n.onselectstart=m,n.onmousemove=m,Vt.ielt9&&this.options.opacity<1&&me(n,this.options.opacity)},_addTile:function(n,o){var c=this._getTilePos(n),f=this._tileCoordsToKey(n),y=this.createTile(this._wrapCoords(n),l(this._tileReady,this,n));this._initTile(y),this.createTile.length<2&&O(l(this._tileReady,this,n,null,y)),_e(y,c),this._tiles[f]={el:y,coords:n,current:!0},o.appendChild(y),this.fire("tileloadstart",{tile:y,coords:n})},_tileReady:function(n,o,c){o&&this.fire("tileerror",{error:o,tile:c,coords:n});var f=this._tileCoordsToKey(n);c=this._tiles[f],c&&(c.loaded=+new Date,this._map._fadeAnimated?(me(c.el,0),V(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this)):(c.active=!0,this._pruneTiles()),o||(Yt(c.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:c.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Vt.ielt9||!this._map._fadeAnimated?O(this._pruneTiles,this):setTimeout(l(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var o=new W(this._wrapX?p(n.x,this._wrapX):n.x,this._wrapY?p(n.y,this._wrapY):n.y);return o.z=n.z,o},_pxBoundsToTileRange:function(n){var o=this.getTileSize();return new yt(n.min.unscaleBy(o).floor(),n.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function of(n){return new $s(n)}var rs=$s.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,o){this._url=n,o=S(this,o),o.detectRetina&&Vt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,o){return this._url===n&&o===void 0&&(o=!0),this._url=n,o||this.redraw(),this},createTile:function(n,o){var c=document.createElement("img");return oe(c,"load",l(this._tileOnLoad,this,o,c)),oe(c,"error",l(this._tileOnError,this,o,c)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(c.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(c.referrerPolicy=this.options.referrerPolicy),c.alt="",c.src=this.getTileUrl(n),c},getTileUrl:function(n){var o={r:Vt.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var c=this._globalTileRange.max.y-n.y;this.options.tms&&(o.y=c),o["-y"]=c}return P(this._url,r(o,this.options))},_tileOnLoad:function(n,o){Vt.ielt9?setTimeout(l(n,this,null,o),0):n(null,o)},_tileOnError:function(n,o,c){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),n(c,o)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,o=this.options.maxZoom,c=this.options.zoomReverse,f=this.options.zoomOffset;return c&&(n=o-n),n+f},_getSubdomain:function(n){var o=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var n,o;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(o=this._tiles[n].el,o.onload=m,o.onerror=m,!o.complete)){o.src=D;var c=this._tiles[n].coords;te(o),delete this._tiles[n],this.fire("tileabort",{tile:o,coords:c})}},_removeTile:function(n){var o=this._tiles[n];if(o)return o.el.setAttribute("src",D),$s.prototype._removeTile.call(this,n)},_tileReady:function(n,o,c){if(!(!this._map||c&&c.getAttribute("src")===D))return $s.prototype._tileReady.call(this,n,o,c)}});function Bc(n,o){return new rs(n,o)}var zc=rs.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,o){this._url=n;var c=r({},this.defaultWmsParams);for(var f in o)f in this.options||(c[f]=o[f]);o=S(this,o);var y=o.detectRetina&&Vt.retina?2:1,T=this.getTileSize();c.width=T.x*y,c.height=T.y*y,this.wmsParams=c},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,rs.prototype.onAdd.call(this,n)},getTileUrl:function(n){var o=this._tileCoordsToNwSe(n),c=this._crs,f=Xt(c.project(o[0]),c.project(o[1])),y=f.min,T=f.max,B=(this._wmsVersion>=1.3&&this._crs===Lc?[y.y,y.x,T.y,T.x]:[y.x,y.y,T.x,T.y]).join(","),q=rs.prototype.getTileUrl.call(this,n);return q+v(this.wmsParams,q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(n,o){return r(this.wmsParams,n),o||this.redraw(),this}});function af(n,o){return new zc(n,o)}rs.WMS=zc,Bc.wms=af;var ei=bn.extend({options:{padding:.1},initialize:function(n){S(this,n),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Yt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,o){var c=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),y=this._map.project(this._center,o),T=f.multiplyBy(-c).add(y).subtract(this._map._getNewPixelOrigin(n,o));Vt.any3d?Oe(this._container,T,c):_e(this._container,T)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,o=this._map.getSize(),c=this._map.containerPointToLayerPoint(o.multiplyBy(-n)).round();this._bounds=new yt(c,c.add(o.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),kc=ei.extend({options:{tolerance:0},getEvents:function(){var n=ei.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){ei.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");oe(n,"mousemove",this._onMouseMove,this),oe(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),oe(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){V(this._redrawRequest),delete this._ctx,te(this._container),Ie(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var o in this._layers)n=this._layers[o],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){ei.prototype._update.call(this);var n=this._bounds,o=this._container,c=n.getSize(),f=Vt.retina?2:1;_e(o,n.min),o.width=f*c.x,o.height=f*c.y,o.style.width=c.x+"px",o.style.height=c.y+"px",Vt.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){ei.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[u(n)]=n;var o=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var o=n._order,c=o.next,f=o.prev;c?c.prev=f:this._drawLast=f,f?f.next=c:this._drawFirst=c,delete n._order,delete this._layers[u(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var o=n.options.dashArray.split(/[, ]+/),c=[],f,y;for(y=0;y<o.length;y++){if(f=Number(o[y]),isNaN(f))return;c.push(f)}n.options._dashArray=c}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||O(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var o=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new yt,this._redrawBounds.extend(n._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(n._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var o=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,o=this._redrawBounds;if(this._ctx.save(),o){var c=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,c.x,c.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)n=f.layer,(!o||n._pxBounds&&n._pxBounds.intersects(o))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,o){if(this._drawing){var c,f,y,T,B=n._parts,q=B.length,j=this._ctx;if(q){for(j.beginPath(),c=0;c<q;c++){for(f=0,y=B[c].length;f<y;f++)T=B[c][f],j[f?"lineTo":"moveTo"](T.x,T.y);o&&j.closePath()}this._fillStroke(j,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var o=n._point,c=this._ctx,f=Math.max(Math.round(n._radius),1),y=(Math.max(Math.round(n._radiusY),1)||f)/f;y!==1&&(c.save(),c.scale(1,y)),c.beginPath(),c.arc(o.x,o.y/y,f,0,Math.PI*2,!1),y!==1&&c.restore(),this._fillStroke(c,n)}},_fillStroke:function(n,o){var c=o.options;c.fill&&(n.globalAlpha=c.fillOpacity,n.fillStyle=c.fillColor||c.color,n.fill(c.fillRule||"evenodd")),c.stroke&&c.weight!==0&&(n.setLineDash&&n.setLineDash(o.options&&o.options._dashArray||[]),n.globalAlpha=c.opacity,n.lineWidth=c.weight,n.strokeStyle=c.color,n.lineCap=c.lineCap,n.lineJoin=c.lineJoin,n.stroke())},_onClick:function(n){for(var o=this._map.mouseEventToLayerPoint(n),c,f,y=this._drawFirst;y;y=y.next)c=y.layer,c.options.interactive&&c._containsPoint(o)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(c))&&(f=c);this._fireEvent(f?[f]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,o)}},_handleMouseOut:function(n){var o=this._hoveredLayer;o&&(Ce(this._container,"leaflet-interactive"),this._fireEvent([o],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,o){if(!this._mouseHoverThrottled){for(var c,f,y=this._drawFirst;y;y=y.next)c=y.layer,c.options.interactive&&c._containsPoint(o)&&(f=c);f!==this._hoveredLayer&&(this._handleMouseOut(n),f&&(Yt(this._container,"leaflet-interactive"),this._fireEvent([f],n,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(l(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,o,c){this._map._fireDOMEvent(o,c||o.type,n)},_bringToFront:function(n){var o=n._order;if(o){var c=o.next,f=o.prev;if(c)c.prev=f;else return;f?f.next=c:c&&(this._drawFirst=c),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(n)}},_bringToBack:function(n){var o=n._order;if(o){var c=o.next,f=o.prev;if(f)f.next=c;else return;c?c.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(n)}}});function Hc(n){return Vt.canvas?new kc(n):null}var Qs=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),lf={_initContainer:function(){this._container=qt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(ei.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var o=n._container=Qs("shape");Yt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",n._path=Qs("path"),o.appendChild(n._path),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){var o=n._container;this._container.appendChild(o),n.options.interactive&&n.addInteractiveTarget(o)},_removePath:function(n){var o=n._container;te(o),n.removeInteractiveTarget(o),delete this._layers[u(n)]},_updateStyle:function(n){var o=n._stroke,c=n._fill,f=n.options,y=n._container;y.stroked=!!f.stroke,y.filled=!!f.fill,f.stroke?(o||(o=n._stroke=Qs("stroke")),y.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=A(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(y.removeChild(o),n._stroke=null),f.fill?(c||(c=n._fill=Qs("fill")),y.appendChild(c),c.color=f.fillColor||f.color,c.opacity=f.fillOpacity):c&&(y.removeChild(c),n._fill=null)},_updateCircle:function(n){var o=n._point.round(),c=Math.round(n._radius),f=Math.round(n._radiusY||c);this._setPath(n,n._empty()?"M0 0":"AL "+o.x+","+o.y+" "+c+","+f+" 0,"+65535*360)},_setPath:function(n,o){n._path.v=o},_bringToFront:function(n){Wt(n._container)},_bringToBack:function(n){Ae(n._container)}},kr=Vt.vml?Qs:lt,tr=ei.extend({_initContainer:function(){this._container=kr("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=kr("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){te(this._container),Ie(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){ei.prototype._update.call(this);var n=this._bounds,o=n.getSize(),c=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,c.setAttribute("width",o.x),c.setAttribute("height",o.y)),_e(c,n.min),c.setAttribute("viewBox",[n.min.x,n.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(n){var o=n._path=kr("path");n.options.className&&Yt(o,n.options.className),n.options.interactive&&Yt(o,"leaflet-interactive"),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){te(n._path),n.removeInteractiveTarget(n._path),delete this._layers[u(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var o=n._path,c=n.options;o&&(c.stroke?(o.setAttribute("stroke",c.color),o.setAttribute("stroke-opacity",c.opacity),o.setAttribute("stroke-width",c.weight),o.setAttribute("stroke-linecap",c.lineCap),o.setAttribute("stroke-linejoin",c.lineJoin),c.dashArray?o.setAttribute("stroke-dasharray",c.dashArray):o.removeAttribute("stroke-dasharray"),c.dashOffset?o.setAttribute("stroke-dashoffset",c.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),c.fill?(o.setAttribute("fill",c.fillColor||c.color),o.setAttribute("fill-opacity",c.fillOpacity),o.setAttribute("fill-rule",c.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(n,o){this._setPath(n,ot(n._parts,o))},_updateCircle:function(n){var o=n._point,c=Math.max(Math.round(n._radius),1),f=Math.max(Math.round(n._radiusY),1)||c,y="a"+c+","+f+" 0 1,0 ",T=n._empty()?"M0 0":"M"+(o.x-c)+","+o.y+y+c*2+",0 "+y+-c*2+",0 ";this._setPath(n,T)},_setPath:function(n,o){n._path.setAttribute("d",o)},_bringToFront:function(n){Wt(n._path)},_bringToBack:function(n){Ae(n._path)}});Vt.vml&&tr.include(lf);function Vc(n){return Vt.svg||Vt.vml?new tr(n):null}ve.include({getRenderer:function(n){var o=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var o=this._paneRenderers[n];return o===void 0&&(o=this._createRenderer({pane:n}),this._paneRenderers[n]=o),o},_createRenderer:function(n){return this.options.preferCanvas&&Hc(n)||Vc(n)}});var Gc=is.extend({initialize:function(n,o){is.prototype.initialize.call(this,this._boundsToLatLngs(n),o)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=$t(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function cf(n,o){return new Gc(n,o)}tr.create=kr,tr.pointsToPath=ot,ti.geometryToLayer=Dr,ti.coordsToLatLng=oa,ti.coordsToLatLngs=Nr,ti.latLngToCoords=aa,ti.latLngsToCoords=Ur,ti.getFeature=ss,ti.asFeature=Or,ve.mergeOptions({boxZoom:!0});var Wc=Bn.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){oe(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ie(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){te(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),fn(),Go(),this._startPoint=this._map.mouseEventToContainerPoint(n),oe(document,{contextmenu:Ii,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=qt("div","leaflet-zoom-box",this._container),Yt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var o=new yt(this._point,this._startPoint),c=o.getSize();_e(this._box,o.min),this._box.style.width=c.x+"px",this._box.style.height=c.y+"px"},_finish:function(){this._moved&&(te(this._box),Ce(this._container,"leaflet-crosshair")),Zs(),Wo(),Ie(document,{contextmenu:Ii,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(l(this._resetState,this),0);var o=new Qt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});ve.addInitHook("addHandler","boxZoom",Wc),ve.mergeOptions({doubleClickZoom:!0});var Xc=Bn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var o=this._map,c=o.getZoom(),f=o.options.zoomDelta,y=n.originalEvent.shiftKey?c-f:c+f;o.options.doubleClickZoom==="center"?o.setZoom(y):o.setZoomAround(n.containerPoint,y)}});ve.addInitHook("addHandler","doubleClickZoom",Xc),ve.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Zc=Bn.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new _i(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Yt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ce(this._map._container,"leaflet-grab"),Ce(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=$t(this._map.options.maxBounds);this._offsetLimit=Xt(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var o=this._lastTime=+new Date,c=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(c),this._times.push(o),this._prunePositions(o)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,o){return n-(n-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;n.x<o.min.x&&(n.x=this._viscousLimit(n.x,o.min.x)),n.y<o.min.y&&(n.y=this._viscousLimit(n.y,o.min.y)),n.x>o.max.x&&(n.x=this._viscousLimit(n.x,o.max.x)),n.y>o.max.y&&(n.y=this._viscousLimit(n.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,o=Math.round(n/2),c=this._initialWorldOffset,f=this._draggable._newPos.x,y=(f-o+c)%n+o-c,T=(f+o+c)%n-o-c,B=Math.abs(y+c)<Math.abs(T+c)?y:T;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(n){var o=this._map,c=o.options,f=!c.inertia||n.noInertia||this._times.length<2;if(o.fire("dragend",n),f)o.fire("moveend");else{this._prunePositions(+new Date);var y=this._lastPos.subtract(this._positions[0]),T=(this._lastTime-this._times[0])/1e3,B=c.easeLinearity,q=y.multiplyBy(B/T),j=q.distanceTo([0,0]),dt=Math.min(c.inertiaMaxSpeed,j),Lt=q.multiplyBy(dt/j),ee=dt/(c.inertiaDeceleration*B),fe=Lt.multiplyBy(-ee/2).round();!fe.x&&!fe.y?o.fire("moveend"):(fe=o._limitOffset(fe,o.options.maxBounds),O(function(){o.panBy(fe,{duration:ee,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});ve.addInitHook("addHandler","dragging",Zc),ve.mergeOptions({keyboard:!0,keyboardPanDelta:80});var qc=Bn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),oe(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ie(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,o=document.documentElement,c=n.scrollTop||o.scrollTop,f=n.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,c)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var o=this._panKeys={},c=this.keyCodes,f,y;for(f=0,y=c.left.length;f<y;f++)o[c.left[f]]=[-1*n,0];for(f=0,y=c.right.length;f<y;f++)o[c.right[f]]=[n,0];for(f=0,y=c.down.length;f<y;f++)o[c.down[f]]=[0,n];for(f=0,y=c.up.length;f<y;f++)o[c.up[f]]=[0,-1*n]},_setZoomDelta:function(n){var o=this._zoomKeys={},c=this.keyCodes,f,y;for(f=0,y=c.zoomIn.length;f<y;f++)o[c.zoomIn[f]]=n;for(f=0,y=c.zoomOut.length;f<y;f++)o[c.zoomOut[f]]=-n},_addHooks:function(){oe(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ie(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var o=n.keyCode,c=this._map,f;if(o in this._panKeys){if(!c._panAnim||!c._panAnim._inProgress)if(f=this._panKeys[o],n.shiftKey&&(f=rt(f).multiplyBy(3)),c.options.maxBounds&&(f=c._limitOffset(rt(f),c.options.maxBounds)),c.options.worldCopyJump){var y=c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(f)));c.panTo(y)}else c.panBy(f)}else if(o in this._zoomKeys)c.setZoom(c.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&c._popup&&c._popup.options.closeOnEscapeKey)c.closePopup();else return;Ii(n)}}});ve.addInitHook("addHandler","keyboard",qc),ve.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Yc=Bn.extend({addHooks:function(){oe(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ie(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var o=vc(n),c=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var f=Math.max(c-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(l(this._performZoom,this),f),Ii(n)},_performZoom:function(){var n=this._map,o=n.getZoom(),c=this._map.options.zoomSnap||0;n._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),y=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,T=c?Math.ceil(y/c)*c:y,B=n._limitZoom(o+(this._delta>0?T:-T))-o;this._delta=0,this._startTime=null,B&&(n.options.scrollWheelZoom==="center"?n.setZoom(o+B):n.setZoomAround(this._lastMousePos,o+B))}});ve.addInitHook("addHandler","scrollWheelZoom",Yc);var hf=600;ve.mergeOptions({tapHold:Vt.touchNative&&Vt.safari&&Vt.mobile,tapTolerance:15});var Kc=Bn.extend({addHooks:function(){oe(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ie(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var o=n.touches[0];this._startPos=this._newPos=new W(o.clientX,o.clientY),this._holdTimeout=setTimeout(l(function(){this._cancel(),this._isTapValid()&&(oe(document,"touchend",je),oe(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),hf),oe(document,"touchend touchcancel contextmenu",this._cancel,this),oe(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Ie(document,"touchend",je),Ie(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Ie(document,"touchend touchcancel contextmenu",this._cancel,this),Ie(document,"touchmove",this._onMove,this)},_onMove:function(n){var o=n.touches[0];this._newPos=new W(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,o){var c=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});c._simulated=!0,o.target.dispatchEvent(c)}});ve.addInitHook("addHandler","tapHold",Kc),ve.mergeOptions({touchZoom:Vt.touch,bounceAtZoomLimits:!0});var jc=Bn.extend({addHooks:function(){Yt(this._map._container,"leaflet-touch-zoom"),oe(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ce(this._map._container,"leaflet-touch-zoom"),Ie(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var o=this._map;if(!(!n.touches||n.touches.length!==2||o._animatingZoom||this._zooming)){var c=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(c.add(f)._divideBy(2))),this._startDist=c.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),oe(document,"touchmove",this._onTouchMove,this),oe(document,"touchend touchcancel",this._onTouchEnd,this),je(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var o=this._map,c=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]),y=c.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(y,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&y<1||this._zoom>o.getMaxZoom()&&y>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,y===1)return}else{var T=c._add(f)._divideBy(2)._subtract(this._centerPoint);if(y===1&&T.x===0&&T.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(T),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),V(this._animRequest);var B=l(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=O(B,this,!0),je(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,V(this._animRequest),Ie(document,"touchmove",this._onTouchMove,this),Ie(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});ve.addInitHook("addHandler","touchZoom",jc),ve.BoxZoom=Wc,ve.DoubleClickZoom=Xc,ve.Drag=Zc,ve.Keyboard=qc,ve.ScrollWheelZoom=Yc,ve.TapHold=Kc,ve.TouchZoom=jc,e.Bounds=yt,e.Browser=Vt,e.CRS=ht,e.Canvas=kc,e.Circle=ra,e.CircleMarker=Ir,e.Class=it,e.Control=Tn,e.DivIcon=Fc,e.DivOverlay=zn,e.DomEvent=Ad,e.DomUtil=Td,e.Draggable=_i,e.Evented=at,e.FeatureGroup=$n,e.GeoJSON=ti,e.GridLayer=$s,e.Handler=Bn,e.Icon=ns,e.ImageOverlay=Fr,e.LatLng=Ft,e.LatLngBounds=Qt,e.Layer=bn,e.LayerGroup=es,e.LineUtil=kd,e.Map=ve,e.Marker=Lr,e.Mixin=Nd,e.Path=gi,e.Point=W,e.PolyUtil=Ud,e.Polygon=is,e.Polyline=Qn,e.Popup=Br,e.PosAnimation=xc,e.Projection=Hd,e.Rectangle=Gc,e.Renderer=ei,e.SVG=tr,e.SVGOverlay=Oc,e.TileLayer=rs,e.Tooltip=zr,e.Transformation=ce,e.Util=$,e.VideoOverlay=Uc,e.bind=l,e.bounds=Xt,e.canvas=Hc,e.circle=Kd,e.circleMarker=Yd,e.control=Ks,e.divIcon=rf,e.extend=r,e.featureGroup=Xd,e.geoJSON=Nc,e.geoJson=$d,e.gridLayer=of,e.icon=Zd,e.imageOverlay=Qd,e.latLng=Y,e.latLngBounds=$t,e.layerGroup=Wd,e.map=Pd,e.marker=qd,e.point=rt,e.polygon=Jd,e.polyline=jd,e.popup=nf,e.rectangle=cf,e.setOptions=S,e.stamp=u,e.svg=Vc,e.svgOverlay=ef,e.tileLayer=Bc,e.tooltip=sf,e.transformation=xe,e.version=i,e.videoOverlay=tf;var uf=window.L;e.noConflict=function(){return window.L=uf,this},window.L=e}))})(hr,hr.exports)),hr.exports}var qe=ly();const vd=document.querySelector("#scene"),yu=document.querySelector("#status"),cy=document.querySelector("#loading"),hy=document.querySelector("#hud"),uy=document.querySelector("#stats"),Za=document.querySelector("#fps-stat"),xd=document.querySelector("#play-toggle"),yd=document.querySelector("#vehicle-toggle"),Mu=document.querySelector("#time-toggle"),Su=document.querySelector("#season-toggle"),fi=document.querySelector("#game-message"),Eu=document.querySelector("#weather-toggle"),Vl=document.querySelector("#game-menu"),Do=document.querySelector("#game-map"),dy=document.querySelector("#osm-map"),Gl=new Vx(vd),Qi=new qp,hn=new _n(58,innerWidth/innerHeight,.1,16e3);hn.position.set(260,260,320);const En=new Cx(hn,vd);En.target.set(0,0,0);En.enableDamping=!0;En.maxPolarAngle=Math.PI*.48;const Md=new Te({color:"#71805d",roughness:1}),Nn=new Yx(Qi,Md),dc=new ey;Qi.add(dc.group);const Se=new oy(Qi),To=new sy(Qi),Ln=new we(new Hs(12e3,12e3),Md);Ln.rotation.x=-Math.PI/2;Ln.position.y=-.2;Ln.receiveShadow=!0;Qi.add(Ln);let Sn=!1,Hn=null,Rn=null,bs=null,kn=null,qa=null,li=null,Ya=null,Ka=null;function Sd(){if(Rn)return;Rn=new AudioContext,bs=Rn.createGain(),bs.gain.value=.025,bs.connect(Rn.destination);const s=Rn.createBuffer(1,Rn.sampleRate*2,Rn.sampleRate),t=s.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=(Math.random()*2-1)*.18;const e=Rn.createBufferSource();e.buffer=s,e.loop=!0;const i=Rn.createBiquadFilter();i.type="lowpass",i.frequency.value=900,e.connect(i),i.connect(bs),e.start()}function fc(s){Hn=s,dc.build(s),Ln.geometry.dispose(),s.water.length?(Ln.geometry=Jx(s.water),Ln.rotation.x=0,Ln.position.y=0):(Ln.geometry=new Hs(12e3,12e3),Ln.rotation.x=-Math.PI/2,Ln.position.y=-.2),Se.setCity(s),To.setCity(s),cy.hidden=!0,hy.hidden=!1,uy.textContent=`${s.buildings.length} будівель · ${s.roads.length} доріг · ${To.vehicleCount} авто · ${To.pedestrianCount} людей`,En.target.set(0,0,0),hn.position.set(260,260,320)}async function fy(s){try{yu.textContent="Читаю локальну карту…";const t=gd(JSON.parse(await s.text()));fc(t)}catch(t){yu.textContent=`Помилка карти: ${t instanceof Error?t.message:String(t)}`}}document.querySelector("#map-file").addEventListener("change",s=>{const t=s.target.files?.[0];t&&fy(t)});document.querySelector("#demo").addEventListener("click",()=>{const s=gd({meta:{lat:46.975,lon:31.9946},elements:[{type:"way",id:1,tags:{highway:"primary",name:"Проспект Центральний"},geometry:[{lat:46.975,lon:31.99},{lat:46.975,lon:31.999}]},{type:"way",id:2,tags:{building:"yes","building:levels":"5"},geometry:[{lat:46.9748,lon:31.992},{lat:46.9748,lon:31.993},{lat:46.9753,lon:31.993},{lat:46.9753,lon:31.992},{lat:46.9748,lon:31.992}]},{type:"way",id:3,tags:{building:"yes","building:levels":"9"},geometry:[{lat:46.9755,lon:31.995},{lat:46.9755,lon:31.996},{lat:46.9761,lon:31.996},{lat:46.9761,lon:31.995},{lat:46.9755,lon:31.995}]}]});fc(s)});function py(){yd.textContent=Se.isInCar?"Вийти з авто (F)":"Сісти в авто (F)"}function Bo(s){if(Sn=s,En.enabled=!Sn,Sn&&Sd(),Sn||Se.clearKeys(),xd.textContent=Sn?"Повернутися до огляду":"Почати керування",Sn){const t=Se.activePosition;En.target.copy(t),hn.position.set(t.x-10,t.y+6,t.z-10)}}xd.addEventListener("click",()=>Bo(!Sn));function Ed(){const s=Se.toggleVehicle();fi.textContent=s?"":"Зупини авто або підійди ближче, щоб сісти.",py()}yd.addEventListener("click",Ed);document.querySelector("#recover").addEventListener("click",()=>Se.recoverToRoad());Mu.addEventListener("click",()=>{Nn.toggleTime(Qi),Mu.textContent=`Час: ${Nn.timeName}`,Se.setHeadlights(Nn.timeName==="Ніч")});Su.addEventListener("click",()=>{Nn.nextSeason(),Su.textContent=`Пора року: ${Nn.seasonName}`});Eu.addEventListener("click",()=>{Nn.nextWeather(),Eu.textContent=`Погода: ${Nn.weatherName}`,Sd(),bs&&Rn&&bs.gain.setTargetAtTime(Nn.weatherName==="Ясно"?.025:.055,Rn.currentTime,.2)});document.querySelector("#menu-toggle").addEventListener("click",()=>Bs());document.querySelector("#close-menu").addEventListener("click",()=>Bs(!1));document.querySelector("#save-game").addEventListener("click",()=>{if(!Hn){fi.textContent="Спочатку завантаж світу.";return}const s={city:Hn,position:{x:Se.activePosition.x,z:Se.activePosition.z},inCar:Se.isInCar,season:Nn.seasonName,weather:Nn.weatherName};try{localStorage.setItem("mykolaiv-world-v11",JSON.stringify(s)),fi.textContent="Світ збережено."}catch{fi.textContent="Не вдалося зберегти у браузері."}});document.querySelector("#load-game").addEventListener("click",()=>{const s=localStorage.getItem("mykolaiv-world-v11");if(!s){fi.textContent="Збереження не знайдено.";return}try{const t=JSON.parse(s);fc(t.city),Se.teleport(t.position.x,t.position.z),Bs(!1),fi.textContent="Світ завантажено."}catch{fi.textContent="Пошкоджене збереження."}});document.querySelector("#new-world").addEventListener("click",()=>{confirm("Створити новий тестовий світ? Поточний стан буде залишено лише якщо його раніше збережено.")&&(document.querySelector("#demo").click(),Bs(!1))});function Bs(s){const t=s??Vl.hidden;Vl.hidden=!t,t&&(Bo(!1),Do.hidden=!0)}function No(s){const t=s??Do.hidden;t&&(Ya=hn.position.clone(),Ka=En.target.clone(),Bo(!1)),Do.hidden=!t,t?(En.enabled=!1,requestAnimationFrame(my)):Ya&&Ka&&(En.enabled=!0,hn.position.copy(Ya),En.target.copy(Ka))}document.querySelector("#close-map").addEventListener("click",()=>No(!1));function my(){if(!Hn)return;const s=Hn.origin,t=111320*Math.cos(s.lat*Math.PI/180),e=110540,i=(u,d)=>qe.latLng(s.lat-d/e,s.lon+u/t),r=(u,d)=>[(d-s.lon)*t,-(u-s.lat)*e];kn?kn.invalidateSize():(kn=qe.map(dy,{zoomControl:!0,attributionControl:!0,renderer:qe.canvas({padding:.5})}).setView([s.lat,s.lon],13),kn.attributionControl.addAttribution("&copy; OpenStreetMap contributors · офлайн-дані"),li=qe.layerGroup().addTo(kn)),li?.clearLayers(),kn.invalidateSize();const a=Se.activePosition,l=i(a.x,a.z);qa&&qa.remove(),qa=qe.marker(l,{title:"Поточна позиція гравця"}).addTo(kn).bindTooltip("Ви тут",{permanent:!0,direction:"top"}).openTooltip();const h=qe.latLngBounds([l]);for(const u of Hn.land){if(u.points.length<3)continue;const d=u.points.map(p=>i(p.x,p.y));h.extend(qe.latLngBounds(d)),qe.polygon(d,{color:"#8da57b",weight:.5,fillColor:u.kind==="wood"?"#668558":"#a8c38d",fillOpacity:.8}).addTo(li)}for(const u of Hn.water){if(u.points.length<2)continue;const d=u.points.map(p=>i(p.x,p.y));h.extend(qe.latLngBounds(d)),u.linear?qe.polyline(d,{color:"#58a8c1",weight:Math.max(6,Math.min(30,u.width*.12)),opacity:.9}).addTo(li):qe.polygon(d,{color:"#458fa7",weight:1,fillColor:"#68b8cf",fillOpacity:.85}).addTo(li)}for(const u of Hn.buildings){if(u.points.length<3)continue;const d=u.points.map(p=>i(p.x,p.y));h.extend(qe.latLngBounds(d)),qe.polygon(d,{color:"#ad9e8c",weight:.35,fillColor:"#d6c8b4",fillOpacity:.92}).addTo(li)}for(const u of Hn.roads){if(u.points.length<2)continue;const d=u.points.map(p=>i(p.x,p.y));if(h.extend(qe.latLngBounds(d)),qe.polyline(d,{color:u.highway==="footway"||u.highway==="path"?"#cdbf91":"#777",weight:Math.max(1.5,Math.min(7,u.width*.45)),opacity:.95}).addTo(li),u.name&&u.points.length>1&&["primary","secondary","tertiary"].includes(u.highway)){const p=u.points[Math.floor(u.points.length/2)],m=document.createElement("span");m.textContent=u.name,qe.marker(i(p.x,p.y),{interactive:!1,keyboard:!1,icon:qe.divIcon({className:"street-label",html:m,iconSize:[Math.max(50,u.name.length*7),18]})}).addTo(li)}}for(const u of Hn.pointsOfInterest){const d=i(u.point.x,u.point.y);h.extend(d);const p=document.createElement("span");p.textContent=u.name,qe.circleMarker(d,{radius:5,color:"#fff",weight:1,fillColor:"#dc493b",fillOpacity:1}).addTo(li).bindPopup(p)}h.isValid()&&kn.fitBounds(h,{padding:[24,24],maxZoom:16,animate:!1}),kn.off("click"),kn.on("click",u=>{const[d,p]=r(u.latlng.lat,u.latlng.lng);confirm("Перемістити гравця у вибрану точку на мапі?")&&(Se.teleport(d,p),No(!1),fi.textContent="Гравця переміщено.")})}window.addEventListener("keydown",s=>{Se.setKey(s.code,!0),Sn&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(s.key)&&s.preventDefault(),Sn&&s.code==="KeyF"&&!s.repeat&&Ed(),Sn&&s.code==="KeyR"&&Se.recoverToRoad(),s.code==="KeyV"&&!s.repeat&&(Se.setFirstPerson(!Se.isFirstPerson),fi.textContent=Se.isFirstPerson?"Вид від першої особи":"Вид від третьої особи"),s.code==="KeyM"&&!s.repeat&&No(),s.code==="Escape"&&!s.repeat&&(Do.hidden?Vl.hidden?Bs(!0):Bs(!1):No(!1)),Sn&&s.code==="Escape"&&Bo(!1)});window.addEventListener("keyup",s=>Se.setKey(s.code,!1));window.addEventListener("blur",()=>Se.clearKeys());document.querySelector("#reset-camera").addEventListener("click",()=>{hn.position.set(260,260,320),En.target.set(0,0,0)});window.addEventListener("resize",()=>{hn.aspect=innerWidth/innerHeight,hn.updateProjectionMatrix(),Gl.resize()});const _y=new Gm;let ja=0,wu=performance.now();function wd(){requestAnimationFrame(wd);const s=Math.min(_y.getDelta(),.05);if(To.update(s),dc.updateTrafficLights(performance.now()/1e3),qx(performance.now()/1e3),Nn.update(s,Se.activePosition),Sn){Se.update(s);const i=Se.activePosition,r=Se.activeHeading;if(Se.isFirstPerson){const a=new k(i.x+Math.cos(r)*(Se.isInCar?1.1:.05),i.y+(Se.isInCar?1.55:1.6),i.z+Math.sin(r)*(Se.isInCar?1.1:.05));hn.position.lerp(a,1-Math.exp(-14*s)),hn.lookAt(i.x+Math.cos(r)*30,i.y+(Se.isInCar?1.35:1.45),i.z+Math.sin(r)*30)}else{const a=Se.isInCar?10:6,l=new k(i.x-Math.cos(r)*a,i.y+(Se.isInCar?6:3.6),i.z-Math.sin(r)*a);hn.position.lerp(l,1-Math.exp(-6*s)),hn.lookAt(i.x,i.y+(Se.isInCar?1.1:1.3),i.z)}}else En.update();Gl.render(Qi,hn),ja++;const t=performance.now(),e=t-wu;if(e>=500){const i=Math.round(ja*1e3/e),r=Gl.renderer.info.render.calls;Za.textContent=`${i} FPS · ${r.toLocaleString()} draw calls`,Za.classList.toggle("fps-low",i<30),Za.classList.toggle("fps-good",i>=50),ja=0,wu=t}}wd();
