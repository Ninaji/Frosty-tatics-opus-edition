// Docas do Grande Rio: os blocos fechados viram armazens de verdade, com telhado, porta e janela acesa; a beira vira cais, com o rio e os barcos do lado de fora.
// As casas onde se pisa e o que bloqueia continuam iguais.
{const M=MAPAS.docas,L=M.g.map(r=>[...r]),H=L.length,W=L[0].length,troca=(x0,x1,z0,z1,c)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(L[z][x]==='#')L[z][x]=c};
// o rio em volta: embaixo do patio da esquerda e do patio da direita, e a ponta de baixo do mapa
troca(0,15,24,H-1,'w');troca(32,W-1,24,H-1,'w');troca(16,31,29,H-1,'w');troca(0,13,23,23,' ');troca(33,W-1,23,23,' ');troca(16,30,28,28,' ');
const T=(x,z)=>L[z]&&L[z][x]||'#',ch='.';const P=[];for(let z=1;z<H-1;z++)for(let x=1;x<W-1;x++)if(L[z][x]===ch&&(('~fw'.includes(T(x-1,z))||'~fw'.includes(T(x+1,z)))||(T(x,z-1)==='#'&&T(x,z-2)==='#')))P.push([x,z]);for(const[x,z]of P)L[z][x]=',';
M.g=L.map(r=>r.join(''));M.rtopoB='t_calcada2';M.rocha='t_muro';M.rcor=0xc8b0a8;M.chao=Object.assign({},M.chao,{cor:0xb8b0c4});
const R=(x,z,k=1)=>hash(x*1.7+k,z*2.3+k*.7);
Object.assign(Cena,{
  // frente de armazem encostada na parede alta que da para o sul: rodape de pedra, vigas, portas de correr, janelas e placa
  armazemF(M,x0,x1,z,h,o={}){const w=x1-x0,v={s:.8,cor:0x7a5648},cx=(x0+x1)/2,f=z+.02;M.caixa('t_pedrav',cx,0,f+.05,w,.46,.14,{s:.5,cor:0xb0a4b8});M.caixa('t_tabua',cx,h-.2,f+.06,w+.1,.2,.18,v);M.caixa('t_tabua',cx,1.42,f+.04,w,.1,.1,v);const n=Math.max(1,Math.round(w/2.5)),l=w/n;
    for(let i=0;i<=n;i++)M.caixa('t_tabua',clamp(x0+i*l,x0+.09,x1-.09),0,f+.07,.18,h,.18,v);
    for(let i=0;i<n;i++){const X=x0+(i+.5)*l,q=R(x0+i,z,3),pt=o.porta?i===Math.floor(n/2):q>.62;if(o.nada&&o.nada(X))continue;
      if(pt){M.caixa('t_tabua',X,0,f+.05,1.5,1.62,.08,{s:1,cor:0x9a6a50});for(const d of[-.37,.37]){M.caixa('t_tabua',X+d,.06,f+.1,.68,1.5,.05,{s:1.4,cor:0xb88060});for(const y of[.3,1.2])M.caixa('t_rocha',X+d,y,f+.13,.66,.07,.03,{s:.6,cor:0x5a5868})}M.caixa('t_rocha',X,1.64,f+.12,1.9,.07,.07,{s:.6,cor:0x6a6878});M.caixa('t_ouro',X+.1,.74,f+.14,.06,.18,.04,{s:.6});this.luzes.push({x:X,y:1.95,z:z+.7,cor:0xffb060,f:.55,r:3.4});this.lanternaD(M,X,1.86,f+.3)}
      else if(q>.16){const J=.62;Vel.janela(M,X-.36,1.5,f+.05,0,J*.82,{e:o.jan||0xffc070});Vel.janela(M,X+.36,1.5,f+.05,0,J*.82,{e:o.jan||(q>.4?0xffc070:0x5a6a90)});M.caixa('t_tabua',X,1.44,f+.1,1.5,.07,.16,v);if(q>.36)this.luzes.push({x:X,y:1.8,z:z+.6,cor:o.jan||0xffb870,f:.3,r:2.6})}
      if(q<.5&&!pt)M.caixa('t_lona',X,0,f+.24,.9,.5,.4,{s:.8,cor:0xa89a90})}},
  lanternaD(M,x,y,z){M.caixa('t_rocha',x,y+.24,z-.1,.05,.05,.34,{s:.6,cor:0x4a4858});M.caixa('t_branco',x,y,z,.17,.22,.17,{e:0xffb050,cor:0xffe0a0,s:1});M.caixa('t_rocha',x,y+.21,z,.23,.05,.23,{s:.6,cor:0x4a4858});M.caixa('t_rocha',x,y-.03,z,.21,.04,.21,{s:.6,cor:0x4a4858})},
  // telhado de duas aguas por cima do bloco, com beiral para a frente
  telhado9(M,x0,x1,z1,z0,y,o={}){const b=.34,a=o.alt||.95,zm=z1-Math.min(1.7,(z1-z0)/2),X0=x0-(o.e0??b),X1=x1+(o.e1??b),s=.62,c={cor:o.cor||0x8a94d8},l=Math.hypot(zm-z1-b,a),l2=Math.hypot(zm-z0,a);
    M.face('t_telhaa',[[X0,y-.08,z1+b],[X1,y-.08,z1+b],[X1,y+a,zm],[X0,y+a,zm]],[[X0*s,0],[X1*s,0],[X1*s,l*s*1.3],[X0*s,l*s*1.3]],c);M.face('t_telhaa',[[X1,y-.02,z0],[X0,y-.02,z0],[X0,y+a,zm],[X1,y+a,zm]],[[X1*s,0],[X0*s,0],[X0*s,l2*s*1.3],[X1*s,l2*s*1.3]],c);
    M.caixa('t_tabua',(x0+x1)/2,y-.18,z1+b-.03,X1-X0,.13,.08,{s:.8,cor:0x7a5a50});M.caixa('t_tabua',(X0+X1)/2,y+a-.05,zm,X1-X0,.12,.16,{s:.8,cor:0x6a5468});
    for(const[X,f]of[[X0+b,-1],[X1-b,1]]){M.face('t_tabua',f<0?[[X,y-.1,z0],[X,y-.1,z1],[X,y+a-.06,zm],[X,y+a-.06,zm]]:[[X,y-.1,z1],[X,y-.1,z0],[X,y+a-.06,zm],[X,y+a-.06,zm]],[[0,0],[2,0],[1,.7],[1,.7]],{cor:0x9a7a70});const E=[[f<0?X0:X1,y-.2,z1+b],[f<0?X0:X1,y+a-.12,zm]],t=f<0?.0:0;M.face('t_tabua',f<0?[[E[0][0]-.02,y-.24,z1+b],[E[0][0]+.12,y-.24,z1+b],[E[0][0]+.12,y+a-.02,zm],[E[0][0]-.02,y+a-.02,zm]]:[[E[0][0]-.12,y-.24,z1+b],[E[0][0]+.02,y-.24,z1+b],[E[0][0]+.02,y+a-.02,zm],[E[0][0]-.12,y+a-.02,zm]],[[0,0],[.2,0],[.2,1.4],[0,1.4]],{cor:0xb09080})}},
  // beira do cais: guia de pedra, estacas e corda
  beira9(M,x0,x1,z){const cx=(x0+x1)/2,w=x1-x0;M.caixa('t_calcada2',cx,-.02,z+.3,w,.16,.5,{s:.5,cor:0xd0ccea});M.caixa('t_pedrav',cx,-1.2,z+.5,w,1.22,.12,{s:.5,cor:0x6a6888});for(let x=x0+.4;x<x1;x+=1.9){this.estaca9(M,x,z+.36);if(x+1.9<x1)this.corda9([x,.62,z+.36],[x+1.9,.62,z+.36],.2,M)}},
  estaca9(M,x,z,h=.74){M.caixa('t_tabua',x,-.6,z,.2,h+.6,.2,{s:1.2,cor:0x9a7868});M.caixa('t_rocha',x,h-.06,z,.26,.08,.26,{s:.6,cor:0x5c5a70});for(const y of[.5,.57])M.caixa('t_lona',x,y,z,.25,.05,.25,{s:.8,cor:0xd8c090})},
  corda9(a,b,q=.2,M){if(M){const n=q<.01?1:7,P=i=>{const k=i/n;return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)-q*4*k*(1-k),lerp(a[2],b[2],k)]};for(let i=0;i<n;i++)P3.tubo(M,'t_lona',P(i),P(i+1),.03,{N:4,o:{fd:1,cor:0xd8b888,e:0x2a2018}});return}const P=[];for(let i=0;i<=8;i++){const k=i/8;P.push(new THREE.Vector3(lerp(a[0],b[0],k),lerp(a[1],b[1],k)-q*4*k*(1-k),lerp(a[2],b[2],k)))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),10,.028,4),this.mCorda9||(this.mCorda9=new THREE.MeshLambertMaterial({color:0xc8a878,emissive:0x2a2018})));Gfx.scene.add(m);return m},
  // varal de lanternas de um lado a outro do patio
  varal9(M,a,b,n=5,q=.7){this.corda9(a,b,q,M);for(let i=1;i<n;i++){const k=i/n,x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k)-q*4*k*(1-k)-.3,z=lerp(a[2],b[2],k),c=[0xd06018,0xc83820,0xd88020][i%3],o={N:7,s:.6,o:{e:c,cor:[0xffb868,0xff9070,0xffd080][i%3]}};Vel.cil(M,'t_branco',x,y,z,.08,.16,.09,o);Vel.cil(M,'t_branco',x,y+.09,z,.16,.16,.1,o);Vel.cil(M,'t_branco',x,y+.19,z,.16,.08,.09,o);M.caixa('t_rocha',x,y+.27,z,.13,.05,.13,{s:.6,cor:0x4a4858});M.caixa('t_rocha',x,y-.05,z,.1,.05,.1,{s:.6,cor:0x4a4858});this.luzes.push({x,y:y-.2,z,cor:0xffb060,f:.4,r:3.4})}},
  // guindaste de porto: mastro, lança e carga pendurada que balança
  guindaste9(M,x,z,f=1){const T=(a,b,r)=>P3.tubo(M,'t_tabua',a,b,r,{r1:r*.9,N:6,o:{cor:0xa07a60}});M.caixa('t_pedrav',x,0,z,.9,.3,.9,{s:.6,cor:0xa09cb4});T([x,.2,z],[x,2.7,z],.12);T([x-f*.4,1.9,z],[x+f*2,2.9,z],.09);T([x,1.3,z],[x+f,2.4,z],.06);const p=[x+f*1.95,2.86,z];this.corda9([x,2.66,z],p,.04,M);const G=new THREE.Group(),B=new Malha(),s0=Gfx.scene;this.caixote(B,0,-1.9,0,.7);Gfx.scene=G;B.poe();this.corda9([0,0,0],[0,-1.2,0],0);Gfx.scene=s0;G.position.set(...p);s0.add(G);Gfx.anim.push((dt,t)=>{G.rotation.z=.05*Math.sin(t*1.1+x);G.rotation.x=.03*Math.sin(t*.8)})},
  // monte de carga: caixotes, sacos e barris num pedaço que ja era fechado
  carga9(M,x,z,k=0){const q=k%4;if(q===0){this.caixote(M,x,0,z,.86);this.caixote(M,x+.9,0,z+.04,.8);this.caixote(M,x+.42,.86,z,.72)}else if(q===1){for(const[a,b,s]of[[0,0,1],[.62,.1,.92],[.3,.5,.96]])this.barril(M,x+a,z+b*.5,s)}else if(q===2){for(const[a,y]of[[0,0],[.58,0],[.29,.34]])M.caixa('t_lona',x+a,y,z,.62,.36,.5,{s:.9,cor:0xd0b898})}else{this.barril(M,x,z,1);this.caixote(M,x+.8,0,z,.8)}},
});
const mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',pi=(x,z)=>z>=0&&z<C.h&&x>=0&&x<C.w&&C.L[z][x]!=='#'&&C.L[z][x]!=='~'&&C.L[z][x]!=='w'&&C.L[z][x]!==' ',baixo=(x,z)=>[1,2,3].some(k=>pi(x,z-k)),h=M.rh;
  // frentes: trechos seguidos de parede alta com chao logo abaixo
  for(let z=0;z<C.h-1;z++){let a=null;for(let x=0;x<=C.w;x++){const ok=x<C.w&&g(x,z)&&!baixo(x,z)&&!g(x,z+1);if(ok&&a==null)a=x;if(!ok&&a!=null){const b=x;if(b-a>=2){let f=1;while(z-f>=-3&&f<5){let t=true;for(let i=a;i<b;i++)if(!(g(i,z-f)&&!baixo(i,z-f)))t=false;if(!t)break;f++}Cena.armazemF(m,a,b,z+1,h,{nada:X=>C.ents.some(e=>e.t==='grade'&&Math.abs(e.x-X)<1.6&&Math.abs(e.z-z-1)<1.2)});if(f>=2)Cena.telhado9(m,a,b,z+1,z+1-f,h,{e0:g(a-1,z+1)?0:.34,e1:g(b,z+1)?0:.34,cor:[0x8a94d8,0xb87a80,0x7aa0b0][Math.floor(R(a,z,7)*3)]})}a=null}}}
  // muretas: carga e cordas em cima do que ja nao se atravessa
  for(let z=1;z<C.h-1;z++)for(let x=1;x<C.w-1;x++)if(g(x,z)&&baixo(x,z)&&pi(x,z-1)&&g(x+1,z)&&g(x,z+1)&&R(x,z,5)>.8)Cena.carga9(m,x+.3,z+.62,Math.floor(R(x,z,9)*4));
  Cena.beira9(m,2,14,23);Cena.beira9(m,33,47,23);Cena.beira9(m,16,31,28);
  for(const[x,z,w,v]of[[5,26.2,4.6,0],[11.5,25.6,3.6,1],[37.5,26.4,5.2,0],[43.8,25.8,3.8,1],[22,31,4.6,0]])barco(m,x,z,w,v);
  Cena.guindaste9(m,8.6,24.2,1);Cena.guindaste9(m,42.6,24.2,-1);
  Cena.varal9(m,[3.2,3.1,11.6],[13.4,3.1,11.6],6);Cena.varal9(m,[17,3.4,8.2],[30,3.4,8.2],7,.9);Cena.varal9(m,[34.5,3.5,17.4],[46.5,3.5,17.4],7,.7);Cena.varal9(m,[17,3.2,23.6],[30.4,3.2,23.6],7,.8);
}}
// por dentro do armazem: a mesma madeira, luar pelas janelas e pelo telhado, lampiao pendurado, ganchos e tapete de carga
{const M=MAPAS.armazem;M.rocha='t_muro';M.rcor=0xa89498;M.rtcor=0x48404e;M.chao=Object.assign({},M.chao,{b:'t_calcada2',cor:0xb8a8b0});Object.assign(LUZES.armazem,{ceu:0xb8bce8,chao:0x3c3648,sol:0xf0dce8,solF:.46,amb:.66,neb:0x1c1a34,fundo:0x100e20,tinta:[1,1,1.02]});
const mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);Cena.armazemF(m,3,21,2,M.rh,{jan:0x7a9ad8});for(const x of[7,17])Cena.claraboia9(x,x<10?5.4:7.6,{cor:0xa8c4ff});
  for(const z of[4.1]){m.caixa('t_tabua',12,3.5,z,18.4,.2,.24,{s:.8,cor:0x7a5648});for(const x of[3.2,20.8])m.caixa('t_tabua',x,0,z,.26,3.6,.26,{s:.8,cor:0x7a5648})}
  for(const[x,z]of[[11.5,4.15],[6,4.15],[17.5,4.15]]){Cena.corda9([x,3.5,z],[x,2.75,z],0,m);Cena.lanternaD(m,x,2.45,z)}
  for(const[x,z]of[[9.2,4.15],[14.4,4.15]]){Cena.corda9([x,3.5,z],[x,2.4,z],0,m);m.caixa('t_rocha',x,2.18,z,.08,.24,.08,{s:.6,cor:0x7a7c90});m.caixa('t_rocha',x+.07,2.14,z,.2,.07,.08,{s:.6,cor:0x7a7c90})}}}
