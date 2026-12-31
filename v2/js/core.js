// Regras do combate, puras: nada aqui sabe de tela, som ou tempo real.
// A cena de batalha (batalha.js) e o simulador (tools/sim.js) usam as mesmas funcoes.
if(typeof require!=='undefined'&&typeof HEROES==='undefined')Object.assign(globalThis,require('./data.js'),require('./armas.js'));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const DIFS={historia:{nome:'História',hp:.75,atk:.6,acoes:1},normal:{nome:'Normal',hp:1,atk:1,acoes:2},dificil:{nome:'Difícil',hp:1.2,atk:1.35,acoes:3}};
const FOLEGO_MAX=6,ASA_MAX=5;
function atributos(id,nivel,runas,forja,luz,eq){
  const b=HEROES[id],k=nivel-1,r=new Set(runas||[]),A=somaArma(eq);
  let hp=b.hp*(1+.13*k),atk=b.atk*(1+.105*k)*(1+.07*(forja||0))*(1+.01*(luz||0)),def=b.def*(1+.05*k),spd=b.spd;
  if(r.has('casca')){hp*=1.25;def*=1.25}if(r.has('gume')){atk*=1.15;hp*=.9}if(r.has('pressa'))spd*=1.15;
  return{hp:Math.round(hp+A.vi),atk:atk+A.at,def:def+A.de,spd:spd+A.ve,mag:A.ma,qb:A.qu};
}
const nivelBase=n=>n<=2?1.3:n===3?1.7:n<=7?3.3:3.6;
const VOLTA=.5,POST_ULT={frosty:'gelo',claudia:'quebra',baleia:'agua'};
// o tipo de um golpe aos olhos de quem esta em postura
const tipoPostura=g=>{const G=GOLPES[g];return G.quebra||G.quebraFim&&G.tipo!=='gelo'?'quebra':G.tipo==='gelo'?'gelo':G.tipo==='agua'?'agua':'outro'};
class Batalha{
  // grupo: [{id,nivel,runas,forja,hp}], inimigos: [ids]
  constructor(grupo,inimigos,nivel,op={}){
    this.op=op;this.rng=mulberry(op.seed||(Math.random()*1e9|0));this.dif=DIFS[op.dif||'normal'];
    this.nivel=nivel;this.uid=0;this.branca=op.branca||0;this.negra=op.negra||0;this.quebras=0;this.fila=op.fila?[...op.fila]:[];this.acoes=[];this.pilha=[];
    this.herois=grupo.map(g=>{const s=atributos(g.id,g.nivel,g.runas,g.forja,g.luz,g.equip);return this.novo({lado:'h',id:g.id,nome:HEROES[g.id].nome,hpMax:s.hp,hp:Math.min(s.hp,Math.max(0,g.hp==null?s.hp:g.hp)),atk:s.atk,def:s.def,spd:s.spd,mag:s.mag,qb:s.qb,runas:new Set(g.runas||[]),nivel:g.nivel,golpes:g.golpes||null})});
    this.inimigos=[];inimigos.forEach(i=>this.entra(i));
    this.folego=Math.min(FOLEGO_MAX,3+(this.herois.some(h=>h.runas.has('folego'))?2:0)+(this.herois.some(h=>h.runas.has('asa'))?1:0));
    if(op.emboscada){this.herois.forEach(h=>h.av*=.35);this.inimigos.forEach(e=>{if(e.geloMax)this.gela(e,1)})}
    if(op.surpresa)this.inimigos.forEach(e=>e.av*=.4);
  }
  get acoesI(){return this.op.acoes||this.dif.acoes||1} // quantas vezes cada inimigo age na vez dele
  novo(u){return Object.assign({uid:++this.uid,av:0,gelo:0,geloMax:0,congelado:false,escudo:0,molhado:false,preso:0,forca:0,regen:0,provoca:0,vivo:true,usouTeimosia:false},u,{av:10000/u.spd*(.9+this.rng()*.2),vivo:u.hp>0})}
  entra(id,adj){
    const d=typeof id==='string'?INIMIGOS[id]:id,k=this.nivel-1,e=this.novo({lado:'i',id:d.idBase||id,d,nome:d.nome,hpMax:0,hp:1,atk:d.atk*(d.chefe?1:1+.13*k)*(nivelBase(this.nivel))*this.dif.atk*(1-(this.op.alivio||0)),def:d.def,spd:d.spd,runas:new Set(),passo:0,geloMax:d.gelo,resfria:0,escudoC:!!d.escudoC});
    e.hpMax=e.hp=Math.round(d.hp*(d.chefe?1.55:(1+.2*k)*1.15)*this.dif.hp);this.inimigos.push(e);return e;
  }
  vivos(l){return(l==='h'?this.herois:this.inimigos).filter(u=>u.vivo)}
  todos(){return[...this.vivos('h'),...this.vivos('i')]}
  proximo(){const v=this.todos();let m=v[0];for(const u of v)if(u.av<m.av)m=u;const t=m.av;v.forEach(u=>u.av-=t);this.ativo=m;return m}
  ordem(n){ // previsao da fila, com o ativo na frente
    const c=this.todos().map(u=>({u,av:u===this.ativo?-1:u.av})),r=[];
    while(r.length<n&&c.length){let m=c[0];for(const x of c)if(x.av<m.av)m=x;r.push(m.u);m.av=Math.max(0,m.av)+10000/m.u.spd}return r;
  }
  fimTurno(u){u.av=10000/u.spd;if(u.forca>0&&u.forcaTurno)u.forca=0;u.forcaTurno=u.forca>0;
    if(u.provoca>0)u.provoca--}
  inicioTurno(u){ // devolve eventos
    const ev=[];
    if(u.lado==='h'){let c=0;if(u.regen>0){c+=u.hpMax*.08;u.regen--}if(u.runas.has('raiz'))c+=u.hpMax*.06;if(c&&u.hp<u.hpMax){c=Math.round(Math.min(c,u.hpMax-u.hp));u.hp+=c;ev.push({t:'cura',u,v:c})}u.forcaTurno=u.forca>0}
    return ev;
  }
  custo(g){return GOLPES[g].custo}
  pode(g){return GOLPES[g].custo<=this.folego}
  // duplas: as duas gastam a vez. so aparece se a parceira esta de pe e o golpe ja foi aprendido
  duplasDe(u){return(this.op.duplas||[]).filter(g=>GOLPES[g].dupla.includes(u.id)&&this.par(u,g))}
  par(u,g){const o=GOLPES[g].dupla.find(i=>i!==u.id);return this.herois.find(h=>h.id===o&&h.vivo)}
  golpesDe(u){return u.golpes?HEROES[u.id].golpes.map(g=>g[0]).filter(g=>u.golpes.includes(g)):HEROES[u.id].golpes.filter(g=>g[1]<=u.nivel).map(g=>g[0])}
  paga(g){const c=GOLPES[g].custo;this.folego=Math.max(0,Math.min(FOLEGO_MAX,this.folego-c))}
  // ---- fila de acoes: escolher nao executa. o folego muda na hora; os golpes saem juntos, na vez do inimigo ----
  foto(){const F=['av','hp','forca','forcaTurno','provoca','regen','escudo','vivo','gelo','congelado','molhado','preso','post','postN'],c=u=>{const o={u};for(const k of F)o[k]=u[k];return o};return{folego:this.folego,branca:this.branca,negra:this.negra,n:this.acoes.length,h:this.herois.map(c),i:this.inimigos.map(c)}}
  desfaz(){const s=this.pilha.pop();if(!s)return null;this.folego=s.folego;this.branca=s.branca;this.negra=s.negra;this.acoes.length=s.n;for(const o of[...s.h,...s.i]){const u=o.u;for(const k in o)if(k!=='u')u[k]=o[k]}this.ativo=s.quem;return s}
  agenda(u,a){ // a: {g,alvo} ou {item,alvo}
    const s=this.foto();s.quem=u;s.item=a.item;this.pilha.push(s);if(a.g)this.paga(a.g);if(a.g&&GOLPES[a.g].dupla){const p=this.par(u,a.g);if(p)p.av+=10000/p.spd}const f={u,forca:u.forca,...a};this.acoes.push(f);return f}
  solta(){const L=this.acoes;this.acoes=[];this.pilha=[];return L}
  devolve(L){for(const f of L)if(f.g&&GOLPES[f.g].custo>0)this.folego=Math.min(FOLEGO_MAX,this.folego+GOLPES[f.g].custo)}
  // como o inimigo vai estar quando chegar a vez de uma acao nova: soma o gelo e as quebras que ja estao na fila
  previsto(){const M=new Map();for(const e of this.vivos('i'))M.set(e,{gelo:e.gelo,congelado:e.congelado,molhado:e.molhado,escudoC:e.escudoC,carga:e.carga,post:e.post,postN:e.postN});
    for(const f of this.acoes){const G=f.g&&GOLPES[f.g];if(!G||!G.mult)continue;for(const e of G.alvo==='todos'?M.keys():[f.alvo]){const o=M.get(e);if(!o)continue;const n=G.mult.length;if(o.post&&!o.congelado){const ig=o.post===tipoPostura(f.g);if(!ig)o.postN+=n;if(G.dupla||o.postN>=2)o.post=null;if(ig)continue}for(let i=0;i<n;i++){const q=G.quebra||G.quebraFim&&i===n-1;if(q){o.escudoC=false;if(o.congelado){o.congelado=false;o.gelo=0;continue}}else if(G.gelo&&!e.d.degelo&&!o.congelado&&e.geloMax){let k=G.gelo;if(o.molhado){k*=2;o.molhado=false}o.gelo=Math.min(e.geloMax,o.gelo+k);if(o.gelo>=e.geloMax){o.congelado=true;o.carga=null;o.post=null}}}if(G.molha&&!o.congelado)o.molhado=true;if(G.veta)o.carga=null}}return M}
  comPrevisto(f){const M=this.previsto(),R=[];for(const[e,o]of M)R.push([e,{gelo:e.gelo,congelado:e.congelado,molhado:e.molhado,escudoC:e.escudoC,carga:e.carga,post:e.post,postN:e.postN}]),Object.assign(e,o);try{return f()}finally{for(const[e,o]of R)Object.assign(e,o)}}
  // quem recebe quando o alvo escolhido ja caiu
  outro(f){const G=f.g&&GOLPES[f.g];if(f.item)return f.alvo;if(!f.alvo||G.alvo==='todos'||G.alvo==='aliados'||G.alvo==='eu'||f.alvo.vivo)return f.alvo;const L=this.vivos(f.alvo.lado),q=G.quebra||G.quebraFim;return L.sort((a,b)=>(q?(b.congelado||b.d&&b.d.degelo?1:0)-(a.congelado||a.d&&a.d.degelo?1:0):0)||a.hp-b.hp)[0]||f.alvo}
  alvos(u,g,alvo){const t=GOLPES[g].alvo;return t==='todos'?this.vivos('i'):t==='aliados'?(GOLPES[g].revive?this.herois:this.vivos('h')):t==='eu'?[u]:[alvo]}
  gela(e,n){ // devolve true se congelou agora
    if(!e.vivo||e.cai||e.congelado||!e.geloMax)return false;
    if(e.molhado){n*=2;e.molhado=false}e.gelo=Math.min(e.geloMax,e.gelo+n);
    // chefe no meio da propria vez: o gelo enche e espera. ele termina todos os golpes e so entao congela
    if(e.gelo>=e.geloMax){if((e.d.chefe||this.filma)&&this.agindo===e){e.vaiGelar=true;return false}e.congelado=true;e.carga=null;e.post=null;return true}return false;
  }
  comecaVez(e){this.agindo=e;e.vaiGelar=false;e.post=null}
  // a vez acabou: devolve true se era a hora de congelar
  acabaVez(e){this.agindo=null;const c=e.vaiGelar&&e.vivo&&!e.congelado&&e.geloMax&&e.gelo>=e.geloMax&&!this.estado();e.vaiGelar=false;if(c){e.congelado=true;e.carga=null;e.post=null}return!!c}
  asa(l,n){if(l==='b')this.branca=Math.min(ASA_MAX,this.branca+n);else this.negra=Math.min(ASA_MAX,this.negra+n)}
  get penumbra(){return this.branca>=ASA_MAX&&this.negra>=ASA_MAX}
  mata(e){e.vivo=false;e.vaiGelar=false;e.hp=0;e.congelado=false;e.gelo=0;e.carga=null;e.preso=0;e.molhado=false;e.post=null;e.volta=0}
  devendo(o){return o.lado==='i'&&!!this.op.ultimo&&!o.fez&&!/^vorth/.test(o.id)&&o.d.at.some(a=>a.p==='filme')}
  // o ultimo golpe: de pe com a vida no zero, e nada mais mexe nela
  ultimoGolpe(e){e.fim=0;e.fez=1;e.cai=1;e.vivo=true;e.hp=0;const a=e.d.at.find(a=>a.p==='filme');this.comecaVez(e);return{a,alvos:this.mira(e,a),solta:1}}
  cai(e){this.agindo=null;e.cai=0;this.mata(e);this.asa('n',1);return[{t:'morreu',u:e}]}
  fere(o,v,ev,tag={}){ // dano ja calculado
    if(o.cai)return 0;
    v=Math.max(1,Math.round(v));
    if(o.escudo>0){const a=Math.min(o.escudo,v);o.escudo-=a;v-=a;if(v<=0){ev.push({t:'bloqueou',u:o,v:a});return 0}}
    if(v>=o.hp&&o.lado==='h'&&o.runas.has('teimosia')&&!o.usouTeimosia){o.usouTeimosia=true;v=o.hp-1;ev.push({t:'teimosia',u:o})}
    o.hp-=v;ev.push(Object.assign({t:'dano',u:o,v},tag));
    if(o.hp<=0&&o.lado==='i'&&o.d.volta&&!o.voltou&&!tag.caldeira){o.voltou=1;o.vaiGelar=false;o.hp=Math.round(o.hpMax*o.d.volta);o.congelado=false;o.gelo=0;o.carga=null;ev.push({t:'religou',u:o});return v}
    // chefe que ainda nao mostrou o especial filmado nao cai de uma vez: para no zero e solta ele como ultimo golpe
    if(o.hp<=0&&this.devendo(o)){this.mata(o);o.fim=1;ev.push({t:'resiste',u:o});return v}
    if(o.hp<=0){this.mata(o);ev.push({t:'morreu',u:o});if(o.lado==='i'){this.asa('n',1);if(o.d.explode){ev.push({t:'explodiu',u:o});for(const e of this.vivos('i'))this.fere(e,o.atk*o.d.explode*(100/(100+e.def*2.2)),ev,{tipo:'fogo',contra:1})}}}
    return v;
  }
  // um golpe do heroi. q: 0 fora do tempo, 1 bom, 2 perfeito
  golpe(u,g,i,o,q,n){
    const G=GOLPES[g],ev=[];if(!o.vivo)return ev;const E=o.d,basico=G.custo<0;
    const MA=G.tipo!=='fisico'&&G.tipo!=='sombra'?u.mag||0:0,pd=G.dupla&&this.par(u,g);let m=G.mult[i]*(pd?(u.atk+pd.atk+MA+(pd.mag||0)*.5)*.62:u.atk+MA)*(n==null?1+[0,.25,.5][q]:.62+.93*n)*(100/(100+o.def*2.2))*(.95+this.rng()*.1);
    const quebra=G.quebra||(G.quebraFim&&i===G.mult.length-1);
    if(u.forca)m*=1+u.forca;if(u.runas.has('chifre')&&(G.tipo==='gelo'||G.tipo==='penumbra'))m*=1.1;if(G.lava&&o.escudo>0){o.escudo=0;ev.push({t:'lavou',u:o})}if(basico&&u.runas.has('neve'))m*=.8;
    if(o.escudoC&&!quebra)m*=.25;
    if(E.couro&&!o.congelado&&!quebra)m*=1-E.couro;else if(E.couro&&!o.congelado)m*=1-E.couro*.6;
    if(E.casca&&!o.aberta&&!o.congelado)m*=.5;
    // postura: o tipo que ele espera nao fere, nao gela nem quebra. metade volta depois, como um golpe que da para aparar
    if(o.post&&!o.congelado){if(o.post===tipoPostura(g)){if(G.dupla)o.postD=1;o.volta=(o.volta||0)+m*VOLTA;ev.push({t:'absorveu',u:o,p:o.post});return ev}o.postN++;if(G.dupla)o.postD=1}
    let estil=null;
    if(E.degelo){ // ja e gelo
      if(G.tipo==='gelo'){const c=Math.round(o.hpMax*.06);o.hp=Math.min(o.hpMax,o.hp+c);ev.push({t:'cura',u:o,v:c,gelo:1});return ev}
      if(quebra){m*=3;estil=true}
    }else if(o.congelado){if(quebra){m*=3.3;estil=true}else m*=1.2}
    if(estil&&u.qb)m*=1+u.qb/u.atk;if(estil&&u.runas.has('martelo'))m*=1.35;
    if(estil){o.congelado=false;o.gelo=0;o.geloMax&&E.chefe&&(o.geloMax=Math.min(E.gelo+3,o.geloMax+1));o.av+=10000/o.spd*.18;this.quebras++;this.asa('n',2+(u.runas.has('corvo')?2:0));if(u.runas.has('sede'))this.folego=Math.min(FOLEGO_MAX,this.folego+1);ev.push({t:'quebra',u:o,por:u})}
    if(quebra&&o.escudoC){o.escudoC=false;ev.push({t:'escudoCaiu',u:o})}
    const d=this.fere(o,m,ev,{q,tipo:G.tipo,quebra:!!estil});if(o.post&&!G.dupla&&o.postN>=2)this.caiPostura(o,ev);
    if(q===2&&u.runas.has('presa')&&d&&u.hp<u.hpMax){const c=Math.min(u.hpMax-u.hp,Math.round(d*.12));if(c>0){u.hp+=c;ev.push({t:'cura',u,v:c})}}
    if(estil){ // estilhacos: reacao em cadeia
      const base=m*(u.runas.has('estilhaco')?.52:.35);
      for(const e of this.vivos('i')){if(e===o)continue;ev.push({t:'estilhaco',de:o,u:e});this.fere(e,Math.min(base,e.d.chefe?base:base),ev,{tipo:'gelo',estilhaco:1});if(e.vivo&&!e.d.degelo&&this.gela(e,u.runas.has('estilhaco')?2:1))ev.push({t:'congelou',u:e});else if(e.vivo&&!e.d.degelo)ev.push({t:'gelo',u:e})}
    }
    if(o.vivo&&!E.degelo&&!estil){
      let n=G.gelo||0;if(quebra)n=0;if(q===2&&G.geloPerf)n+=G.geloPerf;if(basico&&u.runas.has('neve'))n+=1;
      if(n&&!o.congelado){if(this.gela(o,n))ev.push({t:'congelou',u:o});else ev.push({t:'gelo',u:o})}
    }
    if(o.vivo&&G.molha&&!o.congelado&&o.geloMax&&i===G.mult.length-1){o.molhado=true;ev.push({t:'molhou',u:o})}
    if(o.vivo&&G.gruda){for(const e of this.inimigos)e.preso=0;o.preso=G.gruda;ev.push({t:'grudou',u:o})}
    else if(o.vivo&&o.preso>0&&!o.congelado&&!estil&&i===G.mult.length-1){o.preso--;ev.push({t:'belisca',u:o});this.fere(o,.3*this.atkRodape*(100/(100+o.def*2.2)),ev,{tipo:'fisico',contra:1});if(o.vivo&&!E.degelo&&o.geloMax)ev.push(this.gela(o,1)?{t:'congelou',u:o}:{t:'gelo',u:o})}
    if(o.vivo&&G.veta&&o.carga){o.carga=null;ev.push({t:'vetou',u:o})}
    if(o.vivo&&G.atrasa&&!o.d.chefe){o.av+=10000/o.spd*G.atrasa;ev.push({t:'atrasou',u:o})}else if(o.vivo&&G.atrasa){o.av+=10000/o.spd*G.atrasa*.5;ev.push({t:'atrasou',u:o})}
    if(basico&&q===2&&u.runas.has('eco')&&o.vivo){const d2=this.fere(o,m*.5,ev,{tipo:G.tipo,eco:1})}
    return ev;
  }
  get atkRodape(){const c=this.herois.find(h=>h.id==='claudia');return c?c.atk:20}
  // golpe em dupla que tambem cuida do grupo
  curaGrupo(u,G){const ev=[];for(const o of this.vivos('h')){const c=Math.round(Math.min(o.hpMax-o.hp,o.hpMax*G.curaG*(1+(u.mag||0)/70)));if(c>0){o.hp+=c;ev.push({t:'cura',u:o,v:c})}}return ev}
  // parecer do cavalo: a media dos tempos decide. 2 aprovado, 1 com ressalvas, 0 adiado
  parecer(L){const s=L.reduce((a,b)=>a+b,0)/L.length;const p=s>=1.99?2:s>=.99?1:0;if(p===2)this.folego=Math.min(FOLEGO_MAX,this.folego+1);return p}
  apoio(u,g,alvo,q=1){ // golpes sem dano. q: ponto do cha
    const G=GOLPES[g],ev=[],pt=G.ponto?[.85,1,1.25][q]:1;
    if(G.asaB)this.asa('b',G.asaB);
    for(const o of this.alvos(u,g,alvo)){
      if(!o.vivo&&G.revive){o.vivo=true;o.hp=Math.round(o.hpMax*G.revive);o.av=10000/o.spd;ev.push({t:'levantou',u:o});if(G.regen)o.regen=G.regen;continue}
      if(!o.vivo)continue;
      if(G.escudo){o.escudo=Math.round(o.hpMax*G.escudo*(1+(u.mag||0)/70));ev.push({t:'escudo',u:o,v:o.escudo})}
      if(G.cura){const c=Math.round(Math.min(o.hpMax-o.hp,o.hpMax*G.cura*pt*(1+(u.mag||0)/70)));o.hp+=c;ev.push({t:'cura',u:o,v:c,por:u});if(u.id==='baleia'){o.escudo=Math.max(o.escudo,Math.round(o.hpMax*.08))}if(o.id==='claudia'&&u!==o){o.forca=Math.max(o.forca,.2);ev.push({t:'orgulho',u:o})}}
      if(G.regen)o.regen=G.regen;
      if(G.avanca){o.av=0;o.forca=G.forca;ev.push({t:'avancou',u:o})}
      if(G.provoca){o.provoca=G.provoca+1;ev.push({t:'provoca',u:o})}
    }
    return ev;
  }
  item(id,alvo){const I=ITENS[id],ev=[];
    if(I.cura){const c=Math.round(Math.min(alvo.hpMax-alvo.hp,alvo.hpMax*I.cura));alvo.hp+=c;ev.push({t:'cura',u:alvo,v:c})}
    if(I.revive){alvo.vivo=true;alvo.hp=Math.round(alvo.hpMax*I.revive);alvo.av=10000/alvo.spd;ev.push({t:'levantou',u:alvo})}
    if(I.folego)this.folego=Math.min(FOLEGO_MAX,this.folego+I.folego);return ev}
  // ---- golpes maximos ----
  // s: 0 a 1, quao bem a mecanica foi feita
  ultimo(id,s,bis){
    this.branca=this.negra=0;const u=this.herois.find(h=>h.id===id),ev=[];this.folego=Math.min(FOLEGO_MAX,this.folego+2);
    for(const o of this.vivos('i')){
      if(o.d.casca){o.aberta=3;ev.push({t:'casca',u:o})}
      if(o.escudoC){o.escudoC=false;ev.push({t:'escudoCaiu',u:o})}
      const df=100/(100+o.def*2.2);if(o.post&&!o.congelado){const ig=o.post===POST_ULT[id];if(ig){o.volta=(o.volta||0)+(id==='frosty'?1.55+.8*s:id==='claudia'?1.5+1.5*s:.8+.7*s)*(u.atk+(u.mag||0))*df*VOLTA;ev.push({t:'absorveu',u:o,p:o.post})}this.caiPostura(o,ev);if(ig)continue}
      if(id==='frosty'){this.fere(o,(1.55+.8*s)*(u.atk+(u.mag||0))*df,ev,{tipo:'penumbra',q:2});if(o.vivo&&!o.d.degelo){if(this.gela(o,o.d.chefe?2+Math.round(3*s):99))ev.push({t:'congelou',u:o});else ev.push({t:'gelo',u:o})}}
      else if(id==='claudia'){let m=(1.5+1.5*s)*(bis?1.4:1)*u.atk*df;const q=o.congelado||o.d.degelo;if(q){m*=2.1*(1+(u.qb||0)/u.atk);o.congelado=false;o.gelo=0;if(o.geloMax&&o.d.chefe)o.geloMax=Math.min(o.d.gelo+3,o.geloMax+1);this.quebras++;ev.push({t:'quebra',u:o})}this.fere(o,m,ev,{tipo:'fisico',q:2,quebra:!!q});if(o.vivo){o.av+=10000/o.spd*.25;if(o.carga){o.carga=null;ev.push({t:'vetou',u:o})}}}
      else{if(o.escudo>0){o.escudo=0;ev.push({t:'lavou',u:o})}this.fere(o,(.8+.7*s)*(u.atk+(u.mag||0))*df,ev,{tipo:'agua',q:2});if(o.vivo&&!o.d.degelo&&o.geloMax){o.molhado=true;if(this.gela(o,1))ev.push({t:'congelou',u:o});else ev.push({t:'gelo',u:o});if(o.vivo&&!o.congelado){o.molhado=true;ev.push({t:'molhou',u:o})}}}
    }
    if(id==='baleia')for(const h of this.herois){if(!h.vivo){h.vivo=true;h.hp=Math.round(h.hpMax*(.25+.3*s));h.av=10000/h.spd;ev.push({t:'levantou',u:h})}else{const c=Math.round(Math.min(h.hpMax-h.hp,h.hpMax*(.28+.37*s)));h.hp+=c;ev.push({t:'cura',u:h,v:c});h.escudo=Math.max(h.escudo,Math.round(h.hpMax*.1))}h.regen=Math.max(h.regen,2)}
    return ev}
  // ---- inimigos ----
  // a vez inteira do inimigo: uma lista de acoes, escolhidas de antemao para a guarda virar uma linha so.
  // congelado, ele gasta uma acao descongelando. {a, alvos, carregando | solta | descongela}
  planeja(e){const n=this.acoesI,P=[];if(e.congelado)P.push({descongela:1});while(P.length<n)P.push(this.decide(e,P));return P}
  decide(e,P){
    const ja=f=>P.some(f);if(e.carga&&!ja(d=>d.solta||d.descongela)){const a=e.carga;return{a,alvos:this.mira(e,a),solta:1}}
    const L=e.d.at,ruim=a=>a.carga?ja(d=>d.carregando||d.solta):!a.t.length&&ja(d=>d.a&&!d.a.t.length);let i;
    if(e.d.ordem){i=e.d.ordem[e.passo%e.d.ordem.length]}else i=this.rng()<.6?0:Math.floor(this.rng()*L.length);
    e.passo++;let a=L[i];
    if(a.alvo==='cura'&&!this.vivos('i').some(x=>x.hp<x.hpMax*.75))a=L[0];
    if(a.alvo==='escudo'&&!this.vivos('i').some(x=>!x.escudo))a=L[0];
    if(a.chama&&(this.vivos('i').length>=(a.max||3)-((this.op.alivio||0)>=.24?1:0)||ja(d=>d.a&&d.a.chama)))a=L[0];
    let post=null;if(a.postura&&!(post=this.escolhePostura(e,a)))a=L.find(x=>x.t.length&&!x.carga)||L[0];
    if(ruim(a))a=L.find(x=>x.t.length&&!x.carga)||L[0];
    // fogo em fila: um tiro por aliado de pe, alem do dele
    if(a.fila){const n=Math.min(4,this.vivos('i').length);a=Object.assign({},a,{t:Array.from({length:n},(_,i)=>.85+i*.42)})}
    if(a.carga)return{a,carregando:1};
    return{a,alvos:this.mira(e,a),post};
  }
  // chegou a hora da acao: a carga vale a partir daqui, e quem caiu troca de alvo. devolve false se nao ha o que fazer
  comeca(e,d){
    if(!e.vivo||this.estado())return false;if(d.descongela)return true;
    if(d.carregando){e.carga=d.a;return true}if(d.solta)e.carga=null;
    d.alvos=d.alvos.filter(x=>x&&x.vivo);if(!d.alvos.length)d.alvos=this.mira(e,d.a).filter(x=>x);return d.alvos.length>0}
  mira(e,a){
    if(a.chama||a.postura)return[e];
    if(a.alvo==='todos')return this.vivos('h');
    if(a.alvo==='cura'){const v=this.vivos('i').sort((x,y)=>x.hp/x.hpMax-y.hp/y.hpMax);return[v[0]]}
    if(a.alvo==='escudo'){const v=this.vivos('i').filter(x=>!x.escudo);return[v[Math.floor(this.rng()*v.length)]]}
    const v=this.vivos('h'),p=v.find(h=>h.provoca>0);return[p||v[Math.floor(this.rng()*v.length)]];
  }
  descongela(e){e.congelado=false;e.gelo=0;if(e.d.chefe)e.geloMax=Math.min(e.d.gelo+3,e.geloMax+1)}
  apoioInimigo(e,a,alvos){const ev=[];if(a.chama){for(let i=0;i<(a.qt||1);i++){const n=this.entra(a.chama);n.av=10000/n.spd*(.6+.3*this.rng());ev.push({t:'chamou',u:n})}return ev}for(const o of alvos){if(a.cura){const c=Math.round(Math.min(o.hpMax-o.hp,o.hpMax*a.cura));o.hp+=c;ev.push({t:'cura',u:o,v:c})}if(a.escudo){o.escudo=Math.round(o.hpMax*a.escudo);ev.push({t:'escudo',u:o,v:o.escudo})}}return ev}
  // q: 0 levou, 1 segurou, 2 aparou
  recebe(e,a,h,q,eco,resto,n){
    const ev=[];if(!h.vivo||!e.vivo)return ev;
    if(a.volta){if(q===2){this.asa('b',1);ev.push({t:'aparou',u:h,de:e})}else this.fere(h,a.volta*(q===1?n==null?.45:.66-.42*n:1),ev,{q,golpeInimigo:1});return ev}
    if(q===2&&resto){ev.push({t:'aparou',u:h,de:e});return ev}
    if(q===2){this.asa('b',h.runas.has('pena')?2:1);ev.push({t:'aparou',u:h,de:e});
      if(!e.d.degelo&&this.gela(e,1))ev.push({t:'congelou',u:e});else if(!e.d.degelo)ev.push({t:'gelo',u:e});
      if(h.id==='baleia'&&h.provoca>0)this.fere(e,h.atk*.9*(100/(100+e.def*2.2)),ev,{tipo:'fisico',contra:1,bandeja:1});
      if(e.vivo&&h.runas.has('resposta')){this.fere(e,h.atk*.7*(100/(100+e.def*2.2)),ev,{tipo:'fisico',contra:1})}
      return ev}
    let m=a.mult*e.atk*(100/(100+h.def*(h.provoca>0?2:1)*1.6))*(eco?.6:1)*(.95+this.rng()*.1);if(q===1)m*=n==null?.45:.66-.42*n;
    const d=this.fere(h,m,ev,{q,golpeInimigo:1});
    if(d&&q===0){if(a.atrasa){h.av+=10000/h.spd*a.atrasa;ev.push({t:'atrasou',u:h})}if(a.rouba&&this.folego>0){this.folego--;ev.push({t:'roubou',u:h})}}
    if(d&&e.d.vamp&&!e.cai){const c=Math.round(d*e.d.vamp);e.hp=Math.min(e.hpMax,e.hp+c);ev.push({t:'cura',u:e,v:c})}
    return ev;
  }
  // o tiro rebatido volta. quem voa cai depois de alguns
  rebate(e,h){const ev=[];if(!e.vivo)return ev;this.fere(e,h.atk*.8*(100/(100+e.def*2.2)),ev,{tipo:'fisico',contra:1,rebate:1});if(e.vivo&&e.d.ar&&!(e.aberta>0)){e.reb=(e.reb||0)+1;if(e.reb>=e.d.ar){e.reb=0;e.aberta=3;ev.push({t:'derrubou',u:e})}}return ev}
  // o kanji escrito no duelo estoura no inimigo; limpo, ainda da asa e gelo
  revida(e,h,k,limpo){const ev=[];if(!e.vivo)return ev;this.fere(e,h.atk*k*(100/(100+e.def*2.2)),ev,{tipo:'gelo',contra:1});if(limpo){this.asa('b',h.runas.has('pena')?2:1);if(e.vivo&&!e.d.degelo)ev.push({t:this.gela(e,1)?'congelou':'gelo',u:e})}return ev}
  passaTurnoInimigo(e){if(e.aberta>0)e.aberta--}
  // ---- postura: por uma vez, o inimigo devolve um tipo de golpe. dois golpes de outro tipo derrubam ----
  escolhePostura(e,a){const H=this.vivos('h'),tem=t=>H.some(h=>this.golpesDe(h).some(g=>GOLPES[g].mult&&tipoPostura(g)===t)),livre=t=>H.some(h=>this.golpesDe(h).some(g=>GOLPES[g].mult&&GOLPES[g].custo<=Math.max(1,this.folego)&&tipoPostura(g)!==t)),L=a.postura.filter(t=>tem(t)&&livre(t)&&(t!==e.ultPost||a.postura.length<2));
    if(!L.length)return null;return L[Math.floor(this.rng()*L.length)]}
  poePostura(e,t){e.post=e.ultPost=t;e.postN=0;e.volta=0;return[{t:'postura',u:e,p:t}]}
  caiPostura(o,ev){if(!o.post)return;o.post=null;if(o.vivo)ev.push({t:'posturaCaiu',u:o})}
  // o golpe inteiro acabou: quem tem o que devolver, e a dupla sempre derruba a postura
  fechaGolpe(u,g){const ev=[],V=[];for(const o of this.vivos('i')){if(o.postD){o.postD=0;this.caiPostura(o,ev)}if(o.volta>0){V.push({e:o,v:Math.min(o.volta,u.hpMax*.4)});o.volta=0}}return{ev,V}}
  estado(){if(!this.vivos('h').length)return'derrota';if(!this.vivos('i').some(e=>!/^roda/.test(e.id)))return this.inimigos.some(e=>e.fim)?'ultimo':this.fila.length?'fase':'vitoria';return null}
  proximaFase(){const id=this.fila.shift(),l=REFORCO[id]||[id];this.inimigos=[];l.forEach(i=>this.entra(i));this.inimigos.forEach(e=>e.av=10000/e.spd*(.7+.2*this.rng()));return this.inimigos}
  get xp(){return this.inimigos.reduce((s,e)=>s+(e.d.xp||0),0)}
}
function nivelDe(xp){let n=1;while(n<NIVEL_XP.length&&xp>=NIVEL_XP[n])n++;return n}
if(typeof module!=='undefined')module.exports={Batalha,atributos,nivelDe,DIFS,FOLEGO_MAX,ASA_MAX,mulberry};
