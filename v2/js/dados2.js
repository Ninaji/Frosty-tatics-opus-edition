// Inimigos, lutas e palcos dos oito capitulos. Os antigos continuam em data.js.
// p: jeito de atacar (padroes.js). fila: um tiro por aliado de pe. chama: traz reforço
const AP=(p,nome,mult,t,o)=>A(nome,mult,t,Object.assign({p},o));
// postura: gasta a acao e, ate a proxima vez dele, devolve um tipo de golpe
const RE=(nome,postura)=>A(nome,0,[],{alvo:'eu',postura});
const NI=(n,o,velha,tint)=>Object.assign(o,Arte.s(n,velha,tint));
Object.assign(INIMIGOS,{
  // ---- capitulo 1: docas de Velaryn ----
  arpao:NI('e_arpao',{nome:'Bandido do Arpão',hp:62,atk:15,def:5,spd:98,gelo:2,h:1.7,xp:6,at:[A('Arpoada',1,[.85]),AP('fios','Puxão da corda',1.05,[1.7],{n:2,atrasa:.15})]},'e_lamina',0xffc8a0),
  besta:NI('e_besta',{nome:'Bandido Besteiro',hp:52,atk:15,def:4,spd:106,gelo:2,h:1.66,xp:6,at:[AP('rebate','Virote',.9,[1.05]),AP('rebate','Dois virotes',.6,[.95,1.5])],dica:'O virote vem em arco. Rebata, e ele volta em quem atirou.'},'e_lamina',0xc8a8ff),
  portao:NI('e_porta',{nome:'Bandido da Porta',hp:96,atk:16,def:9,spd:78,gelo:3,h:1.82,xp:9,escudoC:1,at:[A('Porrada de porta',1.15,[1.15]),A('Encontrão',.7,[.9,1.4])],dica:'Ele anda com uma porta. Um golpe que QUEBRA derruba a porta.'},'e_legionario',0xffc890),
  corrente:NI('e_corrente',{nome:'Mão de Corrente',elite:1,tit:'Cobrador das Docas',hp:205,atk:18,def:8,spd:92,gelo:3,h:2.35,xp:24,at:[AP('fios','Corrente em leque',1.1,[1.75],{n:4,alvo:'todos'}),A('Punho amarrado',1,[.8]),A('Rodar a âncora',.62,[.7,1.05,1.5]),AP('fios','Rede de ferro',1.7,[1.55],{n:5,carga:1})],ordem:[1,0,2,3],dica:'Corte todas as correntes num risco só.'},'e_legionario',0xb8c8ff),
  garras:NI('e_garras',{nome:'Três Garras',chefe:1,tit:'O homem do recibo',hp:430,atk:21,def:9,spd:100,gelo:4,h:2.9,xp:60,at:[A('Três riscos',.52,[.65,.95,1.3]),AP('esquiva','Pulo do telhado',1.2,[1.15]),A('Finta do balcão',1.25,[1.35],{finta:.65}),AP('fios','Lona das velas',1,[1.8],{n:3,alvo:'todos'}),AP('filme','Acerto de contas',.75,[.7,1.05,1.4,2],{alvo:'todos',carga:1,cena:'garras'})],ordem:[0,1,2,3,0,4]},'e_lamina',0xff9a90),
  // ---- capitulo 2: esgoto ----
  kobold:NI('e_kobold',{nome:'Kobold de Ácido',hp:78,atk:17,def:5,spd:112,gelo:2,h:1.42,xp:11,at:[A('Lança torta',.95,[.75]),A('Cutuca-cutuca',.45,[.6,.85,1.1])]},'e_lobo',0xb8ff90),
  koboldR:NI('e_kobold',{nome:'Kobold Repetido',hp:84,atk:16,def:5,spd:108,gelo:2,h:1.46,xp:14,at:[A('Lança torta',.8,[.75],{eco:1}),A('Cutuca-cutuca',.42,[.6,.95],{eco:1})],dica:'Estrela nos olhos: o golpe dele volta no tempo.'},'e_lobo',0xe0a0ff),
  frasco:NI('e_frasco',{nome:'Kobold dos Frascos',hp:66,atk:17,def:4,spd:100,gelo:2,h:1.44,xp:12,at:[AP('rebate','Frasco de ácido',1,[1.05]),AP('rebate','Três frascos',.5,[.9,1.35,1.8],{alvo:'todos'})],explode:.9,dica:'A bolsa dele explode quando ele cai. Fique longe, mas empurre os outros para perto.'},'e_lobo',0xffe070),
  cria:NI('e_cria',{nome:'Cria de Dragão Ácido',hp:122,atk:19,def:9,spd:86,gelo:3,h:1.62,xp:17,couro:.35,at:[A('Dentada',1.1,[.95]),AP('esquiva','Poça de ácido',1.05,[1.15]),A('Rabo e garra',.62,[.75,1.2])]},'e_besouro',0xb8ff90),
  ralo:NI('e_ralo',{nome:'Rei do Ralo',elite:1,tit:'Rei por falta de outro',hp:255,atk:20,def:9,spd:90,gelo:4,h:2.5,xp:45,at:[A('Cetro de encanamento',1.15,[1.05],{finta:.6}),{nome:'Chamar a corte',mult:0,t:[],alvo:'cura',chama:'kobold',max:3},AP('rebate','Chuva de tampas',.5,[.85,1.25,1.65],{alvo:'todos'}),A('Decreto real',.95,[.75,1.15,1.7],{alvo:'todos',carga:1})],ordem:[1,0,2,3]},'e_colosso',0xc0ffa0),
  dragaoA:NI('e_dragao',{nome:'Dragão Negro do Esgoto',chefe:1,tit:'O que mora no ralo mais fundo',ar:2,casca:1,hp:470,atk:22,def:11,spd:92,gelo:4,h:4.3,voa:1.5,poseAr:[2,2,2,3],poseChao:[1,1,1,3],xp:0,at:[AP('rebate','Cuspe de ácido',.62,[1,1.5],{alvo:'todos'}),AP('rebate','Cuspe de ácido',.62,[.95,1.4],{alvo:'todos'}),A('Mergulho',.72,[.95,1.4]),AP('esquiva','Sombra das asas',1,[1.15],{alvo:'todos'})],ordem:[0,2,1,3],dica:'No ar ele leva metade do dano. Rebata dois cuspes para derrubar.'},'e_vorthrax',0xb0ff80),
  dragaoB:NI('e_dragao',{nome:'Dragão Negro, no Chão',chefe:1,poseChao:[0,1,1,3],hp:560,atk:24,def:11,spd:98,gelo:5,h:4.3,xp:130,at:[A('Mordida corroída',1.2,[1.05]),A('Garras do ralo',.58,[.65,.95,1.4]),AP('fios','Fios de baba',1.05,[1.7],{n:4,alvo:'todos'}),AP('esquiva','Cauda na água',.7,[1,1.75],{alvo:'todos'}),AP('filme','Maré ácida',.85,[.8,1.2,1.75],{alvo:'todos',carga:1,cena:'acido'})],ordem:[0,1,2,3,0,4]},'e_vorthrax',0xd8ff80),
});
Object.assign(LUTAS,{
  // capitulo 1. tr: treino da guilda
  a1:[['arpao'],1],a2:[['arpao','besta'],1],a3:[['besta','besta'],1],a4:[['portao','besta'],2],a5:[['arpao','portao','besta'],2],aE:[['corrente'],2],aB:[['garras'],3],
  // capitulo 2
  b1:[['kobold','kobold'],4],b2:[['frasco','kobold'],4],b3:[['cria'],4],b4:[['koboldR','frasco'],4],b5:[['portao','kobold','besta'],4],b6:[['cria','frasco'],5],b7:[['koboldR','koboldR','kobold'],5],bE:[['ralo','kobold'],5],bB:[['dragaoA'],5,['dragaoB']],
  // quadro da guilda, depois do capitulo 1 e do 2
  g1a:[['portao','portao'],3],g1b:[['lobo','lobo','lobo'],3],g1c:[['corrente','besta'],3],g2a:[['cria','cria'],5],g2b:[['ralo','frasco','frasco'],5],g2c:[['lamina','lamina','besta'],5],
});
if(typeof module!=='undefined')module.exports={};
