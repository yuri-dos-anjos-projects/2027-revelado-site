var xm=0,Kh=1,vm=2;var $o=1,Al=2,Hi=3,Jn=0,fn=1,qt=2,gs=0,hr=1,$h=2,Jh=3,jh=4,Ia=5,Fs=100,ym=101,Mm=102,bm=103,Sm=104,Tm=200,_s=201,Em=202,wm=203,il=204,fr=205,Am=206,Rm=207,Cm=208,Pm=209,Im=210,Lm=211,Dm=212,Um=213,Nm=214,Rl=0,Cl=1,Pl=2,dr=3,Il=4,Ll=5,Dl=6,Ul=7,Qh=0,Fm=1,Om=2,xs=0,Bm=1,zm=2,km=3,Nl=4,Hm=5,Gm=6,Vm=7,Uh="attached",Wm="detached",ef=300,wr=301,Ar=302,Fl=303,Ol=304,Jo=306,Os=1e3,Li=1001,ma=1002,un=1003,Bl=1004;var Rr=1005;var wn=1006,La=1007;var ei=1008;var Gi=1009,tf=1010,nf=1011,Da=1012,zl=1013,zs=1014,gi=1015,Ua=1016,kl=1017,Hl=1018,Cr=1020,sf=35902,rf=1021,af=1022,ti=1023,of=1024,cf=1025,ur=1026,pr=1027,Gl=1028,Vl=1029,lf=1030,Wl=1031;var Xl=1033,jo=33776,Qo=33777,ec=33778,tc=33779,ql=35840,Yl=35841,Zl=35842,Kl=35843,$l=36196,Jl=37492,jl=37496,Ql=37808,eu=37809,tu=37810,nu=37811,iu=37812,su=37813,ru=37814,au=37815,ou=37816,cu=37817,lu=37818,uu=37819,hu=37820,fu=37821,nc=36492,du=36494,pu=36495,uf=36283,mu=36284,gu=36285,_u=36286;var mr=2300,gr=2301,nl=2302,Nh=2400,Fh=2401,Oh=2402,Xm=2500;var hf=0,ic=1,Na=2,qm=3200,xu=3201;var ff=0,Ym=1,Ri="",Bt="srgb",hn="srgb-linear",xo="linear",St="srgb";var lr=7680;var Bh=519,Zm=512,Km=513,$m=514,df=515,Jm=516,jm=517,Qm=518,e0=519,sl=35044;var pf="300 es",Di=2e3,vo=2001;var rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lp=1234567,po=Math.PI/180,_r=180/Math.PI;function pi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function je(s,e,t){return Math.max(e,Math.min(t,s))}function mf(s,e){return(s%e+e)%e}function $_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function J_(s,e,t){return s!==e?(t-s)/(e-s):0}function mo(s,e,t){return(1-t)*s+t*e}function j_(s,e,t,n){return mo(s,e,1-Math.exp(-t*n))}function Q_(s,e=1){return e-Math.abs(mf(s,e*2)-e)}function ex(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function tx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function nx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ix(s,e){return s+Math.random()*(e-s)}function sx(s){return s*(.5-Math.random())}function rx(s){s!==void 0&&(Lp=s);let e=Lp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ax(s){return s*po}function ox(s){return s*_r}function cx(s){return(s&s-1)===0&&s!==0}function lx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ux(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hx(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*u,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var gf={DEG2RAD:po,RAD2DEG:_r,generateUUID:pi,clamp:je,euclideanModulo:mf,mapLinear:$_,inverseLerp:J_,lerp:mo,damp:j_,pingpong:Q_,smoothstep:ex,smootherstep:tx,randInt:nx,randFloat:ix,randFloatSpread:sx,seededRandom:rx,degToRad:ax,radToDeg:ox,isPowerOfTwo:cx,ceilPowerOfTwo:lx,floorPowerOfTwo:ux,setQuaternionFromProperEuler:hx,normalize:bt,denormalize:Ei},ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],g=i[0],_=i[3],p=i[6],y=i[1],v=i[4],x=i[7],S=i[2],E=i[5],T=i[8];return r[0]=a*g+o*y+c*S,r[3]=a*_+o*v+c*E,r[6]=a*p+o*x+c*T,r[1]=l*g+u*y+h*S,r[4]=l*_+u*v+h*E,r[7]=l*p+u*x+h*T,r[2]=f*g+d*y+m*S,r[5]=f*_+d*v+m*E,r[8]=f*p+d*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(o*n-i*a)*g,e[3]=f*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-o*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ah.makeScale(e,t)),this}rotate(e){return this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new Ze;function _f(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function t0(){let s=ga("canvas");return s.style.display="block",s}var Dp={};function ks(s){s in Dp||(Dp[s]=!0,console.warn(s))}function n0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function i0(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function s0(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Up=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fx(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=da(i.r),i.g=da(i.g),i.b=da(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Up,fromXYZ:Np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Up,fromXYZ:Np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),s}var lt=fx();function ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function da(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qr,rl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qr===void 0&&(Qr=ga("canvas")),Qr.width=e.width,Qr.height=e.height;let n=Qr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dx=0,_a=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(oh(i[a].image)):r.push(oh(i[a]))}else r=oh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var px=0,nn=class s extends rs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Li,i=Li,r=wn,a=ei,o=ti,c=Gi,l=s.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=pi(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ef;nn.DEFAULT_ANISOTROPY=1;var at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],g=c[2],_=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+_)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(d+1)/2,S=(p+1)/2,E=(u+f)/4,T=(h+g)/4,w=(m+_)/4;return v>x&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=T/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((_-m)*(_-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(_-m)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends rs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _a(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==m){let _=1-o,p=c*f+l*d+u*m+h*g,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,p*y);_=Math.sin(_*E)/S,o=Math.sin(o*E)/S}let x=o*y;if(c=c*_+f*x,l=l*_+d*x,u=u*_+m*x,h=h*_+g*x,_===1-o){let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-o*d,e[t+2]=l*m+u*d+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new L,Fp=new mi,An=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cc.copy(n.boundingBox)),Cc.applyMatrix4(e.matrixWorld),this.union(Cc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Pc.subVectors(this.max,ro),ea.subVectors(e.a,ro),ta.subVectors(e.b,ro),na.subVectors(e.c,ro),Cs.subVectors(ta,ea),Ps.subVectors(na,ta),rr.subVectors(ea,na);let t=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-rr.z,rr.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,rr.z,0,-rr.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-rr.y,rr.x,0];return!lh(t,ea,ta,na,Pc)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,ea,ta,na,Pc))?!1:(Ic.crossVectors(Cs,Ps),t=[Ic.x,Ic.y,Ic.z],lh(t,ea,ta,na,Pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],bi=new L,Cc=new An,ea=new L,ta=new L,na=new L,Cs=new L,Ps=new L,rr=new L,ro=new L,Pc=new L,Ic=new L,ar=new L;function lh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ar.fromArray(s,r);let o=i.x*Math.abs(ar.x)+i.y*Math.abs(ar.y)+i.z*Math.abs(ar.z),c=e.dot(ar),l=t.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var mx=new An,ao=new L,uh=new L,Fn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(uh)),this.expandByPoint(ao.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new L,hh=new L,Lc=new L,Is=new L,fh=new L,Dc=new L,dh=new L,as=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hh.copy(e).add(t).multiplyScalar(.5),Lc.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lc),o=Is.dot(this.direction),c=-Is.dot(Lc),l=Is.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*c-o,f=a*o-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let g=1/u;h*=g,f*=g,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(hh).addScaledVector(Lc,f),d}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),i=ji.dot(ji)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,i,r){fh.subVectors(t,e),Dc.subVectors(n,e),dh.crossVectors(fh,Dc);let a=this.direction.dot(dh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Is.subVectors(this.origin,e);let c=o*this.direction.dot(Dc.crossVectors(Is,Dc));if(c<0)return null;let l=o*this.direction.dot(fh.cross(Is));if(l<0||c+l>a)return null;let u=-o*Is.dot(dh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class s{constructor(e,t,n,i,r,a,o,c,l,u,h,f,d,m,g,_){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,f,d,m,g,_)}set(e,t,n,i,r,a,o,c,l,u,h,f,d,m,g,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ia.setFromMatrixColumn(e,0).length(),r=1/ia.setFromMatrixColumn(e,1).length(),a=1/ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,m=o*u,g=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-o*c,t[2]=g-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f-g*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,m=o*u,g=o*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*u,t[4]=g-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-g*h}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gx,e,_x)}lookAt(e,t,n){let i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ls.crossVectors(n,Kn),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ls.crossVectors(n,Kn)),Ls.normalize(),Uc.crossVectors(Kn,Ls),i[0]=Ls.x,i[4]=Uc.x,i[8]=Kn.x,i[1]=Ls.y,i[5]=Uc.y,i[9]=Kn.y,i[2]=Ls.z,i[6]=Uc.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],g=n[6],_=n[10],p=n[14],y=n[3],v=n[7],x=n[11],S=n[15],E=i[0],T=i[4],w=i[8],M=i[12],b=i[1],P=i[5],B=i[9],D=i[13],F=i[2],W=i[6],k=i[10],J=i[14],q=i[3],ue=i[7],fe=i[11],ve=i[15];return r[0]=a*E+o*b+c*F+l*q,r[4]=a*T+o*P+c*W+l*ue,r[8]=a*w+o*B+c*k+l*fe,r[12]=a*M+o*D+c*J+l*ve,r[1]=u*E+h*b+f*F+d*q,r[5]=u*T+h*P+f*W+d*ue,r[9]=u*w+h*B+f*k+d*fe,r[13]=u*M+h*D+f*J+d*ve,r[2]=m*E+g*b+_*F+p*q,r[6]=m*T+g*P+_*W+p*ue,r[10]=m*w+g*B+_*k+p*fe,r[14]=m*M+g*D+_*J+p*ve,r[3]=y*E+v*b+x*F+S*q,r[7]=y*T+v*P+x*W+S*ue,r[11]=y*w+v*B+x*k+S*fe,r[15]=y*M+v*D+x*J+S*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],g=e[7],_=e[11],p=e[15];return m*(+r*c*h-i*l*h-r*o*f+n*l*f+i*o*d-n*c*d)+g*(+t*c*d-t*l*f+r*a*f-i*a*d+i*l*u-r*c*u)+_*(+t*l*h-t*o*d-r*a*h+n*a*d+r*o*u-n*l*u)+p*(-i*o*u-t*c*h+t*o*f+i*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],g=e[13],_=e[14],p=e[15],y=h*_*l-g*f*l+g*c*d-o*_*d-h*c*p+o*f*p,v=m*f*l-u*_*l-m*c*d+a*_*d+u*c*p-a*f*p,x=u*g*l-m*h*l+m*o*d-a*g*d-u*o*p+a*h*p,S=m*h*c-u*g*c-m*o*f+a*g*f+u*o*_-a*h*_,E=t*y+n*v+i*x+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=y*T,e[1]=(g*f*r-h*_*r-g*i*d+n*_*d+h*i*p-n*f*p)*T,e[2]=(o*_*r-g*c*r+g*i*l-n*_*l-o*i*p+n*c*p)*T,e[3]=(h*c*r-o*f*r-h*i*l+n*f*l+o*i*d-n*c*d)*T,e[4]=v*T,e[5]=(u*_*r-m*f*r+m*i*d-t*_*d-u*i*p+t*f*p)*T,e[6]=(m*c*r-a*_*r-m*i*l+t*_*l+a*i*p-t*c*p)*T,e[7]=(a*f*r-u*c*r+u*i*l-t*f*l-a*i*d+t*c*d)*T,e[8]=x*T,e[9]=(m*h*r-u*g*r-m*n*d+t*g*d+u*n*p-t*h*p)*T,e[10]=(a*g*r-m*o*r+m*n*l-t*g*l-a*n*p+t*o*p)*T,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*d-t*o*d)*T,e[12]=S*T,e[13]=(u*g*i-m*h*i+m*n*f-t*g*f-u*n*_+t*h*_)*T,e[14]=(m*o*i-a*g*i-m*n*c+t*g*c+a*n*_-t*o*_)*T,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,m=r*h,g=a*u,_=a*h,p=o*h,y=c*l,v=c*u,x=c*h,S=n.x,E=n.y,T=n.z;return i[0]=(1-(g+p))*S,i[1]=(d+x)*S,i[2]=(m-v)*S,i[3]=0,i[4]=(d-x)*E,i[5]=(1-(f+p))*E,i[6]=(_+y)*E,i[7]=0,i[8]=(m+v)*T,i[9]=(_-y)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ia.set(i[0],i[1],i[2]).length(),a=ia.set(i[4],i[5],i[6]).length(),o=ia.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Si.copy(this);let l=1/r,u=1/a,h=1/o;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Di){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),d,m;if(o===Di)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===vo)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Di){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(a-r),f=(t+e)*l,d=(n+i)*u,m,g;if(o===Di)m=(a+r)*h,g=-2*h;else if(o===vo)m=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ia=new L,Si=new Ve,gx=new L(0,0,0),_x=new L(1,1,1),Ls=new L,Uc=new L,Kn=new L,Op=new Ve,Bp=new mi,wi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xx=0,zp=new L,sa=new mi,Qi=new Ve,Nc=new L,oo=new L,vx=new L,yx=new mi,kp=new L(1,0,0),Hp=new L(0,1,0),Gp=new L(0,0,1),Vp={type:"added"},Mx={type:"removed"},ra={type:"childadded",child:null},ph={type:"childremoved",child:null},yt=class s extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new wi,n=new mi,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ze}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(Hp,e)}rotateZ(e){return this.rotateOnAxis(Gp,e)}translateOnAxis(e,t){return zp.copy(e).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(Hp,e)}translateZ(e){return this.translateOnAxis(Gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nc.copy(e):Nc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(oo,Nc,this.up):Qi.lookAt(Nc,oo,this.up),this.quaternion.setFromRotationMatrix(Qi),i&&(Qi.extractRotation(i.matrixWorld),sa.setFromRotationMatrix(Qi),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),ra.child=e,this.dispatchEvent(ra),ra.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mx),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new L(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new L,es=new L,mh=new L,ts=new L,aa=new L,oa=new L,Wp=new L,gh=new L,_h=new L,xh=new L,vh=new at,yh=new at,Mh=new at,Ns=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ti.subVectors(e,t),i.cross(Ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ti.subVectors(i,t),es.subVectors(n,t),mh.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(es),c=Ti.dot(mh),l=es.dot(es),u=es.dot(mh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ts.x),c.addScaledVector(a,ts.y),c.addScaledVector(o,ts.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return vh.setScalar(0),yh.setScalar(0),Mh.setScalar(0),vh.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(vh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(e,t,n,i){return Ti.subVectors(n,t),es.subVectors(e,t),Ti.cross(es).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ti.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;aa.subVectors(i,n),oa.subVectors(r,n),gh.subVectors(e,n);let c=aa.dot(gh),l=oa.dot(gh);if(c<=0&&l<=0)return t.copy(n);_h.subVectors(e,i);let u=aa.dot(_h),h=oa.dot(_h);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(aa,a);xh.subVectors(e,r);let d=aa.dot(xh),m=oa.dot(xh);if(m>=0&&d<=m)return t.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(oa,o);let _=u*m-d*h;if(_<=0&&h-u>=0&&d-m>=0)return Wp.subVectors(r,i),o=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(Wp,o);let p=1/(_+g+f);return a=g*p,o=f*p,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Fc={h:0,s:0,l:0};function bh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=mf(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bh(a,r,e+1/3),this.g=bh(a,r,e),this.b=bh(a,r,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=r0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return lt.fromWorkingColorSpace(_n.copy(this),e),Math.round(je(_n.r*255,0,255))*65536+Math.round(je(_n.g*255,0,255))*256+Math.round(je(_n.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,r=_n.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Bt){lt.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Fc);let n=mo(Ds.h,Fc.h,t),i=mo(Ds.s,Fc.s,t),r=mo(Ds.l,Fc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Oe;Oe.NAMES=r0;var bx=0,On=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=hr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=fr,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==fr&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new L,Oc=new ce,Sx=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oc.fromBufferAttribute(this,t),Oc.applyMatrix3(e),this.setXY(t,Oc.x,Oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sl&&(e.usage=this.usage),e}};var bo=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tx=0,fi=new Ve,Sh=new yt,ca=new L,$n=new An,co=new An,on=new L,Mt=class s extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?So:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors($n.min,co.min),$n.expandByPoint(on),on.addVectors($n.max,co.max),$n.expandByPoint(on)):($n.expandByPoint(co.min),$n.expandByPoint(co.max))}$n.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)on.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(e,l),on.add(ca)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<n.count;w++)o[w]=new L,c[w]=new L;let l=new L,u=new L,h=new L,f=new ce,d=new ce,m=new ce,g=new L,_=new L;function p(w,M,b){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(P),_.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(P),o[w].add(g),o[M].add(g),o[b].add(g),c[w].add(_),c[M].add(_),c[b].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,M=y.length;w<M;++w){let b=y[w],P=b.start,B=b.count;for(let D=P,F=P+B;D<F;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new L,x=new L,S=new L,E=new L;function T(w){S.fromBufferAttribute(i,w),E.copy(S);let M=o[w];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),x.crossVectors(E,M);let P=x.dot(c[w])<0?-1:1;a.setXYZW(w,v.x,v.y,v.z,P)}for(let w=0,M=y.length;w<M;++w){let b=y[w],P=b.start,B=b.count;for(let D=P,F=P+B;D<F;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),_=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let g=0,_=c.length;g<_;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new Ve,or=new as,Bc=new Fn,qp=new L,zc=new L,kc=new L,Hc=new L,Th=new L,Gc=new L,Yp=new L,Vc=new L,Je=class extends yt{constructor(e=new Mt,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Gc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Th.fromBufferAttribute(h,e),a?Gc.addScaledVector(Th,u):Gc.addScaledVector(Th.sub(t),u))}t.add(Gc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(Bc.containsPoint(or.origin)===!1&&(or.intersectSphere(Bc,qp)===null||or.origin.distanceToSquared(qp)>(e.far-e.near)**2))&&(Xp.copy(r).invert(),or.copy(e.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let _=f[m],p=a[_.materialIndex],y=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let x=y,S=v;x<S;x+=3){let E=o.getX(x),T=o.getX(x+1),w=o.getX(x+2);i=Wc(this,p,e,n,l,u,h,E,T,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=m,p=g;_<p;_+=3){let y=o.getX(_),v=o.getX(_+1),x=o.getX(_+2);i=Wc(this,a,e,n,l,u,h,y,v,x),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let _=f[m],p=a[_.materialIndex],y=Math.max(_.start,d.start),v=Math.min(c.count,Math.min(_.start+_.count,d.start+d.count));for(let x=y,S=v;x<S;x+=3){let E=x,T=x+1,w=x+2;i=Wc(this,p,e,n,l,u,h,E,T,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let _=m,p=g;_<p;_+=3){let y=_,v=_+1,x=_+2;i=Wc(this,a,e,n,l,u,h,y,v,x),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function Ex(s,e,t,n,i,r,a,o){let c;if(e.side===fn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Jn,o),c===null)return null;Vc.copy(o),Vc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Vc);return l<t.near||l>t.far?null:{distance:l,point:Vc.clone(),object:s}}function Wc(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,zc),s.getVertexPosition(c,kc),s.getVertexPosition(l,Hc);let u=Ex(s,e,t,n,zc,kc,Hc,Yp);if(u){let h=new L;Ns.getBarycoord(Yp,zc,kc,Hc,h),i&&(u.uv=Ns.getInterpolatedAttribute(i,o,c,l,h,new ce)),r&&(u.uv1=Ns.getInterpolatedAttribute(r,o,c,l,h,new ce)),a&&(u.normal=Ns.getInterpolatedAttribute(a,o,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};Ns.getNormal(zc,kc,Hc,f.normal),u.face=f,u.barycoord=h}return u}var xa=class s extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function m(g,_,p,y,v,x,S,E,T,w,M){let b=x/T,P=S/w,B=x/2,D=S/2,F=E/2,W=T+1,k=w+1,J=0,q=0,ue=new L;for(let fe=0;fe<k;fe++){let ve=fe*P-D;for(let Fe=0;Fe<W;Fe++){let ht=Fe*b-B;ue[g]=ht*y,ue[_]=ve*v,ue[p]=F,l.push(ue.x,ue.y,ue.z),ue[g]=0,ue[_]=0,ue[p]=E>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(Fe/T),h.push(1-fe/w),J+=1}}for(let fe=0;fe<w;fe++)for(let ve=0;ve<T;ve++){let Fe=f+ve+W*fe,ht=f+ve+W*(fe+1),$=f+(ve+1)+W*(fe+1),oe=f+(ve+1)+W*fe;c.push(Fe,ht,oe),c.push(ht,$,oe),q+=6}o.addGroup(d,q,M),d+=q,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function vn(s){let e={};for(let t=0;t<s.length;t++){let n=Pr(s[t]);for(let i in n)e[i]=n[i]}return e}function wx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var a0={clone:Pr,merge:vn},Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Us=new L,Zp=new ce,Kp=new ce,Xt=class extends To{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,Kp),t.subVectors(Kp,Zp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},la=-90,ua=1,cl=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xt(la,ua,e,t);i.layers=this.layers,this.add(i);let r=new Xt(la,ua,e,t);r.layers=this.layers,this.add(r);let a=new Xt(la,ua,e,t);a.layers=this.layers,this.add(a);let o=new Xt(la,ua,e,t);o.layers=this.layers,this.add(o);let c=new Xt(la,ua,e,t);c.layers=this.layers,this.add(c);let l=new Xt(la,ua,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Eo=class extends nn{constructor(e,t,n,i,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:wr,super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Eo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xa(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:gs});r.uniforms.tEquirect.value=t;let a=new Je(i,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=wn),new cl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Qe=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),p=this._getHandJoint(l,g);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ai=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new L,Ma=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $p=new L,Jp=new at,jp=new at,Px=new L,Qp=new Ve,Xc=new L,Eh=new Fn,em=new Ve,wh=new as,wo=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xc),this.boundingBox.expandByPoint(Xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xc),this.boundingSphere.expandByPoint(Xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(i),e.ray.intersectsSphere(Eh)!==!1&&(em.copy(i).invert(),wh.copy(e.ray).applyMatrix4(em),!(this.boundingBox!==null&&wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Jp.fromBufferAttribute(i.attributes.skinIndex,e),jp.fromBufferAttribute(i.attributes.skinWeight,e),$p.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=jp.getComponent(r);if(a!==0){let o=Jp.getComponent(r);Qp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Px.copy($p).applyMatrix4(Qp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ba=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ao=class extends nn{constructor(e=null,t=1,n=1,i,r,a,o,c,l=un,u=un,h,f){super(null,a,o,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tm=new Ve,Ix=new Ve,Ro=class s{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ix;tm.multiplyMatrices(o,t[r]),tm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ao(t,e,e,ti,gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ba),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Bs=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new Ve,nm=new Ve,qc=[],im=new An,Lx=new Ve,lo=new Je,uo=new Fn,os=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),im.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),uo.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ha),nm.multiplyMatrices(n,ha),lo.matrixWorld=nm,lo.raycast(e,qc);for(let a=0,o=qc.length;a<o;a++){let c=qc[a];c.instanceId=r,c.object=this,t.push(c)}qc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(i*this.count),i,this.count,Gl,gi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ah=new L,Dx=new L,Ux=new Ze,di=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ah.subVectors(n,t).cross(Dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ah),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ux.getNormalMatrix(e),i=this.coplanarPoint(Ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new Fn,Yc=new L,Sa=class{constructor(e=new di,t=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],f=i[7],d=i[8],m=i[9],g=i[10],_=i[11],p=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(c-r,f-l,_-d,x-p).normalize(),n[1].setComponents(c+r,f+l,_+d,x+p).normalize(),n[2].setComponents(c+a,f+u,_+m,x+y).normalize(),n[3].setComponents(c-a,f-u,_-m,x-y).normalize(),n[4].setComponents(c-o,f-h,_-g,x-v).normalize(),t===Di)n[5].setComponents(c+o,f+h,_+g,x+v).normalize();else if(t===vo)n[5].setComponents(o,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Yc.x=i.normal.x>0?e.max.x:e.min.x,Yc.y=i.normal.y>0?e.max.y:e.min.y,Yc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ta=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new L,hl=new L,sm=new Ve,ho=new as,Zc=new Fn,Rh=new L,rm=new L,xr=class extends yt{constructor(e=new Mt,t=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ul.fromBufferAttribute(t,i-1),hl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ul.distanceTo(hl);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(i),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;sm.copy(i).invert(),ho.copy(e.ray).applyMatrix4(sm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,_=m-1;g<_;g+=l){let p=u.getX(g),y=u.getX(g+1),v=Kc(this,e,ho,c,p,y,g);v&&t.push(v)}if(this.isLineLoop){let g=u.getX(m-1),_=u.getX(d),p=Kc(this,e,ho,c,g,_,m-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,_=m-1;g<_;g+=l){let p=Kc(this,e,ho,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Kc(this,e,ho,c,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(ul.fromBufferAttribute(o,i),hl.fromBufferAttribute(o,r),t.distanceSqToSegment(ul,hl,Rh,rm)>n)return;Rh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Rh);if(!(l<e.near||l>e.far))return{distance:l,point:rm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var am=new L,om=new L,Co=class extends xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)am.fromBufferAttribute(t,i),om.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+am.distanceTo(om);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ea=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cm=new Ve,zh=new as,$c=new Fn,Jc=new L,cs=class extends yt{constructor(e=new Mt,t=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(i),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;cm.copy(i).invert(),zh.copy(e.ray).applyMatrix4(cm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,g=d;m<g;m++){let _=l.getX(m);Jc.fromBufferAttribute(h,_),lm(Jc,_,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,g=d;m<g;m++)Jc.fromBufferAttribute(h,m),lm(Jc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lm(s,e,t,n,i,r,a){let o=zh.distanceSqToPoint(s);if(o<t){let c=new L;zh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends nn{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends nn{constructor(e,t,n,i,r,a,o,c,l,u=ur){if(u!==ur&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ur&&(n=zs),n===void 0&&u===pr&&(n=Cr),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ce:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],a=[],o=new L,c=new Ve;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(je(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wa=class extends jn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends wa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var jc=new L,Ch=new vf,Ph=new vf,Ih=new vf,dl=class extends jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(jc.subVectors(i[0],i[1]).add(i[0]),l=jc);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(jc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),m<1e-4&&(m=g),_<1e-4&&(_=g),Ch.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,g,_),Ph.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,g,_),Ih.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,g,_)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ph.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ih.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ch.calc(c),Ph.calc(c),Ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function um(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Nx(s,e){let t=1-s;return t*t*e}function Fx(s,e){return 2*(1-s)*s*e}function Ox(s,e){return s*s*e}function go(s,e,t,n){return Nx(s,e)+Fx(s,t)+Ox(s,n)}function Bx(s,e){let t=1-s;return t*t*t*e}function zx(s,e){let t=1-s;return 3*t*t*s*e}function kx(s,e){return 3*(1-s)*s*s*e}function Hx(s,e){return s*s*s*e}function _o(s,e,t,n,i){return Bx(s,e)+zx(s,t)+kx(s,n)+Hx(s,i)}var Lo=class extends jn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_o(e,i.x,r.x,a.x,o.x),_o(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends jn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_o(e,i.x,r.x,a.x,o.x),_o(e,i.y,r.y,a.y,o.y),_o(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends jn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends jn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(go(e,i.x,r.x,a.x),go(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends jn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(go(e,i.x,r.x,a.x),go(e,i.y,r.y,a.y),go(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(um(o,c.x,l.x,u.x,h.x),um(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},kh=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:dl,CubicBezierCurve:Lo,CubicBezierCurve3:pl,EllipseCurve:wa,LineCurve:Do,LineCurve3:ml,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:gl,SplineCurve:No}),_l=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new kh[i.type]().fromJSON(i))}return this}},Ni=class extends _l{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Do(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Uo(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Lo(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new No(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new wa(e,t,n,i,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Aa=class s extends Mt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=je(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new L,f=new ce,d=new L,m=new L,g=new L,_=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:_=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-_,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:_=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-_,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let y=0;y<=t;y++){let v=n+y*u*i,x=Math.sin(v),S=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*x,h.y=e[E].y,h.z=e[E].x*S,a.push(h.x,h.y,h.z),f.x=y/t,f.y=E/(e.length-1),o.push(f.x,f.y);let T=c[3*E+0]*x,w=c[3*E+1],M=c[3*E+0]*S;l.push(T,w,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let x=v+y*e.length,S=x,E=x+e.length,T=x+e.length+1,w=x+1;r.push(S,E,w),r.push(T,w,E)}this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Fo=class s extends Aa{constructor(e=1,t=1,n=4,i=8){let r=new Ni;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Oo=class s extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ra=class s extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,g=[],_=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function y(){let x=new L,S=new L,E=0,T=(t-e)/n;for(let w=0;w<=r;w++){let M=[],b=w/r,P=b*(t-e)+e;for(let B=0;B<=i;B++){let D=B/i,F=D*c+o,W=Math.sin(F),k=Math.cos(F);S.x=P*W,S.y=-b*n+_,S.z=P*k,h.push(S.x,S.y,S.z),x.set(W,T,k).normalize(),f.push(x.x,x.y,x.z),d.push(D,1-b),M.push(m++)}g.push(M)}for(let w=0;w<i;w++)for(let M=0;M<r;M++){let b=g[M][w],P=g[M+1][w],B=g[M+1][w+1],D=g[M][w+1];(e>0||M!==0)&&(u.push(b,P,D),E+=3),(t>0||M!==r-1)&&(u.push(P,B,D),E+=3)}l.addGroup(p,E,0),p+=E}function v(x){let S=m,E=new ce,T=new L,w=0,M=x===!0?e:t,b=x===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,_*b,0),f.push(0,b,0),d.push(.5,.5),m++;let P=m;for(let B=0;B<=i;B++){let F=B/i*c+o,W=Math.cos(F),k=Math.sin(F);T.x=M*k,T.y=_*b,T.z=M*W,h.push(T.x,T.y,T.z),f.push(0,b,0),E.x=W*.5+.5,E.y=k*.5*b+.5,d.push(E.x,E.y),m++}for(let B=0;B<i;B++){let D=S+B,F=P+B;x===!0?u.push(F,F+1,D):u.push(F+1,F,D),w+=3}l.addGroup(p,w,x===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bo=class s extends Ra{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xl=class s extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),u(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new L,x=new L,S=new L;for(let E=0;E<t.length;E+=3)d(t[E+0],v),d(t[E+1],x),d(t[E+2],S),c(v,x,S,y)}function c(y,v,x,S){let E=S+1,T=[];for(let w=0;w<=E;w++){T[w]=[];let M=y.clone().lerp(x,w/E),b=v.clone().lerp(x,w/E),P=E-w;for(let B=0;B<=P;B++)B===0&&w===E?T[w][B]=M:T[w][B]=M.clone().lerp(b,B/P)}for(let w=0;w<E;w++)for(let M=0;M<2*(E-w)-1;M++){let b=Math.floor(M/2);M%2===0?(f(T[w][b+1]),f(T[w+1][b]),f(T[w][b])):(f(T[w][b+1]),f(T[w+1][b+1]),f(T[w+1][b]))}}function l(y){let v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=_(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(x,1-S)}m(),h()}function h(){for(let y=0;y<a.length;y+=6){let v=a[y+0],x=a[y+2],S=a[y+4],E=Math.max(v,x,S),T=Math.min(v,x,S);E>.9&&T<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function m(){let y=new L,v=new L,x=new L,S=new L,E=new ce,T=new ce,w=new ce;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),E.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),w.set(a[b+4],a[b+5]),S.copy(y).add(v).add(x).divideScalar(3);let P=_(S);g(E,b+0,y,P),g(T,b+2,v,P),g(w,b+4,x,P)}}function g(y,v,x,S){S<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=S/2/Math.PI+.5)}function _(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var ls=class extends Ni{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ni().fromJSON(i))}return this}},Hh=class{static triangulate(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,a=o0(e,0,r,n,!0),o=[];if(!a||a.next===a.prev)return o;let c,l,u,h,f,d,m;if(i&&(a=qx(e,t,a,n)),e.length>80*n){c=u=e[0],l=h=e[1];for(let g=n;g<r;g+=n)f=e[g],d=e[g+1],f<c&&(c=f),d<l&&(l=d),f>u&&(u=f),d>h&&(h=d);m=Math.max(u-c,h-l),m=m!==0?32767/m:0}return zo(a,o,n,c,l,m,0),o}};function o0(s,e,t,n,i){let r,a;if(i===iv(s,e,t,n)>0)for(r=e;r<t;r+=n)a=hm(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=hm(r,s[r],s[r+1],a);return a&&vu(a,a.next)&&(Ho(a),a=a.next),a}function yr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vu(t,t.next)||zt(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Jx(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Vx(s,n,i,r):Gx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ho(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Wx(yr(s),e,t),zo(s,e,t,n,i,r,2)):a===2&&Xx(s,e,t,n,i,r):zo(yr(s),e,t,n,i,r,1);break}}}function Gx(s){let e=s.prev,t=s,n=s.next;if(zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=i<r?i<a?i:a:r<a?r:a,h=o<c?o<l?o:l:c<l?c:l,f=i>r?i>a?i:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&fa(i,o,r,c,a,l,m.x,m.y)&&zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(zt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,u=i.y,h=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=u<h?u<f?u:f:h<f?h:f,g=o>c?o>l?o:l:c>l?c:l,_=u>h?u>f?u:f:h>f?h:f,p=Gh(d,m,e,t,n),y=Gh(g,_,e,t,n),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=p&&x&&x.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=_&&v!==i&&v!==a&&fa(o,u,c,h,l,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=g&&x.y>=m&&x.y<=_&&x!==i&&x!==a&&fa(o,u,c,h,l,f,x.x,x.y)&&zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=_&&v!==i&&v!==a&&fa(o,u,c,h,l,f,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=g&&x.y>=m&&x.y<=_&&x!==i&&x!==a&&fa(o,u,c,h,l,f,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wx(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!vu(i,r)&&c0(i,n,n.next,r)&&ko(i,r)&&ko(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ho(n),Ho(n.next),n=s=r),n=n.next}while(n!==s);return yr(n)}function Xx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ev(a,o)){let c=l0(a,o);a=yr(a,a.next),c=yr(c,c.next),zo(a,e,t,n,i,r,0),zo(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function qx(s,e,t,n){let i=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=o0(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Qx(l));for(i.sort(Yx),r=0;r<i.length;r++)t=Zx(i[r],t);return t}function Yx(s,e){return s.x-e.x}function Zx(s,e){let t=Kx(s,e);if(!t)return e;let n=l0(t,s);return yr(n,n.next),yr(t,t.next)}function Kx(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,c=i.x,l=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&fa(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),ko(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&$x(i,t)))&&(i=t,u=h)),t=t.next;while(t!==o);return i}function $x(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function Jx(s,e,t,n){let i=s;do i.z===0&&(i.z=Gh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,jx(i)}function jx(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function Gh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Qx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function fa(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ev(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!tv(s,e)&&(ko(s,e)&&ko(e,s)&&nv(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||vu(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vu(s,e){return s.x===e.x&&s.y===e.y}function c0(s,e,t,n){let i=el(zt(s,e,t)),r=el(zt(s,e,n)),a=el(zt(t,n,s)),o=el(zt(t,n,e));return!!(i!==r&&a!==o||i===0&&Qc(s,t,e)||r===0&&Qc(s,n,e)||a===0&&Qc(t,s,n)||o===0&&Qc(t,e,n))}function Qc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function el(s){return s>0?1:s<0?-1:0}function tv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&c0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ko(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function nv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function l0(s,e){let t=new Vh(s.i,s.x,s.y),n=new Vh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hm(s,e,t,n){let i=new Vh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ho(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iv(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var pa=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];fm(e),dm(n,e);let a=e.length;t.forEach(fm);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,dm(n,t[c]);let o=Hh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function fm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function dm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Go=class s extends Mt{constructor(e=new ls([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sv,v,x=!1,S,E,T,w;p&&(v=p.getSpacedPoints(u),x=!0,f=!1,S=p.computeFrenetFrames(u,!1),E=new L,T=new L,w=new L),f||(_=0,d=0,m=0,g=0);let M=o.extractPoints(l),b=M.shape,P=M.holes;if(!pa.isClockWise(b)){b=b.reverse();for(let re=0,ie=P.length;re<ie;re++){let I=P[re];pa.isClockWise(I)&&(P[re]=I.reverse())}}let D=pa.triangulateShape(b,P),F=b;for(let re=0,ie=P.length;re<ie;re++){let I=P[re];b=b.concat(I)}function W(re,ie,I){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ie,I)}let k=b.length,J=D.length;function q(re,ie,I){let Le,se,Me,he=re.x-ie.x,De=re.y-ie.y,ge=I.x-re.x,C=I.y-re.y,A=he*he+De*De,X=he*C-De*ge;if(Math.abs(X)>Number.EPSILON){let V=Math.sqrt(A),te=Math.sqrt(ge*ge+C*C),Q=ie.x-De/V,Re=ie.y+he/V,_e=I.x-C/te,be=I.y+ge/te,Ke=((_e-Q)*C-(be-Re)*ge)/(he*C-De*ge);Le=Q+he*Ke-re.x,se=Re+De*Ke-re.y;let ae=Le*Le+se*se;if(ae<=2)return new ce(Le,se);Me=Math.sqrt(ae/2)}else{let V=!1;he>Number.EPSILON?ge>Number.EPSILON&&(V=!0):he<-Number.EPSILON?ge<-Number.EPSILON&&(V=!0):Math.sign(De)===Math.sign(C)&&(V=!0),V?(Le=-De,se=he,Me=Math.sqrt(A)):(Le=he,se=De,Me=Math.sqrt(A/2))}return new ce(Le/Me,se/Me)}let ue=[];for(let re=0,ie=F.length,I=ie-1,Le=re+1;re<ie;re++,I++,Le++)I===ie&&(I=0),Le===ie&&(Le=0),ue[re]=q(F[re],F[I],F[Le]);let fe=[],ve,Fe=ue.concat();for(let re=0,ie=P.length;re<ie;re++){let I=P[re];ve=[];for(let Le=0,se=I.length,Me=se-1,he=Le+1;Le<se;Le++,Me++,he++)Me===se&&(Me=0),he===se&&(he=0),ve[Le]=q(I[Le],I[Me],I[he]);fe.push(ve),Fe=Fe.concat(ve)}for(let re=0;re<_;re++){let ie=re/_,I=d*Math.cos(ie*Math.PI/2),Le=m*Math.sin(ie*Math.PI/2)+g;for(let se=0,Me=F.length;se<Me;se++){let he=W(F[se],ue[se],Le);pe(he.x,he.y,-I)}for(let se=0,Me=P.length;se<Me;se++){let he=P[se];ve=fe[se];for(let De=0,ge=he.length;De<ge;De++){let C=W(he[De],ve[De],Le);pe(C.x,C.y,-I)}}}let ht=m+g;for(let re=0;re<k;re++){let ie=f?W(b[re],Fe[re],ht):b[re];x?(T.copy(S.normals[0]).multiplyScalar(ie.x),E.copy(S.binormals[0]).multiplyScalar(ie.y),w.copy(v[0]).add(T).add(E),pe(w.x,w.y,w.z)):pe(ie.x,ie.y,0)}for(let re=1;re<=u;re++)for(let ie=0;ie<k;ie++){let I=f?W(b[ie],Fe[ie],ht):b[ie];x?(T.copy(S.normals[re]).multiplyScalar(I.x),E.copy(S.binormals[re]).multiplyScalar(I.y),w.copy(v[re]).add(T).add(E),pe(w.x,w.y,w.z)):pe(I.x,I.y,h/u*re)}for(let re=_-1;re>=0;re--){let ie=re/_,I=d*Math.cos(ie*Math.PI/2),Le=m*Math.sin(ie*Math.PI/2)+g;for(let se=0,Me=F.length;se<Me;se++){let he=W(F[se],ue[se],Le);pe(he.x,he.y,h+I)}for(let se=0,Me=P.length;se<Me;se++){let he=P[se];ve=fe[se];for(let De=0,ge=he.length;De<ge;De++){let C=W(he[De],ve[De],Le);x?pe(C.x,C.y+v[u-1].y,v[u-1].x+I):pe(C.x,C.y,h+I)}}}$(),oe();function $(){let re=i.length/3;if(f){let ie=0,I=k*ie;for(let Le=0;Le<J;Le++){let se=D[Le];Ne(se[2]+I,se[1]+I,se[0]+I)}ie=u+_*2,I=k*ie;for(let Le=0;Le<J;Le++){let se=D[Le];Ne(se[0]+I,se[1]+I,se[2]+I)}}else{for(let ie=0;ie<J;ie++){let I=D[ie];Ne(I[2],I[1],I[0])}for(let ie=0;ie<J;ie++){let I=D[ie];Ne(I[0]+k*u,I[1]+k*u,I[2]+k*u)}}n.addGroup(re,i.length/3-re,0)}function oe(){let re=i.length/3,ie=0;Ce(F,ie),ie+=F.length;for(let I=0,Le=P.length;I<Le;I++){let se=P[I];Ce(se,ie),ie+=se.length}n.addGroup(re,i.length/3-re,1)}function Ce(re,ie){let I=re.length;for(;--I>=0;){let Le=I,se=I-1;se<0&&(se=re.length-1);for(let Me=0,he=u+_*2;Me<he;Me++){let De=k*Me,ge=k*(Me+1),C=ie+Le+De,A=ie+se+De,X=ie+se+ge,V=ie+Le+ge;rt(C,A,X,V)}}}function pe(re,ie,I){c.push(re),c.push(ie),c.push(I)}function Ne(re,ie,I){Te(re),Te(ie),Te(I);let Le=i.length/3,se=y.generateTopUV(n,i,Le-3,Le-2,Le-1);ct(se[0]),ct(se[1]),ct(se[2])}function rt(re,ie,I,Le){Te(re),Te(ie),Te(Le),Te(ie),Te(I),Te(Le);let se=i.length/3,Me=y.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);ct(Me[0]),ct(Me[1]),ct(Me[3]),ct(Me[1]),ct(Me[2]),ct(Me[3])}function Te(re){i.push(c[re*3+0]),i.push(c[re*3+1]),i.push(c[re*3+2])}function ct(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new kh[i.type]().fromJSON(i)),new s(n,e.options)}},sv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ce(r,a),new ce(o,c),new ce(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],g=e[r*3],_=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ce(a,1-c),new ce(l,1-h),new ce(f,1-m),new ce(g,1-p)]:[new ce(o,1-c),new ce(u,1-h),new ce(d,1-m),new ce(_,1-p)]}};function rv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vo=class s extends xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Rn=class s extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,f=t/c,d=[],m=[],g=[],_=[];for(let p=0;p<u;p++){let y=p*f-a;for(let v=0;v<l;v++){let x=v*h-r;m.push(x,-y,0),g.push(0,0,1),_.push(v/o),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let v=y+l*p,x=y+l*(p+1),S=y+1+l*(p+1),E=y+1+l*p;d.push(v,x,E),d.push(x,S,E)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class s extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/i,d=new L,m=new ce;for(let g=0;g<=i;g++){for(let _=0;_<=n;_++){let p=r+_/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let g=0;g<i;g++){let _=g*(n+1);for(let p=0;p<n;p++){let y=p+_,v=y,x=y+n+1,S=y+n+2,E=y+1;o.push(v,x,E),o.push(x,S,E)}}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mr=class s extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,f=new L,d=[],m=[],g=[],_=[];for(let p=0;p<=n;p++){let y=[],v=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let E=S/t;h.x=-e*Math.cos(i+E*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(i+E*r)*Math.sin(a+v*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),_.push(E+x,1-v),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],x=u[p][y],S=u[p+1][y],E=u[p+1][y+1];(p!==0||a>0)&&d.push(v,x,E),(p!==n-1||c<Math.PI)&&d.push(x,S,E)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var us=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ff,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ca=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function av(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ov(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function pm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function u0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var hs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,o=2*t-n;break;case Oh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fh:a=e,c=2*n-t;break;case Oh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),g=m*m,_=g*m,p=-f*_+2*f*g-f*m,y=(1+f)*_+(-1.5-2*f)*g+(-.5+f)*m+1,v=(-1-d)*_+(1.5+d)*g+.5*m,x=d*_-d*g;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+y*a[l+S]+v*a[c+S]+x*a[h+S];return r}},Ml=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},bl=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&av(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let g=t[h+m];if(g!==t[f+m]||g!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=gr;var fs=class extends Qn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=mr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Qn{};Xo.prototype.ValueTypeName="color";var Fi=class extends Qn{};Fi.prototype.ValueTypeName="number";var Sl=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)mi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Oi=class extends Qn{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Qn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=mr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Qn{};Bi.prototype.ValueTypeName="vector";var qo=class{constructor(e="",t=-1,n=[],i=Xm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(lv(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=ov(c);c=pm(c,1,u),l=pm(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,g){if(d.length!==0){let _=[],p=[];u0(d,_,p,m),_.length!==0&&g.push(new h(f,_,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(let g in d){let _=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let v=f[m];_.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new Fi(".morphTargetInfluence["+g+"]",_,p))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Bi,d+".position",f,"pos",i),n(Oi,d+".quaternion",f,"rot",i),n(Bi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function cv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Xo;case"quaternion":return Oi;case"bool":case"boolean":return fs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function lv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cv(s.type);if(s.times===void 0){let t=[],n=[];u0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var is={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Tl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},h0=new Tl,zi=class{constructor(e){this.manager=e!==void 0?e:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},Wh=class extends Error{constructor(e,t){super(e),this.response=t}},Pa=class extends zi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=is.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:i});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ns[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,g=0,_=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:x})=>{if(v)p.close();else{g+=x.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let E=0,T=u.length;E<T;E++){let w=u[E];w.onProgress&&w.onProgress(S)}p.enqueue(x),y()}},v=>{p.error(v)})}}});return new Response(_)}else throw new Wh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{is.add(e,l);let u=ns[e];delete ns[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),l;delete ns[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var El=class extends zi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=is.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ga("img");function c(){u(),is.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var br=class extends zi{constructor(e){super(e)}load(e,t,n,i){let r=new nn,a=new El(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Sr=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Tr=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new Ve,mm=new L,gm=new L,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(mm),gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gm),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xh=class extends Yo{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zo=class extends Sr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_m=new Ve,fo=new L,Dh=new L,qh=class extends Yo{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(fo),Dh.copy(n.position),Dh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dh),n.updateMatrixWorld(),i.makeTranslation(-fo.x,-fo.y,-fo.z),_m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_m)}},ki=class extends Sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Er=class extends To{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Yo{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ko=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=is.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return is.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),is.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});is.add(e,c),r.manager.itemStart(e)}};var wl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var yf="\\[\\]\\.:\\/",uv=new RegExp("["+yf+"]","g"),Mf="[^"+yf+"]",hv="[^"+yf.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",Mf),dv=/(WCOD+)?/.source.replace("WCOD",hv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mf),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mf),gv=new RegExp("^"+fv+dv+pv+mv+"$"),_v=["material","materials","bones","map"],Zh=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_v.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Zh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);function bf(s,e,t,n){let i=xv(n);switch(t){case rf:return s*e;case of:return s*e;case cf:return s*e*2;case Gl:return s*e/i.components*i.byteLength;case Vl:return s*e/i.components*i.byteLength;case lf:return s*e*2/i.components*i.byteLength;case Wl:return s*e*2/i.components*i.byteLength;case af:return s*e*3/i.components*i.byteLength;case ti:return s*e*4/i.components*i.byteLength;case Xl:return s*e*4/i.components*i.byteLength;case jo:case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Kl:return Math.max(s,16)*Math.max(e,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(e,8)/2;case $l:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case tu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case nu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case cu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case uu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nc:case du:case pu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case uf:case mu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case gu:case _u:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(s){switch(s){case Gi:case tf:return{byteLength:1,components:1};case Da:case nf:case Ua:return{byteLength:2,components:1};case kl:case Hl:return{byteLength:2,components:4};case zs:case zl:case gi:return{byteLength:4,components:1};case sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function N0(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function yv(s){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wv=`#define PI 3.141592653589793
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
} // validated`,Xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cy=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,vy=`struct PhysicalMaterial {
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
}`,yy=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,cM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,NM=`uniform vec3 diffuse;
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
}`,FM=`#define LAMBERT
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
}`,OM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,kM=`#define NORMAL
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
}`,HM=`#define NORMAL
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
}`,GM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,YM=`#define TOON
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
}`,ZM=`uniform float size;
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
}`,KM=`uniform vec3 diffuse;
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
}`,$M=`#include <common>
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
}`,JM=`uniform vec3 color;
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
}`,jM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Mv,alphahash_pars_fragment:bv,alphamap_fragment:Sv,alphamap_pars_fragment:Tv,alphatest_fragment:Ev,alphatest_pars_fragment:wv,aomap_fragment:Av,aomap_pars_fragment:Rv,batching_pars_vertex:Cv,batching_vertex:Pv,begin_vertex:Iv,beginnormal_vertex:Lv,bsdfs:Dv,iridescence_fragment:Uv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Fv,clipping_planes_pars_fragment:Ov,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:zv,color_fragment:kv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Vv,common:Wv,cube_uv_reflection_fragment:Xv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Yv,displacementmap_vertex:Zv,emissivemap_fragment:Kv,emissivemap_pars_fragment:$v,colorspace_fragment:Jv,colorspace_pars_fragment:jv,envmap_fragment:Qv,envmap_common_pars_fragment:ey,envmap_pars_fragment:ty,envmap_pars_vertex:ny,envmap_physical_pars_fragment:dy,envmap_vertex:iy,fog_vertex:sy,fog_pars_vertex:ry,fog_fragment:ay,fog_pars_fragment:oy,gradientmap_pars_fragment:cy,lightmap_pars_fragment:ly,lights_lambert_fragment:uy,lights_lambert_pars_fragment:hy,lights_pars_begin:fy,lights_toon_fragment:py,lights_toon_pars_fragment:my,lights_phong_fragment:gy,lights_phong_pars_fragment:_y,lights_physical_fragment:xy,lights_physical_pars_fragment:vy,lights_fragment_begin:yy,lights_fragment_maps:My,lights_fragment_end:by,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:Ty,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:wy,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Py,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Dy,morphcolor_vertex:Uy,morphnormal_vertex:Ny,morphtarget_pars_vertex:Fy,morphtarget_vertex:Oy,normal_fragment_begin:By,normal_fragment_maps:zy,normal_pars_fragment:ky,normal_pars_vertex:Hy,normal_vertex:Gy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Yy,opaque_fragment:Zy,packing:Ky,premultiplied_alpha_fragment:$y,project_vertex:Jy,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:sM,shadowmask_pars_fragment:rM,skinbase_vertex:aM,skinning_pars_vertex:oM,skinning_vertex:cM,skinnormal_vertex:lM,specularmap_fragment:uM,specularmap_pars_fragment:hM,tonemapping_fragment:fM,tonemapping_pars_fragment:dM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:_M,uv_vertex:xM,worldpos_vertex:vM,background_vert:yM,background_frag:MM,backgroundCube_vert:bM,backgroundCube_frag:SM,cube_vert:TM,cube_frag:EM,depth_vert:wM,depth_frag:AM,distanceRGBA_vert:RM,distanceRGBA_frag:CM,equirect_vert:PM,equirect_frag:IM,linedashed_vert:LM,linedashed_frag:DM,meshbasic_vert:UM,meshbasic_frag:NM,meshlambert_vert:FM,meshlambert_frag:OM,meshmatcap_vert:BM,meshmatcap_frag:zM,meshnormal_vert:kM,meshnormal_frag:HM,meshphong_vert:GM,meshphong_frag:VM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:qM,meshtoon_frag:YM,points_vert:ZM,points_frag:KM,shadow_vert:$M,shadow_frag:JM,sprite_vert:jM,sprite_frag:QM},xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vi={basic:{uniforms:vn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:vn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:vn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:vn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:vn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:vn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:vn([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:vn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:vn([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:vn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:vn([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:vn([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:vn([xe.lights,xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Vi.physical={uniforms:vn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var yu={r:0,b:0,g:0},Ir=new wi,e1=new Ve;function t1(s,e,t,n,i,r,a){let o=new Oe(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function g(v){let x=!1,S=m(v);S===null?p(o,c):S&&S.isColor&&(p(S,1),x=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,x){let S=m(x);S&&(S.isCubeTexture||S.mapping===Jo)?(u===void 0&&(u=new Je(new xa(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Pr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ir.copy(x.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Ir)),u.material.toneMapped=lt.getTransfer(S.colorSpace)!==St,(h!==S||f!==S.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Je(new Rn(2,2),new Pt({name:"BackgroundMaterial",uniforms:Pr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==St,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(yu,xf(s)),n.buffers.color.setClear(yu.r,yu.g,yu.b,x,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:g,addToRenderList:_,dispose:y}}function n1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(b,P,B,D,F){let W=!1,k=h(D,B,P);r!==k&&(r=k,l(r.object)),W=d(b,D,B,F),W&&m(b,D,B,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(b,P,B,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,P,B){let D=B.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let W=F[P.id];W===void 0&&(W={},F[P.id]=W);let k=W[D];return k===void 0&&(k=f(c()),W[D]=k),k}function f(b){let P=[],B=[],D=[];for(let F=0;F<t;F++)P[F]=0,B[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,P,B,D){let F=r.attributes,W=P.attributes,k=0,J=B.getAttributes();for(let q in J)if(J[q].location>=0){let fe=F[q],ve=W[q];if(ve===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),fe===void 0||fe.attribute!==ve||ve&&fe.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(b,P,B,D){let F={},W=P.attributes,k=0,J=B.getAttributes();for(let q in J)if(J[q].location>=0){let fe=W[q];fe===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));let ve={};ve.attribute=fe,fe&&fe.data&&(ve.data=fe.data),F[q]=ve,k++}r.attributes=F,r.attributesNum=k,r.index=D}function g(){let b=r.newAttributes;for(let P=0,B=b.length;P<B;P++)b[P]=0}function _(b){p(b,0)}function p(b,P){let B=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;B[b]=1,D[b]===0&&(s.enableVertexAttribArray(b),D[b]=1),F[b]!==P&&(s.vertexAttribDivisor(b,P),F[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let B=0,D=P.length;B<D;B++)P[B]!==b[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function v(b,P,B,D,F,W,k){k===!0?s.vertexAttribIPointer(b,P,B,F,W):s.vertexAttribPointer(b,P,B,D,F,W)}function x(b,P,B,D){g();let F=D.attributes,W=B.getAttributes(),k=P.defaultAttributeValues;for(let J in W){let q=W[J];if(q.location>=0){let ue=F[J];if(ue===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){let fe=ue.normalized,ve=ue.itemSize,Fe=e.get(ue);if(Fe===void 0)continue;let ht=Fe.buffer,$=Fe.type,oe=Fe.bytesPerElement,Ce=$===s.INT||$===s.UNSIGNED_INT||ue.gpuType===zl;if(ue.isInterleavedBufferAttribute){let pe=ue.data,Ne=pe.stride,rt=ue.offset;if(pe.isInstancedInterleavedBuffer){for(let Te=0;Te<q.locationSize;Te++)p(q.location+Te,pe.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Te=0;Te<q.locationSize;Te++)_(q.location+Te);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let Te=0;Te<q.locationSize;Te++)v(q.location+Te,ve/q.locationSize,$,fe,Ne*oe,(rt+ve/q.locationSize*Te)*oe,Ce)}else{if(ue.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)p(q.location+pe,ue.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let pe=0;pe<q.locationSize;pe++)_(q.location+pe);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let pe=0;pe<q.locationSize;pe++)v(q.location+pe,ve/q.locationSize,$,fe,ve*oe,ve/q.locationSize*pe*oe,Ce)}}else if(k!==void 0){let fe=k[J];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(q.location,fe);break;case 3:s.vertexAttrib3fv(q.location,fe);break;case 4:s.vertexAttrib4fv(q.location,fe);break;default:s.vertexAttrib1fv(q.location,fe)}}}}y()}function S(){w();for(let b in n){let P=n[b];for(let B in P){let D=P[B];for(let F in D)u(D[F].object),delete D[F];delete P[B]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let B in P){let D=P[B];for(let F in D)u(D[F].object),delete D[F];delete P[B]}delete n[b.id]}function T(b){for(let P in n){let B=n[P];if(B[b.id]===void 0)continue;let D=B[b.id];for(let F in D)u(D[F].object),delete D[F];delete B[b.id]}}function w(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function i1(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function s1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==ti&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let w=T===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Gi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gi&&!w)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:E}}function r1(s){let e=this,t=null,n=0,i=!1,r=!1,a=new di,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,g=h.clipIntersection,_=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!_)r?u(null):l();else{let y=r?0:n,v=y*4,x=p.clippingState||null;c.value=x,x=u(m,f,v,d);for(let S=0;S!==v;++S)x[S]=t[S];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let g=h!==null?h.length:0,_=null;if(g!==0){if(_=c.value,m!==!0||_===null){let p=d+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<p)&&(_=new Float32Array(p));for(let v=0,x=d;v!==g;++v,x+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(_,x),_[x+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}function a1(s){let e=new WeakMap;function t(a,o){return o===Fl?a.mapping=wr:o===Ol&&(a.mapping=Ar),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fl||o===Ol)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ll(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Oa=4,f0=[.125,.215,.35,.446,.526,.582],Ur=20,Sf=new Er,d0=new Oe,Tf=null,Ef=0,wf=0,Af=!1,Dr=(1+Math.sqrt(5))/2,Fa=1/Dr,p0=[new L(-Dr,Fa,0),new L(Dr,Fa,0),new L(-Fa,0,Dr),new L(Fa,0,Dr),new L(0,Dr,-Fa),new L(0,Dr,Fa),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],o1=new L,za=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=o1}=r;Tf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tf,Ef,wf),this._renderer.xr.enabled=Af,e.scissorTest=!1,Mu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),Af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Ua,format:ti,colorSpace:hn,depthBuffer:!1},i=m0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=m0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(r)),this._blurMaterial=l1(r,e,t)}return i}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Sf)}_sceneToCubeUV(e,t,n,i,r){let c=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(d0),h.toneMapping=xs,h.autoClear=!1;let m=new xn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new Je(new xa,m),_=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(d0),_=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let x=this._cubeSize;Mu(i,v*x,y>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===wr||e.mapping===Ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=g0());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Mu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Sf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=p0[(i-r-1)%p0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Je(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ur-1),g=r/m,_=isFinite(r)?1+Math.floor(u*g):Ur;_>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Ur}`);let p=[],y=0;for(let T=0;T<Ur;++T){let w=T/g,M=Math.exp(-w*w/2);p.push(M),T===0?y+=M:T<_&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let x=this._sizeLods[i],S=3*x*(i>v-Oa?i-v+Oa:0),E=4*(this._cubeSize-x);Mu(t,S,E,3*x,2*x),c.setRenderTarget(t),c.render(h,Sf)}};function c1(s){let e=[],t=[],n=[],i=s,r=s-Oa+1+f0.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Oa?c=f0[a-s+Oa-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,g=3,_=2,p=1,y=new Float32Array(g*m*d),v=new Float32Array(_*m*d),x=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,w=E>2?0:-1,M=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];y.set(M,g*m*E),v.set(f,_*m*E);let b=[E,E,E,E,E,E];x.set(b,p*m*E)}let S=new Mt;S.setAttribute("position",new ut(y,g)),S.setAttribute("uv",new ut(v,_)),S.setAttribute("faceIndex",new ut(x,p)),e.push(S),i>Oa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function m0(s,e,t){let n=new Ui(s,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mu(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function l1(s,e,t){let n=new Float32Array(Ur),i=new L(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Of(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function g0(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Of(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function _0(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Of(){return`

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
	`}function u1(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Fl||c===Ol,u=c===wr||c===Ar;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new za(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new za(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function h1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function f1(s,e,t,n){let i={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let v=0,x=y.length;v<x;v+=3){let S=y[v+0],E=y[v+1],T=y[v+2];f.push(S,E,E,T,T,S)}}else if(m!==void 0){let y=m.array;g=m.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let S=v+0,E=v+1,T=v+2;f.push(S,E,E,T,T,S)}}else return;let _=new(_f(f)?So:bo)(f,1);_.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,_)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function d1(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];t.update(_,n,1)}function h(f,d,m,g){if(m===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],g[p]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*g[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function p1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function m1(s,e,t){let n=new WeakMap,i=new at;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let x=o.attributes.position.count*v,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*S*4*h),T=new yo(E,x,S,h);T.type=gi,T.needsUpdate=!0;let w=v*4;for(let b=0;b<h;b++){let P=_[b],B=p[b],D=y[b],F=x*S*4*b;for(let W=0;W<P.count;W++){let k=W*w;d===!0&&(i.fromBufferAttribute(P,W),E[F+k+0]=i.x,E[F+k+1]=i.y,E[F+k+2]=i.z,E[F+k+3]=0),m===!0&&(i.fromBufferAttribute(B,W),E[F+k+4]=i.x,E[F+k+5]=i.y,E[F+k+6]=i.z,E[F+k+7]=0),g===!0&&(i.fromBufferAttribute(D,W),E[F+k+8]=i.x,E[F+k+9]=i.y,E[F+k+10]=i.z,E[F+k+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:T,size:new ce(x,S)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function g1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var F0=new nn,x0=new Io(1,1),O0=new yo,B0=new ol,z0=new Eo,v0=[],y0=[],M0=new Float32Array(16),b0=new Float32Array(9),S0=new Float32Array(4);function ka(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=v0[i];if(r===void 0&&(r=new Float32Array(i),v0[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Tu(s,e){let t=y0[e];t===void 0&&(t=new Int32Array(e),y0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function M1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;S0.set(n),s.uniformMatrix2fv(this.addr,!1,S0),rn(t,n)}}function b1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;b0.set(n),s.uniformMatrix3fv(this.addr,!1,b0),rn(t,n)}}function S1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;M0.set(n),s.uniformMatrix4fv(this.addr,!1,M0),rn(t,n)}}function T1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function w1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function A1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function R1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function C1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function P1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function I1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function L1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(x0.compareFunction=df,r=x0):r=F0,t.setTexture2D(e||r,i)}function D1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||B0,i)}function U1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||z0,i)}function N1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||O0,i)}function F1(s){switch(s){case 5126:return _1;case 35664:return x1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return w1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}function O1(s,e){s.uniform1fv(this.addr,e)}function B1(s,e){let t=ka(e,this.size,2);s.uniform2fv(this.addr,t)}function z1(s,e){let t=ka(e,this.size,3);s.uniform3fv(this.addr,t)}function k1(s,e){let t=ka(e,this.size,4);s.uniform4fv(this.addr,t)}function H1(s,e){let t=ka(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function G1(s,e){let t=ka(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function V1(s,e){let t=ka(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function W1(s,e){s.uniform1iv(this.addr,e)}function X1(s,e){s.uniform2iv(this.addr,e)}function q1(s,e){s.uniform3iv(this.addr,e)}function Y1(s,e){s.uniform4iv(this.addr,e)}function Z1(s,e){s.uniform1uiv(this.addr,e)}function K1(s,e){s.uniform2uiv(this.addr,e)}function $1(s,e){s.uniform3uiv(this.addr,e)}function J1(s,e){s.uniform4uiv(this.addr,e)}function j1(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||F0,r[a])}function Q1(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||B0,r[a])}function eb(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||z0,r[a])}function tb(s,e,t){let n=this.cache,i=e.length,r=Tu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||O0,r[a])}function nb(s){switch(s){case 5126:return O1;case 35664:return B1;case 35665:return z1;case 35666:return k1;case 35674:return H1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return K1;case 36295:return $1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}var Cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},Pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nb(t.type)}},If=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function T0(s,e){s.seq.push(e),s.map[e.id]=e}function ib(s,e,t){let n=s.name,i=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),a=Rf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){T0(t,l===void 0?new Cf(o,s,e):new Pf(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new If(o),T0(t,h)),t=h}}}var Ba=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);ib(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function E0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var sb=37297,rb=0;function ab(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var w0=new Ze;function ob(s){lt._getMatrix(w0,lt.workingColorSpace,s);let e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case xo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function A0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ab(s.getShaderSource(e),a)}else return i}function cb(s,e){let t=ob(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lb(s,e){let t;switch(e){case Bm:t="Linear";break;case zm:t="Reinhard";break;case km:t="Cineon";break;case Nl:t="ACESFilmic";break;case Gm:t="AgX";break;case Vm:t="Neutral";break;case Hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bu=new L;function ub(){lt.getLuminanceCoefficients(bu);let s=bu.x.toFixed(4),e=bu.y.toFixed(4),t=bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function fb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function db(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function sc(s){return s!==""}function R0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function C0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lf(s){return s.replace(pb,gb)}var mb=new Map;function gb(s,e){let t=tt[e];if(t===void 0){let n=mb.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lf(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(s){return s.replace(_b,xb)}function xb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function I0(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function yb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case wr:case Ar:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mb(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ar&&(e="ENVMAP_MODE_REFRACTION"),e}function bb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qh:e="ENVMAP_BLENDING_MULTIPLY";break;case Fm:e="ENVMAP_BLENDING_MIX";break;case Om:e="ENVMAP_BLENDING_ADD";break}return e}function Sb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=vb(t),l=yb(t),u=Mb(t),h=bb(t),f=Sb(t),d=hb(t),m=fb(r),g=i.createProgram(),_,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sc).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sc).join(`
`),p.length>0&&(p+=`
`)):(_=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),p=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?tt.tonemapping_pars_fragment:"",t.toneMapping!==xs?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),a=Lf(a),a=R0(a,t),a=C0(a,t),o=Lf(o),o=R0(o,t),o=C0(o,t),a=P0(a),o=P0(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+_+a,x=y+p+o,S=E0(i,i.VERTEX_SHADER,v),E=E0(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(g).trim(),D=i.getShaderInfoLog(S).trim(),F=i.getShaderInfoLog(E).trim(),W=!0,k=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,E);else{let J=A0(i,S,"vertex"),q=A0(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+J+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||F==="")&&(k=!1);k&&(P.diagnostics={runnable:W,programLog:B,vertexShader:{log:D,prefix:_},fragmentShader:{log:F,prefix:p}})}i.deleteShader(S),i.deleteShader(E),w=new Ba(i,g),M=db(i,g)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,sb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var Eb=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uf(e),t.set(e,n)),n}},Uf=class{constructor(e){this.id=Eb++,this.code=e,this.usedTimes=0}};function wb(s,e,t,n,i,r,a){let o=new Mo,c=new Df,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,b,P,B,D){let F=B.fog,W=D.geometry,k=M.isMeshStandardMaterial?B.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),q=J&&J.mapping===Jo?J.image.height:null,ue=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ve=fe!==void 0?fe.length:0,Fe=0;W.morphAttributes.position!==void 0&&(Fe=1),W.morphAttributes.normal!==void 0&&(Fe=2),W.morphAttributes.color!==void 0&&(Fe=3);let ht,$,oe,Ce;if(ue){let Ge=Vi[ue];ht=Ge.vertexShader,$=Ge.fragmentShader}else ht=M.vertexShader,$=M.fragmentShader,c.update(M),oe=c.getVertexShaderID(M),Ce=c.getFragmentShaderID(M);let pe=s.getRenderTarget(),Ne=s.state.buffers.depth.getReversed(),rt=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,ct=!!M.map,re=!!M.matcap,ie=!!J,I=!!M.aoMap,Le=!!M.lightMap,se=!!M.bumpMap,Me=!!M.normalMap,he=!!M.displacementMap,De=!!M.emissiveMap,ge=!!M.metalnessMap,C=!!M.roughnessMap,A=M.anisotropy>0,X=M.clearcoat>0,V=M.dispersion>0,te=M.iridescence>0,Q=M.sheen>0,Re=M.transmission>0,_e=A&&!!M.anisotropyMap,be=X&&!!M.clearcoatMap,Ke=X&&!!M.clearcoatNormalMap,ae=X&&!!M.clearcoatRoughnessMap,Ae=te&&!!M.iridescenceMap,ze=te&&!!M.iridescenceThicknessMap,He=Q&&!!M.sheenColorMap,Ee=Q&&!!M.sheenRoughnessMap,$e=!!M.specularMap,Xe=!!M.specularColorMap,_t=!!M.specularIntensityMap,z=Re&&!!M.transmissionMap,O=Re&&!!M.thicknessMap,N=!!M.gradientMap,U=!!M.alphaMap,j=M.alphaTest>0,Y=!!M.alphaHash,me=!!M.extensions,Ue=xs;M.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Ue=s.toneMapping);let st={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:ht,fragmentShader:$,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:Ce,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:rt,instancingColor:rt&&D.instanceColor!==null,instancingMorph:rt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:hn,alphaToCoverage:!!M.alphaToCoverage,map:ct,matcap:re,envMap:ie,envMapMode:ie&&J.mapping,envMapCubeUVHeight:q,aoMap:I,lightMap:Le,bumpMap:se,normalMap:Me,displacementMap:f&&he,emissiveMap:De,normalMapObjectSpace:Me&&M.normalMapType===Ym,normalMapTangentSpace:Me&&M.normalMapType===ff,metalnessMap:ge,roughnessMap:C,anisotropy:A,anisotropyMap:_e,clearcoat:X,clearcoatMap:be,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ae,dispersion:V,iridescence:te,iridescenceMap:Ae,iridescenceThicknessMap:ze,sheen:Q,sheenColorMap:He,sheenRoughnessMap:Ee,specularMap:$e,specularColorMap:Xe,specularIntensityMap:_t,transmission:Re,transmissionMap:z,thicknessMap:O,gradientMap:N,opaque:M.transparent===!1&&M.blending===hr&&M.alphaToCoverage===!1,alphaMap:U,alphaTest:j,alphaHash:Y,combine:M.combine,mapUv:ct&&g(M.map.channel),aoMapUv:I&&g(M.aoMap.channel),lightMapUv:Le&&g(M.lightMap.channel),bumpMapUv:se&&g(M.bumpMap.channel),normalMapUv:Me&&g(M.normalMap.channel),displacementMapUv:he&&g(M.displacementMap.channel),emissiveMapUv:De&&g(M.emissiveMap.channel),metalnessMapUv:ge&&g(M.metalnessMap.channel),roughnessMapUv:C&&g(M.roughnessMap.channel),anisotropyMapUv:_e&&g(M.anisotropyMap.channel),clearcoatMapUv:be&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(M.sheenRoughnessMap.channel),specularMapUv:$e&&g(M.specularMap.channel),specularColorMapUv:Xe&&g(M.specularColorMap.channel),specularIntensityMapUv:_t&&g(M.specularIntensityMap.channel),transmissionMapUv:z&&g(M.transmissionMap.channel),thicknessMapUv:O&&g(M.thicknessMap.channel),alphaMapUv:U&&g(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Me||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(ct||U),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ue,decodeVideoTexture:ct&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:De&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:me&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&M.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let b=m[M.type],P;if(b){let B=Vi[b];P=a0.clone(B.uniforms)}else P=M.uniforms;return P}function S(M,b){let P;for(let B=0,D=u.length;B<D;B++){let F=u[B];if(F.cacheKey===b){P=F,++P.usedTimes;break}}return P===void 0&&(P=new Tb(s,b,M,r),u.push(P)),P}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function T(M){c.remove(M)}function w(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:x,acquireProgram:S,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:w}}function Ab(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Rb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function L0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function D0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,f,d,m,g,_){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:_},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=_),e++,p}function o(h,f,d,m,g,_){let p=a(h,f,d,m,g,_);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,m,g,_){let p=a(h,f,d,m,g,_);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Rb),n.length>1&&n.sort(f||L0),i.length>1&&i.sort(f||L0)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function Cb(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new D0,s.set(n,[a])):i>=r.length?(a=new D0,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Pb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Oe};break;case"SpotLight":t={position:new L,direction:new L,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Ib(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Lb=0;function Db(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ub(s){let e=new Pb,t=Ib(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ve,a=new Ve;function o(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,g=0,_=0,p=0,y=0,v=0,x=0,S=0,E=0,T=0;l.sort(Db);for(let M=0,b=l.length;M<b;M++){let P=l[M],B=P.color,D=P.intensity,F=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=B.r*D,h+=B.g*D,f+=B.b*D;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],D);T++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,q=t.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=k,d++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(B).multiplyScalar(D),k.distance=F,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[g]=k;let J=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,J.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[g]=J.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[g]=q,n.spotShadowMap[g]=W,x++}g++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(B).multiplyScalar(D),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=k,_++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let J=P.shadow,q=t.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(D),k.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==g||w.rectAreaLength!==_||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==S||w.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=_,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,w.directionalLength=d,w.pointLength=m,w.spotLength=g,w.rectAreaLength=_,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=S,w.numLightProbes=T,n.version=Lb++)}function c(l,u){let h=0,f=0,d=0,m=0,g=0,_=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(_),h++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(_),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(_),d++}else if(v.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(_),f++}else if(v.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(_),g++}}}return{setup:o,setupView:c,state:n}}function U0(s){let e=new Ub(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Nb(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new U0(s),e.set(i,[o])):r>=a.length?(o=new U0(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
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
}`;function Bb(s,e,t){let n=new Sa,i=new ce,r=new ce,a=new at,o=new Ca({depthPacking:xu}),c=new vl,l={},u=t.maxTextureSize,h={[Jn]:fn,[fn]:Jn,[qt]:qt},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Fb,fragmentShader:Ob}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Je(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let p=this.type;this.render=function(E,T,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(gs),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=p!==Hi&&this.type===Hi,F=p===Hi&&this.type!==Hi;for(let W=0,k=E.length;W<k;W++){let J=E[W],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let ue=q.getFrameExtents();if(i.multiply(ue),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ue.x),i.x=r.x*ue.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ue.y),i.y=r.y*ue.y,q.mapSize.y=r.y)),q.map===null||D===!0||F===!0){let ve=this.type!==Hi?{minFilter:un,magFilter:un}:{};q.map!==null&&q.map.dispose(),q.map=new Ui(i.x,i.y,ve),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let fe=q.getViewportCount();for(let ve=0;ve<fe;ve++){let Fe=q.getViewport(ve);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),B.viewport(a),q.updateMatrices(J,ve),n=q.getFrustum(),x(T,w,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Hi&&y(q,w),q.needsUpdate=!1}p=this.type,_.needsUpdate=!1,s.setRenderTarget(M,b,P)};function y(E,T){let w=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ui(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,w,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,w,d,g,null)}function v(E,T,w,M){let b=null,P=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=w.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=b.uuid,D=T.uuid,F=l[B];F===void 0&&(F={},l[B]=F);let W=F[D];W===void 0&&(W=b.clone(),F[D]=W,T.addEventListener("dispose",S)),b=W}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Hi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=s.properties.get(b);B.light=w}return b}function x(E,T,w,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Hi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let D=e.update(E),F=E.material;if(Array.isArray(F)){let W=D.groups;for(let k=0,J=W.length;k<J;k++){let q=W[k],ue=F[q.materialIndex];if(ue&&ue.visible){let fe=v(E,ue,M,b);E.onBeforeShadow(s,E,T,w,D,fe,q),s.renderBufferDirect(w,null,D,fe,E,q),E.onAfterShadow(s,E,T,w,D,fe,q)}}}else if(F.visible){let W=v(E,F,M,b);E.onBeforeShadow(s,E,T,w,D,W,null),s.renderBufferDirect(w,null,D,W,E,null),E.onAfterShadow(s,E,T,w,D,W,null)}}let B=E.children;for(let D=0,F=B.length;D<F;D++)x(B[D],T,w,M,b)}function S(E){E.target.removeEventListener("dispose",S);for(let w in l){let M=l[w],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var zb={[Rl]:Cl,[Pl]:Dl,[Il]:Ul,[dr]:Ll,[Cl]:Rl,[Dl]:Pl,[Ul]:Il,[Ll]:dr};function kb(s,e){function t(){let z=!1,O=new at,N=null,U=new at(0,0,0,0);return{setMask:function(j){N!==j&&!z&&(s.colorMask(j,j,j,j),N=j)},setLocked:function(j){z=j},setClear:function(j,Y,me,Ue,st){st===!0&&(j*=Ue,Y*=Ue,me*=Ue),O.set(j,Y,me,Ue),U.equals(O)===!1&&(s.clearColor(j,Y,me,Ue),U.copy(O))},reset:function(){z=!1,N=null,U.set(-1,0,0,0)}}}function n(){let z=!1,O=!1,N=null,U=null,j=null;return{setReversed:function(Y){if(O!==Y){let me=e.get("EXT_clip_control");O?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);let Ue=j;j=null,this.setClear(Ue)}O=Y},getReversed:function(){return O},setTest:function(Y){Y?pe(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(Y){N!==Y&&!z&&(s.depthMask(Y),N=Y)},setFunc:function(Y){if(O&&(Y=zb[Y]),U!==Y){switch(Y){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Pl:s.depthFunc(s.LESS);break;case dr:s.depthFunc(s.LEQUAL);break;case Il:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case Dl:s.depthFunc(s.GREATER);break;case Ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}U=Y}},setLocked:function(Y){z=Y},setClear:function(Y){j!==Y&&(O&&(Y=1-Y),s.clearDepth(Y),j=Y)},reset:function(){z=!1,N=null,U=null,j=null,O=!1}}}function i(){let z=!1,O=null,N=null,U=null,j=null,Y=null,me=null,Ue=null,st=null;return{setTest:function(Ge){z||(Ge?pe(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(Ge){O!==Ge&&!z&&(s.stencilMask(Ge),O=Ge)},setFunc:function(Ge,$t,Se){(N!==Ge||U!==$t||j!==Se)&&(s.stencilFunc(Ge,$t,Se),N=Ge,U=$t,j=Se)},setOp:function(Ge,$t,Se){(Y!==Ge||me!==$t||Ue!==Se)&&(s.stencilOp(Ge,$t,Se),Y=Ge,me=$t,Ue=Se)},setLocked:function(Ge){z=Ge},setClear:function(Ge){st!==Ge&&(s.clearStencil(Ge),st=Ge)},reset:function(){z=!1,O=null,N=null,U=null,j=null,Y=null,me=null,Ue=null,st=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,g=!1,_=null,p=null,y=null,v=null,x=null,S=null,E=null,T=new Oe(0,0,0),w=0,M=!1,b=null,P=null,B=null,D=null,F=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=J>=2);let ue=null,fe={},ve=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),ht=new at().fromArray(ve),$=new at().fromArray(Fe);function oe(z,O,N,U){let j=new Uint8Array(4),Y=s.createTexture();s.bindTexture(z,Y),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let me=0;me<N;me++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(O,0,s.RGBA,1,1,U,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(O+me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return Y}let Ce={};Ce[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ce[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ce[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc(dr),se(!1),Me(Kh),pe(s.CULL_FACE),I(gs);function pe(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function Ne(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function rt(z,O){return h[z]!==O?(s.bindFramebuffer(z,O),h[z]=O,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=O),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=O),!0):!1}function Te(z,O){let N=d,U=!1;if(z){N=f.get(O),N===void 0&&(N=[],f.set(O,N));let j=z.textures;if(N.length!==j.length||N[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,me=j.length;Y<me;Y++)N[Y]=s.COLOR_ATTACHMENT0+Y;N.length=j.length,U=!0}}else N[0]!==s.BACK&&(N[0]=s.BACK,U=!0);U&&s.drawBuffers(N)}function ct(z){return m!==z?(s.useProgram(z),m=z,!0):!1}let re={[Fs]:s.FUNC_ADD,[ym]:s.FUNC_SUBTRACT,[Mm]:s.FUNC_REVERSE_SUBTRACT};re[bm]=s.MIN,re[Sm]=s.MAX;let ie={[Tm]:s.ZERO,[_s]:s.ONE,[Em]:s.SRC_COLOR,[il]:s.SRC_ALPHA,[Im]:s.SRC_ALPHA_SATURATE,[Cm]:s.DST_COLOR,[Am]:s.DST_ALPHA,[wm]:s.ONE_MINUS_SRC_COLOR,[fr]:s.ONE_MINUS_SRC_ALPHA,[Pm]:s.ONE_MINUS_DST_COLOR,[Rm]:s.ONE_MINUS_DST_ALPHA,[Lm]:s.CONSTANT_COLOR,[Dm]:s.ONE_MINUS_CONSTANT_COLOR,[Um]:s.CONSTANT_ALPHA,[Nm]:s.ONE_MINUS_CONSTANT_ALPHA};function I(z,O,N,U,j,Y,me,Ue,st,Ge){if(z===gs){g===!0&&(Ne(s.BLEND),g=!1);return}if(g===!1&&(pe(s.BLEND),g=!0),z!==Ia){if(z!==_||Ge!==M){if((p!==Fs||x!==Fs)&&(s.blendEquation(s.FUNC_ADD),p=Fs,x=Fs),Ge)switch(z){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $h:s.blendFunc(s.ONE,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $h:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,S=null,E=null,T.set(0,0,0),w=0,_=z,M=Ge}return}j=j||O,Y=Y||N,me=me||U,(O!==p||j!==x)&&(s.blendEquationSeparate(re[O],re[j]),p=O,x=j),(N!==y||U!==v||Y!==S||me!==E)&&(s.blendFuncSeparate(ie[N],ie[U],ie[Y],ie[me]),y=N,v=U,S=Y,E=me),(Ue.equals(T)===!1||st!==w)&&(s.blendColor(Ue.r,Ue.g,Ue.b,st),T.copy(Ue),w=st),_=z,M=!1}function Le(z,O){z.side===qt?Ne(s.CULL_FACE):pe(s.CULL_FACE);let N=z.side===fn;O&&(N=!N),se(N),z.blending===hr&&z.transparent===!1?I(gs):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let U=z.stencilWrite;o.setTest(U),U&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),De(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){b!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),b=z)}function Me(z){z!==xm?(pe(s.CULL_FACE),z!==P&&(z===Kh?s.cullFace(s.BACK):z===vm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),P=z}function he(z){z!==B&&(k&&s.lineWidth(z),B=z)}function De(z,O,N){z?(pe(s.POLYGON_OFFSET_FILL),(D!==O||F!==N)&&(s.polygonOffset(O,N),D=O,F=N)):Ne(s.POLYGON_OFFSET_FILL)}function ge(z){z?pe(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function C(z){z===void 0&&(z=s.TEXTURE0+W-1),ue!==z&&(s.activeTexture(z),ue=z)}function A(z,O,N){N===void 0&&(ue===null?N=s.TEXTURE0+W-1:N=ue);let U=fe[N];U===void 0&&(U={type:void 0,texture:void 0},fe[N]=U),(U.type!==z||U.texture!==O)&&(ue!==N&&(s.activeTexture(N),ue=N),s.bindTexture(z,O||Ce[z]),U.type=z,U.texture=O)}function X(){let z=fe[ue];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function V(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ke(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(z){ht.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),ht.copy(z))}function Ee(z){$.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),$.copy(z))}function $e(z,O){let N=l.get(O);N===void 0&&(N=new WeakMap,l.set(O,N));let U=N.get(z);U===void 0&&(U=s.getUniformBlockIndex(O,z.name),N.set(z,U))}function Xe(z,O){let U=l.get(O).get(z);c.get(O)!==U&&(s.uniformBlockBinding(O,U,z.__bindingPointIndex),c.set(O,U))}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ue=null,fe={},h={},f=new WeakMap,d=[],m=null,g=!1,_=null,p=null,y=null,v=null,x=null,S=null,E=null,T=new Oe(0,0,0),w=0,M=!1,b=null,P=null,B=null,D=null,F=null,ht.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:rt,drawBuffers:Te,useProgram:ct,setBlending:I,setMaterial:Le,setFlipSided:se,setCullFace:Me,setLineWidth:he,setPolygonOffset:De,setScissorTest:ge,activeTexture:C,bindTexture:A,unbindTexture:X,compressedTexImage2D:V,compressedTexImage3D:te,texImage2D:Ae,texImage3D:ze,updateUBOMapping:$e,uniformBlockBinding:Xe,texStorage2D:Ke,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:_e,compressedTexSubImage3D:be,scissor:He,viewport:Ee,reset:_t}}function Hb(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,A){return d?new OffscreenCanvas(C,A):ga("canvas")}function g(C,A,X){let V=1,te=ge(C);if((te.width>X||te.height>X)&&(V=X/Math.max(te.width,te.height)),V<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(V*te.width),Re=Math.floor(V*te.height);h===void 0&&(h=m(Q,Re));let _e=A?m(Q,Re):h;return _e.width=Q,_e.height=Re,_e.getContext("2d").drawImage(C,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Q+"x"+Re+")."),_e}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function _(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,A,X,V,te=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=A;if(A===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),A===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),A===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),A===s.RGBA){let Re=te?xo:lt.getTransfer(V);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=Re===St?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(C,A){let X;return C?A===null||A===zs||A===Cr?X=s.DEPTH24_STENCIL8:A===gi?X=s.DEPTH32F_STENCIL8:A===Da&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zs||A===Cr?X=s.DEPTH_COMPONENT24:A===gi?X=s.DEPTH_COMPONENT32F:A===Da&&(X=s.DEPTH_COMPONENT16),X}function S(C,A){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==wn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function E(C){let A=C.target;A.removeEventListener("dispose",E),w(A),A.isVideoTexture&&u.delete(A)}function T(C){let A=C.target;A.removeEventListener("dispose",T),b(A)}function w(C){let A=n.get(C);if(A.__webglInit===void 0)return;let X=C.source,V=f.get(X);if(V){let te=V[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(C),Object.keys(V).length===0&&f.delete(X)}n.remove(C)}function M(C){let A=n.get(C);s.deleteTexture(A.__webglTexture);let X=C.source,V=f.get(X);delete V[A.__cacheKey],a.memory.textures--}function b(C){let A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(A.__webglFramebuffer[V]))for(let te=0;te<A.__webglFramebuffer[V].length;te++)s.deleteFramebuffer(A.__webglFramebuffer[V][te]);else s.deleteFramebuffer(A.__webglFramebuffer[V]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[V])}else{if(Array.isArray(A.__webglFramebuffer))for(let V=0;V<A.__webglFramebuffer.length;V++)s.deleteFramebuffer(A.__webglFramebuffer[V]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let V=0;V<A.__webglColorRenderbuffer.length;V++)A.__webglColorRenderbuffer[V]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[V]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=C.textures;for(let V=0,te=X.length;V<te;V++){let Q=n.get(X[V]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(X[V])}n.remove(C)}let P=0;function B(){P=0}function D(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function F(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function W(C,A){let X=n.get(C);if(C.isVideoTexture&&he(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let V=C.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,C,A);return}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function k(C,A){let X=n.get(C);if(C.version>0&&X.__version!==C.version){$(X,C,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function J(C,A){let X=n.get(C);if(C.version>0&&X.__version!==C.version){$(X,C,A);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function q(C,A){let X=n.get(C);if(C.version>0&&X.__version!==C.version){oe(X,C,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}let ue={[Os]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[ma]:s.MIRRORED_REPEAT},fe={[un]:s.NEAREST,[Bl]:s.NEAREST_MIPMAP_NEAREST,[Rr]:s.NEAREST_MIPMAP_LINEAR,[wn]:s.LINEAR,[La]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},ve={[Zm]:s.NEVER,[e0]:s.ALWAYS,[Km]:s.LESS,[df]:s.LEQUAL,[$m]:s.EQUAL,[Qm]:s.GEQUAL,[Jm]:s.GREATER,[jm]:s.NOTEQUAL};function Fe(C,A){if(A.type===gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===wn||A.magFilter===La||A.magFilter===Rr||A.magFilter===ei||A.minFilter===wn||A.minFilter===La||A.minFilter===Rr||A.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ue[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ue[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ue[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,fe[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,fe[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==Rr&&A.minFilter!==ei||A.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ht(C,A){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",E));let V=A.source,te=f.get(V);te===void 0&&(te={},f.set(V,te));let Q=F(A);if(Q!==C.__cacheKey){te[Q]===void 0&&(te[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),te[Q].usedTimes++;let Re=te[C.__cacheKey];Re!==void 0&&(te[C.__cacheKey].usedTimes--,Re.usedTimes===0&&M(A)),C.__cacheKey=Q,C.__webglTexture=te[Q].texture}return X}function $(C,A,X){let V=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(V=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(V=s.TEXTURE_3D);let te=ht(C,A),Q=A.source;t.bindTexture(V,C.__webglTexture,s.TEXTURE0+X);let Re=n.get(Q);if(Q.version!==Re.__version||te===!0){t.activeTexture(s.TEXTURE0+X);let _e=lt.getPrimaries(lt.workingColorSpace),be=A.colorSpace===Ri?null:lt.getPrimaries(A.colorSpace),Ke=A.colorSpace===Ri||_e===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ae=g(A.image,!1,i.maxTextureSize);ae=De(A,ae);let Ae=r.convert(A.format,A.colorSpace),ze=r.convert(A.type),He=v(A.internalFormat,Ae,ze,A.colorSpace,A.isVideoTexture);Fe(V,A);let Ee,$e=A.mipmaps,Xe=A.isVideoTexture!==!0,_t=Re.__version===void 0||te===!0,z=Q.dataReady,O=S(A,ae);if(A.isDepthTexture)He=x(A.format===pr,A.type),_t&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,He,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,He,ae.width,ae.height,0,Ae,ze,null));else if(A.isDataTexture)if($e.length>0){Xe&&_t&&t.texStorage2D(s.TEXTURE_2D,O,He,$e[0].width,$e[0].height);for(let N=0,U=$e.length;N<U;N++)Ee=$e[N],Xe?z&&t.texSubImage2D(s.TEXTURE_2D,N,0,0,Ee.width,Ee.height,Ae,ze,Ee.data):t.texImage2D(s.TEXTURE_2D,N,He,Ee.width,Ee.height,0,Ae,ze,Ee.data);A.generateMipmaps=!1}else Xe?(_t&&t.texStorage2D(s.TEXTURE_2D,O,He,ae.width,ae.height),z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Ae,ze,ae.data)):t.texImage2D(s.TEXTURE_2D,0,He,ae.width,ae.height,0,Ae,ze,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Xe&&_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,O,He,$e[0].width,$e[0].height,ae.depth);for(let N=0,U=$e.length;N<U;N++)if(Ee=$e[N],A.format!==ti)if(Ae!==null)if(Xe){if(z)if(A.layerUpdates.size>0){let j=bf(Ee.width,Ee.height,A.format,A.type);for(let Y of A.layerUpdates){let me=Ee.data.subarray(Y*j/Ee.data.BYTES_PER_ELEMENT,(Y+1)*j/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,Y,Ee.width,Ee.height,1,Ae,me)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,0,Ee.width,Ee.height,ae.depth,Ae,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,N,He,Ee.width,Ee.height,ae.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,N,0,0,0,Ee.width,Ee.height,ae.depth,Ae,ze,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,N,He,Ee.width,Ee.height,ae.depth,0,Ae,ze,Ee.data)}else{Xe&&_t&&t.texStorage2D(s.TEXTURE_2D,O,He,$e[0].width,$e[0].height);for(let N=0,U=$e.length;N<U;N++)Ee=$e[N],A.format!==ti?Ae!==null?Xe?z&&t.compressedTexSubImage2D(s.TEXTURE_2D,N,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,N,He,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(s.TEXTURE_2D,N,0,0,Ee.width,Ee.height,Ae,ze,Ee.data):t.texImage2D(s.TEXTURE_2D,N,He,Ee.width,Ee.height,0,Ae,ze,Ee.data)}else if(A.isDataArrayTexture)if(Xe){if(_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,O,He,ae.width,ae.height,ae.depth),z)if(A.layerUpdates.size>0){let N=bf(ae.width,ae.height,A.format,A.type);for(let U of A.layerUpdates){let j=ae.data.subarray(U*N/ae.data.BYTES_PER_ELEMENT,(U+1)*N/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,U,ae.width,ae.height,1,Ae,ze,j)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ae,ze,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ae.width,ae.height,ae.depth,0,Ae,ze,ae.data);else if(A.isData3DTexture)Xe?(_t&&t.texStorage3D(s.TEXTURE_3D,O,He,ae.width,ae.height,ae.depth),z&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ae,ze,ae.data)):t.texImage3D(s.TEXTURE_3D,0,He,ae.width,ae.height,ae.depth,0,Ae,ze,ae.data);else if(A.isFramebufferTexture){if(_t)if(Xe)t.texStorage2D(s.TEXTURE_2D,O,He,ae.width,ae.height);else{let N=ae.width,U=ae.height;for(let j=0;j<O;j++)t.texImage2D(s.TEXTURE_2D,j,He,N,U,0,Ae,ze,null),N>>=1,U>>=1}}else if($e.length>0){if(Xe&&_t){let N=ge($e[0]);t.texStorage2D(s.TEXTURE_2D,O,He,N.width,N.height)}for(let N=0,U=$e.length;N<U;N++)Ee=$e[N],Xe?z&&t.texSubImage2D(s.TEXTURE_2D,N,0,0,Ae,ze,Ee):t.texImage2D(s.TEXTURE_2D,N,He,Ae,ze,Ee);A.generateMipmaps=!1}else if(Xe){if(_t){let N=ge(ae);t.texStorage2D(s.TEXTURE_2D,O,He,N.width,N.height)}z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,ze,ae)}else t.texImage2D(s.TEXTURE_2D,0,He,Ae,ze,ae);_(A)&&p(V),Re.__version=Q.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function oe(C,A,X){if(A.image.length!==6)return;let V=ht(C,A),te=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);let Q=n.get(te);if(te.version!==Q.__version||V===!0){t.activeTexture(s.TEXTURE0+X);let Re=lt.getPrimaries(lt.workingColorSpace),_e=A.colorSpace===Ri?null:lt.getPrimaries(A.colorSpace),be=A.colorSpace===Ri||Re===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ke=A.isCompressedTexture||A.image[0].isCompressedTexture,ae=A.image[0]&&A.image[0].isDataTexture,Ae=[];for(let U=0;U<6;U++)!Ke&&!ae?Ae[U]=g(A.image[U],!0,i.maxCubemapSize):Ae[U]=ae?A.image[U].image:A.image[U],Ae[U]=De(A,Ae[U]);let ze=Ae[0],He=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),$e=v(A.internalFormat,He,Ee,A.colorSpace),Xe=A.isVideoTexture!==!0,_t=Q.__version===void 0||V===!0,z=te.dataReady,O=S(A,ze);Fe(s.TEXTURE_CUBE_MAP,A);let N;if(Ke){Xe&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,O,$e,ze.width,ze.height);for(let U=0;U<6;U++){N=Ae[U].mipmaps;for(let j=0;j<N.length;j++){let Y=N[j];A.format!==ti?He!==null?Xe?z&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,0,0,Y.width,Y.height,He,Y.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,$e,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,0,0,Y.width,Y.height,He,Ee,Y.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,$e,Y.width,Y.height,0,He,Ee,Y.data)}}}else{if(N=A.mipmaps,Xe&&_t){N.length>0&&O++;let U=ge(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,O,$e,U.width,U.height)}for(let U=0;U<6;U++)if(ae){Xe?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ae[U].width,Ae[U].height,He,Ee,Ae[U].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,$e,Ae[U].width,Ae[U].height,0,He,Ee,Ae[U].data);for(let j=0;j<N.length;j++){let me=N[j].image[U].image;Xe?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,0,0,me.width,me.height,He,Ee,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,$e,me.width,me.height,0,He,Ee,me.data)}}else{Xe?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,He,Ee,Ae[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,$e,He,Ee,Ae[U]);for(let j=0;j<N.length;j++){let Y=N[j];Xe?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,0,0,He,Ee,Y.image[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,$e,He,Ee,Y.image[U])}}}_(A)&&p(s.TEXTURE_CUBE_MAP),Q.__version=te.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Ce(C,A,X,V,te,Q){let Re=r.convert(X.format,X.colorSpace),_e=r.convert(X.type),be=v(X.internalFormat,Re,_e,X.colorSpace),Ke=n.get(A),ae=n.get(X);if(ae.__renderTarget=A,!Ke.__hasExternalTextures){let Ae=Math.max(1,A.width>>Q),ze=Math.max(1,A.height>>Q);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,Q,be,Ae,ze,A.depth,0,Re,_e,null):t.texImage2D(te,Q,be,Ae,ze,0,Re,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Me(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,te,ae.__webglTexture,0,se(A)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,V,te,ae.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(C,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let V=A.depthTexture,te=V&&V.isDepthTexture?V.type:null,Q=x(A.stencilBuffer,te),Re=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=se(A);Me(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,Q,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,Q,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Q,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,C)}else{let V=A.textures;for(let te=0;te<V.length;te++){let Q=V[te],Re=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),be=v(Q.internalFormat,Re,_e,Q.colorSpace),Ke=se(A);X&&Me(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,be,A.width,A.height):Me(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,be,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(A.depthTexture);V.__renderTarget=A,(!V.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let te=V.__webglTexture,Q=se(A);if(A.depthTexture.format===ur)Me(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(A.depthTexture.format===pr)Me(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function rt(C){let A=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let V=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),V){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,V.removeEventListener("dispose",te)};V.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=V}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ne(A.__webglFramebuffer,C)}else if(X){A.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[V]),A.__webglDepthbuffer[V]===void 0)A.__webglDepthbuffer[V]=s.createRenderbuffer(),pe(A.__webglDepthbuffer[V],C,!1);else{let te=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[V];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),pe(A.__webglDepthbuffer,C,!1);else{let V=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(C,A,X){let V=n.get(C);A!==void 0&&Ce(V.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&rt(C)}function ct(C){let A=C.texture,X=n.get(C),V=n.get(A);C.addEventListener("dispose",T);let te=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture()),V.__version=A.version,a.memory.textures++),Q){X.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[_e]=[];for(let be=0;be<A.mipmaps.length;be++)X.__webglFramebuffer[_e][be]=s.createFramebuffer()}else X.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)X.__webglFramebuffer[_e]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Re)for(let _e=0,be=te.length;_e<be;_e++){let Ke=n.get(te[_e]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&Me(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _e=0;_e<te.length;_e++){let be=te[_e];X.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[_e]);let Ke=r.convert(be.format,be.colorSpace),ae=r.convert(be.type),Ae=v(be.internalFormat,Ke,ae,be.colorSpace,C.isXRRenderTarget===!0),ze=se(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,Ae,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,X.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)Ce(X.__webglFramebuffer[_e][be],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be);else Ce(X.__webglFramebuffer[_e],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);_(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let _e=0,be=te.length;_e<be;_e++){let Ke=te[_e],ae=n.get(Ke);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Fe(s.TEXTURE_2D,Ke),Ce(X.__webglFramebuffer,C,Ke,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,0),_(Ke)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,V.__webglTexture),Fe(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)Ce(X.__webglFramebuffer[be],C,A,s.COLOR_ATTACHMENT0,_e,be);else Ce(X.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,_e,0);_(A)&&p(_e),t.unbindTexture()}C.depthBuffer&&rt(C)}function re(C){let A=C.textures;for(let X=0,V=A.length;X<V;X++){let te=A[X];if(_(te)){let Q=y(C),Re=n.get(te).__webglTexture;t.bindTexture(Q,Re),p(Q),t.unbindTexture()}}}let ie=[],I=[];function Le(C){if(C.samples>0){if(Me(C)===!1){let A=C.textures,X=C.width,V=C.height,te=s.COLOR_BUFFER_BIT,Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(C),_e=A.length>1;if(_e)for(let be=0;be<A.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<A.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let Ke=n.get(A[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,X,V,0,0,X,V,te,s.NEAREST),c===!0&&(ie.length=0,I.length=0,ie.push(s.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ie.push(Q),I.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let be=0;be<A.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let Ke=n.get(A[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function se(C){return Math.min(i.maxSamples,C.samples)}function Me(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function he(C){let A=a.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function De(C,A){let X=C.colorSpace,V=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==hn&&X!==Ri&&(lt.getTransfer(X)===St?(V!==ti||te!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=Te,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Me}function Gb(s,e){function t(n,i=Ri){let r,a=lt.getTransfer(i);if(n===Gi)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return s.BYTE;if(n===nf)return s.SHORT;if(n===Da)return s.UNSIGNED_SHORT;if(n===zl)return s.INT;if(n===zs)return s.UNSIGNED_INT;if(n===gi)return s.FLOAT;if(n===Ua)return s.HALF_FLOAT;if(n===rf)return s.ALPHA;if(n===af)return s.RGB;if(n===ti)return s.RGBA;if(n===of)return s.LUMINANCE;if(n===cf)return s.LUMINANCE_ALPHA;if(n===ur)return s.DEPTH_COMPONENT;if(n===pr)return s.DEPTH_STENCIL;if(n===Gl)return s.RED;if(n===Vl)return s.RED_INTEGER;if(n===lf)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===jo||n===Qo||n===ec||n===tc)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Jl||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Jl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ql||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===cu||n===lu||n===uu||n===hu||n===fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===iu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===au)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ou)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fu)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===du||n===pu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uf||n===mu||n===gu||n===_u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wb=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new nn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Vb,fragmentShader:Wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends rs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,g=new Nf,_=t.getContextAttributes(),p=null,y=null,v=[],x=[],S=new ce,E=null,T=new Xt;T.viewport=new at;let w=new Xt;w.viewport=new at;let M=[T,w],b=new wl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=v[$];return oe===void 0&&(oe=new va,v[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=v[$];return oe===void 0&&(oe=new va,v[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=v[$];return oe===void 0&&(oe=new va,v[$]=oe),oe.getHandSpace()};function D($){let oe=x.indexOf($.inputSource);if(oe===-1)return;let Ce=v[oe];Ce!==void 0&&(Ce.update($.inputSource,$.frame,l||a),Ce.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",W);for(let $=0;$<v.length;$++){let oe=x[$];oe!==null&&(x[$]=null,v[$].disconnect(oe))}P=null,B=null,g.reset(),e.setRenderTarget(p),d=null,f=null,h=null,i=null,y=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,pe=null,Ne=null;_.depth&&(Ne=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?pr:ur,pe=_.stencil?Cr:zs);let rt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(rt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ui(f.textureWidth,f.textureHeight,{format:ti,type:Gi,depthTexture:new Io(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Ce),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ui(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let oe=0;oe<$.removed.length;oe++){let Ce=$.removed[oe],pe=x.indexOf(Ce);pe>=0&&(x[pe]=null,v[pe].disconnect(Ce))}for(let oe=0;oe<$.added.length;oe++){let Ce=$.added[oe],pe=x.indexOf(Ce);if(pe===-1){for(let rt=0;rt<v.length;rt++)if(rt>=x.length){x.push(Ce),pe=rt;break}else if(x[rt]===null){x[rt]=Ce,pe=rt;break}if(pe===-1)break}let Ne=v[pe];Ne&&Ne.connect(Ce)}}let k=new L,J=new L;function q($,oe,Ce){k.setFromMatrixPosition(oe.matrixWorld),J.setFromMatrixPosition(Ce.matrixWorld);let pe=k.distanceTo(J),Ne=oe.projectionMatrix.elements,rt=Ce.projectionMatrix.elements,Te=Ne[14]/(Ne[10]-1),ct=Ne[14]/(Ne[10]+1),re=(Ne[9]+1)/Ne[5],ie=(Ne[9]-1)/Ne[5],I=(Ne[8]-1)/Ne[0],Le=(rt[8]+1)/rt[0],se=Te*I,Me=Te*Le,he=pe/(-I+Le),De=he*-I;if(oe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(De),$.translateZ(he),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ne[10]===-1)$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let ge=Te+he,C=ct+he,A=se-De,X=Me+(pe-De),V=re*ct/C*ge,te=ie*ct/C*ge;$.projectionMatrix.makePerspective(A,X,V,te,ge,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ue($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let oe=$.near,Ce=$.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),b.near=w.near=T.near=oe,b.far=w.far=T.far=Ce,(P!==b.near||B!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,B=b.far),T.layers.mask=$.layers.mask|2,w.layers.mask=$.layers.mask|4,b.layers.mask=T.layers.mask|w.layers.mask;let pe=$.parent,Ne=b.cameras;ue(b,pe);for(let rt=0;rt<Ne.length;rt++)ue(Ne[rt],pe);Ne.length===2?q(b,T,w):b.projectionMatrix.copy(T.projectionMatrix),fe($,b,pe)};function fe($,oe,Ce){Ce===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(Ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_r*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let ve=null;function Fe($,oe){if(u=oe.getViewerPose(l||a),m=oe,u!==null){let Ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let pe=!1;Ce.length!==b.cameras.length&&(b.cameras.length=0,pe=!0);for(let Te=0;Te<Ce.length;Te++){let ct=Ce[Te],re=null;if(d!==null)re=d.getViewport(ct);else{let I=h.getViewSubImage(f,ct);re=I.viewport,Te===0&&(e.setRenderTargetTextures(y,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(y))}let ie=M[Te];ie===void 0&&(ie=new Xt,ie.layers.enable(Te),ie.viewport=new at,M[Te]=ie),ie.matrix.fromArray(ct.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ct.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(re.x,re.y,re.width,re.height),Te===0&&(b.matrix.copy(ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),pe===!0&&b.cameras.push(ie)}let Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Te=h.getDepthInformation(Ce[0]);Te&&Te.isValid&&Te.texture&&g.init(e,Te,i.renderState)}}for(let Ce=0;Ce<v.length;Ce++){let pe=x[Ce],Ne=v[Ce];pe!==null&&Ne!==void 0&&Ne.update(pe,oe,l||a)}ve&&ve($,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let ht=new N0;ht.setAnimationLoop(Fe),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},Lr=new wi,Xb=new Ve;function qb(s,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,xf(s)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function i(_,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),h(_,p)):p.isMeshPhongMaterial?(r(_,p),u(_,p)):p.isMeshStandardMaterial?(r(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,x)):p.isMeshMatcapMaterial?(r(_,p),m(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),g(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?c(_,p,y,v):p.isSpriteMaterial?l(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===fn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===fn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,x=y.envMapRotation;v&&(_.envMap.value=v,Lr.copy(x),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),_.envMapRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(Lr)),_.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,y,v){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*y,_.scale.value=v*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function l(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,y){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function g(_,p){let y=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yb(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=i[y.id];x===void 0&&(m(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",_));let S=v.program;n.updateUBOMapping(y,S);let E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let x=s.createBuffer(),S=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],x=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,T=x.length;E<T;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,b=w.length;M<b;M++){let P=w[M];if(d(P,E,M,S)===!0){let B=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],F=0;for(let W=0;W<D.length;W++){let k=D[W],J=g(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,B+F,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,x,S){let E=y.value,T=v+"_"+x;if(S[T]===void 0)return typeof E=="number"||typeof E=="boolean"?S[T]=E:S[T]=E.clone(),!0;{let w=S[T];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return S[T]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function m(y){let v=y.uniforms,x=0,S=16;for(let T=0,w=v.length;T<w;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,P=M.length;b<P;b++){let B=M[b],D=Array.isArray(B.value)?B.value:[B.value];for(let F=0,W=D.length;F<W;F++){let k=D[F],J=g(k),q=x%S,ue=q%J.boundary,fe=q+ue;x+=ue,fe!==0&&S-fe<J.storage&&(x+=S-fe),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=J.storage}}}let E=x%S;return E>0&&(x+=S-E),y.__size=x,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function _(y){let v=y.target;v.removeEventListener("dispose",_);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Su=class{constructor(e={}){let{canvas:t=t0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=xs,this.toneMappingExposure=1;let x=this,S=!1,E=0,T=0,w=null,M=-1,b=null,P=new at,B=new at,D=null,F=new Oe(0),W=0,k=t.width,J=t.height,q=1,ue=null,fe=null,ve=new at(0,0,k,J),Fe=new at(0,0,k,J),ht=!1,$=new Sa,oe=!1,Ce=!1;this.transmissionResolutionScale=1;let pe=new Ve,Ne=new Ve,rt=new L,Te=new at,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ie(){return w===null?q:1}let I=n;function Le(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",Y,!1),I===null){let H="webgl2";if(I=Le(H,R),I===null)throw Le(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Me,he,De,ge,C,A,X,V,te,Q,Re,_e,be,Ke,ae,Ae,ze,He,Ee,$e,Xe,_t,z;function O(){se=new h1(I),se.init(),Xe=new Gb(I,se),Me=new s1(I,se,e,Xe),he=new kb(I,se),Me.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),De=new p1(I),ge=new Ab,C=new Hb(I,se,he,ge,Me,Xe,De),A=new a1(x),X=new u1(x),V=new yv(I),_t=new n1(I,V),te=new f1(I,V,De,_t),Q=new g1(I,te,V,De),He=new m1(I,Me,C),ae=new r1(ge),Re=new wb(x,A,X,se,Me,_t,ae),_e=new qb(x,ge),be=new Cb,Ke=new Nb(se),ze=new t1(x,A,X,he,Q,d,c),Ae=new Bb(x,Q,Me),z=new Yb(I,De,Me,he),Ee=new i1(I,se,De),$e=new d1(I,se,De),De.programs=Re.programs,x.capabilities=Me,x.extensions=se,x.properties=ge,x.renderLists=be,x.shadowMap=Ae,x.state=he,x.info=De}O();let N=new Ff(x,I);this.xr=N,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(k,J,!1))},this.getSize=function(R){return R.set(k,J)},this.setSize=function(R,H,Z=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,J=H,t.width=Math.floor(R*q),t.height=Math.floor(H*q),Z===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(k*q,J*q).floor()},this.setDrawingBufferSize=function(R,H,Z){k=R,J=H,q=Z,t.width=Math.floor(R*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(ve)},this.setViewport=function(R,H,Z,K){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,H,Z,K),he.viewport(P.copy(ve).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(Fe)},this.setScissor=function(R,H,Z,K){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,H,Z,K),he.scissor(B.copy(Fe).multiplyScalar(q).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(R){he.setScissorTest(ht=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,Z=!0){let K=0;if(R){let G=!1;if(w!==null){let le=w.texture.format;G=le===Xl||le===Wl||le===Vl}if(G){let le=w.texture.type,ye=le===Gi||le===zs||le===Da||le===Cr||le===kl||le===Hl,Pe=ze.getClearColor(),Ie=ze.getClearAlpha(),qe=Pe.r,Ye=Pe.g,Be=Pe.b;ye?(m[0]=qe,m[1]=Ye,m[2]=Be,m[3]=Ie,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=qe,g[1]=Ye,g[2]=Be,g[3]=Ie,I.clearBufferiv(I.COLOR,0,g))}else K|=I.COLOR_BUFFER_BIT}H&&(K|=I.DEPTH_BUFFER_BIT),Z&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),ze.dispose(),be.dispose(),Ke.dispose(),ge.dispose(),A.dispose(),X.dispose(),Q.dispose(),_t.dispose(),z.dispose(),Re.dispose(),N.dispose(),N.removeEventListener("sessionstart",Ut),N.removeEventListener("sessionend",Yn),Lt.stop()};function U(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=De.autoReset,H=Ae.enabled,Z=Ae.autoUpdate,K=Ae.needsUpdate,G=Ae.type;O(),De.autoReset=R,Ae.enabled=H,Ae.autoUpdate=Z,Ae.needsUpdate=K,Ae.type=G}function Y(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){let H=R.target;H.removeEventListener("dispose",me),Ue(H)}function Ue(R){st(R),ge.remove(R)}function st(R){let H=ge.get(R).programs;H!==void 0&&(H.forEach(function(Z){Re.releaseProgram(Z)}),R.isShaderMaterial&&Re.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,K,G,le){H===null&&(H=ct);let ye=G.isMesh&&G.matrixWorld.determinant()<0,Pe=W_(R,H,Z,K,G);he.setMaterial(K,ye);let Ie=Z.index,qe=1;if(K.wireframe===!0){if(Ie=te.getWireframeAttribute(Z),Ie===void 0)return;qe=2}let Ye=Z.drawRange,Be=Z.attributes.position,dt=Ye.start*qe,xt=(Ye.start+Ye.count)*qe;le!==null&&(dt=Math.max(dt,le.start*qe),xt=Math.min(xt,(le.start+le.count)*qe)),Ie!==null?(dt=Math.max(dt,0),xt=Math.min(xt,Ie.count)):Be!=null&&(dt=Math.max(dt,0),xt=Math.min(xt,Be.count));let Jt=xt-dt;if(Jt<0||Jt===1/0)return;_t.setup(G,K,Pe,Z,Ie);let Wt,mt=Ee;if(Ie!==null&&(Wt=V.get(Ie),mt=$e,mt.setIndex(Wt)),G.isMesh)K.wireframe===!0?(he.setLineWidth(K.wireframeLinewidth*ie()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(G.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),he.setLineWidth(ke*ie()),G.isLineSegments?mt.setMode(I.LINES):G.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else G.isPoints?mt.setMode(I.POINTS):G.isSprite&&mt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,ln=G._multiDrawCounts,vt=G._multiDrawCount,Mi=Ie?V.get(Ie).bytesPerElement:1,jr=ge.get(K).currentProgram.getUniforms();for(let Zn=0;Zn<vt;Zn++)jr.setValue(I,"_gl_DrawID",Zn),mt.render(ke[Zn]/Mi,ln[Zn])}else if(G.isInstancedMesh)mt.renderInstances(dt,Jt,G.count);else if(Z.isInstancedBufferGeometry){let ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ln=Math.min(Z.instanceCount,ke);mt.renderInstances(dt,Jt,ln)}else mt.render(dt,Jt)};function Ge(R,H,Z){R.transparent===!0&&R.side===qt&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Rc(R,H,Z),R.side=Jn,R.needsUpdate=!0,Rc(R,H,Z),R.side=qt):Rc(R,H,Z)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),p=Ke.get(Z),p.init(H),v.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==Z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let K=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let ye=0;ye<le.length;ye++){let Pe=le[ye];Ge(Pe,Z,G),K.add(Pe)}else Ge(le,Z,G),K.add(le)}),p=v.pop(),K},this.compileAsync=function(R,H,Z=null){let K=this.compile(R,H,Z);return new Promise(G=>{function le(){if(K.forEach(function(ye){ge.get(ye).currentProgram.isReady()&&K.delete(ye)}),K.size===0){G(R);return}setTimeout(le,10)}se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let $t=null;function Se(R){$t&&$t(R)}function Ut(){Lt.stop()}function Yn(){Lt.start()}let Lt=new N0;Lt.setAnimationLoop(Se),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(R){$t=R,N.setAnimationLoop(R),R===null?Lt.stop():Lt.start()},N.addEventListener("sessionstart",Ut),N.addEventListener("sessionend",Yn),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(H),H=N.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,H,w),p=Ke.get(R,v.length),p.init(H),v.push(p),Ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(Ne),Ce=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,Ce),_=be.get(R,y.length),_.init(),y.push(_),N.enabled===!0&&N.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&io(le,H,-1/0,x.sortObjects)}io(R,H,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ue,fe),re=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,re&&ze.addToRenderList(_,R),this.info.render.frame++,oe===!0&&ae.beginShadows();let Z=p.state.shadowsArray;Ae.render(Z,R,H),oe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=_.opaque,G=_.transmissive;if(p.setupLights(),H.isArrayCamera){let le=H.cameras;if(G.length>0)for(let ye=0,Pe=le.length;ye<Pe;ye++){let Ie=le[ye];Rp(K,G,R,Ie)}re&&ze.render(R);for(let ye=0,Pe=le.length;ye<Pe;ye++){let Ie=le[ye];Ap(_,R,Ie,Ie.viewport)}}else G.length>0&&Rp(K,G,R,H),re&&ze.render(R),Ap(_,R,H);w!==null&&T===0&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,H),_t.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],oe===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function io(R,H,Z,K){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){K&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ne);let ye=Q.update(R),Pe=R.material;Pe.visible&&_.push(R,ye,Pe,Z,Te.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){let ye=Q.update(R),Pe=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Te.copy(ye.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(Ne)),Array.isArray(Pe)){let Ie=ye.groups;for(let qe=0,Ye=Ie.length;qe<Ye;qe++){let Be=Ie[qe],dt=Pe[Be.materialIndex];dt&&dt.visible&&_.push(R,ye,dt,Z,Te.z,Be)}}else Pe.visible&&_.push(R,ye,Pe,Z,Te.z,null)}}let le=R.children;for(let ye=0,Pe=le.length;ye<Pe;ye++)io(le[ye],H,Z,K)}function Ap(R,H,Z,K){let G=R.opaque,le=R.transmissive,ye=R.transparent;p.setupLightsView(Z),oe===!0&&ae.setGlobalState(x.clippingPlanes,Z),K&&he.viewport(P.copy(K)),G.length>0&&Ac(G,H,Z),le.length>0&&Ac(le,H,Z),ye.length>0&&Ac(ye,H,Z),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Rp(R,H,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Ui(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ua:Gi,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let le=p.state.transmissionRenderTarget[K.id],ye=K.viewport||P;le.setSize(ye.z*x.transmissionResolutionScale,ye.w*x.transmissionResolutionScale);let Pe=x.getRenderTarget();x.setRenderTarget(le),x.getClearColor(F),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),re&&ze.render(Z);let Ie=x.toneMapping;x.toneMapping=xs;let qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),oe===!0&&ae.setGlobalState(x.clippingPlanes,K),Ac(R,Z,K),C.updateMultisampleRenderTarget(le),C.updateRenderTargetMipmap(le),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Be=0,dt=H.length;Be<dt;Be++){let xt=H[Be],Jt=xt.object,Wt=xt.geometry,mt=xt.material,ke=xt.group;if(mt.side===qt&&Jt.layers.test(K.layers)){let ln=mt.side;mt.side=fn,mt.needsUpdate=!0,Cp(Jt,Z,K,Wt,mt,ke),mt.side=ln,mt.needsUpdate=!0,Ye=!0}}Ye===!0&&(C.updateMultisampleRenderTarget(le),C.updateRenderTargetMipmap(le))}x.setRenderTarget(Pe),x.setClearColor(F,W),qe!==void 0&&(K.viewport=qe),x.toneMapping=Ie}function Ac(R,H,Z){let K=H.isScene===!0?H.overrideMaterial:null;for(let G=0,le=R.length;G<le;G++){let ye=R[G],Pe=ye.object,Ie=ye.geometry,qe=K===null?ye.material:K,Ye=ye.group;Pe.layers.test(Z.layers)&&Cp(Pe,H,Z,Ie,qe,Ye)}}function Cp(R,H,Z,K,G,le){R.onBeforeRender(x,H,Z,K,G,le),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(x,H,Z,K,R,le),G.transparent===!0&&G.side===qt&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,x.renderBufferDirect(Z,H,K,G,R,le),G.side=Jn,G.needsUpdate=!0,x.renderBufferDirect(Z,H,K,G,R,le),G.side=qt):x.renderBufferDirect(Z,H,K,G,R,le),R.onAfterRender(x,H,Z,K,G,le)}function Rc(R,H,Z){H.isScene!==!0&&(H=ct);let K=ge.get(R),G=p.state.lights,le=p.state.shadowsArray,ye=G.state.version,Pe=Re.getParameters(R,G.state,le,H,Z),Ie=Re.getProgramCacheKey(Pe),qe=K.programs;K.environment=R.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(R.isMeshStandardMaterial?X:A).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",me),qe=new Map,K.programs=qe);let Ye=qe.get(Ie);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===ye)return Ip(R,Pe),Ye}else Pe.uniforms=Re.getUniforms(R),R.onBeforeCompile(Pe,x),Ye=Re.acquireProgram(Pe,Ie),qe.set(Ie,Ye),K.uniforms=Pe.uniforms;let Be=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=ae.uniform),Ip(R,Pe),K.needsLights=q_(R),K.lightsStateVersion=ye,K.needsLights&&(Be.ambientLightColor.value=G.state.ambient,Be.lightProbe.value=G.state.probe,Be.directionalLights.value=G.state.directional,Be.directionalLightShadows.value=G.state.directionalShadow,Be.spotLights.value=G.state.spot,Be.spotLightShadows.value=G.state.spotShadow,Be.rectAreaLights.value=G.state.rectArea,Be.ltc_1.value=G.state.rectAreaLTC1,Be.ltc_2.value=G.state.rectAreaLTC2,Be.pointLights.value=G.state.point,Be.pointLightShadows.value=G.state.pointShadow,Be.hemisphereLights.value=G.state.hemi,Be.directionalShadowMap.value=G.state.directionalShadowMap,Be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Be.spotShadowMap.value=G.state.spotShadowMap,Be.spotLightMatrix.value=G.state.spotLightMatrix,Be.spotLightMap.value=G.state.spotLightMap,Be.pointShadowMap.value=G.state.pointShadowMap,Be.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function Pp(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ba.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ip(R,H){let Z=ge.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function W_(R,H,Z,K,G){H.isScene!==!0&&(H=ct),C.resetTextureUnits();let le=H.fog,ye=K.isMeshStandardMaterial?H.environment:null,Pe=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:hn,Ie=(K.isMeshStandardMaterial?X:A).get(K.envMap||ye),qe=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color,Jt=xs;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Jt=x.toneMapping);let Wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mt=Wt!==void 0?Wt.length:0,ke=ge.get(K),ln=p.state.lights;if(oe===!0&&(Ce===!0||R!==b)){let Tn=R===b&&K.id===M;ae.setState(K,R,Tn)}let vt=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==ln.state.version||ke.outputColorSpace!==Pe||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ie||K.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==qe||ke.vertexTangents!==Ye||ke.morphTargets!==Be||ke.morphNormals!==dt||ke.morphColors!==xt||ke.toneMapping!==Jt||ke.morphTargetsCount!==mt)&&(vt=!0):(vt=!0,ke.__version=K.version);let Mi=ke.currentProgram;vt===!0&&(Mi=Rc(K,H,G));let jr=!1,Zn=!1,so=!1,Nt=Mi.getUniforms(),ui=ke.uniforms;if(he.useProgram(Mi.program)&&(jr=!0,Zn=!0,so=!0),K.id!==M&&(M=K.id,Zn=!0),jr||b!==R){he.buffers.depth.getReversed()?(pe.copy(R.projectionMatrix),i0(pe),s0(pe),Nt.setValue(I,"projectionMatrix",pe)):Nt.setValue(I,"projectionMatrix",R.projectionMatrix),Nt.setValue(I,"viewMatrix",R.matrixWorldInverse);let Nn=Nt.map.cameraPosition;Nn!==void 0&&Nn.setValue(I,rt.setFromMatrixPosition(R.matrixWorld)),Me.logarithmicDepthBuffer&&Nt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Nt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Zn=!0,so=!0)}if(G.isSkinnedMesh){Nt.setOptional(I,G,"bindMatrix"),Nt.setOptional(I,G,"bindMatrixInverse");let Tn=G.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Nt.setValue(I,"boneTexture",Tn.boneTexture,C))}G.isBatchedMesh&&(Nt.setOptional(I,G,"batchingTexture"),Nt.setValue(I,"batchingTexture",G._matricesTexture,C),Nt.setOptional(I,G,"batchingIdTexture"),Nt.setValue(I,"batchingIdTexture",G._indirectTexture,C),Nt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Nt.setValue(I,"batchingColorTexture",G._colorsTexture,C));let hi=Z.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&He.update(G,Z,Mi),(Zn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,Nt.setValue(I,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ui.envMap.value=Ie,ui.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(ui.envMapIntensity.value=H.environmentIntensity),Zn&&(Nt.setValue(I,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&X_(ui,so),le&&K.fog===!0&&_e.refreshFogUniforms(ui,le),_e.refreshMaterialUniforms(ui,K,q,J,p.state.transmissionRenderTarget[R.id]),Ba.upload(I,Pp(ke),ui,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ba.upload(I,Pp(ke),ui,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Nt.setValue(I,"center",G.center),Nt.setValue(I,"modelViewMatrix",G.modelViewMatrix),Nt.setValue(I,"normalMatrix",G.normalMatrix),Nt.setValue(I,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Tn=K.uniformsGroups;for(let Nn=0,rh=Tn.length;Nn<rh;Nn++){let sr=Tn[Nn];z.update(sr,Mi),z.bind(sr,Mi)}}return Mi}function X_(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function q_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,H,Z){ge.get(R.texture).__webglTexture=H,ge.get(R.depthTexture).__webglTexture=Z;let K=ge.get(R);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let Z=ge.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let Y_=I.createFramebuffer();this.setRenderTarget=function(R,H=0,Z=0){w=R,E=H,T=Z;let K=!0,G=null,le=!1,ye=!1;if(R){let Ie=ge.get(R);if(Ie.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Ie.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Ie.__hasExternalTextures)C.rebindTextures(R,ge.get(R.texture).__webglTexture,ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Be=R.depthTexture;if(Ie.__boundDepthTexture!==Be){if(Be!==null&&ge.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ye=!0);let Ye=ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?G=Ye[H][Z]:G=Ye[H],le=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?G=ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[Z]:G=Ye,P.copy(R.viewport),B.copy(R.scissor),D=R.scissorTest}else P.copy(ve).multiplyScalar(q).floor(),B.copy(Fe).multiplyScalar(q).floor(),D=ht;if(Z!==0&&(G=Y_),he.bindFramebuffer(I.FRAMEBUFFER,G)&&K&&he.drawBuffers(R,G),he.viewport(P),he.scissor(B),he.setScissorTest(D),le){let Ie=ge.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,Z)}else if(ye){let Ie=ge.get(R.texture),qe=H;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.__webglTexture,Z,qe)}else if(R!==null&&Z!==0){let Ie=ge.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ie.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(R,H,Z,K,G,le,ye){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe){he.bindFramebuffer(I.FRAMEBUFFER,Pe);try{let Ie=R.texture,qe=Ie.format,Ye=Ie.type;if(!Me.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-K&&Z>=0&&Z<=R.height-G&&I.readPixels(H,Z,K,G,Xe.convert(qe),Xe.convert(Ye),le)}finally{let Ie=w!==null?ge.get(w).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,K,G,le,ye){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Pe=Pe[ye]),Pe){let Ie=R.texture,qe=Ie.format,Ye=Ie.type;if(!Me.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-K&&Z>=0&&Z<=R.height-G){he.bindFramebuffer(I.FRAMEBUFFER,Pe);let Be=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Be),I.bufferData(I.PIXEL_PACK_BUFFER,le.byteLength,I.STREAM_READ),I.readPixels(H,Z,K,G,Xe.convert(qe),Xe.convert(Ye),0);let dt=w!==null?ge.get(w).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,dt);let xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await n0(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Be),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,le),I.deleteBuffer(Be),I.deleteSync(xt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,Z=0){R.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let K=Math.pow(2,-Z),G=Math.floor(R.image.width*K),le=Math.floor(R.image.height*K),ye=H!==null?H.x:0,Pe=H!==null?H.y:0;C.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,ye,Pe,G,le),he.unbindTexture()};let Z_=I.createFramebuffer(),K_=I.createFramebuffer();this.copyTextureToTexture=function(R,H,Z=null,K=null,G=0,le=null){R.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1],H=arguments[2],le=arguments[3]||0,Z=null),le===null&&(G!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=G,G=0):le=0);let ye,Pe,Ie,qe,Ye,Be,dt,xt,Jt,Wt=R.isCompressedTexture?R.mipmaps[le]:R.image;if(Z!==null)ye=Z.max.x-Z.min.x,Pe=Z.max.y-Z.min.y,Ie=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,Ye=Z.min.y,Be=Z.isBox3?Z.min.z:0;else{let hi=Math.pow(2,-G);ye=Math.floor(Wt.width*hi),Pe=Math.floor(Wt.height*hi),R.isDataArrayTexture?Ie=Wt.depth:R.isData3DTexture?Ie=Math.floor(Wt.depth*hi):Ie=1,qe=0,Ye=0,Be=0}K!==null?(dt=K.x,xt=K.y,Jt=K.z):(dt=0,xt=0,Jt=0);let mt=Xe.convert(H.format),ke=Xe.convert(H.type),ln;H.isData3DTexture?(C.setTexture3D(H,0),ln=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),ln=I.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),ln=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let vt=I.getParameter(I.UNPACK_ROW_LENGTH),Mi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),jr=I.getParameter(I.UNPACK_SKIP_PIXELS),Zn=I.getParameter(I.UNPACK_SKIP_ROWS),so=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Wt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be);let Nt=R.isDataArrayTexture||R.isData3DTexture,ui=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let hi=ge.get(R),Tn=ge.get(H),Nn=ge.get(hi.__renderTarget),rh=ge.get(Tn.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,Nn.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,rh.__webglFramebuffer);for(let sr=0;sr<Ie;sr++)Nt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.get(R).__webglTexture,G,Be+sr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.get(H).__webglTexture,le,Jt+sr)),I.blitFramebuffer(qe,Ye,ye,Pe,dt,xt,ye,Pe,I.DEPTH_BUFFER_BIT,I.NEAREST);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||ge.has(R)){let hi=ge.get(R),Tn=ge.get(H);he.bindFramebuffer(I.READ_FRAMEBUFFER,Z_),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,K_);for(let Nn=0;Nn<Ie;Nn++)Nt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hi.__webglTexture,G,Be+Nn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hi.__webglTexture,G),ui?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,le,Jt+Nn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,le),G!==0?I.blitFramebuffer(qe,Ye,ye,Pe,dt,xt,ye,Pe,I.COLOR_BUFFER_BIT,I.NEAREST):ui?I.copyTexSubImage3D(ln,le,dt,xt,Jt+Nn,qe,Ye,ye,Pe):I.copyTexSubImage2D(ln,le,dt,xt,qe,Ye,ye,Pe);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ui?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(ln,le,dt,xt,Jt,ye,Pe,Ie,mt,ke,Wt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(ln,le,dt,xt,Jt,ye,Pe,Ie,mt,Wt.data):I.texSubImage3D(ln,le,dt,xt,Jt,ye,Pe,Ie,mt,ke,Wt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,le,dt,xt,ye,Pe,mt,ke,Wt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,le,dt,xt,Wt.width,Wt.height,mt,Wt.data):I.texSubImage2D(I.TEXTURE_2D,le,dt,xt,ye,Pe,mt,ke,Wt);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,jr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,so),le===0&&H.generateMipmaps&&I.generateMipmap(ln),he.unbindTexture()},this.copyTextureToTexture3D=function(R,H,Z=null,K=null,G=0){return R.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,Z,K,G)},this.initRenderTarget=function(R){ge.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){E=0,T=0,w=null,he.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function vs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Z0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Gn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},uc={duration:.5,overwrite:!1,delay:0},td,dn,Ft,xi=1e8,At=1/xi,Xf=Math.PI*2,Zb=Xf/4,Kb=0,K0=Math.sqrt,$b=Math.cos,Jb=Math.sin,an=function(e){return typeof e=="string"},Yt=function(e){return typeof e=="function"},Ms=function(e){return typeof e=="number"},Uu=function(e){return typeof e>"u"},qi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},nd=function(){return typeof window<"u"},Eu=function(e){return Yt(e)||an(e)},$0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Mn=Array.isArray,jb=/random\([^)]+\)/g,Qb=/,\s*/g,k0=/(?:-?\.?\d|\.)+/gi,id=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Br=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Bf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,sd=/[+-]=-?[.\d]+/,eS=/[^,'"\[\]\s]+/gi,tS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ht,Wi,qf,rd,ii={},Cu={},J0,j0=function(e){return(Cu=Ga(e,ii))&&bn},Nu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},hc=function(e,t){return!t&&console.warn(e)},Q0=function(e,t){return e&&(ii[e]=t)&&Cu&&(Cu[e]=t)||ii},fc=function(){return 0},nS={suppressEvents:!0,isStart:!0,kill:!1},wu={suppressEvents:!0,kill:!1},iS={suppressEvents:!0},ad={},Vs=[],Yf={},eg,zn={},zf={},H0=30,Au=[],od="",cd=function(e){var t=e[0],n,i;if(qi(t)||Yt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Au.length;i--&&!Au[i].targetTest(t););n=Au[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new fd(e[i],n)))||e.splice(i,1);return e},Ws=function(e){return e._gsap||cd(vi(e))[0]._gsap},ld=function(e,t,n){return(n=e[t])&&Yt(n)?e[t]():Uu(n)&&e.getAttribute&&e.getAttribute(t)||n},Cn=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},kt=function(e){return Math.round(e*1e7)/1e7||0},zr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},sS=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Pu=function(){var e=Vs.length,t=Vs.slice(0),n,i;for(Yf={},Vs.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ud=function(e){return!!(e._initted||e._startAt||e.add)},tg=function(e,t,n,i){Vs.length&&!dn&&Pu(),e.render(t,n,i||!!(dn&&t<0&&ud(e))),Vs.length&&!dn&&Pu()},ng=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(eS).length<2?t:an(e)?e.trim():e},ig=function(e){return e},si=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},rS=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Ga=function(e,t){for(var n in t)e[n]=t[n];return e},G0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=qi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Iu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},oc=function(e){var t=e.parent||Ht,n=e.keyframes?rS(Mn(e.keyframes)):si;if(Hn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},aS=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},sg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Fu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Xs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Nr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},oS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Zf=function(e,t,n,i){return e._startAt&&(dn?e._startAt.revert(wu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},cS=function s(e){return!e||e._ts&&s(e.parent)},V0=function(e){return e._repeat?Va(e._tTime,e=e.duration()+e._rDelay)*e:0},Va=function(e,t){var n=Math.floor(e=kt(e/t));return e&&n===e?n-1:n},Lu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ou=function(e){return e._end=kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||At)||0))},Bu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=kt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ou(e),n._dirty||Nr(n,e)),e},rg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Lu(e.rawTime(),t),(!t._dur||mc(0,t.totalDuration(),n)-t._tTime>At)&&t.render(n,!0)),Nr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-At}},Xi=function(e,t,n,i){return t.parent&&Xs(t),t._start=kt((Ms(n)?n:n||e!==Ht?_i(e,n,t):e._time)+t._delay),t._end=kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),sg(e,t,"_first","_last",e._sort?"_start":0),Kf(t)||(e._recent=t),i||rg(e,t),e._ts<0&&Bu(e,e._tTime),e},ag=function(e,t){return(ii.ScrollTrigger||Nu("scrollTrigger",t))&&ii.ScrollTrigger.create(t,e)},og=function(e,t,n,i,r){if(md(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&eg!==kn.frame)return Vs.push(e),e._lazy=[r,i],1},lS=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Kf=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},uS=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&lS(e)&&!(!e._initted&&Kf(e))||(e._ts<0||e._dp._ts<0)&&!Kf(e))?0:1,o=e._rDelay,c=0,l,u,h;if(o&&e._repeat&&(c=mc(0,e._tDur,t),u=Va(c,o),e._yoyo&&u&1&&(a=1-a),u!==Va(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||dn||i||e._zTime===At||!t&&e._zTime){if(!e._initted&&og(e,t,i,n,c))return;for(h=e._zTime,e._zTime=t||(n?At:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=c,l=e._pt;l;)l.r(a,l.d),l=l._next;t<0&&Zf(e,t,n,!0),e._onUpdate&&!n&&ni(e,"onUpdate"),c&&e._repeat&&!n&&e.parent&&ni(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Xs(e,1),!n&&!dn&&(ni(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},hS=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Wa=function(e,t,n,i){var r=e._repeat,a=kt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:kt(a*(r+1)+e._rDelay*r):a,o>0&&!i&&Bu(e,e._tTime=e._tDur*o),e.parent&&Ou(e),n||Nr(e.parent,e),e},W0=function(e){return e instanceof yn?Nr(e):Wa(e,e._dur)},fS={_start:0,endTime:fc,totalDuration:fc},_i=function s(e,t,n){var i=e.labels,r=e._recent||fS,a=e.duration()>=xi?r.endTime(!1):e._dur,o,c,l;return an(t)&&(isNaN(t)||t in i)?(c=t.charAt(0),l=t.substr(-1)==="%",o=t.indexOf("="),c==="<"||c===">"?(o>=0&&(t=t.replace(/=/,"")),(c==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(c=parseFloat(t.charAt(o-1)+t.substr(o+1)),l&&n&&(c=c/100*(Mn(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+c:a+c)):t==null?a:+t},cc=function(e,t,n){var i=Ms(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,c;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,c=n;c&&!("immediateRender"in o);)o=c.vars.defaults||{},c=Hn(c.vars.inherit)&&c.parent;a.immediateRender=Hn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Kt(t[0],a,t[r+1])},qs=function(e,t){return e||e===0?t(e):t},mc=function(e,t,n){return n<e?e:n>t?t:n},pn=function(e,t){return!an(e)||!(t=tS.exec(e))?"":t[1]},dS=function(e,t,n){return qs(n,function(i){return mc(e,t,i)})},$f=[].slice,cg=function(e,t){return e&&qi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&qi(e[0]))&&!e.nodeType&&e!==Wi},pS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return an(i)&&!t||cg(i,1)?(r=n).push.apply(r,vi(i)):n.push(i)})||n},vi=function(e,t,n){return Ft&&!t&&Ft.selector?Ft.selector(e):an(e)&&!n&&(qf||!Xa())?$f.call((t||rd).querySelectorAll(e),0):Mn(e)?pS(e,n):cg(e)?$f.call(e,0):e?[e]:[]},Jf=function(e){return e=vi(e)[0]||hc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return vi(t,n.querySelectorAll?n:n===e?hc("Invalid scope")||rd.createElement("div"):e)}},lg=function(e){return e.sort(function(){return .5-Math.random()})},ug=function(e){if(Yt(e))return e;var t=qi(e)?e:{each:e},n=Fr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,c=isNaN(i)||o,l=t.axis,u=i,h=i;return an(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!o&&c&&(u=i[0],h=i[1]),function(f,d,m){var g=(m||t).length,_=a[g],p,y,v,x,S,E,T,w,M;if(!_){if(M=t.grid==="auto"?0:(t.grid||[1,xi])[1],!M){for(T=-xi;T<(T=m[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(_=a[g]=[],p=c?Math.min(M,g)*u-.5:i%M,y=M===xi?0:c?g*h/M-.5:i/M|0,T=0,w=xi,E=0;E<g;E++)v=E%M-p,x=y-(E/M|0),_[E]=S=l?Math.abs(l==="y"?x:v):K0(v*v+x*x),S>T&&(T=S),S<w&&(w=S);i==="random"&&lg(_),_.max=T-w,_.min=w,_.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(M>g?g-1:l?l==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),_.b=g<0?r-g:r,_.u=pn(t.amount||t.each)||0,n=n&&g<0?AS(n):n}return g=(_[f]-_.min)/_.max||0,kt(_.b+(n?n(g):g)*_.v)+_.u}},jf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=kt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ms(n)?0:pn(n))}},hg=function(e,t){var n=Mn(e),i,r;return!n&&qi(e)&&(i=n=e.radius||xi,e.values?(e=vi(e.values),(r=!Ms(e[0]))&&(i*=i)):e=jf(e.increment)),qs(t,n?Yt(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),c=parseFloat(r?a.y:0),l=xi,u=0,h=e.length,f,d;h--;)r?(f=e[h].x-o,d=e[h].y-c,f=f*f+d*d):f=Math.abs(e[h]-o),f<l&&(l=f,u=h);return u=!i||l<=i?e[u]:a,r||u===a||Ms(a)?u:u+pn(a)}:jf(e))},fg=function(e,t,n,i){return qs(Mn(e)?!t:n===!0?!!(n=0):!i,function(){return Mn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},mS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},gS=function(e,t){return function(n){return e(parseFloat(n))+(t||pn(n))}},_S=function(e,t,n){return pg(e,t,0,1,n)},dg=function(e,t,n){return qs(n,function(i){return e[~~t(i)]})},xS=function s(e,t,n){var i=t-e;return Mn(e)?dg(e,s(0,e.length),t):qs(n,function(r){return(i+(r-e)%i)%i+e})},vS=function s(e,t,n){var i=t-e,r=i*2;return Mn(e)?dg(e,s(0,e.length-1),t):qs(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},qa=function(e){return e.replace(jb,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Qb);return fg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},pg=function(e,t,n,i,r){var a=t-e,o=i-n;return qs(r,function(c){return n+((c-e)/a*o||0)})},yS=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var a=an(e),o={},c,l,u,h,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Mn(e)&&!Mn(t)){for(u=[],h=e.length,f=h-2,l=1;l<h;l++)u.push(s(e[l-1],e[l]));h--,r=function(m){m*=h;var g=Math.min(f,~~m);return u[g](m-g)},n=t}else i||(e=Ga(Mn(e)?[]:{},e));if(!u){for(c in t)dd.call(o,e,c,"get",t[c]);r=function(m){return xd(m,o)||(a?e.p:e)}}}return qs(n,r)},X0=function(e,t,n){var i=e.labels,r=xi,a,o,c;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(c=a,r=o);return c},ni=function(e,t,n){var i=e.vars,r=i[t],a=Ft,o=e._ctx,c,l,u;if(r)return c=i[t+"Params"],l=i.callbackScope||e,n&&Vs.length&&Pu(),o&&(Ft=o),u=c?r.apply(l,c):r.call(l),Ft=a,u},rc=function(e){return Xs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!dn),e.progress()<1&&ni(e,"onInterrupt"),e},Ha,mg=[],gg=function(e){if(e)if(e=!e.name&&e.default||e,nd()||e.headless){var t=e.name,n=Yt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:fc,render:xd,add:dd,kill:OS,modifier:FS,rawVars:0},a={targetTest:0,get:0,getSetter:zu,aliases:{},register:0};if(Xa(),e!==i){if(zn[t])return;si(i,si(Iu(e,r),a)),Ga(i.prototype,Ga(r,Iu(e,a))),zn[i.prop=t]=i,e.targetTest&&(Au.push(i),ad[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Q0(t,i),e.register&&e.register(bn,i,Pn)}else mg.push(e)},wt=255,ac={aqua:[0,wt,wt],lime:[0,wt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,wt],navy:[0,0,128],white:[wt,wt,wt],olive:[128,128,0],yellow:[wt,wt,0],orange:[wt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[wt,0,0],pink:[wt,192,203],cyan:[0,wt,wt],transparent:[wt,wt,wt,0]},kf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*wt+.5|0},_g=function(e,t,n){var i=e?Ms(e)?[e>>16,e>>8&wt,e&wt]:0:ac.black,r,a,o,c,l,u,h,f,d,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ac[e])i=ac[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&wt,i&wt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&wt,e&wt]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(k0),!t)c=+i[0]%360/360,l=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(l+1):u+l-u*l,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=kf(c+1/3,r,a),i[1]=kf(c,r,a),i[2]=kf(c-1/3,r,a);else if(~e.indexOf("="))return i=e.match(id),n&&i.length<4&&(i[3]=1),i}else i=e.match(k0)||ac.transparent;i=i.map(Number)}return t&&!m&&(r=i[0]/wt,a=i[1]/wt,o=i[2]/wt,h=Math.max(r,a,o),f=Math.min(r,a,o),u=(h+f)/2,h===f?c=l=0:(d=h-f,l=u>.5?d/(2-h-f):d/(h+f),c=h===r?(a-o)/d+(a<o?6:0):h===a?(o-r)/d+2:(r-a)/d+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},xg=function(e){var t=[],n=[],i=-1;return e.split(ys).forEach(function(r){var a=r.match(Br)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},q0=function(e,t,n){var i="",r=(e+i).match(ys),a=t?"hsla(":"rgba(",o=0,c,l,u,h;if(!r)return e;if(r=r.map(function(f){return(f=_g(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=xg(e),c=n.c,c.join(i)!==u.c.join(i)))for(l=e.replace(ys,"1").split(Br),h=l.length-1;o<h;o++)i+=l[o]+(~c.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!l)for(l=e.split(ys),h=l.length-1;o<h;o++)i+=l[o]+r[o];return i+l[h]},ys=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ac)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),MS=/hsl[a]?\(/,hd=function(e){var t=e.join(" "),n;if(ys.lastIndex=0,ys.test(t))return n=MS.test(t),e[1]=q0(e[1],n),e[0]=q0(e[0],n,xg(e[1])),!0},dc,kn=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],c,l,u,h,f,d,m=function g(_){var p=s()-i,y=_===!0,v,x,S,E;if((p>e||p<0)&&(n+=p-t),i+=p,S=i-n,v=S-a,(v>0||y)&&(E=++h.frame,f=S-h.time*1e3,h.time=S=S/1e3,a+=v+(v>=r?4:r-v),x=1),y||(c=l(g)),x)for(d=0;d<o.length;d++)o[d](S,f,E,_)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){J0&&(!qf&&nd()&&(Wi=qf=window,rd=Wi.document||{},ii.gsap=bn,(Wi.gsapVersions||(Wi.gsapVersions=[])).push(bn.version),j0(Cu||Wi.GreenSockGlobals||!Wi.gsap&&Wi||{}),mg.forEach(gg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&h.sleep(),l=u||function(_){return setTimeout(_,a-h.time*1e3+1|0)},dc=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),dc=0,l=fc},lagSmoothing:function(_,p){e=_||1/0,t=Math.min(p||33,e)},fps:function(_){r=1e3/(_||240),a=h.time*1e3+r},add:function(_,p,y){var v=p?function(x,S,E,T){_(x,S,E,T),h.remove(v)}:_;return h.remove(_),o[y?"unshift":"push"](v),Xa(),v},remove:function(_,p){~(p=o.indexOf(_))&&o.splice(p,1)&&d>=p&&d--},_listeners:o},h})(),Xa=function(){return!dc&&kn.wake()},ft={},bS=/^[\d.\-M][\d.\-,\s]/,SS=/["']/g,TS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,c,l;r<a;r++)c=n[r],o=r!==a-1?c.lastIndexOf(","):c.length,l=c.substr(0,o),t[i]=isNaN(l)?l.replace(SS,"").trim():+l,i=c.substr(o+1).trim();return t},ES=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},wS=function(e){var t=(e+"").split("("),n=ft[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[TS(t[1])]:ES(e).split(",").map(ng)):ft._CE&&bS.test(e)?ft._CE("",e):n},AS=function(e){return function(t){return 1-e(1-t)}},Fr=function(e,t){return e&&(Yt(e)?e:ft[e]||wS(e))||t},kr=function(e,t,n,i){n===void 0&&(n=function(c){return 1-t(1-c)}),i===void 0&&(i=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return Cn(e,function(o){ft[o]=ii[o]=r,ft[a=o.toLowerCase()]=n;for(var c in r)ft[a+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=ft[o+"."+c]=r[c]}),r},vg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Hf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Xf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*Jb((u-a)*r)+1},c=e==="out"?o:e==="in"?function(l){return 1-o(1-l)}:vg(o);return r=Xf/r,c.config=function(l,u){return s(e,l,u)},c},Gf=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:vg(n);return i.config=function(r){return s(e,r)},i};Cn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;kr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ft.Linear.easeNone=ft.none=ft.Linear.easeIn;kr("Elastic",Hf("in"),Hf("out"),Hf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};kr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);kr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});kr("Circ",function(s){return-(K0(1-s*s)-1)});kr("Sine",function(s){return s===1?1:-$b(s*Zb)+1});kr("Back",Gf("in"),Gf("out"),Gf());ft.SteppedEase=ft.steps=ii.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-At;return function(o){return((i*mc(0,a,o)|0)+r)*n}}};uc.ease=ft["quad.out"];Cn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return od+=s+","+s+"Params,"});var fd=function(e,t){this.id=Kb++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ld,this.set=t?t.getSetter:zu},pc=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Wa(this,+t.duration,1,1),this.data=t.data,Ft&&(this._ctx=Ft,Ft.data.push(this)),dc||kn.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Wa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Xa(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Bu(this,n),!r._dp||r.parent||rg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Xi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===At||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),tg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+V0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+V0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Va(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-At?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Lu(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-At?0:this._rts,this.totalTime(mc(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),Ou(this),oS(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Xa(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==At&&(this._tTime-=At)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=kt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Xi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Lu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=iS);var i=dn;return dn=n,ud(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),dn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,W0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,W0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(_i(this,n),Hn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Hn(i)),this._dur||(this._zTime=-At),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-At:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-At,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-At)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Yt(n)?n:ig,c=function(){var u=i.then;i.then=null,r&&r(),Yt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?c():i._prom=c})},e.kill=function(){rc(this)},s})();si(pc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-At,_prom:0,_ps:!1,_rts:1});var yn=(function(s){Z0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Hn(n.sortChildren),Ht&&Xi(n.parent||Ht,vs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&ag(vs(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return cc(0,arguments,this),this},t.from=function(i,r,a){return cc(1,arguments,this),this},t.fromTo=function(i,r,a,o){return cc(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,oc(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Kt(i,r,_i(this,a),1),this},t.call=function(i,r,a){return Xi(this,Kt.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,c,l,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=l,a.onCompleteParams=u,a.parent=this,new Kt(i,a,_i(this,c)),this},t.staggerFrom=function(i,r,a,o,c,l,u){return a.runBackwards=1,oc(a).immediateRender=Hn(a.immediateRender),this.staggerTo(i,r,a,o,c,l,u)},t.staggerFromTo=function(i,r,a,o,c,l,u,h){return o.startAt=a,oc(o).immediateRender=Hn(o.immediateRender),this.staggerTo(i,r,o,c,l,u,h)},t.render=function(i,r,a){var o=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=i<=0?0:kt(i),h=this._zTime<0!=i<0&&(this._initted||!l),f,d,m,g,_,p,y,v,x,S,E,T;if(this!==Ht&&u>c&&i>=0&&(u=c),u!==this._tTime||a||h){if(o!==this._time&&l&&(u+=this._time-o,i+=this._time-o),f=u,x=this._start,v=this._ts,p=!v,h&&(l||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,_=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(_*100+i,r,a);if(f=kt(u%_),u===c?(g=this._repeat,f=l):(S=kt(u/_),g=~~S,g&&g===S&&(f=l,g--),f>l&&(f=l)),S=Va(this._tTime,_),!o&&this._tTime&&S!==g&&this._tTime-S*_-this._dur<=0&&(S=g),E&&g&1&&(f=l-f,T=1),g!==S&&!this._lock){var w=E&&S&1,M=w===(E&&g&1);if(g<S&&(w=!w),o=w?0:u%l?l:u,this._lock=1,this.render(o||(T?0:kt(g*_)),r,!l)._lock=0,this._tTime=u,!r&&this.parent&&ni(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,S=g),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,M&&(this._lock=2,o=w?l:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=hS(this,kt(o),kt(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&l&&!r&&!S&&(ni(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(d=this._first;d;){if(m=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,r,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,a),f!==this._time||!this._ts&&!p){y=0,m&&(u+=this._zTime=-At);break}}d=m}else{d=this._last;for(var b=i<0?i:f;d;){if(m=d._prev,(d._act||b<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,r,a);if(d.render(d._ts>0?(b-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(b-d._start)*d._ts,r,a||dn&&ud(d)),f!==this._time||!this._ts&&!p){y=0,m&&(u+=this._zTime=b?-At:At);break}}d=m}}if(y&&!r&&(this.pause(),y.render(f>=o?0:-At)._zTime=f>=o?1:-1,this._ts))return this._start=x,Ou(this),this.render(i,r,a);this._onUpdate&&!r&&ni(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&o)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&Xs(this,1),!r&&!(i<0&&!o)&&(u||o||!c)&&(ni(this,u===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(Ms(r)||(r=_i(this,r,i)),!(i instanceof pc)){if(Mn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(an(i))return this.addLabel(i,r);if(Yt(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Xi(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-xi);for(var c=[],l=this._first;l;)l._start>=o&&(l instanceof Kt?r&&c.push(l):(a&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,r,a)))),l=l._next;return c},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return an(i)?this.removeLabel(i):Yt(i)?this.killTweensOf(i):(i.parent===this&&Fu(this,i),i===this._recent&&(this._recent=this._last),Nr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=kt(kn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=_i(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Kt.delayedCall(0,r||fc,a);return o.data="isPause",this._hasPause=1,Xi(this,o,_i(this,i))},t.removePause=function(i){var r=this._first;for(i=_i(this,i);r;)r._start===i&&r.data==="isPause"&&Xs(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),c=o.length;c--;)Gs!==o[c]&&o[c].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=vi(i),c=this._first,l=Ms(r),u;c;)c instanceof Kt?sS(c._targets,o)&&(l?(!Gs||c._initted&&c._ts)&&c.globalTime(0)<=r&&c.globalTime(c.totalDuration())>r:!r||c.isActive())&&a.push(c):(u=c.getTweensOf(o,r)).length&&a.push.apply(a,u),c=c._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=_i(a,i),c=r,l=c.startAt,u=c.onStart,h=c.onStartParams,f=c.immediateRender,d,m=Kt.to(a,si({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(l&&"time"in l?l.time:a._time))/a.timeScale())||At,onStart:function(){if(a.pause(),!d){var _=r.duration||Math.abs((o-(l&&"time"in l?l.time:a._time))/a.timeScale());m._dur!==_&&Wa(m,_,0,1).render(m._time,!0,!0),d=1}u&&u.apply(m,h||[])}},r));return f?m.render(0):m},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,si({startAt:{time:_i(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),X0(this,_i(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),X0(this,_i(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+At)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,c=this.labels,l;for(i=kt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(l in c)c[l]>=a&&(c[l]+=i);return Nr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Nr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,c=xi,l,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(h=a.parent;o;)l=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>c&&a._sort&&o._ts&&!a._lock?(a._lock=1,Xi(a,o,u-o._delay,1)._lock=0):c=u,u<0&&o._ts&&(r-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=kt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),c=0),o._end>r&&o._ts&&(r=o._end),o=l;Wa(a,a===Ht&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Ht._ts&&(tg(Ht,Lu(i,Ht)),eg=kn.frame),kn.frame>=H0){H0+=Gn.autoSleep||120;var r=Ht._first;if((!r||!r._ts)&&Gn.autoSleep&&kn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||kn.sleep()}}},e})(pc);si(yn.prototype,{_lock:0,_hasPause:0,_forcing:0});var RS=function(e,t,n,i,r,a,o){var c=new Pn(this._pt,e,t,0,1,_d,null,r),l=0,u=0,h,f,d,m,g,_,p,y;for(c.b=n,c.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=qa(i)),a&&(y=[n,i],a(y,e,t),n=y[0],i=y[1]),f=n.match(Bf)||[];h=Bf.exec(i);)m=h[0],g=i.substring(l,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),m!==f[u++]&&(_=parseFloat(f[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:_,c:m.charAt(1)==="="?zr(_,m)-_:parseFloat(m)-_,m:d&&d<4?Math.round:0},l=Bf.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=o,(sd.test(i)||p)&&(c.e=0),this._pt=c,c},dd=function(e,t,n,i,r,a,o,c,l,u){Yt(i)&&(i=i(r||0,e,a));var h=e[t],f=n!=="get"?n:Yt(h)?l?e[t.indexOf("set")||!Yt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():h,d=Yt(h)?l?DS:bg:gd,m;if(an(i)&&(~i.indexOf("random(")&&(i=qa(i)),i.charAt(1)==="="&&(m=zr(f,i)+(pn(f)||0),(m||m===0)&&(i=m))),!u||f!==i||Qf)return!isNaN(f*i)&&i!==""?(m=new Pn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?NS:Sg,0,d),l&&(m.fp=l),o&&m.modifier(o,this,e),this._pt=m):(!h&&!(t in e)&&Nu(t,i),RS.call(this,e,t,f,i,d,c||Gn.stringFilter,l))},CS=function(e,t,n,i,r){if(Yt(e)&&(e=lc(e,r,t,n,i)),!qi(e)||e.style&&e.nodeType||Mn(e)||$0(e))return an(e)?lc(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=lc(e[o],r,t,n,i);return a},pd=function(e,t,n,i,r,a){var o,c,l,u;if(zn[e]&&(o=new zn[e]).init(r,o.rawVars?t[e]:CS(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=c=new Pn(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==Ha))for(l=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)l[o._props[u]]=c;return o},Gs,Qf,md=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,m=e._dur,g=e._startAt,_=e._targets,p=e.parent,y=p&&p.data==="nested"?p.vars.targets:_,v=e._overwrite==="auto"&&!td,x=e.timeline,S=i.easeReverse||h,E,T,w,M,b,P,B,D,F,W,k,J,q;if(x&&(!f||!r)&&(r="none"),e._ease=Fr(r,uc.ease),e._rEase=S&&(Fr(S)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||f&&!i.stagger){if(D=_[0]?Ws(_[0]).harness:0,J=D&&i[D.prop],E=Iu(i,ad),g&&(g._zTime<0&&g.progress(1),t<0&&u&&o&&!d?g.render(-1,!0):g.revert(u&&m?wu:nS),g._lazy=0),a){if(Xs(e._startAt=Kt.set(_,si({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&Hn(c),startAt:null,delay:0,onUpdate:l&&function(){return ni(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn||!o&&!d)&&e._startAt.revert(wu),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!g){if(t&&(o=!1),w=si({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Hn(c),immediateRender:o,stagger:0,parent:p},E),J&&(w[D.prop]=J),Xs(e._startAt=Kt.set(_,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(dn?e._startAt.revert(wu):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,At,At);else if(!t)return}for(e._pt=e._ptCache=0,c=m&&Hn(c)||c&&!m,T=0;T<_.length;T++){if(b=_[T],B=b._gsap||cd(_)[T]._gsap,e._ptLookup[T]=W={},Yf[B.id]&&Vs.length&&Pu(),k=y===_?T:y.indexOf(b),D&&(F=new D).init(b,J||E,e,k,y)!==!1&&(e._pt=M=new Pn(e._pt,b,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(ue){W[ue]=M}),F.priority&&(P=1)),!D||J)for(w in E)zn[w]&&(F=pd(w,E,e,k,b,y))?F.priority&&(P=1):W[w]=M=dd.call(e,b,w,"get",E[w],k,y,0,i.stringFilter);e._op&&e._op[T]&&e.kill(b,e._op[T]),v&&e._pt&&(Gs=e,Ht.killTweensOf(b,W,e.globalTime(t)),q=!e.parent,Gs=0),e._pt&&c&&(Yf[B.id]=1)}P&&vd(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!q,f&&t<=0&&x.render(xi,!0,!0)},PS=function(e,t,n,i,r,a,o,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!l)for(l=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Qf=1,e.vars[t]="+=0",md(e,o),Qf=0,c?hc(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(u)}for(d=l.length;d--;)h=l[d],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,h.e&&(h.e=Zt(n)+pn(h.e)),h.b&&(h.b=u.s+pn(h.b))},IS=function(e,t){var n=e[0]?Ws(e[0]).harness:0,i=n&&n.aliases,r,a,o,c;if(!i)return t;r=Ga({},t);for(a in i)if(a in r)for(c=i[a].split(","),o=c.length;o--;)r[c[o]]=r[a];return r},LS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(Mn(t))o=n[e]||(n[e]=[]),t.forEach(function(c,l){return o.push({t:l/(t.length-1)*100,v:c,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},lc=function(e,t,n,i,r){return Yt(e)?e.call(t,n,i,r):an(e)&&~e.indexOf("random(")?qa(e):e},yg=od+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Mg={};Cn(yg+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Mg[s]=1});var Kt=(function(s){Z0(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:oc(i))||this;var c=o.vars,l=c.duration,u=c.delay,h=c.immediateRender,f=c.stagger,d=c.overwrite,m=c.keyframes,g=c.defaults,_=c.scrollTrigger,p=i.parent||Ht,y=(Mn(n)||$0(n)?Ms(n[0]):"length"in i)?[n]:vi(n),v,x,S,E,T,w,M,b;if(o._targets=y.length?cd(y):hc("GSAP target "+n+" not found. https://gsap.com",!Gn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,m||f||Eu(l)||Eu(u)){i=o.vars;var P=i.easeReverse||i.yoyoEase;if(v=o.timeline=new yn({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:y}),v.kill(),v.parent=v._dp=vs(o),v._start=0,f||Eu(l)||Eu(u)){if(E=y.length,M=f&&ug(f),qi(f))for(T in f)~yg.indexOf(T)&&(b||(b={}),b[T]=f[T]);for(x=0;x<E;x++)S=Iu(i,Mg),S.stagger=0,P&&(S.easeReverse=P),b&&Ga(S,b),w=y[x],S.duration=+lc(l,vs(o),x,w,y),S.delay=(+lc(u,vs(o),x,w,y)||0)-o._delay,!f&&E===1&&S.delay&&(o._delay=u=S.delay,o._start+=u,S.delay=0),v.to(w,S,M?M(x,w,y):0),v._ease=ft.none;v.duration()?l=u=0:o.timeline=0}else if(m){oc(si(v.vars.defaults,{ease:"none"})),v._ease=Fr(m.ease||i.ease||"none");var B=0,D,F,W;if(Mn(m))m.forEach(function(k){return v.to(y,k,">")}),v.duration();else{S={};for(T in m)T==="ease"||T==="easeEach"||LS(T,m[T],S,m.easeEach);for(T in S)for(D=S[T].sort(function(k,J){return k.t-J.t}),B=0,x=0;x<D.length;x++)F=D[x],W={ease:F.e,duration:(F.t-(x?D[x-1].t:0))/100*l},W[T]=F.v,v.to(y,W,B),B+=W.duration;v.duration()<l&&v.to({},{duration:l-v.duration()})}}l||o.duration(l=v.duration())}else o.timeline=0;return d===!0&&!td&&(Gs=vs(o),Ht.killTweensOf(y),Gs=0),Xi(p,vs(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(h||!l&&!m&&o._start===kt(p._time)&&Hn(h)&&cS(vs(o))&&p.data!=="nested")&&(o._tTime=-At,o.render(Math.max(0,-u)||0)),_&&ag(vs(o),_),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,c=this._tDur,l=this._dur,u=i<0,h=i>c-At&&!u?c:i<At?0:i,f,d,m,g,_,p,y,v;if(!l)uS(this,i,r,a);else if(h!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,v=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,a);if(f=kt(h%g),h===c?(m=this._repeat,f=l):(_=kt(h/g),m=~~_,m&&m===_?(f=l,m--):f>l&&(f=l)),p=this._yoyo&&m&1,p&&(f=l-f),_=Va(this._tTime,g),f===o&&!a&&this._initted&&m===_)return this._tTime=h,this;m!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==g&&this._initted&&(this._lock=a=1,this.render(kt(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(og(this,u?i:f,a,r,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==_))return this;if(l!==this._dur)return this.render(i,r,a)}if(this._rEase){var x=f<o;if(x!==this._inv){var S=x?o:l-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=S?(x?-1:1)/S:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/l);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!r&&!_&&(ni(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Zf(this,i,r,a),ni(this,"onUpdate")),this._repeat&&m!==_&&this.vars.onRepeat&&!r&&this.parent&&ni(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Zf(this,i,!0,!0),(i||!l)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Xs(this,1),!r&&!(u&&!o)&&(h||o||p)&&(ni(this,h===c?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,c){dc||kn.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||md(this,l),u=this._ease(l/this._dur),PS(this,i,r,a,o,u,l,c)?this.resetTo(i,r,a,o,1):(Bu(this,0),this.parent||sg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?rc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!dn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Gs&&Gs.vars.overwrite!==!0)._first||rc(this),this.parent&&a!==this.timeline.totalDuration()&&Wa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,c=i?vi(i):o,l=this._ptLookup,u=this._pt,h,f,d,m,g,_,p;if((!r||r==="all")&&aS(o,c))return r==="all"&&(this._pt=0),rc(this);for(h=this._op=this._op||[],r!=="all"&&(an(r)&&(g={},Cn(r,function(y){return g[y]=1}),r=g),r=IS(o,r)),p=o.length;p--;)if(~c.indexOf(o[p])){f=l[p],r==="all"?(h[p]=r,m=f,d={}):(d=h[p]=h[p]||{},m=r);for(g in m)_=f&&f[g],_&&((!("kill"in _.d)||_.d.kill(g)===!0)&&Fu(this,_,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&rc(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return cc(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return cc(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return Ht.killTweensOf(i,r,a)},e})(pc);si(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Cn("staggerTo,staggerFrom,staggerFromTo",function(s){Kt[s]=function(){var e=new yn,t=$f.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var gd=function(e,t,n){return e[t]=n},bg=function(e,t,n){return e[t](n)},DS=function(e,t,n,i){return e[t](i.fp,n)},US=function(e,t,n){return e.setAttribute(t,n)},zu=function(e,t){return Yt(e[t])?bg:Uu(e[t])&&e.setAttribute?US:gd},Sg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},NS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},_d=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},xd=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},FS=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},OS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Fu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},BS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},vd=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},Pn=(function(){function s(t,n,i,r,a,o,c,l,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Sg,this.d=c||this,this.set=l||gd,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=BS,this.m=n,this.mt=r,this.tween=i},s})();Cn(od+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return ad[s]=1});ii.TweenMax=ii.TweenLite=Kt;ii.TimelineLite=ii.TimelineMax=yn;Ht=new yn({sortChildren:!1,defaults:uc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Gn.stringFilter=hd;var Or=[],Ru={},zS=[],Y0=0,kS=0,Vf=function(e){return(Ru[e]||zS).map(function(t){return t()})},ed=function(){var e=Date.now(),t=[];e-Y0>2&&(Vf("matchMediaInit"),Or.forEach(function(n){var i=n.queries,r=n.conditions,a,o,c,l;for(o in i)a=Wi.matchMedia(i[o]).matches,a&&(c=1),a!==r[o]&&(r[o]=a,l=1);l&&(n.revert(),c&&t.push(n))}),Vf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Y0=e,Vf("matchMedia"))},Tg=(function(){function s(t,n){this.selector=n&&Jf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=kS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Yt(n)&&(r=i,i=n,n=Yt);var a=this,o=function(){var l=Ft,u=a.selector,h;return l&&l!==a&&l.data.push(a),r&&(a.selector=Jf(r)),Ft=a,h=i.apply(a,arguments),Yt(h)&&a._r.push(h),Ft=l,a.selector=u,a.isReverted=!1,h};return a.last=o,n===Yt?o(a,function(c){return a.add(null,c)}):n?a[n]=o:o},e.ignore=function(n){var i=Ft;Ft=null,n(this),Ft=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),c=r.data.length,l;c--;)l=r.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),c=r.data.length;c--;)l=r.data[c],l instanceof yn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof Kt)&&l.revert&&l.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i)for(var a=Or.length;a--;)Or[a].id===this.id&&Or.splice(a,1)},e.revert=function(n){this.kill(n||{})},s})(),HS=(function(){function s(t){this.contexts=[],this.scope=t,Ft&&Ft.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){qi(n)||(n={matches:n});var a=new Tg(0,r||this.scope),o=a.conditions={},c,l,u;Ft&&!a.selector&&(a.selector=Ft.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(l in n)l==="all"?u=1:(c=Wi.matchMedia(n[l]),c&&(Or.indexOf(a)<0&&Or.push(a),(o[l]=c.matches)&&(u=1),c.addListener?c.addListener(ed):c.addEventListener("change",ed)));return u&&i(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Du={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return gg(i)})},timeline:function(e){return new yn(e)},getTweensOf:function(e,t){return Ht.getTweensOf(e,t)},getProperty:function(e,t,n,i){an(e)&&(e=vi(e)[0]);var r=Ws(e||{}).get,a=n?ig:ng;return n==="native"&&(n=""),e&&(t?a((zn[t]&&zn[t].get||r)(e,t,n,i)):function(o,c,l){return a((zn[o]&&zn[o].get||r)(e,o,c,l))})},quickSetter:function(e,t,n){if(e=vi(e),e.length>1){var i=e.map(function(u){return bn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var a=zn[t],o=Ws(e),c=o.harness&&(o.harness.aliases||{})[t]||t,l=a?function(u){var h=new a;Ha._pt=0,h.init(e,n?u+n:u,Ha,0,[e]),h.render(1,h),Ha._pt&&xd(1,Ha)}:o.set(e,c);return a?l:function(u){return l(e,c,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=bn.to(e,si((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(c,l,u){return r.resetTo(t,c,l,u)};return a.tween=r,a},isTweening:function(e){return Ht.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Fr(e.ease,uc.ease)),G0(uc,e||{})},config:function(e){return G0(Gn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!zn[o]&&!ii[o]&&hc(t+" effect requires "+o+" plugin.")}),zf[t]=function(o,c,l){return n(vi(o),si(c||{},r),l)},a&&(yn.prototype[t]=function(o,c,l){return this.add(zf[t](o,qi(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){ft[e]=Fr(t)},parseEase:function(e,t){return arguments.length?Fr(e,t):ft},getById:function(e){return Ht.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new yn(e),i,r;for(n.smoothChildTiming=Hn(e.smoothChildTiming),Ht.remove(n),n._dp=0,n._time=n._tTime=Ht._time,i=Ht._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Xi(n,i,i._start-i._delay),i=r;return Xi(Ht,n,0),n},context:function(e,t){return e?new Tg(e,t):Ft},matchMedia:function(e){return new HS(e)},matchMediaRefresh:function(){return Or.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||ed()},addEventListener:function(e,t){var n=Ru[e]||(Ru[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ru[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:xS,wrapYoyo:vS,distribute:ug,random:fg,snap:hg,normalize:_S,getUnit:pn,clamp:dS,splitColor:_g,toArray:vi,selector:Jf,mapRange:pg,pipe:mS,unitize:gS,interpolate:yS,shuffle:lg},install:j0,effects:zf,ticker:kn,updateRoot:yn.updateRoot,plugins:zn,globalTimeline:Ht,core:{PropTween:Pn,globals:Q0,Tween:Kt,Timeline:yn,Animation:pc,getCache:Ws,_removeLinkedListItem:Fu,reverting:function(){return dn},context:function(e){return e&&Ft&&(Ft.data.push(e),e._ctx=Ft),Ft},suppressOverwrites:function(e){return td=e}}};Cn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Du[s]=Kt[s]});kn.add(yn.updateRoot);Ha=Du.to({},{duration:0});var GS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},VS=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=GS(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},Wf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var c,l;if(an(r)&&(c={},Cn(r,function(u){return c[u]=1}),r=c),t){c={};for(l in r)c[l]=t(r[l]);r=c}VS(o,r)}}}},bn=Du.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,c;this.tween=n;for(a in t)c=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(c||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=c,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Wf("roundProps",jf),Wf("modifiers"),Wf("snap",hg))||Du;Kt.version=yn.version=bn.version="3.15.0";J0=1;nd()&&Xa();var WS=ft.Power0,XS=ft.Power1,qS=ft.Power2,YS=ft.Power3,ZS=ft.Power4,KS=ft.Linear,$S=ft.Quad,JS=ft.Cubic,jS=ft.Quart,QS=ft.Quint,eT=ft.Strong,tT=ft.Elastic,nT=ft.Back,iT=ft.SteppedEase,sT=ft.Bounce,rT=ft.Sine,aT=ft.Expo,oT=ft.Circ;var Eg,Ys,Za,Ed,Wr,cT,wg,wd,lT=function(){return typeof window<"u"},Ss={},Vr=180/Math.PI,Ka=Math.PI/180,Ya=Math.atan2,Ag=1e8,Ad=/([A-Z])/g,uT=/(left|right|width|margin|padding|x)/i,hT=/[\s,\(]\S/,Yi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Md=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},dT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},pT=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},mT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Ng=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Fg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},gT=function(e,t,n){return e.style[t]=n},_T=function(e,t,n){return e.style.setProperty(t,n)},xT=function(e,t,n){return e._gsap[t]=n},vT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},yT=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},MT=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},Gt="transform",Vn=Gt+"Origin",bT=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in Ss&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Yi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=bs(i,o)}):this.tfm[e]=a.x?a[e]:bs(i,e),e===Vn&&(this.tfm.zOrigin=a.zOrigin);else return Yi.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(Gt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Vn,t,"")),e=Gt}(r||t)&&this.props.push(e,t,r[e])},Og=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},ST=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Ad,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=wd(),(!r||!r.isStart)&&!n[Gt]&&(Og(n),i.zOrigin&&n[Vn]&&(n[Vn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Bg=function(e,t){var n={target:e,props:[],revert:ST,save:bT};return e._gsap||bn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},zg,bd=function(e,t){var n=Ys.createElementNS?Ys.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ys.createElement(e);return n&&n.style?n:Ys.createElement(e)},ri=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Ad,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,$a(t)||t,1)||""},Rg="O,Moz,ms,Ms,Webkit".split(","),$a=function(e,t,n){var i=t||Wr,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Rg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Rg[a]:"")+e},Sd=function(){lT()&&window.document&&(Eg=window,Ys=Eg.document,Za=Ys.documentElement,Wr=bd("div")||{style:{}},cT=bd("div"),Gt=$a(Gt),Vn=Gt+"Origin",Wr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",zg=!!$a("perspective"),wd=bn.core.reverting,Ed=1)},Cg=function(e){var t=e.ownerSVGElement,n=bd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Za.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Za.removeChild(n),r},Pg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},kg=function(e){var t,n;try{t=e.getBBox()}catch{t=Cg(e),n=1}return t&&(t.width||t.height)||n||(t=Cg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Pg(e,["x","cx","x1"])||0,y:+Pg(e,["y","cy","y1"])||0,width:0,height:0}:t},Hg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&kg(e))},Ks=function(e,t){if(t){var n=e.style,i;t in Ss&&t!==Vn&&(t=Gt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Ad,"-$1").toLowerCase())):n.removeAttribute(t)}},Zs=function(e,t,n,i,r,a){var o=new Pn(e._pt,t,n,0,1,a?Fg:Ng);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Ig={deg:1,rad:1,turn:1},TT={grid:1,flex:1},$s=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Wr.style,c=uT.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),h=100,f=i==="px",d=i==="%",m,g,_,p;if(i===a||!r||Ig[i]||Ig[a])return r;if(a!=="px"&&!f&&(r=s(e,t,n,"px")),p=e.getCTM&&Hg(e),(d||a==="%")&&(Ss[t]||~t.indexOf("adius")))return m=p?e.getBBox()[c?"width":"height"]:e[u],Zt(d?r/m*h:r/100*m);if(o[c?"width":"height"]=h+(f?a:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Ys||!g.appendChild)&&(g=Ys.body),_=g._gsap,_&&d&&_.width&&c&&_.time===kn.time&&!_.uncache)return Zt(r/_.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,m=e[u],y?e.style[t]=y:Ks(e,t)}else(d||a==="%")&&!TT[ri(g,"display")]&&(o.position=ri(e,"position")),g===e&&(o.position="static"),g.appendChild(Wr),m=Wr[u],g.removeChild(Wr),o.position="absolute";return c&&d&&(_=Ws(g),_.time=kn.time,_.width=g[u]),Zt(f?m*r/h:m&&r?h/m*r:0)},bs=function(e,t,n,i){var r;return Ed||Sd(),t in Yi&&t!=="transform"&&(t=Yi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ss[t]&&t!=="transform"?(r=xc(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Hu(ri(e,Vn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=ku[t]&&ku[t](e,t,n)||ri(e,t)||ld(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?$s(e,t,r,n)+n:r},ET=function(e,t,n,i){if(!n||n==="none"){var r=$a(t,e,1),a=r&&ri(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=ri(e,"borderTopColor"))}var o=new Pn(this._pt,e.style,t,0,1,_d),c=0,l=0,u,h,f,d,m,g,_,p,y,v,x,S;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ri(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=ri(e,t)||i,g?e.style[t]=g:Ks(e,t)),u=[n,i],hd(u),n=u[0],i=u[1],f=n.match(Br)||[],S=i.match(Br)||[],S.length){for(;h=Br.exec(i);)_=h[0],y=i.substring(c,h.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),_!==(g=f[l++]||"")&&(d=parseFloat(g)||0,x=g.substr((d+"").length),_.charAt(1)==="="&&(_=zr(d,_)+x),p=parseFloat(_),v=_.substr((p+"").length),c=Br.lastIndex-v.length,v||(v=v||Gn.units[t]||x,c===i.length&&(i+=v,o.e+=v)),x!==v&&(d=$s(e,t,g,v)||0),o._pt={_next:o._pt,p:y||l===1?y:",",s:d,c:p-d,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=c<i.length?i.substring(c,i.length):""}else o.r=t==="display"&&i==="none"?Fg:Ng;return sd.test(i)&&(o.e=0),this._pt=o,o},Lg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},wT=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Lg[n]||n,t[1]=Lg[i]||i,t.join(" ")},AT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,c,l;if(r==="all"||r===!0)i.cssText="",c=1;else for(r=r.split(","),l=r.length;--l>-1;)o=r[l],Ss[o]&&(c=1,o=o==="transformOrigin"?Vn:Gt),Ks(n,o);c&&(Ks(n,Gt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",xc(n,1),a.uncache=1,Og(i)))}},ku={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new Pn(e._pt,t,n,0,0,AT);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},_c=[1,0,0,1,0,0],Gg={},Vg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Dg=function(e){var t=ri(e,Gt);return Vg(t)?_c:t.substr(7).match(id).map(Zt)},Rd=function(e,t){var n=e._gsap||Ws(e),i=e.style,r=Dg(e),a,o,c,l;return n.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,r=[c.a,c.b,c.c,c.d,c.e,c.f],r.join(",")==="1,0,0,1,0,0"?_c:r):(r===_c&&!e.offsetParent&&e!==Za&&!n.svg&&(c=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,o=e.nextElementSibling,Za.appendChild(e)),r=Dg(e),c?i.display=c:Ks(e,"display"),l&&(o?a.insertBefore(e,o):a?a.appendChild(e):Za.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Td=function(e,t,n,i,r,a){var o=e._gsap,c=r||Rd(e,!0),l=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,f=o.yOffset||0,d=c[0],m=c[1],g=c[2],_=c[3],p=c[4],y=c[5],v=t.split(" "),x=parseFloat(v[0])||0,S=parseFloat(v[1])||0,E,T,w,M;n?c!==_c&&(T=d*_-m*g)&&(w=x*(_/T)+S*(-g/T)+(g*y-_*p)/T,M=x*(-m/T)+S*(d/T)-(d*y-m*p)/T,x=w,S=M):(E=kg(e),x=E.x+(~v[0].indexOf("%")?x/100*E.width:x),S=E.y+(~(v[1]||v[0]).indexOf("%")?S/100*E.height:S)),i||i!==!1&&o.smooth?(p=x-l,y=S-u,o.xOffset=h+(p*d+y*g)-p,o.yOffset=f+(p*m+y*_)-y):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=S,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Vn]="0px 0px",a&&(Zs(a,o,"xOrigin",l,x),Zs(a,o,"yOrigin",u,S),Zs(a,o,"xOffset",h,o.xOffset),Zs(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",x+" "+S)},xc=function(e,t){var n=e._gsap||new fd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",c=getComputedStyle(e),l=ri(e,Vn)||"0",u,h,f,d,m,g,_,p,y,v,x,S,E,T,w,M,b,P,B,D,F,W,k,J,q,ue,fe,ve,Fe,ht,$,oe;return u=h=f=g=_=p=y=v=x=0,d=m=1,n.svg=!!(e.getCTM&&Hg(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(i[Gt]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[Gt]!=="none"?c[Gt]:"")),i.scale=i.rotate=i.translate="none"),T=Rd(e,n.svg),n.svg&&(n.uncache?(q=e.getBBox(),l=n.xOrigin-q.x+"px "+(n.yOrigin-q.y)+"px",J=""):J=!t&&e.getAttribute("data-svg-origin"),Td(e,J||l,!!J||n.originIsAbsolute,n.smooth!==!1,T)),S=n.xOrigin||0,E=n.yOrigin||0,T!==_c&&(P=T[0],B=T[1],D=T[2],F=T[3],u=W=T[4],h=k=T[5],T.length===6?(d=Math.sqrt(P*P+B*B),m=Math.sqrt(F*F+D*D),g=P||B?Ya(B,P)*Vr:0,y=D||F?Ya(D,F)*Vr+g:0,y&&(m*=Math.abs(Math.cos(y*Ka))),n.svg&&(u-=S-(S*P+E*D),h-=E-(S*B+E*F))):(oe=T[6],ht=T[7],fe=T[8],ve=T[9],Fe=T[10],$=T[11],u=T[12],h=T[13],f=T[14],w=Ya(oe,Fe),_=w*Vr,w&&(M=Math.cos(-w),b=Math.sin(-w),J=W*M+fe*b,q=k*M+ve*b,ue=oe*M+Fe*b,fe=W*-b+fe*M,ve=k*-b+ve*M,Fe=oe*-b+Fe*M,$=ht*-b+$*M,W=J,k=q,oe=ue),w=Ya(-D,Fe),p=w*Vr,w&&(M=Math.cos(-w),b=Math.sin(-w),J=P*M-fe*b,q=B*M-ve*b,ue=D*M-Fe*b,$=F*b+$*M,P=J,B=q,D=ue),w=Ya(B,P),g=w*Vr,w&&(M=Math.cos(w),b=Math.sin(w),J=P*M+B*b,q=W*M+k*b,B=B*M-P*b,k=k*M-W*b,P=J,W=q),_&&Math.abs(_)+Math.abs(g)>359.9&&(_=g=0,p=180-p),d=Zt(Math.sqrt(P*P+B*B+D*D)),m=Zt(Math.sqrt(k*k+oe*oe)),w=Ya(W,k),y=Math.abs(w)>2e-4?w*Vr:0,x=$?1/($<0?-$:$):0),n.svg&&(J=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Vg(ri(e,Gt)),J&&e.setAttribute("transform",J))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(d*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Zt(d),n.scaleY=Zt(m),n.rotation=Zt(g)+o,n.rotationX=Zt(_)+o,n.rotationY=Zt(p)+o,n.skewX=y+o,n.skewY=v+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Vn]=Hu(l)),n.xOffset=n.yOffset=0,n.force3D=Gn.force3D,n.renderTransform=n.svg?CT:zg?Wg:RT,n.uncache=0,n},Hu=function(e){return(e=e.split(" "))[0]+" "+e[1]},yd=function(e,t,n){var i=pn(t);return Zt(parseFloat(t)+parseFloat($s(e,"x",n+"px",i)))+i},RT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Wg(e,t)},Hr="0deg",gc="0px",Gr=") ",Wg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,c=n.z,l=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,m=n.scaleX,g=n.scaleY,_=n.transformPerspective,p=n.force3D,y=n.target,v=n.zOrigin,x="",S=p==="auto"&&e&&e!==1||p===!0;if(v&&(h!==Hr||u!==Hr)){var E=parseFloat(u)*Ka,T=Math.sin(E),w=Math.cos(E),M;E=parseFloat(h)*Ka,M=Math.cos(E),a=yd(y,a,T*M*-v),o=yd(y,o,-Math.sin(E)*-v),c=yd(y,c,w*M*-v+v)}_!==gc&&(x+="perspective("+_+Gr),(i||r)&&(x+="translate("+i+"%, "+r+"%) "),(S||a!==gc||o!==gc||c!==gc)&&(x+=c!==gc||S?"translate3d("+a+", "+o+", "+c+") ":"translate("+a+", "+o+Gr),l!==Hr&&(x+="rotate("+l+Gr),u!==Hr&&(x+="rotateY("+u+Gr),h!==Hr&&(x+="rotateX("+h+Gr),(f!==Hr||d!==Hr)&&(x+="skew("+f+", "+d+Gr),(m!==1||g!==1)&&(x+="scale("+m+", "+g+Gr),y.style[Gt]=x||"translate(0, 0)"},CT=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,c=n.rotation,l=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,m=n.xOrigin,g=n.yOrigin,_=n.xOffset,p=n.yOffset,y=n.forceCSS,v=parseFloat(a),x=parseFloat(o),S,E,T,w,M;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=Ka,l*=Ka,S=Math.cos(c)*h,E=Math.sin(c)*h,T=Math.sin(c-l)*-f,w=Math.cos(c-l)*f,l&&(u*=Ka,M=Math.tan(l-u),M=Math.sqrt(1+M*M),T*=M,w*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),S*=M,E*=M)),S=Zt(S),E=Zt(E),T=Zt(T),w=Zt(w)):(S=h,w=f,E=T=0),(v&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(v=$s(d,"x",a,"px"),x=$s(d,"y",o,"px")),(m||g||_||p)&&(v=Zt(v+m-(m*S+g*T)+_),x=Zt(x+g-(m*E+g*w)+p)),(i||r)&&(M=d.getBBox(),v=Zt(v+i/100*M.width),x=Zt(x+r/100*M.height)),M="matrix("+S+","+E+","+T+","+w+","+v+","+x+")",d.setAttribute("transform",M),y&&(d.style[Gt]=M)},PT=function(e,t,n,i,r){var a=360,o=an(r),c=parseFloat(r)*(o&&~r.indexOf("rad")?Vr:1),l=c-i,u=i+l+"deg",h,f;return o&&(h=r.split("_")[1],h==="short"&&(l%=a,l!==l%(a/2)&&(l+=l<0?a:-a)),h==="cw"&&l<0?l=(l+a*Ag)%a-~~(l/a)*a:h==="ccw"&&l>0&&(l=(l-a*Ag)%a-~~(l/a)*a)),e._pt=f=new Pn(e._pt,t,n,i,l,fT),f.e=u,f.u="deg",e._props.push(n),f},Ug=function(e,t){for(var n in t)e[n]=t[n];return e},IT=function(e,t,n){var i=Ug({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,c,l,u,h,f,d,m;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),a[Gt]=t,o=xc(n,1),Ks(n,Gt),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Gt],a[Gt]=t,o=xc(n,1),a[Gt]=l);for(c in Ss)l=i[c],u=o[c],l!==u&&r.indexOf(c)<0&&(d=pn(l),m=pn(u),h=d!==m?$s(n,c,l,m):parseFloat(l),f=parseFloat(u),e._pt=new Pn(e._pt,o,c,h,f-h,Md),e._pt.u=m||0,e._props.push(c));Ug(o,i)};Cn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});ku[e>1?"border"+s:s]=function(o,c,l,u,h){var f,d;if(arguments.length<4)return f=a.map(function(m){return bs(o,m,l)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},a.forEach(function(m,g){return d[m]=f[g]=f[g]||f[(g-1)/2|0]}),o.init(c,d,h)}});var Cd={name:"css",register:Sd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,c=n.vars.startAt,l,u,h,f,d,m,g,_,p,y,v,x,S,E,T,w,M;Ed||Sd(),this.styles=this.styles||Bg(e),w=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(zn[g]&&pd(g,t,n,i,e,r)))){if(d=typeof u,m=ku[g],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=qa(u)),m)m(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",ys.lastIndex=0,ys.test(l)||(_=pn(l),p=pn(u),p?_!==p&&(l=$s(e,g,l,p)+p):_&&(u+=_)),this.add(o,"setProperty",l,u,i,r,0,0,g),a.push(g),w.push(g,0,o[g]);else if(d!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(n,i,e,r):c[g],an(l)&&~l.indexOf("random(")&&(l=qa(l)),pn(l+"")||l==="auto"||(l+=Gn.units[g]||pn(bs(e,g))||""),(l+"").charAt(1)==="="&&(l=bs(e,g))):l=bs(e,g),f=parseFloat(l),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),g in Yi&&(g==="autoAlpha"&&(f===1&&bs(e,"visibility")==="hidden"&&h&&(f=0),w.push("visibility",0,o.visibility),Zs(this,o,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Yi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),v=g in Ss,v){if(this.styles.save(g),M=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=ri(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var b=e.style.perspective;e.style.perspective=u,u=ri(e,"perspective"),b?e.style.perspective=b:Ks(e,"perspective")}h=parseFloat(u)}if(x||(S=e._gsap,S.renderTransform&&!t.parseTransform||xc(e,t.parseTransform),E=t.smoothOrigin!==!1&&S.smooth,x=this._pt=new Pn(this._pt,o,Gt,0,1,S.renderTransform,S,0,-1),x.dep=1),g==="scale")this._pt=new Pn(this._pt,S,"scaleY",S.scaleY,(y?zr(S.scaleY,y+h):h)-S.scaleY||0,Md),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){w.push(Vn,0,o[Vn]),u=wT(u),S.svg?Td(e,u,0,E,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==S.zOrigin&&Zs(this,S,"zOrigin",S.zOrigin,p),Zs(this,o,g,Hu(l),Hu(u)));continue}else if(g==="svgOrigin"){Td(e,u,1,E,0,this);continue}else if(g in Gg){PT(this,S,g,f,y?zr(f,y+u):u);continue}else if(g==="smoothOrigin"){Zs(this,S,"smooth",S.smooth,u);continue}else if(g==="force3D"){S[g]=u;continue}else if(g==="transform"){IT(this,u,e);continue}}else g in o||(g=$a(g)||g);if(v||(h||h===0)&&(f||f===0)&&!hT.test(u)&&g in o)_=(l+"").substr((f+"").length),h||(h=0),p=pn(u)||(g in Gn.units?Gn.units[g]:_),_!==p&&(f=$s(e,g,l,p)),this._pt=new Pn(this._pt,v?S:o,g,f,(y?zr(f,y+h):h)-f,!v&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?mT:Md),this._pt.u=p||0,v&&M!==u?(this._pt.b=l,this._pt.e=M,this._pt.r=pT):_!==p&&p!=="%"&&(this._pt.b=l,this._pt.r=dT);else if(g in o)ET.call(this,e,g,l,y?y+u:u);else if(g in e)this.add(e,g,l||e[g],y?y+u:u,i,r);else if(g!=="parseTransform"){Nu(g,u);continue}v||(g in o?w.push(g,0,o[g]):typeof e[g]=="function"?w.push(g,2,e[g]()):w.push(g,1,l||e[g])),a.push(g)}}T&&vd(this)},render:function(e,t){if(t.tween._time||!wd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:bs,aliases:Yi,getSetter:function(e,t,n){var i=Yi[t];return i&&i.indexOf(",")<0&&(t=i),t in Ss&&t!==Vn&&(e._gsap.x||bs(e,"x"))?n&&wg===n?t==="scale"?vT:xT:(wg=n||{})&&(t==="scale"?yT:MT):e.style&&!Uu(e.style[t])?gT:~t.indexOf("-")?_T:zu(e,t)},core:{_removeProperty:Ks,_getMatrix:Rd}};bn.utils.checkPrefix=$a;bn.core.getStyleSaver=Bg;(function(s,e,t,n){var i=Cn(s+","+e+","+t,function(r){Ss[r]=1});Cn(e,function(r){Gn.units[r]="deg",Gg[r]=1}),Yi[i[13]]=s+","+e,Cn(n,function(r){var a=r.split(":");Yi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Cn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Gn.units[s]="px"});bn.registerPlugin(Cd);var We=bn.registerPlugin(Cd)||bn,zA=We.core.Tween;var LT=["pega","solta","baque1","baque2","baque3","carta1","carta2","carta3","carta4","carta5","carta6","ultima","encaixe","subida","subidalenda","explosao","vira1","vira2","vira3","nivel-tr","nivel-at","nivel-eq","nivel-im","nivel-ja","passa","passa-tr","passa-at","passa-eq","passa-im","passa-ja","abre","ambiente","gongo","esfera","esfera2","lamina","espada","finca","fogo","fogo2","cristal1","cristal2","cristal3","cristal4","cristal5","cristal6","cristais","vela","sopro","pedra1","pedra2","pedra3","dragao","sobre","aperta","gira"],Vt,js,Js,Xr,Ja=!0,Xg={},vc=[],Vu={};function Yg(){if(Vt)return Promise.resolve();let s=window.AudioContext||window.webkitAudioContext;if(!s)return Promise.resolve();Vt=new s({latencyHint:"interactive"}),js=Vt.createGain(),js.gain.value=Ja?.8:0;let e=Vt.createDynamicsCompressor();return e.threshold.value=-5,e.knee.value=4,e.ratio.value=12,e.attack.value=.002,e.release.value=.16,js.connect(e),e.connect(Vt.destination),Promise.all(LT.map(async t=>{try{let n=await Vt.decodeAudioData(await(await fetch(`audio/${t}.mp3`)).arrayBuffer()),i=n.getChannelData(0),r=0;for(;r<i.length&&Math.abs(i[r])<.002;)r++;Vu[t]={b:n,ini:t==="ambiente"?0:Math.max(0,r/n.sampleRate-.001)}}catch{}}))}function qg(){Yg(),Vt&&(Vt.state!=="running"&&Vt.resume(),!Js&&Vu.ambiente&&(Js=Vt.createBufferSource(),Js.buffer=Vu.ambiente.b,Js.loop=!0,Js.loopStart=.5,Js.loopEnd=24.5,Xr=Vt.createGain(),Xr.gain.value=1e-4,Xr.gain.linearRampToValueAtTime(.3,Vt.currentTime+3),Js.connect(Xr),Xr.connect(js),Js.start(0,.5)))}function In(s,{g:e=1,vel:t=1,pan:n=0,de:i=0,t:r=0}={}){let a=Vu[s];if(!Vt||!Ja||!a||Vt.state==="closed")return;let o=Vt.currentTime;vc=vc.filter(u=>u.fim>o),vc.length>26&&vc.shift().corta();let c=Vt.createBufferSource(),l=Vt.createGain();if(c.buffer=a.b,c.playbackRate.value=t,l.gain.value=e,c.connect(l),Vt.createStereoPanner&&n){let u=Vt.createStereoPanner();u.pan.value=Math.max(-.8,Math.min(.8,n)),l.connect(u),u.connect(js)}else l.connect(js);c.start(o+r,a.ini+i),vc.push({fim:o+r+a.b.duration/t,corta(){l.gain.setTargetAtTime(0,Vt.currentTime,.03),c.stop(Vt.currentTime+.15)}})}function Pd(s,e){if(!Xr)return;let t=Xr.gain,n=Vt.currentTime;t.cancelScheduledValues(n),t.setValueAtTime(t.value,n),t.linearRampToValueAtTime(s,n+.06),t.linearRampToValueAtTime(.3,n+e)}var Gu=(s,e)=>s+((Xg[s]=((Xg[s]||0)+1+(Math.random()<.4?1:0))%e)+1),Ts=(s=.05)=>1+(Math.random()-.5)*2*s,Tt={liga:qg,prepara:Yg,alterna(){return Ja=!Ja,qg(),js&&js.gain.setTargetAtTime(Ja?.8:0,Vt.currentTime,.04),Ja},pega:()=>In("pega",{vel:Ts()}),solta:()=>In("solta",{vel:Ts()}),passa:(s,e)=>In(s?"passa-"+s:"passa",{g:s?.6:.42,vel:Ts(.04),pan:e}),baque:(s=.5,e)=>In(Gu("baque",3),{g:Math.min(1,s*1.5),vel:Ts(.07),pan:e}),encaixe:()=>{In("encaixe"),Pd(.12,4)},subida:(s=1.35)=>In("subida",{de:Math.max(0,1.35-s)}),explosao:()=>{In("explosao"),Pd(.02,7)},carta:(s,e)=>s===11?In("ultima",{pan:e}):In(Gu("carta",6),{g:.5+s*.035,vel:Ts(.06),pan:e}),vira:(s,e)=>In(Gu("vira",3),{g:s?.4:.9,vel:Ts(.05),pan:e}),lenda:()=>{In("subidalenda"),Pd(.05,9)},nivel:(s,e,t)=>In("nivel-"+s,{g:s==="ja"?1:e?.42:.85,pan:s==="ja"?0:(t||0)*.6}),peca:(s,e=0,t)=>In(s==="pedra"?Gu("pedra",3):s==="cristal"?"cristal"+((t|0)%6+1):s,{vel:Ts(s==="cristal"?.004:.035),pan:e*.8}),botao:s=>In(s,{g:s==="sobre"?.5:1,vel:Ts(.04)}),abre:()=>In("abre",{vel:Ts(.04)})};var Wu=s=>{let e=parseInt(s.slice(1),16);return new L((e>>16)/255,(e>>8&255)/255,(e&255)/255)},yc={transparent:!0,depthTest:!1,depthWrite:!1,blending:Ia,blendSrc:_s,blendDst:fr,blendSrcAlpha:_s,blendDstAlpha:fr},Id={...yc,blendDst:_s},Ld="varying vec2 vUv; varying vec2 vP; void main(){ vUv=uv; vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Zg="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}";function Ci(s,e,t){let n={halo:`float d=length((vUv-.5)*2.); float a=pow(max(0.,1.-d),${t?"1.1":"2.2"});`,liso:"float a=1.;",cheio:"float d=length((vUv-.5)*vec2(1.5,1.1)); float a=1./(1.+d*d*1.4);",carta:"vec2 q=abs((vUv-.5)*vec2(1.62,1.42)); vec2 e=q-vec2(.5,.5)+vec2(.06,.04); float d=length(max(e*vec2(1.,1.5),0.))+min(max(e.x,e.y*1.5),0.); float a=pow(clamp(1.-d/.30,0.,1.),2.4)*smoothstep(-.10,.02,d);",sombra:"vec2 q=abs(vUv-.5)*2.; vec2 e=max(q-vec2(.66,.72),0.)/vec2(.34,.28); float a=pow(clamp(1.-length(e),0.,1.),1.6)*.8;"}[s];return new Pt({...t?yc:Id,uniforms:{uC:{value:Wu(e)},uF:{value:0}},vertexShader:Ld,fragmentShader:`precision highp float; varying vec2 vUv; varying vec2 vP; uniform vec3 uC; uniform float uF; void main(){ ${n} a*=uF; ${t?"gl_FragColor=vec4(0.,0.,0.,a);":"gl_FragColor=vec4(1.-exp(-(uC*a*1.25+vec3(1.,.9,.66)*max(0.,a-.9)*.5)),0.);"} }`})}function Kg(){return new Pt({...Id,uniforms:{uTempo:{value:0},uF:{value:0}},vertexShader:Ld,fragmentShader:`precision highp float; varying vec2 vUv; varying vec2 vP; uniform float uTempo,uF; ${Zg}
    void main(){ if(uF<.003) discard; vec2 q=(vUv-.5)*2.; float d=length(q),a=atan(q.y,q.x); vec2 u=vec2(cos(a),sin(a));
      float r=ru(u*5.+uTempo*.22)*ru(u*11.-uTempo*.31+7.); r=pow(r*1.9,2.2); float f=r*smoothstep(1.,.05,d)*smoothstep(.0,.10,d)*1.5+exp(-d*14.)*1.4; gl_FragColor=vec4(1.-exp(-vec3(1.,.62,.22)*f*uF*1.15),0.); }`})}function $g(s,e){return new Pt({...yc,side:qt,uniforms:{uT:{value:s},uParte:{value:e},uCarga:{value:0},uPerto:{value:0},uSome:{value:0},uTempo:{value:0},uGiro:{value:new ce}},vertexShader:`varying vec2 vUv; varying vec3 vN; uniform float uCarga; float dm(vec2 u){vec2 q=abs(u-.5)*2.; float c=smoothstep(1.,.80,q.y); return pow(max(0.,1.-pow(q.x,3.2)),.55)*c*pow(max(0.,1.-pow(q.y,6.)),.5)*(.17+.05*uCarga);}
    void main(){ vUv=uv; vec3 p=position; float e=.012; p.z=dm(uv); vec2 g=vec2(dm(uv+vec2(e,0.))-dm(uv-vec2(e,0.)),(dm(uv+vec2(0.,e))-dm(uv-vec2(0.,e)))*.67)/(2.*e); vN=normalize(vec3(-g,1.)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`precision highp float; varying vec2 vUv; varying vec3 vN; uniform sampler2D uT; uniform float uParte,uCarga,uPerto,uSome,uTempo; uniform vec2 uGiro; ${Zg}
    float lu(vec2 u){return dot(texture2D(uT,u).rgb,vec3(.33));}
    void main(){ float j=.906+(ru(vec2(vUv.x*17.,3.))-.5)*.045+(ru(vec2(vUv.x*51.,9.))-.5)*.014; float s=vUv.y-j; if(uParte<.5? s>0. : s<=0.) discard;
      vec4 b=texture2D(uT,vUv); vec2 px=vec2(.0022,.0015); vec3 n=normalize(vN+vec3(-(lu(vUv+vec2(px.x,0.))-lu(vUv-vec2(px.x,0.)))*1.5,-(lu(vUv+vec2(0.,px.y))-lu(vUv-vec2(0.,px.y)))*1.5,0.));
      n=normalize(n+vec3(uGiro.x,-uGiro.y,0.)*1.1); vec3 L=normalize(vec3(-.35,.62,.8)); float d=max(dot(n,L),0.); float ouro=smoothstep(.10,.42,b.r-b.b)*smoothstep(.25,.6,b.r);
      float e=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),34.); vec3 c=b.rgb*(.46+.78*d)+b.a*vec3(1.,.83,.5)*e*(.10+.75*ouro);
      c+=b.rgb*ouro*(uPerto*.45+uCarga*1.9); float q=abs(s); float fr=exp(-q*(150.-110.*uCarga)); c+=b.a*vec3(1.,.74,.30)*fr*uCarga*2.6+b.a*vec3(1.,.95,.8)*exp(-q*420.)*uCarga*2.2;
      float ve=smoothstep(.52,.5,abs(ru(vUv*vec2(9.,13.))-.5)+.47); c+=b.a*vec3(1.,.6,.18)*ve*pow(uCarga,3.)*1.3;
      float z=ru(vUv*vec2(16.,24.))*.7+ru(vUv*60.)*.3; float w=uSome*1.15; float a=smoothstep(w-.02,w+.02,z+.02); float br=smoothstep(w+.16,w,z)*step(.001,uSome); c=mix(c,b.a*vec3(1.,.52,.14)*1.15,br*.9); gl_FragColor=vec4(c,b.a)*a; }`})}function Jg(s,e,t,n,i){let r=n[2]==="ja",a=r?[80.6,87.9,338.4,420.9]:[80.6,68.4,339.4,440.4],o=.92;return new Pt({...yc,side:qt,uniforms:{uM:{value:s},uA:{value:e},uV:{value:t},uJ:{value:new at(...a)},uC:{value:new at(o,.04,a[3]/a[2]*(1024/1536)*o,.07)},uCor:{value:Wu(i.cor)},uFlash:{value:0},uSombra:{value:0},uGiro:{value:new ce},uTempo:{value:0},uJa:{value:r?1:0}},vertexShader:"varying vec2 vUv; varying vec3 vN; void main(){ vUv=uv; vN=normalMatrix*vec3(0.,0.,1.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec2 vUv; varying vec3 vN; uniform sampler2D uM,uA,uV; uniform vec4 uJ,uC; uniform vec3 uCor; uniform vec2 uGiro; uniform float uFlash,uSombra,uTempo,uJa;
    float lu(sampler2D t,vec2 u){return dot(texture2D(t,u).rgb,vec3(.33));}
    vec3 metal(vec4 f,sampler2D t,vec2 u,float esp,float br){ // relevo + brilho que corre no ouro
      float ouro=smoothstep(.06,.34,f.r-f.b)*smoothstep(.16,.5,f.r)*f.a; vec2 px=vec2(.0021,.0014); vec2 g=vec2(lu(t,u+vec2(px.x,0.))-lu(t,u-vec2(px.x,0.)),lu(t,u+vec2(0.,px.y))-lu(t,u-vec2(0.,px.y))); g.x*=esp;
      vec3 no=normalize(vec3(-g*1.7,1.)+vec3(vN.x,vN.y,0.)*esp*1.5); vec3 L=normalize(vec3(-.45,.62,.70)); float e=pow(max(dot(no,normalize(L+vec3(0.,0.,1.))),0.),30.); float d=max(dot(no,L),0.);
      vec3 c=f.rgb*mix(1.,.66+.50*d,.75); c+=ouro*vec3(1.,.82,.48)*e*.42; float fx=fract(br*.8-uGiro.x*1.1+uGiro.y*.7); c+=ouro*vec3(1.,.82,.45)*exp(-pow((fx-.5)*9.,2.))*length(uGiro)*1.5; return c; }
    void main(){ vec4 o; float br=vUv.x*.8+vUv.y*.6;
      if(gl_FrontFacing){ vec4 f=texture2D(uM,vUv); vec2 w=(vec2(vUv.x,1.-vUv.y)*vec2(500.,750.)-uJ.xy)/uJ.zw; float den=step(0.,w.x)*step(w.x,1.)*step(0.,w.y)*step(w.y,1.);
        vec2 par=vec2(-uGiro.x,uGiro.y)*.085; vec2 au=clamp(vec2(uC.y+w.x*uC.x,uC.w+w.y*uC.z)+par,.004,.996); vec3 a=texture2D(uA,vec2(au.x,1.-au.y)).rgb;
        vec2 bq=min(w,1.-w); a*=mix(.42,1.,smoothstep(0.,.085,bq.x+uGiro.x*.02*sign(.5-w.x)))*mix(.42,1.,smoothstep(0.,.062,w.y))*mix(.55,1.,smoothstep(0.,.10,1.-w.y));
        float gume=exp(-pow((fract(br*.8-uGiro.x*1.1+uGiro.y*.7)-.5)*6.,2.))*length(uGiro)*.16; a+=gume*vec3(1.,.93,.8);
        vec3 mt=metal(f,uM,vUv,1.,br); float ouro=smoothstep(.08,.4,f.r-f.b)*f.a; mt+=ouro*f.rgb*uJa*(.16+.14*sin(uTempo*2.6+br*9.));
        o=vec4(mt+a*den*(1.-f.a),max(f.a,den)); }
      else { vec2 u=vec2(1.-vUv.x,vUv.y); vec4 f=texture2D(uV,u); o=vec4(metal(f,uV,u,-1.,br),f.a); }
      o.rgb+=uFlash*(o.rgb*1.1+o.a*uCor*.55); o.rgb*=1.-uSombra; gl_FragColor=o; }`})}function jg(s){return["#5a300e","#c4862f"].map(e=>new Pt({...yc,side:qt,uniforms:{uT:{value:s},uC:{value:Wu(e)},uSombra:{value:0}},vertexShader:Ld,fragmentShader:"precision mediump float; varying vec2 vUv; uniform sampler2D uT; uniform vec3 uC; uniform float uSombra; void main(){ float a=max(texture2D(uT,vUv).a,step(.2,vUv.x)*step(vUv.x,.8)*step(.1,vUv.y)*step(vUv.y,.9)); a=smoothstep(.35,.85,a); gl_FragColor=vec4(uC*(.75+.5*vUv.y)*(1.-uSombra)*a,a); }"}))}function Qg(s){let e=new Mt,t={aP:new Float32Array(s*3),aV:new Float32Array(s*3),aT:new Float32Array(s*4),aC:new Float32Array(s*3)};e.setAttribute("position",new ut(t.aP,3));for(let[u,h]of[["aV",3],["aT",4],["aC",3]])e.setAttribute(u,new ut(t[u],h));t.aT.fill(-99);let n=new Pt({...Id,uniforms:{uT:{value:0},uD:{value:1}},vertexShader:`attribute vec3 aV,aC; attribute vec4 aT; uniform float uT,uD; varying vec3 vC; varying float vA; void main(){ float t=uT-aT.x,k=t/aT.y; vC=aC; if(k<0.||k>1.){vA=0.;gl_Position=vec4(9.);gl_PointSize=0.;return;}
      vec3 p=position+(aT.w<-9000.? aV*k*k : aV*(1.-exp(-2.6*t))/2.6+vec3(sin(t*5.+aV.x)*6.,aT.w*t*t*.5,0.)); vA=aT.w<-9000.? k : pow(1.-k,1.3); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); gl_PointSize=aT.z*uD*2.2*(aT.w<-9000.?1.-k*.5:1.-k*.6); }`,fragmentShader:"precision mediump float; varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=(pow(max(0.,1.-d),2.)*.8+smoothstep(.38,.1,d)*.9)*vA; gl_FragColor=vec4(vC*a+smoothstep(.3,0.,d)*vA*.5,0.); }"}),i=new cs(e,n);i.frustumCulled=!1;let r=0,a=0,o=!1,c=u=>u[0]+Math.random()*(u[1]-u[0]),l=(u,h,f,d)=>{t.aP.set(u,r*3),t.aV.set(h,r*3),t.aT.set(f,r*4),t.aC.set(d,r*3),r=(r+1)%s,o=!0};return i.solta=(u,h,f,d)=>{let m=d.cor.map(g=>Wu(g).toArray());for(let g=0;g<f;g++){let _=Math.random()*6.2832,p=c(d.v),y=Math.random()*(d.raio||10);l([u+Math.cos(_)*y,h+Math.sin(_)*y,d.z||0],[Math.cos(_)*p*2,Math.sin(_)*p*2,(Math.random()-.3)*p*.7],[a,c(d.t),c(d.tam),d.g],m[Math.random()*m.length|0])}},i.puxa=(u,h,f,d,m,g)=>l([u,h,30],[f-u,d-h,0],[a,m,g,-9999],[1,.72,.3]),i.passa=(u,h)=>{if(a=u,n.uniforms.uT.value=u,n.uniforms.uD.value=h,o){for(let f in e.attributes)e.attributes[f].needsUpdate=!0;o=!1}},i}function t_(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Mt,l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=e_(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let g=0;g<a[u].length;++g)d.push(a[u][g][f]);let m=e_(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function e_(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new ut(a,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let g=u.getComponent(f,m);o.setComponent(f+h,m,g)}}else a.set(u.array,c);c+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Dd(s,e){if(e===hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Na||e===ic){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Na)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Ud(s,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,i=[new L,new L,new L],r=new L,a=new L,o=new L,c=new L;function l(g){let _=~~(g.x*n),p=~~(g.y*n),y=~~(g.z*n);return`${_},${p},${y}`}let u=s.index?s.toNonIndexed():s,h=u.attributes.position,f={};for(let g=0,_=h.count/3;g<_;g++){let p=3*g,y=i[0].fromBufferAttribute(h,p+0),v=i[1].fromBufferAttribute(h,p+1),x=i[2].fromBufferAttribute(h,p+2);r.subVectors(x,v),a.subVectors(y,v);let S=new L().crossVectors(r,a).normalize();for(let E=0;E<3;E++){let T=i[E],w=l(T);w in f||(f[w]=[]),f[w].push(S)}}let d=new Float32Array(h.count*3),m=new ut(d,3,!1);for(let g=0,_=h.count/3;g<_;g++){let p=3*g,y=i[0].fromBufferAttribute(h,p+0),v=i[1].fromBufferAttribute(h,p+1),x=i[2].fromBufferAttribute(h,p+2);r.subVectors(x,v),a.subVectors(y,v),o.crossVectors(r,a).normalize();for(let S=0;S<3;S++){let E=i[S],T=l(E),w=f[T];c.set(0,0,0);for(let M=0,b=w.length;M<b;M++){let P=w[M];o.dot(P)>t&&c.add(P)}c.normalize(),m.setXYZ(p+S,c.x,c.y,c.z)}}return u.setAttribute("normal",m),u}var Xu=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ms.extractUrlBase(e);a=ms.resolveURL(l,this.path)}else a=ms.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Pa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===a_){try{a[ot.KHR_BINARY_GLTF]=new np(e)}catch(h){i&&i(h);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new lp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:a[h]=new zd;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[h]=new ip(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[h]=new sp;break;case ot.KHR_MESH_QUANTIZATION:a[h]=new rp;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function DT(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Oe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],hn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ps(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ki(u),l.distance=h;break;case"spot":l=new Zo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Es(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},zd=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(e,t,n){let i=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(i)}},kd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(o,o)}return Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],hn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Bt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(o[0],o[1],o[2],hn),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(o[0],o[1],o[2],hn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Bt)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},jd=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qd=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ep=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},tp=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==yi.TRIANGLES&&l.mode!==yi.TRIANGLE_STRIP&&l.mode!==yi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let g=new Ve,_=new L,p=new mi,y=new L(1,1,1),v=new os(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&_.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,g.compose(_,p,y));for(let x in c)if(x==="_COLOR_0"){let S=c[x];v.instanceColor=new Bs(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);yt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},a_="glTF",Mc=12,n_={JSON:1313821514,BIN:5130562},np=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==a_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Mc,r=new DataView(e,Mc),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===n_.JSON){let l=new Uint8Array(e,Mc+a,o);this.content=n.decode(l)}else if(c===n_.BIN){let l=Mc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ip=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=op[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=op[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ja[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let g=d.attributes[m],_=c[m];_!==void 0&&(g.normalized=_)}h(d)},o,l,hn,f)})})}},sp=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rp=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},qu=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,g=m-l,_=-2*d+3*f,p=d-f,y=1-_,v=p-f+h;for(let x=0;x!==o;x++){let S=a[g+x+o],E=a[g+x+c]*u,T=a[m+x+o],w=a[m+x]*u;r[x]=y*S+v*E+_*T+p*w}return r}},UT=new mi,ap=class extends qu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return UT.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},i_={9728:un,9729:wn,9984:Bl,9985:La,9986:Rr,9987:ei},s_={33071:Li,33648:ma,10497:Os},Nd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NT={CUBICSPLINE:void 0,LINEAR:gr,STEP:mr},Fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FT(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new us({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),s.DefaultMaterial}function qr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Es(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function OT(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function BT(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zT(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=s.indices+":"+Od(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Od(s.targets[n]);return e}function Od(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kT(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var HT=new Ve,lp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new br(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return qr(r,o,i),Es(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ms.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Nd[i.type],o=ja[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new ut(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Nd[i.type],l=ja[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,_;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(g=new l(o,p*d,i.count*d/u),v=new ya(g,d/u),t.cache.add(y,v)),_=new Ma(v,c,f%d/u,m)}else o===null?g=new l(i.count*c):g=new l(o,f,i.count*c),_=new ut(g,c,m);if(i.sparse!==void 0){let p=Nd.SCALAR,y=ja[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new y(a[1],v,i.sparse.count*p),E=new l(a[2],x,i.sparse.count*c);o!==null&&(_=new ut(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let T=0,w=S.length;T<w;T++){let M=S[T];if(_.setX(M,E[T*c]),c>=2&&_.setY(M,E[T*c+1]),c>=3&&_.setZ(M,E[T*c+2]),c>=4&&_.setW(M,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=m}return _})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=i_[f.magFilter]||wn,u.minFilter=i_[f.minFilter]||ei,u.wrapS=s_[f.wrapS]||Os,u.wrapT=s_[f.wrapT]||Os,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==wn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){let _=new nn(g);_.needsUpdate=!0,f(_)}),t.load(ms.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Es(h,a),h.userData.mimeType=a.mimeType||kT(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ea,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ta,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return us}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let h=i[ot.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],hn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Bt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=qt);let u=r.alphaMode||Fd.OPAQUE;if(u===Fd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Fd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==xn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xn){let h=r.emissiveFactor;o.emissive=new Oe().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&a!==xn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Es(h,r),t.associations.set(h,{materials:e}),r.extensions&&qr(i,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return r_(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=zT(l),h=i[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=r_(new Mt,l,t),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?FT(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let g=u[d],_=a[d],p,y=l[d];if(_.mode===yi.TRIANGLES||_.mode===yi.TRIANGLE_STRIP||_.mode===yi.TRIANGLE_FAN||_.mode===void 0)p=r.isSkinnedMesh===!0?new wo(g,y):new Je(g,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),_.mode===yi.TRIANGLE_STRIP?p.geometry=Dd(p.geometry,ic):_.mode===yi.TRIANGLE_FAN&&(p.geometry=Dd(p.geometry,Na));else if(_.mode===yi.LINES)p=new Co(g,y);else if(_.mode===yi.LINE_STRIP)p=new xr(g,y);else if(_.mode===yi.LINE_LOOP)p=new Po(g,y);else if(_.mode===yi.POINTS)p=new cs(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(p.geometry.morphAttributes).length>0&&BT(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Es(p,r),_.extensions&&qr(i,p,_),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&qr(i,h[0],r),h[0];let f=new Qe;r.extensions&&qr(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(gf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Er(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ro(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],m=i.samplers[d.sampler],g=d.target,_=g.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(a.push(this.getDependency("node",_)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],g=h[3],_=h[4],p=[];for(let y=0,v=f.length;y<v;y++){let x=f[y],S=d[y],E=m[y],T=g[y],w=_[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let M=n._createAnimationTracks(x,S,E,T,w);if(M)for(let b=0;b<M.length;b++)p.push(M[b])}return new qo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,HT)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new ba:l.length>1?u=new Qe:l.length===1?u=l[0]:u=new yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Es(u,r),r.extensions&&qr(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Qe;n.name&&(r.name=i.createUniqueName(n.name)),Es(r,n),n.extensions&&qr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof On||f instanceof nn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];Qs[r.path]===Qs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Qs[r.path]){case Qs.weights:l=Fi;break;case Qs.rotation:l=Oi;break;case Qs.position:case Qs.scale:l=Bi;break;default:n.itemSize===1?l=Fi:l=Bi;break}let u=i.interpolation!==void 0?NT[i.interpolation]:gr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Qs[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cp(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Oi?ap:qu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function GT(s,e,t){let n=e.attributes,i=new An;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=cp(ja[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let g=cp(ja[f.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Fn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function r_(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=op[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Es(s,e),GT(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?OT(s,e.targets,t):s})}var VT=`float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ru3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`,ws={value:0};function gt(s){let e=new us({color:s.cor,metalness:s.metal??0,roughness:s.rug??.6,vertexColors:!s.semCor,emissive:s.brasa||"#000000",emissiveIntensity:s.forca??1,flatShading:!!s.faceta,side:s.dupla?qt:Jn});e.envMapIntensity=s.reflexo??1;let t={uQuina:{value:new Oe(s.quina||s.cor)},uSombraC:{value:new Oe(s.sombra||"#1a1218")},uMancha:{value:new L(s.mancha??.2,s.escala??3,s.batido??0)},uContra:{value:new Oe(s.contra||"#000000")},uT:ws,uOnda:{value:s.onda||0},uPulso:{value:0}};return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLoc; flat varying float vIns; uniform float uT,uOnda;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vLoc=position;
      #ifdef USE_INSTANCING
 vLoc+=vec3(instanceMatrix[3].xyz)*3.7; vIns=fract(sin(dot(floor(instanceMatrix[3].xy*31.+.5)+float(gl_InstanceID)*7.,vec2(12.9898,78.233)))*43758.5453);
#endif
 ${s.onda?o_:""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc; flat varying float vIns; uniform vec3 uQuina,uSombraC,uMancha,uContra; uniform float uT,uPulso; float gMan; ${VT}`).replace("#include <color_fragment>",`
        gMan=ru3(vLoc*uMancha.y)*.65+ru3(vLoc*uMancha.y*2.3+7.)*.35;
        diffuseColor.rgb*=1.+(gMan-.5)*2.*uMancha.x;
        #ifdef USE_INSTANCING
 diffuseColor.rgb*=.78+.44*vIns;
#endif
        #ifdef USE_INSTANCING_COLOR
 float ao=1.,qui=0.; diffuseColor.rgb*=vColor.rgb;
#elif defined(USE_COLOR_ALPHA) || defined(USE_COLOR)
        float ao=vColor.r, qui=vColor.g;
        diffuseColor.rgb=mix(diffuseColor.rgb*uSombraC*1.6,diffuseColor.rgb,smoothstep(.0,.95,ao)); diffuseColor.rgb=mix(diffuseColor.rgb,uQuina,qui*.62*ao);
        #else
 float ao=1.,qui=0.;
#endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness*(1.+(gMan-.5)*.5)-qui*.12,.12,1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(uMancha.z>0.){ vec3 q=vLoc*uMancha.y*1.9; float e=.35; float n0=ru3(q); vec3 g=vec3(ru3(q+vec3(e,0,0))-n0,ru3(q+vec3(0,e,0))-n0,ru3(q+vec3(0,0,e))-n0); normal=normalize(normal-g*uMancha.z); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 ${s.raiz?"totalEmissiveRadiance*=mix(2.6,.18,smoothstep(.2,.95,ao));":""}`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; reflectedLight.directSpecular*=mix(.35,1.,ao); reflectedLight.directDiffuse*=mix(.55,1.,ao);`).replace("#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.); outgoingLight+=uContra*fr*ao; outgoingLight+=diffuseColor.rgb*uPulso*(1.-ao*.6)*2.;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"r27"+(s.onda?"o":"")+(s.faceta?"f":"")+(s.raiz?"r":""),e}var o_="{ float an=atan(transformed.y,transformed.x); float w=sin(an*6.-uT*1.5)*uOnda; float rr=length(transformed.xy); transformed.xy*=1.+w/rr; transformed.z+=cos(an*6.-uT*1.5)*uOnda*.55; }";function c_(s){let e=new Ca({depthPacking:xu});return e.onBeforeCompile=t=>{t.uniforms.uT=ws,t.uniforms.uOnda={value:s},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uOnda;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+o_)},e}var ai={ouro:()=>gt({cor:"#d98f2c",quina:"#ffdf8e",sombra:"#4a1608",metal:1,rug:.36,mancha:.22,escala:4,batido:.22,contra:"#2a1204",reflexo:1.25}),ouroVivo:()=>gt({cor:"#f0a637",quina:"#fff0b4",sombra:"#5a1a06",metal:1,rug:.28,mancha:.14,escala:4,batido:.12,contra:"#3a1804",reflexo:1.35}),ferro:()=>gt({cor:"#39353e",quina:"#a59da4",sombra:"#1c1420",metal:.92,rug:.46,mancha:.26,escala:3,batido:.25,contra:"#160a10",reflexo:1}),aco:()=>gt({cor:"#c4cad8",quina:"#ffffff",sombra:"#343042",metal:.82,rug:.28,mancha:.12,escala:4,batido:.08,reflexo:1.4}),pedra:()=>gt({cor:"#4b444c",quina:"#a39184",sombra:"#22161f",metal:.02,rug:.82,mancha:.28,escala:2.6,batido:.3,contra:"#1c0d08",reflexo:.7}),piso:()=>gt({cor:"#37343d",quina:"#8a7a70",sombra:"#1e131b",metal:.02,rug:.78,mancha:.3,escala:2.1,batido:.26,reflexo:.6}),couro:()=>gt({cor:"#9c1f17",quina:"#e8604a",sombra:"#2c0508",metal:.05,rug:.55,mancha:.24,escala:4,batido:.2,reflexo:.8}),esmalte:()=>gt({cor:"#6d0f0c",quina:"#d8492f",sombra:"#1e0304",metal:.35,rug:.4,mancha:.26,escala:2.4,batido:.12,reflexo:1}),chifre:()=>gt({cor:"#3a2a26",quina:"#e0a660",sombra:"#140a0a",metal:.15,rug:.4,mancha:.3,escala:5,batido:.1,reflexo:1}),gema:()=>gt({cor:"#5c0a08",quina:"#ff8a5a",sombra:"#2a0406",metal:.1,rug:.12,mancha:.1,escala:6,reflexo:2,brasa:"#ff3a10",forca:.5}),olho:()=>gt({cor:"#ff7a1a",semCor:!0,rug:.2,brasa:"#ff6a12",forca:2.4,mancha:0})};function l_(s){let e=new Ai,t=new Mr(10,48,32);e.add(new Je(t,new Pt({side:fn,vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; float j(vec3 n,float a,float b){return smoothstep(a,b,dot(d,normalize(n)));} void main(){ vec3 c=mix(vec3(.030,.022,.040),vec3(.16,.105,.085),smoothstep(-1.,1.,d.z));
      c+=vec3(6.5,4.6,2.7)*j(vec3(-.75,.85,.75),.86,.95); c+=vec3(2.2,1.5,.9)*j(vec3(-.2,1.,.25),.80,.96); c+=vec3(.75,1.0,1.9)*j(vec3(1.,.15,.45),.84,.95); c+=vec3(2.6,.62,.14)*j(vec3(.1,-1.,.25),.70,.98); c+=vec3(.9,.62,.42)*j(vec3(.15,-.1,1.),.93,.99); gl_FragColor=vec4(c,1.); }`})));let n=new za(s),i=n.fromScene(e,.02).texture;return n.dispose(),t.dispose(),i}var mn=s=>t_(s.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n in t.attributes)["position","normal","color"].includes(n)||t.deleteAttribute(n);return t})),eo=(s,e)=>{let t=s.clone(),n=new yt;return e(n),n.updateMatrix(),t.applyMatrix4(n.matrix),t},Yr=(s,e,t)=>Array.from({length:s},(n,i)=>{let r=i/s*Math.PI*2;return eo(e,a=>{a.rotation.z=r,t&&t(a,r,i)})});function u_(s,e,t,n=.22){s.computeBoundingBox(),e??(e=s.boundingBox.min.z),t??(t=s.boundingBox.max.z);let i=s.attributes.position,r=s.attributes.normal,a=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let c=r.getZ(o),l=(i.getZ(o)-e)/(t-e||1);a[o*3]=c>.2?1:n+(1-n)*Math.max(0,Math.min(1,l))**1.3,a[o*3+1]=c>.2&&c<.94?1:0}return s.setAttribute("color",new ut(a,3)),s}function Qt(s,e,t=.012,{seg:n=2,curva:i=14,liso:r=.6,fundo:a,base:o=0}={}){let c=new Go(s,{depth:e-2*t,bevelEnabled:!0,bevelSize:t,bevelThickness:t,bevelOffset:-t,bevelSegments:n,curveSegments:i});return c.translate(0,0,t+o),c=Ud(c,r),u_(c,void 0,void 0,a)}var oi=(s,e,t,n=new ls)=>{let i=s/2,r=e/2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.lineTo(i,-r+t),n.lineTo(i,r-t),n.lineTo(i-t,r),n.lineTo(-i+t,r),n.lineTo(-i,r-t),n.lineTo(-i,-r+t),n.closePath(),n},er=(s,e,t)=>{let n=new ls,i=s/2,r=e/2,a=e*.2;return n.moveTo(-i+t,-r),n.lineTo(i-t,-r),n.lineTo(i-t*.55,-r+a),n.lineTo(i,0),n.lineTo(i-t*.55,r-a),n.lineTo(i-t,r),n.lineTo(-i+t,r),n.lineTo(-i+t*.55,r-a),n.lineTo(-i,0),n.lineTo(-i+t*.55,-r+a),n.closePath(),n};function up(s,e,t,n,i=7){let r=new ls,a=t/2-n/(2*s),o=t/2-n/(2*e);for(let c=0;c<=i;c++){let l=-o+2*o*c/i;r[c?"lineTo":"moveTo"](e*Math.cos(l),e*Math.sin(l))}for(let c=0;c<=i;c++){let l=a-2*a*c/i;r.lineTo(s*Math.cos(l),s*Math.sin(l))}return r.closePath(),r}function ci(s,e=96,t=.5){let n=new Aa(s.map(([r,a])=>new ce(r,a)),e);n.rotateX(Math.PI/2),n=Ud(n,t),n.computeVertexNormals;let i=n.attributes.normal;return u_(n)}var Wn=(s,e,t,n,i=.01,r=96)=>ci([[s+e,t],[s+e,n-i],[s+e-i,n],[s-e+i,n],[s-e,n-i],[s-e,t]],r);function As(s,e,t=8){let n=[],i=(o,c=0)=>(o+c)/t*Math.PI*2,r=(o,c,l)=>[o*Math.cos(c),o*Math.sin(c),l];for(let o=0;o<t;o++){let c=r(s*.52,i(o,.5),e),l=r(s*.52,i(o+1,.5),e),u=r(s*.82,i(o+1),e*.62),h=r(s,i(o,.5),.12*e),f=r(s,i(o+1,.5),.12*e);n.push([0,0,e],c,l,c,u,l,c,h,u,u,h,f,u,f,l,h,r(s,i(o,.5),-.1),r(s,i(o+1,.5),-.1),h,r(s,i(o+1,.5),-.1),f)}let a=new Mt;return a.setAttribute("position",new et(n.flat(),3)),a.computeVertexNormals(),a}function hp(s,e){let t=[],n=(o,c,l)=>[o*Math.cos(c*Math.PI/3),o*Math.sin(c*Math.PI/3),l],i=[s*.18,s*.1,e];for(let o=0;o<6;o++){let c=e-s*(.95+.35*Math.sin(o*2.1)),l=e-s*(.95+.35*Math.sin((o+1)*2.1));t.push(n(s*.8,o,0),n(s*.8,o+1,0),n(s,o+1,l),n(s*.8,o,0),n(s,o+1,l),n(s,o,c),n(s,o,c),n(s,o+1,l),i)}let r=new Mt;r.setAttribute("position",new et(t.flat(),3)),r.computeVertexNormals();let a=new Float32Array(t.length*3);return t.forEach((o,c)=>{a[c*3]=.25+.75*Math.min(1,o[2]/e),a[c*3+1]=o[2]>e*.75?.5:0}),r.setAttribute("color",new ut(a,3)),r}function h_(s,e=.95){let t=new ls,n=Math.PI*2/s,i=16,r=(a,o)=>{let c=o+e*(1-a)**1.15;return[a*Math.cos(c),a*Math.sin(c)]};for(let a=0;a<=i;a++)t[a?"lineTo":"moveTo"](...r(.015+.985*a/i,-n/2));for(let a=1;a<=5;a++)t.lineTo(...r(1,-n/2+n*a/5));for(let a=i-1;a>=0;a--)t.lineTo(...r(.015+.985*a/i,n/2));return t.closePath(),t}var Qa={R:1.545,a0:.3,a1:Math.PI*2-.36,raio:s=>.018+.135*Math.min(1,s/.42)**.8*(1-.2*Math.max(0,(s-.7)/.3))};function f_(s=168){let{R:e,a0:t,raio:n}=Qa,i=Qa.a1+.115,r=12,a=[],o=[],c=[],l=M=>t+(i-t)*M;for(let M=0;M<=s;M++){let b=M/s,P=l(b),B=n(b);for(let D=0;D<=r;D++){let F=D/r*Math.PI*2,W=e+Math.cos(F)*B*1.08,k=B*.62+Math.sin(F)*B*.94;a.push(W*Math.cos(P),W*Math.sin(P),k),o.push(.25,0,0)}}for(let M=0;M<s;M++)for(let b=0;b<r;b++){let P=M*(r+1)+b,B=P+r+1;c.push(P,B,P+1,B,B+1,P+1)}let u=new Mt;u.setAttribute("position",new et(a,3)),u.setAttribute("color",new et(o,3)),u.setIndex(c),u.computeVertexNormals();let h=[],f=[],d={a:[-.55,0,.02],b:[-.2,.56,0],c:[.42,.4,.1],d:[1,0,.2],q:[.1,0,.26]},m=(M,b)=>[d[M][0],d[M][1]*b,d[M][2]],g={a:[.15,0],b:[.35,0],c:[.95,.55],d:[1,1],q:[.95,.5]};for(let M of[1,-1])for(let b of[["a","q","b"],["b","q","c"],["c","q","d"]])(M>0?[b[0],b[1],b[2]].reverse():b).forEach(B=>{h.push(...m(B,M)),f.push(g[B][0],g[B][1],0)});for(let M=0;M<h.length;M+=9){let[b,P,,B,D,,F,W]=h.slice(M,M+9);if((B-b)*(W-P)-(D-P)*(F-b)<0)for(let k of[h,f])for(let J=0;J<3;J++){let q=k[M+3+J];k[M+3+J]=k[M+6+J],k[M+6+J]=q}}let _=new Mt;_.setAttribute("position",new et(h,3)),_.setAttribute("color",new et(f,3)),_.computeVertexNormals();let p=[u],y=new Ve,v=new L,x=new L,S=new L,E=new L,T=t,w=0;for(;T<i-.02;){let M=(T-t)/(i-t),b=n(M),P=b*.62,B=Math.max(.022,b*.5);for(let D of w%2?[0,36,72,108,144,180]:[18,54,90,126,162]){let F=D*Math.PI/180,W=e+Math.cos(F)*b*1.08;E.set(W*Math.cos(T),W*Math.sin(T),P+Math.sin(F)*b*.94),S.set(Math.cos(F)*Math.cos(T),Math.cos(F)*Math.sin(T),Math.sin(F)),v.set(Math.sin(T),-Math.cos(T),0),v.addScaledVector(S,.1).normalize(),x.crossVectors(S,v).normalize(),S.crossVectors(v,x);let k=B*(1-.18*Math.abs(Math.cos(F)));y.makeBasis(v,x,S).scale(new L(k*1.12,k,k*.8)).setPosition(E),p.push(_.clone().applyMatrix4(y))}if(w%3===0&&M>.06){let D=b*(.55+.35*Math.sin(M*Math.PI)),F=new Bo(b*.15,D*1.5,5).toNonIndexed();F.computeVertexNormals();let W=new Float32Array(F.attributes.position.count*3);for(let k=0;k<W.length/3;k++){let J=F.attributes.position.getY(k)/D/1.5+.5;W[k*3]=.3+.7*J,W[k*3+1]=J}F.setAttribute("color",new ut(W,3)),x.set(Math.sin(T)*.75,-Math.cos(T)*.75,.66).normalize(),v.set(Math.cos(T),Math.sin(T),0),S.crossVectors(v,x),y.makeBasis(v,x,S).setPosition(e*Math.cos(T),e*Math.sin(T),P+b*.98+D*.42),p.push(F.applyMatrix4(y))}T+=B*.8/e,w++}return mn(p)}function d_(s,e,t=8){let n=As(s,e,t),i=new Float32Array(n.attributes.position.count*3);for(let r=0;r<i.length;r+=3)i[r]=1,i[r+1]=.25;return n.setAttribute("color",new ut(i,3)),n}var dp={transparent:!0,depthWrite:!1,blending:Ia,blendSrc:_s,blendDst:_s,toneMapped:!1},pp="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return ru(p)*.55+ru(p*2.1+3.)*.3+ru(p*4.3+9.)*.15;}",Yu="varying vec2 vU; varying vec3 vL; void main(){ vU=uv; vL=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }";function p_(){return new Pt({uniforms:{uT:ws,uF:{value:0}},vertexShader:Yu,toneMapped:!1,fragmentShader:`precision highp float; varying vec2 vU; varying vec3 vL; uniform float uT,uF; ${pp}
    void main(){ vec2 q=(vU-.5)*2.; float d=length(q),a=atan(q.y,q.x); float m=d/.40; vec3 c=vec3(0.);
      float g=fb(q*6.+vec2(uT*.10,-uT*.07)+fb(q*9.-uT*.15)*1.2); vec3 nuc=mix(vec3(.30,.015,.0),vec3(1.,.36,.05),smoothstep(.30,.72,g)); nuc=mix(nuc,vec3(1.,.86,.45),smoothstep(.66,.90,g)+pow(clamp(m,0.,1.),7.)*.85);
      float bd=smoothstep(1.03,.97,m); float an=a*12./6.2832; float ond=a+sin(d*13.-uT*1.1)*.10; float raio=pow(.5+.5*cos(ond*12.),3.5)*smoothstep(1.02,.42,d)*smoothstep(.37,.42,d);
      raio*=.75+.5*ru(vec2(a*6.,uT*.9)); float cor=exp(-max(0.,m-1.)*3.4); c=vec3(.16,.012,.0)*(1.-d)*1.4; c+=vec3(1.,.40,.06)*raio*1.15+vec3(1.,.8,.35)*raio*raio*.6; c+=vec3(1.,.30,.04)*cor*(1.-bd)*.75; c=mix(c,nuc,bd);
      c*=.62+uF*.85; c+=vec3(1.,.34,.05)*uF*uF*.16*exp(-d*1.8); float mx=max(c.r,max(c.g,c.b)); if(mx>1.) c=mix(c/mx,vec3(1.,.93,.70),min(.72,(mx-1.)*.22)); gl_FragColor=vec4(c*smoothstep(1.,.96,d),1.); }`})}function m_(){return new Pt({uniforms:{uT:ws,uF:{value:0},uO:{value:Array.from({length:5},()=>new at(0,0,-9,0))}},vertexShader:Yu,toneMapped:!1,fragmentShader:`precision highp float; varying vec2 vU; varying vec3 vL; uniform float uT,uF; uniform vec4 uO[5]; ${pp}
    void main(){ vec2 p=vL.xy; float d=length(p); float n=fb(p*2.2+uT*.12); float v=.10*n+uF*(1.4*exp(-max(0.,d-1.2)*.55))*(.45+.9*n);
      for(int i=0;i<5;i++){ float k=distance(p,uO[i].xy)-uO[i].z; v+=uO[i].w*exp(-k*k*9.); } gl_FragColor=vec4(vec3(.030,.016,.016)+(1.-exp(-vec3(1.,.36,.07)*v*1.7)),1.); }`})}function Pi(s,e=1){let t=new Je(new Rn(1,1),new Pt({...dp,uniforms:{uC:{value:new Oe(s).convertLinearToSRGB()},uF:{value:e}},vertexShader:Yu,fragmentShader:"precision highp float; varying vec2 vU; uniform vec3 uC; uniform float uF; void main(){ float d=length((vU-.5)*2.); float a=pow(max(0.,1.-d),2.4)*uF; gl_FragColor=vec4(1.-exp(-uC*a*1.4),0.); }"}));return t.frustumCulled=!1,t.renderOrder=20,t}function g_(){let s=new Ra(1.5,.82,1.6,48,1,!0);s.rotateX(Math.PI/2),s.translate(0,0,.62);let e=new Je(s,new Pt({...dp,side:qt,uniforms:{uT:ws,uF:{value:0}},vertexShader:Yu,fragmentShader:`precision highp float; varying vec2 vU; uniform float uT,uF; ${pp} void main(){ if(uF<.004) discard; float r=ru(vec2(vU.x*26.,uT*.35))*ru(vec2(vU.x*61.,uT*.5+4.)); float a=pow(1.-vU.y,1.6)*(.08+1.9*r)*uF; gl_FragColor=vec4((1.-exp(-vec3(1.,.40,.10)*a*.55))*.62,0.); }`}));return e.frustumCulled=!1,e.renderOrder=21,e}function mp(s,e,t,n){let i=new Mt,r=new Float32Array(s*3),a=new Float32Array(s*4);for(let c=0;c<s;c++){let l=Math.random()*6.283,u=e*Math.sqrt(Math.random());r.set([Math.cos(l)*u,Math.sin(l)*u,0],c*3),a.set([Math.random(),.55+Math.random()*.75,Math.random()*6.28,.6+Math.random()*.7],c*4)}i.setAttribute("position",new ut(r,3)),i.setAttribute("aS",new ut(a,4));let o=new cs(i,new Pt({...dp,uniforms:{uT:ws,uF:{value:1},uPx:{value:1},uA:{value:t},uTam:{value:n},uCor:{value:new L(1,.3,.04)}},vertexShader:"attribute vec4 aS; uniform float uT,uF,uPx,uA,uTam; varying float vK,vQ; void main(){ float k=fract(uT*aS.y*.85+aS.x); vK=k; vQ=aS.z; vec3 p=position*(1.-k*.72)*(.75+.25*uF); p.z+=k*uA*uF*aS.w; p.xy+=vec2(sin(uT*5.+aS.z),cos(uT*4.3+aS.z*1.7))*.05*k*uF; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uPx*uTam*(.55+.45*uF)*sin(min(1.,k*3.)*1.57)*(1.-k*.62)/-v.z; }",fragmentShader:"precision highp float; varying float vK,vQ; uniform vec3 uCor; uniform float uF; void main(){ vec2 q=(gl_PointCoord-.5)*2.; float c=cos(vQ),s=sin(vQ); q=mat2(c,-s,s,c)*q; float d=length(q*vec2(1.,1.25)); float a=smoothstep(1.,.1,d)*(1.-vK)*min(1.,uF*1.4); vec3 k=mix(vec3(1.,.60,.20),uCor,smoothstep(.0,.40,vK)); gl_FragColor=vec4(k*a*a*.24,0.); }"}));return o.frustumCulled=!1,o.renderOrder=22,o}function gp(s){let e=Pi(s,0);return e.material.fragmentShader="precision highp float; varying vec2 vU; uniform vec3 uC; uniform float uF; void main(){ float d=length((vU-.5)*2.); float a=(exp(-pow((d-.86)*16.,2.))+.35*smoothstep(.2,.86,d)*step(d,.86))*uF*smoothstep(1.,.94,d); gl_FragColor=vec4(1.-exp(-uC*a),0.); }",e}var en=(s,e,t=!0)=>{let n=new Je(s,e);return n.castShadow=n.receiveShadow=t,n},Zr=(s=160,e=9)=>{let t={x:0,v:0,passa(n,i=0){let r=Math.ceil(n/.008),a=n/r;for(let o=0;o<r;o++)t.v+=(-(t.x-i)*s-t.v*e)*a,t.x+=t.v*a;return t.x}};return t},Sn=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));var tr=class{constructor(e,t=1){this.nome=e,this.raio=t,this.g=new Qe,this.corpo=new Qe,this.g.add(this.corpo),this.n=0,this.pulo=Zr(210,11),this.sobre=0,this.s=1,this.foco=0}base(e){this.foco=Sn(this.foco,this.sobre,10,e),this.corpo.position.z=Math.max(-.02,this.pulo.passa(e))+this.foco*.05}};function __(s,e){let t=new tr("escudo",1.08),n=Zr(120,2.6),i=Zr(120,2.6),r=Zr(60,4);t.corpo.add(s),s.position.z=.16;let a=gp("#ffb347");a.position.z=.34,t.g.add(a);let o=9,c=0,l=en(mn([Wn(.62,.3,0,.1,.02,48)]),ai.ferro());return t.g.add(l),t.toca=(u=0,h=0)=>(t.n++,c=1,o=0,n.v+=-h*3.4-.5,i.v+=u*3.4+.3,r.v+=(Math.random()-.5)*3,e("gongo",t),{onda:1.5}),t.passa=u=>{t.base(u),s.rotation.set(n.passa(u),i.passa(u),r.passa(u)),s.position.z=.16+(Math.abs(Math.sin(n.x))+Math.abs(Math.sin(i.x)))*1.05,o+=u,c=Sn(c,0,2.2,u),a.scale.setScalar(2.1+o*4.6),a.material.uniforms.uF.value=Math.max(0,1-o/.9)*1.1,a.visible=o<.9,s.traverse(h=>{h.isMesh&&h.material.userData.u&&(h.material.userData.u.uPulso.value=c*.5*(.7+.3*Math.sin(o*60))+t.foco*.12)})},t}function x_(s,e){let t=new tr("esfera",1.05);t.corpo.add(s),s.position.z=.1;let n=new Qe;n.position.z=.86,n.rotation.set(.5,.35,0),t.corpo.add(n);let i=gt({cor:"#d9962f",quina:"#ffe9a8",sombra:"#6a2c0c",metal:.55,rug:.34,mancha:.18,escala:5,batido:.1,contra:"#4a2206",reflexo:1.5}),r=[],a=(d,m,g)=>{let _=mn([ci([[d+m,-.045],[d+m,.035],[d+m-.012,.045],[d-m+.012,.045],[d-m,.035],[d-m,-.035],[d-m+.012,-.045],[d+m-.012,-.045],[d+m,-.035]],72),...Yr(12,new Mr(.03,8,6).translate(d+m*.4,0,.045)).map(p=>o(p))]);return en(_,g)},o=d=>{let m=d.toNonIndexed(),g=new Float32Array(m.attributes.position.count*3).fill(1);for(let _=1;_<g.length;_+=3)g[_]=.5;return m.setAttribute("color",new ut(g,3)),m},c=n;for(let[d,m,g]of[[.74,.05,i],[.6,.046,i],[.46,.042,i]]){let _=new Qe;_.add(a(d,m,g)),c.add(_),r.push(_),c=_}let l=en(new Vo(.22,3),gt({cor:"#3a0a04",semCor:!0,rug:.35,brasa:"#ff5a12",forca:1.4,mancha:.9,escala:7}));n.add(l);let u=Pi("#ff7a1e",.5);u.position.z=.86,u.scale.setScalar(1.7),t.corpo.add(u);let h=[.5,-.36,.62];t.toca=()=>(t.n++,h.forEach((d,m)=>h[m]+=(m%2?-1:1)*(6+m*2.2)*(t.n%3===0?1.7:1)),e(t.n%3===0?"esfera2":"esfera",t),{onda:t.n%3===0?1.1:.35});let f=[.5,-.36,.62];return t.passa=(d,m)=>{t.base(d),h.forEach((_,p)=>h[p]=Sn(h[p],f[p]*(1+t.foco*2),.85,d)),r[0].rotation.x+=h[0]*d,r[1].rotation.y+=h[1]*d,r[2].rotation.x+=h[2]*d,r[2].rotation.z+=h[2]*d*.4;let g=Math.min(1,(Math.abs(h[0])-.5)/12);l.rotation.z+=d*.6,l.material.emissiveIntensity=1.3+g*5+Math.sin(m*2.4)*.25,u.material.uniforms.uF.value=.42+g*1.5+t.foco*.2,u.scale.setScalar(1.7+g*1.5)},t}function v_(s,e,t){let n=new tr("espada",1),i=new Qe,r=Zr(90,9),a=Zr(260,5);n.corpo.add(e),e.position.z=.24;let o=new Qe;o.position.set(0,0,.36),o.rotation.set(-.16,.86,0),o.scale.setScalar(1.18),o.add(i),i.add(s),n.corpo.add(o);let c=Pi("#ffc45a",0),l=gp("#ffd27a");c.position.set(.5,.35,.8),n.corpo.add(c),l.position.z=.3,n.g.add(l);let u=0,h=0,f=0,d=9;return n.toca=()=>u===2?{onda:.2}:(n.n++,n.n%3?(a.v+=2.6,f=.5+n.n%3*.3,r.v+=.9,t("lamina",n,n.n%3),{onda:.4}):(u=2,h=0,t("espada",n),{onda:.9})),n.passa=(m,g)=>{n.base(m),d+=m,f=Sn(f,u===2?1.6:0,u===2?4:1.6,m);let _=n.n%3*.07;u===2&&(h+=m,_=h<1.75?.8:0,i.rotation.z=h<1.75?Math.min(1,Math.max(0,(h-.25)/1.35))**.8*Math.PI*4:0,h>1.75&&(h<1.8&&(r.v=-9),r.x<.04&&h>1.8&&(u=0,n.n=0,d=0,r.x=0,r.v=.4,n.pulo.v+=1.2,n.bate=1.8,t("finca",n)))),s.position.z=r.passa(m,_),i.rotation.x=a.passa(m)*.05,l.visible=d<.8,l.scale.setScalar(1.2+d*5),l.material.uniforms.uF.value=Math.max(0,1-d/.8),c.scale.setScalar(2.4+f*.6),c.material.uniforms.uF.value=f*.45+n.foco*.12,s.traverse(p=>{p.isMesh&&p.material.userData.u&&(p.material.userData.u.uPulso.value=f*.55+n.foco*.1)})},n}function y_(s,e,t){let n=new tr("braseiro",1.1);n.corpo.add(s),s.position.z=.24;let i=30,r=gt({cor:"#1c0f0e",quina:"#ff9a3a",sombra:"#3a0802",rug:.9,brasa:"#ff3c08",forca:.9,mancha:.8,escala:1.3}),a=new os(e,r,i),o=new yt;for(let f=0;f<i;f++){let d=f*2.39996,m=.5*Math.sqrt((f+.4)/i);o.position.set(Math.cos(d)*m,Math.sin(d)*m,.5+.12*(1-m*1.9)+f%3*.02),o.rotation.set(f*1.3,f*2.1,f*.7),o.scale.setScalar(.17+.07*(f*7%5)/5),o.updateMatrix(),a.setMatrixAt(f,o.matrix)}a.castShadow=!1,n.corpo.add(a);let c=mp(90,.46,1.15,620),l=Pi("#ff3c08",.8);c.position.z=.58,l.position.z=.85,l.scale.setScalar(4.2),n.corpo.add(c,l),n.fogo=c;let u=new ki("#ff7a2a",5,7,2);u.position.z=1,n.g.add(u);let h=0;return n.toca=()=>(n.n++,h=n.n%3===0?2.6:1.5,t(n.n%3===0?"fogo2":"fogo",n),{onda:n.n%3===0?1:.35,fagulhas:n.n%3===0?60:26}),n.passa=(f,d)=>{n.base(f),h=Sn(h,0,1.7,f);let m=.86+.1*Math.sin(d*11)+.08*Math.sin(d*17.3+1),g=.85+h*.75+n.foco*.15;c.material.uniforms.uF.value=g,l.material.uniforms.uF.value=(.36+h*.4)*m,u.intensity=n.s*n.s*9*(.9+h*1.6)*m,r.emissiveIntensity=(.7+h*.6)*m},n}function M_(s,e){let t=new tr("cristais",.95);t.corpo.add(s),s.position.z=.12;let n=["#f0a010","#e00c16","#0cb054","#2f78e0","#ff6a0a","#8428f0"],i=[[0,0,1.22,.21,.1,-.16],[.3,.1,.92,.165,.42,.05],[-.27,.12,.86,.16,-.38,.22],[.1,-.27,.74,.15,.2,-.5],[-.22,-.2,.62,.135,-.4,-.38],[.04,.32,.68,.14,.02,.48]];t.cs=i.map(([a,o,c,l,u,h],f)=>{let d=gt({cor:n[f],quina:"#ffe9c4",sombra:"#0c0610",metal:.94,rug:.16,faceta:!0,raiz:!0,reflexo:1.5,brasa:n[f],forca:.18,contra:"#000000",mancha:.3,escala:2.4}),m=en(mn([hp(l,c),...[[.9,.52,.42,.5],[3.1,.4,.46,-.2],[4.9,.6,.36,.35]].map(([_,p,y,v])=>eo(hp(l*y*1.15,c*p),x=>{x.position.set(Math.cos(_)*l*.95,Math.sin(_)*l*.95,0),x.rotation.set(-Math.sin(_)*.5,Math.cos(_)*.5,_*v)}))]),d);m.position.set(a,o,.22),m.rotation.set(-h*.9,u*.9,f);let g=Pi(n[f],0);return g.position.set(a+u*c*.5,o+h*c*.5,.75),g.scale.setScalar(1.5),t.corpo.add(m,g),{o:m,m:d,hl:g,l:0,mo:Zr(300,6)}});let r=0;return t.toca=()=>{t.n++;let a=r++%6,o=t.cs[a];return o.l=2.2,o.mo.v+=3,e("cristal",t,a),a===5&&(t.cs.forEach((c,l)=>setTimeout(()=>{c.l=3,c.mo.v+=4},160+l*70)),setTimeout(()=>e("cristais",t),160)),{onda:a===5?.9:.18}},t.passa=(a,o)=>{t.base(a),t.cs.forEach((c,l)=>{c.l=Sn(c.l,0,1.5,a);let u=.16+.07*Math.sin(o*1.4+l*1.1)+t.foco*.18;c.m.emissiveIntensity=u+c.l*.55,c.hl.material.uniforms.uF.value=c.l*.55,c.o.scale.setScalar(1+c.mo.passa(a)*.06)})},t}function Zu(s,e){let t=new tr("vela"+e,.95),n=gt({cor:"#c9a877",quina:"#fff0cf",sombra:"#4a2414",rug:.5,mancha:.16,escala:3,brasa:"#ff7a22",forca:.1}),i=.75+e%3*.28,r=mn([ci([[.34,.08],[.31,i*.6],[.3,i],[.25,i+.02],[.18,i-.07],[.001,i-.09]],20,.9),...[.5,2.4,4.4].map((h,f)=>{let d=new Fo(.055,.22+f*.1,3,8).toNonIndexed();d.rotateX(Math.PI/2),d.translate(.31*Math.cos(h),.31*Math.sin(h),i-.22-f*.04),d.computeVertexNormals();let m=new Float32Array(d.attributes.position.count*3);for(let g=0;g<m.length;g+=3)m[g]=.95;return d.setAttribute("color",new ut(m,3)),d})]),a=mn([ci([[.5,0],[.62,.1],[.6,.15],[.54,.14],[.4,.07],[.001,.07]],28)]);t.corpo.add(en(r,n),en(a,ai.ouro()));let o=mp(16,.06,.62,260),c=Pi("#ff9a3a",.6);o.position.z=i,c.position.z=i+.25,c.scale.setScalar(2.6),t.corpo.add(o,c),t.fogo=o;let l=1,u=1;return t.toca=()=>(l=l?0:1,l&&(u=1.7),s(l?"vela":"sopro",t),{onda:.12,fagulhas:l?8:0}),t.passa=(h,f)=>{t.base(h),u=Sn(u,l,l?5:16,h);let d=.9+.1*Math.sin(f*9+e*2)+.06*Math.sin(f*15+e);o.material.uniforms.uF.value=u*d,o.visible=u>.02,c.material.uniforms.uF.value=.42*u*d,n.emissiveIntensity=.1*u*d},t}var Rs=Math.PI;async function b_(s,{aviso:e,som:t,movel:n,calmo:i}){let r=new Ai,a=new Xt(30,1,.5,60),o=new Qe;r.add(o),r.environment=l_(s),r.environmentIntensity=.5,s.shadowMap.enabled=!0,s.shadowMap.type=n?$o:Al;let c=new ps("#ffcf9a",1.75);c.castShadow=!0,c.shadow.mapSize.setScalar(n?1024:2048),c.shadow.bias=-8e-4,c.shadow.normalBias=.022,c.shadow.radius=3.5,r.add(c,c.target),r.add(new Tr("#6f86c8","#43180a",.32));let l=new ki("#ff8a30",0,9,1.6);l.position.z=.75,o.add(l);let u=new ki("#ffc27a",0,3.4,1.6);r.add(u);let h={ouro:ai.ouro(),vivo:ai.ouroVivo(),ferro:ai.ferro(),piso:ai.piso(),esmalte:ai.esmalte(),couro:ai.couro()},f=new Xu,d=["dragao","espada","rocha","braseiro","escudo","base","cristal","brasa"],m=await fetch("modelos/tripo/lista.json").then(O=>O.ok?O.json():[]).catch(()=>[]),g={};e.soma(d.length),await Promise.all(d.map(async O=>{let N=m.find(j=>j.nome===O),U=(await f.loadAsync(`modelos/${N?"tripo/":""}${O}.glb`)).scene;if(U.traverse(j=>{j.isMesh&&(N||(j.material=ai[j.material.name]()),j.castShadow=j.receiveShadow=!0)}),N){let j=N,Y=Math.PI/180;U.rotation.set(j.rx*Y,j.ry*Y,0);let me=new Qe,Ue=new Qe;me.rotation.z=j.rz*Y,me.add(U),Ue.add(me),Ue.updateMatrixWorld(!0);let st=new An().setFromObject(Ue),Ge=st.getSize(new L),$t=st.getCenter(new L),Se=j.alt?j.alt/Ge.z:j.tam/Math.max(Ge.x,Ge.y);me.position.set(-$t.x*Se,-$t.y*Se,-st.min.z*Se+(j.base||0)),me.scale.setScalar(Se),U=Ue,U.traverse(Ut=>{Ut.isMesh&&(Ut.material.envMapIntensity=1.2)})}g[O]=U,e.feito()}));let _=new Je(new Oo(1.5,64),p_());_.position.z=-.62,o.add(_),o.add(en(ci([[.93,.04],[.97,-.75]],72),gt({cor:"#3a2c30",quina:"#8a5a3a",sombra:"#2a0c06",rug:.8,mancha:.3,escala:3,dupla:!0})));let p=[],y=Qt(h_(12),.055,.016,{seg:2,curva:4,liso:.5}),v=h.vivo;for(let O=0;O<12;O++){let N=new Qe,U=new Je(y,[h.esmalte,v]);U.castShadow=U.receiveShadow=!0,N.rotation.z=O/12*Rs*2+Rs/12,U.position.z=-.12,N.add(U),o.add(N),p.push(U)}let x=en(mn([ci([[.17,0],[.16,.035],[.12,.055],[.1,.03],[.001,.03]],36)]),h.vivo);x.position.z=-.075,o.add(x);let S=new Je(As(.085,.07,8),gt({cor:"#7a0e08",semCor:!0,rug:.1,metal:.1,reflexo:2,brasa:"#ff3a10",forca:.6,faceta:!0,mancha:0}));S.position.z=.03,x.add(S);let E=mn([ci([[1.3,-.14],[1.3,.02],[1.265,.085],[1.21,.115],[1.04,.115],[.975,.085],[.945,.03],[.945,-.14]],120)]),T=mn([Wn(.965,.028,.02,.125,.012,120),Wn(1.275,.03,0,.115,.013,120),...Yr(12,Wn(.092*.86,.024,0,.055,.01,24).translate(0,0,0),(O,N)=>{O.position.set(1.12*Math.cos(N),1.12*Math.sin(N),.1),O.rotation.z=N}),...Yr(12,Qt(er(.3,.062,.05),.04,.01),(O,N)=>{let U=N+Rs/12;O.position.set(1.12*Math.cos(U),1.12*Math.sin(U),.105),O.rotation.z=U+Rs/2})]);o.add(en(E,h.ferro),en(T,h.ouro));let w=[],M=As(.072,.055,8),b=O=>{let N=Rs/2-O/12*Rs*2;return[1.12*Math.cos(N),1.12*Math.sin(N),.125]};for(let O=0;O<12;O++){let N=new Je(M,gt({cor:"#3c0806",semCor:!0,rug:.1,metal:.1,reflexo:2.2,brasa:"#ff4a0c",forca:.05,faceta:!0,mancha:0})),U=Pi("#ff4808",0);N.position.set(...b(O)),U.position.set(N.position.x,N.position.y,.24),U.scale.setScalar(.62),o.add(N,U),w.push({m:N,h:U,f:0,alvo:0})}let P=g_();o.add(P);let B=Pi("#ff7a22",0);B.position.z=.3,B.scale.setScalar(4.4),o.add(B);let D=new Je(new Rn(1.46,.5),new xn({transparent:!0,depthWrite:!1,toneMapped:!1}));D.position.set(0,-.52,-.055),D.renderOrder=5,o.add(D);let F=i?0:.016,W=new Qe,k=gt({cor:"#d4862a",quina:"#ffe39a",sombra:"#4a1206",metal:1,rug:.34,mancha:.26,escala:5,batido:.12,contra:"#3a1404",reflexo:1.25,onda:F});o.add(W);let J=en(f_(n?120:168),k);J.customDepthMaterial=c_(F),W.add(J);let q=new Qe;q.add(g.dragao),g.dragao.scale.setScalar(.6),g.dragao.position.set(.24,0,.015),W.add(q);let ue=[];g.dragao.traverse(O=>{O.isMesh&&O.material.emissiveIntensity>2&&ue.push(O.material)});let fe=Pi("#ff6a14",.4);fe.scale.setScalar(.5),fe.position.set(.34,0,.16),q.add(fe),o.add(en(mn([ci([[1.8,-.14],[1.8,-.055],[1.28,-.055],[1.28,-.14]],96)]),gt({cor:"#2c2329",quina:"#54444a",sombra:"#120a10",rug:.85,mancha:.35,escala:3,batido:.3,reflexo:.5})),en(Wn(1.825,.038,-.14,.045,.014,120),h.ouro));let ve=new Je(new Wo(1.2,9,72,1),m_());ve.position.z=-.115,o.add(ve);let Fe=.026,ht=[[1.885,2.33,24],[2.33,2.84,24],[2.84,3.46,36],[3.46,4.18,36],[4.18,5.05,48],[5.05,6.1,48],[6.1,7.4,60]].slice(0,n?6:7),$=[],oe=[],Ce=7,pe=()=>(Ce=Ce*16807%2147483647)/2147483647;ht.forEach(([O,N,U],j)=>{let Y=Qt(up(O+Fe/2,N-Fe/2,Rs*2/U,Fe,j<2?6:4),.16,.02,{seg:2,liso:.45,base:-.16}),me=new os(Y,h.piso,U);me.castShadow=me.receiveShadow=!0,me.frustumCulled=!1,o.add(me),oe.push(me);for(let Ue=0;Ue<U;Ue++){let st=(Ue+.5)/U*Rs*2+(j%2,0);$.push({im:me,i:Ue,a:st,x:(O+N)/2*Math.cos(st),y:(O+N)/2*Math.sin(st),h0:(pe()-.5)*.022,rx0:(pe()-.5)*.016,ry0:(pe()-.5)*.016,d:0,v:0,rx:0,vx:0,ry:0,vy:0})}});let Ne=mn(Yr(12,Qt(up(1.87,6.1,.01,0,1),.04,.004,{seg:1,base:-.05})));o.add(en(Ne,h.ouro,!1));let rt=new yt,Te=[],ct=1,re=O=>{rt.position.set(O.x,O.y,O.h0+O.d),rt.rotation.set(O.rx0+O.rx,O.ry0+O.ry,0),rt.updateMatrix(),O.im.setMatrixAt(O.i,rt.matrix.multiply(O.m??(O.m=new Ve().makeTranslation(-O.x,-O.y,0).multiply(new Ve().makeRotationZ(O.a)))))};$.forEach(re);function ie(O,N,U){Te.push({x:O,y:N,r:0,f:U}),Te.length>5&&Te.shift(),ct=1}let I=4.2;function Le(O){if(!ct&&!Te.length)return;let N=0;for(let Y of Te)Y.r+=I*O;for(;Te.length&&Te[0].r>8.5;)Te.shift();let U=Math.max(1,Math.ceil(O/.012)),j=O/U;for(let Y of $){let me=0,Ue=0,st=0;for(let Ge of Te){let $t=Y.x-Ge.x,Se=Y.y-Ge.y,Ut=Math.hypot($t,Se)||.001,Yn=Ut-Ge.r;if(Yn>.7||Yn<-.7)continue;let Lt=Ge.f*Math.exp(-Yn*Yn*14)/(1+Ut*.55);me+=Lt*34,Ue+=$t/Ut*Lt,st+=Se/Ut*Lt}for(let Ge=0;Ge<U;Ge++)Y.v+=(-Y.d*190-Y.v*8.5+me)*j,Y.d+=Y.v*j,Y.vx+=(-Y.rx*230-Y.vx*9-st*60)*j,Y.rx+=Y.vx*j,Y.vy+=(-Y.ry*230-Y.vy*9+Ue*60)*j,Y.ry+=Y.vy*j;Y.d<-.05&&(Y.d=-.05,Y.v*=-.3),Y.d>.13&&(Y.d=.13,Y.v*=.2),N+=Math.abs(Y.v)+Math.abs(Y.d)*8,re(Y)}oe.forEach(Y=>Y.instanceMatrix.needsUpdate=!0),ct=N>.02?1:0}let se=new Qe,Me=.98,he=1.4;o.add(se);{let O=oi(Me,he,.13);O.holes.push(oi(Me-.13,he-.13,.1,new Ni));let N=oi(Me+.16,he+.16,.18);se.add(en(Qt(N,.1,.026,{seg:3}),h.ferro),en(Qt(O,.17,.018,{seg:2}),h.ouro));let U=en(Qt(oi(Me-.1,he-.1,.09),.115,.01),gt({cor:"#4a0c0a",quina:"#a8321e",sombra:"#160203",metal:.05,rug:.82,mancha:.34,escala:5,batido:.3,reflexo:.35}));se.add(U),se.add(en(mn([Wn(.2,.016,.1,.145,.006,48),Wn(.335,.009,.1,.135,.004,64),...Yr(12,Qt(er(.095,.034,.03),.03,.006,{base:.108}),(Y,me)=>{Y.position.set(.268*Math.cos(me),.268*Math.sin(me),0)}),...[1,-1].map(Y=>eo(Qt(er(.4,.04,.05),.03,.006,{base:.108}),me=>me.position.set(0,Y*.47,0)))]),h.ouro));let j=mn([[1,1],[1,-1],[-1,1],[-1,-1]].map(([Y,me])=>eo(d_(.055,.05),Ue=>Ue.position.set(Y*(Me+.02)/2,me*(he+.02)/2,.1))));se.add(en(j,h.vivo))}let De=(O,N,U)=>t(O,N.px/(innerWidth/2)*.8,U),ge=[__(g.escudo,De),x_(g.base,De),v_(g.espada,g.rocha,De),y_(g.braseiro,g.brasa.children[0].geometry,De),M_(g.cristal,De),Zu(De,0),Zu(De,1),Zu(De,2)],C=Object.fromEntries(ge.map(O=>[O.nome,O]));ge.forEach(O=>o.add(O.g));let A=new xn({colorWrite:!1,depthWrite:!1,side:qt}),X=Array.from({length:13},()=>{let O=new Je(new Rn(1,1),A);return O.castShadow=!0,O.visible=!1,O.frustumCulled=!1,r.add(O),O}),V={cena:r,cam:a,tab:o,pecas:ge,por:C,gemas:w,drag:W,incl:n?.3:.42,incl0:n?.3:.42,aberto:0,forca:0,acorda:0,u:1,cx:0,cy:0,sombras:X,altar:se,letra:D},te=5,Q=1,Re=1,_e=new as,be=new di,Ke=new L,ae=new L;V.mede=O=>{Q=O.W,Re=O.H,V.u=O.u,V.cx=O.cx,V.cy=O.cy,te=O.D/O.u,a.aspect=Q/Re,a.near=.5,a.far=te+14,a.updateProjectionMatrix();let N=Math.max(Q,Re)/O.u/2+1.2;c.position.set(-3.4,4.6,6.2),Object.assign(c.shadow.camera,{left:-N,right:N,top:N,bottom:-N,near:.5,far:20}),c.shadow.camera.updateProjectionMatrix(),c.target.position.set(-O.cx/O.u,-O.cy/O.u,0),c.position.add(c.target.position),ae.set(-O.cx/O.u,-O.cy/O.u,te);for(let U of ge)U.fogo&&(U.fogo.material.uniforms.uPx.value=Re*s.getPixelRatio()/900)},V.naMesa=(O,N,U=V.incl)=>(_e.origin.copy(ae),_e.direction.set((O-V.cx)/V.u,(N-V.cy)/V.u,0).sub(ae).normalize(),be.normal.set(0,Math.sin(U),Math.cos(U)),be.constant=0,_e.intersectPlane(be,Ke)||Ke.set(0,0,0),{x:Ke.x,y:Ke.y/Math.cos(U)}),V.poe=(O,N,U,j,Y=0,me)=>{let Ue=V.naMesa(N,U,Y?V.inclAlvo??V.incl:V.incl),st=j/V.u,Ge={x:Ue.x,y:Ue.y,s:st};return Y&&me?me.to(O,{ax:Ue.x,ay:Ue.y,s:st,duration:Y,ease:"power3.inOut"}):(O.ax=Ue.x,O.ay=Ue.y,O.s=st),Ge},V.peca=(O,N)=>{let U=null,j=1;for(let Y of ge){if(Y.s*V.u<12||Y.oculta)continue;let me=Math.hypot(O-Y.px,N-Y.py)/(Y.s*V.u*Y.raio);me<j&&(j=me,U=Y)}return U},V.noDragao=(O,N)=>{let U=V.naMesa(O,N),j=Math.hypot(U.x,U.y);return j>1.36&&j<1.76},V.noPortal=(O,N)=>{let U=V.naMesa(O,N);return Math.hypot(U.x,U.y)<.95},V.onda=(O,N,U)=>{let j=V.naMesa(O,N);ie(j.x,j.y,U)},V.clicaPiso=(O,N)=>{let U=V.naMesa(O,N),j=null,Y=9;for(let me of $){let Ue=Math.hypot(me.x-U.x,me.y-U.y);Ue<Y&&(Y=Ue,j=me)}if(j&&Y<.6){j.v-=2.6;let me=U.x-j.x,Ue=U.y-j.y;j.vx-=Ue*5,j.vy+=me*5,ct=1}return ie(U.x,U.y,.42),U},V.escreve=O=>{let N=document.createElement("canvas");N.width=1168,N.height=400;let U=N.getContext("2d");U.textAlign="center",U.textBaseline="middle",U.font="900 96px Cinzel, serif";let j=O.split(`
`);j.forEach((me,Ue)=>{let st=200+(Ue-(j.length-1)/2)*112,Ge=U.createLinearGradient(0,st-46,0,st+46);Ge.addColorStop(0,"#fff0bf"),Ge.addColorStop(.5,"#f2b64a"),Ge.addColorStop(1,"#a65a16"),U.shadowColor="rgba(0,0,0,.95)",U.shadowBlur=14,U.shadowOffsetY=7,U.lineJoin="round",U.lineWidth=12,U.strokeStyle="#2a0806",U.strokeText(me,584,st),U.shadowColor="transparent",U.fillStyle=Ge,U.fillText(me,584,st)});let Y=new vr(N);Y.colorSpace=Bt,Y.anisotropy=8,D.material.map?.dispose(),D.material.map=Y,D.material.needsUpdate=!0};let Ae=2.2,ze=.05,He=0,Ee=0,$e=0,Xe=ve.material.uniforms,_t=new L;V.passa=(O,N,U)=>{ws.value=N,o.rotation.x=-V.incl,He=Sn(He,U.calmo?0:U.ox/Q*.95,4,O),Ee=Sn(Ee,U.calmo?0:U.oy/Re*.6,4,O),a.position.set(ae.x+He,ae.y+Ee,te),a.updateProjectionMatrix();let j=a.projectionMatrix.elements;j[8]=-j[0]*He/te,j[9]=-j[5]*Ee/te,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),$e=Sn($e,Math.max(V.aberto,U.perto*.62,U.carga*.75),9,O);let Y=$e*$e*(3-2*$e);p.forEach((Se,Ut)=>{Se.position.x=Y*.98,Se.rotation.z=Y*.55,Se.position.z=-.12-Y*.05-Ut%2*.004}),x.position.z=-.075-Y*1.2,x.visible=Y<.6,x.scale.setScalar(1-Y*.7),D.material.opacity=Math.max(0,1-$e*5)*(V.letraV??1),D.visible=D.material.opacity>.01;let me=Math.min(2.6,Y*.5+U.perto*.35+U.carga*1.3+V.forca);_.material.uniforms.uF.value=.25+Math.min(1.5,me*.62),_.visible=Y>.01,P.material.uniforms.uF.value=Y*(.35+Math.min(1.6,me)),B.material.uniforms.uF.value=Y*.13*Math.min(me,1.8),l.intensity=Y*1.2+me*5.5,l.position.z=.55+U.carga*.3,w.forEach((Se,Ut)=>{let Yn=Math.max(0,Math.min(1,U.perto*12.6-Ut))*1.1+U.carga*.9+Se.alvo;Se.f=Sn(Se.f,Yn,9,O),Se.m.material.emissiveIntensity=.06+Se.f*1.1,Se.h.material.uniforms.uF.value=Se.f*.42}),V.acorda=Sn(V.acorda,0,.7,O),ze=Sn(ze,.045+U.perto*.35+U.carga*2.4+V.acorda*1.5+V.forca*.4,3,O),U.calmo||(Ae+=ze*O),V.giro!=null&&(Ae=V.giro),W.rotation.z=Ae,k.userData.u.uPulso.value=U.carga*.5+V.acorda*.22;let Ue=Qa.a1+.02,st=Math.sin(Ue*6-N*1.5)*F,Ge=Math.cos(Ue*6-N*1.5)*F*.55;q.position.set(Math.cos(Ue)*(Qa.R+st),Math.sin(Ue)*(Qa.R+st),.02+Ge+V.acorda*.06),q.rotation.z=Ue+Rs/2+.16+Math.sin(N*.9)*.05*(U.calmo?0:1),q.rotation.x=Math.sin(N*1.3)*.04;let $t=1.6+Math.sin(N*1.7)*.5+U.perto*3+U.carga*5+V.acorda*6;ue.forEach(Se=>Se.emissiveIntensity=$t),fe.material.uniforms.uF.value=.1+($t-1.6)*.1,Le(O),Xe.uF.value=Sn(Xe.uF.value,U.perto*.18+U.carga*.75+V.forca*.9,6,O);for(let Se=0;Se<5;Se++){let Ut=Te[Se];Ut?Xe.uO.value[Se].set(Ut.x,Ut.y,Ut.r,Ut.f*1.1/(1+Ut.r*.8)):Xe.uO.value[Se].set(0,0,-9,0)}for(let Se of ge){if(Se.g.visible=Se.s>.02&&!Se.oculta,!Se.g.visible)continue;let Ut=Se.ax.toFixed(2)+Se.ay.toFixed(2);Ut!==Se.ch&&(Se.ch=Ut,Se.viz=$.filter(Lt=>Math.hypot(Lt.x-Se.ax,Lt.y-Se.ay)<Se.s*1.05+.34));let Yn=0;for(let Lt of Se.viz)Yn=Math.max(Yn,Lt.d+(Math.abs(Lt.rx)+Math.abs(Lt.ry))*.22);Se.g.position.set(Se.ax,Se.ay,Yn),Se.g.scale.setScalar(Se.s);for(let Lt of Te){let io=Math.hypot(Se.ax-Lt.x,Se.ay-Lt.y)-Lt.r;Math.abs(io)<.12&&Lt.f>.3&&(Se.pulo.v+=Lt.f*.5/(1+Lt.r*.5))}Se.passa(O,N),Se.bate&&(ie(Se.ax,Se.ay,Se.bate),Se.bate=0,V.treme?.(7)),_t.set(0,0,.35*Se.raio).applyMatrix4(Se.g.matrixWorld).project(a),Se.px=_t.x*Q/2,Se.py=_t.y*Re/2}u.position.set((U.x-V.cx)/V.u,(U.y-V.cy)/V.u,.95),u.intensity=Sn(u.intensity,U.ativo?1.5:0,6,O)};let z=0;return s.shadowMap.autoUpdate=!n,V.desenha=()=>{n&&(s.shadowMap.needsUpdate=!(z++&1)),s.render(r,a)},V}var bc=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),S_=(s,e)=>{let t={x:0,v:0,p(n,i=0){let r=Math.ceil(n/.008)||1,a=n/r;for(let o=0;o<r;o++)t.v+=(-(t.x-i)*s-t.v*e)*a,t.x+=t.v*a;return t.x}};return t},Rt=(s,e)=>{let t=new Je(s,e);return t.frustumCulled=!1,t},Sc=(s,e,t,n,i,r,a=0)=>{let o=oi(s,e,t);return o.holes.push(oi(s-2*n,e-2*n,Math.max(.02,t-n*.55),new Ni)),Qt(o,i,r,{seg:3,base:a})},T_=s=>`900 ${s}px Cinzel, serif`;function E_(s,e,t,n){let i=document.createElement("canvas"),r=i.getContext("2d"),a=e*t;r.font=T_(a);let o=Math.ceil(r.measureText(s).width+a*.9),c=Math.ceil(a*2);i.width=o,i.height=c,r.font=T_(a),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let l=o/2,u=c/2+a*.04,h=r.createLinearGradient(0,u-a*.42,0,u+a*.42);return(n==="claro"?["#fffaf0","#f0dcb4","#b99a66"]:["#fff6d2","#ffcf6a","#c27a22"]).forEach((f,d)=>h.addColorStop(d/2,f)),r.shadowColor="rgba(0,0,0,.9)",r.shadowBlur=a*.16,r.shadowOffsetY=a*.08,r.strokeStyle="#1c0605",r.lineWidth=a*.17,r.strokeText(s,l,u),r.shadowColor="transparent",r.fillStyle=h,r.fillText(s,l,u),w_(i,o/t,c/t)}function WT(s,e,t){let n=document.createElement("canvas"),i=Math.ceil(t*e),r=n.getContext("2d");n.width=n.height=i,r.scale(i/100,i/100);let a=(o,c)=>{if(r.strokeStyle=r.fillStyle=o,r.lineWidth=c,r.lineCap=r.lineJoin="round",r.beginPath(),r.moveTo(20,41),r.lineTo(34,41),r.lineTo(52,25),r.lineTo(52,75),r.lineTo(34,59),r.lineTo(20,59),r.closePath(),r.fill(),r.stroke(),s)for(let l of[13,25])r.beginPath(),r.arc(56,50,l,-.85,.85),r.stroke();else r.beginPath(),r.moveTo(63,41),r.lineTo(81,59),r.moveTo(81,41),r.lineTo(63,59),r.stroke()};return a("#1c0605",13),a("#ffd98a",6),w_(n,t,t)}function w_(s,e,t){let n=new vr(s);return n.colorSpace=Bt,n.anisotropy=4,n.premultiplyAlpha=!0,{t:n,w:e,h:t}}var XT=()=>new xn({transparent:!0,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0});function A_(s,{env:e,som:t,brilha:n,dpr:i,calmo:r}){let a=new Ai;a.environment=e,a.environmentIntensity=.85;let o=new ps("#ffd9a8",2.1);o.position.set(-3,5,6),a.add(o,new Tr("#7f95d6","#4a1a0a",.35));let c=new Rn(1,1),l=[],u={cena:a,itens:l},h={forte:()=>({esm:gt({cor:"#8a130e",quina:"#ff7a4e",sombra:"#220304",metal:.35,rug:.3,mancha:.22,escala:2.2,reflexo:1.1}),gema:"#ff5a12"}),calmo:()=>({esm:gt({cor:"#2b2730",quina:"#9a8f9c",sombra:"#0d090e",metal:.8,rug:.42,mancha:.24,escala:2.6,batido:.16,reflexo:.9}),gema:"#ffab2e"})};function f(y,v,x){let S=new Qe,E=.27;S.add(Rt(Sc(y,1,E,.135,.4,.05),x.ouro),Rt(Qt(oi(y-.2,.8,E-.07),.335,.1,{seg:5}),x.esm),Rt(Sc(y-.5,.5,.14,.022,.032,.009,.325),x.fio));for(let T of[-1,1]){let w=T*(y/2-.03),M=mn([Wn(.155,.045,0,.47,.016,20)]),b=Rt(M,x.ouro),P=Rt(As(.125,.13,8),x.gema);b.position.x=P.position.x=w,P.position.z=.4,S.add(b,P)}if(v==="forte")for(let T of[-1,1]){let w=Rt(Qt(er(.62,.16,.12),.16,.035),x.ouro);w.position.set(0,T*.5,.2),S.add(w)}return S}function d(y){let v=new Qe;v.add(Rt(ci([[.5,0],[.5,.28],[.465,.36],[.4,.36],[.365,.26],[.365,0]],48),y.ouro),Rt(ci([[.38,0],[.38,.22],[.3,.27],[.001,.29]],40),y.esm));for(let x=0;x<4;x++){let S=Rt(Qt(er(.2,.12,.07),.2,.03),y.ouro),E=x*Math.PI/2;S.position.set(Math.cos(E)*.475,Math.sin(E)*.475,.16),S.rotation.z=E+Math.PI/2,v.add(S)}return v}let m=()=>gt({cor:"#e6a63a",quina:"#fff1ba",sombra:"#5a2208",metal:1,rug:.3,mancha:.16,escala:4,batido:.14,contra:"#2a1204",reflexo:1.5}),g=y=>{let v=h[y]();return{ouro:m(),fio:m(),esm:v.esm,gema:gt({cor:y==="forte"?"#b01c08":"#b86a10",semCor:!0,rug:.1,metal:.15,reflexo:2,brasa:v.gema,forca:.5,faceta:!0,mancha:0}),hex:v.gema}};class _{constructor(v,x,S={}){this.els=[v].flat(),this.tipo=x,this.o=S,this.k=0,this.M=g(x),this.g=new Qe,this.corpo=new Qe,this.g.add(this.corpo),this.lado=0,this.giro=S_(110,11),this.prof=S_(620,26),this.tx=this.ty=0,this.foco=0,this.aceso=0,this.sobre=!1,this.baixo=!1,this.mx=this.my=0,this.faces=[],this.ass="",this.sombra=Rt(c,Ci(S.medalha?"halo":"sombra","#000000",!0)),this.sombra.material.depthTest=!0,this.sombra.position.z=-.3,this.sombra.renderOrder=-1,this.brilho=Rt(c,Ci("halo",this.M.hex)),this.brilho.material.depthTest=!0,this.brilho.position.z=-.2,this.g.add(this.sombra,this.brilho),a.add(this.g),this.els.forEach((E,T)=>{let w=()=>this.k>.4;E.addEventListener("pointerenter",M=>{M.pointerType!=="touch"&&(this.sobre=!0,w()&&!E.disabled&&t("sobre"))}),E.addEventListener("pointerleave",()=>{this.sobre=this.baixo=!1}),E.addEventListener("pointermove",M=>{let b=E.getBoundingClientRect();this.mx=(M.clientX-b.left)/b.width*2-1,this.my=1-(M.clientY-b.top)/b.height*2}),E.addEventListener("pointerdown",()=>{this.baixo=!0,this.prof.v-=4});for(let M of["pointerup","pointercancel"])E.addEventListener(M,()=>this.baixo=!1);E.addEventListener("focus",()=>{E.matches(":focus-visible")&&(this.sobre=!0)}),E.addEventListener("blur",()=>this.sobre=!1),E.addEventListener("click",()=>{t("aperta"),this.aceso=1,this.prof.v>-1&&(this.prof.v-=5);let M=this.r;M&&n(M.x,M.y,M.w,this.M.hex)})}),l.push(this)}monta(v,x){var W;let S=this.els[v],E=S.dataset.icone??S.textContent,T=`${Math.round(x.w)}x${Math.round(x.h)}|${E}`,w=(W=this.faces)[v]??(W[v]={});if(w.ass===T)return;let M=Math.round(x.w/x.h*25)/25;w.a!==M&&(w.g?.removeFromParent(),w.g=this.tipo2==="medalha"||this.o.medalha?d(this.M):f(M,this.tipo,this.M),w.a=M,w.base=new Qe,w.l&&w.g.add(w.l),this.corpo.add(w.g),v&&(w.g.rotation.x=Math.PI));let b=Math.min(2,i()),P=parseFloat(getComputedStyle(S).fontSize),B=this.tipo==="forte"?"ouro":"claro",D=this.o.medalha?WT(E==="1",b,x.h*.62):E_(E,P,b,B),F=x.w-x.h*.62;!this.o.medalha&&D.w>F&&(D.t.dispose(),D=E_(E,P*F/D.w,b,B)),w.l||(w.l=Rt(c,XT()),w.l.renderOrder=3,w.g.add(w.l)),w.l.material.map?.dispose(),w.l.material.map=D.t,w.l.material.needsUpdate=!w.ass,w.l.scale.set(D.w/x.h,D.h/x.h,1),w.l.position.z=this.o.medalha?.31:.37,w.ass=T}aquece(v,x){let S=this.els.find(E=>!E.hidden)?.getBoundingClientRect();S?.width>4&&this.els.forEach((E,T)=>this.monta(T,{w:S.width,h:S.height}))}passa(v,x,S,E){let T=this.o.quando?this.o.quando():!0,w=this.els.findIndex(fe=>!fe.hidden);if(w<0&&(w=this.lado),this.k=bc(this.k,T&&!this.els[w].hidden?1:0,T?11:18,v),this.g.visible=this.k>.015,!this.g.visible){this.sobre=!1;return}let M=this.els[w].getBoundingClientRect();if(M.width<4)return;let b=this.r={x:M.left+M.width/2-S/2,y:E/2-M.top-M.height/2,w:M.width,h:M.height};this.monta(w,b),w!==this.lado&&(this.lado=w,t("gira"),this.aceso=.8);let P=this.sobre&&!this.els[w].disabled;this.foco=bc(this.foco,P?1:0,14,v),this.aceso=bc(this.aceso,0,3.2,v),this.tx=bc(this.tx,P?this.mx:0,12,v),this.ty=bc(this.ty,P?this.my:0,12,v);let B=this.prof.p(v,this.baixo?-.2:this.foco*.1),D=this.giro.p(v,this.lado),F=this.o.z?this.o.z():0,W=b.h*(.6+.4*this.k)*this.k**.3,k=(u.D-F)/u.D;this.g.position.set(b.x*k,b.y*k,F),this.g.scale.setScalar(W*k),this.corpo.position.z=B-.1;let J=this.tipo==="forte"&&!r?Math.sin(x*2.1)*.5+.5:0;this.corpo.rotation.set(-.2+D*Math.PI+Math.sin(Math.min(1,Math.abs(D-this.lado))*Math.PI)*0-this.ty*.22,this.tx*Math.min(.2,.7/(b.w/b.h)),0),this.faces.forEach((fe,ve)=>{fe.g&&(fe.g.visible=this.faces.length<2||(ve?D>.5:D<=.5)||Math.abs(D-.5)<.49)});let q=this.foco*.16+this.aceso*.7;for(let fe of[this.M.ouro,this.M.fio,this.M.esm])fe.userData.u.uPulso.value=q*(fe===this.M.esm?.8:.6);this.M.gema.emissiveIntensity=.1+J*.22+this.foco*1.2+this.aceso*3;let ue=b.w/b.h;this.o.medalha?this.sombra.scale.set(2.5,2.5,1):this.sombra.scale.set(ue+.9,1.9,1),this.sombra.position.set(.05,-.2,-.35),this.sombra.material.uniforms.uF.value=1*this.k,this.brilho.scale.set(ue*1.9+1,3.4,1),this.brilho.material.uniforms.uF.value=(J*.14+this.foco*.5+this.aceso*1)*this.k}}class p{constructor(v,x){this.el=v,this.o=x,this.k=0,this.g=new Qe,a.add(this.g),this.M={ouro:m(),fio:m(),ferro:ai.ferro(),chapa:gt({cor:"#17110f",quina:"#6a4a34",sombra:"#080404",metal:.25,rug:.62,mancha:.22,escala:.7,batido:.14,reflexo:.45}),gema:gt({cor:"#301008",semCor:!0,rug:.1,metal:.15,reflexo:2,brasa:"#ff7a1e",forca:.9,faceta:!0,mancha:0})},this.sombra=Rt(c,Ci("sombra","#000000",!0)),this.sombra.material.depthTest=!0,this.sombra.renderOrder=-2,this.g.add(this.sombra),l.push(this)}monta(v,x){let S=this.o.unid,E=Math.round(v/S*12)/12,T=Math.round(x/S*12)/12,w=E+"x"+T;if(w===this.ass)return;this.ass=w,this.p?.removeFromParent();let M=this.p=new Qe,b=this.M;if(this.g.add(M),this.o.fina){M.add(Rt(Qt(oi(E,T,.26),.16,.04),b.chapa),Rt(Sc(E,T,.26,.055,.22,.02),b.ouro));for(let D of[-1,1]){let F=Rt(Wn(.12,.04,0,.28,.014,18),b.ouro),W=Rt(As(.1,.1,8),b.gema);F.position.x=W.position.x=D*E/2,W.position.z=.22,M.add(F,W)}return}M.add(Rt(Qt(oi(E+.22,T+.22,.62),.3,.07,{seg:3}),b.ferro),Rt(Qt(oi(E-.1,T-.1,.5),.34,.03),b.chapa),Rt(Sc(E,T,.55,.13,.5,.045),b.ouro),Rt(Sc(E-.42,T-.42,.4,.022,.37,.009),b.fio));for(let D of[-1,1])for(let F of[-1,1]){let W=new Qe;W.position.set(D*(E/2-.2),F*(T/2-.2),.1),W.add(Rt(Qt(oi(.62,.62,.18),.46,.07,{seg:3}),b.ouro),Rt(Wn(.17,.035,.4,.53,.014,24),b.fio));let k=Rt(As(.15,.15,8),b.gema);k.position.z=.46,W.add(k),W.rotation.z=Math.PI/4*0,M.add(W)}for(let D of[-1,1]){let F=Rt(Qt(er(Math.min(2.6,E*.34),.3,.26),.62,.07,{seg:3}),b.ouro);F.position.set(0,D*(T/2-.02),0),M.add(F)}let P=Rt(As(.24,.22,8),b.gema),B=Rt(Wn(.27,.055,0,.76,.02,28),b.ouro);B.position.y=T/2-.02,P.position.set(0,T/2-.02,.66),M.add(B,P)}passa(v,x,S,E){let T=this.o.quanto(v);if(this.g.visible=T>.01,!this.g.visible)return;let w=this.o.caixa(this.el),M=this.o.unid;this.monta(w.w,w.h);let b=this.o.z||-30,P=(u.D-b)/u.D;this.g.position.set((w.x-S/2)*P+(this.o.desl?.(T).x||0),(E/2-w.y)*P+(this.o.desl?.(T).y||0),b),this.g.scale.setScalar(M*P),this.g.rotation.set(this.o.desl?.(T).rx||0,this.o.desl?.(T).ry||0,0),this.sombra.position.set(.1,-.22,-.5),this.sombra.scale.set(w.w/M*1.36,w.h/M*1.32,1),this.sombra.material.uniforms.uF.value=this.o.sombra??1,this.M.gema.emissiveIntensity=.16+.08*Math.sin(x*2.2)}cor(v){this.M.gema.emissive.set(v),this.M.gema.color.set(v).multiplyScalar(.55)}}return u.botao=(y,v,x)=>new _(y,v,x),u.placa=(y,v)=>new p(y,v),u.mede=y=>{u.D=y},u.aquece=(y,v)=>{for(let x of l)x.aquece?x.aquece(y,v):(S=>S.w>4&&x.monta(S.w,S.h))(x.o.caixa(x.el))},u.passa=(y,v,x,S)=>{for(let E of l)E.passa(y,v,x,S)},u}var _p={pacote:{w:936,h:1502}};var Tc=[["Janeiro","Trabalho \xB7 Amizades \xB7 Conflitos \xB7 Sa\xFAde","at",!1],["Fevereiro","Amor \xB7 Amizades","im",!1],["Mar\xE7o","Trabalho \xB7 Sa\xFAde \xB7 Conflitos","eq",!1],["Abril","Trabalho \xB7 Sa\xFAde \xB7 Conflitos","at",!1],["Maio","Trabalho \xB7 Sa\xFAde \xB7 Amizades","eq",!0],["Junho","Trabalho \xB7 Sa\xFAde \xB7 Amizades \xB7 Conflitos","at",!1],["Julho","Trabalho \xB7 Fam\xEDlia \xB7 Sa\xFAde \xB7 Amizades","eq",!1],["Agosto","Amor \xB7 Viagens","im",!1],["Setembro","Trabalho \xB7 Amizades \xB7 Conflitos","at",!1],["Outubro","Trabalho \xB7 Sa\xFAde \xB7 Conflitos","at",!1],["Novembro","Trabalho \xB7 Sa\xFAde \xB7 Amizades","tr",!1],["Dezembro","Trabalho \xB7 Amor \xB7 Sa\xFAde","im",!1]];var It=s=>document.querySelector(s),L_=new URLSearchParams(location.search),$u=matchMedia("(hover: none)").matches,Ot=matchMedia("(prefers-reduced-motion: reduce)").matches,ZT={tr:{nome:"Travessia",cor:"#ff2a32",f:.5},at:{nome:"Aten\xE7\xE3o",cor:"#ff8a1e",f:.6},eq:{nome:"Equil\xEDbrio",cor:"#9fb9dc",f:.6},im:{nome:"Impulso",cor:"#35d97e",f:.85},ja:{nome:"Grande Janela",cor:"#ffc74a",f:1.6}},Ju=It("#cena"),Dt=new Su({canvas:Ju,antialias:!0,powerPreference:"high-performance",alpha:!1});Dt.setClearColor(328452,1);Dt.sortObjects=!0;Dt.autoClear=!1;Dt.info.autoReset=!1;Dt.toneMapping=Nl;Dt.toneMappingExposure=1.12;var yp=new Ai,qn=new Xt(30,1,10,6e3),nr=new Qe;yp.add(nr);var it=0,nt=0,Kr=Math.min(devicePixelRatio||1,2),tn=!1,ne=null,to={v:0};history.scrollRestoration="manual";var pt={x:0,y:0,baixo:!1,ativo:!1},KT=new br,ju=0,Qu=0;function Ku(s,e){Qu++;let t=(n,i,r)=>KT.load("img/"+s,a=>{a.colorSpace=Ri,a.premultiplyAlpha=!!e,a.anisotropy=4,a.generateMipmaps=!0,a.minFilter=ei,Dt.initTexture(a),ju++,It("#carga i").style.transform=`scaleX(${ju/Qu})`,i(a)},void 0,()=>n<4?setTimeout(t,300*n,n+1,i,r):r(new Error("n\xE3o carregou "+s)));return new Promise((n,i)=>t(1,n,i))}var wc=new Rn(1,1),we,Dn,Ct,cn=[],Un,$r,Jr,li,Zi,Mp,ir={v:0},de={fase:"carga",virando:0,vitrine:null,vez:null,livre:!1,fechadas:12};function Ec(s,e){let t=new Je(wc,s);return t.renderOrder=e,t.frustumCulled=!1,nr.add(t),t}async function $T(){tn=innerWidth/innerHeight<.8;let s=[Ku("pacote.webp",!0),Ku("verso.webp",!0),...Tc.map((h,f)=>Ku(`ano-m${String(f+1).padStart(2,"0")}.webp`,!0)),...Tc.map((h,f)=>Ku(`ano-c${String(f+1).padStart(2,"0")}.webp`))],t=b_(Dt,{aviso:{soma:h=>Qu+=h,feito:()=>{ju++,It("#carga i").style.transform=`scaleX(${ju/Qu})`}},som:(h,f,d)=>Tt.peca(h,f,d),movel:tn||$u,calmo:Ot}),n=await Promise.all(s),[i,r]=n;we=await t,we.treme=$i,await Promise.all(["900 40px Cinzel","500 20px Alegreya","700 20px Alegreya"].map(h=>document.fonts?.load(h))).catch(()=>{}),we.escreve(`Arraste o seu
ano at\xE9 aqui`),Mp=Ec(Ci("liso","#000000",!0),1),Un=Ec(Kg(),9.6),Jr=Ec(Ci("sombra","#000000",!0),9),$r=Ec(Ci("halo","#ffb63d"),9);let a=new Rn(1,1,36,54);Ct=new Qe;for(let h of[0,1]){let f=new Je(a,$g(i,h));f.renderOrder=10+h,f.frustumCulled=!1,Ct.add(f)}nr.add(Ct),Tc.forEach((h,f)=>{let d=ZT[h[2]],m=new Qe,g=new Je(wc,Jg(n[2+f],n[14+f],r,h,d));g.frustumCulled=!1;let _=new Je(wc,Ci("carta",h[3]?"#ffc74a":d.cor)),p=new Je(wc,Ci("sombra","#000000",!0));_.frustumCulled=p.frustumCulled=!1;let y=new Qe,v=jg(n[2+f]);for(let x=0;x<7;x++){let S=new Je(wc,x===3||x===4?v[1]:v[0]);S.position.z=(x-3)*1.5,S.frustumCulled=!1,y.add(S)}m.add(y,g),nr.add(p,_,m),m.rotation.y=Math.PI,m.visible=_.visible=p.visible=!1,g.material.uniforms.uJa.value=h[3]?1:0,cn.push({i:f,m:h,n:d,g:m,top:h[3],corpo:g,borda:y,halo:_,sombra:p,u:g.material.uniforms,casa:{x:0,y:0},virada:!1,ocupada:!1,sobre:0,tx:0,ty:0,hal:0})}),li=Qg(1400),li.renderOrder=40,nr.add(li),Zi=Ec(Ci("cheio","#ffe2a0"),60),Zi.material.uniforms.uF.value=0,Dn=A_(Dt,{env:we.cena.environment,calmo:Ot,dpr:()=>Math.max(1.5,Kr),som:h=>Tt.botao(h),brilha:(h,f,d,m)=>li.solta(h,f,22,{v:[80,330],t:[.35,.9],tam:[2,6],cor:["#ffd27a",m],g:-160,z:10,raio:d*.45})}),Dn.placa(It("#dica"),{unid:44,fina:!0,z:-24,sombra:.9,k:0,quanto(h){return this.k=Ln(this.k,de.fase==="cartas"&&!de.vitrine?1:0,10,h)},caixa:h=>{let f=h.getBoundingClientRect();return{w:f.width,h:f.height,x:f.left+f.width/2,y:f.top+f.height/2}},desl:h=>({x:0,y:-(1-h)*120,rx:0,ry:0})});let o=()=>de.fase==="mesa"&&!ee.preso,c=()=>de.fase==="cartas"&&!de.vitrine;Dn.botao([It("#todas"),It("#denovo")],"calmo",{quando:c}),Dn.botao(It("#completa"),"forte",{quando:c}),Dn.botao(It("#ler"),"forte",{quando:()=>de.fase==="cartas"&&!!de.vitrine&&de.livre&&!de.andando}),Dn.botao(It("#abrir"),"calmo",{quando:o}),Dn.botao(It("#som"),"calmo",{medalha:!0,quando:()=>de.fase!=="carga"&&de.fase!=="cartas"}),Tt.prepara(),bp();let l={x:0,y:0,ox:0,oy:0,ativo:!1,perto:1,carga:1},u=(h,f,d)=>{let m=[];h.traverse(g=>{m.push([g,g.visible]),g.visible=!0}),d?.(),Dt.clearDepth(),Dt.render(h,f),m.forEach(([g,_])=>g.visible=_)};we.aberto=we.forca=1;for(let h=0;h<8;h++)we.passa(.05,h*.05,l);Dt.shadowMap.needsUpdate=!0,u(we.cena,we.cam),we.aberto=we.forca=0,l.perto=l.carga=0;for(let h=0;h<40;h++)we.passa(.05,h*.05,l);Un.material.uniforms.uF.value=1,cn.forEach((h,f)=>h.g.rotation.y=f%2?0:1),u(yp,qn),cn.forEach(h=>h.g.rotation.y=Math.PI),Un.material.uniforms.uF.value=0,Dn.itens.forEach(h=>{h.els&&(h.k=1)}),Dn.passa(.016,0,it,nt),u(Dn.cena,qn),Dn.itens.forEach(h=>h.k=0),de.fase="mesa",document.body.dataset.fase="mesa",L_.has("tudo")?JT():D_()}function JT(){Ct.visible=$r.visible=Jr.visible=!1,de.fase="cartas",document.body.dataset.fase="cartas",we.inclAlvo=we.incl=0,we.letraV=0,we.altar.visible=!1,ir.v=.5,Sp(0),cn.forEach(s=>{s.virada=!0,s.g.visible=s.halo.visible=s.sombra.visible=!0,s.g.position.set(s.casa.x,s.casa.y,0),s.g.rotation.set(0,0,0),s.g.scale.set(1,1,1),Ki(s,12+s.i)}),de.fechadas=0,ih()}function bp(){it=innerWidth,nt=innerHeight,tn=it/nt<.8,Dt.setPixelRatio(Kr),Dt.setSize(it,nt,!1),qn.aspect=it/nt,qn.position.set(0,0,nt/2/Math.tan(qn.fov*Math.PI/360)),qn.updateProjectionMatrix();let s=tn?Math.min(it*.345,nt*.185):Math.min(nt*.318,it*.196),e=tn?0:it*.085,t=tn?nt*.175:0;if(ne={cx:e,cy:t,r:s,ph:s*1.44,descanso:{},asp:_p.pacote.w/_p.pacote.h},ne.pw=ne.ph*ne.asp,tn?(ne.esc=Math.min(.92,nt*.31/ne.ph),ne.descanso={x:0,y:-nt/2+76+ne.ph*ne.esc/2}):(ne.esc=.86,ne.descanso={x:-it/2+Math.max(it*.135,ne.pw*ne.esc/2+40),y:0}),Mp.scale.set(it*1.1,nt*1.1,1),Dn.mede(qn.position.z),we.mede({W:it,H:nt,D:qn.position.z,u:s,cx:e,cy:t}),Un.position.set(ne.cx,ne.cy,0),Un.scale.setScalar(Math.max(it,nt)*1.5),Zi.position.set(0,0,0),Zi.scale.set(it*1.2,nt*1.2,1),Ct.children.forEach(n=>{n.scale.set(ne.pw,ne.ph,ne.pw)}),jT(),Sp(0),Dn.aquece(it,nt),de.fase==="mesa"&&!ee.preso&&Object.assign(ee,{x:ne.descanso.x,y:ne.descanso.y,ax:ne.descanso.x,ay:ne.descanso.y}),de.fase==="cartas"&&cn.forEach(n=>{n!==de.vitrine&&We.set(n.g.position,{x:n.casa.x,y:n.casa.y})}),de.vitrine){let n=wp();We.set(de.vitrine.g.position,{x:0,y:n.y,z:n.z}),We.set(de.vitrine.g.scale,{x:n.k,y:n.k})}}function Sp(s){let e=de.fase==="cartas"||de.fase==="abrindo",t=we.por,n=it/2,i=nt/2,r=(a,o,c,l)=>we.poe(t[a],o,c,l,s,We);if(e){let a=ne.grade,o=(it-a.w)/2,c=i-a.y1,l=a.y0+i,u=g=>Math.max(o*.42,Math.min(g*.46,92)),h=tn?.01:1,f=u(c)*h,d=u(l)*h;r("escudo",-n+f*1.25,i-f*1.18,f),r("esfera",n-f*1.3-86,i-f*1.2,f),r("espada",-n+d*1.3,-i+d*1.1,d*1.1),r("braseiro",n-d*1.35,-i+d*1.2,d);let m=o>150?o*.3:.01;r("cristais",-n+o*.46,0,m),r("vela0",n-o*.3,nt*.06,m*.6),r("vela1",n-o*.62,0,m*.62),r("vela2",n-o*.36,-nt*.06,m*.56)}else{if(tn){let c=it*.115;r("escudo",-n+c*1.15,i-c*1.2,c*.95),r("esfera",n-c*1.15,i-c*1.25,c*.95),r("espada",-n+c*1.1,ne.descanso.y+nt*.072,c*.95),r("braseiro",n-c*1.3,ne.descanso.y+nt*.078,c*1.05),r("cristais",n-c*1.25,ne.descanso.y-nt*.052,c*.85),r("vela0",-n+c*.85,ne.descanso.y-nt*.07,c*.5),r("vela1",-n+c*1.7,ne.descanso.y-nt*.1,c*.46),r("vela2",-n*2,0,.01)}else{let c=Math.min(nt*.118,it*.074),l=ne.descanso.x,u=ne.pw*ne.esc/2;r("escudo",-n+c*1.35,i-c*1.25,c*1.02),r("espada",-n+c*1.3,-i+c*1.2,c*1.12),r("esfera",n-c*1.35,i-c*1.2-78,c*1.05),r("braseiro",n-c*1.45,-i+c*1.4,c*1.12),r("cristais",l+u+c*1.12,-i+c*.8,c*.84),r("vela0",l+u+c*1.05,i-c*.75,c*.5),r("vela1",l+u+c*1.75,i-c*.62,c*.46),r("vela2",n-c*.62,-c*.55,c*.5)}let a=we.naMesa(ne.descanso.x,ne.descanso.y,we.incl0),o=ne.ph*ne.esc/we.u/1.3;we.altar.position.set(a.x,a.y,0),we.altar.scale.setScalar(o)}}function jT(){let s=tn?3:6,e=12/s,t=tn?98:10,n=tn?124:80,i=tn?10:Math.max(8,it*.006),r=10,a=tn?14:Math.max(10,it*.008),o=Math.min((it-2*a-(s-1)*i)/s,(nt-t-n-(e-1)*r)/e/1.5),c=o*1.5,l=-(s-1)*(o+i)/2,u=(n-t)/2,h=u+(e-1)*(c+r)/2;ne.cw=o,ne.ch=c,ne.grade={w:s*o+(s-1)*i,y0:h-(e-1)*(c+r)-c/2,y1:h+c/2},cn.forEach((f,d)=>{f.casa.x=l+d%s*(o+i),f.casa.y=h-Math.floor(d/s)*(c+r),f.corpo.scale.set(o,c,1),f.borda.scale.set(o,c,Math.max(.5,o/200))})}var ee={x:0,y:0,ax:0,ay:0,vx:0,vy:0,z:0,esc:1,preso:!1,dx:0,dy:0,perto:0,carga:0,treme:0,rz:0};function D_(){ee.x=ee.ax=ne.descanso.x,ee.y=ee.ay=ne.descanso.y,ee.esc=ne.esc,ee.z=0,ee.carga=0,ee.treme=0,ee.perto=0,Ct.visible=$r.visible=Jr.visible=!0,Ct.children.forEach((s,e)=>{s.position.set(0,0,0),s.rotation.set(0,0,0);let t=s.material.uniforms;t.uSome.value=0,t.uCarga.value=0}),Ot||We.from(ee,{z:260,duration:.7,ease:"power3.in",onComplete:()=>{Tt.baque(.5),$i(5),we.onda(ee.x,ee.y,1.3),sh(ee.x,ee.y,26)}})}var xp=(s,e)=>Math.abs(s-ee.x)<ne.pw*ee.esc/2+14&&Math.abs(e-ee.y)<ne.ph*ee.esc/2+14,Tp=s=>({x:s.clientX-it/2,y:nt/2-s.clientY});Ju.addEventListener("pointerdown",s=>{Tt.liga();let e=Tp(s);if(Object.assign(pt,e,{baixo:!0,ativo:!0}),de.fase==="mesa"&&xp(e.x,e.y)){ee.preso=!0,ee.dx=ee.x-e.x,ee.dy=ee.y-e.y,Ju.setPointerCapture(s.pointerId),Tt.pega(),document.body.dataset.arrasta="1",We.to(ee,{z:120,esc:1,dx:0,dy:0,duration:.28,ease:"power2.out",overwrite:"auto"});return}de.fase==="mesa"&&U_(e.x,e.y)});Ju.addEventListener("click",s=>{if(de.fase!=="cartas")return;let e=Tp(s);if(de.vitrine){F_(e.x,e.y)||no();return}let t=z_(e.x,e.y);t?nh(t):U_(e.x,e.y)});function U_(s,e){let t=we.peca(s,e);if(t){let n=t.toca((s-t.px)/(t.s*we.u),(e-t.py)/(t.s*we.u))||{};t.pulo.v+=.5,n.onda&&we.onda(s,e,n.onda),n.onda>.8&&$i(4),li.solta(t.px,t.py,n.fagulhas??10,{v:[60,260],t:[.5,1.3],tam:[2,6],cor:["#ffd27a","#ff9a2e"],g:60,z:60,raio:t.s*we.u*.4}),th(12);return}if(de.fase==="mesa"&&we.noDragao(s,e)){we.acorda=1,we.onda(s,e,1.2),$i(9),Tt.peca("dragao",s/it),th([20,40,60]),li.solta(s,e,34,{v:[90,380],t:[.5,1.5],tam:[2,7],cor:["#ffd27a","#ff7a1e"],g:40,z:60,raio:20});return}we.clicaPiso(s,e),Tt.peca("pedra",s/it),sh(s,e,8,22)}addEventListener("pointermove",s=>{Object.assign(pt,Tp(s),{ativo:s.pointerType!=="touch"||pt.baixo})});addEventListener("pointerup",N_);var vp=!1,eh=!1,R_="";addEventListener("pointerover",s=>{eh=!!s.target.closest?.("#ano"),vp=!eh&&!!s.target.closest?.("button,a")});addEventListener("pointercancel",N_);document.addEventListener("pointerleave",()=>pt.ativo=!1);function N_(s){if(pt.baixo=!1,s&&s.pointerType==="touch"&&(pt.ativo=!1),!!ee.preso){if(ee.preso=!1,delete document.body.dataset.arrasta,Math.hypot(ee.x-ne.cx,ee.y-ne.cy)<ne.r*.8)return Ep();Tt.solta(),ee.ax=ne.descanso.x,ee.ay=ne.descanso.y,We.to(ee,{z:0,esc:ne.esc,duration:.5,ease:"power2.inOut",overwrite:"auto"})}}function Ep(){if(de.fase!=="mesa")return;de.fase="abrindo",document.body.dataset.fase="abrindo",We.killTweensOf(ee),We.timeline().to(ee,{x:ne.cx,y:ne.cy,ax:ne.cx,ay:ne.cy,z:0,esc:1,perto:1,duration:.16,ease:"power3.in"}).add(()=>{Tt.encaixe(),th(35),$i(12),sh(ne.cx,ne.cy,60,ne.pw*.5),we.gemas.forEach(e=>e.f=2.4),we.onda(ne.cx,ne.cy,1.6)}).add(()=>Tt.subida(Ot?.5:1.35),"+=0.18").to(ee,{carga:1,treme:1,duration:Ot?.5:1.35,ease:"power2.in",onUpdate:()=>{Math.random()<.6&&sE()}}).add(QT)}function QT(){Tt.explosao(),$i(Ot?4:30),th([30,40,120]),we.aberto=1,we.forca=2.4,we.acorda=2,we.letraV=0,we.onda(ne.cx,ne.cy,Ot?.8:3.2),We.to(we,{forca:0,duration:2.6,ease:"power2.out"}),We.to(we,{aberto:0,duration:1.2,delay:2.6,ease:"power2.inOut"}),we.inclAlvo=0,We.to(we,{incl:0,duration:Ot?.4:1.25,ease:"power3.inOut"}),Sp(Ot?.4:1.3),We.to(we.altar.position,{z:-.6,duration:.8,delay:.1,ease:"power2.in",onComplete:()=>we.altar.visible=!1}),Zi.material.uniforms.uF.value=1,We.to(Zi.material.uniforms.uF,{value:0,duration:.75,ease:"power2.out"}),li.solta(ne.cx,ne.cy,Ot?80:420,{v:[220,1150],t:[.7,2.1],tam:[3,11],cor:["#ffd27a","#ff9a2e","#fff3cf"],g:-520,z:260});let[s,e]=Ct.children;We.to(e.position,{x:-ne.pw*.5,y:nt*.9,z:420,duration:.9,ease:"power2.out"}),We.to(e.rotation,{x:-2.2,z:1.4,duration:.9,ease:"power1.out"}),We.to(s.position,{y:-ne.ph*.25,z:60,duration:.8,ease:"power2.out"}),Ct.children.forEach(t=>We.to(t.material.uniforms.uSome,{value:1,duration:.75,delay:.05,ease:"power1.in"})),We.to(ee,{treme:0,duration:.1}),We.to(ee,{perto:0,duration:2.2,ease:"power2.inOut"}),We.delayedCall(.9,()=>{Ct.visible=$r.visible=Jr.visible=!1,ee.carga=0}),We.to(Un.material.uniforms.uF,{value:0,duration:1.6,ease:"power2.out"}),We.to(ir,{v:.5,duration:1.4}),cn.forEach((t,n)=>{let i=t.g,r=n<6,a=(r?163-n*29.2:197+(n-6)*29.2)*Math.PI/180,o=1+.12*(n%2);i.visible=t.sombra.visible=t.halo.visible=!0,t.virada=!1,t.hal=0,i.position.set(ne.cx,ne.cy,10),i.rotation.set(0,Math.PI,(Math.random()-.5)*2),i.scale.setScalar(.35),t.ocupada=!0,Ki(t,12+n);let c=We.timeline({delay:Ot?0:.02+n*.016});Ot||c.to(i.position,{x:Math.cos(a)*it*.36*o,y:Math.sin(a)*nt*.31*o,z:150+60*(n%3),duration:.62,ease:"power3.out"},0).to(i.rotation,{z:(r?a-Math.PI/2:a-Math.PI*1.5)*.55,x:r?-.45:.45,y:Math.PI+(Math.random()-.5)*1.2,duration:.62,ease:"power3.out"},0).to(i.scale,{x:tn?.9:.72,y:tn?.9:.72,duration:.4,ease:"power2.out"},0),c.to(i.position,{x:t.casa.x,y:t.casa.y,duration:.55,ease:"power3.inOut"},Ot?0:.66+n*.07).to(i.position,{z:0,duration:.55,ease:"power4.in"},"<").to(i.rotation,{x:0,y:Math.PI,z:0,duration:.5,ease:"power2.inOut"},"<").to(i.scale,{x:1,y:1,duration:.5},"<").add(()=>{Tt.carta(n,t.casa.x/it),$i(2.5),we.onda(t.casa.x,t.casa.y,.55),sh(t.casa.x,t.casa.y,9,ne.cw*.5),t.ocupada=!1,n===11&&eE()})})}function eE(){de.fechadas=12,ih(),de.fase="cartas",document.body.dataset.fase="cartas",de.vitrine=de.vez=null,de.andando=!1}function wp(){let e=(qn.position.z-240)/qn.position.z,t=tn?Math.min(nt*.74,it*.88*1.5):Math.min(nt*.93,it*.8*1.5);return{z:240,y:tn?nt*.03*e:0,k:t/ne.ch*e,cw:t/1.5}}function F_(s,e){let t=wp().cw;return Math.abs(s)<t/2+6&&Math.abs(e-(tn?nt*.03:0))<t*.75+6}function nh(s){if(de.fase!=="cartas"||!s||s===de.vitrine||s.ocupada&&!s.voltando)return;let e=de.vitrine;e&&(O_(),Ki(e,33),G_(e));let t=s.g,n=wp(),i=!s.virada,r=s.top,a=Ot?.2:.5;de.vez=s.i,de.vitrine=s,de.andando=!0,s.ocupada=!0,s.voltando=!1,document.body.dataset.perto="1",Ki(s,36),cn.forEach(c=>We.to(c.u.uSombra,{value:c===s?0:.8,duration:.35,overwrite:"auto"})),We.to(ir,{v:r&&i?.95:.86,duration:.4,overwrite:"auto"}),We.to(Un.material.uniforms.uF,{value:0,duration:.3,overwrite:"auto"}),We.killTweensOf(t.position),We.killTweensOf(t.scale);let o=de.tv=We.timeline({onComplete:()=>{de.andando=!1}});if(o.to(t.position,{x:0,y:n.y,z:n.z,duration:a,ease:"power3.out"},0).to(t.scale,{x:n.k,y:n.k,duration:a,ease:"power3.out"},0),!i){Tt.vira(!0,0);return}s.virada=!0,r&&!Ot?(Tt.lenda(),Un.position.set(0,0,0),o.to(Un.material.uniforms.uF,{value:1.15,duration:.8},.35).to(s,{hal:2.2,duration:.8},.25).to(t.rotation,{z:.02,duration:.05,yoyo:!0,repeat:15,ease:"none"},.35).set(t.rotation,{z:0})):o.add(()=>Tt.vira(!1,0),a*.8),o.to(s.u.uFlash,{value:r?.55:.25,duration:.2},r?">-0.2":a*.8).to(t.rotation,{y:0,duration:r?.62:.46,ease:"power2.inOut"},"<").add(()=>{de.fechadas--,ih(),li.solta(0,0,Math.round((Ot?14:90)*(r?4:s.n.f)),{v:[160,r?1200:680],t:[.6,r?2.1:1.3],tam:[2,r?11:7],cor:[r?"#ffc74a":s.n.cor,"#fff6dd"],g:-260,z:200,raio:n.cw*.5}),Tt.nivel(r?"ja":s.m[2],!1,0),we.onda(0,0,r?2.6:1),r&&($i(20),Zi.material.uniforms.uF.value=.26,We.to(Zi.material.uniforms.uF,{value:0,duration:.6}))},"<55%").fromTo(s.u.uFlash,{value:r?.8:.6},{value:0,duration:.55,ease:"power2.out",immediateRender:!1},"<")}function O_(){de.andando&&de.tv?.progress(1),de.tv=null,de.andando=!1}function no(){let s=de.vitrine;s&&(O_(),de.vitrine=null,delete document.body.dataset.perto,Tt.solta(),Ki(s,33),G_(s),We.to(ir,{v:.5,duration:.45,overwrite:"auto"}),We.to(Un.material.uniforms.uF,{value:0,duration:.45,overwrite:"auto"}),cn.forEach(e=>We.to(e.u.uSombra,{value:0,duration:.35,overwrite:"auto"})))}function C_(s){let e=de.vitrine?de.vitrine.i:de.vez??(s>0?-1:12),t=cn[e+s];t?nh(t):no()}function ih(){let s=de.fechadas;It("#dica").textContent=s===12?"Escolha uma carta.":s?"Escolha outra carta.":"Este \xE9 o seu ano.",It("#todas").hidden=!s,It("#denovo").hidden=It("#completa").hidden=!!s,s||tE()}function tE(){de.livre||(de.livre=!0,document.body.dataset.aberto="1",dispatchEvent(new CustomEvent("cartas:abertas")))}function nE(){de.livre=!1,scrollTo({top:0,behavior:"instant"}),delete document.body.dataset.aberto}function B_(s){if(s&&window.ANO?.vai)return window.ANO.vai(s);It("#ano").scrollIntoView({behavior:Ot?"auto":"smooth",block:"start"})}var Ki=(s,e)=>{let t=e>=30;s.corpo.renderOrder=e+.2,s.borda.children.forEach(n=>n.renderOrder=e+.15),s.halo.renderOrder=t?e+.1:11.5,s.sombra.renderOrder=t?e:9.2};function z_(s,e){return cn.find(t=>Math.abs(s-t.casa.x)<ne.cw/2&&Math.abs(e-t.casa.y)<ne.ch/2)||null}function k_(s,e,t){if(s.virada||s.ocupada||de.fase!=="cartas")return;s.ocupada=!0,s.virada=!0;let n=s.g,i=[t?"#ffc74a":s.n.cor,"#fff6dd"];Ki(s,34);let r=We.timeline({onComplete:()=>{s.ocupada=!1,Ki(s,12+s.i),de.fechadas--,ih()}});if(t&&!Ot){Tt.lenda(),Un.position.set(s.casa.x,s.casa.y,0);let a=(qn.position.z-190)/qn.position.z,o=(c,l,u)=>Math.sign(c)*Math.min(Math.abs(c),Math.max(0,(l/2-10)*a-u/2));r.to(n.position,{x:o(s.casa.x,it,ne.cw),y:o(s.casa.y,nt,ne.ch),z:190,duration:.5,ease:"power2.out"}).to(Un.material.uniforms.uF,{value:1.15,duration:.8},0).to(ir,{v:.78,duration:.6},0).to(s,{hal:2.4,duration:.8},0).to(n.rotation,{z:.035,duration:.05,yoyo:!0,repeat:13,ease:"none"},.15).set(n.rotation,{z:0})}else Tt.vira(e,s.casa.x/it),r.to(n.position,{z:e?70:120,duration:.2,ease:"power2.out"});return r.to(s.u.uFlash,{value:t?.55:.25,duration:t?.7:.18},0),r.to(n.rotation,{y:0,duration:t?.62:.42,ease:"power2.inOut"}).add(()=>{li.solta(n.position.x,n.position.y,Math.round((Ot?10:46)*(t?5:s.n.f)),{v:[90,t?900:420],t:[.5,t?1.9:1.1],tam:[2,t?10:6],cor:i,g:-260,z:120,raio:ne.cw*.35}),Tt.nivel(t?"ja":s.m[2],e,s.casa.x/it),t&&($i(20),Zi.material.uniforms.uF.value=.26,We.to(Zi.material.uniforms.uF,{value:0,duration:.6}))},"<55%").fromTo(s.u.uFlash,{value:t?.8:.6},{value:0,duration:t?1:.6,ease:"power2.out",immediateRender:!1},"<").to(n.position,{x:s.casa.x,y:s.casa.y,z:0,duration:.26,ease:"power3.in"},t?"+=0.5":"+=0.02").add(()=>{Tt.baque(e?.22:t?.6:.4,s.casa.x/it),$i(t?8:2.5),we.onda(s.casa.x,s.casa.y,t?2.6:e?.45:.8)}),t&&r.to(Un.material.uniforms.uF,{value:0,duration:1.4},"<").to(ir,{v:.5,duration:1},"<"),r}function H_(){cn.filter(e=>!e.virada).sort((e,t)=>e.top-t.top).forEach((e,t)=>We.delayedCall(t*.17+(e.top?.35:0),()=>k_(e,!0,e.top&&!Ot)))}function G_(s){s.voltando=!0,We.to(s.g.position,{x:s.casa.x,y:s.casa.y,z:0,duration:.4,ease:"power3.inOut",overwrite:"auto"}),We.to(s.g.scale,{x:1,y:1,duration:.4,ease:"power3.inOut",overwrite:"auto",onComplete:()=>{s.ocupada=s.voltando=!1,Ki(s,12+s.i),Tt.baque(.25),we.onda(s.casa.x,s.casa.y,.5)}})}function iE(){de.fase!=="cartas"||cn.some(s=>s.ocupada)||(nE(),de.fase="volta",document.body.dataset.fase="volta",cn.forEach((s,e)=>We.to(s.g.scale,{x:.01,y:.01,duration:.3,delay:e*.02,ease:"back.in(1.6)",onComplete:()=>{s.g.visible=s.halo.visible=s.sombra.visible=!1,s.hal=0}})),We.to(ir,{v:0,duration:.6,delay:.3}),We.delayedCall(.75,()=>{bp(),de.fase="mesa",document.body.dataset.fase="mesa",D_()}),we.inclAlvo=we.incl0,We.to(we,{incl:we.incl0,duration:.7,ease:"power2.inOut"}),we.letraV=1,we.aberto=0,we.altar.visible=!0,We.to(we.altar.position,{z:0,duration:.6,ease:"back.out(1.6)"}))}var th=s=>{try{navigator.vibrate&&navigator.vibrate(s)}catch{}};function $i(s){to.v=Math.max(to.v,Ot?s*.2:s)}function sh(s,e,t,n=60){li.solta(s,e,t,{v:[30,170],t:[.4,1.1],tam:[2,6],cor:["#8a7a5e","#c9ad74"],g:-60,z:30,raio:n})}function sE(){let s=Math.random()*6.283,e=ne.r*(.9+Math.random()*.8);li.puxa(ne.cx+Math.cos(s)*e,ne.cy+Math.sin(s)*e,ne.cx,ne.cy,.35+Math.random()*.3,3+Math.random()*5)}var Ii={n:0,soma:0,pior:0,amostras:[]},P_=performance.now(),Xn=0,Ln=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function V_(s){requestAnimationFrame(V_);let e=s-P_;if(P_=s,document.hidden||de.fase==="carga"||de.livre&&scrollY>innerHeight*.98)return;let t=Math.min(e/1e3,.05);Xn+=t,rE(e);let n="aponta";if(Ct.visible){ee.preso&&(ee.ax=pt.x+ee.dx,ee.ay=pt.y+ee.dy);let f=ee.x,d=ee.y;de.fase==="mesa"&&(ee.x=Ln(ee.x,ee.ax,ee.preso?22:9,t),ee.y=Ln(ee.y,ee.ay,ee.preso?22:9,t)),ee.vx=Ln(ee.vx,(ee.x-f)/t,12,t),ee.vy=Ln(ee.vy,(ee.y-d)/t,12,t);let m=w=>Math.max(-.6,Math.min(.6,w)),g=de.fase==="mesa"&&!ee.preso&&!Ot?Math.sin(Xn*1.7):0,_=ee.treme*9;Ct.position.set(ee.x+(Math.random()-.5)*_,ee.y+(Math.random()-.5)*_,ee.z+g*5+5);let p=m(-ee.vy*55e-5),y=m(ee.vx*55e-5);de.fase==="mesa"&&!ee.preso&&pt.ativo&&xp(pt.x,pt.y)?(y+=(pt.x-ee.x)/ne.pw*.5,p+=-(pt.y-ee.y)/ne.ph*.5,n="abre"):ee.preso&&(n="agarra");let v=de.fase==="mesa"?-we.incl*.92*Math.max(0,1-ee.z/110):0;ee.gx=Ln(ee.gx||0,p,10,t),ee.de=Ln(ee.de||0,v,12,t),Ct.rotation.x=ee.gx+ee.de,Ct.rotation.y=Ln(Ct.rotation.y,y+g*.05,10,t),Ct.rotation.z=Ln(Ct.rotation.z,m(-ee.vx*12e-5)+(tn||ee.preso||de.fase!=="mesa"?0:-.05),8,t);let x=ee.esc*(1+ee.carga*.06);Ct.scale.setScalar(x);let S=Math.hypot(ne.descanso.x-ne.cx,ne.descanso.y-ne.cy),E=Math.hypot(ee.x-ne.cx,ee.y-ne.cy);de.fase==="mesa"&&(ee.perto=Ln(ee.perto,ee.preso?Math.max(0,Math.min(1,1-(E-ne.r*.35)/(S-ne.r*.35))):0,10,t)),Ct.children.forEach(w=>{let M=w.material.uniforms;M.uCarga.value=ee.carga,M.uTempo.value=Xn,M.uGiro.value.set(Ct.rotation.y,ee.gx),M.uPerto.value=ee.perto});let T=ee.z/120;Jr.position.set(ee.x+10+T*22,ee.y-14-T*34,0),Jr.scale.set(ne.pw*x*(1.45+T*.1),ne.ph*x*(1.32+T*.1),1),Jr.material.uniforms.uF.value=(.85-T*.2)*(1-Ct.children[0].material.uniforms.uSome.value),$r.position.set(ee.x,ee.y,0),$r.scale.set(ne.pw*x*2.1,ne.ph*x*1.75,1),$r.material.uniforms.uF.value=(.16+.07*Math.sin(Xn*2.2)+ee.perto*.35+ee.carga*1.3)*(1-Ct.children[0].material.uniforms.uSome.value),de.fase==="abrindo"&&ee.carga>0&&(Un.material.uniforms.uF.value=ee.carga*1.2)}Mp.material.uniforms.uF.value=ir.v*.86,Un.material.uniforms.uTempo.value=Xn;let i=de.fase==="cartas"&&pt.ativo&&!vp&&!eh,r=i&&!de.vitrine?z_(pt.x,pt.y):null,a=i&&de.vitrine&&!F_(pt.x,pt.y),o=pt.ativo&&!r&&!de.vitrine&&!eh&&!ee.preso&&(de.fase==="cartas"||de.fase==="mesa"&&!xp(pt.x,pt.y))?we.peca(pt.x,pt.y):null;for(let f of we.pecas)f.sobre=f===o?1:0;(r||o||a||vp)&&(n="brilha");let c=n==="aponta"?"":"pointer";c!==R_&&(R_=c,document.documentElement.style.cursor=c);for(let f of cn){if(!f.g.visible)continue;let d=f===r,m=f===de.vitrine;d&&!f.sobreAntes&&!m&&Tt.passa(f.virada?null:f.top?"ja":f.m[2],f.casa.x/it),f.sobreAntes=d,f.sobre=Ln(f.sobre,d&&!f.ocupada?1:0,14,t);let g=0,_=0;m?(g=pt.x/it*.9*.45,_=pt.y/nt*.7*.45,pt.ativo||(g=Math.sin(Xn*.9)*.28,_=Math.cos(Xn*.7)*.16)):d&&(g=(pt.x-f.casa.x)/ne.cw*.55,_=(pt.y-f.casa.y)/ne.ch*.45),f.tx=Ln(f.tx,g,10,t),f.ty=Ln(f.ty,_,10,t),f.corpo.rotation.set(-f.ty,f.virada||m?f.tx:-f.tx,0);let p=Math.cos(f.g.rotation.y+f.corpo.rotation.y)*Math.cos(f.g.rotation.x)>=0?1:-1,y=f.borda.scale.z*5;f.corpo.position.z=p*(f.sobre*34+y),f.borda.position.z=p*f.sobre*34,f.borda.rotation.copy(f.corpo.rotation),f.borda.visible=f.ocupada||f.sobre>.05||m,d&&!f.ocupada?Ki(f,32):!f.ocupada&&!m&&Ki(f,12+f.i);let v=.82+.18*Math.sin(Xn*4+f.i),x=f.ocupada&&!m?null:m?f.top?1.3:.9*f.n.f:f.virada?(f.top?.75*v:.22)+f.sobre*.6:f.sobre*1.25*v;x!==null&&(f.hal=Ln(f.hal,de.vitrine&&!m?0:x,10,t));let S=f.g,E=S.position.z+f.sobre*34,T=Math.abs(S.scale.x),w=Math.max(.12,Math.abs(Math.cos(S.rotation.y)));f.halo.position.set(S.position.x,S.position.y,S.position.z-1),f.halo.rotation.z=S.rotation.z,f.halo.scale.set(ne.cw*T*1.62*w,ne.ch*T*1.42,1),f.halo.material.uniforms.uF.value=f.hal;let M=Math.min(E/200,1.6);f.sombra.position.set(S.position.x+4+M*30,S.position.y-6-M*44,0),f.sombra.rotation.z=S.rotation.z,f.sombra.scale.set(ne.cw*T*(1.34+M*.25)*w,ne.ch*T*(1.24+M*.2),1),f.sombra.material.uniforms.uF.value=.8-M*.28,f.u.uGiro.value.set(f.tx,f.ty),f.u.uTempo.value=Xn}!Ot&&Math.random()<t*14&&li.solta((Math.random()-.5)*it,-nt/2-10+Math.random()*nt*.6,1,{v:[8,34],t:[2.4,4.6],tam:[1.5,4],cor:["#ff9a3c","#ffc56b"],g:26,z:60,raio:30}),li.passa(Xn,Dt.getPixelRatio()),to.v=Ln(to.v,0,7.5,t),nr.position.set((Math.random()-.5)*to.v*2,(Math.random()-.5)*to.v*2,0);let l=we.u,u=we.sombras,h=(f,d,m,g,_,p,y)=>{f.visible=d,d&&(f.position.set((m.position.x-ne.cx)/l,(m.position.y-ne.cy)/l,p),f.rotation.copy(m.rotation),f.scale.set(g*y/l,_*y/l,1))};h(u[12],Ct.visible&&Ct.children[0].material.uniforms.uSome.value<.5,Ct,ne.pw*.97,ne.ph*.97,.2+ee.z/l,Ct.scale.x),cn.forEach((f,d)=>h(u[d],f.g.visible,f.g,ne.cw*.95,ne.ch*.95,.06+(f.g.position.z+f.sobre*34)/l,f.g.scale.x)),we.tab.position.set(nr.position.x/l,nr.position.y/l,0),we.passa(t,Xn,{x:pt.x,y:pt.y,ox:$u?Math.sin(Xn*.5)*it*.12:pt.x,oy:$u?Math.cos(Xn*.4)*nt*.1:pt.y,ativo:pt.ativo,perto:ee.perto,carga:Ct.visible?ee.carga:0,calmo:Ot}),Dt.info.reset(),Dt.clear(),we.desenha(),Dt.clearDepth(),Dt.render(yp,qn),Dn.passa(t,Xn,it,nt),Dt.clearDepth(),Dt.render(Dn.cena,qn)}function rE(s){if(!(s>250)&&(Ii.amostras.push(s),Ii.amostras.length>1200&&Ii.amostras.shift(),Ii.n++,Ii.soma+=s,Ii.n>=45)){let e=Ii.soma/Ii.n;e>21&&Kr>1&&(Kr=Math.max(1,Kr-.25),Dt.setPixelRatio(Kr),Dt.setSize(it,nt,!1)),L_.has("fps")&&(It("#fps").hidden=!1,It("#fps").textContent=`${Math.round(1e3/e)} fps \xB7 resolu\xE7\xE3o ${Kr.toFixed(2)}x \xB7 ${Dt.info.render.calls} desenhos`),Ii.n=Ii.soma=0}}It("#abrir").addEventListener("click",()=>{Tt.liga(),de.fase==="mesa"&&(We.to(ee,{z:120,esc:1,duration:.25}),ee.ax=ne.cx,ee.ay=ne.cy,We.delayedCall(.55,Ep))});It("#todas").addEventListener("click",()=>{Tt.liga(),H_()});It("#denovo").addEventListener("click",iE);It("#ler").addEventListener("click",()=>{let s=de.vitrine?.i+1;no(),B_(s)});It("#completa").addEventListener("click",()=>B_());It("#som").addEventListener("click",s=>{let e=Tt.alterna();s.currentTarget.setAttribute("aria-pressed",e),s.currentTarget.dataset.icone=e?"1":"0",s.currentTarget.setAttribute("aria-label",e?"Som ligado":"Som desligado")});addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey||de.livre&&scrollY>innerHeight*.4)return;let e=s.key;if(!(s.target.closest?.("button,a")&&(e===" "||e==="Enter"))){if(de.fase==="mesa"&&!ee.preso&&["ArrowRight","PageDown"," ","Enter"].includes(e))return s.preventDefault(),It("#abrir").click();if(de.fase==="cartas"){if(e==="Escape"||de.livre&&["ArrowDown","PageDown"," ","End"].includes(e))return no();["ArrowRight","PageDown"," ","Enter"].includes(e)?(s.preventDefault(),s.repeat||C_(1)):["ArrowLeft","PageUp"].includes(e)&&(s.preventDefault(),s.repeat||C_(-1))}}});Tc.forEach((s,e)=>{let t=document.createElement("button");t.textContent=`${s[0]}, ${s[1]}`,t.addEventListener("click",()=>{Tt.liga(),nh(cn[e])}),It("#lista").append(t)});var I_;addEventListener("resize",()=>{de.fase==="carga"||$u&&de.livre&&innerWidth===it||(clearTimeout(I_),I_=setTimeout(bp,120))});window.__r={tab:()=>we,est:de,P:ee,L:()=>ne,cartas:cn,perf:Ii,encaixa:Ep,sobe:nh,desce:no,vira:k_,viraTodas:H_,R:Dt};requestAnimationFrame(V_);$T().then(()=>document.body.classList.add("pronto")).catch(s=>{It("#carga").textContent="N\xE3o abriu: "+s.message,console.error(s)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.0
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
