// Frosty so ganha a forma de luz no fim da historia; ate la, o corpo e so umbra e os glifos acendem aos poucos.
const formaLuz=()=>!!(Jogo.flags.fim||Jogo.flags.luz),folhaLuta=id=>id==='frosty'?(formaLuz()?'b_luz':'b_frosty'):HEROES[id].sprite;
// Cena de luta: anima o que o core.js decide, le os apertos no tempo certo e desenha a interface.
const LADOS={h:[[[2.9,.1]],[[2.3,1.1],[3.9,-.7]],[[1.75,1.05],[3.6,-.1],[5.2,-1.35]]],i:[[[-3.3,0]],[[-2.5,-1],[-4.5,1]],[[-2.3,-1.3],[-5,-.2],[-2.9,1.6]],[[-2.2,-1.4],[-4.7,-1.2],[-2.4,1.5],[-5,1.5]]]};
// heroinas em chibi: altura do corpo em unidades do mundo (pes ate o alto da cabeca); a folha diz quantos pixels o corpo tem
const CHIBI={frosty:1.854,claudia:1.89,baleia:2.016},CORPO={b_claudia:.86,b_baleia:.9};
// em pe a formacao desce para a frente, em diagonal, para as tres nao se cobrirem
const EMPEI=[[[-3.3,0]],[[-2.4,-1.9],[-4.4,.9]],[[-2.3,-2.7],[-4.9,-.7],[-2.6,1.6]],[[-2,-2.9],[-4.9,-1.7],[-2.3,1.2],[-5,1.9]]];
const EMPE=[[[1.2,1.4]],[[.9,1.9],[3.1,.7]],[[.5,2.2],[2.65,1.15],[4.7,.1]]];
class Vis{
  constructor(u,p){this.u=u;const h=u.lado==='h',D=h?null:u.d,F=h?folhaLuta(u.id):D.sprite,at=ATLAS[F],A=h?CHIBI[u.id]*(at.corpo?at.ch/at.corpo:1/(CORPO[F]||.84)):D.h*(u.esc||1),um=u.id==='frosty'&&!formaLuz();this.um=um;this.alt=h?CHIBI[u.id]:at.mag?A*at.unit/at.ch:A;const bo=h&&Boneco.tem(u.id)?new Boneco(u.id,{luz:u.id==='frosty'&&formaLuz(),glifo:um}):null;this.s=new Recorte(F,A,{boneco:bo,tint:u.tint||(D&&D.tint),glifo:um?'g_bfrosty':null,mancha:h?.62:undefined});this.xa=null;if(um)this.s.luz(Jogo.brilho);this.hx=p[0]*(Bat.apert||1);this.hz=p[1];this.voa=D&&D.voa||0;this.caido=!!(D&&D.ar&&u.aberta>0);if(this.caido)this.voa=0;this.x=this.hx;this.z=this.hz;this.reac=0;this.y=0;this.ox=0;this.f=Math.random()*6;this.hp=u.hp/u.hpMax;this.hpL=this.hp;this.morto=!u.vivo;this.pose=0;this.gelo=[];this.tomba=0;this.fl=0;this.ro=0;this.vent=0;if(this.morto&&h)this.tomba=1;if(!h)this.q(0);this.passo(0)}
  get cy(){return this.y+this.voa+this.alt*.48}
  get px(){return this.x+this.ox}
  get larg(){return this.u.lado==='h'?this.alt*.8:this.s.w*(this.s.A.mag||1)}
  passo(dt){const u=this.u,D_=u.d||{};this.f+=dt;if(this.um)this.s.luz(this.luzF==null?Jogo.brilho:this.luzF);if(this.reac>0&&(this.reac-=dt)<=0&&!this.morto)this.s.quadro(this.pose);if(this.siri)this.siriPasso(dt);const c=u.congelado;if(this.s.os)this.s.os.parado=!!c||this.morto;this.ox*=Math.exp(-9*dt);this.fl=Math.max(0,this.fl-dt*5);
    // congelou no ar: despenca com o gelo e so volta a voar quando descongela
    if(D_.poseAr&&!this.caido){if(c){if(this.voa>0){this.vq=(this.vq||0)+dt*16;this.voa=Math.max(0,this.voa-dt*this.vq);this.nog=1;if(!this.voa){Gfx.poeira(this.px,this.z,14,0xd0e8f0,2);Gfx.bate(.5);Som.toca('pancada',{vol:.7})}}}else if(this.nog){this.vq=0;this.voa=Math.min(D_.voa,this.voa+dt*2.6);if(this.voa>=D_.voa)this.nog=0}}
    const b=c||this.morto||this.s.os?0:Math.sin(this.f*2.4),y=this.y+(this.voa?this.voa+(c?0:D_.poseAr?.16*Math.sin((this.s.os?this.s.os.bat||0:0)-2.2):Math.sin(this.f*1.7)*.12):0);this.s.sy=(1+b*.012)*(1-this.tomba*.35)*(1+this.vent*.08);this.s.sx=(1-b*.008)*(1-this.vent*.05);const bo=this.s.bo;if(bo){this.s.sx=this.s.sy=1;const vx=this.xa==null||!dt?0:(this.px-this.xa)/dt;this.xa=this.px;bo.tomba=this.tomba;bo.gira=this.ro;bo.passo(dt,vx,c);if(bo.golpe&&!this.arco){this.arco=1;Gfx.arma(this,bo,{g:this.fxg,n:this.fxn||0});this.fxn=(this.fxn||0)+1}else if(!bo.golpe)this.arco=null}this.s.esc();this.s.pos(this.px,y,this.z);
    // no ar: as asas batem, e a sombra encolhe com a altura. Dois quadros bastam para quem nao tem pecas
    if(D_.voa){if(this.s.os)this.s.os.voo=c||this.morto?0:Math.min(1,this.voa/D_.voa);if(D_.bate&&!c&&!this.morto&&this.pose===0)this.s.quadro(Math.sin(this.f*11)>0?0:2);if(this.s.b){const k=Math.max(.45,1-(y-0)*.2),r=this.s.b.r0||(this.s.b.r0=this.s.b.scale.x);this.s.b.scale.set(r*k*(D_.poseAr?1.5:1),r*k*(D_.poseAr?.62:.5),1);this.s.b.renderOrder=1;this.s.b.position.y=.05}}
    this.s.mesh.rotation.z=bo?0:this.ro+this.tomba*(u.lado==='h'?-1.25:0);const al=u.gelo&&u.geloMax?u.gelo/u.geloMax*.42:0,g=c?1:al,U=this.s.U.uG;U.value+=(g-U.value)*Math.min(1,dt*10);if(this.fl>0)this.s.flash(this.fc[0],this.fc[1],this.fc[2],this.fl);else this.s.U.uF.value.w=0;
    const alvo=u.hp/u.hpMax;this.hp+=(alvo-this.hp)*Math.min(1,dt*12);if(this.hpL>this.hp)this.hpL=Math.max(this.hp,this.hpL-dt*.45);else this.hpL=this.hp;
    if(this.some_){this.s.U.uD.value+=dt*1.3;if(this.s.U.uD.value>1.1){this.s.g.visible=false;this.some_=false}}
    for(const m of this.gelo){m.t+=dt;m.U.p.value=clamp(m.t/.3,0,1);m.M.position.set(this.px,m.y,this.z+m.z);m.M.quaternion.copy(Gfx.cam.quaternion)}}
  cor(r,g,b,a=1){this.fc=[r,g,b];this.fl=a}
  // no ar e no chao cada um usa os quadros que servem: ar e solo trocam a pose pedida pela que tem as patas no lugar certo
  get noAr(){const D=this.u.d;return!!(D&&D.voa)&&!this.caido}
  q(i){this.pedida=i;const D=this.u.d;i=D?(this.noAr?D.poseAr:D.poseChao)?.[i]??i:i;this.pose=i;this.reac=0;this.s.quadro(i)}
  reage(i,d=.32){if(this.u.lado!=='h'||this.morto)return;this.reac=d;this.s.quadro(i)}
  // o caranguejo agarrado no alvo
  gruda(){if(this.siri)return;const s=this.siri=Boneco.bicho('caranguejo',.65,{mancha:0,sombra:false});s.k=0;s.pulo=0;s.quadro(3);s.mesh.renderOrder=3}
  solta(){if(!this.siri)return;const s=this.siri;this.siri=null;s.some()}
  siriPasso(dt){const s=this.siri;s.k+=dt;s.pulo=Math.max(0,s.pulo-dt*4);if(!(this.u.preso>0)||this.morto){this.solta();return}s.pos(this.px+this.larg*.16,this.y+this.voa+this.alt*.6+Math.sin(s.k*5)*.03+s.pulo*.3,this.z+.12);const g=.9+Math.sin(s.k*7)*.12;if(s.gira)s.gira(g,27);else s.mesh.rotation.z=g}
  // cristais desenhados na frente de quem congela: crescem do chao e ficam ate quebrar
  congela(){this.descongela();const G=this.alt>3.4,w=Math.max(1,this.larg)*(G?.55:.5),A=G?.42:.62;for(const[k,cor,z]of[[1,0x8fd4fa,.16],[.8,'gelo',.22]]){const o=Gfx.arco({fica:1,modo:2,x:this.px,y:w/1.0-.08,z:this.z+z,r:w/1.0,a0:Math.max(4,Math.round(w*(k<1?3.1:3.9))),a1:Math.min(1.9,this.alt*A*k*1.16/w),cauda:k<1?.85:.7,cor,px:.0145,ordem:4});this.gelo.push({M:o.M,U:o.U,t:k<1?-.06:0,y:w-.08,z})}}
  descongela(){for(const m of this.gelo){Gfx.scene.remove(m.M);Gfx.larga(m.M.material)}this.gelo=[]}
}
const Bat={
  on:false,nums:[],avisos:[],lento:1,
  v(u){return this.vis.get(u)},
  // ---------- entrada ----------
  *lutar(op){
    this.op=op;const L=op.lista||LUTAS[op.luta],nv=op.nivel||(/^[fhi]/.test(op.luta||'')&&!op.lista?Math.max(L[1],Math.min(Jogo.nivel-2,L[1]+5)):L[1]);this.apert=UI.retrato?.58:1;
    this.b=new Batalha(op.so?Jogo.grupo().filter(h=>op.so.includes(h.id)):Jogo.grupo(),L[0],nv,{dif:Jogo.cfg.dif,duplas:op.semDupla?[]:Jogo.duplas,acoes:op.acoes,fila:L[2],emboscada:op.emboscada,branca:Jogo.branca||0,negra:Jogo.negra||0,seed:op.seed,alivio:op.alivio||0,ultimo:!op.final&&!op.treino});
    
    this.itens=Object.assign({},Jogo.itens);this.nums=[];this.avisos=[];this.menu=null;this.fimv=null;this.banner=null;this.letra=0;this.guia=null;this.lento=1;this.dicas=op.tut||null;this.total=0;this.combo=0;this.rec=[];this.falas=[];this.balao=[];this.falaT=2;this.marca=null;this.jogo=null;this.cut=null;this.titulo=null;this.desenho=null;this.riscos=null;
    this.mus=op.musica||'luta';this.selos=[];Cena.palco(op.palco);this.vis=new Map();const P=(UI.retrato?EMPE:LADOS.h)[this.b.herois.length-1];this.b.herois.forEach((u,i)=>this.poe(u,P[i]));this.entraInimigos();
    Gfx.vel=3;Gfx.foca({x:-1,y:2.3,z:0,d:19,yaw:-.16,pitch:.13,fov:30,rolo:0},1);this.on=true;Gfx.u.escuro.value=0;Som.musica(this.mus,.3,{em:MUSICAS[this.mus].volta||0});
    this.b.herois.forEach(u=>{const v=this.v(u);if(!u.vivo)return;v.x=v.hx+6;Cor.roda(anima(.55,k=>{v.x=lerp(v.hx+6,v.hx,k)},easeOut))});
    if(op.abre)yield* op.abre(this);else{const n=this.b.inimigos.find(e=>e.d.chefe);this.camBase();yield* espera(.35);if(n){Som.toca('chefe');this.titulo={t:n.nome,k:0};yield* anima(1.7,k=>{this.titulo.k=k},x=>x);this.titulo=null}else if(op.emboscada){this.aviso('Emboscada! Todos começam com 1 floco.',COR.gelo);yield* espera(.6)}else yield* espera(.25)}
    this.camBase();
    if(op.treino)return yield* op.treino(this);
    while(1){
      const s=this.b.estado(),z=s!=='derrota'&&this.b.inimigos.find(e=>e.fim);
      if(z){yield* this.ultimoAto(z);continue}
      if(s)this.esvazia();
      if(s==='fase'){yield* this.fase();continue}
      if(s)return yield* this.acaba(s);
      const u=this.b.proximo();this.lento=1;
      if(u.lado==='h')yield* this.vezHeroi(u);else{let mais=0;if(this.b.acoes.length){const r=yield* this.descarrega(u);if(r==='pula')continue;mais=r}yield* this.vezInimigo(u);u.av+=mais}
    }
  },
  // o chefe chegou a zero sem ter usado o especial: ele se segura de pe, solta, e so entao cai
  *ultimoAto(e){const b=this.b,v=this.v(e);yield* this.pausaReacao();this.menu=null;this.banner=null;const d=b.ultimoGolpe(e);v.descongela();v.q(1);this.camEm(v,{d:12,k:.4});this.aviso('Último golpe!',COR.mal,1.5);Som.toca('carga',{vol:.7,tom:.8});for(let i=0;i<18;i++)Gfx.p({x:v.px+rnd(-1,1),y:v.cy+rnd(-.8,1),z:v.z+.3,vy:rnd(.6,2),s:rnd(.2,.5),s1:.05,cor:0xff7088,a:.8,vida:rnd(.5,1),tipo:'brilho'});yield* espera(this.robo?.1:.8);
    yield* this.padrao(e,v,d,0,1);yield* this.pausaReacao();if(b.estado()==='derrota')return;this.mostra(b.cai(e));yield* espera(.4)},
  poe(u,p){const v=new Vis(u,p);this.vis.set(u,v);return v},
  // reforco no meio da luta: cada um entra pelo lado
  *chegam(L){const I=this.b.vivos('i'),P=(UI.retrato?EMPEI:LADOS.i)[Math.min(3,I.length-1)],us=I.filter(u=>this.v(u)).map(u=>this.v(u)),liv=P.filter(p=>!us.some(w=>Math.hypot(w.hx-p[0],w.hz-p[1])<1.3));L.forEach((u,i)=>{const p=liv[i]||[-5.6+i*1.2,2.2-i*1.4],w=this.poe(u,p);w.x=w.hx-5;Som.toca('passo');Cor.roda(anima(.5,k=>{w.x=lerp(w.hx-5,w.hx,k)},easeOut))});yield* espera(.55)},
  vira(P,a){if(a.p==='espelho'){const X=P.N.map(n=>n.x);P.esp=(Math.min(...X)+Math.max(...X))/2}return P},
  entraInimigos(){const I=this.b.inimigos,P=(UI.retrato?EMPEI:LADOS.i)[Math.min(3,I.length-1)];I.forEach((u,i)=>this.poe(u,P[i]))},
  // quanto o mais alto de pe passa do que a camera normal mostra
  sobra(){let m=0;if(this.b)for(const e of this.b.inimigos){const v=e.vivo&&this.v(e);if(v)m=Math.max(m,v.voa+v.alt*ESTICA*1.04+(e.d.sob||0))}return Math.max(0,m-5)},
  // na hora de escolher a carta: os pes do grupo ficam acima das cartas e da descricao, e a cabeça do maior inimigo ainda cabe em cima
  camMenu(c){if(!this.b)return;const H=UI.H,R=UI.retrato,as=Gfx.cam.aspect,F=as<1.2?Math.min(2.2,1.3/as):1,baixo=1-2*(H-(this.alturaCartas||(R?420:188))-6)/H,cima=R?.62:.84,s=Math.sin(c.pitch),q=Math.cos(c.pitch),T=Math.tan(c.fov*Math.PI/360),zf=Math.max(...this.b.herois.filter(h=>h.vivo).map(h=>this.v(h).z)),al=this.b.inimigos.filter(e=>e.vivo).map(e=>{const v=this.v(e);return[v.voa+v.alt*ESTICA*1.02+(e.d.sob||0)*.6,v.z]});
    // altura do alvo que poe os pes exatamente na linha das cartas, para uma distancia d
    const pe=(y,d)=>(-y*q-zf*s)/((d+y*s-zf*q)*T),topo=(y,d)=>Math.max(...al.map(([h,z])=>((h-y)*q-z*s)/((d-(h-y)*s-z*q)*T)));
    for(let k=0;k<40;k++){const d=c.d*F,l=baixo*T,y=-(l*(d-zf*q)+zf*s)/(q+l*s);if(pe(c.y,d)<baixo)c.y=y;if(topo(c.y,d)<=cima)return;c.d+=.35}},
  camBase(o){Gfx.vel=3.2;const Z=this.sobra();if(Z>.05)o=Object.assign({},o||{},{d:((o&&o.d)||15.2)+(o&&o.d?2.2:0)+Z*2.3,y:2.35+Z*.42});const G=!(Z>.05)&&this.b&&this.b.inimigos.some(e=>e.vivo&&e.d.h*(e.esc||1)>4.5);if(G&&o&&o.d)o=Object.assign({},o,{d:o.d+2.2,y:2.1});const c=Object.assign({x:0,y:G?2.2:1.5,z:0,d:G?15.2:12.4,yaw:Math.sin(Gfx.t*.13)*.035,pitch:UI.retrato?.36:.24,fov:30,rolo:0},o||{});if(c.menu)this.camMenu(c);delete c.menu;Gfx.foca(c)},
  camEm(v,o={}){const h=v.u&&v.u.lado==='h';Gfx.vel=o.vel||6;Gfx.foca({x:v.px*(o.k||.55),y:h?(o.y||1.75)*.68:Math.max((o.y||1.75)*.88,v.alt*.42+v.voa*.8),z:v.z*.4,d:h?(o.d||11.5)*.9:(o.d||11.5)+Math.max(0,v.alt+v.voa*1.3-3.4)*1.7,yaw:o.yaw||0,pitch:o.pitch||(UI.retrato?.28:.17),rolo:o.rolo||0})},
  aviso(t,c,d=1.7){this.avisos.push({t,c:c||COR.txt,k:0,d})},
  num(v,t,o={}){const n=Object.assign({x:v.px+rnd(-.2,.2),y:v.cy+v.alt*.25,z:v.z,t,k:0,vx:rnd(-.5,.5),d:o.d||.95,v},o);
    if(!/^\+?\d+$/.test(t)){n.nome=1;if(o.y==null)n.y+=.62;for(let i=0;i<4;i++){const q=this.nums.find(m=>m.v===v&&m.nome&&m.k<.6&&Math.abs(m.y-n.y)<.4);if(!q)break;n.y=q.y+.42}}this.nums.push(n)},
  para(s){this.trava=Math.max(this.trava||0,s)},
  // no meio de uma serie de guarda a mao continua andando na linha, entao o tempo nao pode parar
  meio(){const r=this.riscos;return!!(r&&r.segue&&!r.fim)},
  // ---------- turno do heroi ----------
  *vezHeroi(u){
    const b=this.b,v=this.v(u);if(!this.refaz)this.mostra(b.inicioTurno(u));this.refaz=0;this.camBase(UI.retrato?{x:-.15,y:1.3,d:13.4,yaw:.02,menu:1}:{x:-.1,y:1.15,d:12.8,yaw:.04,menu:1});Som.toca('vez',{vol:.35});v.q(0);
    while(1){
      if(this.dicas)this.dicas(this,u);this.filtraGuia();
      this.menu={u,fase:'golpe',res:null};UI.foco.golpes=UI.foco['g:'+u.id]||'c0';
      if(this.robo){const r=b.comPrevisto(()=>this.robo(this,u));yield* espera(.05);this.menu.res=r}
      yield* ate(()=>this.menu.res);const r=this.menu.res;this.menu=null;
      if(r.desfaz){this.desfaz();return}
      if(r.penumbra){b.pilha=[];yield* this.ultimo(u);yield* this.devolve(u);if(b.estado())return;continue}
      const G=r.g&&GOLPES[r.g],f0=b.folego;
      // o que mexe no folego ou na ordem dos turnos vale na hora; o resto espera na fila
      if(r.item&&ITENS[r.item].folego||G&&G.avanca){const s=b.foto();s.quem=u;s.item=r.item;b.pilha.push(s);if(r.item){this.gasta(r.item,-1);v.q(3);Som.toca('cura');this.mostra(b.item(r.item,r.alvo));yield* espera(.4);v.q(0)}else{b.paga(r.g);yield* this.golpe(u,r.g,r.alvo)}}
      else{if(r.item)this.gasta(r.item,-1);b.agenda(u,r);Som.toca('ok',{vol:.7,tom:1+b.acoes.length*.08});v.q(r.item||!G.mult?3:1);if(!this.robo)yield* espera(.12)}
      if(b.folego>f0)this.num(v,'+'+(b.folego-f0)+' fôlego',{s:26,c:'#bfe4ff'});
      b.fimTurno(u);if(G&&G.avanca&&r.alvo&&r.alvo!==u)r.alvo.av=-1;
      this.camBase();yield* espera(.08);return;
    }
  },
  gasta(k,n){Jogo.itens[k]+=n;this.itens[k]+=n},
  // tira a ultima acao da fila e devolve a vez a quem a escolheu
  desfaz(){const s=this.b.desfaz();if(!s)return;if(s.item)this.gasta(s.item,1);this.refaz=1;Som.toca('volta');for(const h of this.b.herois)if(h.vivo&&!this.b.acoes.some(f=>f.u===h))this.v(h).q(0)},
  // a luta mudou de fase ou acabou: o que nao saiu volta para a bolsa e para o folego
  esvazia(L){L=L||this.b.solta();this.b.devolve(L);for(const f of L)if(f.item)this.gasta(f.item,1);this.b.herois.forEach(h=>{if(h.vivo&&this.v(h))this.v(h).q(0)})},
  // ---------- a fila sai: todos os desenhos, depois todos os golpes, e o inimigo revida ----------
  *descarrega(e){
    const b=this.b,traco=f=>f.g&&!GOLPES[f.g].cena&&(GOLPES[f.g].mult||GOLPES[f.g].anim==='servir'),nd=b.acoes.filter(traco).length;this.camBase(UI.retrato?{x:-.6,y:1.4,d:13.6}:{x:-1,y:1.4,d:13});
    if(nd||b.acoes.length){this.palavra={t:nd?'DESENHE!':'AGORA!',k:0};Som.toca('vez',{vol:.6,tom:1.3});this.pronto=1;let k=0;const T=this.robo?.05:.7;In.come('volta');while(k<T){k+=(yield)||0;if(this.pronto===2||In.come('volta')){this.pronto=0;this.palavra=null;if(b.pilha.length){this.desfaz();return'pula'}break}}this.pronto=0}
    const antes=new Set(b.inimigos.filter(x=>x.congelado)),L=b.solta(),sq=this.seq={L,i:-1,k:0};
    // 1. desenhar tudo, um atras do outro
    let n=0;for(const f of L){if(!traco(f))continue;const v=this.v(f.u),G=GOLPES[f.g],al=f.alvo&&this.v(f.alvo),I=G.mult?b.alvos(f.u,f.g,f.alvo).map(x=>this.v(x)):[],cx=I.reduce((a,x)=>a+x.px,0)/(I.length||1),serve=!G.mult;sq.i=L.indexOf(f);sq.t=1;v.q(serve?3:1);
      const pos=serve?()=>G.alvo==='aliados'||!al||al===v?{x:v.px-1.1,y:v.cy+.1,z:v.z+.3}:{x:al.px,y:al.cy,z:al.z+.3}:G.alvo==='todos'?()=>({x:cx,y:1.3,z:0}):()=>({x:al.px,y:al.cy,z:al.z});
      f.D=yield* this.traca(f.g,pos,v,{seq:n++,cor:serve?'cha':null});f.nota=f.D.total;f.D.fase='guarda';f.D.k=0}
    sq.t=0;yield* espera(.12);
    // 2. os golpes saem em sequencia, na ordem da escolha
    for(let i=0;i<L.length;i++){if(b.estado()){this.esvazia(L.slice(i));break}const f=L[i],u=f.u,v=this.v(u);sq.i=i;if(!u.vivo)continue;const al=b.outro(f);
      if(f.item){v.q(3);Som.toca('cura');this.mostra(b.item(f.item,al));yield* espera(.45);v.q(0)}
      else{const G=GOLPES[f.g],fo=u.forca;if(G.mult)u.forca=Math.max(fo,f.forca||0);this.plano=f.D||null;yield* this.golpe(u,f.g,al);this.plano=null;yield* this.devolve(u,f.g);if(G.mult)u.forca=0;if(G.provoca)u.provoca--}
      f.foi=1;yield* espera(.04)}
    this.seq=null;if(b.estado()||!e.vivo)return'pula';
    const mais=Math.max(0,e.av);e.av=0;
    if(b.acoesI===1&&e.congelado&&!antes.has(e)){this.aviso(e.nome+' congelou: sem revide.',COR.gelo,1.2);b.fimTurno(e);b.passaTurnoInimigo(e);this.camBase();yield* espera(.45);return'pula'}
    // 3. aviso curto, e ele revida
    if(!e.congelado){this.camBase();this.palavra={t:'REVIDE!',k:.0,mal:1};Som.toca('carga',{vol:.5});this.v(e).q(1);yield* espera(this.robo?.1:.55)}
    return mais},
  *golpe(u,g,alvo){
    const G=GOLPES[g],v=this.v(u),b=this.b,AL=b.alvos(u,g,alvo);this.banner={t:G.nome,c:HEROES[u.id].cor};this.total=0;v.fxg=g;v.fxn=0;this.bordao(u,g);
    if(!G.mult){yield* this.apoio(u,g,alvo);this.banner=null;return}
    const a=this.v(AL[0]),todos=G.alvo==='todos',cx=todos?AL.reduce((s,e)=>s+this.v(e).px,0)/AL.length:0,pos=()=>todos?{x:cx,y:1.3,z:0}:{x:a.px,y:a.cy,z:a.z};
    const acerta=(i,q,jeito)=>{const vivos=AL.filter(e=>e.vivo);if(q===2)Gfx.bate(.12);for(const e of vivos){const w=this.v(e);w.fxg=g;this.impacto(w,G,i,q,jeito);this.mostra(b.golpe(u,g,i,e,q,this.notaAt),{por:v})}};
    const dx=a.s.w*.36+(u.id==='frosty'?1.75:u.id==='claudia'?1.25:.95);
    if(G.cena){yield* this[G.cena](u,g,AL,acerta,pos,cx);v.q(0)}
    else if(G.anim==='corte'||G.anim==='pesado'||G.anim==='rajada'||G.anim==='rabada'){
      if(G.dupla)yield* this.entraDupla(u,g);const pes=G.anim==='pesado'||G.anim==='rabada',ox=v.x,oz=v.z,tx=a.x+dx,tz=a.z+.25;this.camEm(a,{d:pes?10.5:11.5,yaw:.12});v.q(1);Som.toca('passo');Gfx.poeira(v.x,v.z,5);
      const P=yield* this.traca(g,pos,v),T=P.T;let ult=-1;
      Cor.roda((function*(){yield* anima(.26,k=>{v.x=lerp(ox,tx,k);v.z=lerp(oz,tz,k);if(pes)v.y=0;Bat.rastro(v)},easeOut);v.vent=1;if(pes){yield* espera(Math.max(0,T[0]-.85));yield* anima(.3,k=>{v.y=k*2.3;v.x=lerp(tx,tx+.5,k)},easeOut);yield* espera(.17);yield* anima(.12,k=>{v.y=2.3*(1-k*k);v.x=lerp(tx+.5,tx,k)},x=>x);v.y=0}})());
      yield* this.bate(P,(i,q)=>{ult=i;acerta(i,q);if(i<T.length-1)Cor.roda((function*(){yield* espera(.07);v.q(1);v.x=tx+(i%2?.2:-.25);v.z=tz+(i%2?.3:-.3);Bat.rastro(v)})())},()=>{v.q(2);v.vent=0});
      yield* espera(pes?.34:.24);v.q(0);const px=v.x,pz=v.z;yield* anima(.26,k=>{v.x=lerp(px,ox,k);v.z=lerp(pz,oz,k);v.y=Math.sin(k*3.14)*.9},x=>x);v.y=0;Gfx.poeira(v.x,v.z,4);
    }else if(G.anim==='coice'){ // o cavalo entra de costas
      v.q(3);this.camEm(a,{d:11.5,yaw:.1,y:1.9});Som.toca('assobio');const c=this.cavalo(8.5,a.z+.3),X=a.x+a.s.w*.3+1.35;
      const P=yield* this.traca(g,pos,v);Cor.roda((function*(){yield* espera(Math.max(0,P.T[0]-.76));Som.toca('galope');yield* c.vai(8.5,X+.5,.42);Som.toca('relincho',{vol:.6});c.s.quadro(4);yield* espera(.1);c.s.quadro(5);yield* anima(.12,k=>{c.pos(lerp(X+.5,X,k),k*.12)},x=>x)})());
      yield* this.bate(P,(i,q)=>{v.q(2);Gfx.bate(.35);acerta(i,q)});yield* espera(.32);c.s.quadro(4);yield* espera(.12);Cor.roda((function*(){yield* c.vai(X,9.5,.5,1);c.some()})());v.q(0);yield* espera(.15);
    }else if(G.anim==='investida'){ // o Conselho em pessoa
      const DU=!!G.dupla;if(DU)yield* this.entraDupla(u,g);yield* this.chamaConselho(v);const Q=[],fim=Math.min(...AL.map(e=>this.v(e).px))-4.5,c=this.cavalo(9.5,.45,3.95),P=yield* this.traca(g,pos,v),T=DU?[P.T[0],P.T[0]+.34,P.T[1]]:P.T;this.camBase({x:.2,d:14.6,y:2.1});v.q(2);
      Cor.roda((function*(){yield* espera(Math.max(0,T[0]-.4));Som.toca('galope');Gfx.proa(c,.62);yield* c.vai(9.5,2.2,.4);yield* c.vai(2.2,.1,Math.max(.2,T[1]-T[0]));c.s.quadro(3);Som.toca('relincho');yield* anima(Math.max(.15,T[2]-T[1]-.16),k=>{c.pos(lerp(.1,.8,k),Math.sin(k*3.14)*.35)},x=>x);Som.toca('galope');Gfx.proa(c,.6,2.1);yield* c.vai(.8,fim,.42);c.some()})());
      yield* this.bate(P,(i,q)=>{Q.push(q);if(DU){Gfx.brota(cx+3,.2,14,-6,'gelo',{s:.9})}Gfx.bate(i===2?.7:.3);Gfx.onda(cx,.1,.2,{chao:1,r:i===2?6:3.4,cor:0xffb060,dur:.5});for(let k=0;k<(i===2?26:10);k++)Gfx.p({x:cx+rnd(-2.6,3),y:rnd(.1,1.6),z:rnd(-1,1.4),vx:rnd(-9,-3),vy:rnd(.5,4),g:7,s:rnd(.1,.3),cor:k%2?0xffc070:0xeaf6ff,vida:rnd(.3,.7),tipo:k%3?'risco':'floco',est:.1});if(i===2)Som.toca('impacto');acerta(i,q)});
      if(DU){yield* espera(.3);v.q(0)}else{yield* espera(.25);const p=b.parecer(Q);this.ferradura(p);if(p===2)this.aviso('+1 de fôlego',COR.bem,1.3);yield* espera(.55);v.q(0)}
    }else if(G.anim==='nota'){ // o caranguejo salta e gruda
      v.q(1);this.camEm(a,{d:11.5,k:.45});const s=Boneco.bicho('caranguejo',.65,{mancha:.2});s.quadro(0);s.pos(v.px-.9,0,v.z+.2);Som.toca('pinca');const x0=v.px-.9,z0=v.z+.2,P=yield* this.traca(g,pos,v);
      Cor.roda((function*(){yield* espera(Math.max(0,P.T[0]-.44));v.q(2);s.quadro(2);yield* anima(.44,k=>{s.pos(lerp(x0,a.px+a.larg*.16,k),lerp(0,a.cy,k)+Math.sin(k*3.14)*1.7,lerp(z0,a.z+.2,k));if(s.gira)s.gira(k*7.2,27);else s.mesh.rotation.z=k*7.2},x=>x);s.some()})());
      yield* this.bate(P,(i,q)=>{Som.toca('pinca');acerta(i,q)});yield* espera(.35);v.q(0);
    }else if(G.anim==='veto'){
      v.q(3);this.camEm(a,{d:11.5,y:1.9});Som.toca('assobio');const X=a.x+a.larg*.3+1.5,c=this.cavalo(9,a.z+.35),P=yield* this.traca(g,pos,v);
      Cor.roda((function*(){yield* espera(Math.max(0,P.T[0]-.8));Som.toca('galope');yield* c.vai(9,X,.42);c.s.quadro(3);yield* anima(.26,k=>{c.pos(lerp(X,X-.35,k),k*.35)},easeOut);yield* anima(.1,k=>{c.pos(X-.35,.35*(1-k))},x=>x);c.s.quadro(4)})());
      yield* this.bate(P,(i,q)=>{Gfx.bate(.4);this.ferradura(q,a);acerta(i,q)});yield* espera(.45);Cor.roda((function*(){yield* c.vai(X-.35,9.5,.5,1);c.some()})());v.q(0);yield* espera(.12);
    }else if(G.anim==='faxina'){
      v.q(1);this.camBase({x:0,d:14});const P=yield* this.traca(g,pos,v),T=P.T,onda=k=>{Som.toca('onda');v.q(2);Gfx.mare(v.px-1.2,-9.5,1.5+k*.35);Gfx.bolhas(v.px-1.4,.7,v.z,10,1.3);for(let i=0;i<64;i++)Gfx.p({x:v.px-.8+rnd(0,1.2),y:rnd(.05,1.5),z:rnd(-2.2,2.2),vx:rnd(-15,-9),vy:rnd(0,2.4),g:4,s:rnd(.16,.42),s1:.1,cor:[0x8fd8ff,0xffffff,0x4aa0f0][i%3],a:.85,vida:rnd(.4,.7),tipo:i%4?'ponto':'anel',est:.04});for(let i=0;i<5;i++)Gfx.onda(v.px-1.2-i*1.5,.07,.4-i%2,{chao:1,r:1.7,cor:0x70c8ff,dur:.5,atraso:i*.05})};
      Cor.roda((function*(){yield* espera(T[0]-.12);onda(0);yield* espera(.3);v.q(1);yield* espera(Math.max(.05,T[1]-T[0]-.3));onda(1)})());
      yield* this.bate(P,(i,q)=>acerta(i,q));yield* espera(.32);v.q(0);
    }else{ // nevasca
      if(G.dupla)yield* this.entraDupla(u,g);v.q(3);this.camBase({x:-.6,d:13.6});Som.toca('nevasca');Gfx.vento(v.px,v.z,'gelo');const P=yield* this.traca(g,pos,v);Cor.roda((function*(){for(let i=0;i<70;i++){const z=rnd(-2.5,2.5);Gfx.p({x:v.x+rnd(0,2),y:rnd(.2,3.4),z,vx:rnd(-13,-8),vy:rnd(-1,1),s:rnd(.12,.4),s1:.1,cor:0xdff6ff,a:.9,vida:rnd(.6,.95),tipo:Math.random()<.5?'floco':'risco',est:.05,vr:5});if(i%2)yield* espera(.018)}})());
      yield* this.bate(P,(i,q)=>{Gfx.onda(cx,.1,0,{chao:1,r:5.5,cor:0x9fe4ff,dur:.5});Gfx.lua(cx+2.6,1.35,.5,1.9+i*.4,'gelo',{vx:-6,esp:.5,dur:.5,px:.014});Gfx.lua(cx+3.1,1.2,.45,1.4+i*.3,'umbra',{vx:-5,esp:.4,dur:.5,px:.014,atraso:.04,ordem:6});Gfx.brota(cx+2.6,0,16,-5.4,0xbfeaff,{s:.7+i*.15,larg:3.2,atraso:.22});acerta(i,q)});yield* espera(.35);v.q(0);
    }
    if(G.curaG&&b.estado()!=='derrota'){this.mostra(b.curaGrupo(u,G));Som.toca('cura')}
    if(this.total>0&&G.mult.length*AL.length>1){this.somaT={v:this.total,k:0}}
    this.banner=null;yield* this.pausaReacao();
  },
  *pausaReacao(){let k=0;while(this.pend>0&&k<2)k+=(yield)||0;yield* espera(.1)},
  *apoio(u,g,alvo){const G=GOLPES[g],v=this.v(u),w=alvo&&alvo!==u?this.v(alvo):v;let q=1;v.q(3);
    if(G.anim==='servir'){ // o ponto do cha: aperte quando a xicara enche
      const to=G.alvo==='aliados',P=to?{x:v.px-1.1,y:v.cy+.1,z:v.z+.3}:{x:w.px,y:w.cy,z:w.z+.3};this.camBase({x:3.1,d:11.6,yaw:.06});Som.toca('cha');Cor.roda((function*(){for(let i=0;i<34;i++){Gfx.p({x:v.px-.72,y:v.y+v.alt*.62,z:v.z+.3,vx:rnd(-.5,-.2),vy:-.4,g:6,s:.13,s1:.06,cor:i%3?0xc87830:0xffd890,vida:.45,tipo:'ponto'});if(i%3===0)Gfx.p({x:v.px-.8,y:v.y+v.alt*.6,z:v.z+.3,vy:rnd(.5,1),s:.2,s1:.5,cor:0xffffff,a:.4,vida:.9,ond:.4,tipo:'fumaca',normal:1});yield* espera(.026)}})());
      yield* this.bate(yield* this.traca(g,()=>P,v,{cor:'cha'}),(i,k)=>{q=k});Som.toca('xicara');
    }else{const cor={luz:0xfff0c0,cura:0xa8ffb0,vento:0xffc890}[G.tipo];this.camBase({x:3,d:12.5,yaw:.08});Som.toca(g==='palavra'?'assobio':G.tipo==='cura'?'cura':'luz');Gfx.onda(v.px,v.cy,v.z,{cor,r:1.8});for(let i=0;i<16;i++)Gfx.p({x:v.px+rnd(-.6,.6),y:.1,z:v.z+rnd(-.2,.4),vy:rnd(1,2.6),s:rnd(.1,.25),cor,vida:rnd(.5,.9),tipo:'brilho'});if(g==='branca'){this.runasNoAr(v);if(formaLuz())Gfx.penas(v.px,v.cy,v.z,14,true)}yield* espera(.38)}
    for(const e of this.b.alvos(u,g,alvo))if(e.vivo||G.revive){const w=this.v(e);Gfx.bencao(w.px,0,w.z,w.alt,{luz:'luz',cura:'cha',vento:'fogo'}[G.tipo]||'luz',{asa:G.tipo==='luz'})}this.mostra(this.b.apoio(u,g,alvo,q));yield* espera(.5);v.q(0)},
  runasNoAr(v){for(let i=0;i<18;i++){const a=i/18*6.28;Gfx.p({x:v.px+Math.cos(a)*1.1,y:v.cy+Math.sin(a)*1.1,z:v.z+.3,vx:-Math.sin(a)*1.6,vy:Math.cos(a)*1.6,s:.26,s1:.05,cor:0xffd070,vida:.8,tipo:i%3?'estrela':'anel'})}},
  // ---------- o cavalo ----------
  cavalo(x,z,h=2.358){const s=Boneco.bicho('cavalo',h,{mancha:1.1});s.pos(x,0,z);return{s,x,z,pos(x,y){this.x=x;s.pos(x,y,z)},some(){s.some()},
    *vai(a,b,d,volta){s.flip=b>a;let n=0;yield* anima(d,k=>{const p=(k*d*11)%3;s.quadro(p|0);this.pos(lerp(a,b,k),Math.abs(Math.sin(k*d*17))*.13);if(++n%3===0)Gfx.poeira(this.x+.6,z,2,0xeef4ff,1.4)},x=>x);s.flip=false;s.quadro(4)}}},
  *chamaConselho(v){v.q(3);this.camEm(v,{d:8.6,k:1,y:1.7,vel:8});Som.toca('assobio');yield* espera(.5);Som.toca('relincho');if(!this.viuCav||!Jogo.cfg.rapido){this.cut={k:0,im:'i_investida',t:'Chefe!',c1:'#ffb060',c2:'#ffffff',fx:.36,fy:.42};this.viuCav=1;yield* anima(1.05,k=>{this.cut.k=k},x=>x);this.cut=null}this.clarao(1,.85,.6,.7)},
  // as duas se encontram antes do golpe em dupla
  *entraDupla(u,g){const p=this.b.par(u,g);if(!p)return;const v=this.v(u),w=this.v(p),x0=w.x,z0=w.z;Som.toca('luz');this.camBase({x:3,d:10.4,yaw:.08});yield* anima(.22,k=>{w.x=lerp(x0,v.x+.95,k);w.z=lerp(z0,v.z-.35,k)});v.q(3);w.q(3);Gfx.onda((v.x+w.x)/2,1.3,v.z+.2,{r:2.6,cor:0xfff0c0});for(let i=0;i<20;i++)Gfx.p({x:(v.x+w.x)/2+rnd(-1,1),y:.1,z:v.z+rnd(-.2,.4),vy:rnd(1,3.4),s:rnd(.1,.28),cor:i%2?0x9fe4ff:0xffc870,vida:.8,tipo:'brilho'});this.palavra={t:'EM DUPLA!',k:0};yield* espera(.5);Cor.roda((function*(){yield* espera(1.4);w.q(2);yield* espera(.5);w.q(0);const x1=w.x,z1=w.z;yield* anima(.3,k=>{w.x=lerp(x1,w.hx,k);w.z=lerp(z1,w.hz,k)});w.x=w.hx;w.z=w.hz})())},
  ferradura(n,v){this.marca={n:clamp(Math.round(n),0,2),k:0,v};Som.toca('casco',{tom:.55,vol:1});Som.toca('batida',{tom:n>1.5?1.25:.9,vol:n>.5?.7:.35})},
  // ---------- frases curtas ----------
  bordao(u,ev,op={}){if(u.lado!=='h'||!u.vivo||this.op.mudo)return;const L=BORDOES[u.id]&&BORDOES[u.id][ev];if(!L)return;if(!op.sempre&&(this.falaT>0||Math.random()>(op.p||.55)))return;const ab=u.id==='baleia'&&Jogo.flags.fB,F=L.filter(f=>typeof f==='string'||(f[1]==='depois'?ab:!ab));if(!F.length)return;const n=this.ulF===undefined?0:this.ulF;let f=F[Math.random()*F.length|0];if(f===n&&F.length>1)f=F[(F.indexOf(f)+1)%F.length];this.ulF=f;const t=typeof f==='string'?f:f[0];this.falaT=5.5;this.balao=this.balao.filter(b=>b.u!==u);this.balao.push({u,t,k:0,d:1.5+t.length*.035})},
  // rastro e gelo tambem compilam programa: aparecem uma vez, invisiveis, no quadro de entrada
  aquece(){const v=[...this.vis.values()].find(v=>v.s&&v.s.bo)||[...this.vis.values()][0];if(v&&v.s&&v.s.nome)this.rastro(v);},
  rastro(v){const s=new Recorte(v.s.nome,v.s.hc,{boneco:v.s.bo?Boneco.foto(v.s.bo):null,mancha:0,sombra:false,tint:v.s.m.color.getHex()});s.quadro(v.pose);s.sx=v.s.sx;s.esc();s.pos(v.px,v.y,v.z-.02);s.flash(.45,.75,1,.75);s.m.opacity=.42;s.m.alphaTest=.1;let t=0;Gfx.fxs.push({M:s.g,t:0,d:.2,f:k=>{s.m.opacity=.42*(1-k)}});s.g.geometry=GEO_Q;s.g.material=s.m},
  flecha(v,a,d,cor,pes){const x0=v.px-.9,y0=v.y+1.15,z0=v.z,x1=a.px+.3,y1=a.cy;Som.toca('flecha');Cor.roda(anima(d,k=>{for(let i=0;i<3;i++)Gfx.p({x:lerp(x0,x1,k)+i*.18,y:lerp(y0,y1,k),z:lerp(z0,a.z,k),vx:-1,s:pes?.34:.22,s1:.02,cor,vida:.22,tipo:'brilho'});Gfx.p({x:lerp(x0,x1,k),y:lerp(y0,y1,k),z:lerp(z0,a.z,k),vx:-22,s:.42,s1:.3,cor:0xffffff,vida:.07,tipo:'risco',est:.05})},x=>x))},
  impacto(w,G,i,q,j){const x=w.px,y=w.cy,z=w.z+.3,T=G.tipo;w.cor(1,1,1,.75);w.ox=-(.18+q*.1);if(w.s.os)w.s.os.tranco(.7+q*.35);const f=q===2?1.35:1;
    Gfx.pancada(x,y,z,G,w.fxg||'',i,q);
    if(T==='gelo')Som.toca('gelo',{tom:1+i*.1});else if(T==='sombra'){Som.toca('sombra');Gfx.bate(.3)}else if(T==='penumbra')Som.toca(i===2?'sombra':'gelo');else if(T==='agua')Som.toca('pano');else{if(G.anim==='rabada'){Som.toca('pano');Gfx.bate(.34)}Som.toca(G.anim==='corte'?'espeta':'batida')}
    Gfx.onda(x,y,z,{r:q===2?2.1:1.2,cor:q===2?0xffffff:0x90b8ff,dur:.3});this.trava=Math.max(this.trava||0,q===2?.085:.045)},
  // ---------- eventos do core ----------
  pend:0,
  mostra(ev,o={}){let atraso=0;for(const e of ev){if(e.t==='estilhaco')atraso=.16;if(atraso){this.pend++;const a=atraso;Cor.roda((function*(){if(e.t==='estilhaco')Bat.estilhaco(Bat.v(e.de),Bat.v(e.u),a);yield* espera(a);Bat.pend--;if(e.t!=='estilhaco')Bat.um(e,o)})())}else this.um(e,o)}},
  estilhaco(a,w,d){const n=5;for(let i=0;i<n;i++){const y=a.cy+rnd(-.4,.5),yy=w.cy+rnd(-.4,.4);Gfx.p({x:a.px,y,z:a.z+.2,vx:(w.px-a.px)/d,vy:(yy-y)/d,vz:(w.z-a.z)/d,s:.42,s1:.36,cor:0xd4f6ff,vida:d,tipo:'caco',vr:14})}},
  um(e,o){const v=this.v(e.u);if(!v)return;const x=v.px,y=v.cy,z=v.z+.3;
    switch(e.t){
      case'dano':{this.total+=e.v;const h=e.u.lado==='h';if(e.rebate)this.num(v,'Rebatido',{s:26,c:'#bfeaff',y:v.y+v.alt*.9});if(e.bandeja){Som.toca('bandeja');this.num(v,'Devolvido na bandeja',{s:26,c:'#a8d8ff',y:v.y+v.alt*.9})}if(e.estilhaco){v.cor(.7,.95,1,1);v.ox=-.2;Gfx.neveFina(x,y,z,8);Som.toca('caco',{vol:.6})}if(h){v.cor(1,.35,.35,.9);v.ox=.22+(e.q?0:.15);v.reage(e.q===1?5:4);if(e.q===0&&e.u.hp<e.u.hpMax*.3)this.bordao(e.u,'fraca')}this.num(v,String(e.v),{s:e.quebra?64:e.q===2?44:h?38:34,c:e.quebra?'#d8f8ff':h?(e.q===1?'#ffd0a0':COR.mal):e.tipo==='gelo'?COR.gelo:e.q===2?'#fff0b8':'#fff',b:e.quebra?'#0c3a7a':null,quebra:e.quebra});break}
      case'cura':if(e.v>0)this.num(v,'+'+e.v,{s:34,c:COR.bem});if(e.por&&e.por!==e.u)this.bordao(e.u,'curada',{p:.8});for(let i=0;i<10;i++)Gfx.p({x:x+rnd(-.5,.5),y:v.y+rnd(.1,1),z,vy:rnd(.8,1.8),s:.22,cor:0x9effb0,vida:.8,tipo:'brilho'});break;
      case'gelo':v.cor(.6,.9,1,.6);v.pulsa=.4;break;
      case'congelou':v.congela();v.cor(.8,.97,1,1);Gfx.onda(x,y,z,{r:2.4,cor:0x9fe8ff,dur:.5});Gfx.neveFina(x,y,z,22,0xe8faff,1.3);Som.toca('congela');this.num(v,'CONGELADO',{s:34,c:'#c8f2ff',d:1.3,vx:0,y:v.y+v.alt*1.02});Gfx.bate(.14);this.trava=.09;break;
      case'quebra':{v.descongela();this.combo++;const n=Jogo.conta('quebras');Gfx.caco(x,y,z,44,1.15);Gfx.neveFina(x,y,z,40,0xffffff,1.9);Gfx.onda(x,y,z,{r:4.4,cor:0xc8f4ff,dur:.55});Gfx.onda(x,.08,v.z,{r:4,cor:0x7fd0ff,chao:1,dur:.6});Gfx.bate(.75);this.trava=.17;this.clarao(.75,.95,1,.75);Som.toca('quebra');this.palavra={t:this.combo>1?'QUEBRA ×'+this.combo:'QUEBRA!',k:0};Gfx.u.croma.value=.012;v.ox=-.5;if(e.por)this.bordao(e.por,'quebra',{p:.4});break}
      case'morreu':v.morto=true;v.descongela();if(e.u.lado==='i'){if(!(this.b.fila.length||this.op.final)||!e.u.d.chefe){v.some_=true;Gfx.neveFina(x,y,z,16,0xd0b0ff);Som.toca('some')}else v.tombou=true}else{Som.toca('cai');v.s.quadro(4);for(const h of this.b.herois)if(h!==e.u&&h.vivo){this.bordao(h,'caiu',{p:.9});break}Cor.roda(anima(.4,k=>{v.tomba=k}))}break;
      case'resiste':v.descongela();v.cor(1,.4,.5,.9);v.ox=-.25;Gfx.bate(.3);Som.toca('pancada',{vol:.6});break;
      case'levantou':v.morto=false;v.tomba=0;v.q(0);this.bordao(e.u,'levanta',{p:.9});Gfx.onda(x,y,z,{cor:0xffe0a0,r:2});Som.toca('cura');this.num(v,'De pé!',{c:COR.ouro,s:30});break;
      case'escudo':Gfx.onda(x,y,z,{cor:0xfff0c0,r:1.5});this.num(v,'Escudo '+e.v,{c:COR.luz,s:26});break;
      case'bloqueou':this.num(v,'Escudo',{c:COR.luz,s:28});Gfx.faisca(x,y,z,8,0xfff0c0);Som.toca('bloqueio');break;
      case'escudoCaiu':this.num(v,'Escudo no chão!',{c:COR.ouro,s:28,d:1.3});Gfx.faisca(x-.3,y,z,20);Som.toca('bloqueio');break;
      case'aparou':if(this.esp&&this.esp.parou9){this.esp.parou9(v,e.q);break}Gfx.onda(x-.6,y,z,{cor:0xffffff,r:2.3,dur:.35});Gfx.faisca(x-.6,y,z,18,0xfff2c8);if(e.u.id==='frosty'&&!formaLuz())this.runasNoAr(v);else Gfx.penas(x,y,z,4,true);if(!this.mudo)Som.toca('apara');this.bordao(e.u,'apara',{p:.3});this.para(.05);Gfx.bate(this.meio()?.05:.2);if(!this.mudo&&!this.riscos){this.num(v,'APAROU',{s:34,c:'#fff',vx:0});v.reage(5,.36)}break;
      case'atrasou':this.num(v,'Atrasado',{s:24,c:COR.fraco});break;
      case'orgulho':v.forcaV=1;break;
      case'molhou':this.num(v,'Molhado',{s:28,c:'#8fd8ff'});for(let i=0;i<10;i++)Gfx.p({x:x+rnd(-.5,.5),y:y+rnd(0,.8),z,vy:-.5,g:5,s:.16,cor:0x90d8ff,vida:.6,tipo:'ponto'});break;
      case'lavou':this.num(v,'Escudo lavado!',{s:30,c:'#a8e4ff',d:1.3});Gfx.onda(x,y,z,{cor:0x90d8ff,r:2});break;
      case'grudou':v.gruda();this.num(v,'O Pinça grudou',{s:28,c:'#ffe070',d:1.2});break;
      case'belisca':if(v.siri)v.siri.pulo=1;this.num(v,'clac',{s:30,c:'#ffe070',vx:.3});Gfx.faisca(x+.3,y+.2,z,5,0xffe070);Som.toca('pinca',{vol:.8});break;
      case'vetou':this.num(v,'Golpe cancelado!',{s:32,c:'#ffb0a0',d:1.5});Gfx.onda(x,y,z,{cor:0xff8060,r:2.6});break;
      case'avancou':this.num(v,'Agora!',{s:30,c:'#c8f4ff'});Gfx.onda(x,y,z,{cor:0xc8f4ff,r:1.8});break;
      case'roubou':this.num(v,'-1 fôlego',{s:26,c:COR.mal});break;
      case'teimosia':this.num(v,'Teimosia!',{s:34,c:COR.ouro});break;
      case'provoca':this.num(v,'Com licença',{s:30,c:'#a8d8ff'});Gfx.onda(x,y,z,{cor:0xa8d8ff,r:2});break;
      case'chamou':break;
      case'derrubou':this.num(v,'CAIU!',{s:46,c:'#ffe6b0',d:1.6});Som.toca('pancada');Gfx.bate(.6);v.voaV=v.voaV==null?v.voa:v.voaV;Cor.roda((function*(){const y=v.voa;v.s.quadro(2);yield* anima(.38,k=>{v.voa=y*(1-k*k);v.ro=.16*Math.sin(k*3.14)});v.ro=0;v.caido=true;v.q(0);v.s.sy=.9;Gfx.poeira(v.px,v.z,14,0xd8d0c0,2);Gfx.onda(v.px,.1,v.z,{chao:1,r:4})})());break;
      case'religou':v.descongela();Gfx.u.sat.value=.6;Cor.roda((function*(){v.q(1);yield* espera(.5);Som.toca('carga');yield* anima(.7,k=>{v.cor(1,.6,.2,.8*Math.sin(k*9));if(Math.random()<.6)Gfx.p({x:v.px+rnd(-1,1),y:v.cy+rnd(-.5,1),z:v.z+.3,vy:rnd(1,3),s:.5,s1:1.2,cor:0xffffff,a:.5,vida:.8,tipo:'fumaca',normal:1})},x=>x);Gfx.u.sat.value=1.08;Bat.num(v,'RELIGOU',{s:44,c:'#ffb060',d:1.6});Gfx.bate(.6);v.q(0)})());break;
      case'explodiu':Som.toca('impacto');Gfx.bate(.7);Gfx.onda(x,y,z,{r:4,cor:0xffa040,dur:.5});for(let i=0;i<30;i++)Gfx.p({x,y,z,vx:rnd(-7,7),vy:rnd(-1,7),g:8,s:rnd(.2,.6),s1:.05,cor:[0xffd070,0xff7a20,0xffffff][i%3],vida:rnd(.4,.9)});this.num(v,'BUM!',{s:52,c:'#ffd070',d:1.2});break;
      case'casca':if(e.u.d.ar)break;this.num(v,'CASCA ABERTA',{s:40,c:'#ffe6b0',d:1.8});break;
    }},
  clarao(r,g,b,a){if(Jogo.cfg.calmo)a*=.3;const f=Gfx.u.flash.value;f.set(r,g,b,a)},
  // ---------- turno do inimigo ----------
  // ele age acoesI vezes. Ataques seguidos viram uma linha de guarda so; congelado, perde a proxima acao, nao a vez inteira
  *vezInimigo(e){
    const b=this.b,v=this.v(e);b.comecaVez(e);const P=b.planeja(e),n=P.length,ataque=d=>d&&!d.descongela&&!d.carregando&&d.a.t.length&&(!d.a.p||d.a.p==='espelho'),ecoa=d=>!!(d.a.eco||e.d.eco);
    if(n>1&&!Jogo.flags.dicaAcoes&&!e.congelado&&P.filter(ataque).length>1){Jogo.flags.dicaAcoes=1;this.aviso(`Cada inimigo age ${n} vezes. Siga a linha até o fim!`,'#ffd9a0',3.6);yield* espera(this.robo?0:.9)}
    for(let i=0;i<n;i++){
      const d=e.congelado?{descongela:1}:P[i],a=d.a;this.acaoI=n>1?{i,n}:null;if(!b.comeca(e,d))break;
      if(d.descongela){this.num(v,'Descongelou',{s:26,c:COR.gelo});if(n>1)this.num(v,'perdeu 1 ação',{s:22,c:'#cfe9ff',d:1.3});v.descongela();Gfx.neveFina(v.px,v.cy,v.z,14);b.descongela(e);Som.toca('caco',{vol:.5});yield* espera(.45);continue}
      if(d.carregando){v.q(2);this.banner={t:a.nome+'…',c:COR.mal};this.camEm(v,{d:12,k:.4});Som.toca('carga');const T=1.1;yield* anima(T,k=>{if(Math.random()<.7){const g=Math.random()*6.3,r=rnd(1.5,2.8);Gfx.p({x:v.px+Math.cos(g)*r,y:v.cy+Math.sin(g)*r,z:v.z+.3,vx:-Math.cos(g)*r*2.2,vy:-Math.sin(g)*r*2.2,s:.3,s1:.05,cor:0xff70a0,vida:.45,tipo:'brilho'})}v.cor(1,.3,.5,.35*k)},x=>x);this.banner=null;this.aviso('Congele antes do próximo turno dele!',COR.mal,2.2);this.camBase();yield* espera(.25);continue}
      if(!a.t.length){v.q(1);this.banner={t:a.nome,c:'#e0c8ff'};Som.toca(a.chama?'uivo':'luz',{tom:.8});yield* espera(.35);const nv=b.inimigos.length;this.mostra(a.postura?b.poePostura(e,d.post):b.apoioInimigo(e,a,d.alvos));if(a.postura){yield* espera(this.robo?0:.35);yield* this.ensina('postura')}if(b.inimigos.length>nv)yield* this.chegam(b.inimigos.slice(nv));yield* espera(.5);v.q(0);this.banner=null;continue}
      if(a.p&&a.p!=='espelho'){yield* this.padrao(e,v,d,i,n);continue}
      yield* this.ensina(a.p||'apara');
      const G=[d];while(i+G.length<n&&ataque(P[i+G.length])&&ecoa(P[i+G.length])===ecoa(d)&&P[i+G.length].a.p===a.p)G.push(P[i+G.length]);
      i+=(yield* this.investe(e,v,G,i,n))-1;
    }
    this.acaoI=null;v.q(0);if(b.acabaVez(e)){this.camEm(v,{d:12.5,k:.3});yield* espera(.22);this.mostra([{t:'congelou',u:e}]);this.aviso('Congelou. Hora de QUEBRAR!',COR.gelo,1.6);yield* espera(this.robo?.1:.55)}b.fimTurno(e);b.passaTurnoInimigo(e);if(e.d.ar&&!(e.aberta>0)&&!e.congelado&&v.caido&&v.voaV){const y=v.voaV;v.caido=false;v.q(0);Som.toca('vento',{tom:.7});Gfx.poeira(v.px,v.z,16,0xd8d0c0,2);yield* anima(.7,k=>{v.voa=y*k},easeOut)}this.camBase();yield* espera(.08);
  },
  // um ou mais ataques emendados. devolve quantos sairam
  *investe(e,v,G,i0,n){
    const b=this.b,grande=e.d.chefe,ox=v.x,oz=v.z,ecoa=!G[0].a.volta&&(G[0].a.eco||e.d.eco),AT=v.s.A,meia=AT.alc?v.s.w*AT.alc+.2:v.s.w*(grande?.4:.44)+.55;
    const info=d=>{const a=d.a,AL=d.alvos,w=this.v(AL[0]),todos=a.alvo==='todos',vz=AL.reduce((s,h)=>s+this.v(h).z,0)/AL.length,feixe=a.volta||/Raio|Olhar|Lascas|Lua|Estrela|aurora|Canto|crepúsculo|Eclipse|eclipse|Florada|Jardim|Asa d/.test(a.nome),vai=!feixe;return{a,AL,w,todos,feixe,vai,vx:AL.reduce((s,h)=>s+this.v(h).px,0)/AL.length,vz,perto:vai?Math.max(ox+.7,(todos?Math.min(...AL.map(h=>this.v(h).x)):w.x)-meia):ox+.5,pz:vai?(todos?vz:w.z)-.3:oz}};
    const I=G.map(info),largo=I.some(p=>p.todos),nome=p=>{this.banner={t:p.a.nome,c:COR.mal};if(n>1)this.acaoI={i:i0+I.indexOf(p),n}};
    nome(I[0]);const alto=grande?Math.max(0,v.s.hc-3.6+v.voa*.7):0;Gfx.vel=4;Gfx.foca({x:(largo?.6:1.2)-alto*.62,y:2+alto*.3,z:0,d:(grande?14.6:12.8)+alto*2.1,yaw:-.08,pitch:.12});v.q(1);yield* espera(.22);
    let raio=null;const atira=(p,eco)=>{const R=raio=new Raio10(this,v,p.AL.filter(h=>h.vivo),{grande,cor:p.a.cor||(eco?0xd090ff:e.id==='fada'||e.d.degelo?0x90e0ff:0)});R.p=p;return R};let ultP=null,feitas=0,parou=false;for(let eco=0;eco<(ecoa?2:1);eco++){
      if(eco)yield* this.rewind(v,e);else if(ecoa)yield* this.estrelas(v,e);
      const pos=()=>{const p=I[0];return p.todos?{x:p.vx,y:1.25,z:p.vz}:{x:p.w.px-.35,y:p.w.cy,z:p.w.z}},kj=eco&&grande&&!this.robo?yield* this.traca('rewind',()=>({x:v.px,y:v.cy,z:v.z}),v,{inverso:1,cor:'volta'}):null,Pn=eco?Traco.volta(ultP):this.vira(Traco.defesa(G.map(d=>d.a),pos),G[0].a),T=Pn.T,pt=i=>I[Pn.N[i].pt];v.q(2);
      Cor.roda((function*(){let t=0;for(let i=0;i<T.length;i++){const p=pt(i),novo=!i||pt(i-1)!==p,h=T[i],fin=novo&&!eco&&p.a.finta?h-(p.a.t[0]-p.a.finta):0;
        if(novo&&(p.vai||i)){const x0=v.x,z0=v.z,m=Math.max(.06,Math.min(.3,(h-t)*.45));yield* anima(m,k=>{v.x=lerp(x0,p.vai?p.perto-.9:ox,k);v.z=lerp(z0,p.vai?p.pz:oz,k)});t+=m}
        if(parou)return;
        if(fin){yield* espera(Math.max(0,fin-.12-t));if(parou)return;v.q(3);if(p.vai)v.x=p.perto-.35;Som.toca('passo');yield* espera(.14);v.q(2);if(p.vai)v.x=p.perto-1.1;t=fin+.02}
        yield* espera(Math.max(0,h-.1-t));if(parou)return;v.q(3);if(p.feixe&&e.vivo)atira(p,eco);const x0=v.x;if(p.vai)yield* anima(.1,k=>{v.x=lerp(x0,p.perto,k)},x=>x);else yield* espera(.1);yield* espera(.1);t=h+.1;if(parou)return;if(i<T.length-1){v.q(2);if(p.vai)v.x=p.perto-.6}}})());
      const bateu=(i,q,nq)=>{if(parou)return true;const p=pt(i),{a,AL,w,todos}=p,u=i===T.length-1||pt(i+1)!==p;
        if(p.feixe){const R=raio&&raio.p===p&&!raio.usou?raio:atira(p,eco);R.usou=1;for(const h of AL)if(h.vivo)R.fere(h,q);Som.toca('raio',{vol:.7})}
        else{const X=todos?p.vx:w.px;if(q<2){Gfx.corte(X,todos?1.3:w.cy,(todos?p.vz:w.z)+.4,{r:todos?2.8:1.5+(grande?.5:0),rot:i%2?2.4:-2.4,cor:eco?0xc070ff:0xff6060,borda:0xffe0d0,dur:.26,inv:1});Som.toca(q?'bloqueio':grande?'pancada':'batida')}}
        let m=0;for(const h of AL)if(h.vivo&&e.vivo)this.mostra(b.recebe(e,a,h,q,eco,m++>0,nq));if(q===0){Gfx.bate((grande?.5:.26)*(this.meio()?.4:1));this.para(.05)}else if(q===1){Gfx.bate(.12);AL.forEach(h=>{const y=this.v(h);Gfx.faisca(y.px-.4,y.cy,y.z+.3,6)})}
        if(!u)return;if(!eco)feitas=Pn.N[i].pt+1;if(i===T.length-1)return;const pr=pt(i+1);
        if(e.congelado||!e.vivo||b.estado()||!eco&&!b.comeca(e,G[feitas]))return parou=true;
        if(!eco)Object.assign(pr,info(G[feitas]));nome(pr)};
      if(kj){kj.T=T.slice();kj.n=T.map(()=>kj.total);kj.N.forEach((s,j)=>s.i=Math.min(T.length-1,j))}
      ultP=yield* (kj?this.bate(kj,bateu):this.corta(Pn,bateu));if(kj)ultP=Pn;
      yield* espera(.12);if(parou||e.congelado||!e.vivo||b.estado())break;
    }
    parou=true;yield* espera(.14);v.q(0);const x1=v.x,z1=v.z;if(x1!==ox||z1!==oz)yield* anima(.3,k=>{v.x=lerp(x1,ox,k);v.z=lerp(z1,oz,k)});v.x=ox;v.z=oz;this.banner=null;return Math.max(1,feitas)},
  // ---------- fases e fim ----------
  grava(){ // memoria do ultimo segundo, para rebobinar de verdade
    const s={c:Object.assign({},Gfx.c),v:[]};for(const[u,v]of this.vis)s.v.push([v,v.x,v.y,v.z,v.pose,v.tomba,v.ro,v.hp]);this.rec.push(s);if(this.rec.length>110)this.rec.shift()},
  *rebobina(d=1.6,ate_){const R=this.rec.slice();this.rebob=true;Som.toca('rebobina');Som.abafa(true);const n=R.length;yield* anima(d,k=>{Gfx.u.rebob.value=Math.min(1,k*6)*(k>.92?(1-k)/.08:1);const s=R[Math.max(0,Math.round((1-k)*(n-1)))];if(!s)return;Object.assign(Gfx.c,s.c);for(const[v,x,y,z,q,tb,ro]of s.v){v.x=x;v.y=y;v.z=z;v.q(q);v.tomba=tb;v.ro=ro}},x=>x);Gfx.u.rebob.value=0;this.rebob=false;Som.abafa(false);this.rec=[]},
  *fase(){
    const b=this.b,velho=b.inimigos.find(e=>e.d.chefe),v=this.v(velho),vorth=/^vorth/.test(velho.id),nyx=/^nyx/.test(velho.id);yield* espera(.3);this.camEm(v,{d:12,k:.8});
    if(vorth){yield* anima(1,k=>{v.ro=k*.12;v.y=-k*.5;v.s.U.uD.value=k*.55});Som.musica(null,.2);yield* espera(.55);yield* this.rebobina(1.7);v.s.U.uD.value=0;v.ro=0;v.y=0}
    else{if(nyx&&this.op.troca)yield* this.op.troca(velho.id,v);Som.toca('some');yield* anima(.8,k=>{v.s.U.uD.value=k})}
    for(const e of b.inimigos){const w=this.v(e);w.descongela();Gfx.scene.remove(w.s.g);this.vis.delete(e)}
    b.proximaFase();const L=b.inimigos,P=L.length===3?[[-.3,-1.9],[-4,0],[-.7,1.9]]:LADOS.i[L.length-1];L.forEach((u,i)=>this.poe(u,P[i]));
    const n=L.find(e=>e.d.chefe),w=this.v(n);w.cor(1,1,1,1);this.clarao(.9,.8,1,1);b.herois.forEach(h=>{const y=this.v(h);if(h.vivo)y.q(0)});Gfx.bate(.7);Som.toca('chefe');Gfx.onda(w.px,w.cy,w.z,{r:7,cor:0xd0a0ff,dur:.9});b.herois.forEach(h=>{if(!h.vivo){h.vivo=true;h.hp=1;const y=this.v(h);y.morto=false;y.tomba=0;h.av=10000/h.spd}h.hp=Math.min(h.hpMax,Math.round(h.hp+h.hpMax*.35))});if(vorth)Som.musica(b.fila.length?'final2':'final2',.2);
    this.titulo={t:n.nome,k:0};this.camEm(w,{d:13,k:.7,y:2.4});yield* anima(1.7,k=>{this.titulo.k=k},x=>x);this.titulo=null;if(this.op.fala)yield* this.op.fala(n.id);this.camBase()},
  *acaba(s){
    this.menu=null;const b=this.b;Jogo.branca=b.branca;Jogo.negra=b.negra;
    if(s==='derrota'){Som.musica(null,.4);yield* espera(.6);yield* anima(.8,k=>{Gfx.u.sat.value=lerp(1.08,.1,k)});yield* this.rebobina(1.5);Gfx.u.sat.value=1.08;this.on=false;this.fecha();return'derrota'}
    if(this.op.final){this.on='final';return'vitoria'}
    b.herois.forEach(h=>{const g=Jogo.heroi(h.id);if(g)g.hp=Math.max(1,Math.round(Math.min(h.hpMax,(h.vivo?h.hp:0)+h.hpMax*.25)))});
    yield* espera(.45);Som.musica(null,.3);Som.toca('vitoria',{varia:0});this.camBase({x:3,d:11.5,yaw:.14});b.herois.forEach(h=>{const v=this.v(h);v.tomba=0;v.q(v.u.id==='claudia'?0:3)});{const w=b.herois.filter(h=>h.vivo);if(w.length)this.bordao(w[Math.random()*w.length|0],'vitoria',{sempre:1})}
    // quem passou do nivel do lugar aprende menos ali: assim o fim da historia nao fica facil demais
    const dn=LUTAS[this.op.luta]?Jogo.nivel-LUTAS[this.op.luta][1]:0,xp=this.op.xp||Math.max(1,Math.round((b.xp+(LUTAS[this.op.luta]&&LUTAS[this.op.luta][2]?220:0))*(dn<=0?1:[.6,.35,.18,.1][Math.min(3,dn-1)]))),est=b.quebras*3+b.inimigos.length*2+(b.inimigos.some(e=>e.d.chefe)?25:0),n0=Jogo.nivel,x0=Jogo.xp;Jogo.xp+=xp;Jogo.estil+=est;const n1=Jogo.nivel;
    const novos=[];if(n1>n0)for(const h of Jogo.herois())if(h.id!=='frosty')for(const[g,l]of HEROES[h.id].golpes)if(l>n0&&l<=n1)novos.push([h.id,g]);if(n1>n0){Jogo.herois().forEach(h=>h.hp=Jogo.max(h))}
    this.res={tr:n1-n0,xp,est,qb:b.quebras,n0,n1,x0,k:0,novos};let t=0,ok=false;while(!ok){t+=(yield)||0;this.res.k=t;if(t>.6&&(In.come('ok')||(In.ptr.click&&!(In.ptr.click=false))))ok=true;if(this.robo&&t>.3)ok=true}
    if(n1>n0)Som.toca('ok');this.res=null;yield* anima(.3,k=>{Gfx.u.escuro.value=k});this.on=false;this.fecha();return'vitoria'},
  fecha(){for(const v of this.vis.values()){v.descongela();v.siri=null}this.vis=new Map()},
  // ---------- quadro a quadro ----------
  passo(dt){
    for(const v of this.vis.values())v.passo(this.rebob?0:dt);if(!this.rebob&&this.b&&this.b.fila)this.grava();
    this.combo=this.menu?0:this.combo;
    for(const n of this.nums)n.k+=dt;this.nums=this.nums.filter(n=>n.k<n.d);for(const a of this.avisos.slice(0,1))a.k+=dt;this.avisos=this.avisos.filter(a=>a.k<a.d);
    if(this.palavra&&!this.grito&&(this.palavra.k+=dt)>.9)this.palavra=null;if(this.somaT&&(this.somaT.k+=dt)>1.2)this.somaT=null;
    this.falaT-=dt;if(!(this.desenho&&this.desenho.fase!=='some'))for(const b of this.balao)b.k+=dt;this.balao=this.balao.filter(b=>b.k<b.d);if(this.marca&&(this.marca.k+=dt)>1.15)this.marca=null;
    Gfx.u.croma.value*=Math.exp(-6*dt);
  },
  pt(x,y,z){return Gfx.projeta(x,y,z)},
};
