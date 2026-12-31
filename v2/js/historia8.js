// Capitulo 8: A primeira que venceu. O jardim, a galeria, Nyxariel, a luta no ar, a espada que vira a cidade e o cha das seis.
PRONTO=8;
OBJV[8]=()=>F('fim')?'Fim de tarde. Converse, cace, tome chá':'Estrada do leste: o Castelo da Aurora';
VIAGEM[8]=function*(){if(!F('ct8a')){Jogo.flags.ct8a=1;yield* D('odalia','Vocês vão subir a estrada velha de madrugada? Já comeram?');yield* D('baleia','Eu tô levando lanche, Dona Odália! Às seis eu volto pra servir o chá!',{e:'radiante'});yield* D('claudia','Baleia, a gente vai lutar com a Maou. Não dá pra saber que horas acaba.',{e:'severa'});yield* D('baleia','Mas eu prometi pra Lia! Então a gente tem que voltar às seis!',{e:'brava'});yield* D('odalia','Então eu ponho a água no fogo às seis. Pra três.')}
  yield* Hist.viagem('velaryn','castelo');Jogo.flags['foi:castelo']=1;if(!F('ct8')){Jogo.flags.ct8=1;yield* cartao('Capítulo 8','A heroína que virou Maou','O castelo onde é sempre manhã')}yield* Hist.troca('jardim8','A')};
// alguem do grupo anda ate um ponto e fica la ate solta()
const chega=function*(q,x,z,t=.6){const h=Campo.her.find(h=>h.id===q);if(!h||Hist.salta)return;h.livre=true;const a=h.x,b=h.z;h.olha(x-a,z-b);h.v=2.6;yield* anima(t,k=>{h.x=lerp(a,x,k);h.z=lerp(b,z,k)},k=>k);h.v=0};
const H8n={
  *volta(){
    const r=yield* Hist.escolha('claudia','Quer voltar pra Velaryn?',['Voltar','Ficar']);if(r===0){yield* Hist.fade(1,.4);yield* Hist.viagem('castelo','velaryn');yield* Hist.troca('velaryn',[66.5,10])}else yield* anda(Campo.eu.x+1.8,Campo.eu.z,.7)
  },
  *entra(){
    cam(11,37,{d:14});yield* espera(.6);
    yield* D('baleia','O sol tá nascendo! Mas ele não sai do lugar!',{e:'susto'});
    yield* D('frosty','Foi nesta hora que a Nyxariel venceu a guerra. Ela não deixou o tempo passar desde então.',{e:'seria'});
    yield* D('claudia','Então aqui é sempre a mesma manhã?',{e:'pensa'});
    yield* D('frosty','É. Olha, tem alguém segurando a porta pra gente.',{e:'seria'});
  },
  *sera(){
    if(!F('t8ser')){marca('t8ser');
    yield* D('seraviel','Entrem. Esta porta só existe ao amanhecer. Se eu soltar, ela some.');
    yield* D('claudia','A sua mão não vai travar de novo?',{e:'severa'});
    yield* D('seraviel','Não. Eu abro e fecho os dedos de vez em quando, como a Baleia me ensinou.',{e:'sorriso'});
    yield* D('baleia','Quer que eu traga chá pra você na volta?',{e:'sorriso'});
    yield* D('seraviel','Quero.',{e:'sorriso'});
    yield* D('seraviel','Antes, um aviso. Quem cuida do jardim é o Vaelroot, um homem feito de folhas. Ele não gosta que pisem nas mudas.');
    yield* D('baleia','Ele é bravo?',{e:'timida'});
    yield* D('seraviel','Ele era gentil. Desde que a manhã parou, ele esquece as coisas e ataca quem chega perto.');
    yield* D('claudia','Então ninguém pisa nas mudas. Ouviu, Chefe?',{e:'severa'});
    }
    yield* D('seraviel','Vão com calma. Eu aguento a porta.',{e:'sorriso'});
  },
  *loja(){
    yield* D('mercador','É a última loja antes do castelo da Maou. Se vocês precisam de alguma coisa, a hora é agora.');
    yield* Hist.loja([...['cap7','pei7','luv7','pei6','esp7'].filter(a=>!Jogo.armas.includes(a)),...['luv6','cap6']].slice(0,5),'mercador','Última Loja')
  },
  // ---- Vaelroot ----
  // ninguem do grupo conhece o jardineiro: a Baleia chega perto para conversar, e a Frosty chama ela de volta
  *vael(){const x=22.5;cam(x,6.6,{d:14});Som.musica(null,.6);const g=new Recorte('e_vael1',2.5,{flip:1,mancha:.7});g.pos(x,0,4.6);Campo.eu.olha(x-Campo.eu.x,4.6-Campo.eu.z);yield* espera(.7);
    yield* D('vaelroot','Cuidado onde pisam. As mudas ainda não criaram raiz.');
    yield* D('claudia','Que mudas? Isso aí é um buraco cheio de estrelas.',{e:'protesto'});
    yield* D('vaelroot','É o canteiro do norte. A Senhora me prometeu uma manhã que não acaba. Sem inverno, e sem folha caindo.');
    yield* chega('baleia',x-1.3,5.9);yield* vira('baleia',1,-.6);
    yield* D('baleia','Mas a planta precisa do inverno pra descansar, moço. Faz quanto tempo que não nasce nada aqui?',{e:'pensa'});
    yield* D('vaelroot','Eu não me lembro.');
    if(!Hist.salta){Som.toca('pancada',{tom:.6,vol:.6});Gfx.bate(.25);for(let i=0;i<14;i++)Gfx.p({x:x+rnd(-.9,.9),y:rnd(.4,2.4),z:4.7,vy:rnd(.4,1.4),vx:rnd(-.8,.8),s:.2,cor:Math.random()<.5?0xc8ffb0:0xffa850,vida:1.6,ond:1,tipo:'folha',normal:1});yield* espera(.4)}
    yield* D('frosty','Baleia, volta pra cá. Ele vai atacar.',{e:'seria'});
    yield* chega('baleia',x-2.7,7,.4);yield* vira('baleia',1,-.6);
    yield* D('vaelroot','Vocês estão pisando nas mudas. Vou ter que tirar vocês daqui.');g.some();solta();
    yield* Hist.luta('iM',{tut:TUT.vael,fica:1,fala:function*(id){if(id==='vaelB'){yield* D('vaelroot','As folhas ficaram laranja. Já é outono? Eu nem colhi ainda.',{fica:1})}else if(Bat.b.herois.some(h=>h.id==='baleia'&&h.vivo))yield* D('baleia','Só mais um pouco, moço. Depois o senhor descansa.',{fica:1,e:'triste'})}});
    marca('iMf');Campo.abre('jardim8',[21,6.6]);Campo.lado(-1);Campo.nomeT=9;cam(22.4,5.8,{d:11});Som.musica('saudade');const v=new Recorte('e_vael1',2.4,{flip:1});v.pos(24.2,0,5.8);Campo.eu.olha(1,-.1);yield* Hist.fade(0,1);
    yield* D('vaelroot','Moça. Em que época do ano a gente tá?');
    yield* chega('baleia',22.7,6.2,.7);yield* vira('baleia',1,-.1);
    yield* D('baleia','É começo da primavera.',{e:'sorriso'});
    yield* D('vaelroot','Então a laranjeira do riacho já vai dar flor. Não deixa ninguém colher antes da hora.');
    yield* D('baleia','Pode deixar, moço. Eu espero.',{e:'sorriso'});
    yield* anima(1.6,k=>{v.U.uD.value=k*1.1;if(Math.random()<.6)Gfx.p({x:24.2+rnd(-.6,.6),y:3.4+rnd(.2,1.9),z:5.9,vy:rnd(.3,1.2),vx:rnd(-.6,.4),s:.2,cor:Math.random()<.5?0xc8ffb0:0xffa850,vida:2,ond:1,tipo:'folha',normal:1})});v.some();yield* espera(.8);
    yield* D('frosty','A gente tá no outono.',{e:'triste'});
    yield* D('baleia','Eu sei. Ele tava preocupado com a colheita.',{e:'chora'});
    yield* chega('claudia',21.9,6.5,.5);yield* vira('claudia',1,-.2);
    yield* D('claudia','Toma este pano. ...Tá limpo, viu?',{e:'bico'});
    yield* vira('baleia',-1,.2);
    yield* D('baleia','Obrigada, Claudia-san.',{e:'chora'});solta();yield* Hist.ganha({estil:120,brasa:1,pocao:1});Jogo.descansa();Jogo.grava()},
  // ---- a galeria ----
  *galeria(){
    cam(12,17,{d:14});yield* espera(.5);
    yield* D('baleia','Quantos quadros! De quem são?',{e:'pensa'});
    yield* D('claudia','Não dá pra saber. Ninguém tem rosto.',{e:'severa'});
    yield* D('frosty','São todos da Nyxariel. Ela mandava pintar um por ano, e foi esquecendo o próprio rosto.',{e:'triste'});
    yield* D('baleia','Eu tenho um lápis. Será que ela ia gostar se eu desenhasse um sorriso?',{e:'timida'});
    yield* D('claudia','Pergunta pra ela quando a gente encontrar.',{e:'comovida'});
  },
  *ecos(){
    Som.toca('eco');yield* D('eco','"Ela passou por aqui com a espada nas costas, sozinha. Eu perguntei aonde ela ia. Ela disse que ia salvar a gente."',{nome:'Eco de um velho'});yield* D('eco','"Ela voltou diferente. Não reconheceu nem a minha casa."',{nome:'Eco de um velho'});if(!F('t8vel')){marca('t8vel');
    yield* D('claudia','Ela era uma aventureira, igual a gente.',{e:'comovida'});
    }
  },
  *eco2(){
    Som.toca('eco');yield* D('eco','"Depois da vitória, ela gritou a noite inteira. No terceiro dia, ela mandou todo mundo sorrir."',{nome:'Eco de uma criada'});if(!F('t8cri')){marca('t8cri');
    yield* D('baleia','Sorrir sem vontade cansa muito...',{e:'triste'});
    yield* D('baleia','Será que alguém fazia chá pra ela?',{e:'timida'});
    }
  },
  *heroi(){
    Som.toca('eco');
    yield* D('frosty','Essa armadura tá vazia.',{e:'seria'});
    yield* D('heroi','Quase vazia. Eu fui um herói como vocês. Cheguei até esta porta com os meus amigos.');
    yield* D('claudia','E o que aconteceu?',{e:'severa'});
    yield* D('heroi','Eles ficaram pelo caminho. Eu entrei sozinho, e a Maou me botou pra guardar a porta.');
    yield* D('heroi','Eu não consigo desobedecer. Defendam-se!');
  },
  *heroi2(){
    yield* D('heroi','Vocês ainda são três.');
    yield* D('baleia','Três e um cavalo! E um caranguejo!',{e:'brava'});
    yield* D('heroi','Então não deixem ninguém entrar sozinho.');
    yield* D('frosty','Pode deixar. Agora descansa.',{e:'triste'});
    yield* Hist.ganha({estil:200,arma:'pei8'});Jogo.grava()
  },
  // ---- Nyxariel ----
  *nyx(){const s=new Recorte('e_nyx1',3.4,{mancha:.7,flip:0});s.pos(14,.2,9.6);s.U.uD.value=1.1;cam(14,11.4,{d:14});Som.musica(null,.6);yield* espera(.7);Som.toca('luz');yield* anima(1.1,k=>{s.U.uD.value=1.1*(1-k);if(Math.random()<.7)Gfx.p({x:14+rnd(-2,2),y:rnd(.3,4),z:9.8,vy:rnd(-.4,.6),s:.34,s1:.2,cor:0xffe09a,vida:1.6,ond:1,tipo:'pena',normal:1,vr:rnd(-2,2)})});s.U.uD.value=0;
    yield* D('nyx1','Três das minhas mãos soltaram a coleira. Foram vocês, não foram?');yield* D('frosty','Foi. Só falta a sua.',{e:'seria'});yield* D('nyx1','Eu venci aquele dragão sozinha. Se eu soltar, ele vai acordar e queimar o mundo que eu salvei.');yield* D('claudia','Ele já tá acordado, e tá sofrendo. A senhora não ouve ele gritar?',{e:'severa'});yield* D('nyx1','E quem é você para falar assim comigo?');yield* D('claudia','Claudia, cavaleira da Ordem do Sol! E este é o meu cavalo, o Chefe!',{e:'altiva'});yield* Q();yield* D('nyx1','Você trouxe um cavalo para dentro do meu salão.');yield* D('claudia','Ele abre a porta sozinho! Eu não tive culpa!',{e:'protesto'});yield* D('frosty','Nyxariel, eu também venci ele, em Vaurin. Não adiantou. Ele só vai descansar se você soltar.',{e:'triste'});yield* D('nyx1','Eu não vou soltar. E vocês não vão sair daqui.');s.some();
    yield* Hist.luta('iB',{fica:1,tut:TUT.nyx,troca:function*(id){if(id==='nyxA')yield* D('nyx1','Esta máscara pesa... Tirem ela de mim!',{fica:1});else yield* D('nyx2','O dragão é meu! Eu perdi tudo pra prender ele!',{fica:1})},fala:function*(id){if(id==='nyxB')yield* D('baleia','Todo mundo atrás de mim! Eu protejo vocês!',{fica:1,e:'brava'});else{yield* D('nyx3','Eu só queria que todo mundo voltasse pra casa... Quem disse isso?',{fica:1});yield* D('frosty','Foi você. Antes de colocar a coroa.',{fica:1,e:'triste'})}}});
    marca('iBf');Campo.abre('trono8',[12.4,12.4]);Campo.lado(-1);Campo.nomeT=9;cam(14,11.2,{d:11.5});Som.musica('saudade');const v=new Recorte('e_nyx3',2.7,{mancha:.6,flip:0});v.pos(15.4,0,11.2);yield* Hist.fade(0,1);yield* D('nyx3','Que horas são?');yield* D('baleia','É de manhãzinha. Você quer um chá?',{e:'timida'});yield* D('nyx3','Eu não posso. Eu saí de casa ao amanhecer e disse que voltava pro café. Tão me esperando.');yield* D('frosty','Então vai. A gente cuida do dragão.',{e:'triste'});yield* D('nyx3','Falem baixinho com ele, tá? Ele tem medo de barulho.');
    yield* anima(1.8,k=>{v.U.uD.value=k*1.1;if(Math.random()<.5)Gfx.p({x:15.4+rnd(-.8,.8),y:rnd(.3,2.4),z:11.4,vy:rnd(.4,1.3),vx:rnd(-.5,.5),s:.3,s1:.2,cor:0xffe09a,vida:2.2,ond:1,tipo:'pena',normal:1,vr:rnd(-2,2)})});v.some();yield* espera(.7);yield* D('baleia','Eu esqueci de perguntar do desenho...',{e:'timida'});yield* espera(.5);yield* D('claudia','Desenha o sorriso na volta. Eu ajudo.',{e:'comovida'});yield* R_();yield* Hist.ganha({cha:1,brasa:1,pocao:1});Jogo.descansa();Jogo.grava();yield* this.segundo()},
  // ---- ele chega: o chao do trono abre. ninguem mais puxa a coleira, e o corpo nao sabe parar ----
  *segundo(){if(!F('voo8')){const u=Campo.eu;for(const[i,h]of Campo.her.entries()){h.livre=true;h.x=11.9-i*1.35;h.z=13.3+i*.4;h.olha(1,-.3);h.poe()}Som.musica(null,.3);cam(14.8,12,{d:UI.retrato?22:17.5});yield* espera(.5);yield* D('frosty','A coleira soltou. O Vorthrax tá vindo pra cá.',{e:'seria'});Som.toca('uivo',{tom:.42,vol:.5});Gfx.bate(.6);const fe=new Fenda(17,11.4,3.3,{s:5});Som.toca('penumbra');yield* anima(1.1,k=>fe.abre(k));let vivo=1;Cor.roda((function*(){while(vivo){yield;fe.abre(1)}})());
    const g=new Recorte('e_vorthrax2',4.8,{flip:1,mancha:.01});g.quadro(1);g.m.color.setRGB(1.42,1.5,1.5);Gfx.r.localClippingEnabled=true;const pl=new THREE.Plane(new THREE.Vector3(0,1,0),-.03);g.m.clippingPlanes=[pl];yield* anima(.7,k=>{g.pos(17.6,-5+5.2*k,11.2);if(Math.random()<.9)Gfx.p({x:17.4+rnd(-2.4,2.4),y:.1,z:11.6,vy:rnd(2,7),s:.24,s1:.03,cor:[0xd080ff,0xffffff][Math.random()*2|0],vida:.9,tipo:'estrela'})},easeOut);Gfx.bate(.9);Som.toca('pancada');Som.toca('quebra');
    // ele nao ouve ninguem: ruge, varre as tres para tras e arranca pelo teto
    const ruge8=f=>{Som.toca('uivo',{tom:.42});Som.toca('chefe',{vol:.8*f});Gfx.bate(f);Cor.roda(anima(.7,k=>{Gfx.u.croma.value=.012*f*(1-k)}));Gfx.onda(16.4,2.4,11.6,{r:6*f,cor:0xe0a8ff,dur:.8});Gfx.onda(17,.08,11.4,{chao:1,r:8*f,cor:0xa060ff,dur:.8});for(let i=0;i<34*f;i++)Gfx.p({x:16.6-rnd(0,2),y:rnd(.4,4),z:11.6+rnd(-1.4,2.4),vx:-rnd(9,24),vy:rnd(-.6,.8),s:rnd(.3,.8),s1:.2,cor:i%3?0xe0c8ff:0xffffff,a:.7,vida:rnd(.25,.5),tipo:'risco',est:.06})};
    g.quadro(2);yield* espera(.15);ruge8(1);{const X=Campo.her.map(h=>h.x);yield* anima(.9,k=>{Campo.her.forEach((h,i)=>{h.x=X[i]-1.5*k;h.poe()});Gfx.bate(.2)},easeOut)}yield* espera(.3);yield* D('claudia','Ele tá livre! Por que ele tá atacando a gente?',{e:'protesto'});yield* D('frosty','Ele tá com medo. Eu vou atrás dele e vou fazer ele dormir.',{e:'seria'});Hist.cx=null;
    g.quadro(1);yield* anima(.3,k=>g.pos(17.6,.2-.5*Math.sin(k*3.14),11.2));g.quadro(2);g.m.clippingPlanes=[];Som.toca('vento',{tom:.7});Som.toca('uivo',{tom:.55});Gfx.poeira(17.4,11.4,34,0xd8d0f0,4);Gfx.bate(1.1);Som.musica('final2',.1);cam(16.2,11.6,{d:UI.retrato?24:19,y:4.6});let b8=0;yield* anima(.62,k=>{g.pos(17.6-1.4*k,13*k*k,11.2);if(k>.6&&!b8){b8=1;Som.toca('impacto');Som.toca('quebra')}for(let i=0;i<2;i++)Gfx.p({x:17.4+rnd(-3,3),y:rnd(5,8),z:11.6+rnd(-1,1.4),vy:-rnd(3,8),vx:rnd(-1,1),g:12,s:rnd(.15,.6),cor:[0xf0ecff,0xb8a8d8][i],vida:1.1,tipo:'caco',vr:6,normal:1})},x=>x);
    {const h=Campo.her[0],y0=h.x;Som.toca('vento',{tom:1.4});yield* anima(.4,k=>{h.x=lerp(y0,16.6,k);h.y=9*k*k;h.poe()},x=>x)}Bat.clarao(1,1,1,1);vivo=0;fe.some();g.some();Jogo.grava()}
    yield* Hist.op(()=>Voo8.cena(),null,1);yield* Hist.op(()=>Fim8.tudo());yield* Fim8.seis()},
};
Object.assign(NOMES,{heroi:'Herói do Caos'});
LIR[8]=function*(){
    if(F('fim')){
    yield* D('lirana','Eu terminei de escrever o relatório de vocês! O dragão dormiu, a Maou foi embora, e as três voltaram.');
    yield* D('lirana','Se quiserem trabalhar, tem missão nova no quadro. Mas tomem um chá antes, tá?');
    return}
    yield* D('lirana','É pela estrada velha do leste, até o alto. A porta só abre ao amanhecer.');
    yield* D('lirana','Eu vou deixar o nome de vocês no quadro. Voltem logo, por favor.');
  };
// conversas das fogueiras do castelo
CONVERSAS.jardim8=[{id:'c81',f:function*(){
    yield* D('claudia','Frosty, como é Skjoldrun?');
    yield* D('frosty','É silenciosa. A lâmina embaixo da cidade treme quando tem barulho, então todo mundo aprende a falar baixo.');
    yield* D('baleia','Eu quero conhecer! Eu consigo ficar quietinha, olha só!',{e:'sorriso'});
    yield* espera(1.4);
    yield* D('baleia','Já posso falar?',{e:'timida'});
    yield* D('frosty','Pode.',{e:'leve'});
    yield* D('claudia','E aquelas marcas na guarda da espada, que você contou?');
    yield* D('frosty','As crianças apostam corrida pra encostar nelas. Parecem letras, mas ninguém nunca conseguiu ler.',{e:'seria'});
  }}];
CONVERSAS.galeria8=[{id:'c82',f:function*(){
    yield* D('claudia','Se der errado lá dentro, o que acontece com a gente?');
    yield* D('frosty','O tempo volta, e a gente repete esta noite sem perceber.');
    yield* D('claudia','Isso era pra me acalmar?',{e:'protesto'});
    yield* D('frosty','Era. Desculpa. Eu ainda não sei fazer isso direito.',{e:'triste'});
    yield* espera(.4);
    yield* D('frosty','Você tá com frio? Eu posso trocar de lugar com você.',{e:'seria'});
    yield* vira('claudia',0,-1);
    yield* D('claudia','N-não precisa. ...Mas pode ficar aqui do lado.',{e:'bico'});
    solta()
  }}];
