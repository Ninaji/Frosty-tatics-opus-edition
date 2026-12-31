// Quem espera a Frosty tem de ser visto antes: a camera se inclina para o elite, para o chefe e para a saida mais perto,
// o elite da sinal de longe (passos, vapor, luz), e a grade que abre mostra o que ficou do outro lado.
const AVISO={ // por luta: cor da luz, som do passo, tom, intervalo, tremor, o que solta no ar
  aE:{cor:0xffb060,som:'forja',tom:.7,per:1.5,tre:.03,ar:'faisca'},bE:{cor:0xa8f050,som:'pancada',tom:.8,per:1.4,tre:.06,ar:'bolha'},cE:{cor:0xbfe4ff,som:'pancada',tom:.62,per:1.3,tre:.1,ar:'neve'},
  dE:{cor:0xffd070,som:'pancada',tom:.7,per:1.5,tre:.08,ar:'poeira'},eE:{cor:0xff8a3c,som:'pancada',tom:.5,per:1.15,tre:.13,ar:'vapor',grito:'chefe'},fE:{cor:0xb070ff,som:'penumbra',tom:.7,per:2.2,tre:.03,ar:'umbra'},
  hE:{cor:0x90c0ff,som:'pancada',tom:.56,per:1.4,tre:.11,ar:'fogo'},iE:{cor:0xffd890,som:'forja',tom:.55,per:1.6,tre:.05,ar:'umbra'}};
Object.assign(Campo,{
  // o que merece ser visto: elite vivo, gatilho de chefe e saida
  alvosCam(){const L=[];for(const e of this.ents){if(e.fora||e.esp>0)continue;if(e.t==='luta'&&(e.antes||e.D.chefe))L.push([e,17,2.2]);else if(e.t==='saida'&&!e.quieta)L.push([e,12.5,.8]);else if(e.t==='gatilho'&&/_$|M$/.test(e.id||'')&&!(e.w>6&&e.h>6))L.push([e,13,.9])}return L},
  inclina(u,l,corta){const S=this.lk||(this.lk={x:0,z:0,d:0,id:null}),R=UI.retrato;if(S.id!==this.id){S.x=S.z=S.d=0;S.id=this.id;corta=true}let ax=0,az=0,ad=0;
    if(!this.camO){let m=null,p=0;for(const[e,r,k]of this.alvosCam()){const d=Math.hypot(e.x-u.x,e.z-u.z),w=clamp((r-d)/4,0,1);if(w<=0)continue;const q=k*w/(1+d*.12);if(q>p){p=q;m=[e,w]}}
      if(m){const[e,w]=m,A=Gfx.cam.aspect,D=R?11*Math.min(2.2,1.3/A):14.5,ad0=R?clamp((Math.abs(e.x-u.x)-3.4)*1.5,0,4.6)/11:0,hx=D*(1+ad0)*.268*A,cx=clamp(u.x,Math.min(l[0],this.w/2),Math.max(l[1],this.w/2)),cz=clamp(u.z,l[2],Math.max(l[2],l[3])),dx=e.x-cx,dz=e.z-cz,mg=R?1.1:2.2,
        // o bastante para o alvo caber com folga, sem tirar a Frosty da tela
        ix=Math.sign(dx)*Math.max(0,Math.abs(dx)-(hx-mg-.6)),ux=u.x-cx;let gx=clamp(ix,ux-hx*(R?.8:.66),ux+hx*(R?.8:.66));const gz=dz>0?clamp(dz-(R?5.4:1.6),0,(R?6:5.2)):-clamp(-dz-(R?7:4.6),0,3);{const sd=e.t==='saida';ax=gx*w*(sd?.8:1);az=(sd?clamp(gz,-2,2.8):gz)*w}ad=w*(R?clamp((Math.abs(dx)-3.4)*1.5,0,4.6):clamp((Math.abs(dx)-8)*.5+Math.max(0,Math.abs(dz)-4)*.5,0,2))}}
    const k=corta?1:1-Math.exp(-(this.dtc||.016)*4);S.x+=(ax-S.x)*k;S.z+=(az-S.z)*k;S.d+=(ad-S.d)*k;return S},
  // a luz que ele joga no chao, para o desenho dele ficar com as cores dele
  pocaLuz(e,cor){const c=Plat.makeCanvas(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.8)');g.addColorStop(.5,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const m=new THREE.Mesh(new THREE.PlaneGeometry(e.s.h*2.1,e.s.h*1.35),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:cor,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.rotation.x=-Math.PI/2;m.renderOrder=1;Gfx.scene.add(m);return m},
  // luz quente saindo do caminho: diz "da para ir por aqui" sem texto
  clarao(e){const w=Math.min(3.4,Math.max(1.2,e.w||1)),h=Math.min(3.4,Math.max(1,e.h||1)),c=Plat.makeCanvas(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,226,160,.85)');g.addColorStop(.45,'rgba(255,206,120,.34)');g.addColorStop(1,'rgba(255,190,100,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w*2.1,h*2.1),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.rotation.x=-Math.PI/2;m.position.set(e.x,.05,e.z);m.renderOrder=1;Gfx.scene.add(m);
    let k=0;Gfx.anim.push(dt=>{k+=dt;m.material.opacity=.62+.2*Math.sin(k*2.2)});Cena.luzes.push({x:e.x,y:1,z:e.z,cor:0xffd890,f:.9,r:4.4})},
  arDe(e,n=1,forte){const A=AVISO[e.luta];if(!A)return;const y=this.alt?this.alt(e.x,e.z):0,h=e.s.h||2,T={faisca:()=>({y:y+.1,vx:rnd(-1.4,1.4),vy:rnd(1,2.6),g:5,s:.1,cor:0xffc070,vida:.5,tipo:'ponto'}),bolha:()=>({y:y+.1,vy:rnd(.6,1.3),s:rnd(.12,.26),s1:.05,cor:0xb8f060,a:.8,vida:1.1,tipo:'ponto'}),neve:()=>({y:y+rnd(.2,h),vx:rnd(-1,1),vy:rnd(-.3,.5),s:rnd(.1,.3),cor:0xf0f8ff,a:.85,vida:1.2,tipo:'ponto',normal:1}),poeira:()=>({y:y+.1,vx:rnd(-.8,.8),vy:rnd(.2,.9),s:rnd(.3,.6),s1:.9,cor:0xe0b880,a:.45,vida:1.2,tipo:'fumaca',normal:1}),
      vapor:()=>({y:y+h*rnd(.55,.95),vx:rnd(-.5,.9),vy:rnd(1,2.4),s:rnd(.4,.7),s1:1.5,cor:0xfff0e4,a:.6,vida:rnd(1,1.8),tipo:'fumaca',normal:1}),umbra:()=>({y:y+rnd(.1,h*.8),vy:rnd(.3,1),s:rnd(.16,.36),s1:.04,cor:0xb080ff,a:.85,vida:1.2,tipo:'brilho'}),fogo:()=>({y:y+rnd(.2,h),vy:rnd(.5,1.4),s:rnd(.2,.42),s1:.04,cor:0x80c8ff,a:.9,vida:.9,tipo:'brilho'})}[A.ar];
    for(let i=0;i<n;i++)Gfx.p(Object.assign({x:e.x+rnd(-.7,.7)*(forte?1.6:1),z:e.z+rnd(0,.4)},T()));if(A.ar==='vapor'&&(forte||Math.random()<.35))for(let i=0;i<(forte?9:2);i++)Gfx.p({x:e.x+rnd(-.6,.2),y:y+h*.55,z:e.z+.3,vx:rnd(-3,1),vy:rnd(.6,3),g:6,s:rnd(.08,.2),cor:0xffa040,vida:.6,tipo:'ponto'})},
  presenca(dt,livre){const u=this.eu;for(const e of this.ents){if(e.t!=='luta'||!e.antes&&!e.D.chefe||e.fora)continue;const A=AVISO[e.luta];if(!A)continue;const d=Math.hypot(e.x-u.x,e.z-u.z);if(!e.lz){e.lz={x:e.x,y:1,z:e.z-.35,cor:A.cor,f:A.ar==='neve'?.55:.9,r:5,prio:1};Cena.luzes.push(e.lz);if(A.ar!=='neve')e.poca=this.pocaLuz(e,A.cor)}if(e.poca){const m=e.poca;m.position.set(e.x,(this.alt?this.alt(e.x,e.z):0)+.04,e.z+.25);m.material.opacity=.5+.14*Math.sin(Gfx.t*3.1+e.ox)}e.lz.x=e.x;e.lz.z=e.z-.35;e.lz.y=(this.alt?this.alt(e.x,e.z):0)+1;if(d>17)continue;
      e.arK=(e.arK||0)+dt;if(e.arK>.16){e.arK=0;this.arDe(e,1)}e.pas=(e.pas==null?.4:e.pas)-dt;if(e.pas<=0&&d<14){e.pas=A.per;const p=clamp((14-d)/9,.15,1);Som.toca(A.som,{vol:.16+.4*p,tom:A.tom,varia:.06});Gfx.bate(A.tre*p);if(A.tre>.05)Gfx.poeira(e.x+rnd(-.4,.4),e.z+.1,3)}
      if(livre&&!e.visto&&d<9.5){e.visto=1;if(!Jogo.flags['av:'+e.id]){Jogo.flags['av:'+e.id]=1;this.ruge(e)}}}},
  ruge(e){const A=AVISO[e.luta]||{};Som.toca(A.grito||'chefe',{vol:.55,tom:A.grito?.72:1.1});Gfx.bate(.26);this.arDe(e,14,1);e.s.sy=1.12;e.s.esc();e.alertaV=1},
  // a grade abriu: a camera vai ver quem esta do outro lado, ele se mostra, e volta. qualquer tecla ou clique corta
  *apresenta(G){const x=G.reduce((s,e)=>s+e.x,0)/G.length,z=G.reduce((s,e)=>s+e.z,0)/G.length,u=this.eu;let m=null,q=12;for(const e of this.ents)if(e.t==='luta'&&(e.antes||e.D.chefe)&&!e.fora){const d=Math.hypot(e.x-x,e.z-z);if(d<q){q=d;m=e}}
    if(!m)for(const e of this.ents)if(e.t==='saida'&&!e.quieta){const d=Math.hypot(e.x-x,e.z-z);if(d<9&&Math.hypot(e.x-u.x,e.z-u.z)>6&&d<q){q=d;m=e}}if(!m)return;
    const C=this,sai=()=>In.come('ok')||In.come('volta')||In.ptr.click&&!(In.ptr.click=false),dorme=function*(t){let k=0;while(k<t){k+=(yield)||0;if(sai())return true}return false};In.ptr.click=false;m.parado=true;this.camO={x:m.x-(m.t==='luta'?.6:0),z:m.z+.4,d:UI.retrato?9.4:12.6,y:(this.alt?this.alt(m.x,m.z):0)+(m.s?Math.min(1.5,m.s.h*.45||1):.8)};
    if(!(yield* dorme(.75))){if(m.t==='luta'){Jogo.flags['av:'+m.id]=1;this.ruge(m)}else Som.toca('luz',{vol:.5});yield* dorme(m.t==='luta'?1.15:.7)}this.camO=null;m.parado=false;yield* espera(.15)}
});
{const p0=Campo.passo;Campo.passo=function(dt){this.dtc=dt;const r=p0.call(this,dt);if(this.on)this.presenca(dt,!Hist.roda&&!Bat.on&&!this.trava);return r}}
// a prancha que liga as Docas do Ceu ao navio da Seraviel, com cordas e lanternas dos dois lados
function pranchaPalma(m){Cena.nivel(1.7,k=>{for(let i=0;i<7;i++)k.caixa('t_tabua',59.2+i*.5,-.02-i*.012,17.5,.46,.1,1.7,{s:.9,cor:i%2?0xffe0b0:0xf0c890});for(const z of[16.55,18.45]){for(const x of[59.1,60.7,62.3])k.caixa('t_tabua',x,0,z,.12,.78,.12,{s:.8,cor:0xd8a878});P3.tubo(k,'t_latao',[59.1,.72,z],[60.7,.6,z],.035,{N:5});P3.tubo(k,'t_latao',[60.7,.6,z],[62.3,.7,z],.035,{N:5})}});
  Cena.nivel(1.7,k=>{for(const z of[15.4,19.4])Cena.poste(k,58.5,z,{flip:1})});for(const z of[15.4,19.4])Campo.L[Math.floor(z)][58]='H';Cena.nave3(m,66.6,2.2,16.6,10.5);Cena.luzes.push({x:61,y:3,z:18,cor:0xffc880,f:1.4,r:6})}

// ---- o que esta desenhado de pe tambem segura o passo: sebes, quadros, canhoes, colunas, raizes e canos que descem ate o chao ----
{const q=(x,z,a,b)=>{if(Campo.montando)Cena.corpos.push([x-a,z-b,x+a,z+b])},D={
  sebe8:(M,a,b,z)=>q((a+b)/2,z,(b-a)/2,.4),quadro3:(M,x,z,l=1.7)=>q(x,z,l/2,.16),coluna:(M,x,z)=>q(x,z,.36,.26),canhao3:(M,x,z,o={})=>q(x,z+(o.cima?.12:-.12),.4,.52),
  cano3:(M,L)=>{const p=L[L.length-1];if(p[1]<.3)q(p[0],p[2],.16,.16)},
  // so a parte da raiz que passa baixo, perto da terra
  raiz3:(M,P,r=.4)=>{for(let i=0;i<P.length-1;i++)for(let k=0;k<6;k++){const t=k/6,[x,y,z]=[0,1,2].map(j=>lerp(P[i][j],P[i+1][j],t));if(y>-.35&&y<.75)q(x,z,r*.8,r*.7)}}};
for(const n in D)if(Cena[n]){const f=Cena[n];Cena[n]=function(...a){D[n](...a);return f.apply(this,a)}}
// peças soltas de cada mapa
const S={palma:[[4.3,5.5,.75,.34],[5.6,4.4,.17,.17]],trono4:[[12,3.75,.8,.5]]};
for(const id in S){const M=MAPAS[id],m0=M.monta;M.monta=function(...a){for(const s of S[id])q(...s);return m0.apply(this,a)}}}

// ---- luz e sombra deitadas no chao ficam sempre por cima dele, sem disputar a mesma altura ----
{const deita=()=>Gfx.scene.traverse(o=>{const m=o.isMesh&&o.material;if(m&&m.transparent&&m.depthWrite===false&&!m.polygonOffset){m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-30}});
const c0=Campo.abre;Campo.abre=function(...a){const r=c0.apply(this,a);deita();return r};const p0=Cena.palco;Cena.palco=function(...a){const r=p0.apply(this,a);deita();return r}}
