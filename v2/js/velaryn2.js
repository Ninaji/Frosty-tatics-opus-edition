// Velaryn em degraus, pelo mapa de conceito do user: Alto-Velaryn em cima, a Baixa Luminaria no meio, a Margem dos Estaleiros
// na agua e uma ponte ate os Aneis do Rio. O castelo, o penhasco, as quedas e o lago estao em velaryn2-cenario.js.
// Carrega depois de aviso.js, historia8.js e castelo8.js, e antes de main.js.
const V2={
  W:62,H:40,ALTO:6.8,MEIO:3.4,CAIS:.9,PONTE:1.9,
  // lugares que a historia usa
  P:{porta:[4.9,10.7],leste:[53.2,29.6],praca:[25.6,21.2],ralo:[31.4,20.4],guilda:[8.5,9.3]},
  // coordenadas da rua antiga que aparecem na historia e nas viagens
  DE:{'66.5,10':'leste','67.4,10':'leste','24.5,10':'praca','31.5,15':'ralo','8.5,9.3':'guilda'},
  // bairros, para o nome que aparece ao entrar
  B:[['alto','Alto-Velaryn','Praça das Chamas Unidas',(x,z)=>z<13&&x<29],['baixa','Baixa Luminária','Forja, casa de chá e fonte',(x,z)=>z>=17&&z<23&&x<34],['cais','Margem dos Estaleiros','Correio e barcos',(x,z)=>z>=27&&x<36],['aneis','Anéis do Rio','Alfândega e caminho das docas',(x,z)=>x>=46]],
};
{const W=V2.W,H=V2.H,g=Array.from({length:H},()=>Array(W).fill(' ')),R=(x0,z0,x1,z1,c)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++)g[z][x]=c},P=(x,z,c)=>{g[z][x]=c};
  // Alto-Velaryn: mosaico claro, caminho de marmore, terraco a leste
  R(3,8,28,13,'.');R(3,4,22,8,'.');R(4,4,12,8,'H');R(14,4,21,8,'H');R(3,9,23,11,':');
  // Baixa Luminaria
  R(3,17,33,23,'-');R(3,13,18,17,'-');R(3,13,16,17,'H');R(23,14,33,17,'-');R(3,18,33,20,',');R(23,13,33,14,'-');R(21,14,23,17,' ');R(21,17,23,23,' ');R(21,18,23,21,';');R(24,17,32,22,',');
  // escadas
  R(18,12,21,17,'"');R(24,23,27,27,'"');
  // Margem dos Estaleiros
  R(8,27,36,32,';');R(8,23,9,27,';');R(9,23,21,27,'H');R(27,23,34,27,';');R(9,28,36,30,',');
  // ponte e ilha
  R(36,28,46,31,':');for(let z=22;z<37;z++)for(let x=44;x<58;x++)if(Math.hypot((x+.5-51.2)/5.9,(z+.5-29.4)/4.9)<1)g[z][x]='-';R(46,28,57,31,',');R(56,29,60,31,';');
  // quem esta onde
  P(3,10,'A');P(4,8,'Q');P(8,8,'1');P(14,10,'F');P(20,8,'8');P(25,9,'4');P(7,17,'2');P(13,17,'O');P(29,20,'N');P(31,18,'G');P(28,15,'3');P(12,27,'7');P(31,30,'9');P(48,28,'5');P(58,29,'S');
  V2.g=g.map(r=>r.join(''))}
Object.assign(MAPAS.velaryn,{nome:'Velaryn',sub:'A cidade das Sete Portas',g:V2.g,fora:' ',aberto:1,agua:null,chao:{a:'t_calcada2',b:'t_muro',cor:0xffffff},reta:0,sobe:null,casas:0,degrau:.3,obj:()=>objVelaryn(),
  lim:[7.4,53.5,6,31],
  alto:[[3,13,33,23,V2.MEIO],[21,13,23,23,V2.MEIO-.62],[21,18,23,21,V2.MEIO],[3,4,28,13,V2.ALTO],[18,12,21,17,V2.ALTO,V2.MEIO,'z'],[8,23,36,32,V2.CAIS],[21,23,23,27,0],[24,23,27,27,V2.MEIO,V2.CAIS,'z'],[36,28,40,32,V2.CAIS,V2.PONTE,'x'],[40,28,42,32,V2.PONTE],[42,28,46,32,V2.PONTE,V2.CAIS,'x'],[46,22,60,37,V2.CAIS]],
  piso:{a:'t_calcada2',t:{'.':'t_mosaico',':':'t_lajota','-':'t_calcada2',',':'t_muro',';':'t_conves','"':'t_castelo',H:'t_muro'},parede:'t_castelo',base:'t_castelo',cor:0xc4b8c6,s:.32,sp:.5,semG:()=>true},
  sob:{A:':',Q:'.',1:'.',F:'.',8:'.',4:'.',2:'-',O:'-',N:',',G:',',3:'-',7:';',9:';',5:',',S:';'},
  e:Object.assign({},MAPAS.velaryn.e,{A:{t:'nada',dx:1.4,dz:.2},F:{t:'fogo',dx:-1.6,dz:.6},N:Object.assign({},MAPAS.velaryn.e.N,{dir:0}),S:{t:'saida',w:1,h:1.8,dx:-2.4,dz:.2,f:()=>V.leste()}}),
  monta(m,C){Vel.monta(m,C)}});
// ---- lugar antigo vira lugar novo, tambem em jornadas gravadas dentro da cidade ----
V2.muda=p=>{const k=V2.DE[p.join()];if(k)return V2.P[k].slice();return null};
// da rua antiga para a cidade nova: o ponto conhecido mais perto (rua de 70 por 17)
V2.velho=([x,z])=>{const L=[[4.5,10,'porta'],[8.5,9.3,'guilda'],[9.5,14,[13.4,11.4]],[18.5,9.5,[13.5,18.4]],[24.5,10,'praca'],[30,9.5,[7.5,18.4]],[31.5,15,'ralo'],[38,9.5,[27.4,16.4]],[43.5,10,[25.5,24]],[43,15,[31.5,29]],[49,11,[45,29.5]],[60,10,'leste'],[67,10,'leste']];let b=null,q=9e9;for(const l of L){const d=Math.hypot(x-l[0],z-l[1]);if(d<q){q=d;b=l[2]}}return(typeof b==='string'?V2.P[b]:b).slice()};
{const n0=Jogo.novo;Jogo.novo=function(){n0.call(this);this.flags.vel2=1};Jogo.flags.vel2=1;
 const a0=Jogo.abre;Jogo.abre=function(){const r=a0.call(this);if(r&&!this.flags.vel2){this.flags.vel2=1;if(this.mapa==='velaryn')this.em=this.em?V2.velho(this.em):null}return r};
 const c0=Campo.abre;Campo.abre=function(id,em){if(id==='velaryn'&&Array.isArray(em))em=V2.muda(em)||em;c0.call(this,id,em);this.trilho=null;if(id==='velaryn')Vel.fecha();if(this.M.degrau){
   // cada parapeito desenhado tambem segura o passo, na mesma linha
   for(const B of Vel.bordas(this)){const[P,Q]=B.p,ox=-B.a*.14,oz=-B.b*.14;Cena.corpos.push([Math.min(P[0],Q[0])+ox-.1,Math.min(P[1],Q[1])+oz-.1,Math.max(P[0],Q[0])+ox+.1,Math.max(P[1],Q[1])+oz+.1])}this.assenta()}};
}
Object.assign(Campo,{
  // ninguem nasce dentro de casa, de agua ou de degrau: anda ate o lugar livre mais perto
  assenta(){const u=this.eu;if(!this.bate(u.x,u.z,.26))return;for(let r=.4;r<9;r+=.4)for(let i=0;i<16;i++){const a=i/16*6.283,x=u.x+Math.cos(a)*r,z=u.z+Math.sin(a)*r;if(!this.bate(x,z,.3)){for(const h of this.her){h.x=x;h.z=z;h.poe()}this.rastro=this.rastro.map(()=>[x,z]);this.camera(1);return}}},
  // ---- clique longe: o caminho sobe as escadas sozinho, em vez de bater na parede do degrau ----
  passavel(x,z,X,Z){if(this.solT(this.t(X+.5,Z+.5)))return false;const c=[X+.5,Z+.5];if(this.bate(c[0],c[1],.24)||this.corpo((x+X+1)/2,(z+Z+1)/2,.1))return false;return Math.abs(this.alt(x+.5,z+.5)-this.alt(...c))<.9},
  caminho(tx,tz,perto){const u=this.eu,s=[Math.floor(u.x),Math.floor(u.z)],T=[Math.floor(tx),Math.floor(tz)],K=(x,z)=>z*this.w+x,de=new Map([[K(...s),null]]),cu=new Map([[K(...s),0]]),F=[[0,...s]];let m=null,mq=9e9,n=0;
    while(F.length&&n++<4000){let b=0;for(let i=1;i<F.length;i++)if(F[i][0]<F[b][0])b=i;const[,x,z]=F.splice(b,1)[0],d=Math.hypot(x-T[0],z-T[1]);if(d<mq){mq=d;m=[x,z]}if(d<=(perto?1.01:0))break;
      for(const[a,b2]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Z=z+b2;if(!this.passavel(x,z,X,Z))continue;if(a&&b2&&(!this.passavel(x,z,X,z)||!this.passavel(x,z,x,Z)))continue;const c=cu.get(K(x,z))+(a&&b2?1.414:1),k=K(X,Z);if(cu.has(k)&&cu.get(k)<=c)continue;cu.set(k,c);de.set(k,[x,z]);F.push([c+Math.hypot(X-T[0],Z-T[1]),X,Z])}}
    if(!m)return null;const L=[];let p=m;while(p){L.unshift([p[0]+.5,p[1]+.5]);p=de.get(K(...p))}return L},
  reto(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.2);let y=this.alt(...a);for(let i=1;i<=n;i++){const x=lerp(a[0],b[0],i/n),z=lerp(a[1],b[1],i/n),q=this.alt(x,z);if(this.bate(x,z,.3)||Math.abs(q-y)>.3)return false;y=q}return true},
  // onde o raio do clique toca o chao, com os andares de verdade
  chaoSob(px,py){const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(px/UI.W*2-1,1-py/UI.H*2),Gfx.cam);const o=r.ray.origin,d=r.ray.direction;for(let t=4;t<70;t+=.12){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;const c=this.t(x,z);if(y<=this.alt(x,z)&&(c!==' '||y<=0))return[x,z]}return null},
});
{const b0=Campo.bate;Campo.bate=function(x,z,r,q){if(b0.call(this,x,z,r,q))return true;const L=this.M&&this.M.degrau;if(!L)return false;const y=this.alt(x,z);for(const[i,j]of[[-r,-r],[r,-r],[-r,r],[r,r]])if(Math.abs(this.alt(x+i,z+j)-y)>L)return true;return false};
 const p0=Campo.perto;Campo.perto=function(){const e=p0.call(this);if(e&&this.M.degrau&&e.x!=null&&Math.abs(this.alt(e.x,e.z)-this.alt(this.eu.x,this.eu.z))>1){e.mudo_=e.mudo;e.mudo=true;const r=p0.call(this);e.mudo=e.mudo_;return r}return e};
 const t0=Campo.toque;Campo.toque=function(px,py){if(!this.M.degrau)return t0.call(this,px,py);this.trilho=null;let m=null,d=70;for(const e of this.ents){if(!this.rotulo(e)&&e.t!=='luta')continue;const s=Gfx.projeta(e.x,.8,e.z),q=Math.hypot(s.x-px,s.y-py);if(q<d){d=q;m=e}}const u=this.eu;
   if(m&&Math.hypot(m.x-u.x,m.z-u.z)<1.7&&Math.abs(this.alt(m.x,m.z)-this.alt(u.x,u.z))<1){this.usa(m);return}
   const p=m?[m.x,m.z]:this.chaoSob(px,py);if(!p)return;const a=this.perto();if(!m&&a&&Math.hypot(p[0]-u.x,p[1]-u.z)<.9){this.usa(a);return}
   const L=this.caminho(p[0],p[1],!!m);if(!L)return;const fim=L[L.length-1];if(!m&&Math.hypot(p[0]-fim[0],p[1]-fim[1])<1.2&&!this.bate(p[0],p[1],.28)&&this.reto(fim,p))L.push(p);
   const Q=[];let i=0;L[0]=[u.x,u.z];while(i<L.length-1){let j=L.length-1;while(j>i+1&&!this.reto(L[i],L[j]))j--;Q.push(L[j]);i=j}
   this.trilho=Q;this.trE=m;const f=m?[m.x,m.z]:Q[Q.length-1]||p;Gfx.onda(f[0],this.alt(...f)+.05,f[1],{chao:1,r:.7,cor:0xffe8a0,dur:.4});this.segue()};
 Campo.segue=function(){const T=this.trilho;if(!T||this.dest)return;const p=T.shift();if(p){this.dest={x:p[0],z:p[1],e:null,t:5};return}this.trilho=null;const e=this.trE;this.trE=null;if(e&&!e.fora&&Math.hypot(e.x-this.eu.x,e.z-this.eu.z)<2.3)this.usa(e)};
 const s0=Campo.passo;Campo.passo=function(dt){if(this.on&&this.trilho){if(Hist.roda||this.trava||In.dir.x||In.dir.y||In.ptr.down&&In.ptr.campo&&this.seg>.13)this.trilho=null;else this.segue()}const r=s0.call(this,dt);if(this.on&&this.M.degrau)this.bairro(dt);return r};
 // ---- camera: perto do lago ela abaixa e mostra o castelo ----
 const sm=(a,b,v)=>{const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)};
 V2.vista=(x,z)=>{if(z<13.2)return[sm(20.5,24.6,x),7.6];if(z<23)return[.9*sm(25,30.4,x),3.4];if(z<27)return[.5*sm(26,31,x),2];return[sm(27,35,x),lerp(1.5,-3,sm(36,53,x))]};
 const k0=Campo.camera;Campo.camera=function(c){if(!this.M||!this.M.degrau||this.camO)return k0.call(this,c);const u=this.eu,L=this.limite,R=UI.retrato,y=this.alt(u.x,u.z),[v,dx]=V2.vista(u.x,u.z),alto=sm(14,12.6,u.z),q=this.inclina?this.inclina(u,L,c):{x:0,z:0,d:0},f=1-v*.8;
   const b={p:lerp(.52,.43,alto),d:R?11:14.5,y:.7},w={p:u.z<13.2?.11:.135,d:R?13.5:u.z<13.2?21:17.5,y:u.z<13.2?2.6:u.z<23?2.4:2.9};Gfx.vel=c?99:3.4;
   Gfx.foca({x:clamp(u.x,R?3:L[0],R?this.w-3:L[1])+q.x*f+dx*v*(R?.22:1),y:y+lerp(b.y,w.y,v),z:clamp(u.z,L[2],L[3])-.2+q.z*f,d:lerp(b.d,w.d,v)+q.d*f,yaw:0,pitch:lerp(b.p,w.p,v),fov:30,rolo:0},c);
   // o desfoque de maquete se abre para o castelo ficar nitido
   Gfx.u.faixa.value=lerp(.2,.4,v);Gfx.u.desf.value=lerp(.95,.6,v)};
 // ---- nome do bairro, uma vez por jornada ----
 Campo.bairro=function(dt){if(this.id!=='velaryn')return;const u=this.eu,b=V2.B.find(q=>q[3](u.x,u.z)),N=this.nb;if(N){N.t+=dt;if(N.t>3)this.nb=null}if(!b||Hist.roda||Hist.preto>.1||this.nomeT<3.2||this.nb)return;const k='bv:'+b[0];if(Jogo.flags[k])return;Jogo.flags[k]=1;this.nb={t:0,n:b[1],s:b[2]}};
 const u0=Campo.ui;Campo.ui=function(){u0.call(this);const N=this.nb;if(!N||!this.on||Hist.pr)return;const a=clamp(Math.min(N.t*2.4,(3-N.t)*1.8),0,1),R=UI.retrato,y=UI.H*(R?.2:.17);UI.t(N.n,UI.W/2,y,{s:R?30:38,f:'g',al:'center',c:'#fff3d8',a,max:UI.W-40});UI.t(N.s,UI.W/2,y+26,{s:R?17:19,p:700,al:'center',c:COR.gelo,a,max:UI.W-40})};
}
if(typeof NOVO_IMG!=='undefined')NOVO_IMG.push('t_penhasco','t_relva','t_castelo','t_janelac','t_serra1','t_serra2','t_mosaico','t_lajota');
if(typeof NOVO!=='undefined')for(const n of['t_penhasco','t_relva','t_castelo','t_janelac','t_serra1','t_serra2','t_mosaico','t_lajota'])if(!NOVO.includes('img/'+n+'.webp')){NOVO.push('img/'+n+'.webp');if(typeof Raiz!=='undefined')Raiz.novo.add('img/'+n+'.webp')}
if(typeof EN!=='undefined')Object.assign(EN,{"Alto-Velaryn":"High Velaryn","Praça das Chamas Unidas":"Square of the United Flames","Forja, casa de chá e fonte":"Forge, tea house and fountain","Margem dos Estaleiros":"Shipwrights' Bank","Correio e barcos":"Post office and boats","Anéis do Rio":"River Rings","Alfândega e caminho das docas":"Customs and the way to the docks"});
Object.assign(LUZES.velaryn,{fundo:0x2c4488,neb:0x4a649c,ceu:0xc4d0ff,chao:0x5c5478,amb:.8,sol:0xffd2a4,solF:.62,dir:[-9,19,9],n0:34,n1:120});
// a primeira vez em Velaryn: o castelo, as quedas e o lago; depois a camera volta ate a Frosty, na porta do Alto
V2.chegada=function*(u){const R=UI.retrato;Campo.camO={x:33.5,z:9,y:V2.ALTO+3.4,d:R?15:19,pitch:.13,fixo:0};Gfx.vel=99;Gfx.foca({x:33.5,z:9,y:V2.ALTO+3.4,d:R?15:19,pitch:.13,yaw:0,fov:30},1);yield* espera(.2);yield* Hist.fade(0,1.2);yield* espera(Bat.robo?.2:2.6);Campo.camO={x:u.x+2.6,z:u.z-.9,d:R?10.5:12.5,pitch:.45,y:V2.ALTO+.7};yield* espera(.2);if(!Bat.robo)yield* espera(1.6)};

// nos mapas com andares, o rotulo e a seta do mouse seguem a altura do chao
{const comAlt=f=>function(...a){if(!this.M||!this.M.alto||!this.on)return f.apply(this,a);const p0=Gfx.projeta;Gfx.projeta=(x,y,z)=>p0.call(Gfx,x,y+Campo.alt(x,z),z);try{return f.apply(this,a)}finally{Gfx.projeta=p0}};Campo.ui=comAlt(Campo.ui);Campo.passo=comAlt(Campo.passo)}
