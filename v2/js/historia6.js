// Capitulo 6: Ecos de Vaurin. O dragao que nao fala, a queda, a espadona, matar ou salvar, e a fuga.
PRONTO=6;
VIAGEM[6]=function*(){yield* Hist.viagem('velaryn','vaurin');Jogo.flags['foi:vaurin']=1;if(!F('ct6')){Jogo.flags.ct6=1;yield* cartao('Capítulo 6','A primeira derrota','Vaurin, onde o tempo se repete')}yield* Hist.troca('camaras','A')};
const SEQ6=[0,2,1,2,0];
const H6n={
  *volta(){
    const r=yield* Hist.escolha('claudia','Quer voltar pra Velaryn?',['Voltar','Ficar']);if(r===0){yield* Hist.fade(1,.4);yield* Hist.viagem('vaurin','velaryn');yield* Hist.troca('velaryn',[66.5,10])}else yield* anda(Campo.eu.x+1.8,Campo.eu.z,.7)
  },
  *entra(){
    yield* D('claudia','Alô? Tem alguém aí?');
    Som.toca('eco');
    yield* D('eco','"Alô? Tem alguém aí? Tem alguém aí?"');
    yield* D('baleia','É a sua voz, Claudia-san!',{e:'sorriso'});
    yield* D('frosty','Aqui o tempo se repete. Tudo que a gente faz acontece de novo daqui a pouco.',{e:'seria'});
    yield* D('frosty','Isso ajuda a gente. Se eu tocar no cristal e andar, o meu eco faz o mesmo caminho depois.');
  },
  *loja(){
    yield* D('mercador','Eu cheguei ontem e ainda não consegui sair. Toda vez que eu ando, volto pra cá. Já que vocês tão aqui, querem comprar alguma coisa?');
    yield* Hist.loja(['cap6','luv6','pei5'],'mercador','Tapete do Mercador')
  },
  *eco(){
    Som.toca('eco');if(!F('f6eco')){marca('f6eco');
    yield* D('voz','"A lâmina responde em qualquer tempo. É só estar perto o bastante do buraco."');
    yield* D('claudia','Frosty, essa é a sua voz.',{e:'severa'});
    yield* D('frosty','É. Mas eu nunca falei isso.',{e:'seria'});
    yield* D('baleia','Se o tempo se repete, será que é uma coisa que você ainda vai falar?',{e:'pensa'});
    yield* D('frosty','Pode ser. Vamos lembrar disso.');
    }else{
    yield* D('voz','"É só estar perto o bastante do buraco."');
    }
  },
  *toca(i){const e=Campo.ents.filter(q=>q.t==='sino')[i];if(!e)return;Som.toca('sino',{tom:[1,1.335,1.782][i],varia:0});e.m.material.emissiveIntensity=1.7;Gfx.onda(e.x,.9,e.z+.4,{r:1.8,cor:e.cor});Gfx.neveFina(e.x,1,e.z,10,e.cor);Cor.roda(anima(.45,k=>{e.m.material.emissiveIntensity=lerp(1.7,.25,k)}))},
  *mostra(){cam(45.5,11.6,{d:13});yield* espera(.6);for(const i of SEQ6){yield* H6n.toca(i);yield* espera(.6)}yield* espera(.2)},
  *sino(i){if(F('f6sin')){yield* H6n.toca(i);return}if(!F('f6viu')){marca('f6viu');yield* D('frosty','São três cristais. Quando eu encosto em um, a parede repete o som.');yield* H6n.mostra();yield* D('claudia','O Pinça já decorou! É azul, violeta, dourado, violeta, azul. A gente só precisa repetir.');this.n=0;return}
    if(this.n==null)this.n=0;yield* H6n.toca(i);if(SEQ6[this.n]===i){this.n++;if(this.n===SEQ6.length){yield* espera(.4);marca('f6sin');cam(35.5,13.4,{d:11});yield* espera(.6);Som.toca('quebra');Gfx.bate(.5);for(const e of Campo.ents.filter(q=>q.t==='porta')){Gfx.caco(e.x,1,e.z,26,.8,0xc090ff);Campo.tira(e)}yield* espera(.8);yield* D('baleia','Parece o sininho da casa de chá! Eu quase falei "bem-vindo"!',{e:'radiante'});Jogo.grava()}}
    else{this.n=0;Som.toca('nao');yield* espera(.3);yield* D('frosty','Não era esse. A gente começa de novo.');yield* H6n.mostra()}},
  *olho(){
    yield* D('claudia','Tem um olho enorme ali. Ele tá olhando pra gente?',{e:'severa'});
    yield* D('frosty','Ainda não. Com a pálpebra fechada, nada machuca ele. Esperem ele abrir.',{e:'seria'});
  },
  *olho2(){
    yield* D('baleia','Ele piscou pra mim antes de sumir.',{e:'triste'});
  },
  *arauto(){
    const u=Campo.eu;cam(u.x,u.z-2.4,{d:11.5});Som.musica(null,.5);
    yield* D('arauto','Parem. Vocês soltaram duas pontas da coleira, e agora a Deusa escuta o dragão se debater o dia inteiro.');
    yield* D('frosty','Então ele tá aqui perto. Como ele tá?',{e:'seria'});
    yield* D('arauto','Louco. Toda vez que ele morre, o tempo volta um segundo e ele vive aquilo de novo. Vocês acharam que ele ia ficar manso?');
    yield* D('claudia','A gente achou que ele ia ficar livre!',{e:'protesto'});
    yield* D('arauto','Falta uma arauta. Enquanto ela segurar, ele não vai a lugar nenhum. E vocês também não.');
    yield* Hist.luta('fM');marca('fMf');
    yield* D('arauto','Podem passar. Ele tá logo ali na frente. Mas não adianta conversar, ele não fala mais.');
    yield* D('frosty','Ele falava antes?',{e:'triste'});
    yield* D('arauto','Falava. Eu cheguei a conversar com ele.');
    yield* Hist.ganha({estil:80,brasa:1});Jogo.grava()
  },
  *beira(){
    cam(Campo.eu.x+4,Campo.eu.z,{d:14});
    yield* D('baleia','O chão acabou! E tem estrelas lá embaixo!',{e:'susto'});
    yield* D('claudia','Ninguém chega perto da borda, tá?',{e:'severa'});
    yield* Q();
    yield* D('frosty','É um buraco no tempo. O passado e o futuro tão misturados ali dentro.',{e:'seria'});
    yield* D('frosty','O dragão tá do outro lado. Vamos descansar na fogueira primeiro, porque depois não tem outra.');
  },
  // ---- o dragao ----
  *vorthrax(){
    const g=new Recorte('e_vorthrax2',5.2,{flip:1});g.pos(32,-.1,8.6);g.m.opacity=0;cam(28.5,10.4,{d:17});Som.musica(null,.2);yield* espera(.4);yield* anima(1.2,k=>{g.m.opacity=k});yield* espera(.5);
    yield* D('claudia','Um dragão branco de listras pretas. É ele, né?',{e:'severa'});
    yield* D('baleia','Ele é lindo... E tá todo machucado.',{e:'comovida'});
    yield* D('frosty','Vorthrax! A gente já soltou duas arautas. A gente veio te ajudar!',{e:'calma'});
    g.quadro(2);Som.toca('uivo',{tom:.42});Som.toca('chefe');Gfx.bate(.9);Gfx.onda(30,2,9,{r:8,cor:0xd8a8ff,dur:.8});for(let i=0;i<30;i++)Gfx.p({x:31,y:rnd(.5,4),z:9+rnd(-2,2),vx:-rnd(8,20),s:rnd(.3,.8),cor:0xffffff,a:.7,vida:.4,tipo:'risco',est:.06});yield* espera(1);
    yield* D('claudia','Ele não entende a gente! Ele vai atacar!',{e:'protesto'});
    yield* D('frosty','A Maou tá puxando a coleira. Fiquem atrás de mim!',{e:'triste'});
    g.quadro(3);yield* espera(.3);g.some();
    yield* Hist.luta('fB',{final:1,tut:TUT.dragao6});yield* Hist.op(()=>this.queda());yield* this.segunda();yield* Hist.op(()=>this.fim());yield* this.foge()
  },
  *queda(){const o=this.o=Queda.pega();yield* Queda.clash(o);yield* Queda.cai(o);yield* Queda.puxa(o);yield* Queda.muda(o);const{v,C,B}=o,F1=o.F;Bat.camEm(v,{d:13,k:.3,y:2});v.q(1);yield* espera(.4);for(const w of[C,B])if(w){w.tomba=0;w.x=w.hx;w.z=w.hz;w.s.m.color.setHex(0xffffff);w.q(3);Gfx.onda(w.px,.1,w.z,{chao:1,r:1.6,cor:0xfff0c0})}Som.toca('cura');yield* Dz('baleia','Frosty-senpai, a sua asa! E o seu chifre! Você tá brilhando!',{e:'radiante'});yield* Dz('claudia','Essa espada é do tamanho dela!',{e:'susto'});yield* Dz('frosty','Eu conheço esta espada. Mas eu nunca vi ela antes.',{e:'seria'});Bat.camEm(F1,{d:10,k:.8,y:1.9});yield* Dz('frosty','Vem, Vorthrax.',{e:'seria'});ruge(v,1.2);v.q(2);yield* espera(1);yield* Hist.fade(1,.3);Bat.fecha();Bat.on=false;Jogo.descansa();Jogo.grava()},
  *segunda(){yield* Hist.luta('fB2',{final:1,musica:'apice',tut:TUT.dragao6b})},
  // ---- matar ou salvar ----
  *fim(){const o=this.o=Queda.pega(),{v,F:f,C,B}=o;Som.musica(null,.5);v.q(3);Bat.camEm(v,{d:12.5,k:.4,y:1.8});Som.toca('pancada');Gfx.bate(.6);yield* anima(.7,k=>{v.y=-.22*k;v.ro=-.05*k;Gfx.u.sat.value=lerp(1.08,.8,k)});Gfx.poeira(v.px,v.z,20,0xb8a0e8,2.6);yield* espera(.7);yield* Dz('claudia','A gente conseguiu... Ele caiu.',{e:'comovida'});yield* Dz('frosty','Ele ainda tá respirando.',{e:'seria'});f.q(3);Bat.camBase({x:-.6,d:12.6,y:1.9});yield* espera(.4);
    const r=yield* Hist.escolha('frosty','A espada está na garganta dele. O que eu faço?',['Matar Vorthrax','Salvar Vorthrax']);Jogo.flags.fim6=r===0?'matar':'salvar';yield* (r===0?this.matar(o):this.salvar(o));
    marca('fBf');Bat.fecha();Bat.on=false;Hist.im=null;Gfx.u.sat.value=1.08;Gfx.u.croma.value=0;Gfx.u.rebob.value=0;Hist.preto=1;Jogo.grava()},
  // o segundo dragao: o mesmo desenho, que nasce como luz e ganha cor
  outro(v,x,y,z,esc=1){const g=new Recorte('e_vorthrax2',v.s.hc*esc,{tint:0xffd8f8,mancha:.01});g.quadro(2);g.pos(x,y,z);Gfx.r.localClippingEnabled=true;g.m.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,1,0),.02)];return g},
  rugeG(g){Som.toca('uivo',{tom:.38});Som.toca('chefe');Gfx.bate(1);const x=g.x,z=g.z;Gfx.onda(x+.8,2.8,z+.4,{r:8,cor:0xe0a8ff,dur:.8});Gfx.onda(x,.08,z,{chao:1,r:8,cor:0xa060ff,dur:.8});for(let i=0;i<34;i++)Gfx.p({x:x+rnd(0,2),y:rnd(.4,4.6),z:z+rnd(-1.4,2.4),vx:rnd(9,24),vy:rnd(-.6,.8),s:rnd(.3,.8),cor:i%3?0xe0c8ff:0xffffff,a:.7,vida:rnd(.25,.5),tipo:'risco',est:.06})},
  *matar(o){yield* Cine6.matar(this,o)},
  *salvar(o){yield* Cine6.salvar(this,o)},
  // o que chegou e mais forte. elas entendem e correm
  *recua(o,g){const{F:f}=o;this.rugeG(g);yield* anima(.6,k=>{g.pos(g.x+.03,g.y,g.z)});yield* Dz('baleia','Este é ainda maior!',{e:'susto'});yield* Dz('frosty','Eu não consigo mais levantar a espada. A gente precisa sair daqui.',{e:'seria'});yield* Dz('claudia','Todo mundo no Chefe! Segura firme! Corre, Chefe!',{e:'protesto'});yield* Q('PRRRRF!');Som.toca('galope');yield* Hist.fade(1,.45);g.some()},
  *foge(){yield* Hist.op(()=>Hist.fuga());Jogo.grava();yield* this.barco()},
  // Tamamo assiste de um barco voador
  *barco(){Campo.on=false;Bat.on=false;Cena.palco('vigia');Som.musica('instante',.3);const M=new Malha();Cena.nave3(M,-1,.2,-1.5,12,{balanca:.02,semProa:1,anelYaw:.34});M.poe();const g=new Recorte('e_tamamo',2.6,{mancha:.6});g.pos(3.05,.1,-1.32);
    // lanterna no conves: luz quente so perto dela, para o branco e o violeta dela aparecerem
    {Gfx.lampada(3.9,1.3,.1,0xffc890,.9,3.4,1);Gfx.lampada(3.3,1.9,1.1,0xf8f0ff,1.05,3.2)}Gfx.u.sat.value=1.08;Gfx.foca({x:-1,y:1.4,z:-1.5,d:24,yaw:.16,pitch:.06,fov:30,rolo:0},1);Gfx.vel=.7;Hist.preto=1;yield* Hist.fade(0,1);yield* espera(1.4);Gfx.foca({x:2.6,y:1.6,z:-1.2,d:9.5,yaw:-.05,pitch:.05});yield* espera(3);for(let i=0;i<9;i++)Gfx.p({x:3.1+rnd(-1.3,1.3),y:rnd(.6,2.4),z:-.9,vy:.4,s:.4,cor:0xff9a50,vida:1.6,ond:1,tipo:'brilho'});yield* D('tamamo','Então ela conseguiu puxar a espada.');yield* espera(.3);yield* D('tamamo','Volte para Tsunari. Eu vou preparar o chá para quando ela chegar.');Som.toca('sino',{tom:.7,vol:.6});yield* espera(1);yield* Hist.fade(1,1);g.some();yield* Hist.viagem('vaurin','velaryn');yield* Hist.troca('velaryn',[66.5,10]);yield* Hist.ganha({estil:120});yield* Hist.formaNova()},
};
Object.assign(TUT,{dragao6(B,u){if(!B.d6){B.d6=1;B.guia={t:'Estrela nos olhos: o traço vem ao contrário.'}}else B.guia=null},dragao6b(B,u){if(!B.d6){B.d6=1;B.guia={t:'A espadona quebra melhor. Congele e quebre.'}}else B.guia=null}});
LIR[6]=function*(){
    if(!F('fBf')){
    yield* D('lirana','Vaurin fica depois da ponte velha, pela estrada do leste. Não se separem lá dentro, tá?');
    return}
    yield* D('lirana','Vocês voltaram! Frosty, o que aconteceu com o seu chifre? E essa asa?');
    yield* D('frosty','Eu puxei uma espada do passado, e o meu corpo mudou junto.');
    yield* D('claudia','A gente venceu o Vorthrax, mas apareceu outro mais forte. A gente teve que fugir.',{e:'severa'});
    yield* D('frosty',F('fim6')==='salvar'?'Eu mandei ele pro futuro, longe da coleira. Mas ele voltou de lá ainda mais forte.':'Eu matei ele. Mas o tempo voltou, e saiu outro de dentro do corpo.',{e:'triste'});
    yield* D('lirana','Então enquanto a Maou segurar a coleira, isso vai continuar acontecendo?');
    yield* D('frosty','Vai. A gente precisa da terceira arauta.',{e:'seria'});
    yield* D('baleia','Eu vi uma moça raposa quando a gente fugiu! Ela tava num barco voador, com um monte de caudas!',{e:'susto'});
    yield* D('lirana','Deve ser a Senhora Tamamo, de Tsunari. Ela tem uma casa de chá lá. Quem toma o chá dela volta sem lembrar da conversa.');
    Som.toca('ganha');marca('rank6');
    yield* Hist.narra('Rank Adamante!\nO Quadro do Nexus tem caçadas novas.',{d:5});
    Jogo.cap=7;Jogo.grava();yield* PROX(7)
  };
CACADAS.push({id:'cg6a',luta:'g6a',estil:140,n:6,palco:'vaurin',nome:'O olho na estrada',d:'Um olho enorme apareceu na estrada de Vaurin. Quem passa por ele chega ontem.'});
