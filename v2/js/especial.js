// Os especiais dos chefes na luta por turnos, filmados do lado deles: anunciam, a camera fecha, o tempo pesa antes da pancada,
// e cada golpe se defende com os gestos que a pessoa ja conhece. Usa a mesma mesa de direcao da luta no ar, dentro do palco de verdade:
// o chao fica embaixo, o fundo e o do lugar, e quem luta vira boneco montado enquanto a cena dura.
const ESPECIAIS={};
class Especial extends Voo8{
  constructor(B,e,v,d){
    super();this.limpa();this.limpa();
    Object.assign(this,{B,e,vi:v,dg:d,a:d.a,alt:0});this.titE=e.nome;this.bo={v:v.hp,l:v.hpL,br:0,hp:e.hp,max:e.hpMax};this.xk=this.yk=1;this.dur=1e9;this.L=1;this.D.vis=0;this.F.vis=0;
    this.H=B.b.herois.map(h=>({h,w:B.v(h),vis:B.v(h).s.g.visible}));this.gp=this.H.map(({h,w})=>({id:h.id,v:w.hp,l:w.hp,dor:0,get hp(){return h.hp},get max(){return h.hpMax}}));
    const o={transparent:true,opacity:0,color:0x03010a,depthWrite:false,fog:false};this.ne=[new THREE.Mesh(new THREE.PlaneGeometry(120,70),new THREE.MeshBasicMaterial(o)),new THREE.Mesh(new THREE.PlaneGeometry(120,80),new THREE.MeshBasicMaterial(o))];this.ne[0].position.set(0,10,-3.4);this.ne[1].position.set(0,.04,33);this.ne[1].rotation.x=-1.5708;for(const m of this.ne){m.renderOrder=-1;m.frustumCulled=false;m.visible=false;Gfx.scene.add(m)}}
  viva(id){const q=this.H.find(q=>q.h.id===id);return!!q&&q.h.vivo}
  // ---- dano e premio passam pelas regras da batalha ----
  hit(ids,q,f=1){const b=this.B.b,A=Object.assign({},this.a,{mult:this.a.mult*f});let c=q===2&&(this.pf=(this.pf||0)+1)>this.a.t.length?1:0;for(const{h}of this.H)if(ids.includes(h.id)&&h.vivo&&this.e.vivo){const g=this.gp.find(g=>g.id===h.id);if(q===0)g.dor=.4;const B=this.B,n=B.num;B.num=(v,t,...z)=>{if(t!=='APAROU')n.call(B,v,t,...z)};try{B.mostra(b.recebe(this.e,A,h,q,0,c++>0,q===2?1:q?.5:0))}finally{B.num=n}}}
  // quem ficou de pe toma o lugar de quem caiu
  get sub(){return this.viva('frosty')?null:this.viva('baleia')?'baleia':'claudia'}
  todas(){return this.H.map(q=>q.h.id)}
  fere(m,quem='frosty',o={}){if(o.cena)return;if(quem!=='todas'&&!this.viva(quem))quem=this.sub||this.todas().find(i=>this.viva(i))||quem;const f=this.op.f||1;if(this.op.todas)this.hit(this.todas(),0,m*f*.55);else this.hit(quem==='todas'?this.todas():[quem],0,m*f)}
  dano(n){if(this.inv>0)return;this.inv=.35;this.F.cor=1;this.fere(.6,this.quem||'todas')}
  acerta(m,x,y,o={}){const b=this.B.b,e=this.e,h=(this.H.find(q=>q.h.vivo)||{}).h,ev=[];if(!h||!e.vivo)return 0;const d=h.atk*.42*m*(100/(100+e.def*2.2));if(d*1.6>=e.hp)return 0;b.fere(e,d,ev,{tipo:'fisico',contra:1});this.B.mostra(ev);this.bo.br=1;return d}
  lance(b,k,d,at,o={}){if(this.id8&&!o.id)o.id=this.id8;o.W=Math.min(o.W||3.6,.9/VB);super.lance(b,k,d,at,o)}
  ap8(t,id,...z){if(!this.viva(id)){id=this.sub||'frosty';if(!this.viva(id))return}this.id8=id;super.ap8(t,id,...z);this.id8=null}
  fecha(l,q){super.fecha(l,q);if(q&&l.k==='onda')this.selo(q,l.px.x,l.px.y-26,q===2?'PERFEITO':'SEGUROU');if(q){this.ac=(this.ac||0)+1;if(l.id)this.hit([l.id],q,(this.op.f||1)*.6)}}
  // ---- quem tem que responder cabe inteira na tela, com a seta, enquanto o comando esta aberto ----
  pend8(){const Q=this.dir,m=.95/VB,q=Q.RI[0];return!!Q.tr||!!q&&q.t-Q.t<.25||this.La.some(l=>l.q<0&&l.b-this.b<m)}
  // a camera ia cortar para elas logo depois: corta ja, junto com a seta
  corta8(Q){const p=this.pend8();if(p&&!this.pe8){const n=Q.PL.find(P=>P.t>Q.t);if(n&&n.t-Q.t<.6)n.t=Q.t}this.pe8=p}
  caixa8(){const E=this.el,F=this.F,B=[1e9,1e9,-1e9,-1e9],m=(a,b,c,d)=>{B[0]=Math.min(B[0],a);B[1]=Math.min(B[1],b);B[2]=Math.max(B[2],c);B[3]=Math.max(B[3],d)},w={frosty:F,claudia:E.CA,baleia:E.BA},perto=w=>w.vis&&Math.abs(w.x)<11; // quem saiu de cena nao puxa a camera
    if(this.viva('frosty'))m(F.x-1.3,F.y-1.3,F.x+1.3,F.y+1.5);if(this.viva('claudia')&&perto(E.CA))m(E.CA.x-(E.CA.fl?1.4:1.9),E.CA.y-.1,E.CA.x+(E.CA.fl?1.9:1.4),E.CA.y+2.8);if(this.viva('baleia')&&perto(E.BA))m(E.BA.x-1.1,E.BA.y-1.2,E.BA.x+1.2,E.BA.y+1.4);
    for(const l of this.La)if(l.q<0&&l.id&&l.b-this.b<l.W&&w[l.id]){const a=w[l.id],x=a.x+l.d[0]*(this.R?1.5:2),y=a.y+(l.id==='claudia'?1.2:.2)-l.d[1]*1.5;m(x-.7,y-.6,x+.7,y+.6)}return B}
  enquadra(Q,d0){const C=this.C,R=this.R,e=this.en8||(this.en8={x:0,y:0,k:1}),z=n=>Math.max(0,n);let X=0,Y=0,k=1;if(this.pend8()){const B=this.caixa8(),d=C.d*(R?1.12:1)*.268,hh=d*(R?.83:.78),hw=d*UI.W/UI.H*.945,x=C.x,y=C.y+(R?this.D.vis?.3:1.3:0),r=Math.abs(C.rolo||0)*hw*.5;B[1]-=r;B[3]+=r;
      k=Math.max(1,1+.3*(z(x-hw-B[0])+z(B[2]-x-hw))/hw,1+.3*(z(y-hh-B[1])+z(B[3]-y-hh))/hh,(B[2]-B[0])/2/hw,(B[3]-B[1])/2/hh);X=clamp(x,B[2]-hw*k,B[0]+hw*k)-x;Y=clamp(y,B[3]-hh*k,B[1]+hh*k)-y}
    const q=Q.corte?1:1-Math.exp(-10*d0);e.x+=(X-e.x)*q;e.y+=(Y-e.y)*q;e.k+=(k-e.k)*q;C.x+=e.x;C.y+=e.y;C.d*=e.k}
  // ---- palco ----
  elenco(){if(this.el)return this.el;const E=super.elenco();E.IL.scale.setScalar(1e-4);E.CA.M.oy+=47;return E}
  segue(){this.fim=1}
  ato(f,...a){const Q=super.ato(f,...a)||this.dir,c=Q.cena;Q.cena=(t,dt,d0)=>{c(t,dt,d0);const s=this.sub,F=this.F,E=this.el;if(!s)return;const w=s==='baleia'?E.BA:E.CA;w.oc=1;w.vis=1;w.x=F.x;w.y=F.y-(s==='baleia'?0:1);w.z=.6;w.g=0;w.ras=null;w.fl=s==='baleia'?1:0;if(s==='baleia')w.pose=F.oc?'defesa':'espera';else w.so=0};return Q}
  // aqui ninguem fala: o balao cobriria a seta
  fala(){}
  // onde cada uma fica, de pe no chao de verdade
  posto(dt){const E=this.el,F=this.F,t=this.t,s=Math.sin,R=this.R,G=-YV,m=(o,x,y,k=5)=>{const e=1-Math.exp(-k*dt);o.x+=(x-o.x)*e;o.y+=(y-o.y)*e};E.CA.pisa=0;
    if(!E.CA.oc){E.CA.vis=1;E.CA.so=0;m(E.CA,R?2.6:4.7,G,6);E.CA.lan=34+4*s(t*2);E.CA.ang=0;E.CA.pas=0;E.CA.ras=null;E.CA.z=.4;E.CA.fl=0}
    if(!E.BA.oc){E.BA.vis=1;E.BA.pose='espera';E.BA.ras=null;E.BA.g=0;E.BA.fl=0;E.BA.z=-.3;m(E.BA,R?3.7:7,G+this.peB,6)}
    if(!F.oc){if(F.ps!=='pe'){F.ps='pe';this.pe('preparar',-3,{vento:6})}F.g*=Math.exp(-8*dt);F.fl=0;F.ras=null;F.z=.6;F.bat=5;m(F,R?.9:2,G+this.peF,6)}}
  get peF(){return 66*this.ef*ESTICA}get peB(){return this.ef*ESTICA*36}
  passo(d0){super.passo(d0);this.B.balao.length=0;Gfx.g.pitch=(this.C.pitch||0)+(this.op.pitch??.05);if(this.R&&Gfx.g.y!=null)Gfx.g.y+=this.D.vis?.3:1.3;const E=this.el;
    for(const q of this.H){const w=q.w,id=q.h.id,a=id==='frosty'?{x:this.fp()[0],y:this.fp()[1]-1}:id==='claudia'?E.CA:{x:E.BA.x,y:E.BA.y-1};w.s.g.visible=false;w.x=a.x;w.y=Math.max(0,YV+a.y);w.z=.4;if(!q.h.vivo){if(id==='frosty')this.F.vis=0;else(id==='claudia'?E.CA:E.BA).vis=0}}
    if(!this.viva('frosty'))this.M.r.mesh.visible=false;if(!this.viva('claudia'))E.CA.M.r.g.visible=false;if(!this.viva('baleia'))E.BA.M.r.g.visible=false;
    const v=this.vi;this.bo.hp=this.e.hp;if(this.D.vis){v.x=this.D.x;v.y=Math.max(0,YV+this.D.y-1.5)}const k=clamp(this.esc||0,0,1)*.94;for(const m of this.ne){m.visible=k>.01;m.material.opacity=k*(m===this.ne[1]?.8:1)}}
  ui(){const B=this.B,t=B.tracoUI;B.tracoUI=()=>{};try{super.ui()}finally{B.tracoUI=t}}
  some(){for(const q of this.H){q.w.s.g.visible=q.vis;q.w.x=q.w.hx;q.w.z=q.w.hz;q.w.y=0}for(const m of this.ne){Gfx.scene.remove(m);m.geometry.dispose();m.material.dispose()}super.some()}
}
// o voo tem ceu proprio; aqui o ceu e o do palco
{Especial.prototype.novoCeu=()=>({V:[0,0],v:[0,0],L:[],U:{k:{value:1},oa:{value:{x:0,y:0}}},cor:new THREE.Color(1,1,1),h:.6,dens:0,nome:'c_jardim',lugar(){},passo(dt){const k=1-Math.exp(-3*dt);for(const i of[0,1])this.v[i]+=(this.V[i]-this.v[i])*k},some(){}})}
Object.assign(Bat,{
  *especial(e,v,d,i,n){
    const B=this,b=this.b,a=d.a,def=ESPECIAIS[a.cena],y0=YV,ox=v.x,oz=v.z,espada=Rig.espada8;this.acaoI=n>1?{i,n}:null;this.banner={t:a.nome,c:COR.mal};let S=null;
    // o anuncio, ainda no palco: ele se arma, a camera fecha
    Gfx.vel=5;Gfx.foca({x:v.px+.9,y:Math.min(3.4,v.cy+.5),z:0,d:11,yaw:-.1,pitch:.1});v.q(1);Som.toca('carga',{tom:.7});Som.toca(def.som||'chefe',{vol:.6});yield* anima(.55,k=>{v.ox=.05*Math.sin(k*60)*k;Gfx.bate(.06)},x=>x);v.q(2);yield* espera(.12);
    try{b.filma=1;YV=def.alto??3;S=new Especial(this,e,v,d);S.op=def;S.elenco();const E=S.el;Object.assign(S.F,{x:(this.v(b.herois[0])||{x:2.4}).hx,y:-YV+S.peF,vis:1});E.CA.x=4.7;E.CA.y=-YV;E.BA.x=7;E.BA.y=-YV+S.peB;E.CA.pisa=0;S.posto(9);this.jogo={ui:()=>S.ui(),info:()=>null};this.esp=S;this.banner=null;if(def.abre)def.abre(S,v);else for(const n in E.PD.p)E.PD.p[n].on=0;S.ato(S[a.cena8||def.ato]||def.ato);S.passo(1e-4);Gfx.foca({},1);
      while(!S.fim&&b.estado()!=='derrota'){const dt=Math.min(.05,(yield)||0);if(dt)S.passo(dt)}
      def.fecha&&def.fecha(S,v)}
    finally{b.filma=0;if(S)S.some();YV=y0;Rig.espada8=espada;this.jogo=null;this.esp=null;this.desenho=null;v.s.g.visible=true;v.x=ox;v.z=oz;v.y=0;v.ro=0;Som.abafa(false);Gfx.u.croma.value=0;Gfx.u.rebob.value=0;Gfx.vel=4}
    this.clarao(1,1,1,.08);v.q(1);Gfx.poeira(ox,oz,18,0xd8d0f0,2.4);Gfx.bate(.4);Som.toca('pancada',{vol:.6});this.camBase();yield* espera(.45);v.q(0);this.banner=null}
});
{const p0=Bat.padrao;Bat.padrao=function*(e,v,d,i,n){if(d.a.p==='filme'){e.fez=1;yield* this.especial(e,v,d,i,n);return}yield* p0.call(this,e,v,d,i,n)}}
// ---- Vorthrax: ele salta do chao, e os golpes da ficha acontecem no ar, por cima do palco ----
const abreV=(S,v)=>{v.s.g.visible=false;Object.assign(S.D,{x:v.x,y:-YV+1.7,vis:1,g:8,fl:0});S.D.kx=0;Gfx.poeira(v.x,v.z,30,0xd8d0f0,3);Som.toca('vento',{tom:.7});Som.toca('impacto',{vol:.6});Gfx.bate(.7);for(const n in S.el.PD.p){S.el.PD.p[n].x=v.x+rnd(-3,3);S.el.PD.p[n].y=4}};
ESPECIAIS.estrela={ato:'estrela',alto:3.1,f:1.9,abre:abreV};
ESPECIAIS.vendaval={ato:'vendaval',alto:2.6,f:.75,todas:1,abre:abreV};
