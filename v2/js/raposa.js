// A primeira parte da luta da Tamamo: tres raposinhas iguais, uma so e ela. A de verdade solta fumaça; as falsas somem com um toque e voltam quando ela troca de lugar.
Object.assign(INIMIGOS.raposa,{chefe:0,nome:'Raposinha',tit:''});Object.assign(INIMIGOS.raposaF,{chefe:0,hp:INIMIGOS.raposa.hp,atk:INIMIGOS.raposa.atk-4,def:INIMIGOS.raposa.def,h:INIMIGOS.raposa.h,gelo:INIMIGOS.raposa.gelo,xp:0});
{const e0=Batalha.prototype.estado,g0=Batalha.prototype.golpe;
  Batalha.prototype.estado=function(){const R=this.inimigos.find(e=>e.id==='raposa');if(R&&!R.vivo)for(const e of this.inimigos)if(e.id==='raposaF')e.vivo=false;return e0.call(this)};
  // qualquer golpe desfaz uma falsa
  Batalha.prototype.golpe=function(u,g,i,e,...r){if(e&&e.id==='raposaF'&&e.vivo)e.hp=1;return g0.call(this,u,g,i,e,...r)};
  const v0=Bat.vezInimigo;Bat.vezInimigo=function*(e){yield* v0.call(this,e);if(e.id==='raposa'&&e.vivo&&!e.congelado&&!this.b.estado())yield* this.embaralha(e)};
  const p0=Bat.passo;let q=0;Bat.passo=function(dt){p0.call(this,dt);if(!this.b||!this.on)return;const R=this.b.inimigos.find(e=>e.id==='raposa');if(!R||!R.vivo)return;q+=dt;if(q<.13)return;q=0;const v=this.v(R);if(v)Gfx.p({x:v.px-v.larg*.24+rnd(-.08,.08),y:v.y+v.voa+v.alt*.82,z:v.z+.12,vx:rnd(-.3,.05),vy:rnd(.6,1),s:.16,s1:.85,cor:0xc4bccf,a:.55,vida:rnd(1.1,1.8),tipo:'fumaca',normal:1,ond:.5})};
  Object.assign(Bat,{*embaralha(R){const b=this.b,L=b.inimigos.filter(e=>/^raposa/.test(e.id)),P=L.map(e=>{const v=this.v(e);return[v.hx,v.hz]}),puf=(x,z)=>{for(let i=0;i<16;i++)Gfx.p({x:x+rnd(-.4,.4),y:rnd(.1,1.4),z:z+.2,vx:rnd(-2,2),vy:rnd(0,2),s:.3,s1:.9,cor:[0xb070ff,0xe0c0ff,0xffffff][i%3],a:.6,vida:.6,tipo:'fumaca',normal:1})};
    this.aviso('Elas trocaram de lugar!','#e0c0ff',1.2);Som.toca('vento',{tom:1.5});
    // as falsas que sumiram voltam, com a mesma vida que a verdadeira mostra
    for(const e of L){if(e===R)continue;if(!e.vivo){e.vivo=true;e.gelo=0;e.congelado=false;e.carga=null;e.post=null;e.av=R.av+rnd(100,900);const w=this.v(e),h=[w.hx,w.hz];w.descongela();Gfx.scene.remove(w.s.g);this.vis.delete(e);const n=this.poe(e,[h[0]/this.apert,h[1]]);n.x=n.hx;puf(n.x,n.z)}e.hp=R.hp}
    const V=L.map(e=>this.v(e)),n=V.length;let I=[0,1,2].slice(0,n);do I.sort(()=>Math.random()-.5);while(I.every((a,i)=>a===i));for(const v of V){v.hp=v.hpL=R.hp/R.hpMax;puf(v.x,v.z)}
    for(let r=0;r<2;r++){const J=r?I:I.map(a=>(a+1)%n),A=V.map(v=>[v.x,v.z]);yield* anima(this.robo?.08:.34,k=>V.forEach((v,i)=>{v.x=lerp(A[i][0],P[J[i]][0],k);v.z=lerp(A[i][1],P[J[i]][1],k);v.y=Math.sin(k*3.14)*(.5+i*.3)}),x=>x*x*(3-2*x))}
    V.forEach((v,i)=>{v.x=v.hx=P[I[i]][0];v.z=v.hz=P[I[i]][1];v.y=0;puf(v.x,v.z)});yield* espera(.2)}});
}
// sem chefe marcado, a troca de fase usa a verdadeira
{const f0=Bat.fase;Bat.fase=function*(){const R=this.b.inimigos.find(e=>e.id==='raposa'),d=R&&R.d;if(d)d.chefe=1;try{yield* f0.call(this)}finally{if(d)d.chefe=0}}}
// ---- a cena antes da luta: nove fogos acendem atras dela, um por cauda, entram nela, e da fumaça saem tres raposas iguais que trocam de lugar ----
const Cine7={
  // o grupo abre espaço para a cena
  *sai(x,z){yield* anda(x,z,.6);Campo.eu.olha(1,-.3)},
  *noveCaudas(g,x=14,z=9.9){const s=Math.sin,c=Math.cos,fogo=(px,py,q=1)=>{Gfx.p({x:px+rnd(-.05,.05),y:py,z:z-.35,vy:rnd(.5,1.3)*q,vx:rnd(-.15,.15),s:rnd(.6,.95)*q,s1:.05,cor:[0x8a30ff,0xb060ff,0xf0d8ff][Math.random()*2.4|0],a:.95,vida:rnd(.3,.55),tipo:'brilho'})},
      L=[4,3,5,2,6,1,7,0,8].map(i=>{const a=Math.PI*(.08+.84*i/8);return[x-c(a)*2.5,1.25+s(a)*2.15]}),pos=i=>L[i];let n=0,junta=0,vivo=1,t=0;
    // o leque de fogos arde sozinho enquanto a cena anda
    Cor.roda((function*(){while(vivo){const dt=(yield)||0;t+=dt;for(let i=0;i<n;i++){const[px,py]=pos(i);if(Math.random()<.75)fogo(lerp(px+.07*s(t*3+i),x,junta),lerp(py+.06*c(t*2.4+i*2),1.5,junta),1.15)}}})());
    Som.musica(null,.3);Cor.roda(anima(.8,q=>{Gfx.u.sat.value=lerp(1.08,.72,q)}));yield* this.sai(x-7,z+2.2);Campo.on=false;Gfx.vel=1.8;Gfx.foca({x:x-.3,y:1.9,z:z+.6,d:UI.retrato?13:8.8,pitch:.12,yaw:.05});yield* espera(.6);
    
    for(const[i,[px,py]]of L.entries()){n=i+1;Som.toca('penumbra',{tom:.9+i*.11,vol:.5});Gfx.faisca(px,py,z-.2,7,0xd090ff);Gfx.onda(px,py,z-.3,{r:.8,cor:0xb060ff,dur:.3});Gfx.bate(.06+.02*i);yield* espera(Math.max(.07,.2-i*.017))}
    yield* espera(.45);
    // tudo entra nela
    Som.toca('vento',{tom:.8});Gfx.vel=3.5;Gfx.foca({x,y:1.5,z:z+.6,d:UI.retrato?9:5.8,pitch:.1,yaw:.02,rolo:-.03});yield* anima(.42,q=>{junta=q*q;g.flash(.85,.6,1,.85*q)},x=>x);vivo=0;Gfx.u.flash.value.set(.85,.65,1,.9);Cor.roda(anima(.5,q=>{Gfx.u.flash.value.w=.9*(1-q);Gfx.u.sat.value=lerp(.72,1.08,q)}));Som.toca('penumbra2');Gfx.bate(.8);g.some();
    for(let i=0;i<54;i++){const a=rnd(0,6.28),v=rnd(1,5);Gfx.p({x:x+c(a)*.4,y:1.2+s(a)*.6,z:z+rnd(-.2,.5),vx:c(a)*v,vy:s(a)*v*.7+.6,s:rnd(.4,.8),s1:1.3,cor:[0xb070ff,0xe0c0ff,0xffffff][i%3],a:.6,vida:rnd(.6,1.2),tipo:i%4?'fumaca':'estrela',normal:i%4?1:0})}
    // tres raposas pulam da fumaça
    const R=[0,1,2].map(i=>new Recorte('e_raposa',1.35,{flip:1})),X=[x-2.5,x,x+2.5],Z=[z+.5,z+1,z+.5];Gfx.vel=3;Gfx.foca({x,y:1.1,z:z+1,d:UI.retrato?14:9.2,pitch:.13,yaw:-.03,rolo:0});R.forEach(r=>{r.quadro(1);r.pos(x,.2,z)});yield* anima(.5,q=>R.forEach((r,i)=>r.pos(lerp(x,X[i],q),1.5*s(q*3.14)*(i===1?1.3:1),lerp(z,Z[i],q))),x=>x);Som.toca('passo');R.forEach((r,i)=>{r.quadro(0);Gfx.poeira(X[i],Z[i],6,0xc8a0ff,1)});yield* espera(.4);
    // e trocam de lugar, cada vez mais depressa, deixando rastro
    let I=[0,1,2];for(const[J,d]of[[[1,0,2],.36],[[2,0,1],.28],[[1,2,0],.22],[[2,1,0],.18]]){const A=I;Som.toca('vento',{tom:1.5+.2*(1/d-3)});let e=0;yield* anima(d,q=>{R.forEach((r,i)=>{const a=A[i],b=J[i];r.quadro(a===b?0:1);if(a!==b)r.flip=X[b]<X[a]?false:true;r.pos(lerp(X[a],X[b],q),(a===b?0:.7+.25*i)*s(q*3.14),lerp(Z[a],Z[b],q)+(i-1)*.12*s(q*3.14));if(a!==b)for(let m=0;m<2;m++)Gfx.p({x:r.g.position.x+rnd(-.3,.3),y:r.mesh.position.y+rnd(.2,1),z:Z[a]-.1,vx:0,vy:.2,s:rnd(.2,.4),s1:.03,cor:[0xb070ff,0xffffff][m],a:.6,vida:.32,tipo:'brilho'})})},x=>x*x*(3-2*x));I=J}
    R.forEach(r=>{r.flip=true;r.quadro(0)});Som.toca('sino',{tom:1.4});yield* espera(.7);R.forEach(r=>r.some());Campo.on=true},
};
