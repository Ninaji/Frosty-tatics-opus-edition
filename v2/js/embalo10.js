// Claudia e Baleia nos golpes de perto, cada uma do seu jeito. A Claudia firma os pes, puxa a lança para tras e arremete; a Baleia vem empurrando o esfregao,
// roda com o corpo todo e bate, e na rabada da cambalhota ate a cauda descer no alvo. So as pecas que ja existem, no mesmo pixel.
FOLGA.claudia=[56,30];
const Embalo10={
  // a pose p com o corpo inclinado sobre o pe da frente; a, b: passada das duas pernas; g, d: giro e deslocamento de cada peca
  corpo(X,n,p,b,{inc=0,pe=[79,122],x=0,y=0,g={},d={},E=null,...o}={}){let M=Rig.aff(inc,pe,[pe[0]+b[0]+x,pe[1]+b[1]+y]);if(E)M=Rig.mul(E,M);Rig.des(X,n,p,M,{g,d,...o});return M},
  pernas(f,A,B=A,R=34){const s=Math.sin,c=Math.cos;return{g:{perna_e:R*s(f),perna_d:-R*s(f)},d:{perna_e:[-A*s(f),-B*Math.max(0,c(f))],perna_d:[A*s(f),-B*Math.max(0,-c(f))]}}},
  claudia(X,e,t,b){const s=Math.sin,u=e.u||0;
    if(e.k==='corre'){const P=this.pernas(e.f,8,3,20),q=2.2*Math.abs(s(e.f));return this.corpo(X,'claudia','preparar',b,{inc:-15,y:-q,g:{...P.g,cabelo:-26+7*s(e.f*2),saia:9+5*s(e.f*2),fita:24+10*s(e.f*2),cabeca:8,lanca:-4},d:P.d})}
    if(u<=1){const k=u,L=[17*k,2*k];return this.corpo(X,'claudia','preparar',b,{inc:lerp(-6,11,k),pe:[117,122],g:{cabeca:-9*k,cabelo:lerp(-14,10,k),saia:-7*k,fita:-14*k,lanca:lerp(-4,-13,k),perna_e:-8*k},d:{lanca:L,fita:L,braco_e:[9*k,1],torso:[2*k,3*k],cabeca:[3*k,4*k],cabelo:[3*k,4*k],saia:[1*k,2*k],perna_e:[-3*k,-1*k],perna_d:[4*k,0],braco_d:[3*k,3*k]}})}
    // o disparo: o corpo se joga em cima da perna da frente e a lança passa do alvo
    const k=clamp((u-1)/1.45,0,1),r=clamp((u-2.45)/.95,0,1),a=OUT3(k)*(1-r*r*(3-2*r)),L=[lerp(9,-14,k)+13*r,0];
    this.corpo(X,'claudia','golpe',b,{inc:-15*a,g:{cabeca:9*a,cabelo:-20*a-6*s(t*20)*a,saia:9*a,fita:-22*a+9*s(t*22)*a,perna_e:-6*a,perna_d:15*a,lanca:13*a},d:{lanca:L,fita:L,braco_e:[L[0]*.55,0],torso:[-5*a,2*a],cabeca:[-7*a,3*a],cabelo:[-6*a,3*a],perna_e:[-6*a,1],perna_d:[-1*a,1]}})},
  baleia(X,e,t,b){const s=Math.sin,u=e.u||0;
    if(e.k==='corre'){const P=this.pernas(e.f,14,8),q=3*Math.abs(s(e.f)),em=e.p==='preparar';return this.corpo(X,'baleia',e.p||'golpe',b,{inc:em?-9:-13,pe:[51,123],y:-q,g:{...P.g,cabelo:-12+8*s(e.f*2),saia:7+6*s(e.f*2),cauda:-14+16*s(e.f*2),cabeca:em?6:9+4*s(e.f)},d:{...P.d,...(em?{}:{item:[3*s(e.f*2),q*.7]})}})}
    if(e.k==='gira'){ // uma volta inteira com o esfregao no alto, para juntar forca
      let c=Math.cos(e.a);if(Math.abs(c)<.2)c=c<0?-.2:.2;const cx=73+b[0];return this.corpo(X,'baleia','preparar',b,{inc:4,y:-3*Math.abs(s(e.a)),E:[c,0,cx*(1-c),0,1,0],g:{saia:10*s(e.a),cabelo:-16,cauda:-20},d:{perna_e:[4,-3*Math.abs(s(e.a))]}})}
    if(e.k==='rola'){ // cambalhota em volta da barriga; a cauda abre e chega antes do corpo
      const c=[73,76],C=[c[0]+b[0],c[1]+b[1]-20],M=Rig.aff(e.a,c,C),z=e.z||0;Rig.des(X,'baleia','golpe',M,{fora:['cauda','item'],g:{cabelo:26*z,saia:-12*z,perna_e:22*z,perna_d:38*z,cabeca:-10*z},d:{perna_e:[4*z,-5*z],perna_d:[-8*z,-7*z]}});
      const p=[109,94],q=[p[0]-4*z,p[1]-12*z],N=Rig.mul(M,Rig.aff(lerp(0,28,z),p,q,1+.55*z));return Rig.des(X,'baleia','golpe',N,{so:['cauda']})}
    if(u<=1){const k=u;return this.corpo(X,'baleia','preparar',b,{inc:13*k,pe:[86,123],g:{item:22*k,braco_e:8*k,cabeca:-9*k,cabelo:10*k,saia:-8*k,cauda:-26*k,perna_e:-16*k},d:{torso:[2*k,3*k],cabeca:[3*k,4*k],cabelo:[3*k,4*k],item:[4*k,3*k],braco_e:[2*k,3*k],saia:[0,2*k],perna_e:[-8*k,-4*k]}})}
    // a pancada: o esfregao passa por cima da cabeça, o corpo vai junto, ela escorrega num pe so e se equilibra
    const k=clamp((u-1)/1.45,0,1),r=clamp((u-2.45)/.95,0,1),a=OUT3(k)*(1-r),w=r>0?7*s(r*9.4)*(1-r):0,ga=165*(1-OUT3(k));
    this.corpo(X,'baleia','golpe',b,{inc:-17*a+w,pe:[51,123],g:{item:ga+6*r*(1-r),cabeca:10*a-w,cabelo:-22*a+w,saia:12*a-w,cauda:30*a-w*2,perna_d:42*a,perna_e:-8*a},d:{perna_d:[10*a,-11*a],perna_e:[-7*a,0],torso:[-4*a,2*a],cabeca:[-6*a,3*a],cabelo:[-6*a,3*a],item:[-5*a,1],braco_e:[-4*a,1],braco_d:[-4*a,1]}})},
};
{const P=Boneco.prototype,m0=P.monta;
P.monta=function(){const e=this.es9;if(!e||this.id!=='claudia'&&this.id!=='baleia'||this.tomba||this.gira)return m0.call(this);const W=this.W,H=this.H,C=this.c10||(this.c10=Plat.makeCanvas(W,H)),X=this.X10||(this.X10=C.getContext('2d',{willReadFrequently:true}));
  X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,W,H);X.imageSmoothingEnabled=false;Embalo10[this.id](X,e,this.ta,[this.fx,this.fy]);const d=new Uint32Array(X.getImageData(0,0,W,H).data.buffer),b=this.b;for(let y=0;y<H;y++)for(let x=0,k=y*W,j=(H-1-y)*W;x<W;x++,k++,j++){const q=d[k];b[j]=(q>>>24)>127?q|0xff000000:0}this.t.needsUpdate=true}}
// ---- os golpes: corrida, embalo, pancada, passada do ponto e volta ----
{const g0=Bat.golpe,VAI={estocada:1,pano:1,rabada:1};
Bat.golpe=function*(u,g,alvo){const G=GOLPES[g],v=this.v(u),bo=v&&v.s.bo;if(!VAI[g]||!bo||!bo.at||bo.id!==u.id)return yield* g0.call(this,u,g,alvo);
  const b=this.b,AL=b.alvos(u,g,alvo),a=this.v(AL[0]),cla=u.id==='claudia',rab=g==='rabada';this.banner={t:G.nome,c:HEROES[u.id].cor};this.total=0;v.fxg=g;v.fxn=0;this.bordao(u,g);
  const pos=()=>({x:a.px,y:a.cy,z:a.z}),acerta=(i,q)=>{if(q===2)Gfx.bate(.12);for(const e of AL.filter(e=>e.vivo)){const w=this.v(e);w.fxg=g;this.impacto(w,G,i,q);this.mostra(b.golpe(u,g,i,e,q,this.notaAt),{por:v})}};
  const ox=v.x,oz=v.z,tx=a.x+a.s.w*.36+(cla?1.25:.95),tz=a.z+.25,es=(k,o)=>{bo.es9=Object.assign({k},o);bo.ac=1},solta=()=>{bo.es9=null;bo.ac=1};let sombra=0;const some=()=>{if(Gfx.t-sombra>.085){sombra=Gfx.t;Bat.rastro(v)}},bolha=n=>{for(let i=0;i<n;i++)Gfx.p({x:v.x-.5+rnd(-.3,.7),y:rnd(.04,.3),z:v.z+.2,vx:rnd(.6,3.4),vy:rnd(.2,1.5),g:3,s:rnd(.08,.22),s1:.05,cor:i%2?0x90d8ff:0xffffff,a:.9,vida:rnd(.25,.5),tipo:i%3?'ponto':'anel'})};
  this.camEm(a,{d:rab?10.5:11.5,yaw:.12});v.q(1);const P=yield* this.traca(g,pos,v),T=P.T,x1=tx+(rab?1.15:cla?.75:.7);
  Cor.roda((function*(){let f=0,p=0;v.y=0;Som.toca('passo');Gfx.poeira(v.x+.4,v.z,7);
    yield* anima(.25,k=>{f=k*(cla?6.6:7.4);es('corre',{f,p:rab?'preparar':'golpe'});v.x=lerp(ox,x1,k);v.z=lerp(oz,tz,k);some();if(g==='pano'&&Gfx.t-p>.03){p=Gfx.t;bolha(3)}},x=>x*x*.35+x*.65);Gfx.poeira(v.x,v.z,5);
    if(cla){yield* anima(.19,k=>{es('estoca',{u:k});v.x=lerp(x1,x1+.42,k)},easeOut);return}
    if(!rab){Som.toca('vento',{tom:1.3,vol:.4});yield* anima(.17,k=>{es('gira',{a:k*6.2832});v.x=lerp(x1,x1-.2,k)},x=>x);yield* anima(.1,k=>{es('estoca',{u:k});v.x=lerp(x1-.2,x1+.15,k)},easeOut);return}
    // a rabada: agacha, salta e fica um instante no alto ja virando
    yield* anima(.1,k=>{es('estoca',{u:k});v.x=lerp(x1,x1+.2,k)},easeOut);Gfx.poeira(v.x,v.z,9,0xffffff,1.5);Som.toca('vento',{tom:.8,vol:.5});const x0=v.x;
    yield* anima(.27,k=>{es('rola',{a:-52*k,z:.45*k});v.y=.1+k*1.15;v.x=lerp(x0,tx+.6,k);some()},x=>Math.sin(x*1.57));yield* anima(.09,k=>{es('rola',{a:-52-14*k,z:.45+.25*k})})})());
  yield* espera(Math.max(0,(rab?.8:cla?.53:.61)-(T[0]-.1)));
  yield* this.bate(P,(i,q)=>acerta(i,q),()=>{const x0=v.x,y0=v.y;
    if(rab)Cor.roda((function*(){Som.toca('vento',{tom:1.1,vol:.6});yield* anima(.09,k=>{es('rola',{a:-66-166*k,z:.7+.3*k});v.y=lerp(y0,-.02,k*k);v.x=lerp(x0,tx-.62,k);some()},x=>x);Gfx.bate(.16);Gfx.poeira(v.x-.6,v.z,12,0xffffff,2);bolha(14);Gfx.onda(v.x-.7,.07,v.z,{chao:1,r:2.6,cor:0x90d8ff,dur:.4});
      yield* anima(.12,k=>es('rola',{a:-232-6*k,z:1-.1*k}));yield* anima(.2,k=>{es('rola',{a:-238-122*k,z:.9*(1-k)});v.y=Math.sin(k*3.14)*.45;v.x=lerp(tx-.62,tx+.35,k)},x=>x);v.y=0;solta();v.q(0);Gfx.poeira(v.x,v.z,6)})());
    else if(cla)Cor.roda((function*(){Gfx.poeira(v.x+.5,v.z,8,0xffffff,1.4);Som.toca('vento',{tom:1.6,vol:.5});yield* anima(.1,k=>{es('estoca',{u:1+k*1.45});v.x=lerp(x0,tx-.6,k);some()},x=>x*x*.5+x*.5);Gfx.talho(tx-1.9,v.cy+.05,v.z+.35,1.9,2,'fogo',{esp:.1,dur:.24,px:.016});yield* anima(.14,k=>es('estoca',{u:2.45+.3*k}))})());
    else Cor.roda((function*(){Som.toca('vento',{tom:1.1,vol:.5});yield* anima(.11,k=>{es('estoca',{u:1+k*1.45});v.x=lerp(x0,tx-.42,k);some()},x=>x);bolha(16);yield* anima(.14,k=>{es('estoca',{u:2.45+.25*k});v.x=lerp(tx-.42,tx-.6,k)},easeOut)})())});
  if(rab)yield* espera(.44);else{yield* espera(.17);yield* anima(cla?.15:.26,k=>es('estoca',{u:lerp(cla?2.75:2.7,3.4,k)}),easeOut)}
  // salta de volta e amortece na chegada
  solta();v.q(5);v.ro=0;yield* espera(.05);const px=v.x,pz=v.z;Gfx.poeira(v.x,v.z,5);v.q(0);yield* anima(.27,k=>{v.x=lerp(px,ox,k);v.z=lerp(pz,oz,k);v.y=Math.sin(k*3.14)*.95;v.ro=-.18*Math.sin(k*3.14)},x=>x);v.y=0;v.ro=0;v.q(0);Gfx.poeira(v.x,v.z,6);this.banner=null;yield* this.pausaReacao()}}
