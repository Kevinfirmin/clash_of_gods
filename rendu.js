/* Dieux déchus : rendu de l'arène (ombres de contact, usure et reflets, rebonds de lumière, image finale).
   Chargé après sondes.js et modeles.js, avant la première image. rendu.on(0|1) : ancien / nouveau, réglé par cfg.rendu. */
const rendu=(()=>{
const on={value:1},LS='normalize(vec3(-28.5,30.,-16.5))',
 BRUIT=`uniform float rOn;
float rh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1.,0.,0.)),f.x),mix(rh(i+vec3(0.,1.,0.)),rh(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(rh(i+vec3(0.,0.,1.)),rh(i+vec3(1.,0.,1.)),f.x),mix(rh(i+vec3(0.,1.,1.)),rh(i+vec3(1.)),f.x),f.y),f.z);}
`;
/* rebonds de lumière calculés à l'avance (sondes.js) : 23 x 23 points tous les 2 m, 2 hauteurs, 6 directions */
const SO=window.SONDES,soT=new THREE.DataTexture(dec(SO.d,Uint8Array),SO.g*6,SO.g*2);soT.minFilter=soT.magFilter=THREE.LinearFilter;soT.needsUpdate=true;
const SONDE=`uniform sampler2D soT;
vec3 so1(float f,vec2 q,float h){vec3 v=texture2D(soT,vec2((f+q.x)/6.,(h+q.y)/2.)).rgb;return v*v;}
vec3 sonde(vec3 P,vec3 N){vec2 q=clamp((P.xz+N.xz*.5+22.)/2.+.5,vec2(.5),vec2(22.5))/23.;float h=clamp((P.y+N.y*.4-.7)/2.3,0.,1.);vec3 w=N*N;float a=N.x<0.?1.:0.,b=N.y<0.?3.:2.,c=N.z<0.?5.:4.;
 return mix(so1(a,q,0.)*w.x+so1(b,q,0.)*w.y+so1(c,q,0.)*w.z,so1(a,q,1.)*w.x+so1(b,q,1.)*w.y+so1(c,q,1.)*w.z,h)*${SO.e.toFixed(4)};}
`,moy=SO.moy.toFixed(4);
const eclaire=(s,plus='0.')=>{s.uniforms.soT={value:soT};s.fragmentShader=SONDE+remplace(s.fragmentShader,'#include <lights_fragment_maps>',`#include <lights_fragment_maps>
 {vec3 Nm=inverseTransformDirection(normal,viewMatrix);float omb=1.-smoothstep(.04,.45,dot(reflectedLight.directDiffuse,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01));irradiance=mix(irradiance,sonde(vWp,Nm)*3.1416+${moy}*3.1416*(${plus}),rOn);}`)};
const remplace=(s,a,b)=>{if(!s.includes(a))throw new Error('rendu : repère absent '+a.slice(0,40));return s.replace(a,b)};
const greffe=(m,cle,f)=>{const o=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=(s,r)=>{o.call(m,s,r);s.uniforms.rOn=on;f(s)};m.customProgramCacheKey=()=>cle+k.call(m);m.needsUpdate=true};

/* ---------- 1. ombres de contact : calculées en demi-taille depuis la profondeur ---------- */
const opt={depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter},A=new THREE.WebGLRenderTarget(4,4,opt),B=new THREE.WebGLRenderTarget(4,4,opt);
const U=post.uniforms,VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const aoM=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tD:U.tD,inv:U.inv,px:U.px,nf:U.nf,pw:U.pw,vitT:{value:vitT}},vertexShader:VS,fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D tD;uniform mat4 inv;uniform vec2 px,nf;uniform float pw;uniform sampler2D vitT;
vec3 pos(vec2 q){vec4 w=inv*vec4(q*2.-1.,texture2D(tD,q).x*2.-1.,1.);return w.xyz/w.w;}
void main(){float d=texture2D(tD,u).x;if(d>.9999){gl_FragColor=vec4(1.,0.,0.,1.);return;}
 float z=nf.x*nf.y/(nf.y-d*(nf.y-nf.x));vec3 P=pos(u);
 vec3 a=pos(u+vec2(px.x,0.))-P,b=P-pos(u-vec2(px.x,0.)),c=pos(u+vec2(0.,px.y))-P,e=P-pos(u-vec2(0.,px.y));
 vec3 n=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(c,c)<dot(e,e)?c:e));
 const float R=1.5;float rp=R/(pw*z),g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;
 for(int i=0;i<16;i++){float k=(float(i)+.5)/16.,an=g+float(i)*2.39996;vec2 q=u+vec2(cos(an),sin(an))*(k*k*rp+1.5)*px;
  vec3 v=pos(q)-P;float l=dot(v,v),f=max(0.,1.-l/(R*R));o+=max(0.,dot(v,n)/sqrt(l+1e-5)-.12)*f*f;}
 vec4 w0=inv*vec4(u*2.-1.,-1.,1.);vec3 E=w0.xyz/w0.w,D=normalize(P-E);float t1=length(P-E),t0=max(0.,(9.-E.y)/D.y),ra=0.,dt_=max(0.,t1-t0)/14.;for(int i=0;i<14;i++){vec3 p=E+D*(t0+(float(i)+g/6.2832)*dt_);ra+=smoothstep(.35,.9,texture2D(vitT,(p.xz+vec2(28.5,16.5)/30.*p.y)/80.+.5).r)*smoothstep(9.,4.,p.y);}ra=clamp(ra*dt_/9.,0.,1.);
 gl_FragColor=vec4(clamp(1.-o/16.*3.8,0.,1.),ra,0.,1.);}`});
const flM=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tA:{value:A.texture},tD:U.tD,nf:U.nf,px:U.px},vertexShader:VS,fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D tA,tD;uniform vec2 px,nf;
float z(vec2 q){float d=texture2D(tD,q).x;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
void main(){float c=z(u),w=0.;vec2 s=vec2(0.);for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 q=u+(vec2(float(i),float(j))+.5)*2.*px;float k=1./(.02+abs(z(q)-c));s+=texture2D(tA,q).rg*k;w+=k;}gl_FragColor=vec4(s/w,0.,1.);}`});
const quad=m=>{const s=new THREE.Scene(),o=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);o.frustumCulled=false;s.add(o);return s},aoS=quad(aoM),flS=quad(flM);
Object.assign(U,{tO:{value:B.texture},rOn:on,rAo:{value:1}});
post.fragmentShader=remplace(remplace(post.fragmentShader,'uniform sampler2D tC,tD;','uniform sampler2D tC,tD,tO;uniform float rOn,rAo;'),'vec3 c=texture2D(tC,u).rgb;',
 'vec3 c=texture2D(tC,u).rgb;{float o=mix(1.,pow(texture2D(tO,u).r,1.6),rOn*rAo*(1.-smoothstep(.6,1.4,max(c.r,max(c.g,c.b)))));c*=mix(vec3(.10,.085,.08),vec3(1.),o);c+=rOn*rAo*texture2D(tO,u).g*vec3(.040,.029,.016);}');
post.fragmentShader=remplace(post.fragmentShader,'c+=max(bl-.62,0.)*.55;',`if(rOn>.5){vec2 k=px*48.;vec3 g=(textureLod(tC,u+k,5.6).rgb+textureLod(tC,u-k,5.6).rgb+textureLod(tC,u+vec2(k.x,-k.y),5.6).rgb+textureLod(tC,u-vec2(k.x,-k.y),5.6).rgb)*.25;c+=max(bl-.62,0.)*.42+max(g-.42,0.)*.30;
  float m=dot(c,vec3(.3,.55,.15));c*=mix(vec3(.90,.98,1.08),vec3(1.05,1.,.92),smoothstep(.02,.45,m));c*=clamp(pow(max(m,.001)/.15,.22),.55,1.25);c=mix(vec3(m),c,1.10);}else c+=max(bl-.62,0.)*.55;`);post.needsUpdate=true;
const rendre=ren.render.bind(ren);
ren.render=(s,c)=>{if(s===psc&&on.value)plan();if(s===psc&&on.value&&U.hq.value>.5){const w=RT.width+1>>1,h=RT.height+1>>1;if(A.width!==w||A.height!==h){A.setSize(w,h);B.setSize(w,h)}
  const t=ren.getRenderTarget();ren.setRenderTarget(A);rendre(aoS,pcam);ren.setRenderTarget(B);rendre(flS,pcam);ren.setRenderTarget(t);U.rAo.value=1}else if(s===psc)U.rAo.value=0;rendre(s,c)};

/* ---------- lecture du terrain : ce qui arrête les tirs est clair et bien détouré, ce qui les laisse passer est sombre, ce qui cache est doré ----------
   plan : distance aux vraies limites de collision, 44 m sur 256 points. rouge = haut, vert = bas, bleu = herbes (0,5 = bord) */
const HAUT=/^(pilier|muret|mur_courbe|idole)/,BAS=/^(dalle_basse|fut_bas|cadre)/,PN=256,PD=new Uint8Array(PN*PN*4),plT=new THREE.DataTexture(PD,PN,PN);plT.minFilter=plT.magFilter=THREE.LinearFilter;
/* le fond (murs, herbes) est calculé une fois ; une idole qui tombe ou se relève ne refait que ses alentours */
let plF='',plI='';const HB=new Uint8Array(PN*PN),loin=(c,x,z)=>{const q=near(c,x,z);return Math.sqrt(q[0]*q[0]+q[1]*q[1])-c.r};
function plan(){const fr=cols.filter(c=>c.frag!==undefined),f=[cols.length,bushes.length,...(cols[0]?cols[0].a:[])].join(),k_=fr.map(c=>c.off?0:1).join('');if(f===plF&&k_===plI)return;
 if(f!==plF){const fx=cols.filter(c=>c.frag===undefined);for(let j=0,k=0,n=0;j<PN;j++)for(let i=0;i<PN;i++,k+=4,n++){const x=(i+.5)/PN*44-22,z=(j+.5)/PN*44-22;let h=2,b=2,e=0;for(const c of fx){const d=loin(c,x,z);if(c.low){if(d<b)b=d}else if(d<h)h=d}
  for(const c of bushes){const X=x-c.x,Z=z-c.z,l=Math.hypot((X*c.c-Z*c.s)/c.rx,(X*c.s+Z*c.c)/c.rz);e=Math.max(e,1-l*.5)}
  PD[k]=HB[n]=Math.max(0,h)*127;PD[k+1]=Math.max(0,b)*127;PD[k+2]=Math.max(0,e)*255;PD[k+3]=255}}
 for(const passe of[0,1])for(const c of fr){if(passe&&c.off)continue;const R=c.r+2,a=v=>Math.max(0,Math.min(PN-1,Math.floor((v+22)/44*PN)));for(let j=a(c.a[1]-R);j<=a(c.a[1]+R);j++)for(let i=a(c.a[0]-R);i<=a(c.a[0]+R);i++){const n=j*PN+i;PD[n*4]=passe?Math.min(PD[n*4],Math.max(0,Math.min(2,loin(c,(i+.5)/PN*44-22,(j+.5)/PN*44-22)))*127):HB[n]}}
 plF=f;plI=k_;plT.needsUpdate=true}

/* hors du champ de vision, le sol reste éteint mais les obstacles et les herbes gardent leur couleur : on prépare son trajet sans rien voir de l'adversaire */
U.plT={value:plT};post.fragmentShader='uniform sampler2D plT;\n'+remplace(post.fragmentShader,'vec3 fo=mix(vec3(g0),c,.8)*.55;',`vec3 fo=mix(vec3(g0),c,.8)*.55;
  if(rOn>.5&&P.y>.3&&max(abs(P.x),abs(P.z))<21.8){vec3 pl=texture2D(plT,(P.xz+22.)/44.).rgb;fc=mix(fc,c*vec3(.66,.72,.76)+vec3(.012,.013,.015),smoothstep(.25,.1,pl.r*2.)*.85);fc=mix(fc,mix(vec3(g0),c,.9)*.80,smoothstep(.40,.48,pl.b)*.9);}`);

/* ---------- 2. usure et reflets ---------- */
for(const n in cuit){const m=cuit[n],mt=DC.mesh[n].mat;if(mt!=='pierre'&&mt!=='fer')continue;m.envMapIntensity=1;
 const cl=HAUT.test(n)?1:BAS.test(n)?2:0;
 greffe(m,'rendu'+mt+cl,s=>{s.fragmentShader=BRUIT+remplace(remplace(s.fragmentShader,'#include <lights_physical_fragment>',`
 {vec3 al=diffuseColor.rgb;float lu=dot(al,vec3(.3,.55,.15)),sa=(al.r-al.b)/max(al.r,.001),n1=rn(vWp*2.3),n2=rn(vWp*11.),us=clamp(n1*.65+n2*.35,0.,1.);
  float haut=smoothstep(.35,.9,inverseTransformDirection(normal,viewMatrix).y);
  ${mt==='fer'?`float br=smoothstep(.35,.7,sa)*smoothstep(.015,.06,lu),poli=smoothstep(.38,.72,us+lu*.6);
  float ro=mix(.72,.24,poli),me=mix(.45,.92,max(br,.4)*poli);al*=mix(vec3(.62,.60,.58),vec3(1.22,1.12,.98),poli);`
  :`float or_=smoothstep(.62,.8,sa)*smoothstep(.08,.2,lu),poli=smoothstep(.45,.8,us*.75+haut*.22+lu*.35);
  float ro=mix(mix(.96,.42,poli),.28,or_),me=or_*.85;al*=mix(.80,1.10,n1)*mix(.90,1.06,n2);al=mix(al,al*vec3(.80,.90,.78),smoothstep(.55,.85,rn(vWp*.9+7.))*.6);`}
  ${cl===1?'al=mix(vec3(dot(al,vec3(.3,.55,.15))),al,.6)*mix(vec3(.60,.60,.64),vec3(1.7,1.63,1.46),haut);':cl===2?'al*=mix(vec3(.26,.28,.32),vec3(.27,.29,.33),haut);':''}
  roughnessFactor=mix(roughnessFactor,ro,rOn);metalnessFactor=mix(metalnessFactor,me,rOn);diffuseColor.rgb=mix(diffuseColor.rgb,al,rOn);}
 #include <lights_physical_fragment>`),'#include <lights_fragment_maps>','#include <lights_fragment_maps>\n#ifdef USE_ENVMAP\niblIrradiance*=.18*rOn;radiance*=rOn;\n#endif')})}
for(const n in MT){const m=MT[n];if(/^(sol|dessus|foule)$/.test(n)||m.isShadowMaterial)continue;greffe(m,cuit[n.slice(2)]?'so':'so_'+n,s=>{if(!s.fragmentShader.includes('uniform float rOn'))s.fragmentShader='uniform float rOn;\n'+s.fragmentShader;eclaire(s,/^ble/.test(n)?'vec3(1.7,1.2,.5)*omb*smoothstep(.3,1.4,vWp.y)':HAUT.test(n.slice(2))?'vec3(1.1,1.1,1.1)*omb*smoothstep(.45,.9,Nm.y)':'0.');if(/^ble/.test(n))s.fragmentShader=remplace(s.fragmentShader,'#include <lights_toon_fragment>','diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.45,.40,.34),vec3(1.75,1.40,.78),smoothstep(.25,1.5,vWp.y)),rOn);\n#include <lights_toon_fragment>');s.fragmentShader=s.fragmentShader.replace(/^([\s\S]*?)(uniform float rOn;)/,(t,a,b)=>b+'\n'+a)})}
/* personnages : leur éclairage suit la lumière du lieu (rebonds, couleur, soleil du vitrail), dans des bornes qui gardent la lisibilité */
const modele0=window.modele;window.modele=id=>{const r=modele0(id),m=r.M.material;greffe(m,'so',s=>{s.uniforms.soT={value:soT};s.fragmentShader='uniform float rOn;\n'+SONDE+remplace(s.fragmentShader,'outgoingLight+=fl;',`{vec3 b_=sonde(vWp,inverseTransformDirection(normal,viewMatrix))/${moy};float l_=dot(b_,vec3(.3,.55,.15));vec3 t_=b_/max(l_,.01);
 outgoingLight*=mix(vec3(1.),clamp(mix(vec3(1.),t_,.7)*(1.02+.22*min(l_,1.6))*mix(.95,1.14,vitrail()),vec3(.90),vec3(1.6)),rOn);}
 outgoingLight+=fl;`)});return r};
/* sol et pourtour : relief tiré de la peinture, éclat du soleil sur la pierre usée, dorures métalliques */
for(const[m,t]of[[MT.sol,2816],[MT.dessus,2304]])greffe(m,'rendu',s=>{s.uniforms.plT={value:plT};const f=s.fragmentShader,i=f.indexOf('gl_FragColor=vec4(a*('),j=f.indexOf(',1.);',i)+5;if(i<0)throw new Error('rendu : sol');
 s.fragmentShader='uniform sampler2D plT;\n'+BRUIT+f.slice(0,j)+`
 if(rOn>.0){const vec3 g_=vec3(.3,.55,.15);float e_=1.5/${t}.;vec3 L_=${LS},V_=normalize(cameraPosition-vWp);
  float hx=sqrt(dot(texture2D(cT,q+vec2(e_,0.)).rgb,g_))-sqrt(dot(texture2D(cT,q-vec2(e_,0.)).rgb,g_)),hz=sqrt(dot(texture2D(cT,q-vec2(0.,e_)).rgb,g_))-sqrt(dot(texture2D(cT,q+vec2(0.,e_)).rgb,g_));
  vec3 N_=normalize(vec3(-hx*1.6,1.,-hz*1.6)),H_=normalize(L_+V_),R_=reflect(-V_,N_);
  float lu=dot(a,g_),sa=(a.r-a.b)/max(a.r,.001),or_=smoothstep(.72,.86,sa)*smoothstep(.10,.22,a.r),us=rn(vWp*.55)*.6+rn(vWp*3.1)*.4,poli=smoothstep(.42,.72,us)*smoothstep(.05,.16,lu);
  float so=vitrail()*getShadowMask(),nh=max(0.,dot(N_,H_)),sp=pow(nh,mix(14.,38.,poli))*mix(.03,.20,poli);
  vec3 ref=mix(vec3(.16,.20,.26),vec3(1.6,1.15,.70),pow(max(0.,dot(R_,L_)),5.)*so);
  gl_FragColor.rgb+=rOn*(sp*so*vec3(2.35,1.98,1.42)*(1.-or_)+mix(a,vec3(dot(a,g_)),.3)*or_*(ref*.75+pow(nh,24.)*so*vec3(2.6,2.1,1.5)+l.b*vec3(1.6,.7,.22)*feuU)*smoothstep(.25,.75,us));gl_FragColor.rgb*=1.-rOn*or_*.38*(1.-smoothstep(.3,.7,us));
  if(max(abs(vWp.x),abs(vWp.z))<21.8){vec3 pl=texture2D(plT,(vWp.xz+22.)/44.).rgb;float dh=pl.r*2.,db=pl.g*2.,he=smoothstep(.47,.56,pl.b);
   float so_=mix(.22,1.,smoothstep(.0,.62,dh))*mix(.62,1.,smoothstep(0.,.3,db))*mix(1.,.42,he);vec3 k_=gl_FragColor.rgb*.90;k_=mix(vec3(dot(k_,g_)),k_,.88);gl_FragColor.rgb=mix(gl_FragColor.rgb,k_*so_,rOn);}}
`+f.slice(j)});
/* l'arène se reflète elle-même : une capture unique, sans les personnages, sous une voûte sombre percée par le vitrail */
function capture(){const v=new THREE.Mesh(new THREE.SphereGeometry(60,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;void main(){vec3 n=normalize(d);float s=dot(n,${LS});vec3 c=mix(vec3(.10,.10,.11),vec3(.20,.26,.34),smoothstep(-.1,.9,n.y));c+=vec3(9.,6.6,4.)*smoothstep(.90,.96,s)+vec3(1.1,.75,.42)*smoothstep(.55,.95,s);gl_FragColor=vec4(c,1.);}`}));
 sc.add(v);const cb=new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType}),cc=new THREE.CubeCamera(.3,90,cb);cc.position.set(0,2.4,0);const o=on.value;on.value=0;const vus=ents.map(e=>[e.m,e.m&&e.m.visible]);for(const[m]of vus)if(m)m.visible=false;
 ren.shadowMap.needsUpdate=true;cc.update(ren,sc);for(const[m,x]of vus)if(m)m.visible=x;on.value=o;sc.remove(v);const g=new THREE.PMREMGenerator(ren),t=g.fromCubemap(cb.texture).texture;g.dispose();cb.dispose();
 for(const n in cuit){const m=cuit[n],mt=DC.mesh[n].mat;if(mt==='pierre'||mt==='fer'){m.envMap=t;m.needsUpdate=true}}}
let pret=false;{const w=()=>aCharger>0?setTimeout(w,100):(capture(),pret=true);setTimeout(w,100)}
return{on:v=>{on.value=v?1:0},get actif(){return on.value},get pret(){return pret},A,B}})();
