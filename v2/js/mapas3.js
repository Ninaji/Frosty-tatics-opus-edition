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
