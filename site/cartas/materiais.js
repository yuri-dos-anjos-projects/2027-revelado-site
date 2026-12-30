// Luz, papel, ouro e o pacote. Uma lâmpada só, quente, no alto: tudo responde a ela.
const PROJ = `uniform vec3 uTela; vec4 proj(vec3 p){ return vec4(p.x*2.*uTela.z/uTela.x, p.y*2.*uTela.z/uTela.y, (uTela.z-p.z)*1.1428-uTela.z*.4286, uTela.z-p.z); }`;
const RUIDO = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;

// a mesa: pano vinho, a poça de luz e o anel de doze marcas, que gira com o mês
export const fundo = [`layout(location=0) in vec2 aP; out vec2 vP; uniform vec3 uTela; void main(){ vP=aP*uTela.xy; gl_Position=vec4(aP*2.,0.,1.); }`,
`in vec2 vP; out vec4 o; uniform vec3 uTela,uTom,uLuz; uniform vec2 uC; uniform float uR,uGiro,uAnel,uT,uForca,uRaio,uDpr,uEsc; ${RUIDO}
void main(){ vec2 q=(vP-uLuz.xy)/max(uTela.x*.62,uTela.y*.54); float d=length(q*vec2(1.,.86)); float luz=exp(-d*d*1.9);
  float fio=ru(vP*vec2(.9,.12))*.5+ru(vP*vec2(.11,.8))*.5; float veio=ru(vP*.006+3.)*.6+ru(vP*.017)*.4;                       // trama do pano, bem de leve
  vec3 c=mix(vec3(.052,.008,.014),vec3(.40,.048,.082),luz*(.74+.30*veio)); c*=.93+.12*fio; c=mix(c,vec3(.030,.008,.012)+uTom*luz*(.40+.16*veio),clamp(uForca,0.,1.)*.86); c+=uTom*luz*max(uForca-.7,0.)*.35;
  vec2 p=vP-uC; float r=length(p),a=atan(p.x,p.y)-uGiro, px=1./uDpr;
  if(uRaio>.003){ vec2 u=vec2(cos(a*1.+uT*.05),sin(a*1.+uT*.05)); float k=ru(u*4.+uT*.10)*ru(u*9.-uT*.13+7.); k=pow(k*1.9,2.)*exp(-r/(uR*1.25)); c+=vec3(1.,.66,.24)*k*uRaio*1.5; }
  float pa=6.28318/12., i=floor(a/pa+.5), da=(a-i*pa)*r, topo=mod(i+120.,12.);
  float vez=exp(-pow((mod(a+uGiro+3.14159,6.28318)-3.14159)*2.1,2.));                                                          // o alto do anel é o mês da vez
  float l=smoothstep(.85*uEsc+px,.85*uEsc-px*.3,abs(r-uR))+.45*smoothstep(.5+px,.5-px*.3,abs(r-uR-7.*uEsc));
  l+=smoothstep(.95*uEsc+px,.95*uEsc-px*.3,abs(da))*smoothstep(uR-uR*.075,uR-uR*.075+1.5,r)*step(r,uR);
  float dv=6.28318/60., j=floor(a/dv+.5); l+=.4*smoothstep(.6*uEsc+px,.6*uEsc-px*.3,abs((a-j*dv)*r))*smoothstep(uR-uR*.026,uR-uR*.026+1.5,r)*step(r,uR);
  vec3 ouro=mix(vec3(.72,.46,.15),vec3(1.,.86,.55),vez); c+=ouro*l*uAnel*(.34+.72*vez+.5*uForca); c+=vec3(1.,.62,.2)*exp(-abs(r-uR)*.05/uEsc)*vez*uAnel*(.13+.3*uForca);
  float vi=smoothstep(1.25,.35,length(vP/uTela.xy*vec2(1.5,1.7))); c*=mix(.42,1.,vi); c+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)/170.; o=vec4(c,1.); }`];

// sombra solta, brilho e clarão: contas, sem imagem
export const mancha = [`layout(location=0) in vec2 aP; out vec2 vU; ${PROJ} uniform vec3 uPos; uniform vec2 uTam; uniform mat3 uR; void main(){ vU=aP*2.; gl_Position=proj(uR*vec3(aP*uTam,0.)+uPos); }`,
`in vec2 vU; out vec4 o; uniform vec4 uCor; uniform float uTipo,uMole; void main(){ float a; if(uTipo<.5){ vec2 e=max(abs(vU)-(1.-uMole),0.)/uMole; a=pow(clamp(1.-length(e),0.,1.),1.7); o=vec4(0.,0.,0.,a*uCor.a); }
  else if(uTipo<1.5){ a=pow(max(0.,1.-length(vU)),2.2)*uCor.a; o=vec4(1.-exp(-uCor.rgb*a*1.6),0.); } else { vec2 e=max(abs(vU)-(1.-uMole),0.)/uMole; a=pow(clamp(1.-length(e),0.,1.),2.6)*uCor.a; o=vec4(1.-exp(-uCor.rgb*a*1.5),0.); } }`];

// a carta: papel grosso que verga, pintura funda atrás da moldura, verniz e ouro que pega luz
const CVS = (extra) => `layout(location=0) in vec2 aP; out vec2 vU; out vec3 vN,vW; ${PROJ} uniform vec3 uPos; uniform vec2 uTam,uDobra; uniform mat3 uR;
void main(){ vU=aP+.5; float x=aP.x*2.,y=aP.y*2.; vec3 p=vec3(aP*uTam,0.); p.z=(uDobra.x*(x*x-.33)+uDobra.y*x*y)*uTam.x; vec3 n=normalize(vec3(-(uDobra.x*4.*x+uDobra.y*2.*y),-uDobra.y*2.*x*uTam.x/uTam.y,1.)); ${extra} vN=uR*n; vW=uR*p+uPos; gl_Position=proj(vW); }`;
export const carta = [CVS(""),
`in vec2 vU; in vec3 vN,vW; out vec4 o; uniform vec3 uTela,uLuz,uCor; uniform mat3 uR; uniform sampler2D uA,uM,uN,uV; uniform float uFlash,uSombra,uBanda,uLod,uNv;
vec3 ouroLuz(vec3 c,float k,vec3 N,vec3 H,vec2 u,float b){ float e=pow(max(dot(N,H),0.),26.); float f=dot(u,vec2(.86,.5))*.9; float fx=exp(-pow((fract(f-b)-.5)*7.5,2.)); return c+k*(vec3(1.,.86,.56)*e*.55+vec3(1.,.84,.5)*fx*.62*smoothstep(0.,.05,abs(b-.0)+.02)); }
vec3 luzNivel(vec3 a,vec2 v){ if(uNv<-.5) return a; float d=min(min(v.x,1.-v.x),min(v.y,1.-v.y)*1.5),b=clamp(1.-(d-.05)/.24,0.,1.); b*=b; float l=dot(a,vec3(.3,.59,.11));   // a mesma conta do cartas.py
  if(uNv<.5) a=(l*vec3(1.02,.70,.64)*.52+a*.48)*(.92-.46*b)+vec3(.34,.0,.012)*b*.55; else if(uNv<1.5) a=a*vec3(1.,.95,.86)*(1.-.18*b)+vec3(.62,.33,.02)*b*.30; else a=(l+(a-l)*1.10)*(uNv<2.5?1.10:1.16)+vec3(.02,.46,.20)*b*(uNv<2.5?.55:.42);
  return clamp(a,0.,1.); }
void main(){ bool fr=gl_FrontFacing; vec3 N=normalize(vN)*(fr?1.:-1.),V=normalize(vec3(0.,0.,uTela.z)-vW),L=normalize(uLuz-vW),H=normalize(L+V); float dif=max(dot(N,L),0.); vec3 c;
  if(fr){ vec3 v=V*uR; vec2 par=v.xy/max(v.z,.35)*.022; vec2 u=(vU-.5)*.955+.5-par; vec4 a=vec4(luzNivel(texture(uA,clamp(u,.002,.998),uLod).rgb,vU),1.); vec4 m=texture(uM,vU,uLod); c=a.rgb;
    c*=mix(.5,1.,smoothstep(.055,.105,min(min(vU.x,1.-vU.x)*1.0,min(vU.y,1.-vU.y)*1.5)));                                  // sombra que a moldura joga na pintura
    c=c*(1.-m.a)+m.rgb; vec2 un=vec2((vU.x-.07986)/.84028,(vU.y-.06481)/.24815); vec4 n=texture(uN,un,uLod)*step(0.,un.x)*step(un.x,1.)*step(0.,un.y)*step(un.y,1.); c=c*(1.-n.a)+n.rgb;
    float k=smoothstep(.10,.40,m.r-m.b)*smoothstep(.35,.7,m.r)*smoothstep(.2,.55,m.g)+n.a*smoothstep(.10,.40,n.r-n.b)*smoothstep(.2,.55,n.g)*.8; k*=uNv<.5?.35:uNv<1.5?.8:uNv<2.5?1.1:1.6; c*=.50+.60*dif; if(uNv>2.5){ float f=dot(vU,vec2(.8,-.55)); float fx=exp(-pow((fract(f*1.1-uBanda*1.4)-.5)*5.,2.)); c+=vec3(1.,.80,.34)*fx*.17*(1.-m.a*.6)*smoothstep(.25,.5,vU.y); } c=ouroLuz(c,k,N,H,vU,uBanda); }
  else { vec2 u=vec2(1.-vU.x,vU.y); vec4 m=texture(uV,u,uLod); c=m.rgb; float k=smoothstep(.14,.44,m.r-m.b)*smoothstep(.30,.62,m.g); c*=.52+.62*dif; c=ouroLuz(c,k,N,H,u,-uBanda); }
  float ve=pow(max(dot(N,H),0.),70.); c+=vec3(1.,.93,.82)*ve*.16; float bo=1.-smoothstep(0.,.006,min(min(vU.x,1.-vU.x),min(vU.y,1.-vU.y)*1.5)); c+=vec3(1.,.8,.5)*bo*.10*dif;
  c+=uFlash*(c*.9+uCor*.5); c*=1.-uSombra; o=vec4(c,1.); }`];
// a grossura do papel, vista de lado quando a carta vira
export const borda = [`layout(location=0) in vec2 aP; out vec2 vU; ${PROJ} uniform vec3 uPos; uniform vec2 uTam; uniform mat3 uR; uniform float uLado,uZ,uTor; void main(){ vU=aP; vec3 p=vec3(uLado,aP.y*uTam.y,aP.x*uTam.x+uZ+uTor*aP.y*2.); gl_Position=proj(uR*p+uPos); }`,
`in vec2 vU; out vec4 o; uniform float uSombra; void main(){ vec3 c=mix(vec3(.93,.74,.42),vec3(.52,.32,.12),smoothstep(-.1,.5,abs(vU.x))); o=vec4(c*(.62+.5*(vU.y+.5))*(1.-uSombra),1.); }`];

// o pacote: almofada de papel metalizado. A tira de cima solta por onde o dedo passa e enrola pra fora.
export const pacote = [`layout(location=0) in vec2 aP; out vec2 vU; out vec3 vN,vW; ${PROJ} uniform vec3 uPos; uniform vec2 uTam; uniform mat3 uR; uniform float uParte,uPonta,uLado,uCheio,uSolta;
float al(vec2 u){ vec2 q=abs(u-.5)*2.; float c=smoothstep(1.,.76,q.y); return pow(max(0.,1.-pow(q.x,3.4)),.5)*c*pow(max(0.,1.-pow(q.y,7.)),.5)*.15*uCheio; }
void main(){ vU=aP+.5; float yl=.910; vec3 p=vec3(aP*uTam,al(vU)*uTam.x); float e=.012; vec2 d=vec2(al(vU+vec2(e,0.))-al(vU-vec2(e,0.)),(al(vU+vec2(0.,e))-al(vU-vec2(0.,e)))*.64)/(2.*e); vec3 n=normalize(vec3(-d,1.));
  if(uParte>.5){ float s=uLado>0.?vU.x:1.-vU.x, k=clamp((uPonta-s)/.55,0.,1.); k=k*k*(3.-2.*k); float an=k*2.1,h=(vU.y-yl)*uTam.y; p.y=(yl-.5)*uTam.y+h*cos(an)+k*uTam.y*.035; p.z+=h*sin(an)+k*uTam.x*.13; p.x-=uLado*k*k*uTam.x*.05; n=normalize(vec3(n.x+uLado*k*.7,n.y+sin(an)*.8,.35+n.z*cos(an))); }
  vN=uR*n; vW=uR*p+uPos; gl_Position=proj(vW); }`,
`in vec2 vU; in vec3 vN,vW; out vec4 o; uniform vec3 uTela,uLuz; uniform sampler2D uT; uniform float uParte,uPonta,uLado,uBrilho,uBanda,uTempo,uDica,uSolta,uSombra; ${RUIDO}
void main(){ float yl=.910, s=uLado>0.?vU.x:1.-vU.x, rasg=smoothstep(uPonta+.01,uPonta-.01,s); float dente=(ru(vec2(vU.x*38.,3.))-.5)*.011+(ru(vec2(vU.x*120.,9.))-.5)*.005, y=vU.y-yl-dente*max(rasg,step(.999,uPonta)); if(uParte>.5? y<0. : y>=0.) discard;
  vec4 t=texture(uT,vU); vec2 q=vU*vec2(9.,14.); float selo=smoothstep(.93,.945,vU.y)+smoothstep(.07,.055,vU.y);
  vec3 N=normalize(vN); vec2 am=vec2(ru(q+vec2(.1,0.))-ru(q-vec2(.1,0.)),ru(q+vec2(0.,.1))-ru(q-vec2(0.,.1)))*(.55+1.1*smoothstep(.25,.48,abs(vU.y-.5))); N=normalize(N+vec3(am*.8,0.)); N=normalize(N+vec3(sin(vU.x*465.)*.30*selo,0.,0.));
  vec3 V=normalize(vec3(0.,0.,uTela.z)-vW),L=normalize(uLuz-vW),H=normalize(L+V); float dif=max(dot(N,L),0.),e=pow(max(dot(N,H),0.),22.),e2=pow(max(dot(N,H),0.),120.);
  vec3 c=t.rgb*(.42+.78*dif); float k=smoothstep(.10,.38,t.r-t.b)*smoothstep(.45,.75,t.g); c+=t.a*(t.rgb*.9+vec3(.30,.13,.09))*e*.55+t.a*vec3(1.,.9,.76)*e2*.38; c+=t.a*k*vec3(1.,.85,.5)*e*.5;
  float f=exp(-pow((fract(dot(vU,vec2(.9,.42))*.8-uBanda)-.5)*8.,2.)); c+=t.a*(t.rgb*.55+vec3(.16,.07,.05))*f*.62;
  float dy=abs(vU.y-yl-dente); if(uDica>.003&&uParte<.5||uDica>.003&&uParte>.5){ float w=exp(-pow((vU.x-(fract(uTempo*.42)*1.7-.35))*7.,2.)); c+=vec3(1.,.86,.52)*exp(-dy*dy*52000.)*w*uDica*1.7; c+=vec3(1.,.7,.3)*exp(-dy*70.)*w*uDica*.22; }
  float ab=rasg*uBrilho; if(uParte<.5) c+=vec3(1.,.72,.30)*(exp(-dy*34.)*.85+exp(-dy*150.)*1.6)*ab; else c+=vec3(1.,.78,.4)*(exp(-dy*90.)*1.2)*ab+vec3(1.,.95,.84)*smoothstep(.0045,.0015,dy)*rasg*.8;
  if(!gl_FrontFacing) c=vec3(.78,.70,.62)*(.35+.6*dif)*t.a; c*=1.-uSombra; o=vec4(c,t.a); }`];

export const po = [`layout(location=0) in vec3 aP; layout(location=1) in vec3 aV; layout(location=2) in vec4 aT; layout(location=3) in vec3 aC; out vec3 vC; out float vA; ${PROJ} uniform float uAg,uD;
void main(){ float t=uAg-aT.x,k=t/aT.y; vC=aC; if(k<0.||k>1.){ vA=0.; gl_Position=vec4(9.); gl_PointSize=0.; return; } vec3 p=aP+aV*(1.-exp(-2.4*t))/2.4+vec3(sin(t*2.+aV.x)*7.,aT.w*t*t*.5,0.); vA=sin(3.1416*min(1.,pow(k,.45)))*pow(1.-k,.6); gl_Position=proj(p); gl_PointSize=aT.z*uD*(1.-k*.45)*uTela.z/(uTela.z-p.z); }`,
`in vec3 vC; in float vA; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=(pow(max(0.,1.-d),2.4)*.8+smoothstep(.36,.12,d)*.8)*vA; o=vec4(vC*a,0.); }`];
