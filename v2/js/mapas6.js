// Mapas do capitulo 6: as Camaras de Eco, embaixo de Vaurin, e a beira, a arena de chao estrelado. As plantas estao em grades6.js.
Object.assign(LUZES,{
  camaras:{fundo:0x0c2c40,neb:0x144858,ceu:0xa0e0e0,chao:0x203858,amb:.7,sol:0xd8fff4,solF:.5,dir:[4,12,5],n0:18,n1:35,tinta:[.98,1.02,1.03],sombra:[0,.025,.06]},
  beira:{fundo:0x140c38,neb:0x2a1656,ceu:0xc8b0ff,chao:0x30206c,amb:.78,sol:0xe8c8ff,solF:.6,dir:[-4,12,6],n0:22,n1:44,tinta:[1.01,.98,1.06],sombra:[.02,0,.08]},
});
Object.assign(PALCOS,{
  // a luta com o dragao: laje partida, e o chao estrelado entrando pelas fendas
  beira:{ceu:'c_instante',chao:{a:'t_branco',b:'t_vaurin',cor:0x62588e},luz:{fundo:0x1c0e48,neb:0x2c1860,ceu:0xd4ccf4,chao:0x3c3070,amb:.74,sol:0xfff4f0,solF:.46,dir:[-3,12,6],n0:18,n1:52,tinta:[1.01,.98,1.06],sombra:[.02,0,.09]},ruina:1,est:'r',brilhoR:.3,clima:'cinza',vazio:2},
  vigia:{ceu:'c_instante',chao:{a:'t_branco',b:'t_vaurin',cor:0x8478b8},luz:{fundo:0x1c0e48,neb:0x321a6c,ceu:0xd4ccf4,chao:0x3c3070,amb:.62,sol:0xfff0ea,solF:.3,dir:[-3,12,6],n0:24,n1:60,tinta:[1.01,.98,1.06],sombra:[.02,0,.09]},clima:'cinza',vazio:3},
});
Object.assign(MAPAS,{
  camaras:{nome:'Câmaras de Eco',sub:'Embaixo de Vaurin, onde todo som se repete',musica:'vaurin',est:'r',chao:{a:'t_vaurin',b:'t_calcada',cor:0xb8ccd4},rocha:'t_vaurin',rtopo:'t_vaurin',rh:2.3,cristais:1,clima:'motas',ini:'A',passo:'pedra',palco:'vaurin',g:GRADES.camaras,
    obj:()=>!Campo.aberto('a')?'Duas placas e uma pessoa só. Use o cristal que grava passos':!F('f6sin')?'Suba e repita a melodia dos três cristais':!Campo.aberto('b')?'Três placas: a caixa, o eco e você':!F('fMf')?'Siga até a Câmara Mãe':'Saia para a beira',
    abriu:{a:function*(){yield* D('baleia','A Frosty de luz ajudou a Frosty-senpai! Eu quero uma Baleia de luz também!',{e:'radiante'});yield* D('claudia','Duas Baleias? E quem ia lavar tanta louça quebrada?',{e:'bico'})},b:function*(){yield* D('frosty','Funcionou. A caixa ficou em uma placa, e o eco em outra.',{e:'seria'})}},
    e:{A:{t:'saida',w:.9,h:2.4,dx:1.6,dz:.4,f:()=>H6n.volta()},1:{t:'gatilho',id:'f6in',w:1,h:12,f:()=>H6n.entra()},3:NA(3,{nome:'Mercador',f:()=>H6n.loja()}),F:{t:'fogo',dz:1.3},
      e:{t:'eco',dur:7,fica:9},u:{t:'placa',g:'a'},v:{t:'placa',g:'a'},G:{t:'grade',g:'a',v:1},
      5:{t:'luta',luta:'f1',id:'f61'},6:{t:'luta',luta:'f3',id:'f63'},7:{t:'luta',luta:'f4',id:'f64'},9:{t:'luta',luta:'f2',id:'f62'},E:{t:'luta',luta:'fE',id:'f6E',vista:4.4,antes:()=>H6n.olho(),depois:()=>H6n.olho2()},
      a:{t:'sino',cor:0x60d8ff,f:()=>H6n.sino(0)},b:{t:'sino',cor:0xffd060,f:()=>H6n.sino(1)},c:{t:'sino',cor:0xc070ff,f:()=>H6n.sino(2)},s:{t:'npc',heroi:'frosty',eco:1,nome:'Eco',f:()=>H6n.eco()},P:{t:'porta',r:.62,se:()=>!F('f6sin')},
      x:{t:'caixa'},i:{t:'placa',g:'b'},j:{t:'placa',g:'b'},k:{t:'placa',g:'b'},q:{t:'repoe'},H:{t:'grade',g:'b',v:1},8:{t:'gatilho',id:'fM_',w:9,h:1,f:()=>H6n.arauto()},
      K:{t:'bau',id:'w1',runa:'eco'},N:{t:'bau',id:'w2',arma:'pei6'},J:{t:'bau',id:'w3',runa:'estilhaco'},M:{t:'bau',id:'w4',estil:120},X:{t:'saida',w:2,h:.9,dz:1.4,para:'beira',em:'A'}},
    sob:{},
    monta(m,C){const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};
      for(const x of[5.5,11.5])Cena.arco(m,x,28.3,4.7,{flip:x>8});Cena.arco(m,24.5,28.2,4.6);Cena.arco(m,39,24.3,4.6,{flip:1});Cena.arco(m,49.5,24.3,4.6);Cena.arco(m,40.5,6.3,4.8);Cena.arco(m,50,6.3,4.8,{flip:1});Cena.arco(m,24.5,6.3,4.8);Cena.arco(m,7.5,6.3,4.6,{flip:1});
      for(const[x,z,h]of[[36.6,8.4,3],[54.4,8.4,3.2],[36.6,16.4,2.6],[54.4,18.4,2.8],[17.6,9.5,2.8],[30.4,19.4,2.6],[3.6,15.4,3],[12.4,8.6,3.1],[29.5,29.4,2.8],[59.6,31.4,2.6],[63.4,34.4,2.6]])if(C.t(x,z)==='.'){Cena.coluna(m,x,z,h,{quebrada:hash(x,z)>.55,flip:hash(z,x)>.5});oc(x,z)}
      const L=[];for(const[x,z,n]of[[3.4,29.4,3],[14.6,37.2,3],[30.6,38.4,3],[36.5,30.4,2],[55.4,25.4,3],[55.5,37.4,3],[37.4,20.4,3],[54.5,12.4,2],[18.4,17.6,3],[31.4,16.5,2],[3.5,19.5,3],[12.4,17.4,2],[59.5,28.5,2]])if(C.t(x,z)==='.'){for(let k=0;k<n;k++)L.push([x+(hash(x,k)-.5)*.7,-.1,z+(hash(z,k)-.5)*.5,.5+hash(x+k,z)*1.1,(hash(k,x)-.5)*.7,[0xc0fff0,0xc8b8ff,0xffffff][k%3]]);oc(x,z)}Cena.cristais(L);
      for(const[x,z,c]of[[8,31,0x70ffe0],[24,32,0x80e0ff],[45,30,0x90c0ff],[45.5,14,0xb090ff],[24,12,0x70ffe0],[8,12,0xc090ff],[61,31,0xc080ff]])Cena.luzes.push({x,y:1.7,z,cor:c,f:.85,r:8});
      for(const[x,z]of[[37.4,24.6],[41.6,24.6],[48.4,24.6],[52.6,24.6]])Cena.tocha(x,z,{cor:0x80ffe8,flip:x>45})}},
  beira:{nome:'A Beira do Paradoxo',sub:'Vaurin, na beira do buraco no tempo',musica:'instante',est:'r',chao:{a:'t_branco',b:'t_vaurin',cor:0x8c80c0},vazioFora:1,fora:'o',clima:'cinza',ini:'A',passo:'pedra',palco:'beira',lim:[8,33,6,17],g:GRADES.beira,
    obj:()=>F('fBf')?'':'Atravesse até o meio da laje',
    e:{A:{t:'saida',w:.9,h:1.6,dx:1.4,dz:.5,para:'camaras',em:[8,4.6]},1:{t:'gatilho',id:'f6be',w:1,h:4,f:()=>H6n.beira()},F:{t:'fogo',dz:1.2},X:{t:'gatilho',id:'fB_',w:1,h:12,f:()=>H6n.vorthrax()}},
    monta(m,C){const oc=(x,z)=>{C.L[Math.floor(z)][Math.floor(x)]='H'};for(const[x,z,h,q]of[[23.5,6.5,3.6],[33.5,6.6,3.2,1],[36.4,13.5,3.4],[21.4,16.4,2.4,1],[33.4,17.3,3.8]])if(C.t(x,z)==='.'){Cena.coluna(m,x,z,h,{quebrada:q});oc(x,z)}Cena.arco(m,28.5,5.6,5.4);
      const L=[];for(let i=0;i<22;i++){const a=i/22*6.283;L.push([28.5+Math.cos(a)*8.2,-.2,11.4+Math.sin(a)*6.4,.4+hash(i,4)*1.1,(hash(i,5)-.5)*.7,[0xc8a0ff,0xffffff,0x9a70ff][i%3]])}Cena.cristais(L);Cena.luzes.push({x:28.5,y:1.6,z:11.5,cor:0xb070ff,f:1,r:10},{x:5,y:1.4,z:11.4,cor:0x90b0ff,f:.7,r:6})}},
});
