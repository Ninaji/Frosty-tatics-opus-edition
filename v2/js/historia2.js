// A historia em oito capitulos. V: cenas da cidade de Velaryn, que muda a cada volta. Um objeto por capitulo.
Object.assign(NOMES,{lirana:'Lirana',brega:'Capitã Brega',tiberio:'Tibério',mercador:'Mercador',cinzel:'Cinzel-Antigo',estiva:'Estivador',arq:'Arquivista',crianca:'Criança de capa',aventA:'Aventureira',aventB:'Aventureiro',barq:'Barqueiro',garras:'Três Garras',corrente:'Mão de Corrente',ralo:'Rei do Ralo',kobold:'Kobold',dragaoA:'Dragão Negro',
  granveyra:'Granveyra',seraviel:'Seraviel',tamamo:'Tamamo',aureli:'Aureli',lobog:'O Grande Lobo',guia:'Guia nagã',croc:'Barqueiro do deserto',mec:'Zinha das docas',monge:'Monge da vassoura',diapasao:'Afinadora',sapo:'Sapo da lanterna',miko:'Guardiã do santuário',lavr:'Lavradora',nyx:'Nyxariel'});
{const g=(f,q)=>{const A=ATLAS[f],Z=A.fig[q],L=Z[1]*2*.52;return[f,Math.round(q*A.cw+A.cw/2-L/2),Math.round(Z[0]*2-L*.06),Math.round(L)]},R={lirana:['w_na',0],brega:['w_na',1],tiberio:['w_na',2],mercador:['w_na',3],cinzel:['w_na',4],estiva:['w_na3',5],arq:['w_na3',6],crianca:['w_na',7],aventA:['w_na3',1],aventB:['w_na3',2],barq:['w_na3',5],guia:['w_nb',0],croc:['w_nb',1],mec:['w_nb',2],monge:['w_nb',3],diapasao:['w_nb',4],sapo:['w_nb',5],miko:['w_nb',6],lavr:['w_nb',7]};for(const k in R)UI.ROSTO[k]=g(...R[k]);UI.FACES.granveyra={f:'f_mundo',e:{calma:0,sorriso:1}};UI.FACES.seraviel={f:'f_mundo',e:{calma:2,sorriso:3}};UI.FACES.tamamo={f:'f_mundo',e:{calma:4,quebrada:5}};UI.FACES.aureli={f:'f_mundo',e:{calma:6}};UI.FACES.lobog={f:'f_mundo',e:{calma:7}};const p0=UI.padrao;UI.padrao=id=>['granveyra','seraviel','tamamo','aureli','lobog'].includes(id)?'calma':p0.call(UI,id)}
// gesto no lugar de fala: alguem do grupo vira para um lado (dx, dz); solta() devolve todas ao passo do grupo
const vira=function*(q,dx,dz=0){const h=Campo.her.find(h=>h.id===q);if(!h||Hist.salta)return;h.livre=true;h.v=0;h.olha(dx,dz);yield* espera(.4)},solta=()=>{for(const h of Campo.her)h.livre=false};
const marca=k=>{Jogo.flags[k]=1;Jogo.grava()};
// cartao de capitulo
const cartao=function*(n,t,s){Hist.ct={n,t,s,k:0};Som.toca('sino',{tom:.7,vol:.6});let k=0;while(k<(Bat.robo?.1:3.4)){k+=(yield)||0;Hist.ct.k=k;if(k>.8&&(In.come('ok')||In.ptr.click&&!(In.ptr.click=false)))k=Math.max(k,2.9)}Hist.ct=null};
{const u0=Hist.ui;Hist.ui=function(){u0.call(this);const c=this.ct;if(!c)return;const a=clamp(Math.min(c.k*2,(3.4-c.k)*2),0,1),W=UI.W,H=UI.H,X=UI.x,R=UI.retrato;X.save();X.globalAlpha=a;X.fillStyle='#070a1c';X.fillRect(0,0,W,H);X.restore();const im=Gfx.imgs.i_armas;UI.floco(W/2,H/2-104,26,true);UI.t(c.n,W/2,H/2-46,{s:R?26:30,p:700,al:'center',c:COR.gelo,a});UI.t(c.t,W/2,H/2+18,{s:R?46:68,f:'g',al:'center',c:'#ffeec8',a,max:W-40});UI.t(c.s,W/2,H/2+62,{s:R?21:25,al:'center',c:COR.fraco,a,max:W-40})}}
// a dupla aprende um golpe em par
const aprende=function*(k,t){if(Jogo.duplas.includes(k))return;Jogo.duplas.push(k);Som.toca('luz');yield* Hist.narra(t,{d:6})};

const V={
  *brega(){const c=cap();if(c===1){if(F('aBf')){yield* D('brega','O Três Garras tá preso e as docas voltaram a funcionar. Hoje eu até consigo dormir. A Lirana tá esperando vocês no balcão.');return}yield* D('brega','Eu sou a Capitã Brega, da guarda. As docas tão fechadas.');if(!F('reg')){yield* D('brega','Só entra quem tem registro no Nexus. É a casa grande com o fogo na porta, lá no Alto, na primeira praça.');return}yield* D('brega','Registro novo, hein? Pode passar. Mas não encosta nas caixas azuis.');yield* D('frosty','O que tem dentro delas?');yield* D('brega','Eu também queria saber. O dono sumiu antes de a gente abrir.');return}
    if(c===2&&!F('bBf')){yield* D('brega','A guarda desceu no esgoto semana passada. O ácido comeu as botas de todo mundo. Tomem cuidado lá.');if(F('baleia'))yield* D('baleia','Eu trouxe pano pra secar o pé da gente!',{e:'radiante'});return}yield* D('brega',['','','Tinha um dragão morando embaixo da minha rua e ninguém me avisou!','Fiquei sabendo que vocês falaram com o Grande Lobo. Ele é tão grande quanto dizem?','Tem gente de Nexovar comprando pólvora no porto. Se vocês forem pra lá, fiquem de olho.','Chegou uma carta de Nexovar agradecendo vocês. E uma conta. Parece que o dirigível tinha dono.','Os sinos tocaram sozinhos ontem à noite. A cidade inteira acordou assustada.','Todo mundo já sabe pra onde vocês vão. Tem gente deixando a luz da porta acesa por vocês.','Podem ir. Eu cuido da cidade até vocês voltarem.'][c]||'Por aqui tá tudo tranquilo. Se precisarem da guarda, é só chamar.')},
  *leste(){if(cap()===1&&!F('reg')){const u=Campo.eu;yield* V.brega();yield* anda(u.x-2.4,u.z,.7);return}
    if(cap()===1&&!F('aBf')||cap()>1)yield* Hist.troca('docas','A');else{yield* D('frosty','Primeiro a gente tem que mostrar o recibo no balcão.');yield* anda(Campo.eu.x-2.4,Campo.eu.z,.7)}},
  *tiberio(){if(!F('tib')){marca('tib');yield* D('tiberio','Eu sou o Tibério, o ferreiro. Se quebrar, eu conserto. Se faltar, eu faço.');yield* D('tiberio','São três peças: capacete, peitoral e luvas. Não desce em masmorra sem as três.');yield* D('frosty','Você aceita estilhaço de gelo como pagamento?');yield* D('tiberio','Esse é daquele gelo que não derrete? Aceito, é ótimo pra temperar aço!')}
    const c=cap(),L=['esp2','pei1','cap2',...(F('bE')?['esp3']:[]),...(c>3?['pei3','esp4']:[]),...(c>4?['cap4','esp5']:[]),...(c>5?['luv5','esp6']:[]),...(c>6?['pei6']:[]),...(c>7?['cap7']:[])];if(F('bE')&&!F('presa')){marca('presa');yield* D('tiberio','O Rei do Ralo deixou cair este dente de kobold. Eu pus um cabo nele, ficou uma espada boa.')}yield* Hist.loja(L.filter(a=>!Jogo.armas.includes(a)).concat(L.filter(a=>Jogo.armas.includes(a))).slice(0,5),'tiberio','Forja do Tibério')},
  *mercador(){yield* D('mercador',['','Seda e sal, tudo fresco! Ah, e cuidado com o pessoal das docas. O dinheiro deles cheira a ovo podre.','Tô vendendo água limpa. Subiu de preço, desculpa. É por causa do esgoto.','Vão subir Dorskal? Então façam pouco barulho, por causa da neve.','Lá no Deserto das Nagas tem vidro que se forma sozinho quando cai um raio. Se acharem, eu compro!','Em Nexovar tudo tem pedágio. Levem moeda trocada.','Em Vaurin não mora mais ninguém. Comprem o que precisarem aqui, antes de ir.','Dizem que quem manda em Tsunari agora tem nove caudas. O meu irmão mora lá e parou de escrever.','Quando vocês voltarem do castelo, eu faço tudo pela metade do preço. Então voltem, tá?','Pra vocês hoje é de graça. Só não conta pros outros clientes.'][cap()]||'Volte sempre.')},
  *odalia(){const c=cap();if(c===2&&!F('bBf')){yield* D('odalia','Olha a cor desta água! Eu servi um chá pro Abel e a colher dele derreteu.');yield* D('odalia',F('baleia')?'A Baleia vai com vocês? Então cuidem bem da minha menina, por favor.':'A Baleia tá na praça desde cedo, tentando limpar a fonte. Falem com ela, por favor. Eu tô preocupada.');return}yield* D('odalia',c===1?'Chegaram bem na hora do chá! Sentem um pouco, hoje é por conta da casa.':'A Baleia escreve toda semana contando de vocês. Eu nunca vi ela tão feliz.');if(!F('od'+c)){marca('od'+c);Jogo.descansa();Som.toca('cura');yield* Hist.narra('Todo mundo descansou.')}},
  *lia(){const c=cap();if(!F('baleia')){yield* D('lia','A minha irmã trabalha na casa de chá! Ela já quebrou três xícaras, mas a Dona Odália não ligou.');return}yield* D('lia',['','','A Baleia vai virar aventureira? Mas ela tem medo de aranha!','Se vocês acharem uma pena de harpia, traz pra mim? Pode ser pequena!','Tem vidro no chão do deserto? Dá pra ver o meu rosto nele?','Vocês vão andar de dirigível? Eu quero saber de tudo quando vocês voltarem!','A Frosty voltou com uma asa branca. Doeu pra nascer?','A Baleia me deu o pano de cabeça dela! Ficou grande, mas eu gostei!','Eu fiz um barquinho de papel pra dar sorte. Leva com vocês!'][c]||'Oi! Você viu a minha irmã?')},
  *abel(){yield* D('abel',['','Correio de Velaryn, bom dia! Hoje eu não entrego nada no esgoto, só avisando.','A caixa do correio derreteu! E ela era de ferro!','Carta pra Dorskal vai por águia. Demora uns três dias, se o vento ajudar.','Chegou uma carta sem remetente pra "a de asa preta". Tava cheia de areia.','As cartas de Nexovar caem do dirigível. Ontem uma caiu dentro da minha sopa.','As cartas de amanhã chegaram hoje. Isso já aconteceu antes?','Chegou um envelope vermelho de Tsunari pra vocês. Ele tá quente, então eu nem abri.','Se vocês escreverem do castelo da Maou, eu dou um jeito de buscar a carta.'][cap()]||'Seis e quinze! Eu tô atrasado, e tô muito feliz com isso!')},
  *arquivista(){yield* D('arq',['','Você é a aluna de Kaldorae? O seu orientador escreveu perguntando se você tá comendo direito.','Um dragão no esgoto? Não tem nada parecido no arquivo. Depois me conta como ele era.','A espada de Skjoldrun? Tem trinta e uma teses sobre ela aqui, e nenhuma descobriu quem fincou.','Granveyra, a Espada Imortal. Os livros contam a guerra dela inteira, mas arrancaram o nome do reino.','Seraviel fundou um mosteiro em Nexovar. Era um lugar de cura, até ela mudar as regras.','Vaurin caiu no meio de uma noite. Quem passa perto diz que ainda escuta gente falando lá dentro.','Nove caudas e uma máscara. Os registros avisam: não aceitem a segunda xícara de chá.','A Primeira de todas as Maous. A página com a história dela foi arrancada depois do nome.'][cap()]||'Quando tudo isso acabar, escreve o relatório. Eu guardo um lugar pra ele na estante.')},
  *barqueiro(){yield* D('barq',cap()===1?'O barco tá parado por causa dos bandidos. Sem as docas, eu não trabalho.':'O rio abriu de novo! Obrigado, viu?')},
  *cinzel(){const c=cap();yield* D('cinzel',c<3?'Eu vim de Dorskal. Lá a gente trabalha com pedra e quase não conversa. Aqui é muito barulho pra mim.':c===3?'Vai subir? Na Garganta do Uivo, o vento faz barulho antes de vir. Quando escutar, se esconde atrás de uma pedra.':'O Lobo deixou vocês voltarem? Senta aqui, eu pago o caldo.')},
  *avent(){yield* D('aventA','Uma dica: congela primeiro e quebra depois. O dano é bem maior.')},
  *avent2(){yield* D('aventB','Eu só uso o capacete, porque o peitoral coça. A curandeira já brigou comigo por isso.')},
  *crianca(){yield* D('crianca','Quando eu crescer, vou ser Rank Aurora! Ou padeiro!')},
  *estiva(){if(F('aBf')){yield* D('estiva','As docas voltaram! Se precisar de caixa, pode pegar.');return}yield* D('estiva','Os bandidos tomaram tudo do canal pra lá. Eles tiraram até a ponte.');yield* D('frosty','Eu dou um jeito de atravessar.',{e:'leve'});yield* D('estiva','Se uma caixa travar no canto, puxa aquela alavanca. O guindaste põe tudo de volta no lugar.')},
  // caçadas opcionais
  *quadro(){const L=[{id:'cg1a',luta:'g1a',arma:'ferradura',n:1,nome:'Ladrões de porta',d:'Dois bandidos roubaram a porta do banco e tão usando ela de escudo.'},{id:'cg1b',luta:'g1b',arma:'tiara',n:1,rosto:'lobo',nome:'Lobos na estrada',d:'Tem três lobos no caminho do norte. O carteiro não consegue passar.'},{id:'cg1c',luta:'g1c',arma:'oculos',n:1,nome:'O primo do Corrente',d:'O primo do Mão de Corrente apareceu nas docas querendo vingança.'},
    {id:'cg2a',luta:'g2a',arma:'capa',n:2,nome:'Ninhada',d:'Tem duas crias de dragão no poço da padaria. O padeiro não consegue pegar água.'},{id:'cg2b',luta:'g2b',arma:'avental',n:2,nome:'O novo rei',d:'Um kobold achou a coroa do Rei do Ralo e agora diz que o esgoto é dele.'},{id:'cg2c',luta:'g2c',arma:'laco',n:2,rosto:'lamina',nome:'Lâminas sem dono',d:'Tem umas espadas lutando sozinhas na estrada, e um bandido tentando levar todas.'},...CACADAS].filter(q=>cap()>q.n),v=L.filter(q=>!F(q.id)),M=(v.length?v:L).slice(0,3);if(!M.length){yield* D('frosty','Tá vazio. Alguém já passou por aqui.');return}
    const r=yield* Hist.quadro(M);if(r==null||r<0||!M[r])return;const q=M[r];yield* Hist.luta(q.luta,{palco:q.palco||'cais'});marca(q.id);yield* Hist.ganha({estil:q.estil||30+q.n*12,arma:q.arma,runa:q.runa&&!Jogo.aceso(q.runa)?q.runa:null})},
  *bueiro(){yield* D('frosty',F('bBf')?'O esgoto tá limpo agora. Não tenho mais nada pra fazer lá embaixo.':'A água verde tá vindo daqui.');yield* Hist.troca('esgoto','A')},
};
const CACADAS=[];
// o que o quadro promete: peca, glifo (se ainda nao foi aceso) ou estilhacos
const premioDe=q=>q.arma?ARMAS[q.arma].nome:q.runa&&!Jogo.aceso(q.runa)?'Glifo: '+RUNAS[q.runa].nome:(q.estil||30+q.n*12)+' estilhaços';
// ================= capitulo 1: Rank Cobre =================
const H1n={
  *abre(){
    Hist.preto=1;Campo.on=true;Som.musica('titulo');yield* Hist.imagem('i_skjoldrun',{zoom:1});Hist.preto=0;
    yield* Hist.narra('Existe uma cidade chamada Skjoldrun,\nconstruída em cima de uma espada gigante.',{d:5});
    yield* Hist.narra('Ninguém sabe de quem é a espada. Nem os Sussurros da Trama,\nos estudiosos de Kaldorae.',{d:5.5});
    yield* Hist.narra('Frosty nasceu em Skjoldrun e estudou com eles.\nAgora ela saiu em viagem para descobrir.',{d:5.5});
    Hist.preto=1;Hist.im=null;yield* cartao('Capítulo 1','Rank Cobre','Velaryn, a cidade das Sete Portas');
    Som.musica('vila');Campo.abre('velaryn','A');const u=Campo.eu;yield* V2.chegada(u);yield* anda(6.4,10.4,.55,6);
    yield* D('frosty','Finalmente, Velaryn. Foram doze dias andando, e eu ainda perdi uma bota no caminho.');
    yield* D('frosty','Pra subir os Montes Dorskal eu preciso de uma licença, e só aventureiro Rank Prata consegue uma.',{e:'seria'});
    yield* D('frosty','Primeiro eu tenho que me registrar na guilda. Deve ser aquela casa grande com o fogo na porta.');
    Campo.camO=null;marca('abriu')
  },
  *lirana(){
    const c=cap();
    if(c===1&&!F('reg')){
    yield* D('lirana','Bem-vinda ao Bonfire Nexus! Veio pegar uma missão?');
    yield* D('frosty','Vim me registrar. Eu preciso de uma licença pra subir Dorskal.');
    yield* D('lirana','Dorskal é só pra Rank Prata, e todo mundo começa do zero. Mas vamos lá! Qual é o seu nome?');
    yield* D('frosty','Frosty.');
    const r=yield* Hist.escolha('lirana','E o que você faz?',['Sou arqueóloga','Sou spellblader','Estudo pedras antigas']);yield* D('lirana',['Arqueóloga! Então você já deve ter andado por muita ruína.','Espada e magia juntas? A gente tá precisando de gente assim!','Vou colocar "pesquisadora" na ficha, pode ser?'][r||0]);
    yield* D('lirana','Você tem uma arma?');
    yield* D('frosty','Eu tinha. Caiu no rio junto com a bota.');
    yield* D('lirana','Então leva esta aqui emprestada. A lâmina tem uns dentes a menos, mas ainda corta.');
    yield* D('lirana','A sua prova de Rank Cobre é nas docas do leste. Uns bandidos roubaram uma carga de lá, e eu preciso do recibo de volta.');
    yield* D('lirana','Mostra o registro pra Capitã Brega e ela te deixa passar. E antes de ir, compra um capacete na forja do Tibério, tá?');
    marca('reg');yield* Hist.ganha({arma:['esp1','luv1']});return}
    if(c===1&&!F('aBf')){
    yield* D('lirana','As docas ficam no fim da rua, pro leste. A Capitã Brega tá de guarda na entrada.');
    return}
    if(c===1){yield* this.fim();return}
    if(c===2&&!F('bBf')){
    yield* D('lirana','O ralo fica no meio da praça. É de lá que tá vindo a água verde.');
    return}
    if(c===2){yield* H2n.fim();return}
    if(typeof LIR==='object'&&LIR[c]){yield* LIR[c]();return}
    yield* D('lirana','Não chegou nada novo hoje. Se vocês quiserem treinar, tem umas caçadas no quadro lá fora.');
  },
  *docas(){
    const u=Campo.eu;cam(u.x+6,16.5,{d:12});yield* espera(.4);
    yield* D('frosty','Tem bandidos vigiando a entrada. Vou ter que lutar pra passar.',{e:'seria'});
    yield* Hist.luta('a1',{tut:TUT.gelar,acoes:1});
    yield* D('frosty','Funcionou. Primeiro eu congelo, depois eu quebro.');
    yield* D('frosty','Eles tiraram a ponte. Mas dá pra congelar a água e passar por cima.');
    yield* Hist.narra('Perto da água, aperte Z ou toque no botão para congelar o canal.',{d:5});
  },
  *placa(){
    yield* D('frosty','Aqui diz: "O portão só abre com peso nas duas placas de bronze. Use as caixas."');
  },
  *corrente(){
    yield* D('corrente','Ninguém entra no armazém! O chefe tá lá dentro contando a carga.');
    yield* D('frosty','O que tem nessa carga?');
    yield* D('corrente','Não sei, ele não deixa a gente mexer! Agora sai daqui, ou eu te tiro à força!');
  },
  *corrente2(){
    yield* D('frosty','Esse cheiro de ovo podre tá vindo das caixas. Seja o que for, não é uma carga comum.',{e:'seria'});
  },
  *garras(){
    const u=Campo.eu,g=new Recorte(INIMIGOS.garras.sprite,INIMIGOS.garras.h,{flip:0});g.pos(12,0,4);const a=andante('claudia',9.4,7.6);a.olha(1,-.4);a.passo(0,0);const c=cavaloMapa(7.2,8.2,1),si=siriMapa(8.5,8.7);cam(10.9,7.5,{d:12.4});yield* espera(.6);
    yield* D('claudia','Em nome da Ordem do Sol, vocês estão presos! Chefe, investida!',{nome:'Moça da lança',e:'altiva'});
    yield* Q('...');
    a.olha(-1,0);a.passo(0,0);
    yield* D('claudia','Chefe? Vai logo, eles tão vindo pra cá!',{nome:'Moça da lança',e:'severa'});
    yield* Q('Prrrf.');
    yield* D('garras','Ela tá falando com o cavalo?');
    yield* D('frosty','Fica atrás de mim.',{e:'seria'});
    a.olha(0,1);a.passo(0,0);
    yield* D('claudia','Q-quem é você? Eu não pedi ajuda!',{nome:'Moça da lança',e:'protesto'});
    yield* D('frosty','Eu sou a Frosty, da guilda. Vim buscar o recibo da carga roubada.');
    yield* D('garras','Ninguém leva nada daqui! Peguem as duas!');
    a.olha(1,-.4);a.passo(0,0);Som.toca('casco',{tom:.8});yield* anima(.55,k=>{c.pos(lerp(7.2,u.x+1.9,k),Math.abs(Math.sin(k*9.4))*.12,lerp(8.2,u.z-.5,k))});yield* Q('Hmpf!');
    yield* D('claudia','Ah, agora você quer lutar? Então vamos!',{nome:'Moça da lança',e:'bico'});
    Jogo.entra('claudia');g.some();a.s.some();c.some();si.some();yield* Hist.luta('aB',{tut:TUT.dupla});marca('aBf');if(!Campo.her.some(h=>h.id==='claudia'))Campo.her.push(andante('claudia',u.x-1.2,u.z-.1));{const h=Campo.her.find(h=>h.id==='claudia');h.livre=true;h.x=u.x-1.2;h.z=u.z-.1;h.olha(1,.2)}const c2=cavaloMapa(u.x-3,u.z+.2,1),s2=siriMapa(u.x-1.9,u.z+.6);cam(u.x-.4,u.z+.5,{d:9.6});Gfx.foca({},1);
    yield* D('frosty','Você se machucou?');
    yield* D('claudia','N-não. E eu ia dar conta deles sozinha, tá?',{e:'comovida'});
    yield* D('frosty','Eu vi. Você segurou eles até eu chegar.');
    yield* vira('claudia',0,-1);
    yield* D('claudia','...Obrigada. Eu sou a Claudia, cavaleira da Ordem do Sol.',{e:'bico'});
    yield* vira('claudia',-1,0);
    yield* D('claudia','Esse é o Chefe, o meu cavalo. Ele só anda quando quer. E o caranguejo é o Pinça.');
    yield* R_('Clac.');
    yield* D('frosty','Achei o recibo. São quarenta barris de ácido, pra despejar no ralo da praça.',{e:'seria'});
    yield* D('claudia','Ácido, no meio da cidade? Quem comprou tudo isso?',{e:'severa'});
    yield* D('frosty','Não tem nome, só uma marca de garra. Vou levar pra guilda.');
    Som.toca('casco',{tom:.8});yield* anima(.9,k=>{c2.pos(lerp(u.x-3,u.x+2,k),Math.abs(Math.sin(k*12.6))*.12,u.z+.2-.7*k)},x=>x);yield* vira('claudia',1,.3);
    yield* D('claudia','Chefe, espera! Você nem conhece ela!',{e:'protesto'});
    yield* Q('Prrrf.');
    yield* D('claudia','...Tá, eu também vou.',{e:'bico'});
    c2.some();s2.some();solta();yield* aprende('carga','Frosty e Claudia aprenderam a CARGA GLACIAL!\nNa luta, abra "Em dupla" quando as duas estiverem de pé.');yield* Hist.ganha({estil:30,pocao:1});yield* Hist.troca('velaryn','S')
  },
  *fim(){
    yield* D('lirana','Vocês trouxeram o recibo e ainda prenderam o bando? E essa era só a prova!');
    yield* D('frosty','A Claudia me ajudou. Ela já tava enfrentando eles quando eu cheguei.');
    yield* D('lirana','Então eu vou registrar vocês como dupla!');
    yield* D('claudia','Dupla? Espera, ela nem me perguntou se eu queria!',{e:'protesto'});
    yield* D('frosty','Você quer?');
    yield* vira('claudia',0,-1);
    yield* D('claudia','...Pode deixar. Eu não ligo.',{e:'bico'});
    solta();Som.toca('ganha');marca('rank');
    yield* Hist.narra('Frosty e Claudia agora são Rank Cobre!\nO Quadro do Nexus, do lado de fora, abriu com as primeiras caçadas.',{d:6});
    yield* D('frosty','E o ácido? O recibo diz que era pro ralo da praça.',{e:'seria'});
    yield* D('lirana','A guarda vai descer lá ainda hoje. Podem descansar, amanhã eu conto o que eles acharam.');
    yield* Hist.fade(1,.8);Jogo.cap=2;Jogo.descansa();yield* cartao('Capítulo 2','O ralo mais fundo','No dia seguinte, a água ficou verde');yield* Hist.troca('velaryn',[24.5,10]);
    yield* D('claudia','Frosty, o meu chá tá verde.');
    yield* D('frosty','Não é chá verde?');
    yield* D('claudia','Eu pedi chá preto! E ele tá borbulhando!',{e:'protesto'});
    yield* D('frosty','Não bebe. O ácido já chegou na água da cidade. Vamos ver a fonte da praça.',{e:'seria'});
    Jogo.grava()
  },
};
// ================= capitulo 2: O ralo mais fundo =================
const H2n={
  *baleia(){
    yield* D('baleia','Esfrega, esfrega... Oi! Cuidado, tá molhado aqui!',{nome:'Moça do esfregão',e:'radiante'});
    yield* D('claudia','Isso é ácido! Sai daí, a sua bota tá derretendo!',{e:'protesto'});
    yield* D('baleia','Nossa, é mesmo! Mas eu não posso parar. A Dona Odália precisa de água limpa pro chá das cinco.',{nome:'Moça do esfregão',e:'susto'});
    yield* D('frosty','O ácido vem do esgoto. Limpar a fonte não vai resolver.');
    yield* D('baleia','Então eu tenho que descer lá e limpar o esgoto!',{nome:'Moça do esfregão',e:'pensa'});
    yield* D('claudia','Sozinha? Só com um balde e um esfregão?',{e:'severa'});
    yield* D('baleia','Eu tenho um lanche também! Se vocês quiserem vir, dá pra dividir!',{nome:'Moça do esfregão',e:'radiante'});
    yield* D('frosty','A gente já ia descer. Vem com a gente, mas fica perto de mim.');
    yield* D('baleia','Sério? Obrigada! Eu sou a Baleia! Como vocês se chamam?',{e:'comovida'});
    yield* D('frosty','Frosty. Ela é a Claudia.');
    yield* D('baleia','Frosty-senpai e Claudia-san! A gente vai ser muito amiga!',{e:'sorriso'});
    yield* D('claudia','A-amiga? A gente se conheceu agora!',{e:'bico'});
    Jogo.entra('baleia');marca('baleia');Som.toca('ganha');
    yield* Hist.narra('Baleia entrou no grupo!\nEla molha, cura e bate com o balde. Quem está molhado congela em dobro.',{d:6});
    yield* Hist.ganha({cha:1});Campo.abre('velaryn',[Campo.eu.x,Campo.eu.z]);
    yield* D('baleia','O ralo fica bem no meio da fonte! Vem, eu mostro!',{e:'sorriso'});
  },
  *esgoto(){
    yield* D('claudia','Que fedor. O Chefe não vai querer descer aqui.',{e:'severa'});
    yield* Q('Prrrf.');
    yield* D('claudia','Você veio? Então toma cuidado onde pisa, tá?',{e:'comovida'});
    yield* D('frosty','São três canos, cada um com uma válvula. Alguém tá enchendo as galerias de ácido de propósito.',{e:'seria'});
    yield* D('baleia','Mas isso estraga a água de todo mundo!',{e:'triste'});
    yield* D('frosty','A gente fecha as três válvulas e o nível baixa. Não pisem na parte verde.');
  },
  *bandidos(){
    yield* D('claudia','São os bandidos das docas! Eles tão trazendo mais barris!',{e:'severa'});
    yield* D('frosty','Não deixem eles chegarem no cano.',{e:'seria'});
  },
  *repetido(){
    if(F('rew'))return;marca('rew');
    yield* D('kobold','"Quem vem lá? Quem vem lá? Quem vem lá?"');
    yield* D('claudia','Frosty, olha o olho dele. Tem uma estrela ali dentro.',{e:'comovida'});
    yield* D('frosty','O golpe dele vai vir ao contrário, do fim pro começo. Olha a ponta da linha e corta de trás pra frente.',{e:'seria'});
    yield* D('claudia','Como você sabe disso? Já lutou com um desses?');
    yield* D('frosty','Nunca lutei. Eu também não sei como eu sabia disso.');
  },
  *ralo(){
    yield* D('ralo','Paradas! Vocês tão no reino do Ralo, e eu sou o Rei! Não tão vendo a coroa?');
    yield* D('claudia','Isso é uma tampa de bueiro.',{e:'severa'});
    yield* D('ralo','É a coroa do bueiro! Homens, peguem elas!');
  },
  *ralo2(){
    yield* D('ralo','Tá bom, eu me rendo! Foi o Dragão que mandou! Ele paga em ouro derretido, e eu nem consigo gastar!');
    yield* D('frosty','Tem um dragão aqui embaixo?',{e:'seria'});
    yield* D('ralo','No ralo mais fundo. Ele só dormia. Aí uma voz de mulher saiu do espelho d\'água e mandou ele beber ácido até crescer.');
    yield* D('baleia','Beber ácido? Ele deve estar com muita dor de barriga!',{e:'triste'});
    yield* D('claudia','Baleia, ele é um dragão. A gente vai ter que lutar com ele.',{e:'comovida'});
    yield* D('baleia','Então a gente luta, e depois eu faço um chá pra ele!',{e:'brava'});
  },
  *dragao(){
    cam(13.4,7,{d:13});Gfx.bate(.6);Som.toca('uivo',{tom:.45});yield* espera(.8);
    yield* D('dragaoA','Mais... carga...');
    yield* D('claudia','O Rei do Ralo não falou que ele era desse tamanho!',{e:'protesto'});
    yield* D('frosty','Ele tá cheio de ácido até a garganta. Quando ele cuspir, rebatam de volta. Ele não aguenta voar por muito tempo.',{e:'seria'});
    yield* D('baleia','Aguenta firme, senhor Dragão! A gente vai te ajudar!',{e:'brava'});
    yield* Hist.luta('bB',{tut:TUT.dragao});marca('bBf');
    yield* D('dragaoA','A voz... parou. Obrigado. Eu só queria... dormir.');
    yield* D('baleia','Pode dormir. Eu venho te visitar toda terça, tá?',{e:'timida'});
    yield* D('frosty','Antes de dormir, me responde uma coisa. De quem era a voz?',{e:'seria'});
    yield* D('dragaoA','Da Primeira. A que... venceu. Pergunta... pro Lobo.');
    yield* D('claudia','Que lobo?');
    yield* D('frosty','O Grande Lobo de Dorskal. Eu já ia procurar ele, por outro motivo.');
    yield* aprende('servico','Claudia e Baleia aprenderam TEAMWORK ORCHESTRATION!\nEstá em "Em dupla", quando as duas estiverem de pé.');yield* Hist.ganha({estil:45,pocao:1,runa:'casca'});yield* Hist.troca('velaryn',[31.5,15])
  },
  *fim(){
    yield* D('lirana','A água voltou ao normal! A Dona Odália até chorou. Mas a guarda quer saber o que fazer com o dragão.');
    yield* D('baleia','Deixa ele dormir, por favor! O nome dele é Ralinho, e eu vou cuidar dele!',{e:'comovida'});
    yield* D('lirana','Tá bom, eu aviso que ele tem dona. E isto aqui é de vocês.');
    Som.toca('ganha');marca('rank2');
    yield* Hist.narra('Rank Prata!\nVocês ganharam a licença para subir os Montes Dorskal.',{d:6});
    yield* D('claudia','Era isso que você queria desde o começo, né? O que tem lá em cima?');
    yield* D('frosty','O Grande Lobo. A cidade onde eu nasci fica em cima de uma espada gigante, e eu quero perguntar de quem ela é.');
    yield* D('claudia','E isso não tá em nenhum livro?');
    yield* D('frosty','Não. O livro mais antigo que eu achei já fala da espada como se ela sempre tivesse estado lá.');
    yield* D('baleia','Então vamos perguntar pra ele! Eu faço o lanche da viagem!',{e:'radiante'});
    Jogo.cap=3;Jogo.grava();yield* PROX(3)
  },
};
// fim do que ja esta pronto: o jogo segue aberto em Velaryn
let PRONTO=2;
const VIAGEM={};
let PROX=function*(n){if(n<=PRONTO&&VIAGEM[n]){yield* VIAGEM[n]();return}yield* Hist.fade(1,.6);yield* cartao('Continua','Montes Dorskal','O próximo capítulo está sendo escrito. Velaryn continua aberta.');yield* Hist.troca('velaryn',[24.5,10]);Jogo.grava()};
Object.assign(TUT,{dragao(B,u){if(!B.dg){B.dg=1;B.guia={t:'Rebata dois cuspes para derrubar o dragão.'}}else B.guia=null}});
