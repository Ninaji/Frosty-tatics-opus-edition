// Camaras de Eco: o alto da rocha escurece para o chao aparecer, e o paredao ganha geodos, estalactites e pocas que respiram.
Object.assign(Cena,{
  // cristal de seis lados, em qualquer direcao: base p, direcao d, comprimento l, raio r
  prisma9(M,p,d,l,r,cor,e,me=1){const D=new V3(...d).normalize(),A=new V3(Math.abs(D.y)>.9?1:0,Math.abs(D.y)>.9?0:1,0).cross(D).normalize(),B=D.clone().cross(A),P=new V3(...p),q=(k,t,m)=>{const a=k/6*6.283;return P.clone().addScaledVector(D,t*l).addScaledVector(A,Math.cos(a)*r*m).addScaledVector(B,Math.sin(a)*r*m).toArray()},o={cor,e,fd:1};
    if(me<1)for(const k of[0,3])M.face('t_branco',[q(k,0,.8),q(k+1,0,.8),q(k+2,0,.8),q(k+3,0,.8)],[[0,0],[.1,0],[.1,.1],[0,.1]],o);
    for(let k=0;k<6;k++){M.face('t_branco',[q(k,0,.8),q(k+1,0,.8),q(k+1,.72,me),q(k,.72,me)],[[0,0],[.3,0],[.3,.7],[0,.7]],o);const f=q(0,1,0);M.face('t_branco',[q(k,.72,me),q(k+1,.72,me),f,f],[[0,0],[.3,0],[.15,.3],[.15,.3]],o)}},
  geodo9(M,x,y,z,s,k,cor,e){for(let i=0;i<7;i++){const a=(hash(i,k)-.5)*2.4,b=.15+hash(k,i)*1.0;this.prisma9(M,[x+Math.sin(a)*.12*s,y+b*.1*s,z],[Math.sin(a)*.9,b,.75],s*(.35+.45*hash(i,k+3)),s*(.07+.05*hash(i,k+7)),cor,e)}},
});
{const M=MAPAS.camaras,mo0=M.monta;M.ptopo=0x54708c;M.monta=function(m,C){mo0&&mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',h=M.rh,R=(x,z,k)=>hash(x*1.3+k,z*1.7+k*.3),baixo=(x,z)=>[1,2,3,4].some(k=>!g(x,z-k)),livre=(x,z,d=1.2)=>!C.ents.some(e=>Math.abs(e.x-x)<d&&Math.abs(e.z-z)<d);
  const CO=[[0xb890ff,0x5a2ca0],[0x80f0e8,0x1c7c84],[0xff9ad8,0x882c70]];let nl=0;const alt=(x,z)=>h*(.8+.5*hash(x,z,3));
  for(let z=0;z<C.h-1;z++)for(let x=0;x<C.w;x++){if(!g(x,z)||g(x,z+1)||baixo(x,z))continue;const f=z+1,q=R(x,z,1);
    // pedra em volume no pe e no alto da parede
    for(let k=0;k<2;k++){const u=R(x,z,k+2);P3.massa(m,'t_vaurin',x+.25+k*.5,k?h*(.35+.4*u):-.05,f-.1,.34+u*.22,.3+u*.3,.3,(x*7+k*3+z)|0,{A:7,B:5,j:.18,s:.4,o:{cor:u>.5?0xc4d8e8:0x9cb4cc,fd:1}})}
    if(q>.62&&livre(x+.5,f+.3)){const c=CO[(x+z*2)%3],s=.8+R(x,z,20)*.8;Cena.geodo9(m,x+.5,R(x,z,21)<.6?-.02:h*.4,f+.08,s,x*3+z,...c);if(nl++%2===0)Cena.luzes.push({x:x+.5,y:.7,z:f+.9,cor:c[0],f:.7,r:3.4})}
    // estalactites na beira de cima
    if(R(x,z,30)<.55)for(let k=0;k<2;k++){const u=.2+k*.5+R(x,z,k+36)*.2,y=alt(x,f)*(1-u)+alt(x+1,f)*u;Cena.prisma9(m,[x+u,y-.02,f-.03],[0,-1,.12],.4+R(x,z,k+31)*.7,.16+.07*R(x,z,k+33),0x7fa6bc,0x10242e,.4)}}
  // pocas rasas que respiram, longe do que se usa
  const T=canvasTex('poca9',64,40,(i,j,u,v)=>{const r=Math.hypot(u,v)+bordaT(Math.atan2(v,u),2)*.13;return r>.92?[0,0,0,0]:r>.8?[190,255,250,190]:[60,190,200,150]});const PO=[];
  for(let z=2;z<C.h-2&&PO.length<10;z++)for(let x=2;x<C.w-3&&PO.length<10;x++){if(R(x,z,40)>.06||PO.some(q=>Math.hypot(q[0]-x,q[1]-z)<7))continue;let ok=livre(x+1,z+.8,2);for(const[i,j]of[[0,0],[1,0],[0,1],[1,1],[-1,0],[2,0]])if(!C.L[z+j]||C.L[z+j][x+i]!=='.')ok=false;if(!ok)continue;PO.push([x,z]);const p=Cena.chaoTex(T,x+1,z+.9,1,{luz:1,cor:0x9af0ff,y:.018});p.scale.set(1.15,.62,1);const s=x*1.7;Gfx.anim.push((dt,t)=>{p.material.color.setScalar(.34+.1*Math.sin(t*.9+s))});Cena.luzes.push({x:x+1,y:.35,z:z+.9,cor:0x70e8f0,f:.45,r:2.6})}
}}
