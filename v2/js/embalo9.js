// A Frosty na luta por turnos com o corpo inteiro no golpe: corre ate o alvo, recolhe a espada, dispara, estica alem do ponto e volta a guarda.
// Tudo com as pecas dela, no mesmo pixel. Enquanto dura, o boneco usa este desenho no lugar da pose parada.
FOLGA.frosty=[34,12];
const Embalo9={
  // correndo, espada baixa atras do ombro da frente: as pernas trocam e o corpo cai para a frente
  corre(X,f,g,t,asas,ce){const p='espera',s=Math.sin,sobe=2.4*Math.abs(s(f)),M=Rig.aff(g,[142,150],[ce[0]-1,ce[1]+38-sobe]),d=(so,G,N)=>Rig.des(X,'frosty',p,N||M,{so,g:G}),R=n=>{const a=Rig.peca('frosty',p,n);return[a[7],a[8]]};
    if(asas===2){for(const[n,l]of[['asa_e',1],['asa_d',0]]){const q=Rig.ap(M,R(n));Rig.asaPe(X,[q[0]+(l?-ASA_PE[0][1]:ASA_PE[0][2]),q[1]+2],clamp(5+2*s(f*2)+(l?1:0),0,15),l)}}else d(['asa_e','asa_d'],{asa_e:14+5*s(f*2),asa_d:20+5*s(f*2)});
    d(['cabelo'],{cabelo:-22+6*s(f*2)});d(['saia_fundo'],{saia_fundo:-14});
    for(const[c,k,h]of[['coxa_d','canela_d',0],['coxa_e','canela_e',3.1416]]){const pc=R(c),pk=R(k),o=s(f+h),j=Math.max(0,-Math.cos(f+h)),N=Rig.mul(M,Rig.aff(-g+8+38*o,pc,pc));Rig.des(X,'frosty',p,N,{so:[c]});Rig.des(X,'frosty',p,Rig.mul(N,Rig.aff(-10-62*j,pk,pk)),{so:[k]})}
    d(['torso','saia_e','saia_d','saia_centro'],{saia_e:-10+8*s(f*2),saia_d:-20+8*s(f*2+1),saia_centro:-14+7*s(f*2+.5)});
    const om=R('braco_d_cima'),A=Rig.mul(M,Rig.aff(4*s(f*2),om,om));d(['espada'],null,Rig.mul(A,Rig.aff(-g*.6,R('espada'),R('espada'))));Rig.des(X,'frosty',p,A,{so:['braco_e_baixo','braco_e_cima','braco_d_baixo','braco_d_cima']});d(['rosto','orelha','chifre_e','chifre_d','franja'],Object.fromEntries(['rosto','orelha','chifre_e','chifre_d','franja'].map(k=>[k,-g*.6])))},
  pinta(X,e,t,asas,ce){if(e.k==='corre')this.corre(X,e.f,e.g??-14,t,asas,ce);else Estoca9.des(X,e.u,t,0,0,asas,ce)},
};
{const P=Boneco.prototype,m0=P.monta;
P.monta=function(){const e=this.es9;if(!e||this.id!=='frosty'||this.tomba||this.gira)return m0.call(this);
  const W=this.W,H=this.H,c=Embalo9.c||(Embalo9.c=Plat.makeCanvas(8,8));if(c.width!==W||c.height!==H){c.width=W;c.height=H;Embalo9.X=null}const X=Embalo9.X||(Embalo9.X=c.getContext('2d',{willReadFrequently:true}));
  const E8=Rig.espada8,ce=[143+this.fx,112+this.fy],asas=this.asaP?2:0;Rig.espada8=this.qe>=7?1:0;const poe=(b,um)=>{X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.clearRect(0,0,W,H);X.imageSmoothingEnabled=false;Embalo9.pinta(X,e,this.ta,asas,ce);X.setTransform(1,0,0,1,0,0);const d=new Uint32Array(X.getImageData(0,0,W,H).data.buffer);for(let y=0;y<H;y++)for(let x=0,k=y*W,j=(H-1-y)*W;x<W;x++,k++,j++){const q=d[k];b[j]=(q>>>24)>127?q|0xff000000:0}};
  try{poe(this.b);if(this.bm&&Gfx.imgs.q_frosty_g){const a=Gfx.imgs.q_frosty,es=Gfx.imgs.q_espadas;Gfx.imgs.q_frosty=Gfx.imgs.q_frosty_g;try{poe(this.bm)}finally{Gfx.imgs.q_frosty=a;Gfx.imgs.q_espadas=es}for(let i=0;i<this.bm.length;i++)if(!this.b[i])this.bm[i]=0}}finally{Rig.espada8=E8}
  this.t.needsUpdate=true;if(this.tm)this.tm.needsUpdate=true};
// ---- os golpes de perto dela: corrida, recuo, disparo ----
const g0=Bat.golpe;
Bat.golpe=function*(u,g,alvo){const G=GOLPES[g],v=this.v(u),bo=v&&v.s.bo;if(u.id!=='frosty'||!bo||!bo.at||!G.mult||!(G.anim==='corte'||G.anim==='rajada'||G.anim==='pesado')||G.dupla)return yield* g0.call(this,u,g,alvo);
  const b=this.b,AL=b.alvos(u,g,alvo),a=this.v(AL[0]);this.banner={t:G.nome,c:HEROES[u.id].cor};this.total=0;v.fxg=g;v.fxn=0;this.bordao(u,g);const pos=()=>({x:a.px,y:a.cy,z:a.z}),acerta=(i,q,jeito)=>{const vivos=AL.filter(e=>e.vivo);if(q===2)Gfx.bate(.12);for(const e of vivos){const w=this.v(e);w.fxg=g;this.impacto(w,G,i,q,jeito);this.mostra(b.golpe(u,g,i,e,q,this.notaAt),{por:v})}};
  const ox=v.x,oz=v.z,pes=G.anim==='pesado',tx=a.x+a.s.w*.36+1.75,tz=a.z+.25,es=(k,o)=>{bo.es9=Object.assign({k},o);bo.ac=1},solta=()=>{bo.es9=null;bo.ac=1};this.camEm(a,{d:11.5,yaw:.12});v.q(1);
  const P=yield* this.traca(g,pos,v),T=P.T,n=T.length,self=this;let vez=0;this.estoca9=((this.estoca9||0)+1);
  // qual dos golpes e de ponta: o ultimo da serie, e um sim, um nao, quando e so um
  const ponta=i=>pes?false:n>1?i===n-1:self.estoca9%2===1;
  const recolhe=function*(i,x,dur){const p=ponta(i),x0=v.x,r0=v.ro;if(p)yield* anima(dur,k=>{es('estoca',{u:k});v.ro=r0*(1-k);v.x=lerp(x0,x+.55,k)},easeOut);else{solta();v.q(1);yield* anima(dur,k=>{v.ro=lerp(r0,-.13,k);v.x=lerp(x0,x+.4,k)},easeOut)}};
  let sombra=0;const some=()=>{if(Gfx.t-sombra>.085){sombra=Gfx.t;Bat.rastro(v)}};
  Cor.roda((function*(){
    yield* anima(.07,k=>{v.ro=-.1*k;v.y=0});v.ro=0;Som.toca('passo');Gfx.poeira(v.x+.4,v.z,8);let f=0;
    yield* anima(.25,k=>{f=k*6.6;es('corre',{f,g:-16});v.x=lerp(ox,tx+.5,k);v.z=lerp(oz,tz,k);some()},x=>x*x*.35+x*.65);Gfx.poeira(v.x,v.z,5);if(!pes)return yield* recolhe(0,tx+.5,.17);
    // o pesado: agacha com a espada atras, sobe girando o corpo, para no alto e cai com tudo
    yield* anima(.09,k=>{es('estoca',{u:.75*k});v.x=lerp(v.x,tx+.6,k)},easeOut);solta();v.q(1);Gfx.poeira(v.x,v.z,9,0xffffff,1.5);Som.toca('vento',{tom:.8,vol:.5});const x0=v.x;yield* anima(.29,k=>{v.y=k*2.2;v.x=lerp(x0,tx+.55,k);v.ro=-.3*k;some()},x=>Math.sin(x*1.57));yield* anima(.09,k=>{v.y=2.2+.08*Math.sin(k*3.14);v.ro=-.3-.05*k})})());
  yield* espera(Math.max(0,(pes?.82:.5)-(T[0]-.1)));
  yield* this.bate(P,(i,q)=>{acerta(i,q);vez=i+1;if(i<n-1)Cor.roda((function*(){yield* espera(.09);const d=Math.max(.08,Math.min(.22,(T[i+1]-T[i])-.21));v.z=tz+(i%2?.3:-.3);yield* recolhe(i+1,tx+(i%2?.1:-.15),d)})())},i=>{if(pes){solta();v.q(2);const x0=v.x,y0=v.y;Cor.roda((function*(){yield* anima(.08,k=>{v.y=y0*(1-k**1.4);v.x=lerp(x0,tx-.05,k);v.ro=lerp(-.35,.2,k);some()},x=>x);v.y=0;Gfx.bate(.14);Gfx.poeira(v.x-.5,v.z,14,0xffffff,2);yield* anima(.22,k=>{v.ro=.2*(1-k)},easeOut)})());return}const p=ponta(i),x0=v.x,x1=tx-(p?.75:.12);if(p){Gfx.poeira(v.x+.5,v.z,7,0xffffff,1.4);Som.toca('vento',{tom:1.6,vol:.5});Cor.roda((function*(){yield* anima(.1,k=>{es('estoca',{u:1+k*1.45});v.x=lerp(x0,x1,k);some()},x=>x*x*.5+x*.5);Gfx.talho(x1-1.4,v.cy+.12,v.z+.35,1.9,2,'gelo',{esp:.1,dur:.24,px:.016});yield* anima(.16,k=>es('estoca',{u:2.45+.55*k}),easeOut)})())}
    else{solta();v.q(2);Cor.roda((function*(){yield* anima(.09,k=>{v.ro=lerp(v.ro,.17,k);v.x=lerp(x0,x1,k)});yield* anima(.16,k=>{v.ro=.17*(1-k)},easeOut)})())}});
  yield* espera(pes?.32:.2);const p=ponta(n-1);if(p)yield* anima(.13,k=>es('estoca',{u:3+k}),easeOut);
  // salta de volta: agacha, voa com o corpo solto, e amortece na chegada
  solta();v.q(5);v.ro=0;yield* espera(.05);const px=v.x,pz=v.z;Gfx.poeira(v.x,v.z,5);v.q(0);yield* anima(.27,k=>{v.x=lerp(px,ox,k);v.z=lerp(pz,oz,k);v.y=Math.sin(k*3.14)*.95;v.ro=-.2*Math.sin(k*3.14)},x=>x);v.y=0;v.ro=0;v.q(0);Gfx.poeira(v.x,v.z,6);if(this.total>0&&n>1)this.somaT={v:this.total,k:0};this.banner=null;yield* this.pausaReacao()}}
// ---- o corte final dos especiais filmados: ela recolhe o corpo entre a decisao e o golpe, dispara, passa do ponto e assenta ----
{const P=Especial.prototype,de0=P.decide,fe0=P.fecho,pa0=P.passo,tem={};
P.decide=function(t,...z){this.tc9=t;this.fe9=0;return de0.call(this,t,...z)};
P.fecho=function(x,y,g,...z){if(this.tc9!=null&&!this.fe9){this.fe9=1;this.F.ex=0;this.an9=g}return fe0.call(this,x,y,g,...z)};
P.recolhe9=function(t){const F=this.F,T=this.tc9;if(T==null||this.fe9||t<T||t>T+.6||F.des&&(F.des.g9||F.des.e9&&!F.des.w9))return;const a=this.op&&this.op.ato,k=1-Math.pow(1-clamp((t-T)/.14,0,1),2);if(!(tem[a]??=/salta8/.test(String(P[a]))))return;this.estoca9(k);F.des.w9=1;F.ex=(F.fl?-.5:.5)*k};
P.passo=function(dt){const Q=this.dir,S=this;if(Q&&Q.cena&&!Q.cena.w9){const c=Q.cena;Q.cena=(t,d)=>{c(t,d);S.recolhe9(t)};Q.cena.w9=1}return pa0.call(this,dt)};
P.salta8=function(t,a,c,x0,y0,x1,y1){const F=this.F,Q9=this.dir,K=(a,c)=>Q9.K(a,c);if(t<a||t>c+.34)return;const k=OUT3(K(a,c)),s=OUT3(clamp((t-c)/.32,0,1)),h=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/h,uy=(y1-y0)/h,p=.55*(1-s);F.oc=1;F.ex=0;
  F.x=k<1?lerp(x0+(F.fl?-.4:.4),x1+ux*.55,k):x1+ux*p;F.y=k<1?lerp(y0,y1+uy*.3,k):y1+uy*.3*(1-s);F.ras=k<1?[.6,.9,1]:null;
  const g=((this.an9??90)%180+180)%180,reto=g<16||g>164;if(reto){this.estoca9(k<1?1.1+1.35*k:2.45+1.1*s);F.des.w9=1;F.g=0}else F.g=k<1?lerp(16,-13,k):-13*(1-s)}}
