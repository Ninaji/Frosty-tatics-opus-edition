// Bonfire Nexus por dentro: a lareira grande que da nome a guilda, balcao com prateleira, tapete, mesas postas, estandartes, vigas e janelas da noite.
// As casas onde se pisa e o que bloqueia continuam iguais.
Object.assign(LUZES.guilda,{ceu:0xe4dcf4,chao:0x5c4a54,sol:0xffe4c4,tinta:[1.01,1,1],neb:0x221a2c});
Object.assign(Cena,{
  vela9(M,x,y,z,s=1){M.caixa('t_branco',x,y,z,.07*s,.16*s,.07*s,{cor:0xfff0d8,e:0x604020});let k=Math.random();Gfx.anim.push(dt=>{k+=dt;if(k>.09){k=0;Gfx.p({x:x+rnd(-.01,.01),y:y+.2*s,z:z+.03,vy:.25,s:.13*s,s1:.03,cor:Math.random()<.5?0xffb040:0xffe080,a:.85,vida:.28})}})},
  caneca9(M,x,y,z,s=1){M.caixa('t_tabua',x,y,z,.13*s,.16*s,.13*s,{s:2,cor:0xc89868});M.caixa('t_rocha',x,y+.04*s,z,.145*s,.025,.145*s,{s:1,cor:0x8a8898});M.caixa('t_rocha',x+.1*s,y+.04*s,z,.05*s,.09*s,.03,{s:1,cor:0x8a8898});M.caixa('t_branco',x,y+.15*s,z,.11*s,.03,.11*s,{cor:0xfff4e0})},
  garrafa9(M,x,y,z,c,s=1){Vel.cil(M,'t_branco',x,y,z,.06*s,.06*s,.17*s,{N:6,o:{cor:c,e:c>>2&0x3f3f3f}});Vel.cil(M,'t_branco',x,y+.17*s,z,.06*s,.022*s,.05*s,{N:6,o:{cor:c}});Vel.cil(M,'t_branco',x,y+.22*s,z,.022*s,.026*s,.07*s,{N:6,o:{cor:0xd8c090}})},
  livro9(M,x,y,z,c,h=.26){M.caixa('t_lona',x,y,z,.07,h,.2,{s:1,cor:c});M.caixa('t_ouro',x,y+h*.7,z+.005,.074,.03,.2,{s:1})},
});
{const M=MAPAS.guilda;M.rcor=0xd8c8c8;M.rtcor=0x5a4048;M.chao=Object.assign({},M.chao,{cor:0xb8a4a4});
const mo0=M.monta;M.monta=function(m,C){
  // o antigo desenhava a mesma mobilia mais simples: aqui entra tudo de novo
  const z=3,f=z+.02,v={s:.8,cor:0x7a5648},x0=3,x1=19,h=M.rh,P={s:.5,cor:0xb8b0b8};
  // parede do fundo: lambri, vigas em X e janelas da noite
  m.caixa('t_tabua',11,0,f+.05,16,.86,.1,{s:.9,cor:0x9a6e54});m.caixa('t_tabua',11,.84,f+.08,16,.08,.16,v);m.caixa('t_tabua',11,h-.24,f+.08,16,.24,.2,v);for(const x of[3.1,5.4,7.7,11.1,13.4,15.8,18.9])m.caixa('t_tabua',x,0,f+.09,.18,h,.18,v);
  for(const[a,b]of[[3.1,5.4],[15.8,18.9]]){for(const[p,q]of[[a,b],[b,a]])m.face('t_tabua',[[p,.92,f+.05],[p+(q>p?.16:-.16),.92,f+.05],[q,h-.26,f+.05],[q-(q>p?.16:-.16),h-.26,f+.05]].sort(()=>0)[0][0]<q?[[p,.92,f+.05],[p+.16,.92,f+.05],[q,h-.26,f+.05],[q-.16,h-.26,f+.05]]:[[p-.16,.92,f+.05],[p,.92,f+.05],[q+.16,h-.26,f+.05],[q,h-.26,f+.05]],[[0,0],[.2,0],[.2,2],[0,2]],{cor:0x7a5648})}
  for(const x of[14.6]){Vel.janela(m,x-.42,1.18,f+.04,0,.62,{e:0x46609c});Vel.janela(m,x+.42,1.18,f+.04,0,.62,{e:0x46609c});m.caixa('t_tabua',x,1.08,f+.12,1.7,.08,.24,v);this_vaso(m,x-.5,1.16,f+.16);this_vaso(m,x+.5,1.16,f+.16);Cena.luzes.push({x,y:1.6,z:z+.8,cor:0x88a4ff,f:.4,r:3.4})}
  // paredes de lado: lambri e viga
  for(const[x,s]of[[3.02,1],[18.98,-1]]){m.caixa('t_tabua',x+s*.04,0,7,.1,.86,8,{s:.9,cor:0x8a6450});m.caixa('t_tabua',x+s*.06,.84,7,.16,.08,8,v);for(const q of[3.2,5.8,8.4,10.9])m.caixa('t_tabua',x+s*.08,0,q,.18,h,.18,v)}
  // lareira grande
  {const X=9.4,Z=f+.24;m.caixa('t_pedrav',X-.98,0,Z,.5,1.34,.62,P);m.caixa('t_pedrav',X+.98,0,Z,.5,1.34,.62,P);m.face('t_branco',[[X-.76,0,f+.06],[X+.76,0,f+.06],[X+.76,1.34,f+.06],[X-.76,1.34,f+.06]],[[0,0],[1,0],[1,1],[0,1]],{cor:0x2c1410,e:0x3c1404});m.caixa('t_calcada2',X,1.3,Z+.04,2.7,.22,.78,{s:.5,cor:0xc4bcc4});m.caixa('t_tabua',X,1.5,Z+.04,2.9,.12,.86,v);m.caixa('t_pedrav',X,1.6,Z-.06,1.9,1.3,.5,P);m.caixa('t_calcada2',X,0,Z+.42,2.5,.12,.5,{s:.5,cor:0xa8a0ac});
    // emblema: chama de ouro sobre escudo
    const E=(pts,c,q)=>m.face('t_ouro',pts.map(p=>[X+p[0],p[1],Z+.2+q]),pts.map(p=>[p[0],p[1]]),{cor:c,e:0x40280c});m.caixa('t_ouro',X,1.78,Z+.2,.74,.74,.05,{s:.8,cor:0xffd080});m.caixa('t_lona',X,1.83,Z+.23,.64,.64,.05,{s:.8,cor:0x3c3c78});E([[-.2,1.94],[.2,1.94],[.12,2.2],[-.14,2.16]],0xffa040,.07);E([[-.14,2.14],[.12,2.18],[.02,2.42],[0,2.42]],0xffc860,.07);E([[-.09,1.95],[.09,1.95],[.03,2.14],[-.03,2.14]],0xfff0b0,.08);
    for(const[a,b,c]of[[-.3,.1,.2],[.28,.1,-.25],[0,.2,.1]])P3.tubo(m,'t_tabua',[X+a-.3,b+.02,Z+.05+c*.3],[X+a+.3,b+.1,Z-.05-c*.3],.075,{N:6,o:{cor:0x8a6048}});for(const[a,s]of[[-1.12,1],[-.86,.8],[.9,.8],[1.14,1]])Cena.vela9(m,X+a,1.62,Z+.14,s);Cena.garrafa9(m,X-.52+0,1.62,Z+.24,0x70b0a0,.9);
    let k=0;Gfx.anim.push(dt=>{k+=dt;while(k>.03){k-=.03;const a=rnd(-.42,.42),q=1-Math.abs(a)/.6;Gfx.p({x:X+a,y:rnd(.1,.24),z:Z+.16,vx:-a*.4,vy:rnd(.7,1.7)*q,s:rnd(.26,.5)*q,s1:.05,cor:[0xff6a18,0xffa030,0xffd860][Math.random()*3|0],a:.8,vida:rnd(.3,.6)});if(Math.random()<.05)Gfx.p({x:X+a,y:.5,z:Z+.2,vx:rnd(-.2,.2),vy:rnd(.8,1.4),s:.05,s1:.03,cor:0xffc060,a:.9,vida:.8,tipo:'ponto'})}});Cena.luzes.push({x:X,y:.8,z:z+1.1,cor:0xff9a48,f:1.3,r:6.5,pisca:1})}
  // balcao, prateleira e o que ha em cima
  m.caixa('t_tabua',7,0,4.5,5.9,.92,.8,{s:.9,cor:0xa87a60});for(let x=4.3;x<9.9;x+=.9)m.caixa('t_tabua',x,.1,4.92,.08,.76,.06,v);m.caixa('t_tabua',7,.02,4.92,5.9,.1,.08,v);m.caixa('t_tabua',7,.92,4.5,6.2,.1,1,{s:.8,cor:0xd8a880});m.caixa('t_ouro',7,.9,5,6.2,.04,.04,{s:.6});
  for(const y of[1.05,1.55,2.05])m.caixa('t_tabua',5.75,y,f+.22,4,.05,.34,v);{const c=[0x50a080,0xc06848,0x6878c8,0xd0a040,0x9a60b0,0x58a8c0];for(let r=0;r<3;r++)for(let i=0;i<13;i++){const x=3.95+i*.29,q=hash(i,r,3);if(Math.abs(x-7.7)<.2)continue;q<.55?Cena.garrafa9(m,x,1.1+r*.5,f+.24,c[(i*3+r)%6],.9+q*.3):q<.9&&Cena.livro9(m,x,1.1+r*.5,f+.24,c[(i+r)%6],.22+q*.1)}}
  Cena.caneca9(m,4.6,1.02,4.7,1.1);Cena.caneca9(m,8.7,1.02,4.6,1.1);Cena.caneca9(m,9.1,1.02,4.8,1);Cena.vela9(m,7.6,1.02,4.4,1.2);m.caixa('t_branco',6.4,1.02,4.66,.5,.03,.34,{cor:0xf4e8d0});m.caixa('t_lona',5.5,1.02,4.4,.34,.1,.26,{s:1,cor:0x8a3838});m.caixa('t_ouro',6.9,1.02,4.72,.12,.1,.12,{s:1});Cena.luzes.push({x:7.4,y:1.5,z:5.2,cor:0xffc070,f:.4,r:3.4});
  // tapete, mesa posta e bancos
  Cena.tapete8(m,9.2,5.5,11.8,11,0x7a3040);
  Cena.mesa(m,15,9,1.7,1.5);for(const[x,q]of[[13.6,9],[16.4,9]])m.caixa('t_tabua',x,0,q,.45,.4,.5,{s:.8,cor:0xb08068});for(const[x,q]of[[14.5,8.7],[15.5,9.3],[15.3,8.6]])Cena.caneca9(m,x,.66,q,1.05);Cena.vela9(m,15,.66,9.05,1.3);Vel.cil(m,'t_branco',14.7,.66,9.3,.2,.22,.03,{N:10,o:{cor:0xd8d0c8}});P3.massa(m,'t_tabua',14.7,.74,9.3,.14,.09,.11,3,{s:.5,o:{cor:0xe0a060}});Cena.luzes.push({x:15,y:1.4,z:9.4,cor:0xffb868,f:.45,r:3.6});
  Cena.placa('c_quadro',12.25,3.3,2.2,{fundo:.5});for(const x of[4.2,17.4])Cena.tocha(x,3.4);
  // estandartes, cabide de armas, barris e viga do teto com lustre
  for(const x of[11.15,16.9])Cena.pende8(m,'p_estandarte',x+(x<12?.0:.45),2.5,f+.22,.86,1.5);
  for(const[x,q,s]of[[18.4,3.7,1.1],[18.4,4.5,1],[3.6,10.5,1.05],[18.4,10.4,1]]){Cena.barril(m,x,q,s);C.L[Math.floor(q)][Math.floor(x)]='H'}Cena.caixote(m,3.6,0,9.5,.8);C.L[9][3]='H';for(const x of[14,15,16])C.L[10][x]='H';
  {const X=16.9,Z=10.6;m.caixa('t_tabua',X-1.4,0,Z+.1,1.6,.12,.3,v);m.caixa('t_tabua',X-1.4,.8,Z+.16,1.6,.08,.12,v);for(const a of[-.75,.75])m.caixa('t_tabua',X-1.4+a,0,Z+.16,.1,.9,.12,v);for(const[a,c]of[[-.5,0xc8d0e0],[-.16,0xe0c890],[.2,0xb8c8e8],[.52,0xd0a8a0]]){m.caixa('t_marmore',X-1.4+a,.12,Z+.08,.09,.96,.04,{s:.8,cor:c});m.caixa('t_ouro',X-1.4+a,1.08,Z+.08,.24,.05,.06,{s:.8});m.caixa('t_tabua',X-1.4+a,1.13,Z+.08,.05,.2,.05,v)}}
};
function this_vaso(m,x,y,z){Vel.cil(m,'t_branco',x,y,z,.08,.12,.15,{N:7,o:{cor:0xb86848}});for(let i=0;i<5;i++){const a=i*1.26;P3.massa(m,'t_relva',x+Math.cos(a)*.09,y+.2+.05*(i%2),z+Math.sin(a)*.06,.09,.1,.08,i+2,{s:.5,o:{cor:i%3?0x90b070:0xe890b0}})}}
}
