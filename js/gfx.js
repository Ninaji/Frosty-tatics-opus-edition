// Motor visual HD-2D: three.js + recortes 2D, luz, particulas e acabamento de tela.
THREE.ColorManagement.enabled=false;
const V3=THREE.Vector3,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,easeOut=t=>1-Math.pow(1-t,3),easeBack=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2),rnd=(a,b)=>a+Math.random()*(b-a);
const Gfx={
  imgs:{},texs:{},t:0,q:2,
  // quando = {canvas} no navegador ou {canvas,context} no teste
  init(o){
    const R=this.r=o.context&&o.webgl1?new THREE.WebGL1Renderer(Object.assign({antialias:false,alpha:false},o)):new THREE.WebGLRenderer(Object.assign({antialias:false,alpha:false,powerPreference:'high-performance'},o));
    R.outputColorSpace=THREE.LinearSRGBColorSpace;R.useLegacyLights=true;R.autoClear=true;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;
    this.gl2=R.capabilities.isWebGL2;this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(30,16/9,.5,140);
    this.ruido=this.tex('t_ruido',1);this.posInit();this.partInit();this.fxInit();
  },
  tex(n,rep){const k=n+(rep?'r':'');if(this.texs[k])return this.texs[k];const t=new THREE.Texture(this.imgs[n]);t.wrapS=t.wrapT=rep?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;t.anisotropy=4;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;return this.texs[k]=t},
  // ---- acabamento: desfoque de maquete, brilho, cor e efeitos ----
  posInit(){
    const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(f,u)=>new THREE.ShaderMaterial({vertexShader:V,fragmentShader:'precision highp float;varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false});
    const U=v=>({value:v});this.tela=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.tela.frustumCulled=false;this.cenaT=new THREE.Scene();this.cenaT.add(this.tela);this.camT=new THREE.Camera();
    this.mClaro=mk('uniform sampler2D a;uniform float k;void main(){vec3 c=texture2D(a,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(k,k+.35,l),1.);}',{a:U(null),k:U(.72)});
    this.mBor=mk('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,v).rgb*.227;c+=(texture2D(a,v+d*1.385).rgb+texture2D(a,v-d*1.385).rgb)*.316;c+=(texture2D(a,v+d*3.23).rgb+texture2D(a,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{a:U(null),d:U(new THREE.Vector2())});
    this.mFim=mk(`uniform sampler2D a,b,g,n;uniform float t,foco,faixa,desf,brilho,sat,con,vin,raio,rebob,croma,gelo,asp,escuro;uniform vec3 tinta,sombra;uniform vec4 flash;uniform vec2 centro;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){vec2 u=v;
 if(rebob>0.){float l=floor(u.y*90.);float j=(h(vec2(l,floor(t*24.)))-.5);u.x+=j*.05*rebob*step(.55,h(vec2(l*.31,floor(t*16.))));u.x+=sin(u.y*9.+t*30.)*.004*rebob;u.y=fract(u.y+rebob*.0);}
 vec3 c;vec2 e=u-centro;
 if(raio>0.){c=vec3(0.);for(int i=0;i<8;i++){float s=1.-raio*float(i)/8.;c+=texture2D(a,centro+e*s).rgb;}c/=8.;}else c=texture2D(a,u).rgb;
 float cr=croma+rebob*.012;if(cr>0.){c.r=mix(c.r,texture2D(a,u+e*cr*2.+vec2(cr,0.)).r,.9);c.b=mix(c.b,texture2D(a,u-e*cr*2.-vec2(cr,0.)).b,.9);}
 float f=smoothstep(faixa,faixa+.34,abs(u.y-foco))*desf;c=mix(c,texture2D(b,u).rgb,f);
 vec3 gl=texture2D(g,u).rgb;c+=gl*brilho*(1.-c*.55);
 float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat*(1.-rebob*.55));c=(c-.5)*con+.5;c=c*tinta+sombra*(1.-l)*(1.-l);
 vec2 q=(v-.5)*vec2(min(asp,1.5),1.);float r=length(q);c*=1.-vin*smoothstep(.35,1.05,r);
 if(gelo>0.){float k=texture2D(n,v*vec2(asp,1.)*1.6).r*.55+texture2D(n,v*vec2(asp,1.)*5.).g*.45;float w=smoothstep(1.02-gelo*.62,1.12-gelo*.5,r*1.15+k*.42);c=mix(c,vec3(.62,.86,1.)*(.55+k*.75),w*.85);}
 c=mix(c,flash.rgb,flash.a);if(rebob>0.)c+=(.06*sin(v.y*700.)+.05*(h(v+t)-.5))*rebob;c*=1.-escuro;
 gl_FragColor=vec4(c,1.);}`,{a:U(null),b:U(null),g:U(null),n:U(this.ruido),t:U(0),foco:U(.45),faixa:U(.16),desf:U(.9),brilho:U(.8),sat:U(1.08),con:U(1.04),vin:U(.5),raio:U(0),rebob:U(0),croma:U(0),gelo:U(0),asp:U(1.78),escuro:U(0),tinta:U(new V3(1,1,1)),sombra:U(new V3(0,0,0)),flash:U(new THREE.Vector4(1,1,1,0)),centro:U(new THREE.Vector2(.5,.5))});
    this.u=this.mFim.uniforms;
  },
  tam(w,h){ // tamanho em pixels reais
    w=Math.max(2,w|0);h=Math.max(2,h|0);if(this.w===w&&this.h===h)return;this.w=w;this.h=h;this.r.setPixelRatio(1);this.r.setSize(w,h,false);
    for(const k of['A','B1','B2','G1','G2'])this[k]&&this[k].dispose();const mk=(d,s)=>new THREE.WebGLRenderTarget(Math.max(2,w/d|0),Math.max(2,h/d|0),{depthBuffer:!!s,samples:s&&this.gl2&&this.q>1?4:0});
    this.A=mk(1,1);this.B1=mk(3);this.B2=mk(3);this.G1=mk(5);this.G2=mk(5);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.u.asp.value=w/h;
  },
  passa(m,alvo){this.tela.material=m;this.r.setRenderTarget(alvo);this.r.render(this.cenaT,this.camT)},
  borra(de,p,q,n,k){let s=de;for(let i=0;i<n;i++){this.mBor.uniforms.a.value=s.texture;this.mBor.uniforms.d.value.set((1+i*.6)*k/p.width,0);this.passa(this.mBor,q);this.mBor.uniforms.a.value=q.texture;this.mBor.uniforms.d.value.set(0,(1+i*.6)*k/p.height);this.passa(this.mBor,p);s=p}},
  desenha(){
    const R=this.r,U=this.u;if(!this.quente)this.aquece();R.setRenderTarget(this.A);R.render(this.scene,this.cam);
    this.borra(this.A,this.B1,this.B2,this.q?2:1,1);this.mClaro.uniforms.a.value=this.A.texture;this.passa(this.mClaro,this.G1);this.borra(this.G1,this.G1,this.G2,this.q?3:2,1.2);
    U.a.value=this.A.texture;U.b.value=this.B1.texture;U.g.value=this.G1.texture;U.t.value=this.t%100;this.passa(this.mFim,null);
  },
  // ---- camera com mola ----
  c:{x:0,y:1,z:0,d:16,yaw:0,pitch:.6,fov:30,rolo:0},g:{x:0,y:1,z:0,d:16,yaw:0,pitch:.6,fov:30,rolo:0},vel:5,treme:0,tremeOn:1,
  foca(o,corta){Object.assign(this.g,o);if(corta)Object.assign(this.c,this.g)},
  bate(f){this.treme=Math.max(this.treme,f)},
  passo(dt){
    this.t+=dt;const k=1-Math.exp(-this.vel*dt),c=this.c,g=this.g;for(const i in g)c[i]+=(g[i]-c[i])*k;
    const fl=this.u.flash.value;if(fl.w>0&&!this.seguraFlash)fl.w=Math.max(0,fl.w-dt*3.2);
    this.treme*=Math.exp(-7*dt);if(this.treme<.004)this.treme=0;const s=this.treme*this.tremeOn,T=this.t*47,sx=Math.sin(T*1.3)*s*.5+Math.sin(T*2.1)*s*.3,sy=Math.cos(T*1.7)*s*.5;
    const C=this.cam,cp=Math.cos(c.pitch),d=c.d*(C.aspect<1.2?Math.min(2.2,1.3/C.aspect):1);C.position.set(c.x+Math.sin(c.yaw)*cp*d+sx,c.y+Math.sin(c.pitch)*d+sy,c.z+Math.cos(c.yaw)*cp*d);C.up.set(Math.sin(c.rolo),Math.cos(c.rolo),0);C.lookAt(c.x+sx*.6,c.y+sy*.6,c.z);if(C.fov!==c.fov){C.fov=c.fov;C.updateProjectionMatrix()}
    // a neblina conta a partir da camera: em pe ela fica mais longe, entao a neblina recua junto
    if(this.neb&&this.scene.fog){const e=Math.max(0,d-c.d),F=this.scene.fog;F.near=this.neb[0]+e;F.far=this.neb[1]+e*1.25;this.nebV.set(F.near,F.far)}
    C.updateMatrixWorld();this.partPasso(dt);this.fxPasso(dt);for(const f of this.anim)f(dt,this.t);
    if(this.sol){this.sol.position.set(c.x+this.solDir.x,this.solDir.y,c.z+this.solDir.z);this.sol.target.position.set(c.x,0,c.z);this.sol.target.updateMatrixWorld()}
  },
  aro:{value:new THREE.Color(.2,.24,.3)},aroX:1,
  anim:[],neb:null,nebV:new THREE.Vector2(18,42),
  projeta(x,y,z){const p=new V3(x,y,z).project(this.cam);return{x:(p.x*.5+.5)*UI.W,y:(.5-p.y*.5)*UI.H,z:p.z}},
  // ---- cena ----
  limpa(){const S=this.scene;for(const o of[...S.children]){S.remove(o);o.traverse(m=>{if(m.geometry&&!m.geometry.fixa)m.geometry.dispose();if(m.material&&!m.material.fixa)(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>this.larga(x))})}this.anim=[];this.sol=null;S.add(this.pMesh[0],this.pMesh[1],this.cacos);this.pLimpa();this.fxs=[];this.quente=0},
  // quando o ultimo material de um programa morre, a placa de video joga o programa fora e compila de novo na vez seguinte: era a engasgada.
  // por isso fica guardado um material de cada programa; o efeito de golpe e aquecido a cada cena, antes do primeiro quadro, porque depende das luzes
  progs:new Map(),fica:new Set(),larga(m){const P=this.r&&this.r.properties&&this.r.properties.get(m).programs;if(P&&P.forEach)P.forEach((p,k)=>{if(!this.progs.has(k)){this.progs.set(k,m);this.fica.add(m)}});if(!m.fixa&&!this.fica.has(m))m.dispose()},
  // a sombra de quem entra depois da cena montada pede um programa por quantidade de luzes; um recorte fora do quadro o prepara e fica guardado
  somb:new Map(),aqueceSombra(){let c=null,n=0;this.scene.traverse(o=>{if(o.isPointLight)n++;else if(!c&&o.castShadow&&o.geometry===GEO_Q&&o.material.map)c=o});if(!c||!this.sol||this.somb.has(n))return;const m=c.material.clone();m.fixa=true;this.somb.set(n,m);const M=new THREE.Mesh(GEO_Q,m);M.castShadow=true;M.position.copy(this.sol.target.position);M.position.y+=11;this.scene.add(M);this.r.render(this.scene,this.cam);this.scene.remove(M)},
  aquece(){if(this.quente||!this.A)return;this.quente=1;const f=this.fxs;this.fxs=[];this.corte(0,0,0);this.onda(0,0,0);this.feixe(new V3(0,0,0),new V3(1,0,0));this.arcoEspada({s:{h:1},px:0,y:0,z:0},{arco:{a0:0,k:0,r:1},a1:90,H:1,mao:()=>[0,0]});if(Bat.on&&Bat.vis)Bat.aquece();
    const R=this.r,a=R.getRenderTarget();for(const x of this.fxs){x.M.visible=true;x.M.frustumCulled=false}R.setRenderTarget(this.A);R.render(this.scene,this.cam);this.aqueceSombra();R.setRenderTarget(a);for(const x of this.fxs){this.scene.remove(x.M);if(!x.M.geometry.fixa)x.M.geometry.dispose();this.larga(x.M.material)}this.fxs=f},
  luz(o){ // ambiente, sol e neblina
    const S=this.scene;S.background=new THREE.Color(o.fundo);this.neb=[o.n0||18,o.n1||42];S.fog=new THREE.Fog(o.neb||o.fundo,...this.neb);this.hemi=new THREE.HemisphereLight(o.ceu,o.chao,o.amb);S.add(this.hemi);
    const L=this.sol=new THREE.DirectionalLight(o.sol,o.solF);this.solDir=new V3(...(o.dir||[-7,13,6]));L.castShadow=true;L.shadow.mapSize.set(this.q>1?2048:1024,this.q>1?2048:1024);const c=L.shadow.camera,e=o.area||13;c.left=-e;c.right=e;c.top=e;c.bottom=-e;c.near=1;c.far=40;L.shadow.bias=-.0012;L.shadow.normalBias=.03;L.shadow.radius=3;S.add(L,L.target);
    const u=this.u,cs=new THREE.Color(o.sol),cc=new THREE.Color(o.ceu);cs.lerp(cc,.45).multiplyScalar(o.aro==null?.34:o.aro);this.aro.value.set(cs.r,cs.g,cs.b);this.aroX=this.solDir.x<0?-1:1;u.tinta.value.set(...(o.tinta||[1,1,1]));u.sombra.value.set(...(o.sombra||[0,0,0]));u.sat.value=o.sat||1.08;u.vin.value=o.vin==null?.5:o.vin;u.brilho.value=o.brilho||.8;u.con.value=o.con||1.04;
  },
  lampada(x,y,z,cor,f,raio,pisca){const l=new THREE.PointLight(cor,f,raio,1.6);l.position.set(x,y,z);this.scene.add(l);if(pisca){const s=Math.random()*9;this.anim.push((dt,t)=>{l.intensity=f*(1+.12*Math.sin(t*9+s)+.08*Math.sin(t*23+s*2))})}return l},
};
// ---- recorte 2D na cena 3D ----
const GEO_Q=new THREE.PlaneGeometry(1,1);GEO_Q.translate(0,.5,0);GEO_Q.fixa=true;{const n=GEO_Q.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,.55,.835)}
const ESTICA=1.1;
// pixel art: cada pixel da folha sai inteiro e nitido na tela, com a borda suavizada em um pixel de tela
const PIXUV='uniform vec3 uP,uB;uniform vec4 uQ;vec2 pux(vec2 u){vec2 p=u*uP.xy,b=floor(p+.5),f=max(fwidth(p),1e-4);return(b+clamp((p-b)/f,-.5,.5)/uP.z)/uP.xy;}\n';
class Recorte{
  // nome da folha, altura em unidades de UMA celula inteira
  constructor(nome,h,o={}){
    const bo=this.bo=o.boneco||null;this.hc=h;if(bo)h*=bo.H/bo.D.h;const A=bo?{cw:bo.W,ch:bo.H,cols:1,rows:1,pix:1}:ATLAS[nome];this.A=A;this.nome=nome;this.h=h;this.o=o;const t=this.t=bo?bo.t:Gfx.tex(nome).clone();const gl=!!o.glifo;const pix=A.pix||0;t.generateMipmaps=!pix;if(pix)t.minFilter=t.magFilter=THREE.LinearFilter;t.repeat.set(1/A.cols,1/A.rows);t.needsUpdate=true;
    const U=this.U={uF:{value:new THREE.Vector4(1,1,1,0)},uG:{value:0},uT:{value:0},uD:{value:0},uR:{value:Gfx.ruido},uL:{value:0},uM:{value:o.glifo?bo?bo.tm:Gfx.tex(o.glifo):null},uJ:{value:o.janela||0},uB:Gfx.aro,uQ:{value:new THREE.Vector4()},uS:{value:0},uP:{value:pix?new THREE.Vector3(A.cw*A.cols/pix,A.ch*A.rows/pix,pix):null}};if(pix&&o.glifo&&!bo){const g=U.uM.value;if(g.generateMipmaps){g.generateMipmaps=false;g.minFilter=g.magFilter=THREE.LinearFilter;g.needsUpdate=true}}
    const M=this.m=new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:o.corte||.3,side:THREE.DoubleSide,color:o.tint||0xffffff,emissive:o.emis||0,fog:o.fog!==false});
    M.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+(pix?PIXUV:'')+'uniform vec4 uF;uniform float uG,uT,uD,uJ;uniform sampler2D uR;'+(gl?'uniform float uL,uS;uniform sampler2D uM;':'')).replace('#include <map_fragment>',`${pix?'vec2 vPx=pux(vMapUv);diffuseColor*=texture2D(map,vPx);diffuseColor.rgb*=mix(.8,1.03,smoothstep(0.,.5,fract(vMapUv.y*uQ.z)));':'#include <map_fragment>'}
 if(uD>0.){float n=texture2D(uR,vMapUv*vec2(3.,2.)).r;if(n<uD*1.05)discard;diffuseColor.rgb=mix(vec3(.75,.55,1.)*2.,diffuseColor.rgb,smoothstep(uD,uD+.12,n));}`).replace('#include <fog_fragment>',`if(uG>0.){float l=dot(gl_FragColor.rgb,vec3(.3,.6,.1));float n=texture2D(uR,vMapUv*vec2(4.,3.)).g;vec3 c=mix(vec3(.10,.30,.62),vec3(.82,.97,1.),clamp(l*1.25+n*.35-.05,0.,1.));gl_FragColor.rgb=mix(gl_FragColor.rgb,c,uG*step(n*.9,uG));}
 ${pix?'float ar=1.-texture2D(map,pux(vMapUv+uQ.xy)).a;gl_FragColor.rgb+=uB*ar*(1.-uG*.6);':''}
 if(uJ>0.){vec3 q=texture2D(map,${pix?'pux(vMapUv)':'vMapUv'}).rgb;gl_FragColor.rgb=mix(gl_FragColor.rgb,q*1.12,uJ*max(smoothstep(.72,.92,q.r)*smoothstep(.2,.42,q.r-q.b),smoothstep(.86,.95,min(q.r,q.g))*step(q.b,q.r)));}
 gl_FragColor.rgb=mix(gl_FragColor.rgb,uF.rgb,uF.a);
 ${gl?'if(uL>0.){vec3 k=texture2D(uM,'+(pix?'vPx':'vMapUv')+').rgb;float on=smoothstep(k.g-.05,k.g+.05,uL*1.12-.02);float p=.82+.18*sin(uS*2.2-k.g*7.);gl_FragColor.rgb+=(vec3(1.,.78,.32)*k.r*1.15+vec3(.55,.32,.08)*k.b*.8)*on*p*(1.-uG*.7);}':''}
#include <fog_fragment>`)};if(pix)M.extensions={derivatives:true};M.customProgramCacheKey=()=>(gl?'recorteL':'recorte')+(pix?'P':'');
    this.mesh=new THREE.Mesh(GEO_Q,M);this.mesh.castShadow=o.sombra!==false;this.g=new THREE.Group();this.g.add(this.mesh);this.w=h*A.cw/A.ch;this.flip=!!o.flip;this.sx=1;this.sy=1;this.q=0;this.quadro(0);
    if(o.mancha!==0){const r=o.mancha||this.w*(A.mag||1)*.3,b=this.b=new THREE.Mesh(Gfx.geoMancha,Gfx.matMancha);b.scale.set(r,r*.55,1);b.rotation.x=-Math.PI/2;b.position.y=.015;b.renderOrder=-1;this.g.add(b)}
    Gfx.scene.add(this.g);this.esc();
  }
  quadro(i){this.q=i;const A=this.A,px=A.pix||0;if(px){const s=Gfx.aroX*(this.flip?-1:1);this.U.uQ.value.set(1.6*s*px/(A.cw*A.cols),1.6*px/(A.ch*A.rows),A.rows,0)}if(this.bo){const t=this.t;t.repeat.x=this.flip?-1:1;t.offset.x=this.flip?1:0;this.bo.pose(i);return}const c=i%A.cols,r=Math.floor(i/A.cols),t=this.t;if(this.flip){t.repeat.x=-1/A.cols;t.offset.x=(c+1)/A.cols}else{t.repeat.x=1/A.cols;t.offset.x=c/A.cols}t.offset.y=1-(r+1)/A.rows}
  esc(){this.mesh.scale.set(this.w*this.sx,this.h*this.sy*ESTICA,1)}
  pos(x,y,z){this.g.position.set(x,0,z);this.mesh.position.y=y;return this}
  get x(){return this.g.position.x}get z(){return this.g.position.z}get y(){return this.mesh.position.y}
  luz(v){this.U.uL.value=v;this.U.uS.value=Gfx.t%62.8}
  flash(r,g,b,a){this.U.uF.value.set(r,g,b,a)}
  some(){Gfx.scene.remove(this.g);this.m.dispose();if(this.bo)this.bo.some();else this.t.dispose()}
}
// ---- particulas em um so lote ----
const PMAX=1100,PF={ponto:0,brilho:1,floco:2,caco:3,fumaca:4,anel:5,folha:6,pena:7,estrela:8,risco:9};
Object.assign(Gfx,{
  partInit(){
    const c=Plat.makeCanvas(640,64),x=c.getContext('2d'),S=64;x.fillStyle=x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';const at=(i,f)=>{x.save();x.translate(i*S+32,32);f();x.restore()},gr=(r,a)=>{const g=x.createRadialGradient(0,0,0,0,0,r);a.forEach(([p,o])=>g.addColorStop(p,`rgba(255,255,255,${o})`));x.fillStyle=g;x.fillRect(-32,-32,64,64)};
    at(0,()=>gr(28,[[0,1],[.4,.8],[1,0]]));at(1,()=>gr(30,[[0,1],[.12,.85],[.35,.22],[1,0]]));
    at(2,()=>{x.lineWidth=4;for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-25);x.moveTo(-7,-20);x.lineTo(0,-13);x.lineTo(7,-20);x.stroke()}});
    at(3,()=>{x.beginPath();x.moveTo(-6,26);x.lineTo(-13,-4);x.lineTo(3,-28);x.lineTo(13,2);x.closePath();x.globalAlpha=.75;x.fill();x.globalAlpha=1;x.beginPath();x.moveTo(-6,26);x.lineTo(1,-2);x.lineTo(3,-28);x.lineTo(13,2);x.closePath();x.fill()});
    at(4,()=>{for(let i=0;i<7;i++){x.save();x.translate(Math.cos(i*2.4)*9,Math.sin(i*2.4)*9);x.globalAlpha=.4;gr(18,[[0,.8],[.6,.4],[1,0]]);x.restore()}});
    at(5,()=>{x.lineWidth=5;x.beginPath();x.arc(0,0,24,0,7);x.stroke()});
    at(6,()=>{x.beginPath();x.moveTo(0,-24);x.quadraticCurveTo(20,-6,0,24);x.quadraticCurveTo(-20,-6,0,-24);x.fill()});
    at(7,()=>{x.beginPath();x.moveTo(0,-28);x.quadraticCurveTo(15,-10,6,16);x.lineTo(0,28);x.lineTo(-3,14);x.quadraticCurveTo(-13,-6,0,-28);x.fill()});
    at(8,()=>{x.beginPath();for(let i=0;i<8;i++){const r=i%2?5:29,a=i*Math.PI/4;x.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}x.fill()});
    at(9,()=>{const g=x.createLinearGradient(0,-31,0,31);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,0,5,31,0,0,7);x.fill()});
    const T=new THREE.Texture(c);T.needsUpdate=true;this.pTex=T;this.ps=[[],[]];this.pMesh=[0,1].map(k=>{const g=new THREE.BufferGeometry(),A=(n,s)=>{const a=new THREE.BufferAttribute(new Float32Array(PMAX*4*s),s);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a)};A('position',3);A('uv',2);A('color',4);const ix=new Uint16Array(PMAX*6);for(let i=0;i<PMAX;i++)ix.set([0,1,2,0,2,3].map(v=>v+i*4),i*6);g.setIndex(new THREE.BufferAttribute(ix,1));g.fixa=true;
      const m=new THREE.MeshBasicMaterial({map:T,vertexColors:true,transparent:true,depthWrite:false,blending:k?THREE.NormalBlending:THREE.AdditiveBlending,fog:false,side:THREE.DoubleSide});m.fixa=true;const M=new THREE.Mesh(g,m);M.frustumCulled=false;M.renderOrder=5+k*-1;return M});
    // mancha de contato
    const s=Plat.makeCanvas(64,64),y=s.getContext('2d'),gg=y.createRadialGradient(32,32,2,32,32,31);gg.addColorStop(0,'rgba(4,6,20,.62)');gg.addColorStop(.55,'rgba(4,6,20,.36)');gg.addColorStop(1,'rgba(4,6,20,0)');y.fillStyle=gg;y.fillRect(0,0,64,64);const mt=new THREE.Texture(s);mt.needsUpdate=true;this.matMancha=new THREE.MeshBasicMaterial({map:mt,transparent:true,depthWrite:false,fog:true});this.matMancha.fixa=true;this.geoMancha=new THREE.PlaneGeometry(2,2);this.geoMancha.fixa=true;
  },
  // o: x,y,z,vx,vy,vz,g(ravidade),arr(asto),s(tamanho),s1,cor,a,vida,rot,vr,tipo,normal,est(ica)
  p(o){const L=this.ps[o.normal?1:0];if(L.length>=PMAX)L.shift();const c=o.cor==null?[1,1,1]:Array.isArray(o.cor)?o.cor:[(o.cor>>16&255)/255,(o.cor>>8&255)/255,(o.cor&255)/255];
    L.push({x:o.x,y:o.y,z:o.z,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,g:o.g||0,k:o.arr||0,s:o.s||.2,s1:o.s1==null?0:o.s1,c,a:o.a==null?1:o.a,v:o.vida||.6,t:-(o.atraso||0),r:o.rot==null?Math.random()*6.3:o.rot,vr:o.vr||0,f:PF[o.tipo||'ponto'],e:o.est||0,ond:o.ond||0,solo:o.solo})},
  pLimpa(){this.ps[0].length=this.ps[1].length=0},
  partPasso(dt){
    const m=this.cam.matrixWorld.elements,rx=m[0],ry=m[1],rz=m[2],ux=m[4],uy=m[5],uz=m[6];
    for(let k=0;k<2;k++){const L=this.ps[k],g=this.pMesh[k].geometry,P=g.attributes.position.array,T=g.attributes.uv.array,C=g.attributes.color.array;let n=0,w=0;
      for(let i=0;i<L.length;i++){const p=L[i];p.t+=dt;if(p.t>=p.v)continue;L[w++]=p;if(p.t<0)continue;const d=Math.exp(-p.k*dt);p.vx*=d;p.vy*=d;p.vz*=d;p.vy-=p.g*dt;p.x+=p.vx*dt+(p.ond?Math.sin(p.t*2.2+p.r)*p.ond*dt:0);p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.solo&&p.y<.04){p.y=.04;p.vy*=-.35;p.vx*=.6;p.vz*=.6}p.r+=p.vr*dt;
        const u=p.t/p.v,s=lerp(p.s,p.s1,u)*.5,al=p.a*(u<.12?u/.12:1-Math.pow((u-.12)/.88,2));let c=Math.cos(p.r),q=Math.sin(p.r),ex=s,ey=s;
        if(p.e){const sx=p.vx*rx+p.vy*ry+p.vz*rz,sy=p.vx*ux+p.vy*uy+p.vz*uz,v=Math.hypot(sx,sy)||1;c=sy/v;q=-sx/v;ey=s*(1+v*p.e)}
        const ax=(rx*c+ux*q)*ex,ay=(ry*c+uy*q)*ex,az=(rz*c+uz*q)*ex,bx=(ux*c-rx*q)*ey,by=(uy*c-ry*q)*ey,bz=(uz*c-rz*q)*ey,o=n*12;
        P[o]=p.x-ax-bx;P[o+1]=p.y-ay-by;P[o+2]=p.z-az-bz;P[o+3]=p.x+ax-bx;P[o+4]=p.y+ay-by;P[o+5]=p.z+az-bz;P[o+6]=p.x+ax+bx;P[o+7]=p.y+ay+by;P[o+8]=p.z+az+bz;P[o+9]=p.x-ax+bx;P[o+10]=p.y-ay+by;P[o+11]=p.z-az+bz;
        const u0=p.f/10+.002,u1=(p.f+1)/10-.002,h=n*8;T[h]=u0;T[h+1]=0;T[h+2]=u1;T[h+3]=0;T[h+4]=u1;T[h+5]=1;T[h+6]=u0;T[h+7]=1;for(let j=0;j<4;j++){const z=n*16+j*4;C[z]=p.c[0];C[z+1]=p.c[1];C[z+2]=p.c[2];C[z+3]=al}n++}
      L.length=w;g.setDrawRange(0,n*6);for(const a of['position','uv','color'])g.attributes[a].needsUpdate=true}
  },
  // ---- cacos de gelo 3D, cortes, ondas ----
  fxs:[],
  fxInit(){
    const g=new THREE.OctahedronGeometry(1,0);g.scale(.5,1,.32);g.fixa=true;const m=new THREE.MeshLambertMaterial({color:0xbfeaff,emissive:0x3f8fd0,transparent:true,opacity:.92,flatShading:true});m.fixa=true;const C=this.cacos=new THREE.InstancedMesh(g,m,160);C.frustumCulled=false;C.count=0;this.cs=[];this.geoCristal=g;
    // corte: faixa em arco
    const n=36,pos=[],uv=[],ix=[];for(let i=0;i<=n;i++){const a=-1.25+2.5*i/n;for(const r of[.45,1]){pos.push(Math.sin(a)*r,Math.cos(a)*r,0);uv.push(i/n,r>.5?1:0)}}for(let i=0;i<n;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}
    const q=this.geoCorte=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));q.setIndex(ix);q.fixa=true;
  },
  caco(x,y,z,n,f=1,cor){for(let i=0;i<n;i++){if(this.cs.length>=160)this.cs.shift();const a=Math.random()*6.3,v=rnd(1.5,6)*f;this.cs.push({x:x+rnd(-.4,.4),y:y+rnd(-.6,.7),z:z+rnd(-.2,.3),vx:Math.cos(a)*v,vy:rnd(1.5,7)*f,vz:Math.sin(a)*v*.6+1,s:rnd(.07,.26),rx:rnd(0,6),ry:rnd(0,6),wx:rnd(-9,9),wy:rnd(-9,9),t:0,v:rnd(.9,1.7)})}if(cor)this.cacos.material.color.set(cor);else this.cacos.material.color.set(0xbfeaff)},
  corte(x,y,z,o={}){ // o: r, rot, cor, dur, inv, borda
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,blending:o.escuro?THREE.NormalBlending:THREE.AdditiveBlending,uniforms:{p:{value:0},c:{value:new THREE.Color(o.cor||0x9fe0ff)},c2:{value:new THREE.Color(o.borda||0xffffff)},n:{value:this.ruido},i:{value:o.inv?1:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;uniform float p,i;uniform vec3 c,c2;uniform sampler2D n;void main(){float x=mix(v.x,1.-v.x,i);float h=p*1.7;float a=smoothstep(h,h-.04,x)*smoothstep(h-.75,h-.05,x);float k=texture2D(n,vec2(x*1.2-p*.6,v.y*.9)).g;a*=smoothstep(0.,.55,v.y)*(.35+k)*smoothstep(1.,.93,v.y);a*=smoothstep(1.,.7,p);float e=smoothstep(.72,.95,v.y)*smoothstep(h-.35,h,x);gl_FragColor=vec4(mix(c,c2,clamp(e+k*.3,0.,1.)),clamp(a*1.7,0.,1.));}'});
    const M=new THREE.Mesh(this.geoCorte,m);M.position.set(x,y,z);const r=o.r||1.6;M.scale.set(r*(o.ach||1),r,1);M.renderOrder=8;M.userData.rot=o.rot||0;this.scene.add(M);this.fxs.push({M,t:0,d:o.dur||.32,f:(u)=>{m.uniforms.p.value=u;M.quaternion.copy(this.cam.quaternion);M.rotateZ(M.userData.rot);M.scale.set(r*(o.ach||1)*(1+u*.18),r*(1+u*.18),1)}});
  },
  // rastro liso da greatsword: um arco com centro na mao, que segue a lamina e se apaga
  arcoEspada(v,bo){
    const a0=(bo.arco.a0+6)*Math.PI/180,a1=(bo.a1-4)*Math.PI/180,n=30,pos=[],uv=[],ix=[];for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);for(const r of[.46,1]){pos.push(Math.cos(a)*r,-Math.sin(a)*r,0);uv.push(i/n,r>.5?1:0)}}for(let i=0;i<n;i++){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}
    const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));q.setIndex(ix);
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{k:{value:0},f:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;uniform float k,f;void main(){float d=k-v.x;float a=step(0.,d)*pow(max(0.,1.-d),1.5);float w=1.-.62*pow(max(0.,1.-d),.8);float q=smoothstep(w,1.,v.y)*smoothstep(1.,.97,v.y);q*=a*f;gl_FragColor=vec4(vec3(.34,.74,1.)*q+vec3(.6,.26,.06)*q*q*q,q);}'});
    const M=new THREE.Mesh(q,m),U=v.s.h/bo.H,R=bo.arco.r*U;M.renderOrder=7;this.scene.add(M);const poe=()=>{const h=bo.mao();M.position.set(v.px+h[0]*U,v.y+h[1]*U*ESTICA,v.z+.06);M.scale.set(R,R*ESTICA,1)};poe();
    this.fxs.push({M,t:0,d:.42,f:u=>{m.uniforms.k.value=u<.36&&bo.arco?Math.max(0,bo.arco.k-.06):1;m.uniforms.f.value=Math.min(1,(1-u)*1.7);poe()}});return M},
  onda(x,y,z,o={}){ // anel que abre; o.chao deita
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:!!o.chao,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{p:{value:0},c:{value:new THREE.Color(o.cor||0xbfeaff)},n:{value:this.ruido}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;uniform float p;uniform vec3 c;uniform sampler2D n;void main(){float r=length(v),a=atan(v.y,v.x);float k=texture2D(n,vec2(a*.6,r*.4-p)).g;float w=.05+.2*(1.-p);float b=smoothstep(w,0.,abs(r-p*.92))*(.5+k*.9)+smoothstep(p*.9,0.,r)*.12*(1.-p);gl_FragColor=vec4(c,b*(1.-p)*(1.-p)*1.6);}'});
    const M=new THREE.Mesh(this.geoMancha,m);M.position.set(x,y,z);const r=o.r||2;M.scale.set(r,r,1);if(o.chao)M.rotation.x=-Math.PI/2;M.renderOrder=7;this.scene.add(M);this.fxs.push({M,t:-(o.atraso||0),d:o.dur||.45,f:u=>{m.uniforms.p.value=1-Math.pow(1-u,2.4);if(!o.chao)M.quaternion.copy(this.cam.quaternion)}});M.visible=!o.atraso;
  },
  feixe(a,b,o={}){ // raio de luz entre dois pontos
    const L=a.distanceTo(b),m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{p:{value:0},t:{value:0},c:{value:new THREE.Color(o.cor||0xc080ff)},n:{value:this.ruido}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;uniform float p,t;uniform vec3 c;uniform sampler2D n;void main(){float y=abs(v.y*2.-1.);float k=texture2D(n,vec2(v.x*2.-t*3.,v.y*.4)).g;float w=(1.-p)*(.55+k*.5);float a=smoothstep(w,w*.2,y);float q=smoothstep(w*.4,0.,y);a*=smoothstep(v.x-.02,v.x+.05,p*8.);gl_FragColor=vec4(mix(c,vec3(1.),q),a);}'});
    const M=new THREE.Mesh(this.geoMancha,m);M.position.copy(a).lerp(b,.5);M.renderOrder=8;this.scene.add(M);const dir=b.clone().sub(a).normalize();this.fxs.push({M,t:0,d:o.dur||.4,f:u=>{m.uniforms.p.value=u;m.uniforms.t.value=this.t;const z=this.cam.position.clone().sub(M.position).normalize(),y=z.clone().cross(dir).normalize();z.copy(dir).cross(y);const B=new THREE.Matrix4().makeBasis(dir,y,z);M.quaternion.setFromRotationMatrix(B);M.scale.set(L/2,(o.larg||.6),1)}});
  },
  fxPasso(dt){
    for(let i=this.fxs.length-1;i>=0;i--){const f=this.fxs[i];f.t+=dt;if(f.t<0)continue;f.M.visible=true;if(f.t>=f.d){this.scene.remove(f.M);if(!f.M.geometry.fixa)f.M.geometry.dispose();this.larga(f.M.material);this.fxs.splice(i,1)}else f.f(f.t/f.d)}
    const C=this.cacos,D=this._d||(this._d=new THREE.Object3D());let n=0;for(let i=this.cs.length-1;i>=0;i--){const c=this.cs[i];c.t+=dt;if(c.t>c.v){this.cs.splice(i,1);continue}c.vy-=17*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;if(c.y<.08){c.y=.08;c.vy*=-.42;c.vx*=.65;c.vz*=.65;c.wx*=.6;c.wy*=.6}c.rx+=c.wx*dt;c.ry+=c.wy*dt;D.position.set(c.x,c.y,c.z);D.rotation.set(c.rx,c.ry,0);const s=c.s*Math.min(1,(c.v-c.t)*3);D.scale.set(s,s,s);D.updateMatrix();C.setMatrixAt(n++,D.matrix)}C.count=n;C.instanceMatrix.needsUpdate=true;
  },
  // ---- receitas de efeito ----
  neveFina(x,y,z,n,cor=0xcfeeff,f=1){for(let i=0;i<n;i++){const a=Math.random()*6.3,v=rnd(.6,3.4)*f;this.p({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.6,vz:rnd(-.6,1.2),g:1.6,arr:2.4,s:rnd(.12,.34),s1:.02,cor,vida:rnd(.5,1.1),tipo:Math.random()<.6?'floco':'brilho',vr:rnd(-4,4)})}},
  faisca(x,y,z,n,cor=0xffd890,f=1){for(let i=0;i<n;i++){const a=Math.random()*6.3,v=rnd(3,10)*f;this.p({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(-1,2),g:9,arr:3.2,s:rnd(.05,.12),s1:.01,cor,vida:rnd(.22,.5),tipo:'risco',est:.45})}},
  poeira(x,z,n,cor=0xdfe9f5,f=1){for(let i=0;i<n;i++){const a=Math.random()*6.3;this.p({x:x+Math.cos(a)*.2,y:.12,z:z+Math.sin(a)*.15,vx:Math.cos(a)*rnd(.5,2)*f,vy:rnd(.2,.8),vz:Math.sin(a)*rnd(.2,1)*f,arr:3,s:rnd(.2,.45),s1:rnd(.5,.9),cor,a:.4,vida:rnd(.4,.8),tipo:'fumaca',normal:1})}},
  penas(x,y,z,n,branca,f=1){for(let i=0;i<n;i++){const a=Math.random()*6.3;this.p({x:x+rnd(-.5,.5),y:y+rnd(-.4,.6),z:z+.1,vx:Math.cos(a)*rnd(.5,2.6)*f,vy:rnd(.4,3)*f,vz:rnd(0,.8),g:1.1,arr:1.8,ond:1,s:rnd(.2,.36),s1:.12,cor:branca?0xffffff:0x2a1c4a,a:.95,vida:rnd(.9,1.8),tipo:'pena',vr:rnd(-3,3),normal:1});}},
});
