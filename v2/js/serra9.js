// Montes Dorskal: o paredao ganha pedra em volume, beiral de neve, estalactites de gelo, montes de neve no pe e marcas de garra acesas; na Marca do Lobo, um circulo de pedras em pe.
// As casas onde se pisa e o que bloqueia continuam iguais.
Object.assign(LUZES.garganta,{ceu:0xb0c4ff,chao:0x46507c,sol:0xffe0c0,solF:.6,amb:.54});
Object.assign(Cena,{
  gelo9(M,x,y,z,n,w,h){for(let i=0;i<n;i++){const a=x+(i+.5)/n*w-w/2+(hash(x,i)-.5)*.08,l=h*(.35+.65*hash(i,x*3)),r=.045+.035*hash(i,z);for(let k=0;k<3;k++){const t=k/3*6.283,u=(k+1)/3*6.283;M.face('t_branco',[[a+Math.cos(u)*r,y,z+Math.sin(u)*r],[a+Math.cos(t)*r,y,z+Math.sin(t)*r],[a,y-l,z],[a,y-l,z]].reverse(),[[0,0],[1,0],[1,1],[0,1]],{cor:0xc8ecff,e:0x284868,fd:1})}}},
  garra9(M,x,y,z,s=1,cor=0x90e0ff){for(let i=0;i<4;i++){const a=x+(i-1.5)*.24*s,l=(i===0||i===3?.62:.86)*s;M.face('t_branco',[[a-.03*s-.12*s,y-l/2,z],[a-.12*s+.02*s,y-l/2,z],[a+.12*s+.05*s,y+l/2,z],[a+.12*s-.03*s,y+l/2,z]],[[0,0],[1,0],[1,1],[0,1]],{cor,e:0x3878a8,fd:1})}},
  menir9(M,x,y,z,h,s,runa){const t=hash(x,z)*.24-.12,w=.42*s,d=.3*s;const P=(u,v,k)=>[x+u*w*(1-k*.28)+t*k*h,y+k*h,z+v*d*(1-k*.2)],o={cor:0x9aa6d0,fd:1},f=(a,b,k0,k1)=>M.face('t_rocha',[P(...a,k0),P(...b,k0),P(...b,k1),P(...a,k1)],[[0,k0*h*.6],[.6,k0*h*.6],[.6,k1*h*.6],[0,k1*h*.6]],o);for(const[a,b]of[[[-1,1],[1,1]],[[1,1],[1,-1]],[[-1,-1],[-1,1]],[[1,-1],[-1,-1]]])f(a,b,0,1);M.face('t_neve',[P(-1.05,1.05,1),P(1.05,1.05,1.04),P(1.05,-1.05,1.04),P(-1.05,-1.05,1)],[[0,0],[.3,0],[.3,.3],[0,.3]],{fd:1});P3.massa(M,'t_neve',x+t*h,y+h,z,w*.95,.14*s,d*1.05,x|0,{s:.4,o:{fd:1}});P3.massa(M,'t_neve',x,y,z+d*.6,w*1.7,.2*s,d*1.5,z|0,{s:.4,o:{fd:1,cor:0xd8e4ff}});
    if(runa){const q=z+d*.95,R=(a,b,c,e)=>{const l=.035*s;M.face('t_branco',[[x+a*s-l+t*(b),y+b,q],[x+a*s+l+t*(b),y+b,q],[x+c*s+l+t*(e),y+e,q],[x+c*s-l+t*(e),y+e,q]],[[0,0],[1,0],[1,1],[0,1]],{cor:0xb0f0ff,e:0x50a8d8,fd:1})};R(0,h*.28,0,h*.76);R(0,h*.7,.16,h*.56);R(0,h*.5,runa%2?-.16:.16,h*.36)}},
});
for(const id of['garganta','marca']){const M=MAPAS[id],mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',h=M.rh,R=(x,z,k)=>hash(x*1.3+k,z*1.7+k*.3),baixo=(x,z)=>[1,2,3].some(k=>!g(x,z-k)),livre=(x,z)=>!C.ents.some(e=>Math.abs(e.x-x)<1.3&&Math.abs(e.z-z)<1.3);
  for(let z=0;z<C.h-1;z++)for(let x=0;x<C.w;x++)if(g(x,z)&&!g(x,z+1)&&!baixo(x,z)&&livre(x+.5,z+1)){const f=z+1;
    for(let k=0;k<3;k++){const q=R(x,z,k),a=x+.18+k*.32,b=.1+R(x,z,k+5)*(h-.7);P3.massa(m,'t_rocha',a,b,f-.1,.26+q*.26,.24+R(x,z,k+9)*.34,.3+q*.12,(x*7+k*3+z)|0,{A:7,B:5,j:.16,s:.45,o:{cor:q>.5?0x8c9ac8:0x7684b4,fd:1}})}
    P3.massa(m,'t_neve',x+.5,h-.04,f+.02,.66,.2+R(x,z,3)*.1,.42,(x+z*3)|0,{A:9,B:5,j:.06,s:.3,o:{fd:1,cor:0xe4ecff}});if(R(x,z,14)>.34)this_g(m,x,h,f,R);
    if(R(x,z,21)>.45)P3.massa(m,'t_neve',x+.5+(R(x,z,2)-.5)*.5,-.06,f+.12,.6+R(x,z,4)*.35,.26+R(x,z,6)*.18,.34,(x*3+z)|0,{A:9,B:5,j:.06,s:.3,o:{fd:1,cor:0xd4e0ff}});
    if(id==='garganta'&&R(x,z,33)<.035){Cena.garra9(m,x+.5,1.15,f+.42,1.1);Cena.luzes.push({x:x+.5,y:1.2,z:f+.9,cor:0x80d0ff,f:.5,r:3})}}
  if(id==='marca'){// circulo de pedras no alto do paredao e entre as rochas
    let n=0;for(let z=0;z<C.h;z++)for(let x=0;x<C.w;x++)if(C.solT(C.L[z][x])&&!g(x,z)&&C.L[z][x]!=='H'){n++;Cena.menir9(m,x+.5,-.05,z+.42,1.9+hash(x,z,3)*.8,1.3,n%3+1);if(n%2)Cena.luzes.push({x:x+.5,y:1.1,z:z+1.1,cor:0x80d8ff,f:.35,r:2.6})}
    Cena.garra9(m,12.5,1.5,3.5,1.8);Cena.luzes.push({x:12.5,y:1.7,z:5,cor:0x80d8ff,f:.7,r:5})}
}}
function this_g(m,x,h,f){Cena.gelo9(m,x+.5,h-.08,f+.3,4,.9,.7)}
// pedras em pe tambem no fundo da luta
{const f0=FUNDO9.montanha;FUNDO9.montanha=function(M){f0.call(this,M);for(const[x,z,h,q]of[[-5.4,-5.6,2.2,1],[1.6,-6.6,2.5,2],[6.6,-5.4,2,3]])this.menir9(M,x,0,z,h,1.2,q)}}
