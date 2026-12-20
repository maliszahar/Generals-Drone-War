import { createLocalBattleSnapshot as captureLocalBattleForDiagnostics } from "./battle-snapshot.js?rev=1";
import { createLocalCommandAdapter as createDiagnosticCommandAdapter } from "./battle-command-adapter.js?rev=1";
import { battleNet, installBattleNetwork } from "./battle-net-client.js?rev=3";
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cl="174",Uu=0,Xl=1,Bu=2,bh=1,Eh=2,Wn=3,$n=0,Kt=1,zt=2,di=0,as=1,Sn=2,ql=3,Yl=4,Fu=5,Ai=100,Ou=101,ku=102,zu=103,Hu=104,Vu=200,Gu=201,Wu=202,Xu=203,po=204,mo=205,qu=206,Yu=207,ju=208,Ku=209,$u=210,Zu=211,Ju=212,Qu=213,ed=214,go=0,_o=1,xo=2,ds=3,vo=4,yo=5,Mo=6,So=7,wh=0,td=1,nd=2,fi=0,id=1,sd=2,rd=3,hl=4,ad=5,od=6,ld=7,jl="attached",cd="detached",Ah=300,fs=301,ps=302,To=303,bo=304,pa=306,ms=1e3,oi=1001,ra=1002,$t=1003,Rh=1004,Ws=1005,ln=1006,Zr=1007,Yn=1008,Zn=1009,Ch=1010,Ph=1011,Qs=1012,ul=1013,Li=1014,En=1015,cr=1016,dl=1017,fl=1018,gs=1020,Lh=35902,Ih=1021,Dh=1022,mn=1023,Nh=1024,Uh=1025,os=1026,_s=1027,pl=1028,ml=1029,Bh=1030,gl=1031,_l=1033,Jr=33776,Qr=33777,ea=33778,ta=33779,Eo=35840,wo=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Lo=37496,Io=37808,Do=37809,No=37810,Uo=37811,Bo=37812,Fo=37813,Oo=37814,ko=37815,zo=37816,Ho=37817,Vo=37818,Go=37819,Wo=37820,Xo=37821,na=36492,qo=36494,Yo=36495,Fh=36283,jo=36284,Ko=36285,$o=36286,er=2300,tr=2301,Ea=2302,Kl=2400,$l=2401,Zl=2402,hd=2500,ud=0,Oh=1,Zo=2,dd=3200,fd=3201,kh=0,pd=1,ri="",ft="srgb",Jt="srgb-linear",aa="linear",lt="srgb",Bi=7680,Jl=519,md=512,gd=513,_d=514,zh=515,xd=516,vd=517,yd=518,Md=519,Jo=35044,Ql="300 es",jn=2e3,oa=2001;class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ec=1234567;const ls=Math.PI/180,xs=180/Math.PI;function gn(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[a&255]+Bt[a>>8&255]+Bt[a>>16&255]+Bt[a>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function ze(a,e,t){return Math.max(e,Math.min(t,a))}function xl(a,e){return(a%e+e)%e}function Sd(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function Td(a,e,t){return a!==e?(t-a)/(e-a):0}function qs(a,e,t){return(1-t)*a+t*e}function bd(a,e,t,n){return qs(a,e,1-Math.exp(-t*n))}function Ed(a,e=1){return e-Math.abs(xl(a,e*2)-e)}function wd(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Ad(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Rd(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Cd(a,e){return a+Math.random()*(e-a)}function Pd(a){return a*(.5-Math.random())}function Ld(a){a!==void 0&&(ec=a);let e=ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Id(a){return a*ls}function Dd(a){return a*xs}function Nd(a){return(a&a-1)===0&&a!==0}function Ud(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Bd(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Fd(a,e,t,n,i){const s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":a.set(o*h,l*u,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*u,o*c);break;case"ZXZ":a.set(l*u,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*g,l*f,o*c);break;case"YXY":a.set(l*f,o*h,l*g,o*c);break;case"ZYZ":a.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function at(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const ie={DEG2RAD:ls,RAD2DEG:xs,generateUUID:gn,clamp:ze,euclideanModulo:xl,mapLinear:Sd,inverseLerp:Td,lerp:qs,damp:bd,pingpong:Ed,smoothstep:wd,smootherstep:Ad,randInt:Rd,randFloat:Cd,randFloatSpread:Pd,seededRandom:Ld,degToRad:Id,radToDeg:Dd,isPowerOfTwo:Nd,ceilPowerOfTwo:Ud,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:Fd,normalize:at,denormalize:bn};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,n,i,s,r,o,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c)}set(e,t,n,i,s,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],T=i[4],x=i[7],C=i[2],R=i[5],S=i[8];return s[0]=r*_+o*M+l*C,s[3]=r*m+o*T+l*R,s[6]=r*p+o*x+l*S,s[1]=c*_+h*M+u*C,s[4]=c*m+h*T+u*R,s[7]=c*p+h*x+u*S,s[2]=d*_+f*M+g*C,s[5]=d*m+f*T+g*R,s[8]=d*p+f*x+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*s,f=c*s-r*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Fe;function Hh(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function nr(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Od(){const a=nr("canvas");return a.style.display="block",a}const tc={};function Ei(a){a in tc||(tc[a]=!0,console.warn(a))}function kd(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function zd(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hd(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const a={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===lt&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===lt&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Jt]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),a}const je=Vd();function Kn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function cs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Fi;class Gd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fi===void 0&&(Fi=nr("canvas")),Fi.width=e.width,Fi.height=e.height;const n=Fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Kn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class vl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Aa(i[r].image)):s.push(Aa(i[r]))}else s=Aa(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Aa(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Gd.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;class Ct extends Es{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=oi,i=oi,s=ln,r=Yn,o=mn,l=Zn,c=Ct.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=gn(),this.name="",this.source=new vl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Ah;Ct.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,i=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(f+1)/2,C=(p+1)/2,R=(h+d)/4,S=(u+_)/4,P=(g+m)/4;return T>x&&T>C?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=R/n,s=S/n):x>C?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=R/i,s=P/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=S/s,i=P/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Es{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new vl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vh extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class en{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const C=Math.sqrt(T),R=Math.atan2(C,p*M);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}const x=o*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(e=0,t=0,n=0){w.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new w,sc=new en;class In{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,vn):vn.fromBufferAttribute(s,r),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),mr.subVectors(this.max,Ls),Oi.subVectors(e.a,Ls),ki.subVectors(e.b,Ls),zi.subVectors(e.c,Ls),Jn.subVectors(ki,Oi),Qn.subVectors(zi,ki),xi.subVectors(Oi,zi);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-xi.z,xi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,xi.z,0,-xi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-xi.y,xi.x,0];return!Ca(t,Oi,ki,zi,mr)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,Oi,ki,zi,mr))?!1:(gr.crossVectors(Jn,Qn),t=[gr.x,gr.y,gr.z],Ca(t,Oi,ki,zi,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const On=[new w,new w,new w,new w,new w,new w,new w,new w],vn=new w,pr=new In,Oi=new w,ki=new w,zi=new w,Jn=new w,Qn=new w,xi=new w,Ls=new w,mr=new w,gr=new w,vi=new w;function Ca(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){vi.fromArray(a,s);const o=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const jd=new In,Is=new w,Pa=new w;class Dn{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Is,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Pa)),this.expandByPoint(Is.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new w,La=new w,_r=new w,ei=new w,Ia=new w,xr=new w,Da=new w;class hr{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){La.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(La);const s=e.distanceTo(t)*.5,r=-this.direction.dot(_r),o=ei.dot(this.direction),l=-ei.dot(_r),c=ei.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(_r,d),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,s){Ia.subVectors(t,e),xr.subVectors(n,e),Da.crossVectors(Ia,xr);let r=this.direction.dot(Da),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ei.subVectors(this.origin,e);const l=o*this.direction.dot(xr.crossVectors(ei,xr));if(l<0)return null;const c=o*this.direction.dot(Ia.cross(ei));if(c<0||l+c>r)return null;const h=-o*ei.dot(Da);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(e,t,n,i,s,r,o,l,c,h,u,d,f,g,_,m){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,s,r,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Hi.setFromMatrixColumn(e,0).length(),s=1/Hi.setFromMatrixColumn(e,1).length(),r=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=r*h,f=r*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-r*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*h,t[9]=_-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,$d)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ti.crossVectors(n,sn),ti.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ti.crossVectors(n,sn)),ti.normalize(),vr.crossVectors(sn,ti),i[0]=ti.x,i[4]=vr.x,i[8]=sn.x,i[1]=ti.y,i[5]=vr.y,i[9]=sn.y,i[2]=ti.z,i[6]=vr.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],T=n[7],x=n[11],C=n[15],R=i[0],S=i[4],P=i[8],y=i[12],v=i[1],A=i[5],D=i[9],L=i[13],B=i[2],U=i[6],z=i[10],W=i[14],O=i[3],$=i[7],Y=i[11],fe=i[15];return s[0]=r*R+o*v+l*B+c*O,s[4]=r*S+o*A+l*U+c*$,s[8]=r*P+o*D+l*z+c*Y,s[12]=r*y+o*L+l*W+c*fe,s[1]=h*R+u*v+d*B+f*O,s[5]=h*S+u*A+d*U+f*$,s[9]=h*P+u*D+d*z+f*Y,s[13]=h*y+u*L+d*W+f*fe,s[2]=g*R+_*v+m*B+p*O,s[6]=g*S+_*A+m*U+p*$,s[10]=g*P+_*D+m*z+p*Y,s[14]=g*y+_*L+m*W+p*fe,s[3]=M*R+T*v+x*B+C*O,s[7]=M*S+T*A+x*U+C*$,s[11]=M*P+T*D+x*z+C*Y,s[15]=M*y+T*L+x*W+C*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+t*l*f-t*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+m*(+t*c*u-t*o*f-s*r*u+n*r*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*r*u-n*r*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,T=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,x=h*_*c-g*u*c+g*o*f-r*_*f-h*o*p+r*u*p,C=g*u*l-h*_*l-g*o*d+r*_*d+h*o*m-r*u*m,R=t*M+n*T+i*x+s*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/R;return e[0]=M*S,e[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*S,e[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*p+n*l*p)*S,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*S,e[4]=T*S,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*S,e[6]=(g*l*s-r*m*s-g*i*c+t*m*c+r*i*p-t*l*p)*S,e[7]=(r*d*s-h*l*s+h*i*c-t*d*c-r*i*f+t*l*f)*S,e[8]=x*S,e[9]=(g*u*s-h*_*s-g*n*f+t*_*f+h*n*p-t*u*p)*S,e[10]=(r*_*s-g*o*s+g*n*c-t*_*c-r*n*p+t*o*p)*S,e[11]=(h*o*s-r*u*s-h*n*c+t*u*c+r*n*f-t*o*f)*S,e[12]=C*S,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*S,e[14]=(g*o*i-r*_*i-g*n*l+t*_*l+r*n*m-t*o*m)*S,e[15]=(r*u*i-h*o*i+h*n*l-t*u*l-r*n*d+t*o*d)*S,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,u=o+o,d=s*c,f=s*h,g=s*u,_=r*h,m=r*u,p=o*u,M=l*c,T=l*h,x=l*u,C=n.x,R=n.y,S=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+x)*C,i[2]=(g-T)*C,i[3]=0,i[4]=(f-x)*R,i[5]=(1-(d+p))*R,i[6]=(m+M)*R,i[7]=0,i[8]=(g+T)*S,i[9]=(m-M)*S,i[10]=(1-(d+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Hi.set(i[0],i[1],i[2]).length();const r=Hi.set(i[4],i[5],i[6]).length(),o=Hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);const c=1/s,h=1/r,u=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=jn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===jn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===oa)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=jn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-s),d=(t+e)*c,f=(n+i)*h;let g,_;if(o===jn)g=(r+s)*u,_=-2*u;else if(o===oa)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Hi=new w,yn=new Ne,Kd=new w(0,0,0),$d=new w(1,1,1),ti=new w,vr=new w,sn=new w,rc=new Ne,ac=new en;class Ln{constructor(e=0,t=0,n=0,i=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ac.setFromEuler(this),this.setFromQuaternion(ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const oc=new w,Vi=new en,zn=new Ne,yr=new w,Ds=new w,Jd=new w,Qd=new en,lc=new w(1,0,0),cc=new w(0,1,0),hc=new w(0,0,1),uc={type:"added"},ef={type:"removed"},Gi={type:"childadded",child:null},Na={type:"childremoved",child:null};class mt extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new w,t=new Ln,n=new en,i=new w(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Fe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(lc,e)}rotateY(e){return this.rotateOnAxis(cc,e)}rotateZ(e){return this.rotateOnAxis(hc,e)}translateOnAxis(e,t){return oc.copy(e).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lc,e)}translateY(e){return this.translateOnAxis(cc,e)}translateZ(e){return this.translateOnAxis(hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ds,yr,this.up):zn.lookAt(yr,Ds,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(zn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}mt.DEFAULT_UP=new w(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new w,Hn=new w,Ua=new w,Vn=new w,Wi=new w,Xi=new w,dc=new w,Ba=new w,Fa=new w,Oa=new w,ka=new et,za=new et,Ha=new et;class on{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Mn.subVectors(i,t),Hn.subVectors(n,t),Ua.subVectors(e,t);const r=Mn.dot(Mn),o=Mn.dot(Hn),l=Mn.dot(Ua),c=Hn.dot(Hn),h=Hn.dot(Ua),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,i,s,r,o,l){return this.getBarycoord(e,t,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(r,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return ka.setScalar(0),za.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),Ha.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ka,s.x),r.addScaledVector(za,s.y),r.addScaledVector(Ha,s.z),r}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),Hn.subVectors(e,t),Mn.cross(Hn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return on.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return on.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return on.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return on.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return on.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,o;Wi.subVectors(i,n),Xi.subVectors(s,n),Ba.subVectors(e,n);const l=Wi.dot(Ba),c=Xi.dot(Ba);if(l<=0&&c<=0)return t.copy(n);Fa.subVectors(e,i);const h=Wi.dot(Fa),u=Xi.dot(Fa);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Wi,r);Oa.subVectors(e,s);const f=Wi.dot(Oa),g=Xi.dot(Oa);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Xi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return dc.subVectors(s,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(dc,o);const p=1/(m+_+d);return r=_*p,o=d*p,t.copy(n).addScaledVector(Wi,r).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Va(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=xl(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Va(r,s,e+1/3),this.g=Va(r,s,e),this.b=Va(r,s,e-1/3)}return je.toWorkingColorSpace(this,i),this}setStyle(e,t=ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){const n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return je.fromWorkingColorSpace(Ft.copy(this),e),Math.round(ze(Ft.r*255,0,255))*65536+Math.round(ze(Ft.g*255,0,255))*256+Math.round(ze(Ft.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,i=Ft.g,s=Ft.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=ft){je.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,i=Ft.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Mr);const n=qs(ni.h,Mr.h,t),i=qs(ni.s,Mr.s,t),s=qs(ni.l,Mr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ce;Ce.NAMES=Gh;let tf=0;class wn extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=as,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ct extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new w,Sr=new ae;let nf=0;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jo,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jo&&(e.usage=this.usage),e}}class Wh extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xh extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sf=0;const fn=new Ne,Ga=new mt,qi=new w,rn=new In,Ns=new In,It=new w;class Dt extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?Xh:Wh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(rn.min,Ns.min),rn.expandByPoint(It),It.addVectors(rn.max,Ns.max),rn.expandByPoint(It)):(rn.expandByPoint(Ns.min),rn.expandByPoint(Ns.max))}rn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)It.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(It));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),It.add(qi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new w,l[P]=new w;const c=new w,h=new w,u=new w,d=new ae,f=new ae,g=new ae,_=new w,m=new w;function p(P,y,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),o[P].add(_),o[y].add(_),o[v].add(_),l[P].add(m),l[y].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,y=M.length;P<y;++P){const v=M[P],A=v.start,D=v.count;for(let L=A,B=A+D;L<B;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const T=new w,x=new w,C=new w,R=new w;function S(P){C.fromBufferAttribute(i,P),R.copy(C);const y=o[P];T.copy(y),T.sub(C.multiplyScalar(C.dot(y))).normalize(),x.crossVectors(R,y);const A=x.dot(l[P])<0?-1:1;r.setXYZW(P,T.x,T.y,T.z,A)}for(let P=0,y=M.length;P<y;++P){const v=M[P],A=v.start,D=v.count;for(let L=A,B=A+D;L<B;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new w,s=new w,r=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new Ne,yi=new hr,Tr=new Dn,pc=new w,br=new w,Er=new w,wr=new w,Wa=new w,Ar=new w,mc=new w,Rr=new w;class de extends mt{constructor(e=new Dt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Ar.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Wa.fromBufferAttribute(u,e),r?Ar.addScaledVector(Wa,h):Ar.addScaledVector(Wa.sub(t),h))}t.add(Ar)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),yi.copy(e.ray).recast(e.near),!(Tr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Tr,pc)===null||yi.origin.distanceToSquared(pc)>(e.far-e.near)**2))&&(fc.copy(s).invert(),yi.copy(e.ray).applyMatrix4(fc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,C=T;x<C;x+=3){const R=o.getX(x),S=o.getX(x+1),P=o.getX(x+2);i=Cr(this,p,e,n,c,h,u,R,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=o.getX(m),T=o.getX(m+1),x=o.getX(m+2);i=Cr(this,r,e,n,c,h,u,M,T,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,C=T;x<C;x+=3){const R=x,S=x+1,P=x+2;i=Cr(this,p,e,n,c,h,u,R,S,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,T=m+1,x=m+2;i=Cr(this,r,e,n,c,h,u,M,T,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function rf(a,e,t,n,i,s,r,o){let l;if(e.side===Kt?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===$n,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:a}}function Cr(a,e,t,n,i,s,r,o,l,c){a.getVertexPosition(o,br),a.getVertexPosition(l,Er),a.getVertexPosition(c,wr);const h=rf(a,e,t,n,br,Er,wr,mc);if(h){const u=new w;on.getBarycoord(mc,br,Er,wr,u),i&&(h.uv=on.getInterpolatedAttribute(i,o,l,c,u,new ae)),s&&(h.uv1=on.getInterpolatedAttribute(s,o,l,c,u,new ae)),r&&(h.normal=on.getInterpolatedAttribute(r,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new w,materialIndex:0};on.getNormal(br,Er,wr,d.normal),h.face=d,h.barycoord=u}return h}class Tt extends Dt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(_,m,p,M,T,x,C,R,S,P,y){const v=x/S,A=C/P,D=x/2,L=C/2,B=R/2,U=S+1,z=P+1;let W=0,O=0;const $=new w;for(let Y=0;Y<z;Y++){const fe=Y*A-L;for(let Ae=0;Ae<U;Ae++){const Ze=Ae*v-D;$[_]=Ze*M,$[m]=fe*T,$[p]=B,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=R>0?1:-1,h.push($.x,$.y,$.z),u.push(Ae/S),u.push(1-Y/P),W+=1}}for(let Y=0;Y<P;Y++)for(let fe=0;fe<S;fe++){const Ae=d+fe+U*Y,Ze=d+fe+U*(Y+1),K=d+(fe+1)+U*(Y+1),se=d+(fe+1)+U*Y;l.push(Ae,Ze,se),l.push(Ze,K,se),O+=6}o.addGroup(f,O,y),f+=O,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vs(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(a){const e={};for(let t=0;t<a.length;t++){const n=vs(a[t]);for(const i in n)e[i]=n[i]}return e}function af(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function qh(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const of={clone:vs,merge:Xt};var lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yh extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new w,gc=new ae,_c=new ae;class kt extends Yh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,gc,_c),t.subVectors(_c,gc)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,ji=1;class hf extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new kt(Yi,ji,e,t);i.layers=this.layers,this.add(i);const s=new kt(Yi,ji,e,t);s.layers=this.layers,this.add(s);const r=new kt(Yi,ji,e,t);r.layers=this.layers,this.add(r);const o=new kt(Yi,ji,e,t);o.layers=this.layers,this.add(o);const l=new kt(Yi,ji,e,t);l.layers=this.layers,this.add(l);const c=new kt(Yi,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jh extends Ct{constructor(e,t,n,i,s,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,n,i,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uf extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tt(5,5,5),s=new pi({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:di});s.uniforms.tEquirect.value=t;const r=new de(i,s),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=ln),new hf(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Rt extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const df={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ml{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new Ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sl extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new w;class ir{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ys extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ki;const Us=new w,$i=new w,Zi=new w,Ji=new ae,Bs=new ae,$h=new Ne,Pr=new w,Fs=new w,Lr=new w,xc=new ae,qa=new ae,vc=new ae;class sr extends mt{constructor(e=new ys){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new Dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kh(t,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new ir(n,3,0,!1)),Ki.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=Ki,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),$h.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Zi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Ir(Pr.set(-.5,-.5,0),Zi,r,$i,i,s),Ir(Fs.set(.5,-.5,0),Zi,r,$i,i,s),Ir(Lr.set(.5,.5,0),Zi,r,$i,i,s),xc.set(0,0),qa.set(1,0),vc.set(1,1);let o=e.ray.intersectTriangle(Pr,Fs,Lr,!1,Us);if(o===null&&(Ir(Fs.set(-.5,.5,0),Zi,r,$i,i,s),qa.set(0,1),o=e.ray.intersectTriangle(Pr,Lr,Fs,!1,Us),o===null))return;const l=e.ray.origin.distanceTo(Us);l<e.near||l>e.far||t.push({distance:l,point:Us.clone(),uv:on.getInterpolation(Us,Pr,Fs,Lr,xc,qa,vc,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ir(a,e,t,n,i,s){Ji.subVectors(a,t).addScalar(.5).multiply(n),i!==void 0?(Bs.x=s*Ji.x-i*Ji.y,Bs.y=i*Ji.x+s*Ji.y):Bs.copy(Ji),a.copy(e),a.x+=Bs.x,a.y+=Bs.y,a.applyMatrix4($h)}const yc=new w,Mc=new et,Sc=new et,ff=new w,Tc=new Ne,Dr=new w,Ya=new Dn,bc=new Ne,ja=new hr;class pf extends de{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jl,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dr),this.boundingBox.expandByPoint(Dr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dr),this.boundingSphere.expandByPoint(Dr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),e.ray.intersectsSphere(Ya)!==!1&&(bc.copy(i).invert(),ja.copy(e.ray).applyMatrix4(bc),!(this.boundingBox!==null&&ja.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ja)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Mc.fromBufferAttribute(i.attributes.skinIndex,e),Sc.fromBufferAttribute(i.attributes.skinWeight,e),yc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=Sc.getComponent(s);if(r!==0){const o=Mc.getComponent(s);Tc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ff.copy(yc).applyMatrix4(Tc),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Zh extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jh extends Ct{constructor(e=null,t=1,n=1,i,s,r,o,l,c=$t,h=$t,u,d){super(null,r,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ec=new Ne,mf=new Ne;class Tl{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const o=e[s]?e[s].matrixWorld:mf;Ec.multiplyMatrices(o,t[s]),Ec.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Tl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Jh(t,e,e,mn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Zh),this.bones.push(r),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Qo extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qi=new Ne,wc=new Ne,Nr=[],Ac=new In,gf=new Ne,Os=new de,ks=new Dn;class _f extends de{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Ac.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Ac)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),ks.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),e.ray.intersectsSphere(ks)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qi),wc.multiplyMatrices(n,Qi),Os.matrixWorld=wc,Os.raycast(e,Nr);for(let r=0,o=Nr.length;r<o;r++){const l=Nr[r];l.instanceId=s,l.object=this,t.push(l)}Nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jh(new Float32Array(i*this.count),i,this.count,pl,En));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ka=new w,xf=new w,vf=new Fe;class qn{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ka.subVectors(n,t).cross(xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ka),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vf.getNormalMatrix(e),i=this.coplanarPoint(Ka).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Dn,Ur=new w;class bl{constructor(e=new qn,t=new qn,n=new qn,i=new qn,s=new qn,r=new qn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){const n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],T=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-f,x-p).normalize(),n[1].setComponents(l+s,d+c,m+f,x+p).normalize(),n[2].setComponents(l+r,d+h,m+g,x+M).normalize(),n[3].setComponents(l-r,d-h,m-g,x-M).normalize(),n[4].setComponents(l-o,d-u,m-_,x-T).normalize(),t===jn)n[5].setComponents(l+o,d+u,m+_,x+T).normalize();else if(t===oa)n[5].setComponents(o,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ur.x=i.normal.x>0?e.max.x:e.min.x,Ur.y=i.normal.y>0?e.max.y:e.min.y,Ur.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ma extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new w,ca=new w,Rc=new Ne,zs=new hr,Br=new Dn,$a=new w,Cc=new w;class ga extends mt{constructor(e=new Dt,t=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)la.fromBufferAttribute(t,i-1),ca.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=la.distanceTo(ca);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=s,e.ray.intersectsSphere(Br)===!1)return;Rc.copy(i).invert(),zs.copy(e.ray).applyMatrix4(Rc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),M=h.getX(_+1),T=Fr(this,e,zs,l,p,M,_);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Fr(this,e,zs,l,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,m=g-1;_<m;_+=c){const p=Fr(this,e,zs,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Fr(this,e,zs,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fr(a,e,t,n,i,s,r){const o=a.geometry.attributes.position;if(la.fromBufferAttribute(o,i),ca.fromBufferAttribute(o,s),t.distanceSqToSegment(la,ca,$a,Cc)>n)return;$a.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo($a);if(!(c<e.near||c>e.far))return{distance:c,point:Cc.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const Pc=new w,Lc=new w;class Qh extends ga{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Pc.fromBufferAttribute(t,i),Lc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Pc.distanceTo(Lc);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yf extends ga{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class eu extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ic=new Ne,el=new hr,Or=new Dn,kr=new w;class Mf extends mt{constructor(e=new Dt,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=s,e.ray.intersectsSphere(Or)===!1)return;Ic.copy(i).invert(),el.copy(e.ray).applyMatrix4(Ic);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);kr.fromBufferAttribute(u,m),Dc(kr,m,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,_=f;g<_;g++)kr.fromBufferAttribute(u,g),Dc(kr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Dc(a,e,t,n,i,s,r){const o=el.distanceSqToPoint(a);if(o<t){const l=new w;el.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Ni extends Ct{constructor(e,t,n,i,s,r,o,l,c){super(e,t,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tu extends Ct{constructor(e,t,n,i,s,r,o,l,c,h=os){if(h!==os&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===os&&(n=Li),n===void 0&&h===_s&&(n=gs),super(null,i,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new ae:new w);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new w,i=[],s=[],r=[],o=new w,l=new Ne;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new w)}s[0]=new w,r[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ze(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ze(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class El extends Nn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sf extends El{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let a=0,e=0,t=0,n=0;function i(s,r,o,l){a=s,e=o,t=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,u){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,i(r,o,d,f)},calc:function(s){const r=s*s,o=r*s;return a+e*s+t*r+n*o}}}const zr=new w,Za=new wl,Ja=new wl,Qa=new wl;class Tf extends Nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){const n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(zr.subVectors(i[0],i[1]).add(i[0]),c=zr);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(zr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Za.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Qa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Za.calc(l),Ja.calc(l),Qa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Nc(a,e,t,n,i){const s=(n-e)*.5,r=(i-t)*.5,o=a*a,l=a*o;return(2*t-2*n+s+r)*l+(-3*t+3*n-2*s-r)*o+s*a+t}function bf(a,e){const t=1-a;return t*t*e}function Ef(a,e){return 2*(1-a)*a*e}function wf(a,e){return a*a*e}function Ys(a,e,t,n){return bf(a,e)+Ef(a,t)+wf(a,n)}function Af(a,e){const t=1-a;return t*t*t*e}function Rf(a,e){const t=1-a;return 3*t*t*a*e}function Cf(a,e){return 3*(1-a)*a*a*e}function Pf(a,e){return a*a*a*e}function js(a,e,t,n,i){return Af(a,e)+Rf(a,t)+Cf(a,n)+Pf(a,i)}class nu extends Nn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(js(e,i.x,s.x,r.x,o.x),js(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lf extends Nn{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){const n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(js(e,i.x,s.x,r.x,o.x),js(e,i.y,s.y,r.y,o.y),js(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class iu extends Nn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Nn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends Nn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ys(e,i.x,s.x,r.x),Ys(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Df extends Nn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ys(e,i.x,s.x,r.x),Ys(e,i.y,s.y,r.y),Ys(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Nc(o,l.x,c.x,h.x,u.x),Nc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Uc=Object.freeze({__proto__:null,ArcCurve:Sf,CatmullRomCurve3:Tf,CubicBezierCurve:nu,CubicBezierCurve3:Lf,EllipseCurve:El,LineCurve:iu,LineCurve3:If,QuadraticBezierCurve:su,QuadraticBezierCurve3:Df,SplineCurve:ru});class Nf extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Uc[i.type]().fromJSON(i))}return this}}class Bc extends Nf{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new iu(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new su(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){const o=new nu(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,r,o,l),this}absellipse(e,t,n,i,s,r,o,l){const c=new El(e,t,n,i,s,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class An extends Dt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function M(){const x=new w,C=new w;let R=0;const S=(t-e)/n;for(let P=0;P<=s;P++){const y=[],v=P/s,A=v*(t-e)+e;for(let D=0;D<=i;D++){const L=D/i,B=L*l+o,U=Math.sin(B),z=Math.cos(B);C.x=A*U,C.y=-v*n+m,C.z=A*z,u.push(C.x,C.y,C.z),x.set(U,S,z).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-v),y.push(g++)}_.push(y)}for(let P=0;P<i;P++)for(let y=0;y<s;y++){const v=_[y][P],A=_[y+1][P],D=_[y+1][P+1],L=_[y][P+1];(e>0||y!==0)&&(h.push(v,A,L),R+=3),(t>0||y!==s-1)&&(h.push(A,D,L),R+=3)}c.addGroup(p,R,0),p+=R}function T(x){const C=g,R=new ae,S=new w;let P=0;const y=x===!0?e:t,v=x===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const A=g;for(let D=0;D<=i;D++){const B=D/i*l+o,U=Math.cos(B),z=Math.sin(B);S.x=y*z,S.y=m*v,S.z=y*U,u.push(S.x,S.y,S.z),d.push(0,v,0),R.x=U*.5+.5,R.y=z*.5*v+.5,f.push(R.x,R.y),g++}for(let D=0;D<i;D++){const L=C+D,B=A+D;x===!0?h.push(B,B+1,L):h.push(B+1,B,L),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rr extends An{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new rr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _a extends Dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];o(i),c(n),h(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const T=new w,x=new w,C=new w;for(let R=0;R<t.length;R+=3)f(t[R+0],T),f(t[R+1],x),f(t[R+2],C),l(T,x,C,M)}function l(M,T,x,C){const R=C+1,S=[];for(let P=0;P<=R;P++){S[P]=[];const y=M.clone().lerp(x,P/R),v=T.clone().lerp(x,P/R),A=R-P;for(let D=0;D<=A;D++)D===0&&P===R?S[P][D]=y:S[P][D]=y.clone().lerp(v,D/A)}for(let P=0;P<R;P++)for(let y=0;y<2*(R-P)-1;y++){const v=Math.floor(y/2);y%2===0?(d(S[P][v+1]),d(S[P+1][v]),d(S[P][v])):(d(S[P][v+1]),d(S[P+1][v+1]),d(S[P+1][v]))}}function c(M){const T=new w;for(let x=0;x<s.length;x+=3)T.x=s[x+0],T.y=s[x+1],T.z=s[x+2],T.normalize().multiplyScalar(M),s[x+0]=T.x,s[x+1]=T.y,s[x+2]=T.z}function h(){const M=new w;for(let T=0;T<s.length;T+=3){M.x=s[T+0],M.y=s[T+1],M.z=s[T+2];const x=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;r.push(x,1-C)}g(),u()}function u(){for(let M=0;M<r.length;M+=6){const T=r[M+0],x=r[M+2],C=r[M+4],R=Math.max(T,x,C),S=Math.min(T,x,C);R>.9&&S<.1&&(T<.2&&(r[M+0]+=1),x<.2&&(r[M+2]+=1),C<.2&&(r[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,T){const x=M*3;T.x=e[x+0],T.y=e[x+1],T.z=e[x+2]}function g(){const M=new w,T=new w,x=new w,C=new w,R=new ae,S=new ae,P=new ae;for(let y=0,v=0;y<s.length;y+=9,v+=6){M.set(s[y+0],s[y+1],s[y+2]),T.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),R.set(r[v+0],r[v+1]),S.set(r[v+2],r[v+3]),P.set(r[v+4],r[v+5]),C.copy(M).add(T).add(x).divideScalar(3);const A=m(C);_(R,v+0,M,A),_(S,v+2,T,A),_(P,v+4,x,A)}}function _(M,T,x,C){C<0&&M.x===1&&(r[T]=M.x-1),x.x===0&&x.z===0&&(r[T]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.vertices,e.indices,e.radius,e.details)}}class xa extends _a{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xa(e.radius,e.detail)}}const Hr=new w,Vr=new w,eo=new w,Gr=new on;class Uf extends Dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),s=Math.cos(ls*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:m,c:p}=Gr;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Gr.getNormal(eo),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const T=(M+1)%3,x=u[M],C=u[T],R=Gr[h[M]],S=Gr[h[T]],P=`${x}_${C}`,y=`${C}_${x}`;y in d&&d[y]?(eo.dot(d[y].normal)<=s&&(f.push(R.x,R.y,R.z),f.push(S.x,S.y,S.z)),d[y]=null):P in d||(d[P]={index0:c[M],index1:c[T],normal:eo.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Hr.fromBufferAttribute(o,_),Vr.fromBufferAttribute(o,m),f.push(Hr.x,Hr.y,Hr.z),f.push(Vr.x,Vr.y,Vr.z)}this.setAttribute("position",new gt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class au extends Bc{constructor(e){super(e),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Bc().fromJSON(i))}return this}}class Bf{static triangulate(e,t,n=2){const i=t&&t.length,s=i?t[0]*n:e.length;let r=ou(e,0,s,n,!0);const o=[];if(!r||r.next===r.prev)return o;let l,c,h,u,d,f,g;if(i&&(r=Hf(e,t,r,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let _=n;_<s;_+=n)d=e[_],f=e[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return ar(r,o,n,l,c,g,0),o}}function ou(a,e,t,n,i){let s,r;if(i===Jf(a,e,t,n)>0)for(s=e;s<t;s+=n)r=Fc(s,a[s],a[s+1],r);else for(s=t-n;s>=e;s-=n)r=Fc(s,a[s],a[s+1],r);return r&&va(r,r.next)&&(lr(r),r=r.next),r}function Di(a,e){if(!a)return a;e||(e=a);let t=a,n;do if(n=!1,!t.steiner&&(va(t,t.next)||vt(t.prev,t,t.next)===0)){if(lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ar(a,e,t,n,i,s,r){if(!a)return;!r&&s&&qf(a,n,i,s);let o=a,l,c;for(;a.prev!==a.next;){if(l=a.prev,c=a.next,s?Of(a,n,i,s):Ff(a)){e.push(l.i/t|0),e.push(a.i/t|0),e.push(c.i/t|0),lr(a),a=c.next,o=c.next;continue}if(a=c,a===o){r?r===1?(a=kf(Di(a),e,t),ar(a,e,t,n,i,s,2)):r===2&&zf(a,e,t,n,i,s):ar(Di(a),e,t,n,i,s,1);break}}}function Ff(a){const e=a.prev,t=a,n=a.next;if(vt(e,t,n)>=0)return!1;const i=e.x,s=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<r?i:r:s<r?s:r,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>r?i:r:s>r?s:r,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ss(i,o,s,l,r,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Of(a,e,t,n){const i=a.prev,s=a,r=a.next;if(vt(i,s,r)>=0)return!1;const o=i.x,l=s.x,c=r.x,h=i.y,u=s.y,d=r.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=tl(f,g,e,t,n),M=tl(_,m,e,t,n);let T=a.prevZ,x=a.nextZ;for(;T&&T.z>=p&&x&&x.z<=M;){if(T.x>=f&&T.x<=_&&T.y>=g&&T.y<=m&&T!==i&&T!==r&&ss(o,h,l,u,c,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&ss(o,h,l,u,c,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=_&&T.y>=g&&T.y<=m&&T!==i&&T!==r&&ss(o,h,l,u,c,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&ss(o,h,l,u,c,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kf(a,e,t){let n=a;do{const i=n.prev,s=n.next.next;!va(i,s)&&lu(i,n,n.next,s)&&or(i,s)&&or(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),lr(n),lr(n.next),n=a=s),n=n.next}while(n!==a);return Di(n)}function zf(a,e,t,n,i,s){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Kf(r,o)){let l=cu(r,o);r=Di(r,r.next),l=Di(l,l.next),ar(r,e,t,n,i,s,0),ar(l,e,t,n,i,s,0);return}o=o.next}r=r.next}while(r!==a)}function Hf(a,e,t,n){const i=[];let s,r,o,l,c;for(s=0,r=e.length;s<r;s++)o=e[s]*n,l=s<r-1?e[s+1]*n:a.length,c=ou(a,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(jf(c));for(i.sort(Vf),s=0;s<i.length;s++)t=Gf(i[s],t);return t}function Vf(a,e){return a.x-e.x}function Gf(a,e){const t=Wf(a,e);if(!t)return e;const n=cu(t,a);return Di(n,n.next),Di(t,t.next)}function Wf(a,e){let t=e,n=-1/0,i;const s=a.x,r=a.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&ss(r<c?s:n,r,l,c,r<c?n:s,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(s-t.x),or(t,a)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Xf(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function Xf(a,e){return vt(a.prev,a,e.prev)<0&&vt(e.next,a,a.next)<0}function qf(a,e,t,n){let i=a;do i.z===0&&(i.z=tl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Yf(i)}function Yf(a){let e,t,n,i,s,r,o,l,c=1;do{for(t=a,a=null,s=null,r=0;t;){for(r++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:a=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(r>1);return a}function tl(a,e,t,n,i){return a=(a-t)*i|0,e=(e-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function jf(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function ss(a,e,t,n,i,s,r,o){return(i-r)*(e-o)>=(a-r)*(s-o)&&(a-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(n-o)}function Kf(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!$f(a,e)&&(or(a,e)&&or(e,a)&&Zf(a,e)&&(vt(a.prev,a,e.prev)||vt(a,e.prev,e))||va(a,e)&&vt(a.prev,a,a.next)>0&&vt(e.prev,e,e.next)>0)}function vt(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function va(a,e){return a.x===e.x&&a.y===e.y}function lu(a,e,t,n){const i=Xr(vt(a,e,t)),s=Xr(vt(a,e,n)),r=Xr(vt(t,n,a)),o=Xr(vt(t,n,e));return!!(i!==s&&r!==o||i===0&&Wr(a,t,e)||s===0&&Wr(a,n,e)||r===0&&Wr(t,a,n)||o===0&&Wr(t,e,n))}function Wr(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function Xr(a){return a>0?1:a<0?-1:0}function $f(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&lu(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function or(a,e){return vt(a.prev,a,a.next)<0?vt(a,e,a.next)>=0&&vt(a,a.prev,e)>=0:vt(a,e,a.prev)<0||vt(a,a.next,e)<0}function Zf(a,e){let t=a,n=!1;const i=(a.x+e.x)/2,s=(a.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==a);return n}function cu(a,e){const t=new nl(a.i,a.x,a.y),n=new nl(e.i,e.x,e.y),i=a.next,s=e.prev;return a.next=e,e.prev=a,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Fc(a,e,t,n){const i=new nl(a,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lr(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function nl(a,e,t){this.i=a,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jf(a,e,t,n){let i=0;for(let s=e,r=t-n;s<t;s+=n)i+=(a[r]-a[s])*(a[s+1]+a[r+1]),r=s;return i}class Ks{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Ks.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Oc(e),kc(n,e);let r=e.length;t.forEach(Oc);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,kc(n,t[l]);const o=Bf.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Oc(a){const e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function kc(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}class Al extends _a{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Al(e.radius,e.detail)}}class mi extends Dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-r;for(let T=0;T<c;T++){const x=T*u-s;g.push(x,-M,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const T=M+c*p,x=M+c*(p+1),C=M+1+c*(p+1),R=M+1+c*p;f.push(T,x,R),f.push(x,C,R)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends Dt{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new w,g=new ae;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,T=M,x=M+n+1,C=M+n+2,R=M+1;o.push(T,x,R),o.push(x,C,R)}}this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rl extends Dt{constructor(e=new au([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],r=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new gt(i,3)),this.setAttribute("normal",new gt(s,3)),this.setAttribute("uv",new gt(r,2));function c(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;Ks.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Ks.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Ks.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];i.push(M.x,M.y,0),s.push(0,0,1),r.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],T=M[0]+u,x=M[1]+u,C=M[2]+u;n.push(T,x,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Qf(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const r=t[e.shapes[i]];n.push(r)}return new Rl(n,e.curveSegments)}}function Qf(a,e){if(e.shapes=[],Array.isArray(a))for(let t=0,n=a.length;t<n;t++){const i=a[t];e.shapes.push(i.uuid)}else e.shapes.push(a.uuid);return e}class Cl extends Dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new w,d=new w,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],T=p/n;let x=0;p===0&&r===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){const R=C/t;u.x=-e*Math.cos(i+R*s)*Math.sin(r+T*o),u.y=e*Math.cos(r+T*o),u.z=e*Math.sin(i+R*s)*Math.sin(r+T*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+x,1-T),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const T=h[p][M+1],x=h[p][M],C=h[p+1][M],R=h[p+1][M+1];(p!==0||r>0)&&f.push(T,x,R),(p!==n-1||l<Math.PI)&&f.push(x,C,R)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class At extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Un extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ep extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tp extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function qr(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function np(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function ip(a){function e(i,s){return a[i]-a[s]}const t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function zc(a,e,t){const n=a.length,i=new a.constructor(n);for(let s=0,r=0;r!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[r++]=a[o+l]}return i}function hu(a,e,t,n){let i=1,s=a[0];for(;s!==void 0&&s[n]===void 0;)s=a[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=a[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=a[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=a[i++];while(s!==void 0)}class ur{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class sp extends ur{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case $l:s=e,o=2*t-n;break;case Zl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:r=e,l=2*n-t;break;case Zl:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let C=0;C!==o;++C)s[C]=p*r[h+C]+M*r[c+C]+T*r[l+C]+x*r[u+C];return s}}class rp extends ur{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}}class ap extends ur{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Bn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&np(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,s=e.length-1;let r=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const u=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=tr;class ws extends Bn{constructor(e,t,n){super(e,t,n)}}ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=er;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;class uu extends Bn{}uu.prototype.ValueTypeName="color";class Ss extends Bn{}Ss.prototype.ValueTypeName="number";class op extends ur{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(s,0,r,c-o,r,c,l);return s}}class Ts extends Bn{InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}}Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends Bn{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=er;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class bs extends Bn{}bs.prototype.ValueTypeName="vector";class lp{constructor(e="",t=-1,n=[],i=hd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=gn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(hp(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(Bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=ip(l);l=zc(l,1,h),c=zc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new Ss(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];hu(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){const T=d[g];m.push(T.time),p.push(T.morphTarget===_?1:0)}i.push(new Ss(".morphTargetInfluence["+_+"]",m,p))}l=f.length*r}else{const f=".bones["+t[u].name+"]";n(bs,f+".position",d,"pos",i),n(Ts,f+".quaternion",d,"rot",i),n(bs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function cp(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return uu;case"quaternion":return Ts;case"bool":case"boolean":return ws;case"string":return As}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function hp(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=cp(a.type);if(a.times===void 0){const t=[],n=[];hu(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}const li={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class up{constructor(e,t,n){const i=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const dp=new up;class Rs{constructor(e){this.manager=e!==void 0?e:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gn={};class fp extends Error{constructor(e,t){super(e),this.response=t}}class du extends Rs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=li.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Gn[e]!==void 0){Gn[e].push({onLoad:t,onProgress:n,onError:i});return}Gn[e]=[],Gn[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Gn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){M();function M(){u.read().then(({done:T,value:x})=>{if(T)p.close();else{_+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let R=0,S=h.length;R<S;R++){const P=h[R];P.onProgress&&P.onProgress(C)}p.enqueue(x),M()}},T=>{p.error(T)})}}});return new Response(m)}else throw new fp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{li.add(e,c);const h=Gn[e];delete Gn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Gn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class pp extends Rs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=li.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const o=nr("img");function l(){h(),li.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class mp extends Rs{constructor(e){super(e)}load(e,t,n,i){const s=new Ct,r=new pp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ya extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fu extends ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const to=new Ne,Hc=new w,Vc=new w;class Pl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),to.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gp extends Pl{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class _p extends ya{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new gp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Gc=new Ne,Hs=new w,no=new w;class xp extends Pl{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hs),no.copy(n.position),no.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(no),n.updateMatrixWorld(),i.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc)}}class Ma extends ya{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ll extends Yh{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vp extends Pl{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Il extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new vp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $s{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class yp extends Rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=li.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),li.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});li.add(e,l),s.manager.itemStart(e)}}class Mp extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Sp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Wc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Wc(){return performance.now()}const Dl="\\[\\]\\.:\\/",Tp=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",bp="[^"+Dl.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",Nl),wp=/(WCOD+)?/.source.replace("WCOD",bp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Cp=new RegExp("^"+Ep+wp+Ap+Rp+"$"),Pp=["material","materials","bones","map"];class Lp{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){const t=Cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Pp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const o=s[r];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Lp;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Xc=new Ne;class pu{constructor(e,t,n=0,i=1/0){this.ray=new hr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return il(e,this,n,t),n.sort(qc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)il(e[i],this,n,t);return n.sort(qc),n}}function qc(a,e){return a.distance-e.distance}function il(a,e,t,n){let i=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)il(s[r],e,t,!0)}}function Yc(a,e,t,n){const i=Ip(n);switch(t){case Ih:return a*e;case Nh:return a*e;case Uh:return a*e*2;case pl:return a*e/i.components*i.byteLength;case ml:return a*e/i.components*i.byteLength;case Bh:return a*e*2/i.components*i.byteLength;case gl:return a*e*2/i.components*i.byteLength;case Dh:return a*e*3/i.components*i.byteLength;case mn:return a*e*4/i.components*i.byteLength;case _l:return a*e*4/i.components*i.byteLength;case Jr:case Qr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case wo:case Ro:return Math.max(a,16)*Math.max(e,8)/4;case Eo:case Ao:return Math.max(a,8)*Math.max(e,8)/2;case Co:case Po:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case na:case qo:case Yo:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Fh:case jo:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Ko:case $o:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(a){switch(a){case Zn:case Ch:return{byteLength:1,components:1};case Qs:case Ph:case cr:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Li:case ul:case En:return{byteLength:4,components:1};case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mu(){let a=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function Dp(a){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,o),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];a.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,a0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Bp,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:kp,aomap_fragment:zp,aomap_pars_fragment:Hp,batching_pars_vertex:Vp,batching_vertex:Gp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Qp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:wm,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:bm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Im,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:km,map_fragment:zm,map_pars_fragment:Hm,map_particle_fragment:Vm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:jm,morphtarget_pars_vertex:Km,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:_g,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:yg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:bg,tonemapping_fragment:Eg,tonemapping_pars_fragment:wg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Ig,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Bg,cube_vert:Fg,cube_frag:Og,depth_vert:kg,depth_frag:zg,distanceRGBA_vert:Hg,distanceRGBA_frag:Vg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:jg,meshlambert_vert:Kg,meshlambert_frag:$g,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:Qg,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:d0},re={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Cn={basic:{uniforms:Xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Xt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Xt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Xt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Xt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Xt([re.points,re.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Xt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Xt([re.common,re.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Xt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Xt([re.sprite,re.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Xt([re.common,re.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Xt([re.lights,re.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Cn.physical={uniforms:Xt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Yr={r:0,b:0,g:0},Si=new Ln,f0=new Ne;function p0(a,e,t,n,i,s,r){const o=new Ce(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function _(T){let x=!1;const C=g(T);C===null?p(o,l):C&&C.isColor&&(p(C,1),x=!0);const R=a.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(T,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===pa)?(h===void 0&&(h=new de(new Tt(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:vs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Si.copy(x.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(Si)),h.material.toneMapped=je.getTransfer(C.colorSpace)!==lt,(u!==C||d!==C.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=a.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new de(new mi(2,2),new pi({name:"BackgroundMaterial",uniforms:vs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=je.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=a.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,x){T.getRGB(Yr,qh(a)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,x,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,x=1){o.set(T),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:_,addToRenderList:m,dispose:M}}function m0(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function o(v,A,D,L,B){let U=!1;const z=u(L,D,A);s!==z&&(s=z,c(s.object)),U=f(v,L,D,B),U&&g(v,L,D,B),B!==null&&e.update(B,a.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,x(v,A,D,L),B!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return a.createVertexArray()}function c(v){return a.bindVertexArray(v)}function h(v){return a.deleteVertexArray(v)}function u(v,A,D){const L=D.wireframe===!0;let B=n[v.id];B===void 0&&(B={},n[v.id]=B);let U=B[A.id];U===void 0&&(U={},B[A.id]=U);let z=U[L];return z===void 0&&(z=d(l()),U[L]=z),z}function d(v){const A=[],D=[],L=[];for(let B=0;B<t;B++)A[B]=0,D[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:L,object:v,attributes:{},index:null}}function f(v,A,D,L){const B=s.attributes,U=A.attributes;let z=0;const W=D.getAttributes();for(const O in W)if(W[O].location>=0){const Y=B[O];let fe=U[O];if(fe===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),Y===void 0||Y.attribute!==fe||fe&&Y.data!==fe.data)return!0;z++}return s.attributesNum!==z||s.index!==L}function g(v,A,D,L){const B={},U=A.attributes;let z=0;const W=D.getAttributes();for(const O in W)if(W[O].location>=0){let Y=U[O];Y===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor));const fe={};fe.attribute=Y,Y&&Y.data&&(fe.data=Y.data),B[O]=fe,z++}s.attributes=B,s.attributesNum=z,s.index=L}function _(){const v=s.newAttributes;for(let A=0,D=v.length;A<D;A++)v[A]=0}function m(v){p(v,0)}function p(v,A){const D=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;D[v]=1,L[v]===0&&(a.enableVertexAttribArray(v),L[v]=1),B[v]!==A&&(a.vertexAttribDivisor(v,A),B[v]=A)}function M(){const v=s.newAttributes,A=s.enabledAttributes;for(let D=0,L=A.length;D<L;D++)A[D]!==v[D]&&(a.disableVertexAttribArray(D),A[D]=0)}function T(v,A,D,L,B,U,z){z===!0?a.vertexAttribIPointer(v,A,D,B,U):a.vertexAttribPointer(v,A,D,L,B,U)}function x(v,A,D,L){_();const B=L.attributes,U=D.getAttributes(),z=A.defaultAttributeValues;for(const W in U){const O=U[W];if(O.location>=0){let $=B[W];if($===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){const Y=$.normalized,fe=$.itemSize,Ae=e.get($);if(Ae===void 0)continue;const Ze=Ae.buffer,K=Ae.type,se=Ae.bytesPerElement,ye=K===a.INT||K===a.UNSIGNED_INT||$.gpuType===ul;if($.isInterleavedBufferAttribute){const ce=$.data,Re=ce.stride,Qe=$.offset;if(ce.isInstancedInterleavedBuffer){for(let Le=0;Le<O.locationSize;Le++)p(O.location+Le,ce.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<O.locationSize;Le++)m(O.location+Le);a.bindBuffer(a.ARRAY_BUFFER,Ze);for(let Le=0;Le<O.locationSize;Le++)T(O.location+Le,fe/O.locationSize,K,Y,Re*se,(Qe+fe/O.locationSize*Le)*se,ye)}else{if($.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)p(O.location+ce,$.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce);a.bindBuffer(a.ARRAY_BUFFER,Ze);for(let ce=0;ce<O.locationSize;ce++)T(O.location+ce,fe/O.locationSize,K,Y,fe*se,fe/O.locationSize*ce*se,ye)}}else if(z!==void 0){const Y=z[W];if(Y!==void 0)switch(Y.length){case 2:a.vertexAttrib2fv(O.location,Y);break;case 3:a.vertexAttrib3fv(O.location,Y);break;case 4:a.vertexAttrib4fv(O.location,Y);break;default:a.vertexAttrib1fv(O.location,Y)}}}}M()}function C(){P();for(const v in n){const A=n[v];for(const D in A){const L=A[D];for(const B in L)h(L[B].object),delete L[B];delete A[D]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;const A=n[v.id];for(const D in A){const L=A[D];for(const B in L)h(L[B].object),delete L[B];delete A[D]}delete n[v.id]}function S(v){for(const A in n){const D=n[A];if(D[v.id]===void 0)continue;const L=D[v.id];for(const B in L)h(L[B].object),delete L[B];delete D[v.id]}}function P(){y(),r=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function g0(a,e,t){let n;function i(c){n=c}function s(c,h){a.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(a.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _0(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){return!(S!==mn&&n.convert(S)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const P=S===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Zn&&n.convert(S)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==En&&!P)}function l(S){if(S==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),T=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:C,maxSamples:R}}function x0(a){const e=this;let t=null,n=0,i=!1,s=!1;const r=new qn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=a.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,T=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,T,f);for(let C=0;C!==T;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,x=f;T!==_;++T,x+=4)r.copy(u[T]).applyMatrix4(M,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function v0(a){let e=new WeakMap;function t(r,o){return o===To?r.mapping=fs:o===bo&&(r.mapping=ps),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===To||o===bo)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new uf(l.height);return c.fromEquirectangularTexture(a,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const rs=4,jc=[.125,.215,.35,.446,.526,.582],Ri=20,io=new Ll,Kc=new Ce;let so=null,ro=0,ao=0,oo=!1;const wi=(1+Math.sqrt(5))/2,es=1/wi,$c=[new w(-wi,es,0),new w(wi,es,0),new w(-es,0,wi),new w(es,0,wi),new w(0,wi,-es),new w(0,wi,es),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],y0=new w;class ha{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:r=256,position:o=y0}=s;so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ro,ao),this._renderer.xr.enabled=oo,e.scissorTest=!1,jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:cr,format:mn,colorSpace:Jt,depthBuffer:!1},i=Zc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M0(s)),this._blurMaterial=S0(s,e,t)}return i}_compileMaterial(e){const t=new de(this._lodPlanes[0],e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,n,i,s){const l=new kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kc),u.toneMapping=fi,u.autoClear=!1;const g=new ct({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),_=new de(new Tt,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Kc),m=!0);for(let M=0;M<6;M++){const T=M%3;T===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):T===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const x=this._cubeSize;jr(i,T*x,M>2?x:0,x,x),u.setRenderTarget(i),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===fs||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new de(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;jr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,io)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$c[(i-s-1)%$c.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new de(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let M=0;for(let S=0;S<Ri;++S){const P=S/_,y=Math.exp(-P*P/2);p.push(y),S===0?M+=y:S<m&&(M+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const x=this._sizeLods[i],C=3*x*(i>T-rs?i-T+rs:0),R=4*(this._cubeSize-x);jr(t,C,R,3*x,2*x),l.setRenderTarget(t),l.render(u,io)}}function M0(a){const e=[],t=[],n=[];let i=a;const s=a-rs+1+jc.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>a-rs?l=jc[r-a+rs-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),T=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let R=0;R<f;R++){const S=R%3*2/3-1,P=R>2?0:-1,y=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];M.set(y,_*g*R),T.set(d,m*g*R);const v=[R,R,R,R,R,R];x.set(v,p*g*R)}const C=new Dt;C.setAttribute("position",new Zt(M,_)),C.setAttribute("uv",new Zt(T,m)),C.setAttribute("faceIndex",new Zt(x,p)),e.push(C),i>rs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zc(a,e,t){const n=new Ii(a,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function S0(a,e,t){const n=new Float32Array(Ri),i=new w(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Jc(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Qc(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function T0(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===To||l===bo,h=l===fs||l===ps;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ha(a)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ha(a)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function b0(a){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ei("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function E0(a,e,t,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],a.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let T=0,x=M.length;T<x;T+=3){const C=M[T+0],R=M[T+1],S=M[T+2];d.push(C,R,R,S,S,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let T=0,x=M.length/3-1;T<x;T+=3){const C=T+0,R=T+1,S=T+2;d.push(C,R,R,S,S,C)}}else return;const m=new(Hh(d)?Xh:Wh)(d,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function w0(a,e,t){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){a.drawElements(n,f,s,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(a.drawElementsInstanced(n,f,s,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A0(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R0(a,e,t){const n=new WeakMap,i=new et;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let C=o.attributes.position.count*x,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const S=new Float32Array(C*R*4*u),P=new Vh(S,C,R,u);P.type=En,P.needsUpdate=!0;const y=x*4;for(let A=0;A<u;A++){const D=p[A],L=M[A],B=T[A],U=C*R*4*A;for(let z=0;z<D.count;z++){const W=z*y;g===!0&&(i.fromBufferAttribute(D,z),S[U+W+0]=i.x,S[U+W+1]=i.y,S[U+W+2]=i.z,S[U+W+3]=0),_===!0&&(i.fromBufferAttribute(L,z),S[U+W+4]=i.x,S[U+W+5]=i.y,S[U+W+6]=i.z,S[U+W+7]=0),m===!0&&(i.fromBufferAttribute(B,z),S[U+W+8]=i.x,S[U+W+9]=i.y,S[U+W+10]=i.z,S[U+W+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new ae(C,R)},n.set(o,d),o.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",_),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function C0(a,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const gu=new Ct,eh=new tu(1,1),_u=new Vh,xu=new Yd,vu=new jh,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Cs(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let s=th[i];if(s===void 0&&(s=new Float32Array(i),th[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function Pt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Lt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Sa(a,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function P0(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function L0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2fv(this.addr,e),Lt(t,e)}}function I0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;a.uniform3fv(this.addr,e),Lt(t,e)}}function D0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4fv(this.addr,e),Lt(t,e)}}function N0(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;rh.set(n),a.uniformMatrix2fv(this.addr,!1,rh),Lt(t,n)}}function U0(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;sh.set(n),a.uniformMatrix3fv(this.addr,!1,sh),Lt(t,n)}}function B0(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;ih.set(n),a.uniformMatrix4fv(this.addr,!1,ih),Lt(t,n)}}function F0(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function O0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2iv(this.addr,e),Lt(t,e)}}function k0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;a.uniform3iv(this.addr,e),Lt(t,e)}}function z0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4iv(this.addr,e),Lt(t,e)}}function H0(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function V0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;a.uniform2uiv(this.addr,e),Lt(t,e)}}function G0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;a.uniform3uiv(this.addr,e),Lt(t,e)}}function W0(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;a.uniform4uiv(this.addr,e),Lt(t,e)}}function X0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(eh.compareFunction=zh,s=eh):s=gu,t.setTexture2D(e||s,i)}function q0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||xu,i)}function Y0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vu,i)}function j0(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_u,i)}function K0(a){switch(a){case 5126:return P0;case 35664:return L0;case 35665:return I0;case 35666:return D0;case 35674:return N0;case 35675:return U0;case 35676:return B0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return k0;case 35669:case 35673:return z0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return j0}}function $0(a,e){a.uniform1fv(this.addr,e)}function Z0(a,e){const t=Cs(e,this.size,2);a.uniform2fv(this.addr,t)}function J0(a,e){const t=Cs(e,this.size,3);a.uniform3fv(this.addr,t)}function Q0(a,e){const t=Cs(e,this.size,4);a.uniform4fv(this.addr,t)}function e_(a,e){const t=Cs(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function t_(a,e){const t=Cs(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function n_(a,e){const t=Cs(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function i_(a,e){a.uniform1iv(this.addr,e)}function s_(a,e){a.uniform2iv(this.addr,e)}function r_(a,e){a.uniform3iv(this.addr,e)}function a_(a,e){a.uniform4iv(this.addr,e)}function o_(a,e){a.uniform1uiv(this.addr,e)}function l_(a,e){a.uniform2uiv(this.addr,e)}function c_(a,e){a.uniform3uiv(this.addr,e)}function h_(a,e){a.uniform4uiv(this.addr,e)}function u_(a,e,t){const n=this.cache,i=e.length,s=Sa(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),Lt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||gu,s[r])}function d_(a,e,t){const n=this.cache,i=e.length,s=Sa(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),Lt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||xu,s[r])}function f_(a,e,t){const n=this.cache,i=e.length,s=Sa(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),Lt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||vu,s[r])}function p_(a,e,t){const n=this.cache,i=e.length,s=Sa(t,i);Pt(n,s)||(a.uniform1iv(this.addr,s),Lt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||_u,s[r])}function m_(a){switch(a){case 5126:return $0;case 35664:return Z0;case 35665:return J0;case 35666:return Q0;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}class g_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K0(t.type)}}class __{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}}class x_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function ah(a,e){a.seq.push(e),a.map[e.id]=e}function v_(a,e,t){const n=a.name,i=n.length;for(lo.lastIndex=0;;){const s=lo.exec(n),r=lo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){ah(t,c===void 0?new g_(o,a,e):new __(o,a,e));break}else{let u=t.map[o];u===void 0&&(u=new x_(o),ah(t,u)),t=u}}}class ia{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);v_(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function oh(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const y_=37297;let M_=0;function S_(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const lh=new Fe;function T_(a){je._getMatrix(lh,je.workingColorSpace,a);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(a)){case aa:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function ch(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+S_(a.getShaderSource(e),r)}else return i}function b_(a,e){const t=T_(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E_(a,e){let t;switch(e){case id:t="Linear";break;case sd:t="Reinhard";break;case rd:t="Cineon";break;case hl:t="ACESFilmic";break;case od:t="AgX";break;case ld:t="Neutral";break;case ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kr=new w;function w_(){je.getLuminanceCoefficients(Kr);const a=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function R_(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(e,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function Xs(a){return a!==""}function hh(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(a){return a.replace(P_,I_)}const L_=new Map;function I_(a,e){let t=ke[e];if(t===void 0){const n=L_.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sl(t)}const D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(a){return a.replace(D_,N_)}function N_(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fh(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U_(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Eh?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function B_(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F_(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function O_(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case wh:e="ENVMAP_BLENDING_MULTIPLY";break;case td:e="ENVMAP_BLENDING_MIX";break;case nd:e="ENVMAP_BLENDING_ADD";break}return e}function k_(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z_(a,e,t,n){const i=a.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=U_(t),c=B_(t),h=F_(t),u=O_(t),d=k_(t),f=A_(t),g=R_(s),_=i.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?ke.tonemapping_pars_fragment:"",t.toneMapping!==fi?E_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),w_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),r=sl(r),r=hh(r,t),r=uh(r,t),o=sl(o),o=hh(o,t),o=uh(o,t),r=dh(r),o=dh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=M+m+r,x=M+p+o,C=oh(i,i.VERTEX_SHADER,T),R=oh(i,i.FRAGMENT_SHADER,x);i.attachShader(_,C),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(A){if(a.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),L=i.getShaderInfoLog(C).trim(),B=i.getShaderInfoLog(R).trim();let U=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(U=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,_,C,R);else{const W=ch(i,C,"vertex"),O=ch(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+W+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||B==="")&&(z=!1);z&&(A.diagnostics={runnable:U,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(C),i.deleteShader(R),P=new ia(i,_),y=C_(i,_)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,y_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}let H_=0;class V_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new G_(e),t.set(e,n)),n}}class G_{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}}function W_(a,e,t,n,i,s,r){const o=new yl,l=new V_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,A,D,L){const B=D.fog,U=L.geometry,z=y.isMeshStandardMaterial?D.environment:null,W=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),O=W&&W.mapping===pa?W.image.height:null,$=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,fe=Y!==void 0?Y.length:0;let Ae=0;U.morphAttributes.position!==void 0&&(Ae=1),U.morphAttributes.normal!==void 0&&(Ae=2),U.morphAttributes.color!==void 0&&(Ae=3);let Ze,K,se,ye;if($){const st=Cn[$];Ze=st.vertexShader,K=st.fragmentShader}else Ze=y.vertexShader,K=y.fragmentShader,l.update(y),se=l.getVertexShaderID(y),ye=l.getFragmentShaderID(y);const ce=a.getRenderTarget(),Re=a.state.buffers.depth.getReversed(),Qe=L.isInstancedMesh===!0,Le=L.isBatchedMesh===!0,St=!!y.map,xt=!!y.matcap,We=!!W,N=!!y.aoMap,hn=!!y.lightMap,Xe=!!y.bumpMap,qe=!!y.normalMap,Te=!!y.displacementMap,pt=!!y.emissiveMap,Se=!!y.metalnessMap,I=!!y.roughnessMap,b=y.anisotropy>0,V=y.clearcoat>0,Z=y.dispersion>0,ee=y.iridescence>0,j=y.sheen>0,Me=y.transmission>0,he=b&&!!y.anisotropyMap,ge=V&&!!y.clearcoatMap,Ke=V&&!!y.clearcoatNormalMap,ne=V&&!!y.clearcoatRoughnessMap,_e=ee&&!!y.iridescenceMap,Pe=ee&&!!y.iridescenceThicknessMap,Ie=j&&!!y.sheenColorMap,xe=j&&!!y.sheenRoughnessMap,Ye=!!y.specularMap,Oe=!!y.specularColorMap,ut=!!y.specularIntensityMap,F=Me&&!!y.transmissionMap,oe=Me&&!!y.thicknessMap,q=!!y.gradientMap,J=!!y.alphaMap,pe=y.alphaTest>0,ue=!!y.alphaHash,Be=!!y.extensions;let yt=fi;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(yt=a.toneMapping);const Ut={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Ze,fragmentShader:K,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Le,batchingColor:Le&&L._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&L.instanceColor!==null,instancingMorph:Qe&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?a.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Jt,alphaToCoverage:!!y.alphaToCoverage,map:St,matcap:xt,envMap:We,envMapMode:We&&W.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:hn,bumpMap:Xe,normalMap:qe,displacementMap:d&&Te,emissiveMap:pt,normalMapObjectSpace:qe&&y.normalMapType===pd,normalMapTangentSpace:qe&&y.normalMapType===kh,metalnessMap:Se,roughnessMap:I,anisotropy:b,anisotropyMap:he,clearcoat:V,clearcoatMap:ge,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:ee,iridescenceMap:_e,iridescenceThicknessMap:Pe,sheen:j,sheenColorMap:Ie,sheenRoughnessMap:xe,specularMap:Ye,specularColorMap:Oe,specularIntensityMap:ut,transmission:Me,transmissionMap:F,thicknessMap:oe,gradientMap:q,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:ue,combine:y.combine,mapUv:St&&_(y.map.channel),aoMapUv:N&&_(y.aoMap.channel),lightMapUv:hn&&_(y.lightMap.channel),bumpMapUv:Xe&&_(y.bumpMap.channel),normalMapUv:qe&&_(y.normalMap.channel),displacementMapUv:Te&&_(y.displacementMap.channel),emissiveMapUv:pt&&_(y.emissiveMap.channel),metalnessMapUv:Se&&_(y.metalnessMap.channel),roughnessMapUv:I&&_(y.roughnessMap.channel),anisotropyMapUv:he&&_(y.anisotropyMap.channel),clearcoatMapUv:ge&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(y.sheenRoughnessMap.channel),specularMapUv:Ye&&_(y.specularMap.channel),specularColorMapUv:Oe&&_(y.specularColorMap.channel),specularIntensityMapUv:ut&&_(y.specularIntensityMap.channel),transmissionMapUv:F&&_(y.transmissionMap.channel),thicknessMapUv:oe&&_(y.thicknessMap.channel),alphaMapUv:J&&_(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(qe||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(St||J),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:a.shadowMap.enabled&&A.length>0,shadowMapType:a.shadowMap.type,toneMapping:yt,decodeVideoTexture:St&&y.map.isVideoTexture===!0&&je.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:pt&&y.emissiveMap.isVideoTexture===!0&&je.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zt,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)v.push(A),v.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(v,y),T(v,y),v.push(a.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function T(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const v=g[y.type];let A;if(v){const D=Cn[v];A=of.clone(D.uniforms)}else A=y.uniforms;return A}function C(y,v){let A;for(let D=0,L=h.length;D<L;D++){const B=h[D];if(B.cacheKey===v){A=B,++A.usedTimes;break}}return A===void 0&&(A=new z_(a,v,y,s),h.push(A)),A}function R(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function S(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:R,releaseShaderCache:S,programs:h,dispose:P}}function X_(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function q_(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function ph(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function mh(){const a=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,g,_,m){let p=a[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},a[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){const p=r(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=r(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||q_),n.length>1&&n.sort(d||ph),i.length>1&&i.sort(d||ph)}function h(){for(let u=e,d=a.length;u<d;u++){const f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Y_(){let a=new WeakMap;function e(n,i){const s=a.get(n);let r;return s===void 0?(r=new mh,a.set(n,[r])):i>=s.length?(r=new mh,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function j_(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ce};break;case"SpotLight":t={position:new w,direction:new w,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new w,halfWidth:new w,halfHeight:new w};break}return a[e.id]=t,t}}}function K_(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let $_=0;function Z_(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function J_(a){const e=new j_,t=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const i=new w,s=new Ne,r=new Ne;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,T=0,x=0,C=0,R=0,S=0;c.sort(Z_);for(let y=0,v=c.length;y<v;y++){const A=c[y],D=A.color,L=A.intensity,B=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],L);S++}else if(A.isDirectionalLight){const z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const W=A.shadow,O=t.get(A);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=A.shadow.matrix,M++}n.directional[f]=z,f++}else if(A.isSpotLight){const z=e.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(D).multiplyScalar(L),z.distance=B,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[_]=z;const W=A.shadow;if(A.map&&(n.spotLightMap[C]=A.map,C++,W.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,A.castShadow){const O=t.get(A);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=U,x++}_++}else if(A.isRectAreaLight){const z=e.get(A);z.color.copy(D).multiplyScalar(L),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=z,m++}else if(A.isPointLight){const z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const W=A.shadow,O=t.get(A);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=A.shadow.matrix,T++}n.point[g]=z,g++}else if(A.isHemisphereLight){const z=e.get(A);z.skyColor.copy(A.color).multiplyScalar(L),z.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=z,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==C||P.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=C,P.numLightProbes=S,n.version=$_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const T=c[p];if(T.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(T.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(T.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(T.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function gh(a){const e=new J_(a),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Q_(a){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let o;return r===void 0?(o=new gh(a),e.set(i,[o])):s>=r.length?(o=new gh(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function nx(a,e,t){let n=new bl;const i=new ae,s=new ae,r=new et,o=new ep({depthPacking:fd}),l=new tp,c={},h=t.maxTextureSize,u={[$n]:Kt,[Kt]:$n,[zt]:zt},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ex,fragmentShader:tx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new de(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(R,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const y=a.getRenderTarget(),v=a.getActiveCubeFace(),A=a.getActiveMipmapLevel(),D=a.state;D.setBlending(di),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==Wn&&this.type===Wn,B=p===Wn&&this.type!==Wn;for(let U=0,z=R.length;U<z;U++){const W=R[U],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const $=O.getFrameExtents();if(i.multiply($),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,O.mapSize.y=s.y)),O.map===null||L===!0||B===!0){const fe=this.type!==Wn?{minFilter:$t,magFilter:$t}:{};O.map!==null&&O.map.dispose(),O.map=new Ii(i.x,i.y,fe),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}a.setRenderTarget(O.map),a.clear();const Y=O.getViewportCount();for(let fe=0;fe<Y;fe++){const Ae=O.getViewport(fe);r.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),D.viewport(r),O.updateMatrices(W,fe),n=O.getFrustum(),x(S,P,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===Wn&&M(O,P),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(y,v,A)};function M(R,S){const P=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ii(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,a.setRenderTarget(R.mapPass),a.clear(),a.renderBufferDirect(S,null,P,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,a.setRenderTarget(R.map),a.clear(),a.renderBufferDirect(S,null,P,f,_,null)}function T(R,S,P,y){let v=null;const A=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)v=A;else if(v=P.isPointLight===!0?l:o,a.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const D=v.uuid,L=S.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let U=B[L];U===void 0&&(U=v.clone(),B[L]=U,S.addEventListener("dispose",C)),v=U}if(v.visible=S.visible,v.wireframe=S.wireframe,y===Wn?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=a.properties.get(v);D.light=P}return v}function x(R,S,P,y,v){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const L=e.update(R),B=R.material;if(Array.isArray(B)){const U=L.groups;for(let z=0,W=U.length;z<W;z++){const O=U[z],$=B[O.materialIndex];if($&&$.visible){const Y=T(R,$,y,v);R.onBeforeShadow(a,R,S,P,L,Y,O),a.renderBufferDirect(P,null,L,Y,R,O),R.onAfterShadow(a,R,S,P,L,Y,O)}}}else if(B.visible){const U=T(R,B,y,v);R.onBeforeShadow(a,R,S,P,L,U,null),a.renderBufferDirect(P,null,L,U,R,null),R.onAfterShadow(a,R,S,P,L,U,null)}}const D=R.children;for(let L=0,B=D.length;L<B;L++)x(D[L],S,P,y,v)}function C(R){R.target.removeEventListener("dispose",C);for(const P in c){const y=c[P],v=R.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const ix={[go]:_o,[xo]:Mo,[vo]:So,[ds]:yo,[_o]:go,[Mo]:xo,[So]:vo,[yo]:ds};function sx(a,e){function t(){let F=!1;const oe=new et;let q=null;const J=new et(0,0,0,0);return{setMask:function(pe){q!==pe&&!F&&(a.colorMask(pe,pe,pe,pe),q=pe)},setLocked:function(pe){F=pe},setClear:function(pe,ue,Be,yt,Ut){Ut===!0&&(pe*=yt,ue*=yt,Be*=yt),oe.set(pe,ue,Be,yt),J.equals(oe)===!1&&(a.clearColor(pe,ue,Be,yt),J.copy(oe))},reset:function(){F=!1,q=null,J.set(-1,0,0,0)}}}function n(){let F=!1,oe=!1,q=null,J=null,pe=null;return{setReversed:function(ue){if(oe!==ue){const Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const yt=pe;pe=null,this.setClear(yt)}oe=ue},getReversed:function(){return oe},setTest:function(ue){ue?ce(a.DEPTH_TEST):Re(a.DEPTH_TEST)},setMask:function(ue){q!==ue&&!F&&(a.depthMask(ue),q=ue)},setFunc:function(ue){if(oe&&(ue=ix[ue]),J!==ue){switch(ue){case go:a.depthFunc(a.NEVER);break;case _o:a.depthFunc(a.ALWAYS);break;case xo:a.depthFunc(a.LESS);break;case ds:a.depthFunc(a.LEQUAL);break;case vo:a.depthFunc(a.EQUAL);break;case yo:a.depthFunc(a.GEQUAL);break;case Mo:a.depthFunc(a.GREATER);break;case So:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=ue}},setLocked:function(ue){F=ue},setClear:function(ue){pe!==ue&&(oe&&(ue=1-ue),a.clearDepth(ue),pe=ue)},reset:function(){F=!1,q=null,J=null,pe=null,oe=!1}}}function i(){let F=!1,oe=null,q=null,J=null,pe=null,ue=null,Be=null,yt=null,Ut=null;return{setTest:function(st){F||(st?ce(a.STENCIL_TEST):Re(a.STENCIL_TEST))},setMask:function(st){oe!==st&&!F&&(a.stencilMask(st),oe=st)},setFunc:function(st,_n,Fn){(q!==st||J!==_n||pe!==Fn)&&(a.stencilFunc(st,_n,Fn),q=st,J=_n,pe=Fn)},setOp:function(st,_n,Fn){(ue!==st||Be!==_n||yt!==Fn)&&(a.stencilOp(st,_n,Fn),ue=st,Be=_n,yt=Fn)},setLocked:function(st){F=st},setClear:function(st){Ut!==st&&(a.clearStencil(st),Ut=st)},reset:function(){F=!1,oe=null,q=null,J=null,pe=null,ue=null,Be=null,yt=null,Ut=null}}}const s=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,T=null,x=null,C=null,R=null,S=new Ce(0,0,0),P=0,y=!1,v=null,A=null,D=null,L=null,B=null;const U=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const O=a.getParameter(a.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=W>=2);let $=null,Y={};const fe=a.getParameter(a.SCISSOR_BOX),Ae=a.getParameter(a.VIEWPORT),Ze=new et().fromArray(fe),K=new et().fromArray(Ae);function se(F,oe,q,J){const pe=new Uint8Array(4),ue=a.createTexture();a.bindTexture(F,ue),a.texParameteri(F,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(F,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Be=0;Be<q;Be++)F===a.TEXTURE_3D||F===a.TEXTURE_2D_ARRAY?a.texImage3D(oe,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,pe):a.texImage2D(oe+Be,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,pe);return ue}const ye={};ye[a.TEXTURE_2D]=se(a.TEXTURE_2D,a.TEXTURE_2D,1),ye[a.TEXTURE_CUBE_MAP]=se(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[a.TEXTURE_2D_ARRAY]=se(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ye[a.TEXTURE_3D]=se(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(a.DEPTH_TEST),r.setFunc(ds),Xe(!1),qe(Xl),ce(a.CULL_FACE),N(di);function ce(F){h[F]!==!0&&(a.enable(F),h[F]=!0)}function Re(F){h[F]!==!1&&(a.disable(F),h[F]=!1)}function Qe(F,oe){return u[F]!==oe?(a.bindFramebuffer(F,oe),u[F]=oe,F===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=oe),F===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=oe),!0):!1}function Le(F,oe){let q=f,J=!1;if(F){q=d.get(oe),q===void 0&&(q=[],d.set(oe,q));const pe=F.textures;if(q.length!==pe.length||q[0]!==a.COLOR_ATTACHMENT0){for(let ue=0,Be=pe.length;ue<Be;ue++)q[ue]=a.COLOR_ATTACHMENT0+ue;q.length=pe.length,J=!0}}else q[0]!==a.BACK&&(q[0]=a.BACK,J=!0);J&&a.drawBuffers(q)}function St(F){return g!==F?(a.useProgram(F),g=F,!0):!1}const xt={[Ai]:a.FUNC_ADD,[Ou]:a.FUNC_SUBTRACT,[ku]:a.FUNC_REVERSE_SUBTRACT};xt[zu]=a.MIN,xt[Hu]=a.MAX;const We={[Vu]:a.ZERO,[Gu]:a.ONE,[Wu]:a.SRC_COLOR,[po]:a.SRC_ALPHA,[$u]:a.SRC_ALPHA_SATURATE,[ju]:a.DST_COLOR,[qu]:a.DST_ALPHA,[Xu]:a.ONE_MINUS_SRC_COLOR,[mo]:a.ONE_MINUS_SRC_ALPHA,[Ku]:a.ONE_MINUS_DST_COLOR,[Yu]:a.ONE_MINUS_DST_ALPHA,[Zu]:a.CONSTANT_COLOR,[Ju]:a.ONE_MINUS_CONSTANT_COLOR,[Qu]:a.CONSTANT_ALPHA,[ed]:a.ONE_MINUS_CONSTANT_ALPHA};function N(F,oe,q,J,pe,ue,Be,yt,Ut,st){if(F===di){_===!0&&(Re(a.BLEND),_=!1);return}if(_===!1&&(ce(a.BLEND),_=!0),F!==Fu){if(F!==m||st!==y){if((p!==Ai||x!==Ai)&&(a.blendEquation(a.FUNC_ADD),p=Ai,x=Ai),st)switch(F){case as:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Sn:a.blendFunc(a.ONE,a.ONE);break;case ql:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Yl:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case as:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Sn:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case ql:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Yl:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,T=null,C=null,R=null,S.set(0,0,0),P=0,m=F,y=st}return}pe=pe||oe,ue=ue||q,Be=Be||J,(oe!==p||pe!==x)&&(a.blendEquationSeparate(xt[oe],xt[pe]),p=oe,x=pe),(q!==M||J!==T||ue!==C||Be!==R)&&(a.blendFuncSeparate(We[q],We[J],We[ue],We[Be]),M=q,T=J,C=ue,R=Be),(yt.equals(S)===!1||Ut!==P)&&(a.blendColor(yt.r,yt.g,yt.b,Ut),S.copy(yt),P=Ut),m=F,y=!1}function hn(F,oe){F.side===zt?Re(a.CULL_FACE):ce(a.CULL_FACE);let q=F.side===Kt;oe&&(q=!q),Xe(q),F.blending===as&&F.transparent===!1?N(di):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const J=F.stencilWrite;o.setTest(J),J&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(a.SAMPLE_ALPHA_TO_COVERAGE):Re(a.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(F){v!==F&&(F?a.frontFace(a.CW):a.frontFace(a.CCW),v=F)}function qe(F){F!==Uu?(ce(a.CULL_FACE),F!==A&&(F===Xl?a.cullFace(a.BACK):F===Bu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Re(a.CULL_FACE),A=F}function Te(F){F!==D&&(z&&a.lineWidth(F),D=F)}function pt(F,oe,q){F?(ce(a.POLYGON_OFFSET_FILL),(L!==oe||B!==q)&&(a.polygonOffset(oe,q),L=oe,B=q)):Re(a.POLYGON_OFFSET_FILL)}function Se(F){F?ce(a.SCISSOR_TEST):Re(a.SCISSOR_TEST)}function I(F){F===void 0&&(F=a.TEXTURE0+U-1),$!==F&&(a.activeTexture(F),$=F)}function b(F,oe,q){q===void 0&&($===null?q=a.TEXTURE0+U-1:q=$);let J=Y[q];J===void 0&&(J={type:void 0,texture:void 0},Y[q]=J),(J.type!==F||J.texture!==oe)&&($!==q&&(a.activeTexture(q),$=q),a.bindTexture(F,oe||ye[F]),J.type=F,J.texture=oe)}function V(){const F=Y[$];F!==void 0&&F.type!==void 0&&(a.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{a.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{a.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{a.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{a.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{a.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{a.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(){try{a.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{a.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{a.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{a.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(F){Ze.equals(F)===!1&&(a.scissor(F.x,F.y,F.z,F.w),Ze.copy(F))}function xe(F){K.equals(F)===!1&&(a.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function Ye(F,oe){let q=c.get(oe);q===void 0&&(q=new WeakMap,c.set(oe,q));let J=q.get(F);J===void 0&&(J=a.getUniformBlockIndex(oe,F.name),q.set(F,J))}function Oe(F,oe){const J=c.get(oe).get(F);l.get(oe)!==J&&(a.uniformBlockBinding(oe,J,F.__bindingPointIndex),l.set(oe,J))}function ut(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},$=null,Y={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,T=null,x=null,C=null,R=null,S=new Ce(0,0,0),P=0,y=!1,v=null,A=null,D=null,L=null,B=null,Ze.set(0,0,a.canvas.width,a.canvas.height),K.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ce,disable:Re,bindFramebuffer:Qe,drawBuffers:Le,useProgram:St,setBlending:N,setMaterial:hn,setFlipSided:Xe,setCullFace:qe,setLineWidth:Te,setPolygonOffset:pt,setScissorTest:Se,activeTexture:I,bindTexture:b,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:ee,texImage2D:_e,texImage3D:Pe,updateUBOMapping:Ye,uniformBlockBinding:Oe,texStorage2D:Ke,texStorage3D:ne,texSubImage2D:j,texSubImage3D:Me,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Ie,viewport:xe,reset:ut}}function rx(a,e,t,n,i,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return f?new OffscreenCanvas(I,b):nr("canvas")}function _(I,b,V){let Z=1;const ee=Se(I);if((ee.width>V||ee.height>V)&&(Z=V/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const j=Math.floor(Z*ee.width),Me=Math.floor(Z*ee.height);u===void 0&&(u=g(j,Me));const he=b?g(j,Me):u;return he.width=j,he.height=Me,he.getContext("2d").drawImage(I,0,0,j,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Me+")."),he}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){a.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?a.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function T(I,b,V,Z,ee=!1){if(I!==null){if(a[I]!==void 0)return a[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=b;if(b===a.RED&&(V===a.FLOAT&&(j=a.R32F),V===a.HALF_FLOAT&&(j=a.R16F),V===a.UNSIGNED_BYTE&&(j=a.R8)),b===a.RED_INTEGER&&(V===a.UNSIGNED_BYTE&&(j=a.R8UI),V===a.UNSIGNED_SHORT&&(j=a.R16UI),V===a.UNSIGNED_INT&&(j=a.R32UI),V===a.BYTE&&(j=a.R8I),V===a.SHORT&&(j=a.R16I),V===a.INT&&(j=a.R32I)),b===a.RG&&(V===a.FLOAT&&(j=a.RG32F),V===a.HALF_FLOAT&&(j=a.RG16F),V===a.UNSIGNED_BYTE&&(j=a.RG8)),b===a.RG_INTEGER&&(V===a.UNSIGNED_BYTE&&(j=a.RG8UI),V===a.UNSIGNED_SHORT&&(j=a.RG16UI),V===a.UNSIGNED_INT&&(j=a.RG32UI),V===a.BYTE&&(j=a.RG8I),V===a.SHORT&&(j=a.RG16I),V===a.INT&&(j=a.RG32I)),b===a.RGB_INTEGER&&(V===a.UNSIGNED_BYTE&&(j=a.RGB8UI),V===a.UNSIGNED_SHORT&&(j=a.RGB16UI),V===a.UNSIGNED_INT&&(j=a.RGB32UI),V===a.BYTE&&(j=a.RGB8I),V===a.SHORT&&(j=a.RGB16I),V===a.INT&&(j=a.RGB32I)),b===a.RGBA_INTEGER&&(V===a.UNSIGNED_BYTE&&(j=a.RGBA8UI),V===a.UNSIGNED_SHORT&&(j=a.RGBA16UI),V===a.UNSIGNED_INT&&(j=a.RGBA32UI),V===a.BYTE&&(j=a.RGBA8I),V===a.SHORT&&(j=a.RGBA16I),V===a.INT&&(j=a.RGBA32I)),b===a.RGB&&V===a.UNSIGNED_INT_5_9_9_9_REV&&(j=a.RGB9_E5),b===a.RGBA){const Me=ee?aa:je.getTransfer(Z);V===a.FLOAT&&(j=a.RGBA32F),V===a.HALF_FLOAT&&(j=a.RGBA16F),V===a.UNSIGNED_BYTE&&(j=Me===lt?a.SRGB8_ALPHA8:a.RGBA8),V===a.UNSIGNED_SHORT_4_4_4_4&&(j=a.RGBA4),V===a.UNSIGNED_SHORT_5_5_5_1&&(j=a.RGB5_A1)}return(j===a.R16F||j===a.R32F||j===a.RG16F||j===a.RG32F||j===a.RGBA16F||j===a.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(I,b){let V;return I?b===null||b===Li||b===gs?V=a.DEPTH24_STENCIL8:b===En?V=a.DEPTH32F_STENCIL8:b===Qs&&(V=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===gs?V=a.DEPTH_COMPONENT24:b===En?V=a.DEPTH_COMPONENT32F:b===Qs&&(V=a.DEPTH_COMPONENT16),V}function C(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){const b=I.target;b.removeEventListener("dispose",R),P(b),b.isVideoTexture&&h.delete(b)}function S(I){const b=I.target;b.removeEventListener("dispose",S),v(b)}function P(I){const b=n.get(I);if(b.__webglInit===void 0)return;const V=I.source,Z=d.get(V);if(Z){const ee=Z[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(I),Object.keys(Z).length===0&&d.delete(V)}n.remove(I)}function y(I){const b=n.get(I);a.deleteTexture(b.__webglTexture);const V=I.source,Z=d.get(V);delete Z[b.__cacheKey],r.memory.textures--}function v(I){const b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ee=0;ee<b.__webglFramebuffer[Z].length;ee++)a.deleteFramebuffer(b.__webglFramebuffer[Z][ee]);else a.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)a.deleteFramebuffer(b.__webglFramebuffer[Z]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=I.textures;for(let Z=0,ee=V.length;Z<ee;Z++){const j=n.get(V[Z]);j.__webglTexture&&(a.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(V[Z])}n.remove(I)}let A=0;function D(){A=0}function L(){const I=A;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),A+=1,I}function B(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function U(I,b){const V=n.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){const Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,I,b);return}}t.bindTexture(a.TEXTURE_2D,V.__webglTexture,a.TEXTURE0+b)}function z(I,b){const V=n.get(I);if(I.version>0&&V.__version!==I.version){K(V,I,b);return}t.bindTexture(a.TEXTURE_2D_ARRAY,V.__webglTexture,a.TEXTURE0+b)}function W(I,b){const V=n.get(I);if(I.version>0&&V.__version!==I.version){K(V,I,b);return}t.bindTexture(a.TEXTURE_3D,V.__webglTexture,a.TEXTURE0+b)}function O(I,b){const V=n.get(I);if(I.version>0&&V.__version!==I.version){se(V,I,b);return}t.bindTexture(a.TEXTURE_CUBE_MAP,V.__webglTexture,a.TEXTURE0+b)}const $={[ms]:a.REPEAT,[oi]:a.CLAMP_TO_EDGE,[ra]:a.MIRRORED_REPEAT},Y={[$t]:a.NEAREST,[Rh]:a.NEAREST_MIPMAP_NEAREST,[Ws]:a.NEAREST_MIPMAP_LINEAR,[ln]:a.LINEAR,[Zr]:a.LINEAR_MIPMAP_NEAREST,[Yn]:a.LINEAR_MIPMAP_LINEAR},fe={[md]:a.NEVER,[Md]:a.ALWAYS,[gd]:a.LESS,[zh]:a.LEQUAL,[_d]:a.EQUAL,[yd]:a.GEQUAL,[xd]:a.GREATER,[vd]:a.NOTEQUAL};function Ae(I,b){if(b.type===En&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Zr||b.magFilter===Ws||b.magFilter===Yn||b.minFilter===ln||b.minFilter===Zr||b.minFilter===Ws||b.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(I,a.TEXTURE_WRAP_S,$[b.wrapS]),a.texParameteri(I,a.TEXTURE_WRAP_T,$[b.wrapT]),(I===a.TEXTURE_3D||I===a.TEXTURE_2D_ARRAY)&&a.texParameteri(I,a.TEXTURE_WRAP_R,$[b.wrapR]),a.texParameteri(I,a.TEXTURE_MAG_FILTER,Y[b.magFilter]),a.texParameteri(I,a.TEXTURE_MIN_FILTER,Y[b.minFilter]),b.compareFunction&&(a.texParameteri(I,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(I,a.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==Ws&&b.minFilter!==Yn||b.type===En&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");a.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(I,b){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",R));const Z=b.source;let ee=d.get(Z);ee===void 0&&(ee={},d.set(Z,ee));const j=B(b);if(j!==I.__cacheKey){ee[j]===void 0&&(ee[j]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,V=!0),ee[j].usedTimes++;const Me=ee[I.__cacheKey];Me!==void 0&&(ee[I.__cacheKey].usedTimes--,Me.usedTimes===0&&y(b)),I.__cacheKey=j,I.__webglTexture=ee[j].texture}return V}function K(I,b,V){let Z=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=a.TEXTURE_3D);const ee=Ze(I,b),j=b.source;t.bindTexture(Z,I.__webglTexture,a.TEXTURE0+V);const Me=n.get(j);if(j.version!==Me.__version||ee===!0){t.activeTexture(a.TEXTURE0+V);const he=je.getPrimaries(je.workingColorSpace),ge=b.colorSpace===ri?null:je.getPrimaries(b.colorSpace),Ke=b.colorSpace===ri||he===ge?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ne=_(b.image,!1,i.maxTextureSize);ne=pt(b,ne);const _e=s.convert(b.format,b.colorSpace),Pe=s.convert(b.type);let Ie=T(b.internalFormat,_e,Pe,b.colorSpace,b.isVideoTexture);Ae(Z,b);let xe;const Ye=b.mipmaps,Oe=b.isVideoTexture!==!0,ut=Me.__version===void 0||ee===!0,F=j.dataReady,oe=C(b,ne);if(b.isDepthTexture)Ie=x(b.format===_s,b.type),ut&&(Oe?t.texStorage2D(a.TEXTURE_2D,1,Ie,ne.width,ne.height):t.texImage2D(a.TEXTURE_2D,0,Ie,ne.width,ne.height,0,_e,Pe,null));else if(b.isDataTexture)if(Ye.length>0){Oe&&ut&&t.texStorage2D(a.TEXTURE_2D,oe,Ie,Ye[0].width,Ye[0].height);for(let q=0,J=Ye.length;q<J;q++)xe=Ye[q],Oe?F&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,xe.width,xe.height,_e,Pe,xe.data):t.texImage2D(a.TEXTURE_2D,q,Ie,xe.width,xe.height,0,_e,Pe,xe.data);b.generateMipmaps=!1}else Oe?(ut&&t.texStorage2D(a.TEXTURE_2D,oe,Ie,ne.width,ne.height),F&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ne.width,ne.height,_e,Pe,ne.data)):t.texImage2D(a.TEXTURE_2D,0,Ie,ne.width,ne.height,0,_e,Pe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Oe&&ut&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,Ie,Ye[0].width,Ye[0].height,ne.depth);for(let q=0,J=Ye.length;q<J;q++)if(xe=Ye[q],b.format!==mn)if(_e!==null)if(Oe){if(F)if(b.layerUpdates.size>0){const pe=Yc(xe.width,xe.height,b.format,b.type);for(const ue of b.layerUpdates){const Be=xe.data.subarray(ue*pe/xe.data.BYTES_PER_ELEMENT,(ue+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,ue,xe.width,xe.height,1,_e,Be)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,xe.width,xe.height,ne.depth,_e,xe.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,q,Ie,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?F&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,xe.width,xe.height,ne.depth,_e,Pe,xe.data):t.texImage3D(a.TEXTURE_2D_ARRAY,q,Ie,xe.width,xe.height,ne.depth,0,_e,Pe,xe.data)}else{Oe&&ut&&t.texStorage2D(a.TEXTURE_2D,oe,Ie,Ye[0].width,Ye[0].height);for(let q=0,J=Ye.length;q<J;q++)xe=Ye[q],b.format!==mn?_e!==null?Oe?F&&t.compressedTexSubImage2D(a.TEXTURE_2D,q,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(a.TEXTURE_2D,q,Ie,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?F&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,xe.width,xe.height,_e,Pe,xe.data):t.texImage2D(a.TEXTURE_2D,q,Ie,xe.width,xe.height,0,_e,Pe,xe.data)}else if(b.isDataArrayTexture)if(Oe){if(ut&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,Ie,ne.width,ne.height,ne.depth),F)if(b.layerUpdates.size>0){const q=Yc(ne.width,ne.height,b.format,b.type);for(const J of b.layerUpdates){const pe=ne.data.subarray(J*q/ne.data.BYTES_PER_ELEMENT,(J+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,_e,Pe,pe)}b.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Pe,ne.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Ie,ne.width,ne.height,ne.depth,0,_e,Pe,ne.data);else if(b.isData3DTexture)Oe?(ut&&t.texStorage3D(a.TEXTURE_3D,oe,Ie,ne.width,ne.height,ne.depth),F&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Pe,ne.data)):t.texImage3D(a.TEXTURE_3D,0,Ie,ne.width,ne.height,ne.depth,0,_e,Pe,ne.data);else if(b.isFramebufferTexture){if(ut)if(Oe)t.texStorage2D(a.TEXTURE_2D,oe,Ie,ne.width,ne.height);else{let q=ne.width,J=ne.height;for(let pe=0;pe<oe;pe++)t.texImage2D(a.TEXTURE_2D,pe,Ie,q,J,0,_e,Pe,null),q>>=1,J>>=1}}else if(Ye.length>0){if(Oe&&ut){const q=Se(Ye[0]);t.texStorage2D(a.TEXTURE_2D,oe,Ie,q.width,q.height)}for(let q=0,J=Ye.length;q<J;q++)xe=Ye[q],Oe?F&&t.texSubImage2D(a.TEXTURE_2D,q,0,0,_e,Pe,xe):t.texImage2D(a.TEXTURE_2D,q,Ie,_e,Pe,xe);b.generateMipmaps=!1}else if(Oe){if(ut){const q=Se(ne);t.texStorage2D(a.TEXTURE_2D,oe,Ie,q.width,q.height)}F&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,_e,Pe,ne)}else t.texImage2D(a.TEXTURE_2D,0,Ie,_e,Pe,ne);m(b)&&p(Z),Me.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function se(I,b,V){if(b.image.length!==6)return;const Z=Ze(I,b),ee=b.source;t.bindTexture(a.TEXTURE_CUBE_MAP,I.__webglTexture,a.TEXTURE0+V);const j=n.get(ee);if(ee.version!==j.__version||Z===!0){t.activeTexture(a.TEXTURE0+V);const Me=je.getPrimaries(je.workingColorSpace),he=b.colorSpace===ri?null:je.getPrimaries(b.colorSpace),ge=b.colorSpace===ri||Me===he?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let J=0;J<6;J++)!Ke&&!ne?_e[J]=_(b.image[J],!0,i.maxCubemapSize):_e[J]=ne?b.image[J].image:b.image[J],_e[J]=pt(b,_e[J]);const Pe=_e[0],Ie=s.convert(b.format,b.colorSpace),xe=s.convert(b.type),Ye=T(b.internalFormat,Ie,xe,b.colorSpace),Oe=b.isVideoTexture!==!0,ut=j.__version===void 0||Z===!0,F=ee.dataReady;let oe=C(b,Pe);Ae(a.TEXTURE_CUBE_MAP,b);let q;if(Ke){Oe&&ut&&t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,Ye,Pe.width,Pe.height);for(let J=0;J<6;J++){q=_e[J].mipmaps;for(let pe=0;pe<q.length;pe++){const ue=q[pe];b.format!==mn?Ie!==null?Oe?F&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,ue.width,ue.height,Ie,ue.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,Ye,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,ue.width,ue.height,Ie,xe,ue.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,Ye,ue.width,ue.height,0,Ie,xe,ue.data)}}}else{if(q=b.mipmaps,Oe&&ut){q.length>0&&oe++;const J=Se(_e[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Oe?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_e[J].width,_e[J].height,Ie,xe,_e[J].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,_e[J].width,_e[J].height,0,Ie,xe,_e[J].data);for(let pe=0;pe<q.length;pe++){const Be=q[pe].image[J].image;Oe?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Be.width,Be.height,Ie,xe,Be.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,Ye,Be.width,Be.height,0,Ie,xe,Be.data)}}else{Oe?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ie,xe,_e[J]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Ie,xe,_e[J]);for(let pe=0;pe<q.length;pe++){const ue=q[pe];Oe?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Ie,xe,ue.image[J]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,Ye,Ie,xe,ue.image[J])}}}m(b)&&p(a.TEXTURE_CUBE_MAP),j.__version=ee.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ye(I,b,V,Z,ee,j){const Me=s.convert(V.format,V.colorSpace),he=s.convert(V.type),ge=T(V.internalFormat,Me,he,V.colorSpace),Ke=n.get(b),ne=n.get(V);if(ne.__renderTarget=b,!Ke.__hasExternalTextures){const _e=Math.max(1,b.width>>j),Pe=Math.max(1,b.height>>j);ee===a.TEXTURE_3D||ee===a.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,ge,_e,Pe,b.depth,0,Me,he,null):t.texImage2D(ee,j,ge,_e,Pe,0,Me,he,null)}t.bindFramebuffer(a.FRAMEBUFFER,I),qe(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Z,ee,ne.__webglTexture,0,Xe(b)):(ee===a.TEXTURE_2D||ee>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Z,ee,ne.__webglTexture,j),t.bindFramebuffer(a.FRAMEBUFFER,null)}function ce(I,b,V){if(a.bindRenderbuffer(a.RENDERBUFFER,I),b.depthBuffer){const Z=b.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,j=x(b.stencilBuffer,ee),Me=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,he=Xe(b);qe(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,he,j,b.width,b.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,he,j,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,j,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Me,a.RENDERBUFFER,I)}else{const Z=b.textures;for(let ee=0;ee<Z.length;ee++){const j=Z[ee],Me=s.convert(j.format,j.colorSpace),he=s.convert(j.type),ge=T(j.internalFormat,Me,he,j.colorSpace),Ke=Xe(b);V&&qe(b)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ke,ge,b.width,b.height):qe(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ke,ge,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,ge,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Re(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);const ee=Z.__webglTexture,j=Xe(b);if(b.depthTexture.format===os)qe(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ee,0);else if(b.depthTexture.format===_s)qe(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Qe(I){const b=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const Z=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=Z}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Re(b.__webglFramebuffer,I)}else if(V){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=a.createRenderbuffer(),ce(b.__webglDepthbuffer[Z],I,!1);else{const ee=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Z];a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,ee,a.RENDERBUFFER,j)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),ce(b.__webglDepthbuffer,I,!1);else{const Z=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ee),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,ee)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Le(I,b,V){const Z=n.get(I);b!==void 0&&ye(Z.__webglFramebuffer,I,I.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),V!==void 0&&Qe(I)}function St(I){const b=I.texture,V=n.get(I),Z=n.get(b);I.addEventListener("dispose",S);const ee=I.textures,j=I.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=a.createTexture()),Z.__version=b.version,r.memory.textures++),j){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let ge=0;ge<b.mipmaps.length;ge++)V.__webglFramebuffer[he][ge]=a.createFramebuffer()}else V.__webglFramebuffer[he]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)V.__webglFramebuffer[he]=a.createFramebuffer()}else V.__webglFramebuffer=a.createFramebuffer();if(Me)for(let he=0,ge=ee.length;he<ge;he++){const Ke=n.get(ee[he]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=a.createTexture(),r.memory.textures++)}if(I.samples>0&&qe(I)===!1){V.__webglMultisampledFramebuffer=a.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<ee.length;he++){const ge=ee[he];V.__webglColorRenderbuffer[he]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const Ke=s.convert(ge.format,ge.colorSpace),ne=s.convert(ge.type),_e=T(ge.internalFormat,Ke,ne,ge.colorSpace,I.isXRRenderTarget===!0),Pe=Xe(I);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pe,_e,I.width,I.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.RENDERBUFFER,V.__webglColorRenderbuffer[he])}a.bindRenderbuffer(a.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=a.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(j){t.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture),Ae(a.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)ye(V.__webglFramebuffer[he][ge],I,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else ye(V.__webglFramebuffer[he],I,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(b)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let he=0,ge=ee.length;he<ge;he++){const Ke=ee[he],ne=n.get(Ke);t.bindTexture(a.TEXTURE_2D,ne.__webglTexture),Ae(a.TEXTURE_2D,Ke),ye(V.__webglFramebuffer,I,Ke,a.COLOR_ATTACHMENT0+he,a.TEXTURE_2D,0),m(Ke)&&p(a.TEXTURE_2D)}t.unbindTexture()}else{let he=a.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),Ae(he,b),b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)ye(V.__webglFramebuffer[ge],I,b,a.COLOR_ATTACHMENT0,he,ge);else ye(V.__webglFramebuffer,I,b,a.COLOR_ATTACHMENT0,he,0);m(b)&&p(he),t.unbindTexture()}I.depthBuffer&&Qe(I)}function xt(I){const b=I.textures;for(let V=0,Z=b.length;V<Z;V++){const ee=b[V];if(m(ee)){const j=M(I),Me=n.get(ee).__webglTexture;t.bindTexture(j,Me),p(j),t.unbindTexture()}}}const We=[],N=[];function hn(I){if(I.samples>0){if(qe(I)===!1){const b=I.textures,V=I.width,Z=I.height;let ee=a.COLOR_BUFFER_BIT;const j=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Me=n.get(I),he=b.length>1;if(he)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(a.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Me.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=a.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=a.STENCIL_BUFFER_BIT)),he){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const Ke=n.get(b[ge]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ke,0)}a.blitFramebuffer(0,0,V,Z,0,0,V,Z,ee,a.NEAREST),l===!0&&(We.length=0,N.length=0,We.push(a.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.resolveDepthBuffer===!1&&(We.push(j),N.push(j),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,N)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(a.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const Ke=n.get(b[ge]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Me.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.TEXTURE_2D,Ke,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const b=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Xe(I){return Math.min(i.maxSamples,I.samples)}function qe(I){const b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Te(I){const b=r.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function pt(I,b){const V=I.colorSpace,Z=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Jt&&V!==ri&&(je.getTransfer(V)===lt?(Z!==mn||ee!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=Le,this.setupRenderTarget=St,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=qe}function ax(a,e){function t(n,i=ri){let s;const r=je.getTransfer(i);if(n===Zn)return a.UNSIGNED_BYTE;if(n===dl)return a.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return a.BYTE;if(n===Ph)return a.SHORT;if(n===Qs)return a.UNSIGNED_SHORT;if(n===ul)return a.INT;if(n===Li)return a.UNSIGNED_INT;if(n===En)return a.FLOAT;if(n===cr)return a.HALF_FLOAT;if(n===Ih)return a.ALPHA;if(n===Dh)return a.RGB;if(n===mn)return a.RGBA;if(n===Nh)return a.LUMINANCE;if(n===Uh)return a.LUMINANCE_ALPHA;if(n===os)return a.DEPTH_COMPONENT;if(n===_s)return a.DEPTH_STENCIL;if(n===pl)return a.RED;if(n===ml)return a.RED_INTEGER;if(n===Bh)return a.RG;if(n===gl)return a.RG_INTEGER;if(n===_l)return a.RGBA_INTEGER;if(n===Jr||n===Qr||n===ea||n===ta)if(r===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===wo||n===Ao||n===Ro)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Eo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Lo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Co||n===Po)return r===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Lo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Io||n===Do||n===No||n===Uo||n===Bo||n===Fo||n===Oo||n===ko||n===zo||n===Ho||n===Vo||n===Go||n===Wo||n===Xo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Io)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===qo||n===Yo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===na)return r===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===jo||n===Ko||n===$o)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===na)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}const ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ct,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pi({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends Es{constructor(e,t){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new cx,m=t.getContextAttributes();let p=null,M=null;const T=[],x=[],C=new ae;let R=null;const S=new kt;S.viewport=new et;const P=new kt;P.viewport=new et;const y=[S,P],v=new Mp;let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=T[K];return se===void 0&&(se=new Xa,T[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=T[K];return se===void 0&&(se=new Xa,T[K]=se),se.getGripSpace()},this.getHand=function(K){let se=T[K];return se===void 0&&(se=new Xa,T[K]=se),se.getHandSpace()};function L(K){const se=x.indexOf(K.inputSource);if(se===-1)return;const ye=T[se];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||r),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",U);for(let K=0;K<T.length;K++){const se=x[K];se!==null&&(x[K]=null,T[K].disconnect(se))}A=null,D=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",B),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ce=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=m.stencil?_s:os,ce=m.stencil?gs:Li);const Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ii(d.textureWidth,d.textureHeight,{format:mn,type:Zn,depthTexture:new tu(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ii(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Ze.setContext(i),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(K){for(let se=0;se<K.removed.length;se++){const ye=K.removed[se],ce=x.indexOf(ye);ce>=0&&(x[ce]=null,T[ce].disconnect(ye))}for(let se=0;se<K.added.length;se++){const ye=K.added[se];let ce=x.indexOf(ye);if(ce===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=x.length){x.push(ye),ce=Qe;break}else if(x[Qe]===null){x[Qe]=ye,ce=Qe;break}if(ce===-1)break}const Re=T[ce];Re&&Re.connect(ye)}}const z=new w,W=new w;function O(K,se,ye){z.setFromMatrixPosition(se.matrixWorld),W.setFromMatrixPosition(ye.matrixWorld);const ce=z.distanceTo(W),Re=se.projectionMatrix.elements,Qe=ye.projectionMatrix.elements,Le=Re[14]/(Re[10]-1),St=Re[14]/(Re[10]+1),xt=(Re[9]+1)/Re[5],We=(Re[9]-1)/Re[5],N=(Re[8]-1)/Re[0],hn=(Qe[8]+1)/Qe[0],Xe=Le*N,qe=Le*hn,Te=ce/(-N+hn),pt=Te*-N;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(pt),K.translateZ(Te),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Se=Le+Te,I=St+Te,b=Xe-pt,V=qe+(ce-pt),Z=xt*St/I*Se,ee=We*St/I*Se;K.projectionMatrix.makePerspective(b,V,Z,ee,Se,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function $(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let se=K.near,ye=K.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),v.near=P.near=S.near=se,v.far=P.far=S.far=ye,(A!==v.near||D!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,D=v.far),S.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,v.layers.mask=S.layers.mask|P.layers.mask;const ce=K.parent,Re=v.cameras;$(v,ce);for(let Qe=0;Qe<Re.length;Qe++)$(Re[Qe],ce);Re.length===2?O(v,S,P):v.projectionMatrix.copy(S.projectionMatrix),Y(K,v,ce)};function Y(K,se,ye){ye===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let fe=null;function Ae(K,se){if(h=se.getViewerPose(c||r),g=se,h!==null){const ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;ye.length!==v.cameras.length&&(v.cameras.length=0,ce=!0);for(let Le=0;Le<ye.length;Le++){const St=ye[Le];let xt=null;if(f!==null)xt=f.getViewport(St);else{const N=u.getViewSubImage(d,St);xt=N.viewport,Le===0&&(e.setRenderTargetTextures(M,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(M))}let We=y[Le];We===void 0&&(We=new kt,We.layers.enable(Le),We.viewport=new et,y[Le]=We),We.matrix.fromArray(St.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(St.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(xt.x,xt.y,xt.width,xt.height),Le===0&&(v.matrix.copy(We.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ce===!0&&v.cameras.push(We)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Le=u.getDepthInformation(ye[0]);Le&&Le.isValid&&Le.texture&&_.init(e,Le,i.renderState)}}for(let ye=0;ye<T.length;ye++){const ce=x[ye],Re=T[ye];ce!==null&&Re!==void 0&&Re.update(ce,se,c||r)}fe&&fe(K,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const Ze=new mu;Ze.setAnimationLoop(Ae),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}}const Ti=new Ln,ux=new Ne;function dx(a,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qh(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,T,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),T=M.envMap,x=M.envMapRotation;T&&(m.envMap.value=T,Ti.copy(x),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Ti)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fx(a,e,t,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){const x=T.program;n.uniformBlockBinding(M,x)}function c(M,T){let x=i[M.id];x===void 0&&(g(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",m));const C=T.program;n.updateUBOMapping(M,C);const R=e.render.frame;s[M.id]!==R&&(d(M),s[M.id]=R)}function h(M){const T=u();M.__bindingPointIndex=T;const x=a.createBuffer(),C=M.__size,R=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,C,R),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,T,x),x}function u(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const T=i[M.id],x=M.uniforms,C=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,T);for(let R=0,S=x.length;R<S;R++){const P=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,v=P.length;y<v;y++){const A=P[y];if(f(A,R,y,C)===!0){const D=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let B=0;for(let U=0;U<L.length;U++){const z=L[U],W=_(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,a.bufferSubData(a.UNIFORM_BUFFER,D+B,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,B),B+=W.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,D,A.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(M,T,x,C){const R=M.value,S=T+"_"+x;if(C[S]===void 0)return typeof R=="number"||typeof R=="boolean"?C[S]=R:C[S]=R.clone(),!0;{const P=C[S];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return C[S]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(M){const T=M.uniforms;let x=0;const C=16;for(let S=0,P=T.length;S<P;S++){const y=Array.isArray(T[S])?T[S]:[T[S]];for(let v=0,A=y.length;v<A;v++){const D=y[v],L=Array.isArray(D.value)?D.value:[D.value];for(let B=0,U=L.length;B<U;B++){const z=L[B],W=_(z),O=x%C,$=O%W.boundary,Y=O+$;x+=$,Y!==0&&C-Y<W.storage&&(x+=C-Y),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=W.storage}}}const R=x%C;return R>0&&(x+=C-R),M.__size=x,M.__cache={},this}function _(M){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){const T=M.target;T.removeEventListener("dispose",m);const x=r.indexOf(T.__bindingPointIndex);r.splice(x,1),a.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function p(){for(const M in i)a.deleteBuffer(i[M]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class yu{constructor(e={}){const{canvas:t=Od(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this.toneMapping=fi,this.toneMappingExposure=1;const x=this;let C=!1,R=0,S=0,P=null,y=-1,v=null;const A=new et,D=new et;let L=null;const B=new Ce(0);let U=0,z=t.width,W=t.height,O=1,$=null,Y=null;const fe=new et(0,0,z,W),Ae=new et(0,0,z,W);let Ze=!1;const K=new bl;let se=!1,ye=!1;this.transmissionResolutionScale=1;const ce=new Ne,Re=new Ne,Qe=new w,Le=new et,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function We(){return P===null?O:1}let N=n;function hn(E,k){return t.getContext(E,k)}try{const E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){const k="webgl2";if(N=hn(k,E),N===null)throw hn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xe,qe,Te,pt,Se,I,b,V,Z,ee,j,Me,he,ge,Ke,ne,_e,Pe,Ie,xe,Ye,Oe,ut,F;function oe(){Xe=new b0(N),Xe.init(),Oe=new ax(N,Xe),qe=new _0(N,Xe,e,Oe),Te=new sx(N,Xe),qe.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),pt=new A0(N),Se=new X_,I=new rx(N,Xe,Te,Se,qe,Oe,pt),b=new v0(x),V=new T0(x),Z=new Dp(N),ut=new m0(N,Z),ee=new E0(N,Z,pt,ut),j=new C0(N,ee,Z,pt),Ie=new R0(N,qe,I),ne=new x0(Se),Me=new W_(x,b,V,Xe,qe,ut,ne),he=new dx(x,Se),ge=new Y_,Ke=new Q_(Xe),Pe=new p0(x,b,V,Te,j,f,l),_e=new nx(x,j,qe),F=new fx(N,pt,qe,Te),xe=new g0(N,Xe,pt),Ye=new w0(N,Xe,pt),pt.programs=Me.programs,x.capabilities=qe,x.extensions=Xe,x.properties=Se,x.renderLists=ge,x.shadowMap=_e,x.state=Te,x.info=pt}oe();const q=new hx(x,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(z,W,!1))},this.getSize=function(E){return E.set(z,W)},this.setSize=function(E,k,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,W=k,t.width=Math.floor(E*O),t.height=Math.floor(k*O),G===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(z*O,W*O).floor()},this.setDrawingBufferSize=function(E,k,G){z=E,W=k,O=G,t.width=Math.floor(E*G),t.height=Math.floor(k*G),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(fe)},this.setViewport=function(E,k,G,X){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,k,G,X),Te.viewport(A.copy(fe).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(Ae)},this.setScissor=function(E,k,G,X){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,k,G,X),Te.scissor(D.copy(Ae).multiplyScalar(O).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){Te.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,G=!0){let X=0;if(E){let H=!1;if(P!==null){const te=P.texture.format;H=te===_l||te===gl||te===ml}if(H){const te=P.texture.type,le=te===Zn||te===Li||te===Qs||te===gs||te===dl||te===fl,me=Pe.getClearColor(),ve=Pe.getClearAlpha(),De=me.r,Ue=me.g,be=me.b;le?(g[0]=De,g[1]=Ue,g[2]=be,g[3]=ve,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=De,_[1]=Ue,_[2]=be,_[3]=ve,N.clearBufferiv(N.COLOR,0,_))}else X|=N.COLOR_BUFFER_BIT}k&&(X|=N.DEPTH_BUFFER_BIT),G&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Pe.dispose(),ge.dispose(),Ke.dispose(),Se.dispose(),b.dispose(),V.dispose(),j.dispose(),ut.dispose(),F.dispose(),Me.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ol),q.removeEventListener("sessionend",kl),gi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=pt.autoReset,k=_e.enabled,G=_e.autoUpdate,X=_e.needsUpdate,H=_e.type;oe(),pt.autoReset=E,_e.enabled=k,_e.autoUpdate=G,_e.needsUpdate=X,_e.type=H}function ue(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){const k=E.target;k.removeEventListener("dispose",Be),yt(k)}function yt(E){Ut(E),Se.remove(E)}function Ut(E){const k=Se.get(E).programs;k!==void 0&&(k.forEach(function(G){Me.releaseProgram(G)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,G,X,H,te){k===null&&(k=St);const le=H.isMesh&&H.matrixWorld.determinant()<0,me=Cu(E,k,G,X,H);Te.setMaterial(X,le);let ve=G.index,De=1;if(X.wireframe===!0){if(ve=ee.getWireframeAttribute(G),ve===void 0)return;De=2}const Ue=G.drawRange,be=G.attributes.position;let $e=Ue.start*De,tt=(Ue.start+Ue.count)*De;te!==null&&($e=Math.max($e,te.start*De),tt=Math.min(tt,(te.start+te.count)*De)),ve!==null?($e=Math.max($e,0),tt=Math.min(tt,ve.count)):be!=null&&($e=Math.max($e,0),tt=Math.min(tt,be.count));const bt=tt-$e;if(bt<0||bt===1/0)return;ut.setup(H,X,me,G,ve);let Mt,Je=xe;if(ve!==null&&(Mt=Z.get(ve),Je=Ye,Je.setIndex(Mt)),H.isMesh)X.wireframe===!0?(Te.setLineWidth(X.wireframeLinewidth*We()),Je.setMode(N.LINES)):Je.setMode(N.TRIANGLES);else if(H.isLine){let Ee=X.linewidth;Ee===void 0&&(Ee=1),Te.setLineWidth(Ee*We()),H.isLineSegments?Je.setMode(N.LINES):H.isLineLoop?Je.setMode(N.LINE_LOOP):Je.setMode(N.LINE_STRIP)}else H.isPoints?Je.setMode(N.POINTS):H.isSprite&&Je.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Je.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ee=H._multiDrawStarts,Nt=H._multiDrawCounts,nt=H._multiDrawCount,xn=ve?Z.get(ve).bytesPerElement:1,Ui=Se.get(X).currentProgram.getUniforms();for(let nn=0;nn<nt;nn++)Ui.setValue(N,"_gl_DrawID",nn),Je.render(Ee[nn]/xn,Nt[nn])}else if(H.isInstancedMesh)Je.renderInstances($e,bt,H.count);else if(G.isInstancedBufferGeometry){const Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Nt=Math.min(G.instanceCount,Ee);Je.renderInstances($e,bt,Nt)}else Je.render($e,bt)};function st(E,k,G){E.transparent===!0&&E.side===zt&&E.forceSinglePass===!1?(E.side=Kt,E.needsUpdate=!0,fr(E,k,G),E.side=$n,E.needsUpdate=!0,fr(E,k,G),E.side=zt):fr(E,k,G)}this.compile=function(E,k,G=null){G===null&&(G=E),p=Ke.get(G),p.init(k),T.push(p),G.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==G&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const X=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const te=H.material;if(te)if(Array.isArray(te))for(let le=0;le<te.length;le++){const me=te[le];st(me,G,H),X.add(me)}else st(te,G,H),X.add(te)}),p=T.pop(),X},this.compileAsync=function(E,k,G=null){const X=this.compile(E,k,G);return new Promise(H=>{function te(){if(X.forEach(function(le){Se.get(le).currentProgram.isReady()&&X.delete(le)}),X.size===0){H(E);return}setTimeout(te,10)}Xe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let _n=null;function Fn(E){_n&&_n(E)}function Ol(){gi.stop()}function kl(){gi.start()}const gi=new mu;gi.setAnimationLoop(Fn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(E){_n=E,q.setAnimationLoop(E),E===null?gi.stop():gi.start()},q.addEventListener("sessionstart",Ol),q.addEventListener("sessionend",kl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,P),p=Ke.get(E,T.length),p.init(k),T.push(p),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Re),ye=this.localClippingEnabled,se=ne.init(this.clippingPlanes,ye),m=ge.get(E,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){const te=x.xr.getDepthSensingMesh();te!==null&&Ta(te,k,-1/0,x.sortObjects)}Ta(E,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort($,Y),xt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,xt&&Pe.addToRenderList(m,E),this.info.render.frame++,se===!0&&ne.beginShadows();const G=p.state.shadowsArray;_e.render(G,E,k),se===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const te=k.cameras;if(H.length>0)for(let le=0,me=te.length;le<me;le++){const ve=te[le];Hl(X,H,E,ve)}xt&&Pe.render(E);for(let le=0,me=te.length;le<me;le++){const ve=te[le];zl(m,E,ve,ve.viewport)}}else H.length>0&&Hl(X,H,E,k),xt&&Pe.render(E),zl(m,E,k);P!==null&&S===0&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,k),ut.resetDefaultState(),y=-1,v=null,T.pop(),T.length>0?(p=T[T.length-1],se===!0&&ne.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ta(E,k,G,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){X&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);const le=j.update(E),me=E.material;me.visible&&m.push(E,le,me,G,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const le=j.update(E),me=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Le.copy(le.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(Re)),Array.isArray(me)){const ve=le.groups;for(let De=0,Ue=ve.length;De<Ue;De++){const be=ve[De],$e=me[be.materialIndex];$e&&$e.visible&&m.push(E,le,$e,G,Le.z,be)}}else me.visible&&m.push(E,le,me,G,Le.z,null)}}const te=E.children;for(let le=0,me=te.length;le<me;le++)Ta(te[le],k,G,X)}function zl(E,k,G,X){const H=E.opaque,te=E.transmissive,le=E.transparent;p.setupLightsView(G),se===!0&&ne.setGlobalState(x.clippingPlanes,G),X&&Te.viewport(A.copy(X)),H.length>0&&dr(H,k,G),te.length>0&&dr(te,k,G),le.length>0&&dr(le,k,G),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Hl(E,k,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ii(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?cr:Zn,minFilter:Yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const te=p.state.transmissionRenderTarget[X.id],le=X.viewport||A;te.setSize(le.z*x.transmissionResolutionScale,le.w*x.transmissionResolutionScale);const me=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(B),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),xt&&Pe.render(G);const ve=x.toneMapping;x.toneMapping=fi;const De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),se===!0&&ne.setGlobalState(x.clippingPlanes,X),dr(E,G,X),I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let be=0,$e=k.length;be<$e;be++){const tt=k[be],bt=tt.object,Mt=tt.geometry,Je=tt.material,Ee=tt.group;if(Je.side===zt&&bt.layers.test(X.layers)){const Nt=Je.side;Je.side=Kt,Je.needsUpdate=!0,Vl(bt,G,X,Mt,Je,Ee),Je.side=Nt,Je.needsUpdate=!0,Ue=!0}}Ue===!0&&(I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te))}x.setRenderTarget(me),x.setClearColor(B,U),De!==void 0&&(X.viewport=De),x.toneMapping=ve}function dr(E,k,G){const X=k.isScene===!0?k.overrideMaterial:null;for(let H=0,te=E.length;H<te;H++){const le=E[H],me=le.object,ve=le.geometry,De=X===null?le.material:X,Ue=le.group;me.layers.test(G.layers)&&Vl(me,k,G,ve,De,Ue)}}function Vl(E,k,G,X,H,te){E.onBeforeRender(x,k,G,X,H,te),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,k,G,X,E,te),H.transparent===!0&&H.side===zt&&H.forceSinglePass===!1?(H.side=Kt,H.needsUpdate=!0,x.renderBufferDirect(G,k,X,H,E,te),H.side=$n,H.needsUpdate=!0,x.renderBufferDirect(G,k,X,H,E,te),H.side=zt):x.renderBufferDirect(G,k,X,H,E,te),E.onAfterRender(x,k,G,X,H,te)}function fr(E,k,G){k.isScene!==!0&&(k=St);const X=Se.get(E),H=p.state.lights,te=p.state.shadowsArray,le=H.state.version,me=Me.getParameters(E,H.state,te,k,G),ve=Me.getProgramCacheKey(me);let De=X.programs;X.environment=E.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",Be),De=new Map,X.programs=De);let Ue=De.get(ve);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===le)return Wl(E,me),Ue}else me.uniforms=Me.getUniforms(E),E.onBeforeCompile(me,x),Ue=Me.acquireProgram(me,ve),De.set(ve,Ue),X.uniforms=me.uniforms;const be=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(be.clippingPlanes=ne.uniform),Wl(E,me),X.needsLights=Lu(E),X.lightsStateVersion=le,X.needsLights&&(be.ambientLightColor.value=H.state.ambient,be.lightProbe.value=H.state.probe,be.directionalLights.value=H.state.directional,be.directionalLightShadows.value=H.state.directionalShadow,be.spotLights.value=H.state.spot,be.spotLightShadows.value=H.state.spotShadow,be.rectAreaLights.value=H.state.rectArea,be.ltc_1.value=H.state.rectAreaLTC1,be.ltc_2.value=H.state.rectAreaLTC2,be.pointLights.value=H.state.point,be.pointLightShadows.value=H.state.pointShadow,be.hemisphereLights.value=H.state.hemi,be.directionalShadowMap.value=H.state.directionalShadowMap,be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,be.spotShadowMap.value=H.state.spotShadowMap,be.spotLightMatrix.value=H.state.spotLightMatrix,be.spotLightMap.value=H.state.spotLightMap,be.pointShadowMap.value=H.state.pointShadowMap,be.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function Gl(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=ia.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Wl(E,k){const G=Se.get(E);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function Cu(E,k,G,X,H){k.isScene!==!0&&(k=St),I.resetTextureUnits();const te=k.fog,le=X.isMeshStandardMaterial?k.environment:null,me=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Jt,ve=(X.isMeshStandardMaterial?V:b).get(X.envMap||le),De=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),be=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,tt=!!G.morphAttributes.color;let bt=fi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(bt=x.toneMapping);const Mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=Mt!==void 0?Mt.length:0,Ee=Se.get(X),Nt=p.state.lights;if(se===!0&&(ye===!0||E!==v)){const Vt=E===v&&X.id===y;ne.setState(X,E,Vt)}let nt=!1;X.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Nt.state.version||Ee.outputColorSpace!==me||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==ve||X.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==De||Ee.vertexTangents!==Ue||Ee.morphTargets!==be||Ee.morphNormals!==$e||Ee.morphColors!==tt||Ee.toneMapping!==bt||Ee.morphTargetsCount!==Je)&&(nt=!0):(nt=!0,Ee.__version=X.version);let xn=Ee.currentProgram;nt===!0&&(xn=fr(X,k,H));let Ui=!1,nn=!1,Ps=!1;const _t=xn.getUniforms(),un=Ee.uniforms;if(Te.useProgram(xn.program)&&(Ui=!0,nn=!0,Ps=!0),X.id!==y&&(y=X.id,nn=!0),Ui||v!==E){Te.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),zd(ce),Hd(ce),_t.setValue(N,"projectionMatrix",ce)):_t.setValue(N,"projectionMatrix",E.projectionMatrix),_t.setValue(N,"viewMatrix",E.matrixWorldInverse);const Qt=_t.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,Qe.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,nn=!0,Ps=!0)}if(H.isSkinnedMesh){_t.setOptional(N,H,"bindMatrix"),_t.setOptional(N,H,"bindMatrixInverse");const Vt=H.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(N,"boneTexture",Vt.boneTexture,I))}H.isBatchedMesh&&(_t.setOptional(N,H,"batchingTexture"),_t.setValue(N,"batchingTexture",H._matricesTexture,I),_t.setOptional(N,H,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",H._indirectTexture,I),_t.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",H._colorsTexture,I));const dn=G.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Ie.update(H,G,xn),(nn||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,_t.setValue(N,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=ve,un.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(un.envMapIntensity.value=k.environmentIntensity),nn&&(_t.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ee.needsLights&&Pu(un,Ps),te&&X.fog===!0&&he.refreshFogUniforms(un,te),he.refreshMaterialUniforms(un,X,O,W,p.state.transmissionRenderTarget[E.id]),ia.upload(N,Gl(Ee),un,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ia.upload(N,Gl(Ee),un,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(N,"center",H.center),_t.setValue(N,"modelViewMatrix",H.modelViewMatrix),_t.setValue(N,"normalMatrix",H.normalMatrix),_t.setValue(N,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Vt=X.uniformsGroups;for(let Qt=0,ba=Vt.length;Qt<ba;Qt++){const _i=Vt[Qt];F.update(_i,xn),F.bind(_i,xn)}}return xn}function Pu(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Lu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,k,G){Se.get(E.texture).__webglTexture=k,Se.get(E.depthTexture).__webglTexture=G;const X=Se.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const G=Se.get(E);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0};const Iu=N.createFramebuffer();this.setRenderTarget=function(E,k=0,G=0){P=E,R=k,S=G;let X=!0,H=null,te=!1,le=!1;if(E){const ve=Se.get(E);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(ve.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(ve.__hasExternalTextures)I.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const be=E.depthTexture;if(ve.__boundDepthTexture!==be){if(be!==null&&Se.has(be)&&(E.width!==be.image.width||E.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(le=!0);const Ue=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[k])?H=Ue[k][G]:H=Ue[k],te=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?H=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?H=Ue[G]:H=Ue,A.copy(E.viewport),D.copy(E.scissor),L=E.scissorTest}else A.copy(fe).multiplyScalar(O).floor(),D.copy(Ae).multiplyScalar(O).floor(),L=Ze;if(G!==0&&(H=Iu),Te.bindFramebuffer(N.FRAMEBUFFER,H)&&X&&Te.drawBuffers(E,H),Te.viewport(A),Te.scissor(D),Te.setScissorTest(L),te){const ve=Se.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,G)}else if(le){const ve=Se.get(E.texture),De=k;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,G,De)}else if(E!==null&&G!==0){const ve=Se.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(E,k,G,X,H,te,le){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){Te.bindFramebuffer(N.FRAMEBUFFER,me);try{const ve=E.texture,De=ve.format,Ue=ve.type;if(!qe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&G>=0&&G<=E.height-H&&N.readPixels(k,G,X,H,Oe.convert(De),Oe.convert(Ue),te)}finally{const ve=P!==null?Se.get(P).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(E,k,G,X,H,te,le){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){const ve=E.texture,De=ve.format,Ue=ve.type;if(!qe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-X&&G>=0&&G<=E.height-H){Te.bindFramebuffer(N.FRAMEBUFFER,me);const be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,be),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),N.readPixels(k,G,X,H,Oe.convert(De),Oe.convert(Ue),0);const $e=P!==null?Se.get(P).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,$e);const tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await kd(N,tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(be),N.deleteSync(tt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,G=0){E.isTexture!==!0&&(Ei("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-G),H=Math.floor(E.image.width*X),te=Math.floor(E.image.height*X),le=k!==null?k.x:0,me=k!==null?k.y:0;I.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,le,me,H,te),Te.unbindTexture()};const Du=N.createFramebuffer(),Nu=N.createFramebuffer();this.copyTextureToTexture=function(E,k,G=null,X=null,H=0,te=null){E.isTexture!==!0&&(Ei("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],k=arguments[2],te=arguments[3]||0,G=null),te===null&&(H!==0?(Ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=H,H=0):te=0);let le,me,ve,De,Ue,be,$e,tt,bt;const Mt=E.isCompressedTexture?E.mipmaps[te]:E.image;if(G!==null)le=G.max.x-G.min.x,me=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,Ue=G.min.y,be=G.isBox3?G.min.z:0;else{const dn=Math.pow(2,-H);le=Math.floor(Mt.width*dn),me=Math.floor(Mt.height*dn),E.isDataArrayTexture?ve=Mt.depth:E.isData3DTexture?ve=Math.floor(Mt.depth*dn):ve=1,De=0,Ue=0,be=0}X!==null?($e=X.x,tt=X.y,bt=X.z):($e=0,tt=0,bt=0);const Je=Oe.convert(k.format),Ee=Oe.convert(k.type);let Nt;k.isData3DTexture?(I.setTexture3D(k,0),Nt=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),Nt=N.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const nt=N.getParameter(N.UNPACK_ROW_LENGTH),xn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ui=N.getParameter(N.UNPACK_SKIP_PIXELS),nn=N.getParameter(N.UNPACK_SKIP_ROWS),Ps=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,De),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ue),N.pixelStorei(N.UNPACK_SKIP_IMAGES,be);const _t=E.isDataArrayTexture||E.isData3DTexture,un=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const dn=Se.get(E),Vt=Se.get(k),Qt=Se.get(dn.__renderTarget),ba=Se.get(Vt.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let _i=0;_i<ve;_i++)_t&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,H,be+_i),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(k).__webglTexture,te,bt+_i)),N.blitFramebuffer(De,Ue,le,me,$e,tt,le,me,N.DEPTH_BUFFER_BIT,N.NEAREST);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Se.has(E)){const dn=Se.get(E),Vt=Se.get(k);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Du),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nu);for(let Qt=0;Qt<ve;Qt++)_t?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dn.__webglTexture,H,be+Qt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dn.__webglTexture,H),un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,te,bt+Qt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,te),H!==0?N.blitFramebuffer(De,Ue,le,me,$e,tt,le,me,N.COLOR_BUFFER_BIT,N.NEAREST):un?N.copyTexSubImage3D(Nt,te,$e,tt,bt+Qt,De,Ue,le,me):N.copyTexSubImage2D(Nt,te,$e,tt,De,Ue,le,me);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else un?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Nt,te,$e,tt,bt,le,me,ve,Je,Ee,Mt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,te,$e,tt,bt,le,me,ve,Je,Mt.data):N.texSubImage3D(Nt,te,$e,tt,bt,le,me,ve,Je,Ee,Mt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,te,$e,tt,le,me,Je,Ee,Mt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,te,$e,tt,Mt.width,Mt.height,Je,Mt.data):N.texSubImage2D(N.TEXTURE_2D,te,$e,tt,le,me,Je,Ee,Mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,nt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ui),N.pixelStorei(N.UNPACK_SKIP_ROWS,nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ps),te===0&&k.generateMipmaps&&N.generateMipmap(Nt),Te.unbindTexture()},this.copyTextureToTexture3D=function(E,k,G=null,X=null,H=0){return E.isTexture!==!0&&(Ei("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,E=arguments[2],k=arguments[3],H=arguments[4]||0),Ei('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,G,X,H)},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){R=0,S=0,P=null,Te.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}function _h(a,e){if(e===ud)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===Zo||e===Oh){let t=a.getIndex();if(t===null){const r=[],o=a.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);a.setIndex(r),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const n=t.count-2,i=[];if(e===Zo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=a.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}class px extends Rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new Ex(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Dx(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=$s.extractUrlBase(e);r=$s.resolveURL(c,this.path)}else r=$s.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new du(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mu){try{r[Ge.KHR_BINARY_GLTF]=new Nx(e)}catch(u){i&&i(u);return}s=JSON.parse(r[Ge.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Yx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:r[u]=new _x;break;case Ge.KHR_DRACO_MESH_COMPRESSION:r[u]=new Ux(s,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:r[u]=new Bx;break;case Ge.KHR_MESH_QUANTIZATION:r[u]=new Fx;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function mx(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class gx{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Jt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Il(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ma(h),c.distance=u;break;case"spot":c=new _p(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class _x{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){const i=[];e.color=new Ce(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Jt),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(i)}}class xx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class vx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(o,o)}return Promise.all(s)}}class yx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Mx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class Sx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Jt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,ft)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class Tx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class bx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(o[0],o[1],o[2],Jt),Promise.all(s)}}class Ex{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class wx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(o[0],o[1],o[2],Jt),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,ft)),Promise.all(s)}}class Ax{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Rx{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Cx{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class Px{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Lx{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=i.images[r.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ix{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Dx{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==pn.TRIANGLES&&c.mode!==pn.TRIANGLE_STRIP&&c.mode!==pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Ne,m=new w,p=new en,M=new w(1,1,1),T=new _f(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),T.setMatrixAt(x,_.compose(m,p,M));for(const x in l)if(x==="_COLOR_0"){const C=l[x];T.instanceColor=new Qo(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);mt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Mu="glTF",Vs=12,xh={JSON:1313821514,BIN:5130562};class Nx{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Vs,s=new DataView(e,Vs);let r=0;for(;r<i;){const o=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===xh.JSON){const c=new Uint8Array(e,Vs+r,o);this.content=n.decode(c)}else if(l===xh.BIN){const c=Vs+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ux{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=rl[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=rl[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=hs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},o,c,Jt,d)})})}}class Bx{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Fx{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class Su extends ur{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,M=1-m,T=p-d+u;for(let x=0;x!==o;x++){const C=r[_+x+o],R=r[_+x+l]*h,S=r[g+x+o],P=r[g+x]*h;s[x]=M*C+T*R+m*S+p*P}return s}}const Ox=new en;class kx extends Su{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Ox.fromArray(s).normalize().toArray(s),s}}const pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vh={9728:$t,9729:ln,9984:Rh,9985:Zr,9986:Ws,9987:Yn},yh={33071:oi,33648:ra,10497:ms},co={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zx={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},ho={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hx(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),a.DefaultMaterial}function bi(a,e,t){for(const n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xn(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vx(a,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(a);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):a.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):a.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):a.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(a.morphAttributes.position=h),i&&(a.morphAttributes.normal=u),s&&(a.morphAttributes.color=d),a.morphTargetsRelative=!0,a})}function Gx(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wx(a){let e;const t=a.extensions&&a.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uo(t.attributes):e=a.indices+":"+uo(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+uo(a.targets[n]);return e}function uo(a){let e="";const t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function al(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xx(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const qx=new Ne;class Yx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new mp(this.options.manager):this.textureLoader=new yp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new du(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return bi(s,o,i),Xn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load($s.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=co[i.type],o=hs[i.componentType],l=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new Zt(c,r,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],l=co[i.type],c=hs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let T=t.cache.get(M);T||(_=new c(o,p*f,i.count*f/h),T=new Kh(_,f/h),t.cache.add(M,T)),m=new ir(T,l,d%f/h,g)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),m=new Zt(_,l,g);if(i.sparse!==void 0){const p=co.SCALAR,M=hs[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new M(r[1],T,i.sparse.count*p),R=new c(r[2],x,i.sparse.count*l);o!==null&&(m=new Zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,P=C.length;S<P;S++){const y=C[S];if(m.setX(y,R[S*l]),l>=2&&m.setY(y,R[S*l+1]),l>=3&&m.setZ(y,R[S*l+2]),l>=4&&m.setW(y,R[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[r.sampler]||{};return h.magFilter=vh[d.magFilter]||ln,h.minFilter=vh[d.minFilter]||Yn,h.wrapS=yh[d.wrapS]||ms,h.wrapT=yh[d.wrapT]||ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==ln,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=i.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Ct(_);m.needsUpdate=!0,d(m)}),t.load($s.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Xn(u,r),u.userData.mimeType=r.mimeType||Xx(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(r);r=s.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new eu,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ma,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return At}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const o={},l=s.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){const u=i[Ge.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Jt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=zt);const h=s.alphaMode||ho.OPAQUE;if(h===ho.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ho.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==ct&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ae(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==ct&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==ct){const u=s.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],Jt)}return s.emissiveTexture!==void 0&&r!==ct&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,ft)),Promise.all(c).then(function(){const u=new r(o);return s.name&&(u.name=s.name),Xn(u,s),t.associations.set(u,{materials:e}),s.extensions&&bi(i,u,s),u})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Mh(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Wx(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Mh(new Dt,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Hx(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=r[f];let p;const M=c[f];if(m.mode===pn.TRIANGLES||m.mode===pn.TRIANGLE_STRIP||m.mode===pn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new pf(_,M):new de(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===pn.TRIANGLE_STRIP?p.geometry=_h(p.geometry,Oh):m.mode===pn.TRIANGLE_FAN&&(p.geometry=_h(p.geometry,Zo));else if(m.mode===pn.LINES)p=new Qh(_,M);else if(m.mode===pn.LINE_STRIP)p=new ga(_,M);else if(m.mode===pn.LINE_LOOP)p=new yf(_,M);else if(m.mode===pn.POINTS)p=new Mf(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Gx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Xn(p,s),m.extensions&&bi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&bi(i,u[0],s),u[0];const d=new Rt;s.extensions&&bi(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(ie.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ll(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const d=new Ne;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Tl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(_))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let M=0,T=d.length;M<T;M++){const x=d[M],C=f[M],R=g[M],S=_[M],P=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const y=n._createAnimationTracks(x,C,R,S,P);if(y)for(let v=0;v<y.length;v++)p.push(y[v])}return new lp(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,qx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Zh:c.length>1?h=new Rt:c.length===1?h=c[0]:h=new mt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=r),Xn(h,s),s.extensions&&bi(n,h,s),s.matrix!==void 0){const u=new Ne;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Rt;n.name&&(s.name=i.createUniqueName(n.name)),Xn(s,n),n.extensions&&bi(t,s,n);const r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(i.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof wn||d instanceof Ct)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],o=e.name?e.name:e.uuid,l=[];si[s.path]===si.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(si[s.path]){case si.weights:c=Ss;break;case si.rotation:c=Ts;break;case si.position:case si.scale:c=bs;break;default:switch(n.itemSize){case 1:c=Ss;break;case 2:case 3:default:c=bs;break}break}const h=i.interpolation!==void 0?zx[i.interpolation]:tr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+si[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=al(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ts?kx:Su;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jx(a,e,t){const n=e.attributes,i=new In;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){const h=al(hs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new w,l=new w;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=al(hs[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}a.boundingBox=i;const r=new Dn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=r}function Mh(a,e,t){const n=e.attributes,i=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){a.setAttribute(o,l)})}for(const r in n){const o=rl[r]||r.toLowerCase();o in a.attributes||i.push(s(n[r],o))}if(e.indices!==void 0&&!a.index){const r=t.getDependency("accessor",e.indices).then(function(o){a.setIndex(o)});i.push(r)}return je.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),Xn(a,e),jx(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Vx(a,e.targets,t):a})}class Tu extends Sl{constructor(){super();const e=new Tt;e.deleteAttribute("uv");const t=new At({side:Kt}),n=new At,i=new Ma(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new de(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new de(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const o=new de(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new de(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new de(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new de(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new de(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new de(e,ts(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new de(e,ts(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new de(e,ts(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new de(e,ts(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new de(e,ts(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new de(e,ts(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ts(a){const e=new ct;return e.color.setScalar(a),e}let jt=160*Math.sqrt(14),ht=jt/2,us=-10,baseRadius=147*Math.sqrt(2),da={x:0,z:-baseRadius},ci={x:baseRadius*Math.sqrt(3)/2,z:baseRadius/2},thirdBaseSite={x:-baseRadius*Math.sqrt(3)/2,z:baseRadius/2},mapBaseSites=[da,ci,thirdBaseSite],mapGeo={hills:[{x:72,z:-58,h:14,r:44},{x:126,z:-4,h:22,r:58,ex:1.7},{x:40,z:-14,h:12,r:32},{x:150,z:-110,h:26,r:64},{x:60,z:60,h:18,r:48},{x:-40,z:-120,h:24,r:60,ez:1.6},{x:-150,z:-60,h:20,r:56},{x:-230,z:-10,h:30,r:70},{x:-100,z:160,h:16,r:44},{x:20,z:150,h:22,r:60},{x:110,z:150,h:12,r:36},{x:240,z:20,h:18,r:52,ex:1.8},{x:-90,z:-250,h:20,r:54},{x:230,z:-190,h:26,r:66},{x:-250,z:200,h:22,r:60},{x:170,z:220,h:14,r:40},{x:-60,z:60,h:10,r:28},{x:95,z:-70,h:10,r:26}],lakes:[{x:-108,z:-46,r:26,d:14},{x:210,z:-80,r:14,d:13},{x:-235,z:235,r:12,d:13}],forests:[{x:150,z:168,r:46,h:11,n:120},{x:-198,z:-138,r:44,h:12,n:110},{x:228,z:-60,r:38,h:10,n:85},{x:-150,z:186,r:36,h:10,n:80},{x:95,z:-255,r:38,h:11,n:85},{x:-260,z:-40,r:42,h:11,n:95},{x:270,z:170,r:34,h:10,n:72},{x:-120,z:-220,r:36,h:11,n:78},{x:-250,z:230,r:38,h:11,n:85},{x:30,z:250,r:34,h:10,n:75},{x:120,z:80,r:30,h:9,n:60},{x:-70,z:110,r:32,h:10,n:68},{x:200,z:-160,r:30,h:10,n:62},{x:-160,z:20,r:34,h:10,n:72},{x:80,z:-90,r:28,h:9,n:55},{x:-85,z:-195,r:28,h:10,n:58},{x:260,z:260,r:30,h:10,n:60},{x:-270,z:-220,r:32,h:11,n:66}],rocks:[{x:38,z:-88,r:6,s:2.6,n:14},{x:142,z:22,r:5,s:2.2,n:12},{x:-70,z:60,r:5.5,s:2.4,n:12},{x:-150,z:-96,r:5,s:2,n:12},{x:86,z:120,r:5,s:2.2,n:12},{x:-30,z:-150,r:5,s:2,n:12},{x:186,z:-42,r:5.5,s:2.4,n:13},{x:-216,z:96,r:5,s:2.1,n:11},{x:56,z:196,r:5,s:2.2,n:11},{x:-120,z:-30,r:4.5,s:1.9,n:10},{x:246,z:-140,r:5,s:2.2,n:11},{x:-190,z:150,r:4.5,s:2,n:10}]},ua=[{x:0,z:0,width:0,length:0},{x:14,z:-6,width:0,length:0}],__cmApply=(typeof applyCustomMapDoc==="function"?applyCustomMapDoc():0),Kx=function(){const R=[],W=[],put=(x1,z1,x2,z2,w,bend)=>{const pts=[],n=Math.max(8,Math.ceil(Math.hypot(x2-x1,z2-z1)/24)),dx=x2-x1,dz=z2-z1,l=Math.hypot(dx,dz)||1;for(let i=0;i<=n;i++){const t=i/n,x=x1+dx*t,z=z1+dz*t,o=Math.sin(t*Math.PI)*bend+Math.sin(t*7.7+x1*.013)*2.6+Math.cos(t*11+z2*.011)*1.6;pts.push([x-dz/l*o,z+dx/l*o])}R.push(pts);W.push(w)};put(0,-208,0,0,10,18);put(180,104,0,0,10,-16);put(-180,104,0,0,10,14);put(0,-208,180,104,7,30);put(180,104,-180,104,7,34);put(-180,104,0,-208,7,26);put(0,0,150,-110,5,-14);put(0,0,240,20,5,12);put(0,0,-260,-40,5,-12);put(150,168,-150,186,4.5,20);put(228,-60,150,-110,4.5,-10);put(-198,-138,-108,-46,4.5,10);put(60,60,20,150,4.5,12);put(-250,200,-150,186,4.5,-10);put(250,130,170,220,4,9);put(-30,-260,60,-220,4,8);mapGeo.roadW=W;return R}(),__cmRoads=(typeof applyMapRoadScale==="function"?applyMapRoadScale():0);
window.__steppeMapProbe={height:function(x,z){return hi(x,z)},walk:function(x,z){return Ve(x,z)},doc:function(){return window.__steppeCustomMap||null},roadScale:function(){return mapGeo.__roadScale||0},roads:function(){return [Kx[1]&&Kx[1][Kx[1].length-1],Kx[7]&&Kx[7][Kx[7].length-1]]},info:function(){return window.__steppeMapInfo||null}};
function customMapDoc(){try{const custom=localStorage.getItem("generals-custom-map-v1"),network=localStorage.getItem("generals-match-map-v1");let bots=!1,forceBots=!1,forceNetwork=!1;try{bots=sessionStorage.getItem("steppe-map-mode")==="bots";forceBots=localStorage.getItem("generals-bots-map-priority")==="1";forceNetwork=localStorage.getItem("generals-network-map-priority")==="1";if(forceBots)localStorage.removeItem("generals-bots-map-priority");if(forceNetwork)localStorage.removeItem("generals-network-map-priority")}catch{}const raw=forceNetwork&&!bots&&!forceBots?(network||custom):custom;if(!raw)return null;const d=JSON.parse(raw);return d&&d.v===1&&Array.isArray(d.hills)?d:null}catch(e){return null}}
function applyCustomMapDoc(){const d=customMapDoc();if(!d)return 0;window.__steppeCustomMap=d;const base=160*Math.sqrt(14);let k=(Number(d.size)||base)/base;k=k<.85?.85:(k>1.8?1.8:k);
 if(Math.abs(k-1)>.002){jt=base*k;ht=jt/2;baseRadius=147*Math.sqrt(2)*k;da={x:0,z:-baseRadius};ci={x:baseRadius*Math.sqrt(3)/2,z:baseRadius/2};thirdBaseSite={x:-baseRadius*Math.sqrt(3)/2,z:baseRadius/2};mapBaseSites[0]=da;mapBaseSites[1]=ci;mapBaseSites[2]=thirdBaseSite}
 const customStarts=Array.isArray(d.spawns)?d.spawns.slice(0,3):[];if(customStarts.length){const sites=[da,ci,thirdBaseSite];for(let si=0;si<customStarts.length;si++){const sp=customStarts[si];if(sp&&Number.isFinite(sp.x)&&Number.isFinite(sp.z))sites[si]={x:sp.x,z:sp.z}}da=sites[0];ci=sites[1];thirdBaseSite=sites[2];mapBaseSites.splice(0,mapBaseSites.length,...sites)}
 mapGeo.hills=Array.isArray(d.hills)?d.hills:[];mapGeo.lakes=Array.isArray(d.lakes)?d.lakes:[];mapGeo.forests=Array.isArray(d.forests)?d.forests:[];mapGeo.rocks=Array.isArray(d.rocks)?d.rocks:[];
 mapGeo.paint=Array.isArray(d.paint)?d.paint:[];mapGeo.resources=Array.isArray(d.resources)?d.resources:[];
 window.__steppeMapInfo={name:(function(){try{return localStorage.getItem("generals-match-map-v1-name")||localStorage.getItem("generals-custom-map-name")||""}catch(e){return""}})(),hash:(function(){try{const s=JSON.stringify(d);let h=5381;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}catch(e){return""}})(),scale:k,size:jt,hills:mapGeo.hills.length,lakes:mapGeo.lakes.length,forests:mapGeo.forests.length,rocks:mapGeo.rocks.length,paint:mapGeo.paint.length,resources:mapGeo.resources.length,players:Number(d.players)||0};return 1}
function applyMapRoadScale(){const d=window.__steppeCustomMap;if(!d)return 0;const base=160*Math.sqrt(14);const k=(Number(d.size)||base)/base;if(Array.isArray(d.spawns)&&d.spawns.length){const R=[],W=[],put=(x1,z1,x2,z2,w,bend)=>{const pts=[],n=Math.max(8,Math.ceil(Math.hypot(x2-x1,z2-z1)/24)),dx=x2-x1,dz=z2-z1,l=Math.hypot(dx,dz)||1;for(let i=0;i<=n;i++){const t=i/n,x=x1+dx*t,z=z1+dz*t,o=Math.sin(t*Math.PI)*bend+Math.sin(t*7.7+x1*.013)*2.6+Math.cos(t*11+z2*.011)*1.6;pts.push([x-dz/l*o,z+dx/l*o])}R.push(pts);W.push(w)};const sites=[da,ci,thirdBaseSite];for(const p of sites)put(p.x,p.z,0,0,8,7);for(let i=0;i<sites.length;i++){const a=sites[i],b=sites[(i+1)%sites.length];put(a.x,a.z,b.x,b.z,5,10)}Kx=R;mapGeo.roadW=W;mapGeo.__roadScale=1;return 1}if(Math.abs(k-1)<.002)return 0;for(const L of Kx)for(const p of L){p[0]*=k;p[1]*=k}mapGeo.__roadScale=k;return 1}
function an(a,e,t){const n=Math.max(0,Math.min(1,(t-a)/(e-a)));return n*n*(3-2*n)}function bu(a,e){const t=(a+e)*.5,n=Math.sin(t*.055)*4.5+Math.cos(t*.025)*2;return(a-e)*.70710678-n}function Bl(a,e){return{onBridge:!1,blend:0,deckY:0}}function Eu(a,e){let t=1/0;for(const n of Kx)for(let i=0;i<n.length-1;i++){const[s,r]=n[i],[o,l]=n[i+1],c=o-s,h=l-r,u=c*c+h*h;let d=u>0?((a-s)*c+(e-r)*h)/u:0;d=Math.max(0,Math.min(1,d));const f=s+c*d,g=r+h*d,_=Math.hypot(a-f,e-g);_<t&&(t=_)}return t}function hi(a,e){let h=2.5*Math.sin(a*.021)*Math.cos(e*.018)+1.2*Math.cos(a*.049+e*.031)+.7*Math.sin(e*.077-a*.044),flat=0;for(const p of mapBaseSites)flat=Math.max(flat,1-an(20,45,Math.hypot(a-p.x,e-p.z)));let geo=0;for(const g of mapGeo.hills){const dd=Math.hypot((a-g.x)/(g.ex||1),(e-g.z)/(g.ez||1));geo+=g.h*(1-an(g.r*.42,g.r,dd))}let lake=0;for(const lk of mapGeo.lakes){const dl=Math.hypot(a-lk.x,e-lk.z);lake+=dl<lk.r*2.2?-lk.d*(1-an(lk.r*.5,lk.r*1.75,dl)):0}return 2+h*(1-flat)+geo*(1-flat*.85)+lake}function Ve(a,e){const t=hi(a,e),n=Bl(a,e);if(n.onBridge&&n.blend>.01){const i=Math.max(t,n.deckY);return t+(i-t)*n.blend}return t}function Zs(a,e,t=new w){const i=Ve(a-.65,e),s=Ve(a+.65,e),r=Ve(a,e-.65),o=Ve(a,e+.65);return t.set(i-s,2*.65,r-o).normalize()}function $x(a=2048){const canvas=document.createElement("canvas");canvas.width=canvas.height=a;const ctx=canvas.getContext("2d");ctx.fillStyle="#74805f";ctx.fillRect(0,0,a,a);let seed=654311;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const uv=(x,z)=>[(x/jt+.5)*a,(z/jt+.5)*a];for(let i=0;i<16000;i++){const x=rnd()*a,y=rnd()*a,r=(2+rnd()*26)*a/2048;ctx.fillStyle=rnd()>.5?"rgba(172,166,112,.075)":"rgba(43,69,46,.065)";ctx.beginPath();ctx.ellipse(x,y,r*2.1,r,rnd()*3,0,Math.PI*2);ctx.fill()}for(let i=0;i<900;i++){const x=rnd()*a,y=rnd()*a,r=(14+rnd()*80)*a/2048;ctx.fillStyle=rnd()>.55?"rgba(146,128,92,.16)":"rgba(96,112,74,.15)";ctx.beginPath();ctx.ellipse(x,y,r*1.7,r,rnd()*3,0,Math.PI*2);ctx.fill()}for(const g of mapGeo.hills){const[gx,gy]=uv(g.x,g.z),gr=g.r*a/jt*1.55;ctx.save();ctx.translate(gx,gy);ctx.rotate(((g.x*7+g.z*13)%360)*Math.PI/180);ctx.scale(g.ex||1,g.ez||1);const gh=ctx.createRadialGradient(0,0,gr*.22,0,0,gr);gh.addColorStop(0,"rgba(126,118,102,.95)");gh.addColorStop(.42,"rgba(112,104,88,.8)");gh.addColorStop(1,"rgba(108,100,84,0)");ctx.fillStyle=gh;ctx.beginPath();ctx.arc(0,0,gr,0,Math.PI*2);ctx.fill();ctx.restore();for(let k=0;k<26;k++){const ang=k*2.399+g.x*.02,rr2=gr*(.5+rnd()*.5),sx=gx+Math.cos(ang)*rr2,sy=gy+Math.sin(ang)*rr2;ctx.fillStyle="rgba(88,82,72,.28)";ctx.beginPath();ctx.ellipse(sx,sy,(6+rnd()*16)*a/2048,(3+rnd()*8)*a/2048,ang,0,Math.PI*2);ctx.fill()}}for(const lk of mapGeo.lakes){const[gxx,gyy]=uv(lk.x,lk.z),glr=lk.r*a/jt*1.35;const gl=ctx.createRadialGradient(gxx,gyy,glr*.28,gxx,gyy,glr);gl.addColorStop(0,"rgba(46,88,116,.97)");gl.addColorStop(.8,"rgba(52,96,122,.9)");gl.addColorStop(1,"rgba(58,100,126,0)");ctx.fillStyle=gl;ctx.beginPath();ctx.arc(gxx,gyy,glr,0,Math.PI*2);ctx.fill();ctx.strokeStyle="rgba(196,186,150,.35)";ctx.lineWidth=Math.max(2,lk.r*a/jt*.16);ctx.beginPath();ctx.arc(gxx,gyy,glr*.99,0,Math.PI*2);ctx.stroke()}for(const f of mapGeo.forests){const[fx,fy]=uv(f.x,f.z),fr=f.r*a/jt*1.28;const gf=ctx.createRadialGradient(fx,fy,fr*.3,fx,fy,fr);gf.addColorStop(0,"rgba(32,54,32,.92)");gf.addColorStop(1,"rgba(34,56,34,0)");ctx.fillStyle=gf;ctx.beginPath();ctx.arc(fx,fy,fr,0,Math.PI*2);ctx.fill();for(let k=0;k<Math.min(160,f.n);k++){const ang=k*2.399+f.x*.031,rad=Math.sqrt((k+.5)/f.n)*fr,tx=fx+Math.cos(ang)*rad,ty=fy+Math.sin(ang)*rad;ctx.fillStyle=k%3?"rgba(22,42,24,.5)":"rgba(46,72,42,.42)";ctx.beginPath();ctx.arc(tx,ty,(2.5+rnd()*6)*a/2048,0,Math.PI*2);ctx.fill()}}for(const rk of mapGeo.rocks){const[rx,ry]=uv(rk.x,rk.z);ctx.fillStyle="rgba(72,68,62,.8)";ctx.beginPath();ctx.arc(rx,ry,Math.max(2.4,rk.r*a/jt*1.1),0,Math.PI*2);ctx.fill()}for(const site of mapBaseSites){const[x,y]=uv(site.x,site.z);ctx.fillStyle="rgba(170,157,120,.30)";ctx.beginPath();ctx.arc(x,y,132*a/2048,0,Math.PI*2);ctx.fill()}ctx.lineCap="round";ctx.lineJoin="round";for(let ri=0;ri<Kx.length;ri++){const pts=Kx[ri],w=(mapGeo.roadW&&mapGeo.roadW[ri])||5,main=ri<6;const trace=()=>{ctx.beginPath();for(let i=0;i<pts.length;i++){const[px,py]=uv(pts[i][0],pts[i][1]);i?ctx.lineTo(px,py):ctx.moveTo(px,py)}};trace();ctx.strokeStyle=main?"rgba(74,70,64,.9)":"rgba(120,102,72,.85)";ctx.lineWidth=Math.max(2.5,w*1.9*a/jt);ctx.stroke();trace();ctx.strokeStyle=main?"rgba(106,102,94,.95)":"rgba(158,138,98,.92)";ctx.lineWidth=Math.max(1.8,w*1.25*a/jt);ctx.stroke()}for(let i=0;i<26000;i++){const x=rnd()*a,y=rnd()*a;ctx.fillStyle=rnd()>.5?"rgba(217,205,159,.1)":"rgba(35,49,34,.09)";ctx.fillRect(x,y,1+rnd()*2,1+rnd()*1.6)}{const __pm=mapGeo.paint||[];if(__pm.length){const __col={grass:"rgba(96,126,58,",soil:"rgba(126,98,66,",sand:"rgba(206,186,136,",bridge:"rgba(150,142,126,"};for(const __t of ["grass","soil","sand","bridge"])for(const __p of __pm){if(__p.t!==__t)continue;const[__px,__py]=uv(__p.x,__p.z),__pr=Math.max(1.5,__p.r*a/jt);const __c=__col[__t]||"rgba(0,0,0,";ctx.fillStyle=__c+".5)";ctx.beginPath();ctx.arc(__px,__py,__pr,0,Math.PI*2);ctx.fill();ctx.fillStyle=__c+".75)";ctx.beginPath();ctx.arc(__px,__py,__pr*.62,0,Math.PI*2);ctx.fill();}}}const mini=document.createElement("canvas");mini.width=mini.height=256;mini.getContext("2d").drawImage(canvas,0,0,256,256);return{albedoCanvas:canvas,minimapCanvas:mini}}class Zx{constructor(){this.cellSize=2,this.cols=Math.floor(jt/this.cellSize),this.rows=Math.floor(jt/this.cellSize),this.staticBlocked=new Uint8Array(this.cols*this.rows),this.dynamicBlocked=new Uint8Array(this.cols*this.rows),this._bakeTerrainWalkability()}worldToGrid(e,t){const n=Math.max(0,Math.min(this.cols-1,Math.floor((e+ht)/this.cellSize))),i=Math.max(0,Math.min(this.rows-1,Math.floor((t+ht)/this.cellSize)));return{c:n,r:i}}gridToWorld(e,t){return{x:(e+.5)*this.cellSize-ht,z:(t+.5)*this.cellSize-ht}}isWalkable(e,t){if(e<1||t<1||e>=this.cols-1||t>=this.rows-1)return!1;const n=t*this.cols+e;return this.staticBlocked[n]===0&&this.dynamicBlocked[n]===0}_bakeTerrainWalkability(){for(let e=0;e<this.rows;e++)for(let t=0;t<this.cols;t++){const{x:n,z:i}=this.gridToWorld(t,e),s=e*this.cols+t;if(Math.abs(n)>ht-6||Math.abs(i)>ht-6){this.staticBlocked[s]=1;continue}const r=Bl(n,i);if(r.onBridge&&r.blend>.25){this.staticBlocked[s]=0;continue}if(hi(n,i)<us+.12){this.staticBlocked[s]=1;continue}Zs(n,i).y<.62&&(this.staticBlocked[s]=1)}}markCircleStatic(e,t,n){const i=Math.ceil(n/this.cellSize)+1,s=this.worldToGrid(e,t);for(let r=-i;r<=i;r++)for(let o=-i;o<=i;o++){const l=s.c+o,c=s.r+r;if(l<0||c<0||l>=this.cols||c>=this.rows)continue;const h=this.gridToWorld(l,c);Math.hypot(h.x-e,h.z-t)<=n&&(this.staticBlocked[c*this.cols+l]=1)}}setDynamicBox(e,t,n,i,s){const r=this.worldToGrid(e-n,t-i),o=this.worldToGrid(e+n,t+i);for(let l=r.r;l<=o.r;l++)for(let c=r.c;c<=o.c;c++){const h=l*this.cols+c;s?this.dynamicBlocked[h]=Math.min(255,this.dynamicBlocked[h]+1):this.dynamicBlocked[h]=Math.max(0,this.dynamicBlocked[h]-1)}}findNearestWalkable(e,t){if(this.isWalkable(e,t))return{c:e,r:t};for(let n=1;n<=12;n++)for(let i=-n;i<=n;i++)for(let s=-n;s<=n;s++){if(Math.abs(i)!==n&&Math.abs(s)!==n)continue;const r=e+s,o=t+i;if(this.isWalkable(r,o))return{c:r,r:o}}return{c:e,r:t}}findPath(e,t,n,i){const s=this.worldToGrid(e,t),r=this.worldToGrid(n,i),o=this.findNearestWalkable(s.c,s.r),l=this.findNearestWalkable(r.c,r.r);if(o.c===l.c&&o.r===l.r)return[this.isWalkable(r.c,r.r)?{x:n,z:i}:this.gridToWorld(l.c,l.r)];if(this.isWalkable(s.c,s.r)&&this.isWalkable(r.c,r.r)&&this._hasLineOfSight(e,t,n,i))return[{x:n,z:i}];const c=this.cols*this.rows,h=new Float32Array(c);h.fill(1e9);const u=new Int32Array(c);u.fill(-1);const d=new Uint8Array(c),f=o.r*this.cols+o.c,g=l.r*this.cols+l.c;h[f]=0;const _=[f],m=[Math.hypot(l.c-o.c,l.r-o.r)],p=(A,D)=>{let L=_.length;for(_.push(A),m.push(D);L>0;){const B=L-1>>1;if(m[B]<=D)break;_[L]=_[B],m[L]=m[B],L=B}_[L]=A,m[L]=D},M=()=>{const A=_[0],D=_.pop(),L=m.pop();if(_.length>0){let B=0;const U=_.length;for(;;){let z=(B<<1)+1,W=z+1,O=B;if(z<U&&m[z]<L&&(O=z),W<U&&m[W]<(O===B?L:m[O])&&(O=W),O===B)break;_[B]=_[O],m[B]=m[O],B=O}_[B]=D,m[B]=L}return A},T=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[-1,1,1.4142],[1,-1,1.4142],[-1,-1,1.4142]];let x=!1,C=0;for(;_.length>0&&C<this.cols*this.rows;){const A=M();if(d[A])continue;if(A===g){x=!0;break}d[A]=1,C++;const D=A%this.cols,L=A/this.cols|0,B=h[A];for(const[U,z,W]of T){const O=D+U,$=L+z;if(!this.isWalkable(O,$)||U!==0&&z!==0&&(!this.isWalkable(D+U,L)||!this.isWalkable(D,L+z)))continue;const Y=$*this.cols+O;if(d[Y])continue;const fe=B+W;if(fe<h[Y]){h[Y]=fe,u[Y]=A;const Ae=Math.hypot(l.c-O,l.r-$);p(Y,fe+Ae)}}}if(!x)return[];const R=[];let S=g;for(;S!==-1&&S!==f;){const A=S%this.cols,D=S/this.cols|0;R.push(this.gridToWorld(A,D)),S=u[S]}R.reverse();const P=[];let y={x:e,z:t},v=0;for(;v<R.length;){let A=v;for(let D=R.length-1;D>v;D--)if(this._hasLineOfSight(y.x,y.z,R[D].x,R[D].z)){A=D;break}P.push(R[A]),y=R[A],v=A+1}return P.length>0&&this.isWalkable(r.c,r.r)&&(P[P.length-1]={x:n,z:i}),P}_hasLineOfSight(e,t,n,i){const s=Math.hypot(n-e,i-t),r=Math.max(2,Math.ceil(s/1.1));for(let o=1;o<r;o++){const l=o/r,c=e+(n-e)*l,h=t+(i-t)*l,u=this.worldToGrid(c,h);if(!this.isWalkable(u.c,u.r))return!1}return!0}}function Jx(a,e){const group=new Rt;group.name="TerrainGroup";const nav=new Zx,geometry=new mi(jt,jt,256,256);geometry.rotateX(-Math.PI/2);const pos=geometry.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,hi(pos.getX(i),pos.getZ(i)));geometry.computeVertexNormals();const {albedoCanvas,minimapCanvas}=$x(1024),tex=new Ni(albedoCanvas);tex.colorSpace=ft;tex.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());const ground=new de(geometry,new At({map:tex,roughness:.93,metalness:.03}));ground.name="GroundTerrain";ground.receiveShadow=!0;group.add(ground);for(const lk of mapGeo.lakes){const wg=new mi(lk.r*2.85,lk.r*2.85,1,1);wg.rotateX(-Math.PI/2);const wm=new de(wg,new At({color:"#2f5f7c",transparent:!0,opacity:.82,roughness:.16,metalness:.18}));wm.position.set(lk.x,us+.55,lk.z);group.add(wm)}a.add(group);try{const rockA=new At({color:"#6b675f",roughness:.95,metalness:.04}),rockB=new At({color:"#54504a",roughness:.97,metalness:.03}),trunkM=new At({color:"#4a3a2a",roughness:.95,metalness:.02}),pineM=new At({color:"#2e4a2c",roughness:.92,metalness:.02}),leafM=new At({color:"#3f5c2e",roughness:.92,metalness:.02}),birchM=new At({color:"#5c7a44",roughness:.92,metalness:.02}),birchTrunkM=new At({color:"#cfc8b6",roughness:.9,metalness:.02}),bushM=new At({color:"#425c31",roughness:.95,metalness:.02}),logM=new At({color:"#5a4632",roughness:.95,metalness:.02});const UPV=new w(0,1,0),AXX=new w(1,0,0),_q4=new en,_q2=new en,_m4=new Ne,_v=new w,_s=new w;const P={rockA:[],rockB:[],trunk:[],cone1:[],cone2:[],birchTrunk:[],birchLeaf:[],oakTrunk:[],oakLeaf:[],bush:[],log:[],stump:[]};const rec=(arr,x,y,z,sx,sy,sz,ry,tilt)=>arr.push(x,y,z,sx,sy,sz,ry,tilt||0);for(const rc of mapGeo.rocks){for(let k=0;k<rc.n;k++){const ang=k*2.399+rc.x*.017,rad=(k/rc.n)*rc.r*1.15,x=rc.x+Math.cos(ang)*rad,z=rc.z+Math.sin(ang)*rad,y=hi(x,z),sc=rc.s*(.62+(k*37%10)/16);rec(k%2?P.rockA:P.rockB,x,y+rc.s*.18,z,sc,sc*(.7+(k%3)*.14),sc,k*1.71,(k*1.13)%1.2)}nav.markCircleStatic(rc.x,rc.z,rc.r+rc.s*1.7)}for(const fc of mapGeo.forests){const n=fc.n;for(let k=0;k<n;k++){const ang=k*2.399963+fc.x*.031,rad=Math.sqrt((k+.5)/n)*fc.r*(.8+.38*(((k*73)%97)/97)),x=fc.x+Math.cos(ang)*rad,z=fc.z+Math.sin(ang)*rad;if(Math.abs(x)>ht-10||Math.abs(z)>ht-10)continue;const y=hi(x,z);if(y<us+.9)continue;const typ=(k*17+((fc.x|0)*13+(fc.z|0)*7))%10,h=fc.h*(.62+((k*53)%10)/14),ry=k*2.399963;if(typ<5){rec(P.trunk,x,y+h*.21,z,1,h*.42,1,ry,.05*((k%5)-2));rec(P.cone1,x,y+h*.66,z,h*.36,h*.55,h*.36,ry,.05*((k%3)-1));rec(P.cone2,x,y+h*1.02,z,h*.24,h*.46,h*.24,ry+1.3,.04*((k%3)-1))}else if(typ<8){rec(P.birchTrunk,x,y+h*.27,z,1,h*.54,1,ry,.06*((k%5)-2));rec(P.birchLeaf,x,y+h*.82,z,h*.34,h*.3,h*.34,ry,.05*((k%3)-1))}else{rec(P.oakTrunk,x,y+h*.3,z,1,h*.6,1,ry,.05*((k%5)-2));rec(P.oakLeaf,x,y+h*.92,z,h*.44,h*.38,h*.44,ry,.05*((k%3)-1))}if(k%4===0)rec(P.bush,x+Math.cos(ang+2)*2.4,y+.42,z+Math.sin(ang+2)*2.4,1.15,.75,1.15,ry*1.7,0);if(k%23===0)rec(P.log,x+Math.cos(ang-1)*3.2,y+.34,z+Math.sin(ang-1)*3.2,1.9,.36,.36,ry*2.3,1.45);if(k%37===0)rec(P.stump,x+Math.cos(ang+4)*2.8,y+.22,z+Math.sin(ang+4)*2.8,1,.9,1,ry,.08)}}const fill=(geo,mat,arr,cast)=>{if(!arr.length)return;const im=new _f(geo,mat,arr.length/8);im.castShadow=cast!==!1;im.receiveShadow=!0;im.frustumCulled=!1;for(let i=0;i<arr.length/8;i++){const o=i*8;_v.set(arr[o],arr[o+1],arr[o+2]);_s.set(arr[o+3],arr[o+4],arr[o+5]);_q4.setFromAxisAngle(UPV,arr[o+6]);if(arr[o+7]){_q2.setFromAxisAngle(AXX,arr[o+7]);_q4.multiply(_q2)}_m4.compose(_v,_q4,_s);im.setMatrixAt(i,_m4)}im.instanceMatrix.needsUpdate=!0;group.add(im)};fill(new An(.34,.46,1,6),trunkM,P.trunk);fill(new rr(1,1,7),pineM,P.cone1);fill(new rr(1,1,7),pineM,P.cone2);fill(new An(.14,.2,1,5),birchTrunkM,P.birchTrunk);fill(new Al(1,1),birchM,P.birchLeaf);fill(new An(.2,.34,1,6),trunkM,P.oakTrunk);fill(new Al(1,1),leafM,P.oakLeaf);fill(new Al(1,1),bushM,P.bush);fill(new An(.3,.3,1,6),logM,P.log);fill(new An(.5,.56,1,6),trunkM,P.stump);fill(new xa(1,0),rockA,P.rockA);fill(new xa(1,0),rockB,P.rockB)}catch(_q){}return{group,terrainMesh:ground,waterMesh:null,navGrid:nav,minimapCanvas,getTerrainHeight:Ve,getTerrainNormal:Zs}}class Qx{constructor(e,t=-46,n=46){this.domElement=e,this.camera=new kt(44,window.innerWidth/window.innerHeight,.5,850),this.target=new w(t,Ve(t,n),n),this.desiredTarget=this.target.clone(),this.defaultYaw=0,this.defaultPitch=ie.degToRad(53),this.defaultDistance=54,this.yaw=this.defaultYaw,this.desiredYaw=this.defaultYaw,this.pitch=this.defaultPitch,this.desiredPitch=this.defaultPitch,this.distance=this.defaultDistance,this.desiredDistance=this.defaultDistance,this.minDistance=8.5,this.maxDistance=240,this.boundLimit=ht-12,this.inspectTarget=null,this.inspectAutoOrbit=!1,this.isInspectDragging=!1,this.onInspectChange=null,this.keys=new Set,this.shouldBlockKeyA=null,this.shouldBlockQE=null,this.isPanningDrag=!1,this.isRotatingDrag=!1,this.dragButton=-1,this.dragStart={x:0,y:0},this.lastPointer={x:0,y:0},this.edgePointer=null,this.didDragPan=!1,this.activeTouches=new Map,this.lastPinchDist=0,this.lastTouchMid={x:0,y:0},this.isTouchMulti=!1,this._bindEvents(),this._applyCameraTransform()}_bindEvents(){window.addEventListener("pointermove",e=>{this.edgePointer=e.pointerType==="mouse"&&e.buttons===0?{x:e.clientX,y:e.clientY}:null},true),window.addEventListener("pointerdown",()=>{this.edgePointer=null},true),document.addEventListener("pointerout",e=>{if(!e.relatedTarget)this.edgePointer=null},true),window.addEventListener("blur",()=>{this.edgePointer=null}),document.addEventListener("visibilitychange",()=>{if(document.hidden)this.edgePointer=null}),window.addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;const t=e.code;this.keys.add(t),this.keysSeq=(this.keysSeq||[]).filter(c=>c!==t),this.keysSeq.push(t),t==="KeyR"&&this.resetAngle()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code),this.keysSeq=(this.keysSeq||[]).filter(c=>c!==e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.keysSeq=[],this.isPanningDrag=!1,this.isRotatingDrag=!1}),this.domElement.addEventListener("wheel",e=>{e.preventDefault();const t=.045+this.desiredDistance*.0012,n=Math.sign(e.deltaY)*Math.min(Math.abs(e.deltaY),120)*t;if(this.desiredDistance=ie.clamp(this.desiredDistance+n,this.inspectTarget?6.5:this.minDistance,this.maxDistance),!this.inspectTarget){const i=(this.desiredDistance-this.minDistance)/(this.maxDistance-this.minDistance);this.desiredPitch=ie.degToRad(34+i*34)}},{passive:!1}),this.domElement.addEventListener("pointerdown",e=>{if(this.inspectTarget&&(e.button===0||e.button===2)){this.isInspectDragging=!0,this.inspectAutoOrbit=!1,this.dragButton=e.button,this.dragStart.x=e.clientX,this.dragStart.y=e.clientY,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY,this.didDragPan=!1;return}e.button===1?(this.isPanningDrag=!0,this.dragButton=e.button,this.dragStart.x=e.clientX,this.dragStart.y=e.clientY,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY,this.didDragPan=!1):(e.button===2||e.button===0&&e.altKey)&&(this.isRotatingDrag=!0,this.dragButton=e.button,this.dragStart.x=e.clientX,this.dragStart.y=e.clientY,this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY,this.didDragPan=!1)}),window.addEventListener("pointermove",e=>{const t=e.clientX-this.lastPointer.x,n=e.clientY-this.lastPointer.y;if(this.lastPointer.x=e.clientX,this.lastPointer.y=e.clientY,this.isInspectDragging)Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>5&&(this.didDragPan=!0),this.desiredYaw-=t*.008,this.desiredPitch=ie.clamp(this.desiredPitch+n*.0055,ie.degToRad(12),ie.degToRad(72));else if(this.isPanningDrag){if(Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>6&&(this.didDragPan=!0),this.didDragPan){const s=this.distance*.0018;this._panByScreenDelta(-t*s,-n*s)}}else this.isRotatingDrag&&(Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>5&&(this.didDragPan=!0),(this.didDragPan||this.dragButton===0)&&(this.desiredYaw-=t*.0072,this.desiredPitch=ie.clamp(this.desiredPitch+n*.005,ie.degToRad(16),ie.degToRad(72))))}),window.addEventListener("pointerup",e=>{this.isInspectDragging&&e.button===this.dragButton&&(this.isInspectDragging=!1,this.dragButton=-1),this.isPanningDrag&&e.button===this.dragButton&&(this.isPanningDrag=!1,this.dragButton=-1),this.isRotatingDrag&&e.button===this.dragButton&&(this.isRotatingDrag=!1,this.dragButton=-1)}),this.domElement.addEventListener("touchstart",e=>{if(e.touches.length===2){e.preventDefault(),this.isTouchMulti=!0;const[t,n]=e.touches;this.lastPinchDist=Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY),this.lastTouchMid.x=(t.clientX+n.clientX)*.5,this.lastTouchMid.y=(t.clientY+n.clientY)*.5}},{passive:!1}),this.domElement.addEventListener("touchmove",e=>{if(e.touches.length===2){e.preventDefault();const[t,n]=e.touches,i=Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY),s=(t.clientX+n.clientX)*.5,r=(t.clientY+n.clientY)*.5;if(this.lastPinchDist>0){const l=(this.lastPinchDist-i)*.09;this.desiredDistance=ie.clamp(this.desiredDistance+l,this.minDistance,this.maxDistance)}const o=this.distance*.0022;this._panByScreenDelta(-(s-this.lastTouchMid.x)*o,-(r-this.lastTouchMid.y)*o),this.lastPinchDist=i,this.lastTouchMid.x=s,this.lastTouchMid.y=r}},{passive:!1}),this.domElement.addEventListener("touchend",e=>{e.touches.length<2&&(this.isTouchMulti=!1,this.lastPinchDist=0)})}_panByScreenDelta(e,t){const n=Math.sin(this.yaw),i=Math.cos(this.yaw);this.desiredTarget.x+=e*i+t*-n,this.desiredTarget.z+=e*-n+t*-i,this._clampTarget()}_clampTarget(){this.desiredTarget.x=ie.clamp(this.desiredTarget.x,-this.boundLimit,this.boundLimit),this.desiredTarget.z=ie.clamp(this.desiredTarget.z,-this.boundLimit,this.boundLimit)}resetAngle(){this.inspectTarget&&this.exitInspect(),this.desiredYaw=this.defaultYaw,this.desiredPitch=this.defaultPitch,this.desiredDistance=this.defaultDistance}inspectEntity(e){!e||!e.alive||(this.inspectTarget=e,this.inspectAutoOrbit=!0,this.desiredTarget.x=e.x,this.desiredTarget.z=e.z,this.desiredPitch=ie.degToRad(26),e.kind==="building"?this.desiredDistance=e.type==="command_center"?22:17:this.desiredDistance=11.5,this.onInspectChange&&this.onInspectChange(e))}exitInspect(){this.inspectTarget&&(this.inspectTarget=null,this.inspectAutoOrbit=!1,this.isInspectDragging=!1,this.desiredPitch=this.defaultPitch,this.desiredDistance=this.defaultDistance,this.onInspectChange&&this.onInspectChange(null))}jumpTo(e,t){this.inspectTarget&&this.exitInspect(),this.desiredTarget.x=e,this.desiredTarget.z=t,this._clampTarget()}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}update(e,t=null){let n=0,i=0;const K=this.keys,Sq=this.keysSeq||[],seqT=x=>Sq.lastIndexOf(x);const upA=K.has("KeyW")||K.has("ArrowUp"),dnA=K.has("KeyS")||K.has("ArrowDown"),rtA=K.has("KeyD")||K.has("ArrowRight"),lfA=((!this.shouldBlockKeyA||!this.shouldBlockKeyA())&&K.has("KeyA"))||K.has("ArrowLeft");const keyX=rtA||lfA,keyY=upA||dnA;const ep=this.edgePointer;if(ep&&!this.inspectTarget&&!this.isPanningDrag&&!this.isRotatingDrag&&!this.isInspectDragging&&!this.isTouchMulti&&document.hasFocus()&&ep.x>=0&&ep.y>=0&&ep.x<window.innerWidth&&ep.y<window.innerHeight&&document.elementFromPoint(ep.x,ep.y)===this.domElement){const edge=12,ex=(ep.x>=window.innerWidth-edge?1:0)-(ep.x<edge?1:0),ey=(ep.y<edge?1:0)-(ep.y>=window.innerHeight-edge?1:0);if(!keyX&&ex!==0)n+=ex;if(!keyY&&ey!==0)i+=ey}if(upA&&dnA){Math.max(seqT("KeyW"),seqT("ArrowUp"))>=Math.max(seqT("KeyS"),seqT("ArrowDown"))?i+=1:i-=1}else if(upA)i+=1;else if(dnA)i-=1;if(rtA&&lfA){Math.max(seqT("KeyD"),seqT("ArrowRight"))>=Math.max(seqT("KeyA"),seqT("ArrowLeft"))?n+=1:n-=1}else if(rtA)n+=1;else if(lfA)n-=1;if(n!==0||i!==0){this.inspectTarget&&this.exitInspect();const c=Math.hypot(n,i),h=(28+this.distance*.55)*e;this._panByScreenDelta(n/c*h,i/c*h)}(!this.shouldBlockQE||!this.shouldBlockQE())&&(this.keys.has("KeyQ")&&(this.inspectAutoOrbit=!1,this.desiredYaw+=1.45*e),this.keys.has("KeyE")&&(this.inspectAutoOrbit=!1,this.desiredYaw-=1.45*e)),this.inspectTarget&&(this.inspectTarget.alive?(this.desiredTarget.x=this.inspectTarget.x,this.desiredTarget.z=this.inspectTarget.z,this.inspectAutoOrbit&&!this.isInspectDragging&&(this.desiredYaw+=.35*e)):this.exitInspect());const r=1-Math.exp(-12*e);this.target.x+=(this.desiredTarget.x-this.target.x)*r,this.target.z+=(this.desiredTarget.z-this.target.z)*r;const o=this.inspectTarget?this.inspectTarget.kind==="building"?2.8:1.3:0,l=Math.max(.2,Ve(this.target.x,this.target.z))+o;this.target.y+=(l-this.target.y)*Math.min(1,e*7),this.distance+=(this.desiredDistance-this.distance)*r,this.yaw+=(this.desiredYaw-this.yaw)*r,this.pitch+=(this.desiredPitch-this.pitch)*r,this._applyCameraTransform(),t&&(t.position.set(this.target.x+36,this.target.y+52,this.target.z+28),t.target.position.copy(this.target),t.target.updateMatrixWorld())}_applyCameraTransform(){const e=Math.cos(this.pitch)*this.distance,t=Math.sin(this.pitch)*this.distance,n=this.target.x+Math.sin(this.yaw)*e,i=this.target.z+Math.cos(this.yaw)*e,s=Math.max(Ve(n,i)+4,this.target.y+t);this.camera.position.set(n,s,i),this.camera.lookAt(this.target)}getViewFrustumGroundQuad(){const e=[[-1,1],[1,1],[1,-1],[-1,-1]],t=[],n=new pu,i=new qn(new w(0,1,0),-1.2),s=new w;for(const[r,o]of e)n.setFromCamera({x:r,y:o},this.camera),n.ray.intersectPlane(i,s)?t.push({x:s.x,z:s.z}):t.push({x:this.target.x,z:this.target.z});return t}}class ev{constructor(){this.ctx=null,this.master=null,this.noiseBuffer=null,this.muted=!1,this.masterVolume=.55,this.cameraTarget={x:-44,z:44},this.engineOsc=null,this.engineGain=null,this.voiceEnabled=!0,this.alertEnabled=!0,this.lastAlertTime=-1e9,this.lastIncomingHit=-1e9,this.lastReadyTime=-1e9,this.voiceIndex={14:0,16:0,17:0},this.voiceAudio=null,this.voiceAudioIsAlert=!1,this._unlockBound=()=>this.unlock(),window.addEventListener("pointerdown",this._unlockBound,{passive:!0}),window.addEventListener("keydown",this._unlockBound,{passive:!0})}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.masterVolume,this.master.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(2),this._initEngineLoop()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}_createNoiseBuffer(e){const t=this.ctx.sampleRate,n=Math.floor(t*e),i=this.ctx.createBuffer(1,n,t),s=i.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;return i}_initEngineLoop(){if(!this.ctx)return;const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=46;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=115;const n=this.ctx.createGain();n.gain.value=0,e.connect(t),t.connect(n),n.connect(this.master),e.start(),this.engineOsc=e,this.engineGain=n}setCameraTarget(e,t,d=54){this.cameraTarget.x=e,this.cameraTarget.z=t,this.cameraDistance=d}resetVoiceTimers(){this.lastAlertTime=-1e9,this.lastIncomingHit=-1e9,this.lastReadyTime=-1e9,this.voiceAudio&&(this.voiceAudio.pause(),this.voiceAudio=null)}playHackerAlert(){try{const t=(typeof Q!=="undefined"&&Q&&Q.matchTime)||0;if(t-(this._lastHackerAlert||-1e9)<7)return;this._lastHackerAlert=t;const a=new Audio("./audio/alerts/hacker-detected.mp3?rev=20261220");a.volume=.85;a.play().catch(()=>{})}catch{}}playVoice(cat,x,z,now,variant=1){const alert=cat===14;if(alert?!this.alertEnabled:this.muted||!this.voiceEnabled)return;if(!alert&&now-this.lastReadyTime<3)return;if(!alert&&this.voiceAudio&&!this.voiceAudio.paused)return;if(alert){if(this.voiceAudio&&!this.voiceAudio.paused&&!this.voiceAudio.ended)return;if((now||0)-(this.lastAlertTime||-1e9)<10)return;try{this.voiceAudio&&this.voiceAudio.pause()}catch{}this.voiceAudio=null}const idx=variant;const a=new Audio(`./audio/voices/P${cat}-V${idx}.mp3?rev=20261215`);a.volume=alert?.9:Math.max(0,Math.min(1,this._spatial(x,z).atten*Math.max(.08,Math.min(1,35/(this.cameraDistance||54)))));if(!alert&&a.volume<.025)return;this.voiceAudio=a;this.voiceAudioIsAlert=alert;if(alert)this.lastAlertTime=now;else this.lastReadyTime=now;a.addEventListener("ended",()=>{if(this.voiceAudio===a)this.voiceAudio=null},{once:!0});a.play().catch(()=>{if(this.voiceAudio===a)this.voiceAudio=null})}toggleMute(){return this.muted=!this.muted,this.muted&&this.voiceAudio&&!this.voiceAudioIsAlert&&this.voiceAudio.pause(),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.masterVolume,this.ctx.currentTime,.03),this.muted}_spatial(e,t){const n=e-this.cameraTarget.x,i=t-this.cameraTarget.z,s=Math.hypot(n,i),r=Math.max(.06,Math.min(1,1-(s-14)/95)),o=Math.max(-.85,Math.min(.85,n/48));return{atten:r,pan:o}}_createPanner(e){if(this.ctx.createStereoPanner){const t=this.ctx.createStereoPanner();return t.pan.value=e,t.connect(this.master),t}return this.master}playTankShot(e,t){if(this.muted)return;const a=new Audio("./audio/tank-shot.wav?rev=20261216");a.volume=Math.min(1,this._spatial(e,t).atten*Math.max(.08,Math.min(1,35/(this.cameraDistance||54))));a.play().catch(()=>{})}playCannon(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.08)return;const s=this.ctx.currentTime,r=this._createPanner(i),o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(145,s),o.frequency.exponentialRampToValueAtTime(28,s+.24);const l=this.ctx.createGain();l.gain.setValueAtTime(.65*n,s),l.gain.exponentialRampToValueAtTime(.001,s+.28),o.connect(l),l.connect(r),o.start(s),o.stop(s+.3);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(750,s),h.frequency.exponentialRampToValueAtTime(160,s+.34),h.Q.value=.9;const u=this.ctx.createGain();u.gain.setValueAtTime(.58*n,s),u.gain.exponentialRampToValueAtTime(.001,s+.36),c.connect(h),h.connect(u),u.connect(r),c.start(s,Math.random()*.5,.38)}playJavelinLaunch(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.07)return;const s=this.ctx.currentTime,r=this._createPanner(i),o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(160,s),o.frequency.exponentialRampToValueAtTime(42,s+.14);const l=this.ctx.createGain();l.gain.setValueAtTime(.36*n,s),l.gain.exponentialRampToValueAtTime(.001,s+.16),o.connect(l),l.connect(r),o.start(s),o.stop(s+.17);const c=s+.2,h=this.ctx.createBufferSource();h.buffer=this.noiseBuffer;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(480,c),u.frequency.exponentialRampToValueAtTime(1400,c+.25),u.frequency.exponentialRampToValueAtTime(320,c+.85),u.Q.value=.7;const d=this.ctx.createGain();d.gain.setValueAtTime(.001,c),d.gain.linearRampToValueAtTime(.55*n,c+.08),d.gain.exponentialRampToValueAtTime(.001,c+.9),h.connect(u),u.connect(d),d.connect(r),h.start(c,Math.random()*.4,.95)}playRPGLaunch(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.07)return;const s=this.ctx.currentTime,r=this._createPanner(i),o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(195,s),o.frequency.exponentialRampToValueAtTime(38,s+.18);const l=this.ctx.createGain();l.gain.setValueAtTime(.42*n,s),l.gain.exponentialRampToValueAtTime(.001,s+.2),o.connect(l),l.connect(r),o.start(s),o.stop(s+.21);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(980,s),h.frequency.exponentialRampToValueAtTime(240,s+.46),h.Q.value=.75;const u=this.ctx.createGain();u.gain.setValueAtTime(.52*n,s),u.gain.exponentialRampToValueAtTime(.001,s+.48),c.connect(h),h.connect(u),u.connect(r),c.start(s,Math.random()*.5,.5)}playERABlast(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.08)return;const s=this.ctx.currentTime,r=this._createPanner(i),o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(520,s),o.frequency.exponentialRampToValueAtTime(95,s+.14);const l=this.ctx.createGain();l.gain.setValueAtTime(.45*n,s),l.gain.exponentialRampToValueAtTime(.001,s+.16),o.connect(l),l.connect(r),o.start(s),o.stop(s+.17);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(2200,s),h.Q.value=1.1;const u=this.ctx.createGain();u.gain.setValueAtTime(.55*n,s),u.gain.exponentialRampToValueAtTime(.001,s+.19),c.connect(h),h.connect(u),u.connect(r),c.start(s,Math.random()*.5,.21)}playKombatLaunch(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.08)return;const s=this.ctx.currentTime,r=this._createPanner(i),o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(280,s),o.frequency.exponentialRampToValueAtTime(55,s+.22);const l=this.ctx.createGain();l.gain.setValueAtTime(.48*n,s),l.gain.exponentialRampToValueAtTime(.001,s+.24),o.connect(l),l.connect(r),o.start(s),o.stop(s+.25);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1400,s),h.frequency.exponentialRampToValueAtTime(420,s+.55),h.Q.value=1.6;const u=this.ctx.createGain();u.gain.setValueAtTime(.44*n,s),u.gain.exponentialRampToValueAtTime(.001,s+.58),c.connect(h),h.connect(u),u.connect(r),c.start(s,Math.random()*.4,.6)}playTuchaSmoke(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.08)return;const s=this.ctx.currentTime,r=this._createPanner(i);for(let h=0;h<4;h++){const u=s+h*.065,d=this.ctx.createOscillator();d.type="sine",d.frequency.setValueAtTime(160+h*18,u),d.frequency.exponentialRampToValueAtTime(42,u+.09);const f=this.ctx.createGain();f.gain.setValueAtTime(.32*n,u),f.gain.exponentialRampToValueAtTime(.001,u+.1),d.connect(f),f.connect(r),d.start(u),d.stop(u+.11)}const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(750,s+.18),l.Q.value=.6;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.34*n,s+.28),c.gain.exponentialRampToValueAtTime(.001,s+1.15),o.connect(l),l.connect(c),c.connect(r),o.start(s,Math.random()*.3,1.2)}playMGBurst(e,t){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:n,pan:i}=this._spatial(e,t);if(n<.08)return;const s=this.ctx.currentTime,r=this._createPanner(i),o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(240+Math.random()*40,s),o.frequency.exponentialRampToValueAtTime(65,s+.075);const l=this.ctx.createGain();l.gain.setValueAtTime(.24*n,s),l.gain.exponentialRampToValueAtTime(.001,s+.085),o.connect(l),l.connect(r),o.start(s),o.stop(s+.09);const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=1450,h.Q.value=1.4;const u=this.ctx.createGain();u.gain.setValueAtTime(.26*n,s),u.gain.exponentialRampToValueAtTime(.001,s+.07),c.connect(h),h.connect(u),u.connect(r),c.start(s,Math.random()*.6,.08)}playExplosion(e,t,n=1){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const{atten:i,pan:s}=this._spatial(e,t);if(i<.07)return;const r=this.ctx.currentTime,o=this._createPanner(s),l=Math.min(1.6,.45*Math.sqrt(n)),c=Math.min(1,.52*Math.sqrt(n))*i,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(92/Math.sqrt(n),r),h.frequency.exponentialRampToValueAtTime(18,r+l*.85);const u=this.ctx.createGain();u.gain.setValueAtTime(c*.9,r),u.gain.exponentialRampToValueAtTime(.001,r+l),h.connect(u),u.connect(o),h.start(r),h.stop(r+l+.04);const d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(950,r),f.frequency.exponentialRampToValueAtTime(110,r+l);const g=this.ctx.createGain();g.gain.setValueAtTime(c,r),g.gain.exponentialRampToValueAtTime(.001,r+l),d.connect(f),f.connect(g),g.connect(o),d.start(r,Math.random()*.4,l+.05)}playSelect(){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(640,e),t.frequency.exponentialRampToValueAtTime(880,e+.045);const n=this.ctx.createGain();n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.065)}playOrder(e=!1){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const t=this.ctx.currentTime;(e?[520,780]:[440,560]).forEach((i,s)=>{const r=t+s*.055,o=this.ctx.createOscillator();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(i,r);const l=this.ctx.createGain();l.gain.setValueAtTime(.15,r),l.gain.exponentialRampToValueAtTime(.001,r+.075),o.connect(l),l.connect(this.master),o.start(r),o.stop(r+.08)})}playBuildStart(){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="triangle",t.frequency.setValueAtTime(320,e),t.frequency.setValueAtTime(480,e+.06);const n=this.ctx.createGain();n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.17)}playUnitReady(){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const e=this.ctx.currentTime;[523.25,659.25,783.99].forEach((t,n)=>{const i=e+n*.075,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(t,i);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,i),r.gain.exponentialRampToValueAtTime(.001,i+.19),s.connect(r),r.connect(this.master),s.start(i),s.stop(i+.2)})}playSell(){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const e=this.ctx.currentTime;[880,1318.5].forEach((t,n)=>{const i=e+n*.065,s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(t,i);const r=this.ctx.createGain();r.gain.setValueAtTime(.18,i),r.gain.exponentialRampToValueAtTime(.001,i+.22),s.connect(r),r.connect(this.master),s.start(i),s.stop(i+.24)})}playEndGame(e){if(!this.ctx||this.muted||this.ctx.state!=="running")return;const t=this.ctx.currentTime;(e?[392,493.88,587.33,783.99]:[293.66,261.63,220,174.61]).forEach((i,s)=>{const r=t+s*.14,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(i,r);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=1100;const c=this.ctx.createGain();c.gain.setValueAtTime(.14,r),c.gain.exponentialRampToValueAtTime(.001,r+.7),o.connect(l),l.connect(c),c.connect(this.master),o.start(r),o.stop(r+.75)})}updateEngineRumble(e){if(!this.engineGain||!this.ctx||this.ctx.state!=="running")return;const t=this.muted||e===0?0:Math.min(.075,.025+e*.012);this.engineGain.gain.setTargetAtTime(t,this.ctx.currentTime,.14),this.engineOsc&&this.engineOsc.frequency.setTargetAtTime(44+Math.min(18,e*3),this.ctx.currentTime,.2)}}function tv(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=[[64,64,46,.42],[46,58,34,.34],[82,60,34,.34],[58,46,32,.32],[72,78,32,.3],[50,76,28,.26]];for(const[s,r,o,l]of n){const c=t.createRadialGradient(s,r,2,s,r,o);c.addColorStop(0,`rgba(255, 255, 255, ${l})`),c.addColorStop(.45,`rgba(240, 240, 240, ${l*.6})`),c.addColorStop(1,"rgba(220, 220, 220, 0.0)"),t.fillStyle=c,t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill()}const i=new Ni(e);return i.colorSpace=ft,i}function nv(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,78,4,64,66,52);n.addColorStop(0,"rgba(255, 252, 210, 0.96)"),n.addColorStop(.28,"rgba(255, 190, 55, 0.88)"),n.addColorStop(.62,"rgba(235, 78, 16, 0.48)"),n.addColorStop(1,"rgba(140, 20, 4, 0.0)"),t.fillStyle=n,t.beginPath(),t.arc(64,66,52,0,Math.PI*2),t.fill();const i=t.createRadialGradient(64,42,2,64,42,28);i.addColorStop(0,"rgba(255, 160, 40, 0.65)"),i.addColorStop(1,"rgba(200, 40, 8, 0.0)"),t.fillStyle=i,t.beginPath(),t.arc(64,42,28,0,Math.PI*2),t.fill();const s=new Ni(e);return s.colorSpace=ft,s}function iv(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=128/2,i=t.createRadialGradient(n,n,4,n,n,n);i.addColorStop(0,"rgba(14, 11, 9, 0.94)"),i.addColorStop(.45,"rgba(28, 22, 16, 0.85)"),i.addColorStop(.72,"rgba(66, 54, 40, 0.55)"),i.addColorStop(1,"rgba(66, 54, 40, 0.0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.save(),t.filter="blur(2.6px)",t.strokeStyle="rgba(15, 12, 10, 0.30)",t.lineWidth=1.5;for(let r=0;r<16;r++){const o=r/16*Math.PI*2+r%3*.1;t.beginPath(),t.moveTo(n+Math.cos(o)*14,n+Math.sin(o)*14),t.lineTo(n+Math.cos(o)*(46+r%4*4),n+Math.sin(o)*(46+r%4*4)),t.stroke()}t.restore();const s=new Ni(e);return s.colorSpace=ft,s}class sv{constructor(e,t=null){this.scene=e,this.audio=t,this.shells=[],this.missiles=[],this.particles=[],this.rings=[],this.flashes=[],this.craters=[],this.maxCraters=400,this.shellGeom=new An(.06,.09,2.3,6),this.shellGeom.rotateX(Math.PI/2),this.shellMat=new ct({color:"#ffe888",transparent:!0,opacity:.96,blending:Sn,depthWrite:!1}),this.tracerGeom=new An(.025,.035,1.45,5),this.tracerGeom.rotateX(Math.PI/2),this.tracerMat=new ct({color:"#ffd95e",transparent:!0,opacity:.96,blending:Sn,depthWrite:!1}),this.sphereGeom=new Al(1,1),this.debrisGeom=new Tt(.28,.18,.34),this.ringGeom=new Ms(.72,1,28),this.ringGeom.rotateX(-Math.PI/2),this.craterGeom=new mi(1,1),this.craterGeom.rotateX(-Math.PI/2),this.craterTex=iv(),this.smokeTex=tv(),this.fireTex=nv(),this.smokeZones=[],this.lights=[];for(let n=0;n<12;n++){const i=new Ma("#ff9d3b",0,22,1.6);e.add(i),this.lights.push({light:i,life:0,maxLife:.1,baseIntensity:10})}this._lightCursor=0}_triggerLight(e,t,n,i){let s=this.lights.find(q=>q.life<=0);if(!s){s=this.lights[0];for(const q of this.lights)if(q.life/q.maxLife<s.life/s.maxLife)s=q;if(s.life/s.maxLife>.6)return}s.light.position.copy(e),s.light.color.set(n),s.light.intensity=t,s.baseIntensity=t,s.life=i,s.maxLife=i}spawnMuzzleFlash(e,t){const n=new ct({color:"#fff1a6",transparent:!0,opacity:.95,blending:Sn,depthWrite:!1}),i=new de(this.sphereGeom,n);i.position.copy(e).addScaledVector(t,.35),i.scale.set(.45,.45,.95),i.quaternion.setFromUnitVectors(new w(0,0,1),t.clone().normalize()),this.scene.add(i),this.flashes.push({mesh:i,age:0,maxAge:.085}),this._triggerLight(e,14,"#ffaa44",.11),this.audio&&this.audio.playTankShot(e.x,e.z),this.spawnSmokePuff(e.clone().addScaledVector(t,.6),!1,.65)}spawnShell(e,t,n){const i=new w().subVectors(t,e),s=Math.max(.5,i.length());i.normalize();const r=new de(this.shellGeom,this.shellMat);r.position.copy(e),r.quaternion.setFromUnitVectors(new w(0,0,1),i),this.scene.add(r),this.shells.push({mesh:r,pos:e.clone(),dir:i,speed:74,traveled:0,totalDist:s,onImpact:n})}spawnTracerBullet(e,t,n){const i=new w().subVectors(t,e),s=Math.max(.5,i.length());i.normalize();const r=new de(this.tracerGeom,this.tracerMat);r.position.copy(e),r.quaternion.setFromUnitVectors(new w(0,0,1),i),this.scene.add(r);const o=new ct({color:"#ffe88a",transparent:!0,opacity:.95,blending:Sn,depthWrite:!1}),l=new de(this.sphereGeom,o);l.position.copy(e).addScaledVector(i,.22),l.scale.set(.24,.24,.48),this.scene.add(l),this.flashes.push({mesh:l,age:0,maxAge:.055}),this.audio&&this.audio.playMGBurst(e.x,e.z),this.shells.push({mesh:r,pos:e.clone(),dir:i,speed:96,traveled:0,totalDist:s,onImpact:n})}spawnRPGRocket(e,t,n,i,s,r,o){for(let d=0;d<4;d++){const f=t.clone().add(new w((Math.random()-.5)*.45,(Math.random()-.5)*.35,(Math.random()-.5)*.45));d<2&&this.spawnFirePuff(f,.75),this.spawnSmokePuff(f,!1,.65,.95)}this._triggerLight(t,15,"#ff8e2b",.16),this.audio&&this.audio.playRPGLaunch(e.x,e.z);let l;s?(l=s.clone(!0),l.visible=!0,l.scale.setScalar(1.42)):l=new de(this.shellGeom,this.shellMat),l.position.copy(e),this.scene.add(l);const u=Math.max(2,e.distanceTo(i))/38;this.missiles.push({isRpg:!0,isThermobaric:!!r,mesh:l,startPos:e.clone(),endPos:i.clone(),age:0,flightDur:u,smokeTimer:0,onImpact:o})}spawnJavelinMissile(e,t,n,i,s,r){for(let d=0;d<4;d++)this.spawnSmokePuff(t.clone().add(new w((Math.random()-.5)*.5,(Math.random()-.5)*.4,(Math.random()-.5)*.5)),!1,.55,.95);this._triggerLight(e,10,"#ffaa44",.14),this.audio&&this.audio.playJavelinLaunch(e.x,e.z);let o;s?(o=s.clone(!0),o.visible=!0,o.scale.setScalar(1.45)):o=new de(this.shellGeom,this.shellMat),o.position.copy(e),this.scene.add(o);const l=e.clone(),c=new w(i.x,Ve(i.x,i.z)+(i.kind==="building"?2.4:1.7),i.z),h=Math.max(6,Math.hypot(c.x-l.x,c.z-l.z)),u=ie.clamp(.85+h*.032,.95,1.95);this.missiles.push({mesh:o,p0:l,fwdDir:n.clone().normalize(),targetEntity:i,lastTargetPos:c,age:0,softLaunchDur:.2,flightDur:u,ignited:!1,smokeTimer:0,onImpact:r})}spawnSparkBurst(e){for(let t=0;t<6;t++){const n=new ct({color:t%2===0?"#7de8ff":"#fff08a",transparent:!0,opacity:1,blending:Sn,depthWrite:!1}),i=new de(this.debrisGeom,n);i.position.copy(e),i.scale.set(.18,.18,.32),this.scene.add(i);const s=Math.random()*Math.PI*2,r=2.5+Math.random()*5;this.particles.push({mesh:i,vel:new w(Math.cos(s)*r,2.2+Math.random()*4,Math.sin(s)*r),gravity:16,age:0,maxAge:.35+Math.random()*.22,startScale:.24,endScale:.04,fade:!0})}}spawnExplosion(e,t=1,withAudio=!0){const n=new ct({color:"#ff9d2e",transparent:!0,opacity:.95,blending:Sn,depthWrite:!1}),i=new de(this.sphereGeom,n);i.position.copy(e).add(new w(0,.55*t,0)),i.scale.setScalar(.5*t),this.scene.add(i),this.particles.push({mesh:i,vel:new w(0,1.4*t,0),gravity:0,age:0,maxAge:.38*Math.sqrt(t),startScale:.55*t,endScale:3.1*t,fade:!0,isFire:!0});const s=new ct({color:"#ffc66d",transparent:!0,opacity:.85,side:zt,blending:Sn,depthWrite:!1}),r=new de(this.ringGeom,s),o=Ve(e.x,e.z),l=Zs(e.x,e.z);r.position.set(e.x,o+.16,e.z),r.quaternion.setFromUnitVectors(new w(0,1,0),l),r.scale.setScalar(.4*t),this.scene.add(r),this.rings.push({mesh:r,age:0,maxAge:.42*Math.sqrt(t),startScale:.5*t,endScale:4.8*t}),this._triggerLight(e.clone().add(new w(0,1.8,0)),24*t,"#ff7b24",.28),withAudio&&this.audio&&this.audio.playExplosion(e.x,e.z,t);const c=Math.min(8,Math.round(4*t));for(let u=0;u<c;u++){const d=e.clone().add(new w((Math.random()-.5)*1.4*t,.5+Math.random()*.7*t,(Math.random()-.5)*1.4*t));this.spawnSmokePuff(d,!0,1.15*t)}const h=Math.min(12,Math.round(6*t));for(let u=0;u<h;u++){const d=u%2===0,f=new ct({color:d?"#ffcf66":"#2d2926",transparent:!0,opacity:1}),g=new de(this.debrisGeom,f);g.position.copy(e).add(new w(0,.6,0)),g.scale.setScalar((.5+Math.random()*.8)*t),this.scene.add(g);const _=Math.random()*Math.PI*2,m=(4+Math.random()*10)*Math.sqrt(t);this.particles.push({mesh:g,vel:new w(Math.cos(_)*m,6+Math.random()*9*Math.sqrt(t),Math.sin(_)*m),gravity:22,rotSpeed:new w(Math.random()*9,Math.random()*9,Math.random()*9),age:0,maxAge:.75+Math.random()*.55,startScale:g.scale.x,endScale:g.scale.x*.35,fade:!0})}}spawnSmokePuff(e,t=!0,n=1,i=1){const s=t?2763048:13354940,r=(t?.46:.3)*i,o=new ys({map:this.smokeTex,color:s,transparent:!0,opacity:r,depthWrite:!1,rotation:Math.random()*Math.PI*2}),l=new sr(o);l.position.copy(e),l.scale.setScalar(.95*n),this.scene.add(l),this.particles.push({mesh:l,isSprite:!0,spin:(Math.random()-.5)*.9,vel:new w(.45+(Math.random()-.5)*.7,1.55+Math.random()*1,(Math.random()-.5)*.7),gravity:-.18,age:0,maxAge:1.55+Math.random()*.85,startScale:.95*n,endScale:3.4*n,baseOpacity:r,fade:!0})}spawnFirePuff(e,t=1){const n=new ys({map:this.fireTex,color:"#ffffff",transparent:!0,opacity:.88,blending:Sn,depthWrite:!1,rotation:(Math.random()-.5)*.5}),i=new sr(n);i.position.copy(e),i.scale.set(.85*t,1.15*t,1),this.scene.add(i),this.particles.push({mesh:i,isSprite:!0,isFlame:!0,spin:(Math.random()-.5)*.8,vel:new w((Math.random()-.5)*.45,1.85+Math.random()*1.1,(Math.random()-.5)*.45),gravity:-.2,age:0,maxAge:.36+Math.random()*.24,startScale:.95*t,endScale:.28*t,baseOpacity:.88,fade:!0})}spawnERABlast(e){this._triggerLight(e,18,"#ffd45a",.2),this.spawnFirePuff(e,1.25),this.spawnSparkBurst(e);for(let t=0;t<4;t++)this.spawnSmokePuff(e.clone().add(new w((Math.random()-.5)*.7,.25+Math.random()*.4,(Math.random()-.5)*.7)),!1,.95,.95);this.audio&&this.audio.playERABlast&&this.audio.playERABlast(e.x,e.z)}spawnKombatMissile(e,t,n,i){this.spawnMuzzleFlash(e,t),this.audio&&this.audio.playKombatLaunch&&this.audio.playKombatLaunch(e.x,e.z);const s=new Rt,r=new de(new An(.06,.075,1.05,8).rotateX(Math.PI/2),new ct({color:"#ffd24d"})),o=new de(new Cl(.16,8,6),new ct({color:"#fff3b0",transparent:!0,opacity:.95,blending:Sn}));o.position.z=-.58,s.add(r,o),s.position.copy(e),s.quaternion.setFromUnitVectors(new w(0,0,1),t.clone().normalize()),this.scene.add(s);const l=new w(n.x,Ve(n.x,n.z)+(n.kind==="building"?2:1.2),n.z),c=e.distanceTo(l);this.missiles.push({mesh:s,isKombat:!0,p0:e.clone(),lastTargetPos:l,targetEntity:n,age:0,flightDur:Math.max(.32,c/46),smokeTimer:0,onImpact:i})}spawnTuchaSmokeScreen(e,t,n){this.audio&&this.audio.playTuchaSmoke&&this.audio.playTuchaSmoke(e.x,e.z);const i=Math.sin(t),s=Math.cos(t),r=e.x+i*3.8,o=e.z+s*3.8;this.smokeZones.push({x:r,z:o,radius:9.5,team:n,age:0,maxAge:7,emitTimer:0});for(let l=0;l<14;l++){const c=l/14*Math.PI*2+Math.random()*.3,h=1.5+Math.random()*5.8,u=r+Math.cos(c)*h,d=o+Math.sin(c)*h,f=Ve(u,d)+.9+Math.random()*1.4;this.spawnSmokePuff(new w(u,f,d),!1,2.35,1.55)}}isPosInSmoke(e,t,n){for(const i of this.smokeZones)if(i.team===n&&Math.hypot(e-i.x,t-i.z)<=i.radius)return!0;return!1}spawnCrater(e,t,n=3.2){const i=new ct({map:this.craterTex,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),s=new de(this.craterGeom,i),r=Ve(e,t),o=Zs(e,t);if(s.position.set(e,r+.06,t),s.quaternion.setFromUnitVectors(new w(0,1,0),o),s.scale.setScalar(n*2),this.scene.add(s),this.craters.push(s),this.craters.length>this.maxCraters){const l=this.craters.shift();this.scene.remove(l),l.material.dispose()}}spawnOrderMarker(e,t,n="move"){const i=n==="attack"?"#ff4638":"#4eff76",s=new ct({color:i,transparent:!0,opacity:.92,side:zt,depthWrite:!1}),r=new de(this.ringGeom,s),o=Ve(e,t),l=Zs(e,t);r.position.set(e,o+.14,t),r.quaternion.setFromUnitVectors(new w(0,1,0),l),r.scale.setScalar(2.4),this.scene.add(r),this.rings.push({mesh:r,age:0,maxAge:.48,startScale:2.3,endScale:.25})}update(e){for(let t=this.shells.length-1;t>=0;t--){const n=this.shells[t],i=n.speed*e;n.pos.addScaledVector(n.dir,i),n.traveled+=i,n.mesh.position.copy(n.pos),n.traveled>=n.totalDist&&(this.scene.remove(n.mesh),this.shells.splice(t,1),n.onImpact&&n.onImpact(n.pos))}for(let t=this.missiles.length-1;t>=0;t--){const n=this.missiles[t];if(n.age+=e,n.isKombat){n.targetEntity&&n.targetEntity.alive&&n.lastTargetPos.set(n.targetEntity.x,Ve(n.targetEntity.x,n.targetEntity.z)+(n.targetEntity.kind==="building"?2:1.25),n.targetEntity.z);const o=Math.min(1,n.age/n.flightDur),l=n.mesh.position.clone(),c=new w().lerpVectors(n.p0,n.lastTargetPos,o);c.y+=Math.sin(o*Math.PI)*1.1,n.mesh.position.copy(c);const h=new w().subVectors(c,l);h.lengthSq()>1e-6&&(h.normalize(),n.mesh.quaternion.setFromUnitVectors(new w(0,0,1),h)),n.smokeTimer-=e,n.smokeTimer<=0&&(n.smokeTimer=.025,this.spawnSmokePuff(c.clone(),!1,.42,.8),this.spawnFirePuff(c.clone(),.45)),o>=1&&(this.scene.remove(n.mesh),this.missiles.splice(t,1),this.spawnExplosion(n.lastTargetPos,1.35),n.onImpact&&n.onImpact(n.lastTargetPos));continue}if(n.isRpg){const o=Math.min(1,n.age/n.flightDur),l=n.mesh.position.clone(),c=Math.sin(o*Math.PI)*Math.min(2.6,n.flightDur*2.2),h=new w().lerpVectors(n.startPos,n.endPos,o);h.y+=c,n.mesh.position.copy(h);const u=new w().subVectors(h,l);if(u.lengthSq()>1e-6&&(u.normalize(),n.mesh.quaternion.setFromUnitVectors(new w(0,0,1),u),n.smokeTimer-=e,n.smokeTimer<=0)){n.smokeTimer=.024;const d=h.clone().addScaledVector(u,-.45);this.spawnFirePuff(d,.34),this.spawnSmokePuff(d,!1,.4,.85)}o>=1&&(this.scene.remove(n.mesh),this.missiles.splice(t,1),n.isThermobaric?(this.spawnExplosion(n.endPos,1.85),this.spawnFirePuff(n.endPos.clone().add(new w(0,1.2,0)),2.2),this.spawnFirePuff(n.endPos.clone().add(new w(1.1,.8,-.8)),1.6)):this.spawnExplosion(n.endPos,1.15),n.onImpact&&n.onImpact(n.endPos));continue}n.targetEntity&&n.targetEntity.alive&&n.lastTargetPos.set(n.targetEntity.x,Ve(n.targetEntity.x,n.targetEntity.z)+(n.targetEntity.kind==="building"?2.4:1.75),n.targetEntity.z);const i=n.mesh.position.clone();let s;if(n.age<n.softLaunchDur)s=n.p0.clone().addScaledVector(n.fwdDir,n.age*7.5);else{n.ignited||(n.ignited=!0,n.ignitePos=i.clone(),this._triggerLight(i,18,"#ffae44",.22),this.spawnFirePuff(i,.95));const o=Math.min(1,(n.age-n.softLaunchDur)/n.flightDur),l=n.ignitePos,c=n.lastTargetPos,h=Math.max(l.y,c.y)+15.5+Math.min(8,l.distanceTo(c)*.22),u=new w(l.x+(c.x-l.x)*.24,h,l.z+(c.z-l.z)*.24),d=new w(c.x-(c.x-l.x)*.06,h*.96,c.z-(c.z-l.z)*.06),f=1-o;if(s=new w().addScaledVector(l,f*f*f).addScaledVector(u,3*f*f*o).addScaledVector(d,3*f*o*o).addScaledVector(c,o*o*o),o>=1){this.scene.remove(n.mesh),this.missiles.splice(t,1),this.spawnExplosion(c,1.35),n.onImpact&&n.onImpact(c);continue}}n.mesh.position.copy(s);const r=new w().subVectors(s,i);if(r.lengthSq()>1e-6&&(r.normalize(),n.mesh.quaternion.setFromUnitVectors(new w(0,0,1),r),n.smokeTimer-=e,n.smokeTimer<=0)){n.smokeTimer=.028;const o=s.clone().addScaledVector(r,-.55);this.spawnSmokePuff(o,!1,n.ignited?.52:.26,.85),n.ignited&&this.spawnFirePuff(o,.42)}}for(let t=this.smokeZones.length-1;t>=0;t--){const n=this.smokeZones[t];if(n.age+=e,n.age>=n.maxAge){this.smokeZones.splice(t,1);continue}if(n.emitTimer-=e,n.emitTimer<=0){n.emitTimer=.24;const i=n.age>n.maxAge-1.8?Math.max(.25,(n.maxAge-n.age)/1.8):1;for(let s=0;s<2;s++){const r=Math.random()*Math.PI*2,o=Math.random()*(n.radius*.72),l=n.x+Math.cos(r)*o,c=n.z+Math.sin(r)*o,h=Ve(l,c)+.8+Math.random()*1.2;this.spawnSmokePuff(new w(l,h,c),!1,2.35,1.35*i)}}}for(let t=this.flashes.length-1;t>=0;t--){const n=this.flashes[t];n.age+=e,n.age>=n.maxAge?(this.scene.remove(n.mesh),n.mesh.material.dispose(),this.flashes.splice(t,1)):n.mesh.material.opacity=1-n.age/n.maxAge}for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(t,1);continue}const i=n.age/n.maxAge;if(n.vel.y-=n.gravity*e,n.mesh.position.addScaledVector(n.vel,e),n.isSprite){n.spin&&(n.mesh.material.rotation+=n.spin*e);const r=n.startScale+(n.endScale-n.startScale)*i;if(n.isFlame)n.mesh.scale.set(r*.85,r*1.25,1),n.mesh.material.opacity=Math.max(0,n.baseOpacity*(1-i*i));else{n.mesh.scale.setScalar(r);const o=i<.18?i/.18:1-(i-.18)/.82;n.mesh.material.opacity=Math.max(0,(n.baseOpacity||.45)*o)}continue}n.rotSpeed&&(n.mesh.rotation.x+=n.rotSpeed.x*e,n.mesh.rotation.y+=n.rotSpeed.y*e);const s=n.startScale+(n.endScale-n.startScale)*i;n.mesh.scale.setScalar(s),n.isFire&&n.mesh.material.color.setHSL(.08*(1-i),1,.58*(1-i*.6)),n.fade&&(n.mesh.material.opacity=Math.max(0,(1-i)*(n.isFire?.95:.65)))}for(let t=this.rings.length-1;t>=0;t--){const n=this.rings[t];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(t,1);continue}const i=n.age/n.maxAge;n.mesh.scale.setScalar(n.startScale+(n.endScale-n.startScale)*i),n.mesh.material.opacity=Math.max(0,.9*(1-i))}for(const t of this.lights)t.life>0?(t.life-=e,t.light.intensity=Math.max(0,t.baseIntensity*(t.life/t.maxLife))):t.light.intensity!==0&&(t.light.intensity=0)}clearAll(){for(const e of this.shells)this.scene.remove(e.mesh);this.shells.length=0;for(const e of this.missiles)this.scene.remove(e.mesh);this.missiles.length=0;for(const e of this.flashes)this.scene.remove(e.mesh),e.mesh.material.dispose();this.flashes.length=0;for(const e of this.particles)this.scene.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.rings)this.scene.remove(e.mesh),e.mesh.material.dispose();this.rings.length=0;for(const e of this.craters)this.scene.remove(e),e.material.dispose();this.craters.length=0;for(const e of this.lights)e.life=0,e.light.intensity=0}}const rv=new w(0,1,0);const _hrA=new w(1,0,0),_hrQ=new en;function _hullRockApply(u,a){_hrQ.setFromAxisAngle(_hrA,a);u.visual.quaternion.copy(u.currentQuat).multiply(_hrQ)}function wt(a){for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return a}// The opponent uses the same vehicles and uniforms, with Russian tricolour markings.
function russianStripes(parent,materials,width,height,depth,x,y,z,side){
 const colors=['#ffffff','#0039a6','#d52b1e'];
 for(let k=0;k<3;k++){const mat=new ct({color:colors[k]});materials.push(mat);const mesh=new de(new Tt(side?depth:width,height/3,side?width:depth),mat);mesh.name='RussianFlag'+k;mesh.userData.ownFlagGeometry=!0;mesh.position.set(x,y+height*(1/3-k/3),z);parent.add(mesh)}
}
function replaceEnemyFlag(root,materials){
 for(const name of ['NationalFlag','FlagMesh']){
  const flag=root.getObjectByName(name);if(!flag)continue;
  flag.updateWorldMatrix(!0,!0);const bounds=new In().setFromObject(flag);if(bounds.isEmpty())continue;
  const low=flag.worldToLocal(bounds.min.clone()),high=flag.worldToLocal(bounds.max.clone());
  for(const child of [...flag.children])flag.remove(child);
  const width=Math.abs(high.x-low.x),height=Math.abs(high.y-low.y),depth=Math.max(.025,Math.abs(high.z-low.z));
  russianStripes(flag,materials,width,height,depth,(low.x+high.x)/2,(low.y+high.y)/2,(low.z+high.z)/2,!1);
 }
}
function disposeFactionFlags(root){root&&root.traverse(o=>{if(o.isMesh&&o.userData.ownFlagGeometry)o.geometry.dispose()})}
function russianUnitBadges(root,materials){return;
 const hull=root.getObjectByName('Hull'),turret=root.getObjectByName('Turret');
 const torso=root.getObjectByName('Torso'),pelvis=root.getObjectByName('Pelvis');
 if(hull&&turret){for(const side of [-1,1])russianStripes(hull,materials,.92,.26,.024,side*1.785,.755,-1.42,!0);unitTopMarkings(turret,materials,'cross');unitBand(hull,materials)}
 else if(torso&&pelvis){russianStripes(torso,materials,.052,.036,.008,0,.347,.178,!1)}
}
function ukrainianUnitBadges(root,materials){return;
 const hull=root.getObjectByName('Hull'),turret=root.getObjectByName('Turret');
 const torso=root.getObjectByName('Torso');
 if(hull&&turret){unitTopMarkings(turret,materials,'stripes');unitBand(hull,materials)}
 else if(torso){russianStripes(torso,materials,.052,.036,.008,0,.347,.178,!1)}
}
function unitTopMarkings(turret,materials,pattern){
 try{
  turret.updateWorldMatrix(!0,!0);
  const bounds=new In().setFromObject(turret);
  if(bounds.isEmpty())return;
  const low=turret.worldToLocal(bounds.min.clone()),high=turret.worldToLocal(bounds.max.clone());
  const cx=(low.x+high.x)/2,cz=(low.z+high.z)/2,topY=high.y+.035;
  const w=Math.max(.4,Math.abs(high.x-low.x)),d=Math.max(.35,Math.abs(high.z-low.z));
  const addBox=(sx,sy,sz,px,py,pz,color,name)=>{const mat=new ct({color});materials.push(mat);const mesh=new de(new Tt(sx,sy,sz),mat);mesh.name=name;mesh.userData.ownFlagGeometry=!0;mesh.position.set(px,py,pz);turret.add(mesh)};
  if(pattern==='cross'){
   addBox(w*.62,.045,d*.15,cx,topY,cz,'#ffffff','UnitMark1');
   addBox(w*.15,.045,d*.62,cx,topY+.004,cz,'#ffffff','UnitMark2');
  }else{
   addBox(w*.66,.045,d*.13,cx,topY,cz-d*.16,'#FFD700','UnitMark1');
   addBox(w*.66,.045,d*.13,cx,topY,cz+d*.16,'#0057B7','UnitMark2');
  }
 }catch{}
}
function unitBand(hull,materials){
 try{
  hull.updateWorldMatrix(!0,!0);
  const bounds=new In().setFromObject(hull);
  if(bounds.isEmpty())return;
  const low=hull.worldToLocal(bounds.min.clone()),high=hull.worldToLocal(bounds.max.clone());
  const w=Math.abs(high.x-low.x),d=Math.abs(high.z-low.z),y=low.y+(high.y-low.y)*.62;
  const mat=new ct({color:'#111511'});materials.push(mat);
  for(const [sx,sz,px,pz] of [[w*1.02,d*.06,0,d*.51],[w*1.02,d*.06,0,-d*.51],[w*.06,d*.92,w*.51,0],[w*.06,d*.92,-w*.51,0]]){
   const mesh=new de(new Tt(sx,.09,sz),mat);mesh.name='UnitBand';mesh.userData.ownFlagGeometry=!0;mesh.position.set(px,y,pz);hull.add(mesh);
  }
 }catch{}
}

function armyPalette(k){const M=typeof window!=="undefined"?window.__steppeArmyColors:null;const hex=M&&M[k];if(typeof hex==="string"&&hex[0]==="#")return{primary:hex,accent:"#ffe9a6"};if(k==="neutral")return{primary:"#7d838c",accent:"#c2c7ce"};return k==="player"?{primary:"#0057B7",accent:"#FFD700"}:{primary:"#C62828",accent:"#d52b1e"}}
function paintMats(m,k){const C=armyPalette(k);if(m.name==="FactionColor"||m.name==="FactionBlue")m.color.set(C.primary);else if(m.name==="FactionAccent"||m.name==="FactionYellow")m.color.set(C.accent)}
function armyHexLight(k){const C=armyPalette(k).primary;try{const r=parseInt(C.slice(1),16),rr=Math.round(((r>>16)&255)*.55+255*.45),gg=Math.round(((r>>8)&255)*.55+255*.45),bb=Math.round((r&255)*.55+255*.45);return"#"+((1<<24)+(rr<<16)+(gg<<8)+bb).toString(16).slice(1)}catch{return C}}
function paintArmyEntity(ent){if(!ent)return;const k=ent.botTag||ent.team;for(const m of ent.materials||[])paintMats(m,k)}
typeof window!=="undefined"&&(window.__steppePaintArmy=paintArmyEntity);
function av(a,e){const t=a.clone(!0),n=[];const camoTint=e==="neutral"?new ct({color:0x9aa0a6}).color:new ct({color:armyPalette(e).primary}).color;return t.traverse(i=>{if(i.isMesh){i.castShadow=!0,i.receiveShadow=!0;const s=i.material.clone();paintMats(s,e);if(s.name!=="FactionColor"&&s.name!=="FactionBlue"&&s.name!=="FactionAccent"&&s.name!=="FactionYellow"&&!/Optics|Glass|Flag|Era|Glow|Light|Tracer|Mark|Band/i.test(String(s.name||"")))try{s.color.lerp(camoTint,.15)}catch{}i.material=s,n.push(s)}}),{root:t,materials:n}}function ov(a){const e=document.createElement("canvas");e.width=64,e.height=6;const t=e.getContext("2d"),n=new Ni(e);n.colorSpace=ft;const i=new ys({map:n,transparent:!0,depthTest:!1}),s=new sr(i);s.scale.set(1.35,.11,1),s.position.set(0,3.05,0),s.renderOrder=20;const r=(o,l)=>{if(s.visible=l,!l)return;const c=Math.max(0,Math.min(1,o));t.clearRect(0,0,64,6),t.fillStyle="rgba(8, 12, 10, 0.78)",t.fillRect(0,0,64,6),a==="player"?t.fillStyle=c>.5?"#42e668":c>.25?"#f5c736":"#f24438":t.fillStyle="#eb4438",t.fillRect(1,1,Math.round(62*c),4),n.needsUpdate=!0};return r(1,!1),{sprite:s,update:r,dispose:()=>{n.dispose(),i.dispose()}}}function lv(){const a=document.createElement("canvas");a.width=48,a.height=48;const e=a.getContext("2d");e.beginPath&&(e.beginPath(),e.moveTo(24,4),e.lineTo(42,12),e.lineTo(39,30),e.lineTo(24,44),e.lineTo(9,30),e.lineTo(6,12),e.closePath(),e.fillStyle="rgba(0, 112, 224, 0.88)",e.fill(),e.lineWidth=3,e.strokeStyle="#ffd700",e.stroke());const t=new Ni(a);t.colorSpace=ft;const n=new ys({map:t,transparent:!0,depthTest:!1}),i=new sr(n);return i.scale.set(.55,.55,1),i.position.set(.65,2.85,0),i.visible=!1,i.renderOrder=22,{sprite:i,dispose:()=>{t.dispose(),n.dispose()}}}class Gs{constructor(e,t,n,i,s,r,o,l="tank",c=null){this.id=e,this.team=t,this._botTag=null,Object.defineProperty(this,"botTag",{get(){return this._botTag},set(v){this._botTag=v;paintArmyEntity(this)}}),this.kind=l,this.isCrane=l==="crane",this.isBulat=l==="bulat",this.isT80=l==="t80bv",this.isT64=l==="t64bv"||l==="bulat"||this.isT80,this.isInfantry=l==="javelin"||l==="akm"||l==="pkm"||l==="rpg7"||l==="hacker",this.isHacker=l==="hacker",this.name=l==="hacker"?t==="player"?"Хакер «Кібер» (ноутбук)":"Ворожий хакер":l==="javelin"?t==="player"?"Оператор ПТРК «Javelin»":"Ворожий ПТРК":l==="rpg7"?t==="player"?"Гранатометник РПГ-7":"Ворожий гранатометник":l==="pkm"?t==="player"?"Кулеметник ПКМ (7.62)":"Ворожий кулеметник":l==="akm"?t==="player"?"Штурмовик ЗСУ (АКМ)":"Ворожий стрілець":this.isCrane?"Автокран КТА-18 (Інженер)":this.isBulat?t==="player"?"Т-64БМ «Булат» ЗСУ":"Ворожий Т-64БМ «Булат»":this.isT80?t==="player"?"Т-80БВ ЗСУ (прототип)":"Ворожий Т-80БВ":this.isT64?t==="player"?"ОБТ Т-64БВ ЗСУ":"Ворожий Т-64БВ":t==="player"?"Т-64 ЗСУ":"Ворожий Т-64",this.x=n,this.z=i,this.y=Ve(n,i),this.heading=s,this.speed=0,this.maxSpeed=l==="hacker"?7.4:l==="akm"?7.6:l==="rpg7"?7.1:l==="pkm"?6.4:l==="javelin"?6.9:this.isCrane?9.4:this.isBulat?11.8:this.isT80?12.6:this.isT64?11.2:10.6,this.baseMaxSpeed=this.maxSpeed,this.turnRate=this.isInfantry?5.2:this.isCrane?2.15:this.isBulat?2.75:this.isT64?2.55:2.45,this.turretTurnRate=this.isCrane?1.85:this.isBulat?3.65:this.isT64?3.1:2.9,this.radius=this.isInfantry?1.12:this.isCrane?2.75:this.isBulat?2.72:this.isT64?2.68:2.55,this.maxHp=l==="hacker"?180:l==="akm"?110:l==="rpg7"?120:l==="pkm"?130:l==="javelin"?140:this.isCrane?540:this.isBulat?820:this.isT64?620:450,this.hp=this.maxHp,this.range=l==="hacker"?0:l==="akm"?21.5:l==="rpg7"?23.5:l==="pkm"?26.5:l==="javelin"?29.5:this.isCrane?0:this.isBulat?28:this.isT64?26:25,this.sightRange=l==="hacker"?42:this.isInfantry?34:this.isCrane?22:this.isBulat?42:this.isT64?36:31,this.damage=l==="hacker"?0:l==="akm"?16:l==="rpg7"?95:l==="pkm"?14:l==="javelin"?180:this.isCrane?0:this.isBulat?125:this.isT64?105:75,this.fireRate=l==="akm"?.26:l==="rpg7"?2.65:l==="pkm"?.16:l==="javelin"?3.5:this.isBulat?1.85:this.isT64?2:1.85,this.fireCooldown=Math.random()*.4,this.eraCharges=this.isBulat?5:this.isT80?1:this.isT64?3:0,this.maxEraCharges=this.eraCharges,this.eraReduction=this.isBulat?.35:.45,this.eraRechargeTimer=0,this.t64AmmoMode="bps",this.smokeCooldown=0,this.smokeMaxCooldown=this.isBulat?25:22,this.overdriveTimer=0,this.breakthroughTimer=0,this.breakthroughCooldown=0,this.overdriveSmokeTimer=0,this.inSmoke=!1,this.nsvtNode=null,this.nsvtYaw=0,this.nsvtCooldown=0,this.t64Wheels=[],this.hullRock=0,this.rpgAmmoMode="heat",this.inCover=!1,this.coverCheckTimer=.2,this.coverBadge=null,this.selected=!1,this.alive=!0,this.isWreck=!1,this.wreckAge=0,this.smokeTimer=0,this.fireTimer=0,this.path=[],this.attackMove=!1,this.attackMoveDest=null,this.target=null,this.forcedTarget=!1,this.repathTimer=0,this.ignoreBuildingId=-1,this.ignoreBuildingTimer=0,this.buildTarget=null,this.repairTarget=null,this.autoScanTimer=.5,this.isDeployingCrane=!1,this.cranePitch=6,this.craneExt=0,this.craneCable=1.4,this.craneWorkPhase=0,this.craneSparkTimer=0,this.guardAnchor=null,this.infantryRig=null,this.runPhase=Math.random()*Math.PI*2,this.crouchBlend=0,this.missileTemplate=null,this.container=new Rt,this.container.userData.entity=this;const{root:h,materials:u}=av(r,t);if(this.visual=h,this.materials=u,this.isInfantry&&this.visual.scale.setScalar(1.38),this.visual.traverse(g=>{g.userData.entity=this}),this.container.add(this.visual),this.isInfantry){this.turretNode=null,this.barrelNode=null,this.craneRig=null;const g=this.visual.getObjectByName("Pelvis"),_=this.visual.getObjectByName("Torso");if(this.infantryRig={pelvis:g,torso:_,head:this.visual.getObjectByName("Head"),armL:this.visual.getObjectByName("ArmLeft"),armR:this.visual.getObjectByName("ArmRight"),forearmL:this.visual.getObjectByName("ForearmLeft"),forearmR:this.visual.getObjectByName("ForearmRight"),legL:this.visual.getObjectByName("LegLeft"),legR:this.visual.getObjectByName("LegRight"),kneeL:this.visual.getObjectByName("KneeLeft"),kneeR:this.visual.getObjectByName("KneeRight"),weapon:null,pkmBipod:null,rpgWarhead:null,pelvisBaseY:g?g.position.y:.94},c&&_){if(l==="javelin"){const p=c.getObjectByName("Missile");p&&(this.missileTemplate=p.clone(!0))}else if(l==="rpg7"){const p=c.getObjectByName("Warhead");p&&(this.missileTemplate=p.clone(!0))}const m=c.clone(!0);if(m.traverse(p=>{if(p.userData.entity=this,p.isMesh){p.castShadow=!0,p.receiveShadow=!0;const M=p.material.clone();p.material=M,this.materials.push(M)}}),l==="javelin"){m.position.set(-.145,.545,.14),m.rotation.set(-.2,0,0);const p=m.getObjectByName("Missile");p&&(p.visible=!1)}else if(l==="rpg7"){m.position.set(-.08,.53,.22),m.rotation.set(-.04,.22,0);const p=m.getObjectByName("Warhead");p&&(this.infantryRig.rpgWarhead=p)}else l==="pkm"?(m.position.set(-.08,.34,.25),m.rotation.set(-.02,.24,0),this.infantryRig.pkmBipod=m.getObjectByName("Bipod")):(m.position.set(-.07,.36,.24),m.rotation.set(-.02,.26,0));_.add(m),this.infantryRig.weapon=m}l==="rpg7"&&(this.coverBadge=lv(),this.container.add(this.coverBadge.sprite)),l==="hacker"&&(()=>{const R_=this.infantryRig;R_.laptopCarry=this.visual.getObjectByName("HackerLaptop")||null;if(R_.laptopCarry){const G_=(window.__steppeHackerLaptop||R_.laptopCarry).clone(!0);G_.name="HackerLaptopGround";G_.traverse(M_=>{if(M_.isMesh){M_.material=M_.material.clone();this.materials.push(M_.material);M_.castShadow=!0;M_.receiveShadow=!0}});["Antenna","AntennaMount","AntennaTip"].forEach(N_=>{const A_=G_.getObjectByName(N_);A_&&(A_.visible=!0)});const L_=G_.getObjectByName("LaptopLid");L_&&(L_.rotation.x=0.24);G_.position.set(0,0.002,0.42);G_.rotation.set(0,0,-Math.PI/2);G_.scale.setScalar(0.92);G_.visible=!1;this.visual.add(G_);R_.laptopGround=G_}})();this._applyInfantryPose(0,0)}else this.isCrane?(this.turretNode=this.visual.getObjectByName("CraneTurret"),this.barrelNode=null,this.craneRig={outriggers:this.visual.getObjectByName("Outriggers"),turret:this.visual.getObjectByName("CraneTurret"),liftCyl:this.visual.getObjectByName("LiftCylinder"),boomBase:this.visual.getObjectByName("BoomBase"),boomMid:this.visual.getObjectByName("BoomMid"),boomTip:this.visual.getObjectByName("BoomTip"),hookPivot:this.visual.getObjectByName("HookPivot"),hoistCable:this.visual.getObjectByName("HoistCable"),hookBlock:this.visual.getObjectByName("HookBlock"),wheels:["WheelFL","WheelFR","WheelML","WheelMR","WheelRL","WheelRR"].map(g=>this.visual.getObjectByName(g)).filter(Boolean),frontWheels:["WheelFL","WheelFR"].map(g=>this.visual.getObjectByName(g)).filter(Boolean),midRestZ:.95,tipRestZ:.85},this.wheelSpin=0,this.steerAngle=0,this.craneRig.boomMid&&(this.craneRig.midRestZ=this.craneRig.boomMid.position.z),this.craneRig.boomTip&&(this.craneRig.tipRestZ=this.craneRig.boomTip.position.z),this.craneRig.outriggers&&(this.craneRig.outriggers.visible=!1)):(this.turretNode=this.visual.getObjectByName("Turret"),this.barrelNode=this.visual.getObjectByName("GunBarrel")||this.visual.getObjectByName("Barrel"),this.nsvtNode=this.visual.getObjectByName("NSVT_Cupola")||null,this.craneRig=null,this.isT64&&this.visual.traverse(g=>{/^(Wheel_|Sprocket_|Idler_)/.test(g.name)&&this.t64Wheels.push(g)}));this.barrelRestZ=this.barrelNode?this.barrelNode.position.z:1.54,this.turretYaw=0,this.recoil=0;const d=this.isInfantry?1.15:this.isCrane?3.2:2.65,f=new Ms(d,d+(this.isInfantry?.22:.35),32);f.rotateX(-Math.PI/2),this.ringMat=new ct({color:this.isCrane?"#ffd700":"#4eff76",side:zt,transparent:!0,opacity:.88,depthWrite:!1}),this.selectionRing=new de(f,this.ringMat),this.selectionRing.position.y=.1,this.selectionRing.visible=!1,this.visual.add(this.selectionRing),this.hpBar=ov(t),this.isInfantry&&(this.hpBar.sprite.scale.set(1.05,.095,1),this.hpBar.sprite.position.set(0,2.85,0)),this.container.add(this.hpBar.sprite),this.currentQuat=new en,this._syncSlopeOrientation(1),this.container.position.set(this.x,this.y,this.z),this.isCrane&&this.applyCraneRig(),o.add(this.container)}_applyInfantryPose(e,t){const n=this.infantryRig;if(!n||!n.pelvis)return;if(this.kind==="hacker"){const i=this.runPhase,s=Math.sin(i),o=Math.cos(i),m=Math.max(0,e),dep=!!this._hackDeployed;
if(dep){this._hackTypePhase=(this._hackTypePhase||0)+.016}else{this._hackTypePhase=0}
const ty=dep?Math.sin((this._hackTypePhase||0)*7.5)*.085:0;if(n.laptopCarry)n.laptopCarry.visible=!dep;
if(n.laptopGround)n.laptopGround.visible=dep;
if(dep){
n.pelvis.position.set(0,n.pelvisBaseY-.811,.02);
n.pelvis.rotation.set(.05,0,0);
n.torso&&n.torso.rotation.set(.32,0,0);
n.head&&n.head.rotation.set(.48,ty*.4,0);
n.armR&&n.armR.rotation.set(-.60,.40,.15);
n.forearmR&&n.forearmR.rotation.set(-.50+ty,1.6416,0);
n.armL&&n.armL.rotation.set(-.60,-.40,-.15);
n.forearmL&&n.forearmL.rotation.set(-.50-ty,-1.6416,0);
n.legL&&n.legL.rotation.set(-2.20,-.08,.18);
n.kneeL&&n.kneeL.rotation.set(1.30,0,0);
n.legR&&n.legR.rotation.set(-2.20,.08,-.18);
n.kneeR&&n.kneeR.rotation.set(1.30,0,0);
}else{
n.pelvis.position.set(0,n.pelvisBaseY-.045*m+Math.abs(o)*.05*m,0);
n.pelvis.rotation.set(0,0,0);
n.torso&&n.torso.rotation.set(.09*m,s*.06*m,0);
n.head&&n.head.rotation.set(-.04*m,0,-s*.03*m);
n.armR&&n.armR.rotation.set(-s*.62*m,.08,.10);
n.forearmR&&n.forearmR.rotation.set(-.34-.24*m,0,0);
n.armL&&n.armL.rotation.set(.20-.20*m,-.14,-.18);
n.forearmL&&n.forearmL.rotation.set(-.62,0,0);
n.legL&&n.legL.rotation.set(-o*.52*m,.05*m,.03*m);
n.kneeL&&n.kneeL.rotation.set(Math.max(0,(.62+Math.cos(i)*.55)*m),0,0);
n.legR&&n.legR.rotation.set(o*.52*m,-.05*m,-.03*m);
n.kneeR&&n.kneeR.rotation.set(Math.max(0,(.62-Math.cos(i)*.55)*m),0,0);
}
return}const i=this.runPhase,s=Math.sin(i),r=Math.sin(i+Math.PI),o=Math.cos(i),l=Math.cos(i+Math.PI),c=n.pelvisBaseY-.04*e+Math.abs(o)*.06*e,h=-s*.72*e,u=-r*.72*e,d=Math.max(0,(.62+o*.58+Math.max(0,s)*.22)*e),f=Math.max(0,(.62+l*.58+Math.max(0,r)*.22)*e);if(this.kind==="pkm"){n.pelvis.position.set(0,ie.lerp(c,.17,t),ie.lerp(0,-.22,t)),n.pelvis.rotation.set(ie.lerp(0,1.42,t),0,0),n.torso&&n.torso.rotation.set(ie.lerp(.14*e,-.22-this.recoil*.04,t),ie.lerp(s*.08*e-.14,0,t),0),n.head&&n.head.rotation.set(ie.lerp(-.1*e,-1.12,t),ie.lerp(.12,.06,t),ie.lerp(0,-.04,t)),n.armR&&n.armR.rotation.set(ie.lerp(0,-1.3,t),ie.lerp(.62,.66,t),ie.lerp(.24,.42,t)),n.forearmR&&n.forearmR.rotation.set(ie.lerp(-1.8,-1.74,t),0,0),n.armL&&n.armL.rotation.set(ie.lerp(-1.04,-2.1,t),ie.lerp(-.42,-.18,t),ie.lerp(-.4,-.54,t)),n.forearmL&&n.forearmL.rotation.set(ie.lerp(-.6,-.66,t),0,0),n.weapon&&(n.weapon.position.set(ie.lerp(-.08,-.06,t),ie.lerp(.34,.62-this.recoil*.032,t),ie.lerp(.25,.18,t)),n.weapon.rotation.set(ie.lerp(-.02,-1.2-this.recoil*.04,t),ie.lerp(.24,.04,t),0)),n.pkmBipod&&(n.pkmBipod.rotation.x=ie.lerp(0,-1.46,t)),n.legL&&n.legL.rotation.set(ie.lerp(h,.08,t),0,.16*t),n.kneeL&&n.kneeL.rotation.set(ie.lerp(d,.1,t),0,0),n.legR&&n.legR.rotation.set(ie.lerp(u,.08,t),0,-.16*t),n.kneeR&&n.kneeR.rotation.set(ie.lerp(f,.1,t),0,0);return}if(this.kind==="akm"){n.pelvis.position.set(0,ie.lerp(c,n.pelvisBaseY-.06,t),0),n.pelvis.rotation.set(0,0,0),n.armR&&n.armR.rotation.set(0,.38,.72),n.forearmR&&n.forearmR.rotation.set(-1.9,0,0),n.armL&&n.armL.rotation.set(-1.04,-.1,-.56),n.forearmL&&n.forearmL.rotation.set(-.6,0,0),n.weapon&&(n.weapon.position.set(-.07,.36,.24-this.recoil*.03),n.weapon.rotation.set(-.02-this.recoil*.055,.26,0)),n.torso&&n.torso.rotation.set(ie.lerp(.14*e,.08-this.recoil*.04,t),ie.lerp(-.16,-.24,t),0),n.head&&n.head.rotation.set(.03,ie.lerp(.14,.24,t),-.06*t),n.legL&&n.legL.rotation.set(ie.lerp(h,-.28,t),.12*t,.05*t),n.kneeL&&n.kneeL.rotation.set(ie.lerp(d,.36,t),0,0),n.legR&&n.legR.rotation.set(ie.lerp(u,.22,t),-.14*t,-.05*t),n.kneeR&&n.kneeR.rotation.set(ie.lerp(f,.24,t),0,0);return}if(this.kind==="rpg7"){const g=this.recoil*.09;n.armR&&n.armR.rotation.set(-1.16,.16,.48),n.forearmR&&n.forearmR.rotation.set(-.68-g,0,0),n.armL&&n.armL.rotation.set(-1.06,-.74,-.8),n.forearmL&&n.forearmL.rotation.set(-1.5,0,0),n.weapon&&(n.weapon.position.set(-.08,.53,.22-this.recoil*.045),n.weapon.rotation.set(-.04-this.recoil*.04,.22,0)),n.pelvis.position.set(0,ie.lerp(c,n.pelvisBaseY-.28,t),0),n.pelvis.rotation.set(0,0,0),n.torso&&n.torso.rotation.set(ie.lerp(.14*e,.06-this.recoil*.05,t),ie.lerp(-.14,-.22,t),0),n.head&&n.head.rotation.set(.02,ie.lerp(.12,.2,t),-.08*t),n.legL&&n.legL.rotation.set(ie.lerp(h,-1.16,t),.08*t,.05*t),n.kneeL&&n.kneeL.rotation.set(ie.lerp(d,1.2,t),0,0),n.legR&&n.legR.rotation.set(ie.lerp(u,.18,t),-.06*t,-.04*t),n.kneeR&&n.kneeR.rotation.set(ie.lerp(f,1.4,t),0,0);return}n.armR&&n.armR.rotation.set(-.8,.7,.1),n.forearmR&&n.forearmR.rotation.set(-1.5,0,0),n.armL&&n.armL.rotation.set(-.7,-.3,-.4),n.forearmL&&n.forearmL.rotation.set(-1.62,0,0),n.weapon&&(n.weapon.position.set(-.145,.545,.14-this.recoil*.06),n.weapon.rotation.set(-.2,0,0)),n.pelvis.position.set(0,ie.lerp(c,n.pelvisBaseY-.3,t),0),n.pelvis.rotation.set(0,0,0),n.torso&&n.torso.rotation.set(ie.lerp(.14*e,.08-this.recoil*.08,t),ie.lerp(s*.1*e,.04,t),0),n.head&&n.head.rotation.set(ie.lerp(-.1*e,-.06,t),ie.lerp(-s*.06*e,-.06,t),-.06*t),n.legL&&n.legL.rotation.set(ie.lerp(h,-1.18,t),.06*t,.04*t),n.kneeL&&n.kneeL.rotation.set(ie.lerp(d,1.22,t),0,0),n.legR&&n.legR.rotation.set(ie.lerp(u,.18,t),-.06*t,-.04*t),n.kneeR&&n.kneeR.rotation.set(ie.lerp(f,1.42,t),0,0)}applyCraneRig(){const e=this.craneRig;if(!e||!e.turret)return;const t=ie.degToRad(this.cranePitch);if(e.turret.rotation.y=this.turretYaw,e.boomBase&&(e.boomBase.rotation.x=-t),e.boomMid&&(e.boomMid.position.z=e.midRestZ+this.craneExt*3.1),e.boomTip&&(e.boomTip.position.z=e.tipRestZ+this.craneExt*2.6),e.hookPivot&&(e.hookPivot.rotation.x=t),e.hoistCable&&(e.hoistCable.scale.y=this.craneCable),e.hookBlock&&(e.hookBlock.position.y=-this.craneCable),e.outriggers&&(e.outriggers.visible=this.isDeployingCrane),e.liftCyl&&e.boomBase){this.container.updateMatrixWorld(!0);const n=new w(0,-.38,2.25);e.boomBase.localToWorld(n),e.liftCyl.lookAt(n)}}_syncSlopeOrientation(e){if(this.isInfantry){this.y=Ve(this.x,this.z);const v=new en().setFromAxisAngle(rv,this.heading);e>=.999?this.currentQuat.copy(v):this.currentQuat.slerp(v,Math.min(1,e*1.6)),this.visual.quaternion.copy(this.currentQuat);return}const t=Math.sin(this.heading),n=Math.cos(this.heading),i=this.isCrane?3.05:2.35,s=this.isCrane?1.06:1.35,r=n,o=-t,l=Ve(this.x,this.z),c=Ve(this.x+t*i+r*s,this.z+n*i+o*s),h=Ve(this.x+t*i-r*s,this.z+n*i-o*s),u=Ve(this.x-t*i+r*s,this.z-n*i+o*s),d=Ve(this.x-t*i-r*s,this.z-n*i-o*s),f=(c+h)*.5,g=(u+d)*.5,_=(c+u)*.5,m=(h+d)*.5,p=new w(t*(i*2),f-g,n*(i*2)).normalize(),M=new w(r*(s*2),_-m,o*(s*2)).normalize(),T=new w().crossVectors(p,M).normalize();T.y<0&&T.negate();const x=new w().crossVectors(T,p).normalize(),C=new w().crossVectors(x,T).normalize(),R=(f+g)*.5,S=Math.max(l,R)+(this.isCrane?.06:.03);e>=.999||S>=this.y?this.y=S:this.y=Math.max(l+.01,this.y+(S-this.y)*Math.min(1,e*1.4));const P=new Ne().makeBasis(x,T,C),y=new en().setFromRotationMatrix(P);e>=.999?this.currentQuat.copy(y):this.currentQuat.slerp(y,e),this.visual.quaternion.copy(this.currentQuat)}setSelected(e){this.selected=e&&this.alive,this.selectionRing.visible=this.selected,this._refreshHPBar()}_refreshHPBar(){const e=this.alive&&this.hp<this.maxHp;this.hpBar.update(this.hp/this.maxHp,e)}takeDamage(e,t,n,attacker){if(!this.alive)return;if(e>0&&this.team==="player"&&Q.ready&&!Q.paused&&!Q.ended){const freshAttack=Q.matchTime-He.lastIncomingHit>12;He.lastIncomingHit=Q.matchTime;if(freshAttack){try{Yt&&Yt.addAttackPing&&Yt.addAttackPing(this.x,this.z)}catch{}}if(freshAttack&&Q.armyStance!=="attack"&&!we.units.some(u=>u.alive&&u.team==="player"&&!u.isCrane&&(u.attackMove||u.forcedTarget&&u.target&&u.target.alive)))He.playVoice(14,this.x,this.z,Q.matchTime);if(Q.armyStance==="defense"&&!this.isCrane&&attacker&&attacker.alive&&attacker.team!==this.team&&!this.forcedTarget&&!((this.kind==="rpg7"||this.kind==="javelin")&&attacker.isInfantry)){this.target=attacker;this.guardAnchor={x:this.x,z:this.z};if(we&&we.units&&it)for(const a of we.units){if(!a.alive||a.isCrane||a===this||a.team!==this.team||a.forcedTarget||a.range<=0||((a.kind==="rpg7"||a.kind==="javelin")&&attacker.isInfantry))continue;if(a.target&&a.target.alive&&Math.hypot(a.target.x-a.x,a.target.z-a.z)<=a.sightRange)continue;if(Math.hypot(a.x-this.x,a.z-this.z)>60)continue;const q=attacker&&attacker.alive&&attacker.team!==a.team&&!((a.kind==="rpg7"||a.kind==="javelin")&&attacker.isInfantry)?attacker:we._findNearestEnemy(a,it.buildings,a.sightRange);q&&(a.target=q,a.guardAnchor={x:a.x,z:a.z},a.repathTimer=0)}}}else if(e>0&&this.team!=="player"&&(battleNet.enemyRetaliates()||battleNet.aiEnabled())&&Q.ready&&!Q.paused&&!Q.ended&&!this.isCrane&&attacker&&attacker.alive&&attacker.team!==this.team&&!this.forcedTarget&&!((this.kind==="rpg7"||this.kind==="javelin")&&attacker.isInfantry)){this.target=attacker;this.guardAnchor={x:this.x,z:this.z}}let i=e;if(this.team==="player"&&!this.isCrane&&Q.armyStance==="attack")i*=1.15;if(this.inCover&&(i*=.6),t&&t.isPosInSmoke&&t.isPosInSmoke(this.x,this.z,this.team)&&(this.inSmoke=!0,i*=.5),this.isT64&&this.eraCharges>0&&(this.isT80?e>0:e>=28)&&(this.eraCharges--,i*=this.eraReduction,t&&t.spawnERABlast)){const s=this.x+Math.sin(this.heading)*1.45,r=this.z+Math.cos(this.heading)*1.45;t.spawnERABlast(new w(s,this.y+1.45,r))}if(this.hp=Math.max(0,this.hp-Math.round(i)),this._refreshHPBar(),this.hp<=0){mstatAdd(this.team,this.botTag,"lost");if(attacker&&attacker.team&&attacker.team!==this.team)mstatAdd(attacker.team,attacker.botTag,this.isInfantry?"killP":"killT");if(this.alive=!1,this.selected=!1,this.selectionRing.visible=!1,this.coverBadge&&(this.coverBadge.sprite.visible=!1),this.hpBar.update(0,!1),this.isWreck=!0,this.wreckAge=0,this.smokeTimer=0,this.fireTimer=0,this.isInfantry)this.visual.rotation.set(Math.PI*.48,this.heading,0),this.container.position.y=this.y+.18;else{for(const r of this.materials)r.color.multiplyScalar(.18),r.emissive&&r.emissive.set("#1f0802");const s=new w(this.x,this.y+.6,this.z);t.spawnExplosion(s,1.45),t.spawnCrater(this.x,this.z,3.3)}n&&n(this)}}getMuzzleWorldPose(){this.container.updateMatrixWorld(!0);const e=new w(0,0,4.48),t=new w(0,0,1);if(this.barrelNode){this.barrelNode.localToWorld(e);const n=new en;this.barrelNode.getWorldQuaternion(n),t.applyQuaternion(n).normalize()}else e.set(this.x,this.y+1.8,this.z),t.set(Math.sin(this.heading),0,Math.cos(this.heading));return{pos:e,dir:t}}dispose(e){disposeFactionFlags(this.visual),e.remove(this.container),this.selectionRing.geometry.dispose(),this.ringMat.dispose(),this.hpBar.dispose(),this.coverBadge&&this.coverBadge.dispose();for(const t of this.materials)t.dispose()}}function t80Open(u,g){const p=g.worldToGrid(u.x,u.z);if(Zs(u.x,u.z).y<.95)return!1;for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)if(!g.isWalkable(p.c+c,p.r+r))return!1;return!0}class cv{constructor(e,t,n,i,s=null){this.scene=e,this.terrain=t,this.vfx=n,this.audio=s,i&&i.tank?(this.tankTemplate=i.tank,this.t64bvTemplate=i.t64bv||i.tank,this.t64LevelTemplates=[i.t640,i.t641,i.t642,i.t64bv,i.bulat,i.bulat],this.t80bvTemplate=i.t80bv||i.t64bv||i.tank,this.bulatTemplate=i.bulat||i.t64bv||i.tank,this.craneTemplate=i.crane||i.tank,this.soldierTemplate=i.soldier||i.tank,this.javelinTemplate=i.javelin||null,this.akmTemplate=i.akm||null,this.pkmTemplate=i.pkm||null,this.rpg7Template=i.rpg7||null,this.hackerTemplate=i.hacker||null):(this.tankTemplate=i,this.t64bvTemplate=i,this.t64LevelTemplates=[i,i,i,i,i,i],this.t80bvTemplate=i,this.bulatTemplate=i,this.craneTemplate=i,this.soldierTemplate=i,this.javelinTemplate=null,this.akmTemplate=null,this.pkmTemplate=null,this.rpg7Template=null,this.hackerTemplate=null),this.units=[],this.nextId=1,this.stats={playerLost:0,enemyDestroyed:0}}spawnTank(e,t,n,i=0){return this.spawnT64Level(e,t,n,i,0)}spawnT64BV(e,t,n,i=0){const s=new Gs(this.nextId++,e,t,n,i,this.t64bvTemplate,this.scene,"t64bv");return this.units.push(s),s}spawnT64Level(e,t,n,i=0,level=0){level=Math.max(0,Math.min(5,Math.floor(level)));const v=T64_LEVELS[level],s=new Gs(this.nextId++,e,t,n,i,this.t64LevelTemplates[level]||this.t64bvTemplate,this.scene,level>=4?"bulat":"t64bv");s.t64Level=level,s.kind="t64bv",s.name=v.name+" · рівень "+level,s.maxHp=v.hp,s.hp=v.hp,s.damage=v.damage,s.baseMaxSpeed=v.speed,s.maxSpeed=v.speed,s.eraCharges=v.era,s.maxEraCharges=v.era,s.range=level===0?25:level>=4?28:26,s.fireRate=level===0?1.85:level>=4?1.85:2,level===0&&(s.nsvtNode=null),s._refreshHPBar();return this.units.push(s),s}spawnT80BV(e,t,n,i=0){const s=new Gs(this.nextId++,e,t,n,i,this.t80bvTemplate,this.scene,"t80bv");return s.t80Level=0,this.units.push(s),s}spawnBulat(e,t,n,i=0){const s=new Gs(this.nextId++,e,t,n,i,this.bulatTemplate,this.scene,"bulat");return this.units.push(s),s}
getUnitUpgrade(e){if(!e||!e.alive||!e.isT64)return null;if(e.isT80){const l=Number.isInteger(e.t80Level)?e.t80Level:0,v=T80_LEVELS[l+1];return v?{type:"t80",level:l,nextLevel:l+1,name:v.name,cost:v.unitUpgradeCost}:null}const l=e.t64Level!=null?e.t64Level:e.isBulat?4:3,v=T64_LEVELS[l+1],c=T64_UNIT_UPGRADE_COSTS[l+1];return v&&c!=null?{type:"t64",level:l,nextLevel:l+1,name:v.name,cost:c}:null}
_swapUnitVisual(e,t,o={}){if(!e||!e.alive||!t)return;const n=av(t,e.botTag||e.team),r=n.root;r.traverse(i=>{i.userData.entity=e}),e.container.remove(e.visual),disposeFactionFlags(e.visual);for(const i of e.materials)i.dispose&&i.dispose();e.container.add(r),e.visual=r,e.materials=n.materials,e.selectionRing&&(r.add(e.selectionRing),e.selectionRing.visible=!!e.selected),e.recoil=0,e.currentQuat&&r.quaternion.copy(e.currentQuat),e.turretNode=r.getObjectByName("Turret"),e.barrelNode=r.getObjectByName("GunBarrel")||r.getObjectByName("Barrel"),e.nsvtNode=o.hideNsvt?null:r.getObjectByName("NSVT_Cupola")||null,e.barrelRestZ=e.barrelNode?e.barrelNode.position.z:1.54,e.t64Wheels=[],r.traverse(i=>{/^(Wheel_|Sprocket_|Idler_)/.test(i.name)&&e.t64Wheels.push(i)}),e.turretNode&&(e.turretNode.rotation.y=e.turretYaw||0)}
applyT64Level(e,l){if(!e||!e.alive)return null;l=Math.max(0,Math.min(5,Math.floor(Number(l)||0)));const v=T64_LEVELS[l],p=e.maxHp||v.hp;e.t64Level=l,e.kind=l>=4?"bulat":"t64bv",e.isBulat=l>=4,e.isT80=!1,e.isT64=!0,e.name=v.name+" · рівень "+l,e.maxHp=v.hp,e.hp=Math.min(v.hp,Math.max(1,Math.round((e.hp||0)+Math.max(0,v.hp-p)))),e.damage=v.damage,e.baseMaxSpeed=v.speed,e.maxSpeed=e.overdriveTimer>0&&l>=4?v.speed*1.4:v.speed,e.eraCharges=v.era,e.maxEraCharges=v.era,e.eraRechargeTimer=0,e.eraReduction=l>=4?.35:.45,e.range=l===0?25:l>=4?28:26,e.fireRate=l===0?1.85:l>=4?1.85:2,e.turnRate=l>=4?2.75:2.55,e.turretTurnRate=l>=4?3.65:3.1,e.radius=l>=4?2.72:2.68,e.sightRange=l>=4?42:36,e.smokeMaxCooldown=l>=4?25:22,e.smokeCooldown=Math.min(e.smokeCooldown||0,e.smokeMaxCooldown),l<2&&(e.t64AmmoMode="bps"),this._swapUnitVisual(e,this.t64LevelTemplates[l]||this.t64bvTemplate,{hideNsvt:l===0});e._refreshHPBar();return e}
applyT80Level(e,l){if(!e||!e.alive)return null;l=Math.max(0,Math.min(3,Math.floor(Number(l)||0)));const v=T80_LEVELS[l],p=e.maxHp||v.hp;e.t80Level=l,e.kind="t80bv",e.isT80=!0,e.isT64=!0,e.isBulat=!1,l>0&&(e.name=v.name+" · рівень "+l),e.maxHp=v.hp,e.hp=Math.min(v.hp,Math.max(1,Math.round((e.hp||0)+Math.max(0,v.hp-p)))),e.damage=v.damage,e.baseMaxSpeed=v.speed,e.maxSpeed=v.speed*(e.breakthroughTimer>0?t80BoostValues(e).mult:1),e.eraCharges=v.era,e.maxEraCharges=v.era,e.eraRechargeTimer=0,this._swapUnitVisual(e,this.t80bvTemplate,{hideNsvt:!1});e._refreshHPBar();return e}
triggerTuchaSmoke(e){if(!e||!e.alive||!e.isT64||e.smokeCooldown>0)return!1;e.smokeCooldown=e.smokeMaxCooldown,e.isBulat&&(e.overdriveTimer=6);const t=e.heading+(e.turretYaw||0);return this.vfx.spawnTuchaSmokeScreen(new w(e.x,e.y,e.z),t,e.team),!0}spawnCrane(e,t,n,i=0){const s=new Gs(this.nextId++,e,t,n,i,this.craneTemplate,this.scene,"crane");return this.units.push(s),s}spawnInfantry(e,t,n,i,s=0){const r=e==="hacker"?null:e==="javelin"?this.javelinTemplate:e==="rpg7"?this.rpg7Template:e==="pkm"?this.pkmTemplate:this.akmTemplate,o=new Gs(this.nextId++,t,n,i,s,e==="hacker"?(this.hackerTemplate||this.soldierTemplate):this.soldierTemplate,this.scene,e,r);return this.units.push(o),o}spawnJavelin(e,t,n,i=0){return this.spawnInfantry("javelin",e,t,n,i)}assignBuildSite(e,t){!e||!e.alive||!e.isCrane||!t||!t.alive||(e.buildTarget=t,e.repairTarget=null,e.target=null,e.forcedTarget=!1,e.attackMove=!1,this._routeCraneToBuilding(e,t))}assignRepairTarget(e,t){!e||!e.alive||!e.isCrane||!t||!t.alive||(e.repairTarget=t,e.buildTarget=null,e.target=null,e.forcedTarget=!1,e.attackMove=!1,this._routeCraneToBuilding(e,t))}_routeCraneToBuilding(e,t){const n=e.x-t.x,i=e.z-t.z,s=Math.max(.01,Math.hypot(n,i)),r=t.radius+5.2,o=ie.clamp(t.x+n/s*r,-ht+8,ht-8),l=ie.clamp(t.z+i/s*r,-ht+8,ht-8);e.path=this.terrain.navGrid.findPath(e.x,e.z,o,l)}getSelectedPlayerUnits(){return this.units.filter(e=>e.alive&&e.team==="player"&&e.selected)}clearSelection(){for(const e of this.units)e.selected&&e.setSelected(!1)}selectOnly(e){this.clearSelection(),e&&e.alive&&e.team==="player"&&e.setSelected(!0)}selectUnitsInScreenBox(e,t,n,i,s){this.clearSelection();const r=new w,o=window.innerWidth,l=window.innerHeight;let c=0;for(const h of this.units){if(!h.alive||h.team!=="player"||(r.set(h.x,h.y+1.2,h.z).project(s),r.z>1))continue;const u=(r.x*.5+.5)*o,d=(-r.y*.5+.5)*l;u>=e&&u<=n&&d>=t&&d<=i&&(h.setSelected(!0),c++)}return c}selectAllVisibleByKind(e,t){this.clearSelection();const n=new w;let i=0;for(const s of this.units)!s.alive||s.team!=="player"||s.kind!==e||(n.set(s.x,s.y+1.2,s.z).project(t),n.z>=-1&&n.z<=1&&n.x>=-1&&n.x<=1&&n.y>=-1&&n.y<=1&&(s.setSelected(!0),i++));return i}selectAllVisiblePlayerUnits(e){return this.selectUnitsInScreenBox(0,0,window.innerWidth,window.innerHeight,e)}issueMoveOrder(e,t,n,i=!1){if(!e||e.length===0)return;const s=Math.ceil(Math.sqrt(e.length)),r=5.6;e.forEach((o,l)=>{if(!o.alive||o.isCrane&&i)return;o.patrolPoints=null;const c=l%s,h=Math.floor(l/s),u=(c-(s-1)*.5)*r,d=(h-(Math.ceil(e.length/s)-1)*.5)*r,f=ie.clamp(t+u,-ht+8,ht-8),g=ie.clamp(n+d,-ht+8,ht-8);o.path=this.terrain.navGrid.findPath(o.x,o.z,f,g),o.attackMove=o.isCrane?!1:i,o.attackMoveDest=o.isCrane?null:i?{x:f,z:g}:null,o.target=null,o.forcedTarget=!1,o.buildTarget=null,o.repairTarget=null,o.guardAnchor=null,o.guardZone&&(o.guardHome={x:f,z:g}),o.isDeployingCrane=!1})}issueAttackTarget(e,t){if(!(!e||e.length===0||!t||!t.alive))for(const n of e)!n.alive||n.isCrane||n.team===t.team||((n.kind==="rpg7"||n.kind==="javelin")&&t.isInfantry)||((n.kind==="akm"||n.kind==="pkm")&&!t.isInfantry&&t.kind!=="building"&&t.kind!=="crane")||(n.patrolPoints=null,n.guardZone&&(n.guardHome={x:t.x,z:t.z}),n.target=t,n.forcedTarget=!0,n.attackMove=!1,n.attackMoveDest=null,n.guardAnchor=null,n.repathTimer=0)}issueStopOrder(e){for(const t of e)t.alive&&(t.patrolPoints=null,t.guardZone&&(t.guardHome={x:t.x,z:t.z}),t.path=[],t.attackMove=!1,t.attackMoveDest=null,t.forcedTarget=!1,t.target=null,t.buildTarget=null,t.repairTarget=null,t.guardAnchor=null,t.isDeployingCrane=!1)}_findNearestEnemy(e,t,n){let i=null,s=n;for(const r of this.units){if(!r.alive||r.team===e.team||(r.isHacker&&r.stealthed)||((e.kind==="rpg7"||e.kind==="javelin")&&r.isInfantry))continue;const o=Math.hypot(r.x-e.x,r.z-e.z);o<s&&(s=o,i=r)}if(i)return i;for(const r of t){if(!r.alive||r.isMine||r.team===e.team)continue;const o=Math.hypot(r.x-e.x,r.z-e.z)-r.radius*.5;o<s&&(s=o,i=r)}return i}update(e,t){var i;const n=this.terrain.navGrid;if(Q.guardZone&&Q.armyStance==="defense"){const z=Q.guardZone;const enemies=this.units.filter(x=>x.alive&&x.team!=="player"&&!(x.isHacker&&x.stealthed)&&Math.hypot(x.x-z.x,x.z-z.z)<=z.radius);if(!Q.guardFocus||!Q.guardFocus.alive||!enemies.includes(Q.guardFocus))Q.guardFocus=enemies.sort((a,b)=>Math.hypot(a.x-z.x,a.z-z.z)-Math.hypot(b.x-z.x,b.z-z.z))[0]||null}for(let s=this.units.length-1;s>=0;s--){const r=this.units[s];if(r.isWreck){r.wreckAge+=e;const S=5,P=6.5,y=S+P;if(!r.isInfantry&&r.wreckAge<S+2.5){if(r.smokeTimer-=e,r.smokeTimer<=0){r.smokeTimer=.42;const v=r.wreckAge>S?Math.max(.2,1-(r.wreckAge-S)/2.5):1;this.vfx.spawnSmokePuff(new w(r.x+(Math.random()-.5)*.9,r.y+1.35,r.z+(Math.random()-.5)*.9),!0,.78,.75*v)}r.wreckAge<3.6&&(r.fireTimer-=e,r.fireTimer<=0&&(r.fireTimer=.22,this.vfx.spawnFirePuff(new w(r.x+(Math.random()-.5)*.8,r.y+1.25,r.z+(Math.random()-.5)*.8),.55)))}if(r.wreckAge>S){const v=Math.min(1,(r.wreckAge-S)/P),A=1-v;for(const D of r.materials)D.transparent||(D.transparent=!0,D.needsUpdate=!0),D.opacity=A;r.container.position.y=r.y-v*.65}r.wreckAge>=y&&(r.dispose(this.scene),this.units.splice(s,1));continue}if(!r.alive)continue;if(r.team==="player"&&r.patrolPoints&&r.patrolPoints.length>=2&&!r.target&&r.path.length===0){const point=r.patrolPoints[r.patrolIndex%r.patrolPoints.length];r.patrolIndex=(r.patrolIndex+1)%r.patrolPoints.length;r.path=n.findPath(r.x,r.z,point.x,point.z)}if(r.team==="player"&&r.guardZone&&Q.armyStance==="defense"&&!r.forcedTarget){const z=r.guardZone,focus=Q.guardFocus,valid=focus&&focus.alive&&focus.team!==r.team&&Math.hypot(focus.x-z.x,focus.z-z.z)<=z.radius&&!((r.kind==="rpg7"||r.kind==="javelin")&&focus.isInfantry);if(valid&&Math.hypot(r.x-z.x,r.z-z.z)<=z.radius+3){if(r.target!==focus){r.target=focus;r.guardAnchor={x:r.x,z:r.z};r.path=[]}}else if(r.target){const gt=r.target;gt.alive&&gt.team!==r.team&&Math.hypot(gt.x-r.x,gt.z-r.z)<r.range+16||(r.target=null,r.guardAnchor=null,r.path=n.findPath(r.x,r.z,r.guardHome.x,r.guardHome.z))}else if(!valid&&Math.hypot(r.x-z.x,r.z-z.z)>z.radius+3&&r.path.length===0)r.path=n.findPath(r.x,r.z,r.guardHome.x,r.guardHome.z)}if(!r.isInfantry&&r.hp<r.maxHp*.5){if(r.smokeTimer-=e,r.smokeTimer<=0){r.smokeTimer=.34;const S=r.x-Math.sin(r.heading)*1.2,P=r.z-Math.cos(r.heading)*1.2;this.vfx.spawnSmokePuff(new w(S,r.y+1.55,P),!0,.72,.85)}if(r.fireTimer-=e,r.fireTimer<=0){r.fireTimer=.16;const S=r.x-Math.sin(r.heading)*1.15+(Math.random()-.5)*.5,P=r.z-Math.cos(r.heading)*1.15+(Math.random()-.5)*.5;this.vfx.spawnFirePuff(new w(S,r.y+1.45,P),.62)}}let o=!1,l=null;if(r.isCrane){if(r.buildTarget&&(!r.buildTarget.alive||!r.buildTarget.isUnderConstruction)&&(r.buildTarget=null),r.repairTarget&&(!r.repairTarget.alive||r.repairTarget.isUnderConstruction||r.repairTarget.hp>=r.repairTarget.maxHp)&&(r.repairTarget=null),!r.buildTarget&&!r.repairTarget&&r.path.length===0&&(r.autoScanTimer-=e,r.autoScanTimer<=0)){r.autoScanTimer=.75;let S=null,P=62;for(const y of t){if(!y.alive||y.isUnderConstruction||y.team!==r.team||(y.botTag||null)!==(r.botTag||null)||y.hp>=y.maxHp)continue;const v=Math.hypot(y.x-r.x,y.z-r.z);v<P&&(P=v,S=y)}S&&this.assignRepairTarget(r,S)}if(l=r.buildTarget||r.repairTarget,l){const S=Math.hypot(l.x-r.x,l.z-r.z),P=l.radius+7.2;S<=P?(o=!0,r.path=[]):r.path.length===0&&this._routeCraneToBuilding(r,l)}r.isDeployingCrane=o}!r.isCrane&&r.target&&(!r.target.alive||((r.kind==="rpg7"||r.kind==="javelin")&&r.target.isInfantry))&&(r.target=null,r.forcedTarget=!1,r.attackMove&&r.attackMoveDest&&(r.path=n.findPath(r.x,r.z,r.attackMoveDest.x,r.attackMoveDest.z)));const c=r.path.length>0&&!r.attackMove&&!r.forcedTarget&&!r.guardAnchor;if(!r.isCrane)if(r.target){if(!r.forcedTarget){const S=Math.hypot(r.target.x-r.x,r.target.z-r.z)-(r.target.radius||0)*.4,P=r.guardAnchor?Math.hypot(r.x-r.guardAnchor.x,r.z-r.guardAnchor.z):0;!r.guardZone&&(S>38||P>22)&&(r.target=null)}}else if(((r.team!=="player"&&battleNet.enemyAutoTarget())||Q.armyStance==="attack"||r.attackMove)&&!r.isHacker){const S=c?r.range:35,P=this._findNearestEnemy(r,t,S);P&&(r.target=P,r.path.length===0&&!r.guardAnchor&&(r.guardAnchor={x:r.x,z:r.z}))}let h=!1;if(!r.isCrane&&r.target){const P=(r.isT64&&r.t64AmmoMode==="kombat"?r.isBulat?38:35:r.range)+(r.target.kind==="building"?r.target.radius*.65:0),y=Math.hypot(r.target.x-r.x,r.target.z-r.z),v=r.forcedTarget||r.attackMove||!!r.guardAnchor,waypoint=r.guardZone&&r.target.path&&r.target.path[0],retreat=waypoint&&((waypoint.x-r.target.x)*(r.target.x-r.guardZone.x)+(waypoint.z-r.target.z)*(r.target.z-r.guardZone.z)>0);retreat&&r.guardChasing&&(r.path=[],r.guardChasing=!1);y<=P?v&&(h=!0,r.path=[],r.guardChasing=!1):v&&!retreat&&!(r.team==="player"&&Q.armyStance==="defense"&&!r.forcedTarget&&!r.guardZone&&!r.guardAnchor)&&(r.repathTimer-=e,r.repathTimer<=0&&(r.repathTimer=.75,r.guardChasing=!!r.guardZone,r.path=n.findPath(r.x,r.z,r.target.x,r.target.z)))}else!r.isCrane&&!r.target&&r.guardAnchor&&r.path.length===0&&(Math.hypot(r.x-r.guardAnchor.x,r.z-r.guardAnchor.z)>3.5&&(r.path=n.findPath(r.x,r.z,r.guardAnchor.x,r.guardAnchor.z)),r.guardAnchor=null);const u=r.x,d=r.z,f=r.heading;let g=0,_=0;if(!h&&r.path.length>0){const S=r.path[0],P=S.x-r.x,y=S.z-r.z,v=Math.hypot(P,y),A=r.path.length===1?1.35:2.3;if(v<=A)r.path.shift(),r.path.length===0&&r.attackMove&&!r.target&&(r.attackMove=!1,r.attackMoveDest=null);else{const D=Math.atan2(P,y),L=wt(D-r.heading),B=r.turnRate*e;r.heading=wt(r.heading+ie.clamp(L,-B,B));const U=Math.max(.22,Math.cos(Math.min(Math.abs(L),Math.PI*.5))),z=r.path.length===1?Math.min(1,v/3.8):1,W=r.maxSpeed*U*z;g=Math.sin(r.heading)*W,_=Math.cos(r.heading)*W}}let m=0,p=0;for(const S of this.units){if(S===r||!S.alive)continue;const P=r.x-S.x,y=r.z-S.z,v=Math.hypot(P,y),A=r.radius+S.radius+.55;if(v>.001&&v<A){const D=(A-v)/A*10.5;m+=P/v*D,p+=y/v*D}}r.ignoreBuildingTimer>0&&(r.ignoreBuildingTimer-=e,r.ignoreBuildingTimer<=0&&(r.ignoreBuildingId=-1));for(const S of t){if(!S.alive||S.id===r.ignoreBuildingId)continue;const P=r.x-S.x,y=r.z-S.z,v=Math.hypot(P,y),A=r.radius+S.radius+.6;if(v>.001&&v<A){const D=(A-v)/A*14;m+=P/v*D,p+=y/v*D}}const M=ie.clamp(r.x+(g+m)*e,-ht+7,ht-7),T=ie.clamp(r.z+(_+p)*e,-ht+7,ht-7),x=n.worldToGrid(r.x,r.z),C=n.isWalkable(x.c,x.r),R=n.worldToGrid(M,T);if(r.ignoreBuildingTimer>0||!C||n.isWalkable(R.c,R.r))r.x=M,r.z=T;else{const S=n.worldToGrid(M,r.z),P=n.worldToGrid(r.x,T);n.isWalkable(S.c,S.r)?r.x=M:n.isWalkable(P.c,P.r)&&(r.z=T)}if(r.guardZone&&r.path.length>0){r.guardStuckTime=(r.guardStuckTime||0)+e;if(r.guardStuckTime>=2.5){if(Math.hypot(r.x-r.guardStuckX,r.z-r.guardStuckZ)<1){const target=r.target&&r.target.alive&&Math.hypot(r.target.x-r.guardZone.x,r.target.z-r.guardZone.z)<=r.guardZone.radius?r.target:r.guardHome;r.path=n.findPath(r.x,r.z,target.x,target.z)}r.guardStuckTime=0;r.guardStuckX=r.x;r.guardStuckZ=r.z}}if(r._syncSlopeOrientation(1-Math.exp(-10*e)),r.container.position.set(r.x,r.y,r.z),r.isCrane&&r.craneRig&&r.craneRig.wheels.length>0){const S=r.x-u,P=r.z-d,y=S*Math.sin(r.heading)+P*Math.cos(r.heading);r.wheelSpin+=y/.58;const v=wt(r.heading-f),A=ie.clamp(v/Math.max(e,.01)*.22,-.45,.45);r.steerAngle+=(A-r.steerAngle)*Math.min(1,e*8);for(const D of r.craneRig.wheels)D.rotation.x=r.wheelSpin;for(const D of r.craneRig.frontWheels)D.rotation.y=r.steerAngle}if(r.isInfantry){r.fireCooldown=Math.max(0,r.fireCooldown-e),r.recoil=Math.max(0,r.recoil-e*4.5),r.kind==="rpg7"&&((i=r.infantryRig)!=null&&i.rpgWarhead)&&(r.infantryRig.rpgWarhead.visible=r.fireCooldown<.75);const P=Math.hypot(r.x-u,r.z-d)>.015;let y=!1;if(r.kind==="rpg7"){if(r.coverCheckTimer-=e,r.coverCheckTimer<=0){r.coverCheckTimer=.35;let L=!1;if(!P){for(const B of t)if(B.alive&&B.team===r.team&&Math.hypot(B.x-r.x,B.z-r.z)<=B.radius+7.5){L=!0;break}if(!L){const B=n.worldToGrid(r.x,r.z);for(let U=-2;U<=2&&!L;U++)for(let z=-2;z<=2&&!L;z++){const W=B.r+U,O=B.c+z;W>=0&&O>=0&&W<n.rows&&O<n.cols&&n.staticBlocked[W*n.cols+O]>0&&(L=!0)}}}r.inCover=L,r.coverBadge&&(r.coverBadge.sprite.visible=r.inCover)}r.inCover&&!P&&(y=!0)}if(!P&&r.target&&r.target.alive){const L=r.target.x-r.x,B=r.target.z-r.z,U=r.range+(r.target.kind==="building"?r.target.radius*.65:0);if(Math.hypot(L,B)<=U){y=!0;const W=Math.atan2(L,B),O=wt(W-r.heading);r.heading=wt(r.heading+ie.clamp(O,-r.turnRate*e,r.turnRate*e)),r._syncSlopeOrientation(1);const $=r.kind==="akm"?.45:.78;r.crouchBlend>$&&Math.abs(O)<.24&&r.fireCooldown<=0&&(r.kind==="javelin"?this._fireJavelinMissile(r,r.target):r.kind==="rpg7"?this._fireRPG7Rocket(r,r.target,t):this._fireInfantryGun(r,r.target))}}const v=y?1:0,A=r.kind==="pkm"?5.2:6.5;r.crouchBlend+=(v-r.crouchBlend)*Math.min(1,e*A),P&&(r.runPhase+=e*10.2);const D=P?1:0;r._applyInfantryPose(D,r.crouchBlend)}else if(r.isCrane){if(o&&l){r.craneWorkPhase+=e;const S=l,P=Math.atan2(S.x-r.x,S.z-r.z),y=Math.sin(r.craneWorkPhase*1.15)*.24,v=wt(P-r.heading+y),A=wt(v-r.turretYaw);r.turretYaw=wt(r.turretYaw+ie.clamp(A,-r.turretTurnRate*e,r.turretTurnRate*e));const D=40+Math.sin(r.craneWorkPhase*.8)*6,L=.78,B=2.6+Math.sin(r.craneWorkPhase*1.9)*1.1;if(r.cranePitch+=(D-r.cranePitch)*Math.min(1,e*3.5),r.craneExt+=(L-r.craneExt)*Math.min(1,e*2.8),r.craneCable+=(B-r.craneCable)*Math.min(1,e*3.5),r.buildTarget?S.advanceConstruction(e,this.vfx,this.audio):r.repairTarget&&S.repairBuilding(e),r.craneSparkTimer-=e,r.craneSparkTimer<=0){r.craneSparkTimer=.42+Math.random()*.35;const U=S.isUnderConstruction?.6+S.constructProgress*3.2:2.6,z=new w(S.x+(Math.random()-.5)*S.radius*.9,S.y+U,S.z+(Math.random()-.5)*S.radius*.9);this.vfx.spawnSparkBurst(z)}}else{const S=wt(0-r.turretYaw);r.turretYaw=wt(r.turretYaw+ie.clamp(S,-2*e,2*e)),r.cranePitch+=(6-r.cranePitch)*Math.min(1,e*4),r.craneExt+=(0-r.craneExt)*Math.min(1,e*4),r.craneCable+=(1.4-r.craneCable)*Math.min(1,e*4.5)}r.applyCraneRig();for(const S of this.units){if(!S.alive||S.team!==r.team||S.isInfantry||S===r)continue;Math.hypot(S.x-r.x,S.z-r.z)<=14.5&&(S.hp<S.maxHp||S.isT64&&S.eraCharges<S.maxEraCharges)&&(S.hp<S.maxHp&&(S.hp=Math.min(S.maxHp,S.hp+68*e),S._refreshHPBar()),S.isT64&&S.eraCharges<S.maxEraCharges&&(S.eraRechargeTimer+=e,S.eraRechargeTimer>=2.8&&(S.eraRechargeTimer=0,S.eraCharges++,this.vfx.spawnSparkBurst(new w(S.x,S.y+1.6,S.z)))),r.craneSparkTimer-=e,r.craneSparkTimer<=0&&(r.craneSparkTimer=.55,this.vfx.spawnSparkBurst(new w(S.x,S.y+1.4,S.z))))}}else{if(r.fireCooldown=Math.max(0,r.fireCooldown-e),r.isT64){if(r.smokeCooldown=Math.max(0,r.smokeCooldown-e),r.isBulat)if(r.overdriveTimer>0){if(r.overdriveTimer=Math.max(0,r.overdriveTimer-e),r.maxSpeed=r.baseMaxSpeed*1.4,r.overdriveSmokeTimer-=e,r.overdriveSmokeTimer<=0){r.overdriveSmokeTimer=.14;const v=r.x-Math.sin(r.heading)*3.2,A=r.z-Math.cos(r.heading)*3.2;this.vfx.spawnSmokePuff(new w(v,r.y+1.15,A),!0,.72,.78)}}else r.maxSpeed=r.baseMaxSpeed;if(r.isT80){r.breakthroughCooldown=Math.max(0,r.breakthroughCooldown-e),r.breakthroughTimer=Math.max(0,r.breakthroughTimer-e),r.maxSpeed=r.baseMaxSpeed*(r.breakthroughTimer>0&&t80Open(r,n)?t80BoostValues(r).mult:1)}r.inSmoke=this.vfx.isPosInSmoke?this.vfx.isPosInSmoke(r.x,r.z,r.team):!1;const y=Math.hypot(r.x-u,r.z-d);if(y>.002){const v=y/.28;for(const A of r.t64Wheels)A.rotation.x+=v}}let S=0;const P=r.isT64&&r.t64AmmoMode==="kombat"?r.isBulat?38:35:r.range;if(r.target&&r.target.alive){const y=r.target.x-r.x,v=r.target.z-r.z,A=Math.atan2(y,v);S=wt(A-r.heading);const D=wt(S-r.turretYaw),L=r.turretTurnRate*e;r.turretYaw=wt(r.turretYaw+ie.clamp(D,-L,L));const B=P+(r.target.kind==="building"?r.target.radius*.65:0),U=Math.hypot(y,v),z=r.isBulat?.22:.14;U<=B&&Math.abs(D)<z&&r.fireCooldown<=0&&this._fireTankCannon(r,r.target)}else{const y=wt(0-r.turretYaw),v=r.turretTurnRate*.65*e;r.turretYaw=wt(r.turretYaw+ie.clamp(y,-v,v))}if(r.turretNode&&(r.turretNode.rotation.y=r.turretYaw),r.isT64&&r.nsvtNode){r.nsvtCooldown=Math.max(0,r.nsvtCooldown-e);let y=null,v=22.5;for(const A of this.units){if(!A.alive||A.team===r.team||!A.isInfantry)continue;const D=Math.hypot(A.x-r.x,A.z-r.z);D<v&&(v=D,y=A)}if(y){const A=Math.atan2(y.x-r.x,y.z-r.z),D=wt(A-(r.heading+r.turretYaw)),L=wt(D-r.nsvtYaw);r.nsvtYaw=wt(r.nsvtYaw+ie.clamp(L,-5.2*e,5.2*e)),r.nsvtNode.rotation.y=r.nsvtYaw,Math.abs(L)<.25&&r.nsvtCooldown<=0&&this._fireT64NSVT(r,y)}else{const A=wt(0-r.nsvtYaw);r.nsvtYaw=wt(r.nsvtYaw+ie.clamp(A,-2.2*e,2.2*e)),r.nsvtNode.rotation.y=r.nsvtYaw}}r.recoil=Math.max(0,r.recoil-e*4.5),r.barrelNode&&(r.barrelNode.position.z=r.barrelRestZ-r.recoil*.45),r.isT64&&r.hullRock>0&&(r.hullRock=Math.max(0,r.hullRock-e*2.8),_hullRockApply(r,-Math.sin(r.hullRock*Math.PI*1.4)*.032*r.hullRock))}}}_fireInfantryGun(e,t){var o;e.fireCooldown=e.fireRate,e.recoil=1,e.container.updateMatrixWorld(!0);const n=(o=e.infantryRig)==null?void 0:o.weapon,i=new w(0,e.kind==="pkm"?.042:.032,e.kind==="pkm"?.87:.6);n?n.localToWorld(i):i.set(e.x,e.y+(e.kind==="pkm"?.35:1.35),e.z);const s=new w(t.x+(Math.random()-.5)*.75,Ve(t.x,t.z)+(t.kind==="building"?1.8:t.isInfantry?1:1.15),t.z+(Math.random()-.5)*.75);let r=e.damage;t.isInfantry?r=Math.round(r*(e.kind==="pkm"?2:1.8)):r=1,this.vfx.spawnTracerBullet(i,s,l=>{t.alive&&t.takeDamage(r,this.vfx,c=>{c.team==="player"?this.stats.playerLost++:this.stats.enemyDestroyed++},e),t.isInfantry||this.vfx.spawnSparkBurst(l)})}_fireRPG7Rocket(e,t,n){var d,f;e.fireCooldown=e.fireRate,e.recoil=1,(d=e.infantryRig)!=null&&d.rpgWarhead&&(e.infantryRig.rpgWarhead.visible=!1),e.container.updateMatrixWorld(!0);const i=(f=e.infantryRig)==null?void 0:f.weapon,s=new w(0,0,.48),r=new w(0,0,-.52),o=new w(Math.sin(e.heading),.05,Math.cos(e.heading)).normalize();if(i){i.localToWorld(s),i.localToWorld(r);const g=new en;i.getWorldQuaternion(g),o.set(0,0,1).applyQuaternion(g).normalize()}else s.set(e.x,e.y+1.4,e.z),r.set(e.x,e.y+1.4,e.z);const l=new w(t.x+(Math.random()-.5)*.6,Ve(t.x,t.z)+(t.kind==="building"?1.8:1.05),t.z+(Math.random()-.5)*.6),c=e.rpgAmmoMode==="thermobaric",h=c?5.2:3.2,u=e.damage;this.vfx.spawnRPGRocket(s,r,o,l,e.missileTemplate,c,g=>{for(const _ of this.units){if(!_.alive||_.team===e.team)continue;const m=Math.hypot(_.x-g.x,_.z-g.z);if(m<=h+_.radius*.5){const p=m<1.8?1:Math.max(.45,1-m/(h+_.radius));let M=1;c?M=_.isInfantry?1.9:.55:M=_.kind==="tank"?1:.85,_.takeDamage(Math.round(u*M*p),this.vfx,T=>{T.team==="player"?this.stats.playerLost++:this.stats.enemyDestroyed++},e)}}for(const _ of n){if(!_.alive||_.team===e.team)continue;if(Math.hypot(_.x-g.x,_.z-g.z)-_.radius*.65<=h){const p=c?1.65:1.15;_.takeDamage(Math.round(u*p),this.vfx)}}})}_fireJavelinMissile(e,t){var l;e.fireCooldown=e.fireRate,e.recoil=1,e.container.updateMatrixWorld(!0);const n=(l=e.infantryRig)==null?void 0:l.weapon,i=new w(0,0,.65),s=new w(0,0,-.68),r=new w(Math.sin(e.heading),.22,Math.cos(e.heading)).normalize();if(n){n.localToWorld(i),n.localToWorld(s);const c=new en;n.getWorldQuaternion(c),r.set(0,0,1).applyQuaternion(c).normalize()}else i.set(e.x,e.y+1.5,e.z),s.set(e.x,e.y+1.4,e.z);const o=e.damage;this.vfx.spawnJavelinMissile(i,s,r,t,e.missileTemplate,()=>{t.alive&&t.takeDamage(o,this.vfx,c=>{c.team==="player"?this.stats.playerLost++:this.stats.enemyDestroyed++},e)})}_fireT64NSVT(e,t){e.nsvtCooldown=e.overdriveTimer>0?.24:.34,e.container.updateMatrixWorld(!0);const n=new w(-.26,.46,1.48);e.nsvtNode?e.nsvtNode.localToWorld(n):n.set(e.x,e.y+2.4,e.z);const i=new w(t.x+(Math.random()-.5)*.55,Ve(t.x,t.z)+1.15,t.z+(Math.random()-.5)*.55);this.vfx.spawnTracerBullet(n,i,s=>{t.alive&&t.takeDamage(e.isBulat?22:18,this.vfx,r=>{r.team==="enemy"?this.stats.enemyDestroyed++:this.stats.playerLost++},e),this.vfx.spawnSparkBurst(s)})}_fireTankCannon(e,t){const n=e.isT64&&e.t64AmmoMode==="kombat",i=n?e.isBulat?4:4.2:e.fireRate;e.fireCooldown=e.overdriveTimer>0?i/1.4:i,e.recoil=1,e.isT64&&(e.hullRock=1),e.turretNode&&(e.turretNode.rotation.y=e.turretYaw);const{pos:s,dir:r}=e.getMuzzleWorldPose();if(n){const c=e.t64Level===2?145:e.isBulat?210:165;this.vfx.spawnKombatMissile(s,r,t,()=>{if(t.alive){const h=e.isBulat&&t.kind==="building"?1.25:1;t.takeDamage(Math.round(c*h),this.vfx,u=>{u.team==="enemy"?this.stats.enemyDestroyed++:this.stats.playerLost++},e)}});return}this.vfx.spawnMuzzleFlash(s,r);const o=new w(t.x+(Math.random()-.5)*.9,Ve(t.x,t.z)+(t.kind==="building"?2.1:1.15),t.z+(Math.random()-.5)*.9),l=e.damage;this.vfx.spawnShell(s,o,c=>{this.vfx.spawnExplosion(c,e.isT64?.95:.72,!!t.isInfantry||t.kind==="building"),t.alive&&t.takeDamage(l,this.vfx,h=>{h.team==="enemy"?this.stats.enemyDestroyed++:this.stats.playerLost++},e)})}clearAll(){for(const e of this.units)e.dispose(this.scene);this.units.length=0,this.stats={playerLost:0,enemyDestroyed:0}}}const _mstat=new Map();
function mstatKey(team,botTag){return (team||"?")+"|"+(botTag||"")}
function mstatTouch(team,botTag){const k=mstatKey(team,botTag);let r=_mstat.get(k);if(!r){r={key:k,team:team||"?",botTag:botTag||null,builtT:0,builtP:0,builtB:0,killT:0,killP:0,killB:0,lost:0,earned:0,diedAt:null};_mstat.set(k,r)}return r}
function mstatAdd(team,botTag,field,amount){const r=mstatTouch(team,botTag);r[field]=(r[field]||0)+(amount===undefined?1:amount);return r}
function mstatReset(){_mstat.clear()}
function mstatDied(team,botTag){const r=_mstat.get(mstatKey(team,botTag));if(r&&r.diedAt==null)r.diedAt=Q.matchTime}
function buildEndStatsTable(rows,tstr){
  const fmtTime=v=>{const m=Math.floor((v||0)/60),s=Math.floor((v||0)%60).toString().padStart(2,"0");return m+":"+s};
  const num=v=>Math.round(v||0).toLocaleString("uk-UA");
  const body=(rows||[]).map(r=>`<tr class="${r.isBot?"bot-row":""}"><td class="est-name">${r.name||"?"}</td><td>${num(r.builtT)}</td><td>${num(r.builtP)}</td><td>${num(r.builtB)}</td><td>${num(r.killT)}</td><td>${num(r.killP)}</td><td>${num(r.killB)}</td><td>${num(r.lost)}</td><td>$${num(r.earned)}</td><td>${fmtTime(r.survived)}</td></tr>`).join("");
  return `<table class="end-stats-table"><thead><tr><th rowspan="2">Гравець</th><th colspan="3">Побудував</th><th colspan="3">Знищив</th><th rowspan="2">Втратив</th><th rowspan="2">Заробив</th><th rowspan="2">Протримався</th></tr><tr><th>Техн</th><th>Піх</th><th>Буд</th><th>Техн</th><th>Піх</th><th>Буд</th></tr></thead><tbody>${body}</tbody></table><div class="end-stats-time">Час бою: ${tstr}</div>`;
}
window.__steppeAI=function(){return Fl};window.__steppeMatchRows=function(){
  const total=Q.matchTime;
  return [..._mstat.values()].map(r=>{
    let name=null,isBot=!!r.botTag;
    try{name=battleNet&&battleNet.participantName?battleNet.participantName(r.team,r.botTag):null}catch{}
    if(!name)name=r.botTag?("Бот "+String(r.botTag).replace("bot_","")):(r.team==="player"?(window.__steppePlayerName||"Ви"):("Ворог "+(r.team==="enemy"?"":String(r.team).replace("enemy",""))));
    return{name:name,isBot:isBot,builtT:r.builtT,builtP:r.builtP,builtB:r.builtB,killT:r.killT,killP:r.killP,killB:r.killB,lost:r.lost,earned:r.earned,survived:(r.diedAt==null?total:r.diedAt)};
  });
};
function mineCaptureBar(height){const t=document.createElement("canvas");t.width=96,t.height=6;const n=t.getContext("2d"),i=new Ni(t);i.colorSpace=ft;const s=new ys({map:i,transparent:!0,depthTest:!1}),r=new sr(s);r.scale.set(2.2,.14,1),r.position.set(0,height,0),r.renderOrder=21;const o=(l,c,col)=>{if(r.visible=!!c,!c)return;const h=Math.max(0,Math.min(1,l));n.clearRect(0,0,96,6),n.fillStyle="rgba(8, 12, 10, 0.78)",n.fillRect(0,0,96,6),n.fillStyle=col||"#42e668",n.fillRect(1,1,Math.round(94*h),4),i.needsUpdate=!0};return o(1,!1),{sprite:r,update:o,dispose:()=>{i.dispose(),s.dispose()}}}function spawnCoalMines(){window.__steppeMines=[];
  const __cres=(window.__steppeCustomMap&&Array.isArray(window.__steppeCustomMap.resources)&&window.__steppeCustomMap.resources.length)?window.__steppeCustomMap.resources:null;const pts=__cres?__cres.map(r=>({x:r.x,z:r.z})):[da,ci,thirdBaseSite],types=__cres?__cres.map(r=>r.t):["oil_well","gas_station","coal_mine"],fixed=__cres,placed=[];
  const hillFree=(x,z)=>{for(const h of mapGeo.hills||[]){const r=(h.r||40)*.7;if(Math.hypot(x-h.x,z-h.z)<r)return!1}return!0};
  const roadFree=(x,z)=>{const W=mapGeo.roadW||[];for(let ri=0;ri<Kx.length;ri++){const P=Kx[ri],w=(W[ri]||5)/2+13;for(let i=1;i<P.length;i++){const ax=P[i-1][0],az=P[i-1][1],bx=P[i][0],bz=P[i][1],dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz||1;let t=((x-ax)*dx+(z-az)*dz)/L2;t=t<0?0:t>1?1:t;const px=ax+dx*t,pz=az+dz*t;if(Math.hypot(x-px,z-pz)<w)return!1}}return!0};
  const flatOK=(x,z,rad)=>{const c=Ve(x,z);let lo=c,hi=c;for(let a=0;a<8;a++){const ang=a/8*Math.PI*2,h=Ve(x+Math.cos(ang)*rad,z+Math.sin(ang)*rad);h<lo&&(lo=h);h>hi&&(hi=h)}return (hi-lo)<2.2&&Zs(x,z).y>.8};
  for(let k=0;k<pts.length;k++){
    const site=pts[k],far=.56,px=site.x*far,pz=site.z*far,rad=(Tn[types[k]]&&Tn[types[k]].radius||9)+2.5;
    let bx=px,bz=pz;
    if(fixed){bx=fixed[k].x;bz=fixed[k].z}else{
    search:for(let r=0;r<=96;r+=7){
      const nAng=r===0?1:16;
      for(let a=0;a<nAng;a++){
        const ang=a/nAng*Math.PI*2+(r===0?0:k*.73),x=px+Math.cos(ang)*r,z=pz+Math.sin(ang)*r;
        if(Math.abs(x)>ht-28||Math.abs(z)>ht-28)continue;
        if(!hillFree(x,z)||!roadFree(x,z)||!flatOK(x,z,rad))continue;
        let bad=false;
        for(const s2 of pts){if(Math.hypot(x-s2.x,z-s2.z)<78){bad=true;break}}
        if(bad)continue;
        for(const q of placed){if(Math.hypot(x-q.x,z-q.z)<75){bad=true;break}}
        if(bad)continue;
        if(!it.canPlaceBuilding(types[k],x,z,"neutral"))continue;
        bx=x;bz=z;break search;
      }
    }
    }
    placed.push({x:bx,z:bz});
    const ang=Math.atan2(-bx,-bz)+Math.PI*.12*(k-1),mine=it._add(types[k],"neutral",bx,bz,ang,it.templates[types[k]]);
    if(!mine)continue;
    mine.isMine=!0,mine._ownerKey=null,mine._ownerBotTag=null,mine.captureTimer=0,mine._captureKey=null,mine._barFor=null;
    try{mine.container.remove(mine.hpBar.sprite),mine.hpBar.dispose&&mine.hpBar.dispose()}catch{};
    mine.hpBar=mineCaptureBar(Tn[types[k]].hpHeight),mine.container.add(mine.hpBar.sprite),window.__steppeMines.push(mine);
  }
  try{window.__steppeMineSpots=placed}catch{}
}function setHackerOpacity(u,op){for(const m of u.materials||[]){try{m.transparent=op<1||!!m.transparent;m.opacity=op;m.depthWrite=op>=1}catch{}}}
typeof window!=="undefined"&&(window.__steppeHackerTick=hackerTick,Object.defineProperty(window,"__steppeBattleAudio",{get(){return He},configurable:!0}),Object.defineProperty(window,"__steppeQ",{get(){return Q},configurable:!0}),window.__steppePump=function(e){Q.matchTime+=e,it.update(e,we),we.update(e,it.buildings),hackerTick(e,we,it),Fl.update(e),qt.update(e),hackWatchTick(we,it,e)});function stealBuilding(b,u){
  b._hackTimer=0;b._hackTeam=null;
  const oldTeam=b.team;
  b.team=u.team;
  try{b.botTag=u.botTag||null}catch{b._botTag=u.botTag||null}
  try{window.__steppePaintArmy&&window.__steppePaintArmy(b)}catch{}
  try{b._hackBar&&b._hackBar.update(1,!1)}catch{}
  mstatAdd(b.team,b.botTag,"builtB");
  try{He.playHackerAlert()}catch{}
  try{Yt&&Yt.showHackerAlert&&Yt.showHackerAlert(oldTeam==="player"?"⚠ ТВОЮ БУДІВЛЮ ВКРАДЕНО!":"🏗 Ворожу будівлю захоплено!")}catch{}
  try{Yt&&Yt.addAttackPing&&Yt.addAttackPing(b.x,b.z)}catch{}
}
function hackerTick(e,t,n){
  if(!t||!t.units||!n||!n.buildings)return;
  const now=Q.matchTime,mines=window.__steppeMines||[];
  for(const u of t.units){
    if(!u.alive||!u.isHacker)continue;
    const moving=u.speed>.25||u.path.length>0||!!u.forcedTarget;
    const vis=moving||!!u._capTargetId||!!u._capMineId||u.selected;
    u.stealthed=!vis;
    if(u.container){
      if(vis){if(u._stealthOp!==1){u._stealthOp=1,u.container.visible=!0,setHackerOpacity(u,1)}}
      else if(u.team==="player"){if(u._stealthOp!==.38){u._stealthOp=.38,u.container.visible=!0,setHackerOpacity(u,.38)}}
      else if(u._stealthOp!==0){u._stealthOp=0,u.container.visible=!1}
    }
    if(vis&&!u._wasVis){
      u._wasVis=!0;
      const enemyNear=t.units.some(o=>o.alive&&o.team!==u.team&&!o.isHacker&&Math.hypot(o.x-u.x,o.z-u.z)<60)||n.buildings.some(b=>b.alive&&b.team!==u.team&&Math.hypot(b.x-u.x,b.z-u.z)<60);
      if(enemyNear&&(!u._alarmAt||now-u._alarmAt>6)){u._alarmAt=now;
        try{He.playHackerAlert()}catch{}
        try{Yt&&Yt.showHackerAlert&&Yt.showHackerAlert(u.team==="player"?"⚠ ВАШ ХАКЕР ВИЯВЛЕНИЙ!":"⚠ ВИЯВЛЕНО ХАКЕРА!")}catch{}
        try{Yt&&Yt.addAttackPing&&Yt.addAttackPing(u.x,u.z)}catch{}
        if(u.team!=="player")for(const a of Fl?Fl.agents.values():[]){if(u.team===a.team)continue;a.aggro=Math.min(90,(a.aggro||0)+14)}
      }
    }
    if(!vis)u._wasVis=!1;
    u._capTargetId=null;u._capMineId=null;
    let best=null,bd=20;
    for(const b of n.buildings){if(!b.alive||b.isMine||b.team===u.team)continue;const dd=Math.hypot(b.x-u.x,b.z-u.z);if(dd<bd){bd=dd;best=b}}
    if(best){u._capTargetId=best.id}
    else{for(const mi of mines){if(!mi.alive)continue;const dd=Math.hypot(mi.x-u.x,mi.z-u.z);if(dd<bd){bd=dd;best=mi}}if(best&&best.isMine)u._capMineId=best.id}u._hackDeployed=!!best&&!moving
  }
  for(const b of n.buildings){
    if(!b.alive||b.isMine)continue;
    const hk=t.units.filter(o=>o.alive&&o.isHacker&&o._capTargetId===b.id);
    if(!hk.length){if(b._hackTimer>0){b._hackTimer=Math.max(0,b._hackTimer-e*.4);if(b._hackTimer<=0){b._hackTeam=null;try{b._hackBar&&b._hackBar.update(1,!1)}catch{}}}continue}
    const k=hk[0].botTag||hk[0].team;
    if(b._hackTeam!==k){b._hackTeam=k;b._hackTimer=0}
    try{if(!b._hackBar){b._hackBar=mineCaptureBar((Tn[b.type]?Tn[b.type].hpHeight:8)+.8);b.container.add(b._hackBar.sprite)}b._hackBar.update((b._hackTimer||0)/10,!0,armyPalette(k).primary)}catch{}
    const contested=t.units.some(o=>o.alive&&!o.isHacker&&!o.isCrane&&(o.botTag||o.team)===(b.botTag||b.team)&&Math.hypot(o.x-b.x,o.z-b.z)<22);
    if(!contested)b._hackTimer=Math.min(10,(b._hackTimer||0)+e*Math.min(hk.length,3));
    if((b._hackTimer||0)>=10)stealBuilding(b,hk[0]);
  }
  for(const mi of mines){
    if(!mi.alive)continue;
    const hk=t.units.filter(o=>o.alive&&o.isHacker&&o._capMineId===mi.id);
    if(!hk.length){
      if(mi.captureTimer>0){mi.captureTimer=Math.max(0,mi.captureTimer-e*.5);if(mi.captureTimer<=0)mi._captureKey=null}
      try{mi.hpBar&&mi.hpBar.update((mi.captureTimer||0)/180,mi.captureTimer>0,mi._captureKey?armyPalette(mi._captureKey).primary:null)}catch{}
      continue;
    }
    const k=hk[0].botTag||hk[0].team;
    if(mi._captureKey!==k){mi._captureKey=k}
    const contested=t.units.some(o=>o.alive&&!o.isHacker&&((o.botTag||o.team)!==k)&&Math.hypot(o.x-mi.x,o.z-mi.z)<13);
    if(!contested)mi.captureTimer=Math.min(180,(mi.captureTimer||0)+e*Math.min(hk.length,4));
    try{mi.hpBar.update((mi.captureTimer||0)/180,!0,armyPalette(k).primary)}catch{}
    if((mi.captureTimer||0)>=180){
      const donor=hk[0];
      mi._ownerKey=k;mi.team=donor.team;mi._ownerBotTag=donor.botTag||null;
      mi.captureTimer=0;mi._captureKey=null;
      try{window.__steppePaintArmy&&window.__steppePaintArmy(mi)}catch{}
      mstatAdd(mi.team,mi._ownerBotTag,"builtB");
      try{He.playHackerAlert()}catch{}
      try{Yt&&Yt.showHackerAlert&&Yt.showHackerAlert(donor.team==="player"?"🏗 Шахту захоплено!":"⚠ Шахту відбито ворогом!")}catch{}
      try{Yt&&Yt.addAttackPing&&Yt.addAttackPing(mi.x,mi.z)}catch{}
    }
  }
}
function strategRememberSnapshot(){
  try{
    if(!(Fl&&Fl.agents&&[...Fl.agents.values()].some(a=>a.strateg)))return;
    const we=Fl.unitManager;
    let tank=0,inf=0,hk=0,mine=0;
    for(const u of we.units){if(!u.alive||u.team!=="player"||u.isCrane)continue;u.isHacker?hk++:u.isInfantry?inf++:tank++}
    for(const m of (window.__steppeMines||[])){if(m.alive&&m._ownerKey==="player")mine++}
    const mem=(()=>{try{const v=JSON.parse(localStorage.getItem("generals-strateg-memory-v1")||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch{return{}}})();
    mem.battles=(mem.battles||0)+1;
    const style=mem.style||{tankHeavy:.5,infHeavy:.5,hackerRush:.5,mineGreedy:.5};
    const total=Math.max(1,tank+inf);
    style.tankHeavy=style.tankHeavy*.6+(tank/total)*.4;
    style.infHeavy=style.infHeavy*.6+(inf/total)*.4;
    style.hackerRush=style.hackerRush*.6+(hk>=2?.9:.1)*.4;
    style.mineGreedy=style.mineGreedy*.6+(mine>=2?.9:.1)*.4;
    mem.style=style;
    const strat=[...Fl.agents.values()].find(a=>a.strateg);
    mem.lastTactic=strat&&strat.tactic||null;
    localStorage.setItem("generals-strateg-memory-v1",JSON.stringify(mem));
  }catch{}
}
function makeT64Preview(base,level){const model=base.clone(!0);model.traverse(o=>{if(o.isMesh&&o.material&&o.material.name==="EraArmor")o.visible=!1});if(level===0){const gun=model.getObjectByName("GunBarrel"),cup=model.getObjectByName("NSVT_Cupola");gun&&(gun.scale.x=.92,gun.scale.y=.92),cup&&(cup.visible=!1)}if(level===2){const turret=model.getObjectByName("Turret");turret&&turret.traverse(o=>{if(o.isMesh&&o.material&&o.material.name==="OpticsGlass"){o.material=o.material.clone(),o.material.color.set(0x26788d)}})}return model}const T64_LEVELS=[{name:"Т-64",cost:800,buildTime:7,hp:450,damage:75,speed:10.6,era:0,researchCost:0,researchTime:0},{name:"Т-64А",cost:850,buildTime:7,hp:500,damage:85,speed:10.8,era:0,researchCost:400,researchTime:10},{name:"Т-64Б",cost:900,buildTime:7,hp:560,damage:95,speed:11,era:0,researchCost:550,researchTime:12},{name:"Т-64БВ",cost:950,buildTime:7,hp:620,damage:105,speed:11.2,era:3,researchCost:700,researchTime:14},{name:"Т-64БМ «Булат»",cost:1150,buildTime:7.5,hp:820,damage:125,speed:11.8,era:5,researchCost:850,researchTime:16},{name:"Т-64БМ2",cost:1250,buildTime:8,hp:850,damage:130,speed:12.4,era:5,researchCost:1000,researchTime:18}];const Ci={t64l0:T64_LEVELS[0],t64l1:T64_LEVELS[1],t64l2:T64_LEVELS[2],t64l3:T64_LEVELS[3],t64l4:T64_LEVELS[4],t64l5:T64_LEVELS[5],t64bv:{cost:850,buildTime:6,label:"ОБТ Т-64БВ ЗСУ"},t80bv:{cost:1000,buildTime:7,label:"Т-80БВ ЗСУ (прототип)"},bulat:{cost:1150,buildTime:7.5,label:"Т-64БМ «Булат» ЗСУ"}},ol=600,hv=6,Pi={akm:{cost:120,buildTime:3,label:"Штурмовик АКМ"},pkm:{cost:200,buildTime:4,label:"Кулеметник ПКМ"},rpg7:{cost:180,buildTime:3.5,label:"Гранатометник РПГ-7"},javelin:{cost:300,buildTime:5,label:"Оператор Javelin"},hacker:{cost:5e3,buildTime:12,label:"Хакер «Кібер»"}},ai=5,Tn={command_center:{label:"Верховна Рада (Штаб)",enemyLabel:"Ворожий командний бункер",maxHp:2400,radius:7,halfW:7.5,halfD:6.2,hpHeight:10.6,cost:2e3,buildTime:12},war_factory:{label:"Завод бронетехніки",enemyLabel:"Ворожий завод бронетехніки",maxHp:1650,radius:5.2,halfW:4.6,halfD:4.4,hpHeight:6.4,cost:1200,buildTime:10},pillbox_bunker:{label:"Оборонний ДОТ",enemyLabel:"Ворожий ДОТ",maxHp:980,radius:3.5,halfW:3.4,halfD:3.4,hpHeight:4.8,cost:500,buildTime:6.5},barracks:{label:"Казарма ЗСУ",enemyLabel:"Ворожа казарма",maxHp:1150,radius:5.2,halfW:5.6,halfD:5,hpHeight:7.4,cost:650,buildTime:7},bank:{label:"Банк України",enemyLabel:"Ворожий банк",maxHp:1300,radius:5.4,halfW:5.4,halfD:5.2,hpHeight:6.8,cost:900,buildTime:10},coal_mine:{label:"Вугільна шахта",enemyLabel:"Нейтральна вугільна шахта",maxHp:3e3,radius:7.4,halfW:7.2,halfD:6.8,hpHeight:8.6,cost:0,buildTime:0,foundationDrop:2.2},oil_well:{label:"Нафтова вишка",enemyLabel:"Нейтральна нафтова вишка",maxHp:3e3,radius:7.2,halfW:7,halfD:6.6,hpHeight:9.4,cost:0,buildTime:0,foundationDrop:2.2},gas_station:{label:"Газова станція",enemyLabel:"Нейтральна газова станція",maxHp:3e3,radius:6.8,halfW:6.6,halfD:6.2,hpHeight:7.8,cost:0,buildTime:0,foundationDrop:2}};
const T80_LEVELS=[{name:"Т-80БВ (прототип)",hp:620,damage:105,speed:12.6,era:1,breakthrough:5,cooldown:25,mult:1.4,unitUpgradeCost:0},{name:"Т-80БВ (модернізований)",hp:680,damage:112,speed:12.7,era:2,breakthrough:5,cooldown:22,mult:1.45,unitUpgradeCost:1500},{name:"Т-80УД «Береза»",hp:740,damage:120,speed:12,era:4,breakthrough:6,cooldown:20,mult:1.5,unitUpgradeCost:2200},{name:"Т-84 «Оплот»",hp:820,damage:130,speed:12.4,era:5,breakthrough:7,cooldown:18,mult:1.55,unitUpgradeCost:3000}];
const BANK_LEVELS=[{cost:0,time:0,income:2},{cost:5000,time:300,income:4},{cost:8000,time:300,income:7},{cost:10000,time:300,income:11},{cost:12000,time:300,income:16},{cost:13000,time:300,income:22}];
const T64_UNIT_UPGRADE_COSTS=[0,1200,1400,1600,2000,2400];
function t80BoostValues(u){const v=T80_LEVELS[Math.max(0,Math.min(3,u&&Number.isInteger(u.t80Level)?u.t80Level:0))];return{duration:v.breakthrough,cooldown:v.cooldown,mult:v.mult}}function uv(a,e){const t=a.clone(!0),n=[];return t.traverse(i=>{if(i.isMesh){i.castShadow=!0,i.receiveShadow=!0;const s=i.material.clone();paintMats(s,e),s.name==="ConcreteWall"&&s.color.set("#b8a8a2"),s.name==="TacticalWhite"&&s.color.set("#d9534f"),s.name==="Ukrainian blue"&&s.color.set("#0039a6"),i.material=s,n.push(s)}}),e==="enemy"&&replaceEnemyFlag(t,n),{root:t,materials:n}}function dv(a,e){const t=document.createElement("canvas");t.width=96,t.height=6;const n=t.getContext("2d"),i=new Ni(t);i.colorSpace=ft;const s=new ys({map:i,transparent:!0,depthTest:!1}),r=new sr(s);r.scale.set(2.2,.14,1),r.position.set(0,e,0),r.renderOrder=21;const o=(l,c)=>{if(r.visible=c,!c)return;const h=Math.max(0,Math.min(1,l));n.clearRect(0,0,96,6),n.fillStyle="rgba(8, 12, 10, 0.78)",n.fillRect(0,0,96,6),a==="player"?n.fillStyle=h>.5?"#42e668":h>.25?"#f5c736":"#f24438":n.fillStyle="#eb4438",n.fillRect(1,1,Math.round(94*h),4),i.needsUpdate=!0};return o(1,!1),{sprite:r,update:o,dispose:()=>{i.dispose(),s.dispose()}}}function loanDollarMarker(height){const c=document.createElement("canvas");c.width=128;c.height=128;const x=c.getContext("2d");x.fillStyle="rgba(12,35,20,.88)";x.beginPath();x.arc(64,64,50,0,Math.PI*2);x.fill();x.strokeStyle="#e9d37a";x.lineWidth=6;x.stroke();x.font="bold 88px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillStyle="#f9df78";x.fillText("$",64,69);const tex=new Ni(c);tex.colorSpace=ft;const mat=new ys({map:tex,transparent:!0,depthTest:!1}),sprite=new sr(mat);sprite.position.set(0,height,0);sprite.scale.set(3.5,3.5,1);sprite.renderOrder=22;sprite.visible=!1;return{sprite,dispose(){tex.dispose();mat.dispose()}}}function fv(a,e,t){const n=new Rt,i=new At({color:"#58544b",roughness:.95,metalness:.04,transparent:!0,opacity:1}),s=new At({color:"#2f2d2a",roughness:.92,metalness:.22,transparent:!0,opacity:1}),r=new At({color:"#26282a",roughness:.65,metalness:.65,transparent:!0,opacity:1}),o=[i,s,r],l=e*1.9,c=t*1.85,h=new de(new Tt(l,.42,c),i);if(h.position.set(0,.2,0),h.receiveShadow=!0,n.add(h),a==="command_center"){const d=[1.8,.9,2.3,1.2,2.1,.8],f=[-3.24,-1.98,-.72,.72,1.98,3.24];for(let g=0;g<6;g++){const _=d[g],m=new de(new An(.22,.26,_,8),i);m.position.set(f[g],.35+_*.5,2.2),m.rotation.z=(g%2===0?1:-1)*.09,m.castShadow=!0,n.add(m)}}else{for(const[d,f,g]of[[-1,-1,1.5],[1,-1,1.1],[-1,1,.9],[1,1,1.35]]){const _=new de(new Tt(e*.65,g,.48),i);_.position.set(d*e*.55,.3+g*.5,f*t*.55),_.rotation.set(f*.12,d*.25,d*.14),_.castShadow=!0,n.add(_)}for(let d=0;d<3;d++){const f=new de(new Tt(e*1.4,.16,.18),r);f.position.set((d-1)*e*.35,.65+d%2*.35,(d-1)*.7),f.rotation.set(.22*(d-1),d*.9,.28*(d%2===0?1:-1)),f.castShadow=!0,n.add(f)}}const u=a==="pillbox_bunker"?7:11;for(let d=0;d<u;d++){const f=new de(new xa(.45+d%3*.28,0),d%3===0?s:i),g=(d*37%100/100-.5)*l*.82,_=(d*53%100/100-.5)*c*.82;f.position.set(g,.45,_),f.scale.set(1.2,.58,1),f.rotation.set(d*.6,d*1.1,d*.4),f.castShadow=!0,n.add(f)}return{group:n,materials:o}}function Rn(a){for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return a}function pv(a,e,t){const n=new Rt,i=a*2.05,s=e*2.05,r=new Tt(i,t,s),o=new Uf(r),l=new ma({color:"#ffd700",transparent:!0,opacity:.92}),c=new Qh(o,l);c.position.y=t*.5,n.add(c);const h=new de(new Tt(i,.22,s),new At({color:"#5c584e",roughness:.95}));h.position.y=.11,n.add(h);const u=new ct({color:"#ffd700"}),d=new An(.11,.11,t,6);for(const f of[-1,1])for(const g of[-1,1]){const _=new de(d,u);_.position.set(f*a,t*.5,g*e),n.add(_)}return n}// Decorative factory assembly uses the queued unit's captured template; it is not a combat unit.
function clearYardAssembly(b){const a=b.yardAssembly;if(a){b.visual.remove(a.model);disposeFactionFlags(a.model);for(const m of a.materials)m.dispose();b.yardAssembly=null}const gantry=b.visual.getObjectByName('YardGantry'),trolley=b.visual.getObjectByName('YardTrolley');if(gantry)gantry.position.z=14.1;if(trolley){trolley.position.x=2.7;const cable=trolley.getObjectByName('HoistCable'),hook=trolley.getObjectByName('LiftingHook');if(cable){cable.scale.y=1,cable.position.y=-1.08}if(hook)hook.position.y=-1.72}}
function updateYardAssembly(b,manager,token,p){
 if(!token){if(b.yardAssembly)clearYardAssembly(b);return}
 let a=b.yardAssembly;
 if(!a||a.token!==token){
  clearYardAssembly(b);const match=/^t64l([0-5])$/.exec(token),template=match?manager.t64LevelTemplates[Number(match[1])]:token==='t80bv'?manager.t80bvTemplate:token==='bulat'?manager.bulatTemplate:token==='t64bv'?manager.t64bvTemplate:manager.tankTemplate;
  if(!template)return;const cloned=av(template,b.botTag||b.team),model=cloned.root;model.position.set(2.45,.14,8.19);model.traverse(o=>{o.userData.entity=b});b.visual.add(model);
  const turret=model.getObjectByName('Turret'),barrel=model.getObjectByName('GunBarrel')||model.getObjectByName('Barrel');a=b.yardAssembly={token,model,materials:cloned.materials,turret,barrel,turretY:turret?.position.y||0,barrelY:barrel?.position.y||0};
 }
 const gantry=b.visual.getObjectByName('YardGantry'),trolley=b.visual.getObjectByName('YardTrolley');if(!a.turret||!a.barrel||!gantry||!trolley)return;
 const smooth=x=>Math.max(0,Math.min(1,x));a.turret.visible=p>=.05;a.turret.position.y=a.turretY+1.3*(1-smooth((p-.05)/.39));a.barrel.visible=p>=.60;a.barrel.position.y=a.barrelY+1.15*(1-smooth((p-.60)/.32));
 a.turret.updateWorldMatrix(!0,!1);a.barrel.updateWorldMatrix(!0,!1);
 const turretPoint=a.turret.localToWorld(new w(0,1.05,0)),barrelPoint=a.barrel.localToWorld(new w(0,.17,2.2));
 let target=p<.48?turretPoint:p<.60?turretPoint.clone().lerp(barrelPoint,smooth((p-.48)/.12)):barrelPoint;
 const local=gantry.parent.worldToLocal(target.clone());gantry.position.z=local.z;trolley.position.x=local.x;gantry.updateWorldMatrix(!0,!0);
 const hook=trolley.getObjectByName('LiftingHook'),cable=trolley.getObjectByName('HoistCable'),point=trolley.worldToLocal(target.clone()),detach=smooth((p-.92)/.08),hookY=point.y+(-1.72-point.y)*detach;
 if(hook)hook.position.y=hookY;if(cable){const length=Math.max(.1,-.48-hookY);cable.scale.y=length/1.2;cable.position.y=(-.48+hookY)/2}
}
class mv{constructor(e,t,n,i,s,r,o,l,c,h=!1){const u=Tn[t];this.id=e,this.type=t,this.team=n,this._botTag=null,Object.defineProperty(this,"botTag",{get(){return this._botTag},set(v){this._botTag=v;paintArmyEntity(this)}}),this.kind="building",this.name=n==="player"?u.label:u.enemyLabel,this.x=i,this.z=s,this.y=this._siteY(i,s,u),this.rotationY=r,this.radius=u.radius,this.halfW=u.halfW,this.halfD=u.halfD,this.maxHp=u.maxHp,this.isUnderConstruction=h,this.constructTime=u.buildTime||8,this.constructProgress=h?.06:1,this.hp=h?Math.max(40,Math.round(u.maxHp*.08)):u.maxHp,this.alive=!0,this.selected=!1,this.smokeTimer=0,this.queue=0,this.queueList=[],this.buildProgress=0,this.spawnCounter=0,this.sandbagSentry=null,this.sentryCooldown=0;const d=Math.sin(r),f=Math.cos(r);t==="command_center"?(this.bayStartPoint={x:i+d*7.2,z:s+f*7.2},this.exitPoint={x:i+d*12.6,z:s+f*12.6},this.rallyPoint={x:i+d*19,z:s+f*19}):t==="barracks"?(this.bayStartPoint={x:i+d*4.4,z:s+f*4.4},this.exitPoint={x:i+d*7.5,z:s+f*7.5},this.rallyPoint={x:i+d*13.5,z:s+f*13.5}):t==="war_factory"?(this.bayStartPoint={x:i+f*2.45+d*8.19,z:s-d*2.45+f*8.19},this.exitPoint={x:i+f*2.45+d*15.5,z:s-d*2.45+f*15.5},this.rallyPoint={x:i+d*21,z:s+f*21}):(this.bayStartPoint={x:i+d*5.2,z:s+f*5.2},this.exitPoint={x:i+d*9.6,z:s+f*9.6},this.rallyPoint={x:i+d*19.5,z:s+f*19.5}),this.incomeTimer=0,this.container=new Rt,this.container.position.set(i,this.y,s),this.container.userData.entity=this;const{root:g,materials:_}=uv(o,n);if(t==="war_factory")g.position.y+=.6;g.rotation.y=r,g.traverse(p=>{p.userData.entity=this}),this.visual=g,this.materials=_,this._addFoundation(i,s,u,r),this.radarNode=g.getObjectByName("RadarDish"),this.flagNode=g.getObjectByName("FlagMesh"),this.searchLightNode=g.getObjectByName("SearchLight"),this.turretLeft=g.getObjectByName("TurretLeft"),this.turretRight=g.getObjectByName("TurretRight"),this.pillboxTurret=t==="pillbox_bunker"?g.getObjectByName("Turret"):null,this.turretCooldown=0,this.turretAlt=0,this.sparkTimer=0,this.exhaustTimer=0,this.fireTimer=0,this.ruinsMesh=null,this.ruinsMaterials=[],this.ruinsAge=0,this.ruinsSmokeTimer=0,this.domeLight=null,this.scaffold=null,this.sceneRef=l,this.lampMat=_.find(p=>p.name==="LampGlow")||null,this.windowMat=_.find(p=>p.name==="WarmWindow")||null,this.domeMat=_.find(p=>p.name==="DomeGlass")||null,this.limestoneMat=_.find(p=>p.name==="LimestoneWall")||null,this.container.add(g),this.isUnderConstruction&&(this.visual.scale.y=.08,this.scaffold=pv(this.halfW,this.halfD,u.hpHeight*.85),this.scaffold.rotation.y=r,this.container.add(this.scaffold)),t==="command_center"&&n==="player"&&(this.domeLight=new Ma("#ffd27d",7.5,18,1.5),this.domeLight.position.set(0,6.4,-.4),this.visual.add(this.domeLight));const m=new Ms(this.radius+.5,this.radius+1,40);m.rotateX(-Math.PI/2),this.ringMat=new ct({color:"#4eff76",side:zt,transparent:!0,opacity:.85,depthWrite:!1}),this.selectionRing=new de(m,this.ringMat),this.selectionRing.position.y=.22,this.selectionRing.visible=!1,this.container.add(this.selectionRing),this.hpBar=dv(n,u.hpHeight),this.container.add(this.hpBar.sprite),this.loanMarker=t==="bank"&&n==="player"?loanDollarMarker(u.hpHeight+2.1):null,this.loanMarker&&this.container.add(this.loanMarker.sprite),this.isUnderConstruction&&this._refreshHPBar(),this.rallyMarker=null,this.rallyLine=null,(t==="war_factory"||t==="command_center"||t==="barracks")&&n==="player"&&this._createRallyVisuals(l),l.add(this.container),this.navGrid=c,c.setDynamicBox(i,s,this.halfW-.5,this.halfD-.5,!0)}attachSandbagSentry(e,t){if(this.sandbagSentry||!e||!battleNet.teamHasExtras(this.team)||this.type!=="barracks"&&this.type!=="command_center")return;const n=e.clone(!0);n.scale.setScalar(1.32),n.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),this.type==="barracks"?n.position.set(2.1,.24,2.9):n.position.set(-5.25,.22,1.95);const i=n.getObjectByName("Pelvis"),s=n.getObjectByName("Torso"),r=n.getObjectByName("Head"),o=n.getObjectByName("ArmRight"),l=n.getObjectByName("ForearmRight"),c=n.getObjectByName("ArmLeft"),h=n.getObjectByName("ForearmLeft"),u=n.getObjectByName("LegLeft"),d=n.getObjectByName("KneeLeft"),f=n.getObjectByName("LegRight"),g=n.getObjectByName("KneeRight");i&&(i.position.y-=.26),s&&s.rotation.set(.08,-.18,0),r&&r.rotation.set(.02,.18,-.05),o&&o.rotation.set(0,.62,.24),l&&l.rotation.set(-1.8,0,0),c&&c.rotation.set(-1.04,-.42,-.4),h&&h.rotation.set(-.6,0,0),u&&u.rotation.set(-1.12,.08,.05),d&&d.rotation.set(1.18,0,0),f&&f.rotation.set(.18,-.06,-.04),g&&g.rotation.set(1.38,0,0);let _=null;if(t&&s){_=t.clone(!0),_.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)}),_.position.set(-.08,.34,.25),_.rotation.set(-.02,.24,0);const m=_.getObjectByName("Bipod");m&&(m.rotation.x=-1.35),s.add(_)}this.visual.add(n),this.sandbagSentry={root:n,weapon:_}}advanceConstruction(e,t,n){if(!this.alive||!this.isUnderConstruction)return;const i=this.constructProgress;this.constructProgress=Math.min(1,this.constructProgress+e/this.constructTime);const s=(this.constructProgress-i)*this.maxHp;this.hp=Math.min(this.maxHp,this.hp+s),this.visual.scale.y=.08+.92*this.constructProgress,this._refreshHPBar(),this.constructProgress>=1&&(this.isUnderConstruction=!1,this.visual.scale.y=1,this.hp=this.maxHp,this.scaffold&&(this.container.remove(this.scaffold),this.scaffold=null),this._refreshHPBar(),t&&t.spawnSparkBurst(new w(this.x,this.y+2.5,this.z)),n&&n.playUnitReady())}repairBuilding(e){return!this.alive||this.isUnderConstruction||this.hp>=this.maxHp?!1:(this.hp=Math.min(this.maxHp,this.hp+115*e),this._refreshHPBar(),this.hp<this.maxHp)}_createRallyVisuals(e){const t=new Rt,n=new de(new An(.08,.08,3.6,6),new ct({color:"#ffd700"}));n.position.y=1.8;const i=new de(new rr(.65,1.35,4),new ct({color:"#4eff76"}));i.rotation.z=-Math.PI/2,i.position.set(.65,3.15,0);const s=new de(new Ms(1.1,1.45,24).rotateX(-Math.PI/2),new ct({color:"#ffd700",side:zt,transparent:!0,opacity:.85}));s.position.y=.14,t.add(n,i,s),t.visible=!1,e.add(t),this.rallyMarker=t;const r=new Dt().setFromPoints([new w,new w]),o=new ma({color:"#ffd700",transparent:!0,opacity:.72});this.rallyLine=new ga(r,o),this.rallyLine.visible=!1,e.add(this.rallyLine),this._syncRallyVisuals()}_syncRallyVisuals(){if(!this.rallyMarker||!this.rallyLine)return;const e=Ve(this.rallyPoint.x,this.rallyPoint.z);this.rallyMarker.position.set(this.rallyPoint.x,e,this.rallyPoint.z);const t=[new w(this.exitPoint.x,Ve(this.exitPoint.x,this.exitPoint.z)+.5,this.exitPoint.z),new w(this.rallyPoint.x,e+.5,this.rallyPoint.z)];this.rallyLine.geometry.setFromPoints(t)}setRallyPoint(e,t){this.rallyPoint.x=e,this.rallyPoint.z=t,this._syncRallyVisuals()}setSelected(e){this.selected=e&&this.alive,this.selectionRing.visible=this.selected,this.rallyMarker&&(this.rallyMarker.visible=this.selected),this.rallyLine&&(this.rallyLine.visible=this.selected),this._refreshHPBar()}_refreshHPBar(){const e=this.alive&&this.hp<this.maxHp;this.hpBar.update(this.hp/this.maxHp,e)}_siteY(x,z,u){let h=Ve(x,z);const rr=u&&u.radius?u.radius:3;for(let k=0;k<8;k++){const a=k*.7853981633974483,hh=Ve(x+Math.cos(a)*rr,z+Math.sin(a)*rr);hh>h&&(h=hh)}return h}_addFoundation(x,z,u,r){const rr=u&&u.radius?u.radius:3,drop=u&&u.foundationDrop?u.foundationDrop:8,geo=new Tt(rr*1.92,drop,rr*1.92),mat=new At;mat.color&&mat.color.set("#4b4a44"),"roughness"in mat&&(mat.roughness=.92),"metalness"in mat&&(mat.metalness=0);const sk=new de(geo,mat);sk.position.y=-drop/2+.06;sk.rotation.y=r||0;sk.castShadow=!0;sk.receiveShadow=!0;this.container.add(sk);this.materials&&this.materials.push&&this.materials.push(mat)}takeDamage(e,t,n,i){if(this.isMine)return;if(e>0&&this.alive&&this.team==="player"&&Q.ready&&!Q.paused&&!Q.ended&&i&&i.alive&&i.team!==this.team&&we&&we.units&&Q.matchTime-(this._rallyAt||-9)>1.2){this._rallyAt=Q.matchTime;try{Yt&&Yt.addAttackPing&&Yt.addAttackPing(this.x,this.z)}catch{}try{He.playVoice(14,this.x,this.z,Q.matchTime)}catch{}for(const a of we.units){if(!a.alive||a.isCrane||a.team!==this.team||a.forcedTarget||a.range<=0||((a.kind==="rpg7"||a.kind==="javelin")&&i.isInfantry))continue;if(a.target&&a.target.alive&&Math.hypot(a.target.x-a.x,a.target.z-a.z)<=a.sightRange)continue;if(Math.hypot(a.x-this.x,a.z-this.z)>75)continue;const q=!((a.kind==="rpg7"||a.kind==="javelin")&&i.isInfantry)?i:we._findNearestEnemy(a,it.buildings,a.sightRange);q&&(a.target=q,a.guardAnchor={x:a.x,z:a.z},a.repathTimer=0)}}if(this.alive&&(this.hp=Math.max(0,this.hp-e),this._refreshHPBar(),this.hp<=0)){mstatAdd(this.team,this.botTag,"lost");{const _att=arguments[3];if(_att&&_att.team&&_att.team!==this.team)mstatAdd(_att.team,_att.botTag,"killB");}if(!it.buildings.some(z=>z.alive&&z.team===this.team&&z.botTag===this.botTag))mstatDied(this.team,this.botTag);clearYardAssembly(this),this.alive=!1,this.selected=!1,this.queue=0,this.buildProgress=0,this.selectionRing.visible=!1,this.rallyMarker&&(this.rallyMarker.visible=!1),this.rallyLine&&(this.rallyLine.visible=!1),this.hpBar.update(0,!1),this.navGrid.setDynamicBox(this.x,this.z,this.halfW-.5,this.halfD-.5,!1);const n=new w(this.x,this.y+1.6,this.z);t.spawnExplosion(n,2.45),t.spawnExplosion(n.clone().add(new w(2.4,.8,-1.8)),1.6),t.spawnExplosion(n.clone().add(new w(-2.2,.5,2)),1.6),t.spawnCrater(this.x,this.z,this.radius*1.15),this.domeLight&&(this.domeLight.intensity=0),this.scaffold&&(this.container.remove(this.scaffold),this.scaffold=null),this.visual.visible=!1;const i=fv(this.type,this.halfW,this.halfD);this.ruinsMesh=i.group,this.ruinsMaterials=i.materials,this.ruinsAge=0,this.ruinsSmokeTimer=0,this.ruinsMesh.rotation.y=this.rotationY,this.container.add(this.ruinsMesh)}}dispose(e){clearYardAssembly(this),disposeFactionFlags(this.visual),this.alive&&this.navGrid.setDynamicBox(this.x,this.z,this.halfW-.5,this.halfD-.5,!1),e.remove(this.container),this.selectionRing.geometry.dispose(),this.ringMat.dispose(),this.hpBar.dispose(),this.loanMarker&&this.loanMarker.dispose();for(const t of this.materials)t.dispose();for(const t of this.ruinsMaterials)t.dispose();this.rallyMarker&&e.remove(this.rallyMarker),this.rallyLine&&(e.remove(this.rallyLine),this.rallyLine.geometry.dispose(),this.rallyLine.material.dispose())}}class gv{constructor(e,t,n,i,s=null){this.scene=e,this.terrain=t,this.vfx=n,this.templates=i,this.audio=s,this.buildings=[],this.nextId=1,this.economy={player:50000,enemy:50000},this.loanCooldown={player:0,enemy:0},this.t64TechLevel=0,this.t64Research=null,this.bankLevel={player:0,enemy:0},this.bankResearch={player:null,enemy:null},this.aidGiven={},this.incomePopups=[]}spawnBase(team,siteOpt,botTag){const wk=botTag||team;this.economy[wk]=this.economy[wk]??50000;this.loanCooldown[wk]=this.loanCooldown[wk]??0;this.bankLevel[wk]=this.bankLevel[wk]??0;this.bankResearch[wk]=this.bankResearch[wk]??null;const site=siteOpt||battleNet.siteForTeam(team),angle=Math.atan2(-site.x,-site.z),cs=Math.cos(angle),sn=Math.sin(angle),point=(x,z)=>({x:site.x+x*cs+z*sn,z:site.z-x*sn+z*cs}),add=(type,x,z)=>{const pos=point(x,z),b=this._add(type,team,pos.x,pos.z,angle,this.templates[type]);return b&&(b.botTag=botTag||null),b};}_add(e,t,n,i,s,r,o=!1){const l=new mv(this.nextId++,e,t,n,i,s,r,this.scene,this.terrain.navGrid,o);return this.templates.soldier&&(e==="barracks"||e==="command_center")&&battleNet.teamHasExtras(t)&&l.attachSandbagSentry(this.templates.soldier,this.templates.pkm||this.templates.akm),this.buildings.push(l),l}getSelectedBuildings(){return this.buildings.filter(e=>e.alive&&e.selected)}getSelectedBuilding(){return this.buildings.find(e=>e.alive&&e.selected)||null}clearSelection(){for(const e of this.buildings)e.selected&&e.setSelected(!1)}selectOnly(e){this.clearSelection(),e&&e.alive&&e.team==="player"&&e.setSelected(!0)}selectAllVisibleByType(e,t){this.clearSelection();const n=new w;let i=0;for(const s of this.buildings)!s.alive||s.team!=="player"||s.type!==e||(n.set(s.x,s.y+1.8,s.z).project(t),n.z>=-1&&n.z<=1&&n.x>=-1&&n.x<=1&&n.y>=-1&&n.y<=1&&(s.setSelected(!0),i++));return i}getCommandCenter(e){return this.buildings.find(t=>t.alive&&!t.isUnderConstruction&&t.team===e&&t.type==="command_center")||null}getWarFactory(e,botTag){const t=this.getSelectedBuilding();return t&&t.team===e&&t.type==="war_factory"&&!t.isUnderConstruction&&(!botTag||t.botTag===botTag)?t:this.buildings.find(n=>n.alive&&!n.isUnderConstruction&&n.team===e&&n.type==="war_factory"&&(!botTag||n.botTag===botTag))||null}queueTank(e,t="t64bv",botTag){if(t==="tank")t="t64bv";if(e==="player"&&t==="bulat")return!1;if(t==="t64bv")t="t64l"+(e==="player"?this.t64TechLevel:0);const n=Ci[t];if(!n)return!1;if(this.economy[botTag||e]<n.cost)return!1;let i=[];if(e==="player"&&!botTag){const o=this.getSelectedBuildings().filter(l=>l.team==="player"&&l.type==="war_factory"&&!l.isUnderConstruction&&(!botTag||l.botTag===botTag));o.length>0&&(i=o)}i.length===0&&(i=this.buildings.filter(o=>o.alive&&!o.isUnderConstruction&&o.team===e&&o.type==="war_factory"&&(!botTag||o.botTag===botTag)));const s=i.filter(o=>o.queueList.length<ai);if(s.length===0)return!1;s.sort((o,l)=>o.queueList.length-l.queueList.length||l.buildProgress-o.buildProgress);const r=s[0];return this.economy[botTag||e]-=n.cost,r.queueList.push(t),r.queue=r.queueList.length,!0}startT64Research(){if(this.t64Research||this.t64TechLevel>=5)return!1;const f=this.getSelectedBuildings().find(b=>b.team==="player"&&b.type==="war_factory"&&!b.isUnderConstruction);if(!f)return!1;const level=this.t64TechLevel+1,spec=T64_LEVELS[level];if(this.economy.player<spec.researchCost)return!1;this.economy.player-=spec.researchCost,this.t64Research={factory:f,level,remaining:spec.researchTime,cost:spec.researchCost};return!0}queueCrane(e){if((this.economy[e]??50000)<ol)return!1;let t=[];if(e==="player"){const i=this.getSelectedBuildings().filter(s=>s.team==="player"&&s.type==="command_center"&&!s.isUnderConstruction);i.length>0&&(t=i)}t.length===0&&(t=this.buildings.filter(i=>i.alive&&!i.isUnderConstruction&&i.team===e&&i.type==="command_center"));const n=t.filter(i=>i.queue<ai);return n.length===0?!1:(n.sort((i,s)=>i.queue-s.queue||s.buildProgress-i.buildProgress),this.economy[e]=(this.economy[e]??50000)-ol,n[0].queue++,!0)}countJavelin(t){return this.unitManager.units.filter(u=>u.alive&&u.team===t&&u.kind==="javelin").length+this.buildings.filter(b=>b.alive&&b.team===t&&b.type==="barracks").reduce((sum,b)=>sum+b.queueList.filter(k=>k==="javelin").length,0)}countHacker(t){return this.unitManager.units.filter(u=>u.alive&&u.team===t&&u.kind==="hacker").length+this.buildings.filter(b=>b.alive&&b.team===t&&b.type==="barracks").reduce((sum,b)=>sum+b.queueList.filter(k=>k==="hacker").length,0)}queueInfantry(e,t="player"){if(e==="javelin"&&this.countJavelin(t)>=20)return!1;if(e==="hacker"&&this.countHacker(t)>=5)return!1;const n=Pi[e];if(!n||this.economy[t]<n.cost)return!1;let i=[];if(t==="player"){const r=this.getSelectedBuildings().filter(o=>o.team==="player"&&o.type==="barracks"&&!o.isUnderConstruction);r.length>0&&(i=r)}i.length===0&&(i=this.buildings.filter(r=>r.alive&&!r.isUnderConstruction&&r.team===t&&r.type==="barracks"));const s=i.filter(r=>r.queueList.length<ai);return s.length===0?!1:(s.sort((r,o)=>r.queueList.length-o.queueList.length||o.buildProgress-r.buildProgress),this.economy[t]-=n.cost,s[0].queueList.push(e),s[0].queue=s[0].queueList.length,!0)}queueJavelin(e){return this.queueInfantry("javelin",e)}canPlaceBuilding(e,t,n,team="player"){const i=Tn[e];if(!i||e==="supply_center"||this.economy[team]<i.cost||(e==="bank"&&this.buildings.some(b=>b.alive&&b.team===team&&b.type==="bank"))||(e==="command_center"&&this.buildings.some(b=>b.alive&&b.team===team&&b.type==="command_center"))||Math.abs(t)>ht-(e==="war_factory"?26:12)||Math.abs(n)>ht-(e==="war_factory"?26:12))return!1;const s=this.terrain.navGrid,r=[[t,n],[t+i.halfW*.72,n+i.halfD*.72],[t-i.halfW*.72,n+i.halfD*.72],[t+i.halfW*.72,n-i.halfD*.72],[t-i.halfW*.72,n-i.halfD*.72]];for(const[o,l]of r){const c=s.worldToGrid(o,l);if(!s.isWalkable(c.c,c.r))return!1}for(const o of this.buildings)if(o.alive&&Math.hypot(o.x-t,o.z-n)<(o.type==="war_factory"?12:o.radius)+(e==="war_factory"?12:i.radius)+2)return!1;return!0}placeConstructionSite(e,t,n,i,s=Math.PI*.75){const r=Tn[e];return!r||!this.templates[e]||e==="supply_center"||(e==="bank"&&this.buildings.some(b=>b.alive&&b.team===t&&b.type==="bank"))||(e==="command_center"&&this.buildings.some(b=>b.alive&&b.team===t&&b.type==="command_center"))||!this.canPlaceBuilding(e,n,i,t)?null:(this.economy[t]-=r.cost,mstatAdd(t,null,"builtB"),this._add(e,t,n,i,s,this.templates[e],!0))}getSellRefund(e){if(!e||!e.alive)return 0;const t=Tn[e.type];return t?Math.round((t.cost||0)*.5):0}sellBuilding(e,team="player"){if(!e||!e.alive||e.isMine||e.team!==team)return 0;const t=this.getSellRefund(e);this.economy[team]+=t;for(let i=0;i<5;i++)this.vfx.spawnSmokePuff(new w(e.x+(Math.random()-.5)*e.radius,e.y+1.2+Math.random()*1.4,e.z+(Math.random()-.5)*e.radius),!1,1.4);e.setSelected(!1),e.dispose(this.scene),e.alive=!1;const n=this.buildings.indexOf(e);return n!==-1&&this.buildings.splice(n,1),this.audio&&this.audio.playSell(),t}getAliveCount(e){return this.buildings.filter(t=>t.alive&&t.team===e).length}requestBankLoan(){const selected=this.getSelectedBuildings();if(!Q.ready||Q.paused||Q.ended||selected.length!==1)return!1;const bank=selected[0];if(bank.type!=="bank"||bank.team!=="player"||!bank.alive||bank.isUnderConstruction||this.loanCooldown.player>0)return!1;this.economy.player+=3000;this.loanCooldown.player=300;bank.loanMarker&&(bank.loanMarker.sprite.visible=!1);return!0}aidTo(e,t){return!e||!Number.isFinite(t)||t<=0||(this.economy.player||0)<t?!1:(this.economy.player-=t,this.economy[e]=(this.economy[e]||0)+t,this.aidGiven[e]=(this.aidGiven[e]||0)+t,!0)}startBankUpgrade(team="player",bankArg=null){if(!Q.ready||Q.paused||Q.ended)return!1;const sel=this.getSelectedBuildings();if(!bankArg&&sel.length!==1)return!1;const bank=bankArg||sel[0];if(bank.type!=="bank"||bank.team!==team||!bank.alive||bank.isUnderConstruction)return!1;if(this.bankResearch[team])return!1;const level=this.bankLevel[team]||0;if(level>=5)return!1;const spec=BANK_LEVELS[level+1];if(this.economy[team]<spec.cost)return!1;return this.economy[team]-=spec.cost,this.bankResearch[team]={factory:bank,level:level+1,remaining:spec.time,cost:spec.cost},!0}update(e,t){this.loanCooldown.player=Math.max(0,this.loanCooldown.player-e),this.loanCooldown.enemy=Math.max(0,this.loanCooldown.enemy-e);const q=this.t64Research;if(q){if(!q.factory.alive||q.factory.isUnderConstruction||!this.buildings.includes(q.factory)){this.economy.player+=q.cost,this.t64Research=null}else if(q.remaining=Math.max(0,q.remaining-e),q.remaining===0){this.t64TechLevel=q.level,this.t64Research=null}}const br=this.bankResearch;for(const bt of["player","enemy"]){const r=br[bt];if(!r)continue;const bk=r.factory;if(!bk||!bk.alive||bk.isUnderConstruction||!this.buildings.includes(bk)||bk.type!=="bank"||bk.team!==bt){this.economy[bt]+=r.cost||0,br[bt]=null;continue}r.remaining=Math.max(0,r.remaining-e),r.remaining===0&&(this.bankLevel[bt]=Math.max(this.bankLevel[bt]||0,r.level),br[bt]=null)}const n=performance.now()*.001;for(let i=this.buildings.length-1;i>=0;i--){const s=this.buildings[i];if(s.loanMarker)s.loanMarker.sprite.visible=s.alive&&!s.isUnderConstruction&&this.loanCooldown.player<=0;if(!s.alive){if(s.ruinsMesh){s.ruinsAge+=e;const o=5,l=6.5,c=o+l;if(s.ruinsAge<o+2.5&&(s.ruinsSmokeTimer-=e,s.ruinsSmokeTimer<=0)){s.ruinsSmokeTimer=.48;const h=s.ruinsAge>o?Math.max(.2,1-(s.ruinsAge-o)/2.5):1;this.vfx.spawnSmokePuff(new w(s.x+(Math.random()-.5)*s.radius*.9,s.y+1,s.z+(Math.random()-.5)*s.radius*.9),!0,1.05,.72*h)}if(s.ruinsAge>o){const h=Math.min(1,(s.ruinsAge-o)/l),u=1-h;for(const d of s.ruinsMaterials)d.opacity=u;s.ruinsMesh.position.y=-h*.75}s.ruinsAge>=c&&(s.dispose(this.scene),this.buildings.splice(i,1))}continue}if(s.isUnderConstruction)continue;const r=s.hp/s.maxHp;if(s.radarNode){const o=r<.3?Math.sin(n*9)>.2?.5:0:1.35;s.radarNode.rotation.y+=o*e}if(s.flagNode&&(s.flagNode.rotation.y=Math.sin(n*3.1)*.16+Math.sin(n*5.7)*.06,s.flagNode.scale.z=1+Math.sin(n*6.4)*.25),s.searchLightNode&&(s.searchLightNode.rotation.y=Math.sin(n*.75+s.id)*.65),s.type==="command_center"&&s.team==="player"&&(s.exhaustTimer-=e,s.exhaustTimer<=0)){s.exhaustTimer=.85;const o=new w(-4.35,3.1,-4.45);s.visual.localToWorld(o),this.vfx.spawnSmokePuff(o,!1,.42)}if(s.type==="command_center"){let l=null,c=28.5;for(const u of t.units){if(!u.alive||u.team===s.team)continue;const d=Math.hypot(u.x-s.x,u.z-s.z);d<c&&(c=d,l=u)}s.turretCooldown=Math.max(0,s.turretCooldown-e);const h=!!(s.turretLeft&&s.turretRight);if(l){let u=!0;if(h){const d=Math.atan2(l.x-s.x,l.z-s.z),f=Rn(d-s.rotationY);for(const g of[s.turretLeft,s.turretRight]){const _=Rn(f-g.rotation.y);g.rotation.y=Rn(g.rotation.y+ie.clamp(_,-4.2*e,4.2*e))}u=Math.abs(Rn(f-s.turretLeft.rotation.y))<.35}if(s.turretCooldown<=0&&u){s.turretCooldown=.24;const d=new w;if(h){const g=s.turretAlt===0?s.turretLeft:s.turretRight;s.turretAlt=1-s.turretAlt,s.container.updateMatrixWorld(!0),d.set(0,.3,1.48),g.localToWorld(d)}else{const g=s.turretAlt===0?1.8:-1.8;s.turretAlt=1-s.turretAlt,d.set(s.x+g,s.y+4.2,s.z)}const f=new w(l.x+(Math.random()-.5)*.8,Ve(l.x,l.z)+1.1,l.z+(Math.random()-.5)*.8);this.vfx.spawnTracerBullet(d,f,g=>{if(l.alive){const _=l.isInfantry?32:20;l.takeDamage(_,this.vfx,m=>{m.team==="enemy"?t.stats.enemyDestroyed++:t.stats.playerLost++},s)}this.vfx.spawnSparkBurst(g)})}}else if(h){const u=Math.sin(n*.75)*.35;s.turretLeft.rotation.y+=(u-s.turretLeft.rotation.y)*Math.min(1,e*2.5),s.turretRight.rotation.y+=(-u-s.turretRight.rotation.y)*Math.min(1,e*2.5)}}if(s.limestoneMat){const o=r<.3?.58:r<.6?.8:1;s.limestoneMat.color.setRGB(o,o,o)}if(s.lampMat)if(r<.6){const o=Math.sin(n*29+s.id)>(r<.3?.45:-.25)?.9:.12;s.lampMat.emissiveIntensity=o}else s.lampMat.emissiveIntensity=1;if(s.domeLight&&(s.domeLight.intensity=r<.3?Math.sin(n*22)>0?3.5:.8:7.5),r<.5&&(s.smokeTimer-=e,s.smokeTimer<=0&&(s.smokeTimer=r<.3?.28:.42,this.vfx.spawnSmokePuff(new w(s.x+(Math.random()-.5)*s.radius*.7,s.y+3.4,s.z+(Math.random()-.5)*s.radius*.7),!0,r<.3?1.25:.95,.85)),s.fireTimer-=e,s.fireTimer<=0&&(s.fireTimer=r<.3?.14:.22,this.vfx.spawnFirePuff(new w(s.x+(Math.random()-.5)*s.radius*.55,s.y+2.8,s.z+(Math.random()-.5)*s.radius*.55),r<.3?1.15:.85))),r<.3&&s.radarNode&&(s.sparkTimer-=e,s.sparkTimer<=0)){s.sparkTimer=.48+Math.random()*.35;const o=new w(0,1,0);s.radarNode.localToWorld(o),this.vfx.spawnSparkBurst(o)}if(s.pillboxTurret){let l=null,c=28;for(const h of t.units){if(!h.alive||h.team===s.team||(h.isHacker&&h.stealthed))continue;const u=Math.hypot(h.x-s.x,h.z-s.z);u<c&&(c=u,l=h)}if(s.turretCooldown=Math.max(0,s.turretCooldown-e),l){const h=Math.atan2(l.x-s.x,l.z-s.z),u=Rn(h-s.rotationY),d=Rn(u-s.pillboxTurret.rotation.y);if(s.pillboxTurret.rotation.y=Rn(s.pillboxTurret.rotation.y+ie.clamp(d,-4.5*e,4.5*e)),s.turretCooldown<=0&&Math.abs(d)<.25){s.turretCooldown=.42;const f=s.turretAlt===0?.22:-.22;s.turretAlt=1-s.turretAlt,s.container.updateMatrixWorld(!0);const g=new w(f,.42,3.1);s.pillboxTurret.localToWorld(g);const _=new w(l.x+(Math.random()-.5)*.7,Ve(l.x,l.z)+1.1,l.z+(Math.random()-.5)*.7);this.vfx.spawnTracerBullet(g,_,m=>{if(l.alive){const p=l.isInfantry?54:34;l.takeDamage(p,this.vfx,M=>{M.team==="enemy"?t.stats.enemyDestroyed++:t.stats.playerLost++},s)}this.vfx.spawnSparkBurst(m)})}}else s.pillboxTurret.rotation.y+=.35*e}if(s.type==="bank"){const wk=s.botTag||s.team;const inc=(BANK_LEVELS[this.bankLevel[wk]||0]?.income??2)*e;this.economy[wk]+=inc;mstatAdd(s.team,s.botTag,"earned",inc);}if(s.isMine){const mine=s;if(mine._ownerKey){const inc=3*e;this.economy[mine._ownerKey]+=inc;mstatAdd(mine.team,mine._ownerBotTag,"earned",inc)}}if(s.type==="command_center"&&(this.economy[s.botTag||s.team]+=18*e,mstatAdd(s.team,s.botTag,"earned",18*e),s.queue>0&&(s.buildProgress+=e/hv,s.buildProgress>=1))){s.buildProgress=0,s.queue--;mstatAdd(s.team,s.botTag,"builtT");const o=t.spawnCrane(s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY);o.botTag=s.botTag;o.ignoreBuildingId=s.id,o.ignoreBuildingTimer=1.8;const c=s.spawnCounter++%6*(Math.PI/3),h=s.rallyPoint.x+Math.cos(c)*3.8,u=s.rallyPoint.z+Math.sin(c)*3.8,d=this.terrain.navGrid.findPath(s.exitPoint.x,s.exitPoint.z,h,u);o.path=[{x:s.exitPoint.x,z:s.exitPoint.z},...d],s.team==="player"&&this.audio&&this.audio.playUnitReady()}if(s.sandbagSentry&&s.type==="barracks"){let l=null,c=26;for(const h of t.units){if(!h.alive||h.team===s.team)continue;const u=Math.hypot(h.x-s.x,h.z-s.z);u<c&&(c=u,l=h)}if(s.sentryCooldown=Math.max(0,s.sentryCooldown-e),l){const h=Math.atan2(l.x-s.x,l.z-s.z),u=Rn(h-s.rotationY),d=s.sandbagSentry.root.rotation.y,f=Rn(u-d);if(s.sandbagSentry.root.rotation.y=Rn(d+ie.clamp(f,-5*e,5*e)),s.sentryCooldown<=0&&Math.abs(f)<.35){s.sentryCooldown=.22,s.container.updateMatrixWorld(!0);const g=new w(0,.042,.87);s.sandbagSentry.weapon?s.sandbagSentry.weapon.localToWorld(g):g.set(s.x,s.y+1.2,s.z);const _=new w(l.x+(Math.random()-.5)*.7,Ve(l.x,l.z)+1,l.z+(Math.random()-.5)*.7);this.vfx.spawnTracerBullet(g,_,m=>{if(l.alive){const p=l.isInfantry?26:10;l.takeDamage(p,this.vfx,M=>{M.team==="enemy"?t.stats.enemyDestroyed++:t.stats.playerLost++},s)}this.vfx.spawnSparkBurst(m)})}}else{const h=Math.sin(n*.65+s.id)*.45;s.sandbagSentry.root.rotation.y+=(h-s.sandbagSentry.root.rotation.y)*Math.min(1,e*2.5)}}if(s.type==="barracks"&&s.queueList.length>0){const o=s.queueList[0],l=Pi[o]||Pi.javelin;if(s.buildProgress+=e/l.buildTime,s.queue=s.queueList.length,s.buildProgress>=1){s.buildProgress=0,s.queueList.shift(),s.queue=s.queueList.length;mstatAdd(s.team,s.botTag,"builtP");const c=t.spawnInfantry(o,s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY);c.botTag=s.botTag;c.ignoreBuildingId=s.id,c.ignoreBuildingTimer=1.4;const h=s.spawnCounter++,u=h%6*(Math.PI/3),d=2+Math.floor(h/6)*2.2,f=s.rallyPoint.x+Math.cos(u)*d,g=s.rallyPoint.z+Math.sin(u)*d,_=this.terrain.navGrid.findPath(s.exitPoint.x,s.exitPoint.z,f,g);c.path=[{x:s.exitPoint.x,z:s.exitPoint.z},..._],c.attackMove=(s.team!=="player"&&battleNet.enemyAutoTarget())||Q.armyStance==="attack",c.attackMoveDest=c.attackMove?{x:f,z:g}:null,s.team==="player"&&this.audio&&this.audio.playVoice(17,s.x,s.z,Q.matchTime,c.kind==="akm"?1:c.kind==="pkm"?2:3),s.team==="player"&&Q.guardZone&&Q.armyStance==="defense"&&assignDefender(c,Q.guardZone,c.id)}}if(s.type==="war_factory"&&s.queueList.length===0&&s.yardAssembly)clearYardAssembly(s);if(s.type==="war_factory"&&s.queueList.length>0){const o=s.queueList[0],l=Ci[o]||Ci.t64l0;if(s.buildProgress+=e/l.buildTime,s.queue=s.queueList.length,updateYardAssembly(s,t,o,Math.min(s.buildProgress,1)),s.buildProgress>=1){clearYardAssembly(s),s.buildProgress=0,s.queueList.shift(),s.queue=s.queueList.length;mstatAdd(s.team,s.botTag,"builtT");const c=/^t64l[0-5]$/.test(o)?t.spawnT64Level(s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY,Number(o.slice(4))):o==="bulat"?t.spawnBulat(s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY):o==="t80bv"?t.spawnT80BV(s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY):o==="t64bv"?t.spawnT64BV(s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY):t.spawnTank(s.team,s.bayStartPoint.x,s.bayStartPoint.z,s.rotationY);c.ignoreBuildingId=s.id,c.ignoreBuildingTimer=1.6,c.botTag=s.botTag;const h=s.spawnCounter++,u=h%6*(Math.PI/3),d=3.2+Math.floor(h/6)*4.2,f=s.rallyPoint.x+Math.cos(u)*d,g=s.rallyPoint.z+Math.sin(u)*d,_=this.terrain.navGrid.findPath(s.exitPoint.x,s.exitPoint.z,f,g);c.path=[{x:s.exitPoint.x,z:s.exitPoint.z},..._],c.attackMove=(s.team!=="player"&&battleNet.enemyAutoTarget())||Q.armyStance==="attack",c.attackMoveDest=c.attackMove?{x:f,z:g}:null,s.team==="player"&&this.audio&&this.audio.playVoice(16,s.x,s.z,Q.matchTime,c.isT80?3:2),s.team==="player"&&Q.guardZone&&Q.armyStance==="defense"&&assignDefender(c,Q.guardZone,c.id)}}}}clearAll(){for(const e of this.buildings)e.dispose(this.scene);this.buildings.length=0,this.economy.player=50000,this.economy.enemy=50000,this.loanCooldown.player=0,this.loanCooldown.enemy=0,this.t64TechLevel=0,this.t64Research=null,this.bankLevel.player=0,this.bankLevel.enemy=0,this.bankResearch.player=null,this.bankResearch.enemy=null,this.aidGiven={}}}class _v{constructor(e,t){this.unitManager=e,this.buildingManager=t,this.agents=new Map,this.maxTanks=10,this.reset()}reset(){for(const a of this.agents.values())this._initAgent(a)}_initAgent(a){a.buildCheckTimer=1.5,a.defenseCheckTimer=2,a.waveTimer=26,a.waveIndex=0,a.known=new Map,a.scoutTimer=2,a.scoutIds=new Set,a.mode="buildup",a.thinkTimer=3,a.rotateTimer=110,a.rotMode=null,a.aggro=0,a.objective=null,a.exploreIdx=0,a.foundBase=!1,a.tactic=null,a.tacticTimer=25+Math.random()*30,a.tacticsDeck=null,a.counter="mixed",a.expandDone=!1,a.expandTimer=80+Math.random()*40,a.analyzeTimer=5,a.stratBuildTimer=8,a.stratProdTimer=4,a.mineTickTimer=2}configureAgents(list){this.agents=new Map;for(const cfg of list||[]){const a={key:cfg.key,team:cfg.team,botTag:cfg.botTag||null,maxTanks:cfg.maxTanks||this.maxTanks||10,scale:cfg.scale||1,layers:cfg.layers||1,strateg:!!cfg.strateg};this.agents.set(cfg.key,a),this._initAgent(a)}}update(e){if(!battleNet.aiEnabled())return;if(this.agents.size===0)this.configureAgents([{key:"enemy",team:"enemy",botTag:null,maxTanks:this.maxTanks||10,scale:1,layers:3}]);for(const a of this.agents.values())this._agent(a,e*(a.scale||1))}_units(a){return this.unitManager.units.filter(i=>i.alive&&!i.isCrane&&i.team===a.team&&(!a.botTag||i.botTag===a.botTag))}_base(a){const e=this._units(a);return battleNet.aiBase?battleNet.aiBase():e[0]?{x:e[0].x,z:e[0].z}:{x:0,z:-180}}_vision(a){return this.unitManager.units.filter(i=>i.alive&&!i.isCrane&&i.team===a.team&&(!a.botTag||i.botTag===a.botTag))}_canSee(a,x,z){for(const u of this._vision(a)){const r=u.sightRange||36,dx=u.x-x,dz=u.z-z;if(dx*dx+dz*dz<=r*r)return!0}return!1}_refreshKnown(a){for(const b of this.buildingManager.buildings){if(!b.alive||b.team===a.team)continue;if(this._canSee(a,b.x,b.z)){a.known.set(b.id,b),b.type==="command_center"&&(a.foundBase=!0)}}if(a.known.size)for(const [id,b]of[...a.known])if(!b.alive||b.team===a.team)a.known.delete(id)}_explorePts(){return[{x:0,z:0},da,ci,thirdBaseSite]}_bootstrapBase(a,base){const bm=this.buildingManager,we=this.unitManager,wk=a.botTag||a.team;const own=bm.buildings.filter(b=>b.alive&&(b.botTag||b.team)===wk);const order=[["command_center",0,0,1],["bank",-19,4,1],["war_factory",18,8,1],["barracks",-7,19,1]];const hL=a.layers||1;if(hL>=4)order.push(["pillbox_bunker",-26,-14,1]);if(hL>=5)order.push(["pillbox_bunker",26,-16,2]);for(const o of order){if(own.filter(b=>b.type===o[0]).length>=(o[3]||1))continue;if(bm.buildings.some(b=>b.alive&&b.isUnderConstruction&&(b.botTag||b.team)===wk))return!0;const crane=we.units.find(u=>u.alive&&u.isCrane&&u.team===a.team&&(!a.botTag||u.botTag===a.botTag)&&!u.buildTarget&&!u.repairTarget);if(!crane)return!0;const cost=(Tn[o[0]]||{}).cost||0;if((bm.economy[wk]||0)<cost)return!0;const ang=Math.atan2(-base.x,-base.z),cs=Math.cos(ang),sn=Math.sin(ang);let sp=bm.placeConstructionSite(o[0],a.team,base.x+o[1]*cs+o[2]*sn,base.z-o[1]*sn+o[2]*cs,ang);if(!sp)for(let rr=8;rr<=36&&!sp;rr+=5)for(let k=0;k<14&&!sp;k++){const th=k/14*Math.PI*2,dx=o[1]+Math.cos(th)*rr,dz=o[2]+Math.sin(th)*rr,px=base.x+dx*cs+dz*sn,pz=base.z-dx*sn+dz*cs;if(bm.canPlaceBuilding&&!bm.canPlaceBuilding(o[0],px,pz,wk))continue;sp=bm.placeConstructionSite(o[0],a.team,px,pz,ang);}if(sp){if(a.botTag){bm.economy[a.team]=((bm.economy[a.team]||0)+cost);bm.economy[wk]=Math.max(0,(bm.economy[wk]||0)-cost);try{sp.botTag=a.botTag}catch{}}we.assignBuildSite(crane,sp)}return!0}return!1}_infantryTick(a,t,base){const bm=this.buildingManager,we=this.unitManager,wk=a.botTag||a.team,L=a.layers||1;const myB=n=>bm.buildings.filter(b=>b.alive&&b.type===n&&b.team===a.team&&(!a.botTag||(b.botTag||b.team)===wk));const brk=myB("barracks").find(b=>!b.isUnderConstruction&&b.queueList.length<2);const eco=bm.economy[wk]||0;const hackers=t.filter(u=>u.isHacker).length,inf=t.filter(u=>u.isInfantry&&!u.isHacker).length;const mines=(window.__steppeMines||[]).filter(m=>m.alive&&m.team!==a.team).sort((p,q)=>Math.hypot(p.x-base.x,p.z-base.z)-Math.hypot(q.x-base.x,q.z-base.z));const wantH=L>=5?2:1,hackerGoal=(Pi.hacker.cost||5e3)+400,aSaving=!!(mines.length&&hackers<wantH&&eco<hackerGoal);a._saving=aSaving;if(brk){if(mines.length&&hackers<wantH&&eco>=hackerGoal&&brk.queueList.length===0){bm.economy[wk]=eco-Pi.hacker.cost;brk.queueList.push("hacker");brk.queue=brk.queueList.length}else if(!a.strateg){const cap=Math.min(9,2+L);if(inf<cap&&!(aSaving&&inf>=2)){const pool=L>=5?["rpg7","pkm","akm","javelin"]:L>=3?["akm","pkm","rpg7"]:["akm","pkm"];const kind=pool[(a.infantryPick=(a.infantryPick||0)+1)%pool.length],cost=(Pi[kind]||{}).cost||0;if(eco>=cost+550){bm.economy[wk]=eco-cost;brk.queueList.push(kind);brk.queue=brk.queueList.length}}}}const nav=we.terrain.navGrid;for(const h of t){if(!h.isHacker||h._capMineId||h._capTargetId||h.path.length)continue;let tgt=mines[0]||null;if(!tgt){const kb=[...a.known.values()].filter(b=>b.alive&&!b.isMine&&b.team!==a.team);if(kb.length)tgt=kb.sort((p,q)=>Math.hypot(p.x-h.x,p.z-h.z)-Math.hypot(q.x-h.x,q.z-h.z))[0]}if(!tgt)continue;if(Math.hypot(h.x-tgt.x,h.z-tgt.z)<=17)continue;const ang=Math.atan2(h.z-tgt.z,h.x-tgt.x),rr=(tgt.radius||6)+5,px=tgt.x+Math.cos(ang)*rr,pz=tgt.z+Math.sin(ang)*rr;h.patrolPoints=null;h.guardZone=null;h.buildTarget=null;h.repairTarget=null;h.path=nav.findPath(h.x,h.z,px,pz);h.attackMove=!1;h.attackMoveDest=null;h.target=null;h.forcedTarget=!1}}_strategTick(a,e){
  const t=this._units(a),base=this._base(a),n=this.buildingManager,we=this.unitManager,wk=a.botTag||(t.find(u=>u.botTag)||{}).botTag||a.team;
  {const hasCrane=we.units.some(u=>u.alive&&u.isCrane&&(u.botTag||u.team)===wk);
  if(!hasCrane){const cc0=n.buildings.find(b=>b.alive&&!b.isUnderConstruction&&b.type==="command_center"&&(b.botTag||b.team)===wk);
    if(cc0&&cc0.queue<ai&&(n.economy[wk]||0)>=600){n.economy[wk]-=600;cc0.queue++}}}
  if(!a.tacticsDeck||!a.tacticsDeck.length)a.tacticsDeck=["blitz","harass","turtle","scout","mineWar","feint","counterProd"].sort(()=>Math.random()-.5);
  if(a.tacticTimer-=e,a.tacticTimer<=0){
    a.tacticTimer=85+Math.random()*55;
    const lastTactic=a.tactic;
    do{a.tactic=a.tacticsDeck.pop()}while(a.tactic===lastTactic&&a.tacticsDeck.length);
    if(!a.tacticsDeck.length)a.tacticsDeck=["blitz","harass","turtle","scout","mineWar","feint","counterProd"].sort(()=>Math.random()-.5);
  }
  if(a.analyzeTimer-=e,a.analyzeTimer<=0){
    a.analyzeTimer=6;
    let tankP=0,infP=0;
    for(const u of we.units){if(!u.alive||u.team===a.team||u.isCrane)continue;u.isInfantry?infP++:tankP++}
    a.counter=tankP>infP*1.6?"tanks":infP>tankP*1.3?"infantry":"mixed";
    try{const mem=(()=>{try{const v=JSON.parse(localStorage.getItem("generals-strateg-memory-v1")||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch{return{}}})();
      if(mem.style){if(mem.style.tankHeavy>.62)a.counter="tanks";else if(mem.style.infHeavy>.62)a.counter="infantry"}
      if(mem.lastTactic&&mem.lastTactic===a.tactic&&a.tacticsDeck.length>1){a.tactic=a.tacticsDeck.pop();a.tacticsDeck.unshift(mem.lastTactic)}
    }catch{}
  }
  if((a.stratProdTimer-=e)<=0){
    a.stratProdTimer=5+Math.random()*3;
    const eco=n.economy[wk]||0;
    const mix=a.counter==="tanks"?["rpg7","javelin","rpg7","akm"]:a.counter==="infantry"?["pkm","akm","akm","rpg7"]:["akm","rpg7","pkm","javelin"];
    const freeBr=()=>n.buildings.filter(b=>b.alive&&!b.isUnderConstruction&&b.type==="barracks"&&(b.botTag||b.team)===wk&&b.queueList.length<ai).sort((x,y)=>x.queueList.length-y.queueList.length)[0]||null;
    if(a.tactic!=="turtle"&&(we.units.some(u=>u.alive&&u.isCrane&&(u.botTag||u.team)===wk)||(n.economy[wk]||0)>760)){
      const kind=mix[Math.floor(Math.random()*mix.length)],spec=Pi[kind];
      const br=freeBr();
      if(spec&&br&&eco>spec.cost+400&&this.unitManager.units.filter(u=>u.alive&&u.team===a.team&&u.isInfantry&&!u.isHacker&&(!a.botTag||u.botTag===a.botTag)).length<(a._saving?4:(a.layers>=5?10:7))){n.economy[wk]-=spec.cost;br.queueList.push(kind)}
    }
    if(eco>8e3){const br=freeBr();if(br&&eco>Pi.hacker.cost+2e3&&n.countHacker(wk)<2){n.economy[wk]-=Pi.hacker.cost;br.queueList.push("hacker")}}
  }
  if((a.stratBuildTimer-=e)<=0){
    a.stratBuildTimer=(a.tactic==="turtle"?7:13)+Math.random()*6;
    const cranes=we.units.filter(u=>u.alive&&u.isCrane&&(u.botTag||u.team)===wk&&!u.buildTarget&&!u.repairTarget);
    if(!cranes.length){
      const cc=n.buildings.find(b=>b.alive&&!b.isUnderConstruction&&b.type==="command_center"&&(b.botTag||b.team)===wk);
      if(cc&&cc.queue<ai&&(n.economy[wk]||0)>=650){n.economy[wk]-=600;cc.queue++}
      return;
    }
    const crane=cranes[0];
    const countOf=ty=>n.buildings.filter(b=>b.alive&&(b.botTag||b.team)===wk&&b.type===ty).length;
    const pb=countOf("pillbox_bunker"),wf=countOf("war_factory"),brs=countOf("barracks"),bks=countOf("bank");
    let want=null,wx=base.x,wz=base.z;
    if(countOf("command_center")===0){want="command_center";wx=base.x;wz=base.z}
    if(!want&&!a.expandDone&&Q.matchTime>a.expandTimer&&(wf+brs)>=2&&(n.economy[wk]||0)>2600){
      const cands=[{x:-232,z:182},{x:232,z:-182},{x:-238,z:-118},{x:238,z:118},{x:0,z:238},{x:0,z:-246}];
      let best=null,bd=-1;
      for(const c of cands){const d=Math.hypot(c.x-base.x,c.z-base.z)+Math.hypot(c.x-da.x,c.z-da.z)*.35;if(d>bd&&n.canPlaceBuilding("command_center",c.x,c.z,wk)){bd=d;best=c}}
      if(best){want="command_center";wx=best.x;wz=best.z}
    }
    if(!want&&pb<3){const ang=Math.atan2(da.x-base.x,da.z-base.z)+(pb-1)*.8;want="pillbox_bunker";wx=base.x+Math.sin(ang)*24;wz=base.z+Math.cos(ang)*24}
    if(!want&&a.counter==="tanks"&&wf<3&&(n.economy[wk]||0)>1500){want="war_factory";wx=base.x+(Math.random()-.5)*26;wz=base.z+(Math.random()-.5)*26}
    if(!want&&a.counter!=="tanks"&&brs<3&&(n.economy[wk]||0)>1e3){want="barracks";wx=base.x+(Math.random()-.5)*26;wz=base.z+(Math.random()-.5)*26}
    if(!want&&bks<2&&(n.economy[wk]||0)>1300){want="bank";wx=base.x+(Math.random()-.5)*24;wz=base.z+(Math.random()-.5)*24}
    if(want){
      const cost=(Tn[want]||{}).cost||0;
      if((n.economy[wk]||0)>=cost){
        let done=null;
        for(let tries=0;tries<8&&!done;tries++){
          const jx=wx+(Math.random()-.5)*12,jz=wz+(Math.random()-.5)*12;
          if(!n.canPlaceBuilding(want,jx,jz,wk))continue;
          const site=n.placeConstructionSite(want,a.team,jx,jz,Math.random()*Math.PI*2);
          if(site)done=site;
        }
        for(let tries=0;tries<12&&!done&&want!=="command_center";tries++){
          const ang=Math.random()*Math.PI*2,rr=10+Math.random()*16;
          const jx=base.x+Math.sin(ang)*rr,jz=base.z+Math.cos(ang)*rr;
          if(!n.canPlaceBuilding(want,jx,jz,wk))continue;
          const site=n.placeConstructionSite(want,a.team,jx,jz,Math.random()*Math.PI*2);
          if(site)done=site;
        }
        if(done){
          if(a.botTag){n.economy[a.team]=((n.economy[a.team]||0)+cost);n.economy[wk]=Math.max(0,(n.economy[wk]||0)-cost);try{done.botTag=a.botTag}catch{}}
          we.assignBuildSite(crane,done);
          if(want==="command_center")a.expandDone=!0;
        }
      }
    }
  }
}
_mineTick(a,e){const ms=this.buildingManager.buildings.filter(b=>b.isMine&&b.alive);if(!ms.length)return;const wk=a.botTag||a.team,t=this._units(a),nav=this.unitManager.terrain&&this.unitManager.terrain.navGrid;if(!nav)return;const hackers=t.filter(u=>u.isHacker&&!u.forcedTarget&&!u.target&&u.path.length===0);for(const hk of hackers){let best=null,bd=1e9;for(const mi of ms){if(mi._ownerKey===wk)continue;const dd=Math.hypot(mi.x-hk.x,mi.z-hk.z);if(dd<bd){bd=dd;best=mi}}if(best&&bd>11)hk.path=nav.findPath(hk.x,hk.z,best.x,best.z)}const idle=t.filter(u=>!u.isHacker&&!u.isCrane&&!u.forcedTarget&&!u.target&&u.path.length===0);if(!idle.length)return;const want=ms.filter(m=>(m._ownerKey||null)!==wk),owned=ms.filter(m=>(m._ownerKey||null)===wk);if(a.mineSquadAt&&Q.matchTime-a.mineSquadAt<9)return;a.mineSquadAt=Q.matchTime;const base=this._base(a);want.sort((m1,m2)=>Math.hypot(m1.x-base.x,m1.z-base.z)-Math.hypot(m2.x-base.x,m2.z-base.z));const dest=want[0]||owned[0];if(!dest)return;const n=Math.max(1,Math.min(2,Math.floor(idle.length/4)));for(let k=0;k<n&&k<idle.length;k++){const u=idle[k],h=(k%3-1)*4.5;u.path=nav.findPath(u.x,u.z,dest.x+h,dest.z+(Math.floor(k/3)-.5)*4.5),u.attackMove=!0,u.attackMoveDest={x:dest.x,z:dest.z},u.target=null,u.forcedTarget=!1}}_scoutTick(a,e){a.scoutTimer-=e;const t=this._units(a),scouts=t.filter(u=>a.scoutIds.has(u.id));for(const u of scouts)u.alive||a.scoutIds.delete(u.id);const want=a.foundBase&&a.known.size>2?0:t.length>=3?2:1;if(a.scoutTimer<=0){a.scoutTimer=3.5;const need=want-a.scoutIds.size;if(need>0){const pool=t.filter(u=>!a.scoutIds.has(u.id)&&!u.forcedTarget);for(let k=0;k<need&&pool.length;k++){const u=pool.splice(Math.floor(Math.random()*pool.length),1)[0];a.scoutIds.add(u.id);const pts=this._explorePts(),base=this._base(a);let best=null,bd=1e18;for(const p of pts){if(Math.hypot(p.x-base.x,p.z-base.z)<70)continue;const d=Math.hypot(p.x-u.x,p.z-u.z);if(d<bd){bd=d,best=p}}if(best){const nav=this.unitManager.terrain.navGrid;u.path=nav.findPath(u.x,u.z,best.x,best.z),u.attackMove=!0,u.attackMoveDest={x:best.x,z:best.z},u.target=null,u.forcedTarget=!1}}}for(const u of scouts){if(u.path.length===0&&!u.target){const pts=this._explorePts();a.exploreIdx=(a.exploreIdx+1)%pts.length;const p=pts[a.exploreIdx],nav=this.unitManager.terrain.navGrid;u.path=nav.findPath(u.x,u.z,p.x,p.z),u.attackMove=!0,u.attackMoveDest={x:p.x,z:p.z}}}}return scouts}_think(a,e){const L=a.layers||1,t=this._units(a),base=this._base(a);a.thinkTimer-=e,a.rotateTimer-=e,a.aggro=Math.max(0,a.aggro-e*.25);for(const u of this.unitManager.units){if(u.alive&&u.team!==a.team&&Math.hypot(u.x-base.x,u.z-base.z)<62&&this._canSee(a,u.x,u.z))a.aggro=Math.min(90,a.aggro+e*2)}if(a.thinkTimer>0)return;a.thinkTimer=3+Math.random()*2;const known=[...a.known.values()];let enemyPower=0;for(const b of known)enemyPower+=b.type==="pillbox_bunker"?2.2:b.type==="command_center"?3:1.6;for(const u of this.unitManager.units){if(u.alive&&u.team!==a.team&&!u.isCrane&&this._canSee(a,u.x,u.z))enemyPower+=u.isInfantry?.7:2.4}const myPower=t.reduce((n,u)=>n+(u.isInfantry?.7:2.4),0);const tt=Q.matchTime,phase=tt<180?"buildup":tt<600?"raid":"push";if(L>=2&&a.rotateTimer<=0){a.rotateTimer=110+Math.random()*90;const pool=["buildup","defend","raid","push"];a.rotMode=pool[Math.floor(Math.random()*pool.length)]}let mode=(L>=2&&a.rotMode)?a.rotMode:phase;if(L>=3){const ratio=myPower/(enemyPower+1);ratio<.75?mode="defend":ratio>1.55&&known.length?mode="push":ratio>1.05&&known.length&&mode==="buildup"&&(mode="raid")}if(L>=4&&a.aggro>28)mode=known.length&&myPower>enemyPower*1.4?"raid":"defend";if(L>=5){if(!a.objective||!a.objective.alive){const rank=b=>b.type==="bank"?0:b.type==="war_factory"?1:b.type==="barracks"?2:b.type==="command_center"?3:4;a.objective=known.filter(b=>b.alive).sort((x,y)=>rank(x)-rank(y))[0]||null}a.objective&&myPower>=enemyPower*1.1&&(mode="push")}if(!known.length&&mode!=="defend"&&tt>25)mode="scout";a.mode=mode}_agent(a,e){this._refreshKnown(a),this._scoutTick(a,e),this._mineTick(a,e);const t=this._units(a),base=this._base(a);if(a.buildCheckTimer-=e,a.buildCheckTimer<=0){a.buildCheckTimer=1.8;this._bootstrapBase(a,base);const i=this.buildingManager.getWarFactory(a.team,a.botTag);i&&t.length+i.queue<a.maxTanks&&i.queue<2&&(!a.strateg||this.buildingManager.economy[a.botTag||a.team]>1600)&&(!a._saving||t.length<3)&&this.buildingManager.queueTank(a.team,"t64bv",a.botTag)}if((a.infantryTimer=(a.infantryTimer===undefined?1.4:a.infantryTimer-e))<=0){a.infantryTimer=2.1;try{this._infantryTick(a,t,base)}catch(_){}}if(a.defenseCheckTimer-=e,a.defenseCheckTimer<=0){a.defenseCheckTimer=2.2;const i=this.unitManager.units.find(s=>s.alive&&s.team!==a.team&&!(s.isHacker&&s.stealthed)&&Math.hypot(s.x-base.x,s.z-base.z)<38&&this._canSee(a,s.x,s.z));if(i){const s=t.filter(r=>!r.forcedTarget&&r.path.length===0);s.length>0&&this.unitManager.issueAttackTarget(s,i)}}this._think(a,e);if(a.strateg){this._strategTick(a,e);if(a.tactic==="blitz"&&t.length>=4)a.mode="push";else if(a.tactic==="harass")a.mode="raid";else if(a.tactic==="turtle")a.mode="defend";else if(a.tactic==="mineWar"&&a.mode==="buildup")a.mode="raid"}const mode=a.mode;if(mode==="raid"||mode==="push"){if(a.waveTimer-=e,a.waveTimer<=0){const interval=mode==="raid"?17:26;a.waveTimer=interval+Math.random()*9;const i=t.filter(s=>!s.target||Math.hypot(s.x-base.x,s.z-base.z)<42),known=[...a.known.values()].filter(b=>b.alive);if(!known.length||!i.length)return;let target=null;if(mode==="push"&&a.objective&&a.objective.alive&&a.known.has(a.objective.id))target=a.objective;else{const rank=b=>b.type==="bank"?0:b.type==="war_factory"?1:b.type==="barracks"?2:b.type==="command_center"?3:4;target=mode==="raid"?known.slice().sort((x,y)=>rank(x)-rank(y))[0]:known[a.waveIndex%known.length]}if(!target)return;const squad=mode==="raid"?i.slice(0,Math.max(1,Math.ceil(i.length/2))):i.length>=2?i:[];if(!squad.length)return;a.waveIndex++;const o=ua[a.waveIndex%ua.length];for(let l=0;l<squad.length;l++){const fl=a.strateg&&a.tactic==="feint"?(l<squad.length/2?1:-1)*20:0;const c=squad[l],h=(l%3-1)*4.5,u=(Math.floor(l/3)-.5)*4.5,nav=this.unitManager.terrain.navGrid,d=nav.findPath(c.x,c.z,o.x+h*.4+fl,o.z+u*.4),f=nav.findPath(o.x,o.z,target.x+h+fl,target.z+u);c.path=[...d,...f],c.attackMove=!0,c.attackMoveDest={x:target.x,z:target.z},c.target=null,c.forcedTarget=!1}}}}}
const xv={hacker:{title:"Хакер «Кібер»",costTime:"$5 000 • 12с • 180 HP • Ліміт 5",weapon:"💻 Ноутбук: злом систем",combat:"🥷 Невидимий у спокої • будівлі 10с • шахти 3хв",good:"✅ Єдиний, хто захоплює шахти; краде ворожі будівлі",weak:"❌ Без зброї; при русі чи зломі видно + тривога"},oil_well:{title:"Нафтова вишка",costTime:"Захоплення хакером ~3хв • +$3/с • 3 000 HP (не знищити)",weapon:"🛢 Видобуток нафти",combat:"💰 +$3/с власнику • захоплює лише хакер",good:"✅ Постійний дохід далеко від бази",weak:"❌ Ворог може відбити своїм хакером"},gas_station:{title:"Газова станція",costTime:"Захоплення хакером ~3хв • +$3/с • 3 000 HP (не знищити)",weapon:"🔥 Газовий вузол із факелом",combat:"💰 +$3/с власнику • захоплює лише хакер",good:"✅ Постійний дохід далеко від бази",weak:"❌ Ворог може відбити своїм хакером"},coal_mine:{title:"Вугільна шахта",costTime:"Захоплення хакером ~3хв • +$3/с • 3 000 HP (не знищити)",weapon:"⛏ Копальня з копровою вежею",combat:"💰 Дає +$3/с власнику • захоплює лише хакер",good:"✅ Ефективна для: постійного доходу далеко від бази",weak:"❌ Вимагає: прикриття — ворог може відбити хакером"},t80bv:{title:"Т-80БВ ЗСУ (прототип на базі Т-64БВ)",costTime:"$1 000 • 7с • 620 HP",weapon:"🔫 125-мм гармата • БПС / ПТКР «Комбат»",combat:"💥 Удар: 105 • 🛡 ДЗ послаблює перше влучання на 55%",good:"✅ Стрімкий прорив: +40% швидкості на відкритій рівній місцевості протягом 5с",weak:"❌ Модель попередня; ДЗ витрачається після першого влучання"},t64bv:{title:"ОБТ Т-64БВ ЗСУ (ДЗ «Контакт-1»)",costTime:"$850 • 6с • 620 HP",weapon:"🔫 125мм 2А46М-1 (БПС / ПТКР «Комбат») + автокулемет 12.7мм НСВТ + 8× «Туча»",combat:"💥 Удар: 105 (БПС 26м) / 165 (Комбат 35м) • 🛡 ДЗ «Контакт-1» ×3 (-55% урону)",good:"✅ Ефективний проти: будь-яких танків, ДОТів і ворожої піхоти (НСВТ б’є паралельно!)",weak:"❌ Вразливий: після вичерпання 3 блоків ДЗ (кран КТА-18 автоматично відновлює ДЗ!)"},bulat:{title:"Т-64БМ «Булат» ЗСУ (ДЗ «Ніж» • 5ТДФМ)",costTime:"$1 150 • 7.5с • 820 HP",weapon:"🔫 КБА-3 125мм («Комбат-М» 38м) + КТ-12.7 + СУВ 1А45 «Іртиш» (огляд 42м, вогонь з ходу)",combat:"💥 Удар: 125 (БПС) / 210 (Комбат-М) • 🛡 ДЗ «Ніж» ×5 (-65% урону!) • 🔥 Форсаж 5ТДФМ",good:"✅ Елітний танк прориву: нищить танки, ДОТи й піхоту, бачить засідки за 42 м",weak:"❌ Висока ціна ($1 150) — прикривайте краном КТА-18 для відновлення 5 касет ДЗ «Ніж»"},akm:{title:"Штурмовик ЗСУ (АКМ)",costTime:"$120 • 3с • 110 HP",weapon:"🔫 Озброєння: автомат АКМ 7.62×39мм",combat:"💥 Удар: 16 (×1.8 по піхоті) • Темп: 0.26с • Дальність: 21.5 м",good:"✅ Ефективний проти: ворожої піхоти, операторів ПТРК та швидкого захоплення позицій",weak:"❌ Слабкий проти: важких танків та 30-мм ДОТів"},pkm:{title:"Кулеметник ПКМ (лежачи на сошках)",costTime:"$200 • 4с • 130 HP",weapon:"🔫 Озброєння: кулемет ПКМ 7.62×54ммR (стрічка 100, розкладні сошки)",combat:"💥 Удар: 14 (×2.0 по піхоті) • Темп: 0.16с • Дальність: 26.5 м",good:"✅ Ефективний проти: ворожої піхоти, придушення флангів і прикриття Javelin (лягає на землю!)",weak:"❌ Слабкий проти: лобової броні важких танків"},rpg7:{title:"Гранатометник РПГ-7 (ПГ-7В / ТБГ-7В)",costTime:"$180 • 3.5с • 120 HP",weapon:"🚀 Озброєння: РПГ-7В2 + приціл ПГО-7 (перемикач ПГ-7В / термобар ТБГ-7В)",combat:"💥 Удар: 95 + вибухова хвиля (3.2–5.2 м) • 2.65с • 23.5 м • 🛡 Укриття +40%",good:"✅ Ефективний проти: танків, ДОТів і будівель; вибух може зачепити піхоту поблизу",weak:"❌ Вразливий проти: кулеметників ПКМ, штурмовиків АКМ на відкритій місцевості"},javelin:{title:"Оператор ПТРК «Javelin»",costTime:"$300 • 5с • 140 HP",weapon:"🚀 Озброєння: ПТРК FGM-148 Javelin (атака зверху Top-Attack)",combat:"💥 Удар: 180 (3 ракети на важкий танк!) • Перезарядка: 3.5с • Дальність: 29.5 м",good:"✅ Ефективний проти: важких ворожих танків, ДОТів та укріплених будівель",weak:"❌ Слабкий проти: кулеметів, турелей RWS штабів та 30-мм автогармат ДОТів"},crane:{title:"Автокран КТА-18 (Інженер 18 т)",costTime:"$600 • 6с • 540 HP",weapon:"🔧 Озброєння: відсутнє (18-тонний телескопічний кран)",combat:"🏗 Функція: будівництво Верховної Ради, Заводів і ДОТів",good:"✅ Ефективний для: розгортання передових ДОТів біля мостів і нових заводів",weak:"❌ Неефективний проти: будь-яких бойових юнітів — потребує прикриття танків"},war_factory:{title:"Завод бронетехніки",costTime:"$1 200 • 10с • 1 650 HP",weapon:"🏭 Озброєння: відсутнє (виробничий ангар)",combat:"⚙ Випускає: Т-64 та Т-80БВ",good:"✅ Ефективний для: масового виробництва танків і швидкого поповнення армії",weak:"❌ Вразливий проти: ворожих танкових рейдів без прикриття ДОТів"},bank:{title:"Банк України",costTime:"$900 • 10с • 1 300 HP",weapon:"🏦 Невеликий гарантований дохід",combat:"💵 +$2/с за наявності працюючого банку • максимум один",good:"✅ Дає кошти для виживання без інших ресурсів",weak:"❌ Дохід припиняється при знищенні; банк можна відбудувати"},pillbox_bunker:{title:"Оборонний ДОТ",costTime:"$500 • 6.5с • 980 HP",weapon:"🔫 Озброєння: спарена 30-мм автогармата 360° + ПТРК",combat:"💥 Удар: 34 • Темп: 0.42с • Дальність: 28 м",good:"✅ Ефективний проти: ворожих танків, рейдів та оборони переправ і мостів",weak:"❌ Неефективний проти: масованого штурму 4+ важких танків без підтримки"},barracks:{title:"Казарма ЗСУ",costTime:"$650 • 7с • 1 150 HP",weapon:"🏕 Піхотний центр підготовки ЗСУ (вишка спостереження + навіс)",combat:"🪖 Готова до підготовки штурмовиків та ПТРК-розрахунків ЗСУ",good:"✅ Ефективна для: розгортання піхотних загонів біля бази й переправ",weak:"❌ Вразлива проти: прямого танкового обстрілу без прикриття ДОТів"},command_center:{title:"Верховна Рада (Штаб)",costTime:"2 400 HP • +$18/с",weapon:"🔫 Самооборона: 2 турелі RWS (12.7-мм / 30-мм)",combat:"💥 Удар: 20 • Темп: 0.24с • Дальність: 28.5 м",good:"✅ Ефективна для: випуску кранів КТА-18 і відбиття поодиноких рейдів",weak:"❌ Вразлива проти: великих танкових хвиль без підтримки армії й ДОТів"}},vv={command_center:{title:"Верховна Рада (Штаб)",stats:"2 400 HP • $2 000 • 12с • +$18/с",text:"Головний штаб: дає +$18/с, випускає крани КТА-18 і прикривається двома турелями RWS. Максимум один на гравця; після знищення можна відбудувати краном."},war_factory:{title:"Завод бронетехніки",stats:"1 650 HP • $1 200 • 10с",text:"Броньований ангар. Випускає Т-64 та Т-80БВ і досліджує рівні Т-64. Вже замовлені й випущені танки не змінюються."},bank:{title:"Банк України",stats:"1 300 HP • $900 • 10с • +$2/с",text:"Дає невеликий дохід для виживання. Один банк на сторону; після знищення його можна відбудувати краном."},pillbox_bunker:{title:"Оборонний ДОТ",stats:"980 HP • $500 • 6.5с",text:"Укріплений бетонно-броньовий бункер із 360° спареною 30-мм автогарматою. Автоматично знищує ворожу техніку на відстані до 28 м."},barracks:{title:"Казарма ЗСУ",stats:"1 150 HP • $650 • 7с",text:"Укріплений польовий гарнізон ЗСУ зі спостережною вишкою, сонячними панелями, габіонами Hesco й навісом спорядження для підготовки піхоти."}};T64_LEVELS.forEach((v,i)=>{xv["t64l"+i]={title:v.name+" · рівень "+i,costTime:"$"+v.cost+" • "+v.buildTime+"с • "+v.hp+" HP",weapon:i===0?"🔫 115-мм гармата":"🔫 125-мм гармата"+(i>=2?" + керована ракета":""),combat:"💥 Удар: "+v.damage+" • 🛡 ДЗ: "+v.era+" зарядів",good:i>=2?"✅ Доступна керована ракета й димова завіса":"✅ Базовий танк, придатний для раннього виробництва",weak:i<3?"❌ Без динамічного захисту":"❌ ДЗ витрачається; кран відновлює заряди"}});function rt(a,e){a&&(a.classList.toggle("hidden",!e),a.style.display=e?"":"none")}class yv{constructor(e){this.callbacks=e,this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapBg=null,this.attackPings=[],this._alertT=null,this.minimapDragging=!1,this.elSelectionDock=document.getElementById("selection-dock"),this.elTopRightBar=document.getElementById("top-right-bar"),this.btnInfo=document.getElementById("btn-info"),this.infoPanel=document.getElementById("info-panel"),this.infoBuildings=document.getElementById("info-buildings"),this.infoUnits=document.getElementById("info-units"),this.infoQueues=document.getElementById("info-queues"),this.elMoney=document.getElementById("hud-money"),this.elIncome=document.getElementById("hud-income"),this.elArmyCount=document.getElementById("hud-army-count"),this.elSelTitle=document.getElementById("sel-title"),this.elSelSubtitle=document.getElementById("sel-subtitle"),this.elSelHpBar=document.getElementById("sel-hp-fill"),this.elSelHpWrap=document.getElementById("sel-hp-wrap"),this.elOrderButtonsRow=document.getElementById("order-buttons-row"),this.btnBankLoan=document.getElementById("btn-bank-loan"),this.btnBankUpgrade=document.getElementById("btn-bank-upgrade"),this.elAidPanel=document.getElementById("ally-aid-panel"),this.elAidTarget=document.getElementById("ally-aid-target"),this.elAidList=document.getElementById("ally-aid-list"),this.elAidTotal=document.getElementById("ally-aid-total"),this.elAidAmounts=document.querySelectorAll("[data-aid-amount]"),this.btnExitMenu=document.getElementById("btn-exit-menu"),this.btnUnitUpgrade=document.getElementById("btn-unit-upgrade"),this.btnSellBuilding=document.getElementById("btn-sell-building"),this.elSellModal=document.getElementById("sell-modal"),this.elSellDesc=document.getElementById("sell-modal-desc"),this.elSellWarn=document.getElementById("sell-modal-warn"),this.btnSellConfirm=document.getElementById("btn-sell-confirm"),this.btnSellCancel=document.getElementById("btn-sell-cancel"),this.pendingSellBuilding=null,this.elTooltip=document.getElementById("hover-tooltip"),this.elTtTitle=document.getElementById("tt-title"),this.elTtCostTime=document.getElementById("tt-cost-time"),this.elTtWeapon=document.getElementById("tt-weapon"),this.elTtCombat=document.getElementById("tt-combat"),this.elTtGood=document.getElementById("tt-good"),this.elTtWeak=document.getElementById("tt-weak"),this._tooltipTimer=null,this._currentSelectedTooltipKey=null,this.btnAttackMove=document.getElementById("btn-attack-move"),this.btnStop=document.getElementById("btn-stop"),this.btnInspect=document.getElementById("btn-inspect"),this.elInspectBanner=document.getElementById("inspect-banner"),this.elInspectName=document.getElementById("inspect-name"),this.btnInspectExit=document.getElementById("btn-inspect-exit"),this.elPlacementBanner=document.getElementById("placement-banner"),this.elPlacementName=document.getElementById("placement-name"),this.btnPlacementCancel=document.getElementById("btn-placement-cancel"),this.elModeTank=document.getElementById("prod-mode-tank"),this.elModeRada=document.getElementById("prod-mode-rada"),this.elModeBarracks=document.getElementById("prod-mode-barracks"),this.elModeCrane=document.getElementById("prod-mode-crane"),this.btnBuildT64bv=document.getElementById("btn-build-t64bv"),this.btnT64Research=document.getElementById("btn-t64-research"),this.btnFactoryUpgradeT64=document.getElementById("btn-factory-upgrade-t64"),this.btnFactoryUpgradeT80=document.getElementById("btn-factory-upgrade-t80"),this.btnBuildT80bv=document.getElementById("btn-build-t80bv"),this.btnT80Boost=document.getElementById("btn-t80-boost"),this.elT80bvProgress=document.getElementById("t80bv-progress-bar"),this.btnBuildBulat=document.getElementById("btn-build-bulat"),this.elBuildQueue=document.getElementById("build-queue-badge"),this.elT64bvProgress=document.getElementById("t64bv-progress-bar"),this.elBulatProgress=document.getElementById("bulat-progress-bar"),this.elT64AbilitiesRow=document.getElementById("t64-abilities-row"),this.btnT64Ammo=document.getElementById("btn-t64-ammo"),this.btnT64Smoke=document.getElementById("btn-t64-smoke"),this.btnBuildCrane=document.getElementById("btn-build-crane"),this.elCraneQueue=document.getElementById("crane-queue-badge"),this.elCraneProgress=document.getElementById("crane-progress-bar"),this.btnBuildAkm=document.getElementById("btn-build-akm"),this.elAkmProgress=document.getElementById("akm-progress-bar"),this.btnBuildPkm=document.getElementById("btn-build-pkm"),this.elPkmProgress=document.getElementById("pkm-progress-bar"),this.btnBuildRpg7=document.getElementById("btn-build-rpg7"),this.elRpg7Progress=document.getElementById("rpg7-progress-bar"),this.btnBuildJavelin=document.getElementById("btn-build-javelin"),this.elJavelinQueue=document.getElementById("javelin-queue-badge"),this.elJavelinProgress=document.getElementById("javelin-progress-bar"),this.btnBuildHacker=document.getElementById("btn-build-hacker"),this.elHackerProgress=document.getElementById("hacker-progress-bar"),this.btnRpgAmmo=document.getElementById("btn-rpg-ammo"),this.btnPlaceWF=document.getElementById("btn-place-wf"),this.btnPlaceBR=document.getElementById("btn-place-br"),this.btnPlaceBank=document.getElementById("btn-place-bank"),this.btnPlaceCC=document.getElementById("btn-place-cc"),this.btnPlacePB=document.getElementById("btn-place-pb"),this.elBldgDescBox=document.getElementById("bldg-desc-box"),this.elBldgDescTitle=document.getElementById("bldg-desc-title"),this.elBldgDescStats=document.getElementById("bldg-desc-stats"),this.elBldgDescText=document.getElementById("bldg-desc-text"),this.inspectedBuildCard=null,this.elFps=document.getElementById("hud-fps"),this.btnMute=document.getElementById("btn-mute"),this.btnMenuToggle=document.getElementById("btn-menu-toggle"),this.elMenuDropdown=document.getElementById("left-menu-dropdown"),this.menuOpen=!1,this.btnPause=document.getElementById("btn-pause"),this.btnRestart=document.getElementById("btn-restart"),this.btnHideAllUi=document.getElementById("btn-hide-all-ui"),this.allHudHidden=!1,this.elEndModal=document.getElementById("endgame-modal"),this.elEndTitle=document.getElementById("endgame-title"),this.elEndDesc=document.getElementById("endgame-desc"),this.elEndStats=document.getElementById("endgame-stats"),this.btnEndRestart=document.getElementById("btn-endgame-restart"),this.btnEndBack=document.getElementById("btn-endgame-back"),this.elEndRematch=document.getElementById("endgame-rematch"),this._fpsAccum=0,this._fpsFrames=0,this._bindEvents()}setMinimapBackground(e){this.minimapBg=e}setCardThumbnails(e){this.cardThumbnails=e;const t={tank:"thumb-tank",t64bv:"thumb-t64bv",t80bv:"thumb-t80bv",bulat:"thumb-bulat",crane:"thumb-crane",akm:"thumb-akm",pkm:"thumb-pkm",rpg7:"thumb-rpg7",javelin:"thumb-javelin",war_factory:"thumb-wf",barracks:"thumb-br",bank:"thumb-bank",pillbox_bunker:"thumb-pb",command_center:"thumb-cc",hacker:"thumb-hacker"};for(const[n,i]of Object.entries(t)){const s=document.getElementById(i);s&&e[n]&&(s.src=e[n])}}_renderFactoryUpgrades(e,o){for(const pair of [["t64",this.btnFactoryUpgradeT64],["t80",this.btnFactoryUpgradeT80]]){const line=pair[0],btn=pair[1];if(!btn)continue;const list=e.units.filter(u=>u.alive&&u.team==="player"&&!u.botTag&&u.isT64&&(line==="t80"?!!u.isT80:!u.isT80)&&typeof e.getUnitUpgrade==="function"&&e.getUnitUpgrade(u));if(!list.length){rt(btn,!1);continue}let total=0;for(const u of list)total+=e.getUnitUpgrade(u).cost;btn.disabled=Q.paused||Q.ended||o<total,btn.textContent="⬆ Покращити "+(line==="t80"?"Т-80БВ":"Т-64")+" ("+list.length+" шт.) · $"+total.toLocaleString("uk-UA"),rt(btn,!0)}}
_minimapClientToWorld(e,t){const n=this.minimapCanvas.getBoundingClientRect(),i=Math.max(0,Math.min(1,(e-n.left)/n.width)),s=Math.max(0,Math.min(1,(t-n.top)/n.height));return{x:i*jt-ht,z:s*jt-ht}}_showBuildingDescription(e){this.inspectedBuildCard=e;const t=vv[e];if(!t){rt(this.elBldgDescBox,!1);return}this.elBldgDescTitle.textContent=t.title,this.elBldgDescStats.textContent=t.stats,this.elBldgDescText.textContent=t.text,rt(this.elBldgDescBox,!0)}_bindEvents(){this.minimapCanvas.addEventListener("pointerdown",t=>{t.stopPropagation();const n=this._minimapClientToWorld(t.clientX,t.clientY);t.button===0?(this.minimapDragging=!0,this.callbacks.onMinimapJump(n.x,n.z)):t.button===2&&this.callbacks.onMinimapOrder(n.x,n.z)}),window.addEventListener("pointermove",t=>{if(this.minimapDragging){const n=this._minimapClientToWorld(t.clientX,t.clientY);this.callbacks.onMinimapJump(n.x,n.z)}}),window.addEventListener("pointerup",()=>{this.minimapDragging=!1}),this.minimapCanvas.addEventListener("contextmenu",t=>t.preventDefault()),this.btnAttackMove.addEventListener("click",()=>this.callbacks.onToggleAttackMove()),this.btnStop.addEventListener("click",()=>this.callbacks.onStopUnits()),this.btnInspect.addEventListener("click",()=>this.callbacks.onToggleInspect()),this.btnInspectExit&&this.btnInspectExit.addEventListener("click",()=>this.callbacks.onToggleInspect()),this.btnPlacementCancel&&this.btnPlacementCancel.addEventListener("click",()=>this.callbacks.onCancelPlacement()),this.btnBuildT64bv&&this.btnBuildT64bv.addEventListener("click",()=>this.callbacks.onBuildTank("t64bv")),this.btnT64Research&&this.btnT64Research.addEventListener("click",()=>this.callbacks.onT64Research()),this.btnBuildT80bv&&this.btnBuildT80bv.addEventListener("click",()=>this.callbacks.onBuildTank("t80bv")),this.btnT80Boost&&this.btnT80Boost.addEventListener("click",()=>this.callbacks.onT80Breakthrough()),this.btnBuildBulat&&this.btnBuildBulat.addEventListener("click",()=>this.callbacks.onBuildTank("bulat")),this.btnT64Ammo&&this.btnT64Ammo.addEventListener("click",()=>this.callbacks.onToggleT64Ammo()),this.btnT64Smoke&&this.btnT64Smoke.addEventListener("click",()=>this.callbacks.onTriggerT64Smoke()),this.btnBuildCrane.addEventListener("click",()=>this.callbacks.onBuildCrane()),this.btnBuildAkm&&this.btnBuildAkm.addEventListener("click",()=>this.callbacks.onBuildInfantry("akm")),this.btnBuildPkm&&this.btnBuildPkm.addEventListener("click",()=>this.callbacks.onBuildInfantry("pkm")),this.btnBuildRpg7&&this.btnBuildRpg7.addEventListener("click",()=>this.callbacks.onBuildInfantry("rpg7")),this.btnBuildJavelin&&this.btnBuildJavelin.addEventListener("click",()=>this.callbacks.onBuildInfantry("javelin")),this.btnBuildHacker&&this.btnBuildHacker.addEventListener("click",()=>this.callbacks.onBuildInfantry("hacker")),this.btnRpgAmmo&&this.btnRpgAmmo.addEventListener("click",()=>this.callbacks.onToggleRpgAmmo()),this.btnBankLoan.addEventListener("click",()=>this.callbacks.onBankLoan()),this.btnBankUpgrade&&this.btnBankUpgrade.addEventListener("click",()=>this.callbacks.onBankUpgrade()),this.btnUnitUpgrade&&this.btnUnitUpgrade.addEventListener("click",()=>this.callbacks.onUnitUpgrade()),this.btnFactoryUpgradeT64&&this.btnFactoryUpgradeT64.addEventListener("click",()=>this.callbacks.onUnitUpgrade("t64")),this.btnFactoryUpgradeT80&&this.btnFactoryUpgradeT80.addEventListener("click",()=>this.callbacks.onUnitUpgrade("t80")),this.btnSellBuilding&&this.btnSellBuilding.addEventListener("click",()=>this.callbacks.onRequestSellBuilding()),this.btnSellConfirm&&this.btnSellConfirm.addEventListener("click",()=>{this.pendingSellBuilding&&this.callbacks.onConfirmSellBuilding(this.pendingSellBuilding),this.hideSellModal()}),this.btnSellCancel&&this.btnSellCancel.addEventListener("click",()=>this.hideSellModal()),this.elSellModal&&this.elSellModal.addEventListener("click",t=>{t.target===this.elSellModal&&this.hideSellModal()});for(const t of[this.btnPlaceWF,this.btnPlaceBR,this.btnPlaceBank,this.btnPlacePB,this.btnPlaceCC])t.addEventListener("click",()=>{const n=t.dataset.type;this._showBuildingDescription(n),this.callbacks.onStartPlacement(n)});this.btnInfo.addEventListener("click",()=>{this.infoPanel.hidden=!this.infoPanel.hidden;this.btnInfo.setAttribute("aria-expanded",String(!this.infoPanel.hidden))}),window.addEventListener("pointerdown",e=>{if(!this.infoPanel.hidden&&!e.target.closest("#info-wrap")){this.infoPanel.hidden=!0;this.btnInfo.setAttribute("aria-expanded","false")}}),["attack","defense"].forEach(mode=>document.getElementById("stance-"+mode).addEventListener("click",()=>{if(!Q.ready||Q.paused||Q.ended)return;Q.armyStance=mode;if(mode==="attack"){cancelTactical();Q.guardZone=null;Q.guardFocus=null;guardCircle.visible=!1;for(const u of we.units)u.guardZone=null}else{beginDefensePlacement()}if(mode==="defense")for(const u of we.units)if(u.alive&&u.team==="player"&&!u.isCrane&&!u.forcedTarget){u.attackMove=!1;u.attackMoveDest=null;u.patrolPoints=null;u.guardZone=null;u.target=null;if(u.guardAnchor)u.path=[];u.guardAnchor=null}})),document.getElementById("stance-patrol").addEventListener("click",()=>{const u=we.getSelectedPlayerUnits().filter(x=>!x.isCrane);if(u.length===1&&we.getSelectedPlayerUnits().length===1&&!Q.paused&&!Q.ended)beginPatrol(u[0])}),document.getElementById("voice-enabled").addEventListener("change",e=>{He.voiceEnabled=e.target.checked;if(!He.voiceEnabled&&He.voiceAudio&&!He.voiceAudioIsAlert)He.voiceAudio.pause()}),document.getElementById("alert-enabled").addEventListener("change",e=>{He.alertEnabled=e.target.checked;if(!He.alertEnabled&&He.voiceAudio&&He.voiceAudioIsAlert)He.voiceAudio.pause()}),this.btnMute.addEventListener("click",()=>{const t=this.callbacks.onToggleMute();this.btnMute.textContent=t?"🔇 Тихо":"🔊 Звук",this.btnMute.classList.toggle("muted",t)}),this.btnMenuToggle&&this.elMenuDropdown&&(this.btnMenuToggle.addEventListener("click",t=>{t.stopPropagation(),this.setMenuOpen(!this.menuOpen)}),window.addEventListener("pointerdown",t=>{this.menuOpen&&!t.target.closest("#left-menu-wrap")&&this.setMenuOpen(!1)})),this.btnPause.addEventListener("click",()=>{this.callbacks.onTogglePause()}),this.btnRestart.addEventListener("click",()=>{this.setMenuOpen(!1),this.callbacks.onRestart()}),this.btnHideAllUi&&this.btnHideAllUi.addEventListener("click",()=>{this.allHudHidden=!this.allHudHidden,document.body.classList.toggle("hide-all-hud",this.allHudHidden),this.btnHideAllUi.textContent=this.allHudHidden?"👁 Показати меню":"👁 Сховати все меню",this.setMenuOpen(!1)}),this.btnEndRestart.addEventListener("click",()=>this.callbacks.onRestart()),this.btnEndBack&&this.btnEndBack.addEventListener("click",()=>{this.setEndgameRematch&&this.setEndgameRematch(""),this.callbacks.onExitToMenu&&this.callbacks.onExitToMenu()}),this.btnExitMenu&&this.btnExitMenu.addEventListener("click",()=>{this.setMenuOpen(!1),this.callbacks.onExitToMenu&&this.callbacks.onExitToMenu()}),this.elAidAmounts&&this.elAidAmounts.forEach(btn=>btn.addEventListener("click",()=>{const w=this.elAidTarget&&this.elAidTarget.value;w&&this.callbacks.onAid&&this.callbacks.onAid(w,Number(btn.dataset.aidAmount))})),document.querySelectorAll("[data-tooltip]").forEach(t=>{t.addEventListener("pointerenter",()=>{this._scheduleTooltip(t.dataset.tooltip,t)}),t.addEventListener("pointerleave",()=>{this._hideTooltip()}),t.addEventListener("pointerdown",()=>{this._hideTooltip()})});const e=document.querySelector(".center-block");e&&(e.addEventListener("pointerenter",()=>{this._currentSelectedTooltipKey&&this._scheduleTooltip(this._currentSelectedTooltipKey,e)}),e.addEventListener("pointerleave",()=>this._hideTooltip()))}_scheduleTooltip(e,t){this._hideTooltip();const n=xv[e];!n||!this.elTooltip||(this._tooltipTimer=window.setTimeout(()=>{this.elTtTitle.textContent=n.title,this.elTtCostTime.textContent=n.costTime,this.elTtWeapon.textContent=n.weapon,this.elTtCombat.textContent=n.combat,this.elTtGood.textContent=n.good,this.elTtWeak.textContent=n.weak,rt(this.elTooltip,!0);const i=t.getBoundingClientRect(),s=this.elTooltip.offsetWidth||312,r=this.elTooltip.offsetHeight||150,o=Math.max(10,Math.min(window.innerWidth-s-10,i.left+i.width*.5-s*.5)),l=Math.max(10,i.top-r-10);this.elTooltip.style.left=`${Math.round(o)}px`,this.elTooltip.style.top=`${Math.round(l)}px`},420))}_hideTooltip(){this._tooltipTimer&&(clearTimeout(this._tooltipTimer),this._tooltipTimer=null),rt(this.elTooltip,!1)}setInspectBanner(e){this.elInspectBanner&&(e?(this.elInspectName.textContent=e.name,rt(this.elInspectBanner,!0),this.btnInspect.classList.add("armed-inspect")):(rt(this.elInspectBanner,!1),this.btnInspect.classList.remove("armed-inspect")))}setPlacementBanner(e){if(this.elPlacementBanner){e&&Tn[e]?(this.elPlacementName.textContent=`${Tn[e].label} ($${Tn[e].cost})`,rt(this.elPlacementBanner,!0)):rt(this.elPlacementBanner,!1);for(const t of[this.btnPlaceWF,this.btnPlaceBR,this.btnPlaceBank,this.btnPlacePB,this.btnPlaceCC])t.classList.toggle("active",t.dataset.type===e)}}_updateAllyAid(n,p,_,m,e){if(!this.elAidPanel||!this.elAidTarget)return;const bankSel=!!(p&&_.length===1&&m&&m.type==="bank"&&!m.isUnderConstruction&&m.team==="player");rt(this.elAidPanel,bankSel);const sel=this.elAidTarget,agents=[...(battleNet.aiAgents?battleNet.aiAgents():[])].filter(a=>a.team==="player"&&a.botTag),cur=sel.value;sel.replaceChildren();if(!agents.length){const o=document.createElement("option");o.value="";o.textContent="— немає союзників —";sel.append(o);sel.disabled=!0}else{sel.disabled=!1;for(const a of agents){const o=document.createElement("option");o.value=a.botTag;o.textContent=(a.name||"Союзник")+" · $"+Math.floor(n.economy[a.botTag]||0).toLocaleString("uk-UA");sel.append(o)}sel.value=agents.some(a=>a.botTag===cur)?cur:agents[0].botTag}if(this.elAidList)this.elAidList.textContent=agents.length?("Кошти союзників: "+agents.map(a=>(a.name||"Союзник")+" — $"+Math.floor(n.economy[a.botTag]||0).toLocaleString("uk-UA")+" · надано "+Math.round(((n.aidGiven&&n.aidGiven[a.botTag])||0)/1000)+" тис.").join(" · ")):"Союзників немає";const total=Object.values(n.aidGiven||{}).reduce((s,v)=>s+v,0);if(this.elAidTotal)this.elAidTotal.textContent="Разом надано допомоги: "+(total>=1000?Math.round(total/1000)+" тис. $":Math.round(total)+" $");for(const btn of this.elAidAmounts||[])btn.disabled=e.paused||e.ended||!sel.value||n.economy.player<Number(btn.dataset.aidAmount)}setPausedUI(e){this.btnPause.textContent=e?"▶ Продовжити":"⏸ Пауза",this.btnPause.classList.toggle("active",e)}setMenuOpen(e){this.menuOpen=e,rt(this.elMenuDropdown,e),this.btnMenuToggle&&this.btnMenuToggle.classList.toggle("open",e)}setAttackMoveActive(e){this.btnAttackMove.classList.toggle("armed",e)}showEndGame(e,t,n,rows){try{strategRememberSnapshot()}catch{}rt(this.elEndModal,!0),this.elEndTitle.textContent=e?"ПЕРЕМОГА!":"ПОРАЗКА",this.elEndTitle.className=e?"endgame-title victory":"endgame-title defeat",this.elEndDesc.textContent=e?"Усі бази ворога знищено. Стратегічний район під контролем ЗСУ!":"Усі ваші споруди знищено. Перегрупуйте сили та спробуйте ще раз.";const i=Math.floor(n/60),s=Math.floor(n%60).toString().padStart(2,"0"),tstr=i+":"+s;const R=rows&&rows.length?rows:(window.__steppeMatchRows?window.__steppeMatchRows():[]);this.elEndStats.innerHTML=buildEndStatsTable(R,tstr);try{window.dispatchEvent(new CustomEvent("steppe-match-over",{detail:{won:!!e,time:n,rows:R}}))}catch{}}hideEndGame(){rt(this.elEndModal,!1)}setEndgameRematch(e){if(this.elEndRematch){this.elEndRematch.textContent=e||"",this.elEndRematch.style.display=e?"block":"none"}}showSellModal(e,t,n){this.pendingSellBuilding=e,this.elSellDesc.textContent=`Ви дійсно хочете продати «${e.name}»? Вам повернуть половину вартості (+$${t.toLocaleString("uk-UA")}).`,this.btnSellConfirm.textContent=`✓ Продати (+$${t.toLocaleString("uk-UA")})`,rt(this.elSellWarn,n),rt(this.elSellModal,!0)}hideSellModal(){this.pendingSellBuilding=null,rt(this.elSellModal,!1)}update(e,{unitManager:t,buildingManager:n,rtsCamera:i,attackMoveMode:s,placementType:r}){if(this._fpsAccum+=e,this._fpsFrames++,this._fpsAccum>=.4){const M=Math.round(this._fpsFrames/this._fpsAccum);this.elFps.textContent=`${M} FPS`,this._fpsAccum=0,this._fpsFrames=0}const o=Math.floor(n.economy.player);this.elMoney.textContent=`$${o.toLocaleString("uk-UA")}`;const c=!!n.getCommandCenter("player"),h=(c?18:0)+n.buildings.filter(M=>M.alive&&!M.isUnderConstruction&&M.team==="player"&&M.type==="bank").length*(BANK_LEVELS[n.bankLevel?.player??0]?.income??2);this.elIncome.textContent=`+$${h}/с`;const u=t.units.filter(M=>M.alive&&M.team==="player"&&(M.kind==="tank"||M.kind==="t64bv"||M.kind==="t80bv"||M.kind==="bulat")).length,d=t.units.filter(M=>M.alive&&M.team==="player"&&M.isInfantry).length,f=t.units.filter(M=>M.alive&&M.team==="player"&&M.isCrane).length;this.elArmyCount.textContent=`Танки: ${u} · Піхота: ${d} · Крани: ${f}`;const ownBuildings=n.buildings.filter(b=>b.alive&&b.team==="player"),ownUnits=t.units.filter(x=>x.alive&&x.team==="player"),buildingTypes=[["command_center","Штаб"],["war_factory","Завод"],["barracks","Казарма"],["bank","Банк"],["pillbox_bunker","ДОТ"]],unitTypes=[["t64bv","Т-64"],["t80bv","Т-80БВ"],["bulat","Булат"],["crane","Кран"],["akm","АКМ"],["pkm","ПКМ"],["rpg7","РПГ-7"],["javelin","Javelin"]];this.infoBuildings.textContent=buildingTypes.map(([type,label])=>{const ready=ownBuildings.filter(b=>b.type===type&&!b.isUnderConstruction).length,building=ownBuildings.filter(b=>b.type===type&&b.isUnderConstruction).length;return ready||building?`${label}: ${ready}${building?` (+${building} будується)`:""}`:null}).filter(Boolean).join(" · ")||"Немає будівель";this.infoUnits.textContent=unitTypes.map(([type,label])=>{const count=ownUnits.filter(u=>u.kind===type).length;return count?`${label}: ${count}`:null}).filter(Boolean).join(" · ")||"Немає підрозділів";const waiting=ownBuildings.reduce((sum,b)=>sum+(b.type==="command_center"?b.queue:b.type==="war_factory"||b.type==="barracks"?b.queueList.length:0),0);this.infoQueues.textContent=`У чергах: ${waiting}`;const g=t.getSelectedPlayerUnits(),_=n.getSelectedBuildings(),m=_[0]||null,p=g.length>0||_.length>0;rt(document.getElementById("army-stance"),g.some(u=>!u.isCrane));for(const mode of ["attack","defense"]){const b=document.getElementById("stance-"+mode);const active=mode==="defense"?Q.armyStance==="defense"&&(Q.tacticalMode==="defense"||g.some(u=>!u.isCrane)&&g.filter(u=>!u.isCrane).every(u=>!!u.guardZone)):Q.armyStance===mode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))}document.getElementById("stance-patrol").disabled=g.length!==1||g[0].isCrane;document.getElementById("stance-patrol").classList.toggle("active",Q.tacticalMode==="patrol");if(rt(this.btnBankLoan,p&&_.length===1&&m&&m.type==="bank"&&!m.isUnderConstruction),this.btnBankLoan.disabled=Q.paused||Q.ended||n.loanCooldown.player>0,this.btnBankLoan.textContent=n.loanCooldown.player>0?`Кредит $3000 · ${Math.floor(Math.ceil(n.loanCooldown.player)/60)}:${String(Math.ceil(n.loanCooldown.player)%60).padStart(2,"0")}`:"Взяти кредит +$3000",this.btnBankUpgrade&&(()=>{const bankSel=!!(p&&_.length===1&&m&&m.type==="bank"&&!m.isUnderConstruction);if(rt(this.btnBankUpgrade,bankSel),!bankSel)return;const lv=n.bankLevel?.player??0,rs=n.bankResearch?.player||null;if(rs){const sec=Math.ceil(rs.remaining);this.btnBankUpgrade.disabled=!0,this.btnBankUpgrade.textContent=`🏦 Покращення банку: рівень ${rs.level} · ${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`}else if(lv>=5)this.btnBankUpgrade.disabled=!0,this.btnBankUpgrade.textContent="🏦 Банк: максимальний рівень (5/5)";else{const sp=BANK_LEVELS[lv+1];this.btnBankUpgrade.disabled=Q.paused||Q.ended||n.economy.player<sp.cost,this.btnBankUpgrade.textContent=`🏦 Покращити банк (+$${sp.income}/с) · $${sp.cost.toLocaleString("uk-UA")} · 5:00`}})(),this._updateAllyAid&&this._updateAllyAid(n,p,_,m,Q),rt(this.elSelectionDock,p),rt(this.elTopRightBar,!0),this.setAttackMoveActive(s),this.setPlacementBanner(r),p||(this._currentSelectedTooltipKey=null,this._hideTooltip()),p){const M=g.filter(A=>A.isCrane),T=g.filter(A=>!A.isCrane),x=_.filter(A=>A.type==="war_factory"&&!A.isUnderConstruction),C=_.filter(A=>A.type==="command_center"&&!A.isUnderConstruction),R=_.filter(A=>A.type==="barracks"&&!A.isUnderConstruction),S=C.length>0,P=x.length>0,y=R.length>0,v=!m&&M.length>0&&T.length===0;if(rt(this.elModeRada,S),rt(this.elModeTank,P),rt(this.elModeBarracks,y),rt(this.elModeCrane,v),v||(rt(this.elBldgDescBox,!1),this.inspectedBuildCard=null),S){const A=C.reduce((B,U)=>B+U.queue,0),D=C.length*ai,L=Math.max(...C.map(B=>B.buildProgress));this.btnBuildCrane.disabled=o<ol||A>=D,this.elCraneQueue.textContent=A>0?`×${A}/${D}`:"",this.elCraneQueue.classList.toggle("visible",A>0),this.elCraneProgress.style.width=`${Math.round(L*100)}%`}else if(P){const A=x.reduce((z,W)=>z+W.queueList.length,0),D=x.length*ai,L=x.find(z=>z.queueList.length>0)||x[0],B=L.queueList[0]||null,U=`${Math.round(L.buildProgress*100)}%`;this.btnBuildT64bv&&(this.btnBuildT64bv.disabled=o<T64_LEVELS[n.t64TechLevel].cost||A>=D),this.btnBuildBulat&&(this.btnBuildBulat.disabled=o<Ci.bulat.cost||A>=D),this.btnBuildT80bv&&(this.btnBuildT80bv.disabled=o<Ci.t80bv.cost||A>=D),this.elT64bvProgress&&(this.elT64bvProgress.style.width=B&&/^t64l[0-5]$/.test(B)?U:"0%"),this.elBulatProgress&&(this.elBulatProgress.style.width=B==="bulat"?U:"0%"),this.elT80bvProgress&&(this.elT80bvProgress.style.width=B==="t80bv"?U:"0%"),this.btnBuildT64bv&&(this.btnBuildT64bv.dataset.tooltip="t64l"+n.t64TechLevel,this.btnBuildT64bv.querySelector(".bldg-card-name").textContent=T64_LEVELS[n.t64TechLevel].name+" · "+n.t64TechLevel,this.btnBuildT64bv.querySelector(".bldg-card-cost").textContent="$"+T64_LEVELS[n.t64TechLevel].cost+" • "+T64_LEVELS[n.t64TechLevel].buildTime+"с",this.btnBuildT64bv.querySelector(".bldg-card-mini").textContent="♥ "+T64_LEVELS[n.t64TechLevel].hp+" • 💥 "+T64_LEVELS[n.t64TechLevel].damage,this.cardThumbnails&&this.btnBuildT64bv.querySelector("img").getAttribute("src")!==this.cardThumbnails[n.t64TechLevel<3?"t64"+n.t64TechLevel:n.t64TechLevel>=4?"bulat":"t64bv"]&&(this.btnBuildT64bv.querySelector("img").src=this.cardThumbnails[n.t64TechLevel<3?"t64"+n.t64TechLevel:n.t64TechLevel>=4?"bulat":"t64bv"])),this.btnT64Research&&(this.btnT64Research.disabled=!!n.t64Research||n.t64TechLevel>=5||o<T64_LEVELS[Math.min(5,n.t64TechLevel+1)].researchCost,this.btnT64Research.textContent=n.t64Research?"🔬 Рівень "+n.t64Research.level+" · "+Math.ceil(n.t64Research.remaining)+"с":n.t64TechLevel>=5?"✓ Т-64: максимальний рівень":"🔬 Дослідити "+T64_LEVELS[n.t64TechLevel+1].name+" · $"+T64_LEVELS[n.t64TechLevel+1].researchCost+" · "+T64_LEVELS[n.t64TechLevel+1].researchTime+"с"),this.btnFactoryUpgradeT64&&this._renderFactoryUpgrades(t,o),this.elBuildQueue.textContent=A>0?`У черзі: ×${A}/${D}`:"",this.elBuildQueue.classList.toggle("visible",A>0)}else if(y){const A=R.reduce((z,W)=>z+W.queueList.length,0),D=R.length*ai,L=R.find(z=>z.queueList.length>0)||R[0],B=L.queueList[0]||null,U=`${Math.round(L.buildProgress*100)}%`;this.btnBuildAkm&&(this.btnBuildAkm.disabled=o<Pi.akm.cost||A>=D),this.btnBuildPkm&&(this.btnBuildPkm.disabled=o<Pi.pkm.cost||A>=D),this.btnBuildRpg7&&(this.btnBuildRpg7.disabled=o<Pi.rpg7.cost||A>=D),this.btnBuildJavelin&&(this.btnBuildJavelin.disabled=o<Pi.javelin.cost||A>=D||n.countJavelin("player")>=20),this.btnBuildHacker&&(this.btnBuildHacker.disabled=o<Pi.hacker.cost||A>=D||n.countHacker("player")>=5),this.elAkmProgress&&(this.elAkmProgress.style.width=B==="akm"?U:"0%"),this.elPkmProgress&&(this.elPkmProgress.style.width=B==="pkm"?U:"0%"),this.elRpg7Progress&&(this.elRpg7Progress.style.width=B==="rpg7"?U:"0%"),this.elJavelinProgress&&(this.elJavelinProgress.style.width=B==="javelin"?U:"0%"),this.elHackerProgress&&(this.elHackerProgress.style.width=B==="hacker"?U:"0%"),this.elJavelinQueue.textContent=`Javelin: ${n.countJavelin("player")}/20 · Хакери: ${n.countHacker("player")}/5`+(A>0?` · Черга: ${A}/${D}`:""),this.elJavelinQueue.classList.add("visible")}else v&&(this.btnPlaceWF.disabled=o<Tn.war_factory.cost,this.btnPlaceBR.disabled=o<Tn.barracks.cost,this.btnPlaceBank.disabled=o<Tn.bank.cost||n.buildings.some(b=>b.alive&&b.team==="player"&&b.type==="bank"),this.btnPlacePB.disabled=o<Tn.pillbox_bunker.cost,this.btnPlaceCC.disabled=o<Tn.command_center.cost||n.buildings.some(b=>b.alive&&b.team==="player"&&b.type==="command_center"));if(g.length>0){this._currentSelectedTooltipKey=g[0].t64Level!=null?"t64l"+g[0].t64Level:g[0].kind,rt(this.btnSellBuilding,!1),rt(this.elOrderButtonsRow,!0);const A=g.filter(L=>L.kind==="rpg7");if(rt(this.btnRpgAmmo,A.length>0),A.length>0&&this.btnRpgAmmo){const L=A[0].rpgAmmoMode==="thermobaric";this.btnRpgAmmo.classList.toggle("thermo",L),this.btnRpgAmmo.textContent=L?"🔥 Боєприпас: ТБГ-7В (Термобар) • Клік → ПГ-7В":"💥 Боєприпас: ПГ-7В (Бронебійний) • Клік → ТБГ-7В"}const D=g.filter(L=>L.isT64),t80=g.filter(L=>L.isT80);if(this.btnT80Boost){rt(this.btnT80Boost,t80.length>0);const ready=t80.some(L=>L.breakthroughCooldown<=0&&t80Open(L,t.terrain.navGrid)),active=t80.some(L=>L.breakthroughTimer>0);this.btnT80Boost.disabled=!ready;this.btnT80Boost.textContent=active?"⚡ Прорив активний":"⚡ Стрімкий прорив"}if(rt(this.elT64AbilitiesRow,D.some(U=>U.t64Level==null||U.t64Level>=2)),rt(this.btnT64Ammo,D.some(U=>U.t64Level==null||U.t64Level>=2)),rt(this.btnT64Smoke,D.some(U=>U.t64Level==null||U.t64Level>=2)),D.length>0){const L=D[0].t64AmmoMode==="kombat",B=D.some(U=>U.isBulat);if(this.btnT64Ammo&&(this.btnT64Ammo.classList.toggle("kombat",L),this.btnT64Ammo.textContent=L?B?"🚀 ПТКР «Комбат-М» (38м)":D.every(U=>U.t64Level===2)?"🚀 ПТКР «Кобра» (35м)":"🚀 ПТКР «Комбат» (35м)":B?"💥 КБА-3 → 🚀 Комбат-М":D.every(U=>U.t64Level===2)?"💥 БПС 125мм → 🚀 Кобра":"💥 БПС 125мм → 🚀 Комбат"),this.btnT64Smoke){const U=D.filter(O=>O.smokeCooldown<=0).length,z=Math.max(...D.map(O=>O.overdriveTimer||0)),W=Math.ceil(Math.min(...D.map(O=>O.smokeCooldown)));this.btnT64Smoke.disabled=U===0,this.btnT64Smoke.classList.toggle("overdrive",z>0),z>0?this.btnT64Smoke.textContent=`🔥 Форсаж (${Math.ceil(z)}с)`:U>0?this.btnT64Smoke.textContent=B?"🔥 Форсаж + Туча":"💨 Залп «Туча»":this.btnT64Smoke.textContent=B?`🔥 КД (${W}с)`:`💨 Туча (${W}с)`}}if(this.btnAttackMove.disabled=T.length===0,this.btnAttackMove.textContent=g.length>0&&g.every(U=>U.isHacker)?"💻 Взлом / Hack [E]":"⚔ Атака [E]",this.btnStop.disabled=!1,this.btnInspect.disabled=!1,this.elSelHpWrap.style.display="block",g.length===1){const L=g[0];if(this.elSelTitle.textContent=L.name,L.isCrane){const B=L.buildTarget?`Будує: ${L.buildTarget.name} (${Math.round(L.buildTarget.constructProgress*100)}%)`:L.repairTarget?`Ремонтує: ${L.repairTarget.name} (${Math.round(L.repairTarget.hp/L.repairTarget.maxHp*100)}%)`:"Авторемонт будівель активний • Обери будівлю справа";this.elSelSubtitle.textContent=`HP: ${Math.ceil(L.hp)}/${L.maxHp} • ${B}`}else if(L.isInfantry)if(L.kind==="rpg7"){const B=L.inCover?" • 🛡 В укритті (+40%)":"",U=L.rpgAmmoMode==="thermobaric"?"🔥 ТБГ-7В":"💥 ПГ-7В";this.elSelSubtitle.textContent=`♥ ${Math.ceil(L.hp)}/${L.maxHp} HP • ${U}${B}`}else L.kind==="pkm"?this.elSelSubtitle.textContent=`♥ ${Math.ceil(L.hp)}/${L.maxHp} HP • ПКМ 7.62 (лягає на сошки при стрільбі)`:L.kind==="akm"?this.elSelSubtitle.textContent=`♥ ${Math.ceil(L.hp)}/${L.maxHp} HP • АКМ 7.62 • 💥 16`:this.elSelSubtitle.textContent=`♥ ${Math.ceil(L.hp)}/${L.maxHp} HP • 💥 180 (Top-Attack) • Дальність 29.5 м`;else if(L.isT64&&L.t64Level!=null&&L.t64Level<2){this.elSelSubtitle.textContent=`♥ ${Math.ceil(L.hp)}/${L.maxHp} HP • ${L.t64Level===0?"115":"125"}мм гармата`}else if(L.isT64){const B=L.isBulat?"Ніж":"ДЗ",U=L.t64AmmoMode==="kombat"?L.isBulat?"🚀 Комбат-М (38м)":L.t64Level===2?"🚀 Кобра (35м)":"🚀 Комбат (35м)":L.isBulat?"💥 КБА-3 125мм":"💥 125мм БПС",z=L.overdriveTimer>0?` • 🔥 Форсаж (${Math.ceil(L.overdriveTimer)}с)`:L.inSmoke?" • 💨 У диму (+50%)":"";this.elSelSubtitle.textContent=`♥ ${Math.ceil(L.hp)}/${L.maxHp} • 🛡 ${B}: ${L.eraCharges}/${L.maxEraCharges} • ${U}${z}`}else this.elSelSubtitle.textContent=`HP: ${Math.ceil(L.hp)} / ${L.maxHp} • 120мм гармата`;this.elSelHpBar.style.width=`${Math.round(L.hp/L.maxHp*100)}%`}else{const L=g.reduce((O,$)=>O+$.hp,0),B=g.reduce((O,$)=>O+$.maxHp,0),U=g.every(O=>O.kind==="javelin"),z=g.every(O=>O.kind==="t64bv"),W=g.every(O=>O.kind==="bulat");this.elSelTitle.textContent=v?`Автокрани КТА-18 (${M.length})`:W?`Танки Т-64БМ «Булат» (${g.length})`:z?`Танки Т-64 (${g.length})`:U?`Оператори Javelin (${g.length})`:`Бойова група (${g.length} од.)`,this.elSelSubtitle.textContent=`Міцність: ${Math.round(L/B*100)}% • ПКМ — рух/атака`,this.elSelHpBar.style.width=`${Math.round(L/B*100)}%`}}else if(m){this._currentSelectedTooltipKey=m.type,rt(this.btnRpgAmmo,!1),rt(this.elT64AbilitiesRow,!1);const A=n.getSellRefund(m);if(rt(this.btnSellBuilding,_.length===1&&A>0),this.btnSellBuilding&&(this.btnSellBuilding.title=`Продати будівлю (+$${A})`),rt(this.elOrderButtonsRow,!1),_.length>1){const D=_.reduce((B,U)=>B+U.hp,0),L=_.reduce((B,U)=>B+U.maxHp,0);this.elSelHpWrap.style.display=D<L?"block":"none",this.elSelHpBar.style.width=`${Math.round(D/L*100)}%`,this.elSelTitle.textContent=`${m.name} (×${_.length})`,m.type==="war_factory"?this.elSelSubtitle.textContent=`Паралельне виробництво • Черга до ${_.length*ai} танків`:m.type==="command_center"?this.elSelSubtitle.textContent=`Паралельний випуск • Черга до ${_.length*ai} кранів`:this.elSelSubtitle.textContent=`Обрано ${_.length} споруд на екрані`}else this.elSelHpWrap.style.display=m.hp<m.maxHp?"block":"none",this.elSelTitle.textContent=m.name,m.isUnderConstruction?this.elSelSubtitle.textContent=`Будується: ${Math.round(m.constructProgress*100)}% • ♥ ${Math.ceil(m.hp)}/${m.maxHp} HP`:m.type==="command_center"?this.elSelSubtitle.textContent=`♥ ${Math.ceil(m.hp)} HP • 💥 20 (RWS) • Випускає: Автокран КТА-18`:m.type==="war_factory"?this.elSelSubtitle.textContent=`♥ ${Math.ceil(m.hp)} HP • Випускає: Т-64 / Т-80БВ`:m.type==="bank"?this.elSelSubtitle.textContent=(()=>{const lv=n.bankLevel?.player??0,rs=n.bankResearch?.player||null,sec=rs?Math.ceil(rs.remaining):0;return`♥ ${Math.ceil(m.hp)} HP • Дохід: +$${BANK_LEVELS[lv]?.income??2}/с • Рівень ${lv}/5`+(rs?` • ⏳ Покращення ${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`:"")})():m.type==="barracks"?this.elSelSubtitle.textContent=`♥ ${Math.ceil(m.hp)} HP • Випускає: АКМ / ПКМ / Javelin • Пост за мішками`:this.elSelSubtitle.textContent=`♥ ${Math.ceil(m.hp)} HP • 💥 34 • Оборона 360°`,this.elSelHpBar.style.width=`${Math.round(m.hp/m.maxHp*100)}%`}}rt(this.btnUnitUpgrade,!1);this._renderMinimap(t,n,i)}showHackerAlert(text){try{let el=document.getElementById("hacker-alert-banner");if(!el){el=document.createElement("div");el.id="hacker-alert-banner";el.style.cssText="position:fixed;top:14%;left:50%;transform:translateX(-50%);z-index:999;padding:10px 22px;border-radius:10px;background:rgba(160,20,16,.92);color:#fff;font:800 18px/1.3 system-ui;letter-spacing:.5px;box-shadow:0 6px 24px rgba(0,0,0,.45);transition:opacity .5s;opacity:0;pointer-events:none";document.body.appendChild(el)}el.textContent=text;el.style.opacity="1";clearTimeout(this._hackerAlertT);this._hackerAlertT=setTimeout(()=>{el.style.opacity="0"},3400)}catch{}}addAttackPing(x,z){this.attackPings.push({x,z,t:performance.now()});this.attackPings.length>12&&this.attackPings.shift();try{this.minimapCanvas.classList.add("minimap-alert"),clearTimeout(this._alertT),this._alertT=setTimeout(()=>this.minimapCanvas.classList.remove("minimap-alert"),4200)}catch{}}_renderMinimap(e,t,n){const i=this.minimapCtx,s=this.minimapCanvas.width,r=this.minimapCanvas.height;this.minimapBg?i.drawImage(this.minimapBg,0,0,s,r):(i.fillStyle="#2a3326",i.fillRect(0,0,s,r));const o=(c,h)=>({mx:(c+ht)/jt*s,my:(h+ht)/jt*r});for(const c of t.buildings){if(!c.alive)continue;const{mx:h,my:u}=o(c.x,c.z);i.fillStyle=c.isUnderConstruction?"#ffd700":armyPalette(c.botTag||c.team).primary,i.fillRect(h-4,u-4,8,8),i.strokeStyle=c.selected?"#ffd700":"rgba(0,0,0,0.75)",i.lineWidth=c.selected?1.8:1,i.strokeRect(h-4,u-4,8,8)}for(const c of e.units){if(!c.alive||c.isHacker)continue;const{mx:h,my:u}=o(c.x,c.z);i.beginPath(),i.arc(h,u,c.selected?3.3:2.5,0,Math.PI*2),i.fillStyle=c.isCrane?"#ffd700":c.isInfantry?armyHexLight(c.botTag||c.team):armyPalette(c.botTag||c.team).primary,i.fill(),c.selected&&(i.strokeStyle="#ffffff",i.lineWidth=1.2,i.stroke())}const now=performance.now();this.attackPings=this.attackPings.filter(p=>now-p.t<5200);for(const p of this.attackPings){const{mx:h,my:u}=o(p.x,p.z),age=(now-p.t)/5200,r=4+age*16;i.beginPath();i.arc(h,u,r,0,Math.PI*2);i.strokeStyle=`rgba(255,64,56,${((1-age)*.95).toFixed(3)})`;i.lineWidth=2.4;i.stroke();i.beginPath();i.arc(h,u,2.6,0,Math.PI*2);i.fillStyle="#ff4038";i.fill()}const l=n.getViewFrustumGroundQuad();l.length===4&&(i.beginPath(),l.forEach((c,h)=>{const{mx:u,my:d}=o(c.x,c.z);h===0?i.moveTo(u,d):i.lineTo(u,d)}),i.closePath(),i.strokeStyle="rgba(255, 255, 255, 0.88)",i.lineWidth=1.5,i.stroke())}}const Mv=document.getElementById("viewport"),ns=document.getElementById("selection-box"),Sv=document.getElementById("loading-overlay"),Sh=document.getElementById("loading-text"),Ht=new yu({antialias:!0,powerPreference:"high-performance"});Ht.setPixelRatio(Math.min(window.devicePixelRatio,2));Ht.setSize(window.innerWidth,window.innerHeight);Ht.toneMapping=hl;Ht.toneMappingExposure=1.08;Ht.outputColorSpace=ft;Ht.shadowMap.enabled=!0;Ht.shadowMap.type=Eh;Mv.appendChild(Ht.domElement);const cn=new Sl;cn.background=new Ce("#8ba5b5");cn.fog=new Ml("#8ba5b5",.0022);const Tv=new ha(Ht),bv=Tv.fromScene(new Tu,.04);cn.environment=bv.texture;cn.environmentIntensity=.62;const tn=new Il("#fff4dc",2.45);tn.position.set(-10,52,74);tn.castShadow=!0;tn.shadow.mapSize.set(2048,2048);tn.shadow.camera.near=10;tn.shadow.camera.far=210;tn.shadow.camera.left=-74;tn.shadow.camera.right=74;tn.shadow.camera.top=74;tn.shadow.camera.bottom=-74;tn.shadow.bias=-5e-4;tn.shadow.normalBias=.04;cn.add(tn);cn.add(tn.target);const Ev=new fu("#cde4f5","#585f3e",.58);cn.add(Ev);const sa=Jx(cn,Ht),dt=new Qx(Ht.domElement,da.x,da.z),He=new ev,qt=new sv(cn,He);typeof window!=="undefined"&&(window.__steppeCamera=dt);let we=null,it=null,Fl=null,Yt=null;const Q={ready:!1,paused:!1,ended:!1,matchTime:0,armyStance:"defense",guardZone:null,guardFocus:null,tacticalMode:null,patrolDraft:[],patrolUnit:null,attackMoveMode:!1,placementType:null,placementValid:!1,isRotatingPlacement:!1,placementAnchor:{x:0,z:0},placementYaw:Math.PI*.75,isBoxSelecting:!1,boxStart:{x:0,y:0},boxCurrent:{x:0,y:0},lastClickTime:0,lastClickedEntityId:-1};let ll={},Ot=null,wv=[];function ui(a){Ot&&(Ot.visible=!1,Ot=null),Q.placementType=a||null,Q.placementValid=!1,Q.isRotatingPlacement=!1,a&&ll[a]&&(Pn(!1),Ot=ll[a],Q.placementYaw=a==="supply_center"?Math.PI*.5:Math.PI*.75,Ot.rotation.y=Q.placementYaw,Ot.visible=!0,He.playSelect())}function $r(a,e,t=6.6){const n=new Rt,i=a.clone(!0),s=[];i.traverse(u=>{if(u.isMesh){u.castShadow=!1,u.receiveShadow=!1;const d=new ct({color:"#4eff76",transparent:!0,opacity:.46,depthWrite:!1});u.material=d,s.push(d)}}),n.add(i);const r=new ct({color:"#ffd700",transparent:!0,opacity:.92,side:zt,depthWrite:!1}),o=new de(new mi(.95,2.2).rotateX(-Math.PI/2),r);o.position.set(0,.32,t-.6);const l=new au;l.moveTo(0,1.55),l.lineTo(1.25,-.35),l.lineTo(-1.25,-.35),l.closePath();const c=new Rl(l);c.rotateX(Math.PI/2);const h=new de(c,r);return h.position.set(0,.34,t+.75),n.add(o,h),n.rotation.y=e,n.visible=!1,cn.add(n),wv.push(...s),n.userData.ghostMats=s,n.userData.arrowMat=r,n}function Pn(a){Q.attackMoveMode=a,Ht.domElement.classList.toggle("cursor-attack",a)}dt.shouldBlockKeyA=()=>Q.attackMoveMode;dt.shouldBlockQE=()=>Q.attackMoveMode||(we?we.getSelectedPlayerUnits().length>0:!1);function Wt(a,e){return new Promise((t,n)=>{a.load(e,i=>t(i.scene),void 0,()=>{console.warn("model load failed, using placeholder:",e);try{const g=new Rt,m=new de(new Tt(1.6,1.6,1.6),new At({color:"#7a8a96",roughness:.85}));g.add(m),t(g)}catch{try{t(new Rt)}catch{t({clone:()=>({traverse:()=>{},getObjectByName:()=>null,position:{set:()=>{}},rotation:{y:0},scale:{setScalar:()=>{}}})})}}})})}function Av(a){const n=new yu({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.setSize(180,124),n.toneMapping=hl,n.toneMappingExposure=1.15,n.outputColorSpace=ft;const i=new ha(n),s=i.fromScene(new Tu,.04).texture,r=new Sl;r.background=new Ce("#1c262e"),r.environment=s,r.environmentIntensity=.75;const o=new Il("#fff4de",2.4);o.position.set(10,16,12),r.add(o),r.add(new fu("#d4e8f8","#464d38",.65));const l=new kt(36,180/124,.2,120),c={};for(const[h,u]of Object.entries(a)){const d=u.clone(!0),f=new In().setFromObject(d),g=new w,_=new w;f.getCenter(g),f.getSize(_);const m=Math.max(_.x,_.y,_.z,1);r.add(d);const p=m*1.48;l.position.set(g.x+p*.78,g.y+p*.56,g.z+p*.82),l.lookAt(g.x,g.y*.85,g.z),n.render(r,l),c[h]=n.domElement.toDataURL("image/png"),r.remove(d)}return i.dispose(),n.dispose(),c}async function Rv(){try{const a=new px;Sh.textContent="Завантаження 3D-моделей (.glb)…";const[t,n,i,s,r,o,l,c,h,d,g,_,t80,bankModel,coalModel,oilModel,gasModel,hackerModel]=await Promise.all([Wt(a,"./models/t64bv_tank.glb?rev=20261214"),Wt(a,"./models/t64bm_bulat.glb?rev=20261214"),Wt(a,"./models/kta18_crane.glb?rev=20261214"),Wt(a,"./models/zsu_soldier.glb?rev=20261214"),Wt(a,"./models/javelin_atgm.glb?rev=20261214"),Wt(a,"./models/akm_rifle.glb?rev=20261214"),Wt(a,"./models/pkm_mg.glb?rev=20261214"),Wt(a,"./models/rpg7_launcher.glb?rev=20261214"),Wt(a,"./models/command_center.glb?rev=20261214"),Wt(a,"./models/war_factory.glb?rev=20261214"),Wt(a,"./models/pillbox_bunker.glb?rev=20261214"),Wt(a,"./models/zsu_barracks.glb?rev=20261214"),Wt(a,"./models/t80bv-concept.glb?rev=20261214"),Wt(a,"./models/ukraine-bank.glb?rev=20261214"),Wt(a,"./models/coal_mine.glb?rev=20261219"),Wt(a,"./models/oil_well.glb?rev=20261220"),Wt(a,"./models/gas_station.glb?rev=20261220"),Wt(a,"./models/hacker_laptop.glb?rev=20261221")]);window.__steppeHackerLaptop=hackerModel;const hackerTpl=(()=>{const T_=s.clone(!0);try{const arm=T_.getObjectByName("ForearmLeft")||T_.getObjectByName("ArmLeft");if(arm&&hackerModel){const lap=hackerModel.clone(!0);lap.name="HackerLaptop";["Antenna","AntennaMount","AntennaTip"].forEach(N_=>{const A_=lap.getObjectByName(N_);A_&&(A_.visible=!1)});const lid=lap.getObjectByName("LaptopLid");lid&&(lid.rotation.x=-Math.PI/2);lap.position.set(0,-0.03,0.03);lap.rotation.set(-Math.PI/2,0,0);lap.scale.setScalar(0.92);arm.add(lap);}}catch{}return T_})();const t640=makeT64Preview(t,0),t641=makeT64Preview(t,1),t642=makeT64Preview(t,2);we=new cv(cn,sa,qt,{tank:t,t64bv:t,t80bv:t80,t640,t641,t642,bulat:n,crane:i,soldier:s,javelin:r,akm:o,pkm:l,rpg7:c,hacker:hackerTpl},He),it=new gv(cn,sa,qt,{command_center:h,war_factory:d,pillbox_bunker:g,barracks:_,bank:bankModel,coal_mine:coalModel,oil_well:oilModel,gas_station:gasModel,hacker:hackerTpl,soldier:s,pkm:l,akm:o},He),Fl=new _v(we,it);it.unitManager=we;const m=(C,R)=>{const S=s.clone(!0),P=S.getObjectByName("Torso"),y=S.getObjectByName("ArmRight"),v=S.getObjectByName("ForearmRight"),A=S.getObjectByName("ArmLeft"),D=S.getObjectByName("ForearmLeft");if(R==="javelin"?(y&&y.rotation.set(-.8,.7,.1),v&&v.rotation.set(-1.5,0,0),A&&A.rotation.set(-.7,-.3,-.4),D&&D.rotation.set(-1.62,0,0)):R==="rpg7"?(y&&y.rotation.set(-1.16,.16,.48),v&&v.rotation.set(-.68,0,0),A&&A.rotation.set(-1.06,-.74,-.8),D&&D.rotation.set(-1.5,0,0)):R==="pkm"?(y&&y.rotation.set(0,.62,.24),v&&v.rotation.set(-1.8,0,0),A&&A.rotation.set(-1.04,-.42,-.4),D&&D.rotation.set(-.6,0,0)):(y&&y.rotation.set(0,.38,.72),v&&v.rotation.set(-1.9,0,0),A&&A.rotation.set(-1.04,-.1,-.56),D&&D.rotation.set(-.6,0,0)),P&&C){const L=C.clone(!0);R==="javelin"?(L.position.set(-.145,.545,.14),L.rotation.set(-.2,0,0)):R==="rpg7"?(L.position.set(-.08,.53,.22),L.rotation.set(-.04,.22,0)):R==="pkm"?(L.position.set(-.08,.34,.25),L.rotation.set(-.02,.24,0)):(L.position.set(-.07,.36,.24),L.rotation.set(-.02,.26,0)),P.add(L)}return S},p=m(o,"akm"),M=m(l,"pkm"),T=m(c,"rpg7"),x=m(r,"javelin");ll={war_factory:$r(d,Math.PI*.75,6.8),barracks:$r(_,Math.PI*.75,6.2),bank:$r(bankModel,Math.PI*.75,6.2),pillbox_bunker:$r(g,Math.PI*.75,4.2),command_center:$r(h,Math.PI*.75,7.2)},Yt=new yv({onMinimapJump:(C,R)=>dt.jumpTo(C,R),onMinimapOrder:(C,R)=>{if(Q.ended)return;const S=we.getSelectedPlayerUnits();S.length>0&&(we.issueMoveOrder(S,C,R,Q.attackMoveMode),qt.spawnOrderMarker(C,R,Q.attackMoveMode?"attack":"move"),He.playOrder(Q.attackMoveMode),Pn(!1))},onToggleAttackMove:()=>{we.getSelectedPlayerUnits().length>0&&(ui(null),Pn(!Q.attackMoveMode),He.playSelect())},onStopUnits:()=>{const C=we.getSelectedPlayerUnits();C.length>0&&(we.issueStopOrder(C),He.playOrder(!1)),Pn(!1),ui(null)},onBuildTank:(C="t64bv")=>{!Q.ended&&!Q.paused&&it.queueTank("player",C)&&He.playBuildStart()},onT64Research:()=>{!Q.ended&&!Q.paused&&it.startT64Research()&&He.playBuildStart()},onT80Breakthrough:()=>{if(Q.ended||Q.paused)return;let activated=!1;for(const C of we.getSelectedPlayerUnits())if(C.isT80&&C.breakthroughCooldown<=0&&t80Open(C,we.terrain.navGrid)){const B=t80BoostValues(C);C.breakthroughTimer=B.duration,C.breakthroughCooldown=B.cooldown,activated=!0}activated&&He.playSelect()},onToggleT64Ammo:()=>{const C=we.getSelectedPlayerUnits().filter(S=>S.isT64&&(S.t64Level==null||S.t64Level>=2));if(C.length===0)return;const R=C[0].t64AmmoMode==="bps"?"kombat":"bps";for(const S of C)S.t64AmmoMode=R;He.playSelect()},onTriggerT64Smoke:()=>{const C=we.getSelectedPlayerUnits().filter(S=>S.isT64&&(S.t64Level==null||S.t64Level>=2));let R=!1;for(const S of C)we.triggerTuchaSmoke(S)&&(R=!0);R&&He.playSelect()},onBuildCrane:()=>{!Q.ended&&!Q.paused&&it.queueCrane("player")&&He.playBuildStart()},onBuildInfantry:C=>{!Q.ended&&!Q.paused&&it.queueInfantry(C,"player")&&He.playBuildStart()},onToggleRpgAmmo:()=>{const C=we.getSelectedPlayerUnits().filter(S=>S.kind==="rpg7");if(C.length===0)return;const R=C[0].rpgAmmoMode==="heat"?"thermobaric":"heat";for(const S of C)S.rpgAmmoMode=R;He.playSelect()},onRequestSellBuilding:()=>{if(Q.ended)return;const C=it.getSelectedBuilding();if(!C||!C.alive)return;const R=it.getSellRefund(C);if(R<=0)return;const S=it.getAliveCount("player")<=1;He.playSelect(),Yt.showSellModal(C,R,S)},onConfirmSellBuilding:C=>{Q.ended||!C||!C.alive||it.sellBuilding(C)},onBankLoan:()=>{it.requestBankLoan()&&He.playSelect()},onBankUpgrade:()=>{!Q.ended&&!Q.paused&&it.startBankUpgrade()&&He.playBuildStart()},onUnitUpgrade:C=>{if(Q.ended||Q.paused||typeof C!=="string")return;const list=we.units.filter(u=>u.alive&&u.team==="player"&&!u.botTag&&u.isT64&&(C==="t80"?!!u.isT80:!u.isT80)&&we.getUnitUpgrade(u));if(!list.length)return;let total=0;for(const u of list)total+=we.getUnitUpgrade(u).cost;if(it.economy.player<total)return;it.economy.player-=total;for(const u of list){const sp=we.getUnitUpgrade(u);sp&&(sp.type==="t80"?we.applyT80Level(u,sp.nextLevel):we.applyT64Level(u,sp.nextLevel))}He.playBuildStart()},onStartPlacement:C=>{!Q.ended&&!Q.paused&&ui(Q.placementType===C?null:C)},onCancelPlacement:()=>ui(null),onToggleInspect:()=>Au(),onToggleMute:()=>He.toggleMute(),onTogglePause:()=>{Q.ended||(Q.paused=!Q.paused,Yt.setPausedUI(Q.paused),He.playSelect())},onResetCamera:()=>dt.resetAngle(),onRestart:()=>Th(),onAid:(e,t)=>it.aidTo(e,t),onExitToMenu:()=>{const L=window.__steppeMatchLaunch;window.__steppeMatchLaunch=null;if(L&&L.socket){try{L.socket.send(JSON.stringify({type:"leave"}))}catch{}try{L.socket.close()}catch{}}qt.clearAll(),we.clearAll(),it.clearAll(),Fl.reset(),Q.ended=!0,Q.guardZone=null,Q.armyStance="defense",Yt.setMenuOpen(!1),Yt.hideEndGame(),Yt.hideSellModal(),document.getElementById("start-menu").hidden=!1,window.dispatchEvent(new CustomEvent("steppe-exit"))}}),Yt.setMinimapBackground(sa.minimapCanvas),Yt.setCardThumbnails(Av({t64bv:t,t640,t641,t642,t80bv:t80,bulat:n,crane:i,akm:p,pkm:M,rpg7:T,javelin:x,war_factory:d,barracks:_,bank:bankModel,pillbox_bunker:g,command_center:h,hacker:hackerTpl,oil_well:oilModel,gas_station:gasModel,coal_mine:coalModel})),dt.onInspectChange=C=>{Yt.setInspectBanner(C)},new URLSearchParams(location.search).get("sync-diagnostics")==="1"&&new URLSearchParams(location.search).get("low-render")==="1"&&(window.__steppeNetNoRender=!0),installBattleNetwork({getUnits:()=>we,getBuildings:()=>it,getState:()=>Q,getAI:()=>Fl,getVfx:()=>qt,getAudio:()=>He,getHud:()=>Yt,getScene:()=>cn,makeVector:(x,y,z)=>new w(x,y,z),getSites:()=>({1:da,2:ci,3:thirdBaseSite}),mapSize:jt,constants:()=>({ai,ol,Pi,Ci,T64_LEVELS,T80_LEVELS,BANK_LEVELS,Tn}),isBoostOpen:u=>t80Open(u,we.terrain.navGrid)}),Cv(),Th(),Q.paused=!0,Yt.setPausedUI(!0),Q.ready=!0,Sv.classList.add("hidden"),new URLSearchParams(location.search).get("sync-diagnostics")==="1"&&(window.__localBattleDiagnostics=Object.freeze({snapshot:()=>captureLocalBattleForDiagnostics({units:we,buildings:it,state:Q,mapSize:jt}),commandsFor:team=>createDiagnosticCommandAdapter({units:we,buildings:it,state:Q,team,mapSize:jt}),camera:()=>dt,units:()=>we.units,buildings:()=>it.buildings,vfx:()=>qt,grant:(wallet,amount)=>{if(!wallet||!Number.isFinite(amount))return!1;it.economy[wallet]=(it.economy[wallet]||0)+amount;return!0}})),window.__steppeReady=!0,window.dispatchEvent(new Event("steppe-ready"))}catch(a){console.error("Initialization failed:",a),Sh.textContent=`Помилка ініціалізації: ${a.message}`,window.__steppeInitError=String(a&&a.message||a)}}window.addEventListener("steppe-start",e=>{if(!Q.ready)return;const muted=!e.detail.sound;He.voiceEnabled=e.detail.voices!==!1,He.alertEnabled=e.detail.alert!==!1,document.getElementById("voice-enabled").checked=He.voiceEnabled,document.getElementById("alert-enabled").checked=He.alertEnabled;He.muted!==muted&&He.toggleMute();Yt.btnMute.textContent=muted?"🔇 Тихо":"🔊 Звук",Yt.btnMute.classList.toggle("muted",muted);Th();window.__steppePreviewMode&&(Q.paused=!0,Yt.setPausedUI(!0))});function Th(){cancelTactical(),Q.guardZone=null,Q.guardFocus=null,guardCircle.visible=!1,Q.armyStance="defense",He.resetVoiceTimers(),qt.clearAll(),we.clearAll(),it.clearAll(),Fl.reset();const spawnTeam=(team,site,botTag)=>{const angle=Math.atan2(-site.x,-site.z),cs=Math.cos(angle),sn=Math.sin(angle),point=(x,z)=>({x:site.x+x*cs+z*sn,z:site.z-x*sn+z*cs});for(const [x,z] of [[-7,-18],[0,-20],[7,-18]]){const p=point(x,z);const u=we.spawnT64Level(team,p.x,p.z,angle,0);u&&(u.botTag=botTag||null)}{const p=point(-16,-14);const c=we.spawnCrane(team,p.x,p.z,angle);c&&(c.botTag=botTag||null)}};const armyBases=(battleNet.armyBases?battleNet.armyBases():null)||[{team:"player",site:battleNet.siteForTeam("player"),botTag:null},{team:"enemy",site:battleNet.siteForTeam("enemy"),botTag:null}];mstatReset();for(const b of armyBases){mstatTouch(b.team,b.botTag);it.spawnBase(b.team,b.site,b.botTag),spawnTeam(b.team,b.site,b.botTag)}if(armyBases.length>0)spawnCoalMines();Fl.configureAgents&&Fl.configureAgents(battleNet.aiAgents?battleNet.aiAgents():[]),Q.paused=!1,Q.ended=!1,Q.matchTime=0,Pn(!1),ui(null),Yt.setPausedUI(!1),Yt.hideEndGame(),Yt.hideSellModal(),dt.resetAngle(),dt.jumpTo(battleNet.cameraStart().x,battleNet.cameraStart().z)}const Js=new pu,fa=new ae;function wu(a){const e=Ht.domElement.getBoundingClientRect();fa.x=(a.clientX-e.left)/e.width*2-1,fa.y=-((a.clientY-e.top)/e.height)*2+1}function fo(a){wu(a),Js.setFromCamera(fa,dt.camera);const e=[];for(const n of we.units)n.alive&&e.push(n.visual);for(const n of it.buildings)n.alive&&e.push(n.visual);const t=Js.intersectObjects(e,!0);for(const n of t){let i=n.object;for(;i;){if(i.userData&&i.userData.entity&&i.userData.entity.alive)return i.userData.entity;i=i.parent}}return null}function is(a){wu(a),Js.setFromCamera(fa,dt.camera);const e=Js.intersectObject(sa.terrainMesh,!1);if(e.length>0)return e[0].point;const t=new qn(new w(0,1,0),-1.2),n=new w;return Js.ray.intersectPlane(t,n)?(n.y=Ve(n.x,n.z),n):null}const guardCircle=new de(new Ms(.93,1,96).rotateX(-Math.PI/2),new ct({color:"#8aff7a",transparent:!0,opacity:.85,side:zt,depthWrite:!1}));guardCircle.renderOrder=20;guardCircle.visible=!1;guardCircle.scale.setScalar(22);cn.add(guardCircle);function conformGuardCircle(){const g=guardCircle.geometry,pa=g.attributes.position,sc=guardCircle.scale.x||22;for(let i=0;i<pa.count;i++){const wx=guardCircle.position.x+pa.getX(i)*sc,wz=guardCircle.position.z+pa.getZ(i)*sc;pa.setY(i,Ve(wx,wz)+.35-guardCircle.position.y)}pa.needsUpdate=true,g.computeBoundingSphere()}function showTactical(text){const b=document.getElementById("tactical-banner");b.hidden=!1;document.getElementById("tactical-text").textContent=text;document.getElementById("tactical-done").hidden=Q.tacticalMode!=="patrol";document.getElementById("tactical-done").disabled=Q.patrolDraft.length<2}function cancelTactical(){Q.tacticalMode=null;Q.patrolDraft=[];Q.patrolUnit=null;document.getElementById("tactical-banner").hidden=!0;if(!Q.guardZone)guardCircle.visible=!1}function beginDefensePlacement(){cancelTactical();Q.guardZone=null;Q.guardFocus=null;Q.tacticalMode="defense";guardCircle.visible=!0;guardCircle.position.set(dt.target.x,Ve(dt.target.x,dt.target.z)+.35,dt.target.z);conformGuardCircle();showTactical("🛡 Натисни на карту: центр території оборони") }function beginPatrol(u){cancelTactical();Q.tacticalMode="patrol";Q.patrolUnit=u;Q.patrolDraft=[];showTactical("⌁ Познач щонайменше 2 точки патруля на карті") }function finishPatrol(){const u=Q.patrolUnit,points=Q.patrolDraft.slice();if(!u||!u.alive||points.length<2)return;u.guardZone=null;u.patrolPoints=points;u.patrolIndex=0;u.target=null;u.forcedTarget=!1;u.attackMove=!1;u.guardAnchor=null;u.path=[];cancelTactical()}function assignDefender(u,z,i){const nav=we.terrain.navGrid,used=we.units.filter(q=>q!==u&&q.alive&&q.guardZone===z&&q.guardHome),buildings=it.buildings.filter(b=>b.alive);let best=null,bestScore=-1e9;for(let k=0;k<96;k++){const angle=(i*31+k)*2.399963,rad=3+Math.sqrt((k%24)/24)*(z.radius-5),x=z.x+Math.cos(angle)*rad,zz=z.z+Math.sin(angle)*rad,cell=nav.worldToGrid(x,zz);if(!nav.isWalkable(cell.c,cell.r)||buildings.some(b=>Math.hypot(x-b.x,zz-b.z)<b.radius+u.radius+2))continue;let spacing=used.length?Math.min(...used.map(q=>Math.hypot(x-q.guardHome.x,zz-q.guardHome.z))):20;const score=Math.min(spacing,12)*2-Math.hypot(x-u.x,zz-u.z)*.035;if(score>bestScore){bestScore=score;best={x,z:zz}}}if(!best){const cell=nav.worldToGrid(z.x,z.z),free=nav.findNearestWalkable(cell.c,cell.r);best=nav.gridToWorld(free.c,free.r)}u.guardZone=z;u.guardHome=best;u.attackMove=!1;u.attackMoveDest=null;u.patrolPoints=null;u.guardStuckTime=0;u.guardStuckX=u.x;u.guardStuckZ=u.z;u.path=nav.findPath(u.x,u.z,best.x,best.z)}function placeDefense(point){const z={x:point.x,z:point.z,radius:22};Q.guardZone=z;Q.guardFocus=null;guardCircle.visible=!1;const units=we.units.filter(u=>u.alive&&u.team==="player"&&!u.isCrane);we.issueMoveOrder(units,z.x,z.z,!1);units.forEach((u,i)=>assignDefender(u,z,i));Q.tacticalMode=null;document.getElementById("tactical-banner").hidden=!0}document.getElementById("tactical-done").addEventListener("click",finishPatrol);document.getElementById("tactical-cancel").addEventListener("click",cancelTactical);function Au(){if(dt.inspectTarget){dt.exitInspect(),He.playSelect();return}const a=we.getSelectedPlayerUnits(),e=it.getSelectedBuilding(),t=a[0]||e;t&&(dt.inspectEntity(t),He.playSelect())}function Cv(){const a=Ht.domElement;a.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("keydown",e=>{if(!(!Q.ready||Q.ended)&&!(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")){if(e.code==="Digit1")it.queueTank("player")&&He.playBuildStart();else if(e.code==="KeyF"&&!e.repeat)Au();else if(e.code==="KeyE"&&!e.repeat)we.getSelectedPlayerUnits().length>0&&Pn(!Q.attackMoveMode);else if(e.code==="Escape")Q.tacticalMode?cancelTactical():Yt&&Yt.pendingSellBuilding?Yt.hideSellModal():Q.placementType?ui(null):dt.inspectTarget?dt.exitInspect():Q.attackMoveMode?Pn(!1):(we.clearSelection(),it.clearSelection());else if(e.code==="KeyQ"||e.code==="KeyX"||e.code==="KeyH"){const t=we.getSelectedPlayerUnits();t.length>0&&we.issueStopOrder(t),Pn(!1)}}}),a.addEventListener("pointerdown",e=>{if(!Q.ready||Q.ended||e.button!==0||e.altKey||dt.isTouchMulti||dt.inspectTarget)return;if(Q.tacticalMode){const point=is(e);if(point){if(Q.tacticalMode==="defense")placeDefense(point);else if(Q.tacticalMode==="patrol"){Q.patrolDraft.push({x:point.x,z:point.z});qt.spawnOrderMarker(point.x,point.z,"move");showTactical(`⌁ Точок: ${Q.patrolDraft.length} · Додай точки й натисни ✓`)}}return}if(Q.placementType){const n=is(e);n&&it.canPlaceBuilding(Q.placementType,n.x,n.z)&&(Q.isRotatingPlacement=!0,Q.placementAnchor.x=n.x,Q.placementAnchor.z=n.z,Ot&&(Ot.position.set(n.x,Ve(n.x,n.z),n.z),Ot.rotation.y=Q.placementYaw));return}const t=we.getSelectedPlayerUnits();if(t.length>0&&(Q.attackMoveMode||dt.keys.has("KeyE"))){const n=fo(e);if(n&&n.team!=="player")we.issueAttackTarget(t,n),qt.spawnOrderMarker(n.x,n.z,"attack");else{const i=is(e);i&&(we.issueMoveOrder(t,i.x,i.z,!0),qt.spawnOrderMarker(i.x,i.z,"attack"))}He.playOrder(!0),Pn(!1);return}Q.isBoxSelecting=!0,Q.boxStart.x=e.clientX,Q.boxStart.y=e.clientY,Q.boxCurrent.x=e.clientX,Q.boxCurrent.y=e.clientY}),window.addEventListener("pointermove",e=>{if(Q.tacticalMode==="defense"){const point=is(e);if(point)guardCircle.position.set(point.x,Ve(point.x,point.z)+.35,point.z),conformGuardCircle()}if(Q.placementType&&Ot){const i=is(e);if(i)if(Q.isRotatingPlacement){const s=i.x-Q.placementAnchor.x,r=i.z-Q.placementAnchor.z;Math.hypot(s,r)>1.1&&(Q.placementYaw=Math.atan2(s,r),Ot.rotation.y=Q.placementYaw)}else{const s=it.canPlaceBuilding(Q.placementType,i.x,i.z);Q.placementValid=s,Ot.position.set(i.x,Ve(i.x,i.z),i.z),Ot.rotation.y=Q.placementYaw;const r=s?"#4eff76":"#ff4038";for(const o of Ot.userData.ghostMats)o.color.set(r);Ot.userData.arrowMat&&Ot.userData.arrowMat.color.set(s?"#ffd700":"#ff4038")}}if(!Q.isBoxSelecting)return;Q.boxCurrent.x=e.clientX,Q.boxCurrent.y=e.clientY;const t=Math.abs(e.clientX-Q.boxStart.x),n=Math.abs(e.clientY-Q.boxStart.y);if(t>6||n>6){const i=Math.min(Q.boxStart.x,e.clientX),s=Math.min(Q.boxStart.y,e.clientY);ns.style.display="block",ns.style.left=`${i}px`,ns.style.top=`${s}px`,ns.style.width=`${t}px`,ns.style.height=`${n}px`}}),window.addEventListener("pointerup",e=>{if(!(!Q.ready||Q.ended)){if(e.button===0&&Q.isRotatingPlacement&&Q.placementType){Q.isRotatingPlacement=!1;const t=Q.placementAnchor.x,n=Q.placementAnchor.z,i=it.placeConstructionSite(Q.placementType,"player",t,n,Q.placementYaw);if(i){const s=we.getSelectedPlayerUnits().filter(o=>o.isCrane),r=s.length>0?s:we.units.filter(o=>o.alive&&o.team==="player"&&o.isCrane).slice(0,1);for(const o of r)we.assignBuildSite(o,i);qt.spawnOrderMarker(t,n,"move"),He.playBuildStart(),ui(null)}return}if(e.button===0&&Q.isBoxSelecting){Q.isBoxSelecting=!1,ns.style.display="none";const t=Math.abs(e.clientX-Q.boxStart.x),n=Math.abs(e.clientY-Q.boxStart.y);if(t>8||n>8){it.clearSelection();const i=Math.min(Q.boxStart.x,e.clientX),s=Math.max(Q.boxStart.x,e.clientX),r=Math.min(Q.boxStart.y,e.clientY),o=Math.max(Q.boxStart.y,e.clientY);we.selectUnitsInScreenBox(i,r,s,o,dt.camera)>0&&He.playSelect()}else{const i=fo(e),s=performance.now(),r=e.pointerType==="touch",o=we.getSelectedPlayerUnits();if(i&&i.team==="player"&&(i.kind==="tank"||i.kind==="crane"||i.isT64||i.isInfantry))it.clearSelection(),s-Q.lastClickTime<360&&Q.lastClickedEntityId===i.id?we.selectAllVisibleByKind(i.kind,dt.camera):we.selectOnly(i),He.playSelect(),Q.lastClickTime=s,Q.lastClickedEntityId=i.id;else if(i&&i.team==="player"&&i.kind==="building")we.clearSelection(),s-Q.lastClickTime<360&&Q.lastClickedEntityId===`b_${i.id}`?it.selectAllVisibleByType(i.type,dt.camera):it.selectOnly(i),He.playSelect(),Q.lastClickTime=s,Q.lastClickedEntityId=`b_${i.id}`;else if(r&&o.length>0)if(i&&i.team!=="player")we.issueAttackTarget(o,i),qt.spawnOrderMarker(i.x,i.z,"attack"),He.playOrder(!0);else{const l=is(e);l&&(we.issueMoveOrder(o,l.x,l.z,!1),qt.spawnOrderMarker(l.x,l.z,"move"),He.playOrder(!1))}else we.clearSelection(),it.clearSelection(),Q.lastClickedEntityId=-1}return}if(e.button===2&&!dt.didDragPan){if(Q.placementType){ui(null);return}if(Q.attackMoveMode){Pn(!1);return}const t=we.getSelectedPlayerUnits();if(t.length>0){const i=fo(e);if(i&&i.team==="player"&&i.kind==="building"){const s=t.filter(r=>r.isCrane);if(s.length>0){if(i.isUnderConstruction){for(const r of s)we.assignBuildSite(r,i);qt.spawnOrderMarker(i.x,i.z,"move"),He.playOrder(!1);return}else if(i.hp<i.maxHp){for(const r of s)we.assignRepairTarget(r,i);qt.spawnOrderMarker(i.x,i.z,"move"),He.playOrder(!1);return}}}if(i&&i.team!=="player")we.issueAttackTarget(t,i),qt.spawnOrderMarker(i.x,i.z,"attack"),He.playOrder(!0);else{const s=is(e);s&&(we.issueMoveOrder(t,s.x,s.z,!1),qt.spawnOrderMarker(s.x,s.z,"move"),He.playOrder(!1))}return}const n=it.getSelectedBuildings().filter(i=>i.type==="war_factory"||i.type==="command_center"||i.type==="barracks");if(n.length>0){const i=is(e);if(i){battleNet.isGuest()?Yt.callbacks.onRallyBuildings?.(n,i.x,i.z):n.forEach(s=>s.setRallyPoint(i.x,i.z));qt.spawnOrderMarker(i.x,i.z,"move"),He.playOrder(!1)}}}}})}const Pv=new Sp;function Ru(){requestAnimationFrame(Ru);const a=Math.min(Pv.getDelta(),.05);try{hackWatchTick(we,it,a)}catch{}if(dt.update(a,tn),He.setCameraTarget(dt.target.x,dt.target.z,dt.distance),Q.ready){if(battleNet.isGuest()){if(!Q.paused&&!Q.ended){battleNet.guestTick(a);Q.matchTime+=a;qt.update(a)}Yt.update(a,{unitManager:we,buildingManager:it,rtsCamera:dt,attackMoveMode:!1,placementType:null});window.__steppeNetNoRender===true||Ht.render(cn,dt.camera);return}if(!Q.paused&&!Q.ended){Q.matchTime+=a,it.update(a,we),we.update(a,it.buildings),hackerTick(a,we,it),Fl.update(a),qt.update(a);const e=we.units.filter(i=>i.alive&&i.team==="player"&&i.path.length>0).length;He.updateEngineRumble(e);const t=(Q.matchTime<3||it.buildings.some(b=>b.alive&&!b.isMine&&b.team!=="player")||we.units.some(u=>u.alive&&u.isCrane&&u.team!=="player"))?1:0,n=(Q.matchTime<3||it.buildings.some(b=>b.alive&&!b.isMine&&b.team==="player")||we.units.some(u=>u.alive&&u.isCrane&&u.team==="player"))?1:0;if(battleNet.isHost()){!Q.ended&&t===0?(Q.ended=!0,He.updateEngineRumble(0),He.playEndGame(!0),Yt.showEndGame(!0,we.stats,Q.matchTime),battleNet.hostEnded(0)):!Q.ended&&n===0&&(Q.ended=!0,He.updateEngineRumble(0),He.playEndGame(!1),Yt.showEndGame(!1,we.stats,Q.matchTime),battleNet.hostEnded(1))}else t===0?(Q.ended=!0,He.updateEngineRumble(0),He.playEndGame(!0),Yt.showEndGame(!0,we.stats,Q.matchTime)):n===0&&(Q.ended=!0,He.updateEngineRumble(0),He.playEndGame(!1),Yt.showEndGame(!1,we.stats,Q.matchTime))}else He.updateEngineRumble(0);Yt.update(a,{unitManager:we,buildingManager:it,rtsCamera:dt,attackMoveMode:Q.attackMoveMode,placementType:Q.placementType})}window.__steppeNetNoRender===true||Ht.render(cn,dt.camera)}window.addEventListener("resize",()=>{Ht.setSize(window.innerWidth,window.innerHeight),dt.resize(window.innerWidth,window.innerHeight)});/* ================= HACK STREAM VFX + CAPTURE ANNOUNCER ================= */
const HACK_GLYPH_CHARS=["0","1","1","0","7","3","4","2","9","8","A","B","C","D","E","F","X","x","K","z","#","$","%","&","@","+","*","<",">","{","}","/","=",";",":","?","!"];
function hackLog(o){try{const l=window.__hackLog||(window.__hackLog=[]);l.push(o);if(l.length>400)l.shift()}catch{}}
function hackClasses(){
  if(window.__hackCLS)return window.__hackCLS;
  const C={ADD:2};
  try{ if(qt.shellMat&&typeof qt.shellMat.blending==="number")C.ADD=qt.shellMat.blending; }catch{}
  try{
    const before=qt.particles.length;
    qt.spawnFirePuff(new w(0,-600,0),0.01);
    const p=qt.particles[before];
    if(p&&p.mesh){ C.Sprite=p.mesh.constructor; C.SpriteMaterial=p.mesh.material.constructor;
      try{cn.remove(p.mesh);p.mesh.material.dispose()}catch{}
      qt.particles.splice(before,1); }
  }catch{}
  try{ C.Texture=qt.fireTex.constructor; }catch{}
  window.__hackCLS=C; return C;
}
function hackTex(draw){
  try{
    const c=document.createElement("canvas"); c.width=128; c.height=128;
    const g=c.getContext("2d"); if(!g)return null;
    draw(g);
    const C=hackClasses(); if(!C.Texture)return null;
    const t=new C.Texture(c); t.colorSpace="srgb"; t.needsUpdate=true; return t;
  }catch{ return null }
}
function hackGlyphTexs(){
  if(window.__hackGT)return window.__hackGT;
  const out=[];
  for(let i=0;i<16;i++){
    const ch=HACK_GLYPH_CHARS[i%HACK_GLYPH_CHARS.length];
    const t=hackTex(g=>{
      g.clearRect(0,0,128,128);
      g.font="bold 84px 'Courier New',ui-monospace,monospace";
      g.textAlign="center"; g.textBaseline="middle";
      g.shadowColor="rgba(60,255,190,0.95)"; g.shadowBlur=20;
      g.fillStyle="rgba(215,255,245,0.99)";
      g.fillText(ch,64,70);
      g.shadowBlur=0; g.fillStyle="rgba(150,255,220,0.5)";
      g.fillText(ch,64,70);
    });
    if(t)out.push(t);
  }
  window.__hackGT=out; return out;
}
function hackSoftTex(){
  if(window.__hackSoft)return window.__hackSoft;
  const t=hackTex(g=>{
    const gr=g.createRadialGradient(64,64,2,64,64,62);
    gr.addColorStop(0,"rgba(190,255,240,0.95)");
    gr.addColorStop(0.35,"rgba(70,235,190,0.45)");
    gr.addColorStop(1,"rgba(20,120,110,0)");
    g.fillStyle=gr; g.fillRect(0,0,128,128);
  });
  window.__hackSoft=t; return t;
}
function hackFxEnsure(){
  if(window.__hackFX)return window.__hackFX;
  const C=hackClasses();
  const fx={glyphs:[],pulses:[],texs:hackGlyphTexs(),soft:hackSoftTex(),C:C};
  window.__hackFX=fx; return fx;
}
function hackSpawnGlyph(p0,p1){
  const fx=hackFxEnsure(),C=fx.C;
  if(!C.Sprite||!C.SpriteMaterial||!fx.texs.length)return;
  try{
    const tex=fx.texs[(Math.random()*fx.texs.length)|0];
    const mat=new C.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:C.ADD,color:0xa8ffdd,opacity:0.95,fog:false});
    const sp=new C.Sprite(mat);
    const s=0.40+Math.random()*0.45;
    sp.scale.set(s,s,1); sp.position.copy(p0);
    cn.add(sp);
    fx.glyphs.push({m:sp,mat:mat,p0:p0.clone(),p1:p1.clone(),age:-Math.random()*0.28,
      dur:0.70+Math.random()*0.45,off:(Math.random()-0.5)*1.15,arc:0.85+Math.random()*1.45,
      spin:(Math.random()-0.5)*1.8});
    while(fx.glyphs.length>110){const g=fx.glyphs.shift();try{cn.remove(g.m);g.mat.dispose()}catch{}}
  }catch{}
}
function hackSpawnPulse(p,size){
  const fx=hackFxEnsure(),C=fx.C;
  if(!C.Sprite||!C.SpriteMaterial||!fx.soft)return;
  try{
    const mat=new C.SpriteMaterial({map:fx.soft,transparent:true,depthWrite:false,blending:C.ADD,color:0x8effd5,opacity:0.75,fog:false});
    const sp=new C.Sprite(mat); sp.position.copy(p); sp.scale.set(size,size,1); cn.add(sp);
    fx.pulses.push({m:sp,mat:mat,age:0,dur:0.55,from:size,to:size*2.4});
    while(fx.pulses.length>40){const g=fx.pulses.shift();try{cn.remove(g.m);g.mat.dispose()}catch{}}
  }catch{}
}
function hackFxUpdate(dt){
  const fx=window.__hackFX; if(!fx)return;
  for(let i=fx.glyphs.length-1;i>=0;i--){
    const g=fx.glyphs[i]; g.age+=dt;
    if(g.age<0){ g.m.visible=false; continue }
    g.m.visible=true;
    const t=Math.min(1,g.age/g.dur), k=Math.sin(t*Math.PI);
    g.m.position.set(
      g.p0.x+(g.p1.x-g.p0.x)*t+g.off*k,
      g.p0.y+(g.p1.y-g.p0.y)*t+g.arc*k,
      g.p0.z+(g.p1.z-g.p0.z)*t-g.off*k*0.55);
    g.mat.rotation+=g.spin*dt;
    g.mat.opacity=t<0.72?0.95:0.95*(1-(t-0.72)/0.28);
    if(t>=1){ try{cn.remove(g.m);g.mat.dispose()}catch{} fx.glyphs.splice(i,1) }
  }
  for(let i=fx.pulses.length-1;i>=0;i--){
    const p=fx.pulses[i]; p.age+=dt;
    const t=Math.min(1,p.age/p.dur);
    const s=p.from+(p.to-p.from)*t;
    p.m.scale.set(s,s,1);
    p.mat.opacity=0.75*(1-t);
    if(t>=1){ try{cn.remove(p.m);p.mat.dispose()}catch{} fx.pulses.splice(i,1) }
  }
}
function hackLaptopPos(u){
  try{
    const vis=u.visual||u.container;
    const lap=vis&&vis.getObjectByName&&vis.getObjectByName("HackerLaptopGround");
    if(lap&&lap.visible!==false){
      const v=new w(); lap.getWorldPosition(v); v.y+=0.15; return v;
    }
  }catch{}
  return new w(u.x,Ve(u.x,u.z)+0.55,u.z);
}
/* ---------- звук (WebAudio, не голос) ---------- */
function hackSfx(kind){
  hackLog({kind:"sfx",name:kind});
  try{
    if(!He||typeof He.unlock!=="function")return;
    He.unlock();
    const ctx=He.ctx; if(!ctx||He.muted)return;
    const t0=ctx.currentTime+0.01;
    if(kind==="connect"){
      const out=ctx.createGain(); out.connect(He.master);
      out.gain.setValueAtTime(0.0001,t0);
      out.gain.exponentialRampToValueAtTime(0.10,t0+0.02);
      out.gain.exponentialRampToValueAtTime(0.0001,t0+0.34);
      for(let i=0;i<3;i++){
        const o=ctx.createOscillator(); o.type=i===2?"square":"triangle";
        o.frequency.setValueAtTime(680+i*300,t0+i*0.07);
        o.frequency.exponentialRampToValueAtTime(900+i*340,t0+i*0.07+0.05);
        const g2=ctx.createGain(); g2.gain.value=0.45;
        o.connect(g2); g2.connect(out); o.start(t0+i*0.07); o.stop(t0+i*0.07+0.10);
      }
    }else{
      const sweep=ctx.createOscillator(); sweep.type="sawtooth";
      const flt=ctx.createBiquadFilter(); flt.type="lowpass";
      const gs=ctx.createGain();
      sweep.frequency.setValueAtTime(180,t0);
      sweep.frequency.exponentialRampToValueAtTime(1450,t0+0.42);
      flt.frequency.setValueAtTime(700,t0);
      flt.frequency.exponentialRampToValueAtTime(6200,t0+0.40);
      gs.gain.setValueAtTime(0.0001,t0);
      gs.gain.exponentialRampToValueAtTime(0.16,t0+0.06);
      gs.gain.exponentialRampToValueAtTime(0.0001,t0+0.55);
      sweep.connect(flt); flt.connect(gs); gs.connect(He.master);
      sweep.start(t0); sweep.stop(t0+0.58);
      [880,1108.7,1318.5].forEach((fr,i)=>{
        const b=ctx.createOscillator(); b.type="triangle"; b.frequency.value=fr;
        const g2=ctx.createGain();
        g2.gain.setValueAtTime(0.0001,t0+0.40+i*0.02);
        g2.gain.exponentialRampToValueAtTime(0.14,t0+0.45+i*0.02);
        g2.gain.exponentialRampToValueAtTime(0.0001,t0+1.05);
        b.connect(g2); g2.connect(He.master);
        b.start(t0+0.40); b.stop(t0+1.10);
      });
    }
  }catch{}
}
/* ---------- голосові оголошення ---------- */
const HACK_VOICE_ENEMY={oil_well:"enemy-oil_well",coal_mine:"enemy-coal_mine",gas_station:"enemy-gas_station",
  barracks:"enemy-barracks",war_factory:"enemy-war_factory",command_center:"enemy-command_center"};
function hackVoiceFile(name){
  hackLog({kind:"voice",name:name});
  try{
    if(!name)return;
    if(He&&(He.voiceEnabled===false||He.muted))return;
    const st=window.__hackVs||(window.__hackVs={at:0,el:null});
    const now=typeof performance!=="undefined"&&performance.now?performance.now():Date.now();
    if(now-st.at<1400)return;
    st.at=now;
    if(st.el){ try{st.el.pause()}catch{} }
    const a=new Audio("./audio/announce/"+name+".mp3?rev=20261220");
    a.volume=0.95; st.el=a;
    const p=a.play(); if(p&&p.catch)p.catch(()=>{});
  }catch{}
}
function hackAnnounceCapture(type,oldTeam,newTeam){
  try{
    if(oldTeam===newTeam)return;
    hackLog({kind:"capture",type:type,oldTeam:oldTeam,newTeam:newTeam});
    hackSfx("capture");
    if(newTeam==="player")hackVoiceFile("object-captured");
    else if(oldTeam==="player")hackVoiceFile("your-building-lost");
    else hackVoiceFile(HACK_VOICE_ENEMY[type]||"enemy-object");
  }catch{}
}
/* ---------- щокадровий вартовий ---------- */
function hackWatchTick(units,buildings,dt){
  try{
    const st=window.__hackST||(window.__hackST={b:{},m:{},warn:{},acc:0});
    const step=dt||0.016;
    if(buildings)for(const b of buildings){
      if(!b||!b.alive)continue;
      const key=b.id!=null?("b"+b.id):(String(b.type)+"|"+(b.x|0)+"|"+(b.z|0));
      const prev=st.b[key];
      if(prev!==undefined&&prev!==b.team)hackAnnounceCapture(b.type,prev,b.team);
      st.b[key]=b.team;
      const ht=b._hackTimer||0;
      if(ht>0.05){ if(!st.warn[key]){ st.warn[key]=1; hackSfx("connect"); if(b.team==="player")hackVoiceFile("your-building"); } }
      else if(st.warn[key])delete st.warn[key];
    }
    const mines=(typeof window!=="undefined"&&window.__steppeMines)||[];
    for(const mi of mines){
      if(!mi||!mi.alive)continue;
      const key="m"+mi.id;
      const prev=st.m[key];
      if(prev!==undefined&&prev!==mi.team)hackAnnounceCapture(mi.type,prev,mi.team);
      st.m[key]=mi.team;
      const ct=mi.captureTimer||0;
      if(ct>0.05){ if(!st.warn[key]){ st.warn[key]=1; hackSfx("connect"); if(mi.team==="player")hackVoiceFile("your-building"); } }
      else if(st.warn[key])delete st.warn[key];
    }
    if(units)for(const u of units){
      if(!u||!u.alive||!u.isHacker)continue;
      let tgt=null;
      if(u._capTargetId!=null&&buildings)tgt=buildings.find(b=>b&&b.alive&&b.id===u._capTargetId);
      if(!tgt&&u._capMineId!=null)tgt=mines.find(m=>m&&m.alive&&m.id===u._capMineId);
      if(!tgt)continue;
      const p0=hackLaptopPos(u);
      const hh=(Tn[tgt.type]&&Tn[tgt.type].hpHeight)||6;
      const p1=new w(tgt.x,Ve(tgt.x,tgt.z)+hh*0.55,tgt.z);
      st.acc+=step*34;
      let guard=0;
      while(st.acc>=1&&guard++<6){ st.acc-=1; hackSpawnGlyph(p0,p1); }
      if(!st.pulseAt||step>0){}
      if(!u._hackPulseAt||(Q.matchTime-u._hackPulseAt)>0.42){ u._hackPulseAt=Q.matchTime; hackSpawnPulse(p1,hh*0.55); }
    }
    hackFxUpdate(step);
  }catch{}
}
try{ window.__hackWatchTick=hackWatchTick; window.__hackAnnounceCapture=hackAnnounceCapture; window.__hackSfx=hackSfx; window.__hackVoice=hackVoiceFile; }catch{}
/* =============== /HACK STREAM =============== */

Rv();Ru();
