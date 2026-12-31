// Nexovar em degraus, pelo mapa de conceito do user: a Rua dos Azulejos em cima, o Largo do Cano embaixo dela, a ponte sobre o vale
// do Rio Amarelo e o Cais da Companhia do outro lado. O planalto com o Paco das Torres, os Baixos e os dirigiveis estao em nexovar2-cenario.js.
// Carrega depois de velaryn2.js (usa o passo em degraus, o caminho do clique e as pecas de la) e antes de main.js.
const N2={
  W:66,H:28,RUA:3.4,LARGO:0,CAIS:4.8,VALE:-8,
  B:[['nx:rua','Rua dos Azulejos','Torre do Sino e lojas',(x,z)=>x<27&&z<16.2],['nx:largo','Largo do Cano','A cidade antiga, na sombra da rua',(x,z)=>x<28&&z>21.4],['nx:vale','Ponte do Vale','Lá embaixo, os Baixos e o Rio Amarelo',(x,z)=>x>30&&x<39],['nx:cais','Cais da Companhia','De onde saem os dirigíveis',(x,z)=>x>42.5]],
};
{const W=N2.W,H=N2.H,g=Array.from({length:H},()=>Array(W).fill('o')),R=(x0,z0,x1,z1,c)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++)g[z][x]=c},P=(x,z,c)=>{g[z][x]=c};
  // Rua dos Azulejos
  R(2,8,28,17,'.');R(2,12,28,15,',');R(4,4,27,8,'H');
  // escada e Largo do Cano
  R(4,17,28,25,'-');R(4,21,28,23,'+');R(19,16,22,21,'"');R(23,17,25,25,'o');R(23,21,25,23,';');R(4,17,19,18,'H');R(25,17,28,18,'H');
  // ponte do vale
  R(28,12,41,15,';');
  // Cais da Companhia, no mesmo lugar de antes
  R(41,8,65,15,'.');R(41,12,65,14,',');R(42,4,64,8,'H');R(46,15,48,21,';');R(58,15,60,21,';');
  // quem esta onde
  P(2,13,'A');P(5,13,'1');P(12,9,'2');P(13,19,'3');P(26,10,'4');P(26,20,'5');P(16,23,'6');P(22,9,'9');P(12,15,'F');P(6,22,'K');
  P(44,10,'7');P(61,10,'0');P(51,11,'8');P(47,20,'N');P(58,20,'S');
  N2.g=g.map(r=>r.join(''))}
Object.assign(MAPAS.nexovar,{g:N2.g,fora:'o',vazioFora:1,nuvens:null,semceu:1,degrau:.3,trilha:',',
  lim:[7.6,57.5,6.4,19],sobe:null,reta:0,
  alto:[[2,3,28,17,N2.RUA],[4,17,28,25,N2.LARGO],[19,16,22,21,N2.RUA,N2.LARGO,'z'],[28,12,41,15,N2.RUA,N2.CAIS,'x',1],[41,3,65,15,N2.CAIS],[46,15,48,21,N2.CAIS],[58,15,60,21,N2.CAIS]],
  piso:{a:'t_calcp',t:{',':'t_onda','-':'t_muro','+':'t_calcada2',';':'t_conves','"':'t_marmore',H:'t_muro'},parede:'t_azulejo',base:'t_nxpedra',bcor:0xffffff,cor:0xd8ccd0,s:.3,fundo:1.5},
  sob:{A:',',1:',',2:'.',3:'-',4:'.',5:'-',6:'-',9:'.',F:'.',K:'-',7:'.',0:'.',8:'.',N:';',S:';'},
  monta(m,C){Nex.monta(m,C)}});
Object.assign(MAPAS.nexovar.e.A,{dx:1.8,dz:.4});MAPAS.nexovar.e.F.dz=0;
Object.assign(LUZES.nexovar,{fundo:0xc88c80,neb:0xd89c8c,n0:62,n1:215});
{const ce=Cena.estrelas;Cena.estrelas=function(...a){if(Campo.M&&Campo.M.semceu&&Campo.on)return;return ce.apply(this,a)};
 const c0=Campo.abre;Campo.abre=function(id,em){c0.call(this,id,em);if(id==='nexovar')Nex.fecha()};
 // ---- camera: na ponte e na beira da rua ela abaixa e abre para o vale, o planalto e o Paco das Torres ----
 const sm=(a,b,v)=>{const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)};
 N2.vista=(x,z)=>z>16.4&&x<30?[.0,0]:z>15.2?[.45,0]:[sm(22.5,29,x)*(1-sm(40.5,45.5,x)),0];
 const k0=Campo.camera;Campo.camera=function(c){if(this.id!=='nexovar'||this.camO)return k0.call(this,c);const u=this.eu,L=this.limite,R=UI.retrato,y=this.alt(u.x,u.z),[v]=N2.vista(u.x,u.z),q=this.inclina?this.inclina(u,L,c):{x:0,z:0,d:0},f=1-v*.8,cais=u.z>15.2&&u.x>40;
   const b={p:.42,d:R?12:15.4,y:u.x<30&&u.z<16?lerp(2.1,.9,clamp((u.z-10)/5,0,1)):1.15},w=cais?{p:.4,d:R?13:17,y:1.2,f:30}:{p:.25,d:R?15:19.5,y:2.1,f:37},x=clamp(u.x,R?3:L[0],R?this.w-3:L[1]);Gfx.vel=c?99:3.4;
   Gfx.foca({x:(cais?x:lerp(x,lerp(x,34.4,R?.12:.62),v))+q.x*f,y:y+lerp(b.y,w.y,v),z:clamp(u.z,L[2],u.x<30&&u.z>17?21.8:L[3])-.2+q.z*f,d:lerp(b.d,w.d,v)+q.d*f,yaw:0,pitch:lerp(b.p,w.p,v),fov:lerp(30,w.f,v),rolo:0},c);
   Gfx.u.faixa.value=lerp(.2,cais?.3:.42,v);Gfx.u.desf.value=lerp(.95,.55,v)};
 // ---- nome do bairro, uma vez por jornada ----
 const b0=Campo.bairro;Campo.bairro=function(dt){if(this.id!=='nexovar')return b0.call(this,dt);const B=V2.B,i=this.id;V2.B=N2.B;this.id='velaryn';try{b0.call(this,dt)}finally{V2.B=B;this.id=i}};
}
// a primeira vez em Nexovar: o planalto, o vale e a ponte; depois a camera volta ate o grupo e a conversa segue igual
N2.chegada=function*(u){const R=UI.retrato,D=R?.72:1;let sai=0;In.ptr.click=false;
  const ate=function*(t,o){Campo.camO=o;let k=0;while(k<(Bat.robo?.1:t)&&!sai){k+=(yield)||0;if(In.come('ok')||In.come('volta')||In.ptr.click){In.ptr.click=false;sai=1}}};
  Campo.camO={x:33.6,z:13,y:-2.2,d:24*D,pitch:.13};Campo.camera(1);yield* ate(1.7,Campo.camO);yield* ate(2.9,{x:34.4,z:12,y:N2.CAIS+2.6,d:26*D,pitch:.17});yield* ate(1.4,{x:u.x+2,z:u.z-.6,d:R?10.5:12.5,pitch:.46,y:N2.RUA+.7});Campo.camO=null};
{const e0=H5n.entra;H5n.entra=function*(){yield* N2.chegada(Campo.eu);yield* e0.call(this)}}
if(typeof EN!=='undefined')Object.assign(EN,{"Rua dos Azulejos":"Azulejo Street","Torre do Sino e lojas":"Bell Tower and shops","Largo do Cano":"Pipe Square","A cidade antiga, na sombra da rua":"The old town, in the shade of the street","Ponte do Vale":"Valley Bridge","Lá embaixo, os Baixos e o Rio Amarelo":"Far below, Lowtown and the Yellow River","Cais da Companhia":"Company Wharf","De onde saem os dirigíveis":"Where the airships leave"});
