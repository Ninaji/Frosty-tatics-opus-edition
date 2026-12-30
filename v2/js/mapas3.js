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
   abriu:{a:function*(){yield* D('claudia','Isso foi o Conselho que pensou, viu? Eu só empurrei.',{e:'altiva'});yield* D('frosty','A passagem à frente é estreita, e ele escuta tudo dali. Quando uivar, ninguém se mexe.',{e:'seria'})}},
   e:{A:{t:'saida',w:.9,h:2.6,dx:1.8,dz:.4,f:()=>H3n.volta()},1:{t:'gatilho',id:'c3in',w:1,h:12,f:()=>H3n.entra()},4:NA(4,{nome:'Cinzel-Antigo',f:()=>H3n.cinzel()}),2:{t:'luta',luta:'c1',id:'c1'},3:{t:'luta',luta:'c2',id:'c2'},5:{t:'luta',luta:'c4',id:'c4'},6:{t:'luta',luta:'c3',id:'c3'},7:{t:'luta',luta:'c5',id:'c5'},
     8:{t:'gatilho',id:'cM',w:3,h:1,f:()=>H3n.colosso()},E:{t:'luta',luta:'cE',id:'cE',vista:5.5,antes:()=>H3n.yeti(),depois:()=>H3n.yeti2()},F:{t:'fogo',dz:1.3},H:{t:'fogo',dz:-1.3},m:{t:'muro',auto:1},K:{t:'bau',id:'k1',runa:'neve'},J:{t:'bau',id:'k2',estil:55},M:{t:'bau',id:'k3',arma:'cap3'},N:{t:'bau',id:'k4',arma:'luv3'},O:{t:'bau',id:'k5',pocao:1},
     x:{t:'caixa'},y:{t:'caixa'},u:{t:'placa',g:'a'},v:{t:'placa',g:'a'},G:{t:'grade',g:'a',v:1},q:{t:'repoe'},g:{t:'obj',acao:'Ler',r:.4,f:()=>H3n.placa()},X:{t:'saida',w:2.6,h:.9,dz:1.6,para:'marca',em:'A'}},
   sob:{x:'.',y:'.',J:'i'},monta(m){Cena.planta(m,'s',37.5,0,28.6,{e:.8});for(const[x,z]of[[8.4,4.6],[11.6,4.6]])Cena.tocha(x,z,{cor:0x90d0ff})}},
  marca:{nome:'A Marca do Lobo',sub:'Aqui a montanha escuta',musica:'neve',chao:{a:'t_neve',b:'t_rocha',cor:0xb8c8f0},clima:'neve',ini:'A',po:0xf0f6ff,rocha:'t_rocha',rtopo:'t_neve',rh:2.8,palco:'montanha',lim:[9,17,5,14],g:GRADES.marca,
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
   abriu:{a:function*(){yield* D('baleia','A cobra de pedra acendeu! Ela está sorrindo!',{e:'radiante'});yield* D('claudia','Cobra de pedra não sorri. ...O Conselho discorda.',{e:'bico'})}},
   e:{A:{t:'saida',w:.9,h:2.4,dx:1.8,dz:.3,f:()=>H4n.volta()},1:{t:'gatilho',id:'c4in',w:1,h:12,f:()=>H4n.entra()},2:NB(0,{nome:'Sahra, guia nagã',f:()=>H4n.sahra()}),4:NB(1,{nome:'Boro, barqueiro',f:()=>H4n.boro()}),3:NA(3,{nome:'Mercador',f:()=>H4n.loja()}),
     5:{t:'luta',luta:'d1',id:'nd1'},6:{t:'luta',luta:'d3',id:'nd3'},7:{t:'luta',luta:'d2',id:'nd2'},F:{t:'fogo',dz:1.3},m:{t:'gatilho',id:'dleito',w:1,h:15,dz:7,f:()=>H4n.leito()},K:{t:'bau',id:'q1',runa:'sede'},N:{t:'bau',id:'q2',arma:'cap4'},
     c:{t:'foco',d:[1,0],g:'a'},d:{t:'espelho',q:1},i:{t:'idolo',g:'a'},G:{t:'grade',g:'a',v:1},S:{t:'saida',w:1,h:2.2,dz:.5,para:'santuario',em:'A'}},
   monta(m,C){Cena.casa3d(m,7.1,7.75,5.6,'naga');Cena.casa3d(m,13.7,7.75,5.6,'naga',{flip:1,cor:0xffe4d0});lampada(7,9,{y:1.8});lampada(13.7,9,{y:1.8});const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};for(const[x,z,h]of[[3.3,10.4,3.6],[18.6,9.2,3.2],[3.5,20.6,3.7],[19.5,20.4,3.4],[46.4,6.2,3.3],[56.6,6.1,3.5],[22.8,9.4,3]]){Cena.planta(m,'y',x,0,z,{h});oc(x,z)}
     // o leito: marcas de vento, dunas, ruina e o que sobrou do leviata
     for(let i=0;i<46;i++){const x=4+hash(i,3)*54,z=8.6+hash(i,9)*15;if(C.t(x,z)==='.'&&C.t(x-1.4,z)==='.'&&C.t(x+1.4,z)==='.')Cena.marcaVento(m,x,z,1.8+hash(i,5)*2.2)}
     for(const[x,z,l,h]of[[9,22.9,4,.6],[14.6,20.8,3,.42],[23.6,21.4,3.4,.55],[24.4,16.8,2.4,.36],[36.4,19.9,3.6,.5],[30.4,10.7,2.6,.4],[44.6,20.5,3,.5],[51.6,22.6,4,.6],[47.6,10.4,2.6,.4],[22.5,11.4,2.2,.34]]){Cena.duna3(m,x,z,l,h);for(let k=-l*.36;k<=l*.36;k+=.8)oc(x+k,z)}
     for(const[x,z,s]of[[32.5,17.4,.9],[34.9,17.9,1],[38.4,18.3,.9]]){Cena.vertebra(m,x,z,s);oc(x,z)}Cena.cranio3(m,43.6,10.4,1.05);for(const x of[41.6,42.5,43.5,44.4])oc(x,10.4);
     Cena.colunaCaida(m,50.6,20.6,2.6,.25);for(const x of[49.8,50.6,51.4])oc(x,20.6);Cena.colunaCaida(m,8.6,20.5,2.2,-.3);oc(8,20.6);oc(9,20.4);for(const[x,z,h,q]of[[48.4,6.3,2.4,.55],[50.8,6.2,3,0],[53.2,6.3,2.6,.7],[15.6,17.6,2.6,.45]]){Cena.pilar3(m,x,z,h,{q});oc(x,z)}
     Cena.cristais([[22.4,-.1,20.2,.9,.2,0x9af0e0],[22.9,-.1,20.4,.5,-.3,0xc8fff0],[45.6,-.1,17.6,1.1,-.15,0x9af0e0],[46.1,-.1,17.9,.6,.3,0xe0fff8],[57.4,-.1,22.4,1,.1,0x9af0e0],[56.8,-.1,22.7,.5,-.3,0xc8fff0]]);oc(22.5,20.3);oc(45.7,17.7);oc(57.2,22.5);
     for(let i=0;i<6;i++){const x=28.5+i*2.5;Cena.costela3(m,x,8.4,3.6-Math.abs(i-2.5)*.25,1);Cena.costela3(m,x+.5,22.4,2.6-Math.abs(i-2.5)*.2,-1);C.L[8][Math.floor(x)]='H';C.L[22][Math.floor(x+.5)]='H'}
     for(const[x,z,s,c]of[[10.4,8.4,1.2,0xc87848],[10.9,8.8,.9,0x9ab0c0],[16.9,8.5,1.1,0xd89858],[4.2,8.5,1,0xb06848]])Cena.jarro3(m,x,z,s,c);for(const z of[11.6,16.4])Cena.pilar3(m,58.4,z,2.8,{q:z>14?.7:0})}},
  santuario:{nome:'Santuário das Escamas Falsas',sub:'Deserto das Nagas',musica:'bosque',chao:{a:'t_arenito',b:'t_marmore',cor:0xb09488},ini:'A',passo:'pedra',reta:1,seco:1,rocha:'t_arenito',rtopo:'t_areia',rcor:0xc89c84,rh:2.8,palco:'deserto',g:GRADES.santuario,
   obj:()=>!Campo.aberto('a')?'Sala da luz, a oeste: acenda os dois ídolos':!Campo.aberto('b')?'Sala partida, a leste: ache a alavanca':!F('ndE')?'Passe pelo guarda':'Suba até o trono',
   abriu:{a:function*(){yield* D('frosty','Dois ídolos, uma grade. Falta a outra.',{e:'seria'})},b:function*(){yield* D('claudia','Eu ouvi pedra se mexendo e NÃO gostei.',{e:'protesto'});yield* Q('Prrrf.')}},
   e:{A:{t:'saida',w:2,h:.8,dx:.5,dz:-1.3,para:'areia',em:[57.5,14]},1:{t:'gatilho',id:'dsant',w:10,h:1,f:()=>H4n.santuario()},2:{t:'luta',luta:'d4',id:'nd4'},3:{t:'luta',luta:'d5',id:'nd5'},4:{t:'luta',luta:'d6',id:'nd6'},5:{t:'luta',luta:'d3',id:'nd3b'},E:{t:'luta',luta:'dE',id:'ndE',vista:4.5,antes:()=>H4n.idolo(),depois:()=>H4n.idolo2()},F:{t:'fogo',dz:-1.2},
     c:{t:'foco',d:[1,0],g:'a'},d:{t:'espelho'},i:{t:'idolo',g:'a'},x:{t:'caixa'},q:{t:'repoe'},G:{t:'grade',g:'a'},B:{t:'grade',g:'b'},l:{t:'alavanca',g:'b'},t:{t:'portal',par:1,cor:0xffc060},K:{t:'bau',id:'q3',arma:'pei4'},N:{t:'bau',id:'q4',runa:'gume'},M:{t:'bau',id:'q5',estil:80},X:{t:'saida',w:2,h:.9,para:'trono4',em:'A'}},
   monta(m,C){for(const[x,z]of[[25.5,15.5],[25.5,21.5],[32.5,15.5],[32.5,21.5]]);for(const z of[4.4,7.4,10.4])for(const x of[23.6,34.4]){Cena.pilar3(m,x,z,2.9);C.L[Math.floor(z)][Math.floor(x)]='H'}for(const[x,z]of[[24.6,25],[33.4,25],[4.7,12.7],[21.3,28.7],[36.7,28.7],[51.3,14.7]]){Cena.pilar3(m,x,z,2.7);C.L[Math.floor(z)][Math.floor(x)]='H'}
     for(const[x,z]of[[26.6,14.3],[31.4,14.3],[26.6,20.3],[31.4,20.3],[5,13.1],[20.6,12.5],[37,14.4],[42.4,14.4],[44.6,14.4],[27.2,3.3],[30.8,3.3]])Cena.tocha(x,z,{flip:x>29&&x<34||x===42.4});for(const[x,z,s]of[[36.6,21.4,1.1],[36.7,22,.9],[4.6,17.2,1.2],[4.5,17.9,.9],[51.2,19.4,1.1],[34.3,6,1]])Cena.jarro3(m,x,z,s)}},
  trono4:{nome:'O Trono sem Nome',sub:'Santuário das Escamas Falsas',musica:'bosque',chao:{a:'t_marmore',b:'t_arenito',cor:0xc4a4a0},ini:'A',passo:'pedra',reta:1,rocha:'t_arenito',rtopo:'t_arenito',rcor:0xb88878,rh:3.4,palco:'deserto',lim:[9,15,6,13],g:GRADES.trono4,
   e:{A:{t:'saida',w:2.4,h:.8,dz:-1.5,para:'santuario',em:[29,4.2]},X:{t:'gatilho',id:'dB_',w:18,h:1,f:()=>H4n.granveyra()}},
   monta(m){for(const x of[5.5,18.5])for(const z of[4.6,8.6,12.6]){Cena.pilar3(m,x,z,3.3,{r:.36});Cena.tocha(x+(x<9?1:-1),z-.2,{flip:x>9})}m.caixa('t_marmore',12,0,4.4,4.4,.18,2,{s:.6});m.caixa('t_marmore',12,.18,4.2,3.2,.18,1.5,{s:.6});m.caixa('t_arenito',12,.36,3.9,1.3,.5,.8,{s:.7});m.caixa('t_arenito',12,.36,3.5,1.5,2.1,.26,{s:.7});for(const f of[-1,1])m.caixa('t_arenito',12+f*.68,.36,3.95,.2,.85,.8,{s:.7});lampada(12,5.4,{y:2,f:1,r:8})}},
});
