// Tsunari: o paredao ganha pedra em volume e raizes que descem por ele, cogumelos acesos, moitas, montes de folhas e, no patio do santuario, biombos e lanternas.
// As casas onde se pisa e o que bloqueia continuam iguais.
Object.assign(Cena,{
  fungo9(M,x,y,z,s=1,cor=0x90e8ff,e=0x3880a0){P3.tubo(M,'t_branco',[x,y,z],[x+.03*s,y+.17*s,z],.035*s,{r1:.025*s,N:5,o:{cor:0xf0e8ff,e:0x403850,fd:1}});for(const[r0,r1,h0,h1]of[[.02,.13,.13,.17],[.13,.09,.17,.23],[.09,0,.23,.26]])Vel.cil(M,'t_branco',x+.03*s,y+h0*s,z,r0*s,r1*s,(h1-h0)*s,{N:7,o:{cor,e,fd:1}})},
  folhas9(M,x,z,s=1,k=0){for(let i=0;i<3;i++)P3.massa(M,'t_folhas',x+(hash(x,i)-.5)*s*.8,-.05,z+(hash(z,i)-.5)*s*.4,s*(.5-.1*i),s*.2,s*.36,i+k,{A:9,B:5,j:.12,s:.6,o:{fd:1,cor:0xffb090}})},
});
for(const id of['raizes','bordos']){const M=MAPAS[id],mo0=M.monta,ra=id==='raizes';M.monta=function(m,C){mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',h=M.rh,R=(x,z,k)=>hash(x*1.3+k,z*1.7+k*.3),baixo=(x,z)=>[1,2,3].some(k=>!g(x,z-k)),livre=(x,z)=>!C.ents.some(e=>Math.abs(e.x-x)<1.2&&Math.abs(e.z-z)<1.2),anda=(x,z)=>C.L[z]&&C.L[z][x]==='.';
  let nl=0;for(let z=0;z<C.h-1;z++)for(let x=0;x<C.w;x++){if(g(x,z)&&!g(x,z+1)&&!baixo(x,z)&&livre(x+.5,z+1)){const f=z+1;
    for(let k=0;k<3;k++){const q=R(x,z,k),a=x+.18+k*.32,b=.05+R(x,z,k+5)*(h-.6);P3.massa(m,'t_rocha',a,b,f-.1,.26+q*.28,.24+R(x,z,k+9)*.36,.28+q*.12,(x*7+k*3+z)|0,{A:7,B:5,j:.16,s:.45,o:{cor:ra?(q>.5?0x9c8ac0:0x8474ac):(q>.5?0xb89aa4:0x9c808e),fd:1}})}
    if(R(x,z,12)<(ra?.42:.16)){const s=R(x,z,13)>.5?1:-1,a=x+.5;Cena.raiz3(m,[[a-s*.2,h+.25,f-.5],[a,h-.1,f+.12],[a+s*.18,h*.55,f+.24],[a+s*.05,h*.22,f+.26],[a+s*.42,-.05,f+.42]],.1+R(x,z,15)*.09,{cor:ra?0xe0c8e8:0xc8a898,n:12,solta:1,fina:.75})}
    if(ra&&R(x,z,17)<.4){const c=R(x,z,18)>.5?[0x90e8ff,0x3880a0]:[0xe0a0ff,0x7040a0];for(let k=0;k<3;k++)Cena.fungo9(m,x+.2+k*.26,-.02,f+.2+R(x,z,k+30)*.24,.8+R(x,z,k+40)*.9,...c);if(nl++%2)Cena.luzes.push({x:x+.5,y:.5,z:f+.7,cor:c[0],f:.4,r:2.6})}
    if(!ra&&R(x,z,19)<.5)Cena.folhas9(m,x+.5,f+.26,.8+R(x,z,20)*.5,x)}
   else if(anda(x,z)&&anda(x,z+1)&&anda(x+1,z)&&anda(x-1,z)&&livre(x+.5,z+.5)){const q=R(x,z,50);if(q<.05){if(ra)for(let k=0;k<2;k++)Cena.fungo9(m,x+.4+k*.25,-.02,z+.5+k*.1,.7+k*.4,0xd0a0ff,0x6038a0);else Cena.folhas9(m,x+.5,z+.5,.6,x)}else if(q<.09)Cena.planta(m,'b',x+.5,0,z+.5,{e:.42})}}
}}
{const M=MAPAS.xicara,mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);const v={s:.8,cor:0x3c2830},p={cor:0xf4e8d4,e:0x5a4428};
  // biombos de papel nos cantos, tatame com borda e lanternas de chao
  const bi=(x,z,a)=>{for(let i=0;i<3;i++){const s=i%2?1:-1,X=x+(i-1)*.74*a,Z=z+(i%2?.16:-.02);m.caixa('t_tabua',X,.02,Z,.74,.07,.07,v);m.caixa('t_tabua',X,1.34,Z,.74,.07,.07,v);for(const q of[-.35,.35])m.caixa('t_tabua',X+q,0,Z,.06,1.42,.07,v);m.caixa('t_branco',X,.09,Z,.64,1.25,.03,p);for(const y of[.5,.92])m.caixa('t_tabua',X,y,Z+.02,.64,.03,.04,v);m.caixa('t_tabua',X,.09,Z+.02,.03,1.25,.04,v)}};
  const g=(x,z)=>C.solT(C.t(x,z));for(const[x,z]of[[4.8,7.6],[23.2,7.6]])if(!g(x,z)){bi(x,z,1);for(const q of[-1,0,1])C.L[Math.floor(z)][Math.floor(x+q*.74)]='H'}
}}
