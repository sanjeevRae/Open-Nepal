(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ar=`attached`,xs=1e3,uu=1001,du=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,ie=33779,M=35840,N=35841,ae=35842,P=35843,oe=36196,F=37492,I=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,L=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,at=2301,ot=2302,R=2303,st=2400,ct=2401,lt=2402,z=3200,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,B=`srgb`,pt=7680,mt=35044,ht=2e3;function gt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var V={};function _t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function yt(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function bt(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xt(...e){let t=e.join(` `);t in V||(V[t]=!0,yt(...e))}var St={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=1234567,Et=Math.PI/180,en=180/Math.PI;function tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function nn(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t){return(e%t+t)%t}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log2(e))}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var un={DEG2RAD:Et,RAD2DEG:en,generateUUID:tn,clamp:nn,euclideanModulo:rn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:an,damp:function(e,t,n,r){return an(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(rn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Tt=e);let t=Tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Et},radToDeg:function(e){return e*en},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:on,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:yt(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ln,denormalize:cn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:yt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new U,pn=new dn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return xt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return xt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new W,hn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:B,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=gt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return yt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(yt(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new U,er=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=uu,i=uu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=tn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?yt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x-=Math.floor(e.x);break;case uu:e.x=e.x<0?0:1;break;case du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y-=Math.floor(e.y);break;case uu:e.y=e.y<0?0:1;break;case du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=uu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=uu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},or=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new U,cr=new or,lr=new U(0,0,0),ur=new U(1,1,1),dr=new U,fr=new U,pr=new U,mr=new or,hr=new dn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-nn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(nn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:yt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new U,br=new dn,xr=new or,Sr=new U,Cr=new U,wr=new U,Tr=new dn,Er=new U(1,0,0),ei=new U(0,1,0),ti=new U(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new gr,r=new dn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new or},normalMatrix:{value:new W}}),this.matrix=new or,this.matrixWorld=new or,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?bt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):bt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new U(0,1,0);var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=rn(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&yt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:yt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);yt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=fi[e.toLowerCase()];return n===void 0?yt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return _n.workingToColorSpace(_i.copy(this),e),Math.round(nn(_i.r*255,0,255))*65536+Math.round(nn(_i.g*255,0,255))*256+Math.round(nn(_i.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ut){_n.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=an(pi.h,mi.h,t),r=an(pi.s,mi.s,t),i=an(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new gi;gi.NAMES=fi;var vi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new gi(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},yi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new U,xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new tr,ia=new tr,aa=new tr,oa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new U,new U,new U,new U,new U,new U,new U,new U],la=new U,ua=new sa,da=new U,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new U,wa=new H,Ta=0,Ea=class extends Ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},no=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new sa,io=new U,ao=new U,oo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new or,lo=new ci,uo=new U,fo=new sa,po=new sa,mo=new U,ho=new U,go=new U,_o=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new no(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&yt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)bt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)bt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return yt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mt,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=tn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bo=new U,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_t(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ea(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_t(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.round(e*t)}},So=new U,Co=new U,wo=new W,To=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pt,this.stencilZFail=pt,this.stencilZPass=pt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?yt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new gi(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,rs=new U,is=new U,as=new U,os=new H,ss=new H,cs=new or,ls=new U,us=new U,ds=new U,fs=new H,ps=new H,ms=new H,hs=class extends ci{constructor(e=new ts){if(super(),this.isSprite=!0,this.type=`Sprite`,ns===void 0){ns=new _o;let e=new vo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute(`position`,new xo(e,3,0,!1)),ns.setAttribute(`uv`,new xo(e,2,3,!1))}this.geometry=ns,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&bt(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),is.setFromMatrixScale(this.matrixWorld),cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-as.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gs(ls.set(-.5,-.5,0),as,a,is,r,i),gs(us.set(.5,-.5,0),as,a,is,r,i),gs(ds.set(.5,.5,0),as,a,is,r,i),fs.set(0,0),ps.set(1,0),ms.set(1,1);let o=e.ray.intersectTriangle(ls,us,ds,!1,rs);if(o===null&&(gs(us.set(-.5,.5,0),as,a,is,r,i),ps.set(0,1),(o=e.ray.intersectTriangle(ls,ds,us,!1,rs))===null))return;let s=e.ray.origin.distanceTo(rs);s<e.near||s>e.far||t.push({distance:s,point:rs.clone(),uv:oa.getInterpolation(rs,ls,us,ds,fs,ps,ms,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gs(e,t,n,r,i,a){os.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ss.copy(os):(ss.x=a*os.x-i*os.y,ss.y=i*os.x+a*os.y),e.copy(t),e.x+=ss.x,e.y+=ss.y,e.applyMatrix4(cs)}var _s=new U,vs=new U,ys=new U,bs=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vs.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=bs.dot(this.direction),s=-bs.dot(ys),c=bs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vs).addScaledVector(ys,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),r=_s.dot(_s)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,M=T-j*D,N=E-re*D,ae=ee-j*k,P=O-re*k,oe=A-j*ne,F=te-re*ne,I=oe*P-F*ae,se=M*F-N*oe,ce=ae*N-P*M;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=ie*(I*D+se*k+ce*ne);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cs=new or,ws=new t,Ts=new oo,Es=new U,ec=new U,tc=new U,nc=new U,rc=new U,ic=new U,ac=new U,oc=new H,sc=new H,cc=new H,lc=new tr,uc=new tr,dc=new U,fc=new U,pc=class extends ci{constructor(e=new _o,t=new Ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lc.fromBufferAttribute(a[e],t),o?uc.addScaledVector(lc,r):uc.addScaledVector(lc.sub(n),r))}n.add(uc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(i),ws.copy(e.ray).recast(e.near),Ts.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ts,Es)===null||ws.origin.distanceToSquared(Es)>(e.far-e.near)**2)||(Cs.copy(i).invert(),ws.copy(e.ray).applyMatrix4(Cs),(n.boundingBox===null||ws.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ec),e.getVertexAttribute(`position`,c,tc),e.getVertexAttribute(`position`,l,nc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fc.copy(s),fc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fc);return c<n.near||c>n.far?null:{distance:c,point:fc.clone(),object:e}}(e,t,n,r,ec,tc,nc,dc);if(u){let t=new U;oa.getBarycoord(dc,ec,tc,nc,t),i&&(e.getVertexAttribute(`uv`,s,oc),e.getVertexAttribute(`uv`,c,sc),e.getVertexAttribute(`uv`,l,cc),u.uv=new H().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,oc),e.getVertexAttribute(`uv1`,c,sc),e.getVertexAttribute(`uv1`,l,cc),u.uv1=new H().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z)),o&&(e.getVertexAttribute(`normal`,s,rc),e.getVertexAttribute(`normal`,c,ic),e.getVertexAttribute(`normal`,l,ac),u.normal=new U().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};oa.getNormal(ec,tc,nc,n.normal),u.face=n,u.barycoord=t}return u}var hc=new tr,gc=new tr,_c=new tr,vc=new tr,yc=new tr,bc=new U,xc=new oo,Sc=new or,Cc=new t,wc=class extends pc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ar,this.bindMatrix=new or,this.bindMatrixInverse=new or,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bc),this.boundingBox.expandByPoint(bc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bc),this.boundingSphere.expandByPoint(bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(r),e.ray.intersectsSphere(xc)!==!1&&(Sc.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Sc),this.boundingBox===null||Cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(yc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yc),n.x=yc.x,n.y=yc.y,n.z=yc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():yt(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;gc.fromBufferAttribute(r.attributes.skinIndex,e),_c.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(hc.copy(t),t.set(0,0,0,0)):(hc.set(t.x,t.y,t.z,1),t.set(0,0,0)),hc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=_c.getComponent(e);if(r!==0){let i=gc.getComponent(e);vc.copy(hc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(vc,r)}}return t.isVector4&&(t.w=hc.w),t.applyMatrix4(this.bindMatrixInverse)}},Tc=class extends ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ec=class extends er{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},el=new or,tl=new or,nl=class e{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){yt(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new or)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new or;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:tl;el.multiplyMatrices(i,t[r]),el.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ec(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(yt(`Skeleton: No bone found with UUID:`,r),i=new Tc),this.bones.push(i),this.boneInverses.push(new or().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rl=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},il=new or,al=new or,ol=[],sl=new sa,cl=new or,ll=new pc,ul=new oo,dl=class extends pc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,il),sl.copy(e.boundingBox).applyMatrix4(il),this.boundingBox.union(sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,il),ul.copy(e.boundingSphere).applyMatrix4(il),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),e.ray.intersectsSphere(ul)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,il),al.multiplyMatrices(n,il),ll.matrixWorld=al,ll.raycast(e,ol);for(let e=0,n=ol.length;e<n;e++){let n=ol[e];n.instanceId=i,n.object=this,t.push(n)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ec(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fl=new oo,pl=new H(.5,.5),ml=new U,hl=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ht,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fl)}intersectsSprite(e){return fl.center.set(0,0,0),fl.radius=.7071067811865476+pl.distanceTo(e.center),fl.applyMatrix4(e.matrixWorld),this.intersectsSphere(fl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gl=new or,_l=class e{constructor(){this.coordinateSystem=ht,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hl),n[e].setFromProjectionMatrix(gl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vl=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new gi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yl=new or,bl=new t,xl=new oo,Sl=new U,Cl=class extends ci{constructor(e=new _o,t=new vl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),xl.radius+=i,e.ray.intersectsSphere(xl)===!1)return;yl.copy(r).invert(),bl.copy(e.ray).applyMatrix4(yl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sl.fromBufferAttribute(l,n),wl(Sl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sl.fromBufferAttribute(l,a),wl(Sl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wl(e,t,n,r,i,a,o){let s=bl.distanceSqToPoint(e);if(s<n){let n=new U;bl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tl=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},El=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eu=class extends er{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tu=class extends eu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nu=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ru=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},iu=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new no(a,3)),this.setAttribute(`normal`,new no(o,3)),this.setAttribute(`uv`,new no(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},au=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class e extends au{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},su=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new no(i,3)),this.setAttribute(`normal`,new no(i.slice(),3)),this.setAttribute(`uv`,new no(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new or;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(nn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(nn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lu=class extends cu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends lu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fu=new U,pu=new U,mu=new r,hu=new r,gu=new r,_u=class extends cu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pu.subVectors(n[0],n[1]).add(n[0]),s=pu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(fu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=fu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(mu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(mu.calc(o),hu.calc(o),gu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var xu=class extends cu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bu(e,n.x,r.x,i.x,a.x),bu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends cu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bu(e,n.x,r.x,i.x,a.x),bu(e,n.y,r.y,i.y,a.y),bu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cu=class extends cu{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends cu{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends cu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(yu(e,n.x,r.x,i.x),yu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends cu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(yu(e,n.x,r.x,i.x),yu(e,n.y,r.y,i.y),yu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends cu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vu(a,o.x,s.x,c.x,l.x),vu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},td=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:_u,CubicBezierCurve:xu,CubicBezierCurve3:Su,EllipseCurve:lu,LineCurve:Cu,LineCurve3:wu,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Eu,SplineCurve:ed}),nd=class extends cu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new td[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},rd=class extends nd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cu(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tu(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xu(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ed([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new lu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},id=class extends rd{constructor(e){super(e),this.uuid=tn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new rd().fromJSON(n))}return this}};function ad(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=od(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=od(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_d(o))}i.sort(pd);for(let e=0;e<i.length;e++)n=md(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cd(a,o,n,s,c,l,0),o}function od(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tf(i/r|0,e[i],e[i+1],a);return a&&Sd(a,a.next)&&(nf(a),a=a.next),a}function sd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sd(n,n.next)||xd(n.prev,n,n.next)===0)){if(nf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=gd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ud(e,r,i,a):ld(e))t.push(c.i,e.i,l.i),nf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=dd(sd(e),t),cd(e,t,n,r,i,a,2)):o===2&&fd(e,t,n,r,i,a):cd(sd(e),t,n,r,i,a,1);break}}}function ld(e){let t=e.prev,n=e.next;if(xd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yd(r,o,i,s,a,c,p.x,p.y)&&xd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ud(e,t,n,r){let i=e.prev,a=e.next;if(xd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=gd(f,p,t,n,r),_=gd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yd(o,l,s,u,c,d,v.x,v.y)&&xd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yd(o,l,s,u,c,d,y.x,y.y)&&xd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yd(o,l,s,u,c,d,v.x,v.y)&&xd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yd(o,l,s,u,c,d,y.x,y.y)&&xd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sd(r,i)&&Cd(r,n,n.next,i)&&Ed(r,i)&&Ed(i,r)&&(t.push(r.i,n.i,i.i),nf(n),nf(n.next),n=e=i),n=n.next}while(n!==e);return sd(n)}function fd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bd(o,e)){let s=ef(o,e);o=sd(o,o.next),s=sd(s,s.next),cd(o,t,n,r,i,a,0),cd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function md(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sd(e,n))return n;do{if(Sd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ed(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ef(n,e);return sd(r,r.next),sd(n,n.next)}function hd(e,t){return xd(e.prev,e,t.prev)<0&&xd(t.next,e,e.next)<0}function gd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _d(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vd(e,t,n,r,i,a,o,s)}function bd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Ed(e,t)&&Ed(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xd(e.prev,e,t.prev)||xd(e,t.prev,t))||Sd(e,t)&&xd(e.prev,e,e.next)>0&&xd(t.prev,t,t.next)>0)}function xd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sd(e,t){return e.x===t.x&&e.y===t.y}function Cd(e,t,n,r){let i=Td(xd(e,t,n)),a=Td(xd(e,t,r)),o=Td(xd(n,r,e)),s=Td(xd(n,r,t));return!!(i!==a&&o!==s||i===0&&wd(e,n,t)||a===0&&wd(e,r,t)||o===0&&wd(n,e,r)||s===0&&wd(n,t,r))}function wd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Td(e){return e>0?1:e<0?-1:0}function Ed(e,t){return xd(e.prev,e,e.next)<0?xd(e,t,e.next)>=0&&xd(e,e.prev,t)>=0:xd(e,t,e.prev)<0||xd(e,e.next,t)<0}function ef(e,t){let n=rf(e.i,e.x,e.y),r=rf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tf(e,t,n,r){let i=rf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var af=class{static triangulate(e,t,n=2){return ad(e,t,n)}},of=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sf(e),cf(n,e);let a=e.length;t.forEach(sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cf(n,t[e]);let o=af.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lf=class e extends su{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uf=class e extends _o{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=nn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new no(a,3)),this.setAttribute(`uv`,new no(o,2)),this.setAttribute(`normal`,new no(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},df=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=class e extends _o{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new no(s,3)),this.setAttribute(`normal`,new no(c,3)),this.setAttribute(`uv`,new no(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pf=class e extends _o{constructor(e=new id([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new no(r,3)),this.setAttribute(`normal`,new no(i,3)),this.setAttribute(`uv`,new no(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;of.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];of.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=of.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mf=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hf=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gf=class e extends _o{constructor(e=new Eu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new td[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _f(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yf(i))i.isRenderTargetTexture?(yt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vf(e){let t={};for(let n=0;n<e.length;n++){let r=_f(e[n]);for(let e in r)t[e]=r[e]}return t}function yf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var xf={clone:_f,merge:vf},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wf=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_f(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new or().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tf=class extends wf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ef=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new gi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ep=class extends es{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new gi(0xffffff),this.specular=new gi(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tp=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new gi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},np=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rp=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ip(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ap(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var op=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sp=class extends op{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ct:i=e,o=2*t-n;break;case lt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ct:a=e,s=2*n-t;break;case lt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},up=class extends op{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pp(n,t,g,y,r);i[p]=dp(x,o,_,b,m)}return i}};function dp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ip(t,this.TimeBufferType),this.values=ip(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ip(e.times,Array),values:ip(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ap(e.settings)&&(n.settings={inTangents:ip(e.settings.inTangents,Array),outTangents:ip(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new up(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case at:t=this.InterpolantFactoryMethodLinear;break;case ot:t=this.InterpolantFactoryMethodSmooth;break;case R:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return yt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return at;case this.InterpolantFactoryMethodSmooth:return ot;case this.InterpolantFactoryMethodBezier:return R}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ap(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ap(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(bt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(bt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){bt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){bt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){bt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ot,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ap(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mp.prototype.ValueTypeName=``,mp.prototype.TimeBufferType=Float32Array,mp.prototype.ValueBufferType=Float32Array,mp.prototype.DefaultInterpolation=at;var _p=class extends mp{constructor(e,t,n){super(e,t,n)}};_p.prototype.ValueTypeName=`bool`,_p.prototype.ValueBufferType=Array,_p.prototype.DefaultInterpolation=it,_p.prototype.InterpolantFactoryMethodLinear=void 0,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`color`;var yp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`number`;var bp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bp(this.times,this.values,this.getValueSize(),e)}};xp.prototype.ValueTypeName=`quaternion`,xp.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends mp{constructor(e,t,n){super(e,t,n)}};Sp.prototype.ValueTypeName=`string`,Sp.prototype.ValueBufferType=Array,Sp.prototype.DefaultInterpolation=it,Sp.prototype.InterpolantFactoryMethodLinear=void 0,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};Cp.prototype.ValueTypeName=`vector`;var wp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ep=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},em=class{constructor(e){this.manager=e===void 0?Ep:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};em.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var tm=new WeakMap,nm=class extends em{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=tm.get(a);e===void 0&&(e=[],tm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=gt(`img`);function s(){l(),t&&t(this);let n=tm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}tm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wp.remove(`image:${e}`);let n=tm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}tm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},rm=class extends em{constructor(e){super(e)}load(e,t,n,r){let i=new er,a=new nm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},im=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new gi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},am=class extends im{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},om=new or,sm=new U,cm=new U,lm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new or,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(sm),cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){om.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(om,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(om)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},um=new U,dm=new dn,fm=new U,pm=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new or,this.projectionMatrix=new or,this.projectionMatrixInverse=new or,this.coordinateSystem=ht,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(um,dm,fm),fm.x===1&&fm.y===1&&fm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(um,dm,fm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(um,dm,fm),fm.x===1&&fm.y===1&&fm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(um,dm,fm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mm=new U,hm=new H,gm=new H,_m=class extends pm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=en*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return en*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mm.x,mm.y).multiplyScalar(-e/mm.z),mm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mm.x,mm.y).multiplyScalar(-e/mm.z)}getViewSize(e,t){return this.getViewBounds(e,hm,gm),t.subVectors(gm,hm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vm=class extends lm{constructor(){super(new _m(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=en*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ym=class extends im{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bm=class extends lm{constructor(){super(new _m(90,1,.5,500)),this.isPointLightShadow=!0}},xm=class extends im{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sm=class extends pm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cm=class extends lm{constructor(){super(new Sm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wm=class extends im{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Cm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tm=-90,Em=1,eh=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _m(Tm,Em,e,t);r.layers=this.layers,this.add(r);let i=new _m(Tm,Em,e,t);i.layers=this.layers,this.add(i);let a=new _m(Tm,Em,e,t);a.layers=this.layers,this.add(a);let o=new _m(Tm,Em,e,t);o.layers=this.layers,this.add(o);let s=new _m(Tm,Em,e,t);s.layers=this.layers,this.add(s);let c=new _m(Tm,Em,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},th=class extends _m{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nh=RegExp(`[\\[\\]\\.:\\/]`,`g`),rh=`[^\\[\\]\\.:\\/]`,ih=`((?:WC+[\\/:])*)`.replace(`WC`,rh),ah=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rh),oh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rh),sh=RegExp(`^`+ih+`([^\\[\\]:\\/]+)?`+ah+oh+`$`),ch=[`material`,`materials`,`bones`,`map`],lh=[`__proto__`,`constructor`,`prototype`],uh=class{constructor(e,t,n){let r=n||dh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nh,``)}static parseTrackName(e){let t=sh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ch.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){yt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lh.includes(r)||lh.includes(n.objectIndex)||lh.includes(i)||lh.includes(a)){bt(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){bt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){bt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){bt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){bt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){bt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){bt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){bt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){bt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){bt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){bt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){bt(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dh.Composite=uh,dh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dh.prototype.GetterByBindingType=[dh.prototype._getValue_direct,dh.prototype._getValue_array,dh.prototype._getValue_arrayElement,dh.prototype._getValue_toArray],dh.prototype.SetterByBindingTypeAndVersioning=[[dh.prototype._setValue_direct,dh.prototype._setValue_direct_setNeedsUpdate,dh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_array,dh.prototype._setValue_array_setNeedsUpdate,dh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_arrayElement,dh.prototype._setValue_arrayElement_setNeedsUpdate,dh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_fromArray,dh.prototype._setValue_fromArray_setNeedsUpdate,dh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var fh=new H,ph=class{constructor(e=new H(1/0,1/0),t=new H(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function mh(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case P:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case oe:case F:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case L:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?yt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _h={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},vh=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ru(5,5,5),i=new wf({name:`CubemapFromEquirect`,uniforms:_f(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eh(1,10,null),this._boxMesh=new pc(new ru(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(e,t,n){return new vh(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:dt,depthBuffer:n})}function xh(e,t,n){return new wf({name:e,uniforms:t,vertexShader:_h.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sh(e){return xh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ch(e){return xh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wh=256,Th=256,Eh=512,eg=class{constructor(e){this._cubeMapGenerator=new yh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(on(6/i),16),wh),o=Math.min(2*a,Th),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(n),Th),Eh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new gi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new gi(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},tg={basic:{uniforms:vf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:_h.meshbasic_vert,fragmentShader:_h.meshbasic_frag},lambert:{uniforms:vf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new gi(0)},envMapIntensity:{value:1}}]),vertexShader:_h.meshlambert_vert,fragmentShader:_h.meshlambert_frag},phong:{uniforms:vf([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new gi(0)},specular:{value:new gi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_h.meshphong_vert,fragmentShader:_h.meshphong_frag},standard:{uniforms:vf([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new gi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag},toon:{uniforms:vf([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new gi(0)}}]),vertexShader:_h.meshtoon_vert,fragmentShader:_h.meshtoon_frag},matcap:{uniforms:vf([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:_h.meshmatcap_vert,fragmentShader:_h.meshmatcap_frag},points:{uniforms:vf([G.points,G.fog]),vertexShader:_h.points_vert,fragmentShader:_h.points_frag},dashed:{uniforms:vf([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_h.linedashed_vert,fragmentShader:_h.linedashed_frag},depth:{uniforms:vf([G.common,G.displacementmap]),vertexShader:_h.depth_vert,fragmentShader:_h.depth_frag},normal:{uniforms:vf([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:_h.meshnormal_vert,fragmentShader:_h.meshnormal_frag},sprite:{uniforms:vf([G.sprite,G.fog]),vertexShader:_h.sprite_vert,fragmentShader:_h.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_h.background_vert,fragmentShader:_h.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:_h.backgroundCube_vert,fragmentShader:_h.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_h.cube_vert,fragmentShader:_h.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_h.equirect_vert,fragmentShader:_h.equirect_frag},distance:{uniforms:vf([G.common,G.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_h.distance_vert,fragmentShader:_h.distance_frag},shadow:{uniforms:vf([G.lights,G.fog,{color:{value:new gi(0)},opacity:{value:1}}]),vertexShader:_h.shadow_vert,fragmentShader:_h.shadow_frag}};tg.physical={uniforms:vf([tg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new gi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new gi(0)},specularColor:{value:new gi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:_h.meshphysical_vert,fragmentShader:_h.meshphysical_frag};var ng={r:0,b:0,g:0},rg=new or,ig=new W;ig.set(-1,0,0,0,1,0,0,0,1);function ag(e,t,n,r,i,a){let o=new gi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new eg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ng,bf(e)),n.buffers.color.setClear(ng.r,ng.g,ng.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new pc(new ru(1,1,1),new wf({name:`BackgroundCubeMaterial`,uniforms:_f(tg.backgroundCube.uniforms),vertexShader:tg.backgroundCube.vertexShader,fragmentShader:tg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ig),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==B,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new pc(new df(2,2),new wf({name:`BackgroundMaterial`,uniforms:_f(tg.background.uniforms),vertexShader:tg.background.vertexShader,fragmentShader:tg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==B,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function og(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(yt(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&yt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&yt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ug=256,dg=3,fg=20,pg=256,mg=16,hg=3,gg=new U,_g=new gi,vg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_g));let h=new eh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bh(e,!1,!1),n=Math.log2(e)-dg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`),this._integrationMaterial=xh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:bt(`WebGLInfo: Unknown draw mode:`,r)}}}}function wg(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ir(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e_(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new no([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new no([0,2,0,0,2,0],2));let d=new Tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pc(u,d),p=new Sm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new eu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Eg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t_=new er,n_=new eu(1,1),r_=new tu(1),i_=new ir,a_=new e,o_=new Tl,s_=[],c_=[],l_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);function f_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s_[i];if(a===void 0&&(a=new Float32Array(i),s_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h_(e,t){let n=c_[t];n===void 0&&(n=new Int32Array(t),c_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2fv(this.addr,t),m_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p_(n,t))return;e.uniform3fv(this.addr,t),m_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4fv(this.addr,t),m_(n,t)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;d_.set(r),e.uniformMatrix2fv(this.addr,!1,d_),m_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;u_.set(r),e.uniformMatrix3fv(this.addr,!1,u_),m_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;l_.set(r),e.uniformMatrix4fv(this.addr,!1,l_),m_(n,r)}}function C_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2iv(this.addr,t),m_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3iv(this.addr,t),m_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4iv(this.addr,t),m_(n,t)}}function e1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2uiv(this.addr,t),m_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3uiv(this.addr,t),m_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4uiv(this.addr,t),m_(n,t)}}function i1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_,n.setTexture2D(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a_,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_,n.setTextureCube(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i_,i)}function l1(e,t){e.uniform1fv(this.addr,t)}function u1(e,t){let n=f_(t,this.size,2);e.uniform2fv(this.addr,n)}function d1(e,t){let n=f_(t,this.size,3);e.uniform3fv(this.addr,n)}function f1(e,t){let n=f_(t,this.size,4);e.uniform4fv(this.addr,n)}function p1(e,t){let n=f_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m1(e,t){let n=f_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h1(e,t){let n=f_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g1(e,t){e.uniform1iv(this.addr,t)}function _1(e,t){e.uniform2iv(this.addr,t)}function v1(e,t){e.uniform3iv(this.addr,t)}function y1(e,t){e.uniform4iv(this.addr,t)}function b1(e,t){e.uniform1uiv(this.addr,t)}function x1(e,t){e.uniform2uiv(this.addr,t)}function S1(e,t){e.uniform3uiv(this.addr,t)}function C1(e,t){e.uniform4uiv(this.addr,t)}function w1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a_,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i_,a[e])}var t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return b_;case 35675:return x_;case 35676:return S_;case 5124:case 35670:return C_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return c1}}(t.type)}},n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return h1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return x1;case 36295:return S1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return e0}}(t.type)}},r0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i0=/(\w+)(\])?(\[|\.)?/g;function a0(e,t){e.seq.push(t),e.map[t.id]=t}function o0(e,t,n){let r=e.name,i=r.length;for(i0.lastIndex=0;;){let a=i0.exec(r),o=i0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a0(n,l===void 0?new t0(s,e,t):new n0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r0(s),a0(n,e)),n=e}}}var s0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l0=37297,u0=0,d0=new W;function f0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m0=new U;function h0(e){return e!==``}function g0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function y0(e){return e.replace(v0,b0)}function b0(e,t){let n=_h[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y0(n)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(e){return e.replace(x0,C0)}function C0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var T0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E0={302:`ENVMAP_MODE_REFRACTION`},ev={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ev[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h0).join(`
`)).length>0&&(g+=`
`)):(h=[w0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h0).join(`
`),g=[w0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_h.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p0[t];return n===void 0?(yt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_h.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(d0,_n.workingColorSpace,e);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case B:return[t,`sRGBTransferOETF`];default:return yt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(m0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m0.x.toFixed(4)}, ${m0.y.toFixed(4)}, ${m0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h0).join(`
`)),o=y0(o),o=g0(o,n),o=_0(o,n),s=y0(s),s=g0(s,n),s=_0(s,n),o=S0(o),s=S0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c0(i,i.VERTEX_SHADER,v),x=c0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f0(i,b,`vertex`),n=f0(i,x,`fragment`);bt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):yt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nv=0,rv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iv(e),t.set(e,n)),n}},iv=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function av(e,t,n,r,i,a){let o=new _r,s=new rv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&yt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tg[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,M=!!x,N=M&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,L=i.sheen>0,ge=i.transmission>0,_e=ue&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,ye=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,xe=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=L&&!!i.sheenColorMap,Te=L&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:M,envMapMode:M&&x.mapping,envMapPMREM:N,envMapMaxLod:N?lt.length-1:null,envMapSize:N?lt[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:fe,diffuseRoughnessMap:xe,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:L,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tg[t];n=xf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new tv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ov(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sv),r.length>1&&r.sort(t||cv),i.length>1&&i.sort(t||cv)}}}function uv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lv,e.set(t,[i])):n>=r.length?(i=new lv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new gi};break;case`SpotLight`:n={position:new U,direction:new U,color:new gi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new gi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new gi,groundColor:new gi};break;case`RectAreaLight`:n={color:new gi,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var fv=0;function pv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mv(e){let t=new dv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new or,o=new or;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hv(e){let t=new mv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hv(e),t.set(n,[a])):r>=i.length?(a=new hv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,yv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],bv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],xv=new or,Sv=new U,Cv=new U;function wv(e,t,n){let r=new hl,a=new H,o=new H,c=new tr,l=new np,u=new rp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new wf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new pc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(yt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){yt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){yt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new rr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new eu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new vh(a.x),p.map.depthTexture=new tu(a.x,h)):(p.map=new rr(a.x,a.y),p.map.depthTexture=new eu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sv.setFromMatrixPosition(d.matrixWorld),e.position.copy(Sv),Cv.copy(e.position),Cv.add(yv[t]),e.up.copy(bv[t]),e.lookAt(Cv),e.updateMatrixWorld(),n.makeTranslation(-Sv.x,-Sv.y,-Sv.z),xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(xv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tv(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=St[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),M=new tr().fromArray(re),N=new tr().fromArray(ie);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),oe(e.CULL_FACE),ce(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:bt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:bt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:bt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:bt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){bt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){bt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){bt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){bt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){bt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){bt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){bt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){bt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){bt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){bt(`WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,M.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ev(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new H,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):gt(`canvas`)}function w(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),yt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&yt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];yt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||yt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ft:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,yt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function j(e){ie(e.target)}function re(e){M(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function M(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function P(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)yt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)yt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ve(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let F={[xs]:e.REPEAT,[uu]:e.CLAMP_TO_EDGE,[du]:e.MIRRORED_REPEAT},I={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&xt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,F[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=ve(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=mh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?yt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=mh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=ye(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ge(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);_e(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):P(i.depthTexture,0);let l=s.__webglTexture,u=ge(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let L=[];function ge(e){return Math.min(u.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&yt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):bt(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&yt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=P,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&_e(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(L.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&L.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):ie(t))}b.clear(),_.clear()}}function ey(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wf({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pc(new df(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ry,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new H,O=null,k=null,A=new _m;A.viewport=new tr;let te=new _m;te.viewport=new tr;let ne=[A,te],j=new th,re=null,ie=null;function M(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&yt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&yt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new eu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;P(j,i);for(let e=0;e<a.length;e++)P(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=en*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let oe=null,F=new hh;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new _m,o.layers.enable(n),o.viewport=new tr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},ay=new or,oy=new W;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?yt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):yt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uy=null,dy=class{constructor(e={}){let{canvas:t=function(){let e=gt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,j=null,re=[],ie=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,P=null,oe=null,F=null,I=null;this._outputColorSpace=ut;let se=0,ce=0,le=null,ue=-1,de=null,fe=new tr,pe=new tr,me=null,he=new gi(0),L=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new tr(0,0,ge,_e),Se=new tr(0,0,ge,_e),Ce=!1,we=new hl,Te=new _l,Ee=!1,et=!1,tt=new or,nt=new U,rt=new tr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return le===null?ve:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,dt,ft,B,pt,mt,V,vt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,H,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,H,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),bt(`WebGLRenderer: `+e.message),e}function cn(){ct=new bg(R),ct.init(),an=new ey(R,ct),lt=new cg(R,ct,e,an),z=new Tv(R,ct),lt.reversedDepthBuffer&&g&&z.buffers.depth.setReversed(!0),oe=R.createFramebuffer(),F=R.createFramebuffer(),I=R.createFramebuffer(),dt=new Cg(R),ft=new ov,B=new Ev(R,ct,z,ft,lt,an,dt),pt=new yg(N),mt=new gh(R),on=new og(R,mt),V=new xg(R,mt,dt,on),vt=new Tg(R,V,mt,on,dt),tn=new wg(R,lt,B),Tt=new lg(ft),xt=new av(N,pt,ct,lt,on,Tt),St=new sy(N,ft),Ct=new uv,wt=new gv(ct),en=new ag(N,pt,z,vt,S,c),Et=new wv(N,vt,lt),sn=new cy(R,dt,lt,z),nn=new sg(R,ct,dt),rn=new Sg(R,ct,dt),dt.programs=xt.programs,N.capabilities=lt,N.extensions=ct,N.properties=ft,N.renderLists=Ct,N.shadowMap=Et,N.state=z,N.info=dt}C!==1009&&(M=new e_(C,t.width,t.height,o,r,i));let ln=new iy(N,R);function un(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),ae=!0}function H(){_t(`WebGLRenderer: Context Restored.`),ae=!1;let e=dt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),dt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function dn(e){bt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=ft.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),ft.remove(e)}(t)}function pn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ee===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=ln,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ln.isPresenting?yt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)bt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){yt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(fe.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(pe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=w.has(t)}if(e){let e=le.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,H,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),M!==null&&M.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),B.dispose(),ft.dispose(),pt.dispose(),vt.dispose(),V.dispose(),on.dispose(),sn.dispose(),xt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,mn),ln.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=it),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=le===null?N.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ft.get(r),x=j.state.lights;if(Ee===!0&&(et===!0||e!==de)){let t=e===de&&r.id===ue;Tt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Tt.numPlanes||b.numIntersection!==Tt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Cn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ft.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):wn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==ue&&(ue=r.id,E=!0),T||de!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,B),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,B),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,B),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,B),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,B));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(uy===null&&(uy=new Ec(ly,16,16,k,_),uy.name=`DFG_LUT`,uy.minFilter=s,uy.magFilter=s,uy.wrapS=uu,uy.wrapT=uu,uy.generateMipmaps=!1,uy.needsUpdate=!0),uy)),E){if(O.setValue(R,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&St.refreshFogUniforms(A,a),St.refreshMaterialUniforms(A,r,ve,_e,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}s0.upload(R,Tn(b),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s0.upload(R,Tn(b),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=V.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let g,v=nn;if(l!==null&&(g=mt.get(l),(v=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=ft.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),j=wt.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),P!==null&&P.updateLights(j.state.lightsArray),et=this.localClippingEnabled,(Ee=Tt.init(this.clippingPlanes,et))===!0&&Tt.setGlobalState(this.clippingPlanes,t),P!==null&&Et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=ie.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ft.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let W=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new hh;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=vt.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,rt.z,s,t)}}else a.visible&&ne.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&Tt.setGlobalState(N.clippingPlanes,n),r&&z.viewport(fe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),(L=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),at&&en.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&Tt.setGlobalState(N.clippingPlanes,r),xn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(he,L),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=it);let r=ft.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=xt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=ft.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=ft.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){W&&W(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){W=e,ln.setAnimationLoop(e),e===null?gn.stop():gn.start()},ln.addEventListener(`sessionstart`,mn),ln.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){bt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;P!==null&&P.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=M!==null&&(le===null||n)&&M.begin(N,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,le),j=wt.get(e,ie.length),j.init(t),j.state.textureUnits=B.getTextureUnits(),ie.push(j),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,ht,t.reversedDepth),et=this.localClippingEnabled,Ee=Tt.init(this.clippingPlanes,et),ne=Ct.get(e,re.length),ne.init(),re.push(ne),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,N.sortObjects)}vn(e,t,0,N.sortObjects),ne.finish(),P!==null&&P.updateLights(j.state.lightsArray),N.sortObjects===!0&&ne.sort(ye,be),(at=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(Et.render(i,e,t),Ee===!0&&Tt.endShadows(),(r&&M.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);at&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(ne,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),at&&en.render(e),yn(ne,e,t)}le!==null&&ce===0&&(B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),on.resetDefaultState(),ue=-1,de=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],B.setTextureUnits(j.state.textureUnits),Ee===!0&&Tt.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,re.pop(),ne=re.length>0?re[re.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=ft.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ft.get(e.texture).__webglTexture=t,ft.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ft.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=ft.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,z.viewport(fe),z.scissor(pe),z.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,ft.get(e.texture).__webglTexture,ft.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ft.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ft.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?ft.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(xe).multiplyScalar(ve).round(),pe.copy(Se).multiplyScalar(ve).round(),me=Ce;if(n!==0&&(r=oe),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(fe),z.scissor(pe),z.setScissorTest(me),i){let r=ft.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ft.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ft.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){bt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){bt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){bt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ft.get(e),r=ft.get(t),h=ft.get(n.__renderTarget),g=ft.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ft.has(e)){let n=ft.get(e),r=ft.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,F),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,I);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){ft.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,z.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},fy,py;async function my(){let e=await fetch(`./people.bin`);if(!e.ok||!e.body)throw Error(`Could not load character geometry`);[fy,...py]=await new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).json()}var hy=e=>un.clamp(e,.012,.988),gy=new Map,_y=new rm().load(`./cloth.webp`);_y.colorSpace=ut;var vy=new ep({map:_y,vertexColors:!0,side:2,shininess:13,specular:2301724});vy.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
   if(vMapUv.x>=0.){
    diffuseColor*=texture2D(map,vMapUv);
   }
 `)};function yy(e,t,n,r=0){let i=new Tc;return i.position.set(t,n,r),e.add(i),i}var by=new U;function xy(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;by.copy(t),by[r]=0,by.normalize();let l=.5*o/(o+s),u=1-by.angleTo(e)/c;return Math.sign(by[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Sy=class e extends ru{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=xy(m,c,`z`,`y`,i,n),f[a+1]=1-xy(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-xy(m,c,`z`,`y`,i,n),f[a+1]=1-xy(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-xy(m,c,`x`,`z`,i,e),f[a+1]=xy(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-xy(m,c,`x`,`z`,i,e),f[a+1]=1-xy(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-xy(m,c,`x`,`y`,i,e),f[a+1]=1-xy(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=xy(m,c,`x`,`y`,i,e),f[a+1]=1-xy(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},K=Math.PI,q=U,Cy=li,wy=new Map,Ty=new Map;function Ey(e){return()=>((e=Math.imul(1664525,e)+0x3c6ef35f|0)>>>0)/4294967296}function e2(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new El(r);return i.colorSpace=ut,i.wrapS=i.wrapT=xs,i.anisotropy=4,i}function t2(e,t){return Ty.has(e)||Ty.set(e,t()),Ty.get(e)}function n2(e,t,n,r,i,a,o=1,s=1,c=1){let l=new pc(t,typeof n==`string`?(wy.has(n)||wy.set(n,n.startsWith(`!`)?new Ss({color:n.slice(1)}):new tp({color:n})),wy.get(n)):n);return e.add(l),l.position.set(r,i,a),l.scale.set(o,s,c),l.castShadow=l.receiveShadow=!0,l}function J(e,t=0,n=0,r=0,i=0){let a=new Cy;return e.add(a),a.position.set(t,n,r),a.rotation.y=i,a}function Y(e,t,n,r,i,a,o,s,c=!1){return n2(e,t2(c?`r`:`b`,()=>c?new Sy(1,1,1,1,.15):new ru),t,n,r,i,a,o,s)}function X(e,t,n,r,i,a,o,s,c=!1){return n2(e,t2(c?`i`:`s`,()=>c?new lf(.5,0):new mf(.5,12,8)),t,n,r,i,a,o,s)}function Z(e,t,n,r,i,a,o,s=1,c=12){return n2(e,t2(s+`:`+c,()=>new au(s,1,1,c)),t,n,r,i,a,o,a)}function Q(e,t,n,r,i,a=1,o=8){let s=new q(...n),c=new q(...r),l=s.clone().lerp(c,.5),u=Z(e,t,l.x,l.y,l.z,i,s.distanceTo(c),a,o);return u.quaternion.setFromUnitVectors(new q(0,1,0),c.sub(s).normalize()),u}function r2(e,t,n,r,i,a,o,s=0){let c=n2(e,t2(`p`,()=>new df),t,n,r,i,a,o);return c.rotation.y=s,c}var i2=new tp({vertexColors:!0}),a2=new Ss({vertexColors:!0});function o2(e){let t=new Map;e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new q,i=new or,a=new W;e.traverse(e=>{if(!(e instanceof pc))return;let o=e.geometry,s=o.attributes,c=e.material,l=c.map||c.userData.mirror?c:c.isMeshBasicMaterial?a2:i2;t.has(l)||t.set(l,{p:[],n:[],c:[],u:[],i:[]});let{p:u,n:d,c:f,u:p,i:m}=t.get(l),h=u.length/3;i.multiplyMatrices(n,e.matrixWorld),a.getNormalMatrix(i);for(let e=0;e<s.position.count;e++)r.fromBufferAttribute(s.position,e).applyMatrix4(i),u.push(r.x,r.y,r.z),r.fromBufferAttribute(s.normal,e).applyMatrix3(a).normalize(),d.push(r.x,r.y,r.z),c.map?p.push(s.uv.getX(e),s.uv.getY(e)):f.push(c.color.r,c.color.g,c.color.b);if(o.index)for(let e of o.index.array)m.push(e+h);else for(let e=0;e<s.position.count;e++)m.push(e+h)}),e.clear();for(let[n,{p:r,n:i,c:a,u:o,i:s}]of t){let t=new _o;for(let[e,n]of Object.entries({position:r,normal:i,color:a,uv:o}))n.length&&t.setAttribute(e,new no(n,e==`uv`?2:3));t.setIndex(s),n2(e,t,n,0,0,0)}return e}var s2=`#171923`,c2=`#0b0d13`,l2=`#9eacb6`,u2=new Ss({transparent:!0,map:e2(256,220,e=>{e.fillStyle=`#fff7df`,e.beginPath(),e.moveTo(10,123),e.lineTo(78,43),e.lineTo(102,72),e.lineTo(152,9),e.lineTo(246,123),e.lineTo(162,61),e.lineTo(179,106),e.lineTo(134,79),e.lineTo(119,118),e.lineTo(77,80),e.fill(),e.font=`900 62px sans-serif`,e.textAlign=`center`,e.fillText(`NEPAL`,128,188)})}),d2=e2(512,128,e=>{let t=e.createLinearGradient(0,0,0,128);for(let[e,n]of[`#6588bd`,`#98b5da`,`#fff6d5`,`#c6c5ba`,`#29282b`,`#826b5d`,`#3d3942`,`#16161d`].entries())t.addColorStop(e/7,n);e.fillStyle=t,e.fillRect(0,0,512,128);let n=Ey(330);for(let t=0;t<512;t+=14){let r=34+n()*27;e.fillStyle=n()>.5?`#51392d`:`#283440`,e.fillRect(t,r,13,72-r),e.fillStyle=`#ffddaa`,e.fillRect(t+2,r+2,5,2)}});function f2(e,t,n){let r=new ep({color:e,shininess:t,specular:0xd8d3cc});return r.userData.mirror=!0,r.customProgramCacheKey=()=>`lacquer`,r.onBeforeCompile=e=>{e.uniforms.reflectStrip={value:d2},e.uniforms.glossAmount={value:n},e.fragmentShader=`uniform sampler2D reflectStrip; uniform float glossAmount;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec3 eyeDir=normalize(vViewPosition);
    vec3 ray=inverseTransformDirection(reflect(-eyeDir,normal),viewMatrix);
    vec2 env=vec2(.5+atan(ray.z,ray.x)*.159155, .54+.48*ray.y);
    vec3 gloss=texture2D(reflectStrip,env).rgb;
    float fresnel=pow(1.-clamp(dot(eyeDir,normal),0.,1.),3.);
    outgoingLight+=gloss*glossAmount*(.1+fresnel*.65+diffuseColor.rgb*.85);
    #include <opaque_fragment>`)},r}var p2=[[`Pomegranate`,`#a91020`],[`Phewa blue`,`#1556b1`],[`Pine green`,`#085648`],[`Marigold`,`#f08c18`],[`Obsidian`,`#151923`]],m2=f2(p2[0][1],65,.74),h2=f2(`#989492`,75,1.04),g2=f2(`#111728`,88,.62),_2=f2(`#202632`,40,.5);function v2(e=m2){let t=new Cy,n=[];for(let r of[-.81,.81]){let i=J(t,0,.344,r);n.push(i),i.rotation.order=`YXZ`,i.rotation.y=K/2,n2(i,t2(`tire`,()=>new hf(.263,.083,12,36)),c2,0,0,0,1,1,r>0?1.52:1);for(let t of[.199,.17])n2(i,t2(`rim`,()=>new hf(1,.052,6,32)),t>.19?e:h2,0,0,0,t,t,t);for(let e=0;e<7;e++){let t=J(i);t.rotation.z=K*e*2/7,Y(t,`#464850`,0,.11,0,.037,.2,.082)}for(let e=0;e<48;e++){let t=J(i);t.rotation.z=e*K/24,Y(t,`#1c1c20`,0,.344,0,.018,.009,r>0?.152:.093).rotation.y=e%2?.32:-.32}for(let e of[-1,1]){let t=J(i,0,0,e*.074);n2(t,t2(`brakeDisk`,()=>new ff(.094,.147,28)),h2,0,0,0).rotation.y=e<0?K:0;for(let n=0;n<10;n++){let r=n*K/5;Y(t,c2,.124*Math.sin(r),.124*Math.cos(r),e*.001,.011,.011,.002)}}Z(i,h2,0,0,0,.102,.14,1,20).rotation.x=K/2}for(let n of[-1,1])Q(t,h2,[n*.11,.34,-.81],[n*.11,1.05,-.52],.038),Q(t,s2,[n*.16,.34,.81],[n*.12,.42,.01],.05),Q(t,e,[n*.14,.36,.65],[n*.155,.71,.32],.042),Q(t,s2,[n*.16,.42,0],[n*.18,.78,.69],.045),Y(t,e,n*.15,.744,.53,.13,.185,.68,!0).rotation.x=-.23,Q(t,s2,[0,1.06,-.525],[n*.395,1.055,-.43],.028),Q(t,s2,[n*.3,1.05,-.47],[n*.445,1.31,-.57],.014),X(t,c2,n*.46,1.31,-.566,.195,.113,.065),X(t,h2,n*.46,1.318,-.54,.162,.08,.024),Y(t,`!#ff9413`,n*.219,.754,.897,.092,.048,.075,!0),Q(t,h2,[n*.115,.33,.05],[n*.325,.33,.05],.027);for(let e of[-1,1]){let n=new q(e*.151,.345,.734),r=new q(e*.163,.739,.52),i=n;for(let e=0;e<=52;e++){let a=n.clone().lerp(r,e/52);a.x+=Math.sin(K*e/3.25)*.038,a.z+=Math.cos(K*e/3.25)*.037,Q(t,`#e6a82e`,i.toArray(),a.toArray(),.008,1,5),i=a}for(let n=0;n<7;n++)Y(t,h2,e*.174,.505+n*.031,-.17,.123,.011,.29);Z(t,h2,e*.41,1.054,-.43,.031,.15).rotation.z=K/2}for(let n of[-.81,.81]){let r=J(t,0,.344,n);for(let t=-5;t<=5;t++){let i=J(r);i.rotation.x=t*.142,Y(i,n>0?s2:e,0,.385,0,n>0?.248:.182,.027,.063)}}Y(t,s2,0,.477,-.089,.4,.49,.69,!0),n2(t,t2(`tank`,()=>{let e=new mf(1,28,16),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getZ(e),r=t.getY(e);t.setXYZ(e,t.getX(e)*(.26-.075*n),r*.2-n*.048,n*.344)}return e.computeVertexNormals(),e}),e,0,.873,-.307),Z(t,h2,0,1.086,-.385,.073,.012,1,20),Z(t,s2,0,1.094,-.385,.047,.012,1,16);for(let e of[-1,1]){X(t,`#26252a`,e*.21,.806,-.202,.063,.156,.254),Q(t,h2,[e*.244,.803,.392],[e*.246,.889,.81],.017),Q(t,h2,[e*.246,.889,.81],[e*.185,.777,.869],.017),Q(t,h2,[e*.21,.455,-.22],[e*.21,.554,-.457],.025),Q(t,h2,[e*.22,.45,-.24],[e*.226,.306,.16],.024),Z(t,h2,e*.215,.417,-.087,.109,.04,.83,16).rotation.z=K/2;for(let n=0;n<6;n++)Z(t,s2,e*.237,.417+Math.cos(n*K/3)*.073,-.087+Math.sin(n*K/3)*.073,.011,.012,1,6).rotation.z=K/2;Q(t,`#313032`,[e*.352,1.05,-.43],[e*.476,1.05,-.43],.034),Q(t,h2,[e*.322,1.04,-.45],[e*.484,1.017,-.518],.009),X(t,`!#ff9834`,e*.21,.908,-.705,.077,.057,.095)}Q(t,s2,[-.14,.419,.049],[-.14,.47,.812],.019),Q(t,s2,[-.14,.292,.049],[-.14,.25,.812],.019),Q(t,h2,[.253,.339,.36],[.312,.487,.946],.061),Q(t,c2,[.278,.476,.95],[.28,.493,1.02],.055),Z(t,h2,0,1.039,-.563,.1,.075,.81,20).rotation.x=.5,X(t,s2,0,.95,-.68,.385,.42,.31),X(t,`!#fff2c6`,0,.94,-.791,.288,.215,.157),Y(t,s2,0,.805,.277,.416,.15,.908,!0).rotation.x=-.115,Y(t,c2,0,.801,.825,.408,.158,.194,!0),Y(t,`!#ff1122`,0,.823,.922,.343,.084,.024,!0),Y(t,`!#ff9c7e`,0,.834,.937,.253,.024,.01),Q(t,h2,[.21,.24,.1],[.27,.49,.98],.076,1.25),Q(t,c2,[.27,.49,.98],[.273,.504,1.01],.071),Y(t,s2,0,.676,.975,.077,.32,.04);let r=new Ss({map:e2(240,124,e=>{e.fillStyle=`#b61927`,e.fillRect(0,0,240,124),e.fillStyle=`white`,e.textAlign=`center`,e.font=`bold 42px sans-serif`,e.fillText(`BA  97 PA`,120,43),e.font=`bold 79px sans-serif`,e.fillText(`2750`,120,114)})});r2(t,r,0,.663,1.044,.296,.15).rotation.x=-.16;for(let e of n)t.remove(e),o2(e);o2(t);let i=n2(t,t2(`b`,()=>new ru),new Ss({color:0xa30908}),0,.823,.946,.34,.073,.018);return t.userData.stop=i.material,t.add(...n),t.userData.wheels=n,t}var y2=new rm().load(`./neighbors.webp`);y2.colorSpace=ut;var b2=new tp({color:localStorage.getItem(`topi`)||`#8b2536`});b2.userData.mirror=!0;function x2(e=!1,t=!1,n=`#f5b436`,r=0,i=t?0:1+r%11){let a=function(e,t,n){let r=new li,i=yy(r,0,.92),a=[i],o=[],s=[];for(let e of[-1,1]){let t=yy(i,.231*e,.56),n=yy(r,.111*e,.91),c=yy(t,.021*e,-.289),l=yy(n,0,-.392,-.016);o.push(t,n),s.push(c,l),a.push(t,c,n,l)}let c=[yy(s[1],0,-.43,.016),yy(s[3],0,-.43,.016)];a.push(...c);let l=new wc(function(e,t,n){let r=e?`hero`:t;if(gy.has(r))return gy.get(r);let[i,a]=fy,o=new _o,s=[],c=[],l=[],u=[],d=[],f=new gi(t).multiplyScalar(2.65),p=new gi(e?`#231717`:`#9d6143`),m=new gi(0xffffff),h=new gi(n%3?`#281f1a`:`#171519`);for(let t of i){let[n,r,i]=t;s.push(n,r,i);let a=[0,1,2,3,4].filter(e=>t[e+3]>0);for(;a.length<4;)a.push(-1);for(let e of a){let i=e<0?0:t[e+8];(i===4||i===8)&&r<.115&&(i=n<0?9:10),c.push(i),l.push(e<0?0:t[e+3])}let[o,g,_,v]=t.slice(13),y=o===2,b=y?0:e?2+g:1;u.push(o>=3?-1:(b%2+hy(_))/2,(Math.floor(b/2)+hy(v))/2);let x=o===4?h:o===5?new gi(`#79432f`):o===3?p:e||y?m:f;d.push(x.r,x.g,x.b)}return o.setAttribute(`position`,new no(s,3)),o.setAttribute(`uv`,new no(u,2)),o.setAttribute(`color`,new no(d,3)),o.setAttribute(`skinWeight`,new no(l,4)),o.setAttribute(`skinIndex`,new eo(c,4)),o.setIndex(a),o.computeVertexNormals(),gy.set(r,o),o}(e,t,n),vy);return r.add(l),r.updateMatrixWorld(!0),l.bind(new nl(a)),l.castShadow=l.receiveShadow=!0,l.boundingSphere=new oo(new U(0,.95,0),1.42),{g:r,torso:i,limbs:o,joints:s,ankles:c}}(t,n,r),{g:o,limbs:s,joints:c}=a,l=J(a.torso),u=[`#303241`,`#483936`,`#2a4051`,`#433743`][r%4],d=[2,4,6,8,10].includes(i),f=new Cy;Z(l,`#734733`,0,.705,0,.079,.245,.76),X(l,t?`#522029`:u,0,.589,.004,.31,.097,.218);for(let e=0;e<3;e++){let n=n2(l,t2(`rib`,()=>new hf(1,.14,7,25)),t?`#511324`:u,0,.609+e*.013,0,.127-e*.011,.123-e*.01,.082);n.rotation.x=K/2+.22}if(t){for(let e=0;e<4;e++)n2(l,t2(`muffler`,()=>new hf(1,.19,8,24)),e%2?`#70141e`:`#95202c`,0,.618+.018*e,.019,.109,.112,.114).rotation.set(K/2+.15,.04*(e-2),0);if(r2(l,u2,0,.371,.144,.215,.175),e)X(l,`#181c25`,0,.946,-.022,.385,.416,.409),X(l,_2,0,1,-.025,.391,.306,.423),X(l,g2,0,.956,-.073,.396,.231,.391),X(l,m2,0,.939,-.021,.073,.44,.443),X(l,s2,0,.824,-.023,.38,.125,.409);else{Z(f,b2,0,1.064,0,.126,.139,.91,24).scale.z=.155;for(let e of[1.012,1.026])Z(f,`#d5af7a`,0,e,0,.128,.005,1,24).scale.z=.158}}if(t&&e||function(e,t){let n=t2(`face`+t,()=>function(e){let t=py[[2,4,6,10].includes(e)?1:[3,8].includes(e)?2:0],n=[],r=[],i=[],a=t[0].length;for(let o=0;o<t.length;o++){let s=5.84+2.22*o/(t.length-1),c=s<6.15?.89-(s-5.84)*.42:s<6.54?.76-(s-6.15)*.54:s<7?.55-(s-6.54)*.196:.46;for(let l=0;l<=a;l++){let u=(l/a-.5)*2*Math.PI,d=t[o][l%a],f=Math.sin(u)*d,p=Math.cos(u)*d+c-.39;n.push(f*.139*(e===5?1.07:e===4?.94:1),.757+(s-5.84)*.133,-p*.139);let m=hy(.5-f*.89),h=hy(.235+(7.02-s)*.67);r.push((e%4+m)/4,(3-Math.floor(e/4)-h)/3);let g=o*(a+1)+l;o&&l&&i.push(g-a-2,g-1,g,g-a-2,g,g-a-1)}}for(let e=1;e<a;e++)i.push(0,e,e+1);let o=new _o;return o.setAttribute(`position`,new no(n,3)),o.setAttribute(`uv`,new no(r,2)),o.setIndex(i),o.computeVertexNormals(),o}(t)),r=function(e){let t=new ep({map:y2,shininess:12,specular:2103059,side:2}),n=new U;return t.userData.mood=n,t.onBeforeCompile=t=>{t.uniforms.mood={value:n},t.uniforms.cell={value:new H(e%4,2-Math.floor(e/4))},t.uniforms.lipLine={value:[.733,.724,.73,.772,.762,.677,.727,.76,.75,.757,.75,.746][e]},t.vertexShader=`uniform vec3 mood;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     transformed.y-=.012*mood.x*(1.-smoothstep(.038,.098,position.y));
   `),t.fragmentShader=`uniform vec3 mood;uniform vec2 cell;uniform float lipLine;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
     vec2 grid=vec2(4.,3.);
     vec2 uv=vMapUv*grid-cell;
     float x=uv.x-.5,y=1.-uv.y;
     float eye=smoothstep(.065,.15,abs(x))*(1.-smoothstep(.34,.44,abs(x)));
     float lid=1.-smoothstep(.028,.115,abs(y-.234));
     uv.y+=eye*lid*mood.y*.105;
     float shape=max(0.,1.-x*x*23.);
     float line=y-lipLine+.035*mood.z*smoothstep(.05,.24,abs(x))*(1.-smoothstep(.22,.37,abs(x)));
     float openWidth=.023*mood.x*shape;
     uv.y+=(sign(line)*openWidth+line-(y-lipLine))*(1.-smoothstep(.04,.17,abs(line)));
     vec4 texel=texture2D(map,(clamp(uv,.012,.988)+cell)/grid);
     float mouth=1.-smoothstep(.0,.007,abs(line)-openWidth);
     texel.rgb=mix(texel.rgb,vec3(.047,.009,.008),mouth*shape*min(1.,mood.x*4.));
     texel.rgb*=1.-.44*eye*mood.y*(1.-smoothstep(.001,.007,abs(y-.244)));
     // Blend the stretched edges of the atlas into the temples and jaw.
     float edge=smoothstep(.449,.49,abs(x));
     texel.rgb=mix(texel.rgb,texture2D(map,(vec2(.908,.49)+cell)/grid).rgb,edge*.91);
     diffuseColor*=texel;
   `)},t}(t);n2(e,n,r,0,0,0,t===5||t===8?1.05:t===4?.94:1),e.userData.mood=r.userData.mood;let i=[3,8].includes(t)?`#56504d`:t===4?`#3e251f`:`#1d1516`;if(n2(e,t2(`hair`+t,()=>function(e,t){let n=e.attributes.position,r=[],i=[];for(let e=0;e<=48;e++){let a=(e/48-.5)*Math.PI*2,o=un.smoothstep(Math.cos(a),.08,.78),s=10+7*(1+Math.cos(a))+o*(6+1.45*Math.sin(4*a+t));for(let t=0;t<=20;t++){let o=t/20,c=s+(39-s)*o,l=Math.min(38,Math.floor(c)),u=c-l,d=l*49+e,f=new U().fromBufferAttribute(n,d).lerp(new U().fromBufferAttribute(n,d+48+1),u),p=.016+.063*Math.sin(Math.PI*o*.84)+.009*Math.sin(17*a+9*o);r.push(f.x*(1+p),f.y+.003+p*o*.21,f.z*(1+p));let m=e*21+t;t&&e&&i.push(m-22,m-21,m,m-22,m,m-1)}}let a=new _o;return a.setAttribute(`position`,new no(r,3)),a.setIndex(i),a.computeVertexNormals(),a}(n,t)),i,0,0,0),X(e,i,0,1.023,.002,.198,.089,.24),t===3||t===7){for(let t of[-1,1]){let n=n2(e,t2(`glasses`,()=>new hf(1,.052,5,22)),`#34271d`,t*.045,.915,-.158,.041,.031,.044);n.rotation.y=-t*.29,Q(e,`#34271d`,[t*.084,.915,-.145],[t*.101,.916,.012],.003)}Q(e,`#34271d`,[-.015,.919,-.166],[.015,.919,-.166],.003)}for(let t of[-1,1])X(e,`#995e44`,t*.099,.884,.005,.022,.061,.036)}(f,i),!t&&!e){let e=r%2?`#edcb7e`:`#742532`;if(d){X(f,c2,0,.87,.144,.107,.122,.104);for(let e of[-1,1])X(f,`#ce9931`,e*.111,.845,-.008,.013,.032,.016);for(let t=0;t<3;t++)n2(l,t2(`scarfFold`,()=>new hf(1,.21,6,18)),e,0,.606+.019*t,0,.129-t*.012,.129-t*.01,.136).rotation.set(K/2+.24-t*.046,.078*(t-1),.04)}else if([3,7].includes(i)){let e=Z(f,`#672c31`,0,1.071,0,.13,.15,.88,22);e.scale.z=.158;for(let e of[1.012,1.032,1.106])Z(f,`#c9895a`,0,e,0,e>1.05?.123:.132,.009,1,22).scale.z=e>1.05?.15:.16}}if(i===6){for(let e of[-1,1])Q(l,s2,[e*.125,.69,-.08],[e*.075,.394,-.2],.014);Y(l,s2,0,.365,-.202,.231,.15,.097,!0),Z(l,`#1a212b`,0,.365,-.271,.063,.09,.77).rotation.x=K/2,Z(l,`#415675`,0,.365,-.31,.041,.009).rotation.x=K/2}if([2,10].includes(i)&&(Y(l,`#dbcca9`,0,.273,-.194,.294,.435,.023),Y(l,`#8a4531`,0,.241,-.209,.227,.095,.01)),i===5||i===9)for(let e of[.23,.31])Y(l,`#d2d2a9`,0,e,-.165,.33,.034,.025);o2(l);let p=J(a.torso,0,.652,0);p.add(f),f.position.y=-.724,p.scale.setScalar(1.065),o2(p),o.userData.neck=p,o.userData.mood=f.userData.mood,o.userData.face=i,o.scale.set(d?.91:1,.946,.98);for(let n of[0,2])i===11&&X(c[n],`#841d20`,0,-.36,-.018,.172,.239,.19),e?(s[n].rotation.set(t?.78:.32,0,(n?1:-1)*(t?.146:.04)),c[n].rotation.x=t?.76:.56,s[n+1].rotation.set(1.08,0,(n?1:-1)*.25),c[n+1].rotation.x=-1.45,a.ankles[n/2].rotation.x=.39):c[n].rotation.x=.16;for(let e of a.ankles){let t=J(e);Y(t,`#181a20`,0,-.064,-.045,.119,.035,.278,!0),Y(t,`#3f3630`,0,-.045,-.053,.124,.035,.282,!0),Y(t,`#312621`,0,-.02,-.066,.125,.068,.235,!0);for(let e=0;e<4;e++)Y(t,`#836c5d`,0,.006+e*.006,-.118+e*.021,.078,.009,.01);o2(t)}return e&&(a.torso.rotation.x=-.26,o.position.y=-.012),a}function S2(){let e=new Cy,t=`#235879`,n=`#151b24`;function r(t,n){let r=[];for(let e=1;e<t.length;e++){let[n,i,a,o=.32,s=i*.92]=t[e-1],[c,l,u,d=.32,f=l*.92]=t[e],p=[[-i,o,n],[-s,a,n],[s,a,n],[i,o,n]],m=[[-l,d,c],[-f,u,c],[f,u,c],[l,d,c]];function h(e,t,n,i){r.push(...e,...t,...n,...e,...n,...i)}for(let e=0;e<3;e++)h(p[e],m[e],m[e+1],p[e+1]);e===1&&h(...p),e===t.length-1&&h(m[3],m[2],m[1],m[0])}let i=new _o;i.setAttribute(`position`,new no(r,3)),i.computeVertexNormals();let a=i.clone(),o=a.attributes.position;for(let e=0;e<o.count;e+=3){let t=new q().fromBufferAttribute(o,e);o.setXYZ(e,o.getX(e+2),o.getY(e+2),o.getZ(e+2)),o.setXYZ(e+2,t.x,t.y,t.z)}a.computeVertexNormals(),n2(e,a,n,0,0,0),n2(e,i,n,0,0,0)}r([[-2.05,.78,.78],[-1.86,.903,.94],[-1.25,.938,1.01],[-.62,.945,1.025],[.88,.946,1.08],[1.79,.921,1.12],[1.97,.84,.99]],t),r([[-1.24,.857,1.012,1,.85],[-.54,.86,1.571,1,.678],[1.17,.86,1.588,1,.695],[1.8,.83,1.115,1,.82]],`#182e40`),Y(e,t,0,1.578,.318,1.413,.086,1.875,!0),Y(e,n,0,.384,0,1.791,.21,4.06,!0);for(let r of[-1,1]){for(let[i,a,o]of[[-1.238,-.54,t],[.193,.19,n],[1.27,1.09,t],[1.81,1.16,t]])Q(e,o,[r*.866,1.018,i],[r*.684,1.581,a],.046);Y(e,t,r*.955,1.068,-.71,.264,.141,.191,!0),Y(e,n,r*.877,.99,.17,.058,.067,3.05);for(let t of[-.03,.994])Y(e,l2,r*.901,.902,t,.035,.043,.211,!0);for(let t of[-1.314,1.271]){let i=J(e,r*.883,.348,t);Z(i,c2,0,0,0,.345,.224,1,28).rotation.z=K/2,Z(i,l2,r*.115,0,0,.23,.021,1,28).rotation.z=K/2,Z(i,n,r*.133,0,0,.198,.016,1,24).rotation.z=K/2;for(let e=0;e<6;e++)Y(i,l2,r*.154,0,0,.021,.385,.029).rotation.x=K*e/6}Y(e,`!#ffe7bd`,r*.575,.776,-1.999,.466,.109,.091,!0),Y(e,n,r*.579,.823,1.957,.507,.215,.06,!0);for(let t of[.78,.86])Y(e,`!#ff192a`,r*.579,t,1.998,.446,.043,.031);Z(e,l2,r*.62,.302,1.99,.079,.17).rotation.x=K/2,Z(e,c2,r*.62,.304,2.081,.057,.01).rotation.x=K/2}return Y(e,n,0,.649,-2.048,.665,.19,.06),Y(e,t,0,1.586,1.333,1.527,.07,.388),Y(e,`!#ff2632`,0,1.565,1.53,.464,.035,.036),Y(e,n,0,.776,1.975,.563,.216,.03),r2(e,new Ss({map:e2(320,120,e=>{e.fillStyle=`#b41425`,e.fillRect(0,0,320,120),e.fillStyle=`white`,e.font=`bold 48px sans-serif`,e.fillText(`BA  15  CHA`,11,51),e.fillText(`7 2 7 1`,71,104)})}),0,.776,1.998,.516,.184),o2(e),e}var C2=new rm;function w2(e,t=1,n=t){let r=C2.load(`./`+e+`.webp`);return r.wrapS=r.wrapT=xs,r.repeat.set(t,n),r.colorSpace=ut,r.anisotropy=4,r}var T2=new tp({map:w2(`stone`,5,5)}),E2=new tp({map:w2(`stone`,.8,34)}),e4=new tp({map:w2(`lime`,4,1)}),t4=new tp({map:w2(`gilt`,3,1)}),n4=w2(`wear`);n4.colorSpace=``;var r4=new tp({map:n4,vertexColors:!0,side:2});r4.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
  float chip = texture2D(map, vMapUv*2.5).r;
  diffuseColor.rgb=mix(vec3(.083,.078,.07),diffuseColor.rgb,smoothstep(.35,.78,chip));
 `)};function i4(e){let t=C2.load(`./`+e+`.jpg`);return t.wrapS=t.wrapT=xs,t.repeat.setScalar(.96),t.anisotropy=8,e===`diff`&&(t.colorSpace=ut),t}var a4=new ep({map:i4(`diff`),normalMap:i4(`nor_gl`),normalScale:new H(.65,.65),bumpMap:i4(`rough`),vertexColors:!0,specularMap:w2(`wet`,.42),shininess:21,specular:0xffd391,side:2});a4.onBeforeCompile=e=>{e.uniforms.wear={value:n4},e.fragmentShader=`uniform sampler2D wear;
`+e.fragmentShader.replace(`#include <color_fragment>`,``).replace(`#include <map_fragment>`,`
 #include <map_fragment>
 float grime=texture2D(wear,vMapUv*.9).r;
 float edge=smoothstep(.72,1.,abs(vColor.r));
 float rut=abs(fract((vColor.r+.0001)*vColor.g)-.5);
 float track=1.-smoothstep(.065,.16,abs(rut-.212));
 diffuseColor.rgb*=clamp(.45+.85*grime,.36,1.3)*(1.-.19*track);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.245,.19,.138)*grime,edge*.56);
 `).replace(`#include <opaque_fragment>`,`
 float skyPower = pow(1.0 - abs(dot(normal,normalize(vViewPosition))), 3.0);
 outgoingLight = mix(outgoingLight,vec3(.55,.53,.49),specularStrength * skyPower*.35);
 #include <opaque_fragment>`)};var o4=w2(`fronts`),s4=w2(`homes`),c4=new tp({vertexColors:!0,side:2,map:o4});c4.onBeforeCompile=e=>{e.uniforms.newHomes={value:s4},e.uniforms.wear={value:n4},e.fragmentShader=`uniform sampler2D newHomes, wear;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
  float seed = floor(vMapUv.x/256.);
  vec2 q = vec2(mod(vMapUv.x,256.),vMapUv.y);
  float floorIndex = floor(q.y);
  float column = floor(q.x);
  bool residential=seed>=32.;
  float style=mod(seed,32.);
  bool useNew=floorIndex<1.? (residential||mod(style+column,3.)==0.) : mod(style,3.)!=0.;
  float row=floorIndex<1.?(residential?1.:useNew?0.:mod(style+column,2.)):2.+mod(floor(style/4.),2.);
  float variant=mod(style+(floorIndex<1.&&!residential?column:0.),4.);
  vec2 tile = vec2(variant,3.-row);
  vec2 st = (tile + .018 + .964*fract(q))*.25;
  vec4 wall= useNew?textureGrad(newHomes,st,dFdx(vMapUv)*.241,dFdy(vMapUv)*.241):textureGrad(map,st,dFdx(vMapUv)*.241,dFdy(vMapUv)*.241);
  float ao = smoothstep(0.,.40,q.y)*.43+.57;
  vec2 grainUV=vec2(q.x*.41,q.y*.088);
  float stain=texture2D(wear,grainUV).r;
  float shadow=1.-.22*smoothstep(.73,1.,fract(q.y));
  float tint=fract(sin(style*19.+column*12.)*442.3);
  vec3 finish=mix(vec3(.93,.96,1.05),vec3(1.09,.99,.89),tint);
  diffuseColor*=wall*vec4(ao*shadow*(.77+.33*stain)*finish,1.);
`)};function l4(e,t,n=t,r=0xffffff){let i=w2(`surfaces/`+e+`_Diffuse`,t,n),a=w2(`surfaces/`+e+`_nor_gl`,t,n);return a.colorSpace=``,new ep({map:i,normalMap:a,normalScale:new H(.64,.64),specular:1381138,shininess:11,color:r,side:2})}var u4=l4(`red_brick_pavers`,8/1.8),d4=l4(`gravel`,3.4),f4=l4(`concrete_pavement`,3.7),p4=`#3b2314`,m4=`#6c4025`,h4=`#1b1412`,g4=`#d9a134`;function _4(e){let t=Ey(e?442:772),n=e2(512,512,n=>{n.fillStyle=e?`#3b241c`:`#783e30`,n.fillRect(0,0,512,512);let r=e?12:16,i=e?10:6,a=512/i,o=512/r;for(let s=0;s<r;s++)for(let r=-1;r<i;r++){let i=r*a+(!e&&s%2?a/2:0),c=s*o,l=78+t()*34;n.fillStyle=e?`rgb(`+[l+18,l-18,l-28]+`)`:`rgb(`+[145+t()*45,55+t()*25,36+t()*18]+`)`,n.fillRect(i+1,c+1,a-2,o-2),n.fillStyle=e?`#1b0e0b77`:`#351b172e`,n.fillRect(i+1,c+o-4,a-2,3),n.fillStyle=`#fff4d92e`,n.fillRect(i+1,c+1,e?4:a-2,e?o-4:1)}for(let e=0;e<18e3;e++)n.fillStyle=e%2?`#fff5e41a`:`#21181525`,n.fillRect(t()*512,t()*512,2,2)});return n.repeat.set(e?4:3,e?1:3),new tp({map:n})}var v4=_4(!1),y4=_4(!0),b4=new tp({map:e4.map,color:0xc66939}),x4=new tp({map:y4.map,color:8567258});function S4(e,t,n,r,i,a,o=!1){let s=n/2+a,c=r/2+a,l=Z(e,o?x4:y4,0,t+i/2,0,s*Math.SQRT2,i,n*.21/s,4);l.rotation.y=K/4;let u=J(e);if(u.scale.z=c/s,u.add(l),Y(e,p4,0,t+.04,0,2.02*s,.14,2.02*c),Y(e,o?`#263844`:`#a65132`,0,t+i,0,n*.43,.115,n*.43*c/s),!o)for(let n of[-1,1])for(let r of[-1,1]){let i=n*s,a=r*c;Z(e,p4,i,t+.18,a,.14,.55,.01,4).rotation.set(.55*r,0,-.55*n),Z(e,g4,i*.96,t-.14,a*.96,.015,.25,1,5),Z(e,g4,i*.96,t-.28,a*.96,.09,.18,.16,8)}}function C4(e,t,n,r,i,a,o=!1){Y(e,p4,t,n,r,i+.28,a+.28,.18),Y(e,h4,t,n,r+.01,i,a,.2);let s=o?5:3;for(let o=1;o<s;o++)Y(e,m4,t+i*(o/s-.5),n,r+.13,.05,a,.045);for(let s of[-1,1])Y(e,m4,t,n+s*a/6,r+.13,i,.05,.045),o&&Y(e,p4,t,n+s*(a/2+.17),r+.12,i+.55,.15,.41)}function w4(e){Y(e,T2,0,.175,0,6.7,.35,4.9),Y(e,v4,0,3.65,0,6.4,6.6,4.6),Y(e,h4,0,1.4,2.22,5.6,2.1,.25);for(let t=-2;t<=2;t++)Y(e,p4,t*1.25,1.45,2.42,.18,2.25,.24),Y(e,m4,t*1.25,2.35,2.43,.35,.18,.27);Y(e,p4,0,2.55,2.38,6.5,.22,.38),Y(e,p4,0,4.75,2.62,6.6,.16,.72),Y(e,m4,0,5.1,2.92,6.6,.55,.1),C4(e,0,3.65,2.32,2.5,1.25,!0);for(let t of[-1,1])C4(e,t*2.15,3.65,2.32,.85,1),C4(J(e,t*3.2,0,0,t*K/2),0,3.65,.02,1.7,1);for(let t of[-1.7,0,1.7])C4(e,t,5.93,2.32,.95,.91);for(let t=-5;t<=5;t++)X(e,t%2?`#eab308`:`#f59e0b`,t*.52,6.72-Math.abs(t%2)*.08,2.62,.22,.22,.22,!0);S4(e,6.95,6.8,4.8,1.65,.74)}function T4(e){Y(e,T2,0,.25,.25,6.6,.5,5.1),Y(e,T2,0,.125,2.92,1.5,.25,.65),Y(e,e4,0,1.5,0,6,2,4.2),Y(e,b4,0,3.5,0,6,2,4.2);for(let t of[-2.5,-.9,.9,2.5])Z(e,p4,t,1.55,2.58,.12,2.1,.92,8);Y(e,p4,0,2.6,2.58,6.2,.16,.18),Y(e,p4,0,1.38,2.14,1.05,1.75,.14);for(let t of[-1.75,1.75])C4(e,t,1.72,2.12,.75,.78),C4(e,t,3.55,2.12,.8,.85);S4(e,4.45,6.3,4.6,1.55,1.15,!0)}function E4(e){for(let[t,n,r]of[[9.2,.48,.24],[7.8,.46,.71],[6.4,.44,1.16]])Y(e,v4,0,r,0,t,n,t);for(let t=0;t<8;t++)Y(e,T2,0,(t+.5)*.173,5-t*.27,2.2,.18,.29);for(let[t,[n,r,i,a,o]]of[[4.8,4.25,3,1.45,1.35],[3.5,7.12,2.15,1.25,1.15],[2.35,9.45,1.65,1.1,.95]].entries()){Y(e,v4,0,r-i/2,0,n,i,n),S4(e,r,n,n,a,o);for(let a=0;a<4;a++){let o=J(e,0,0,0,a*K/2);for(let e=0;e<5-t;e++)Y(o,p4,(e/(4-t)-.5)*(n-.7),r-.48,n/2+.42,.12,1.35,.16).rotation.x=.68;(t||a)&&C4(o,0,r-i*.56,n/2+.02,.91,t?.68:1)}}Y(e,p4,0,2.55,2.42,1.7,2.35,.24),Y(e,h4,0,2.45,2.44,1.25,2,.26),Z(e,g4,0,3.78,2.58,1,.17,.94,3).rotation.x=K/2,Z(e,g4,0,10.62,0,.6,.28,.75),X(e,g4,0,10.97,0,.72,.51,.72),X(e,g4,0,11.39,0,.52,.52,.52),Z(e,g4,0,12.1,0,.16,1.35,.02,10)}var e3=`#fff1cf`,t3=`#332426`,n3=`#ffb328`,r3=`#39404a`,i3=[`#e6a04f`,`#d77d55`,`#9cd0cb`,`#f4d89d`,`#bb553a`,`#ffd987`,`#ebbaa1`,`#edce94`],a3=[`नेपाली खाजा घर`,`EVEREST  TREKS`,`काठमाडौं स्टोर`,`हिमाल फार्मेसी`,`MOMO HOUSE`,`मोबाइल पसल`,`KTM  MOTORS`,`चिया चौतारी`,`नेपाली हस्तकला`],o3=-3658,s3=-1175,c3=.105;function l3(e,t){return new q(o3+e*Math.cos(c3)-t*Math.sin(c3),0,s3+e*Math.sin(c3)+t*Math.cos(c3))}function u3(e,t){return new q(e-o3,0,t-s3).applyAxisAngle(new q(0,1,0),c3)}var d3=new tp({side:2,alphaTest:.48,map:e2(512,512,e=>{let t=Ey(114);for(let n=0;n<155;n++){let n=t()*K*2,r=Math.sqrt(t())*213,i=256+Math.sin(n)*r,a=256+Math.cos(n)*r,o=.64+(512-a)/512*.44+t()*.32;for(let n=0;n<54;n++){let n=t()*K*2,r=Math.sqrt(t())*42,s=o*(.6+t()*.76);e.fillStyle=`rgb(`+s*64+`,`+s*94+`,`+s*37+`)`,e.beginPath(),e.ellipse(i+Math.cos(n)*r,a+Math.sin(n)*r,6.8,3.8,n,0,K*2),e.fill()}}})});function f3(e,t,n,r){let i=J(e,t,0,n);i.scale.setScalar(.65+r()*.51),Z(i,`#594233`,0,2.41,0,.207,4.87,.62,7);for(let e=0;e<8;e++){let t=e*2.4,n=4.25+r()*2.98,a=(7.9-n)*.78,o=Math.sin(t)*a,s=Math.cos(t)*a;Q(i,`#47372a`,[0,2.2+r(),0],[o,n,s],.097,.23,5);let c=r()*1.6+3;for(let e=0;e<2;e++){let a=r2(i,d3,o,n,s,c,c*.84,t+K*e/2);a.rotation.x=r()*.67-.3}}}function p3(e,t,n,r){let i=5+r()*6,a=i*(.72+r()*.35),o=r()*K;Z(e,`#4c3928`,t,i*.34,n,.21,i*.73,.49,6);for(let r=0;r<3;r++){let s=r2(e,d3,t,i*.71,n,a,a*.94,o+K*r/3);s.rotation.order=`YXZ`,s.rotation.x=.18+.32*r}r2(e,d3,t,i*.84,n,a*.94,a*.92,o).rotation.x=K/2}var m3=new tp({map:e2(768,768,e=>{let t=Ey(432);e.fillStyle=`#a4775a`,e.fillRect(0,0,768,768);for(let n=0;n<96;n++)for(let r=-1;r<40;r++){let i=.74+.36*t();e.fillStyle=`rgb(`+i*160+`,`+i*81+`,`+i*51+`)`,e.fillRect(19.2*r+n%2*9.6,n*8,18.4,7.4)}for(let n=0;n<8e4;n++)e.fillStyle=t()>.5?`#2a120f29`:`#ffeba52b`,e.fillRect(t()*768,t()*768,1,2)})});function h3(e,t,n,r=.48){let i=Math.floor(new q(...t).distanceTo(new q(...n))/r);function a(e){let r=new q(...t).lerp(new q(...n),e/i);return r.y-=Math.sin(e/i*K)*1.33,r}for(let t=0;t<i;t++){let n=a(t),i=a(t+1),o=n.clone().lerp(i,.5);Q(e,t3,n.toArray(),i.toArray(),.014,1,4);let s=Y(e,[`#1454be`,e3,`#e52c28`,`#239e68`,`#ffbf19`][t%5],o.x,o.y-r*.57,o.z,r*.9,r*1.2,.016);s.rotation.order=`YXZ`,s.rotation.y=Math.atan2(n.z-i.z,i.x-n.x),s.rotation.x=.216+Math.sin(t*2.7)*.34,s.rotation.z=Math.atan2(i.y-n.y,r)}}function g3(e,t=8){let n=J(e);for(let e=0;e<4;e++)Z(n,e4,0,.38+.72*e,0,9-e*.8,.76,1,32);let r=new pc(new mf(1,48,24),t4);r.position.set(0,2.66,0),r.scale.set(6.5,6,6.5),n.add(r);for(let e=0;e<32;e++){let t=J(n,0,0,0,e*K/16);Y(t,e4,0,1.11,8.63,1.76,2.221,.53),Y(t,`#453328`,0,1.09,8.932,1.284,1.046,.078),Y(t,`#a2341d`,0,1.714,9.04,1.46,.139,.589).rotation.x=.29,Y(t,e3,0,2.19,8.71,1.794,.112,.761);for(let e=-1;e<=1;e++){Z(t,`#ab7129`,e*.388,1.1,9,.161,.738);for(let n of[.822,1.34])Z(t,n3,e*.388,n,9,.166,.036)}}Z(n,n3,0,8.26,0,2.9,.49,.74,32),Y(n,e3,0,9.5,0,3.45,2.28,3.45);let i=new Ss({map:e2(384,210,e=>{e.fillStyle=`#ffe5a4`,e.fillRect(0,0,384,210);for(let t of[0,1])e.save(),t&&(e.translate(384,0),e.scale(-1,1)),e.strokeStyle=`#18192f`,e.lineWidth=12,e.beginPath(),e.moveTo(8,48),e.quadraticCurveTo(91,-1,161,62),e.stroke(),e.beginPath(),e.moveTo(18,75),e.quadraticCurveTo(81,42,159,88),e.quadraticCurveTo(95,162,18,75),e.fillStyle=`white`,e.fill(),e.stroke(),e.fillStyle=`#152247`,e.beginPath(),e.arc(97,87,27,0,K*2),e.fill(),e.restore();e.fillStyle=`red`,e.beginPath(),e.arc(192,34,16,0,K*2),e.fill(),e.fillStyle=`#1c4195`,e.font=`700 110px Noto Sans Devanagari`,e.fillText(`१`,163,182)})});for(let e=0;e<4;e++)r2(J(n,0,0,0,e*K/2),i,0,9.56,1.73,3.43,2.05);for(let e=0;e<14;e++){let t=2.82-e*.18;Z(n,e%2?`#db8120`:n3,0,10.9+e*.55,0,t,.58,.84,24),Z(n,n3,0,10.72+e*.55,0,t+.13,.105,1,24)}Z(n,n3,0,18.5,0,1.53,.66,.2,24),Z(n,n3,0,19.42,0,.31,2,0);for(let e=0;e<t;e++)h3(n,[0,17,0],[Math.cos(e*K*2/t)*(t>8?17:12),2,Math.sin(e*K*2/t)*(t>8?17:12)],.37);return n}function _3(e){for(let t=0;t<4;t++)Y(e,`#b67452`,0,t*.4+.2,0,12-t,.42,12-t);for(let t=0;t<3;t++){let n=1.6+t*4.25,r=7-t*1.67;Y(e,`#a53b27`,0,n+1.63,0,r,3.3,r);for(let t=0;t<4;t++){let i=J(e,0,n,0,t*K/2);for(let e=-2;e<=2;e++)Y(i,t3,e*r/4,1.52,r*.52,.24,3.14,.32),Q(i,t3,[e*r/4,2,r*.5],[e*r/4,3.4,r*.5+1.58],.122);Y(i,t3,0,1.4,r*.5,r*.37,2.8,.15),Y(i,n3,0,2.78,r*.5,r*.39,.142,.22)}for(let t=0;t<4;t++){let i=Z(e,t==0?`#d88c34`:t==1?`#4a2221`:`#74322a`,0,n+3.1+t*.46,0,(r+4.4-t*1.62)*.707,.53,.84,4);i.rotation.y=K/4}for(let t of[-1,1])for(let i of[-1,1])Q(e,n3,[t*r*.5,n+3.28,i*r*.5],[t*(r*.5+2.29),n+3.57,i*(r*.5+2.29)],.11,.42)}Z(e,n3,0,16,0,.48,3,.04),X(e,n3,0,16,0,1,.8,1)}var v3=new tp({map:o4,emissiveMap:o4,emissive:6905944}),y3=new tp({map:s4,emissiveMap:s4,emissive:5853512}),b3=Array.from({length:16},(e,t)=>{let n=new df,r=n.getAttribute(`uv`);for(let e=0;e<4;e++)r.setXY(e,(t%4+.013+.974*r.getX(e))/4,(3-Math.floor(t/4)+.013+.974*r.getY(e))/4);return n});function x3(e,t,n,r,i,a,o){let s=new pc(b3[t%16],t>=16?y3:v3);s.position.set(n,r,i),s.scale.set(a,o,1),e.add(s)}function S3(e,t=3,n=!1){for(let t=0;t<4;t++)Y(e,`#b67452`,0,t*.4+.2,0,12-t,.42,12-t);for(let r=0;r<t;r++){let i=1.6+r*4.25,a=7-r*(t===5?1.03:1.67);Y(e,m3,0,i+1.63,0,a,3.3,a);for(let t=0;t<4;t++){let r=J(e,0,i,0,t*K/2);for(let e=-2;e<=2;e++)Y(r,t3,e*a/4,1.52,a*.52,.24,3.14,.32),Q(r,t3,[e*a/4,2,a*.5],[e*a/4,3.4,a*.5+1.58],.122);for(let e=-6;e<=6;e++){let t=e*a/13;Y(r,`#291d19`,t,2.79,a*.5+1,.081,.114,2.35),Y(r,`#43251b`,t,1.48,a*.5+.08,.065,2.51,.11),e%3==0&&(Q(r,`#896334`,[t,2.94,a*.5+2],[t,2.55,a*.5+2],.016),Z(r,`#b9863e`,t,2.49,a*.5+2,.094,.16,.35,8))}Y(r,n?`#bab4a8`:t3,0,1.4,a*.5,a*.37,2.8,.15),Y(r,n3,0,2.78,a*.5,a*.39,.142,.22)}for(let t=0;t<4;t++){let r=Z(e,n?t4:t==0?`#733a24`:t%2?`#452e26`:`#55352c`,0,i+3.1+t*.46,0,(a+4.4-t*1.62)*.707,.53,.84,4);r.rotation.y=K/4}for(let t of[-1,1])for(let n of[-1,1])Q(e,n3,[t*a*.5,i+3.28,n*a*.5],[t*(a*.5+2.29),i+3.57,n*(a*.5+2.29)],.11,.42)}Z(e,n3,0,3.25+t*4.25,0,.48,3,.04),X(e,n3,0,3.25+t*4.25,0,1,.8,1)}var C3=`#45231c`,w3=`#922e21`,T3=`#211914`,E3=`#c58936`;function e6(e,t,n,r){let i=Z(e,t4,0,t+r/2,0,n/Math.SQRT2,r,.34,4);i.rotation.y=K/4,Y(e,C3,0,t-.15,0,n+.1,.32,n+.1),Y(e,E3,0,t+.035,0,n+.14,.11,n+.14);for(let i=0;i<4;i++){let a=J(e,0,t,0,i*K/2);for(let e=-7;e<=7;e++){let t=e*n/14;Q(a,`#edd492`,[t,.045,n/2],[t*.34,r+.04,n*.17],.027),e!==7&&(Z(a,E3,t,-.33,n/2,.025,.36,1,6),Z(a,t4,t,-.6,n/2,.118,.21,.5,8))}let o=n/2;Q(a,E3,[o-.1,.04,o-.1],[o+.38,.49,o+.38],.077),X(a,E3,o+.38,.5,o+.38,.2,.22,.2)}}function t6(e,t){for(let n=0;n<5;n++){let r=1.45-.17*n;X(e,t4,0,t+.31+n*.51,0,r,.7,r),Z(e,E3,0,t+.56+n*.51,0,r*.55,.16)}Z(e,t4,0,t+3.01,0,.32,1.31,.02)}function n6(e,t=!1){for(let t=0;t<6;t++)Y(e,T2,0,.122+.24*t,0,16-t*.8,.25,16-t*.8);for(let n=0;n<(t?3:2);n++){let r=1.44+n*6,i=5.2-n*1.51;Y(e,n===0?v4:C3,0,r+2.27,0,i*2,4.56,i*2);for(let n=0;n<4;n++){let a=J(e,0,r,0,n*K/2);for(let e=-3;e<=3;e++){let t=e*(i-.22)/3;if(e){Y(a,C3,t,2.1,i+.13,.27,4.38,.35);for(let e of[.17,.48,3.54,3.79])Y(a,E3,t,e,i+.14,.33,.11,.41);Q(a,C3,[t,2.83,i+.15],[t*1.23,4.41,i+1.96],.113)}}let o=t?t4:`#d6c7ae`;Y(a,T3,0,1.58,i+.074,i*1.09,3.12,.25);for(let e=-1;e<=1;e++){let t=e*i*.31;Y(a,o,t,1.55,i+.23,i*.266,2.98,.19);for(let e of[.64,1.54,2.47])Y(a,C3,t,e,i+.345,i*.208,.79,.058),Y(a,o,t,e,i+.387,i*.18,.7,.059),X(a,E3,t,e,i+.443,.21,.26,.09)}Y(a,E3,0,3.19,i+.31,i*1.12,.11,.13);for(let e=-5;e<=5;e++)X(a,t4,e*i*.105,3.3+.58*Math.cos(e*.29),i+.34,.39,.47,.21)}e6(e,r+4.46,2*i+4.5,2.25)}t6(e,t?20.08:14.08);for(let t of[-1,1]){let n=t*4.8;Z(e,T2,n,1.51,5.71,.46,.36,.78),Z(e,E3,n,2.81,5.71,.093,2.53,.68);for(let t of[1.84,3.17,3.95])Z(e,t4,n,t,5.71,.16,.13,1.67);X(e,E3,n,4.21,5.71,.32,.49,.32);for(let n=0;n<8;n++){let r=t*(1.82+n*.511);Z(e,C3,r,.78,7.31,.13,.16,1.14,8),Z(e,t4,r,.927,7.31,.072,.16,2.18,10)}}if(t){for(let t of[-1,1])h3(e,[t*9,4.9,8],[0,19,0],.35);for(let t of[-1,1]){let n=J(e,t*6,0,0,t*K/2);Y(n,C3,0,2.2,.24,8.1,1.83,.54);for(let e=-6;e<=6;e++){let t=e*.59;Z(n,t4,t,2.16,.63,.244,.85,1,12);for(let e of[1.81,2.51])Z(n,E3,t,e,.63,.26,.082,1,12)}}}}function r6(e,t){let n=t?`#d39e79`:e4,r=t?2:3,i=t?54:90;Y(e,n,0,r*2.1,0,i,4.2*r,17);for(let t of[0,K]){let a=J(e,0,0,0,t);for(let e=0;e<r;e++){let t=e*4.2;Y(a,`#a69783`,0,t+.21,8.61,i,.39,.47),Y(a,e4,0,t+4.02,8.8,i+.32,.37,1.1);for(let e=2-i/2;e<i/2;e+=4){Y(a,T3,e,t+2.09,8.6,2.03,2.93,.29);for(let n=-1;n<=1;n++)Y(a,`#32404c`,e+n*.57,t+2.12,8.8,.48,2.46,.094);Y(a,n,e,t+2.96,8.89,2.13,.092,.2);let r=e-1.9;Z(a,n,r,t+2.1,9.13,.27,3.79,.92);for(let e of[.31,3.67])Y(a,e4,r,t+e,9.16,.74,.31,.74)}}for(let e=0;e<4;e++)Y(a,T2,0,.086+e*.17,10.7-e*.49,12,.18,1)}if(t){Y(e,w3,0,8.7,0,56,.6,20);let t=J(e,0,8.86,0);Y(t,C3,0,2.5,0,11,5,11),e6(t,5,19,4),Y(t,w3,0,10.5,0,6,3,6),e6(t,12,10,2.85),t6(t,14.86)}else{Y(e,`#645552`,0,12.91,0,91,.64,18);for(let t of[-37,0,37])Y(e,e4,t,13.71,0,14,1.15,18)}}var i6=`#5b5249`,a6=`#807564`,o6=`#927044`;function s6(e,t,n=!1,r=!1,i=!1){let a=J(e,0,n?.4:.88,0);Z(a,t,0,.28,0,.21,.62,1.49,12).scale.z=.175,X(a,t,0,.55,0,.73,.36,.425),X(a,t,0,.03,0,.53,.29,.42),Z(a,t,0,.78,0,.108,.35),X(a,t,0,.94,0,.38,.48,.39),X(a,t,0,1.08,0,.41,.285,.426),Q(a,t,[0,1,.18],[0,.915,.235],.034),r&&(Z(a,o6,0,1.27,0,.24,.34,.17,9),X(a,o6,0,1.49,0,.105,.134,.105));for(let e of[-1,1]){X(a,t,e*.18,.935,0,.08,.14,.082),Q(a,t,[e*.27,.56,0],[e*.45,.25,.125],.107,.82),Q(a,t,[e*.45,.25,.125],[e*(i?.048:.254),i?.49:.125,.39],.09,.7),X(a,t,e*(i?.048:.254),i?.5:.125,.39,.11,.23,.122),n?(X(a,t,e*.23,-.05,.2,.66,.33,.58),Q(a,t,[e*.451,-.07,.29],[-e*.15,-.09,.4],.121)):(Q(a,t,[e*.126,.015,0],[e*.268,-.37,.13],.139,.84),Q(a,t,[e*.268,-.37,.13],[e*.288,-.82,0],.111,.73),X(a,t,e*.288,-.816,.073,.2,.136,.35));for(let n=0;n<4;n++)Q(a,t,[e*.21,.67-n*.042,.117],[0,.48-n*.05,.235],.015)}}function c6(e,t){let n=J(e,0,.54,0);if(!t||t===4){if(n.scale.setScalar(1.22),s6(n,i6,!1,t===4),t===4)for(let e of[-1,1])for(let t of[.82,1.38])Q(n,i6,[e*.2,1.37,0],[e*.76,t,0],.074);return}let r=t===1;X(n,i6,0,.86,0,1.23,1.22,1.82),X(n,i6,0,1.32,.59,1.12,1.18,1.08);for(let e of[-1,1]){for(let t of[-.52,.59])Q(n,i6,[e*.38,.02,t],[e*.36,.91,t],.159,1.23);if(X(n,a6,e*.48,1.47,.55,.32,r?.89:.54,r?.62:.29),X(n,`#332d25`,e*.216,1.5,1.067,.091,.085,.08),r&&Q(n,`#c6b89e`,[e*.26,1.14,1],[e*.32,1.18,1.56],.079,.12),t===3)for(let t=0;t<6;t++)Q(n,a6,[e*.42,.89,.21],[e*(.61+t*.035),1.46+t*.13,-1.07+t*.09],.102,.14)}if(r)Q(n,i6,[0,1.46,1],[0,.48,1.26],.182,.65),Q(n,i6,[0,.48,1.26],[0,.32,.92],.12,.86);else{X(n,a6,0,1.24,1.061,.63,.44,.44);for(let e=0;e<15;e++){let t=e*K*2/15;X(n,a6,.56*Math.sin(t),1.32+.6*Math.cos(t),.53,.29,.28,.33)}}}function l6(e,t,n){Y(e,T2,0,.22,0,1.42,.44,1.38),Y(e,`#463937`,0,.78,0,1.01,.8,1.01),Y(e,T2,0,1.22,0,1.22,.12,1.22),Y(e,o6,0,.83,.51,.71,.31,.029);let r=/buddha|king|praying/i.test(t);n?(X(e,o6,0,1.56,0,1,.64,.54),X(e,o6,0,2,0,.469,.6,.51)):s6(J(e,0,1.28,0),o6,r,!/buddha/i.test(t),r)}var u6={"-1_10":{shops:{50:[-3.75,2642.75,-.62025,4.3],51:[-10,2638.75,-.60229,9.71],73:[-40,2620,2.60117,5.83],74:[-35,2611.25,-.35877,4.27],88:[-22.25,2625.25,-.40489,3.81],91:[-57.25,2602,-.41822,4.92],92:[-63,2599.25,-.46365,3.35],96:[-71.25,2594.75,-.47952,14.09]},spans:[[-80.68,2589.32,-60.61,2599.93],[-60.61,2599.93,-40.22,2611.78],[-40.22,2611.78,-22.91,2626.9]],poles:[[-80.68,2589.32,2.12946],[-60.61,2599.93,2.02408],[-40.22,2611.78,2.29348],[-22.91,2626.9,2.28656]],trees:[[-83.98,2594.6],[-26.99,2631.6]]},"0_11":{shops:{92:[100,2707.25,2.73268,16.35],93:[63.75,2689,2.76109,13.46],95:[86.5,2701.75,2.67795,7.83],96:[77,2697,2.67795,11.18],135:[17.25,2659,2.58994,7.63],172:[44.5,2671.75,-.52807,6.95],211:[51,2684.5,2.89661,4.12],212:[36.5,2674.5,2.60117,17.49],219:[49,2679,2.89661,4.12]},spans:[],poles:[[12.08,2650.98,2.12673],[56.81,2677.17,2.07231],[111.41,2708.72,2.09581]],trees:[[25.78,2666.82]]},"1_12":{shops:{0:[484.75,3040.75,1.19781,12.35],21:[469,3082.5,1.22203,11.7],44:[463.75,3095,1.17601,6.5],45:[454.25,3002.75,2.48055,5.7],47:[472.5,3066.5,1.21203,8.54],48:[479.75,3055.75,1.13417,8.28],54:[458.5,3112.75,1.13095,9.39],66:[462,3103,1.10715,6.71],88:[359.75,2928.5,2.69717,11.63],99:[335.75,2917.5,2.77761,11.24],124:[347.5,2922,2.72337,9.85],128:[430.25,2973,-.53172,9.86],142:[472,3017.5,2.45586,14.21],154:[381.5,2925.5,-.41822,9.85],158:[408.25,2954.25,-.62025,4.3],161:[398.5,2945.25,-.61073,6.1],203:[432.25,2987,2.31274,8.14],253:[445.5,2996.75,2.4371,13.12],280:[466.5,3116,-1.81577,4.12]},spans:[[326.91,2915.59,354.05,2924.75],[354.05,2924.75,370.14,2930.22],[370.14,2930.22,384.93,2941.72],[384.93,2941.72,399.5,2960.67],[399.5,2960.67,412.24,2972.69],[412.24,2972.69,435.76,2989.77],[435.76,2989.77,449.53,2999.74],[449.53,2999.74,467.37,3013.06],[480.17,3049.8,471.45,3074.31],[471.45,3074.31,464.2,3096.22],[464.2,3096.22,456.72,3118.22]],poles:[[326.91,2915.59,-1.34162],[354.05,2924.75,-1.24293],[370.14,2930.22,-1.24293],[384.93,2941.72,-.46541],[399.5,2960.67,-.77964],[412.24,2972.69,-.927],[435.76,2989.77,-.94406],[449.53,2999.74,-.94406],[467.37,3013.06,-.74952],[471.45,3074.31,.33981],[464.2,3096.22,.31845],[456.72,3118.22,.24702]],trees:[[328.75,2907.68],[392.19,2938.07],[440.52,2983.19]]},"1_13":{shops:{4:[454.75,3151.75,-2.25653,7.11],179:[471.5,3214,2.63449,10.3]},spans:[[456.72,3118.22,448.5,3139.14],[448.5,3139.14,437.53,3165.99],[437.53,3165.99,431.1,3181.72],[440.49,3192.31,461.47,3200.78],[461.47,3200.78,479.6,3214.04]],poles:[[448.5,3139.14,.38781],[437.53,3165.99,.38781],[431.1,3181.72,.38781],[440.49,3192.31,-1.23156],[461.47,3200.78,-1.08243],[479.6,3214.04,-.88261]],trees:[[445.05,3169.06],[442.24,3187.33]]},"2_12":{shops:{157:[489.5,3049.5,-1.9513,10.77],183:[475.25,3092,-1.8837,17.87]},spans:[[467.37,3013.06,485.91,3033.76],[485.91,3033.76,480.17,3049.8]],poles:[[485.91,3033.76,.35251],[480.17,3049.8,.34215]],trees:[]},"2_13":{shops:{70:[569,3289,-.588,3.61],133:[532.75,3253,-.74542,8.85],136:[540.75,3260,-.67474,3.2],140:[544,3262.5,-.6435,5],144:[549.25,3268.5,-.74542,8.85],145:[541.25,3272,2.33056,13.79],147:[553,3287.75,2.85014,5.22],154:[584.5,3329.25,2.49809,12.5],201:[582.25,3305,-.9273,12.5],210:[600.5,3337.5,-.68573,14.21],229:[484.25,3223.5,2.51757,15.4],234:[562.5,3282.25,-.68232,10.31]},spans:[[479.6,3214.04,496.99,3228.99],[496.99,3228.99,514.28,3244.15],[514.28,3244.15,530.93,3259.93],[530.93,3259.93,549.78,3277.71],[549.78,3277.71,563.9,3291.75],[563.9,3291.75,576.36,3310.63],[576.36,3310.63,588.58,3330.07],[588.58,3330.07,600.8,3349.55]],poles:[[496.99,3228.99,-.85074],[514.28,3244.15,-.85074],[530.93,3259.93,-.82615],[549.78,3277.71,-.78781],[563.9,3291.75,-.74652],[576.36,3310.63,-.57906],[588.58,3330.07,-.55982],[600.8,3349.55,-.55982]],trees:[[500.47,3225.02],[553.51,3273.96],[593.06,3327.26]]},"2_14":{shops:{80:[695.5,3479.5,2.35619,8.49],81:[688.25,3473,2.41495,6.02],82:[683.75,3467.5,2.41495,6.02],87:[676,3458,2.35619,9.9],88:[662.5,3442,2.35619,7.07],89:[668.25,3448.5,2.31274,8.14],124:[678.25,3450,-.85197,5.32],125:[687.75,3456.5,-.72664,6.02],128:[695.5,3469.75,-.74838,9.55],132:[716,3471.75,1.05165,4.03],213:[667.75,3436.25,-.70226,8.51],215:[658.75,3422.5,-.67474,9.6],222:[612.25,3370,2.46685,9.6],233:[623,3364.75,-.61073,6.1],234:[644.25,3396.5,-.6288,6.8],235:[632,3382.5,-1.03038,5.83]},spans:[[600.8,3349.55,613.85,3368.61],[613.85,3368.61,626.89,3387.55],[626.89,3387.55,639.79,3406.55],[639.79,3406.55,652.53,3425.69],[652.53,3425.69,666.48,3444.3],[666.48,3444.3,681.91,3461.39],[681.91,3461.39,699.22,3477.37],[699.22,3477.37,718.89,3489.09]],poles:[[613.85,3368.61,-.60314],[626.89,3387.55,-.60314],[639.79,3406.55,-.5871],[652.53,3425.69,-.5871],[666.48,3444.3,-.7291],[681.91,3461.39,-.73925],[699.22,3477.37,-1.03516],[718.89,3489.09,-.99235],[719.51,3476.28,-2.52833]],trees:[[631.24,3384.55],[670.42,3440.79]]},"3_13":{shops:{139:[778.25,3361.25,.99649,10.12],204:[782,3348.5,1.10715,8.94]},spans:[[777.86,3380.15,788.78,3356.56],[788.78,3356.56,798.45,3357.09]],poles:[[788.78,3356.56,-2.70781],[798.45,3357.09,-.87906]],trees:[[782.54,3353.67]]},"3_14":{shops:{21:[753.25,3421.75,-2.11122,8.75],22:[755.75,3409,1.05841,9.18],24:[727.25,3498,2.6311,14.33],34:[936.5,3464,2.49809,10],36:[928.25,3458.25,2.45586,7.11],37:[919.25,3452.25,2.60117,8.75],38:[910,3446.5,2.49809,10],122:[926.25,3451,-.63503,11.8],129:[947,3464,-.5586,9.43],130:[957,3471.75,-.60229,9.71],154:[733.75,3457.75,-2.19105,4.3],155:[738.5,3453.5,-2.24554,6.4],156:[743,3446,-2.1294,9.43],173:[728.75,3452,.87606,3.91],174:[725.5,3456,.9273,5],175:[722.5,3462.25,.942,6.8],178:[728.25,3460.5,-2.18152,6.1],179:[723.25,3468.75,-2.17634,7.91],182:[742.75,3493.75,-.62025,4.3],197:[762,3398.75,1.08632,10.74],199:[751.25,3416.5,.96007,6.1],201:[747.25,3430.25,-2.1451,10.12],202:[870.75,3417.5,2.53379,14.01],206:[852,3404.75,2.67795,3.35],210:[873,3414.5,-.67474,12.81],241:[830.25,3386.25,2.45586,7.11],242:[824.75,3382,2.55359,5.41],251:[838.75,3394.75,2.48055,5.7],255:[846.25,3400.25,2.48055,5.7],293:[946,3470.25,2.51611,11.1],303:[954,3474.75,2.53087,6.1],320:[785,3370,-1.89255,3.16],322:[787.75,3362.5,-1.86225,5.22],329:[888.75,3426.5,-.70863,4.61],332:[915.25,3442.25,-.62025,4.3],347:[886.25,3429.25,2.50884,9.3],352:[746.25,3424.25,.90975,5.7],353:[741.5,3429.25,.89606,3.2],356:[825,3373,-.588,7.21]},spans:[[718.89,3489.09,738.15,3501.67],[719.51,3476.28,731.83,3456.7],[731.83,3456.7,744.49,3437.49],[744.49,3437.49,756.55,3417.87],[756.55,3417.87,768.33,3398.01],[768.33,3398.01,777.86,3380.15],[798.45,3357.09,815.87,3372.01],[815.87,3372.01,833.25,3387.07],[833.25,3387.07,850.76,3401.95],[850.76,3401.95,863.9,3413],[863.9,3413,891.55,3434.46],[891.55,3434.46,903.45,3442.81],[903.45,3442.81,927.98,3457.44],[927.98,3457.44,946.92,3470.49]],poles:[[738.15,3501.67,-.99235],[731.83,3456.7,-2.57937],[744.49,3437.49,-2.58087],[756.55,3417.87,-2.59083],[768.33,3398.01,-2.62304],[777.86,3380.15,-2.70781],[815.87,3372.01,-.85658],[833.25,3387.07,-.85658],[850.76,3401.95,-.85067],[863.9,3413,-.91067],[891.55,3434.46,-.91112],[903.45,3442.81,-1.10791],[927.98,3457.44,-.96763],[946.92,3470.49,-.96763]],trees:[[895.77,3429.02]]}},d6=[[`Mahapal Road`,332,2913.5,1.9],[`Mangalbazar Marg`,400,2956,2.24],[`Okubahal · Rudrabarna Road`,585,3320.5,2.57],[`Chha Baha Jagmadu Pukhu Marg`,101.5,2706,-1.04],[`Sundhara Okubhal Street`,749.2,3424.5,.542],[`Mahabouddha Marga`,843,3391,2.25]],f6=[[`लालीगुराँस किराना पसल`,`LALIGURANS KIRANA STORE`,`#ad3029`],[`पाटन चिया घर`,`PATAN TEA HOUSE`,`#165e59`],[`मंगलबजार कपडा पसल`,`MANGALBAZAR TEXTILES`,`#843544`],[`ललित कला`,`METAL CRAFTS`,`#313c49`],[`नेवारी खाजा घर`,`NEWARI KHAJA GHAR`,`#92322a`],[`महापाल पुस्तक पसल`,`MAHAPAL BOOKS`,`#204d69`],[`पाटन हस्तकला`,`PATAN HANDICRAFTS`,`#704329`],[`फलफूल पसल`,`FRESH FRUIT`,`#536c38`]],p6,m6=`#2b211e`,h6=`#be9258`,g6=l4(`red_bricks_04`,2.8,1.2,0xb99b88);function _6(e,t,n,r){let[i,a,o,s]=t,c=J(e,i,0,a,o),l=s-.1,u=Math.max(1,Math.round(l/3.4)),d=r%8;Y(c,m6,0,1.52,.06,l,3.04,.18),Y(c,T2,0,.095,.28,l,.19,.59);for(let e=0;e<u;e++){let t=((e+.5)/u-.5)*l;if(x3(c,(r+e)%8,t,1.33,.163,l/u-.1,2.26),Y(c,`#5e3a28`,t-l/u/2,1.36,.22,.15,2.41,.24),(r+e)%3==0)for(let e=0;e<9;e++){let n=.46+e*13%7*.044;Y(c,[`#dd9a20`,`#c43728`,`#efc873`,`#176666`][(r+e)%4],t+(e-4)*.22,2.34-n/2,.34,.193,n,.05)}}if(Y(c,f6[d][2],0,2.81,.27,l+.09,.83,.49),function(e,t,n){p6||=new tp({map:e2(1024,1024,e=>{f6.forEach(([t,n,r],i)=>{let a=128*i;e.fillStyle=r,e.fillRect(0,a,1024,128),e.strokeStyle=`#dfb976`,e.lineWidth=3,e.strokeRect(6,a+6,1012,116),e.fillStyle=`#ffedcb`,e.textAlign=`center`,e.font=`700 69px "Noto Sans Devanagari"`,e.fillText(t,512,a+77,960),e.font=`800 26px Barlow`,e.fillText(n,512,a+109,960)})}),emissive:2561285,emissiveIntensity:.28});let r=new df,i=r.getAttribute(`uv`);for(let e=0;e<4;e++)i.setY(e,(7-t+.02+.96*i.getY(e))/8);n2(e,r,p6,0,2.8,.55,n,.75,1)}(c,d,Math.min(l,8)),Y(c,m6,0,3.23,.31,l+.14,.08,.74),r%3==1){let e=J(c,l*.42,0,.62);Y(e,m6,0,3.86,0,.065,1.4,.09),Y(e,h6,0,4.17,.19,.17,.73,.89);for(let t of[-1,1])Y(e,m6,t*.092,4.18,.18,.01,.54,.69)}if(r%3!=0){Y(c,`#764832`,0,.46,.53,1.95,.64,.47);for(let e=0;e<4;e++)Y(c,`#ae7952`,0,.24+.15*e,.78,1.98,.096,.036);for(let e=0;e<10;e++)X(c,[`#ad4127`,`#ed9a15`,`#81932b`][(e+d)%3],e*.18-.81,.87,.57,.22,.22,.23,!0)}for(let e=3.27;e+2.35<n;e+=3.08){Y(c,g6,0,e+1.44,.035,l,Math.min(2.98,n-e),.14);for(let t=0;t<u;t++){let n=((t+.5)/u-.5)*l,r=Math.min(2.45,l/u-.34);Y(c,m6,n,e+1.49,.19,r,1.62,.21),Y(c,`#526061`,n,e+1.49,.303,r-.15,1.44,.048);for(let t of[-1,1])Y(c,m6,n+t*r*.183,e+1.49,.36,.068,1.5,.068),Y(c,`#4a3024`,n,e+1.49+t*.81,.31,r+.22,.13,.46);Y(c,m6,n,e+1.8,.36,r,.075,.07)}}}var v6;function y6(e,t,n){v6||=new tp({side:2,alphaTest:.46,map:e2(384,384,e=>{let t=Ey(81);for(let n=0;n<220;n++){let r=t()*2*K,i=Math.sqrt(t())*157,a=192+i*Math.sin(r),o=192+i*Math.cos(r);e.fillStyle=[`#5a458a`,`#957abb`,`#b594e9`,`#745699`,`#394936`,`#8971c1`][n%6];for(let n=0;n<32;n++)e.beginPath(),e.ellipse(a+t()*41-20,o+t()*33-16,5,3,t()*K,0,2*K),e.fill()}})});let r=Ey(Math.round(t*100+n)),i=J(e,t,0,n);Z(i,`#554033`,0,1.9,0,.19,3.8,.58,7);for(let e=0;e<7;e++){let t=e*2.4,n=1.91*Math.cos(t),a=1.91*Math.sin(t),o=4.75+r()*2.41;Q(i,`#48362f`,[0,2.54+r(),0],[n,o,a],.11,.23,6);for(let e=0;e<3;e++)r2(i,v6,n,o,a,4.8,3.4,t+e*K/3).rotation.x=e*.43}}var b6={},x6={};function S6(e){[b6,x6]=e}function C6(e,t,n,r){let i=J(e,t,0,n,r);Z(i,`#454443`,0,1.85,0,.069,3.7,1,8);for(let e=0;e<5;e++)Z(i,e%2?`#343337`:`#e0bd53`,0,.19+e*.27,0,.103,.27,1,8);for(let e=0;e<2;e++){let t=J(i,0,3.34,0,e*Math.PI);Y(t,`#23252a`,0,0,.16,.37,1.01,.16);for(let e=0;e<3;e++){let n=.304*(1-e);Z(t,e===1?`!#ffac35`:e===0?`#531f1c`:`#133428`,0,n,.248,.119,.047,1,12).rotation.x=Math.PI/2,Y(t,`#25282b`,0,n+.134,.31,.316,.025,.21)}}}var w6=[],T6=new Map,E6=new Map;function eb(e,t,n){e.has(t)||e.set(t,[]),e.get(t).push(n)}function tb(e,t,n,r){return T6.get(e)?.find(([,,e,i,a])=>a.length?r(a,t*2,n*2):Math.hypot(e-t,i-n)<9)}var nb=e=>e===`hospital`||e===`clinic`,rb=new tp({side:2,vertexColors:!0,map:e2(768,512,e=>{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`#645e57`),t.addColorStop(.17,`#b9b3a8`),t.addColorStop(.68,`#ebe8e1`),t.addColorStop(1,`#cec8bf`);for(let n=0;n<2;n++){e.save(),e.translate(0,n*256),e.fillStyle=t,e.fillRect(0,0,768,256);for(let t=0;t<4;t++){let r=12+t*192;e.fillStyle=`#746e61`,e.fillRect(r,39,165,150),e.fillStyle=`#1d2930`,e.fillRect(r+2,42,161,144);for(let i=0;i<3;i++)e.fillStyle=(i+t+n)%4?`#506771`:`#23303b`,e.fillRect(r+6+i*52,48,47,132),e.fillStyle=`#9eabb1`,e.fillRect(r+6+i*52,48,47,31),e.fillStyle=`#242d33`,e.fillRect(r+4,79,156,5);e.fillStyle=`#f3ebda`,e.fillRect(r-5,187,176,7)}e.fillStyle=`#36414a`,e.fillRect(0,239,768,17),e.restore()}})}),ib;async function ab(){let e=await fetch(`./relief.f32`);if((ib=new Float32Array(await e.arrayBuffer())).length!==676**2)throw Error(`Missing valley elevation`)}function ob(e,t){let n=un.clamp((e+11e3)/40,0,674.999),r=un.clamp((t+12e3)/40,0,674.999),i=Math.floor(n)+676*Math.floor(r),a=n%1,o=r%1,s=un.smoothstep(Math.max(Math.abs(e),Math.abs(t)),4350,5350);return!s||!ib?0:s*((ib[i]*(1-a)+ib[i+1]*a)*(1-o)+(ib[i+676]*(1-a)+ib[i+677]*a)*o)}var sb=Math.PI,cb=sb*2,lb=.61,ub=l4(`red_bricks_04`,2.4,1.4),db=[],fb=Array.from({length:72},(e,t)=>(t+.5)*cb/72).filter(e=>Math.abs(Math.sin(2*e))>=.28),pb=-1,mb=0;function hb(e,t,n=!1){let r=Math.hypot(e,t);if(r<12||r>15.5)return!1;let i=fb.findIndex(n=>Math.hypot(e-lb*21.5*Math.cos(n),t-lb*21.5*Math.sin(n))<2.28);return i<0?!1:(n&&(pb=i,mb=performance.now()),!0)}function gb(e){let t=Ey(56),n=e2(512,512,e=>{e.fillStyle=`#c9962b`,e.fillRect(0,0,512,512);for(let n=0;n<2600;n++){let n=t()*512,r=t()*512,i=4+t()*13,a=e.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,t()>.5?`rgba(255,224,140,.5)`:`rgba(140,96,20,.45)`),a.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=a,e.beginPath(),e.arc(n,r,i,0,7),e.fill()}e.strokeStyle=`rgba(120,80,16,.35)`;for(let t=0;t<=512;t+=64)e.beginPath(),e.moveTo(t,0),e.lineTo(t,512),e.stroke(),e.beginPath(),e.moveTo(0,t),e.lineTo(512,t),e.stroke()}),r={box:new ru(1,1,1),cyl:new au(1,1,1,12),cone:new ou(1,1,12),pyr:new ou(1,1,4).rotateY(sb/4),sph:new mf(1,10,8),dome:new mf(1,40,16,0,cb,0,sb/2),tor:new hf(1,.12,6,20,sb)},i=new ep({map:n,specular:0xe6b151,shininess:21,emissive:3348736}),a=new Map([[0xe0aa22,i],[0xf2eee2,e4],[0x9c432c,ub]]);function o(t,n,r,i,o,s=1,c=1,l=1,u=0,d=0,f=0){let p=a.get(n);p||(p=new tp({color:n}),a.set(n,p));let m=n2(e,t,p,r,i,o,s,c,l);return m.rotation.set(f,u,d,`YXZ`),m}return{G:r,gold:0xe0aa22,dark:3482908,maroon:8068900,brick:0x9c432c,white:0xf2eee2,stone:0x9a958b,gilded:i,add:o,box:(e,t,n,i,a,s,c,l=0)=>o(r.box,c,e,t+a/2,n,i,a,s,l),ball:(e,t,n,i,a,s,c)=>o(r.sph,c,e,t,n,i,a,s),cyl:(e,t,n,i,a,s)=>o(r.cyl,s,e,t+a/2,n,i,a,i),cone:(e,t,n,i,a,s,c=r.cone)=>o(c,s,e,t+a/2,n,i,a,i),frame:(e,t,n,r,i)=>{let a=Math.cos(i),s=Math.sin(i);return(c,l,u,d,f,p=1,m=p,h=p,g=0)=>o(c,l,e+(u*a+f*s)*r,t+d*r,n+(f*a-u*s)*r,p*r,m*r,h*r,i,g)},lathe:(e,t=16)=>new uf(e.map(e=>new H(e[0],e[1])),t),tube:(e,t=.15)=>new gf(new _u(e.map(e=>new q(...e))),9,t,6),hi:new mf(1,9,6),curl:new lf(1,0),flame:new ou(1,1,6)}}function _b(e,t,n){let r=J(e,119,0,0,sb/2),i=`#50281b`,a=(e,t,a,o,s,c)=>{let l=new au(.25,.707,c,4).rotateY(sb/4);n2(r,l,`#834128`,e,t,a,o,1,s),Y(r,i,e,t-c/2,a,o+.16,.19,s+.16),Y(r,n,e,t-c/2+.1,a,o+.2,.07,s+.2)};for(let e of[-1,1]){let o=e*5.7;Y(r,t,o,3,0,1.95,6,1.95),Y(r,i,o,6.1,0,2.55,.48,2.55),a(o,6.85,0,3.24,3.24,1.25);let s=e*9.3;Y(r,t,s,1.38,5,4.2,2.76,4.2),Y(r,i,s,2.94,5,4.56,.48,4.56),a(s,3.94,5,5.4,5.4,1.67),Z(r,n,s,5.06,5,.23,.9,.06),Y(r,i,s,1.71,7.16,2.36,1.35,.18),Y(r,`#221b1a`,s,1.71,7.26,2.08,1.1,.05);for(let e of[-.64,0,.64])Y(r,n,s+e,1.71,7.3,.052,1.15,.04);Y(r,i,s,1.1,7.36,2.79,.12,.7)}Y(r,i,0,5.8,0,13.8,1.65,1.37),a(0,7.47,0,15.6,3.6,1.8);for(let e=-4;e<=4;e++){let t=e*1.5,i=8.7-Math.abs(e)*.23;Z(r,n,t,i,0,.19,1,.05),X(r,n,t,i-.37,0,.42,.42,.42)}r2(r,new tp({map:e2(1024,160,e=>{e.fillStyle=`#792619`,e.fillRect(0,0,1024,160),e.strokeStyle=e.fillStyle=`#ffdf89`,e.lineWidth=6,e.strokeRect(7,7,1010,146),e.font=`bold 104px 'Noto Sans Devanagari', sans-serif`,e.textAlign=`center`,e.fillText(`स्वयम्भू महाचैत्य`,512,125,968)})}),0,5.8,.7,9,1.48),o2(r)}function vb(e){let t=new li,n=`#876044`,r=`#c68765`;X(t,n,0,.52,0,.71,.88,.96),X(t,r,0,.48,.3,.48,.6,.33),X(t,n,0,1.12,.08,.6,.6,.6),X(t,r,0,1.04,.34,.36,.3,.32);for(let e of[-1,1])X(t,r,e*.3,1.18,.02,.24,.24,.17),X(t,`#251a16`,e*.12,1.2,.352,.065,.07,.064),Q(t,n,[e*.32,.83,.12],[e*.44,.19,.49],.115,.72),Q(t,n,[e*.31,.29,.01],[e*.32,.13,.58],.13,.78),X(t,r,e*.44,.12,.51,.17,.14,.24);o2(t);let i=new gf(new _u([new q,new q(.15,.5,-.55),new q(.05,1.25,-.75),new q(-.2,1.75,-.45)]),14,.055,6);for(let[r,a,o,s,c]of[[22,36,4,1,.63],[-10,36,16,2.6,.54],[8,36,-14,-1,.6],[118,0,2.28,1.5,.65],[76,18.05,-3.17,.04,.58],[52,27.65,3.17,3,.61]]){let l=J(e,r,a,o,s);l.scale.setScalar(c),l.add(t.clone());let u=n2(l,i,n,0,.62,-.42);u.onBeforeRender=()=>{u.rotation.z=.36*Math.sin(performance.now()*.002+r)}}}var yb=Math.PI,bb=yb*2,xb=-3530.6,Sb=-1779.3,Cb=-.123;function wb(e,t,n=0){let r=e-xb,i=t-Sb;return Math.abs(r*Math.cos(Cb)-i*Math.sin(Cb))<4.1+n&&Math.abs(r*Math.sin(Cb)+i*Math.cos(Cb))<14.5+n}var Tb={"-6_-4":[[-2708,-1444,-2709,-1442,-2705,-1441,-2701,-1440,-2624,-1440,-2622,-1448,-2619,-1460,-2619,-1461,-2618,-1463,-2612,-1487,-2609,-1497,-2686,-1518]],"-6_-3":[[-2693,-1438,-2690,-1437,-2681,-1434,-2671,-1431,-2653,-1426,-2629,-1419,-2627,-1428,-2624,-1440,-2701,-1440]],"-3_-3":[[-1190,-1007,-1196,-960,-960,-960,-960,-989],[-1121,-1233,-1130,-1223,-1146,-1201,-1182,-1064,-1185,-1019,-960,-1002,-960,-1228,-1115,-1285]],"-3_-2":[[-960,-480,-960,-960,-1196,-960,-1198,-944,-1200,-933,-1147,-932,-1153,-832,-1206,-829,-1207,-804,-1202,-786,-1191,-764,-1185,-741,-1184,-713,-1191,-688,-1201,-667,-1209,-653,-1231,-489],[-1231,-480,-960,-480,-960,-480,-1231,-489]],"-2_-3":[[-738,-972,-960,-989,-960,-960,-737,-960],[-738,-984,-767,-1157,-960,-1228,-960,-1002]],"-2_-2":[[-953,-480,-724,-480,-733,-898,-746,-898,-745,-910,-744,-921,-734,-920,-737,-960,-960,-960,-960,-480]],"-2_-1":[[-724,-472,-724,-480,-953,-480],[-724,-472,-953,-480,-960,-480,-960,0,-704,0]],"-2_-7":[[-778,-2880,-646,-2880,-661,-2899,-744,-2926,-766,-2922]],"-2_-6":[[-788,-2848,-799,-2816,-793,-2798,-776,-2778,-754,-2767,-720,-2761,-695,-2765,-682,-2779,-663,-2806,-652,-2820,-640,-2850,-639,-2872,-646,-2880,-778,-2880]],"11_6":[[5618,2901,5614,2937,5640,2936,5656,2937,5669,2947,5678,2950,5721,2968,5725,2918,5716,2907,5709,2903,5700,2894,5689,2888,5660,2889],[5503,2981,5507,3013,5569,3004,5562,2968]],"10_-17":[[5140,-8016,5091,-7962,5132,-7924,5182,-7978]],"9_-21":[[4506,-9789,4598,-9767,4620,-9767,4680,-9900,4699,-9933,4657,-9933,4639,-9936,4628,-9941,4614,-9951]],"7_7":[[3741,3682,3740,3687,3733,3699,3748,3723,3760,3742,3771,3759,3795,3749,3802,3733,3808,3724,3809,3713,3816,3689,3816,3664,3787,3604,3748,3634,3738,3626,3719,3641,3735,3653,3734,3664,3738,3668,3737,3672,3739,3674],[3574,3424,3623,3441,3631,3419,3638,3360,3585,3360]],"7_6":[[3607,3304,3589,3331,3585,3360,3638,3360,3646,3287,3628,3281]],"1_8":[[508,4043,513,4047,527,4053,539,4041,498,3999,481,4016],[535,4085,595,4120,640,4129,674,4161,717,4201,753,4209,806,4210,854,4194,900,4186,911,4198,952,4157,960,4146,960,3840,480,3840,480,4051]],"0_7":[[480,3832,480,3568,423,3554,345,3554,305,3589,268,3654,267,3713,332,3801,364,3840,470,3840],[479,3439,447,3478,398,3549,382,3548,357,3534,335,3526,308,3531,300,3527,279,3518,274,3515,258,3508,235,3498,226,3494,214,3493,195,3492,187,3492,164,3491,144,3514,134,3527,114,3558,121,3588,109,3595,64,3621,40,3629,0,3646,0,3840,480,3840,480,3440]],"0_8":[[470,3840,364,3840,379,3858,446,3859],[20,4023,26,4013,51,4010,109,4016,105,4035,152,4041,162,3945,191,3933,269,3943,307,3948,373,3961,402,3967,463,4035,476,4048,480,4051,480,3840,0,3840,0,4023]],"1_7":[[604,3732,573,3691,559,3646,505,3574,480,3568,480,3832],[950,3682,909,3658,885,3648,876,3646,868,3646,858,3649,835,3662,826,3666,809,3661,731,3619,651,3594,630,3584,579,3468,525,3458,480,3440,480,3840,960,3840,960,3689]],"4_6":[[2346,2913,2328,2938,2370,2985,2400,2953,2400,2940,2353,2904]],"5_6":[[2407,2945,2400,2940,2400,2953]],"4_5":[[1999,2564,2003,2536,1975,2537,1970,2566]],"1_3":[[635,1877,677,1797,645,1781,603,1860]],"4_-10":[[2187,-4628,2130,-4631,2126,-4598,2136,-4596,2135,-4540,2193,-4530,2195,-4542,2230,-4538,2253,-4618,2243,-4623,2246,-4637,2204,-4642]],"-6_-11":[[-2846,-4800,-2846,-4800,-2730,-4800,-2752,-4855,-2766,-4885,-2787,-4917]],"-6_-10":[[-2850,-4792,-2840,-4792,-2837,-4791,-2834,-4768,-2822,-4771,-2793,-4750,-2764,-4731,-2762,-4732,-2734,-4754,-2729,-4760,-2737,-4771,-2747,-4791,-2730,-4799,-2730,-4800,-2846,-4800]],"-3_-9":[[-1228,-3923,-1040,-3861,-1019,-3934,-1023,-3944,-1031,-3956,-1043,-3961,-1070,-3966,-1138,-3980,-1171,-3992,-1197,-4001]],"-3_-1":[[-1262,-48,-1262,-26,-1251,-6,-1240,0,-960,0,-960,-480,-1231,-480]],"-3_0":[[-1230,6,-1153,24,-1060,46,-1045,47,-1037,44,-1022,33,-1009,29,-993,28,-975,31,-961,37,-960,38,-960,0,-1240,0]],"-2_0":[[-950,46,-941,57,-926,72,-752,110,-735,99,-728,69,-719,53,-706,36,-703,26,-704,0,-960,0,-960,38]],"40_12":[[19330,6016,19325,6056,19321,6095,19313,6171,19305,6240,19564,6240,19566,6126,19564,6090,19567,6061,19564,6031,19549,6030,19550,5951,19532,5952,19533,5881,19513,5881,19513,5925,19453,5924,19453,5896,19432,5902,19433,5933,19369,5935,19368,5903,19365,5891,19347,5891],[19309,6172,19318,6080,19324,6034,19331,5974,19309,6014,19292,6037,19282,6048,19266,6056,19253,6060,19200,6071,19200,6240,19301,6240]],"40_13":[[19304,6255,19304,6269,19309,6283,19347,6285,19377,6286,19544,6298,19563,6277,19564,6240,19305,6240],[19272,6267,19288,6263,19293,6260,19299,6256,19300,6244,19301,6240,19200,6240,19200,6263]],"8_-6":[[4048,-2434,4166,-2402,4201,-2490,4196,-2496,4192,-2504,4192,-2513,4194,-2523,4215,-2576,4216,-2583,4212,-2588,4104,-2634]],"3_-10":[[1839,-4741,1855,-4730,1876,-4764,1850,-4779]],"2_-19":[[1332,-8640,1397,-8640,1440,-8670,1440,-8715],[1374,-8743,1350,-8723,1321,-8700,1251,-8663,1248,-8640,1290,-8640,1310,-8654,1381,-8706,1440,-8748,1440,-8788]],"2_-18":[[1247,-8581,1247,-8533,1397,-8640,1332,-8640],[1244,-8607,1290,-8640,1248,-8640]],"3_-19":[[1870,-9005,1736,-8912,1488,-8748,1440,-8715,1440,-8670,1503,-8715,1542,-8744,1626,-8799,1796,-8915,1861,-8954,1920,-8997,1920,-9041],[1916,-9117,1837,-9057,1690,-8958,1440,-8788,1440,-8748,1495,-8786,1583,-8846,1705,-8931,1790,-8986,1894,-9059,1920,-9077,1920,-9120,1919,-9120]],"4_-20":[[2295,-9290,2245,-9264,2189,-9227,2133,-9190,2048,-9133,2029,-9120,2089,-9120,2102,-9129,2129,-9146,2197,-9196,2277,-9241,2352,-9270,2342,-9310],[2245,-9346,2111,-9257,2083,-9238,1920,-9121,1920,-9120,1983,-9120,2064,-9174,2196,-9264,2255,-9299,2276,-9310,2297,-9319,2334,-9331,2374,-9341,2343,-9376]],"4_-19":[[2017,-9112,1920,-9041,1920,-8997,2002,-9058,2041,-9086,2089,-9120,2029,-9120],[1974,-9114,1983,-9120,1920,-9120,1920,-9077]],"8_-9":[[3878,-4152,3880,-4142,3899,-4116,4021,-4184,4015,-4196,3995,-4194,3990,-4197,3986,-4201,3974,-4227,3976,-4232,3966,-4242,3933,-4264,3902,-4214]],"5_-11":[[2837,-5001,2783,-5025,2769,-4992,2823,-4968],[2490,-5205,2505,-5223,2516,-5240,2449,-5269,2432,-5248,2400,-5211,2400,-5202,2459,-5163]],"5_-12":[[2737,-5372,2744,-5398,2726,-5406,2713,-5384]],"2_-11":[[1159,-4882,1197,-4875,1200,-4879,1219,-4875,1240,-4940,1165,-4950]],"5_-7":[[2756,-3195,2795,-3180,2811,-3227,2773,-3238]],"11_-7":[[5645,-2880,5760,-2880,5760,-2924]],"11_-6":[[5756,-2584,5706,-2706,5731,-2761,5760,-2824,5760,-2880,5645,-2880,5524,-2834,5489,-2802,5459,-2768,5435,-2737,5417,-2704,5400,-2662,5381,-2583,5380,-2533,5447,-2525,5472,-2546,5479,-2549,5545,-2549,5599,-2529,5731,-2459,5760,-2445,5760,-2581]],"12_-7":[[5775,-2930,5760,-2924,5760,-2880,5790,-2880]],"12_-6":[[5844,-2510,5760,-2581,5760,-2445,5795,-2429],[5770,-2845,5779,-2865,5792,-2872,5790,-2880,5760,-2880,5760,-2824]],"10_-4":[[5280,-1731,5280,-1821,5243,-1740]],"11_-5":[[5489,-1995,5366,-2010,5325,-1920,5472,-1920]],"11_-4":[[5420,-1698,5472,-1920,5325,-1920,5280,-1821,5280,-1731],[5760,-1794,5760,-1824,5708,-1911,5695,-1910,5684,-1902,5681,-1891,5679,-1746]],"12_-4":[[5773,-1802,5760,-1824,5760,-1794]],"-4_15":[[-1727,7645,-1755,7608,-1852,7577,-1859,7618,-1854,7640,-1818,7680,-1769,7680]],"-4_16":[[-1772,7682,-1769,7680,-1818,7680,-1816,7682,-1775,7711]],"35_11":[[17260,5625,17234,5633,17189,5691,17156,5723,17125,5744,17086,5759,17079,5760,17280,5760,17280,5624]],"35_12":[[17028,5771,16982,5791,16883,5827,16876,5832,16845,5872,16831,5865,16821,5890,16834,6008,17029,6064,17107,6089,17185,6112,17280,6144,17280,5760,17079,5760]],"36_11":[[17280,5624,17280,5760,17315,5760,17300,5735,17291,5714,17288,5689,17289,5661,17295,5624]],"36_12":[[17362,6172,17390,6169,17419,6158,17446,6132,17465,6092,17518,5971,17462,5954,17431,5937,17408,5918,17378,5870,17354,5825,17315,5760,17280,5760,17280,6144]],"10_0":[[5055,341,5047,382,5071,391,5093,387,5134,390,5137,401,5149,401,5150,371,5168,366,5182,359,5182,346,5179,321,5181,300,5139,298,5127,286,5131,273,5121,271,5145,217,5097,232,5075,259,5061,295]],"11_-1":[[5414,-186,5437,-220,5403,-257,5390,-263,5376,-264,5354,-223]],"-33_4":[[-15366,2397,-15372,2400,-15360,2400,-15360,2390]],"-33_5":[[-15405,2420,-15453,2526,-15462,2546,-15523,2678,-15501,2686,-15484,2689,-15465,2689,-15435,2690,-15360,2701,-15360,2400,-15372,2400]],"-32_4":[[-15120,2378,-15138,2347,-15146,2351,-15249,2311,-15249,2335,-15268,2354,-15279,2365,-15298,2378,-15321,2384,-15329,2376,-15349,2378,-15360,2390,-15360,2400,-15139,2400]],"-32_5":[[-15291,2605,-15279,2601,-15278,2587,-15227,2545,-15170,2482,-15147,2410,-15139,2400,-15360,2400,-15360,2701,-15355,2702]],"-10_7":[[-4424,3840,-4388,3840,-4382,3834,-4377,3824,-4405,3811],[-4381,3836,-4385,3840,-4371,3840,-4371,3839,-4368,3835,-4367,3828,-4375,3825]],"-10_8":[[-4426,3843,-4447,3857,-4449,3882,-4436,3884,-4426,3881,-4415,3867,-4393,3846,-4388,3840,-4424,3840],[-4401,3858,-4411,3868,-4412,3874,-4403,3879,-4389,3875,-4373,3859,-4371,3840,-4385,3840]],"2_10":[[1120,5061,1129,5047,1104,5033,1096,5047]],"1_11":[[527,5378,533,5361,514,5354,508,5371],[558,5591,591,5604,601,5581,568,5568]],"23_7":[[11381,3460,11436,3460,11436,3430,11381,3431],[11287,3840,11416,3840,11428,3750,11490,3686,11447,3623,11352,3609,11339,3690,11303,3747]],"23_8":[[11276,3901,11405,3918,11416,3840,11287,3840]],"11_1":[[5543,699,5562,671,5541,658,5522,686]],"21_11":[[10436,5492,10425,5496,10409,5505,10408,5524,10420,5526,10418,5543,10388,5541,10386,5546,10399,5549,10394,5567,10431,5580,10438,5564,10424,5558,10431,5538,10461,5543,10489,5478,10452,5466]],"6_-9":[[3066,-4083,3125,-4068,3136,-4111,3117,-4129,3087,-4141,3081,-4130,3075,-4129,3059,-4097]],"4_-11":[[2395,-5205,2400,-5202,2400,-5211]],"6_-8":[[3033,-3568,3029,-3562,3026,-3555,3018,-3543,3031,-3539,3036,-3566]],"-6_0":[[-2453,391,-2450,375,-2461,373,-2463,390]],"-30_7":[[-14028,3657,-13978,3670,-13963,3634,-14014,3617]],"-18_13":[[-8403,6715,-8405,6720,-8388,6720],[-8317,6594,-8322,6607,-8313,6613,-8310,6616,-8303,6602],[-8226,6667,-8207,6680,-8197,6664,-8208,6655,-8211,6659,-8218,6655]],"-18_14":[[-8388,6720,-8405,6720,-8423,6765,-8347,6792,-8318,6742],[-8552,6834,-8545,6840,-8549,6845,-8541,6852,-8540,6851,-8535,6855,-8519,6837,-8540,6819],[-8256,6814,-8269,6804,-8282,6821,-8267,6830]],"9_-13":[[4524,-6201,4538,-6203,4533,-6228,4520,-6225]],"12_-10":[[6098,-4320,6190,-4320,6214,-4322,6240,-4321,6240,-4489,6077,-4346]],"12_-9":[[6110,-4306,6142,-4314,6176,-4319,6190,-4320,6098,-4320]],"13_-10":[[6257,-4321,6268,-4320,6349,-4320,6363,-4374,6518,-4345,6513,-4320,6656,-4320,6649,-4401,6673,-4456,6695,-4498,6720,-4513,6720,-4560,6662,-4526,6635,-4524,6569,-4531,6530,-4538,6487,-4551,6474,-4559,6400,-4630,6240,-4489,6240,-4321]],"13_-9":[[6348,-4314,6349,-4320,6268,-4320],[6511,-4311,6597,-4307,6657,-4308,6656,-4320,6513,-4320]],"14_-10":[[6754,-4532,6733,-4568,6720,-4560,6720,-4513]],"-20_5":[[-9271,2697,-9120,2729,-9120,2610,-9216,2491,-9306,2593,-9329,2652],[-9197,2741,-9340,2782,-9290,2880,-9120,2880,-9120,2756]],"-19_5":[[-9084,2737,-9050,2696,-9120,2610,-9120,2729],[-9120,2756,-9120,2880,-9104,2880,-9107,2811,-9100,2759]],"10_4":[[5057,2127,5105,2125,5100,2083,5083,2018,5048,2020],[4993,2141,5037,2134,5038,2022,4985,2040]],"-17_10":[[-8030,5237,-8006,5246,-7990,5205,-8014,5196],[-7891,5280,-7880,5280,-7890,5277],[-8159,5227,-8132,5238,-8123,5214,-8150,5203],[-8125,5029,-8123,5038,-8114,5041,-8117,5031,-8123,5024,-8129,5019,-8135,5023],[-8149,5010,-8160,4997,-8160,5019,-8160,5019]],"-17_11":[[-7904,5324,-7870,5334,-7856,5287,-7880,5280,-7891,5280]],"-19_9":[[-8654,4719,-8640,4725,-8640,4696],[-8821,4595,-8815,4599,-8808,4604,-8795,4595,-8808,4586,-8826,4571,-8905,4512,-8917,4532],[-8704,4592,-8720,4589,-8723,4613,-8707,4615],[-8675,4607,-8690,4604,-8694,4630,-8681,4632,-8680,4628],[-8944,4617,-8966,4607,-8973,4624,-8966,4628,-8952,4634],[-8871,4425,-8859,4417,-8876,4394,-8887,4403],[-9108,4691,-9084,4698,-9080,4689,-9106,4683]],"-18_9":[[-8613,4737,-8586,4684,-8588,4675,-8579,4647,-8578,4644,-8573,4626,-8592,4615,-8602,4633,-8640,4696,-8640,4725,-8620,4734],[-8588,4644,-8600,4657,-8593,4662,-8578,4644,-8586,4640],[-8411,4694,-8378,4723,-8370,4714,-8403,4684],[-8534,4569,-8521,4572,-8517,4550,-8530,4547]],"-19_10":[[-8863,4961,-8816,4985,-8801,4955,-8848,4931]],"-18_10":[[-8200,4949,-8208,4955,-8225,4969,-8173,5030,-8160,5019,-8160,4997],[-8269,4835,-8274,4840,-8280,4840,-8282,4845,-8285,4850,-8289,4855,-8285,4855,-8278,4858,-8277,4864,-8271,4868,-8267,4873,-8265,4868,-8269,4861,-8271,4855,-8267,4847,-8265,4842,-8265,4840,-8265,4837],[-8424,4878,-8416,4863,-8462,4836,-8470,4851,-8469,4851],[-8424,5e3,-8415,4996,-8422,4976,-8415,4971,-8440,4938,-8450,4946]],"9_-7":[[4481,-2880,4545,-2880,4546,-2883,4488,-2895]],"9_-6":[[4466,-2841,4493,-2830,4505,-2823,4516,-2821,4529,-2819,4536,-2822,4545,-2828,4540,-2839,4539,-2858,4545,-2880,4481,-2880]],"-18_11":[[-8556,5352,-8552,5358,-8537,5349,-8545,5337,-8559,5346]],"-16_11":[[-7591,5546,-7560,5558,-7552,5539,-7584,5527]],"-17_13":[[-7872,6538,-7872,6532,-7894,6532,-7893,6537]],"-1_7":[[-48,3665,-127,3728,-180,3763,-141,3840,0,3840,0,3646]],"-1_8":[[-51,4013,-25,4001,-9,4024,0,4023,0,3840,-141,3840,-127,3868,-81,3957]],"2_7":[[1110,3832,1134,3768,1130,3764,1072,3751,1039,3740,1005,3720,980,3702,960,3689,960,3840,1109,3840]],"2_8":[[963,4141,979,4108,987,4095,1007,4076,1034,4053,1041,4046,1058,4004,1078,3955,1097,3908,1102,3888,1109,3840,960,3840,960,4146]],"-20_8":[[-9447,3930,-9404,3953,-9400,3946,-9386,3956,-9357,3933,-9355,3900,-9422,3885]],"1_12":[[939,5990,926,5982,925,5973,931,5964,937,5940,921,5935,910,5979,935,5999]],"6_20":[[2927,9794,2973,9814,3008,9728,2958,9708],[3316,9947,3358,9983,3360,9981,3360,9937,3340,9919]],"6_19":[[3325,9389,3339,9388,3360,9356,3360,9352,3322,9339],[3233,9400,3254,9405,3261,9375,3280,9380,3285,9356,3245,9347]],"-2_-11":[[-690,-5106,-608,-5083,-583,-5176,-666,-5190]],"-15_-26":[[-6876,-12341,-6720,-12272,-6720,-12387,-6833,-12437]],"-14_-26":[[-6703,-12265,-6660,-12361,-6720,-12387,-6720,-12272]],"39_11":[[19061,5614,19088,5617,19089,5606,19062,5603],[19080,5679,19082,5665,19053,5662,19051,5677]],"2_-23":[[1122,-10560,1163,-10560,1169,-10622,1128,-10644]],"2_-22":[[1117,-10491,1157,-10486,1163,-10560,1122,-10560]],"-10_-1":[[-4625,-50,-4618,-83,-4671,-95,-4679,-62]],"-4_-20":[[-1467,-9214,-1440,-9201,-1440,-9271]],"-3_-20":[[-1368,-9240,-1439,-9273,-1440,-9271,-1440,-9201,-1396,-9181]],"-20_6":[[-9176,3105,-9166,3105,-9130,3109,-9120,3108,-9120,2880,-9290,2880]],"-19_6":[[-9108,3107,-9086,3099,-9062,3070,-9057,3057,-9061,3037,-9080,2994,-9103,2895,-9104,2880,-9120,2880,-9120,3108]],"9_5":[[4607,2822,4588,2880,4641,2880,4655,2837]],"9_6":[[4578,2912,4625,2927,4641,2880,4588,2880]],"-8_32":[[-3604,15643,-3602,15639,-3586,15644,-3587,15652,-3534,15662,-3531,15648,-3510,15651,-3502,15614,-3500,15609,-3488,15566,-3589,15543,-3615,15640]],"-8_31":[[-3360,15300,-3360,15264,-3366,15263,-3370,15296]],"-7_31":[[-3335,15310,-3338,15331,-3342,15332,-3342,15348,-3280,15350,-3283,15271,-3312,15266,-3345,15266,-3360,15264,-3360,15300]],"10_9":[[4821,4449,4818,4448,4809,4467,4826,4474,4836,4450,4836,4443,4827,4439]],"18_-33":[[9072,-15381,9019,-15360,9076,-15360]],"18_-32":[[8969,-15244,9063,-15295,9080,-15339,9076,-15360,9019,-15360,9011,-15357,8980,-15313,8962,-15260]],"2_13":[[1341,6421,1325,6445,1372,6484,1380,6471,1373,6462,1380,6440,1347,6422]],"5_13":[[2868,6463,2880,6472,2880,6446]],"6_13":[[2961,6355,2972,6363,2940,6418,2909,6405,2880,6446,2880,6472,2913,6495,2928,6475,2979,6493,3024,6471,3068,6476,3071,6454,3086,6456,3091,6416,3132,6421,3126,6385,3055,6404,3027,6357,3034,6345,2993,6314]],"7_20":[[3382,9955,3360,9937,3360,9981]],"-9_10":[[-3923,4937,-3860,4941,-3859,4922,-3868,4878,-3922,4899],[-4026,5122,-4002,5133,-3999,5129,-3957,5147,-3943,5119,-3997,5096,-4023,5095],[-4127,5202,-4138,5225,-4135,5241,-4114,5257,-4102,5270,-4096,5269,-4062,5211,-4114,5183]],"-10_11":[[-4336,5337,-4320,5355,-4320,5290,-4327,5281,-4359,5307]],"-9_11":[[-4310,5367,-4258,5402,-4232,5375,-4186,5388,-4176,5326,-4215,5295,-4219,5302,-4239,5301,-4242,5285,-4282,5321,-4306,5308,-4320,5290,-4320,5355]],"7_3":[[3423,1481,3436,1486,3446,1489,3453,1492,3456,1494,3460,1500,3474,1503,3483,1496,3490,1484,3494,1473,3484,1467,3472,1463,3455,1455,3427,1446,3421,1455,3415,1474]],"39_13":[[18969,6365,18997,6369,19001,6342,18973,6338],[19070,6423,19094,6426,19098,6399,19074,6396],[18920,6396,18946,6399,18949,6375,18924,6371],[19160,6240,18999,6240,19e3,6243,19006,6246,19016,6248,19041,6248,19079,6252,19129,6258,19159,6260],[19159,6260,19200,6263,19200,6240,19160,6240]],"39_12":[[19172,6077,19113,6089,19095,6102,19073,6108,19054,6110,19030,6106,19029,6115,19027,6166,19023,6169,19007,6169,19002,6172,19001,6179,18998,6235,18999,6240,19160,6240],[18794,5986,18800,5991,18821,6e3,18891,6023,18927,6020,19002,6014,19107,6001,19118,5997,19133,5990,19135,5983,19136,5974,19130,5959,19113,5937,19102,5929,19063,5932,19044,5907,19031,5877,19022,5863,19e3,5840,18930,5821,18876,5819,18864,5822,18857,5830,18860,5844,18869,5849,18871,5852,18870,5866,18862,5896,18853,5896,18846,5899,18825,5918,18821,5924,18819,5932,18819,5936,18824,5944,18824,5949,18800,5971,18792,5980],[19160,6240,19200,6240,19200,6071,19172,6077]],"-15_12":[[-7139,6114,-7113,6078,-7114,6070,-7132,6063,-7149,6066,-7162,6072,-7163,6095],[-7168,6049,-7163,6046,-7158,6040,-7160,6035,-7168,6029,-7174,6028,-7180,6037,-7170,6049]],"-16_10":[[-7336,5200,-7327,5214,-7262,5189,-7293,5179,-7321,5151,-7329,5153]],"-4_12":[[-1682,6035,-1693,6067,-1656,6077,-1647,6045,-1681,6035]],"10_1":[[5030,727,5034,755,5049,755,5046,727]],"-6_-6":[[-2665,-2798,-2667,-2797,-2675,-2779,-2671,-2777,-2679,-2761,-2682,-2762,-2686,-2752,-2664,-2741,-2652,-2761,-2642,-2757,-2631,-2774,-2661,-2794]],"-21_7":[[-9747,3471,-9671,3445,-9667,3424,-9724,3425,-9755,3460,-9801,3482]]},Eb=`#38211a`,e8=`#69432e`,t8=`#9e6642`,n8=`#1e1716`,r8=l4(`red_bricks_04`,9,.81,0xbf9885),i8=new tp({map:y4.map,side:2,color:0xe5c1a6}),a8=new tp({map:T2.map,color:0xe9c59d}),o8=new tp({map:e4.map,color:0xfff7e4});function s8(e,t,n,r,i){let a=[],o=[],s=[],c=(e,t)=>{let a=n+(r-n)*t;return[e*a,i*(.68*t+.32*t*t)+.036*n*e**6*(1-t)**2,a]};for(let e=0;e<=5;e++)for(let t=0;t<=20;t++){let r=a.length/3;a.push(...c(t/10-1,e/5)),o.push(t*n/65,e/5),t&&e&&s.push(r-22,r-21,r,r-22,r,r-1)}let l=new _o;l.setAttribute(`position`,new no(a,3)),l.setAttribute(`uv`,new no(o,2)),l.setIndex(s),l.computeVertexNormals();for(let i=0;i<4;i++){let a=J(e,0,t,0,i*K/2);n2(a,l,i8,0,0,0);for(let e=-5;e<5;e++){let t=c(e/5,0),r=c((e+1)/5,0);Q(a,Eb,[t[0],t[1]-.1,n],[r[0],r[1]-.1,n],.135,1,6),Q(a,t8,t,r,.06,1,5),e%2==0&&(Z(a,Eb,t[0],t[1]-.3,n,.022,.35,1,5),Z(a,`#bb8841`,t[0],t[1]-.51,n,.091,.14,.35,8))}for(let e=0;e<5;e++)Q(a,e8,c(1,e/5),c(1,(e+1)/5),.104,1,6);Q(a,t8,c(1,0),[n+.12,.036*n+.44,n+.12],.117,.15);let o=n-r;for(let e=-4;e<=4;e++){let t=e/4,i=[t*(r-.13),-Math.min(o*.7,1.52),r],s=[t*(n-.24),c(t,0)[1]-.14,n-.26];Q(a,Eb,i,s,.104,.73,6),Q(a,e8,[i[0],i[1]+.23,i[2]],[s[0],s[1]+.08,s[2]],.052,1,6)}}}function c8(e,t,n,r,i,a){let o=a?r*.54:r-.15;Y(e,a?v4:n8,0,t+n/2,0,o*2,n,o*2);for(let s=0;s<4;s++){let c=J(e,0,t,0,s*K/2);for(let e=0;e<i;e++){let t=r*(2*e/i-1);if(Y(c,Eb,t,n/2,r,.21,n,.21),Y(c,e8,t,n-.41,r,.51,.29,.4),Y(c,e8,t,.24,r,.3,.46,.3),!a)for(let e=1;e<=5;e++)Y(c,e8,t+e*r/(i*3),n/2,r-.04,.04,n-.5,.051)}for(let e of[.09,.36,n-.23,n-.05])Y(c,e===.36?e8:Eb,0,e,r,r*2+.36,.15,.31);if(a){Y(c,n8,0,n*.43,o,.91,n*.86,.09);for(let e=-2;e<=2;e++)Y(c,e8,e*.16,n*.4,o+.06,.05,n*.78,.1)}}}function l8(e,t,n){let r=J(e,0,t,0);r.scale.y=n/2,Z(r,t4,0,.32,0,.47,.64,.49,16);for(let e=0;e<4;e++)X(r,t4,0,.63+e*.23,0,.66-e*.09,.35,.66-e*.09);Z(r,t4,0,1.56,0,.17,.88,.035,16)}function u8(e){for(let t=0;t<3;t++)Y(e,T2,0,.15+.3*t,0,21.6-t,.32,21.6-t);for(let t=0;t<3;t++){let n=[.9,7.6,12.05][t],r=[4.25,2.94,2.6][t],i=[8.2,6,3.3][t];if(c8(e,n,r,i,[10,8,6][t],t===0),s8(e,n+r,[11,8.15,5][t],[6.1,3.39,.32][t],[2.45,1.51,2.2][t]),t===0)for(let t=0;t<4;t++){let r=J(e,0,n,0,t*K/2);Y(r,Eb,0,1.18,i,2*i,.14,.18);for(let e=-30;e<=30;e++)Y(r,e8,e*i/30,.63,i,.043,1.24,.065)}}l8(e,16.85,1.37)}function d8(e,t,n,r,i,a){let o=J(e,t,n,r);for(let e=0;e<9;e++){let t=i*(1-.64*(e/9)**2),n=e*a/11;Z(o,a8,0,n+a/22,0,t,a/10.7,.93,12),Z(o,`#624e3f`,0,n,0,t*1.04,a/68,1,12)}Z(o,a8,0,a*.84,0,.57*i,a*.08,.83,16),X(o,t4,0,a*.91,0,i*.58,a*.088,i*.58),Z(o,t4,0,a*.964,0,.16*i,a*.092,.02,10)}function f8(e){for(let t=0;t<6;t++)Y(e,T2,0,.19+t*.38,0,14-t*.64,.39,14-t*.64);for(let t=0;t<3;t++){let n=2.28+t*3.47,r=[5.18,4.15,2.82][t],i=[8,6,4][t];Y(e,a8,0,n+1.66,0,r*1.05,3.32,r*1.05);for(let t=0;t<4;t++){let a=J(e,0,n,0,t*K/2);Y(a,`#241d1b`,0,1.36,.53*r,1.16,2.73,.08);for(let e=0;e<i;e++){let t=r*(2*e/i-1),n=r/i;Z(a,a8,t,1.55,r,.172,3.1,1,8);for(let e of[.27,2.72])Y(a,a8,t,e,r,.48,.57,.5);for(let e of[-1,1]){let i=Y(a,a8,t+n+e*n*.5,2.73,r,1.22*n,.32,.45);i.rotation.z=-e*.49}}}for(let[t,i]of[[3.03,.4],[3.23,1],[3.4,1.37]])Y(e,a8,0,n+t,0,2*r+i,.22,2*r+i);if(t===0)for(let t=0;t<12;t++)d8(J(e,0,n+3.46,0,Math.floor(t/3)*K/2),r*(t%3*2/3-1),0,r,.57,2.19);if(t===1)for(let t=0;t<8;t++)d8(J(e,0,n+3.46,0,Math.floor(t/2)*K/2),(t%2-1)*r,0,r,.71,3.34)}for(let t=0;t<16;t++){let n=J(e,0,12.68,0,t*K/8);Q(n,a8,[0,0,2.72],[0,4.5,2.47],.144,1,6),Q(n,a8,[0,4.5,2.47],[0,8.38,1.25],.144,.76,6)}d8(e,0,12.68,0,2.81,10.5)}function p8(e){for(let t=0;t<10;t++)Z(e,T2,0,.09+.18*t,0,12.6-.55*t,.19,1,48);Z(e,o8,0,27.5,0,6.6,55,.69,64);for(let t=0;t<9;t++){let n=1+t*6.06,r=6.6-2.046*n/55;for(let t of[0,.27])Z(e,o8,0,n+t,0,r+.15,.19,1,48);for(let i=0;i<8;i++){let a=J(e,0,n,0,i*K/4+t%2*K/8);for(let[e,t,n]of[[a8,r-.08,.31],[`#19222c`,r-.014,.202]]){let r=Z(a,e,0,3.5,t,n,.092,1,16);r.rotation.x=K/2}}}for(let t=0;t<6;t++)Z(e,o8,0,54+t*.34,0,4.74+.39*t,.37,1.08,48);Z(e,`#2e363e`,0,57.6,0,4.67,3.6,1,48);for(let t=0;t<40;t++){let n=J(e,0,55.7,0,t*K/20);Z(n,o8,0,1.8,4.68,.114,3.6,1,8),Z(n,Eb,0,.8,6.87,.055,1.58,1,6),Y(n,Eb,0,1.59,6.87,1.14,.08,.095)}for(let t=0;t<3;t++)Z(e,o8,0,59.4+t*.29,0,5.1-t*.24,.32,1,48);X(e,o8,0,60.08,0,9.14,10.62,9.14),Z(e,t4,0,65.82,0,1.18,2,.24,24),Z(e,`#644028`,0,69.4,0,.18,5.2,.18,12);for(let t=0;t<7;t++)Z(e,t4,0,66.77+t*.64,0,.33-t*.03,.18,1,12)}var m8=JSON.parse(`[{"name":"Shiva Temple","x":3034.8,"z":-1108.9,"w":22.3,"d":10.1,"angle":-2.1999,"bounds":[3024.1,-1120.8,3045.4,-1096.9],"view":[3013.0,-1124.8]},{"name":"Narayan Mandir","x":-1352.4,"z":-492.7,"w":15.2,"d":13.2,"angle":2.7697,"bounds":[-1361.9,-501.6,-1342.9,-483.8],"view":[-1332.2,-479.8]},{"name":"Trailokya Mohan Mandir","x":-1354.1,"z":-438.2,"w":12.6,"d":13.3,"angle":1.3671,"bounds":[-1361.5,-445.7,-1346.3,-430.9],"view":[-1350.1,-457.8]},{"name":"Shechen Gompa","x":4022.8,"z":-2708.6,"w":19.7,"d":18.5,"angle":-2.0367,"bounds":[4010.1,-2721.5,4035.5,-2695.7],"view":[4010.7,-2684.5]},{"name":"Kesh chandra parabrat mahabihar","x":-1181.4,"z":-749.2,"w":20.1,"d":19.5,"angle":-0.2571,"bounds":[-1193.6,-761.0,-1169.2,-737.2],"view":[-1158.2,-743.1]},{"name":"Goraknath Temple","x":3102.4,"z":-1166.6,"w":5.5,"d":4.2,"angle":-2.0019,"bounds":[3099.3,-1170.0,3105.4,-1163.3],"view":[3099.1,-1159.3]},{"name":"Bishwasworup Temple","x":3221.9,"z":-1009.0,"w":20.6,"d":19.4,"angle":1.4241,"bounds":[3210.8,-1020.5,3233.0,-997.4],"view":[3225.8,-1035.7]},{"name":"Pratappur Shikhara","x":-2900.8,"z":-1660.3,"w":7.8,"d":7.8,"angle":-1.4056,"bounds":[-2904.7,-1664.3,-2896.8,-1656.4],"view":[-2898.8,-1648.5]},{"name":"Gopinath Temple","x":-1248.3,"z":-532.7,"w":9.5,"d":7.8,"angle":-0.0531,"bounds":[-1253.3,-536.8,-1243.4,-528.5],"view":[-1247.7,-544.7]},{"name":"Jagan Nath Temple","x":-1255.6,"z":-517.6,"w":14.1,"d":12.5,"angle":-0.0997,"bounds":[-1263.2,-524.5,-1248.0,-510.7],"view":[-1275.5,-519.6]},{"name":"Kageshwor Temple","x":-1236.3,"z":-553.6,"w":7.9,"d":6.1,"angle":-0.1526,"bounds":[-1240.7,-557.2,-1232.0,-550.0],"view":[-1238.1,-541.7]},{"name":"Buddha Stupa","x":-697.6,"z":-222.1,"w":23.2,"d":10.8,"angle":1.4973,"bounds":[-703.9,-234.0,-691.4,-210.1],"view":[-670.7,-220.1]},{"name":"Kasthamandap","x":-1402.2,"z":-435.9,"w":21.44,"d":21.75,"angle":-0.1998,"bounds":[-1414.91,-448.64,-1389.54,-423.08],"view":[-1375.1,-436.9]},{"name":"Simha Sattal","x":-1406.4,"z":-402.5,"w":7.7,"d":15.5,"angle":1.4529,"bounds":[-1414.5,-407.2,-1398.2,-397.8],"view":[-1394.5,-401.1]},{"name":"Maju Dega Mandir","x":-1363.7,"z":-472.4,"w":22.4,"d":22.0,"angle":1.3042,"bounds":[-1377.2,-485.9,-1350.1,-458.7],"view":[-1337.7,-465.3]},{"name":"Rudreshwor Temple","x":822.4,"z":1142.3,"w":5.3,"d":5.4,"angle":-1.5708,"bounds":[819.7,1139.7,825.1,1145.0],"view":[814.4,1142.3]},{"name":"Tridevi Temple","x":-610.9,"z":-1524.1,"w":33.8,"d":8.7,"angle":-1.621,"bounds":[-616.1,-1541.2,-605.7,-1507.0],"view":[-583.9,-1522.7]},{"name":"Shiva Parvati Temple","x":-1331.9,"z":-488.9,"w":15.9,"d":10.9,"angle":-0.3358,"bounds":[-1341.2,-496.7,-1322.6,-481.2],"view":[-1339.8,-466.2]},{"name":"Shiva Temple","x":-1420.5,"z":-424.9,"w":6.6,"d":5.5,"angle":-1.8974,"bounds":[-1424.1,-428.8,-1416.8,-420.9],"view":[-1411.0,-421.7]},{"name":"Shiva Temple","x":-1407.5,"z":-460.2,"w":9.1,"d":6.2,"angle":-0.0997,"bounds":[-1412.3,-463.7,-1402.7,-456.6],"view":[-1415.2,-462.5]},{"name":"Linga Bhairavi Devi temple","x":938.2,"z":-4563.6,"w":9.0,"d":4.9,"angle":1.9101,"bounds":[935.1,-4568.7,942.0,-4560.2],"view":[949.5,-4567.6]},{"name":"Tarani Devi Temple","x":-1141.7,"z":-568.8,"w":15.4,"d":9.1,"angle":-0.2292,"bounds":[-1150.3,-575.0,-1133.2,-562.6],"view":[-1165.1,-574.3]},{"name":"Swayambhunath","x":-2919.4,"z":-1654.4,"w":26.8,"d":26.6,"angle":-2.9262,"bounds":[-2932.9,-1667.7,-2906.0,-1641.0],"view":[-2925.2,-1680.8]},{"name":"boudha chaitya","x":-765.5,"z":-754.5,"w":5.6,"d":4.8,"angle":3.0703,"bounds":[-768.4,-757.1,-762.5,-751.9]},{"name":"Shiva Mandir","x":-750.3,"z":-4488.2,"w":4.8,"d":4.0,"angle":-2.3562,"bounds":[-753.4,-4491.3,-747.3,-4485.3],"view":[-756.0,-4493.9]},{"name":"MANDIR","x":-1550.7,"z":-2889.2,"w":13.6,"d":9.2,"angle":-0.9807,"bounds":[-1558.3,-2897.4,-1545.8,-2881.1],"view":[-1569.2,-2896.8]},{"name":"Bhuvaneshvari Temple","x":-2907.4,"z":1209.4,"w":5.3,"d":5.2,"angle":-1.6667,"bounds":[-2910.3,1206.6,-2904.6,1212.2],"view":[-2915.4,1208.6]},{"name":"Bhuvaneshvari Temple","x":-2888.3,"z":1224.8,"w":8.7,"d":9.3,"angle":1.4677,"bounds":[-2893.3,1220.0,-2883.2,1229.6],"view":[-2876.4,1226.0]},{"name":"Bhuvaneshvari Temple","x":-2899.0,"z":1214.2,"w":8.7,"d":7.7,"angle":-1.6289,"bounds":[-2903.1,1209.7,-2894.9,1218.8],"view":[-2899.7,1226.2]},{"name":"Chhakku Bakku Bhagawati Temple","x":1515.8,"z":1125.8,"w":6.2,"d":4.6,"angle":-1.7492,"bounds":[1513.0,1122.3,1518.5,1129.2],"view":[1514.4,1133.7]},{"name":"ganesh mandir","x":-1827.0,"z":-1205.7,"w":5.3,"d":11.9,"angle":-2.796,"bounds":[-1831.5,-1212.2,-1825.8,-1199.3],"view":[-1821.6,-1190.6]},{"name":"Narayanhiti Palace Museum","x":11.6,"z":-1729.5,"w":57.1,"d":26.0,"angle":-1.8214,"bounds":[-5.6,-1758.6,28.5,-1701.8],"view":[-14.6,-1736.2]},{"name":"Ganesh Temple","x":-3288.4,"z":-2497.1,"w":15.0,"d":10.2,"angle":-0.2288,"bounds":[-3296.8,-2503.7,-3279.9,-2490.4],"view":[-3292.9,-2477.6]},{"name":"Dhumbarai Temple","x":2255.6,"z":-2787.7,"w":16.0,"d":10.6,"angle":-1.9699,"bounds":[2247.6,-2797.1,2263.2,-2778.4],"view":[2264.9,-2809.8]},{"name":"Shiva Mandir","x":4268.9,"z":-1694.6,"w":6.9,"d":6.1,"angle":-0.7542,"bounds":[4264.9,-1697.6,4272.5,-1690.8],"view":[4276.2,-1687.8]},{"name":"Nil Barahi Temple","x":-1793.6,"z":-29.8,"w":7.0,"d":6.3,"angle":2.7557,"bounds":[-1798.0,-34.0,-1789.2,-25.7],"view":[-1797.4,-20.5]},{"name":"Kuseshwor Mahadev Temple","x":-3631.5,"z":1661.8,"w":4.7,"d":4.7,"angle":-3.0146,"bounds":[-3634.1,1659.2,-3628.8,1664.5],"view":[-3632.5,1653.9]},{"name":"Durga Devi Mandir","x":898.4,"z":1225.3,"w":26.9,"d":29.8,"angle":0.1812,"bounds":[884.4,1209.8,912.7,1241.0],"view":[903.3,1251.9]},{"name":"Ram Sita Temple","x":337.8,"z":-883.1,"w":8.0,"d":5.5,"angle":-2.0401,"bounds":[333.5,-887.9,342.0,-878.4],"view":[347.2,-875.7]},{"name":"Shiva Panchayan Mandir","x":2869.9,"z":-2734.9,"w":6.6,"d":7.1,"angle":3.0509,"bounds":[2866.3,-2738.8,2873.5,-2731.1],"view":[2859.9,-2735.8]},{"name":"Gaurighat Hanuman mandir","x":2913.8,"z":-1446.4,"w":17.5,"d":11.5,"angle":-0.9479,"bounds":[2904.0,-1453.3,2923.6,-1435.9],"view":[2927.8,-1426.9]},{"name":"Anantapur Shikhara","x":-2910.2,"z":-1635.2,"w":8.8,"d":8.8,"angle":-2.2565,"bounds":[-2914.6,-1639.6,-2905.8,-1630.8],"view":[-2900.9,-1627.6]},{"name":"Hariti Ajima Temple","x":-2937.3,"z":-1667.0,"w":6.6,"d":6.6,"angle":2.9262,"bounds":[-2941.2,-1670.9,-2933.4,-1663.1],"view":[-2935.2,-1676.8]},{"name":"Durbar High School","x":-590.4,"z":-861.6,"w":90.3,"d":17.5,"angle":1.5021,"bounds":[-602.3,-907.3,-578.6,-816.0],"view":[-563.5,-859.7]},{"name":"Ganesh Mandir","x":-820.9,"z":-1679.7,"w":9.4,"d":6.2,"angle":-1.7307,"bounds":[-824.7,-1684.8,-817.1,-1674.5],"view":[-825.1,-1668.5]},{"name":"Saraswati Mandir","x":-703.1,"z":-1720.1,"w":11.8,"d":5.6,"angle":-0.1957,"bounds":[-709.5,-1724.0,-696.8,-1716.2],"view":[-706.2,-1704.4]},{"name":"Ganesthan Temple","x":-606.2,"z":-4331.6,"w":4.7,"d":4.7,"angle":1.0783,"bounds":[-609.3,-4334.7,-603.0,-4328.4],"view":[-599.2,-4327.8]},{"name":"Ganesh Mandir","x":2254.4,"z":-1224.3,"w":5.5,"d":3.7,"angle":-2.174,"bounds":[2251.3,-1227.6,2257.4,-1221.0],"view":[2246.6,-1226.0]},{"name":"Shiva Temple","x":-1537.0,"z":-4.4,"w":5.5,"d":5.2,"angle":-0.4389,"bounds":[-1540.6,-7.9,-1533.5,-0.9],"view":[-1544.2,-7.8]},{"name":"Nawadurga Temple","x":-1437.1,"z":383.9,"w":23.5,"d":28.0,"angle":-0.5265,"bounds":[-1454.3,371.0,-1420.7,401.9],"view":[-1423.5,360.6]},{"name":"Ganesh Saraswati Bhimsen Temple","x":-778.0,"z":-1107.9,"w":10.9,"d":10.3,"angle":3.0769,"bounds":[-783.7,-1113.4,-772.2,-1102.4],"view":[-762.0,-1106.9]},{"name":"seto machendra bahal","x":-978.2,"z":-733.2,"w":9.2,"d":9.5,"angle":-0.4006,"bounds":[-984.3,-739.3,-972.1,-727.0],"view":[-989.2,-737.9]},{"name":"ram mandir","x":710.5,"z":-510.5,"w":13.9,"d":9.1,"angle":-1.9766,"bounds":[703.5,-518.7,717.4,-504.2],"view":[692.1,-518.4]},{"name":"Sri Kumari Mandir","x":-3700.1,"z":96.4,"w":11.5,"d":6.1,"angle":-1.7904,"bounds":[-3704.3,90.1,-3695.9,102.6],"view":[-3696.6,80.8]},{"name":"Tankeshwar Mahadev Temple","x":-1738.0,"z":-84.1,"w":5.0,"d":4.6,"angle":1.6319,"bounds":[-1740.5,-86.8,-1735.6,-81.5],"view":[-1730.0,-84.6]},{"name":"Basundhara Devi Temple","x":954.4,"z":-4699.6,"w":50.4,"d":25.5,"angle":-2.4472,"bounds":[926.9,-4721.7,971.8,-4685.3],"view":[937.1,-4720.3]},{"name":"Radha-Krishna Temple","x":4644.0,"z":-2182.6,"w":20.4,"d":9.2,"angle":-0.3846,"bounds":[4633.8,-2190.7,4653.4,-2175.0],"view":[4633.9,-2157.6]},{"name":"Jaisi Deval Temple","x":-1486.6,"z":-52.8,"w":17.8,"d":16.9,"angle":-0.4485,"bounds":[-1498.3,-64.2,-1474.9,-41.3],"view":[-1479.9,-78.9]},{"name":"Pashupatinath","x":2826.4,"z":-1159.5,"w":19.4,"d":19.2,"angle":-2.2203,"bounds":[2812.9,-1173.0,2839.9,-1146.0],"view":[2850.7,-1147.7]},{"name":"Shree Chandreshwar Mahadev Mandir","x":2265.8,"z":-2781.0,"w":10.6,"d":8.0,"angle":-1.9352,"bounds":[2260.2,-2787.2,2271.4,-2774.8],"view":[2260.1,-2766.1]},{"name":"Dharahara","x":-771.5,"z":-60.1,"w":13.2,"d":13.2,"angle":-2.7414,"bounds":[-778.1,-66.7,-764.9,-53.5],"view":[-779.3,-78.5]},{"name":"Small Chaitya","x":-2941.2,"z":-1688.1,"w":3.9,"d":3.9,"angle":1.0304,"bounds":[-2943.2,-1690.1,-2939.2,-1686.1],"view":[-2934.3,-1684.0]},{"name":"Bijeshwari Temple","x":-1896.8,"z":-1542.9,"w":22.5,"d":21.1,"angle":-0.04,"bounds":[-1908.5,-1553.9,-1885.2,-1531.9],"view":[-1869.8,-1541.8]},{"name":"Taleju Temple","x":515.0,"z":2969.3,"w":18.3,"d":17.9,"angle":-0.2378,"bounds":[504.0,2958.5,526.0,2980.1],"view":[541.2,2975.7]},{"name":"Krishna Mandir","x":489.5,"z":2922.6,"w":14.3,"d":14.4,"angle":-0.262,"bounds":[480.7,2913.9,498.2,2931.4],"view":[505.0,2926.7]},{"name":"Hari Shankar Temple","x":488.7,"z":2968.4,"w":9.7,"d":9.7,"angle":-1.8434,"bounds":[482.7,2962.4,494.6,2974.3],"view":[493.0,2953.0]},{"name":"Northern Ashok Stupa","x":747.2,"z":2533.0,"w":22.3,"d":22.5,"angle":-1.1948,"bounds":[735.8,2521.7,758.3,2544.2],"view":[761.8,2555.7]},{"name":"Taleju Bell","x":483.8,"z":2987.4,"w":12.7,"d":9.1,"angle":-1.8676,"bounds":[477.6,2980.0,490.0,2994.7]},{"name":"Purna Chandi Mandir","x":-546.3,"z":2794.3,"w":5.0,"d":4.8,"angle":-0.2253,"bounds":[-549.3,2791.4,-543.3,2797.2],"view":[-548.1,2802.1]},{"name":"Chyasim Deval","x":479.6,"z":3001.1,"w":9.8,"d":9.6,"angle":-0.2562,"bounds":[474.3,2995.9,484.9,3006.3],"view":[464.1,2997.0]},{"name":"Bhimsenthan Temple","x":510.9,"z":2894.9,"w":11.5,"d":11.4,"angle":1.2961,"bounds":[504.0,2887.8,518.0,2901.9],"view":[526.3,2899.2]},{"name":"Viswonath Temple","x":506.7,"z":2913.0,"w":12.6,"d":11.5,"angle":-0.2747,"bounds":[499.1,2905.8,513.2,2919.9],"view":[501.3,2932.3]},{"name":"Bhaidega","x":455.1,"z":2976.2,"w":19.8,"d":14.5,"angle":-0.2487,"bounds":[443.9,2966.9,465.4,2984.1],"view":[482.1,2977.6]},{"name":"Krishna Mandir","x":639.1,"z":2683.2,"w":5.4,"d":5.1,"angle":-0.4049,"bounds":[635.6,2679.8,642.6,2686.6],"view":[631.7,2680.0]},{"name":"Bhairav Mandir","x":681.5,"z":2793.0,"w":4.5,"d":5.0,"angle":-2.3086,"bounds":[678.2,2789.7,684.8,2796.3],"view":[687.4,2798.4]},{"name":"Trilingeswar Mahadev Temple","x":219.8,"z":2976.3,"w":13.5,"d":8.7,"angle":-0.4107,"bounds":[211.9,2969.7,227.8,2983.0],"view":[236.2,2987.7]},{"name":"Purnachandi Ganesh  Mandir","x":161.5,"z":2977.8,"w":4.1,"d":5.6,"angle":-0.4856,"bounds":[158.4,2974.4,164.6,2981.2],"view":[157.8,2984.9]},{"name":"Uma Mahesor Temple","x":827.0,"z":3370.1,"w":7.7,"d":7.1,"angle":0.9328,"bounds":[821.8,3365.3,832.1,3374.9],"view":[817.4,3363.0]},{"name":"Shree Yula Sarswati Temple","x":-1059.0,"z":2545.2,"w":13.0,"d":14.1,"angle":2.7226,"bounds":[-1067.8,2536.1,-1050.2,2554.2],"view":[-1058.5,2525.2]},{"name":"Hiranya Varna Mahavihar","x":453.7,"z":2745.2,"w":26.1,"d":25.1,"angle":0.9588,"bounds":[436.0,2727.4,471.5,2763.0],"view":[431.6,2729.7]}]`),h8=[[`Boudhanath Stupa`,4138.4,-2380,35,`boudha`],[`Buddha Park`,xb,Sb,11,`park`],[`Swayambhunath`,-2919.4,-1654.4,13,`stupa`],[`Pashupatinath Temple`,2826.4,-1159.5,11,`gold`],[`Mahabouddha Temple`,704.2,3435,5,`terracotta`],[`Rudra Varna Mahavihar`,713.1,3521,7,`vihara`],[`Yog Narendra Malla Column`,494.6,2959.1,1.6,`column`],[`Nyatapola Temple`,10784.1,3167.8,14,`five`],[`Kasthamandap`,-1402.2,-435.9,12,`hall`],[`Shahid Gate`,-495.6,45.9,13,`gate`],[`Dharahara`,-771.5,-60.1,9,`tower`],[`Changu Narayan`,10638.6,-1811.2,8,`double`],[`Krishna Mandir`,489.5,2922.6,7,`stone`],[`Taleju Bhawani`,-1187.4,-543.2,15,`triple`],[`Patan Taleju`,515,2969.3,9,`triple`],[`Nama Buddha`,2724.7,-3227.7,12,`stupa`]],g8=new Map,_8=[],v8=h8.filter(([,e,t,,n])=>n!==`park`&&(e>5e3||!m8.some(n=>Math.hypot(e-n.x,t-n.z)<10)&&e!==4138.4)),y8=`#bd8541`,b8=`#40261e`;function x8(e,t,n,r,i){let a=J(e,t,n,r);a.scale.setScalar(i);for(let e=0;e<9;e++){let t=1.4*(1-(e/11)**1.6);Z(a,T2,0,e*.44,0,t,.47,.88,8),Z(a,`#ad9a86`,0,e*.44+.15,0,t+.04,.1,1,8)}Z(a,y8,0,4.35,0,.45,1.35,.03)}function S8(e,t,n,r){let i=J(e,t,0,n,r);Z(i,`#55585a`,0,3.6,0,.105,7.4,.55,7),Z(i,`#343334`,0,.56,0,.17,1.18,.87,7),Q(i,`#646466`,[0,7.15,0],[1.68,7.68,0],.055),Q(i,`#525353`,[0,6.61,0],[1.18,7.51,0],.031),Y(i,`#313332`,1.86,7.68,0,1.07,.14,.39),Y(i,`!#ffde99`,1.86,7.59,0,.96,.05,.32)}function C8(e,t){let[n,r,i,a,o,s,c,l]=t;if(l===`street_lamp`){S8(e,n,r,0);return}let u=J(e,n,0,r),d=un.clamp(i||4,2,15);if(t[12]||[`bust`,`statue`].includes(t[13]))l6(u,a,t.includes(`bust`));else if(o===`stupa`||c===`stupa`)u.scale.setScalar(d/18),Z(u,e4,0,1,0,9,2,.84,20),X(u,e4,0,2,0,13,12,13),Y(u,`#f9da91`,0,9,0,3,3,3),Z(u,t4,0,14,0,2.8,8,.04,16);else if(o===`temple`||o===`shrine`||o===`pagoda`){let e=x6[Math.round(10*n)+`:`+Math.round(10*r)];e?(u.rotation.y=e[0],u.scale.set(e[1]/12,Math.min(1.62,Math.sqrt(e[1]*e[2])/12),e[2]/12)):u.scale.setScalar(d/12),S3(u,a===`Bhairabnath Temple`||o===`pagoda`?3:i>10?2:1)}else s===`monument`&&(Y(u,T2,0,.42,0,2,.86,2),Y(u,b8,0,1.7,0,1.36,1.88,1.36),Z(u,y8,0,3.97,0,.6,2.7,.09,6))}var w8=[...[[`Pashupatinath`,`पशुपतिनाथ`,`The two-tiered gilded pagoda stands on the west bank of the Bagmati. View the temple from the public approach.`],[`Hiranya Varna Mahavihar`,`हिरण्यवर्ण महाविहार`,`Patan’s Golden Temple is a Buddhist monastery in Kwa Bahal.`],[`Narayanhiti Palace Museum`,`नारायणहिटी दरबार`,`The former royal palace opened as a museum after Nepal became a republic.`],[`Shechen Gompa`,`शेचेन गुम्बा`,`A Tibetan Buddhist monastery north of the great stupa at Boudha.`],[`Jagan Nath Temple`,`जगन्नाथ मन्दिर`,`Look for the timber roof struts on this temple in Kathmandu Durbar Square.`],[`Jaisi Deval Temple`,`जैसीदेवल`,`The raised temple platform marks an old route south from Basantapur.`],[`Maju Dega Mandir`,`माजु देगः`,`This elevated temple overlooks the bustle of Kathmandu Durbar Square.`],[`Durbar High School`,`दरबार हाई स्कुल`,`The long school facade faces Rani Pokhari.`],[`seto machendra bahal`,`सेतो मच्छिन्द्रनाथ`,`Jana Bahal is associated with the annual Seto Machhindranath chariot procession.`],[`Tridevi Temple`,`त्रिदेवी मन्दिर`,`A courtyard shrine at the approach to Thamel.`],[`Taleju Temple`,`तलेजु मन्दिर`,`This temple belongs to the royal precinct of Patan.`],[`Gopinath Temple`,`गोपीनाथ मन्दिर`,`Part of the historic temple ensemble around Hanuman Dhoka.`]].flatMap(([e,t,n])=>{let r=m8.find(t=>t.name===e);return r?.view?[{name:e,local:t,note:n,x:r.x,z:r.z,approach:r.view}]:[]}),{name:`Boudha`,local:`बौद्धनाथ`,x:4141.6,z:-2376.1,approach:[4141.6,-2329.1],note:`The great stupa is the heart of Boudha. Pilgrims follow the circular kora path clockwise, turning prayer wheels along the outer wall.`},{name:`Swayambhunath`,local:`स्वयम्भूनाथ`,x:-2919.4,z:-1654.4,approach:[-2895.5,-1648.9],note:`The eastern stairway leads past the Vajra, between the Pratapur and Anantapur towers. Walk clockwise around the stupa to turn the prayer wheels.`},{name:`Kasthamandap`,local:`काष्ठमण्डप`,x:-1402.2,z:-435.9,approach:[-1378,-439],note:`Kathmandu takes its name from this timber pavilion. The square has long been a crossroads for traders.`},{name:`Krishna Mandir`,local:`कृष्ण मन्दिर`,x:489.5,z:2922.6,approach:[502,2943],note:`Stone pillars and a cluster of gilded pinnacles distinguish this shrine in Patan Durbar Square.`},{name:`Dharahara`,local:`धरहरा`,x:-771.5,z:-60.1,approach:[-745,-57],note:`The tower at Sundhara was rebuilt after the 2015 earthquake. Its circular balcony overlooks the city.`},{name:`Chabahil Stupa`,local:`चारुमती विहार`,x:2551.44,z:-1758.98,approach:[2569,-1757],note:`The stupa is associated with Charumati. Walk clockwise around the prayer wheels.`},{name:`Northern Ashok Stupa`,local:`अशोक स्तूप`,x:747.2,z:2533,approach:[761,2553],note:`One of four stupas traditionally marking Patan’s cardinal directions, near the northern approach to the old city.`}],T8=(e,t)=>Math.hypot(e+2919.4,t+1654.4);function E8(e,t){let n=T8(e,t);return ob(e,t)+Math.max(0,Math.min(36,(118-n)*.4))}function ex(e,t){return m8.some(({bounds:[n,r,i,a]})=>Math.abs(e-(n+i)/2)<1.4&&Math.abs(t-(r+a)/2)<1.4)}var tx=(e,t)=>Math.hypot(e-4141.6,t+2376.1);function nx(e,t,n=0){if(wb(e,t,n))return!0;if(T8(e,t)<130)return function(e,t,n){if(e>114&&e<130)return Math.abs(e-119)<1+n&&Math.abs(Math.abs(t)-5.7)<1+n||Math.abs(e-124)<2.2+n&&Math.abs(Math.abs(t)-9.3)<2.2+n;let r=e/lb,i=t/lb,a=n/lb;return Math.hypot(r,i)<21.98+a||Math.hypot(r-29,i)<3.5+a||db.some(([e,t,n,o])=>r>e-a&&r<t+a&&i>n-a&&i<o+a)}(e+2919.4,t+1654.4,n);if(tx(e,t)<40)return!0;for(let n of m8){let r=e-n.x,i=t-n.z;if(!(Math.abs(r)+Math.abs(i)>n.w+n.d)){if(n.name.includes(`Stupa`)||n.name===`Swayambhunath`||n.name===`Dharahara`){if(Math.hypot(r,i)<n.w*.5)return!0}else if(Math.abs(r*Math.cos(n.angle)-i*Math.sin(n.angle))<n.w*.45&&Math.abs(i*Math.cos(n.angle)+r*Math.sin(n.angle))<n.d*.45)return!0}}return!1}var rx=new tp({map:e4.map,color:0xb79e85}),ix=`#bf8239`,ax=`#48221b`;function ox(e){for(let t=0;t<4;t++)Y(e,T2,0,t*.38+.18,0,14-t,.39,14-t);for(let t=0;t<3;t++){let n=10.6-t*2.1,r=1.52+t*3.38;Y(e,rx,0,r+1.48,0,n*.56,3,n*.56);for(let i=0;i<4;i++){let a=J(e,0,r,0,i*K/2);Y(a,ax,0,1.28,n*.286,1.62,2.58,.16);for(let e of[-1,1])Y(a,ix,e*.91,1.36,n*.302,.095,2.72,.1);for(let e=-3;e<=3;e++)Y(a,ix,e*.213,1.24,n*.305,.035,2.35,.05),Y(a,ax,e*1.04,2.84,n*.46,.26,.35,1.35);for(let e=-2;e<=2;e++){let r=e*n/4;Z(a,rx,r,1.46,n/2,.205,2.95,1,8);for(let e of[.23,2.66])Y(a,`#80665a`,r,e,n/2,.57,.32,.57);t===2&&e!==0&&(Z(a,rx,r,4.62,n/2,.81,2.61,.21,8),Z(a,ix,r,6.14,n/2,.24,.74,.05,8))}}Y(e,`#715348`,0,r+3,0,n+1,.37,n+1),Y(e,`#bca088`,0,r+3.28,0,n+1.47,.2,n+1.47)}for(let t=0;t<9;t++)Z(e,rx,0,12+t*.99,0,3.33-t*.282,1.03,.89,12);Z(e,t4,0,21.95,0,.87,2.6,.05)}var sx=-1,cx=0;function lx(e){return tx(e.x,e.z)<42.6||hb(e.x+2919.4,e.z+1654.4)}var ux=(e,t=1)=>{let n=118-e*90,r=t*(1-e)*2.57;return new q(-2919.4+n*Math.cos(r),e*36,-1654.4+n*Math.sin(r))},dx=new tp({map:w2(`stone`,15,15)}),fx=new tp({map:w2(`surfaces/grass_ground_Diffuse`,45,10),color:0xadb774}),px={};function mx(e){px=e}async function hx(e){let t=await fetch(`./map/`+e+`.bin?v=valley1`);if(!t.ok||!t.body)throw Error(`Map tile `+e);return new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).json()}var gx=new Map;async function _x(e){let t=e.split(`_`).map(e=>Math.floor(e/4)).join(`_`);return gx.has(t)||(gx.size>=12&&gx.delete(gx.keys().next().value),gx.set(t,hx(t).catch(e=>{throw gx.delete(t),e}))),(await gx.get(t))[e]}var vx=new tp({side:2,vertexColors:!0,map:w2(`valley-fronts`)}),yx=new tp({vertexColors:!0,side:2}),bx=l4(`grass_ground`,2.34,2.34,0xc0e3aa),xx=Tb,Sx=new tp({map:w2(`stone`,1.38),side:2,vertexColors:!0}),Cx,wx=class{p=[];u=[];c=[];i=[];add(e,t,n=[],r=[0,1,2,0,2,3]){let i=this.p.length/3,a=new gi(t);for(let[t,r,i]of e)this.p.push(t,r,i),this.c.push(a.r,a.g,a.b),n.length||this.u.push(t/8,i/8);n.length&&this.u.push(...n);for(let e of r)this.i.push(i+e)}build(e,t,n=!1){if(!this.i.length)return;let r=new _o;r.setIndex(this.i);for(let[e,t]of Object.entries({position:this.p,color:this.c,uv:this.u}))r.setAttribute(e,new no(t,e==`uv`?2:3));r.computeVertexNormals();let i=new pc(r,t);i.castShadow=n,i.receiveShadow=!0,e.add(i)}};function Tx(e,t,n){let r=!1;for(let i=0,a=e.length-2;i<e.length;a=i,i+=2)e[i+1]>n!=e[a+1]>n&&t<(e[a]-e[i])*(n-e[i+1])/(e[a+1]-e[i+1])+e[i]&&(r=!r);return r}function Ex(e,[t,n,r,i,a],o){let[s,c]=e.split(`_`).map(Number),l=Ey(s*1234+c+1111),u=g8.get(e)??[],d=o?u6[e]?.shops:void 0,[f,p,m,h]=b6[e]??[{},{},[],[]],g=new wx,_=new wx,v=new wx,y=new wx;for(let[e,t,n,r,i]of[[704.2,3435,-.55,18,17],[713.1,3521,-.55,23,23],[10777,3185,-.3474,44,44],[-1401,-436,-.2,42,44],[496,2920,-.262,33,69],[10638,-1811,-.252,32,33]]){if(Math.floor(e/240)!==s||Math.floor(t/240)!==c)continue;let a=([r,i])=>[e+r*Math.cos(n)+i*Math.sin(n),.036,t+i*Math.cos(n)-r*Math.sin(n)];for(let e=-r/2;e<r/2;e+=4)for(let t=-i/2;t<i/2;t+=4){let n=Math.min(e+4,r/2),o=Math.min(t+4,i/2);_.add([[e,t],[n,t],[n,o],[e,o]].map(a),`white`)}}let b=e=>e===2?_:e===3?v:e===4?y:g;for(let[e,...t]of m){let n=[];for(let e=0;e<t.length;e+=2)n.push(new H(t[e]/2,t[e+1]/2));let r=of.triangulateShape(n,[]).flat();r.length&&b(e===1?4:e).add(n.map(e=>[e.x,.016,e.y]),`white`,[],r)}let x=t.map((e,t)=>{let n=f[t]?.[0];if(!n)return e;let[,r,i,a,o]=e,s=u3((r+a)/4,(i+o)/4);return Math.abs(s.x)<26&&s.z>-220&&s.z<40?e:[n/10,r,i,a,o]}),S=new Cy,C=new wx,w=new wx,T=new wx,E=new wx,D=new wx,ee=new wx,O=new wx,k=new wx,A=new Cy,te=[];for(let t of xx[e]??[]){let e=[];for(let n=0;n<t.length;n+=2)e.push(new H(t[n]/2,t[n+1]/2));let n=of.triangulateShape(e,[]).flat();n.length&&E.add(e.map(e=>[e.x,-.081,e.y]),`white`,[],n)}S.userData.lamps=[];for(let[e,t,,,,,,n]of u)n===`street_lamp`&&S.userData.lamps.push(new q(e,0,t));function ne(e,t){return Math.hypot(e+495.6,t-45.9)<17||tx(e,t)<52||T8(e,t)<118||wb(e,t,17)||Math.hypot(e+2792,t+1654.4)<15||Math.hypot(e-2551.44,t+1758.98)<19?!0:x.some(([n,r,i,a,o])=>{let s=a-r,c=o-i,l=2*e-r,u=2*t-i,d=un.clamp((l*s+u*c)/(s*s+c*c||1),0,1);return(l-d*s)**2+(u-d*c)**2<(n+1)**2})}for(let[e,[t,n,i,a,s]]of[...r,...x].entries()){let c=e-r.length,[,u,d,p,m,_]=f[c]??[0,0,0,0,0,0],v=n/2,x=i/2,C=(a-n)/2,w=(s-i)/2,T=Math.hypot(C,w);if(!T)continue;let E=C/T,ee=w/T,te=(e,t,n)=>[v+E*t-ee*e,n,x+ee*t+E*e],j=(e,t,n,r,i=O,a=-.3,o=T+.3)=>i.add([te(e-t/2,a,n),te(e+t/2,a,n),te(e+t/2,o,n),te(e-t/2,o,n)],r);if(c<0){j(0,t,-.025,`#528995`,D,-3,T+3);continue}let re=u?b(u):t<5?k:g;j(0,t,.002,`white`,re,-t*.12,T+t*.12);let ie=d||(t>=12?4:t>=6?2:1);if(re===g){let e=g.c.length-12;for(let t of[-1,1,1,-1])g.c[e]=t,g.c[e+1]=ie*.5,e+=3}if(!o)continue;let M=(re===g||u===4)&&t>=5,N=u3(v+C/2,x+w/2);if(!(Math.abs(N.x)<24&&N.z>-202&&N.z<29))for(let e of[-1,1]){let n=p?!!(p&(e<0?1:2)):t>=8&&T>18;if(n&&(j(e*(t/2+.81),1.64,.041,`white`,y,0,T),j(e*(t/2+.081),.17,.063,`#b3a493`,D,0,T),j(e*(t/2-.097),.17,.023,`#493f36`,D,0,T),D.add([te(e*t/2,0,0),te(e*t/2,T,0),te(e*t/2,T,.067),te(e*t/2,0,.067)],`#817260`)),m){let r=e*(t/2+(n?1.58:.19));for(let e of[.18,.66,1.04])D.add([te(r,0,e),te(r,T,e),te(r,T,e-.16),te(r,0,e-.16)],`#afa593`),j(r,.19,e,`#cdc2b3`,D,0,T);for(let e=0;e<T;e+=3.75){let[t,,n]=te(r,e,0);Y(A,`#aca496`,t,.54,n,.18,1.08,.18)}}}if(M&&ie>1){for(let e of[-1,1])j(e*(t/2-.29),.113,.024,`#f1eede`);for(let e=1;e<ie;e++){let n=(e/ie-.5)*t;if(e*2===ie&&!_)j(n,.142,.026,`#e6b954`);else for(let e=0;e<T;e+=6.8)j(n,.129,.027,`#f9f6e7`,O,e,Math.min(e+2.9,T))}}for(let[e,n,r]of h)if(e===c){if(r===2){let[e,,r]=te((n?1:-1)*(t/2+.41),n?T:0,0);C6(A,e,r,Math.atan2(E,ee))}else{let e=n?T:0;for(let n=-t/2+.63;n<t/2-.29;n+=.83)j(n,.41,.052,`#fff4dc`,O,e-1.58,e+1.58)}}if(t>=7&&T>14){let e=te((l()<.5?-1:1)*(t/2+2.1),T/2,0);!ne(e[0],e[2])&&u3(e[0],e[2]).length()>200&&f3(A,e[0],e[2],l),t>=8&&T>=20&&u3(e[0],e[2]).length()>205&&!ne(e[0],e[2])&&(S8(A,e[0],e[2],Math.atan2(e[2]-x-w*.5,v+C*.5-e[0])),S.userData.lamps.push(new q(e[0],0,e[2])))}}let j=0,re=0;for(let[r,s]of[i,n].entries())for(let[n,i]of s.entries()){let s=!r&&i[0]===1;r||(i=i.slice(1));let c=i.map(e=>e/2),f=[];for(let e=0;e<c.length;e+=2)f.push(new H(c[e],c[e+1]));let m=new ph().setFromPoints(f),h=(m.min.x+m.max.x)/2,g=(m.min.y+m.max.y)/2;if(r&&(tx(h,g)<48||ex(h,g)||wb(h,g)||T8(h,g)<115)||r&&Math.hypot(h-2551.44,g+1758.98)<9)continue;let _=u3(h,g);if(r&&(Math.abs(_.x)<22&&_.z<25&&_.z>-180||v8.some(([,e,t,n])=>Math.hypot(e-h,t-g)<n)||u.some(([e,t,n,,r,,i])=>([`temple`,`shrine`,`stupa`,`pagoda`].includes(r)||i===`stupa`)&&Math.hypot(e-h,t-g)<Math.min(8,n*.45))))continue;if(!r&&o&&!s)for(let e=0;e<6;e++){let e=h+l()*24-12,t=g+l()*24-12;!ne(e,t)&&Tx(c,e,t)&&f3(A,e,t,l)}let v=r?px[e]?.[n]??0:0,[y,b,x,S,O]=r?p[n]??[]:[];if(b===4)continue;let k=r&&o?tb(e,h,g,Tx):void 0,ie=r?a[n]/10:0,M=Math.abs(Math.imul(Math.round(h*11),73856093)^Math.imul(Math.round(g*7),19349663)),N=b||v>>5&3,ae=N?N===1:M%5<3,P=!k&&(y?y!==2:v>>7==1||!(v>>7)&&ae&&M%5==0),oe=r?ie?Math.max(1,Math.round(ie/3.08)):v&31||1+M%4+Number(M%7==0):0,F=r?ie||(N===3?5.2:oe*3.08):-.055,I=x||[`#ee9b72`,`#ffdda7`,`#a9d8d1`,`#efd8bd`,`#c66850`,`#eeba87`,`#c5b3a6`,`#f5eded`][M%8],se=(M%32+(ae?32:0))*256+1,ce=of.triangulateShape(f,[]).flat();if(!ce.length)continue;let le=r&&!k&&d?.[n];if(le&&F>=2.9&&_6(A,le,F,M),r&&o&&!k&&!le&&j<4&&!y&&!x&&f.length===4&&N!==2&&v>>7!=2){let e=T8(h,g)<345;if((e||Math.hypot(h+1401,g+443)<310||Math.hypot(h-10784,g-3168)<380||Math.hypot(h-490,g-2923)<300||tx(h,g)<220)&&(!(v&31)||(v&31)==(e?2:3))&&of.area(f)!==0){let n=1/0,r=0,i=0,a=0;for(let e=0;e<4;e++){let o=f[e],s=f[(e+1)%4],c=o.distanceTo(s),l=o.distanceTo(f[(e+3)%4]);if(c<5||c>11||l<4||l>10||Math.abs(Math.abs(of.area(f))/(c*l)-1)>.06)continue;let u=(o.x+s.x)/2-h,d=(o.y+s.y)/2-g;if(!(Math.abs(u*(s.x-o.x)+d*(s.y-o.y))>.045*c*l))for(let[,e,o,s,f]of t){let t=s-e,p=f-o,m=un.clamp(((2*h-e)*t+(2*g-o)*p)/(t*t+p*p||1),0,1),_=(e+m*t)/2-h,v=(o+m*p)/2-g,y=Math.hypot(_-u,v-d);y>14||y>=n||_*u+v*d<Math.hypot(_,v)*l*.39||(n=y,r=Math.atan2(u,d),i=c,a=l)}}if(i){let t=J(A,h,0,g,r);t.scale.set(i/(e?6:6.4),e?1.25:1.26,a/(e?4.2:4.6)),e?T4(t):w4(t),j++,te.push({a:c,x:m.min.x,z:m.min.y,X:m.max.x,Z:m.max.y});continue}}}let ue=s&&Math.hypot(h-91,g-2665)<22;if(ue){for(let e=0;e<f.length;e++){let t=f[e],n=f[(e+1)%f.length];Y(J(A,(t.x+n.x)/2,0,(t.y+n.y)/2,Math.atan2(t.y-n.y,n.x-t.x)),T2,0,.085,0,t.distanceTo(n)+.1,.29,.5)}te.push({a:c,x:m.min.x,z:m.min.y,X:m.max.x,Z:m.max.y})}if((ue?T:r||s?D:E).add(f.map(e=>[e.x,F,e.y]),r?S||`#bfa991`:s?`#427e82`:`#c2e28e`,[],ce),!r)continue;if(o&&re<9&&!P&&oe>=2&&M%6==0&&Tx(c,h,g)){re++;let e=Math.min(1.9,(m.max.x-m.min.x)*.36);Y(A,`#b29781`,h,F+.22,g,e,.46,e),Z(A,`#24252a`,h,F+1.08,g,e*.418,1.31,1,10);for(let t of[.64,1.18,1.61])Z(A,`#383b40`,h,F+t,g,e*.433,.065,1,10);Z(A,`#1b1a1e`,h,F+1.802,g,e*.246,.13,1,10),Z(A,`#767879`,h+e*.46,F+1,g,.044,2,1,6)}if(o&&P&&f.length<=8&&Tx(c,h,g)){let e=(e,t=F)=>[f[e%f.length].x,t,f[e%f.length].y],t=Math.min(3.3,Math.min(m.max.x-m.min.x,m.max.y-m.min.y)*.31),n=S||[`#784739`,`#86402b`,`#5a5952`][M%3],r=(e,t,n,r)=>D.add([e,t,n],r,[],[0,1,2]);if(y===5){let e=(m.max.x-m.min.x)*.43,r=(m.max.y-m.min.y)*.43;X(A,n,h,F,g,2*e,2*t,2*r)}else if(f.length===4&&(y===3||y===4)){let i=Number(f[0].distanceTo(f[1])>f[1].distanceTo(f[2])),[a,o,s,c]=[0,1,2,3].map(t=>e(i+t)),l=(e,n)=>[(e[0]+n[0])/2,F+t,(e[2]+n[2])/2],u=l(a,o),d=l(c,s);if(y===3)D.add([a,u,d,c],n),D.add([u,o,s,d],n),r(a,o,u,I),r(c,s,d,I);else{let l=e(i,F+t),u=e(i+3,F+t);D.add([l,o,s,u],n),D.add([a,c,u,l],I),r(a,o,l,I),r(s,c,u,I)}}else for(let i=0;i<f.length;i++)r(e(i),e(i+1),[h,F+t,g],n)}te.push({a:c,x:m.min.x,z:m.min.y,X:m.max.x,Z:m.max.y});let de=of.isClockWise(f)?1:-1;for(let e=0;e<f.length;e++){let t=f[e],n=f[(e+1)%f.length],r=Math.max(1,Math.round(t.distanceTo(n)/3.7));if(k||o&&ae&&M%4==1){let e=M%4+Math.floor(M/7)%4,i=.004+e%2*.5,a=.004+Math.floor(e%4/2)*.5;if(k&&r>=2){let e=t.distanceTo(n),i=J(A,(t.x+n.x)/2,0,(t.y+n.y)/2,Math.atan2(t.y-n.y,n.x-t.x)),a=k[1]===`Durbar High School`,o=a?`#fcf6e9`:nb(k[0])?`#157880`:`#8c4530`;for(let t=1;t<=oe;t++)Y(i,o,0,F*t/oe,0,e,.19,a?1.28:.62);if(a)for(let t=0;t<=r;t++){let n=(t/r-.5)*e;Y(i,o,n,F/2,0,.55,F,1.26);for(let e of[.7,F-.45])Y(i,o,n,e,0,.82,.68,1.58)}if(nb(k[0])&&r>=3){Y(i,`#f0efdb`,0,F-1.4,0,2.48,2.44,.32);for(let e of[!0,!1])Y(i,`#12726b`,0,F-1.4,0,e?.56:1.68,e?1.68:.56,.4)}}let s=o?Math.max(1,Math.round(r/3)):1;for(let e=0;e<s;e++){let r=t.clone().lerp(n,e/s),c=t.clone().lerp(n,(e+1)/s);for(let e=0;e<oe;e+=o?2:oe){let t=e?e*F/oe:-.36,n=Math.min(oe,e+2)*F/oe,s=a+(oe-e===1?.245:.492),l=i+.492;(k?C:w).add([[r.x,t,r.y],[c.x,t,c.y],[c.x,o?n:F,c.y],[r.x,o?n:F,r.y]],k?`#ffffff`:I,k?[0,0,1,0,1,oe-e===1?.5:1,0,oe-e===1?.5:1]:[i,a,l,a,l,s,i,s])}}continue}let i=t.distanceTo(n);if(o&&!le&&i>4.5){let r=(n.x-t.x)/i,a=(n.y-t.y)/i,o=(e,n,i)=>[t.x+e*r-de*a*i,n,t.y+e*a+de*r*i],s=(e,t,n,r,i,a,s)=>D.add([o(e,n,i),o(t,n,i),o(t,r,a),o(e,r,a)],s);if(s(0,i,F-.18,F,.025,.025,`#6e584a`),oe>1&&i>6&&M%3==1){s(.07,.19,0,F,.12,.12,`#736456`);for(let e=3.08;e<F;e+=3.08)s(0,i,e-.13,e,.09,.19,`#978675`),s(0,i,e,e+.06,.19,.14,`#d7c6b2`)}if(!ae&&(M+e)%4<3){let t=[`#9d4338`,`#386559`,`#39546a`][(se+e)%3];s(.23,i-.23,2.97,2.5,0,.87,t),s(.23,i-.23,2.5,2.32,.87,.87,t)}if((O===1||!O&&(M+e)%5==0)&&oe>1&&i<17){s(.5,i-.5,3.18,3.18,0,.84,`#b3a092`),s(.5,i-.5,3.18,3.02,.84,.84,`#725849`),s(.5,i-.5,4,4.06,.83,.83,`#362b28`);for(let e=.5;e<i-.45;e+=.74)s(e,e+.047,3.14,4,.83,.83,`#3a3132`)}}ee.add([[t.x,-.2,t.y],[n.x,-.2,n.y],[n.x,F,n.y],[t.x,F,t.y]],o?new gi(I).lerp(new gi(`#ffffff`),.43).getStyle():I,[se,0,se+r,0,se+r,oe,se,oe])}}if(Math.hypot(s*240+120+2919,c*240+120+1654)<460){let e=Ey(s*357+c);for(let n=0;n<210;n++){let n=(s+e())*240,r=(c+e())*240,i=Math.hypot(n+2919,r+1654);i<125||Math.hypot(n+2792,r+1654.4)<15||i>260||te.some(e=>n>e.x-1&&n<e.X+1&&r>e.z-1&&r<e.Z+1)||t.some(([e,t,i,a,o])=>{let s=a-t,c=o-i,l=Math.max(0,Math.min(1,((2*n-t)*s+(2*r-i)*c)/(s*s+c*c||1)));return(2*n-t-l*s)**2+(2*r-i-l*c)**2<(e+4)**2})||p3(A,n,r,e)}}if(o)for(let e of u)wb(e[0],e[1])||C8(A,e);return o&&function(e,t){for(let{campus:[n,r],x:i,z:a,yaw:o}of E6.get(t)??[]){let t=J(e,i,0,a,o);t.scale.set(.76,.86,.76);let s=new Ss({map:e2(512,128,e=>{e.fillStyle=nb(n)?`#006665`:`#183757`,e.fillRect(0,0,512,128),e.strokeStyle=`#e8debb`,e.lineWidth=3,e.strokeRect(5,5,502,118),e.textAlign=`center`,e.fillStyle=`#ffd787`,e.font=`800 28px Barlow`,e.fillText(n.toUpperCase(),256,41),e.font=`700 43px Barlow, Noto Sans Devanagari`,e.fillStyle=`#ffffff`,e.fillText(r,256,95,480)})});s.userData.disposable=!0;for(let e of[-1,1])Y(t,`#424548`,e*1.74,1.62,0,.08,3.25,.08);Y(t,`#273033`,0,3.06,0,4.34,1.14,.13),r2(t,s,0,3.06,.08,4.27,1.08)}}(A,e),o&&function(e,t,n){let r=u6[t];if(r){for(let[t,n]of r.trees)y6(e,t,n);for(let[t,i,a]of r.poles){Z(e,`#77716b`,t,3.87,i,.135,7.74,.62,8),Y(e,`#353536`,t,7.35,i,1.28,.1,.16),Y(e,`#595456`,t,4.13,i,.44,.62,.39);let r=J(e,t,0,i,-a);Q(r,`#55504c`,[0,5.2,0],[1.27,5.85,0],.05),Y(r,`#302f33`,1.49,5.86,0,.83,.15,.35),Y(r,`!#ffdf9e`,1.49,5.77,0,.72,.06,.3),n.push(new q(t+1.49*Math.cos(a),0,i+1.49*Math.sin(a)))}for(let[t,n,i,a]of r.spans)for(let r=0;r<5;r++){let o=e=>[t+(i-t)*e+(r%3-1)*.39,7.48-r*.31-(.48+r%3*.18)*4*e*(1-e),n+(a-n)*e];for(let t=0;t<5;t++)Q(e,`#292329`,o(t/5),o((t+1)/5),r===4?.038:.022,1,4)}}}(A,e,S.userData.lamps),T.build(S,Cx),C.build(S,rb,!0),w.build(S,vx,!0),_.build(S,u4),v.build(S,d4),y.build(S,f4),g.build(S,a4),O.build(S,r4),k.build(S,Sx),E.build(S,bx),D.build(S,yx,o),ee.build(S,o?c4:yx,o),A.children.length&&S.add(o2(A)),Math.max(Math.abs(s),Math.abs(c))>=17&&S.traverse(e=>{e instanceof pc&&function(e){let t=e.geometry.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,t.getY(e)+ob(t.getX(e),t.getZ(e)));t.needsUpdate=!0,e.geometry.computeBoundingSphere()}(e)}),{mesh:S,blocks:te,full:o}}var e5=[[`Swayambhu`,-3658,-1175],[`Balaju`,-1530,-3e3],[`Maharajgunj`,168,-4070],[`Chabahil`,2551,-1759],[`Gaushala`,2530,-850],[`Koteshwor`,2940,2310],[`Satdobato`,490,4600],[`Ekantakuna`,-1560,3670],[`Balkhu`,-2380,1790],[`Kalanki`,-3804,340],[`Thamel`,-850,-1600],[`Patan Durbar Square`,490,2923],[`Dharahara`,-771.5,-60.1],[`Ratna Park`,-500,-720],[`Baneshwor`,1950,1240],[`Boudha`,4142,-2376],[`Basantapur`,-1401,-443],[`Swayambhunath`,-2919.4,-1654.4],[`Swayambhu East Gate`,-2789.4,-1654.4],[`Harati Shrine`,-2934.04,-1665.4],[`Northern Ashok Stupa`,747,2533],[`Pashupatinath`,2826,-1160],[`Narayanhiti Palace Museum`,12,-1730],[`Hiranya Varna Mahavihar`,454,2745],...h8.filter(([e])=>e!==`Swayambhunath`&&e!==`Dharahara`).map(([e,t,n])=>[e,t,n]),...d6.map(([e,t,n])=>[e,t,n]),[`Kirtipur`,-4117,2586],[`Budhanilkantha`,4175,-8656],[`Bhaktapur`,10620,2975],[`Madhyapur Thimi`,6760,1940],[`Godawari`,6050,11350],[`Tokha`,-310,-6470],[`Thankot`,-9450,1720],[`Sankhu`,14029,-3114]];function t5(e){e.background=new gi(`#a9d8f6`),e.fog=new vi(`#efdac2`,.0064);let t=new pc(new mf(720,96,48,Math.PI/2),new Ss({map:new rm().load(`./sky.webp`,e=>e.colorSpace=ut),side:1,fog:!1,depthWrite:!1})),n=t.geometry.getAttribute(`uv`);for(let e=0;e<n.count;e++){let t=(n.getY(e)-.5)*K;n.setY(e,un.clamp((660*Math.tan(t)+60)/560,0,1))}let r={value:new q},i={value:0},a={value:0};Cx=function(e,t,n){let r={value:0},i=new wf({uniforms:{panorama:{value:e},sun:t,dusk:n,clock:r},side:2,vertexShader:`varying vec3 pos;
    void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`uniform sampler2D panorama;uniform vec3 sun;uniform float clock,dusk;
   varying vec3 pos;
   void main(){
    vec2 p=pos.xz;
    vec3 n=normalize(vec3(.024*cos(dot(p,vec2(2.6,4.6))+clock*1.6),1.,.053*sin(p.y*7.+clock*2.+sin(p.x*6.-clock))+.022*cos(p.y*18.+clock)));
    vec3 ray=reflect(normalize(pos-cameraPosition),n);
    vec2 uv=vec2(atan(ray.x,ray.z)/3.14159+.45,clamp(ray.y*1.15+.11,.01,.99));
    vec3 sky=texture2D(panorama,uv).rgb;
    float highlight=pow(max(0.,dot(ray,normalize(sun))),220.);
    vec3 color=mix(vec3(.027,.102,.093),sky,.22+.56*pow(1.-abs(ray.y),3.));
    gl_FragColor=vec4((color+vec3(1.,.73,.4)*highlight*1.5)*mix(1.,.34,dusk),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`});return i.onBeforeRender=()=>{r.value=performance.now()*.001},i}(t.material.map,r,i),t.material.map.wrapS=du,t.material.map.repeat.x=2,t.material.map.offset.x=.45,t.material.onBeforeCompile=t=>{Object.assign(t.uniforms,{sunDir:r,dusk:i,warmth:a,horizon:{value:e.fog.color}}),t.vertexShader=`varying vec3 vSunDir;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSunDir=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;`),t.fragmentShader=`varying vec3 vSunDir; uniform vec3 sunDir,horizon; uniform float dusk,warmth;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 eye=normalize(vSunDir);
      outgoingLight=mix(outgoingLight,vec3(.073,.215,.49),smoothstep(.43,.68,eye.y));
      float disc=max(0.,dot(eye,normalize(sunDir)));
      float haze=pow(disc,4.);
      vec3 gold=vec3(1.,.55,.23);
      outgoingLight=mix(outgoingLight,vec3(.99,.72,.51),warmth*haze*.44);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.22,.18,.39)+vec3(.08,.04,.09),dusk);
      outgoingLight+=gold*haze*warmth*.2+vec3(1.,.76,.48)*pow(disc,54.)*.74+pow(disc,800.)*vec3(1.,.92,.78);
      outgoingLight=mix(horizon,outgoingLight,smoothstep(0.,.082,eye.y));
      #include <opaque_fragment>`)},t.renderOrder=-100,t.rotation.y=.24,e.add(t);let o=new wm(`#ffdcaa`,2.9);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:1,far:205}),o.shadow.normalBias=.041,o.shadow.bias=-21e-5;let s=new am(`#ebefff`,`#ddc1b2`,1.31),c=new ym(0xffe4b3,0,37,.5,.74,1.55);e.add(o,o.target,s,c,c.target);let l=[{dir:[37,34,-69],sun:`#ffdbab`,power:3.25,hemi:`#deeaff`,bounce:`#e8c1a2`,fill:1.61,fog:`#f3d6b4`},{dir:[-42,75,-20],sun:`#fff2da`,power:2.61,hemi:`#e3f2ff`,bounce:`#dacac4`,fill:1.84,fog:`#d1dfeb`},{dir:[31,21,-78],sun:`#ffc695`,power:1.31,hemi:`#a8bffe`,bounce:`#bd81a6`,fill:1.27,fog:`#998699`}],u=-1,d=new pc(new df(1200,1200,120,120),new ep({map:w2(`stone`,200),color:`#e8ddd0`,specular:8681059,shininess:14}));d.rotation.x=-K/2,d.receiveShadow=!0,e.add(d),d.castShadow=!1;let f=function(e){let t=J(e,2551.44,0,-1758.98),n=Z(t,T2,0,-.07,0,19,.188,1,48);n.receiveShadow=!0,g3(t).scale.setScalar(.86);for(let e=0;e<8;e++){let n=J(t,0,0,0,K*(e+.5)/4);if(Y(n,T2,0,.26,10.5,1.72,.52,1.69),Y(n,e4,0,.66,10.5,1.412,.321,1.393),e%2==0)X(n,e4,0,.906,10.5,1.402,1.28,1.42),Y(n,n3,0,1.574,10.5,.45,.38,.45),Z(n,n3,0,2.21,10.5,.384,1.07,.02);else{Y(n,`#642825`,0,1.42,10.234,1.424,1.382,.212),Z(n,`#642825`,0,2.09,10.234,.71,.221,1,24).rotation.x=K/2;let e=J(n,0,.94,10.64);X(e,`#c88428`,0,.41,0,.612,.883,.436),X(e,n3,0,1,.025,.426,.511,.427),X(e,`#302421`,0,1.187,0,.44,.28,.42),X(e,n3,0,1.326,0,.225,.189,.234);for(let t of[-1,1])Q(e,`#c4833b`,[t*.249,.665,.03],[t*.406,.29,.038],.117),Q(e,n3,[t*.406,.29,.038],[t*.042,.25,.28],.096,.77),X(e,`#cc852a`,t*.235,.085,.08,.71,.304,.483)}}for(let e of[-1,1]){let n=J(t,6,0,e*10,.3);Y(n,`#822a25`,0,.58,0,1.7,.965,.78),Y(n,`#412a1d`,0,1.09,0,1.92,.11,.92),Z(n,t3,0,1.95,0,.037,1.83),Z(n,`#a32d23`,0,2.74,0,1.48,.46,.15,12);for(let e=-3;e<=3;e++)Z(n,n3,e*.233,1.216,.153,.066,.17,1.55)}return o2(t)}(e),{root:p,glow:m}=function(){let e=[],t=new Cy;t.position.copy(l3(0,0)),t.rotation.y=-.105;let n=Ey(787),r=a3.map((e,t)=>new Ss({map:e2(768,128,n=>{n.fillStyle=[`#bf2427`,`#115588`,`#d44226`,`#188164`][t%4],n.fillRect(0,0,768,128),n.strokeStyle=e3,n.lineWidth=6,n.strokeRect(5,6,758,116),n.fillStyle=`#fff6d3`,n.font=t==1||t==4||t==6?`800 82px Barlow`:`700 78px Noto Sans Devanagari`,n.textAlign=`center`,n.fillText(e,384,96,720)})})),i=i3.map(e=>new tp({color:e,map:e4.map}));for(let a of[-1,1]){let o=J(t,a*8,0,0);Y(o,E2,a*2.1,.015,-80,4.3,.242,240);for(let e=-18;e<96;e++)Y(o,e%2?`#302e30`:e3,0,.076,-2*e,.3,.222,2);for(let o=-2;o<16;o++){let s=-o*11.6-2;if(a==1&&o>=1&&o<=4||a==-1&&o>=4&&o<=6)continue;e.push(a*10.78,2.24,s);let c=J(t,a*12,0,s,-a*K/2),l=2+Math.floor(n()*3),u=i3[Math.floor(n()*8)];if(a===-1&&(o===2||o===10)){let e=J(c,0,0,-3.68);e.scale.set(1.72,1.4,1.6),w4(e),x3(e,o===2?17:6,0,1.42,2.36,5.42,1.96),r2(e,r[o===2?8:2],0,2.65,2.64,4.62,.59);continue}if(a===1&&o===7){let e=J(c,0,0,-4.2);e.scale.set(1.7,1.43,1.68),T4(e);continue}Y(c,o%3==0?m3:i[i3.indexOf(u)],0,l*1.62,-5.9,11.5,l*3.24,11.8),Y(c,`#413a3b`,0,1.44,0,10.98,2.74,.16);for(let e=-1;e<=1;e++){let t=(o+e+a)%3==0?16+(o*7+e+25)%8:(o*3+32+e+a+2)%8;if(x3(c,t,e*3.61,1.453,.105,3.57,2.67),Y(c,`#41271d`,e*3.61-1.8,1.4,.19,.147,2.67,.26),Y(c,`#665143`,e*3.61,.17,.24,3.58,.16,.52),t==2||t==0)for(let t of[-1,1])Y(c,`#76452d`,e*3.61+t*1.32,.454,.95,.46,.61,.44),Z(c,`#cca760`,e*3.61+t*1.32,.845,.95,.192,.2,1)}if(o%2==0){let e=J(c,3.2,0,1.06);Y(e,`#633920`,0,.564,0,2.4,.875,.874);for(let t=-2;t<=2;t++){Y(e,`#ae743d`,t*.458,1.02,0,.431,.191,.813);for(let n=0;n<8;n++)X(e,[`#b22317`,`#ed9e24`,`#7e953c`,`#cd5e13`,`#a9b146`][t+2],t*.458+n%2*.17-.085,1.139,n%4*.182-.29+(n>3?.06:0),.173,.18,.186,!0)}}let d=((o+8)*3+(a==1?2:0))%8;if(o%3==1){let e=J(c,4.53,5.19,1.48,a*K/2);Y(e,r3,0,0,0,2.95,1.22,.16);for(let t of[-1,1])r2(e,r[(d+2)%8],0,0,t*.09,2.93,1.153,t<0?K:0)}r2(c,r[d],0,3.05,.35,9.05,1.39);for(let e=0;e<18;e++)Y(c,e%2?e3:d%2?`#194483`:`#bb2a29`,-4.67+e*.55,2.34,.8,.557,.09,1.38).rotation.x=.29;for(let e=1;e<l;e++){let t=e*3.24;for(let e of[-1,1]){let n=J(c,e*5.76,t,-6,e*K/2);for(let e of[-3.9,0,3.9])Y(n,t3,e,1.67,.012,1.914,1.89,.092),Y(n,`#304358`,e,1.67,.064,1.69,1.76,.028),Y(n,e3,e,2.69,.07,2.2,.094,.481),Y(n,t3,e,1.67,.112,.065,1.87,.035)}if((o+a+e)%3==0){Y(c,`#c9c4ae`,-4.63,t+1.04,.33,1.06,.76,.52),Z(c,`#494441`,-4.78,t+1.04,.602,.289,.039,1,14).rotation.x=K/2;for(let e=-3;e<=3;e++)Y(c,`#a89f91`,-4.78,t+1.04+e*.069,.63,.577,.021,.012)}Z(c,r3,5.01,t+1.62,.146,.061,3.24,1,7);for(let n=-1;n<=1;n++){let r=n*3.34;if(x3(c,(o%3==0?8:12)+(n+e+3)%4,r,t+1.74,.02,3.35,3),(o+e+n)%3==0){Y(c,`#73462a`,r,t+.56,.842,.96,.496,.31);for(let e=-2;e<=2;e++)X(c,e%2?`#51702e`:`#394e25`,r+e*.18,t+.94,.814,.38,.42,.376,!0)}Y(c,e3,r,t+2.92,.175,2.67,.119,.56)}Y(c,e3,0,t+.2,.49,11.49,.22,1.55);for(let e=0;e<=30;e++)Y(c,r3,-5.36+e*.357,t+.8,1.198,.04,1,.045);for(let e of[.55,1.25])Y(c,r3,0,t+e,1.196,10.99,.067,.072)}Y(c,e3,0,l*3.24,0,11.56,.29,1.6),Y(c,o%3==0?m3:i[i3.indexOf(u)],0,l*3.24+.456,-.22,11.4,.82,.38),Z(c,`#242932`,2,l*3.24+1,-1.3,.94,2.01)}for(let r=-1;r<8;r++){let i=-r*27-7;(a!=1||r!=1)&&f3(t,a*9.9,i+2,n);let o=a*8.65;Z(t,`#77726c`,o,4.7,i,.126,9.6,.62);for(let e of[7.9,8.7,9.2]){Y(t,r3,o,e,i,1.66,.1,.1);for(let n of[-.6,.6]){let r=[o+n,e,i];for(let a=1;a<=6;a++){let s=[o+n,e-Math.sin(a*K/6)*(.69+n*.38),i-a*4.5];Q(t,`#241e22`,r,s,.026,1,4),r=s}}}Q(t,r3,[o,6.45,i],[a*6,7.25,i],.075),e.push(a*6,7.12,i),Y(t,r3,a*6,7.25,i,1.16,.16,.395)}}for(let e of[-13,-60,-135])h3(t,[-12,9.7,e],[12,8.4,e-5],.69);Z(t,r3,9.8,4.9,-19,.052,9.8),r2(t,new Ss({side:2,transparent:!0,alphaTest:.35,map:e2(256,320,e=>{e.beginPath(),e.moveTo(5,5),e.lineTo(229,132),e.lineTo(102,132),e.lineTo(231,301),e.lineTo(5,301),e.closePath(),e.fillStyle=`#dc1636`,e.strokeStyle=`#193a86`,e.lineWidth=10,e.fill(),e.stroke(),e.fillStyle=`white`,e.beginPath(),e.arc(62,84,25,0,K),e.fill(),e.beginPath();for(let t=0;t<24;t++){let n=t*K/12,r=t%2?22:34;e.lineTo(65+Math.sin(n)*r,218+Math.cos(n)*r)}e.fill()})}),10.82,8.45,-19,2.18,2.86),E4(J(t,-16,0,-59,K/2)),g3(J(t,20,0,-34)).scale.setScalar(.81),o2(t);let a=new _o;a.setAttribute(`position`,new no(e,3));let o=new vl({transparent:!0,depthWrite:!1,blending:2,size:3,map:e2(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#ffffef`),t.addColorStop(.08,`#ffdb9edd`),t.addColorStop(.36,`#ffa33f40`),t.addColorStop(1,`#ff813000`),e.fillStyle=t,e.fillRect(0,0,128,128)})});return t.add(new Cl(a,o)),{root:t,glow:o}}();e.add(p);let h=function(e){let t,n,r,i=new Map;return a=>{let o=Math.hypot(a.x-xb,a.z-Sb)<320;o&&!t&&(t=function(e){let t=J(e,xb,0,Sb,Cb),n=J(t,0,0,-20*.46);n.scale.set(.46,.53,.46);let{G:r,gold:i,brick:a,box:o,frame:s,lathe:c,tube:l,hi:u,curl:d,flame:f}=gb(n),p=e2,m=(e,t,n,r,i)=>{e.fillStyle=t,e.beginPath(),e.arc(n,r,i,0,bb),e.fill()},h=(e,t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)},g=[0,1,2,3,4].map(e=>p(512,128,t=>{if(h(t,[`#c9921a`,`#17777c`,`#8e2b22`,`#1d468c`,`#a3301f`][e],0,0,512,128),t.lineWidth=5,e==2){h(t,`#e2b032`,8,8,496,112),h(t,`#c4527a`,18,18,476,92);for(let e of[110,402]){for(let n=0;n<7;n++)t.strokeStyle=n%2?`#1d5fa8`:`#2fb0a0`,t.beginPath(),t.arc(e,92,14+n*8,yb*1.1,yb*1.9),t.stroke();m(t,`#1d3f8c`,e,78,15),m(t,`#1d3f8c`,e,56,8)}for(let e=0;e<12;e++)m(t,e%2?`#f6d060`:`#2fb0a0`,256+Math.cos(e*yb/6)*40,64+Math.sin(e*yb/6)*34,12);m(t,`#f6d060`,256,64,28),m(t,`#a3301f`,256,64,16),m(t,`#fff0c0`,256,64,6)}else for(let n=32;n<512;n+=64){t.strokeStyle=`#f6d060`,t.beginPath();for(let e=0;e<14;e+=.3)t.lineTo(n+Math.cos(e)*e*2.6,64+Math.sin(e)*e*2.6);t.stroke(),e&&(m(t,e==4?`#2fb0a0`:`#d8607a`,n,64,14),m(t,`#fff0c0`,n,64,5),m(t,`#f6d060`,n+32,64,9))}for(let e of[0,118]){h(t,`#f0c448`,0,e,512,10);for(let n=6;n<512;n+=18)m(t,`#8a5a0a`,n,e+5,3)}}));function _(e,t,r,a){for(let[s,c,l]of[[3,.14,1.14],[0,.08,1.05],[2,.34,.92],[0,.07,1.02],[4,.08,.97],[1,.16,1],[0,.13,1.13]]){let u=c*a,d=r*l,f=g[s].clone();f.needsUpdate=!0,f.wrapS=xs,f.repeat.x=Math.max(1,Math.round(d/u/4));let p=new pc(new ru(d*.62,u,d),new Ef({map:f,roughness:.5,metalness:.25}));p.position.set(0,t+u/2,e),n.add(p),t+=u,o(0,t-.08,e,d*.62+.3,.16,d+.3,i)}return t}function v(e,t,r,i){let a=p(1024,256,e=>{h(e,`#d9a020`,0,0,1024,256);let t=i?2:4,n=i?22:40,r=256/t,a=1024/n;e.lineWidth=i?7:4;for(let i=0;i<t;i++)for(let t=0;t<=n;t++){let n=t*a+i%2*a/2,o=i*r;for(let[t,i]of[[1,`#f4c646`],[.55,`#e0a828`]])e.fillStyle=i,e.strokeStyle=`#8a5c08`,e.beginPath(),e.moveTo(n-a*.5*t,o+r),e.quadraticCurveTo(n-a*.55*t,o+r*(1-.7*t),n,o+r*(1-.95*t)),e.quadraticCurveTo(n+a*.55*t,o+r*(1-.7*t),n+a*.5*t,o+r),e.fill(),e.stroke()}}),o=i?[[0,0],[1.75,0],[2.05,.12],[2.08,.38],[1.86,.46],[2.15,.6],[2.32,.85],[2.2,.92],[0,.92]]:[[0,0],[1.15,0],[1.45,.2],[1.85,.65],[2.18,1.15],[2.22,1.34],[2.05,1.4],[0,1.4]],s=new pc(c(o,64),new Ef({map:a,bumpMap:a,bumpScale:.25,metalness:.28,roughness:.38}));return s.position.set(0,t,e),s.scale.setScalar(r),n.add(s),t+o[o.length-1][1]*r}function y(e,t,n){let r=new _u(e.map(e=>new q(...e))),i=new gf(r,20,t,14),a=i.attributes.position;for(let e=0;e<=20;e++){let i=r.getPointAt(e/20),o=1+(n/t-1)*e/20;for(let t=0;t<=14;t++){let n=e*15+t,r=new q(a.getX(n),a.getY(n),a.getZ(n)).sub(i).multiplyScalar(o).add(i);a.setXYZ(n,r.x,r.y,r.z)}}return i.computeVertexNormals(),i}let b=c([[0,0],[.8,0],[.64,.35],[.64,.6],[.86,1],[.98,1.3],[.86,1.52],[.45,1.68],[.27,1.8],[0,1.85]],40);function x(e,t,a,o){let g=s(0,t,e,a,yb/2),_=(e,t)=>g(e,t,0,0,0),v=(e,t=.28,n=.13)=>{_(y(e,t,n),i),g(u,i,...e[0],t*1.1)},x=(e,t=.028)=>_(l(e,t),0xf0c040);g(u,i,0,.28,.1,1.35,.3,.85);for(let e of[-1,1])g(u,i,e*1.25,.3,.2,.48,.3,.55),_(y([[e*1.55,.3,.3],[e*.8,.44,.9],[-e*.3,.4,.92]],.3,.17),i),g(u,i,-e*.42,.5,.95,.22,.09,.16);g(b,i,0,.3,0,1,1,.6),g(r.cyl,i,0,2,.02,.23,.35,.23);for(let e=0;e<5;e++)x([[.85,1.75-e*.1,.3],[.3,1.55-e*.2,.62],[-.55,1.1-e*.12,.5]]);for(let e=0;e<3;e++)x([[-1.5,.45-e*.08,.55],[0,.68-e*.13,1+e*.02],[1.5,.45-e*.08,.55]]);for(let e of[-1,1])g(u,i,e*.43,2.24,0,.07,.27,.11);if(o==1){for(let e of[-1,1])v([[e*.85,1.68,0],[e*1.15,.98,.2],[e*.75,.68,.68],[e*.22,.68,.92]]);g(u,i,0,.66,.95,.38,.1,.22),g(c([[0,0],[.2,0],[.38,.14],[.42,.32],[.34,.44],[0,.44]],24),1516638,0,.72,.98),g(u,2768778,0,1.16,.98,.34,.07,.34),g(u,1847152,0,2.8,-.05,.2),g(f,i,0,3.08,-.05,.07,.28,.07);for(let e=0;e<6;e++)for(let t=0;t<24;t++){let n=t/24*bb,r=.3+e*.22,i=Math.cos(n)*Math.cos(r)*.43;(i<.2||e>2)&&g(d,1847152,Math.sin(n)*Math.cos(r)*.43,2.36+Math.sin(r)*.5,.05+i,.058)}}else{for(let[e,t,n]of[[.34,2.02,1.62],[.55,1.98,1.2]])x([[-e,t,.28],[0,n,.66],[e,t,.28]],.05);for(let e of[-1,1])_(y([[e*.7,1.85,-.2],[e*1.6,1.45,-.1],[e*1.25,.85,.25],[e*1.85,.4,.55]],.11,.03),0xc88c14),g(d,i,e*.52,1.98,.05,.14),g(u,2067082,e*.28,1.6,.58,.07)}if(o==2){for(let e of[-1,1])v([[e*.82,1.68,0],[e*1.05,1.08,.35],[e*.5,1.15,.8],[e*.09,1.38,.82]],.24,.11),g(u,i,e*.07,1.54,.82,.08,.24,.13),v([[e*.85,1.7,-.25],[e*1.45,1.25,-.1],[e*1.55,1.7,.15],[e*1.35,2.2,.25]],.2,.09),g(u,i,e*1.33,2.32,.27,.1,.16,.08);g(new hf(1,.09,8,24),0xf2eee2,-1.33,1.98,.33,.2,.32,.2),x([[1.35,2.3,.25],[1.45,2.75,.2]],.03);for(let e=0;e<10;e++)g(d,0xe98aa0,1.45+Math.cos(e*yb/5)*.17,2.86,.2+Math.sin(e*yb/5)*.17,.1,.18,.1);g(r.cyl,i,0,2.76,0,.42,.14,.42);for(let e=-2;e<3;e++)g(f,i,e*.19,3.1-Math.abs(e)*.08,.26-Math.abs(e)*.05,.13,.6-Math.abs(e)*.08,.06),g(d,e%2?2067082:0xc62828,e*.18,2.84,.4,.06)}if(o==3){v([[-.85,1.68,0],[-1.4,1.05,.15],[-1.55,.75,.6],[-1.75,.85,.95]]),g(u,i,-1.78,.92,1,.17,.14,.12),x([[-1.78,.75,1.05],[-1.78,1.4,1.05]],.05);for(let e of[.75,1.42])g(d,0xf0c040,-1.78,e,1.05,.1,.18,.1);v([[.85,1.68,0],[1.15,1,.2],[.8,.7,.68],[.22,.68,.9]]),g(u,i,0,.68,.93,.3,.1,.2),g(u,0xf0c040,0,.92,.95,.26,.2,.26),g(f,i,0,1.2,.95,.1,.26,.1),x([[.55,.5,.75],[1,1.9,.45],[1.3,3.15,.05]],.045),[2381251,0xc62828,0xf2eee2].forEach((e,t)=>g(u,e,1.13+t*.06,2.55+t*.24,.2-t*.05,.13));for(let e of[-1,0,1])x([[1.3,3.15,.05],[1.3+e*.22,3.38,.05],[1.34+e*.1,3.68,.05]],.035);g(f,0xc62828,1.34,3.66,.05,.08,.3,.08),g(r.cyl,i,0,2.8,0,.47,.22,.47),g(f,i,0,3.22,0,.38,.7,.3);for(let e of[-1,1])g(f,i,e*.5,3.1,0,.15,.65,.07,-e*.4);g(d,0xc62828,0,2.82,.46,.09),g(f,0xc62828,0,3.68,0,.05,.3,.05)}let S=new pc(new mf(1,40,28),new Ef({map:(e=>p(512,256,t=>{h(t,e,0,0,512,256),t.fillStyle=`#e9b332`,t.beginPath(),t.ellipse(128,148,74,80,0,0,bb),t.fill(),t.lineCap=`round`;for(let e of[-1,1]){let n=128+e*27;t.strokeStyle=`#3a2a50`,t.lineWidth=2.5,t.beginPath(),t.moveTo(n-e*19,116),t.quadraticCurveTo(n,101,n+e*24,116),t.stroke(),t.fillStyle=`#f6ecd8`,t.beginPath(),t.moveTo(n-18,132),t.quadraticCurveTo(n,122,n+18,130),t.quadraticCurveTo(n,139,n-18,132),t.fill(),m(t,`#2a1a18`,n,131,4.5),t.strokeStyle=`#2a1a18`,t.lineWidth=3,t.beginPath(),t.moveTo(n-19,132),t.quadraticCurveTo(n,120,n+19,130),t.stroke()}t.strokeStyle=`#a8741a`,t.lineWidth=3,t.beginPath(),t.moveTo(123,122),t.lineTo(121,152),t.quadraticCurveTo(128,159,135,152),t.stroke(),t.fillStyle=`#b8462c`,t.beginPath(),t.moveTo(111,173),t.quadraticCurveTo(121,165,128,170),t.quadraticCurveTo(135,165,145,173),t.quadraticCurveTo(128,184,111,173),t.fill(),m(t,`#b8262c`,128,100,4)}))(o==1?`#1c2f70`:`#1c2140`),metalness:.27,roughness:.36}));S.position.set(0+.05*a,t+2.36*a,e),S.scale.set(.43*a,.51*a,.43*a),S.rotation.y=yb/2,S.castShadow=!0,n.add(S)}for(let[e,t,n,r,i,s]of[[40,15.5,6,3.4,2,0],[20,19,8,4.3,1,1],[0,15.5,6,3.4,3,0]])o(0,0,e,t*.75,2,t*1.1,a),x(e,v(e,_(e,2,t,n),r,s),r,i);let S=J(t,4,0,0),C=new pc(new ru(16,.17,30),T2);return C.position.y=-.04,S.add(C),o2(t),t}(e)),t&&(t.visible=o),tx(a.x,a.z)<355&&!n&&(n=function(e){let t=J(e,4141.6,0,-2376.1);Z(t,new tp({map:w2(`stone`,23,23)}),0,-.083,0,52,.24,1,96);let n=new ep({map:w2(`hammered`),shininess:24,specular:0xe8af5a}),r=new tp({map:w2(`harmika`),emissive:3679508}),i=w2(`dome`,1,.55);i.offset.y=.45;let a=new tp({map:i,emissive:3155732}),o=J(t);o.scale.set(.97,.91,.97);for(let[e,[t,r,i,a,s]]of[[49,28,3.8,0,2.35],[41,23.5,3.1,2.35,2.1],[34.4,19.8,2.5,4.45,1.85]].entries()){Y(o,e4,0,a+s/2,0,t,s,t),Y(o,`#d4cbb8`,0,a+s,0,t+.2,.14,t+.2);for(let c=0;c<4;c++){let l=J(o,0,a,0,c*K/2);if(Y(l,e4,0,s/2,(t+i)/2,r,s,i),Y(l,`#d4cbb8`,0,s,(t+i)/2,r+.32,.14,i+.2),e===2)continue;let u=J(l,t*.454,s,t*.454);Z(u,e4,0,.83,0,1.21,1.66,.73),X(u,e4,0,1.68,0,1.93,1.88,1.93),Z(u,n,0,3.18,0,.52,1.71,.06)}}for(let e=0;e<12;e++)Y(o,e4,0,.26+e*.52,29.8-e*.86,5.6,.52,.92);Z(o,e4,0,7.3,0,19,2,18.6/19,80);for(let e=0;e<108;e++){let t=J(o,0,0,0,e*K/54);Y(t,ax,0,7.36,18.88,.76,1.1,.26),Y(t,ix,0,7.95,18.91,.85,.1,.38)}n2(o,new mf(18.5,72,32,0,2*K,0,K/2),a,0,8.15,0,1,.65,1),Y(o,n,0,22.16,0,6.35,4.48,6.35);for(let e=0;e<4;e++)r2(J(o,0,0,0,e*K/2),r,0,21.7,3.182,6.35,3.65);let s=`#b92d28`,c=`#213d76`;Y(o,s,0,23.85,0,7.45,.88,7.45),Y(o,c,0,24.42,0,7.25,.65,7.25);for(let e=0;e<13;e++){let t=5.25-e*3.75/12,r=24.75+e*.56;Y(o,n,0,r+.24,0,t,.48,t),Y(o,`#8a4e14`,0,r+.52,0,t*.9,.08,t*.9)}Z(o,`#ffb422`,0,32.39,0,2.45,.72,.94,24),Z(o,s,0,32.91,0,2.52,.52,.96,24),Z(o,c,0,33.28,0,2.58,.42,.97,24),Z(o,n,0,34.04,0,2.68,1.1,.92,28),Z(o,n,0,35.04,0,2.55,1.1,.01,28),Z(o,n,0,36.89,0,.32,2.6,.01,12);for(let e of[-1,1])for(let t of[-1,1])Q(o,ix,[1.72*e,34.42,1.72*t],[0,37.51,0],.048);let l=J(t,-13,0,31,-.4);Y(l,e4,0,2.6,0,9.2,5.2,6.2),Y(l,s,0,4.95,0,9.4,1.05,6.4),Y(l,ax,0,1.5,3.12,2.2,3,.35);let u=J(l,0,6.25,0);u.scale.set(1.15,.85,.78),Z(u,`#4e4746`,0,0,0,6.8,1.8,.01,4).rotation.y=K/4,Z(t,e4,0,1.38,0,39.44,2.76,1,147),Z(t,e4,0,2.84,0,39.79,.26,1,147);for(let e=0;e<147;e++){let n=J(t,0,0,0,e*2*K/147);Y(n,`#281915`,0,1.32,39.46,1.41,1.48,.14),Y(n,`#781f17`,0,2.12,39.55,1.55,.19,.52).rotation.x=.18;for(let e of[.81,1.79])Y(n,ix,0,e,39.62,1.41,.07,.24);e%3==0&&(Z(n,e4,0,3.19,39.44,.42,.49,.63,8),Z(n,e4,0,3.72,39.44,.24,.69,.06,8))}for(let e=0;e<24;e++){let n=(e+.5)*K/12,r=J(t,0,0,0,n);Z(r,ax,0,5.25,39.23,.059,5.25,1,6),Y(r,e%2?`#962417`:`#c98516`,0,6.75,39.25,.69,2.16,.058),h3(t,[Math.sin(n)*2.3,31.3,Math.cos(n)*2.3],[Math.sin(n)*39.23,7.82,Math.cos(n)*39.23],.68)}o2(t);let d=e2(128,128,e=>{let t=e.createLinearGradient(0,0,128,0);for(let[e,n]of[`#945319`,`#f2c65c`,`#b06226`,`#ebbb5b`,`#945319`].entries())t.addColorStop(e/4,n);e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle=`#613513`;for(let t of[9,17,42,86,112,119])e.fillRect(0,t,128,3);for(let t=0;t<6;t++)e.beginPath(),e.arc(11+t*21,65,8,0,2*K),e.strokeStyle=`#804620`,e.lineWidth=4,e.stroke()}),f=new dl(new au(.138,.138,.83,10),new ep({map:d,shininess:26}),588),p=new or,m=(e,t)=>{let n=e*K*2/147;for(let r=0;r<4;r++){let i=(r-1.5)*.336;p.makeRotationY(n+t),p.setPosition(Math.sin(n)*39.68+Math.cos(n)*i,1.3,Math.cos(n)*39.68-Math.sin(n)*i),f.setMatrixAt(4*e+r,p)}f.instanceMatrix.needsUpdate=!0};for(let e=0;e<147;e++)m(e,0);return f.onBeforeRender=()=>{if(sx<0)return;let e=Math.min(1,(performance.now()-cx)/2100);m(sx,K*6*(1-(1-e)**3)),e===1&&(sx=-1)},t.add(f),t}(e)),n&&(n.visible=tx(a.x,a.z)<355),T8(a.x,a.z)<420&&!r&&(r=function(e){let t=J(e,-2919.4,0,-1654.4),n=Ey(24);Z(t,fx,0,17.91,0,118,36,28/118,128),Z(t,dx,0,35.87,0,28,.29,1,80);for(let e=0;e<365;e++)Y(t,T2,118-(e+.5)*90/365,36*e/365-.045,0,.25,.27,6.4);for(let e of[-1,1])for(let n=0;n<114;n++){let r=ux(n/114,e),i=ux((n+1)/114,e);if(Math.abs(r.z+1654.4)<4.4)continue;let a=J(t,(r.x+i.x)/2+2919.4,(r.y+i.y)/2-.12,(r.z+i.z)/2+1654.4,Math.atan2(i.x-r.x,i.z-r.z));Y(a,`#af916d`,0,0,0,3.36,.61,r.distanceTo(i)+.24).rotation.x=-Math.asin((i.y-r.y)/r.distanceTo(i)),n%9==0&&(Z(a,ax,e*1.33,1,0,.097,2.26,1,6),Y(a,`#194841`,e*1.33,1.76,0,1.2,.53,.14),Y(a,`#ffd370`,e*1.33,1.76,.08,.71,.11,.02))}for(let e=0;e<7;e++){let n=112-12*e,r=(118-n)*.4;for(let e of[-1,1])Z(t,ax,n,r+2,4*e,.083,4.9),Y(t,T2,n,r+.54,e*4,1.26,1.34,1.24),Z(t,ix,n,r+1.67,4*e,.57,1,.25);h3(t,[n,r+4.4,-4],[n,r+4.4,4],.39)}for(let e=0;e<100;e++){let e=n()*(K*2-.34)+.17,r=35+n()*75;Math.abs(Math.min(e,2*K-e)-(r-28)/90*2.57)*r<3||f3(J(t,r*Math.cos(e),(118-r)*.4-.35,r*Math.sin(e)),0,0,n)}for(let e of[-1,1])for(let n=0;n<=15;n++){let r=118-n*6,i=n*2.4;Z(t,ax,r,i+.58,e*3.17,.112,1.5),n&&Q(t,ix,[r,i+1.25,3.17*e],[r+6,i-1.15,3.17*e],.086)}return o2(t),function(e){let t=J(e,0,1.5,0);t.scale.set(lb,.69,lb);let n=J(t),{G:r,gold:i,dark:a,maroon:o,brick:s,white:c,stone:l,gilded:u,add:d,box:f,ball:p,cyl:m,cone:h,frame:g,lathe:_,tube:v,hi:y,curl:b,flame:x}=gb(n),S=Ey(108),C=(e,t,n)=>e2(e,t,r=>n(r,e,t));function w(e,t,n,r,i,a,o=3){for(let s=0;s<r;s++)e.fillStyle=i[Math.floor(S()*i.length)],e.globalAlpha=S()*a,e.fillRect(S()*t,S()*n,1+S()*o,1+S()*o);e.globalAlpha=1}let T=C(1024,512,(e,t,n)=>{e.fillStyle=`#f4f0e6`,e.fillRect(0,0,t,n),w(e,t,n,16e3,[`#e2dac8`,`#fffdf4`,`#cfc2a8`],.2);for(let r=0;r<16;r++){let i=(r+.5)*t/16,a=e.createRadialGradient(i,n*.3,8,i,n*.3,t/16*.62);a.addColorStop(0,`rgba(216,158,80,.5)`),a.addColorStop(1,`rgba(216,158,80,0)`),e.fillStyle=a,e.beginPath(),e.ellipse(i,n*.3,t/16*.56,n*.36,0,0,7),e.fill(),e.strokeStyle=`rgba(190,124,46,.45)`,e.lineWidth=9,e.beginPath(),e.moveTo(r*t/16,10),e.quadraticCurveTo(i,n*.66,(r+1)*t/16,10),e.stroke()}for(let r=0;r<50;r++){let r=S()*t,i=S()*n*.5,a=40+S()*180,o=e.createLinearGradient(r,i,r,i+a);o.addColorStop(0,`rgba(160,140,110,.16)`),o.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=o,e.fillRect(r,i,2+S()*7,a)}}),E=C(512,384,(e,t,n)=>{e.fillStyle=`#c9962b`,e.fillRect(0,0,t,n),w(e,t,n,4e3,[`#e8bc58`,`#a87a20`],.3,4);for(let r of[t*.28,t*.72])e.fillStyle=`#fff`,e.beginPath(),e.ellipse(r,n*.44,86,52,0,0,7),e.fill(),e.strokeStyle=`#1a2a6e`,e.lineWidth=13,e.beginPath(),e.ellipse(r,n*.44,86,52,0,Math.PI*1.08,Math.PI*1.92),e.stroke(),e.fillStyle=`#1a2a6e`,e.beginPath(),e.arc(r,n*.46,27,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(r-8,n*.4,8,0,7),e.fill();e.strokeStyle=`#8a1c1c`,e.lineWidth=15,e.beginPath(),e.moveTo(t*.5-26,n*.62),e.quadraticCurveTo(t*.5,n*.86,t*.5+30,n*.6),e.quadraticCurveTo(t*.5+6,n*.72,t*.5-8,n*.66),e.stroke(),e.fillStyle=`#8a1c1c`,e.beginPath(),e.arc(t*.5,n*.16,17,0,7),e.fill()}),D=_([[0,0],[1.5,0],[1.7,.25],[1.3,.35],[1.35,.45],[1.65,.65],[0,.65]],32),ee=_([[0,0],[.62,.05],[.5,.5],[.52,.9],[.74,1.35],[.66,1.62],[.25,1.78],[.18,2],[0,2]]),O=_([[0,1],[.12,.98],[.3,.9],[.36,.65],[.4,.3],[.52,.08],[.6,0],[.5,0],[.42,.1]],12),k=new iu(4.4,28,0,sb),A=new pf(new id([[-4.5,0],[-4.3,1.6],[-2.8,1.5],[-2,3],[-.9,2.7],[0,4.6],[.9,2.7],[2,3],[2.8,1.5],[4.3,1.6],[4.5,0]].map(e=>new H(...e))));function te(e,t,n){let i=g(e,50,t,1,n),o=0xc8862c;i(r.box,l,0,.25,0,2.8,.5,2),i(r.box,l,0,.75,0,2.4,.5,1.6),i(y,c,-.5,1.65,0,.85,.7,.65),i(y,c,.25,2.15,0,.6,.95,.6);for(let e of[-.42,.42]){i(v([[.55,2.4,e],[.9,1.8,e],[.85,1.1,e]],.17),c,0,0,0),i(y,c,1,1.12,e,.3,.17,.22);for(let t=-1;t<2;t++)i(b,c,1.27,1.08,e+t*.11,.06);i(y,c,-.5,1.4,e*1.4,.6,.5,.25),i(y,c,1.22,3.42,e*.5,.13),i(y,a,1.33,3.43,e*.5,.055),i(x,o,.75,3.95,e,.18,.45,.18)}i(y,c,.85,3.25,0,.52,.52,.55),i(y,c,1.22,3.05,0,.3,.22,.38),i(b,a,1.52,3.15,0,.09),i(y,0xa82a22,1.25,2.82,0,.3,.13,.28),i(y,c,1.2,2.66,0,.28,.1,.28);for(let e=-2;e<3;e++)i(x,c,1.49,2.9,e*.09,.035,.13,.035,sb);for(let e=0;e<3;e++)for(let t=0;t<16;t++){let n=t/16*cb;i(b,o,.75-e*.25,3.2+Math.sin(n)*(.62+e*.08),Math.cos(n)*(.62+e*.08),.17)}i(v([[-1.25,1.5,0],[-1.7,2.4,0],[-1.2,3.2,0],[-.8,2.9,0]],.13),c,0,0,0),i(b,o,-.8,2.9,0,.28)}function ne(e,t,n,s,c=0,l=i,u=o){let d=g(e,t,n,s,c),f=(e,t,n)=>d(v(e,t),n,0,0,0),p=1843520,m=s>.7;d(D,0xc9546a,0,0,0);for(let e=0;e<28;e++){let t=e/28*cb;d(b,e%2?0xd98a96:i,Math.cos(t)*1.58,.32,Math.sin(t)*1.58,.15,.34,.15)}d(y,u,0,.95,.05,1.15,.3,.75);for(let e of[-1,1])d(y,u,e*1.1,.98,.25,.42,.3,.45),f([[e*1.35,.95,.25],[e*.65,1.08,.88],[-e*.45,.98,.98]],.23,u),d(y,l,-e*.45,1.03,1.05,.24,.11,.17);d(ee,u,0,.9,0,1,1,.7),d(y,l,-.24,2.25,.1,.43,.45,.34),d(y,l,-.62,2.38,0,.22),d(y,u,.62,2.38,0,.25),f([[-.65,2.4,0],[-.92,1.75,.15],[-.95,1.3,.65],[-.9,.8,1]],.14,l),f([[.65,2.4,0],[.86,1.7,.15],[.5,1.35,.62],[.05,1.3,.72]],.16,u),d(y,l,-.9,.76,1.02,.16,.14,.09),d(y,l,0,1.28,.76,.3,.08,.19),d(r.cyl,l,0,2.83,.02,.2,.3,.2),d(y,l,0,3.22,.05,.4,.48,.4),d(y,l,0,3.02,.14,.28,.22,.3),d(y,p,0,3.43,-.08,.43,.37,.43),d(y,p,0,3.8,-.06,.18),d(x,i,0,4.08,-.06,.08,.32,.08);for(let e of[-1,1])d(y,l,e*.41,3.12,0,.06,.25,.1),d(y,a,e*.15,3.21,.44,.08,.022,.025);if(d(y,0xa83a30,0,2.98,.43,.11,.035,.045),m){for(let e=0;e<4;e++)f([[-1+e*.07,.76,1.03],[-1.01+e*.075,.45,1.12]],.03,l);for(let e=0;e<4;e++)f([[.62,2.55-e*.2,.3],[.15,2.15-e*.25,.52],[-.5,1.6-e*.1,.4]],.022,i);f([[-1.3,1.12,.55],[0,1.28,.82],[1.3,1.12,.55]],.03,i),d(x,l,0,3.13,.47,.055,.22,.07),d(y,0xc62828,0,3.42,.42,.032);for(let e of[-1,1])f([[e*.04,3.29,.45],[e*.17,3.36,.44],[e*.3,3.29,.37]],.016,p),f([[e*.06,3.225,.455],[e*.15,3.25,.47],[e*.25,3.215,.42]],.014,p);for(let e=0;e<5;e++)for(let t=0;t<20;t++){let n=t/20*cb,r=.12+e*.29,i=3.43+Math.sin(r)*.37,a=-.08+Math.cos(n)*Math.cos(r)*.43;(a<.2||i>3.52)&&d(b,p,Math.sin(n)*Math.cos(r)*.43,i,a,.058)}}d(k,9315352,0,2,-.58,.38,.55,1),d(r.tor,i,0,3.25,-.4,.8),d(r.tor,i,0,2,-.52,1.65,2.2,1.2);for(let e=0;e<=22;e++){let t=e/22*sb;d(x,e%2?i:0xf0c040,Math.cos(t)*1.86,2+Math.sin(t)*2.45,-.52,.12,.42,.06,t-sb/2)}}function j(e,t){let n=g(Math.cos(e)*16,50,Math.sin(e)*16,t,sb/2-e);n(r.box,l,0,.4,.3,4,.8,3.4),n(r.box,i,0,3,-1,3.6,4.4,.5);for(let e of[-1.65,1.65])n(r.cyl,i,e,2.9,1.2,.18,4.2,.18),n(r.box,i,e,3,.1,.3,4.4,2.2);n(A,i,0,4.5,1.6,.45,.8,1),n(r.pyr,i,0,5.7,0,3.4,1.2,2.6),n(r.box,i,0,6.5,0,1.8,.6,1.4),n(r.pyr,i,0,7.2,0,1.8,.9,1.4),n(O,i,0,7.6,0,.5,.9,.5),ne(Math.cos(e)*(16+.2*t),50+.8*t,Math.sin(e)*(16+.2*t),.75*t,sb/2-e)}function re(e,t,n){let o=g(e,50,t,n,0);for(let e of[-1.6,1.6])o(r.box,l,e,1.8,0,.5,3.6,.5),o(r.box,l,e,.2,0,1,.4,1);o(r.box,a,0,3.7,0,4,.35,.5),o(r.pyr,8007712,0,4.35,0,3.6,1,2),o(r.cyl,a,0,3.35,0,.1,.5,.1),o(O,9071150,0,1.3,0,1.9);for(let e of[1.5,2.6])o(r.tor,i,0,e,0,e<2?1:.7,.1,1);o(r.sph,a,0,1.3,0,.2),db.push([e-2*n,e+2*n,t-.5,t+.5])}function ie(e,t,n,o){let s=new au(o*.6,o*1.414,2.2,4).rotateY(sb/4).toNonIndexed();s.computeVertexNormals(),d(s,9071150,e,t+1.1,n),f(e,t-.2,n,o*2,.25,o*2,a);for(let r of[-1,1])for(let a of[-1,1])d(v([[r*o*1.12,.55,a*o*1.12],[r*o*.95,.1,a*o*.95],[r*o*.7,1,a*o*.7],[r*o*.42,2.25,a*o*.42]],.14),i,e,t,n);for(let r of[-o,o])f(e,t-.55,n+r,o*2,.4,.08,i),f(e+r,t-.55,n,.08,.4,o*2,i);for(let r=-o;r<=o;r+=.8)for(let i of[-o,o])d(O,9071150,e+r,t-.6,n+i,.35,.4,.35),d(O,9071150,e+i,t-.6,n+r,.35,.4,.35);for(let i of[-.7,0,.7])for(let a of[-1,1])d(r.box,4860442,e+i*o,t-1,n+a*(o-.9),.25,2.2,.25,0,0,a*.7),d(r.box,4860442,e+a*(o-.9),t-1,n+i*o,.25,2.2,.25,0,-a*.7)}let M=_([[1.25,0],[1.3,.2],[1.05,.35],[1.15,.5],[1.2,1],[1,1.45],[.6,1.75],[0,1.8]],16),N=_([[.42,0],[.42,.3],[.3,.35],[.36,.45],[.26,.52],[.31,.62],[.22,.7],[.26,.8],[.17,.88],[.2,.98],[.1,1.05],[.18,1.2],[.05,1.5],[0,1.7]],10);function ae(e,t,n,i){i*=.75;let a=5591114;f(e,t-3,n,4*i,3+.4*i,4*i,a),f(e,t+.4*i,n,3.4*i,.4*i,3.4*i,a),f(e,t+.8*i,n,2.4*i,1.2*i,2.4*i,a),f(e,t+2*i,n,2.9*i,.25*i,2.9*i,a);for(let o=0;o<4;o++){let s=o*sb/2,c=g(e+Math.sin(s)*1.22*i,t+.8*i,n+Math.cos(s)*1.22*i,i,s);c(r.box,1907224,0,.6,0,.9,.9,.08),c(b,a,0,.45,.08,.3,.3,.12),c(b,a,0,.85,.08,.15),c(r.tor,a,0,1.02,.1,.6)}d(M,a,e,t+2.25*i,n,i,i,i),f(e,t+3.95*i,n,.9*i,.55*i,.9*i,a),d(N,a,e,t+4.5*i,n,1.6*i,1.5*i,1.6*i)}function P(e,t,n,i,a,o,s=9190186,c=50){let l=4860442;f(e,c-2,t,n,i+2,a,o);for(let r of[i*.48,i-.3])f(e,c+r,t,n+.5,.3,a+.5,l);let u=a/2+1.2,p=a*.28,m=Math.atan2(p,u);for(let a of[-1,1])d(r.box,s,e,c+i+p/2,t+a*u/2,n+1.8,.25,Math.hypot(p,u),0,0,a*m);f(e,c+i+p,t,n+1.8,.3,.4,s),f(e,c+i,t,n,p*.5,a*.6,o),f(e,c+i+p*.5,t,n,p*.35,a*.25,o);for(let o=-n/2+1.5;o<n/2-1;o+=2.5)for(let n of[-1,1]){let s=t+n*a/2,u=e+o,p=c+i*.55;d(r.box,l,u,c+i-.5,t+n*(a/2+.45),.18,1.3,.18,0,0,n*.7),f(u,p,s,1.7,1.7,.2,l),f(u,p+.25,s+n*.08,1.1,1.2,.1,1182730);for(let e of[-.25,.25])f(u+e,p+.25,s+n*.15,.07,1.2,.05,8014378);f(u,p+.82,s+n*.15,1.1,.07,.05,8014378),f(u,p+1.7,s+n*.1,2.1,.22,.3,l),f(u,c,s,1.6,2.5,.2,l),f(u,c,s+n*.08,1.1,2.1,.1,1182730)}db.push([e-n/2,e+n/2,t-a/2,t+a/2])}d(new au(17,17,2.5,56),c,0,50.25,0),n2(n,r.dome,new ep({map:T,bumpMap:T,bumpScale:.14,shininess:3}),0,51.5,0,15,11.5,15);let oe=new tp({map:E,emissive:2364672});for(let e=0;e<4;e++){let t=e*sb/2;r2(n,oe,Math.sin(t)*4.06,65.1,Math.cos(t)*4.06,8,4.9,t)}f(0,61.8,0,8,6.7,8,i),f(0,66.8,0,8.3,1.3,8.3,2062909),f(0,68.5,0,9.5,.7,9.5,i);{let e=[[0,0]];for(let t=0;t<13;t++){let n=3.9-t*.2,r=t*.95;e.push([n*.55,r],[n,r+.08],[n*1.03,r+.5],[n*.55,r+.62],[n*.55,r+.95])}e.push([0,12.4]),d(_(e,40),i,0,69.2,0)}m(0,69,0,.8,13,i),d(_([[.6,0],[2.3,0],[2.2,1.1],[1.9,1.9],[1.1,2.5],[.7,2.7],[1.3,3.1],[1.35,3.5],[.7,3.9],[.45,4.2],[.7,4.4],[.3,4.7],[0,5.8]],32),i,0,81.6,0);for(let e of[0,sb/2,sb,sb*1.5,.4])j(e,1);for(let e of[sb/4+.15,sb*.75,sb*1.25,sb*1.75])j(e,.75);for(let e=0;e<4;e++){let t=e*sb/2,n=g(Math.sin(t)*4.3,68.6,Math.cos(t)*4.3,1,t);n(A,i,0,0,0);for(let e=-2;e<3;e++){let t=1.9-e*e*.3;n(r.sph,0xf0c040,e*1.3,t*.55,.15,.38,.55,.15),n(r.sph,0xf0c040,e*1.3,t*.55+.75,.18,.22)}}for(let e=0;e<28;e++){let t=e/28*cb;d(O,i,Math.cos(t)*2.6,81,Math.sin(t)*2.6,.3,.8,.3)}re(-12,-24,1),re(20,-20,.9),re(20,20,.9);for(let e=0;e<14;e++){let t=(e+.5)*cb/14,r=Math.cos(t)*42,i=Math.sin(t)*42;m(r,50,i,.15,7,a),h3(n,[0,83,0],[r,57,i],1.14)}{d(_([[3.4,0],[3.4,.4],[2.7,.7],[2.5,1.7],[3,2],[3.1,2.4],[0,2.4]],32),l,29,50,0),m(29,52.4,0,3,.2,i);for(let e=0;e<12;e++){let t=e/12*cb;p(29+Math.cos(t)*2.65,51.2,Math.sin(t)*2.65,.25,.4,.25,9071150)}let e=g(29,53.9,0,1,0);e(r.sph,i,0,0,0,.8),e(v([[0,0,-4],[0,0,4]]),i,0,0,0);for(let t of[-1,1]){e(r.sph,i,0,0,t*1.1,.65,.65,.3),e(r.sph,i,0,0,t*4,.25);for(let n=0;n<4;n++){let r=n*sb/2+sb/4,a=Math.cos(r),o=Math.sin(r);e(v([[a*.3,o*.3,t*1.4],[a*1.2,o*1.2,t*2.3],[a*1.05,o*1.05,t*3.3],[0,0,t*3.95]],.17),i,0,0,0)}}}let F=_([[2.6,0],[2.65,1.5],[2.4,3.5],[1.9,5.5],[1.2,7],[.8,7.4],[1.3,7.8],[1.3,8.1],[.5,8.5],[0,8.5]],12);for(let e of[-14,14]){f(32,50,e,8,.7,8,l),f(32,50.7,e,6.8,.7,6.8,l),f(32,51.4,e,4.4,4,4.4,c);for(let t=0;t<4;t++){let n=t*sb/2,o=g(32+Math.sin(n)*2.5,51.4,e+Math.cos(n)*2.5,1,n);o(r.box,a,0,1.3,-.2,1.4,2.6,.2);for(let e of[-1,1])o(r.cyl,c,e,1.4,.4,.18,2.8,.18);o(r.box,c,0,2.9,.2,2.6,.3,1),o(k,i,0,3,.75,.28,.25,1),o(r.pyr,c,0,4.4,-.2,1.6,2.6,1)}d(F,c,32,55.4,e,.9,1.4,.9);for(let t=0;t<12;t++){let n=t/12*cb,r=Math.cos(n),i=Math.sin(n);d(v([[r*2.6,0,i*2.6],[r*2.65,1.5,i*2.65],[r*2.4,3.5,i*2.4],[r*1.9,5.5,i*1.9],[r*1.2,7,i*1.2]],.16),c,32,55.4,e,.9,1.4,.9)}d(O,i,32,67.2,e,1.8,1.6,1.8),h(32,68.6,e,.2,1.8,i),db.push([28,36,e-4,e+4])}{let e=50.02;f(-24,49.02,-28,12,1.01,12,7027242);for(let[t,n,r,i]of[[-5,0,.6,10],[5,0,.6,10],[0,-5,10.6,.6],[-3.5,5,3,.6],[3.5,5,3,.6]])f(-24+t,e,-28+n,r,6,i,s),db.push([-24+t-r/2,-24+t+r/2,-28+n-i/2,-28+n+i/2]);ie(-24,56.02,-28,7.2),f(-24,57.82,-28,5.4,2.6,5.4,s);for(let e of[-1.4,0,1.4])f(-24+e,58.32000000000001,-25.25,1,1.5,.15,4860442);ie(-24,60.42,-28,4.6),d(O,i,-24,62.620000000000005,-28,1.8,1.6,1.8),h(-24,64.22,-28,.25,1.8,i),f(-24,58.22,-23.25,.5,2.4,.06,i);for(let t of[-2.2,2.2])f(-24+t,e,-22.6,.5,4.6,.3,4860442);f(-24,54.42,-22.6,4.9,.4,.3,4860442),d(k,i,-24,54.82,-22.5,.5,.3,1),te(-27.6,-20.5,-sb/2),te(-20.4,-20.5,-sb/2),f(-24,e,-31.5,4,1.2,2,o),ne(-24,51.220000000000006,-31.5,.75,0,i,0xb0201c);for(let e=-2;e<3;e++)h(-24+e*.13,54.07-Math.abs(e)*.05,-31.5,.08,.45,i);for(let e of[-.65,.65])ne(-24+e,51.77,-30.9,.18,0,i,3042117);for(let t=0;t<9;t++)for(let a of[-1.8,-.9]){m(-26.4+t*.6,e,-28+a,.18,.8,i);let o=new pc(r.sph,new Ss({color:0xffb52e}));o.scale.set(.08,.18,.08),o.position.set(-26.4+t*.6,51.02,-28+a),n.add(o)}db.push([-26.7,-21.3,-33,-28.65])}P(-4,-40,16,8,9,0xa03a2c,i,50),P(2,37,18,7,9,c,9190186,50),P(-38,14,9,8,16,0xd9a441,i);for(let e of fb){let t=g(Math.cos(e)*20.9,50,Math.sin(e)*20.9,1,sb/2-e);t(r.box,c,0,.35,0,1.9,.7,.5),t(r.box,s,0,1.45,-.15,1.9,1.6,.2),t(r.box,a,.93,1.3,.6,.1,2.4,.1),t(r.box,o,0,2.55,.4,1.95,.25,1.5),t(r.box,i,0,2.4,1.15,1.95,.12,.06)}let I=_([[.35,0],[.28,4],[.5,4.3],[.65,4.5],[0,4.5]],10);for(let[e,t]of[[22,-8],[22,8],[-22,8],[-22,-8],[-8,22],[8,22]]){m(e,50,t,.8,.6,l),d(I,l,e,50.6,t);let n=g(e,55.1,t,1,Math.atan2(e,t));n(r.sph,i,0,.45,0,.3,.35,.5),n(r.sph,i,0,1,.35,.25),n(r.tor,i,0,.8,-.4,.6)}for(let[e,t,n]of[[-32,0,1.2],[-37,-6,1.15],[-32,-10,.85],[-11,-32,.94],[7,-36,1.1],[12,-30,.95],[17,-33,1.25],[22,28,1.05],[15,32,.78],[-17,33,1.1],[-22,26,.9],[-28,29,1.18],[-32,24,.7]])ae(e,50,t,n),db.push([e-1.5*n,e+1.5*n,t-1.5*n,t+1.5*n]);for(let e of[-1,1]){te(41,e*6,0),db.push([39,43,e*6-1.2,e*6+1.2]);for(let t=60;t<181;t+=16){let n=28+(t-48)*90/137;ae(n/lb,50-(n-28)*.4/.69,e*8,1.24)}}o2(n),function(e){let t=e2(512,192,e=>{e.fillStyle=`#56341b`,e.fillRect(0,0,512,192),e.fillStyle=`#ebbc62`;for(let t of[5,22,155,177])e.fillRect(0,t,512,9);e.fillStyle=`#b17a30`,e.fillRect(0,40,512,104),e.fillStyle=`#ffdf89`,e.font=`bold 55px sans-serif`,e.textAlign=`center`,e.fillText(`ॐ मणि पद्मे हूँ`,256,111,480)}),n=new dl(new au(.56,.56,1.38,16),new ep({map:t,shininess:28}),fb.length),r=new ci;function i(e,t=0){let i=fb[e];r.position.set(21.5*Math.cos(i),51.48,21.5*Math.sin(i)),r.rotation.y=sb/2-i+t,r.updateMatrix(),n.setMatrixAt(e,r.matrix)}fb.forEach((e,t)=>i(t)),n.onBeforeRender=()=>{if(pb<0)return;let e=Math.min(1,(performance.now()-mb)/1800);for(let t=0;t<fb.length;t++){let n=Math.abs(fb[t]-fb[pb]);Math.min(n,cb-n)<.19&&i(t,cb*3*(1-(1-e)**3))}n.instanceMatrix.needsUpdate=!0,e===1&&(pb=-1)},e.add(n)}(t),_b(e,ub,u),vb(e)}(t),t}(e)),r&&(r.visible=T8(a.x,a.z)<420);let s=0;for(let t of m8){if(T8(t.x,t.z)<28)continue;let n=Math.hypot(a.x-t.x,a.z-t.z),r=i.get(t);if(r){n>560&&(e.remove(r),r.traverse(e=>{e instanceof pc&&e.geometry.dispose()}),i.delete(t)),r.visible=n<330;continue}if(n>330||s>=1&&n>45)continue;s++;let o=J(e,t.x,E8(t.x,t.z),t.z,t.angle),c=12,l=1;if(t.name===`Pashupatinath`||t.name===`Hiranya Varna Mahavihar`||t.name===`Shechen Gompa`)n6(o,t.name!==`Pashupatinath`),c=16,l=t.name===`Pashupatinath`?1.32:.93;else if(t.name===`Narayanhiti Palace Museum`||t.name===`Durbar High School`){let e=t.name.startsWith(`Narayanhiti`);r6(o,e),o.scale.set(t.w/(e?54:90),1,t.d/17),i.set(t,o2(o));continue}else if(t.name===`Dharahara`)p8(o),c=13.2;else if(t.name===`Kasthamandap`)u8(o),c=21.6;else if(t.name===`Krishna Mandir`&&t.w>10)f8(o),c=14;else if(t.name===`Taleju Bell`){for(let e of[-1,1])Y(o,ax,e*3.2,3,0,.54,6,.55);Y(o,ax,0,6,0,8,.54,.54),Z(o,ix,0,3.29,0,1.85,3.5,.33,22),X(o,ix,0,1.41,0,.6,.7,.6)}else/Swayambhunath|Stupa|Chaitya/i.test(t.name)?(g3(o),c=18,l=t.w/18):/Shikhara|Krishna|Chyasim/.test(t.name)?(ox(o),c=14,l=Math.max(.65,t.w/14)):/Hariti|Taleju Temple|Narayan Mandir|Viswonath|Hari Shankar|Kageshwor|Jagan Nath|Jaisi|Shiva Parvati|Gopinath|Tridevi|Dhumbarai|Nawadurga|Devi|Bhairav|Goraknath/.test(t.name)?(E4(o),c=9.2,l=Math.min(1.54,Math.sqrt(t.w*t.d)/c)):(_3(o),l=Math.min(1.4,Math.sqrt(t.w*t.d)/12));o.scale.set(t.w/c,l,t.d/c),i.set(t,o2(o))}}}(e),g=function(e){let t=v8.map(([,t,n,r,i])=>{let a=J(e,t,ob(t,n),n);return[`terracotta`,`vihara`,`column`].includes(i)?function(e,t){if(t===`vihara`){let t=J(e,0,0,0,-K/2);t.scale.set(.78,.73,.78),n6(t,!0);for(let e of[-1,1])l6(J(t,e*7.2,0,5.1,-e*.22),`Praying guardian`,!1),h3(t,[e*7.2,4,5.1],[0,10,1.4],.26);return}if(t===`column`){for(let t=0;t<4;t++)Y(e,T2,0,.16+t*.32,0,3.28-.43*t,.34,3.28-.43*t);Z(e,T2,0,5.24,0,.49,8.04,.75,12);for(let t of[1.48,1.75,8.81,9.16])Z(e,T2,0,t,0,.69,.21,1,12);l6(J(e,0,9.12,0,1.28),`King Yog Narendra Malla`,!1),Q(e,h6,[-.39,10,0],[-.55,12.25,0],.085),X(e,t4,0,12.29,0,1.33,.24,1.39),X(e,h6,0,12.55,0,.28,.42,.51);return}let n=new tp({map:e2(512,512,e=>{e.fillStyle=`#78351e`,e.fillRect(0,0,512,512);for(let t=0;t<4;t++)for(let n=0;n<3;n++){e.save(),e.translate(t*128+64,n*171+101),e.fillStyle=`#bf7951`,e.fillRect(-62,-98,124,164),e.fillStyle=`#522818`,e.beginPath(),e.arc(0,-29,51,K,2*K),e.lineTo(51,52),e.lineTo(-51,52),e.fill(),e.fillStyle=`#db9a64`;for(let[t,n,r,i]of[[0,-51,12,16],[0,-7,25,29],[0,22,42,13],[0,39,45,4]])e.beginPath(),e.ellipse(t,n,r,i,0,0,2*K),e.fill();e.restore()}})});function r(e,t,r,i){for(let a=0;a<i;a++){let o=a/i,s=r/i,c=t*(1-.68*o*o);Z(e,n,0,(a+.5)*s,0,c,s,.95,8).rotation.y=K/8,Z(e,`#643828`,0,a*s,0,c*1.06,.12,1,8).rotation.y=K/8}Z(e,t4,0,r+.14*t,0,t*.44,.28*t,.74,12),X(e,t4,0,r+.36*t,0,.44*t,.22*t,.44*t),Z(e,t4,0,r+.62*t,0,.115*t,t*.48,.02)}for(let t=0;t<4;t++)Y(e,T2,0,.16+t*.32,0,9-t*.7,.34,9-t*.7);Y(e,n,0,3.64,0,5.64,4.89,5.64);for(let t=0;t<4;t++){let n=J(e,0,0,0,t*K/2);for(let e of[-1,1])Y(n,h6,1.04*e,2.87,2.95,.217,3.19,.33);Y(n,m6,0,2.72,2.85,1.92,3.09,.19);for(let e=0;e<3;e++)Y(n,h6,0,4.22+e*.21,3.02,2.86-.37*e,.16,.56);r(J(n,2.74,4.99,2.74),1.04,4.42,7)}r(J(e,0,5.85,0),3.21,13.62,16)}(a,i):i===`gate`?function(e){let t=new tp({map:T2.map,color:0xd9c3a1});for(let n=0;n<48;n++){let r=n*K/24;if(Math.abs(Math.sin(r))<.31)continue;let i=J(e,0,0,0,r);Y(i,t,0,.21,14.2,1.89,.43,.49),Y(i,t,0,.81,14.2,.29,1.34,.31),Y(i,`#453e34`,0,1.22,14.2,1.9,.064,.067);for(let e=-2;e<=2;e++)Y(i,`#413f37`,e*.36,.88,14.2,.039,.93,.039)}let n=(n,r)=>{let i=J(e,n,r,0),a=`#3e3025`;Y(i,t,0,.19,0,1.04,.39,1.13),Z(i,a,0,.58,0,.31,.43,.79,8),X(i,a,0,.86,0,1,.55,.52),X(i,a,0,1.34,0,.47,.63,.48),Z(i,a,0,1.61,0,.265,.26,.95,10);for(let e of[-1,1])Q(i,a,[0,1.38,e*.19],[0,1.3,e*.28],.052)},r=(n,r,i,a,o)=>{for(let s of[-1,1]){let c=J(e,n,r,0);c.scale.x=s;for(let e=0;e<16;e++){let n=e=>[i*(1-e**1.65),a*(1-(1-e)**1.43)],[r,s]=n(e/16),[l,u]=n((e+1)/16),d=Y(c,t,(r+l)/2,(s+u)/2,0,o,Math.hypot(u-s,l-r)+.16,1.46);d.rotation.z=Math.atan2(r-l,u-s)}}};for(let i of[-1,1]){Y(e,t,i*6,.61,0,1.64,1.22,2.12),Y(e,t,i*12.13,1.45,0,1.22,2.9,1.6),r(i*9.04,1.5,2.84,2.98,.81),Y(e,t,i*9.25,4.27,0,6.74,.47,1.67);for(let e=0;e<2;e++)n(i*(7.86+e*2.2),4.5);Y(e,t,i*1.85,9.43,0,.57,3.64,1.62)}r(0,.63,6.14,7.28,1.17),Y(e,t,0,8,0,4.03,.6,1.87),r(0,8.26,1.74,2.56,.47),n(0,8.3),Y(e,t,0,11.04,0,6.54,.48,1.72);for(let n of[-1,1])Q(e,t,[0,12.45,0],[n*3.21,11.14,0],.28,1,6);l8(e,12.31,1.13)}(a):(i===`five`?(a.rotation.y=-.3474,a.scale.set(21.7/27,1,26.7/27),Y(a,T2,0,-1.99,0,27.2,4,27.2)):(i===`double`&&(a.rotation.y=-.252),Z(a,T2,0,-1.95,0,r*1.25,4,1,48)),function(e,t,n){if(t===`stone`){for(let t=0;t<3;t++){let n=12-t*2.6,r=.8+t*3.6;Y(e,T2,0,r,0,n,1,n),Y(e,`#ab9380`,0,r+.56,0,n+.5,.2,n+.5),Y(e,T2,0,r+2,0,n*.53,3,n*.53);for(let i=0;i<4;i++){let a=J(e,0,r,0,i*K/2);for(let e=-2;e<=2;e++){let t=e*(n-1)/4;Z(a,T2,t,2,n/2-.42,.24,2.9,1,8);for(let e of[.84,3.15])Y(a,T2,t,e,n/2-.42,.78,.41,.76)}if(t>0)for(let e of[-1,0])x8(a,e*n*.41,0,n*.45,.55)}}x8(e,0,11.5,0,2.24)}else if(t===`boudha`){for(let t=0;t<3;t++){let n=56-7*t;for(let r=0;r<2;r++)Y(e,e4,0,1.15+t*2.3,0,r?n:n+11,2.32,r?n+11:n)}for(let t=0;t<4;t++){let n=J(e,0,0,0,t*K/2);for(let e=0;e<31;e++){Y(n,T2,0,.11+e*.22,35-e*.44,5,.24,.5);for(let t of[-1,1])Y(n,e4,t*2.8,.6+e*.22,35-e*.44,.65,1.25,.51)}}g3(J(e,0,6.84,0),8).scale.set(2.18,1.54,2.18)}else if(t===`stupa`)g3(e,8).scale.setScalar(n/9);else{if(t===`five`){{for(let t=0;t<5;t++){let n=t*2,r=13.5-t*1.55;Y(e,r8,0,n+1,0,2*r,2.02,2*r);for(let t of[.18,1.68,1.91])Y(e,t===1.91?T2:`#773f30`,0,n+t,0,2*r+.26,.17,2*r+.26);for(let i of[-1,1]){let a=J(e,i*3.54,n+2,r-.64);Y(a,T2,0,.28,0,1.6,.56,1.64),c6(a,t)}}for(let t=0;t<50;t++){let n=17.43-t*.255,r=(t+1)*.2;Y(e,T2,0,r/2,n,5,r,.267);for(let t of[-1,1])Y(e,a8,t*2.59,r/2+.17,n,.32,r+.33,.27)}let t=[10,16,20.5,24.3,27.9,31.55];for(let n=0;n<5;n++){let r=t[n],i=t[n+1]-r,a=i*.31;c8(e,r,i-a,4.87-.85*n,n===0?6:4,n===0),s8(e,r+i-a,[7.8,6.19,4.64,3.36,2.22][n],n===4?.15:4.08-.85*n,a)}l8(e,31.55,1.68)}return}let r=t===`hall`,i=J(e,0,0,0);i.scale.set(n/5.7,r?.89:t===`gold`?1.78:1.31,n/5.7),S3(i,[`gold`,`double`].includes(t)?2:3,t===`gold`)}}(a,i,r)),o2(a),a});return e=>{for(let n of t)n.visible=Math.hypot(e.x-n.position.x,e.z-n.position.z)<450}}(e);p.userData.lamps=[];for(let e=-1;e<8;e++)for(let t of[-1,1])p.userData.lamps.push(l3(t*6,-e*27-7));let _=Array.from({length:4},()=>{let t=new xm(`#ffb565`,0,22,1.7);return t.visible=!1,e.add(t),t});return(n,v,y,b)=>{if(u!==y){m.opacity=[.32,.03,1][y],v3.emissiveIntensity=y===2?3.3:1,u=y;let t=l[y];r.value.fromArray(t.dir),i.value=+(y===2),a.value=y===1?.1:1,o.intensity=t.power,o.color.set(t.sun),s.color.set(t.hemi),s.groundColor.set(t.bounce),s.intensity=t.fill,e.fog.color.set(t.fog),a4.specular.set(y===2?5784167:0xb79a7e)}c.position.set(n.x+Math.sin(v),E8(n.x,n.z)+1.22,n.z-Math.cos(v)),c.target.position.set(n.x+Math.sin(v)*10,E8(n.x,n.z)+.08,n.z-Math.cos(v)*10),c.intensity=b?y===2?132:12:0,t.position.set(n.x,E8(n.x,n.z),n.z);for(let e of _)e.visible=y===2;if(y===2){let t=[];for(let n of e.children)n.userData.lamps&&t.push(...n.userData.lamps);t.sort((e,t)=>e.distanceToSquared(n)-t.distanceToSquared(n)),_.forEach((e,r)=>{let i=t[r];e.intensity=i&&i.distanceTo(n)<72?95:0,i&&e.position.copy(i).setY(E8(i.x,i.z)+7)})}g(n);let x=Math.floor(n.x/60)*60,S=Math.floor(n.z/60)*60;if(d.position.x!==x||d.position.z!==S||!d.userData.ready){d.userData.ready=!0,d.position.set(x,-.17,S);let e=d.geometry.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,ob(x+e.getX(t),S-e.getY(t)));e.needsUpdate=!0,d.geometry.computeBoundingSphere()}o.target.position.copy(n),o.target.position.y=E8(n.x,n.z),o.position.copy(r.value).add(o.target.position),h(n),f.visible=f.position.distanceTo(n)<395,p.visible=p.position.distanceTo(n)<430}}var n5=class{scene;keys;loaded=new Map;pending=new Set;want=new Map;cache=new Map;constructor(e,t){this.scene=e,this.keys=t}update(e,t){let n=new Map,r=Math.floor(e.x/240),i=Math.floor(e.z/240);for(let a=0;a<=(t?1:2);a++)for(let t=-a;t<=a;t++)for(let o=-a;o<=a;o++){let s=r+t+`_`+(i+o);if(!this.keys.has(s)||n.has(s))continue;let c=a<=1;!c&&Math.hypot(Math.max(0,Math.abs((r+t+.5)*240-e.x)-120),Math.max(0,Math.abs((i+o+.5)*240-e.z)-120))>335||(n.set(s,c),this.loaded.get(s)?.full===c||this.pending.has(s)||(this.pending.add(s),(this.cache.has(s)?Promise.resolve(this.cache.get(s)):_x(s)).then(e=>{this.cache.set(s,e),this.cache.size>54&&this.cache.delete(this.cache.keys().next().value)}).catch(()=>{this.pending.delete(s)})))}this.want=n;for(let e of this.loaded.keys())n.has(e)||this.remove(e)}remove(e){let t=this.loaded.get(e);t&&(this.scene.remove(t.mesh),t.mesh.traverse(e=>{e instanceof pc&&(e.geometry.dispose(),e.material.userData.disposable&&(e.material.map?.dispose(),e.material.dispose()))}),this.loaded.delete(e))}tick(){for(let e of this.pending){let t=this.cache.get(e);if(!t||(this.pending.delete(e),!this.want.has(e)))continue;this.remove(e);let n=Ex(e,t,this.want.get(e));this.loaded.set(e,n),this.scene.add(n.mesh);break}}blocked(e,t,n=0){let r=u3(e,t),i=Math.abs(r.x);if(i>7&&i<12&&r.z>-199&&r.z<25){let e=Math.round((-r.z-7)/27),t=r.z+e*27+7;if(Math.hypot(i-8.65,t)<.14+n||!(r.x>0&&e===1)&&Math.hypot(i-9.9,t-2)<.26+n||Math.abs(r.x+9.57)<.49+n&&Math.min(Math.abs(r.z+33),Math.abs(r.z+86))<1.16+n)return!0}if(r.z<27&&r.z>-181&&Math.abs(r.x)>11.8&&Math.abs(r.x)<23.5)return r.x>0&&r.z<-8&&r.z>-54?Math.hypot(r.x-20,r.z+34)<7.5:r.x<0&&r.z<-43&&r.z>-76?Math.abs(r.x+16)<5&&Math.abs(r.z+59)<5:!0;if(nx(e,t,n)||v8.some(([,r,i,a,o])=>{let s=e-r,c=t-i;if(o===`gate`)return Math.abs(Math.hypot(s,c)-14.2)<.29+n&&Math.abs(s)>4.3||Math.abs(c)<1.05+n&&[6,12.13].some(e=>Math.abs(Math.abs(s)-e)<.84+n);if(o===`five`){let e=Math.abs(s*.94+c*.34),t=c*.94-s*.34;return e<10.87+n&&Math.abs(t)<13.39+n||e<2.3+n&&t>12&&t<17.4+n}return Math.hypot(s,c)<a+n})||Math.hypot(e-2551.44,t+1758.98)<8.1)return!0;for(let{blocks:n,full:r}of this.loaded.values())if(r){for(let r of n)if(e>=r.x&&e<=r.X&&t>=r.z&&t<=r.Z&&Tx(r.a,e,t))return!0}return!1}};function r5(e,t,n=0,r=.1,i=0){let{neck:a,mood:o,face:s}=e.userData;if(!a||!o)return;let c=(t+s*.73)%(3.1+s%4*.21),l=Math.max(0,1-Math.abs(c-.082)/.082);o.set(n,l,r),a.rotation.set(.025*Math.sin(t*2.4)+.064*n,un.clamp(i,-.54,.54)+.032*Math.sin(t*1.4+s),.037*Math.sin(t*1.87+s))}function i5(e,t,n,r,i=0,a=0){let{limbs:o,joints:s,ankles:c}=e,l=2*Math.PI/(3.43-1.66*r),u=.45-.196*r,d=n*(1-i),f=(t/Math.PI%1+1)%1,p=d*(-.095+(.078+.067*r)*Math.sin(f*Math.PI)**2)-.078*a;for(let e=0;e<2;e++){let n=e*2,f=((t/(2*Math.PI)+e*.5)%1+1)%1,m=(f-u)/(1-u),h=un.smootherstep(m,0,1),g=l*u*(f<u?.5-f/u:h-.5),_=Math.sin(Math.PI*Math.max(0,m)),v=.82+p-d*(.146+.25*r)*_*(1.2-.5*h),y=g*d,b=Math.acos(un.clamp((v*v+y*y-.392**2-.43**2)/(.784*.43),-1,1)),x=Math.atan2(y,v)+Math.atan2(.43*Math.sin(b),.392+.43*Math.cos(b))-.04;o[n+1].rotation.x=un.lerp(x,e===0?1.09:.19,i),s[n+1].rotation.x=un.lerp(.078-b,e===0?-.99:-1.22,i),c[e].rotation.x=-x+b-.078-_*(.37+.35*r)*d-.37*i;let S=e===0?-1:1;o[n+1].rotation.z=S*(.023+.027*d*Math.cos(t)),o[n].rotation.x=-g*d*(1.08+.54*r)-.11-.38*r+i*(e===0?-.48:1.06)+a*.38,o[n].rotation.z=S*(.07+.18*i+.08*a),s[n].rotation.x=.25+.98*r+.29*i+.19*_*d}return p}var a5=[{name:`Aarav`,role:`Trail guide`,x:-9.2,z:-10,color:`#aa4928`,size:.91,greeting:`नमस्ते दाइ! ऊ माथि जाने हो?`,line:`Heading uphill? I can show you the forest route to Swayambhu.`,again:`The trail starts this way, dai.`,action:`Hike with Aarav’s directions`},{name:`Maya`,role:`Momo cook`,x:-9.22,z:-81,color:`#317d76`,size:.87,greeting:`आउनुस्! तातो म:म खानुस्!`,line:`Hot momos straight from the steamer. I have an order to deliver.`,again:`Back for momos today?`,action:`Deliver Maya’s momos`,job:0},{name:`Dawa`,role:`Heritage storyteller`,x:9.18,z:-39,color:`#794632`,size:.86,greeting:`नमस्कार बाबु! कथा सुन्ने हो?`,line:`Would you like to hear the story of the hill and the lake?`,again:`Good to see you back. Shall I tell it again?`,action:`Hear the valley legend`},{name:`Sita`,role:`Tailor`,x:-9.4,z:-15.7,color:`#ae2959`,size:.85,greeting:`दाइ! नयाँ टोपी लगाउने हो?`,line:`Try a new topi. I can stitch one to match your jacket.`,again:`Which color would you like this time?`,action:`Choose a topi`,job:5},{name:`Kiran`,role:`Motorcycle courier`,x:9.36,z:-50,color:`#cb791d`,size:.97,greeting:`ए दाइ! बाइक बिग्रियो!`,line:`My bike broke down near the pagoda. Can you lend me a hand?`,again:`I could use some help over by the pagoda.`,action:`Help Kiran fix his bike`,job:6},{name:`Nima`,role:`Photographer`,x:9.27,z:-24,color:`#366799`,size:.87,greeting:`वाह! कस्तो राम्रो दृश्य!`,line:`What a view! Will you take two pictures at Boudha for my family?`,again:`Ready to take some more photos?`,action:`Make Boudha postcards`,job:7},{name:`Prakash`,role:`Mechanic`,x:-9.14,z:-71,color:`#364759`,size:.95,greeting:`आउनुस् दाइ। बाइक हेरौँ?`,line:`Let’s have a look at that bike. Help Kiran and the paint is on me.`,again:`What color shall we use?`,action:`Visit the garage`},{name:`Aama`,role:`Neighborhood elder`,x:9.26,z:-63,color:`#a13a3e`,size:.81,greeting:`आऊ बाबु! थाक्यौ कि क्या हो?`,line:`Have you been running all day? Sit a while and drink some water.`,again:`Sit down and have some water.`,action:`Rest and recover stamina`,job:2},{name:`Bibek`,role:`Commuter`,x:9.31,z:-6,color:`#375555`,size:.92,greeting:`दाइ! कता जाने हो?`,line:`Which way are you going? Can you give me a lift on your bike?`,again:`Let’s get moving!`,action:`Give Bibek a ride`,job:1},{name:`Laxmi`,role:`Tea seller`,x:-9.31,z:-29,color:`#954482`,size:.86,greeting:`नमस्ते! दूध चिया खानुहुन्छ?`,line:`Milk tea? The tailor and the bookseller are waiting for their flasks.`,again:`The tea is ready!`,action:`Start the tea round`,job:4},{name:`Pemba`,role:`Boxing coach`,x:-9.36,z:-43,color:`#94251f`,size:1,greeting:`ल दाइ! तयार हुनुहुन्छ?`,line:`Ready? Three clean hits. Step back when I raise my glove.`,again:`Let’s start training!`,action:`Spar with Pemba`,job:3}],o5=[[`How is the climb?`,`बिस्तारै हिँड्नुस् है!`,`Take it slowly. The view over Kathmandu is worth the climb.`],[`What’s in your filling?`,`मसला? यो त मेरो आमाको रेसिपी हो!`,`The spices? That’s my mother’s recipe!`],[`Hear the valley legend`,`पहिले यो उपत्यका एउटा ठूलो ताल थियो।`,`A lotus flowered on a great lake. In the legend, Manjushri cut through Chobhar and the water flowed out.`],[`Which topi suits me?`,`यो ढाकाको टोपी!`,`Try this Dhaka topi. It suits you!`],[`Rough day?`,`आज पनि चेन खुस्कियो!`,`The chain slipped again. What a day!`],[`When should we take photos?`,`आहा! घाम डुब्ने बेला!`,`Right at sunset. The pictures come out beautifully.`],[`How can I avoid a breakdown?`,`चेनमा तेल हाल्नुस् है!`,`Keep the chain oiled or it’ll break down again.`],[`You remind me of home`,`है बाबु, तिमी त मेरो छोराजस्तै छौ!`,`You’re just like my son, babu.`],[`Are you in a hurry?`,`आबुई! ढिला भयो!`,`I’m late! Can we go a little faster?`],[`What’s that smell?`,`अदुवा र सुकुमेल!`,`Ginger and cardamom. They make all the difference.`],[`Show me your rhythm`,`हात माथि! एक, दुई, तीन!`,`Hands up! One, two, three. Well done!`]],s5=`#a3a8a0`,c5=`#29252b`,l5=new Ss({map:e2(128,128,e=>{let t=e.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,`#110d10c9`),t.addColorStop(.48,`#1e16187e`),t.addColorStop(1,`#2a1c1800`),e.fillStyle=t,e.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1});function u5(e,t,n){let r=J(e);r.position.copy(l3(-9.57,n)),r.position.y=.145,r.rotation.y=K/2-c3;let i=J(r);for(let e of[-1,1]){let t=J(i,e*.78,.344,0);Z(t,c5,0,0,0,.343,.103,1,24).rotation.x=K/2,Z(t,s5,0,0,.068,.277,.04,1,24).rotation.x=K/2,Z(t,c5,0,0,.094,.229,.019,1,24).rotation.x=K/2;for(let e=0;e<6;e++)Y(t,s5,0,0,.12,.018,.485,.022).rotation.z=K*e/6;for(let t of[-1,1])Z(i,s5,e*1.11,1.39,t*.435,.031,2.225)}Y(i,t?`#155343`:`#95221a`,0,.747,0,2.33,.69,1),Y(i,s5,0,1.117,0,2.454,.076,1.104);for(let e=-6;e<=6;e++)Y(i,e%2?`#f3dec2`:t?`#156451`:`#ad2817`,e*.21,2.49,0,.211,.095,1.67).rotation.x=.154,Y(i,e%2?`#f3dec2`:t?`#156451`:`#ad2817`,e*.21,2.29,.808,.211,.144,.084);let a=new Ss({map:e2(512,128,e=>{e.fillStyle=t?`#124034`:`#8e1b11`,e.fillRect(0,0,512,128),e.strokeStyle=`#ffcc73`,e.lineWidth=5,e.strokeRect(5,5,502,118),e.textAlign=`center`,e.fillStyle=`#fff1ce`,e.font=`700 59px Noto Sans Devanagari`,e.fillText(t?`मसला चिया`:`तातो मःमः`,256,67),e.font=`800 36px Barlow`,e.fillText(t?`HILLTOP  CHIYA`:`DAI’S  MOMO`,256,107)})});r2(i,a,0,1.96,.467,2.23,.539),r2(i,a,0,.733,.505,2,.499);for(let e=0;e<4;e++)Z(i,s5,-.53,1.233+e*.138,.17,.297,.137),Z(i,`#505355`,-.53,1.3+e*.138,.17,.304,.024);Z(i,s5,-.53,1.707,.17,.315,.072,.37),Z(i,c5,-.53,1.78,.17,.07,.08);for(let e=0;e<6;e++)Z(i,t?`#be703f`:e%2?`#bf3722`:`#8f983b`,e*.142+.176,1.265,.307,.063,.214,1.16);for(let e=0;e<8;e++)X(i,`!#ffe2a4`,-1.035+e*.295,2.19,.69,.094,.119,.094);o2(i),r2(r,l5,0,.006,0,4.4,2.6).rotation.x=-K/2;let o=new Cy;r.add(o);let s=new ts({transparent:!0,depthWrite:!1,opacity:.18,map:e2(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,64,64)})});for(let e=0;e<6;e++)o.add(new hs(s));return(e,t)=>{r.visible=t.distanceTo(r.position)<105,r.visible&&o.children.forEach((t,n)=>{let r=(n/6+e*.54)%1;t.position.set(-.53+.08*Math.sin(3*e+n),1.74+r*.62,.17+.24*r),t.scale.setScalar(.095+Math.sin(K*r)*.36)})}}function d5(e){let t=J(e,0,1.11,.58);Y(t,`#9a1512`,0,0,0,.568,.488,.49,!0),Y(t,`#db3020`,0,.21,0,.608,.112,.542,!0);for(let e of[-1,1])Y(t,c5,e*.191,0,.247,.035,.43,.02);return Y(t,`#ffb62d`,0,-.138,.251,.513,.032,.01),r2(t,new Ss({map:e2(256,120,e=>{e.fillStyle=`#9a1512`,e.fillRect(0,0,256,120),e.fillStyle=`#ffe6ac`,e.textAlign=`center`,e.font=`800 68px Barlow`,e.fillText(`KHĀJA`,128,67),e.font=`800 33px Barlow`,e.fillText(`EXPRESS`,128,107)})}),0,.03,.26,.32,.159),o2(t),t}function f5(e){let t=J(e);Y(t,`#633522`,0,.194,0,.492,.372,.214,!0),Y(t,`#aa6234`,0,.258,.103,.503,.214,.052,!0);for(let e of[-1,1])Y(t,`#512617`,e*.144,.193,.14,.043,.336,.019),Y(t,`#dfad58`,e*.144,.167,.153,.069,.051,.026),Q(t,`#593621`,[e*.1,.37,0],[e*.1,.45,0],.016);return Q(t,`#593621`,[-.1,.45,0],[.1,.45,0],.016),o2(t),t}var p5,m5,h5,g5,_5,v5=[],y5=!1,b5=e=>{let t=p5.createGain();return t.gain.value=e,t},x5=!1;function S5(){x5=!0,p5||function(){p5=new AudioContext,(m5=b5(.8)).connect(p5.createDynamicsCompressor()).connect(p5.destination),C5=p5.createAnalyser(),C5.fftSize=1024,p5.createMediaElementSource(e7).connect(C5).connect(m5),(h5=b5(0)).connect(m5);for(let[e,t]of[`triangle`,`sawtooth`,`sine`].entries()){let n=p5.createOscillator(),r=p5.createBiquadFilter();r.frequency.value=e===1?275:460,n.type=t,n.connect(r).connect(b5([.73,.24,.23][e])).connect(h5),v5.push(n),n.start()}_5=p5.createBuffer(1,p5.sampleRate*2,p5.sampleRate);let e=_5.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;g5=b5(0);let t=p5.createBufferSource(),n=p5.createBiquadFilter();t.loop=!0,t.buffer=_5,n.frequency.value=640,t.connect(n).connect(g5).connect(m5),t.start()}(),y5=!y5,localStorage.setItem(`mute`,y5?`0`:`1`),y5?p5.resume():(e7.pause(),p5.suspend())}var C5,w5=new Float32Array(1024),T5=0;function E5(){if(!y5||e7.paused||e7.ended||!C5)return 0;C5.getFloatTimeDomainData(w5);let e=0;for(let t of w5)e+=t*t;let t=Math.min(1,Math.sqrt(e/w5.length)*10);return T5+=(t-T5)*(t>T5?.85:.57)}var e7=new Audio;e7.preload=`none`,e7.volume=.98;var t7=-6e3;function n7(e){let t=performance.now();!y5||!e7.paused||t-t7<4200||(t7=t,r7(e))}function r7(e){y5&&(T5=0,e7.src=`./voice/`+e+`.mp3`,e7.play().catch(()=>{}))}var i7=0;function a7(e,t,n=!1,r=!1){if(!y5)return;let i=p5.currentTime,a=(n?28:39)+e*1.34+e%9.2*(n?4:8);(Math.abs(a-i7)>.45||!i7)&&(v5.forEach((e,t)=>e.frequency.setTargetAtTime(a*[1,2.012,3.01][t],i,.071)),i7=a),h5.gain.setTargetAtTime(t?((n?.083:.116)+e*.002)*(e7.paused?1:.38):0,i,.058),g5.gain.setTargetAtTime(t?.009+e*.004+(r&&e>8?.17:0):.008,i,.13)}function o7(e=730,t=.18,n=`sine`,r=.105){if(!y5)return;let i=p5.createOscillator(),a=b5(r),o=p5.currentTime;i.type=n,i.frequency.value=e,a.gain.setValueAtTime(r,o),a.gain.exponentialRampToValueAtTime(1e-4,o+t),i.connect(a).connect(m5),i.start(),i.stop(o+t)}function s7(e,t,n){if(!y5)return;let r=p5.createBufferSource(),i=p5.createBiquadFilter(),a=b5(n),o=p5.currentTime;r.buffer=_5,i.type=`bandpass`,i.frequency.value=e,a.gain.setValueAtTime(n,o),a.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(i).connect(a).connect(m5),r.start(o,Math.random()),r.stop(o+t)}function c7(e=!1){s7(1100+Math.random()*410,.158,e?.33:.13),o7(94+Math.random()*19,.12,`triangle`,e?.26:.1)}function l7(){s7(410,.46,.76),o7(76,.25,`triangle`,.31)}function u7(){for(let e of[1,2.38,3.51,5.17])o7(409*e,3.6/e,`sine`,.17/e)}function d7(){s7(1550,.087,.31),setTimeout(()=>s7(620,.095,.27),85)}function f7(e){if(!y5||e>14)return;let t=p5.currentTime;for(let n=0;n<2;n++){let r=t+n*.24,i=p5.createOscillator(),a=p5.createBiquadFilter(),o=b5(0);i.type=`sawtooth`,i.frequency.setValueAtTime(146,r),i.frequency.exponentialRampToValueAtTime(310-n*36,r+.042),i.frequency.exponentialRampToValueAtTime(78,r+.18),a.type=`bandpass`,a.frequency.value=750,a.Q.value=.92,o.gain.linearRampToValueAtTime(0,r),o.gain.linearRampToValueAtTime(.19*(1-e/15),r+.02),o.gain.exponentialRampToValueAtTime(1e-4,r+.19),i.connect(a).connect(o).connect(m5),i.start(r),i.stop(r+.2)}s7(780,.16,.096)}var p7=new iu(1,16).rotateX(-K/2);function m7(e,t,n,r,i){let a=J(e),o=J(a,0,.48),s=`#30221d`;a.position.copy(n),function(e,t,n){let r=new pc(p7,l5);r.scale.set(t,1,n),r.position.y=.015,e.add(r)}(a,.53,.78),X(o,r,0,0,0,.349,.425,.842),X(o,i,0,-.027,-.246,.329,.413,.364),X(o,r,0,.095,-.08,.345,.273,.62),Q(o,r,[0,.029,-.22],[0,.28,-.401],.16,.75),Z(o,`#a52f2f`,0,.195,-.35,.164,.064).rotation.x=-.56,X(o,`#d4a04a`,0,.128,-.509,.073,.082,.028),o2(o);let c=J(a,0,.815,-.439);X(c,r,0,0,0,.345,.327,.36),X(c,i,0,-.059,-.148,.202,.141,.202),X(c,s,0,-.026,-.245,.109,.067,.056),X(c,`#271412`,0,-.104,-.152,.16,.04,.161),X(c,`#ca7265`,0,-.14,-.212,.068,.104,.051);for(let e of[-1,1]){let t=Z(c,r,e*.117,.139,.016,.092,.2,.025,5);t.rotation.z=-e*.3,Z(c,`#623d34`,e*.122,.14,-.015,.058,.16,.01,5).rotation.z=-e*.27,X(c,s,e*.077,.018,-.147,.048,.047,.05),X(c,`#fff9d9`,e*.076,.026,-.171,.014,.013,.013)}o2(c);let l=J(a,0,.55,.34);Q(l,r,[0,0,0],[0,.204,.201],.055,.82),Q(l,i,[0,.2,.2],[0,.37,.195],.049,.44),o2(l);let u=[];for(let e of[-1,1])for(let t of[-.237,.241]){let n=J(a,e*.114,.52,t),o=t>0?-.066:.027;X(n,r,0,-.104,0,.146,.309,t>0?.204:.137),Q(n,r,[0,-.14,0],[0,-.292,o],.068,.61),Q(n,i,[0,-.282,o],[0,-.476,0],.043,.73),X(n,i,0,-.474,-.031,.094,.09,.153),u.push(o2(n))}return{root:a,torso:o,head:c,legs:u,tail:l,name:t,home:n,happy:0,nextBark:0,phase:0,following:!1}}var h7=[{name:`Roadside Rescue`,icon:`bike`,reward:600,time:150,steps:[`Meet Kiran by the pagoda`,`Get a repair kit from the mechanic`,`Fix Kiran’s bike`],actions:[`Talk to Kiran`,`Choose a tool kit`,`Repair the bike`],points:[l3(-6.6,-52),l3(-6.6,-72),l3(-6.6,-52)]},{name:`Boudha Postcards`,icon:`camera`,reward:550,time:180,steps:[`Meet Nima at the south wall`,`Photograph the prayer wheels`,`Photograph the dome from the east`,`Bring both photos to Nima`],actions:[`Speak to Nima`,`Frame the wheels`,`Frame the dome`,`Give Nima the photos`],points:[new q(4141.6,0,-2330.1),new q(4133.6,0,-2331.1),new q(4153.6,0,-2331.1),new q(4141.6,0,-2330.1)]}],g7=()=>localStorage.getItem(`bikePaint`)||`Pomegranate`;function _7(e=g7()){let[t,n]=p2.find(([t])=>t===e)??p2[0];m2.color.set(n),localStorage.setItem(`bikePaint`,t)}var v7=[{question:`Which river passes Pashupatinath Temple?`,answers:[`Bagmati`,`Koshi`,`Karnali`],answer:0,detail:`The ghats and shrines at Pashupatinath line the Bagmati.`},{question:`What is Patan’s other name?`,answers:[`Bhaktapur`,`Kirtipur`,`Lalitpur`],answer:2,detail:`Patan is also known as Lalitpur, the city of fine arts.`},{question:`Which way do pilgrims usually walk around Boudha?`,answers:[`Counterclockwise`,`Clockwise`],answer:1,detail:`During kora, pilgrims keep the stupa on their right.`}],y7=class{velocity=new q;height=0;vertical=0;energy=100;facing=0;phase=0;stickX=0;stickZ=0;running=!1;gait=0;sprint=0;bank=0;land=0;buffered=0;winded=!1;reset(e){this.velocity.set(0,0,0),this.height=this.vertical=this.phase=this.stickX=this.stickZ=0,this.facing=e,this.gait=this.sprint=this.bank=this.land=this.buffered=0,this.running=!1}jump(){this.vertical<0&&this.height<.28?this.buffered=.12:this.height>0||this.vertical>0||this.energy<9||(this.land=this.buffered=0,this.vertical=4.85,this.energy-=9,c7())}move(e,t,n,r,i){let a=this.stickX+Number(n.has(`d`))-Number(n.has(`a`)),o=this.stickZ+Number(n.has(`w`))-Number(n.has(`s`)),s=Math.hypot(a,o);this.energy<=1&&!this.winded&&(this.winded=!0,n7(`tired`)),this.energy>=15&&(this.winded=!1),this.running=s>.55&&(n.has(`shift`)||Math.hypot(this.stickX,this.stickZ)>.86)&&!this.winded,this.energy=un.clamp(this.energy+e*(this.running?-4:s>.01?2:6),0,100);let c=(this.running?6.75:2.7)/Math.max(1,s),l=(a*Math.cos(t)+o*Math.sin(t))*c,u=(a*Math.sin(t)-o*Math.cos(t))*c,d=this.height>0?2.5:this.velocity.x*l+this.velocity.z*u<0?21:14;this.velocity.x=un.damp(this.velocity.x,l,d,e),this.velocity.z=un.damp(this.velocity.z,u,d,e);let f=0;if(s>.01){let t=Math.atan2(l,-u)-this.facing;f=-Math.sin(t)*(this.running?.19:.09),this.facing+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-15*e))}let p=r.x,m=r.z,h=this.velocity.x*e,g=this.velocity.z*e;h&&!i(r.x+h+Math.sign(h)*.215,r.z)?r.x+=h:this.velocity.x=0,g&&!i(r.x,r.z+g+Math.sign(g)*.215)?r.z+=g:this.velocity.z=0,this.land=Math.max(0,this.land-e*5.2),this.buffered=Math.max(0,this.buffered-e),this.vertical-=13*e,this.height+=this.vertical*e,this.height<=0&&(this.vertical<-2&&(c7(!0),this.land=1),this.vertical=this.height=0,this.buffered>0&&this.jump());let _=Math.hypot(r.x-p,r.z-m),v=this.phase,y=_/e;return this.gait=un.damp(this.gait,Math.min(1,y/2.4),16,e),this.sprint=un.damp(this.sprint,un.clamp((y-2.7)/4,0,1),11,e),this.bank=un.damp(this.bank,f,9,e),this.height||(this.phase+=_*(3.43-1.66*this.sprint)),!this.height&&Math.floor(this.phase/Math.PI)>Math.floor(v/Math.PI)&&c7(this.running),_/e}bind(e){let t=e.firstElementChild,n=n=>{let r=e.getBoundingClientRect(),i=(n.clientX-r.left-r.width/2)/(.37*r.width),a=(r.top+r.height/2-n.clientY)/(.37*r.height),o=Math.hypot(i,a),s=o<.12?1/0:Math.max(1,o);this.stickX=i/s,this.stickZ=a/s,t.style.transform=`translate(`+this.stickX*30+`px,`+-this.stickZ*30+`px)`};e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),n(t)},e.onpointermove=t=>{e.hasPointerCapture(t.pointerId)&&n(t)},e.onlostpointercapture=()=>{this.stickX=this.stickZ=0,t.style.transform=``}}},{damp:b7,clamp:x7}=un,S7=class{yaw=0;lean=0;pitch=0;travel=0;slip=0;reset(){this.yaw=this.pitch=this.lean=this.travel=this.slip=0}update(e,t,n,r,i,a){let o=Math.abs(t),s=(i?.57:.44)/(1+o*.024),c=t*Math.tan(s*r)/(i?2.62:1.63),l=Math.min(i?1.18:1.62,(i?9:10.5)/Math.max(1,o));this.yaw=b7(this.yaw,x7(c,-l,l),i?7:11,e);let u=a&&o>5;this.slip=b7(this.slip,u?r*(i?.44:.19):0,u?6:9,e);let d=this.yaw*t;return this.lean=b7(this.lean,i?d*.006:-x7(Math.atan2(d,9.81),-.58,.58),7,e),this.pitch=b7(this.pitch,x7((n-t)/e*.004,-.048,.087),9,e),this.travel+=t*e,e*(this.yaw+this.slip*1.37)}},C7={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},w7=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{t[e]!=null&&r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=w7(e);r.appendChild(t)}),r},T7=(e,t={})=>w7([`svg`,{...C7,...t},e]),E7=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},e9=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},t9=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},n9=e=>{let t=t9(e);return t.charAt(0).toUpperCase()+t.slice(1)},r9=e=>typeof e==`string`?e.split(` `).filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class==`string`?e.class.split(` `).filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],i9=(e,{nameAttr:t,icons:n,attrs:r})=>{let i=e.getAttribute(t);if(i==null)return;let a=n[n9(i)];if(!a)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let o=(e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}))(e),s=e9(o)||e9(r)?{}:{"aria-hidden":`true`},c={...C7,"data-lucide":i,...s,...r,...o},l=r9(o),u=r9(r),d=E7(`lucide`,`lucide-${i}`,...l,...u);d&&Object.assign(c,{class:d});let f=T7(a,c);return e.parentNode?.replaceChild(f,e)},a9=[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]],o9=[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`}],[`circle`,{cx:`12`,cy:`13`,r:`3`}]],s9=[[`path`,{d:`m15 18-6-6 6-6`}]],c9=[[`path`,{d:`m9 18 6-6-6-6`}]],l9=[[`path`,{d:`m7 6 5 5 5-5`}],[`path`,{d:`m7 13 5 5 5-5`}]],u9=[[`path`,{d:`m17 11-5-5-5 5`}],[`path`,{d:`m17 18-5-5-5 5`}]],d9=[[`path`,{d:`m15 15 6 6`}],[`path`,{d:`m15 9 6-6`}],[`path`,{d:`M21 16v5h-5`}],[`path`,{d:`M21 8V3h-5`}],[`path`,{d:`M3 16v5h5`}],[`path`,{d:`m3 21 6-6`}],[`path`,{d:`M3 8V3h5`}],[`path`,{d:`M9 9 3 3`}]],f9=[[`path`,{d:`M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`}]],p9=[[`path`,{d:`M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16`}],[`path`,{d:`m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95`}],[`path`,{d:`m2 15 6 6`}],[`path`,{d:`m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91`}]],m9=[[`path`,{d:`M10 18v-7`}],[`path`,{d:`M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`}],[`path`,{d:`M14 18v-7`}],[`path`,{d:`M18 18v-7`}],[`path`,{d:`M3 22h18`}],[`path`,{d:`M6 18v-7`}]],h9=[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],g9=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],_9=[[`path`,{d:`M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17`}],[`circle`,{cx:`16`,cy:`5`,r:`1`,fill:`currentColor`}],[`circle`,{cx:`18.5`,cy:`17.5`,r:`3.5`}],[`circle`,{cx:`5.5`,cy:`17.5`,r:`3.5`}]],v9=[[`path`,{d:`M11.248 3c.273.1.808.53.747 1.36-.05.83-.938 1.2-.989 2.02-.06.78.333 1.24.727 1.62`}],[`path`,{d:`M16.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.725 1.62`}],[`path`,{d:`M19.5 12 22 6`}],[`path`,{d:`M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z`}],[`path`,{d:`M6.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.735 1.62`}],[`path`,{d:`M7 21h10`}]],y9=[[`path`,{d:`m13 19 6-6`}],[`path`,{d:`M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5`}],[`path`,{d:`m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586`}],[`path`,{d:`m16 16 4 4`}],[`path`,{d:`m19 21 2-2`}],[`path`,{d:`m5 14 4 4`}],[`path`,{d:`m5 21-2-2`}],[`path`,{d:`M7.5 16.5 4 20`}]],b9=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],x9=[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],S9=[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`}]],C9=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>i9(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>C9({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>i9(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}},w9=class{nodes=new Map;goal;end;start;line=[];node(e,t){let n=e*65536+t;return this.nodes.has(n)||this.nodes.set(n,{x:e,z:t,edges:new Map,distance:1/0}),this.nodes.get(n)}constructor(e){for(let{x:t,z:n,X:r,Z:i,len:a}of e){let e=this.node(t,n),o=this.node(r,i);e.edges.set(o,a),o.edges.set(e,a)}}solve(e,t){this.goal=e,this.end=t.clone();let n=[],r=(e,t,r)=>{if(t>=e.distance)return;e.next=r,e.distance=t;let i=n.length;for(;i>0&&n[i-1>>1][0]>t;)n[i]=n[i-1>>1],i=i-1>>1;n[i]=[t,e]};for(let e of this.nodes.values())e.distance=1/0,e.next=void 0;for(r(this.node(e.x,e.z),Math.hypot(e.x-t.x,e.z-t.z)),r(this.node(e.X,e.Z),Math.hypot(e.X-t.x,e.Z-t.z));n.length;){let[e,t]=n[0],i=n.pop();if(n.length){let e=0;for(;2*e+1<n.length;){let t=2*e+1;if(t+1<n.length&&n[t+1][0]<n[t][0]&&t++,i[0]<=n[t][0])break;n[e]=n[t],e=t}n[e]=i}if(e===t.distance)for(let[n,i]of t.edges)r(n,e+i,t)}}route(e,t,n){if(this.end?.equals(t)&&this.start&&this.start.distanceTo(e)<6)return this.line;this.start=e.clone(),this.end?.equals(t)||this.solve(n(t).link,t);let{link:r}=n(e);if(this.line=[],r!==this.goal){let t=this.node(r.x,r.z),n=this.node(r.X,r.Z);if(t.distance+Math.hypot(t.x-e.x,t.z-e.z)>n.distance+Math.hypot(n.x-e.x,n.z-e.z)&&(t=n),!isFinite(t.distance))return this.line;for(;t;)this.line.push(new q(t.x,0,t.z)),t=t.next}return this.line.push(t.clone()),this.line}},T9=class{links=[];routes;ring=[];main=[];cells=new Map;center=new q(2500,0,1500);span=26e3;atlas=document.createElement(`canvas`);constructor(e,t){let n=this.atlas.getContext(`2d`),r=this.atlas.width=this.atlas.height=3072;n.fillStyle=`#101922`,n.fillRect(0,0,r,r),n.translate(r/2,r/2),n.scale(r/26e3,r/26e3),n.translate(-2500,-1500),n.beginPath();for(let e=0;e<t.length;e+=2)n.lineTo(t[e],t[e+1]);n.closePath(),n.fillStyle=`#252927`,n.fill(),n.strokeStyle=`#859992`,n.lineWidth=10,n.setLineDash([45,30]),n.stroke(),n.setLineDash([]),n.lineCap=`round`,n.lineJoin=`round`;for(let[t,...r]of e.sort((e,t)=>t[0]===22?1:e[0]===22?-1:e[0]-t[0])){n.strokeStyle=t===22?`#3d8ba9`:t==16?`#e4e6dc`:t>=7?`#a79d84`:`#655e56`,n.lineWidth=t===22?39:t===16?35:t>6?17:7,n.beginPath(),n.moveTo(r[0]/2,r[1]/2);for(let e=2;e<r.length;e+=2){let[i,a,o,s]=r.slice(e-2,e+2).map(e=>e/2);n.lineTo(o,s),t>=3&&t<22&&Math.hypot(o-i,s-a)>.4&&this.links.push({x:i,z:a,X:o,Z:s,w:t,len:Math.hypot(o-i,s-a),angle:Math.atan2(o-i,a-s)})}n.stroke()}this.routes=new w9(this.links);for(let e of this.links){e.w===16&&this.ring.push(e);for(let t=Math.floor(Math.min(e.x,e.X)/200);t<=Math.floor(Math.max(e.x,e.X)/200);t++)for(let n=Math.floor(Math.min(e.z,e.Z)/200);n<=Math.floor(Math.max(e.z,e.Z)/200);n++){let r=t*1024+n;this.cells.has(r)||this.cells.set(r,[]),this.cells.get(r).push(e)}}this.main=this.links.filter(e=>e.w>=7)}near(e,t=!1,n=!1){let r=1/0,i=0,a=this.links[0],o=[];if(!t)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=this.cells.get((Math.floor(e.x/200)+t)*1024+Math.floor(e.z/200)+n);r&&o.push(...r)}let s=n?o.filter(e=>e.w>=7):o;for(let o of t?this.ring:s.length?s:n?this.main:this.links){let t=o.X-o.x,n=o.Z-o.z,s=Math.max(0,Math.min(1,((e.x-o.x)*t+(e.z-o.z)*n)/o.len**2)),c=(e.x-o.x-s*t)**2+(e.z-o.z-s*n)**2;c<r&&(r=c,i=s,a=o)}return{p:new q(a.x+(a.X-a.x)*i,0,a.z+(a.Z-a.z)*i),link:a}}draw(e,t,n,r,i=!1,a,o=!0,s){let c=i?880:440;e.width!==c&&(e.width=e.height=c);let l=e.getContext(`2d`),u=i?c/this.span:.61,d=c/2;l.save(),l.translate(d,d),l.rotate(-n);let f=i?this.center:t;if(l.translate(-f.x*u,-f.z*u),l.fillStyle=`#262322`,l.fillRect(f.x*u-d,f.z*u-d,c,c),i&&this.span>2e3)l.drawImage(this.atlas,-10500*u,-11500*u,26e3*u,26e3*u);else{let e=i?960:530;for(let t=Math.floor((f.x-e)/200);t<=Math.floor((f.x+e)/200);t++)for(let n=Math.floor((f.z-e)/200);n<=Math.floor((f.z+e)/200);n++){let e=this.cells.get(t*1024+n);if(e)for(let t of e)l.strokeStyle=t.w===16?`#ece5d7`:t.w>=7?`#b5a58d`:`#786e65`,l.lineWidth=Math.max(2.2,t.w*u),l.beginPath(),l.moveTo(t.x*u,t.z*u),l.lineTo(t.X*u,t.Z*u),l.stroke()}}if(i&&this.span<7e3){for(let[e,,t,n,r]of w6)if(!(Math.abs(t-f.x)>this.span/2||Math.abs(n-f.z)>this.span/2)){if(l.fillStyle=nb(e)?`#62dfb3`:`#8ab9ed`,r.length){l.globalAlpha=.42,l.beginPath();for(let e=0;e<r.length;e+=2)l.lineTo(r[e]*u/2,r[e+1]*u/2);l.closePath(),l.fill(),l.globalAlpha=1}l.fillRect(t*u-3,n*u-3,6,6)}}let p=s??(o?this.routes.route(t,r,e=>this.near(e)):[]);l.beginPath(),l.moveTo(t.x*u,t.z*u);for(let e of p)l.lineTo(e.x*u,e.z*u);if(l.lineCap=`round`,l.lineJoin=`round`,l.lineWidth=i?14:18,l.strokeStyle=`#3a2a1c`,l.stroke(),l.lineWidth=i?8:11,l.strokeStyle=`#ffb739`,l.stroke(),i){l.font=`600 21px Barlow`,l.lineWidth=6,l.strokeStyle=`#202632`,l.fillStyle=`#fff`,l.textAlign=`center`;let e=[];for(let[t,n,r]of e5){let i=l.measureText(t).width/2+12;e.some(([e,t,a])=>Math.abs(e-n*u)<i+a&&Math.abs(t-r*u)<43)||(e.push([n*u,r*u,i]),l.beginPath(),l.arc(n*u,r*u,7,0,K*2),l.stroke(),l.fill(),l.strokeText(t,n*u,r*u-14),l.fillText(t,n*u,r*u-14))}}l.fillStyle=`#ffcb63`,l.strokeStyle=`#191514`,l.lineWidth=3;let m=i?7:13;for(let e of w8){let n=e.x*u,r=e.z*u;!i&&Math.hypot(n-t.x*u,r-t.z*u)>230||(l.beginPath(),l.moveTo(n,r-m),l.lineTo(n+m,r),l.lineTo(n,r+m),l.lineTo(n-m,r),l.closePath(),l.stroke(),l.fill())}l.translate(t.x*u,t.z*u);function h(e,t,n,r){l.fillStyle=r,l.beginPath(),l.arc(e,t,n,0,2*K),l.fill(),l.lineWidth=4,l.strokeStyle=`#141921`,l.stroke()}let g=(r.x-t.x)*u,_=(r.z-t.z)*u,v=i?1:Math.min(1,190/Math.hypot(g,_));i||(h(0,-176,25,`#17232e`),l.save(),l.translate(0,-176),l.rotate(n),l.fillStyle=`white`,l.font=`800 32px Barlow`,l.textAlign=`center`,l.fillText(`N`,0,11),l.restore()),a&&h((a.x-t.x)*u,(a.z-t.z)*u,13,`#ee4343`),o&&h(g*v,_*v,17,`#ffbf2c`),l.rotate(n),l.beginPath(),l.moveTo(0,-30),l.lineTo(23,24),l.lineTo(0,15),l.lineTo(-23,24),l.closePath(),l.fillStyle=`#33d7ff`,l.strokeStyle=`#112f41`,l.lineWidth=12,l.stroke(),l.fill(),l.lineWidth=4,l.strokeStyle=`white`,l.stroke(),l.restore()}},$=e=>document.getElementById(e),E9=e=>$(e),eS={park:{height:16,yaw:1.46,target:.59},stupa:{height:29,yaw:1.42,rise:.7,target:.3},column:{height:15,yaw:1.4},vihara:{height:19,yaw:-1.43},terracotta:{height:26,yaw:1.05},gate:{height:16,yaw:-.16},tower:{height:84},five:{height:33.23,yaw:-.24,rise:.69,target:.43},boudha:{height:39},stone:{height:23,target:.46}};(async function(){let[[e,t,n],r,i,a,o]=await Promise.all([hx(`index`),hx(`places`),hx(`campuses`),hx(`tags`),hx(`detail`),ab()]);S6(o),function(e){for(let t of e){let[e,n,r,i,a,o,s,c]=t;if(i&&_8.push(t),!t[12]&&!t[13]&&c!==`street_lamp`&&![`temple`,`stupa`,`shrine`,`pagoda`].includes(a)&&s!==`stupa`&&o!==`monument`||Math.hypot(e+495.6,n-45.9)<1||!t[12]&&h8.some(([,t,r,i])=>Math.hypot(t-e,r-n)<i+2)||Math.hypot(e-2551,n+1759)<10||!t[12]&&m8.some(t=>Math.hypot(e-t.x,n-t.z)<Math.min(12,Math.max(t.w,t.d)*.45))||r>50)continue;let l=Math.floor(e/240)+`_`+Math.floor(n/240);g8.has(l)||g8.set(l,[]),g8.get(l).push(t)}}(r),mx(a);let s=n.map(e=>e/2);await Promise.all([my(),document.fonts.load(`800 32px Barlow`),document.fonts.load(`700 32px "Noto Sans Devanagari"`,`नेपाल`)]);let c=matchMedia(`(pointer:coarse)`).matches||innerWidth<720,l=new yi,u=new _m(59,1,.08,980),d=new dy({canvas:E9(`game`),antialias:!c,powerPreference:`high-performance`}),f=c,p=f?`Eco`:`High`;d.shadowMap.type=1;let m=1;function h(){d.shadowMap.enabled=!f,d.setPixelRatio(Math.min(devicePixelRatio,f?m:1.5)),d.setSize(innerWidth,innerHeight),u.aspect=innerWidth/innerHeight,u.fov=u.aspect<1?72:59,u.updateProjectionMatrix()}h(),addEventListener(`resize`,h);let g=new T9(t,s),_=new n5(l,new Set(e)),v=t5(l);{let e=i;for(let t of e){let[,e,n,r,i]=t,a=[n],o=[r];for(let e=0;e<i.length;e+=2)a.push(i[e]/2),o.push(i[e+1]/2);for(let e=Math.floor(Math.min(...a)/240);e<=Math.floor(Math.max(...a)/240);e++)for(let n=Math.floor(Math.min(...o)/240);n<=Math.floor(Math.max(...o)/240);n++)eb(T6,e+`_`+n,t);if(!e)continue;w6.push(t);let{p:s,link:c}=g.near(new q(n,0,r)),l=c.angle,u=(n-s.x)*Math.cos(l)+(r-s.z)*Math.sin(l)<0?-1:1,d=u*(c.w/2+1.1),f=s.x+Math.cos(l)*d,p=s.z+Math.sin(l)*d;eb(E6,Math.floor(f/240)+`_`+Math.floor(p/240),{campus:t,x:f,z:p,yaw:-l-u*Math.PI/2})}}let y=[`Late afternoon`,`Midday`,`Twilight`],b=Number(localStorage.getItem(`lighting`))||0;y[b]||(b=0);function x(){b=(b+1)%y.length,localStorage.setItem(`lighting`,String(b)),fn(y[b])}let S=new S7,C=new y7;C.bind($(`stick`));let w=new q,T=new Set(JSON.parse(localStorage.getItem(`visited`)||`[]`)),E=0,D=!1,ee,O=f5(l),k=f5(l),A=function(e){let t=J(e),n=[m7(t,`Moti`,l3(8.95,-14).setY(.145),`#b57036`,`#f2dbb5`),m7(t,`Kali`,l3(-9.2,-60).setY(.145),`#362d2a`,`#cbad86`),m7(t,`Seti`,new q(4151,.05,-2330),`#dfc8a3`,`#fff2d6`)],r=[l3(10,-27).setY(.15),l3(-9,-93).setY(.15),new q(4138,.05,-2332),new q(-2801,0,-1656)],i=Array.from({length:8},(e,n)=>function(e,t){let n=J(e),r=[`#777782`,`#b1aea4`,`#535866`,`#9c9fab`][t%4];X(n,r,0,.135,0,.148,.172,.291),X(n,`#394b4a`,0,.218,-.08,.109,.155,.123),X(n,`#495364`,0,.277,-.104,.113,.108,.114),Z(n,`#ce8c5d`,0,.266,-.172,.026,.071,.086,6).rotation.x=-K/2,Y(n,`#454552`,0,.16,.178,.104,.027,.169).rotation.x=-.24;for(let e of[-1,1])X(n,`#221715`,e*.05,.287,-.126,.017,.017,.017),Q(n,`#b96b4d`,[e*.027,.11,0],[e*.027,0,-.018],.009);return o2(n),{body:n,wings:[-1,1].map(e=>{let t=J(n,e*.045,.172,0);X(t,r,e*.071,0,.027,.185,.041,.18);for(let n=0;n<4;n++)X(t,`#393b49`,e*(.142+.013*n),0,n*.029,.195,.023,.047).rotation.y=-e*n*.157;return o2(t)})}}(t,n)),a=0,o=-10,s=-1,c=0;return{dogs:n,nearby:function(e){return n.find(t=>t.root.visible&&t.root.position.distanceTo(e)<2.9)},update:function(e,t,l,u,d){let f=Math.min(.12,e-c);c=e;for(let[r,i]of n.entries()){let n=i.root.position,a=n.distanceTo(t);if((l||a>35)&&(i.following=!1),i.root.visible=a<65||i.home.distanceTo(t)<65,!i.root.visible){n.copy(i.home);continue}let o=a<3.3&&!l,s=i.happy>e+4.48&&o,c=i.following||s?t:i.home,p=n.distanceTo(c),m=0,h=s?1.53:i.following?1.62:.14;if((s||i.following||!o)&&p>h){let e=n.clone().lerp(c,Math.min(1-h/p,f*(i.following?5.4:2.78)/p));u(e.x,e.z)?i.following=!1:(m=e.distanceTo(n)/Math.max(f,.001),n.copy(e),n.y=d(n)+.03)}let g=o||i.following?t:i.home,_=(g.distanceTo(n)>.16?Math.atan2(n.x-g.x,n.z-g.z):c3+r%2*K)-i.root.rotation.y;i.root.rotation.y+=Math.atan2(Math.sin(_),Math.cos(_))*Math.min(1,f*7),a<4.7&&e>i.nextBark&&(f7(a),i.nextBark=e+19),i.phase+=f*m*3.6;let v=Math.min(1,m*.6);i.legs.forEach((e,t)=>e.rotation.x=(t===0||t===3?1:-1)*.6*v*Math.sin(i.phase)),i.torso.position.y=.48+Math.sin(e*3)*.007+Math.abs(Math.cos(i.phase))*.029*v,i.head.rotation.z=(o?.18:.041)*Math.sin(e*2.8),i.head.rotation.x=o?.29+.086*Math.sin(4*e):-.12,i.tail.rotation.y=Math.sin(e*(o?14:5))*(i.happy>e||o?1.2:.45)}let p=r.reduce((e,n,i)=>n.distanceToSquared(t)<(e===-1?2116:r[e].distanceToSquared(t))?i:e,-1);if(p!==s){s=p,o=-10;for(let e of i)e.body.visible=s>=0}if(s<0)return;let m=r[s],h=m.distanceTo(t);h<22&&e>a&&(a=e+7+Math.sin(e)*2,function(e,t){if(!y5||e>26)return;let n=p5.currentTime,r=p5.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,t)),r.connect(m5);let i=.027*(1-e/26);for(let e=0;e<3;e++){let t=p5.createOscillator(),a=b5(0),o=n+e*.147;t.frequency.setValueAtTime(2180+e*135,o),t.frequency.exponentialRampToValueAtTime(3850,o+.04),t.frequency.exponentialRampToValueAtTime(2370+e*108,o+.118),a.gain.linearRampToValueAtTime(0,o),a.gain.linearRampToValueAtTime(i,o+.018),a.gain.exponentialRampToValueAtTime(1e-5,o+.118),t.connect(a).connect(r),t.start(o),t.stop(o+.13)}}(h,(m.x-t.x)*.1)),h<(l?6:3.1)&&e-o>8&&(o=e,s7(440,.21,.13),setTimeout(()=>s7(730,.21,.085),135));let g=Math.min(1,(e-o)/7),_=Math.sin(g*K);i.forEach(({body:t,wings:n},r)=>{let i=r*2.4+e*.22;t.position.copy(m).add(new q(Math.sin(i)*.85,_*(4.5+r*.52),Math.cos(i)*1.45)),t.position.x+=_*Math.sin(2*K*g+r*.27)*3,t.position.z+=_*Math.cos(2*K*g+r*.27)*5,t.rotation.y=_>.1?K*2*g+r*.27-K/2:-i,t.rotation.x=_>.1?.15*Math.cos(K*g):-.29*Math.max(0,Math.sin(e*3+r)),n.forEach((t,n)=>t.rotation.z=(n?1:-1)*(_>.05?.87*Math.cos(e*19+r):-.97))})}}}(l),te=0,ne=0,j=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),re=e=>{let t=u3(e.x,e.z);return t.z>-199&&t.z<39&&Math.abs(t.x)>8&&Math.abs(t.x)<12?.14:E8(e.x,e.z)},ie=await hx(`streets`),M=l3(-2,-1),N=J(l),ae=x2(!0,!0).g,P=x2(!1,!0),oe=x2(!0,!1,a5[8].color,8,9).g,F=S2();l.add(F),F.position.copy(l3(-6,-18)),F.rotation.y=-c3;let I=N,se=()=>I===F;_7();let ce=v2(),{broken:le,tools:ue}=function(e){let t=m2.clone();t.onBeforeCompile=m2.onBeforeCompile,t.customProgramCacheKey=m2.customProgramCacheKey,t.color.set(`#1d7184`);let n=v2(t);n.position.copy(l3(-7.52,-51.5)),n.rotation.set(0,-c3+.24,.18,`YXZ`),e.add(n);let r=J(e);Y(r,`#933322`,0,.184,0,.65,.34,.285,!0),Y(r,`#3b3534`,0,.28,0,.65,.024,.295),Y(r,`#322e2c`,0,.389,0,.29,.042,.054);for(let e of[-1,1])Z(r,`#332725`,e*.124,.36,0,.022,.076),Y(r,`#a79473`,e*.204,.257,.154,.075,.086,.024);return o2(r),{broken:n,tools:r}}(l);I.add(ce,ae,oe),l.add(P.g);let de=d5(N),fe=[u5(l,!1,-86),u5(l,!0,-33)];oe.position.set(0,.02,.47),oe.scale.setScalar(.91);let pe=c3,me=0,he=0,L=!0,ge=0,_e=0,ve=!1,ye=0,be=0,xe=0,Se=0,Ce=1,we=0,Te,Ee=0,et=!1,tt=new q;function nt(){if(se()){we=.46,me*=-.27;return}Se=2.2,Ce=he>0?-1:1,or.clear(),tt.set(-Math.sin(pe),0,Math.cos(pe)).multiplyScalar(Math.min(5,Math.abs(me)*.32));let e=new q(Math.cos(pe),0,Math.sin(pe)),t=t=>{let n=M.clone().addScaledVector(e,t*1.5);return!_.blocked(n.x,n.z)&&j(n,F.position)>2.6&&!ot.some(e=>e.car.visible&&j(e.car.position,n)<2.4)};!t(Ce)&&t(-Ce)&&(Ce*=-1),tt.addScaledVector(e,Ce*1.8),ge===2&&(ge=0),me=0,S.reset(),r7(`hurt`),fn(`Bike down · Getting back up`)}I.position.copy(M),I.rotation.y=-pe;let rt=new pc(new iu(1,24),l5);rt.geometry.rotateX(-K/2),rt.scale.set(.88,1,1.73),rt.position.y=.043,I.add(rt);let it=rt.clone();it.scale.set(1.18,1,2.34),F.add(it);let at=Ey(77),ot=Array.from({length:10},(e,t)=>{let n=function(e,t){let n=new Cy,r=e?5.2:3.7,i=e?1.71:1.115;Y(n,t,0,.681,0,1.79,.87,r,!0),Y(n,`#24394b`,0,i,0,1.676,e?1.37:.77,e?r-.13:2.34,!0),Y(n,t,0,e?2.37:1.5,0,1.73,.14,e?r:2.25,!0),e?Y(n,`#1b85ae`,0,.721,0,1.81,.222,r+.03):Y(n,`#f8b337`,0,1.63,0,.491,.139,.237);for(let a of[-1,1]){for(let e of[-1,1])Z(n,s2,a*.813,.332,e*r*.323,.33,.251,1,12).rotation.z=K/2,Z(n,l2,a*.948,.332,e*r*.323,.17,.028).rotation.z=K/2,Y(n,e>0?`!#ff251b`:`!#fff9db`,a*.619,.733,e*r*.5,.342,.168,.04);for(let o=e?-2:-.9;o<r*.38;o+=1)Y(n,t,a*.832,i,o,.042,e?1.34:.691,.084)}return o2(n)}(t%4==0,[`#fceecf`,`#eeae31`,`#eb5441`,`#f5f5eb`,`#53ae9a`][t%5]);l.add(n);let r=rt.clone();return r.scale.set(1.25,1,t%4==0?3.2:2.37),n.add(r),{car:n,dir:t%2?1:-1,pace:6+at()*5,dist:t==0?-74:t==1?53:(t%2?-1:1)*(80+t*19)}}),R=new Map;for(let e of g.links)if(e.w>=7)for(let t of[e.x+`,`+e.z,e.X+`,`+e.Z])R.has(t)||R.set(t,[]),R.get(t).push(e);function st(e,t){let{car:n,dir:r}=e;if(ye<n.userData.retryAt)return;if(!n.userData.path||j(n.position,M)>265){let t=M.clone().add(new q(Math.sin(pe),0,-Math.cos(pe)).multiplyScalar(e.dist)),i=g.near(t,!0);if(i.p.distanceTo(t)>29&&(i=g.near(t,!1,!0)),i.p.distanceTo(M)>240||i.p.distanceTo(M)<14||T8(i.p.x,i.p.z)<118){n.userData.retryAt=ye+1.2,n.visible=!1;return}n.userData.path=i.link,n.userData.sign=(Math.cos(i.link.angle-pe)>0?1:-1)*r,n.userData.t=i.p.distanceTo(new q(i.link.x,0,i.link.z))}n.visible=!0;let i=n.userData,a=i.path,o=M.x-n.position.x,s=M.z-n.position.z,c=Math.sin(n.rotation.y),l=Math.cos(n.rotation.y),u=-o*c-s*l,d=Math.abs(o*l-s*c)<(se()?2.1:1.55)&&u>0?un.clamp((u-3.7)*1.3,0,e.pace):e.pace;if(i.pace=un.damp(i.pace??e.pace,d,d<e.pace?8:2,t),i.t+=i.sign*t*i.pace,i.t<0||i.t>a.len){let e=i.sign>0?a.X:a.x,t=i.sign>0?a.Z:a.z,n=R.get(e+`,`+t)?.find(e=>e!==a&&e.w===a.w)??R.get(e+`,`+t)?.find(e=>e!==a);n?(i.path=a=n,i.sign=a.x===e&&a.z===t?1:-1,i.t=i.sign>0?0:a.len):(i.sign*=-1,i.t=Math.max(0,Math.min(a.len,i.t)))}let f=a.angle+(i.sign<0?K:0);n.position.set(a.x+Math.sin(a.angle)*i.t-Math.min(5.65,a.w*.34)*Math.cos(f),0,a.z-Math.cos(a.angle)*i.t-Math.min(5.65,a.w*.34)*Math.sin(f)),n.rotation.y=-f}function ct(e){let t=a5[e],n=x2(!1,!1,t.color,e,e+1);return n.g.scale.multiplyScalar(t.size/.946),l.add(n.g),n.g.visible=!1,lt(n.g),n}function lt(e){let t=rt.clone();t.scale.set(.6,1,.48),e.add(t)}lt(P.g);let z=a5.map((e,t)=>{let n=ct(t),r=l3(e.x,e.z);return{...n,detail:function(e){let t=[];return e.traverse(e=>{if(!(e instanceof pc))return;let n=e.geometry,r=n.index?.array;if(!r||r.length<3e3)return;let i=n.attributes.position,a=new Map,o=new Uint16Array(i.count),s=e instanceof wc,c=s?54:64;for(let e=0;e<i.count;e++){if(s&&fy[0][e][13]!==3){o[e]=e;continue}let t=Math.round(i.getX(e)*c)+256*Math.round(i.getY(e)*c)+65536*Math.round(i.getZ(e)*c),n=a.get(t);n===void 0&&a.set(t,e),o[e]=n??e}let l=[];for(let e=0;e<r.length;e+=3){let t=o[r[e]],n=o[r[e+1]],i=o[r[e+2]];t!==n&&n!==i&&t!==i&&l.push(t,n,i)}if(l.length>r.length*.91)return;let u=new _o;for(let[e,t]of Object.entries(n.attributes))u.setAttribute(e,t);u.setIndex(l),t.push({mesh:e,near:n,far:u})}),e=>{for(let n of t)n.mesh.geometry=e?n.far:n.near}}(n.g),index:t,phase:t,profile:e,home:r,origin:r.clone(),angle:c3,placed:!0,dodge:0,down:0,greeted:0}}),ut=new Map;function dt(e){return ut.has(e)||ut.set(e,ct(e)),ut.get(e)}let ft=dt(3),B=dt(1);function pt(){switch(V){case 0:return _t?8:1;case 1:return 8;case 2:return _t?7:9;case 3:return 10;case 4:return[9,3,2][_t];case 5:return 3;case 6:return _t===1?6:4;default:return 5}}let mt=new pc(new ff(2.35,2.55,45),new Ss({color:`#ffcf30`,side:2}));mt.rotation.x=-K/2,l.add(mt);let ht=[{name:`Momo Delivery`,icon:`soup`,steps:[`Pick up the momos`,`Deliver to the customer`],actions:[`Pick up momos`,`Hand over momos`],points:[l3(-6.4,-86),l3(-6,-218)],reward:250,time:70},{name:`Pathao Ride`,icon:`bike`,steps:[`Meet your passenger`,`Drop off your passenger`],actions:[`Pick up passenger`,`Drop off`],points:[l3(-6,-319),new q(-3575,0,-1918)],reward:450,time:100},{name:`Lend a Hand`,icon:`hand-heart`,steps:[`Meet the shopkeeper`,`Take medicine to Aama`],actions:[`Take medicine`,`Give medicine`],points:[new q(-3553,0,-2004),new q(-3384,0,-2107)],reward:300,time:80},{name:`Street Sparring`,icon:`swords`,steps:[`Meet the local boxer`,`Land 3 hits • step back to dodge`],actions:[`Start sparring`,`Punch`],points:[l3(-6,-41),l3(-6,-41)],reward:500,time:35},{name:`Chiya Round`,icon:`soup`,steps:[`Collect two flasks`,`Serve the tailor · 1/2`,`Serve the bookseller · 2/2`],actions:[`Collect chiya`,`Pour first cup`,`Pour last cup`],points:[l3(-6,-33),l3(-6,-104),l3(-6,-170)],reward:420,time:65},{name:`Lost Satchel`,icon:`hand-heart`,steps:[`Talk to Sita on foot`,`Find the leather bag by the shrine`,`Return the bag to Sita`],actions:[`Speak to Sita`,`Pick up satchel`,`Return satchel`],points:[l3(-9,-15),l3(9.6,-38),l3(-9,-15)],reward:350,time:135},...h7],gt=Number(localStorage.getItem(`rs`)??500),V=0,_t=0,vt=0,yt=0,bt=3,xt=0,St=null,Ct=null;function wt(e){W(0);let t=[`365 steps`,`Forest ascent`,`Boudha kora`][e],n=Array.from({length:e===2?21:e===1?17:9},(t,n)=>{if(e===2){let e=n*K/10;return new q(4141.6-45*Math.sin(e),0,-2376.1+45*Math.cos(e))}return e===1?ux(n/16).setY(0):new q(-2801.4-n*11.25,0,-1654.4)}),[r,i]=n;Ct={name:t,points:n,index:1},St=i,fr(r,Math.atan2(i.x-r.x,r.z-i.z),!0),E=e===2?0:.065,fn(t+` · Follow the gold markers on foot`)}function Tt(){if(!(!Ct||L||ln()>(Ct.index===Ct.points.length-1?1.35:4.7))){if(Ct.index++,Ct.index<Ct.points.length)o7(730,.08),St=Ct.points[Ct.index],pn();else{let e=Ct.name;rn(),gt+=250,localStorage.setItem(`rs`,String(gt)),pn(),u7(),r7(`relief`),fn(e+` complete · + Rs. 250`)}}}let Et=()=>St===w?M:St??ht[V].points[_t],en=()=>V===3?3.7:V>=5?3:7,tn;function nn(){let e,t=1/0;for(let n of w8){let r=Math.hypot(n.x-M.x,n.z-M.z);if(!(r>=(n.name===`Boudha`?53:30))){if(n===tn)return n;r<t&&(e=n,t=r)}}return tn=void 0,e}function rn(){W(0),St=w,pn(),ur()}function an(e){W(0),St=w;let[t,n]=e.approach;if(_.blocked(t,n)){let e=g.near(new q(t,0,n)).p;t=e.x,n=e.z}fr(new q(t,0,n),Math.atan2(e.x-t,n-e.z),!0),tn=e,E=e.name===`Boudha`?.219:.146,fn(e.name+` · `+e.local)}function on(){dr(`Heritage walks`,`<p>Explore on foot. Visit a landmark and examine it to collect a stamp and earn Rs. 100. Travel ends the current job.</p><p>`+T.size+` of `+w8.length+` stamps</p>`,[[`Climb the 365 steps`,()=>wt(0)],[`Hike the forest trail`,()=>wt(1)],[`Walk the Boudha kora`,()=>wt(2)],...w8.map(e=>[(T.has(e.name)?`✓ `:``)+e.name+` · `+e.local,()=>an(e)]),[`Back`,ur]])}function sn(){if(!L)return[l3(-9.57,-33),l3(-9.57,-86)].findIndex(e=>e.distanceTo(M)<3.4)}function cn(e){let t=e===0,n=t?30:100;r7(`shop`),dr(t?`Hilltop Chiya`:`Dai’s Momo`,`<p>के खानुहुन्छ? · What would you like?</p><p>Stamina `+Math.round(C.energy)+`% · Rs. `+gt+`</p>`,[[(t?`Drink chiya`:`Eat momos`)+` · Rs. `+n,()=>{ur(),gt<n?fn(`Not enough cash`):(gt-=n,localStorage.setItem(`rs`,String(gt)),C.energy=100,pn(),r7(`thanks`),fn(`Stamina restored`))}],[`Ask for work`,mr],[`Leave`,ur]])}let ln=()=>M.distanceTo(Et()),H=$(`panel`),dn=0,U=-1;function fn(e){$(`toast`).textContent=e,dn=ye+3.2}function pn(){U=-1;let e=ht[V];$(`title`).textContent=St===w&&!L?`Free roam`:St?`Free Ride`:e.name,$(`symbol`).innerHTML=`<i data-lucide="`+(St?`flag`:e.icon)+`"></i>`,$(`audio`).innerHTML=`<i data-lucide="`+(y5?`volume-2`:`volume-x`)+`"></i>`,$(`money`).textContent=gt.toLocaleString(`en-US`),$(`ride`).textContent=L?`Get off`:`Ride`,$(`hud`).classList.toggle(`walking`,!L),$(`footKeys`).hidden=L,$(`roadKeys`).hidden=!L,$(`roadKeys`).querySelector(`span`).textContent=L?`Get off`:`Ride`,B.g.visible=ft.g.visible=!1,B=dt(V===5||V===7?1:pt()),ft=dt(V===5?3:5),B.g.visible=!St&&V!==5&&V!==7&&(V!==1||_t!==1),le.visible=!St&&V===6,ue.visible=le.visible,ft.g.visible=!St&&(V===5||V===7),ft.g.position.copy(l3(-9.6,-15)).setY(.145),V===7&&ft.g.position.set(4143.1,0,-2330.1),O.visible=V===5&&_t===1&&!St,O.position.copy(l3(9.6,-38)).setY(.143),oe.visible=V===1&&_t===1&&!St,B.g.position.copy(Et()),B.g.position.x-=.86,V===6&&(B.g.position.copy(l3(_t===1?-8.7:-8.24,_t===1?-72:-53.2)).setY(.14),ue.position.copy(l3(-7.58,-71.8)),ue.rotation.y=-c3),mt.position.copy(Et()),mt.position.y=re(Et())+(Ct?.3:.063),mt.visible=St!==w,C9({icons:{MapPin:h9,Camera:o9,Pause:g9,Volume2:b9,VolumeX:x9,Wallet:S9,ChevronRight:c9,ChevronLeft:s9,ChevronsDown:l9,ChevronsUp:u9,Bike:_9,Expand:d9,Soup:v9,ArrowUp:a9,Landmark:m9,HandHeart:p9,Swords:y9,Flag:f9}})}function W(e){D=!1,ee=void 0,Ct=null,V=e,St=null,_t=vt=yt=0,bt=3,pn()}function mn(){let e=V;if(W(e),e===6){fr(l3(-6.6,-47),c3,!0);return}if(e===7){Tn.length=0,fr(new q(4141.6,0,-2328.1),0,!0),E=.19;return}if(e===5){fr(l3(-9,-9),c3,!0);return}let t=ht[e].points[0],{link:n}=g.near(t,!0),r=e===4?c3:n.angle;Math.cos(r)<0&&(r+=K),fr(new q(t.x-Math.sin(r)*9,0,t.z+Math.cos(r)*9),r)}let hn=0,gn;function _n(e=4){let t;for(let n of z){if(!n.g.visible||n.down>ye)continue;let r=j(n.g.position,M);r<e&&(t=n,e=r)}return t}function vn(){let e=_n(16);e?(r7(`local`+e.index),gn=e,hn=ye+4,e.greeted=hn,$(`speech`).textContent=e.profile.name+` · `+e.profile.greeting):fn(`Move closer to a pedestrian`)}function yn(){let e=(e,t)=>{rn(),fr(l3(Math.sign(e)*6.94,t+.4),c3+Math.sign(e)*1.32,!0)};dr(`Meet locals`,`<p>Travel on foot to the market. Visiting ends your current job. Press E or tap the name to talk.</p>`,[...a5.map(({name:t,role:n,x:r,z:i})=>[t+` · `+n,()=>e(r,i)]),[`Moti · Street dog`,()=>{let t=A.dogs[0];t.root.position.copy(t.home),t.following=!1,e(8.95,-14)}],[`Back`,ur]])}function bn(){if(L)return;let e=A.nearby(M);if(!(e?.following&&(_n()||nn()||(sn()??-1)>=0)))return e}function xn(){dr(`Sita’s topis`,`<p>Pick a color to wear on foot.</p>`,[...[[`Madder red`,`#8b2536`],[`Indigo`,`#243e78`],[`Marigold`,`#db7824`],[`Forest green`,`#236645`]].map(([e,t])=>[e,()=>{b2.color.set(t),localStorage.setItem(`topi`,t),ur(),r7(`thanks`),fn(`New topi · `+e)}]),[`Back`,ur]])}function Sn(e){W(e),mn(),r7(`agree`)}function Cn(){if(localStorage.getItem(`rescueComplete`)!==`yes`){dr(`Kiran’s garage`,`<p>Help Kiran with the breakdown by the pagoda to unlock five free bike finishes. Starting this job ends the current one.</p>`,[[`Start Roadside Rescue`,()=>Sn(6)],[`Back`,ur]]);return}r7(`paint`),dr(`Kiran’s garage`,`<p>Pick a finish for your tank, rims and helmet. Kiran has covered the paint bill.</p>`,[...p2.map(([e])=>[e,()=>{_7(e),ur(),o7(),fn(e+` · Paint saved`)}]),[`Back`,ur]]);let e=$(`content`).querySelectorAll(`button`);p2.forEach(([t,n],r)=>{e[r].style.borderLeft=`1.4rem solid `+n,t===localStorage.getItem(`bikePaint`)&&(e[r].textContent+=`  ✓`)})}function wn(e){let t=e.index%v7.length,n=v7[t],r=`quiz-`+t,i=localStorage.getItem(r)===`yes`;r7(`question`),dr(`Street quiz`,`<p>`+n.question+`</p><p>`+(i?`Already solved · Practice round`:`First correct answer earns Rs. 75`)+`</p>`,[...n.answers.map((t,a)=>[t,()=>{let t=a===n.answer;t&&!i&&(gt+=75,localStorage.setItem(r,`yes`),localStorage.setItem(`rs`,String(gt)),pn()),t?r7(`correct`):o7(119),dr(t?i?`Correct`:`Correct · + Rs. 75`:`Try again`,`<p>`+(t?n.detail:`Think it over, dai. I’ll be here.`)+`</p>`,t?[[`Thanks`,ur]]:[[`Try again`,()=>wn(e)],[`Leave`,ur]])}]),[`Leave`,ur]]),lr(e.g)}let Tn=[];function En(e){_t++,pn(),ur(),o7(),fn(e)}function er(){let e=V===7,t=ht[V].reward;if(gt+=t,localStorage.setItem(`rs`,String(gt)),r7(e?`ramro`:`ready`),rn(),dr(`Job complete · Rs. `+t,e?`<p>Nima · राम्रो आयो! I’ll send these to my family. Tap either postcard to save a copy.</p>`:`<p>Kiran · धन्यवाद! We’re back on the road. I owe you a fresh paint job. Visit my garage any time from Pause.</p>`,[e?[`Choose job`,mr]:[`Choose bike paint`,Cn],[`Keep exploring`,ur]]),e){let e=document.createElement(`div`);e.className=`prints`;for(let[t,n]of Tn.entries()){let r=document.createElement(`a`);r.href=n,r.download=t?`Boudha-dome.jpg`:`Boudha-wheels.jpg`;let i=document.createElement(`img`);i.src=n,i.alt=t?`Save dome`:`Save wheels`,r.append(i),e.append(r)}$(`content`).querySelector(`p`).after(e)}}function tr(){return L?void 0:z.find(e=>e.down>ye&&e.g.visible&&j(e.g.position,M)<3.6)}function nr(){let e=tr();if(e)or.clear(),r7(`helpup`),dr(`Are you all right?`,`<p>ठीक छु दाइ। I’m okay, thanks for stopping. Take it slowly through the market.</p>`,[[`Help them up`,()=>{e.down=ye+.58,e.greeted=ye+4,e.dodge=0,ur(),r7(`thanks`)}]]);else if(!St&&V>=6&&ln()<en())L?ar():function(){if(_t===0){let e=V===7;r7(e?`camera`:`broken`),dr(e?`Nima · Boudha`:`Kiran · Swayambhu`,e?`<p>दुईटा फोटो खिचिदिनु न! My grandparents miss this place. Can you take a close-up of the wheels and a wide photo of the stupa? Follow the two gold markers on foot.</p>`:`<p>मेरो बाइक बिग्रियो! My chain slipped off the sprocket and the rear axle nut is loose. Please get a kit from the mechanic up the road.</p>`,[[e?`Take the assignment`:`I’ll get the tools`,()=>{vt=ht[V].time,En(ht[V].steps[1])}],[`Maybe later`,ur]]),lr(e?ft.g:B.g)}else V===7?_t<3?function(){let e=_t===1,t=function(e,t,n,r,i){let a=e.domElement,o=new _m(r?36:54,a.width/a.height,.06,980);o.position.copy(n).setY(r?1.31:2.35);let s=new q(4141.6,0,-2376.1).sub(n);o.lookAt(r?n.clone().addScaledVector(s.normalize(),6).setY(1.6):new q(4141.6,16.9,-2376.1));let c=i.map(e=>e.visible);try{return i.forEach(e=>e.visible=!1),e.render(t,o),d7(),a.toDataURL(`image/jpeg`,.91)}finally{i.forEach((e,t)=>e.visible=c[t])}}(d,l,M,e,[P.g,ft.g,mt,N,F]);dr(e?`Prayer wheels`:`The great stupa`,`<p>बौद्धनाथ · Kathmandu</p>`,[[`Keep photo`,()=>{Tn[_t-1]=t,En(e?`Walk east to photograph the dome`:`Take both photos back to Nima`)}],[`Retake`,ur]]);let n=document.createElement(`img`);n.alt=e?`Boudha prayer wheels`:`Boudhanath Stupa`,n.src=t,n.className=`postcard`,$(`content`).querySelector(`h2`).after(n)}():er():_t===1?(dr(`Prakash · Bike workshop`,`<p>What broke down, dai? Pick a kit for Kiran.</p>`,[[`Patch kit and tyre pump`,()=>{ur(),fn(`Both tyres are fine. Check the chain.`)}],[`Axle wrench and chain tools`,()=>{r7(`thanks`),En(`Return the tools to Kiran`)}],[`Battery and jumper leads`,()=>{ur(),fn(`The engine starts. Check the chain.`)}],[`Leave`,ur]]),lr(B.g)):(o7(380,.23,`triangle`),dr(`Kiran · Roadside Rescue`,`<p>The chain is back in place. What should we check before the test ride?</p>`,[[`Check chain slack and wheel alignment`,()=>{localStorage.setItem(`rescueComplete`,`yes`),er()}],[`Tighten the chain until it cannot move`,()=>{ur(),fn(`Too tight! The chain needs a little slack.`)}],[`Take another look`,ur]]))}();else if(!L&&lx(M))(function(e){hb(e.x+2919.4,e.z+1654.4,!0)||(sx=(Math.round(Math.atan2(e.x-4141.6,e.z+2376.1)*147/(2*K))+147)%147,cx=performance.now())})(M),u7(),fn(`Prayer wheels · माने`);else if(Ct&&ln()<9)Tt();else if(St&&St!==w&&ln()<9)rn(),fn(`Destination reached`);else if(St||ln()>en()){let e=bn();if(e){{let t=e;dr(t.name,`<p>Scratch behind the ears or take a walk. `+t.name+` heads home when you ride away.</p>`,[[`Pet `+t.name,()=>{ur(),t.happy=ye+6,te=ye+1.5,C.facing=Math.atan2(t.root.position.x-M.x,M.z-t.root.position.z),ne=C.facing-pe-_e+1.22,ne=Math.atan2(Math.sin(ne),Math.cos(ne)),r7(`pet`)}],[t.following?`Stay here`:`Walk together`,()=>{t.following=!t.following,t.happy=ye+4,f7(1),ur(),fn(t.name+(t.following?` is following you`:` is staying behind`))}],[`Leave`,ur]])}return}let t=nn();if(t&&!L){{let e=!T.has(t.name);e&&(T.add(t.name),localStorage.setItem(`visited`,JSON.stringify([...T])),gt+=100,localStorage.setItem(`rs`,String(gt)),pn()),u7(),r7(`delight`),dr(t.name,`<p>`+t.local+`</p><p>`+t.note+`</p><p>`+(e?`New stamp · + Rs. 100`:`Stamp collected`)+` · `+T.size+` / `+w8.length+`</p>`,[[`Keep walking`,ur],[`Heritage walks`,on]])}return}let n=sn();if(n!==void 0&&n>=0){cn(n);return}let r=_n();r&&function(e){let{name:t,role:n,line:r,again:i,greeting:a,job:o,action:s}=e.profile,c=`met-`+e.index,l=localStorage.getItem(c)===`yes`;localStorage.setItem(c,`yes`),e.greeted=ye+2,r7((l?`again`:`local`)+e.index);let u=()=>{o!==void 0&&Sn(o)},[d,f,p]=o5[e.index],m=()=>{r7(`story`+e.index),dr(e.index===2?`Dawa’s valley legend`:t,`<p class='subtitle'>`+f+`</p><p>`+p+`</p>`,[[e.index===2?`Visit the 365 steps`:s,e.index===2?()=>wt(0):h[e.index]??u],[`Thanks`,ur]]),lr(e.g)},h={0:()=>wt(1),2:m,3:xn,6:Cn,7:()=>{C.energy=100,ur(),r7(`relief`),fn(`Stamina restored`)}},g=[[s,h[e.index]??u]];e.index!==2&&g.push([d,m]),(e.index===1||e.index===9)&&g.push([e.index===1?`Order momos`:`Order tea`,()=>cn(+(e.index===1))]),o!==void 0&&h[e.index]&&g.push([ht[o].name,u]),g.push([`Street quiz · `+[`Rivers`,`Patan`,`Boudha`][e.index%v7.length],()=>wn(e)],[`Ask for directions`,gr],[`Leave`,ur]),dr(t+` · `+n,(l?``:`<p class='subtitle'>`+a+`</p>`)+`<p>`+(l?i:r)+`</p>`,g),lr(e.g)}(r)}else L&&Math.abs(me)>5?fn(`Slow down to stop`):(L&&(me=0,Ee=0,Te=void 0),V===1&&(!L||se())?fn(`Bring your bike to the passenger`):(V===3||V>=5)&&L?ar():_t===0?(_t=1,vt=ht[V].time,xt=ye+3,r7([`order`,`ride`,`help`,`spar`,`flasks`,`lost`][V]),pn(),o7(),fn([`Hot momos! Deliver before time runs out.`,`Passenger aboard. Ride safely!`,`Aama is waiting for her medicine.`,`Punch, then move away before the counter!`,`Laxmi · दुई कप चिया! Two stops. Take it easy on the turns.`,`Sita · मेरो झोला हरायो! I left my bag by the shrine.`][V])):V===5&&_t===1?(_t=2,pn(),r7(`found`),fn(`भेटियो! Take it back to Sita.`)):V===4&&_t===1?(_t=2,pn(),o7(),fn(`धन्यवाद! The bookseller is further up the street.`)):V===3&&(ye<be||(be=ye+.53,yt++,o7(85,.15,`triangle`),yt<3))||function(){let e=ht[V];gt+=e.reward,localStorage.setItem(`rs`,String(gt)),o7(890,.42),r7(`relief`),W((V+1)%ht.length),V>=3||V===0?(St=w,pn(),dr(`Job complete`,`<p>Earned Rs. `+e.reward+`. Choose another job or explore the city.</p>`,[[`Choose job`,mr],[`Free ride`,()=>{St=w,pn(),ur()}]])):fn(`Job complete  •  + Rs. `+e.reward)}())}function rr(){if(Se>0||Math.abs(me)>2||V===1&&_t&&!St){fn(`Stop without a passenger to change vehicles`);return}let e=se()?N:F;if(!L){I=j(M,e.position)<j(M,I.position)?e:I,ar();return}let t=e.position.clone(),n=e.rotation.y;e.position.copy(M),e.rotation.y=-pe,I.position.copy(t),I.rotation.y=n,I.rotation.z=0,S.reset(),I.rotation.x=0,I=e,ge=0,pn(),fn(se()?`Hatchback · Drive with WASD`:`Bhattay Dai’s bike`)}function ir(e,t,n){for(let r of[0,K,K/3,-K/3,2*K/3,-2*K/3,K/2,-K/2]){let i=e.clone().addScaledVector(new q(Math.cos(t+r),0,Math.sin(t+r)),n);if(Tx(s,i.x,i.z)&&!_.blocked(i.x,i.z,.28)&&!ot.some(e=>e.car.visible&&j(e.car.position,i)<1.7))return i}}function ar(){if(!(Se>0)){if(Ct)fn(`Finish on foot or choose another job`);else{if(L){if(Math.abs(me)>2){et=!et,fn(et?`Braking to get off · F to cancel`:`Staying aboard`);return}if(et=!1,V===1&&_t&&!St){fn(`Drop off your passenger first`);return}let e=ir(M,pe+K,se()?1.82:1.22);if(!e){fn(`Move to a clear spot to get off`);return}me=0,L=!1,C.reset(pe),E=0,_e=0,c7(),S.reset(),I.rotation.x=I.rotation.z=0,M.copy(e)}else if(Math.min(j(M,N.position),j(M,F.position))<3.6)I=j(M,N.position)<j(M,F.position)?N:F,L=!0,me=0,_e=E=0,C.reset(pe),r7(`rush`),M.copy(I.position).setY(0),pe=-I.rotation.y;else{let e=ir(M,pe,2.2);if(!e){fn(`Move to an open space for your bike`);return}N.position.copy(e),N.rotation.set(0,-pe,0),I=N,S.reset(),ar(),fn(`Bike called · F to walk`);return}pn()}}}let or=new Set,sr=null,cr=0;function lr(e){let t=Math.atan2(e.position.x-M.x,e.position.z-M.z);e.rotation.y=t;let n=e.userData.face,r=[1,2,4,6,8,10].includes(n),i=performance.now()/1e3,a=e.position.clone().add(new q(0,e.scale.y*1.76,0)),o=innerWidth<680,s=new _m(o?48:39,innerWidth/innerHeight,.035,230);s.position.copy(a).addScaledVector(new q(Math.sin(t),0,Math.cos(t)),-1.18),s.lookAt(a.add(new q(0,-.1,0))),s.setViewOffset(innerWidth,innerHeight,o?0:innerWidth*.21,o?innerHeight*.148:-innerHeight*.026,innerWidth,innerHeight),H.classList.add(`portrait`),sr=a=>{let o=E5(),c=a-i,u=Math.sin(5*c)*Math.exp(-c*.47);r5(e,a,o,r?.58+.26*o:n===5?-.44:.13,u*.12),e.userData.neck&&(e.userData.neck.rotation.x+=u*(r?.086:-.094),e.userData.neck.rotation.z+=(r?1:-1)*(.054+.036*o)),e.rotation.y=t+.047*Math.sin(a*1.13);let f=[P.g,mt,N,F].map(e=>e.visible);[P.g,mt,N,F].forEach(e=>e.visible=!1),d.render(l,s),[P.g,mt,N,F].forEach((e,t)=>e.visible=f[t])},sr(performance.now()/1e3)}function ur(){sr=null,H.classList.remove(`portrait`),H.open&&H.close(),ve=!1,or.clear()}function dr(e,t,n){sr=null,H.classList.remove(`portrait`),ve=!0,or.clear(),a7(0,!1),$(`content`).innerHTML=`<h2></h2>`+t,$(`content`).querySelector(`h2`).textContent=e;for(let[e,t]of n){let n=document.createElement(`button`);n.textContent=e,n.onclick=t,$(`content`).append(n)}H.open||H.showModal(),H.scrollTop=0}function fr(e,t,n=!1){D=!1,ee=void 0,$(`toast`).textContent=``,gn=void 0,te=0,hn=0,tn=void 0,ti=!0,ni=performance.now(),U=-1,S.reset(),Se=we=0,M.copy(e),me=0,et=!1,Te=void 0,Ee=0,pe=t,L=!n,C.reset(t),_e=E=he=0,I.position.copy(e),n&&I.position.addScaledVector(new q(Math.cos(t),0,Math.sin(t)),3.05),I.position.y=E8(I.position.x,I.position.z),I.rotation.y=-t,ot.forEach(e=>e.car.userData={}),ur(),pn(),_.update(M,f)}function pr(){let{p:e,link:t}=g.near(M);fr(e,t.angle+(Math.cos(t.angle-pe)>0?0:K),!L)}function mr(){dr(`Choose a job`,`<p>Bhattay Dai • Choosing a job restarts it near the pickup. Stop at the gold marker and press E or tap the prompt.</p>`,[[`Explore on foot`,()=>{rn(),me=0,L&&ar()}],[`Meet locals`,yn],[`Free drive`,()=>{rn(),L||ar()}],[`Heritage walks`,on],...ht.map((e,t)=>[e.name+`  ·  Rs. `+e.reward,()=>{W(t),mn()}]),[`Back`,ur]])}function hr(){dr(`Travel`,`<p>Start a free ride on a mapped road near a landmark.</p>`,[...e5.map(([e,t,n])=>[e,()=>{if(W(0),e===`Harati Shrine`){St=w,fr(new q(t,0,n),0,!0),E=.09;return}if(e===`Swayambhu East Gate`){St=w,fr(new q(t,0,n),-K/2,!0),E=.21;return}let r=d6.find(([t])=>t===e);if(r){St=w,fr(new q(t,0,n),r[3]),fn(e+` · Patan`);return}let i=h8.find(([t])=>t===e);if(i){St=w;let[r,a]=w8.find(t=>t.name===e||e===`Boudhanath Stupa`&&t.name===`Boudha`||e===`Pashupatinath Temple`&&t.name===`Pashupatinath`)?.approach??(i[4]===`park`?[t+13.3,n+1.66]:i[4]===`five`?[t-8.17,n+22.57]:[t,n+i[3]+10]);fr(new q(r,0,a),Math.atan2(t-r,a-n)),ee=i,D=!0,ge=0;return}let a=w8.find(t=>t.name===e||e===`Patan Durbar Square`&&t.name===`Krishna Mandir`||e===`Basantapur`&&t.name===`Kasthamandap`);if(a){an(a);return}if(e===`Chabahil`){St=w,fr(new q(2569,0,-1757),-1.44),fn(`Chabahil Stupa · चारुमती विहार`);return}let{link:o,p:s}=g.near(new q(t,0,n),e5.findIndex(t=>t[0]===e)<10);St=w,fr(s,o.angle),fn(`Free ride · `+e)}]),[`Back`,gr]])}function gr(){dr(`Kathmandu`,`<canvas id="city" width="880" height="880"></canvas><p>Tap a gold diamond to visit a landmark or a road to set a destination. Starting a route ends your job. The dashed border marks the playable area.</p>`,[[`Resume`,ur],[`Travel to district`,hr],[`Back to Swayambhu`,()=>{W(0),fr(l3(-2,-1),c3)}],[`Jobs`,mr]]);let e=document.createElement(`div`);e.id=`directory`;let t=document.createElement(`input`);t.placeholder=`Search `+ie.length.toLocaleString(`en-US`)+` streets`,t.type=`search`,t.ariaLabel=`Street name`;let n=document.createElement(`div`);n.id=`matches`,t.oninput=()=>{n.replaceChildren();let r=t.value.toLowerCase().trim();if(e.hidden=!!r,!r)return;let i=ie.filter(([e])=>e.toLowerCase().includes(r)).slice(0,6);i.length||(n.textContent=`No matching street in this map.`);for(let[e,t,r]of i){let i=document.createElement(`button`);i.textContent=e,i.onclick=()=>{W(V),St=g.near(new q(t,0,r)).p,pn(),ur(),fn(e)},n.append(i)}},$(`content`).append(t,n);for(let t of[0,3,5,9,10,11,12]){let[n,r,i]=e5[t],a=document.createElement(`button`),o=Math.hypot(r-M.x,i-M.z);a.textContent=(t===3?`Chabahil Stupa`:n)+` · `+(o<1e3?Math.round(o)+` m`:(o/1e3).toFixed(1)+` km`),a.onclick=()=>{let e=g.near(new q(r,0,i),t<10).p;W(V),St=e,pn(),ur(),fn(`Heading to `+n)},e.append(a)}$(`content`).append(e);let r=()=>g.draw(E9(`city`),M,0,Et(),!0,void 0,St!==w,Ct?.points.slice(Ct.index));g.center.set(2500,0,1500),g.span=26e3,r();let i=document.createElement(`div`);i.id=`mapTools`,i.innerHTML=`<input placeholder="Search places, schools, hospitals…" aria-label="Search map"><div class="results"></div>`;let a=i.querySelector(`input`),o=document.createElement(`div`);o.id=`categories`;for(let e of[`School`,`College`,`University`,`Hospital`,`Clinic`]){let t=document.createElement(`button`);t.textContent=e,t.onclick=()=>{a.value=e,a.dispatchEvent(new Event(`input`))},o.append(t)}a.after(o),a.oninput=()=>{let e=i.querySelector(`.results`);e.replaceChildren();let t=a.value.trim().toLowerCase();if(!t)return;let n=[...e5,...w6.map(([e,t,n,r])=>[t,n,r,e]),..._8.map(([e,t,,n])=>[n,e,t])];for(let[r,i,a,o]of n.filter(([e,,,n])=>n===t||e.toLowerCase().includes(t)).sort((e,n)=>Number(n[0].toLowerCase()===t)-Number(e[0].toLowerCase()===t)||Math.hypot(e[1]-M.x,e[2]-M.z)-Math.hypot(n[1]-M.x,n[2]-M.z)).slice(0,12)){let t=document.createElement(`button`);if(t.textContent=r+` · `+(Math.hypot(i-M.x,a-M.z)/1e3).toFixed(1)+` km`,t.onclick=()=>{W(V),St=g.near(new q(i,0,a)).p,pn(),ur(),fn(`Heading to `+r)},!o)e.append(t);else{let n=document.createElement(`div`);n.className=`facility`;let o=document.createElement(`button`);o.textContent=`Visit`,o.setAttribute(`aria-label`,`Visit `+r),o.onclick=()=>{W(0);let{p:e}=g.near(new q(i,0,a));St=w,fr(e,Math.atan2(i-e.x,e.z-a));let t=Math.min(90,Math.max(20,Math.hypot(i-e.x,a-e.z)));ee=r===`Tribhuvan University`?[r,-3190,1960,68,`campus`]:[r,i,a,t,`campus`],D=!0,ge=0},t.textContent=`Route · `+t.textContent,n.append(t,o),e.append(n)}}e.children.length||(e.textContent=`No matching place`)};for(let[e,t]of[[`Valley`,26e3],[`District`,6800],[`Local`,1800]]){let n=document.createElement(`button`);n.textContent=e,n.onclick=()=>{g.span=t,t===26e3?g.center.set(2500,0,1500):g.center.copy(M),r()},i.append(n)}e.before(i);let c=D?ee:void 0,l=c?.[1]??M.x,u=c?.[2]??M.z,d=(e,t)=>(27.7-t/110800).toFixed(6)+`,`+(85.32+e/98600).toFixed(6),f=d(l,u),p=((c?Math.atan2(l-M.x,M.z-u):pe)*180/K%360+360)%360,m=c?Math.max(135,c[3]*5):450,h=document.createElement(`div`);h.id=`compare`;for(let[e,t]of[[`Google Maps`,`https://www.google.com/maps/search/?api=1&query=`+f],[`Street View`,`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=`+d(M.x,M.z)+`&heading=`+p.toFixed(1)],[`Google Earth`,`https://earth.google.com/web/@`+f+`,0a,`+m+`d,55y,`+p.toFixed(1)+`h,60t,0r`]]){let n=document.createElement(`a`);n.href=t,n.target=`_blank`,n.rel=`noopener noreferrer`,n.textContent=e+` ↗`,h.append(n)}e.after(h),$(`city`).onclick=e=>{let t=$(`city`).getBoundingClientRect(),n=new q(((e.clientX-t.left)/t.width-.5)*g.span+g.center.x,0,((e.clientY-t.top)/t.height-.5)*g.span+g.center.z),r=w8.map(e=>({s:e,d:Math.hypot(e.x-n.x,e.z-n.z)})).filter(e=>e.d<g.span*Math.max(.009,9/t.width)).sort((e,t)=>e.d-t.d);r.length?dr(`Heritage`,`<p>Choose a landmark to start there on foot. Travel ends your current job.</p>`,[...r.map(({s:e})=>[e.name+` · `+e.local,()=>an(e)]),[`Back to map`,gr]]):(W(V),St=g.near(n).p,Tx(s,St.x,St.z)||(St=g.near(n,!0).p),pn(),ur(),fn(`Destination set`))}}function _r(){dr(`Open Nepal`,`<p>Bhattay Dai · Kathmandu<br>WASD or arrows to move, Space to brake, V to change vehicle, F to get in or walk, E to interact, H to honk. N greets a pedestrian. P opens Meet locals. Drag to look around. Tab opens the map. T changes lighting. On foot, drag to look, hold Shift to sprint, Space to jump or J for heritage walks. On mobile, push the stick to its edge to sprint.</p>`,[[`Resume`,ur],[`Meet locals`,yn],[L?se()?`Switch to bike`:`Switch to car`:`Enter nearby vehicle`,()=>{ur(),rr()}],[`City map`,gr],[`Kiran’s garage`,Cn],[`Explore on foot`,()=>{rn(),me=0,L&&ar()}],[`Heritage walks`,on],[`Greet a pedestrian`,()=>{ur(),vn()}],[`Choose job`,mr],[`Reset on road`,pr],...ee&&Math.hypot(M.x-ee[1],M.z-ee[2])<(ee[4]===`campus`?260:110)?[[D?`Street view`:`Landmark view`,()=>{D=!D,_e=E=0,ur()}]]:[],[`Lighting · `+y[b],()=>{x(),ur()}],[`Graphics: `+p,()=>{f=!f,p=f?`Eco`:`High`,h(),_r()}]])}H.oncancel=e=>{e.preventDefault(),ur()};function vr(e){e==`escape`?ve?ur():_r():ve||Se>0||(e===`w`&&L&&ln()<=en()+.2&&(Te=Et()),`wasdfvce`.includes(e)&&(D=!1),or.add(e),e===`j`&&on(),e===`p`&&yn(),e===` `&&!L&&C.jump(),e==`n`&&vn(),e==`tab`&&gr(),e==`f`&&ar(),e==`e`&&nr(),e==`v`&&rr(),e==`r`&&pr(),e==`t`&&x(),e==`c`&&(ge=(ge+1)%3,_e=0,fn([`Chase camera`,`Wide camera`,`First person`][ge])),e==`m`&&(S5(),pn()),e==`h`&&(y5||(S5(),pn()),function(){for(let e of[376,467])o7(e,.49,`sawtooth`,.109)}()))}let yr=e=>({arrowup:`w`,arrowdown:`s`,arrowright:`d`,arrowleft:`a`})[e]??e;function br(){let e=y5;!x5&&localStorage.getItem(`mute`)!==`1`&&S5(),!e&&y5&&pn()}onkeydown=e=>{if(e.target instanceof HTMLInputElement&&e.key!==`Escape`||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.code.startsWith(`Key`)?e.code.slice(3).toLowerCase():yr(e.key.toLowerCase());(t===`escape`||t===`tab`&&!ve||t===` `&&!ve)&&e.preventDefault(),e.repeat||(t!==`m`&&br(),vr(t))},onkeyup=e=>or.delete(e.code.startsWith(`Key`)?e.code.slice(3).toLowerCase():yr(e.key.toLowerCase())),onblur=()=>{or.clear(),ve||_r()},document.addEventListener(`pointerdown`,e=>{$(`audio`).contains(e.target)||br()},{capture:!0}),$(`journal`).onclick=on,$(`job`).onclick=mr,$(`radar`).onclick=gr,$(`pause`).onclick=_r,$(`travelMode`).onclick=()=>vr(`f`),$(`camera`).onclick=()=>vr(`c`),$(`audio`).onclick=()=>vr(`m`),$(`action`).onclick=nr;for(let e of document.querySelectorAll(`[data-key]`)){let t=e.dataset.key;e.onpointerdown=n=>{e.setPointerCapture(n.pointerId);let r=t===`s`&&L&&me>.1?` `:t;vr(r),e.onlostpointercapture=()=>or.delete(r)}}let xr=!1,Sr=-1,Cr=0,wr=0;$(`game`).onpointerdown=e=>{xr=!0,Sr=e.pointerId,Cr=e.clientX,wr=e.clientY,$(`game`).setPointerCapture(e.pointerId)},$(`game`).onpointermove=e=>{if(xr&&e.pointerId===Sr){let t=e.clientX-Cr,n=e.clientY-wr;Cr=e.clientX,wr=e.clientY,L||D?_e-=t*.006:pe+=t*.006,E=un.clamp(E-n*.004,-.49,.69)}},$(`game`).onlostpointercapture=()=>xr=!1;function Tr(e){if(ye+=e,(Math.abs(me)>.01||!L&&C.velocity.lengthSq()>.01)&&(D=!1),ye>dn&&($(`toast`).textContent=``),_t&&!St&&((vt-=e)<=0||V===3&&ye>=xt&&(xt=ye+2.5,ln()<3.8&&(bt--,n7(`hurt`),xe=.13,o7(65),!bt))))o7(108,.5),W(V),dr(`Try again`,`<p>Job failed. Return to the pickup or restart nearby.</p>`,[[`Retry from pickup`,mn],[`Keep exploring`,ur]]);else{if(we=Math.max(0,we-e),Se>0){Se=Math.max(0,Se-e);let t=M.clone().addScaledVector(tt,e);Tx(s,t.x,t.z)&&!_.blocked(t.x,t.z)&&M.copy(t),tt.multiplyScalar(Math.exp(-4*e)),xe=Math.max(0,xe-e)}else if(!L)me=C.move(e,pe,or,M,(e,t)=>{if(_.blocked(e,t)||!Tx(s,e,t))return!0;let n=(n,r)=>Math.hypot(e-n.x,t-n.z)<r&&Math.hypot(e-n.x,t-n.z)<Math.hypot(M.x-n.x,M.z-n.z);return le.visible&&n(le.position,.8)||n(N.position,.75)||n(F.position,1.24)||ot.some(e=>e.car.visible&&n(e.car.position,1.33))});else{let t=+or.has(`d`)-or.has(`a`),n=+or.has(`w`)-or.has(`s`);he+=(t-he)*(1-Math.exp(-e*10)),(Te!==Et()||ln()>34)&&(Te=void 0),!St&&n>0&&me<.6&&ln()<=en()+.2?(Ee+=e)>1.68&&(Te=Et()):Ee=0;let r=or.has(` `)||et?0:n*(L?n>0?se()?33:32:7:5),i=!et&&!Te&&L&&!St&&n>=0&&me>=0&&ln()<31&&Math.abs(Math.atan2(Math.sin(Math.atan2(Et().x-M.x,M.z-Et().z)-pe),Math.cos(Math.atan2(Et().x-M.x,M.z-Et().z)-pe)))<1.6,a=E8(M.x+Math.sin(pe),M.z-Math.cos(pe))-E8(M.x,M.z);Math.abs(a)>.1&&(r=Math.min(r,a>0?7:12)),i&&(r=Math.min(r,Math.max(0,(ln()-(V===3?2:4.8))*1.46)));let o=et?24:i&&me>r?26:L?or.has(` `)?23:n*me<0?16:n?9:5:26,c=me;me+=un.clamp(r-me,-o*e,o*e),pe+=L?S.update(e,me,c,he,se(),or.has(` `)):he*e*2.7,!xr&&!D&&(_e*=Math.exp(-e*4)),xe=Math.max(0,xe-e);let l=M.clone().addScaledVector(new q(Math.sin(pe-S.slip),0,-Math.cos(pe-S.slip)),me*e),u=se()?N:F,d=L&&Math.hypot(u.position.x-l.x,u.position.z-l.z)<2.86&&u.position.distanceToSquared(l)<u.position.distanceToSquared(M)||le.visible&&le.position.distanceTo(l)<1.5&&le.position.distanceTo(l)<le.position.distanceTo(M)||ot.some(e=>e.car.visible&&Math.hypot(e.car.position.x-l.x,e.car.position.z-l.z)<(se()?3.96:2.88)&&e.car.position.distanceTo(l)<e.car.position.distanceTo(M));Tx(s,l.x,l.z)?d||_.blocked(l.x,l.z,se()?.96:.39)?(Math.abs(me)>4&&(xe=.18,l7()),Math.abs(me)>8.2?nt():me*=-.18):M.copy(l):(me=0,fn(`Valley boundary`),pr()),et&&Math.abs(me)<.5&&Se<=0&&ar()}for(let t of ot)st(t,e),t.car.position.y=E8(t.car.position.x,t.car.position.z);L||(xe=Math.max(0,xe-e));for(let t of z){let n=j(t.g.position,M);if(!t.g.visible||t.down>ye||((L||n>4.1)&&t.greeted<ye&&(t.phase+=e*(t.placed?.65:.41)),n>9))continue;let r=ot.some(e=>e.car.visible&&e.car.position.distanceTo(t.g.position)<1.04&&(e.car.userData.pace??0)>4);r||L&&Math.abs(me)>4.8&&n<(se()?1.23:1.02)?(t.down=ye+7.5,t.dodge=(t.index%2?1:-1)*1.35,r||(xe=.18,l7(),!se()&&Math.abs(me)>8.2?nt():me*=.34)):(L&&Math.abs(me)>4&&n<4&&ye>hn&&(gn=t,hn=ye+2.8,r7(`careful`),$(`speech`).textContent=`बिस्तारै दाइ! Slow down, dai!`),t.dodge=un.damp(t.dodge,L&&n<3.4?(t.index%2?1:-1)*1.25:!L&&n<1.12?Math.sign(t.profile.x)*(.96-n)*.68:0,5,e),L&&n<1.6&&me>1&&(me=Math.max(.5,me-36*e)))}A.update(ye,M,L,(e,t)=>_.blocked(e,t),re),Ct?Tt():St&&St!==w&&ln()<8&&nr()}}let Er=-1,ei=0;pn();let ti=!0,ni=performance.now(),ri=performance.now(),ii=0,ai=0,oi=0;function si(e){requestAnimationFrame(si);let t=Math.min(.12,(e-ri)/1e3);if(ri=e,ve){sr&&e-cr>65&&(cr=e,sr(e/1e3));return}f&&ai>60&&ai<210&&m===1&&(t>.043&&oi++,oi>56&&(m=.78,h(),oi=0)),!f&&ai>30&&ai<200&&(t>.04&&oi++,oi>60&&(oi=0,f=!0,p=`Eco`,h())),_.update(M,f),_.tick();let n=[..._.want].some(([e,t])=>t&&!_.loaded.has(e));if(!((ai===0||ti)&&n&&performance.now()-ni<7e3)){if(ti&&ee&&ee[4]!==`campus`&&ee[4]!==`stupa`&&ee[4]!==`park`&&ee[4]!==`boudha`){let e=ee,[,t,n,r]=e,i=-1;for(let a=0;a<4;a++)for(let o=0;o<48;o++){let s=o*K/24+(e[4]===`five`?-.3474:0),c=Math.sin(s),l=Math.cos(s),u=r*1.21+7+a*4,d=t+c*u,f=n+l*u;if(_.blocked(d,f))continue;let p=0;for(let e=-1;e<=6&&![-1,0,1].some(t=>_.blocked(d-c*e+l*t,f-l*e-c*t));e++)p++;let m=p*10-a-Math.min(o,48-o)*.08;m>i&&(i=m,M.set(d,0,f),pe=-s)}I.position.copy(M),I.rotation.y=-pe,U=-1,C.reset(pe)}if(ti&&!n){for(let e of L?[M]:[M,I.position])if(_.blocked(e.x,e.z))for(let t=.75;t<=24;t+=.75){let n=ir(e,pe,t);if(n&&(e===M||n.distanceTo(M)>1.8)){e.copy(n),e.y=e===M?0:re(e);break}}}for(ti=!1,ii+=t;ii>=1/60&&!ve;)Tr(1/60),ii-=1/60;(_.loaded.size||!_.want.size)&&(function(){let e=re(M),t=e+(L?0:C.height);ft.g.rotation.y=Math.atan2(ft.g.position.x-M.x,ft.g.position.z-M.z),k.visible=!St&&V===5&&_t===2&&!L&&ge!==2;for(let e of fe)e(ye,M);if(de.visible=!!_t&&!St&&(V===0||V===4)&&L&&!se()&&ge!==2,P.g.visible=!L&&ge!==2,ae.visible=L&&!se()&&ge!==2,F.visible=!L||!se()||ge!==2,oe.visible=L&&!se()&&V===1&&_t===1&&!St,L){if(I.position.copy(M),I.position.y=e,!se()){ce.userData.stop.color.set(or.has(` `)||or.has(`s`)?0xff5442:0xb60e14),ce.userData.wheels[0].rotation.y=K/2-he*.28/(1+me*.026);for(let e of ce.userData.wheels)e.rotation.z=-S.travel/.344;ae.rotation.x=S.pitch*.65,ae.position.y=Math.sin(S.travel*2.8)*.009*Math.min(1,Math.abs(me)*.1)}I.rotation.order=`YXZ`,I.rotation.x=S.pitch*.35+Math.atan((E8(M.x+Math.sin(pe),M.z-Math.cos(pe))-E8(M.x-Math.sin(pe),M.z+Math.cos(pe)))*.5),I.rotation.y=-pe;let t=Math.max(0,Math.min(1,(2.2-Se)*3.4,Se*1.52));I.rotation.z=S.lean+t*Ce*1.29+Math.sin(17*we)*we*.19,I.position.y+=t*.248,ae.visible=ae.visible&&!t,oe.visible=oe.visible&&!t,rt.visible=!t,t?(P.g.visible=!0,P.g.position.copy(M).addScaledVector(new q(Math.cos(pe),0,Math.sin(pe)),Ce*.49*t),P.g.position.y=e+t*.24+.34*Math.sin(K*t),P.g.rotation.order=`YXZ`,P.g.rotation.set(-.25*t,-pe,-Ce*1.43*t),i5(P,1.3,.7,0,.54)):P.g.rotation.z=P.g.rotation.x=0}else{if(P.g.position.copy(M),P.g.rotation.set(0,-C.facing,0),ue.visible&&_t===2&&(ue.position.copy(M).add(new q(.37*Math.cos(C.facing),t+.33,.37*Math.sin(C.facing))),ue.rotation.y=-C.facing+K/2),P.g.position.y=t+function(e,t,n){let{torso:r}=e,{phase:i,gait:a,sprint:o,land:s}=t,c=Math.min(1,t.height*8),l=Math.sin(n*(t.energy<25?5:2.84)),u=Math.sin(i)*a*(1-c);return r.rotation.set(-.024-.162*o+.01*l-.12*c-.24*s,Math.cos(i)*.148*a,t.bank-.048*u),r.position.y=.92+l*.004,r.position.x=.025*u,i5(e,i,a,o,c,s)+.003*l}(P,C,ye),r5(P.g,ye,0,.1,Math.sin(pe-C.facing)*.36),me>.6&&(te=0),te>ye){let e=Math.sin(K*(te-ye)/1.5);P.g.position.y-=e*.115,P.torso.rotation.x-=e*.85,P.limbs[2].rotation.x+=e*(1.06+.11*Math.sin(ye*17)),P.limbs[1].rotation.x+=.47*e,P.limbs[3].rotation.x+=.47*e,P.joints[1].rotation.x-=e,P.joints[3].rotation.x-=e}if(ue.visible&&_t===2&&(P.limbs[2].rotation.x=.08),k.visible&&(P.limbs[2].rotation.x=.08,k.position.copy(M).add(new q(.42*Math.cos(C.facing),t+.32,.42*Math.sin(C.facing))),k.rotation.y=-C.facing+K/2),!St&&V===3&&_t){let e=Math.sin(K*Math.min(1,Math.max(0,(be-ye)/.53)))**3;P.torso.rotation.y-=.48*e,P.limbs[0].rotation.x=.52+1.07*e,P.joints[0].rotation.x=1.8*(1-e),P.limbs[2].rotation.x=.48,P.joints[2].rotation.x=1.81}}let n=M.distanceTo(l3(0,-55))<160;for(let e of z){if(!St&&e.index===pt()){e.g.visible=!1;continue}if(n)e.home.copy(e.origin),e.angle=c3,e.placed=!0;else if(e.placed||e.home.distanceTo(M)>155){let t=e.index*2.4,n=48+e.index*13%56,{p:r,link:i}=g.near(M.clone().add(new q(Math.sin(t)*n,0,Math.cos(t)*n)));e.angle=i.angle,e.home=r.addScaledVector(new q(Math.cos(e.angle),0,Math.sin(e.angle)),(i.w/2+.54)*(e.index%2?-1:1)),e.placed=!1}if(e.g.visible=e.home.distanceTo(M)<(f?54:86),!e.g.visible)continue;e.detail(e.home.distanceTo(M)>(f?13:22));let t=e.phase,r=e.placed?1.05:3,i=Math.sin(t)*r;e.g.position.copy(e.home),e.g.position.z+=i*Math.cos(e.angle),e.g.position.x-=i*Math.sin(e.angle),e.g.position.x+=Math.cos(e.angle)*e.dodge,e.g.position.z+=Math.sin(e.angle)*e.dodge,e.g.position.y=e.placed?.14:E8(e.g.position.x,e.g.position.z)+.02,e.g.rotation.y=-e.angle+(Math.cos(t)>0?K:0),!e.placed&&_.blocked(e.g.position.x,e.g.position.z)&&(e.g.visible=!1);let a=!L&&j(e.g.position,M)<4.1;a&&(e.g.rotation.y=Math.atan2(e.g.position.x-M.x,e.g.position.z-M.z)),r5(e.g,ye,gn===e&&hn>ye?E5():0,a?.48:.1);let o=a?0:Math.abs(Math.cos(t))*(e.placed?.54:.84);e.g.position.y+=i5(e,i*4,o,0),e.torso.rotation.y=Math.cos(i*4)*.1*o,e.g.rotation.order=`YXZ`;let s=Math.max(0,Math.min(1,(ye+7.5-e.down)*3.2,(e.down-ye)*1.55));e.g.rotation.z=s*(e.index%2?1.47:-1.47),e.g.position.y+=.23*s,s&&(e.limbs[0].rotation.x=1.4,e.limbs[2].rotation.x=.7),ye<e.greeted&&s===0&&(e.g.rotation.y=Math.atan2(e.g.position.x-M.x,e.g.position.z-M.z),e.limbs[0].rotation.x=2.48+.25*Math.sin(ye*8))}if(B.g.rotation.y=Math.atan2(B.g.position.x-M.x,B.g.position.z-M.z),r5(B.g,ye),r5(ft.g,ye),V===3&&_t){let e=1-un.smoothstep(xt-ye,0,.51);B.limbs[0].rotation.x=.6+.98*e,B.joints[0].rotation.x=1.76*(1-e),B.limbs[2].rotation.x=.54,B.joints[2].rotation.x=1.8,B.g.rotation.x=be>ye?.34:0}else B.limbs[0].rotation.x=B.limbs[2].rotation.x=0,B.joints[0].rotation.x=B.joints[2].rotation.x=.15,B.g.rotation.x=0;let r=te>ye&&!L&&ge!==2?Math.sin(K*(te-ye)/1.5):0,i=pe+_e+ne*r+(L&&ge!==2?-S.yaw*.105:0),a=ge===2?-.32:(ge?9.7:L&&se()?7:L?4.92:5.85)*(L?1:.82-r*.32)*(u.aspect<1?1.25:1),o=new q(-Math.sin(i),0,Math.cos(i)),s=a;for(let e=1;e<=a;e+=.4)if(_.blocked(M.x+o.x*e,M.z+o.z*e)){s=e-.42;break}u.position.copy(M).addScaledVector(o,s);let c=(u.aspect<1?71:58)+(tn&&!L&&ge===0?10:0)+Math.min(Math.abs(me)*.27,9);if(Math.abs(u.fov-c)>.05&&(u.fov=c,u.updateProjectionMatrix()),u.position.y=(ge===2?1.78:ge?4.8:L&&se()?3.21:L?2.46:2.87-r*1.18)+xe*Math.sin(ye*70),u.lookAt(M.clone().addScaledVector(o,-(ge===2?10:ge?9:7)).setY(ge===2?1.29:ge?.58:.88-r*2.13+.92*Math.max(0,1-Math.abs(Math.hypot(M.x-2551,M.z+1759)-19)/18))),u.position.y+=t,u.position.y=Math.max(u.position.y,E8(u.position.x,u.position.z)+1.1),u.rotateX(E),L&&!se()&&ge!==2&&u.rotateZ(-S.lean*.09),D&&ee){let[,e,t,n,r]=ee,i=eS[r],a=i?.height??23,o=(n+a*.88)*(u.aspect<1?1.65:1.06),s=(r===`campus`?Math.atan2(M.x-e,M.z-t)+.28:i?.yaw??.45)+_e,c=r===`campus`?a*.9+n*.35:a*(i?.rise??.86),l=E8(e,t);u.position.set(e+Math.sin(s)*o,l+c+a*E*.52,t+Math.cos(s)*o),u.lookAt(e,l+a*(i?.target??.36),t)}if(v(M,pe,b,L),d.render(l,u),$(`speech`).hidden=!0,gn&&hn>ye&&gn.g.visible){let e=gn.g.position.clone().add(new q(0,2.35,0)).project(u);e.z<1&&e.z>0&&Math.abs(e.x)<1?($(`speech`).hidden=!1,$(`speech`).style.left=un.clamp(50+e.x*50,24,76)+`%`,$(`speech`).style.top=un.clamp(50-e.y*50,32,74)+`%`):($(`speech`).hidden=!1,$(`speech`).style.left=`50%`,$(`speech`).style.top=`32%`)}a7(Math.abs(me),L,se(),or.has(` `)),L||($(`energy`).style.width=C.energy+`%`);let p=ht[V],m=ln(),h=Et().clone().setY(re(Et())+1.3).project(u),y=h.z>1||Math.abs(h.x)>.92;$(`pin`).style.left=(y?Math.sin(Math.atan2(Et().x-M.x,M.z-Et().z)-i)>0?91:9:50+h.x*50)+`%`,$(`pin`).style.top=(y?57:Math.min(70,Math.max(39,50-h.y*50)))+`%`,$(`pin`).hidden=St===w||m<(Ct?3:en()),$(`distance`).textContent=m<1e3?Math.round(m)+` m`:(m/1e3).toFixed(1)+` km`,$(`task`).textContent=Ct?Ct.name+` · `+Ct.index+`/`+(Ct.points.length-1):St===w?L?`Explore Kathmandu`:`Explore on foot · J for heritage`:St?`Reach the marker`:V===3&&_t?`Hits `+yt+`/3 · HP `+bt+` · `+Math.ceil(vt)+`s`:p.steps[_t]+(_t?` · `+Math.ceil(vt)+`s`:``);let x=L?et?`Braking…`:`Walk`:Ct?`Hiking`:j(M,N.position)<3.6?`Ride bike`:j(M,F.position)<3.6?`Drive car`:`Call bike`;$(`modeName`).textContent!==x&&($(`modeName`).textContent=x);let T=bn(),O=_n();$(`action`).textContent=D?``:tr()?`E · Help up`:!St&&m<en()?`E · `+((V===3||V>=5)&&L?`Get off`:p.actions[_t]):!L&&lx(M)?`E · Turn prayer wheels`:T?`E · `+T.name:!L&&nn()?`E · Inspect landmark`:(sn()??-1)>=0?`E · Order food`:O?`E · `+O.profile.name:``;let A=Math.round(Math.abs(me)*3.6);if($(`speed`).hidden=D||!L,ee&&St===w&&($(`title`).textContent=D?ee[0]:`Free Ride`,D&&($(`task`).textContent=`Move to explore · Drag to orbit`)),$(`value`).textContent=String(A),$(`gear`).textContent=A<1?`N`:me<0?`R`:String(Math.ceil(A/22)),L&&Er!==A&&(function(e,t){let n=e.getContext(`2d`);n.save(),n.clearRect(0,0,400,400),n.translate(200,200);let r=K*.75,i=K*1.5;function a(e,t,i,a,o=r){n.beginPath(),n.strokeStyle=i,n.lineWidth=a,n.arc(0,0,e,o,t),n.stroke()}let o=n.createRadialGradient(0,0,15,0,0,200);o.addColorStop(0,`#0e151ed9`),o.addColorStop(.8,`#0e151ec9`),o.addColorStop(1,`#0e151e00`),n.fillStyle=o,n.fillRect(-200,-200,400,400),a(174,r+i,`#fff5`,8),a(174,r+i,`#ff3546`,9,r+i*.79);for(let e=0;e<=50;e++){let t=r+e*i/50;n.save(),n.rotate(t),n.fillStyle=e>=40?`#ff4453`:`white`,n.fillRect(160,e%5?-1.3:-2.5,e%5?-10:-20,e%5?2.6:5),n.restore()}t&&a(174,r+i*t/120,`#fff`,9),n.rotate(r+i*t/120),n.fillStyle=`#ff3647`,n.beginPath(),n.moveTo(112,0),n.lineTo(183,-9),n.lineTo(183,9),n.fill(),n.restore()}(E9(`dial`),A),Er=A),(ye>=ei||U<0)&&(ei=ye+(f?.1:.05),g.draw(E9(`mini`),M,i,Et(),!1,L?void 0:I.position,St!==w,Ct?.points.slice(Ct.index))),ye>U){let e=g.routes.line,t=``;for(let n=1;n<e.length;n++){let r=e[n-2]??M,i=e[n-1],a=e[n],o=M.distanceTo(i);if(o>140)break;if(o<5||i.distanceTo(a)<2)continue;let s=Math.atan2(a.x-i.x,i.z-a.z)-Math.atan2(i.x-r.x,r.z-i.z),c=Math.atan2(Math.sin(s),Math.cos(s));if(Math.abs(c)>.52&&Math.abs(c)<2.8){t=(c>0?`↱ Right`:`↰ Left`)+` in `+Math.round(o)+` m`;break}}$(`cue`).textContent=m>15?t:``,U=ye+.6;let{p:n}=g.near(M,!0);$(`roadName`).textContent=n.distanceTo(M)<28?`Ring Road`:`Kathmandu Valley`,$(`place`).textContent=e5.reduce((e,t)=>Math.hypot(M.x-e[1],M.z-e[2])<Math.hypot(M.x-t[1],M.z-t[2])?e:t)[0]}}(),ai++===0&&($(`loading`).hidden=!0))}}requestAnimationFrame(si)})().catch(e=>{console.error(e.stack),$(`loading`).textContent=`Could not start. Check WebGL 2 and reload.`});