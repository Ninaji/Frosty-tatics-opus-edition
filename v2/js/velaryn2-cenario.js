// O cenario de Velaryn em degraus: penhasco, castelo entre as duas quedas, lago com aneis de agua rasa, muralha, bairros ao fundo e parapeitos.
Object.assign(PLANTAS,{
  sobradoV:Object.assign({},PLANTAS.sobrado,{lisa:1,telha:'t_telhav'}),              // Baixa Luminaria: telha de barro
  sobradoA:Object.assign({},PLANTAS.sobrado,{lisa:1,telha:'t_kawara',telhaCor:0xaebcff}), // Margem: ardosia azul
});
const Vel={
  AGUA:.05,CX:43.6,CZ:-9.5, // o meio do castelo
  // ---- pecas basicas ----
  // muro entre dois pontos quaisquer, com topo e ameias. y0 e y1: altura do pe em cada ponta
  muro(M,t,x0,z0,x1,z1,y,h,w,o={}){const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2,s=o.s||.5,yb=o.y1??y,Y=y+h,Y1=yb+h,op=o.o||{},F=(a,b,ya,yb2,Ya,Yb,L)=>M.face(t,[[a[0],ya,a[1]],[b[0],yb2,b[1]],[b[0],Yb,b[1]],[a[0],Ya,a[1]]],[[0,ya*s],[L*s,yb2*s],[L*s,Yb*s],[0,Ya*s]],op),A=[x0+nx,z0+nz],B=[x1+nx,z1+nz],C=[x1-nx,z1-nz],D=[x0-nx,z0-nz];
    F(A,B,y,yb,Y,Y1,l);F(C,D,yb,y,Y1,Y,l);F(B,C,yb,yb,Y1,Y1,w);F(D,A,y,y,Y,Y,w);M.face(o.topo||t,[[A[0],Y,A[1]],[B[0],Y1,B[1]],[C[0],Y1,C[1]],[D[0],Y,D[1]]],[[0,0],[l*s,0],[l*s,w*s],[0,w*s]],op);
    if(o.cordao)this.muro(M,t,x0,z0,x1,z1,Y-.3,.12,w+.16,{y1:Y1-.3,s,o:o.cordao});
    if(o.ameia){const p=o.ameia,n=Math.max(1,Math.round(l/(p*2)));for(let i=0;i<n;i++){const k=(i+.5)/n,g=p*.5/l,a=k-g,b=k+g;this.muro(M,t,x0+dx*a+nx*.0,z0+dz*a,x0+dx*b,z0+dz*b,lerp(Y,Y1,k),p*.8,w*1.02,{s,o:op})}}},
  // cilindro com o tijolo na medida certa
  cil(M,t,x,y,z,r0,r1,h,o={}){const N=o.N||12,s=o.s||.5,P=(i,r,q)=>{const a=i/N*6.28319;return[x+Math.sin(a)*r,q,z+Math.cos(a)*r]},L=6.28319*Math.max(r0,r1)*s/N;for(let i=0;i<N;i++)M.face(t,[P(i,r0,y),P(i+1,r0,y),P(i+1,r1,y+h),P(i,r1,y+h)],[[i*L,y*s],[(i+1)*L,y*s],[(i+1)*L,(y+h)*s],[i*L,(y+h)*s]],o.o||{})},
  cone(M,x,y,z,r,h,cor,o={}){const N=o.N||12,P=i=>{const a=i/N*6.28319;return[x+Math.sin(a)*r,y,z+Math.cos(a)*r]},n=Math.max(1,Math.round(r*2.2)),f=o.f||1.15;
    // duas alturas de telha, a de baixo mais aberta
    const Q=(i,k)=>{const a=i/N*6.28319,q=k===0?r:r*.52,yy=k===0?y:y+h*.42;return[x+Math.sin(a)*q,yy,z+Math.cos(a)*q]};for(let i=0;i<N;i++){const u=i/N*n*2,v=(i+1)/N*n*2;M.face('t_telhaa',[Q(i,0),Q(i+1,0),Q(i+1,1),Q(i,1)],[[u,0],[v,0],[v,h*.42*f],[u,h*.42*f]],{cor});M.face('t_telhaa',[Q(i,1),Q(i+1,1),[x,y+h,z],[x,y+h,z]],[[u,0],[v,0],[(u+v)/2,h*.6*f],[(u+v)/2,h*.6*f]],{cor})}
    this.arremate(M,x,y+h,z,r,o)},
  // arremate do telhado: anel que abraca o bico, bola e ponta fina. nasce dentro da telha, para nao parecer solto
  arremate(M,x,y,z,r,o={}){const g={N:6,s:.5,o:{cor:0xf0b858,e:0x4a3410}},c=(a,b,r0,r1)=>this.cil(M,'t_castelo',x,y+a*r,z,r0*r,r1*r,(b-a)*r,g);c(-.3,-.16,.125,.105);c(-.16,-.04,.06,.13);c(-.04,.1,.13,.05);if(!o.mastro)c(.1,.42,.05,.004);else this.cil(M,'t_castelo',x,y+.1*r,z,.034,.026,o.mastro,g)},
  janela(M,x,y,z,a,w,o={}){if(this.anota)this.anota.push([x,y,z,a,w]);const c=Math.cos(a)*w/2,s=Math.sin(a)*w/2,h=w*1.57;M.face('t_janelac',[[x-c,y,z+s],[x+c,y,z-s],[x+c,y+h,z-s],[x-c,y+h,z+s]],[[0,0],[1,0],[1,1],[0,1]],{at:1,e:o.e||0xffc890})},
  torre(M,x,y,z,r,h,cor,o={}){const N=o.N||12,p={o:{cor:o.pedra||0xffffff},N,s:o.s||.5};this.cil(M,'t_castelo',x,y,z,r*1.12,r*1.02,h*.12,p);this.cil(M,'t_castelo',x,y+h*.12,z,r*1.02,r*.96,h*.88,p);this.cil(M,'t_castelo',x,y+h-.02,z,r*.96,r*1.22,r*.3,p);this.cil(M,'t_castelo',x,y+h+r*.28,z,r*1.22,r*1.22,r*.42,p);
    const yt=y+h+r*.7;if(o.ameia){for(let i=0;i<8;i++){const a=i/8*6.28319;M.caixa('t_castelo',x+Math.sin(a)*r*1.08,yt,z+Math.cos(a)*r*1.08,r*.34,r*.32,r*.34,{s:.5,costas:1})}this.cil(M,'t_castelo',x,yt-.02,z,r*1.2,0,.02,p)}
    this.cone(M,x,yt+(o.ameia?.05:0),z,r*(o.ameia?.95:1.42),(o.tel||2.6)*r,cor,{N,mastro:o.mastro});
    const jl=o.jl||(h<4?[[h*.55,0]]:[[h*.42,0],[h*.72,0]]);for(const[q,a]of jl)this.janela(M,x+Math.sin(a)*(r*1.0+.03),y+q,z+Math.cos(a)*(r*1.0+.03),a,Math.min(.34,r*.5))},
  // telhado de duas aguas sobre uma caixa, cumeeira no eixo x (ou z)
  sala(M,x,y,z,w,h,d,rh,tel,cor,o={}){M.caixa('t_castelo',x,y,z,w,h,d,{s:.5,costas:1,topo:0,cor:o.pedra});const b=.16,x0=x-w/2-b,x1=x+w/2+b,z0=z-d/2-b,z1=z+d/2+b,Y=y+h,s=o.ts||.6;
    if(o.z){const L=Math.hypot(w/2+b,rh),P=z1-z0,U=[[0,0],[P*s,0],[P*s,L*s],[0,L*s]];M.face(tel,[[x0,Y,z0],[x0,Y,z1],[x,Y+rh,z1],[x,Y+rh,z0]],U,{cor});M.face(tel,[[x1,Y,z1],[x1,Y,z0],[x,Y+rh,z0],[x,Y+rh,z1]],U,{cor});const e=.13;for(const xx of[x0,x1]){const F=[[xx,Y-e,z1],[x,Y+rh-e,z1],[x,Y+rh+.02,z1],[xx,Y+.02,z1]];M.face('t_tabua',xx<x?F:[F[1],F[0],F[3],F[2]],[[0,0],[L*.6,0],[L*.6,.12],[0,.12]],{cor:0xb09080})}for(const zz of[z1-b,z0+b])M.face('t_castelo',[[x-w/2,Y,zz],[x+w/2,Y,zz],[x,Y+rh*.96,zz],[x,Y+rh*.96,zz]],[[0,0],[w*.5,0],[w*.25,rh*.5],[w*.25,rh*.5]],{cor:o.pedra})}
    else{M.face(tel,[[x0,Y,z1],[x1,Y,z1],[x1,Y+rh,z],[x0,Y+rh,z]],[[0,0],[w*s,0],[w*s,rh*s*1.4],[0,rh*s*1.4]],{cor});M.face(tel,[[x1,Y,z0],[x0,Y,z0],[x0,Y+rh,z],[x1,Y+rh,z]],[[0,0],[w*s,0],[w*s,rh*s*1.4],[0,rh*s*1.4]],{cor});for(const xx of[x-w/2,x+w/2])M.face('t_castelo',[[xx,Y,z-d/2],[xx,Y,z+d/2],[xx,Y+rh*.96,z],[xx,Y+rh*.96,z]],[[0,0],[d*.5,0],[d*.25,rh*.5],[d*.25,rh*.5]],{cor:o.pedra})}},
  // casa de longe: paredes de enxaimel, telhado, porta e janelas acesas
  casinha(M,x,y,z,w,tel,cor,o={}){const d=w*.8,h=w*(o.h||.62),rh=w*.52,b=w*.09,Y=y+h,x0=x-w/2,x1=x+w/2,z1=z,z0=z-d,p=o.parede||0xffffff;M.caixa('t_lvel',x,y,z-d/2,w,h,d,{s:1/h,topo:0,costas:1,cor:p});
    const T=(q,u)=>M.face(tel,q,u,{cor});if(o.z){const m=[x,Y+rh];T([[x0-b,Y,z0-b],[x0-b,Y,z1+b],[x,m[1],z1+b],[x,m[1],z0-b]],[[0,0],[d,0],[d,rh*1.3],[0,rh*1.3]]);T([[x1+b,Y,z1+b],[x1+b,Y,z0-b],[x,m[1],z0-b],[x,m[1],z1+b]],[[0,0],[d,0],[d,rh*1.3],[0,rh*1.3]]);M.face('t_reboco',[[x0,Y,z1],[x1,Y,z1],[x,Y+rh*.95,z1],[x,Y+rh*.95,z1]],[[0,0],[.5,0],[.25,.4],[.25,.4]],{cor:p});this.janela(M,x,Y+rh*.12,z1+.03,0,w*.2)}
    else{const zm=z-d/2;T([[x0-b,Y,z1+b],[x1+b,Y,z1+b],[x1+b,Y+rh,zm],[x0-b,Y+rh,zm]],[[0,0],[w,0],[w,rh*1.3],[0,rh*1.3]]);T([[x1+b,Y,z0-b],[x0-b,Y,z0-b],[x0-b,Y+rh,zm],[x1+b,Y+rh,zm]],[[0,0],[w,0],[w,rh*1.3],[0,rh*1.3]]);for(const[q,s]of[[x0,-1],[x1,1]])M.face('t_reboco',[[q,Y,s>0?z1:z0],[q,Y,s>0?z0:z1],[q,Y+rh*.95,zm],[q,Y+rh*.95,zm]],[[0,0],[.5,0],[.25,.4],[.25,.4]],{cor:p})}
    for(const k of w>1.5?[-.28,.28]:[.2])this.janela(M,x+k*w,y+h*.34,z1+.03,0,w*.17);M.caixa('t_tabua',x+(w>1.5?0:-.2*w),y,z1+.02,w*.17,h*.5,.05,{s:1.2,cor:0xb09080});if(o.cham!==0)M.caixa('t_pedrav',x+w*.28,Y+rh*.3,z-d*.62,w*.12,rh*.95,w*.12,{s:1.5,costas:1})},
  // ---- penhasco: pontos do beiral, da esquerda para a direita de quem olha do lago ----
  BEIRA:[[27.9,7.4],[28.6,5],[29.6,2.4],[29.6,-1.2],[31.2,-4.4],[33.4,-7.2],[35,-8.2],[37.4,-8.2],[38.6,-6.6],[40.6,-5],[43.6,-4.4],[46.6,-5],[48.6,-6.6],[49.8,-8.2],[52.2,-8.2],[54,-7.4],[57,-8],[61,-6.6],[65,-3.4],[69,-1.6],[73,3],[76,9],[80,14],[86,20]],
  beira(x){const B=this.BEIRA;if(x<B[0][0])return 99;for(let i=1;i<B.length;i++)if(x<=B[i][0]&&B[i][0]>B[i-1][0])return lerp(B[i-1][1],B[i][1],(x-B[i-1][0])/(B[i][0]-B[i-1][0]));return 30},
  penhasco(M,pts,yt,yb,o={}){const L=[];let s=0;for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/.9));for(let k=0;k<n+(i===pts.length-2?1:0);k++){const q=k/n;L.push([lerp(a[0],b[0],q),lerp(a[1],b[1],q),s+l*q])}s+=l}
    const nor=i=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return[-dz/l,dx/l]},R=yt-yb>4?9:4,
      // o relevo: contrafortes largos que descem a parede inteira, talude no pe e tres prateleiras. sem sorteio por ponto, para a luz correr lisa
      dob=(s,h)=>{const q=s+.45*Math.sin(h*2.6+s*.21);return .5*Math.sin(q*.83+1.4*Math.sin(q*.31))+.3*Math.sin(q*1.93+1.7*Math.sin(q*.47)+1)},qd=x=>Math.min(1,.25+Math.min(Math.abs(x-36.2),Math.abs(x-51))/3.4),
      V=(i,j)=>{const[x,z,s]=L[i],n=nor(i),h=j/R,m=j===R?0:1,e=((1-h)*(1-h)*1.05+.32*(1-h)+m*(dob(s,h)*(1-.45*h)*qd(x)*.95+.13*Math.sin(h*17+Math.sin(s*.5)*1.1)))*(o.pr||1);return[x+n[0]*e,lerp(yb,yt,h)+(j&&m?.16*Math.sin(s*.7+j*2):0),z+n[1]*e]};
    {const g=new THREE.BufferGeometry(),p=[],u=[],c=[],ix=[],W=R+1,K=new THREE.Color(o.cor||0xf4d6bc);for(let i=0;i<L.length;i++)for(let j=0;j<=R;j++){const v=V(i,j),h=j/R,b=clamp((dob(L[i][2],h)+.75)/1.3,0,1),a=1.5*(.5+.5*b)*(.72+.28*Math.min(1,h*1.7));p.push(...v);u.push(L[i][2]/30.7+(o.u||0),(v[1]-yb)/7.75+(o.v||.02));c.push(K.r*a,K.g*a,K.b*a);if(i&&j){const A=(i-1)*W+j-1,B=i*W+j-1;ix.push(A,B,B+1,A,B+1,A+1)}}
     g.setIndex(ix);g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();const q=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:Gfx.tex('t_penhasco',1),vertexColors:true,side:THREE.DoubleSide,shadowSide:THREE.BackSide}));q.castShadow=q.receiveShadow=true;Gfx.scene.add(q)}
    for(let i=0;i<L.length-1;i++){
      // relva que cai um pouco pela borda
      const a=V(i,R),b=V(i+1,R),n=nor(i),n2=nor(i+1),q=.22+.4*hash(i,5),q2=.22+.4*hash(i+1,5);M.face('t_relva',[[a[0]+n[0]*.2,yt-q,a[2]+n[1]*.2],[b[0]+n2[0]*.2,yt-q2,b[2]+n2[1]*.2],[b[0]+n2[0]*.12,yt+.03,b[2]+n2[1]*.12],[a[0]+n[0]*.12,yt+.03,a[2]+n[1]*.12]],[[L[i][2]*.25,0],[L[i+1][2]*.25,0],[L[i+1][2]*.25,.14],[L[i][2]*.25,.14]],{});
      if(o.fundo!=null)M.face('t_relva',[[a[0]+n[0]*.12,yt+.03,a[2]+n[1]*.12],[b[0]+n2[0]*.12,yt+.03,b[2]+n2[1]*.12],[b[0],yt+.03,o.fundo],[a[0],yt+.03,o.fundo]].map((p,k)=>k>1?[k===2?L[i+1][0]:L[i][0],p[1],p[2]]:p),[[a[0]*.18,-a[2]*.18],[b[0]*.18,-b[2]*.18],[L[i+1][0]*.18,-o.fundo*.18],[L[i][0]*.18,-o.fundo*.18]],{})}},
  // ---- quedas ----
  matQ:null,
  queda(pai,x,y1,y0,z,w,o={}){const n=10,g=new THREE.BufferGeometry(),p=[],u=[],lb=o.labio??1.2,Pz=[];// labio curvo e depois a folha caindo
    for(let i=0;i<=4;i++){const a=i/4*1.5708;Pz.push([y1-(1-Math.cos(a))*.55,z-lb+lb*Math.sin(a)*(1)])}for(let i=1;i<=n;i++)Pz.push([lerp(y1-.55,y0,i/n),z+.35*Math.sqrt(i/n)]);if(o.canal)Pz.unshift([y1,z-lb-o.canal]);
    let L=0;const c=[0];for(let i=1;i<Pz.length;i++){L+=Math.hypot(Pz[i][0]-Pz[i-1][0],Pz[i][1]-Pz[i-1][1]);c.push(L)}for(let i=0;i<Pz.length-1;i++){const[a,b]=[Pz[i],Pz[i+1]],ab=i/(Pz.length-1),W0=w/2*(1+.12*ab),W1=w/2*(1+.12*(i+1)/(Pz.length-1)),q=[[-W0,a[0],a[1],c[i]],[W0,a[0],a[1],c[i]],[W1,b[0],b[1],c[i+1]],[-W1,b[0],b[1],c[i+1]]];for(const k of[0,3,2,0,2,1]){p.push(x+q[k][0],q[k][1],q[k][2]);u.push(q[k][0]/w+.5,q[k][3])}}
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));
    const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{t:{value:0},n:{value:Gfx.ruido},W:{value:w},L:{value:L},px:{value:o.px||11},ti:{value:new THREE.Vector3(...(o.tinta||[1,1,1]))},f0:{value:Gfx.scene.fog.color},f1:{value:Gfx.nebV}},vertexShader:'varying vec2 v;varying float z;void main(){v=uv;vec4 q=modelViewMatrix*vec4(position,1.);z=-q.z;gl_Position=projectionMatrix*q;}',fragmentShader:`varying vec2 v;varying float z;uniform float t,W,L,px;uniform sampler2D n;uniform vec3 f0,ti;uniform vec2 f1;void main(){vec2 q=floor(vec2(v.x*W,v.y)*px)/px;float vel=t*3.2,a=texture2D(n,vec2(q.x*.42,q.y*.05-vel*.045)).r,b=texture2D(n,vec2(q.x*1.1+.3,q.y*.11-vel*.1)).g,k=a*.62+b*.5;float e=abs(v.x-.5)*2.;
 vec3 c=mix(vec3(.22,.52,.74),vec3(.46,.76,.92),step(.46,k));c=mix(c,vec3(.72,.92,1.),step(.56,k));c=mix(c,vec3(.95,1.,1.),step(.66,k));float topo=1.-smoothstep(.0,.9,v.y);c=mix(c,vec3(.24,.6,.8),topo*.6);float pe=smoothstep(L-1.5,L,v.y+b*.7-.35);c=mix(c,vec3(.93,.99,1.),step(.5,pe));
 if(e>.9+.16*(texture2D(n,vec2(q.y*.3-vel*.12,.4)).r-.5)*2.)discard;c*=.86*ti;gl_FragColor=vec4(mix(c,f0,smoothstep(f1.x,f1.y,z)*.8),1.);}`});
    const M=new THREE.Mesh(g,m);pai.add(M);Gfx.anim.push((dt,t)=>{m.uniforms.t.value=t%400});return M},
  // nevoa ao pe da queda: nuvens de quadradinhos que sobem e somem
  bruma(x,y,z,w,n=10,s=1){let k=0;Gfx.anim.push(dt=>{const c=Gfx.c;if(Math.abs(c.x-x)>40)return;k+=dt;while(k>1/n){k-=1/n;Gfx.p({x:x+rnd(-w/2,w/2)*1.2,y:y+rnd(0,.3),z:z+rnd(-.1,.7),vx:rnd(-.35,.35),vy:rnd(.25,.9),s:rnd(.5,.9)*s,s1:rnd(1.4,2.2)*s,cor:Math.random()<.5?0xe8f6ff:0xb8d8f0,a:.26,vida:rnd(1.2,2.2),tipo:'fumaca',normal:1})}})},
  // ---- lago ----
  // terra: funcao(x,z) -> verdade onde ha margem. a distancia ate ela da a cor da agua e os aneis claros em volta das ilhas
  lago(terra){const x0=-14,z0=-14,w=112,d=76,R=3,A=w*R,B=d*R,D=new Float32Array(A*B).fill(99);for(let j=0;j<B;j++)for(let i=0;i<A;i++)if(terra(x0+(i+.5)/R,z0+(j+.5)/R))D[j*A+i]=0;
    const p=(i,j,k,q,c)=>{if(k<0||q<0||k>=A||q>=B)return;const v=D[q*A+k]+c;if(v<D[j*A+i])D[j*A+i]=v};for(let j=0;j<B;j++)for(let i=0;i<A;i++){p(i,j,i-1,j,1);p(i,j,i,j-1,1);p(i,j,i-1,j-1,1.414);p(i,j,i+1,j-1,1.414)}for(let j=B-1;j>=0;j--)for(let i=A-1;i>=0;i--){p(i,j,i+1,j,1);p(i,j,i,j+1,1);p(i,j,i+1,j+1,1.414);p(i,j,i-1,j+1,1.414)}
    const C=Plat.makeCanvas(A,B),X=C.getContext('2d'),I=X.createImageData(A,B);for(let i=0;i<A*B;i++){const v=clamp(D[i]/R/8,0,1)*255;I.data[i*4]=I.data[i*4+1]=I.data[i*4+2]=v;I.data[i*4+3]=255}X.putImageData(I,0,0);const K=Gfx.sua(new THREE.Texture(C));K.flipY=false;K.generateMipmaps=false;K.minFilter=K.magFilter=THREE.LinearFilter;K.needsUpdate=true;
    const m=new THREE.ShaderMaterial({transparent:true,uniforms:{t:{value:0},n:{value:Gfx.ruido},K:{value:K},O:{value:new THREE.Vector4(x0,z0,w,d)},f0:{value:Gfx.scene.fog.color},f1:{value:Gfx.nebV}},vertexShader:'varying vec2 w;varying float z;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xz;vec4 q=viewMatrix*p;z=-q.z;gl_Position=projectionMatrix*q;}',
     fragmentShader:`varying vec2 w;varying float z;uniform float t;uniform sampler2D n,K;uniform vec4 O;uniform vec3 f0;uniform vec2 f1;void main(){float px=z>34.?8.:14.;vec2 q=(floor(w*px)+.5)/px;vec2 m=(q-O.xy)/O.zw;float d=(m.x<0.||m.y<0.||m.x>1.||m.y>1.)?8.:texture2D(K,m).r*8.;
 float a=texture2D(n,q*.12+vec2(t*.016,t*.011)).r,b=texture2D(n,q*.31-vec2(t*.025,-t*.014)).g,k=a*.6+b*.5;float g=d+(b-.5)*.5+.09*sin(t*.9+q.x*.8+q.y*.6);
 vec3 c=mix(vec3(.13,.42,.55),vec3(.07,.27,.46),smoothstep(.4,2.6,g));c=mix(c,vec3(.035,.13,.31),smoothstep(2.2,6.5,g));c*=.72+k*.5;
 float r=0.;r=max(r,.95*(1.-smoothstep(.05,.12,abs(g-.2))));r=max(r,.55*(1.-smoothstep(.05,.1,abs(g-.72))));r=max(r,.3*(1.-smoothstep(.04,.09,abs(g-1.32))));c=mix(c,vec3(.62,.9,.95),r*.8);c+=vec3(.6,.82,1.)*smoothstep(.735,.79,k)*.42;
 float al=mix(.95,.74,smoothstep(.3,3.,d));al=max(al,r);float N=smoothstep(f1.x,f1.y,z)*.85;gl_FragColor=vec4(mix(c,f0,N),al);}`});
    const P=new THREE.Mesh(new THREE.PlaneGeometry(260,150,52,30),m);P.rotation.x=-Math.PI/2;P.position.set(40,this.AGUA,15);P.renderOrder=-3;Gfx.scene.add(P);Gfx.anim.push((dt,t)=>{m.uniforms.t.value=t%900})},
  // agua rasa num canal da cidade
  canal(x0,z0,w,d,y){Cena.agua(x0,z0,w,d,0x3a8cc0);const S=Gfx.scene.children,M=S[S.length-1];M.position.y=y},
  // ---- castelo ----
  // cada torre tem a sua coluna livre: nenhuma encosta noutra, e as janelas ficam acima do que passa na frente
  castelo(M,cx,y,cz){const T=0xffffff,A=0x8ea2ff,D=0xd2c8dc,to=(x,z,r,h,c,o)=>this.torre(M,cx+x,y,cz+z,r,h,c,o),cl={cor:0xfff4f0},jan=(x,h,z,w)=>this.janela(M,cx+x,y+h,cz+z,0,w);
    const F=[[-4.75,.9],[-2.8,2.6],[0,3.3],[2.8,2.6],[4.75,.9],[5.5,-3.4],[-5.5,-3.4]];for(const[i,j]of[[0,1],[1,2],[2,3],[3,4],[4,5],[6,0]])this.muro(M,'t_castelo',cx+F[i][0],cz+F[i][1],cx+F[j][0],cz+F[j][1],y,2,.46,{ameia:.3,s:.5,cordao:cl});
    to(...F[0],.58,2.75,T,{jl:[[1.25,0]]});to(...F[4],.58,2.75,T,{jl:[[1.25,0]]});to(...F[1],.56,2.5,T,{jl:[[1.2,0]]});to(...F[3],.56,2.5,T,{jl:[[1.2,0]]});to(...F[5],.6,4.1,T,{jl:[]});to(...F[6],.6,4.1,T,{jl:[]});
    // portao entre duas torres, com moldura de pedra
    for(const s of[-1,1])to(s*.88,3.3,.46,2.6,T,{jl:[[1.45,0]]});M.caixa('t_castelo',cx,y,cz+3.3,1.3,2.3,.66,{s:.5});M.face('t_tabua',[[cx-.33,y,cz+3.66],[cx+.33,y,cz+3.66],[cx+.33,y+1.05,cz+3.66],[cx-.33,y+1.05,cz+3.66]],[[0,0],[.5,0],[.5,.8],[0,.8]],{cor:0xb08c78});for(const s of[-1,1])M.caixa('t_castelo',cx+s*.38,y,cz+3.66,.1,1.05,.08,{s:.8,cor:cl.cor});M.caixa('t_castelo',cx,y+1.05,cz+3.66,.9,.15,.1,{s:.8,cor:cl.cor});
    // patio de dentro, um degrau acima, e o salao de telhado azul com o frontao no meio. pedra um pouco mais escura, para as ameias da frente aparecerem
    M.caixa('t_castelo',cx,y,cz-1.5,6.4,1.5,4.4,{s:.5,cor:D});
    this.sala(M,cx,y+1.5,cz-1.4,4.3,2.5,2.4,1.5,'t_kawara',0x9ab0ff,{pedra:D});
    this.sala(M,cx,y+1.5,cz-.3,1.8,2.75,1.9,1.15,'t_kawara',0x9ab0ff,{z:1,pedra:0xe4dae8});jan(0,3.86,.68,.42);
    to(-2.35,.35,.42,4.3,T,{jl:[]});to(2.35,.35,.42,4.3,T,{jl:[[3.86,0]]});
    to(-3.95,-1.9,.62,5.4,A,{jl:[[4.45,0]]});to(3.95,-2.1,.66,6.1,T,{jl:[[4.55,0],[5.42,0]],mastro:.85});
    to(0,-3.4,.88,8.4,A,{tel:3,jl:[[6.1,0],[7.3,0]],mastro:.95});to(-1.95,-4.8,.64,7.3,T,{jl:[[6.3,0]],mastro:.85});to(2,-4.8,.58,6.5,A,{jl:[[5.98,0]]});
    // bandeiras presas no mastro
    for(const[x,z,h,r,te,ma]of[[0,-3.4,8.4,.88,3,.95],[-1.95,-4.8,7.3,.64,2.6,.85],[3.95,-2.1,6.1,.66,2.6,.85]]){const Y=y+h+r*.7+te*r+.1*r+ma-.2,X=cx+x+.02,Z=cz+z;const g=new THREE.PlaneGeometry(.8,.34,4,1);g.translate(.4,0,0);const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xc83a50,side:THREE.DoubleSide}));q.position.set(X,Y,Z);Gfx.scene.add(q);const P=g.attributes.position;Gfx.anim.push((dt,t)=>{for(let i=0;i<P.count;i++)P.setZ(i,Math.sin(t*4+P.getX(i)*6)*.12*P.getX(i)*2);P.needsUpdate=true})}},
  ponteLonge(M,x0,z0,x1,z1,y,alt=.9){const n=12,P=k=>[lerp(x0,x1,k),y+alt*Math.sin(k*3.14159),lerp(z0,z1,k)];for(let i=0;i<n;i++){const a=P(i/n),b=P((i+1)/n);this.muro(M,'t_castelo',a[0],a[2],b[0],b[2],a[1]-.26,.4,.8,{y1:b[1]-.26,s:.5,o:{cor:0xc8bcca}});for(const s of[-1,1]){const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz),ox=-dz/l*.4*s,oz=dx/l*.4*s;this.muro(M,'t_castelo',a[0]+ox,a[2]+oz,b[0]+ox,b[2]+oz,a[1]+.1,.26,.12,{y1:b[1]+.1,s:.5,o:{cor:0xc8bcca}})}}
    for(const k of[.2,.5,.8]){const a=P(k);this.cil(M,'t_castelo',a[0],-.4,a[2],.34,.28,a[1]+.2,{N:8,o:{cor:0xc8bcca}})}},
  // ilha feita a mao: muro de pedra redondo e relva em cima
  ILHAS:[[35.2,14.6,3.3,2.5],[43.6,12.2,4,2.6],[51.8,15.6,3.4,2.5]],
  ilha(M,x,z,a,b,y){const N=22,P=(i,k,q)=>{const g=i/N*6.28319,j=1+.05*Math.sin(g*3+x);return[x+Math.sin(g)*a*k*j,q,z+Math.cos(g)*b*k*j]};for(let i=0;i<N;i++){const u=i*.5,v=u+.5;M.face('t_castelo',[P(i,1.04,-.4),P(i+1,1.04,-.4),P(i+1,1,y),P(i,1,y)],[[u,0],[v,0],[v,(y+.4)*.5],[u,(y+.4)*.5]],{cor:0xd8ccd0});const c=[x,y,z],p=P(i,1,y),q=P(i+1,1,y),U=p=>[p[0]*.2,-p[2]*.2];M.face('t_relva',[p,q,c,c],[U(p),U(q),U(c),U(c)],{})}},
};
Object.assign(Vel,{
  // ---- parapeitos: um desenho por bairro, em toda beirada de verdade. onde ha parapeito nao se passa, e onde se passa nao ha ----
  bordas(C){const L=C.L,V=[],ch=(x,z)=>(L[z]||[])[x],ok=(x,z)=>{const c=ch(x,z);return c!=null&&c!==' '},esc=(x,z)=>{for(const R of C.M.alto)if(R.length>5&&x+.5>=R[0]&&x+.5<R[2]&&z+.5>=R[1]&&z+.5<R[3])return R;return null};
    for(let z=0;z<C.h;z++)for(let x=0;x<C.w;x++){if(!ok(x,z))continue;for(const[a,b]of[[0,1],[1,0],[-1,0],[0,-1]]){const X=x+a,Z=z+b,e=.001,p=a>0?[[1-e,1-e],[1-e,e]]:a<0?[[e,e],[e,1-e]]:b>0?[[e,1-e],[1-e,1-e]]:[[1-e,e],[e,e]],y=p.map(q=>C.alt(x+q[0],z+q[1])),v=p.map(q=>ok(X,Z)?C.alt(clamp(x+q[0]+a*.01,X+e,X+1-e),clamp(z+q[1]+b*.01,Z+e,Z+1-e)):-9);if(Math.max(y[0]-v[0],y[1]-v[1])<=.3)continue;V.push({x,z,a,b,y,p:p.map(q=>[x+Math.round(q[0]),z+Math.round(q[1])]),e:!!esc(x,z),agua:!ok(X,Z)})}}return V},
  parapeitos(M,C){for(const B of this.bordas(C)){if(B.x===3&&B.a<0&&B.z>=9&&B.z<12)continue;const[P,Q]=B.p,i=.14,ox=-B.a*i,oz=-B.b*i,x0=P[0]+ox,z0=P[1]+oz,x1=Q[0]+ox,z1=Q[1]+oz,[ya,yb]=B.y,md=(ya+yb)/2;if(this.semBorda&&this.semBorda(B))continue;
      const cais=md<1&&!B.e&&B.x<36||md<1.0&&B.x>=46,o={fd:1,cor:0xc8bcc8,e:0x101016};
      if(cais&&B.agua){// beira da agua: guia de pedra, estacas de madeira e corda
        this.muro(M,'t_castelo',x0,z0,x1,z1,ya,.14,.28,{y1:yb,s:.5,o:{fd:1,cor:0xc8bcc4}});const h=(hash(P[0],P[1],7)+1)*.02;if((P[0]+P[1])%2===0){M.caixa('t_tabua',x0,ya-.6,z0,.17,1.22+h,.17,{s:1,fd:1,costas:1,cor:0xd0a884});M.caixa('t_latao',x0,ya+.52,z0,.2,.07,.2,{s:1,fd:1,costas:1})}
        const my=(ya+yb)/2+.3;const mx=(x0+x1)/2,mz=(z0+z1)/2,par=(P[0]+P[1])%2===0;P3.tubo(M,'t_tabua',[x0,par?ya+.5:my-.02,z0],[x1,par?my-.02:yb+.5,z1],.032,{N:5,o:{fd:1,cor:0xffe0b0}});continue}
      const alto=md>=V2.ALTO-.2&&!B.e;
      if(alto){// Alto: balaustre de pedra clara
        this.muro(M,'t_castelo',x0,z0,x1,z1,ya,.14,.3,{y1:yb,s:.6,o});this.muro(M,'t_castelo',x0,z0,x1,z1,ya+.62,.13,.3,{y1:yb+.62,s:.6,o});for(const k of[.17,.5,.83]){const x=lerp(x0,x1,k),z=lerp(z0,z1,k);P3.tubo(M,'t_castelo',[x,ya+.12,z],[x,ya+.38,z],.05,{r1:.1,N:6,o:{fd:1,e:0x18181e}});P3.tubo(M,'t_castelo',[x,ya+.38,z],[x,ya+.64,z],.1,{r1:.05,N:6,o:{fd:1,e:0x18181e}})}
        if((B.x+B.z)%4===0){M.caixa('t_castelo',x0,ya,z0,.36,.9,.36,{s:.8,fd:1,costas:1,cor:0xc8bcc8});M.caixa('t_castelo',x0,ya+.9,z0,.24,.12,.24,{s:.8,fd:1,costas:1,cor:0xffe0a0})}}
      else{// Baixa e escadas: muro cheio de pedra com tampo
        this.muro(M,'t_castelo',x0,z0,x1,z1,ya-(B.e?.3:0),.56+(B.e?.3:0),.26,{y1:yb-(B.e?.3:0),s:.5,o:{fd:1,cor:0xb4a8b6}});this.muro(M,'t_castelo',x0,z0,x1,z1,ya+.56,.1,.36,{y1:yb+.56,s:.5,o:{fd:1,cor:0xc8bcc8}})}}},
  // ---- a ponte de pedra ate a ilha ----
  ponte(M,C){const y=x=>C.alt(clamp(x,36.01,45.99),29.5),A=[[36.4,40.4],[41.2,45.4]],arco=x=>{for(const[a,b]of A)if(x>a&&x<b){const m=(a+b)/2,r=(b-a)/2;return Math.max(0,Math.sqrt(Math.max(0,1-Math.pow((x-m)/r,2)))*1.02)}return -.4},n=60,s=.5;for(let i=0;i<n;i++){const x0=36+i/n*10,x1=36+(i+1)/n*10,a=arco(x0),b=arco(x1),Y0=y(x0)-.01,Y1=y(x1)-.01;for(const[z,f]of[[31.02,1],[27.98,-1]]){const p=[[x0,a,z],[x1,b,z],[x1,Y1,z],[x0,Y0,z]];M.face('t_castelo',f>0?p:[p[1],p[0],p[3],p[2]],(f>0?p:[p[1],p[0],p[3],p[2]]).map(q=>[q[0]*s,q[1]*s]),{cor:0xe0d4d8});
        // aduelas claras na borda do arco
        if(a>.02&&b>.02){const h=.2,q=[[x0,a,z+f*.05],[x1,b,z+f*.05],[x1,b+h,z+f*.05],[x0,a+h,z+f*.05]];M.face('t_marmore',f>0?q:[q[1],q[0],q[3],q[2]],[[i*.12,0],[i*.12+.12,0],[i*.12+.12,.1],[i*.12,.1]],{})}}
      M.face('t_castelo',[[x0,a,28],[x1,b,28],[x1,b,31],[x0,a,31]],[[x0*s,0],[x1*s,0],[x1*s,1.5],[x0*s,1.5]],{cor:0x8c8498})}
    for(const x of[40.8])for(const z of[27.7,31.3])this.cil(M,'t_castelo',x,-.4,z,.55,.42,2.2,{N:8,o:{cor:0xe0d4d8}})},
  // corredeira: a agua que sai da parede do Alto, corre pelo canal e cai no cais
  // ---- a cidade inteira ----
  monta(m,C){this.partes=[];const S=Gfx.scene,Y=V2,fu=Cena.fumo;let ny=0;Cena.fumo=function(x,y,z){return fu.call(this,x,y+ny,z)};const niv=(y,f,o)=>{ny=y;try{const G=Cena.nivel(y,f,o);this.partes.push(G);return G}finally{ny=0}},longe=G=>{G.traverse(q=>{if(q.isMesh){q.castShadow=false;q.receiveShadow=false}});return G};
    try{this.fundo(longe,niv);this.cidade(m,C,niv)}finally{Cena.fumo=fu}},
  // depois que o mapa inteiro foi montado: o chao, os degraus e as pecas soltas da cidade viram poucas malhas
  fecha(){const L=Gfx.scene.children.filter(q=>q.isMesh&&!q.position.lengthSq()&&!q.rotation.x&&!q.rotation.y);for(const G of this.partes.slice(1))for(const q of G.children)L.push(q);for(const q of this.junta(L,{corta:34}))Gfx.scene.add(q);
    // barco balanca inteiro: vira poucas malhas dentro dele mesmo, e nao gasta sombra em cima da agua
    for(const B of this.barcos){const Q=[];B.traverse(q=>{if(!q.isMesh)return;q.castShadow=false;if(q.parent===B)Q.push(q)});for(const q of this.junta(Q,{raiz:B}))B.add(q)}},
  fundo(longe,niv){const S=Gfx.scene,Y=V2;
    // ceu do fundo de batalha do cais, serra e bruma
    const im=Gfx.imgs.c_cais,ceu=Gfx.tex('c_cais').clone();ceu.repeat.set(.62,.2);ceu.offset.set(.02,.8);ceu.needsUpdate=true;const qd=(t,x,y,z,w,h,o={})=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(Object.assign({map:t,fog:false,depthWrite:false},o)));q.position.set(x,y,z);q.renderOrder=o.renderOrder||-6;delete o.renderOrder;S.add(q);return q};
    qd(ceu,42,23,-74,190,40);
    {const c=Plat.makeCanvas(2,128),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(90,120,184,0)');g.addColorStop(.55,'rgba(104,128,190,.9)');g.addColorStop(1,'rgba(92,116,178,1)');x.fillStyle=g;x.fillRect(0,0,2,128);qd(new THREE.CanvasTexture(c),42,4,-73,190,22,{transparent:true})}
    for(const[n,z,w,h,y,ox]of[['t_serra1',-66,150,20,9,0],['t_serra2',-52,150,17,6.4,.37]]){const t=Gfx.tex(n).clone();t.wrapS=THREE.RepeatWrapping;t.repeat.set(1.6,1);t.offset.x=ox;t.magFilter=THREE.NearestFilter;t.needsUpdate=true;qd(t,42,y,z,w,h,{transparent:true,alphaTest:.4})}
    // penhasco, planalto, castelo e bairros altos ao longe: tudo que o lago reflete
    const G=longe(niv(0,(M,g)=>{this.penhasco(M,this.BEIRA,Y.ALTO,-.6,{fundo:-34});
      this.castelo(M,this.CX,Y.ALTO,this.CZ);
      // o rio em cima do planalto
      
      // casas do planalto: verde-azulado e azul de um lado, jardins do outro
      const T=[['t_telhaa',0xffffff],['t_telhaa',0xffffff],['t_kawara',0x9ab0ff],['t_telhaa',0xc8ffe8]];for(let i=0;i<30;i++){const lado=i<17,x=lado?22+hash(i,3)*12.5:53.6+hash(i,3)*24,z=lado?-3-hash(i,4)*17:-10-hash(i,4)*13;if(lado&&z>this.beira(Math.max(28,x))-3||x>66&&z>-12+0)continue;if(Math.abs(x-36)<2.4)continue;const t=T[i%4];this.casinha(M,x,Y.ALTO,z,1.5+hash(i,6)*.9,t[0],t[1],{z:i%3===0})}
      for(let i=0;i<34;i++){const x=30+hash(i,13)*50,b=this.beira(x),z=b-1.2-hash(i,14)*6;if(x<30||Math.abs(x-this.CX)<9.5||x>73)continue;Cena.planta(M,'Tpt'[i%3],x,Y.ALTO,z,{e:.42+.3*hash(i,15)})}
      // muralha do norte, com torres
      const W=[[-6,-15],[4,-17],[14,-19],[24,-21],[33,-23],[43,-24.5],[54,-23],[64,-20],[72,-15]];for(let i=0;i<W.length-1;i++)this.muro(M,'t_castelo',W[i][0],W[i][1],W[i+1][0],W[i+1][1],Y.ALTO,2.8,.7,{ameia:.34,s:.4});for(const[x,z]of W)if(x!==43)this.torre(M,x,Y.ALTO,z,.95,4,0xffffff,{s:.4,jl:[[3,0]]});
      // Aneis do Rio: ilhas so de paisagem, ligadas por pontes
      for(const[i,[x,z,a,b]]of this.ILHAS.entries()){this.ilha(M,x,z,a,b,.7);const n=[5,6,5][i];for(let k=0;k<n;k++){const g=k/n*6.283+i,X=x+Math.sin(g)*a*.58,Z=z+Math.cos(g)*b*.5;this.casinha(M,X,.7,Z,1.05+.35*hash(k,i,3),k%3?'t_telhav':'t_telhaa',0xffffff,{z:k%2})}Cena.planta(M,'p',x+.2,.7,z+.1,{e:.6});Cena.planta(M,'T',x-a*.7,.7,z+.2,{e:.38})}
      this.ponteLonge(M,38.2,14.2,40,13,.7);this.ponteLonge(M,47.3,13,48.8,14.6,.7);this.ponteLonge(M,55,15.4,64.5,11.4,.75,1.2);
      // margem do leste, embaixo: outra Baixa, com telhado de barro
      const E=[[61,6],[63.5,9],[64.5,13],[67,17],[71,21],[78,27]];this.penhasco(M,[[58,-1],...E],1.3,-.6,{fundo:-9,pr:.5,cor:0xd4bca4,u:.4,v:.45});for(let i=0;i<16;i++){const k=i/16,x=64+hash(i,31)*13,z=2+hash(i,32)*12;if(z>4+(x-62)*1.6)continue;this.casinha(M,x,1.33,z,1.5+.7*hash(i,33),i%4?'t_telhav':'t_telhaa',0xffffff,{z:i%2})}
    },{semLuz:1}));
    this.queda(G,36.2,Y.ALTO+.1,this.AGUA,-6.9,2.5,{canal:2});this.queda(G,51,Y.ALTO+.1,this.AGUA,-6.9,2.5,{canal:2});for(const x of[36.2,51]){this.canal(x-1.25,-26,2.5,17.4,Y.ALTO+.06)}for(const x of[36.2,51])this.bruma(x,.2,-6,3,9,1.5);
    // o que fica de costas para todo lugar de onde a camera olha nao vai para a placa de video
    {const O=[];for(const x of[-12,30,75])for(const y of[-26,2,26])for(const z of[9,48])O.push(new V3(x,y,z));for(const q of this.junta(G.children.slice(),{olho:O}))G.add(q)}
    // reflexo: a mesma malha de cabeca para baixo, vista atraves da agua
    const E=new THREE.Group();for(const q of G.children)if(q.isMesh&&!(q.userData.malha&&this.SEMR.has(q.userData.malha.t))){const r=new THREE.Mesh(q.geometry,q.material);r.castShadow=r.receiveShadow=false;E.add(r)}E.scale.y=-1;E.position.y=this.AGUA*2;S.add(E);this.reflexo=E;
    const terra=(x,z)=>{if(x<3&&z<24.4)return true;if(x>=27.5&&z<this.beira(x)+.9)return true;if(x<28&&z<8)return true;for(const[a,b,c,d]of this.ILHAS)if(Math.hypot((x-a)/c,(z-b)/d)<1.04)return true;if(x>58){const E=[[58,-1],[61,6],[63.5,9],[64.5,13],[67,17],[71,21],[78,27],[99,40]];for(let i=1;i<E.length;i++)if(x<=E[i][0])return z<lerp(E[i-1][1],E[i][1],(x-E[i-1][0])/(E[i][0]-E[i-1][0]))+.5}const c=(Campo.L[Math.floor(z)]||[])[Math.floor(x)];return c!=null&&c!==' '&&!(x>=36&&x<46&&z>=28&&z<31&&!(x>40.3&&x<41.3))};this.lago(terra)},
});
Object.assign(Vel,{
  // lume baixo em cima do parapeito: pe de latao, vidro aceso e chapeu
  lume(M,x,y,z,o={}){M.caixa('t_latao',x,y,z,.16,.1,.16,{s:.8,fd:1,costas:1});M.caixa('t_latao',x,y+.1,z,.14,.24,.14,{s:.4,fd:1,costas:1,cor:0xffd890,e:0xffb850});M.caixa('t_latao',x,y+.34,z,.2,.06,.2,{s:.8,fd:1,costas:1});Cena.luzes.push({x,y:y+.3,z:z+.15,cor:0xffb060,f:o.f||.5,r:o.r||3.6,pisca:1})},
  relva(M,x0,z0,x1,z1,y,cor){const n=6;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=lerp(x0,x1,i/n),b=lerp(x0,x1,(i+1)/n),c=lerp(z0,z1,j/n),d=lerp(z0,z1,(j+1)/n);M.face('t_relva',[[a,y,d],[b,y,d],[b,y,c],[a,y,c]],[[a*.2,-d*.2],[b*.2,-d*.2],[b*.2,-c*.2],[a*.2,-c*.2]],{cor})}},
  // cacho de glicinia preso no alto da parede
  cacho(M,x,y,z,w,h,f){M.face('p_glicinia',[[x-w/2,y-h,z],[x+w/2,y-h,z],[x+w/2,y,z],[x-w/2,y,z]],f?[[1,0],[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1],[0,1]],{at:1,e:0x2a2438})},
  cidade(m,C,niv){const S=Gfx.scene,Y=V2,oc=(...L)=>{for(const[x,z]of L)C.L[Math.floor(z)][Math.floor(x)]='H'},ac=cap()===2&&!F('rank2');
    this.parapeitos(m,C);
    // espelho do primeiro degrau de cada escada, para nao abrir fresta
    for(const[a,b,z,y]of[[18,21,12,Y.ALTO],[24,27,23,Y.MEIO]])m.face('t_castelo',[[a,y-.2,z],[b,y-.2,z],[b,y,z],[a,y,z]],[[0,0],[1.5,0],[1.5,.1],[0,.1]],{cor:0xb4a8b6});
    // ================= chao em volta da cidade =================
    this.relva(m,-24,-34,28.3,8,Y.ALTO-.03);this.relva(m,-24,8,2.2,13.4,Y.ALTO-.03);this.relva(m,-24,13,2.6,24.6,Y.MEIO-.1);this.penhasco(m,[[-24,13.4],[-10,13.6],[2.4,13.3]],Y.ALTO-.05,Y.MEIO-.2,{pr:.5,u:.2,v:.5});this.penhasco(m,[[-24,25],[-12,25.4],[-4,24.6],[2.9,24.2]],Y.MEIO-.1,-.5,{pr:.7,u:.6,v:.3});
    for(const[ch,x,z,y,e]of[['T',-1.2,11.4,Y.ALTO-.05,1],['T',-4,9,Y.ALTO-.05,1.1],['T',.2,6,Y.ALTO-.05,.9],['t',-3.4,15.6,Y.MEIO-.1,.9],['T',-1,18.8,Y.MEIO-.1,1],['p',.4,21.6,Y.MEIO-.1,.9],['T',-4.6,21,Y.MEIO-.1,1.1],['p',-1.6,23.6,Y.MEIO-.1,.8]])Cena.planta(m,ch,x,y,z,{e});
    // ================= muralha do oeste e a porta por onde a Frosty chega =================
    const mu=(z0,z1,y,h)=>this.muro(m,'t_castelo',2.1,z0,2.1,z1,y,h,.8,{ameia:.34,s:.45});mu(-9,8.6,Y.ALTO-.4,3.1);mu(13,23.4,Y.MEIO-.4,4.6);this.muro(m,'t_castelo',-6,-15,2.1,-9,Y.ALTO-.4,3.1,.8,{ameia:.34,s:.45});
    this.torre(m,2.1,Y.ALTO-.4,8.5,.82,3.9,0xffffff,{s:.45,jl:[[2.3,1.05]]});this.torre(m,2.1,Y.MEIO-.4,13,.86,7.3,0xffffff,{s:.45,jl:[[2.3,1.05],[5.7,.5]]});this.torre(m,2.1,-.4,23.7,.95,6.6,0xffffff,{s:.45,jl:[[2.4,.45],[4.9,.45]]});
    this.muro(m,'t_castelo',2.1,9.2,2.1,12.3,Y.ALTO+2.5,.9,.8,{ameia:.3,s:.45});for(const f of[-1,1]){m.caixa('t_tabua',2.1,Y.ALTO,10.7+f*.72,.2,2.5,1.4,{s:.62,costas:1,cor:0xd0a890});for(const y of[.45,1.75])m.caixa('t_latao',2.1,Y.ALTO+y,10.7+f*.72,.26,.14,1.36,{s:.8,costas:1});m.caixa('t_latao',2.24,Y.ALTO+1.05,10.7+f*.16,.08,.26,.1,{s:.8})}m.face('t_muro',[[1,Y.ALTO+.01,12.2],[3,Y.ALTO+.01,12.2],[3,Y.ALTO+.01,9.2],[1,Y.ALTO+.01,9.2]],[[0,0],[.7,0],[.7,1],[0,1]],{});m.face('t_terra',[[-14,Y.ALTO,11.8],[1.2,Y.ALTO,11.9],[1.2,Y.ALTO,9.5],[-14,Y.ALTO,9]],[[0,0],[4,0],[4,.8],[0,.8]],{cor:0xffe0c0});
    // ================= Alto-Velaryn =================
    niv(Y.ALTO,k=>{Cena.casa3d(k,8,7.75,6.6,'guilda');Cena.casa3d(k,17.2,7.75,5.8,'sobrado',{cor:0xf0f0ff});if(F('rank'))Cena.placa('c_quadro',4.5,8.55,1.7,{fundo:.5});
      for(const[x,z,f]of[[12.4,8.5,1],[21.4,12.3,0],[4.5,12.3,1]]){Cena.poste(k,x,z,{flip:f});oc([x,z])}
      // praca: bancos em volta do fogo, canteiros e dois bordos
      for(const[x,z,w,d]of[[12.6,11.9,1.5,.42],[16.4,11.9,1.5,.42]]){k.caixa('t_tabua',x,.3,z,w,.1,d,{s:.8,costas:1});for(const s of[-1,1])k.caixa('t_castelo',x+s*w*.36,0,z,.16,.3,d*.9,{s:.8,costas:1});oc([x-.5,z],[x+.4,z])}
      Cena.planta(k,'M',27.1,0,8.7,{e:.92});oc([27.1,8.7]);for(const[x,z,e]of[[22.6,8.4,.9],[25.9,8.5,.8],[27.3,9.7,.7]]){Cena.planta(k,'b',x,0,z,{e})}oc([22.6,8.4],[25.9,8.5]);
      // luneta do terraco
      k.caixa('t_castelo',26.6,0,11.6,.3,.8,.3,{s:.8,costas:1});P3.tubo(k,'t_latao',[26.4,.95,11.8],[26.95,1.2,11.15],.09,{r1:.13,N:8});oc([26.6,11.6]);
      Cena.barril(k,11.9,8.5,.95);Cena.barril(k,21.5,4.6,1);Cena.planta(k,'b',3.6,0,7.4,{e:.8});oc([3.5,7.5])},{});
    // rua de tras, um degrau acima, e as casas que sobem o morro
    this.muro(m,'t_castelo',2.4,3.75,27.6,3.4,Y.ALTO-.1,1.9,.5,{s:.45});this.relva(m,-10,-34,27.2,3.4,Y.ALTO+1.72);this.muro(m,'t_castelo',27.4,3.4,27.4,-8,Y.ALTO-.2,1.95,.4,{s:.45});
    niv(Y.ALTO+1.75,k=>{for(const[x,l,f,c]of[[5.6,5,0,0xffffff],[12.6,4.8,1,0xf0f4ff],[22.6,5,0,0xffffff]])Cena.casa3d(k,x,2,l,'sobrado',{flip:f,cor:c});for(const[x,z,w,i]of[[17.4,1.6,2.3,0],[2.2,-2.6,2.4,1],[8.8,-2.8,2.6,0],[15.4,-2.2,2.3,1],[19.6,-3.4,2.6,0],[25,-2.6,2.2,1],[6,-6.4,2.4,1],[12.4,-6.8,2.6,0],[22,-7.2,2.4,0]])this.casinha(k,x,z<-5?1.3:z<-2?.6:0,z,w,i?'t_kawara':'t_telhaa',i?0x9ab0ff:0xffffff,{z:i});for(const[c,x,z,e]of[['T',9.2,1.8,.7],['p',26.4,1.4,.9],['T',19.6,.6,.75],['p',15,.8,.8],['T',.2,.4,.8]])Cena.planta(k,c,x,0,z,{e})},{});
    // jardim entre a rua de tras e o terraco
    for(const[c,x,z,e]of[['T',23.6,5.2,.7],['p',25.6,6.4,.85],['b',24.4,7.2,.9],['b',22.9,6.8,.8],['T',27,4.6,.6],['b',26.7,7,.8]])Cena.planta(m,c,x,Y.ALTO,z,{e});
    // ================= Baixa Luminaria =================
    niv(Y.MEIO,k=>{{// a chamine e vista de cima, do Alto: pedra no corpo, tampa de pedra e a boca escura
      let q=null;const f=Cena.fumo,c=PLANTAS.forja.cham[0],t=c[3];Cena.fumo=function(...a){q=a;return f.apply(this,a)};c[3]='t_castelo';Cena.casa3d(k,6.4,16.75,5.3,'forja');c[3]=t;Cena.fumo=f;
      if(q){const y=q[1]-.23;k.caixa('t_castelo',q[0],y,q[2],.62,.2,.62,{s:.7,costas:1,cor:0xb8a8b0});k.caixa('t_castelo',q[0],y+.2,q[2],.42,.12,.42,{s:.9,costas:1,cor:0x9a8a94});k.caixa('t_castelo',q[0],y+.32,q[2],.28,.012,.28,{s:.7,cor:0x140c14})}}
    Cena.casa3d(k,13,16.75,5.4,'sobradoV',{cor:0xfff0e0});Cena.mesa(k,15.4,17.8,1.1,.7);for(const x of[14.4,16.4])k.caixa('t_tabua',x,0,17.8,.4,.36,.4,{s:.8});oc([15.4,17.8],[14.4,17.8],[16.4,17.8]);
      for(const[x,z,f]of[[9.9,17.4,1],[4.4,22.3,1],[23.6,17.4,1],[32.4,22.3,0]]){Cena.poste(k,x,z,{flip:f});oc([x,z])}
      Cena.banca3(k,26.4,14.9,1.9);oc([25.6,14.9],[26.4,14.9],[27.1,14.9]);
      Cena.fonte3(k,28,18.9,ac?{cor:0x7ec81e,parada:1,ralo:1}:{});lampada(28,19.1,{y:1.1,cor:ac?0x90ff40:0x80c8ff,f:.8});
      for(const[x,z,e]of[[30.7,14.6,.9],[32.3,14.7,.8]])Cena.planta(k,'b',x,0,z,{e});oc([30.7,14.6],[32.3,14.7]);Cena.planta(k,'M',24.2,0,14.6,{e:.72});oc([24.2,14.6]);
      for(const[x,z,s]of[[3.7,18.2,1],[3.7,19.1,.9],[17.4,13.6,.95],[16.6,13.5,.9]])Cena.barril(k,x,z,s);for(const[x,z]of[[3.6,21.4],[18.2,22.3]]){Cena.planta(k,'b',x,0,z,{e:.8});oc([x,z])}
      // lenha da forja
      for(let i=0;i<5;i++)P3.tubo(k,'t_lenha',[9.75+(i%3)*.02,.12+(i>2?.2:0),17.1+(i%3)*.24+(i>2?.12:0)],[9.75+.02,.12+(i>2?.2:0),17.1+(i%3)*.24+(i>2?.12:0)],.1,{N:6})},{});
    // glicinia e era na parede alta da praca
    for(let i=0;i<5;i++){const x=23.6+i*.72+hash(i,3)*.2;if(Math.abs(x-22)<1.2)continue;this.cacho(m,x,Y.ALTO+.1,13.09+.03*(i%3),1.5,1.35+hash(i,5)*.8,i%2)}for(let i=0;i<4;i++)this.cacho(m,28.4+i*1.3,Y.MEIO+.7,23.16+.02*i,1.6,1.1+hash(i,8)*.7,i%2);
    // canal: a agua sai da parede do Alto, passa por baixo da pontezinha e cai no lago
    this.canal(21,13,2,10.2,Y.MEIO-.26);for(const s of[-1,1]){m.caixa('t_castelo',22+s*.78,Y.MEIO-.2,13.12,.3,1.9,.34,{s:.6})}m.caixa('t_castelo',22,Y.MEIO+1.55,13.12,1.86,.32,.38,{s:.6});m.caixa('t_rocha',22,Y.MEIO-.3,13.02,1.3,1.85,.05,{s:.6,cor:0x303850});this.queda(S,22,Y.MEIO+1.35,Y.MEIO-.26,13.16,1.02,{labio:.1,px:16});this.bruma(22,Y.MEIO-.1,13.5,1,3,.4);this.queda(S,22,Y.MEIO-.24,.05,23.12,1.86,{labio:.3,px:14});this.bruma(22,.2,23.8,1.6,4,.6);
    m.caixa('t_castelo',22,Y.MEIO-.2,20.93,1.98,.2,.12,{s:.6});
    // ================= Margem dos Estaleiros =================
    niv(Y.CAIS,k=>{Cena.casa3d(k,12.5,26.75,5.2,'sobradoA',{cor:0xf0f0ff});Cena.casa3d(k,18.35,26.75,4.6,'sobradoA',{flip:1,cor:0xffece4});
      for(const[x,z,f]of[[9.5,27.4,1],[15.4,27.4,0],[20.5,27.4,1],[27.6,27.3,0],[35.4,27.4,0]]){Cena.poste(k,x,z,{flip:f});oc([x,z])}
      Cena.guindaste3(k,33.2,25.2,{});oc([33.2,25.2]);for(const[x,y,z]of[[29.5,0,24.6],[30.5,0,24.6],[30,.92,24.6],[31.5,0,24.8],[28.5,0,25.4]]){Cena.caixote(k,x,y,z);if(!y)oc([x,z])}for(const[x,z,s]of[[27.7,24.7,1],[29.5,25.7,.95],[32.3,26,1],[8.5,23.6,.9],[8.5,24.4,.8],[34.2,31.4,1]])Cena.barril(k,x,z,s);oc([27.7,24.7],[29.5,25.7]);
      for(const[x,z,r]of[[24.6,31.5,.34],[17.4,31.5,.3]]){Cena.corda3(k,x,z,r);oc([x,z])}},{});
    const nb=S.children.length;barco(m,16.4,35.4,5.6);barco(m,28.6,34.3,4.4);barco(m,5.6,29.4,3.4,1);barco(m,42.4,35,4.2);barco(m,33.4,21.4,4);this.barcos=S.children.slice(nb).filter(q=>q.isGroup);
    // ================= ponte e Aneis do Rio =================
    this.ponte(m,C);for(const x of[36.3,39.8,42.2,45.7])for(const z of[28.12,30.88])this.lume(m,x,C.alt(x,29.5)+.66,z,{f:.42});
    niv(Y.CAIS,k=>{Cena.torre3d(k,54,27.75,3.1,{pe:2.4});oc([52.5,27.5],[53.5,27.5],[54.5,27.5],[55.5,27.5],[52.5,26.5],[53.5,26.5],[54.5,26.5],[55.5,26.5],[53.5,25.5],[54.5,25.5]);
      for(const[x,y,z]of[[50.5,0,25.6],[49.5,0,25.6],[50,.92,25.6]]){Cena.caixote(k,x,y,z);if(!y)oc([x,z])}for(const[x,z,s]of[[51.4,26.3,1],[48.5,26.2,.95],[53.6,32.4,1]])Cena.barril(k,x,z,s);oc([51.4,26.3],[48.5,26.2]);
      for(const[x,z]of[[47.6,31.6],[52.2,32.8]]){Cena.planta(k,'b',x,0,z,{e:.8});oc([x,z])}Cena.poste(k,46.5,31.4,{flip:1});oc([46.5,31.4]);
      // portao das docas: dois pilares, travessa e lanternas; o tablado segue para fora do mapa
      for(const z of[28.72,31.28]){k.caixa('t_castelo',57.3,0,z,.6,2.5,.52,{s:.6,costas:1});k.caixa('t_castelo',57.3,2.5,z,.76,.18,.68,{s:.6,costas:1});Cena.corpos&&Cena.corpos.push([57,z-.26,57.6,z+.26])}k.caixa('t_tabua',57.3,2.68,30,.34,.3,3.3,{s:.7,costas:1});k.caixa('t_tabua',57.3,3,30,.5,.12,3.7,{s:.7,costas:1,cor:0xd0a080});for(const z of[29.2,30.8]){P3.tubo(k,'t_latao',[57.3,2.7,z],[57.3,2.35,z],.02,{N:4});this.lume(k,57.3,1.95,z,{f:.32,r:3.4})}},{});
    for(let i=0;i<14;i++)m.caixa('t_conves',60.4+i*.8,Y.CAIS-.14,30,.76,.13,2,{s:.7,costas:1,cor:i%2?0xffe0b0:0xf0c890});for(let i=0;i<5;i++)for(const z of[29.1,30.9])m.caixa('t_tabua',60.5+i*2.4,-.5,z,.2,2.1,.2,{s:1,costas:1,cor:0xd0a884});
    niv(Y.CAIS,k=>{for(const[x,z,w]of[[66,27.4,3.4],[71.4,28,3.8]])this.casinha(k,x,0,z,w,'t_kawara',0xaebcff,{});k.caixa('t_conves',69,-.12,27,12,.1,5,{s:.6})},{semLuz:1});
  },
});
// ---- menos chamadas: junta o cenario parado que usa a mesma textura e a mesma luz, com a cor passada para os vertices ----
// cada malha guarda a textura e as opcoes com que nasceu
{const p=Malha.prototype.poe;Malha.prototype.poe=function(){const S=Gfx.scene.children,n=S.length;p.call(this);Object.values(this.k).forEach((L,i)=>{S[n+i].userData.malha={t:L.t,o:L.o}})}}
Object.assign(Vel,{
  // nao precisam fazer sombra: chapas coladas na parede e chao
  SEMS:new Set(['t_janelac','p_glicinia','t_relva','t_calcada2','t_mosaico','t_lajota','t_terra','t_latao','t_arcr']),
  // no reflexo do lago so entra o que aparece de verdade
  SEMR:new Set(['t_tabua','t_pedrav','t_reboco']),
  junta(L,o={}){const K=new Map(),v=new V3(),n=new V3(),N3=new THREE.Matrix3(),d=new V3();for(const q of L){const f=q.userData.malha;if(!f||f.o.bal)continue;const m=q.material,t=f.t;if(this.SEMS.has(t))q.castShadow=false;q.updateWorldMatrix(true,false);const X=q.matrixWorld.clone();if(o.raiz)X.premultiply(new THREE.Matrix4().copy(o.raiz.matrixWorld).invert());N3.getNormalMatrix(X);const g=q.geometry,P=g.attributes.position,U=g.attributes.uv,N=g.attributes.normal,c=m.color,op=f.o;
      for(let i=0;i<P.count;i+=3){v.fromBufferAttribute(P,i).applyMatrix4(X);const k=[t,op.e||0,+!!op.at,op.jan||0,+!!op.fd,+q.castShadow,o.corta&&v.x>=o.corta?1:0].join('|');let G=K.get(k);if(!G)K.set(k,G={m,f,s:q.castShadow,r:q.receiveShadow,p:[],u:[],n:[],c:[]});
        n.fromBufferAttribute(N,i).applyMatrix3(N3);if(o.olho&&!o.olho.some(e=>d.copy(e).sub(v).dot(n)>0))continue;
        for(let j=i;j<i+3;j++){v.fromBufferAttribute(P,j).applyMatrix4(X);n.fromBufferAttribute(N,j).applyMatrix3(N3);G.p.push(v.x,v.y,v.z);G.n.push(n.x,n.y,n.z);G.u.push(U.getX(j),U.getY(j));G.c.push(c.r,c.g,c.b)}}
      q.parent.remove(q);g.dispose()}
    const R=[];for(const G of K.values()){if(!G.p.length)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(G.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(G.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(G.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(G.c,3));G.m.color.setRGB(1,1,1);G.m.vertexColors=true;G.m.needsUpdate=true;const q=new THREE.Mesh(g,G.m);q.castShadow=G.s;q.receiveShadow=G.r;q.userData.malha=G.f;R.push(q)}return R},
});
