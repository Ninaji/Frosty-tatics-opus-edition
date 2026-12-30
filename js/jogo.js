// Estado da jornada e gravacao.
const Jogo={
  cfg:{dif:'normal',tempo:'normal',calmo:false,musica:.7,lingua:'pt',efeito:.9,voz:1,q:2,treme:1},
  // runas: as achadas pelo mundo (acendem de graca). glifos: os que a pessoa acendeu com tracos
  novo(){Object.assign(this,{membros:[{id:'frosty',hp:null,runas:[],forja:0}],xp:0,estil:0,itens:{pocao:3,brasa:1,cha:1},max_:{pocao:3,brasa:1,cha:1},runas:[],glifos:[],flags:{lutas:0},branca:0,negra:0,cont:{quebras:0,aparou:0},mapa:'sopro',em:null,tempoT:0})},
  herois(){return this.membros},heroi(id){return this.membros.find(m=>m.id===id)},
  entra(id){if(this.heroi(id))return;this.membros.push({id,hp:null,runas:[],forja:this.membros[0].forja})},
  get nivel(){return nivelDe(this.xp)},
  max(h){return this.atr(h).hp},
  atr(h){return atributos(h.id,this.nivel,this.runasDe(h),h.forja,h.id==='frosty'?this.luz:0)},
  // ---- glifos da Frosty ----
  aceso(id){const G=GLIFOS[id];return G.fim?!!this.flags.fim:!G.c||!!this.flags.fim||this.runas.includes(id)||this.glifos.includes(id)},
  acesos(){return Object.keys(GLIFOS).filter(k=>this.aceso(k))},
  get luz(){return this.acesos().length-2},
  get brilho(){return clampJ(this.luz/(Object.keys(GLIFOS).length-4))}, // 0 so umbra, 1 tudo escrito
  runasDe(h){return h.id==='frosty'?Object.keys(RUNAS).filter(k=>this.aceso(k)):h.runas.filter(r=>this.aceso(r))},
  golpesF(){return HEROES.frosty.golpes.map(g=>g[0]).filter(g=>this.aceso(g))},
  get tracos(){return this.nivel-1+(this.bonus||0)-this.glifos.reduce((s,k)=>s+(this.runas.includes(k)?0:GLIFOS[k].c),0)},
  pode(id){const G=GLIFOS[id];return!G.fim&&!this.aceso(id)&&G.v.some(k=>this.aceso(k))},
  acende(id){if(!this.pode(id)||this.tracos<GLIFOS[id].c)return false;this.glifos.push(id);return true},
  apaga(){this.glifos=[];this.membros.forEach(m=>{if(m.id!=='frosty')m.runas=m.runas.filter(r=>this.aceso(r))})},
  acabaLuz(){this.glifos=Object.keys(GLIFOS).filter(k=>GLIFOS[k].c)},
  // escolhas prontas, para o robo de teste
  auto(){for(const k of['rajada','branca','nevasca','martelo','crepusculo','estilhaco','neve','sede','corvo','folego','pena','casca','gume','eco','presa','pressa','resposta','raiz','teimosia'])if(this.pode(k)&&this.tracos>=GLIFOS[k].c)this.acende(k);const P={claudia:['martelo','sede','presa','gume','folego','estilhaco'],baleia:['raiz','casca','martelo','resposta','folego','teimosia']};for(const m of this.membros)if(P[m.id])m.runas=P[m.id].filter(r=>this.aceso(r)).slice(0,2)},
  podeAcender(){return Object.keys(GLIFOS).some(k=>this.pode(k)&&GLIFOS[k].c<=this.tracos)},
  grupo(){return this.membros.map(h=>({id:h.id,nivel:this.nivel,runas:this.runasDe(h),forja:h.forja,hp:h.hp,luz:h.id==='frosty'?this.luz:0,golpes:h.id==='frosty'?this.golpesF():null}))},
  descansa(){this.membros.forEach(m=>m.hp=null);this.itens=Object.assign({},this.max_)},
  conta(k,n=1){return this.cont[k]=(this.cont[k]||0)+n},
  CH:['membros','xp','estil','itens','max_','runas','glifos','flags','branca','negra','cont','mapa','em','tempoT'],
  grava(){const o={v:2};for(const k of this.CH)o[k]=this[k];Plat.set('jornada',o)},
  tem(){const o=Plat.get('jornada');return!o?null:o.v===2?o:o.v===1?this.migra(o):null},
  // jornadas da primeira versao: outra dupla no grupo, e as runas viraram glifos
  migra(o){const n=nivelDe(o.xp||0),T={nilo:'claudia',mira:'baleia'};o.v=2;for(const m of o.membros)m.id=T[m.id]||m.id;for(const k in T)if(o.flags[k]){o.flags[T[k]]=o.flags[k];delete o.flags[k]}
    o.glifos=[['rajada',2],['branca',3],['nevasca',5],['crepusculo',7]].filter(g=>g[1]<=n).map(g=>g[0]);o.runas=o.runas||[];o.flags.dicaGlifo=o.flags.veio1=1;const f=o.membros.find(m=>m.id==='frosty');if(f)f.runas=[];
    if(o.mapa==='instante'||o.flags.fim){o.mapa='trono';o.em=null;for(const k of['fim','zintro','z1','z2','zb1','zb2','zB_'])delete o.flags[k]}return o},
  abre(){const o=this.tem();if(!o)return false;this.novo();for(const k of this.CH)if(o[k]!==undefined)this[k]=o[k];return true},
  gravaCfg(){Plat.set('cfg',this.cfg)},abreCfg(){Object.assign(this.cfg,Plat.get('cfg')||{})},
};
const clampJ=v=>Math.max(0,Math.min(1,v));
Jogo.novo();
