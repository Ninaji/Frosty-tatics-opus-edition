// A parte das quatro asas, dirigida plano a plano como os golpes maximos: cortes, close, contraplano, camera que corre junto, tempo lento antes da pancada,
// e o traço da pessoa saindo de dentro da acao. O mundo desta parte e medido em unidades, igual em pe e deitado; quem recua no celular e a camera.
const SM=k=>k*k*(3-2*k),IN3=k=>k*k*k,OUT3=k=>1-Math.pow(1-k,3),IN2=k=>k*k;
// ---- a mesa de direcao: relogio em segundos, lista de planos, traços e tempo lento ----
class Direcao8{
  constructor(S){Object.assign(this,{S,t:0,r:0,fe:{},n:{},PL:[],RI:[],LE:[],tr:null,at:null,bar:0,mo:new Molas(),pul:0,u:{},vel:1})}
  K(a,c){return clamp((this.t-a)/(c-a),0,1)}
  faz(k,t,f){if(!this.fe[k]&&this.t>=t){this.fe[k]=1;f()}}
  // plano: de t em diante a camera vai de a ate b (numeros, ou funcoes que seguem alguem)
  plano(t,a,b,ez=SM){this.PL.push({t,a,b,ez})}
  // traço no meio da cena. pts(): o caminho em pixels, tirado da propria cena; ate: ate onde o relogio pode ir enquanto a pessoa desenha
  risco(k,t,o){this.RI.push(Object.assign({k,t},o))}
  // o tempo fica lento de a ate c
  lento(a,c,f){this.LE.push([a,c,f])}
  bt(t){return this.S.b+(t-this.t)/VB}
  get dk(){return'voo:risco'}
  passo(d0){const S=this.S;let f=this.vel;for(const[a,c,q]of this.LE)if(this.t>=a&&this.t<c)f=Math.min(f,q);
    const q=this.RI[0];if(!this.tr&&q&&this.t>=q.t){this.RI.shift();this.at=q;this.u[q.k]=0;Som.abafa(true);this.tr=Bat.traca('geada',()=>({x:0,y:YV,z:0}),{u:{id:'frosty'}},{N:q.pts().map(z=>({...z,p:z.p.map(([x,y])=>[clamp(x,44,UI.W-44),clamp(y,UI.H*.125,UI.H*.875)])})),cor:q.cor||'frosty',lim:q.lim});this.tr.next();if(q.no)q.no()}
    let lim=1e9;if(this.tr){const q=this.at,D0=Bat.desenho;f=q.f||.05;lim=q.ate??1e9;const r=this.tr.next(d0);if(Bat.desenho){const D=Bat.desenho;D.dicaK=this.dk;D.veu=q.veu??.5;const N=D.N[Math.min(D.s,D.N.length-1)];this.u[q.k]=D.N.length>1?(D.s+(D.s<D.N.length?N.u/(N.P.length-1):0))/D.N.length:Math.max(this.u[q.k],N.u/(N.P.length-1))}
      if(r.done){const D=r.value,n=D.total;this.n[q.k]=n;this.u[q.k]=1;D.fase='some';for(const z of D.N)z.corre=0;D.k=0;this.tr=null;Som.abafa(false);Gfx.bate(.12+.25*n);if(!Bat.robo)Dica.conta(this.dk,n>=.38?1:0);if(n<.3)S.dano(1);else S.seg=(S.seg||0)+1;if(q.ok)q.ok(n)}}
    S.slo=f;const dt=Math.max(0,Math.min(d0*f,lim-this.t));this.t+=dt;this.r+=d0*Math.max(f,this.tr?.35:0);S.passo_=dt/Math.max(1e-6,d0);
    this.bar=Math.min(1,this.bar+d0*3);this.cena(this.t,dt,d0);
    // ---- camera ----
    if(S.corta8)S.corta8(this);let P=null,i=0;for(let j=0;j<this.PL.length;j++)if(this.PL[j].t<=this.t+1e-6){P=this.PL[j];i=j}
    if(P){const fim=this.PL[i+1]?this.PL[i+1].t:P.t+3,k=P.ez(clamp((this.t-P.t)/(fim-P.t),0,1)),C=S.C,g=o=>typeof o==='function'?o():o,R=S.R;for(const n of['x','y','d','yaw','pitch','rolo']){const p={d:12}[n]||0,a=g(P.a[n]??p),b=g((P.b&&P.b[n])??P.a[n]??p);C[n]=lerp(a,b,k)}C.fov=(P.a.fov&&lerp(P.a.fov,(P.b&&P.b.fov)||P.a.fov,k))||30;if(R)C.d*=P.a.fov?1.1:1.24;this.pul*=Math.exp(-7*d0);C.d*=1-this.pul;if(this.pi!==i){this.pi=i;this.corte=1}else this.corte=0;if(S.enquadra)S.enquadra(this,d0)}
    Gfx.vel=900}
  soco(f=.08){this.pul=Math.max(this.pul,f)}
  ui(X,W,H,R){const S=this.S,h=H*(R?.07:.088)*easeOut(this.bar);X.fillStyle='#000';X.fillRect(0,0,W,h);X.fillRect(0,H-h,W,h+1);
    // vida e asas que faltam, pequenas, dentro da tarja
    for(let i=0;i<S.max;i++){X.save();X.translate(24+i*20,h/2);X.rotate(.7854);X.fillStyle=i<S.vida?'#8fe4ff':'rgba(60,60,90,.9)';X.fillRect(-5.5,-5.5,11,11);X.restore()}
    for(let i=0;i<4;i++){const on=S.v.asa[i]!==3;X.save();X.translate(W-28-i*30,h/2);X.rotate(-.6);X.fillStyle=on?'#e8b4ff':'rgba(60,60,90,.9)';X.beginPath();X.ellipse(0,0,12,4.2,0,0,6.3);X.fill();X.restore()}
    if(this.nome)UI.t(this.nome,W/2,h*.68,{s:R?26:28,p:800,al:'center',c:'#fff',a:this.bar,max:W*.4});
    if(this.tr&&this.at.tx&&!S.auto&&Bat.ajudaD(this.dk))UI.t(this.at.tx,W/2,H-h*.32,{s:R?26:30,p:800,al:'center',c:'#ffe2a0',max:W-30});
    if(this.pinta)this.pinta(X,W,H,R)}
}
// ---- quem entra em cena: folha montada, com rastro ----
class Ator8{
  constructor(S,W,H,ox,oy,e,des){this.S=S;this.M=new Montagem(W,H,ox,oy,e,0);this.des=des;Object.assign(this,{x:0,y:0,z:.4,g:0,fl:0,s:1,vis:0,ras:null,rs:0,h:0});S.fx.push(this)}
  f(dt){const M=this.M;if(!this.vis){M.r.g.visible=false;return}if(M.r.flip!==!!this.fl){M.r.flip=!!this.fl;M.r.quadro(0)}this.des(M.limpa(),this,dt);poeGira(M,this.x,YV+this.y,this.z,this.g*Math.PI/180,this.fl,this.s);if(this.ras&&(this.rs-=dt)<0){this.rs=.045;this.S.rastro(M,this.ras)}}
  some(){this.M.some()}
}
// mar de nuvens: faixa que corre sem fim, para as coisas nascerem de dentro dela
class Banco8{
  constructor(S,z,cor,a,k,e=.03){this.S=S;this.k=k;this.n=[];for(let i=0;i<2;i++){const l=new Lam(1000,UI.retrato?520:190,500,80,e,{ordem:z>0?6:-1,at:.2,a}),X=l.limpa();for(let w=0;w<(UI.retrato?9:2);w++){const N=20,m=w%2;const G=X.createLinearGradient(0,66+w*52-46,0,66+w*52+62);G.addColorStop(0,cor[2]);G.addColorStop(.28,cor[2]);G.addColorStop(.3,cor[1]);G.addColorStop(.62,cor[1]);G.addColorStop(.64,cor[0]);for(const[c,dy]of[[cor[3],-5],[G,0]])for(let j=0;j<N;j++){const x=(j+m*.5)*1000/N,r=24+30*Math.pow(hash(j,k*9+w*5+3),1.4),y=66+w*52+15*Math.sin(j*1.7+w*2.3+k)+9*Math.sin(j*.8+w);for(const q of[-1000,0,1000])Px.elo(X,x+q,y+dy,r*1.6,r*.95,c)}X.fillStyle=G;X.fillRect(0,76+w*52,1000,110)}this.n.push(l)}this.L=1000*e;this.z=z;this.y=-9;this.x=0;this.vis=0;S.fx.push(this)}
  f(dt){this.x=(this.x+this.S.ceu.v[0]*this.k*dt)%this.L;const cx=this.S.C.x;this.n.forEach((l,i)=>{let x=this.x+(i-.5)*this.L;while(x<cx-this.L)x+=2*this.L;while(x>cx+this.L)x-=2*this.L;l.poe(x,YV+this.y,this.z);l.m.color.copy(this.S.ceu.cor);l.M.visible=!!this.vis})}
  some(){for(const l of this.n)l.some()}
}
{const P=Voo8.prototype,passo0=P.passo,ui0=P.ui,limpa0=P.limpa,ela0=P.ela;
P.passo=function(d0){if(this.dir){this.musT=null;const q=Bat.robo;this.dir.passo(d0*(q&&q.ve||1));if(this.slo<=0)this.slo=1e-4}passo0.call(this,d0);if(this.dir){Gfx.g.fov=this.C.fov||30;const c=this.ceu;c.L.forEach((n,i)=>{n.M.visible=hash(i,21)<c.dens})}const c=this.M.r.m.color,k=this.F.tom||0;c.setRGB(lerp(1,.2,k),lerp(1,.13,k),lerp(1,.36,k))};
P.limpa=function(){this.dir=null;Bat.desenho=null;Bat.grito=null;this.xk=this.R?.67:1;this.yk=this.R?1.55:1;this.F.des=null;this.F.tom=0;this.ceu.dens=1;limpa0.call(this)};
P.ela=function(X,cab){this.F.des?this.F.des(X,cab):ela0.call(this,X,cab)};
P.ui=function(){const d=this.dir;if(!d){ui0.call(this);return}const X=UI.x,W=UI.W,H=UI.H,R=UI.retrato;d.ui(X,W,H,R);X.save();X.lineCap='round';for(const l of this.La)this.marca(l,X);X.restore();Bat.tracoUI(UI.dt);if(this.gm.ink.length>1&&In.mao!=='tecla'&&!d.tr)Bat.tinta(this.gm.ink,'255,255,255',.95,.9);
  for(const q of this.selos)UI.t(q.t,q.x,q.y-20-q.k*46,{s:q.q===2?32:26,p:800,al:'center',c:q.q===2?'#fff':q.q?'#9fe4ff':'#ff8a96',a:1-Math.pow(q.k/.6,2)});
  if(this.fala_&&this.falaP){const f=this.fala_,p=this.falaP[f.q]&&this.falaP[f.q]();if(p){const l=UI.larg(trad(f.t),{s:25,p:800})+36,x=clamp(p.x-l/2,10,W-l-10),a=Math.min(1,f.k*8,(f.d-f.k)*5);X.save();X.globalAlpha=a;X.fillStyle='#fffaf0';p.y=clamp(p.y,H*.088+56,H*.88);UI.forma(x,p.y-44,l,44,10);X.fill();X.lineWidth=2.5;X.strokeStyle='#4a3a70';X.stroke();X.restore();UI.t(f.t,x+l/2,p.y-14,{s:25,p:800,al:'center',c:'#2a2050',b:0,a})}}
  if(Bat.grito)Bat.gritoUI(R);const k=this.dica();if(k&&!d.tr)UI.t(k[0],W/2,H*(R?.9:.885),{s:R?26:30,p:800,al:'center',max:W-24,c:`rgb(${k[1]})`})};
// enquanto a pessoa desenha, a mao e do traço
const ent0=P.entrada;P.entrada=function(dt){if(this.dir&&this.dir.tr)return;ent0.call(this,dt)};
Object.assign(P,{
  // ela de pe no ar: qualquer pose do chao, com as asas abertas batendo. g: giro do corpo; o.g: peças
  pe(p,g=0,o={}){this.F.des=(X,cab)=>{const F=this.F,t=this.t,s=Math.sin,M=Rig.aff(g,[142,112],[150,150]),q=n=>{const a=Rig.peca('frosty',p,n);return Rig.ap(M,[a[7],a[8]])},a=q('asa_d'),vento=o.vento||0;
      Rig.asaV(X,[a[0]+3,a[1]-9],this.fa-.3,1,-4+g);Rig.des(X,'frosty',p,M,{so:['cabelo'],g:{cabelo:cab-vento}});Rig.asaV(X,[a[0]+3,a[1]+3],this.fa,0,34+g);
      Rig.des(X,'frosty',p,M,{fora:['asa_e','asa_d','cabelo'],g:Object.assign({saia_e:6*s(t*9)-vento*.4,saia_d:-6*s(t*9+1)-vento*.5,saia_centro:4*s(t*8)-vento*.4,coxa_d:3*s(t*3.1),coxa_e:3*s(t*3.1+2)},o.g)})}},
  // correndo: as pernas trocam, a canela dobra atras, a lamina baixa na frente
  corre(g=0,v=15){this.F.des=(X,cab)=>{const p='espera',f=this.dir.r*v,s=Math.sin,sobe=2.2*Math.abs(s(f)),M=Rig.aff(g+7,[142,112],[150,150-sobe]),a=Rig.peca('frosty',p,'asa_d'),r=Rig.ap(M,[a[7],a[8]]),d=(so,G,N)=>Rig.des(X,'frosty',p,N||M,{so,g:G});
      Rig.asaV(X,[r[0]+3,r[1]-9],this.fa-.3,1,-2+g);d(['cabelo'],{cabelo:-20+cab*.5+5*s(f*2)});Rig.asaV(X,[r[0]+3,r[1]+3],this.fa,0,36+g);d(['saia_fundo'],{saia_fundo:-14});
      for(const[c,k,h]of[['coxa_d','canela_d',0],['coxa_e','canela_e',3.1416]]){const A=Rig.peca('frosty',p,c),B=Rig.peca('frosty',p,k),pc=[A[7],A[8]],pk=[B[7],B[8]],o=s(f+h),j=Math.max(0,-Math.cos(f+h)),N=Rig.mul(M,Rig.aff(6+40*o,pc,pc));Rig.des(X,'frosty',p,N,{so:[c]});Rig.des(X,'frosty',p,Rig.mul(N,Rig.aff(-10-62*j,pk,pk)),{so:[k]})}
      Rig.des(X,'frosty',p,M,{fora:['asa_e','asa_d','cabelo','saia_fundo','coxa_d','coxa_e','canela_d','canela_e'],g:{saia_e:-10+8*s(f*2),saia_d:-20+8*s(f*2+1),saia_centro:-14+7*s(f*2+.5),espada:-4+3*s(f*2),braco_e_baixo:2*s(f*2)}})}},
  ras(o={}){this.F.des=(X,cab)=>Rig.rasante(X,150,150,{incl:o.incl??-58,esp:o.esp??6,fase:this.fa,leque:this.leque(o.incl??-58),cab:-8+cab*.6,sai:5*Math.sin(this.t*10),per:8*Math.sin(this.t*5)})},
  // corte gigante: atravessa a tela, com um fio branco dentro
  gig(x,y,r,g,cor='gelo',o={}){Gfx.talho(x,YV+y,1.4,r,g,cor,{esp:.15,dur:.55,px:.02,des:.45,...o});Gfx.talho(x,YV+y,1.42,r*.96,g,'luz',{esp:.06,dur:.42,px:.02,des:.4,...o})},
  // a asa i vira vidro e estoura: cacos ao longo dela inteira
  estoura(i,f=1,g=-30){const v=this.v;for(let u=.08;u<1.02;u+=.085){const[x,y]=this.alvoA(i,u)();for(let j=0;j<5*f+3;j++){const a=rnd(0,6.28),q=rnd(1.5,9)*(.6+.5*f);Gfx.p({x:x+rnd(-.35,.35),y:YV+y+rnd(-.35,.35),z:.8,vx:Math.cos(a)*q,vy:Math.sin(a)*q+1,g:7,s:rnd(.16,.62)*(.8+.3*f),s1:.04,cor:[0xe8fbff,0x9adfff,0xd8a8ff,0xffffff][j%4],vida:rnd(.6,1.5),tipo:'caco',vr:rnd(-10,10),normal:1})}}v.asa[i]=3;v.ga[i]=1;Som.toca('quebra');Som.toca('caco');Som.toca('impacto');Bat.clarao(.9,.97,1,.45);Gfx.bate(1);this.D.cor=1;v.p.boca=1;mola8(v,'pes',-420);Som.toca('uivo',{tom:.5});Gfx.u.croma.value=.012},
  gela(i){const v=this.v;v.asa[i]=2;v.ga[i]=0;Som.toca('congela');for(let u=.1;u<1;u+=.12){const[x,y]=this.alvoA(i,u)();for(let j=0;j<4;j++)Gfx.p({x:x+rnd(-.5,.5),y:YV+y+rnd(-.4,.5),z:.7,vx:rnd(-.6,.6),vy:rnd(-.4,1.4),s:rnd(.14,.42),s1:.03,cor:[0xffffff,0xaee8ff][j%2],vida:rnd(.5,1.2),tipo:'floco',vr:3})}},
  // aparar uma garra no meio do plano: o mesmo gesto de sempre
  garraC(t,at){const Q=this.dir,F=this.F,D=this.D,b=Q.bt(t);Q.lento(t-.16,t+.02,.42);this.lance(b,'apara',[-1,-.05],at,{e:.8,ok:q=>{const[x,y]=this.fp(),X=x-1.3;this.pe('golpe',-4,{vento:16});F.kx=.5;Som.toca('bandeja',{tom:1.35,varia:0});Som.toca('batida');Gfx.lua(X,YV+y+.3,1,2,q>1?'ouro':'gelo',{vx:-3.6,dir:-1,dur:.34,px:.016,ordem:8});Gfx.faisca(X-.3,YV+y+.3,1,q>1?34:18,0xffe0a0,1.3);Gfx.onda(X-.3,YV+y+.3,1,{r:2.6,cor:0xffe2b0,dur:.3});Gfx.bate(.45);Q.soco(.06);Bat.para(q>1?.12:.07);D.kx=-1.5;D.cor=.7;mola8(this.v,'pes',-300);Bat.clarao(1,.95,.82,.35)},nao:()=>{const[x,y]=this.fp();this.pe('dano',10);for(let i=0;i<3;i++)Gfx.talho(x,YV+y+.3,1,2.4,-52+i*13,'umbra',{esp:.1,dur:.34});F.kx=1.6}})},
});}

// a raiz e a ponta de cada asa acompanham a abertura
Voador.prototype.asaP=function(i,u=.6){const A=ASAV[i],r=([22,56,34,66][i]+this.p.ab*[.5,1,.5,1][i])*Math.PI/180;return this.mundo(A.o[0]-Math.cos(r)*170*u,A.o[1]-Math.sin(r)*170*u)};
