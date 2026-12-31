// Mapas dos capitulos 3 a 5: Dorskal, Deserto das Nagas e Nexovar. As plantas estao em grades.js.
Object.assign(LUZES,{
  garganta:{fundo:0x203468,neb:0x3a5aa4,ceu:0xb8ccff,chao:0x3c4a74,amb:.6,sol:0xffdcb8,solF:.52,dir:[-6,12,5],n0:19,n1:36,tinta:[1,1,1.05],sombra:[.01,.015,.06]},
  marca:{fundo:0x161c48,neb:0x2c3c84,ceu:0xb0c0ff,chao:0x343e70,amb:.52,sol:0xc4d6ff,solF:.55,dir:[3,12,5],n0:18,n1:34,tinta:[.99,1,1.07],sombra:[.01,.01,.08]},
});
Object.assign(MAPAS,{
  garganta:{nome:'Garganta do Uivo',sub:'Montes Dorskal',musica:'neve',chao:{a:'t_neve',b:'t_rocha',cor:0xc0d0f0},clima:'neve',mata:'TTtp',mataD:.22,ini:'A',po:0xf0f6ff,agua:0x2a70a8,rocha:'t_rocha',rtopo:'t_neve',rh:2,palco:'montanha',g:GRADES.garganta,
   obj:()=>!F('cM')?'Suba a garganta. No vento, fique atrás das pedras':!Jogo.flags['ab:garganta:a']?'Empurre os dois blocos até as placas':!F('cE')?'Quando ele uivar, pare':'Suba até a Marca do Lobo',
   vento:{dir:[-1,0],per:5.4,sopro:1.7,f:6.2,zona:[13,31,31,37],cor:0xdcecff,tipo:'risco'},
   olho:{zona:[20,31,10,14],anda:3.3,quieto:1.9,volta:[32.5,12.5]},
   abriu:{a:function*(){yield* D('claudia','Foi o Chefe que teve a ideia, viu? Eu só empurrei.',{e:'altiva'});yield* D('frosty','O caminho ali na frente é estreito, e ele escuta tudo. Quando uivar, ninguém se mexe.',{e:'seria'})}},
   e:{A:{t:'saida',w:.9,h:2.6,dx:1.8,dz:.4,f:()=>H3n.volta()},1:{t:'gatilho',id:'c3in',w:1,h:12,f:()=>H3n.entra()},4:NA(4,{nome:'Cinzel-Antigo',f:()=>H3n.cinzel()}),2:{t:'luta',luta:'c1',id:'c1'},3:{t:'luta',luta:'c2',id:'c2'},5:{t:'luta',luta:'c4',id:'c4'},6:{t:'luta',luta:'c3',id:'c3'},7:{t:'luta',luta:'c5',id:'c5'},
     8:{t:'gatilho',id:'cM',w:3,h:1,f:()=>H3n.colosso()},E:{t:'luta',luta:'cE',id:'cE',vista:5.5,antes:()=>H3n.yeti(),depois:()=>H3n.yeti2()},F:{t:'fogo',dz:1.3},H:{t:'fogo',dz:-1.3},m:{t:'muro',auto:1},K:{t:'bau',id:'k1',runa:'neve'},J:{t:'bau',id:'k2',estil:55},M:{t:'bau',id:'k3',arma:'cap3'},N:{t:'bau',id:'k4',arma:'luv3'},O:{t:'bau',id:'k5',pocao:1},
     x:{t:'caixa'},y:{t:'caixa'},u:{t:'placa',g:'a'},v:{t:'placa',g:'a'},G:{t:'grade',g:'a',v:1},q:{t:'repoe'},g:{t:'obj',acao:'Ler',r:.4,f:()=>H3n.placa()},X:{t:'saida',w:2.6,h:.9,dz:1.6,para:'marca',em:'A'}},
   sob:{x:'.',y:'.',J:'i'},monta(m){Cena.planta(m,'s',37.5,0,28.6,{e:.8});for(const[x,z]of[[9.35,4.75]])Cena.tocha(x,z,{cor:0x90d0ff})}},
  marca:{nome:'A Marca do Lobo',sub:'A montanha do Grande Lobo',musica:'neve',chao:{a:'t_neve',b:'t_rocha',cor:0xb8c8f0},clima:'neve',ini:'A',po:0xf0f6ff,rocha:'t_rocha',rtopo:'t_neve',rh:2.8,palco:'montanha',lim:[9,17,5,14],g:GRADES.marca,
   e:{A:{t:'saida',w:1.8,h:.8,dz:-1.4,para:'garganta',em:[10.5,6.4]},X:{t:'gatilho',id:'cB_',w:22,h:1,f:()=>H3n.lobo()}},
   monta(m){const L=[];for(let i=0;i<16;i++){const a=i/16*6.283;L.push([12.5+Math.cos(a)*4.6,-.1,9+Math.sin(a)*3,.35+hash(i,4)*.5,(hash(i,5)-.5)*.5,0xa8d8ff])}Cena.cristais(L);Cena.luzes.push({x:12.5,y:1.5,z:8.5,cor:0x90c0ff,f:.9,r:8})}},
});
// ================= capitulo 4: Deserto das Nagas =================
Object.assign(LUZES,{
  areia:{tc:0xffd8a0,fundo:0x5a3448,neb:0xb07858,ceu:0xffe0b8,chao:0x7c5848,amb:.6,sol:0xffd4a8,solF:.6,dir:[-7,10,5],n0:22,n1:40,tinta:[1.04,1,.95],sombra:[.04,.02,.04]},
  santuario:{tc:0xffc890,fundo:0x2a1c2c,neb:0x5a3c34,ceu:0xffdcb0,chao:0x5c4038,amb:.66,sol:0xffd8a0,solF:.5,dir:[4,12,5],n0:19,n1:36,tinta:[1.04,1,.96],sombra:[.03,.015,.03]},
  trono4:{tc:0xffb898,fundo:0x241624,neb:0x5c3438,ceu:0xffd8b8,chao:0x5c3c3c,amb:.64,sol:0xffc890,solF:.56,dir:[-3,12,6],n0:20,n1:38,tinta:[1.05,.99,.96],sombra:[.04,.01,.03]},
});
Object.assign(MAPAS,{
  areia:{nome:'Anel de Vidro',sub:'Deserto das Nagas',musica:'neve',chao:{a:'t_areia',b:'t_arenito',cor:0xd0c4bc},ini:'A',seco:1,tint:0xe8c890,agua:0x2a90a0,rocha:'t_arenito',rtopo:'t_areia',rcor:0xe0b898,rh:2.2,palco:'deserto',g:GRADES.areia,
   obj:()=>!F('dmeio')?'Atravesse o Leito do Leviatã. Se o vento parar, pare':!Campo.aberto('a')?'Leve a luz até o ídolo, para abrir o santuário':'Entre no Santuário das Escamas Falsas',
   olho:{zona:[27,42,8,22.9],anda:3.4,quieto:2,volta:[25.5,14]},
   abriu:{a:function*(){yield* D('baleia','Acendeu! Olha, parece que a cobra tá sorrindo!',{e:'radiante'});yield* D('claudia','Essa cobra de pedra parece que tá sorrindo. Para, Chefe, não lambe ela!',{e:'bico'})}},
   e:{A:{t:'saida',w:.9,h:2.4,dx:1.8,dz:.3,f:()=>H4n.volta()},1:{t:'gatilho',id:'c4in',w:1,h:12,f:()=>H4n.entra()},2:NB(0,{nome:'Sahra, guia nagã',f:()=>H4n.sahra()}),4:NB(1,{nome:'Boro, barqueiro',f:()=>H4n.boro()}),3:NA(3,{nome:'Mercador',f:()=>H4n.loja()}),
     5:{t:'luta',luta:'d1',id:'nd1'},6:{t:'luta',luta:'d3',id:'nd3'},7:{t:'luta',luta:'d2',id:'nd2'},F:{t:'fogo',dz:1.3},m:{t:'gatilho',id:'dleito',w:1,h:15,dz:7,f:()=>H4n.leito()},K:{t:'bau',id:'q1',runa:'sede'},N:{t:'bau',id:'q2',arma:'cap4'},
     c:{t:'foco',d:[1,0],g:'a'},d:{t:'espelho',q:1},i:{t:'idolo',g:'a'},G:{t:'grade',g:'a',v:1},S:{t:'saida',w:1,h:2.2,dz:.5,para:'santuario',em:'A'}},
   monta(m,C){Cena.casa3d(m,7.1,7.75,5.6,'naga');Cena.casa3d(m,13.7,7.75,5.6,'naga',{flip:1,cor:0xffe4d0});lampada(7,9,{y:1.8});lampada(13.7,9,{y:1.8});const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};for(const[x,z,h]of[[3.3,10.4,3.6],[18.6,9.2,3.2],[3.5,20.6,3.7],[19.5,20.4,3.4],[46.4,6.2,3.3],[56.6,6.1,3.5],[22.8,9.4,3]]){Cena.planta(m,'y',x,0,z,{e:h/3.4});oc(x,z)}
     for(const[x,z,p,k]of[[3.1,11.6,18,1],[4.3,20.9,16,1],[18.5,10.3,16,.9],[20.5,20.7,18,1],[47.5,6.6,18,.95],[45.4,6.5,16,.9],[55.5,6.4,16,1],[57.4,6.9,17,1],[23.6,9.6,16,.9],[2.6,17.6,17,1],[26.6,22.6,17,1],[33.4,22.7,16,1],[41.5,22.6,18,1],[27.4,9.2,17,.9],[37.6,8.7,16,1],[53.6,18.4,16,.9],[12.4,22.6,16,1],[49.6,21.6,17,.9]])if(C.t(x,z)==='.'){Cena.mato(m,x,z,p,k);if(p===17)oc(x,z)}
     // o leito: marcas de vento, dunas, ruina e o que sobrou do leviata
     for(let i=0;i<46;i++){const x=4+hash(i,3)*54,z=8.6+hash(i,9)*15;if(C.t(x,z)==='.'&&C.t(x-1.4,z)==='.'&&C.t(x+1.4,z)==='.')Cena.marcaVento(m,x,z,1.8+hash(i,5)*2.2)}
     for(const[x,z,l,h]of[[9,22.9,4,.6],[14.6,20.8,3,.42],[23.6,21.4,3.4,.55],[24.4,16.8,2.4,.36],[36.4,19.9,3.6,.5],[30.4,10.7,2.6,.4],[44.6,20.5,3,.5],[51.6,22.6,4,.6],[47.6,10.4,2.6,.4],[22.5,11.4,2.2,.34]]){Cena.duna3(m,x,z,l,h);for(let k=-l*.36;k<=l*.36;k+=.8)oc(x+k,z)}
     for(const[x,z,s]of[[32.5,17.4,.9],[34.9,17.9,1],[38.4,18.3,.9]]){Cena.vertebra(m,x,z,s);oc(x,z)}Cena.cranio3(m,43.6,10.4,1.05);for(const x of[41.6,42.5,43.5,44.4])oc(x,10.4);
     Cena.colunaCaida(m,50.6,20.6,2.6,.25);for(const x of[49.8,50.6,51.4])oc(x,20.6);Cena.colunaCaida(m,7.4,21.2,2.2,-.3);oc(8,20.6);oc(9,20.4);for(const[x,z,h,q]of[[48.4,6.3,2.4,.55],[50.8,6.2,3,0],[53.2,6.3,2.6,.7],[15.6,17.6,2.6,.45]]){Cena.pilar3(m,x,z,h,{q});oc(x,z)}
     Cena.cristais([[22.4,-.1,20.2,.9,.2,0x9af0e0],[22.9,-.1,20.4,.5,-.3,0xc8fff0],[45.6,-.1,17.6,1.1,-.15,0x9af0e0],[46.1,-.1,17.9,.6,.3,0xe0fff8],[57.4,-.1,22.4,1,.1,0x9af0e0],[56.8,-.1,22.7,.5,-.3,0xc8fff0]]);oc(22.5,20.3);oc(45.7,17.7);oc(57.2,22.5);
     for(let i=0;i<6;i++){const x=28.5+i*2.5;Cena.costela3(m,x,8.4,3.6-Math.abs(i-2.5)*.25,1);Cena.costela3(m,x+.5,22.4,2.6-Math.abs(i-2.5)*.2,-1);C.L[8][Math.floor(x)]='H';C.L[22][Math.floor(x+.5)]='H'}
     for(const[x,z,s,c]of[[10.4,8.4,1.2,0xc87848],[10.9,8.8,.9,0x9ab0c0],[16.9,8.5,1.1,0xd89858],[4.2,8.5,1,0xb06848]])Cena.jarro3(m,x,z,s,c);for(const z of[11.6,16.4])Cena.pilar3(m,58.4,z,2.8,{q:z>14?.7:0})}},
  santuario:{nome:'Santuário das Escamas Falsas',sub:'Deserto das Nagas',musica:'bosque',chao:{a:'t_arenito',b:'t_marmore',cor:0xb09488},ini:'A',passo:'pedra',reta:1,seco:1,rocha:'t_arenito',rtopo:'t_areia',rcor:0xc89c84,rh:2.8,palco:'deserto',g:GRADES.santuario,
   obj:()=>!Campo.aberto('a')?'Sala da luz, a oeste: acenda os dois ídolos':!Campo.aberto('b')?'Sala partida, a leste: ache a alavanca':!F('ndE')?'Passe pelo guarda':'Suba até o trono',
   abriu:{a:function*(){yield* D('frosty','Um lado da grade abriu. Falta o outro.',{e:'seria'})},b:function*(){yield* D('claudia','Vocês ouviram? Tem pedra se mexendo lá na frente!',{e:'protesto'});yield* Q('Prrrf.')}},
   e:{A:{t:'saida',w:2,h:.8,dx:.5,dz:-1.3,para:'areia',em:[57.5,14]},1:{t:'gatilho',id:'dsant',w:10,h:1,f:()=>H4n.santuario()},2:{t:'luta',luta:'d4',id:'nd4'},3:{t:'luta',luta:'d5',id:'nd5'},4:{t:'luta',luta:'d6',id:'nd6'},5:{t:'luta',luta:'d3',id:'nd3b'},E:{t:'luta',luta:'dE',id:'ndE',vista:4.5,antes:()=>H4n.idolo(),depois:()=>H4n.idolo2()},F:{t:'fogo',dz:-1.2},
     c:{t:'foco',d:[1,0],g:'a'},d:{t:'espelho'},i:{t:'idolo',g:'a'},x:{t:'caixa'},q:{t:'repoe'},G:{t:'grade',g:'a'},B:{t:'grade',g:'b'},l:{t:'alavanca',g:'b'},t:{t:'portal',par:1,cor:0xffc060},K:{t:'bau',id:'q3',arma:'pei4'},N:{t:'bau',id:'q4',runa:'gume'},M:{t:'bau',id:'q5',estil:80},X:{t:'saida',w:2,h:.9,para:'trono4',em:'A'}},
   monta(m,C){for(const[x,z]of[[25.5,15.5],[25.5,21.5],[32.5,15.5],[32.5,21.5]]);for(const z of[4.4,7.4,10.4])for(const x of[23.6,34.4]){Cena.pilar3(m,x,z,2.9);C.L[Math.floor(z)][Math.floor(x)]='H'}for(const[x,z]of[[24.6,25],[33.4,25],[4.7,12.7],[21.3,28.7],[36.7,28.7],[51.3,14.7]]){Cena.pilar3(m,x,z,2.7);C.L[Math.floor(z)][Math.floor(x)]='H'}
     for(const[x,z]of[[26.6,14.3],[31.4,14.3],[26.6,20.3],[31.4,20.3],[9.3,12.7],[20.6,12.5],[37,14.4],[42.4,14.4],[44.6,14.4],[27.2,3.3],[30.8,3.3]])Cena.tocha(x,z,{flip:x>29&&x<34||x===42.4});for(const[x,z,s]of[[36.6,21.4,1.1],[36.7,22,.9],[4.6,17.2,1.2],[4.5,17.9,.9],[51.2,19.4,1.1],[34.3,6,1]])Cena.jarro3(m,x,z,s)}},
  trono4:{nome:'O Trono sem Nome',sub:'Santuário das Escamas Falsas',musica:'bosque',chao:{a:'t_marmore',b:'t_arenito',cor:0xc4a4a0},ini:'A',passo:'pedra',reta:1,rocha:'t_arenito',rtopo:'t_arenito',rcor:0xb88878,rh:3.4,palco:'deserto',lim:[9,15,6,13],g:GRADES.trono4,
   e:{A:{t:'saida',w:2.4,h:.8,dz:-1.5,para:'santuario',em:[29,4.2]},X:{t:'gatilho',id:'dB_',w:18,h:1,f:()=>H4n.granveyra()}},
   monta(m){for(const x of[5.5,18.5])for(const z of[4.6,8.6,12.6]){Cena.pilar3(m,x,z,3.3,{r:.36});Cena.tocha(x+(x<9?1:-1),z-.2,{flip:x>9})}m.caixa('t_marmore',12,0,4.4,4.4,.18,2,{s:.6});m.caixa('t_marmore',12,.18,4.2,3.2,.18,1.5,{s:.6});m.caixa('t_arenito',12,.36,3.9,1.3,.5,.8,{s:.7});m.caixa('t_arenito',12,.36,3.5,1.5,2.1,.26,{s:.7});for(const f of[-1,1])m.caixa('t_arenito',12+f*.68,.36,3.95,.2,.85,.8,{s:.7});lampada(12,5.4,{y:2,f:1,r:8})}},
});
// ================= capitulo 5: Nexovar, a cidade que nao toca o chao =================
const NUVEM={a:0x5c4478,b:0xd88c84,c:0xffdcb8},PISO5={a:'t_calcp',t:{',':'t_onda','-':'t_calcp',';':'t_conves'},parede:'t_azulejo',base:'t_latao',cor:0xd8ccd0,s:.3};
Object.assign(LUZES,{
  nexovar:{fundo:0xb87c88,neb:0xd8a090,ceu:0xffe0d0,chao:0x7c6478,amb:.72,sol:0xffd4a0,solF:.62,dir:[-7,11,6],n0:30,n1:70,tinta:[1.03,1,1],sombra:[.03,.02,.06]},
  ceu:{fundo:0xa87090,neb:0xd89898,ceu:0xffe0d8,chao:0x74607c,amb:.7,sol:0xffd0a0,solF:.62,dir:[7,11,5],n0:30,n1:70,tinta:[1.02,1,1.02],sombra:[.03,.02,.06]},
  palma:{fundo:0x684878,neb:0x9c6484,ceu:0xf0d0ff,chao:0x64486c,amb:.68,sol:0xffc49c,solF:.62,dir:[-7,10,5],n0:30,n1:70,tinta:[1.02,.99,1.04],sombra:[.03,.01,.07]},
});
// casas que passam la embaixo quando o navio anda
Object.assign(MAPAS,{
  nexovar:{nome:'Nexovar',sub:'A cidade nas nuvens',musica:'vila',chao:{a:'t_calcp',b:'t_onda'},fora:'o',vazioFora:1,nuvens:NUVEM,ini:'A',passo:'pedra',seco:1,palco:'nexovar',lim:[8,57,6.4,17],g:GRADES.nexovar,
   sobe:(x,z)=>clamp((12.4-z)/2.4,0,1),alto:[[16,3,37,10,1.4],[20,10,22,12,1.4,0,'z'],[31,10,33,12,1.4,0,'z'],[37,12,41,15,0,1.4,'x'],[41,3,65,15,1.4],[46,15,48,21,1.4],[58,15,60,21,1.4]],piso:PISO5,
   obj:()=>!F('n5aur')?'Atravesse a ponte e chegue ao cais dos dirigíveis':'Embarque no cargueiro, no fim do cais',
   e:{A:{t:'saida',w:.9,h:2.6,dx:1.8,dz:.4,f:()=>H5n.volta()},1:{t:'gatilho',id:'c5in',w:1,h:12,f:()=>H5n.entra()},2:NB(4,{nome:'Ilda, afinadora de sinos',f:()=>H5n.ilda()}),3:NB(7,{nome:'Dona Amália, pão de ló',f:()=>H5n.amalia()}),4:NA3(6,{nome:'Cobrador da Companhia',f:()=>H5n.cobrador()}),5:NA(7,{nome:'Menino do cata-vento',f:()=>H5n.menino()}),6:NA3(5,{nome:'Estivador do céu',f:()=>H5n.estiva()}),9:NA(3,{nome:'Mercador',flip:1,f:()=>H5n.loja()}),
     7:NB(2,{nome:'Zinha das docas',f:()=>H5n.zinha()}),0:NB(3,{nome:'Monge da vassoura',f:()=>H5n.monge()}),8:{t:'gatilho',id:'n5aur',w:1,h:7,f:()=>H5n.aureli()},F:{t:'fogo',dz:1.3},K:{t:'bau',id:'u1',estil:70},N:{t:'bau',id:'u2',runa:'pressa'},S:{t:'saida',w:1.6,h:.9,dz:-1.6,f:()=>H5n.embarca()}},
   monta(m,C){Cena.casa3d(m,8.8,7.75,8.2,'nexovar');lampada(8.8,9,{y:1.8});
     Cena.nivel(1.4,k=>{Cena.casa3d(k,21.4,7.75,8,'nexovar',{flip:1,cor:0xffe8d0});Cena.casa3d(k,32.4,7.75,7.6,'nexovar',{cor:0xe8f0ff});Cena.casa3d(k,46.8,7.75,8.2,'nexovar',{cor:0xffe0e0});Cena.casa3d(k,58.8,7.75,8,'nexovar',{flip:1});for(const x of[19,27.4,36.2,42.2,53,63.6])Cena.poste(k,x,8.4,{flip:x>30});for(const x of[21.4,32.4,46.8,58.8])lampada(x,9,{y:1.8});
       Cena.banca3(k,25.8,8.1,1.7);for(const[x,z,s]of[[43.2,8.6,1],[43.9,8.4,.9],[52.2,8.5,1.05],[63.4,13.6,1],[62.7,13.9,.9]])Cena.barril(k,x,z,s);for(const[x,y,z]of[[49.5,0,8.6],[50.5,0,8.6],[50,.92,8.6],[63.4,0,11.6]])Cena.caixote(k,x,y,z)});
     const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};for(const[x,z]of[[43.2,8.6],[52.2,8.5],[63.4,13.6],[62.7,13.6],[49.5,8.6],[50.5,8.6],[63.4,11.6],[25.8,8.1],[19,8.4],[27.4,8.4],[36.2,8.4],[42.2,8.4],[53,8.4],[63.6,8.4]])oc(x,z);
     for(const[x,z,s]of[[8.4,18.4,1],[9.3,18.6,.95],[22.5,18.4,1.1]])Cena.barril(m,x,z,s);Cena.caixote(m,33.5,0,18.5);Cena.caixote(m,34.5,0,18.5);Cena.caixote(m,34,.92,18.5);
     // canos de vapor na mureta, com valvulas e engrenagens que giram
     for(const[a,b]of[[16.4,19.6],[22.4,30.6],[33.4,36.6]]){P3.tubo(m,'t_latao',[a,.95,10.34],[b,.95,10.34],.16,{N:8,rep:1});P3.tubo(m,'t_latao',[a,.5,10.3],[b,.5,10.3],.1,{N:8,rep:1});for(let x=a+.5;x<b;x+=1.6)P3.tubo(m,'t_latao',[x-.09,.95,10.34],[x+.09,.95,10.34],.22,{N:8});for(const x of[a,b])P3.tubo(m,'t_latao',[x,0,10.34],[x,1.05,10.34],.16,{N:8})}
     for(const[x,r,v]of[[24.6,.6,.7],[25.62,.42,-1],[28.6,.55,-.6],[34.8,.5,.8],[17.8,.5,-.8]])Cena.engrenagem(x,.72,10.62,r,{v});
     for(const x of[18.8,27.2,35.6])Gfx.anim.push(((k)=>dt=>{k-=dt;if(k<0){k=2.4+Math.random()*2;Som.toca&&Math.abs(Campo.eu?Campo.eu.x-x:99)<6&&Som.toca('vento',{vol:.1,tom:1.7});for(let i=0;i<12;i++)Gfx.p({x:x+rnd(-.1,.1),y:1.1+i*.03,z:10.5,vx:rnd(-.3,.3),vy:rnd(1,2.6),s:.24,s1:.9,cor:0xf4ecf0,a:.4,vida:rnd(.7,1.3),tipo:'fumaca',normal:1})}})(Math.random()*3));
     // a cidade de baixo e os navios
     Cena.nivel(-6.5,k=>{Cena.casa3d(k,5,27,6.6,'nexovar',{cor:0xd8c0d8});Cena.casa3d(k,15,29.4,6,'nexovar',{flip:1,cor:0xc8b8d8});Cena.casa3d(k,26.5,27.6,7,'nexovar',{cor:0xd8c0d0});Cena.casa3d(k,38.5,24.6,6.4,'nexovar',{flip:1,cor:0xc8b8d8});Cena.casa3d(k,53,27,6.6,'nexovar',{cor:0xd8c0d8})},{semLuz:1});
     Cena.nave3(m,53,.9,17.6,7.6);Cena.nave3(m,41,-1.4,18.8,5.4,{flip:1});Cena.nave3(m,30,3.4,-3.6,9,{flip:1});Cena.nave3(m,62,2.6,-4.6,8);Cena.anel3(39,1.4,8.6,2.2,{w:.16,yaw:1.25});
     for(const x of[37.05,40.95])for(const z of[12.04,14.96])m.caixa('t_latao',x,(x>39?1.4:0),z,.22,1.3,.22,{s:.8,costas:1})}},
  ceu:{nome:'Docas do Céu',sub:'Nexovar, porto da Companhia',musica:'neve',chao:{a:'t_conves',b:'t_latao'},fora:'o',vazioFora:1,nuvens:NUVEM,ini:'A',passo:'pedra',seco:1,palco:'nexovar',lim:[8,54.5,5,28],g:GRADES.ceu,
   alto:[[1,14,13,21,0],[20,12,32,22,.9],[20,2,31,8,2.8],[32,16,38,18,.9,1.7,'x',1],[38,12,49,23,1.7],[49,14,52,18,1.7],[52,10,59,21,1.7],[24,26,32,32,-.6],[38,26,51,32,.5],[4,26,15,32,-1]],piso:{a:'t_latao',t:{';':'t_conves'},parede:'t_latao',base:'t_tijolo',bcor:0xb0a0c0,cor:0x98a4cc,s:.34,fundo:2.2,},
   gondolas:[[1,[13,15],[18,15],0,.9],[2,[26,22],[26,24],.9,-.6],[3,[28,10],[28,8],.9,2.8],[4,[43,23],[43,25],1.7,.5,2,1],[5,[7,21],[7,24],0,-1]],vaos:[[58,16,1,0,3],[1,16,-1,0,2]],
   obj:()=>!Campo.aberto('a')?'Chame as gôndolas e puxe as duas alavancas do portão':!F('v5E')?'O portão abriu. Cuidado com o barulho lá na frente':'Embarque na Palma Aberta',
   abriu:{a:function*(){yield* D('claudia','As duas alavancas ficam em pontas opostas. Que lugar mal planejado!',{e:'severa'});yield* Q('Prrrf.')}},
   e:{A:{t:'saida',w:1,h:2.4,dx:1.6,dz:.3,para:'nexovar',em:[58.9,17.4]},1:{t:'gatilho',id:'v5in',w:1,h:7,f:()=>H5n.docas()},2:{t:'luta',luta:'e2',id:'v2'},3:{t:'luta',luta:'e3',id:'v3'},4:{t:'luta',luta:'e4',id:'v4'},5:{t:'luta',luta:'e5',id:'v5'},6:{t:'luta',luta:'e6',id:'v6'},E:{t:'luta',luta:'eE',id:'v5E',vista:4.6,antes:()=>H5n.rex(),depois:()=>H5n.rex2()},F:{t:'fogo',dz:1.3},
     a:{t:'chama',g:1},b:{t:'chama',g:1},c:{t:'chama',g:2},d:{t:'chama',g:2},h:{t:'chama',g:3},j:{t:'chama',g:3},n:{t:'chama',g:4},q:{t:'chama',g:4},k:{t:'chama',g:5},s:{t:'chama',g:5},l:{t:'alavanca',g:'a'},V:{t:'alavanca',g:'a'},e:{t:'geiser',per:2.8,liga:1.1,vapor:1,cor:0xf0e8f0},G:{t:'grade',g:'a',v:1},
     K:{t:'bau',id:'u3',arma:'cap5'},M:{t:'bau',id:'u4',arma:'luv5'},N:{t:'bau',id:'u5',estil:90},S:{t:'saida',w:1,h:3,para:'palma',em:'A'}},
   monta(m,C){C.M.gondolas.forEach(([g,A,B,ya,yb,w,h])=>C.poeEnt({t:'gondola',g,A,B,ya,yb,w:w||2,h:h||2},A[0]+.5,A[1]+.5,'gd'+g));Cena.portoes(C);
     // o cargueiro que trouxe o grupo, encostado na entrada, com a prancha
     Cena.nau(-1.5,0,17,6.4,'lancha',{giro:Math.PI/2,balanca:.03});for(let i=0;i<4;i++)m.caixa('t_tabua',-.62+i*.44,-.03,17,.4,.1,1.5,{s:.9,costas:1,cor:i%2?0xffe0b0:0xf0c890});
     // cabos das gondolas
     for(const[a,b]of[[[14,4.2,16],[19,4.2,16]],[[27,3.4,22],[27,3.4,26]],[[29,5.4,8],[29,5.4,12]],[[44,4,23],[44,4,26]],[[8,2.6,21],[8,2.6,26]]])P3.tubo(m,'t_latao',a,b,.05,{N:5});
     Cena.nivel(.9,k=>{Cena.barril(k,20.5,12.5,1);Cena.caixote(k,31.5,0,21.5)});Cena.nivel(1.7,k=>{Cena.caixote(k,38.5,0,12.5);Cena.caixote(k,48.5,0,12.5);Cena.caixote(k,48.5,.92,12.5);for(const[x,z]of[[52.5,10.6],[58.5,10.6]])Cena.poste(k,x,z,{flip:x>55});Cena.poste(k,39.6,21.6)});Cena.nivel(2.8,k=>{Cena.barril(k,20.5,2.6,1)});Cena.nivel(-.6,k=>Cena.barril(k,24.5,31.4,1));Cena.nivel(.5,k=>{Cena.barril(k,38.5,31.4,1.1);Cena.poste(k,49.6,26.6,{flip:1})});Cena.nivel(-1,k=>Cena.caixote(k,13.5,0,31.4));Cena.caixote(m,2.5,0,14.5);
     for(const[x,z]of[[39.6,21.6],[52.5,10.6],[58.5,10.6],[49.6,26.6]])C.L[Math.floor(z)][Math.floor(x)]='H';
     const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};for(const[y,L]of[[0,[[10.5,19.5,1],[2.5,18.5,0]]],[.9,[[22.5,19.5,1],[30.5,15.4,0],[23.5,12.6,0]]],[2.8,[[23.6,6.4,0]]],[1.7,[[47.4,20.4,0],[40.4,18.6,0],[54.6,18.6,0]]],[-.6,[[30.4,27.4,0]]],[.5,[[44.4,30.5,0],[39.4,27.4,0]]],[-1,[[10.4,28.4,0],[9.4,28.4,0]]]])Cena.nivel(y,k=>{for(const[x,z,g]of L){if(g)Cena.guindaste3(k,x,z,{flip:x<20});else hash(x,z)>.45?Cena.caixote(k,x,0,z):Cena.barril(k,x,z,1.1);oc(x,z)}});
     // canos de vapor na beira
     for(const[a,b,z,y]of[[2,12,14.12,0],[21,27.6,12.12,.9],[30.4,31,12.12,.9],[39,48,12.12,1.7],[53,58,10.12,1.7],[24.4,25.6,26.12,-.6],[28.4,31.4,26.12,-.6]]){for(const x of[a,b])P3.tubo(m,'t_latao',[x,y+.46,z],[x,y-.05,z],.15,{N:8,rep:1,o:{cor:0xe0b890}});P3.tubo(m,'t_latao',[a,y+.34,z],[b,y+.34,z],.14,{N:8,rep:1,o:{cor:0xf0c8a0}});for(let x=a+.6;x<b;x+=1.8)P3.tubo(m,'t_latao',[x-.08,y+.34,z],[x+.08,y+.34,z],.2,{N:8})}
     // o que segura as plataformas: pilares de ferro, canos e engrenagens
     for(const[x,z,y]of[[3,20,0],[11,20,0],[22,21,.9],[30,21,.9],[40,22,1.7],[47,22,1.7],[54,20,1.7],[57,20,1.7],[26,31,-.6],[40,31,.5],[49,31,.5],[6,31,-1],[12,31,-1]]){P3.tubo(m,'t_latao',[x,y-9,z+.7],[x,y-1.4,z+.7],.34,{N:8,rep:1.4,o:{cor:0xc0a0a8}})}for(const[x,y,z,r,v]of[[7,-1.2,21.24,.8,.5],[26,-.4,22.3,.9,-.5],[44,.3,23.24,.9,.5],[55.5,.4,21.24,.8,-.6],[44.5,-.8,32.24,.9,.4]])Cena.engrenagem(x,y,z,r,{v});
     pranchaPalma(m);Cena.nave3(m,14,-3.6,9,8);Cena.nave3(m,52,-3.4,29,7,{flip:1});Cena.nave3(m,40,2.4,4.4,10,{flip:1})}},
  palma:{nome:'A Palma Aberta',sub:'O mosteiro que nunca pousa',musica:'bosque',chao:{a:'t_conves',b:'t_latao'},fora:'o',vazioFora:1,nuvens:Object.assign({},NUVEM,{a:0x3c2c60,b:0xa85c80,c:0xffc8a8}),ini:'A',passo:'pedra',palco:'conves',lim:[9,42,6,12],g:GRADES.palma,
   alto:[[2,3,8,14,1],[8,6,10,11,1,0,'x'],[35,6,37,11,0,.9,'x'],[37,2,49,15,.9]],piso:{a:'t_conves',parede:'t_conves',base:'t_tabua',bcor:0xc09888,cor:0xe0c4b8,s:.36,fundo:3},
   obj:()=>F('eBf')?'':'Vento de frente: segure-se atrás dos mastros',vento:{dir:[-1,0],per:5.6,sopro:1.8,f:5.6,zona:[10,35,3,15],cor:0xf0dcff,tipo:'risco'},
   e:{A:{t:'saida',w:.9,h:2.4,dx:1.7,dz:.4,para:'ceu',em:[56.4,17.4]},1:{t:'gatilho',id:'p5in',w:1,h:12,f:()=>H5n.conves()},2:{t:'luta',luta:'e2',id:'p2'},3:{t:'luta',luta:'e4',id:'p3'},F:{t:'fogo',dz:1.2},K:{t:'bau',id:'u6',arma:'pei5'},X:{t:'gatilho',id:'eB_',w:1.4,h:12,f:()=>H5n.seraviel()}},
   monta(m,C){for(const[x,z]of[[14.5,7],[20.5,11],[26.5,6],[31.5,10]])Cena.mastro3(m,x,z,5.4);for(const[x,z]of[[8.5,4.5],[8.5,5.5],[8.5,11.5],[8.5,12.5],[36.5,4.5],[36.5,5.5],[36.5,11.5],[36.5,12.5]])hash(x,z)>.5?Cena.caixote(m,x,0,z):Cena.barril(m,x,z,1.15);
     Cena.nivel(1,k=>{for(const z of[4.6,12.4])Cena.poste(k,3.6,z);k.caixa('t_tabua',5.6,0,4.4,.3,.9,.3,{s:.8});});Cena.nivel(.9,k=>{for(const z of[5.2,11.8])Cena.lanternaP(k,39.6,z,1.7,{cor:0xd8a0ff});k.caixa('t_marmore',43.4,0,8.5,2.2,.16,2.6,{s:.6});k.caixa('t_conves',43.6,.16,8.5,1.4,.14,1.8,{s:.6})});for(const[x,z]of[[3.6,4.6],[3.6,12.4],[39.6,5.2],[39.6,11.8]])C.L[Math.floor(z)][Math.floor(x)]='H';
     {const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};
       for(const[x,z]of[[17.5,8.5],[29.5,7.5],[23.5,9.5]]){Cena.escotilha3(m,x,z)}for(const[x,z,r]of[[12.5,4.5,.34],[22.5,4.4,.38],[33.5,12.6,.34],[18.4,12.6,.3]]){Cena.corda3(m,x,z,r);oc(x,z)}
       for(const[x,u]of[[16.5,1],[24.5,1],[30.5,1]]){Cena.canhao3(m,x,3.9,{cima:1});oc(x,3.5)}for(const x of[12.5,21.5,28.5]){Cena.canhao3(m,x,13);oc(x,13)}
       for(const[x,z,s]of[[10.6,3.6,1.1],[11.4,3.5,1],[34.4,3.6,1.1],[24.6,13.4,1.05],[25.4,13.3,1]]){Cena.barril(m,x,z,s);oc(x,z)}for(const[x,y,z]of[[15.5,0,13.4],[14.5,0,13.4],[15,.92,13.4],[33.5,0,3.5],[27.5,0,3.5],[27.5,0,4.5]]){Cena.caixote(m,x,y,z);if(!y)oc(x,z)}
       // cabos dos mastros ate a amurada, velas abertas atras do conves e bandeiras
       for(const[x,z]of[[14.5,7],[20.5,11],[26.5,6],[31.5,10]])for(const s of[-1,1]){Cena.cabo3(m,[x,5,z],[x+s*2.2,.75,2.95],.25)}for(const x of[17.4,29])Cena.vela3(m,x,2.3,1.5,3.2,4.4);Cena.vela3(m,40.5,2.2,2.2,2.8,3.6);
       // sombra do balao passando devagar
       const sb=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({color:0x180a28,transparent:true,opacity:.26,depthWrite:false}));sb.rotation.x=-Math.PI/2;sb.scale.set(9,3.4,1);sb.renderOrder=1;Gfx.scene.add(sb);Gfx.anim.push((dt,t)=>sb.position.set(22+Math.sin(t*.12)*3,.03,8.4+Math.sin(t*.19)*.7))}
     Cena.anel3(49,1.2,7.6,4.6,{w:.22,yaw:1.1});Cena.anel3(1.2,1,7.4,4,{w:.2,yaw:-1.1});Cena.nave3(m,6,-6,24,8);Cena.nave3(m,40,-4,-4,8,{flip:1})}},
});
// de cima da gondola, o mesmo botao parte
{const p0=Campo.perto,g0=Campo;Campo.perto=function(){const r=p0.call(this);if(r)return r;const u=this.eu,g=u&&this.ents.find(e=>e.t==='gondola'&&!e.mov&&u.x>e.m.position.x&&u.x<e.m.position.x+e.w&&u.z>e.m.position.z&&u.z<e.m.position.z+e.h);return g?{t:'parte',x:u.x,z:u.z,r:.4,mec:{rot:'Partir',usa:function*(){yield* Campo.viajaGd(g)}}}:null}}
