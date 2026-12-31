// Armadura: tres lugares por heroina (capacete, peitoral e luvas). Cada peca soma numeros fixos.
// at: ataque | de: defesa | ma: magia (gelo, agua, luz, penumbra e cura) | qu: quebra (so quando estilhaca) | vi: vida | ve: velocidade
const ATRIB={at:'ataque',de:'defesa',ma:'magia',qu:'quebra',vi:'vida',ve:'velocidade'};
const LUGARES={cap:'Capacete',pei:'Peitoral',luv:'Luvas'},LUG_F={arma:'Espada',...LUGARES}; // so a Frosty troca de espada
const CONJ=[ // nome, cor clara, cor escura, brilho
  ['Cobre','#c98a52','#6b4226','#ffd9a8'],['Escama Negra','#4a5250','#1c2422','#b8f04a'],['Alcateia','#c9d3e6','#6b7894','#ffffff'],['Serpente','#d9a94a','#7a5320','#ffe9a0'],
  ['Palma Aberta','#a978e0','#4a2a7c','#e8d0ff'],['Eco','#8fd6e0','#3a6478','#e8ffff'],['Raposa','#c8403a','#661a22','#ffd070'],['Aurora','#f0ecdc','#a8946a','#ffe08a']];
const PC=(l,j,nome,b,preco,o)=>Object.assign({l,j,nome,b,preco},o);
const ARMAS={
  cap1:PC('cap',0,'Touca de Couro',{de:2,ma:1},20),pei1:PC('pei',0,'Gibão de Cobre',{de:4,vi:8},30),luv1:PC('luv',0,'Luvas de Cobre',{at:2,qu:2},25),
  cap2:PC('cap',1,'Elmo de Escama',{de:3,ma:3},55),pei2:PC('pei',1,'Couraça Antiácida',{de:7,vi:12},70),luv2:PC('luv',1,'Manoplas Corroídas',{at:3,qu:6},60),
  cap3:PC('cap',2,'Capuz do Lobo',{ma:5,ve:5},90),pei3:PC('pei',2,'Manto da Alcateia',{de:6,vi:18,ve:3},105),luv3:PC('luv',2,'Garras de Prata',{at:5,qu:5},95),
  cap4:PC('cap',3,'Diadema de Vidro',{ma:8,de:3},130),pei4:PC('pei',3,'Couraça da Serpente',{de:11,vi:16},145),luv4:PC('luv',3,'Braceletes de Bronze',{at:6,ma:5},130),
  cap5:PC('cap',4,'Elmo do Vento Preso',{at:4,ma:6},170),pei5:PC('pei',4,'Couraça da Palma',{de:12,vi:24},185),luv5:PC('luv',4,'Manoplas de Palma',{at:7,qu:12},180),
  cap6:PC('cap',5,'Coroa de Eco',{ma:13,de:4},220),pei6:PC('pei',5,'Cota de Cristal',{de:12,ma:7,vi:18},235),luv6:PC('luv',5,'Luvas de Ressonância',{at:8,ma:8},225),
  cap7:PC('cap',6,'Kabuto da Raposa',{at:7,de:7,ma:7},280),pei7:PC('pei',6,'Dō de Laca Vermelha',{de:16,vi:32},300),luv7:PC('luv',6,'Kote Dourado',{at:11,qu:11},290),
  cap8:PC('cap',7,'Elmo da Aurora',{de:9,ma:15},0),pei8:PC('pei',7,'Placa da Aurora',{de:19,vi:42},0),luv8:PC('luv',7,'Manoplas do Crepúsculo',{at:14,qu:17},0),
  // as espadas da Frosty, da mais fraca a mais forte. a espadona so chega no capitulo 6, e passa todas de longe
  esp1:PC('arma',0,'Espada da Guilda',{at:0},0,{so:'frosty',nota:'Emprestada pela guilda. A lâmina tem uns dentes a menos.'}),
  esp2:PC('arma',1,'Aço de Velaryn',{at:3,qu:2},45,{so:'frosty',nota:'Forjada pelo Tibério. É a melhor espada da loja dele.'}),
  esp3:PC('arma',2,'Presa de Kobold',{at:5,qu:6},70,{so:'frosty',nota:'Feita com o dente do Rei do Ralo. Ainda cheira a esgoto.'}),
  esp4:PC('arma',3,'Dois Lobos',{at:6,ma:7},100,{so:'frosty',nota:'O gelo da lâmina não derrete nem perto do fogo.'}),
  esp5:PC('arma',4,'Serpente',{at:8,qu:16},140,{so:'frosty',nota:'Aço de vidro do deserto. Quente de segurar.'}),
  esp6:PC('arma',5,'Vapor',{at:12,de:4,qu:8},185,{so:'frosty',nota:'O manômetro funciona, mas ninguém sabe o que ele mede.'}),
  esp7:PC('arma',6,'Nodachi de Tsunari',{at:15,ve:10,ma:5},240,{so:'frosty',nota:'A Aureli vende esta em Nexovar. Veio de barco, de Tsunari.'}),
  eterna:PC('arma',7,'Geada Eterna',{at:34,ma:18,qu:24,ve:4},0,{so:'frosty',nota:'Tem a altura dela. Veio do passado.'}),
  // pecas de uma pessoa so, premio das caçadas do quadro da guilda
  oculos:PC('cap',5,'Óculos Reserva',{ma:9,de:2},0,{so:'frosty',nota:'São do mesmo grau. Ela tem mais três destes na bolsa.'}),
  capa:PC('pei',2,'Capa de Arqueóloga',{de:8,ma:8,vi:14},0,{so:'frosty',nota:'Tem onze bolsos, e nove tão cheios de pedra.'}),
  ferradura:PC('luv',3,'Manopla de Ferradura',{at:6,qu:14},0,{so:'claudia',nota:'É da armadura do Chefe. Ele deixou a Claudia usar.'}),
  tiara:PC('cap',6,'Tiara de Cavaleira',{at:8,ve:8},0,{so:'claudia',nota:'Ela diz que faz parte do uniforme. Não faz.'}),
  laco:PC('cap',2,'Laço Engomado',{ma:9,vi:20},0,{so:'baleia',nota:'Fica engomado mesmo depois da luta.'}),
  avental:PC('pei',7,'Avental de Gala',{de:14,ma:10,vi:26},0,{so:'baleia',nota:'A Dona Odália fez pra ela usar em dia de festa.'}),
};
function somaArma(eq){const s={at:0,de:0,ma:0,qu:0,vi:0,ve:0};for(const l in eq||{}){const p=ARMAS[eq[l]];if(p)for(const k in p.b)s[k]+=p.b[k]}return s}
if(typeof module!=='undefined')module.exports={ATRIB,LUGARES,CONJ,ARMAS,somaArma};
