// Dados do jogo: herois, golpes, runas, inimigos. Sem nenhuma dependencia de tela.
const HEROES={
  frosty:{nome:'Frosty',titulo:'Arqueóloga da Trama',hp:118,atk:25,def:14,spd:104,cor:'#8fd0ff',sprite:'b_frosty',
    passiva:'Luz escrita: cada glifo aceso dá +1% de dano.',
    golpes:[['geada',1],['negra',1],['rajada',2],['branca',3],['nevasca',5],['crepusculo',7]]},
  claudia:{nome:'Claudia',titulo:'Cavaleira do Conselho',hp:104,atk:23,def:11,spd:117,cor:'#ff9a5c',sprite:'b_claudia',
    passiva:'Orgulho: quando alguém a cura, ela reclama e bate 20% mais forte no próximo golpe.',
    golpes:[['estocada',1],['coice',1],['conselho',1],['nota',3],['palavra',4],['veto',6]]},
  baleia:{nome:'Baleia',titulo:'Maid da Casa de Chá',hp:150,atk:20,def:21,spd:94,cor:'#8cc4ff',sprite:'b_baleia',
    passiva:'Cuidado: quem ela cura ganha um escudo pequeno, de 8% da vida.',
    golpes:[['pano',1],['rabada',1],['bule',1],['faxina',3],['licenca',5],['banquete',6]]},
};
// gelo: flocos por golpe | quebra: estilhaca congelado | custo: folego (negativo ganha)
// tempos: instantes (s) de cada aperto dentro da animacao
const GOLPES={
  geada:{nome:'Geada',custo:-1,alvo:'um',mult:[.85],gelo:1,tipo:'gelo',anim:'corte',desc:'Corte de gelo. Põe 1 floco e recupera 1 fôlego.'},
  negra:{nome:'Asa Negra',custo:1,alvo:'um',mult:[1.3],quebra:1,tipo:'sombra',anim:'pesado',desc:'Golpe pesado. QUEBRA quem está congelado.'},
  rajada:{nome:'Rajada Rúnica',custo:2,alvo:'um',mult:[.4,.4,.45],gelo:1,tipo:'gelo',anim:'rajada',desc:'Três cortes, 1 floco em cada.'},
  branca:{nome:'Glifo de Luz',custo:1,alvo:'aliados',tipo:'luz',anim:'magia',escudo:.22,asaB:1,desc:'Escudo de luz no grupo todo. Enche 1 de luz.'},
  nevasca:{nome:'Nevasca',custo:3,alvo:'todos',mult:[.55,.75],gelo:1,tipo:'gelo',anim:'magia',desc:'Duas ondas em todos, 1 floco em cada onda.'},
  crepusculo:{nome:'Lâmina do Crepúsculo',custo:3,alvo:'um',mult:[.5,.5,1.6],gelo:1,quebraFim:1,tipo:'penumbra',anim:'rajada',desc:'Dois cortes que gelam e um que QUEBRA.'},
  // Claudia: a lança é dela, o resto quem decide é o cavalo
  estocada:{nome:'Estocada',custo:-1,alvo:'um',mult:[.8],tipo:'fisico',anim:'corte',geloPerf:1,desc:'Lança reta. Recupera 1 fôlego. Com um traço afiado, põe 1 floco.'},
  coice:{nome:'Coice',custo:1,alvo:'um',mult:[1.15],quebra:1,tipo:'fisico',anim:'coice',desc:'O cavalo entra de costas. QUEBRA quem está congelado.'},
  conselho:{nome:'Chamar o Conselho',custo:3,alvo:'todos',mult:[.25,.3,1.05],quebraFim:1,parecer:1,tipo:'fisico',anim:'investida',desc:'Assobie, e o cavalo atropela todos: QUEBRA quem está congelado. Três traços afiados: aprovado, e volta 1 fôlego.'},
  nota:{nome:'Nota de Rodapé',custo:1,alvo:'um',mult:[.5],gelo:1,tipo:'fisico',anim:'nota',gruda:4,desc:'O caranguejo gruda no alvo. Nos próximos 4 golpes que ele levar, belisca junto e põe 1 floco.'},
  palavra:{nome:'Com a Palavra',custo:1,alvo:'aliado',tipo:'vento',anim:'magia',avanca:1,forca:.25,desc:'O aliado escolhido age agora, com +25% de dano.'},
  veto:{nome:'Veto',custo:2,alvo:'um',mult:[1.1],tipo:'fisico',anim:'veto',veta:1,atrasa:.5,desc:'O cavalo carimba o alvo: cancela o golpe que ele carrega e joga o turno dele para trás.'},
  // Baleia: maid. Molha, serve e bate com a cauda
  pano:{nome:'Passar o Pano',custo:-1,alvo:'um',mult:[.75],tipo:'agua',anim:'corte',molha:1,geloPerf:1,desc:'Deixa o alvo molhado: o próximo floco vale 2. Recupera 1 fôlego. Com um traço afiado, já põe 1 floco.'},
  rabada:{nome:'Rabada',custo:1,alvo:'um',mult:[1.4],quebra:1,tipo:'fisico',anim:'rabada',desc:'Salto com a cauda inteira. QUEBRA quem está congelado.'},
  bule:{nome:'Chá das Cinco',custo:1,alvo:'aliado',tipo:'cura',anim:'servir',cura:.4,ponto:1,desc:'Cura 40% da vida de um aliado. Siga bem a curva do chá e cura 25% mais.'},
  faxina:{nome:'Faxina Geral',custo:2,alvo:'todos',mult:[.4,.55],molha:1,lava:1,tipo:'agua',anim:'faxina',desc:'Duas ondas em todos. Lava os escudos e deixa todo mundo molhado: o próximo floco vale 2.'},
  licenca:{nome:'Com Licença',custo:1,alvo:'eu',tipo:'luz',anim:'magia',provoca:2,desc:'Por 2 turnos, os golpes vêm em Baleia, com o dobro de defesa. O que ela aparar, devolve na bandeja.'},
  // em dupla: gastam a vez das duas
  carga:{nome:'Carga Glacial',dupla:['frosty','claudia'],custo:3,alvo:'todos',mult:[.8,1.7],gelo:2,quebraFim:1,tipo:'gelo',anim:'investida',desc:'A Frosty joga a Claudia na sela e as duas atravessam todos: 2 flocos em cada um e QUEBRA quem congelar. Três traços no meio da cena.'},
  gelado:{nome:'Chá Gelado',dupla:['frosty','baleia'],custo:3,alvo:'todos',mult:[.5,.6],gelo:1,curaG:.3,tipo:'gelo',anim:'magia',desc:'Duas ondas de chá com gelo: 1 floco por onda em todos, e o grupo recupera 30% da vida.'},
  servico:{nome:'Serviço de Quarto',dupla:['claudia','baleia'],custo:2,alvo:'um',mult:[.7,.7,1.5],quebraFim:1,molha:1,atrasa:.5,tipo:'fisico',anim:'rabada',desc:'A lança bate na porta, a cauda entra. QUEBRA quem está congelado e joga o turno dele para trás.'},
  banquete:{nome:'Banquete',custo:3,alvo:'aliados',tipo:'cura',anim:'servir',cura:.3,regen:3,revive:.35,ponto:1,desc:'Serve o grupo: cura, levanta quem caiu e regenera por 3 turnos.'},
};
const ITENS={
  pocao:{nome:'Frasco de Seiva',alvo:'aliado',cura:.5,desc:'Cura metade da vida de um aliado.'},
  brasa:{nome:'Brasa da Fogueira',alvo:'caido',revive:.5,desc:'Levanta um aliado caído com metade da vida.'},
  cha:{nome:'Chá de Carvalho',alvo:'grupo',folego:3,desc:'O grupo recupera 3 de fôlego.'},
};
const RUNAS={
  estilhaco:{nome:'Estilhaço',desc:'Os estilhaços das suas quebras põem 2 flocos e ferem 50% mais.'},
  resposta:{nome:'Resposta',desc:'Ao aparar, você contra-ataca.'},
  presa:{nome:'Presa',desc:'Seus golpes de traço afiado curam você em 12% do dano.'},
  folego:{nome:'Pulmão Frio',desc:'O grupo começa a luta com 2 de fôlego a mais.'},
  neve:{nome:'Neve Funda',desc:'Seu golpe básico põe 1 floco a mais e causa 20% menos dano.'},
  martelo:{nome:'Martelo',desc:'Suas quebras causam 35% mais dano.'},
  pena:{nome:'Traço Claro',desc:'Quando você apara, a luz enche em dobro.'},
  corvo:{nome:'Pena Negra',desc:'Quando você quebra, a umbra enche 2 a mais.'},
  raiz:{nome:'Raiz',desc:'Você recupera 6% da vida no começo do seu turno.'},
  pressa:{nome:'Pressa',desc:'+15% de velocidade.'},
  casca:{nome:'Casca',desc:'+25% de vida máxima e de defesa.'},
  teimosia:{nome:'Teimosia',desc:'Uma vez por luta, um golpe fatal deixa você com 1 de vida.'},
  gume:{nome:'Gume',desc:'+15% de dano, -10% de vida máxima.'},
  eco:{nome:'Eco',desc:'Seu golpe básico de traço afiado acerta de novo, com metade do dano.'},
  sede:{nome:'Sede',desc:'Quando você quebra um inimigo, recupera 1 de fôlego.'},
};
// A arvore de glifos da Frosty: tatuagens de luz sobre um corpo de umbra. Cada no e um golpe ou uma runa.
// c: custo em tracos | v: vizinhos | p: lugar no desenho (0..1) | fim: so acende no final da historia
const GLIFOS={
  geada:{g:1,c:0,v:['rajada','neve','folego','negra']},negra:{g:1,c:0,v:['geada','branca','martelo','corvo']},
  rajada:{g:1,c:1,v:['geada','nevasca','eco','gume']},branca:{g:1,c:1,v:['negra','pena','resposta','casca']},
  nevasca:{g:1,c:2,v:['rajada','estilhaco','crepusculo']},crepusculo:{g:1,c:2,v:['nevasca','martelo']},
  neve:{c:1,v:['geada','eco']},folego:{c:1,v:['geada','pressa']},eco:{c:1,v:['neve','rajada','presa']},gume:{c:2,v:['rajada','presa','pressa']},presa:{c:1,v:['eco','gume']},pressa:{c:1,v:['folego','gume']},
  estilhaco:{c:2,v:['nevasca','martelo','sede']},martelo:{c:2,v:['negra','estilhaco','crepusculo','sede']},sede:{c:1,v:['martelo','estilhaco']},corvo:{c:1,v:['negra','pena']},
  pena:{c:1,v:['branca','corvo','resposta']},resposta:{c:2,v:['branca','pena']},casca:{c:1,v:['branca','raiz','teimosia']},raiz:{c:1,v:['casca','teimosia']},teimosia:{c:2,v:['casca','raiz']},
  asa:{fim:1,nome:'Asa Branca',desc:'Um lugar vazio nas costas, do lado esquerdo. Nenhum traço pega aqui. Ainda.',v:[]},chifre:{fim:1,nome:'Chifre Dourado',desc:'O osso não aceita tinta nenhuma. Parece esperar outra coisa.',v:[]},
};
// ataques inimigos: t = instantes (s) em que cada golpe chega; carga = avisa um turno antes; eco = repete
const A=(nome,mult,t,o)=>Object.assign({nome,mult,t,alvo:'um'},o);
const INIMIGOS={
  lobo:{nome:'Lobo de Geleira',hp:58,atk:17,def:5,spd:112,gelo:2,sprite:'e_lobo',h:1.5,xp:10,at:[A('Mordida',1,[.8]),A('Bote duplo',.6,[.75,1.2])]},
  loboalfa:{nome:'Alfa da Alcateia',hp:130,atk:20,def:8,spd:108,gelo:3,sprite:'e_lobo',h:2.1,tint:0xb9d4ff,xp:26,at:[A('Mordida',1.05,[.85]),A('Bote duplo',.65,[.7,1.15]),A('Uivo',.55,[.9],{alvo:'todos'})]},
  colosso:{nome:'Colosso do Degelo',chefe:1,hp:570,atk:24,def:14,spd:78,gelo:4,sprite:'e_colosso',h:3.75,xp:90,
    at:[A('Porrete',1.15,[1.1]),A('Varredura',.7,[1],{alvo:'todos'}),A('Terremoto',1.5,[1,1.55],{alvo:'todos',carga:1})],ordem:[0,1,0,2]},
  fiandeira:{nome:'Fiandeira de Horas',hp:104,atk:19,def:8,spd:98,gelo:2,sprite:'e_fiandeira',h:1.7,xp:20,at:[A('Picada',1.05,[.8]),A('Fio do tempo',.45,[.65,.95,1.25],{atrasa:.18})]},
  besouro:{nome:'Besouro Couraçado',hp:128,atk:22,def:12,spd:80,gelo:3,sprite:'e_besouro',h:1.6,xp:22,couro:.6,at:[A('Pinça',1.1,[.95]),A('Carga',1.3,[1.35])],dica:'A couraça segura quase tudo. Congelado, ela racha.'},
  raiz:{nome:'Raiz Andante',hp:165,atk:20,def:10,spd:76,gelo:3,sprite:'e_raiz',h:2.4,xp:26,at:[A('Garras',.7,[.9,1.45]),A('Seiva violeta',0,[],{alvo:'cura',cura:.18})]},
  lamina:{nome:'Lâmina sem Nome',hp:108,atk:21,def:7,spd:132,gelo:2,sprite:'e_lamina',h:1.7,xp:24,at:[A('Corte',.95,[.6]),A('Finta',1.2,[1.3],{finta:.6}),A('Rouba-fôlego',.5,[.55,.85],{rouba:1})]},
  fada:{nome:'Sídhe de Vidro',hp:92,atk:19,def:8,spd:114,gelo:2,sprite:'e_fada',h:1.6,voa:.5,xp:24,at:[A('Lascas',.42,[.7,.95,1.2]),A('Véu de vidro',0,[],{alvo:'escudo',escudo:.3})]},
  cristal:{nome:'Lasca Cantante',hp:150,atk:20,def:14,spd:84,gelo:0,sprite:'e_cristal',h:1.9,voa:.35,xp:28,degelo:1,at:[A('Punho',1.1,[1]),A('Canto',.42,[.85,1.35],{alvo:'todos',eco:1})],dica:'Já é gelo: gelar cura, QUEBRAR arrebenta.'},
  legionario:{nome:'Legionário Apagado',hp:170,atk:22,def:14,spd:90,gelo:3,sprite:'e_legionario',h:1.95,xp:30,escudoC:1,at:[A('Espada',.7,[.8,1.2]),A('Estocada',1.2,[.68])],dica:'O escudo segura golpes leves. Um golpe que QUEBRA derruba o escudo.'},
  olho:{nome:'Olho do Exílio',hp:185,atk:22,def:10,spd:82,gelo:3,sprite:'e_olho',h:2.1,voa:.5,xp:34,at:[A('Olhar',.8,[.95],{atrasa:.2,eco:1}),A('Raio do exílio',.55,[.8,1.02,1.24,1.46],{alvo:'todos',carga:1})],ordem:[0,1]},
  vael1:{nome:'Vaelroot, Aurora',chefe:1,hp:470,atk:25,def:12,spd:92,gelo:4,sprite:'e_vael1',h:3.85,xp:0,at:[A('Chibata de sarça',.75,[.75,1.15]),A('Florada',.7,[.9,1.4],{alvo:'todos'}),A('Rega',0,[],{alvo:'cura',cura:.07})],ordem:[0,1,0,2]},
  vael2:{nome:'Vaelroot, Crepúsculo',chefe:1,hp:470,atk:27,def:12,spd:98,gelo:4,sprite:'e_vael2',h:3.95,xp:0,at:[A('Mão da podridão',1.15,[1.25],{finta:.7}),A('Geada morta',.5,[.7,.95,1.4],{alvo:'todos'}),A('Poda',1.7,[1.1],{carga:1})],ordem:[0,1,0,2]},
  vael3:{nome:'Vaelroot, Flor Desfeita',chefe:1,hp:460,atk:29,def:10,spd:106,gelo:5,sprite:'e_vael3',h:4.1,xp:220,at:[A('Raiz do sub-céu',.55,[.65,.95,1.25]),A('Eco da poda',1,[.8],{eco:1}),A('Jardim branco',.85,[.9,1.25,1.8],{alvo:'todos',carga:1})],ordem:[0,1,2,1]},
  arauto:{nome:'Arauto do Eclipse',chefe:1,hp:1220,atk:31,def:14,spd:104,gelo:5,sprite:'e_arauto',h:3.3,xp:260,at:[A('Garras',.65,[.6,.95]),A('Palavra repetida',.95,[.8],{eco:1}),A('Asas do eclipse',.6,[.75,1.05,1.6],{alvo:'todos',eco:1}),A('Lua travada',1,[.8,1.1,1.4,2],{alvo:'todos',carga:1})],ordem:[0,1,2,0,3]},
  nyx1:{nome:'Nyxariel, a Falsa Deusa',chefe:1,hp:900,atk:29,def:13,spd:102,gelo:5,sprite:'e_nyx1',h:4.3,voa:.25,xp:0,at:[A('Bênção que pesa',.7,[.7,1.1]),A('Luz da aurora',.55,[.75,1.1,1.45],{alvo:'todos'}),A('Prece',0,[],{alvo:'cura',cura:.05}),A('Sol de mentira',1,[.9,1.3,1.9],{alvo:'todos',carga:1})],ordem:[0,1,0,2,3]},
  nyx2:{nome:'Maou Sama, a Lâmia',chefe:1,hp:920,atk:32,def:14,spd:106,gelo:6,sprite:'e_nyx2',h:4.3,xp:0,at:[A('Abraço da serpente',.95,[1.2],{finta:.65,rouba:1}),A('Costelas',.42,[.6,.85,1.1,1.5]),A('Cauda',.8,[1.1],{alvo:'todos',atrasa:.12}),A('Coleira da Maou',1.05,[.8,1.2,1.75],{alvo:'todos',carga:1})],ordem:[0,1,2,1,3]},
  nyx3:{nome:'Filha do Caos',chefe:1,hp:910,atk:34,def:12,spd:116,gelo:6,sprite:'e_nyx3',h:4.4,voa:.25,xp:300,at:[A('Lâmina dos dois lados',.6,[.6,.95],{eco:1}),A('Penas de estrela',.5,[.65,.95,1.3],{alvo:'todos'}),A('Quero ele sonhando',1.15,[1.4],{finta:.8}),A('Eclipse aberto',1,[.75,1.1,1.45,2.1],{alvo:'todos',carga:1})],ordem:[0,1,2,0,3]},
  vorth1:{nome:'Vorthrax',chefe:1,hp:1110,atk:33,def:14,spd:100,gelo:6,sprite:'e_vorthrax',h:5.2,casca:1,xp:0,at:[A('Garras quebra-força',.7,[.75,1.2]),A('Asa da alvorada',.62,[.8,1.15],{alvo:'todos'}),A('Um segundo atrás',.9,[.85],{eco:1}),A('Estrela negra',1.1,[.9,1.5,2.1],{alvo:'todos',carga:1})],ordem:[0,1,2,0,3]},
  vorth2:{nome:'Vorthrax, Marca Dois',chefe:1,hp:1040,atk:35,def:14,spd:112,gelo:6,sprite:'e_vorthrax',h:5.4,casca:1,tint:0xffc8f4,xp:0,at:[A('Garras quebra-força',.55,[.6,.9,1.35]),A('Asa do crepúsculo',.6,[.7,1.3],{alvo:'todos',eco:1}),A('Bocada',1.4,[1.35],{finta:.75}),A('Estrela negra',1,[.75,1.1,1.45,2.1],{alvo:'todos',carga:1})],ordem:[0,1,2,3]},
  vorth3:{nome:'Vorthrax, Marca Três',chefe:1,hp:580,atk:38,def:12,spd:120,gelo:5,sprite:'e_vorthrax',h:5.6,casca:1,tint:0xa8b8ff,xp:0,at:[A('Todas as garras',.45,[.55,.8,1.05,1.5]),A('Eco do eco',.6,[.7,1.1],{alvo:'todos',eco:1})]},
  rodaA:{nome:'Roda da Aurora',hp:210,atk:28,def:10,spd:90,gelo:0,sprite:'e_cristal',h:1.7,voa:1,tint:0xffe08a,degelo:1,xp:0,at:[A('Raio da aurora',.9,[.9])],dica:'QUEBRE a Roda: os estilhaços gelam Vorthrax.'},
  rodaC:{nome:'Roda do Crepúsculo',hp:210,atk:28,def:10,spd:86,gelo:0,sprite:'e_cristal',h:1.7,voa:1,tint:0x9a6cff,degelo:1,xp:0,at:[A('Peso do crepúsculo',.5,[.8,1.2])],dica:'QUEBRE a Roda: os estilhaços gelam Vorthrax.'},
};
// encontros: [ids], nivel
const LUTAS={
  p1:[['lobo'],1],p2:[['lobo','lobo'],1],p3:[['lobo','lobo','lobo'],2],p4:[['loboalfa','lobo','lobo'],2],pB:[['colosso'],3],
  f1:[['fiandeira','besouro'],4],f2:[['raiz','fiandeira'],4],f3:[['lamina','lamina'],4],f4:[['besouro','raiz','besouro'],5],f5:[['lamina','raiz','fiandeira'],5],f6:[['lobo','loboalfa','lobo'],5],fB:[['vael1'],5,['vael2','vael3']],
  v1:[['fada','cristal'],6],v2:[['legionario','legionario'],6],v3:[['cristal','lamina','cristal'],7],v4:[['olho','fada'],7],v5:[['legionario','fada','legionario'],7],v6:[['cristal','olho','cristal'],8],vB:[['arauto'],8],
  n1:[['fada','legionario'],8],n2:[['olho','lamina','olho'],9],n3:[['legionario','cristal','fada'],9],nB:[['nyx1'],9,['nyx2','nyx3']],
  z1:[['legionario','olho','legionario'],10],z2:[['raiz','cristal','lamina'],10],z3:[['olho','cristal','olho'],11],zB:[['vorth1'],11,['vorth2+','vorth3']],
};
const REFORCO={'vorth2+':['rodaA','vorth2','rodaC']};
const NIVEL_XP=[0,14,55,120,230,360,500,680,900,1150,1450,1800,2200,2700,3300,4000,4800,5700,6700,7800,9000];
// modo Ecos sem Fim
const ADJ=[
  {id:'gigante',nome:'Gigante',hp:1.5,atk:1.15,spd:.88,h:1.3},{id:'veloz',nome:'Veloz',spd:1.3,hp:.85},{id:'vampiro',nome:'Vampírico',vamp:.5,tint:0xff8a8a},
  {id:'violeta',nome:'Tocado pelo Paradoxo',hp:1.35,atk:1.2,tint:0xd08aff},{id:'couraca',nome:'Couraçado',couro:.65,tint:0xc9b48a},{id:'ecoante',nome:'Ecoante',eco:1,atk:.8,tint:0x9fe8ff},
  {id:'fragil',nome:'de Vidro',hp:.55,atk:1.5},{id:'eterno',nome:'Teimoso',gelo:2,hp:1.15},{id:'faminto',nome:'Faminto',atk:1.3,def:.6},
];
if(typeof module!=='undefined')module.exports={GLIFOS,HEROES,GOLPES,ITENS,RUNAS,INIMIGOS,LUTAS,REFORCO,NIVEL_XP,ADJ};
