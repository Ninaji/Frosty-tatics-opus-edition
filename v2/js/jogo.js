// Estado da jornada e gravacao.
const Jogo={
  cfg:{dif:'normal',tempo:'normal',calmo:false,musica:.7,lingua:'pt',efeito:.9,voz:1,q:2,treme:1},
  // runas: as achadas pelo mundo (acendem de graca). glifos: os que a pessoa acendeu com tracos
  novo(){Object.assign(this,{membros:[{id:'frosty',hp:null,runas:[],forja:0,equip:{}}],armas:[],duplas:[],cap:1,xp:0,estil:0,itens:{pocao:3,brasa:1,cha:1},max_:{pocao:3,brasa:1,cha:1},runas:[],glifos:[],flags:{lutas:0},branca:0,negra:0,cont:{quebras:0,aparou:0},mapa:'velaryn',em:null,tempoT:0,cena:null})},
  herois(){return this.membros},heroi(id){return this.membros.find(m=>m.id===id)},
  entra(id){if(this.heroi(id))return;this.membros.push({id,hp:null,runas:[],forja:this.membros[0].forja,equip:{}})},
  get nivel(){return nivelDe(this.xp)},
  max(h){return this.atr(h).hp},
  atr(h){return atributos(h.id,this.nivel,this.runasDe(h),h.forja,h.id==='frosty'?this.luz:0,h.equip)},
  // ---- glifos da Frosty ----
  aceso(id){const G=GLIFOS[id];return G.fim?!!(this.flags.luz||this.flags.fim):!G.c||!!this.flags.fim||this.runas.includes(id)||this.glifos.includes(id)},
  acesos(){return Object.keys(GLIFOS).filter(k=>this.aceso(k))},
  get luz(){return this.acesos().filter(k=>!GLIFOS[k].fim).length-2},
  get brilho(){return clampJ(this.luz/(Object.keys(GLIFOS).length-4))}, // 0 so umbra, 1 tudo escrito
  runasDe(h){return h.id==='frosty'?Object.keys(RUNAS).concat('asa','chifre').filter(k=>this.aceso(k)):h.runas.filter(r=>this.aceso(r))},
  golpesF(){return HEROES.frosty.golpes.map(g=>g[0]).filter(g=>this.aceso(g))},
  get tracos(){return this.nivel-1+(this.bonus||0)-this.glifos.reduce((s,k)=>s+(this.runas.includes(k)?0:GLIFOS[k].c),0)},
  pode(id){const G=GLIFOS[id];return!G.fim&&!this.aceso(id)&&G.v.some(k=>this.aceso(k))},
  acende(id){if(!this.pode(id)||this.tracos<GLIFOS[id].c)return false;this.glifos.push(id);return true},
  apaga(){this.glifos=[];this.membros.forEach(m=>{if(m.id!=='frosty')m.runas=m.runas.filter(r=>this.aceso(r))})},
  acabaLuz(){this.glifos=Object.keys(GLIFOS).filter(k=>GLIFOS[k].c)},
  // escolhas prontas, para o robo de teste
  auto(){for(const k of['rajada','branca','nevasca','martelo','crepusculo','estilhaco','neve','sede','corvo','folego','pena','casca','gume','eco','presa','pressa','resposta','raiz','teimosia'])if(this.pode(k)&&this.tracos>=GLIFOS[k].c)this.acende(k);const P={claudia:['martelo','sede','presa','gume','folego','estilhaco'],baleia:['raiz','casca','martelo','resposta','folego','teimosia']};for(const m of this.membros)if(P[m.id])m.runas=P[m.id].filter(r=>this.aceso(r)).slice(0,2)},
  podeAcender(){return Object.keys(GLIFOS).some(k=>this.pode(k)&&GLIFOS[k].c<=this.tracos)},
  grupo(){return this.membros.map(h=>({id:h.id,nivel:this.nivel,runas:this.runasDe(h),forja:h.forja,hp:h.hp,luz:h.id==='frosty'?this.luz:0,equip:h.equip,golpes:h.id==='frosty'?this.golpesF():null}))},
  descansa(){this.membros.forEach(m=>m.hp=null);this.itens=Object.assign({},this.max_)},
  // ---- armadura ----
  // livres: as que ninguem veste. cada peca e uma so
  livres(){const u=new Set(this.membros.flatMap(m=>Object.values(m.equip)));return this.armas.filter(a=>!u.has(a))},
  serve(a,m){return!ARMAS[a].so||ARMAS[a].so===m.id},
  veste(m,a){const l=ARMAS[a].l;for(const o of this.membros)if(o.equip[l]===a)delete o.equip[l];m.equip[l]=a;if(m.hp!=null)m.hp=Math.min(m.hp,this.max(m))},
  tiraArma(m,l){delete m.equip[l];if(m.hp!=null)m.hp=Math.min(m.hp,this.max(m))},
  valor(a,m){if(!a)return 0;const b=ARMAS[a].b,W={frosty:{at:1,de:.9,ma:1.1,qu:.35,vi:.25,ve:.5},claudia:{at:1.2,de:.9,ma:.1,qu:.6,vi:.25,ve:.6},baleia:{at:.6,de:1.1,ma:1.2,qu:.3,vi:.3,ve:.5}}[m.id];return Object.keys(b).reduce((s,k)=>s+b[k]*W[k],0)},
  lugares(m){return m.id==='frosty'?LUG_F:LUGARES},
  // indice da espada na mao da Frosty: 0 a 6 sao as compradas, 7 a espadona
  get espada(){const m=this.heroi('frosty'),a=m&&m.equip.arma;return a?ARMAS[a].j:7},
  // o melhor para cada uma, com o que sobrou na bolsa. usado pelo botao e pelo robo de teste
  vesteTudo(){for(const m of this.membros)m.equip={};for(const l in LUG_F)for(let v=0;v<this.membros.length;v++){let b=null;for(const m of this.membros){if(m.equip[l]||l==='arma'&&m.id!=='frosty')continue;for(const a of this.livres())if(ARMAS[a].l===l&&this.serve(a,m)){const q=this.valor(a,m);if(!b||q>b.q)b={q,m,a}}}if(b)this.veste(b.m,b.a)}},
  conta(k,n=1){return this.cont[k]=(this.cont[k]||0)+n},
  CH:['membros','xp','estil','itens','max_','runas','glifos','flags','branca','negra','armas','duplas','cap','cont','mapa','em','tempoT'],
  grava(){const o={v:2};for(const k of this.CH)o[k]=this[k];const c=this.cena;if(c&&c.mapa===this.mapa){o.cena={id:c.id,mapa:c.mapa,n:c.d&&!c.meio?c.i:c.n,r:c.r};if(Campo.eu)o.em=[Campo.eu.x,Campo.eu.z]}Plat.set('jornada',o)},
  tem(){const o=Plat.get('jornada');return!o?null:o.v===2?o:o.v===1?this.migra(o):null},
  // jornadas da primeira versao: outra dupla no grupo, e as runas viraram glifos
  migra(o){const n=nivelDe(o.xp||0),T={nilo:'claudia',mira:'baleia'};o.v=2;for(const m of o.membros)m.id=T[m.id]||m.id;for(const k in T)if(o.flags[k]){o.flags[T[k]]=o.flags[k];delete o.flags[k]}
    o.glifos=[['rajada',2],['branca',3],['nevasca',5],['crepusculo',7]].filter(g=>g[1]<=n).map(g=>g[0]);o.runas=o.runas||[];o.flags.dicaGlifo=o.flags.veio1=1;const f=o.membros.find(m=>m.id==='frosty');if(f)f.runas=[];
    if(o.mapa==='instante'||o.flags.fim){o.mapa='trono';o.em=null;for(const k of['fim','zintro','z1','z2','zb1','zb2','zB_'])delete o.flags[k]}return o},
  abre(){const o=this.tem();if(!o)return false;this.novo();for(const k of this.CH)if(o[k]!==undefined)this[k]=o[k];this.cena=o.cena||null;this.conserta();return true},
  // uma cena de chefe que comecou e nao acabou volta a existir no mapa: recarregar no meio dela nunca tranca o caminho
  conserta(){const f=this.flags;for(const c of'abcdefhi')if(f[c+'B_']&&(!f[c+'Bf']||c==='i'&&!f.fim))delete f[c+'B_'];const F_={fM_:'fMf',hM_:'hMf',iM_:'iMf'};for(const k in F_)if(f[k]&&!f[F_[k]])delete f[k];
    if(!this.cena&&f.fim&&!f.cha8&&this.mapa==='trono8')this.cena={id:'iB_',mapa:'trono8',n:4,r:[]};if(this.cena)delete f[this.cena.id]},
  gravaCfg(){Plat.set('cfg',this.cfg)},abreCfg(){Object.assign(this.cfg,Plat.get('cfg')||{})},
};
const clampJ=v=>Math.max(0,Math.min(1,v));
Jogo.novo();
