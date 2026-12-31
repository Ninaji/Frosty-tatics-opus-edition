// Capitulo 7: Cha com a raposa. Tsunari, o rio doce, os toriis, Selat'Mura, Aureli e Tamamo.
PRONTO=7;
VIAGEM[7]=function*(){yield* Hist.viagem('velaryn','tsunari');Jogo.flags['foi:tsunari']=1;if(!F('ct7')){Jogo.flags.ct7=1;yield* cartao('Capítulo 7','Chá com a raposa','Tsunari, onde a água do rio ficou doce')}yield* Hist.troca('bordos','A')};
Object.assign(NOMES,{barq7:'Barqueiro',dona7:'Dona Hisae',guardaT:'Guardião de pedra'});
UI.ROSTO.barq7=UI.ROSTO.estiva;UI.ROSTO.dona7=UI.ROSTO.arq;
const CERTO7=[2,0,1],CHA7=[2,0,1]; // toriis certos; ordem do cha: vento, pedra, agua
const SER7=['石','水','風'];
const H7n={
  srv:[],
  *volta(){
    const r=yield* Hist.escolha('claudia','Quer voltar pra Velaryn?',['Voltar','Ficar']);if(r===0){yield* Hist.fade(1,.4);yield* Hist.viagem('tsunari','velaryn');yield* Hist.troca('velaryn',[66.5,10])}else yield* anda(Campo.eu.x+1.8,Campo.eu.z,.7)
  },
  *entra(){
    yield* D('baleia','Que lindo! As folhas são todas vermelhas!',{e:'radiante'});
    yield* D('frosty','São bordos. Em Tsunari eles ficam assim o ano inteiro.',{e:'leve'});
    yield* D('claudia','E o rio? Também é roxo o ano inteiro?',{e:'severa'});
    yield* D('frosty','Não. Isso não é normal. Ninguém bebe dessa água.',{e:'seria'});
    yield* D('baleia','Mas ela tem um cheiro tão docinho...',{e:'timida'});
    yield* D('claudia','Baleia! Tira a mão daí!',{e:'protesto'});
  },
  // ---- gente do vilarejo: a agua doce faz esquecer ----
  *lavradora(){
    if(F('hBf')){
    yield* D('lavr','O nome dele é Jun! Eu lembrei! Ele é meu vizinho há trinta anos, e hoje a gente jantou junto!');
    return}if(!F('t7lav')){marca('t7lav');
    yield* D('lavr','A água ficou doce no inverno, e a colheita de arroz dobrou! Tá todo mundo contente.');
    yield* D('frosty','E quem mora nessa casa vazia aqui do lado?',{e:'seria'});
    yield* D('lavr','Que casa?');
    yield* espera(.5);
    yield* D('claudia','Aquela ali. Ainda tem um chinelo na porta.',{e:'comovida'});
    yield* D('lavr','Ué... Eu varro aquela porta todo dia. Por que eu faço isso?');
    }else{
    yield* D('lavr','Eu fico olhando pra aquela casa e sinto que esqueci alguma coisa. Deve ser cansaço.');
    }
  },
  *barqueiro(){
    if(!F('t7bar')){marca('t7bar');
    yield* D('barq7','Por cem anos vieram navios de Nexovar. Eles traziam pão, e a gente aprendeu a falar "pan".');
    yield* D('baleia','E o que mais vocês aprenderam com eles?',{e:'radiante'});
    yield* D('barq7','Botão virou "botan", confeito virou "konpeitō" e tempero virou "tempura". A gente gostava deles.');
    yield* D('barq7','Agora só vem o navio da Aureli. Traz pólvora e leva as nossas árvores. Pra vocês, eu tenho chá.');
    yield* Hist.ganha({cha:1})}else if(F('hBf')){
    yield* D('barq7','O rio limpou! Dá pra ver até o fundo de novo!');
    }else{
    yield* D('barq7','Podem passar pela ponte, ela é firme. Só não encostem na água.');
    }
  },
  *dona(){
    if(F('hBf')){
    yield* D('dona7','A minha filha voltou pra casa hoje e me chamou de mãe! Fazia um ano que ela não me reconhecia.');
    yield* D('baleia','Que bom! Fala pra ela que a gente mandou um oi!',{e:'comovida'});
    return}
    yield* D('dona7','Entrem, entrem! A mesa já tá posta pra quatro.');
    yield* D('claudia','A senhora tava esperando alguém?',{e:'comovida'});
    yield* D('dona7','Eu moro sozinha. Mas todo dia eu ponho quatro lugares, e não sei por quê.');
    if(!F('t7don')){marca('t7don');
    yield* D('baleia','Então hoje a gente come com a senhora!',{e:'sorriso'});
    yield* Hist.narra('Vocês tomaram chá com a Dona Hisae.\nEla fez com água da chuva, e ninguém esqueceu nada.',{d:4.5});
    yield* Hist.ganha({pocao:1});Jogo.descansa()}
  },
  *loja(){
    yield* D('mercador','O meu irmão mora por aqui, mas ele não me reconheceu. Enquanto eu espero, vou vendendo.');
    yield* Hist.loja(['luv6','pei6','cap6'],'mercador','Biombo do Mercador')
  },
  // ---- a clareira dos toriis ----
  certo(){return F('h7torii')?-1:CERTO7[Jogo.flags.t7n||0]},
  *kaeru(){
    if(F('h7torii')){
    yield* D('sapo','Vocês acharam o caminho! Coach! Agora ele fica aberto.');
    return}if(!F('t7kae')){marca('t7kae');
    yield* D('sapo','Coach. A raposa enfeitiçou esta clareira. Quem passa no torii errado volta pra cá.');
    yield* D('claudia','E como a gente sabe qual é o certo?',{e:'severa'});
    yield* D('sapo','Eu acendi a minha chama no certo. As outras são fogo de raposa.');
    yield* D('frosty','Mas as três são roxas.',{e:'seria'});
    }
    yield* D('sapo','Fogo de verdade solta fumaça. Olhem em cima da chama.');
  },
  *clareira(){
    if(F('h7torii'))return;cam(32.5,9.5,{d:15});yield* espera(1.2);
    yield* D('claudia','São três portais iguais. Por qual a gente vai?',{e:'severa'});
    yield* D('baleia','Vamos perguntar pra aquele sapo de lanterna! Ele acenou pra gente!',{e:'sorriso'});
  },
  *torii(i){const n=Jogo.flags.t7n||0,ok=F('h7torii')||i===CERTO7[n];Som.toca(ok?'estrela':'penumbra');const f=Hist.fade(1,.35);for(let q=0;q<40;q++)Gfx.p({x:Campo.eu.x+rnd(-2.4,2.4),y:rnd(0,3),z:Campo.eu.z+rnd(-1,1.6),vx:rnd(-3,3),vy:rnd(-1,2),s:rnd(.14,.24),cor:ok?[0xffa62a,0xff7a2c,0xd8402a][q%3]:0xb060ff,vida:1.2,tipo:'folha',normal:1,vr:3});yield* f;for(const e of Campo.ents)if(e.t==='torii')e.foi=0;
    if(F('h7torii')||ok&&n===2){if(!F('h7torii')){marca('h7torii');Jogo.flags.t7n=3}Campo.pula(50.5,14.5);Campo.eu.olha(1,0);Campo.camera(1);yield* Hist.fade(0,.5);if(!F('t7glade')){marca('t7glade');yield* D('sapo','Coach! Acertaram as três! A raposa vai ficar brava!');yield* D('baleia','Olha, uma mesa de chá no meio da floresta! Quem será que montou?',{e:'radiante'});Jogo.grava()}return}
    Jogo.flags.t7n=ok?n+1:0;Campo.pula(33,17.4);Campo.eu.olha(0,-1);Campo.camera(1);if(!ok)Som.toca('uivo',{tom:1.9,vol:.35});yield* Hist.fade(0,.4);if(ok){yield* D('frosty',n?'É o mesmo gramado, mas tem menos folha no chão. A gente avançou.':'As lanternas estão mais perto agora. Tá funcionando.',{e:'seria'})}
    else if(!F('t7err')){marca('t7err');yield* D('claudia','A gente voltou pro começo! E eu ouvi alguém rindo!',{e:'protesto'});yield* D('frosty','Só uma das chamas é de verdade. Olha qual delas tá soltando fumaça.',{e:'seria'})}},
  // volta pela clareira do cha: o torii do lado de la leva de volta
  // ---- o cha dos tres guardioes ----
  *miko(){
    if(Campo.aberto('a')){
    yield* D('miko','O portão tava fechado há um ano. Obrigada. Tomem cuidado lá embaixo.');
    return}if(!F('t7mik')){marca('t7mik');
    yield* D('miko','Eu sou a guardiã do santuário. Pra descer até as raízes, vocês precisam servir chá pros três guardiões.');
    yield* D('claudia','Mas eles são de pedra.');
    yield* D('miko','São. Mas eles ainda escutam, e gostam de respeito.');
    yield* D('baleia','Eu sirvo! Chá é comigo mesma!',{e:'radiante'});
    }
    yield* D('miko','Sirvam do mais velho pro mais novo. O Vento veio primeiro, depois a Pedra e por último a Água.');
  },
  *serve(i){if(Campo.aberto('a')){yield* D('guardaT','...',{nome:'Guardião de pedra'});return}const k=SER7[i],e=Campo.ents.find(q=>q.kan===k),n=this.srv.length;if(this.srv.includes(k)){yield* D('baleia','Este aqui já tem chá! A xícara tá cheinha!',{e:'sorriso'});return}Som.toca('cha');for(let q=0;q<16;q++)Gfx.p({x:e.x+rnd(-.2,.2),y:1.3,z:e.z+.5,vy:rnd(.4,1),s:.18,s1:.5,cor:0xffffff,a:.4,vida:1,ond:.4,tipo:'fumaca',normal:1});yield* espera(.5);
    if(CHA7[n]===i){this.srv.push(k);Som.toca('xicara',{tom:1+n*.12});Gfx.onda(e.x,1,e.z+.4,{r:1.8,cor:0xffe0a0});if(this.srv.length===3){yield* espera(.4);Jogo.flags[fk('ab','bordos','a')]=1;const G=Campo.ents.filter(q=>q.t==='grade'&&q.g==='a');yield* Campo.desce(G);Jogo.grava();yield* Campo.M.abriu.a()}}
    else{this.srv=[];Som.toca('nao');Gfx.faisca(e.x,1,e.z+.4,14,0xffb0a0);yield* D('baleia','Ele cuspiu o meu chá! Será que eu servi na ordem errada?',{e:'susto'});if(!F('t7mik'))yield* D('claudia','Deve ter uma ordem. Vamos perguntar pra guardiã do santuário.',{e:'severa'});else yield* D('frosty','As xícaras esvaziaram. A gente tem que começar de novo, do mais velho pro mais novo.',{e:'seria'})}},
  // ---- as raizes ----
  *raizes(){
    yield* D('frosty','Tudo isso é uma árvore só. O nome dela é Selat’Mura. Os druidas dizem que ela escuta a terra inteira.',{e:'seria'});
    yield* D('baleia','Ela tá bebendo a água roxa!',{e:'susto'});
    yield* D('claudia','Olha, tem três fontes jogando mais água nela. Alguém fez isso de propósito.',{e:'severa'});
    yield* D('baleia','Então eu vou limpar as três! Me ajudem a chegar nelas!',{e:'brava'});
  },
  *purifica(e,C){const n=e.nv;Som.toca('onda');cam(e.x,e.z+1,{d:10.5});if(n===1){yield* D('baleia','Com licença, Dona Árvore. Vai fazer cosquinha, tá?',{e:'sorriso'})}else if(n===2)yield* D('baleia','Mais uma! Nossa, esta aqui tá grudenta!',{e:'brava'});else yield* D('baleia','É a última! Já pode respirar, Dona Árvore!',{e:'timida'});
    const a=e.ag.map(c=>c.clone()),b=new THREE.Color(0x3a9ac8);for(let i=0;i<3;i++){Som.toca('pano',{tom:1+i*.12});for(let q=0;q<26;q++)Gfx.p({x:e.x+rnd(-1.1,1.1),y:.5,z:e.z+rnd(-.7,.9),vx:rnd(-1.4,1.4),vy:rnd(1,3.6),g:6,s:rnd(.1,.34),cor:[0xffffff,0xc8f0ff,0xd0a0ff][q%3],a:.9,vida:rnd(.5,.9),tipo:q%3?'anel':'ponto'});yield* anima(.32,k=>{const t=(i+k)/3;e.ag.forEach((c,j)=>c.copy(a[j]).lerp(b,t))})}
    e.lz.cor=0x60d0ff;Som.toca('luz');Gfx.onda(e.x,.6,e.z+.6,{r:3,cor:0xa0e8ff,dur:.6});e.mudo=true;Jogo.flags[fk('nv',C.id)]=n;yield* espera(.3);C.camO=null;Som.toca('onda',{tom:.6});const M=C.acidos[n];yield* anima(1.3,k=>{if(M){M.material.uniforms.a.value=1-k;M.position.y=.07-k*.1}},x=>x);if(M)M.visible=false;yield* C.mostraOnde(C.lugarAc(n));Jogo.grava();
    if(n===1){yield* D('frosty','O leito secou. A raiz parou de puxar a água.',{e:'leve'})}else if(n===2){yield* D('claudia','Vocês ouviram? A árvore fez um barulho.',{e:'comovida'});yield* D('frosty','As raízes tão se mexendo. Ela tá melhorando.',{e:'leve'})}else{Gfx.bate(.4);Som.toca('uivo',{tom:.5,vol:.4});yield* D('baleia','Olha, nasceu uma folhinha aqui! Eu acho que é um obrigada!',{e:'comovida'});yield* D('frosty','O caminho do leste abriu. Fiquem atentas, quem sujou a água vai perceber.',{e:'seria'})}},
  *gasha(){
    Gfx.bate(.6);Som.toca('pancada');yield* espera(.5);
    yield* D('claudia','Que esqueleto enorme. O que é isso?',{e:'severa'});
    yield* D('frosty','Um Gashadokuro. Ele é feito dos ossos de quem morreu de fome e não foi enterrado.',{e:'triste'});
    yield* D('baleia','Então ele tá com fome?',{e:'comovida'});
  },
  *gasha2(){
    yield* D('baleia','Eu deixei o meu lanche pra ele.',{e:'timida'});
    yield* D('claudia','E você vai comer o quê?',{e:'comovida'});
    yield* D('baleia','Eu aguento até a janta!');
    yield* vira('claudia',0,-1);
    yield* D('claudia','...Toma metade do meu.',{e:'bico'});
    solta()
  },
  // ---- Aureli ----
  *aureli(){
    const g=new Recorte('e_aureli',2.3,{flip:1});g.pos(56,.3,4.2);cam(56,6.4,{d:12.5});Som.musica(null,.4);yield* espera(.8);
    yield* D('aureli','Vocês limparam as três fontes. Isso me custou um ano de trabalho.');
    yield* D('frosty','Você sabe o que essa água faz com as pessoas daqui?',{e:'seria'});
    yield* D('aureli','Sei. Elas esquecem a família e trabalham mais. A Tamamo paga bem por isso.');
    yield* D('claudia','Como você consegue falar isso com essa cara?',{e:'protesto'});
    yield* D('aureli','O mundo vai acabar. Quando acabar, eu quero estar do lado de quem venceu.',{e:'calma'});
    yield* D('baleia','Então fica do nosso lado! A gente vai vencer!',{e:'brava'});
    yield* D('aureli','Me mostrem, então. Eu trouxe os cinco mosquetes.');
    g.some();yield* Hist.luta('hM',{tut:TUT.aureli});marca('hMf');const h=new Recorte('e_aureli',2.3,{flip:1});h.pos(56,.3,4.2);cam(56,6.4,{d:11.8});Som.musica(null,.3);
    yield* D('aureli','Chega. Eu fiz a conta errada.');
    yield* D('aureli','O rio tá limpando, e vocês são mais fortes do que eu pensava. Se eu continuar com a Tamamo, vou perder tudo.');
    yield* D('aureli','Fiquem com o meu livro de entregas. No último ano, eu mandei tinta, ouro e uma lista de nomes pro mesmo endereço.',{e:'calma'});
    yield* D('frosty','O castelo da Maou.',{e:'seria'});
    yield* D('aureli','Isso. A porta dele só aparece ao amanhecer. O lugar tá anotado aí.');
    yield* D('claudia','Por que a gente ia confiar em você?',{e:'severa'});
    yield* D('aureli','Não precisam confiar. Vão até lá ao amanhecer e vejam.');
    yield* Hist.ganha({estil:180,brasa:1});
    yield* D('aureli','Agora, se quiserem comprar alguma coisa, eu faço um bom preço.');
    yield* Hist.loja(['cap7','pei7','luv7'].filter(a=>!Jogo.armas.includes(a)).concat(['pei6']),'aureli','Mala da Aureli');
    yield* D('aureli','A Tamamo tá no santuário. Ela vai oferecer chá. Não bebam o roxo.');
    yield* anima(.8,k=>{h.m.opacity=1-k});h.some();Jogo.grava()
  },
  // ---- Tamamo ----
  *tamamo(){
    const g=new Recorte('e_tamamo',3,{flip:0});g.pos(14,0,9.9);cam(14,12,{d:12.6});Som.musica('vila',.4);yield* espera(.9);
    yield* D('tamamo','Sejam bem-vindas. A água acabou de ferver.');
    yield* D('claudia','Você tava esperando a gente?',{e:'severa'});
    yield* D('tamamo','Desde que essa menina puxou a espada, em Vaurin. Sentem, por favor.');
    yield* D('baleia','A mesa tá tão bonita. Você arrumou tudo sozinha?',{e:'timida'});
    yield* D('tamamo','Arrumei. Você é a primeira visita que repara.');
    yield* D('frosty','O rio, a árvore e as pessoas que esqueceram os filhos. Foi você que fez tudo isso?',{e:'seria'});
    yield* D('tamamo','Fui eu. Eu já vi nove impérios nascerem e acabarem, e as pessoas sofrem toda vez. Quem esquece não sofre.');
    yield* D('claudia','Elas não pediram isso!',{e:'protesto'});
    yield* D('tamamo','Ninguém pede. Bebam, antes que esfrie.');
    const r=yield* Hist.escolha('frosty','O chá é roxo e tem cheiro de uva.',['Beber','Recusar']);
    if(r===0){Som.toca('xicara');yield* anima(.9,k=>{Gfx.u.sat.value=lerp(1.08,.15,k);Gfx.u.croma.value=.012*k});
    yield* D('frosty','É doce. É muito bom. É...',{e:'calma'});
    yield* D('frosty','Quem é essa moça de cabelo laranja?',{e:'calma'});
    yield* espera(.4);
    yield* D('claudia','Frosty? Sou eu! Frosty!',{e:'protesto'});
    Som.toca('batida');Gfx.bate(.5);yield* Q('PRRRRF!');yield* anima(.5,k=>{Gfx.u.sat.value=lerp(.15,1.08,k);Gfx.u.croma.value=.012*(1-k)});
    yield* D('frosty','Ai! O Chefe me mordeu... Claudia. Desculpa. Eu esqueci você.',{e:'triste'});
    yield* vira('claudia',0,-1);
    yield* D('claudia','N-nunca mais faz isso, Frosty-baka!',{e:'comovida'});
    solta();marca('t7bebeu')}else{
    yield* D('frosty','Não, obrigada. Eu quero lembrar delas.',{e:'seria'});
    yield* D('tamamo','Que pena. Era o meu melhor chá.');
    }
    yield* D('tamamo','Então eu vou ter que tirar as suas lembranças à força. Mas primeiro, descubram qual de nós sou eu.');
    yield* Hist.op(()=>Cine7.noveCaudas(g),()=>g.some());yield* Hist.luta('hB',{tut:TUT.raposa});marca('hBf');yield* this.mascara()
  },
  *mascara(){
    const g=new Recorte('e_tamamo',3,{flip:0});g.pos(14,0,9.9);cam(14,12,{d:11.6});Som.musica(null,.3);yield* espera(.6);Som.toca('caco');Gfx.faisca(14.3,2.5,10.3,14,0xffffff);
    yield* D('tamamo','A minha máscara rachou. Eu uso ela há mil anos.',{e:'quebrada'});
    yield* D('frosty','Solta a coleira.',{e:'seria'});
    yield* D('tamamo','Você não vai me matar? As outras duas foram enganadas. Eu fiz porque quis.',{e:'quebrada'});
    yield* D('frosty','Não. Eu já vi o que acontece quando a gente tenta resolver assim.',{e:'triste'});
    yield* espera(.4);
    yield* D('baleia','Dona Tamamo, você serviu chá pra gente, mas não bebeu nada. Eu posso fazer um pra você?',{e:'timida'});
    yield* espera(.7);
    yield* D('tamamo','Pra mim?',{e:'quebrada'});
    Som.toca('cha');
    yield* D('baleia','É com água da chuva. Não é doce, desculpa.',{e:'timida'});
    Som.toca('xicara');yield* espera(1.1);
    yield* D('tamamo','É amargo... Eu tinha esquecido o gosto do chá de verdade.',{e:'quebrada'});
    yield* espera(.6);
    yield* D('baleia','Quer mais um pouco?',{e:'sorriso'});
    yield* D('tamamo','Quero.',{e:'quebrada'});
    Som.toca('estrela');Gfx.bate(.5);for(let i=0;i<70;i++)Gfx.p({x:14+rnd(-1,1),y:rnd(.3,3),z:10.1,vx:rnd(-3,3),vy:rnd(1,6),s:rnd(.12,.4),cor:[0xb060ff,0xffffff,0xffc070][i%3],vida:rnd(.8,1.8),tipo:'estrela'});
    yield* D('tamamo','Pronto, eu soltei a coleira. O rio vai limpar, e as pessoas vão lembrar aos poucos.',{e:'quebrada'});
    yield* D('frosty','Então o Vorthrax tá livre?',{e:'seria'});
    yield* D('tamamo','Não. Agora a Nyxariel tá puxando sozinha, e com mais força.',{e:'quebrada'});
    Som.toca('uivo',{tom:.42,vol:.5});Gfx.bate(.6);yield* espera(1);
    yield* D('baleia','Eu ouvi ele daqui...',{e:'triste'});
    yield* D('tamamo','Enquanto ela viver, ele não descansa. Mais uma coisa, menina. Você sabe de onde puxou essa espada?',{e:'quebrada'});
    yield* D('frosty','Do passado.',{e:'seria'});
    yield* D('tamamo','Do seu passado ou do seu futuro? Pensa nisso no caminho. A porta do castelo abre ao amanhecer.',{e:'quebrada'});
    yield* Hist.ganha({estil:200,cha:1,brasa:1});g.some();
    yield* Hist.narra('O rio limpou da nascente para baixo.\nNaquela noite, em Tsunari, muita gente foi bater na porta do vizinho.',{d:7});
    yield* Hist.fade(1,.6);yield* Hist.viagem('tsunari','velaryn');yield* Hist.troca('velaryn',[66.5,10])
  },
};
Object.assign(TUT,{
  aureli(B,u){if(!B.au){B.au=1;B.guia={t:'Rebata cada tiro. Congele a Aureli primeiro.'}}else B.guia=null},
  raposa(B,u){if(!B.rp){B.rp=1;B.guia={t:'Só a verdadeira solta fumaça.'}}else B.guia=null}});
LIR[7]=function*(){
    if(!F('hBf')){
    yield* D('lirana','Pra Tsunari, sigam pela estrada do leste e peguem o barco. E não bebam nada roxo por lá, por favor.');
    return}
    yield* D('lirana','Chegou um navio de Tsunari hoje, cheio de gente procurando a família! E um bilhete pra Baleia.');
    yield* D('baleia','"Eu tentei fazer o seu chá. Ainda sai amargo." É da Tamamo-san! Ela desenhou uma raposinha!',{e:'comovida'});
    yield* D('claudia','As três arautas soltaram. Agora só falta a Maou.',{e:'altiva'});
    yield* D('frosty','O livro da Aureli diz que a porta abre ao amanhecer, no alto da estrada velha.',{e:'seria'});
    yield* D('lirana','Alguém já foi até lá e voltou?');
    yield* D('frosty','Não que eu saiba.',{e:'triste'});
    yield* D('claudia','A gente vai voltar. Tá me ouvindo, Lirana? Pode deixar o nosso lugar no quadro.',{e:'comovida'});
    yield* Q();yield* R_();Som.toca('ganha');marca('rank7');
    yield* Hist.narra('Rank Aurora!\nA Lirana criou esse rank hoje, só para vocês.',{d:5.5});
    Jogo.cap=8;Jogo.grava();yield* PROX(8)
  };
CACADAS.push({id:'cg7a',luta:'g7a',estil:170,n:7,palco:'tsunari',nome:'Dois oni e um dente',d:'Dois oni tão brigando por um dente de vidro, e a vila não consegue dormir.'},{id:'cg7b',luta:'g7b',estil:200,n:7,palco:'tsunari',nome:'Outro esqueleto gigante',d:'Um segundo Gashadokuro anda pelos arrozais à noite. Levem comida pra ele.'});
