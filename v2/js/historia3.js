// Capitulos 3 a 5.
PRONTO=5;
const irPara=function*(n){yield* Hist.fade(1,.5);yield* VIAGEM[n]()};
VIAGEM[3]=function*(){Jogo.flags['foi:velaryn']=1;yield* Hist.viagem('velaryn','dorskal');Jogo.flags['foi:dorskal']=1;if(!F('ct3')){Jogo.flags.ct3=1;yield* cartao('Capítulo 3','A espada com o seu cheiro','Montes Dorskal, a casa do Grande Lobo')}yield* Hist.troca('garganta','A')};
PROX=function*(n){if(n>PRONTO||!VIAGEM[n]){yield* Hist.fade(1,.6);yield* cartao('Continua',CONT[n]||'','O próximo capítulo está sendo escrito. Velaryn continua aberta.');yield* Hist.troca('velaryn',[24.5,10]);Jogo.grava();return}
  yield* Hist.narra(`${n===3?'Os Montes Dorskal ficam':(n===4?'O ':'')+CONT[n]+' fica'} longe. A estrada sai pelo leste da cidade.\nPasse na forja e no quadro antes, se quiser.`,{d:6});Jogo.grava()};
const CONT={3:'Montes Dorskal',4:'Deserto das Nagas',5:'Nexovar',6:'Vaurin',7:'Tsunari',8:'O Castelo da Aurora'};
OBJV[3]=()=>F('cBf')?'Volte ao balcão do Nexus':'Estrada do leste: Montes Dorskal';OBJV[4]=()=>F('dBf')?'Volte ao balcão do Nexus':'Estrada do leste: Deserto das Nagas';OBJV[5]=()=>F('eBf')?'Volte ao balcão do Nexus':'Estrada do leste: Nexovar';OBJV[6]=()=>F('fBf')?'Volte ao balcão do Nexus':'Estrada do leste: Vaurin';OBJV[7]=()=>F('hBf')?'Volte ao balcão do Nexus':'Estrada do leste: Tsunari';OBJV[8]=()=>F('fim')?'':'Estrada do leste: Castelo da Aurora';
// a saida leste vira encruzilhada quando ha viagem
{const l0=V.leste;V.leste=function*(){const n=cap();if(n<3||!VIAGEM[n]||n>PRONTO){yield* l0.call(V);return}const r=yield* Hist.escolha('frosty','Para onde?',[CONT[n],'Docas do Grande Rio','Ficar na cidade']);if(r===0)yield* irPara(n);else if(r===1)yield* Hist.troca('docas','A');else yield* anda(Campo.eu.x-2.4,Campo.eu.z,.7)}}
const LIR={};
// ================= capitulo 3: A que cheira a voce =================
const H3n={
  *volta(){
    const r=yield* Hist.escolha('claudia','Quer voltar pra Velaryn?',['Voltar','Ficar']);if(r===0){yield* Hist.fade(1,.4);yield* Hist.viagem('dorskal','velaryn');yield* Hist.troca('velaryn',[66.5,10])}else yield* anda(Campo.eu.x+1.8,Campo.eu.z,.7)
  },
  *entra(){
    yield* D('baleia','Neve! Frosty-senpai, dá pra comer?',{e:'radiante'});
    yield* D('frosty','Só a de cima. A do chão tá suja.');
    yield* D('claudia','O vento aqui derruba até cavalo. O Chefe não gostou nem um pouco.',{e:'severa'});
    yield* Q('Prrrf.');
    yield* D('frosty','Ele faz barulho antes de soprar forte. Quando vocês escutarem, fiquem atrás de uma pedra.',{e:'seria'});
  },
  *cinzel(){
    if(!F('czl')){marca('czl');
    yield* D('cinzel','Vocês chegaram! Eu apostei um queijo que iam desistir na metade do caminho.');
    yield* D('frosty','Eu vim fazer uma pergunta pro Grande Lobo.');
    yield* D('cinzel','Ele só responde pra quem passa na provação dele. São três partes: ter paciência, saber lutar e saber quem você é.');
    yield* D('claudia','Paciência? Baleia, você vai ter que ficar quieta, viu?',{e:'comovida'});
    yield* D('baleia','Eu consigo, Claudia-san! Eu treinei esperando a água do chá ferver!',{e:'brava'});
    yield* D('cinzel','Antes de subir, deem uma olhada nas minhas espadas. O gelo daqui não solta da lâmina.');
    }yield* Hist.loja(['esp4','pei3'].filter(a=>1),'cinzel','Bancada do Cinzel')
  },
  *placa(){
    yield* D('frosty','Aqui diz: "Gelo liso. Quem pisa só para quando bate em alguma coisa."');
  },
  *colosso(){
    const u=Campo.eu;cam(u.x+3,11,{d:13});Gfx.bate(.6);Som.toca('pancada');yield* espera(.5);Gfx.bate(.9);Som.toca('pancada');yield* espera(.4);
    yield* D('claudia','O chão tá andando! Pinça, segura em mim!',{e:'protesto'});
    yield* D('frosty','Não é o chão. É um gigante de gelo!',{e:'seria'});
    yield* Hist.luta('cM');
    yield* D('baleia','Será que ele acordou porque a gente pisou nele? Desculpa, moço!',{e:'timida'});
    yield* D('frosty','Não foi a gente. Ele dormia há séculos. Alguma coisa tá acordando as criaturas antigas.',{e:'seria'});
  },
  *yeti(){
    yield* D('claudia','Frosty, tem um bicho enorme no meio do caminho.',{e:'comovida'});
    yield* D('baleia','Ele tá batendo no peito! Eu acho que é um oi!',{e:'sorriso'});
    yield* D('claudia','Não responde, Baleia! Ele tá vindo pra cá!',{e:'protesto'});
  },
  *yeti2(){
    yield* D('baleia','Olha, caiu um tufo de pelo dele! É tão macio!',{e:'radiante'});
    yield* D('frosty','A Marca do Lobo fica logo ali em cima. A partir daqui, falem baixo.');
  },
  *lobo(){
    const g=new Recorte(INIMIGOS.lobogA.sprite,3.9,{flip:0});g.pos(12.5,0,6.2);g.m.opacity=0;cam(12.5,8.6,{d:14});Som.musica(null,.2);yield* espera(.5);
    yield* D('frosty','Silêncio. Ele tá aqui.',{e:'seria'});
    Som.toca('uivo',{tom:.5});Gfx.bate(.5);yield* anima(1.2,k=>{g.m.opacity=k});yield* espera(.5);
    yield* D('lobog','Vocês são três, com um cavalo e um caranguejo. E uma de vocês tem um cheiro que eu não sinto desde filhote.',{nome:'O Grande Lobo'});
    yield* D('frosty','Eu vim fazer uma pergunta.');
    yield* D('lobog','Então passe pela provação. Primeiro a paciência, depois a luta. No fim, eu quero ouvir quem você é.',{nome:'O Grande Lobo'});
    g.some();yield* Hist.luta('cB',{tut:TUT.lobo});marca('cBf');const h=new Recorte(INIMIGOS.lobogA.sprite,3.9,{flip:0});h.pos(12.5,0,6.2);cam(12.5,8.6,{d:13});
    yield* D('lobog','Basta. Você passou. Faça a sua pergunta.',{nome:'O Grande Lobo'});
    yield* D('frosty','A cidade onde eu nasci fica em cima de uma espada maior que esta montanha. Ninguém em Kaldorae sabe de quem ela é.',{e:'seria'});
    yield* D('lobog','Eu era filhote quando ela caiu. A terra tremeu por uma lua inteira.',{nome:'O Grande Lobo'});
    yield* D('lobog','Eu fui até lá e senti cheiro de gelo e de estrela. E o cheiro da mão que largou a espada.',{nome:'O Grande Lobo'});
    yield* D('frosty','De quem era a mão?');
    yield* D('lobog','Me mostre a sua.',{nome:'O Grande Lobo'});
    yield* espera(1);
    yield* D('lobog','É a mesma.',{nome:'O Grande Lobo'});
    yield* espera(.7);
    yield* D('claudia','Como assim, a mesma?',{e:'comovida'});
    yield* D('frosty','A espada é mais velha que a cidade. Eu nem tinha nascido.',{e:'triste'});
    yield* D('lobog','Eu não sei explicar. Mas o meu faro nunca errou.',{nome:'O Grande Lobo'});
    yield* D('frosty','Tem mais uma coisa. O dragão do esgoto falou de uma Primeira, a que venceu.');
    yield* D('lobog','É a Maou. Ela pôs uma coleira em um dragão branco de listras pretas. Quando ela puxa, tudo que é antigo acorda.',{nome:'O Grande Lobo'});
    yield* D('lobog','Três arautas seguram a coleira pra ela. Uma no Deserto das Nagas, uma em Nexovar e uma em Tsunari.',{nome:'O Grande Lobo'});
    yield* D('claudia','E se as três soltarem?',{e:'severa'});
    yield* D('lobog','O dragão fica solto. O que ele vai fazer depois, eu não sei.',{nome:'O Grande Lobo'});
    yield* D('baleia','Senhor Lobo, posso fazer carinho no senhor?',{e:'timida'});
    yield* D('lobog','...Pode. Mas seja rápida.',{nome:'O Grande Lobo'});
    yield* Hist.narra('Baleia fez carinho nele por onze minutos.',{d:4});
    yield* aprende('gelado','Frosty e Baleia aprenderam CHÁ GELADO!\nEstá em "Em dupla", quando as duas estiverem de pé.');yield* Hist.ganha({estil:60,runa:'corvo',brasa:1});h.some();yield* Hist.fade(1,.6);yield* Hist.viagem('dorskal','velaryn');yield* Hist.troca('velaryn',[66.5,10])
  },
};
LIR[3]=function*(){
    if(!F('cBf')){
    yield* D('lirana','Dorskal fica pela estrada do leste. Levem agasalho, lá em cima faz muito frio.');
    return}
    yield* D('lirana','Vocês voltaram! E aí, o Lobo respondeu?');
    yield* D('claudia','Ele disse que a espada tem o cheiro da mão da Frosty.',{e:'severa'});
    yield* D('lirana','Mas a espada não é mais velha que a cidade inteira?');
    yield* D('frosty','Tem. Eu ainda não entendi. Ele também falou de três arautas da Maou.',{e:'seria'});
    yield* D('lirana','Então vocês precisam ver isto. Tem uma guerreira que não morre fechando as estradas do Deserto das Nagas. Ela diz que luta por um reino, mas ele não tá em nenhum mapa.');
    Som.toca('ganha');marca('rank3');
    yield* Hist.narra('Rank Ouro!\nO Quadro do Nexus tem caçadas novas.',{d:5});
    Jogo.cap=4;Jogo.grava();yield* PROX(4)
  };
CACADAS.push({id:'cg3a',luta:'g3a',estil:90,n:3,palco:'montanha',nome:'Ninho no farol',d:'Três harpias fizeram ninho no farol. O faroleiro tá morando no porão.'},{id:'cg3b',luta:'g3b',runa:'pena',n:3,palco:'montanha',nome:'Pegadas enormes',d:'Um yeti desceu a serra e tá comendo o queijo das fazendas.'});
Object.assign(TUT,{lobo(B,u){if(!B.lb){B.lb=1;B.guia={t:'O símbolo cortado devolve. Bata com outro tipo.'}}else B.guia=null}});
// ================= capitulo 4: A espada que esqueceu o rei =================
VIAGEM[4]=function*(){yield* Hist.viagem('velaryn','nagas');Jogo.flags['foi:nagas']=1;if(!F('ct4')){Jogo.flags.ct4=1;yield* cartao('Capítulo 4','A rainha que esqueceu o próprio nome','Deserto das Nagas, onde o raio transforma areia em vidro')}yield* Hist.troca('areia','A')};
const H4n={
  *volta(){
    const r=yield* Hist.escolha('claudia','Quer voltar pra Velaryn?',['Voltar','Ficar']);if(r===0){yield* Hist.fade(1,.4);yield* Hist.viagem('nagas','velaryn');yield* Hist.troca('velaryn',[66.5,10])}else yield* anda(Campo.eu.x+1.8,Campo.eu.z,.7)
  },
  *entra(){
    yield* D('baleia','Quanta areia! Dá pra varrer isso tudo?',{e:'susto'});
    yield* D('claudia','É um deserto, Baleia. Guarda a vassoura e bebe água.',{e:'severa'});
    yield* D('frosty','O gelo derrete rápido aqui. Quando eu congelar alguém, batam logo.',{e:'seria'});
  },
  *sahra(){
    if(!F('sah')){marca('sah');
    yield* D('guia','Asa preta, cabelo laranja e cauda azul. Vocês são as três que o Lobo avisou! Eu sou a Sahra, guia do deserto.');
    yield* D('frosty','A gente ouviu que uma guerreira fechou as estradas.');
    yield* D('guia','É a Granveyra, a Espada Imortal. Ela para toda caravana e pergunta se as pessoas são do reino dela. Quando ninguém sabe que reino é esse, ela ataca.');
    yield* D('claudia','Por que ela não fala o nome do reino?',{e:'comovida'});
    yield* D('guia','Ela não lembra. Faz trezentos anos que ela procura.');
    }
    yield* D('guia','Pra chegar nela, vocês passam pelo leito do Leviatã. Andem só enquanto o vento sopra. Se ele parar, não se mexam, porque a criatura lá embaixo escuta tudo.');
    yield* D('guia','Depois vem o santuário. A porta abre com luz, então girem os espelhos.');
  },
  *boro(){
    yield* D('croc','Oi! Eu sou o Boro, o barqueiro.');
    yield* D('claudia','Mas aqui não tem água.',{e:'severa'});
    yield* D('croc','Eu sei. Eu tô esperando ela voltar.');
    if(!F('boro')){marca('boro');yield* R_();yield* Hist.ganha({cha:1})}
  },
  *loja(){
    yield* D('mercador','Eu vim com a última caravana antes de fecharem a estrada. Vocês querem uma espada de vidro?');
    yield* Hist.loja(['esp5','luv4','pei3'],'mercador','Tapete do Mercador')
  },
  *leito(){
    yield* D('frosty','Isso são costelas. A gente tá andando dentro de um esqueleto.',{e:'seria'});
    yield* D('baleia','Com licença, senhor Leviatã! A gente só vai passar!',{e:'timida'});
    yield* D('claudia','Lembrem do que a Sahra falou. Quando o vento parar, ninguém se mexe.',{e:'severa'});
    yield* Q();marca('dmeio')
  },
  *santuario(){
    yield* D('claudia','Essas escamas na parede são pintadas. Isso aqui não é um templo das nagas.',{e:'severa'});
    yield* D('frosty','Alguém construiu tudo isso sozinho. Deve ser aqui que ela espera o povo dela.',{e:'triste'});
    yield* D('baleia','Por trezentos anos? Coitada...',{e:'triste'});
  },
  *idolo(){
    yield* D('baleia','Claudia-san, essa cobra é de pedra também, né?',{e:'timida'});
    Gfx.bate(.6);Som.toca('pancada');yield* espera(.4);
    yield* D('baleia','Ela mexeu! Ela mexeu!',{e:'susto'});
  },
  *idolo2(){
    yield* D('claudia','Viu, Baleia? Era de pedra. Não precisava ter medo.',{e:'altiva'});
    yield* D('frosty','Você se escondeu atrás do cavalo.');
    yield* vira('claudia',0,-1);
    yield* D('claudia','E-eu tava protegendo o Chefe!',{e:'bico'});
    solta()
  },
  *granveyra(){
    const g=new Recorte('e_gran1',2.9,{flip:0});g.pos(12,.36,5.4);cam(12,8,{d:12.5});Som.musica(null,.2);yield* espera(.8);
    yield* D('granveyra','Vocês são do meu reino?');
    yield* D('frosty','Qual é o nome do seu reino?');
    yield* espera(.5);
    yield* D('granveyra','Eu não lembro. Todo mundo me pergunta isso, e eu não lembro.',{e:'calma'});
    yield* D('granveyra','Eu luto por ele há trezentos anos. Lembro da coroa e da cor da bandeira. Só o nome sumiu.');
    yield* D('frosty','Foi a Maou que tirou de você?',{e:'seria'});
    yield* D('granveyra','Ela disse que ia guardar pra mim. Em troca, eu tinha que segurar a coleira.');
    yield* D('claudia','Ela te roubou! Você não tem que obedecer ela!',{e:'protesto'});
    yield* D('granveyra','Se vocês não são do meu reino, são invasoras. Mas eu luto com honra. Venha uma de cada vez.');
    yield* D('frosty','Eu vou.',{e:'seria'});
    yield* D('baleia','Frosty-senpai, se você se machucar, a gente entra!',{e:'brava'});
    g.some();yield* Hist.luta('dB',{so:['frosty'],semDupla:1});const h=new Recorte('e_gran1',2.9,{flip:0});h.pos(12,.2,6);cam(12,8.4,{d:12});Som.musica(null,.2);
    yield* D('granveyra','Você aparou o meu golpe. Fazia muito tempo que ninguém conseguia.');
    yield* D('frosty','Eu aprendi olhando o seu primeiro ataque. Você luta muito bem.',{e:'leve'});
    yield* espera(.4);Gfx.bate(.7);Som.toca('estrela');for(let i=0;i<40;i++)Gfx.p({x:12+rnd(-.8,.8),y:rnd(0,3),z:6.1,vy:rnd(1,3),s:rnd(.1,.3),cor:0xb060ff,vida:1,tipo:'estrela'});
    yield* D('granveyra','A coleira... Ela tá puxando! Eu não consigo parar!');
    yield* D('claudia','A Maou tá controlando ela! Agora a gente luta junto!',{e:'severa'});
    h.some();yield* Hist.luta('dB2');marca('dBf');const u=new Recorte('e_gran1',2.9,{flip:0});u.pos(12,.1,6.4);cam(12,8.6,{d:11.5});Som.musica(null,.3);
    yield* D('granveyra','Por quem eu lutei esse tempo todo?');
    yield* D('baleia','Moça, por que você se chama Granveyra?',{e:'timida'});
    yield* D('granveyra','É um título. Quer dizer "a Grande de..."');
    yield* espera(1);
    yield* D('granveyra','De Veyra. O meu reino se chama Veyra.');
    yield* espera(.8);
    yield* D('granveyra','O nome tava comigo o tempo inteiro. Obrigada, menina azul.',{e:'sorriso'});
    yield* vira('claudia',0,-1);
    yield* D('claudia','N-não olhem pra mim. Entrou areia no meu olho.',{e:'comovida'});
    solta();
    yield* D('granveyra','Eu soltei a minha parte da coleira. O dragão deve ter sentido. Agora faltam duas arautas.');
    yield* D('frosty','Onde tá a segunda?',{e:'seria'});
    yield* D('granveyra','Em Nexovar, em um dirigível. O nome dela é Seraviel. Os golpes dela empurram, então não tente aparar.');
    yield* D('granveyra','E levem isto. Era da minha rainha, e eu quero que fique com vocês.',{e:'sorriso'});
    yield* D('baleia','Da rainha? A gente vai cuidar muito bem!',{e:'comovida'});
    yield* Hist.ganha({estil:80,runa:'presa',brasa:1});u.some();
    yield* Hist.narra('Naquela noite, Granveyra escreveu "Veyra" no portão do santuário.',{d:6});
    yield* Hist.fade(1,.6);yield* Hist.viagem('nagas','velaryn');yield* Hist.troca('velaryn',[66.5,10])
  },
};
LIR[4]=function*(){
    if(!F('dBf')){
    yield* D('lirana','O Deserto das Nagas fica pela estrada do leste. Levem bastante água, tá?');
    return}
    yield* D('lirana','Chegou uma caravana hoje, a primeira em três anos! Eles disseram que a Granveyra ajudou a desatolar a carroça.');
    yield* D('claudia','Ela tá bem?',{e:'comovida'});
    yield* D('lirana','Tá sim. Ela perguntou se eles iam pra Veyra, e eles resolveram ir junto com ela!');
    yield* D('frosty','A segunda arauta tá em Nexovar. Como a gente chega lá?',{e:'seria'});
    yield* D('lirana','Pela estrada do leste. E com Rank Platina vocês pagam só metade da passagem!');
    Som.toca('ganha');marca('rank4');
    yield* Hist.narra('Rank Platina!\nO Quadro do Nexus tem caçadas novas.',{d:5});
    Jogo.cap=5;Jogo.grava();yield* PROX(5)
  };
CACADAS.push({id:'cg4a',luta:'g4a',arma:'luv5',n:4,palco:'deserto',nome:'Olhar de pedra',d:'Dois basiliscos na rota das caravanas. Não olhem nos olhos deles.'},{id:'cg4b',luta:'g4b',estil:120,n:4,palco:'deserto',nome:'Estátua andarilha',d:'Uma estátua tá andando pela estrada e assustando os camelos.'});
// ================= capitulo 5: A cidade que nao toca o chao =================
VIAGEM[5]=function*(){yield* Hist.viagem('velaryn','nexovar');Jogo.flags['foi:nexovar']=1;if(!F('ct5')){Jogo.flags.ct5=1;yield* cartao('Capítulo 5','A cidade nas nuvens','Nexovar, onde os navios voam com vento preso')}yield* Hist.troca('nexovar','A')};
const H5n={
  *volta(){
    const r=yield* Hist.escolha('claudia','Quer voltar pra Velaryn?',['Voltar','Ficar']);if(r===0){yield* Hist.fade(1,.4);yield* Hist.viagem('nexovar','velaryn');yield* Hist.troca('velaryn',[66.5,10])}else yield* anda(Campo.eu.x+1.8,Campo.eu.z,.7)
  },
  *entra(){
    yield* D('baleia','A gente tá acima das nuvens! Olha, Claudia-san, dá pra ver tudo!',{e:'radiante'});
    yield* D('claudia','E-eu não vou olhar pra baixo. Chefe, você também não olha!',{e:'severa'});
    yield* Q('Prrrf...');
    yield* D('frosty','Tão vendo o anel em volta dos navios? É ele que faz eles voarem.',{e:'seria'});
    yield* D('baleia','Que bonito! Como funciona?',{e:'pensa'});
    yield* D('frosty','Eles prenderam uma sílfide dentro de cada um. Um espírito do vento.',{e:'triste'});
  },
  *ilda(){
    if(!F('ild')){marca('ild');
    yield* D('diapasao','Eu sou a Ilda. Afino os sinos da cidade há quarenta anos.');
    yield* D('frosty','Tem um som embaixo do sino. Você também escuta?');
    yield* D('diapasao','Escuto. Vem dos anéis dos navios. A Companhia diz que é a máquina, mas máquina não chora.');
    }else{
    yield* D('diapasao','Se vocês soltarem uma delas, me avisem. Eu quero ouvir.');
    }
  },
  *amalia(){
    if(!F('ama')){marca('ama');
    yield* D('lavr','Pão de ló quentinho! Os nossos navegadores levaram a receita pra Tsunari, e lá virou castella.');
    yield* D('baleia','Tem bolo em Tsunari também? Eu quero provar os dois!',{e:'radiante'});
    yield* D('lavr','Então começa por este aqui, é por conta da casa.');
    yield* D('frosty','Eles também aprenderam a palavra "pão". Lá, até hoje, chamam de "pan".',{e:'leve'});
    yield* Hist.ganha({pocao:1})}else{
    yield* D('lavr','Vão voar? Então comam alguma coisa antes, senão enjoa.');
    }
  },
  *cobrador(){
    yield* D('arq','A passagem de ida custa trinta. A de volta custa sessenta.');
    yield* D('claudia','O dobro pra voltar? Por quê?',{e:'protesto'});
    yield* D('arq','Porque ninguém quer ficar lá em cima.');
  },
  *menino(){
    yield* D('crianca','O meu cata-vento parou. O vento da cidade foi todo pros navios.');
    if(!F('cata')){marca('cata');
    yield* D('baleia','Deixa eu tentar! Fuuuuu!',{e:'sorriso'});
    Som.toca('vento',{vol:.4});
    yield* D('crianca','Girou! Faz de novo!');
    yield* D('baleia','A gente vai trazer o vento de volta pra você, tá?',{e:'brava'});
    }
  },
  *estiva(){
    yield* D('estiva','Lá embaixo fica a cidade antiga. A gente tapa o sol deles o dia inteiro.');
    yield* D('estiva','Nas docas, puxa a alavanca pra chamar a gôndola. Aí é só subir e mandar partir.');
    yield* D('estiva','E cuidado com o vapor. Ele apita antes de sair. Espera parar e passa.');
  },
  *loja(){
    yield* D('mercador','Vocês por aqui? Olhem só o que eu comprei nesta cidade. Ela solta fumaça!');
    yield* Hist.loja(['esp6',...(F('n5aur')?['esp7']:[]),'pei4','cap5'],'mercador','Mala do Mercador')
  },
  *zinha(){
    if(!F('n5aur')){
    yield* D('mec','Eu conserto os anéis dos navios. Eu odeio esse trabalho. Dá pra ouvir elas chorando lá dentro.');
    yield* D('frosty','A gente tá procurando um navio com uma mulher chamada Seraviel.',{e:'seria'});
    yield* D('mec','É a Palma Aberta, na ponta das docas. Faz três anos que ela não deixa desligar o motor.');
    return}
    yield* D('mec','A moça do leque pagou cinco mosquetes à vista, em prata. Eu fiquei com medo de perguntar pra quê.');
    yield* D('mec','O cargueiro sai do fim deste cais. Podem subir, eu finjo que não vi.');
  },
  *monge(){
    yield* D('monge','Eu era aluno da Seraviel. Ela ensinava a não se agarrar às coisas.');
    yield* D('baleia','E o que aconteceu com ela?');
    yield* D('monge','Um dia ela fechou a mão e não abriu mais, nem pra comer. Depois mandou todo mundo embora.');
    if(!F('mon')){marca('mon');
    yield* D('monge','Se vocês forem lutar com ela, desviem. Os golpes dela empurram, e não dá pra aparar.');
    yield* Hist.ganha({brasa:1})}
  },
  *aureli(){
    const g=new Recorte('e_aureli',2.2,{flip:0});g.pos(57,0,10.4);cam(55,11.4,{d:12.5});yield* espera(.7);
    yield* D('aureli','Um, dois, três, quatro, cinco mosquetes. O último tá riscado. Eu quero dois por cento de desconto.');
    yield* D('mec','S-sim, senhora.');
    yield* anda(53.6,11.4,.8);
    yield* D('claudia','Pra que ela precisa de cinco mosquetes?',{e:'severa'});
    yield* espera(.3);g.flip=true;g.quadro(0);
    yield* D('aureli','Pra vender. Eu sou comerciante. E vocês devem ser as três de Velaryn.');
    yield* D('frosty','Quem vai comprar?',{e:'seria'});
    yield* D('aureli','Isso é segredo de cliente. Mas eu vou esquecer o contrato aqui, em cima deste caixote. Passem bem.');
    yield* anima(.9,k=>{g.pos(57+k*4,0,10.4);g.m.opacity=1-k});g.some();
    yield* Hist.narra('"Entregar em Tsunari, no Santuário do Bordo, para Tamamo.\nAssinado: Aureli, tesoureira-general."',{d:7});
    yield* D('claudia','Ela deixou a gente ler de propósito. Por quê?',{e:'pensa'});
    yield* D('frosty','Não sei. Tamamo deve ser a terceira arauta. Mas primeiro a gente cuida da Seraviel.',{e:'seria'});
  },
  *embarca(){
    if(!F('n5aur')){
    yield* D('claudia','Vamos falar com o pessoal do cais primeiro. A gente nem sabe qual é o navio.',{e:'severa'});
    yield* anda(Campo.eu.x,Campo.eu.z-2,.7);return}if(!F('n5bar')){
    yield* D('arq','Parem aí! Cadê a passagem de vocês? E a do cavalo?');
    yield* D('claudia','O Chefe é o meu cavalo. Ele não paga passagem!',{e:'altiva'});
    yield* D('arq','É mais pesado que vocês três juntas! Paga sim!');
    yield* Q('PRRRF!');
    yield* D('baleia','O Chefe-kun ficou bravo! Moço, sai da frente!',{e:'susto'});
    yield* D('arq','Guardas! Tem gente embarcando sem pagar!');
    yield* Hist.luta('e1');marca('n5bar');
    yield* D('frosty','Eles fugiram. Vamos subir antes que voltem.');
    }yield* Hist.troca('ceu','A')
  },
  *docas(){
    yield* D('baleia','O chão acaba aqui! Embaixo só tem céu!',{e:'susto'});
    yield* D('frosty','A gente atravessa de gôndola. A alavanca chama ela, e de cima dela dá pra partir.',{e:'seria'});
    yield* D('claudia','Eu vou no meio! Ninguém balança!',{e:'protesto'});
  },
  *rex(){
    Gfx.bate(.7);Som.toca('pancada');yield* espera(.5);
    yield* D('baleia','Claudia-san, aquele guindaste tem dente!',{e:'susto'});
    yield* D('claudia','Isso não é um guindaste! É um tiranossauro com uma serra na boca!',{e:'protesto'});
  },
  *rex2(){
    yield* D('baleia','Ele morreu?',{e:'timida'});
    yield* D('frosty','Não. Quando a caldeira esfria, ele dorme. Alguém colocou essa máquina nele.',{e:'triste'});
    yield* D('baleia','Então eu vou tirar a serra, pra ele não se machucar dormindo.',{e:'triste'});
  },
  *conves(){
    yield* D('frosty','O navio tá amarrado no cais, mas o motor tá na força máxima.',{e:'seria'});
    yield* D('baleia','O vento tá empurrando a gente pra fora!',{e:'brava'});
    yield* D('claudia','Vão pra trás dos mastros! Pinça, segura firme!',{e:'severa'});
    yield* R_()
  },
  *seraviel(){
    const g=new Recorte('e_sera1',2.8,{flip:0});g.pos(43.4,0,8.4);cam(41.6,9,{d:12});Som.musica(null,.2);yield* espera(.8);
    yield* D('seraviel','Voltem pra terra. Este navio não vai a lugar nenhum.');
    yield* D('frosty','Você é a Seraviel. O seu aluno disse que você ensinava as pessoas a soltar.',{e:'seria'});
    yield* D('seraviel','Eu ensinava. E soltei tudo: a minha casa, o meu nome, os meus alunos.');
    yield* D('baleia','E não ficou sozinha?',{e:'triste'});
    yield* D('seraviel','Fiquei. Aí a Maou apareceu e me deu uma coisa pra segurar.');
    yield* D('claudia','A coleira do dragão. E os espíritos dos navios, também foi ela que mandou prender?',{e:'severa'});
    yield* D('seraviel','Se eu soltar, eles vão embora como todo mundo. Eu não vou soltar.',{e:'sorriso'});
    g.some();yield* Hist.luta('eB',{tut:TUT.palma});marca('eBf');const h=new Recorte('e_sera1',2.8,{flip:0});h.pos(43.4,0,8.4);cam(41.8,9,{d:11.5});Som.musica(null,.3);
    yield* D('seraviel','Vocês venceram. Mas a minha mão não abre mais. Eu tento há anos.');
    yield* D('baleia','Posso segurar?',{e:'timida'});
    yield* espera(.5);
    yield* D('baleia','A minha também trava quando eu fico com medo de derrubar a louça. Aí a Dona Odália segura a minha mão até passar.',{e:'sorriso'});
    yield* espera(1.2);Som.toca('luz');Gfx.bate(.3);for(let i=0;i<60;i++)Gfx.p({x:43.4+rnd(-.6,.6),y:rnd(.4,2.6),z:8.5,vx:rnd(-3,3),vy:rnd(1,5),s:rnd(.2,.5),cor:Math.random()<.4?0xe0fff8:0x80e0f0,vida:rnd(.8,1.6),tipo:i%3?'brilho':'anel'});
    yield* D('seraviel','Abriu... Obrigada.',{e:'sorriso'});
    yield* D('seraviel','Espíritos do vento, vocês também tão livres. Podem ir.');
    Som.toca('vento',{vol:.9});Gfx.bate(.8);for(let i=0;i<90;i++)Gfx.p({x:24+rnd(-14,18),y:rnd(-1,3),z:rnd(3,14),vx:rnd(4,12),vy:rnd(3,9),s:rnd(.2,.6),cor:0xa8f4ff,vida:rnd(1,2),tipo:'risco',est:.06});yield* espera(1);
    yield* Hist.narra('Os anéis pararam na cidade inteira, e os navios pousaram.\nPouco depois, o vento voltou para eles por vontade própria.',{d:7});
    yield* D('claudia','Duas já soltaram! Só falta a de Tsunari.',{e:'altiva'});
    yield* D('seraviel','Tem um problema. Com a coleira frouxa, o dragão consegue correr, mas ainda tá preso e com dor. Eu senti ele indo pra Vaurin.');
    yield* D('frosty','Então a gente vai pra Vaurin antes.',{e:'seria'});
    yield* D('seraviel','Se precisarem de mim, me chamem. Eu quero ajudar.',{e:'sorriso'});
    yield* Hist.ganha({estil:110,runa:'teimosia',cha:1});h.some();yield* Hist.fade(1,.6);yield* Hist.viagem('nexovar','velaryn');yield* Hist.troca('velaryn',[66.5,10])
  },
};
Object.assign(TUT,{palma(B,u){if(!B.plm){B.plm=1;B.guia={t:'Palmas não se aparam: desvie pela seta.'}}else B.guia=null}});
LIR[5]=function*(){
    if(!F('eBf')){
    yield* D('lirana','Nexovar fica no fim da estrada do leste, bem no alto. Se tiverem medo de altura, não olhem pra baixo.');
    return}
    yield* D('lirana','A Companhia dos navios escreveu. Eles não tão entendendo por que o vento voltou sozinho, e baixaram o preço da passagem.');
    yield* D('baleia','É porque agora o vento gosta de voar com eles!',{e:'radiante'});
    yield* D('lirana','E chegou este mapa de Vaurin, sem remetente. O papel é velho, mas a tinta ainda tá molhada.');
    yield* D('frosty','Lá o tempo se repete. É perigoso. Eu acho melhor eu...',{e:'seria'});
    yield* D('claudia','Você não vai sozinha. Nem pensa nisso.',{e:'severa'});
    yield* D('frosty','...Eu ia pedir pra vocês virem comigo.',{e:'leve'});
    yield* vira('claudia',0,-1);
    yield* D('claudia','A-ah. Então tá. A gente vai.',{e:'bico'});
    solta();Som.toca('ganha');marca('rank5');
    yield* Hist.narra('Rank Mithril!\nO Quadro do Nexus tem caçadas novas.',{d:5});
    Jogo.cap=6;Jogo.grava();yield* PROX(6)
  };
CACADAS.push({id:'cg5a',luta:'g5a',runa:'resposta',n:5,palco:'nexovar',nome:'A cópia da Frosty',d:'Alguém igual à Frosty tá assaltando viajantes. Até a espada é parecida.'},{id:'cg5b',luta:'g5b',estil:150,n:5,palco:'nexovar',nome:'O irmão do Rex',d:'A Companhia disse que só fez um Rex. Mas acharam pegadas de outro.'});
