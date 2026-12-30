// Barcos e dirigiveis em 3D. As pecas saem das duas folhas (naus-p.js); as medidas daqui sao em pixels da folha e viram metros pelo comprimento do casco.
// casco: a mesma folha veste os dois bordos de um casco curvo; casa, caldeira, carga, mastros e velas ficam cada um na sua profundidade.
const NAUS={
  // dirigivel grande: k = px do casco de ponta a ponta
  nau:{x:[190,1420],y0:498,B:128,casco:'nC',jan:1,borda:[[118,498],[1140,498],[1280,470],[1515,440]],quilha:[[118,560],[240,650],[400,722],[560,758],[1130,758],[1300,672],[1440,560],[1515,480]],conv:[[190,506],[1130,506],[1300,480]],popa:[190,.8,'t_conves'],bico:[1300,.09],
    anel:[888,482,387],anelYaw:.72,helice:[168,667,'nA',56],luz:[[176,350,1],[480,350,1],[812,650,1]]},
  lancha:{x:[200,890],y0:1166,B:84,casco:'lC',jan:1,borda:[[183,1130],[365,1130],[400,1152],[440,1164],[750,1164],[800,1147],[918,1100]],quilha:[[183,1182],[215,1216],[280,1250],[345,1277],[690,1277],[740,1264],[830,1216],[918,1130]],conv:[[200,1136],[362,1136],[420,1166],[780,1164],[850,1146]],popa:[236,.78,'t_conves'],bico:[800,.12],
    anel:[700,1140,217],anelYaw:.72,luz:[[180,1090,0],[388,1198,1]]},
  veleiro:{x:[40,1110],y0:806,agua:1,B:168,casco:'vC',borda:[[25,736],[480,736],[850,732],[960,706],[1060,660],[1205,560]],quilha:[[25,790],[110,886],[190,918],[960,918],[1060,862],[1112,760],[1150,650],[1205,610]],conv:[[40,742],[860,740],[1000,712]],popa:[70,.74,'t_conves'],bico:[1090,.07],dentro:1,luz:[[138,610,1],[1168,690,0]]},
  pesca:{x:[1280,1990],y0:836,agua:1,B:122,casco:'pC',borda:[[1262,700],[1310,716],[1400,726],[1500,730],[1770,727],[1900,706],[2024,650]],quilha:[[1262,775],[1330,842],[1410,892],[1840,892],[1880,877],[1960,802],[2024,700]],conv:[[1290,770],[1900,770]],popa:[1282,.6,'t_conves'],bico:[1960,.07],dentro:1,luz:[[1396,575,0]]},
  bote:{x:[640,1380],y0:1236,agua:1,B:112,casco:'bC',borda:[[618,1150],[660,1152],[800,1158],[1000,1160],[1230,1148],[1350,1106],[1406,1080]],quilha:[[618,1200],[670,1232],[740,1286],[1260,1286],[1330,1232],[1406,1120]],conv:[[650,1206],[1300,1206]],popa:[650,.6,'t_conves'],bico:[1350,.07],dentro:1,luz:[]},
};
Object.assign(Cena,{
  nau(x,y,z,l,tipo,o={}){
    const P=NAUS[tipo],[xa,xb]=P.x,k=l/(xb-xa),cx=(xa+xb)/2,V=k*1.1,f=o.flip?-1:1,G=new THREE.Group(),s0=Gfx.scene,m=new Malha(),X=p=>(p-cx)*k,Y=p=>(P.y0-p)*V,pol=(L,p)=>{if(p<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(p<=L[i][0]){const a=L[i-1],b=L[i];return lerp(a[1],b[1],(p-a[0])/(b[0]-a[0]))}return L[L.length-1][1]};
    const TX={n:'t_nave',l:'t_nave',v:'t_barco',p:'t_barco',b:'t_barco',a:'t_nave'},U=(n,px,py)=>{const q=NAU_P[n],T=NAU_P['_'+q[0]];return[(q[5]+(px-q[1])/2)/T[0],1-(q[6]+(py-q[2])/2)/T[1]]};
    const J={at:1,jan:.95,fd:1},T_={at:1,fd:1};
    // meia boca em cada ponto do comprimento, e o arredondado do casco de cima para baixo
    const L0=P.borda[0][0],L1=P.borda[P.borda.length-1][0],[bx,bm]=P.bico,plan=p=>{const t=(p-xa)/(bx-xa),a=P.popa[1];if(t<=0)return a*(1+t*.3);if(t<.34)return a+(1-a)*Math.sin(t/.34*1.5708);if(t<.52)return 1;if(t<1)return Math.max(bm,Math.pow(Math.cos((t-.52)/.48*1.5708),.72));return bm},S=v=>v<.28?1:.07+.93*Math.sqrt(Math.max(0,1-Math.pow((v-.28)/.72,2))),B=P.B*k;
    const c=NAU_P[P.casco],N=24,R=7,W=c[3],top=c[2];Gfx.scene=G;
    for(let i=0;i<N;i++){const a=c[1]+W*i/N,b=c[1]+W*(i+1)/N,za=B*plan(a),zb=B*plan(b),lin=(p,z)=>{const y0=pol(P.borda,p),y1=pol(P.quilha,p)+3,r=[[top,z]];for(let j=0;j<=R;j++){const v=j/R;r.push([lerp(y0,y1,v),z*S(v)])}return r},A=lin(a,za),D=lin(b,zb),op=P.jan?J:T_;
      for(let j=0;j<A.length-1;j++){const q=[[a,A[j+1]],[b,D[j+1]],[b,D[j]],[a,A[j]]];if(A[j+1][0]-A[j][0]<.5&&D[j+1][0]-D[j][0]<.5)continue;m.face(c[0],q.map(e=>[X(e[0]),Y(e[1][0]),e[1][1]]),q.map(e=>U(P.casco,e[0],e[1][0])),op);const r=[q[1],q[0],q[3],q[2]];m.face(c[0],r.map(e=>[X(e[0]),Y(e[1][0]),-e[1][1]]),r.map(e=>U(P.casco,e[0],e[1][0])),op)}
      // conves de tabuas, e o lado de dentro do casco
      const ca=clamp(a,P.conv[0][0],bx),cb=clamp(b,P.conv[0][0],bx);if(cb-ca>.5){const ya=Y(pol(P.conv,ca)),yb=Y(pol(P.conv,cb)),wa=B*plan(ca)*.95,wb=B*plan(cb)*.95,u=X(ca)*.55,v=X(cb)*.55;m.face('t_conves',[[X(ca),ya,wa],[X(cb),yb,wb],[X(cb),yb,-wb],[X(ca),ya,-wa]],[[u,0],[v,0],[v,wb*1.1],[u,wa*1.1]],{cor:0xd8b8a0});
        if(P.dentro){const ha=Y(pol(P.borda,ca)),hb=Y(pol(P.borda,cb)),d={cor:0x8a6450};for(const s of[1,-1]){const q=[[X(ca),ya,-s*wa],[X(cb),yb,-s*wb],[X(cb),hb,-s*wb],[X(ca),ha,-s*wa]],w=[[u,0],[v,0],[v,(hb-yb)*1.2],[u,(ha-ya)*1.2]];m.face('t_tabua',s>0?q:[q[1],q[0],q[3],q[2]],s>0?w:[w[1],w[0],w[3],w[2]],d);const t=[[X(ca),ha,s*wa],[X(cb),hb,s*wb],[X(cb),hb,s*wb/.95],[X(ca),ha,s*wa/.95]];m.face('t_tabua',s>0?[t[3],t[2],t[1],t[0]]:t,[[u,0],[v,0],[v,.12],[u,.12]],{cor:0xc09070})}}}}
    // painel de popa
    {const[px,a,t]=P.popa,z=B*a,y0=pol(P.borda,px),y1=pol(P.quilha,px);for(let j=0;j<R;j++){const v=j/R,w=(j+1)/R,ya=Y(lerp(y0,y1,v)),yb=Y(lerp(y0,y1,w)),za=z*S(v),zb=z*S(w);m.face(t,[[X(px),yb,-zb],[X(px),yb,zb],[X(px),ya,za],[X(px),ya,-za]],[[-zb*.6,yb*.6],[zb*.6,yb*.6],[za*.6,ya*.6],[-za*.6,ya*.6]],{cor:0x8a6450})}}
    // peca chata na sua profundidade; n camadas dao espessura
    const pl=(M,n,z,op=T_,q=1,d=.03,b)=>{const r=NAU_P[n],[a0,b0,w,h]=b||[r[1],r[2],r[3],r[4]],u=[U(n,a0,b0+h),U(n,a0+w,b0+h),U(n,a0+w,b0),U(n,a0,b0)];for(let i=q-1;i>=0;i--)M.face(r[0],[[X(a0),Y(b0+h),z-i*d],[X(a0+w),Y(b0+h),z-i*d],[X(a0+w),Y(b0),z-i*d],[X(a0),Y(b0),z-i*d]],u,i?{at:1,fd:1,cor:0x80707c}:op)};
    // rolico: o desenho embrulha um cilindro; eixo deitado (x) ou em pe (y)
    const rol=(n,x0,y0,x1,y1,z,e,op=T_,dx=0)=>{const r=NAU_P[n],H=9,q=(e==='y'?x1-x0:y1-y0)/2,mc=e==='y'?(x0+x1)/2:(y0+y1)/2;for(const s of[1,-1])for(let i=0;i<H;i++){const a=-1.5708+3.1416*i/H,b=-1.5708+3.1416*(i+1)/H,p=e==='y'?[[mc+Math.sin(a)*q,y1,a],[mc+Math.sin(b)*q,y1,b],[mc+Math.sin(b)*q,y0,b],[mc+Math.sin(a)*q,y0,a]]:[[x0,mc-Math.sin(a)*q,a],[x1,mc-Math.sin(a)*q,a],[x1,mc-Math.sin(b)*q,b],[x0,mc-Math.sin(b)*q,b]],w=p.map(g=>[X(g[0]+dx),Y(g[1]),z+s*Math.cos(g[2])*q*k]),u=p.map(g=>U(n,g[0],g[1]));m.face(r[0],s>0?w:[w[1],w[0],w[3],w[2]],s>0?u:[u[1],u[0],u[3],u[2]],op)}};
    // cordame: junto do mastro em cima, preso na borda embaixo, dos dois lados
    const enx=(n,zt,zb,b)=>{const r=NAU_P[n],[a0,b0,w,h]=b||[r[1],r[2],r[3],r[4]],u=[U(n,a0,b0+h),U(n,a0+w,b0+h),U(n,a0+w,b0),U(n,a0,b0)];for(const s of[1,-1])m.face(r[0],[[X(a0),Y(b0+h),s*zb],[X(a0+w),Y(b0+h),s*zb],[X(a0+w),Y(b0),s*zt],[X(a0),Y(b0),s*zt]],u,T_)};
    // caixa vestida por um pedaco da folha
    const cx3=(n,b,x0,yb,z,w,h,d)=>{const u=[U(n,b[0],b[3]),U(n,b[2],b[3]),U(n,b[2],b[1]),U(n,b[0],b[1])],a=x0-w/2,e=x0+w/2,z0=z-d/2,z1=z+d/2,t=NAU_P[n][0];m.face(t,[[a,yb,z1],[e,yb,z1],[e,yb+h,z1],[a,yb+h,z1]],u,T_);m.face(t,[[e,yb,z0],[a,yb,z0],[a,yb+h,z0],[e,yb+h,z0]],u,T_);m.face(t,[[e,yb,z1],[e,yb,z0],[e,yb+h,z0],[e,yb+h,z1]],u,{at:1,cor:0xc8b8b0});m.face(t,[[a,yb,z0],[a,yb,z1],[a,yb+h,z1],[a,yb+h,z0]],u,{at:1,cor:0xc8b8b0});m.face(t,[[a,yb+h,z1],[e,yb+h,z1],[e,yb+h,z0],[a,yb+h,z0]],u,{at:1,cor:0xfff0e0})};
    // o que mexe: vela que enche e balanca no mastro, flamula que corre no vento
    const mexe=[],vela=(n,pv,bo,z=0,am=.05)=>{const H=new THREE.Group(),q=new Malha(),r=NAU_P[n],K=8;for(let i=0;i<K;i++){const a=i/K,b=(i+1)/K,xa=r[1]+r[3]*a,xb=r[1]+r[3]*b,za=Math.sin(a*3.1416)*bo*k,zb=Math.sin(b*3.1416)*bo*k,y0=r[2],y1=r[2]+r[4];q.face(r[0],[[X(xa)-X(pv),Y(y1),za*1.15],[X(xb)-X(pv),Y(y1),zb*1.15],[X(xb)-X(pv),Y(y0),zb*.25],[X(xa)-X(pv),Y(y0),za*.25]],[U(n,xa,y1),U(n,xb,y1),U(n,xb,y0),U(n,xa,y0)],{at:1,costas:1,fd:1,e:0x2c2620})}Gfx.scene=H;q.poe();Gfx.scene=G;H.position.set(X(pv),0,z);G.add(H);const fa=hash(x+pv,z)*6;mexe.push(t=>{H.rotation.y=am*Math.sin(t*.8+fa)})};
    const bandeira=(n,z=0)=>{const H=new THREE.Group(),q=new Malha(),r=NAU_P[n],K=9;for(let i=0;i<K;i++){const xa=r[1]+r[3]*i/K,xb=r[1]+r[3]*(i+1)/K,y0=r[2],y1=r[2]+r[4];q.face(r[0],[[X(xa),Y(y1),z],[X(xb),Y(y1),z],[X(xb),Y(y0),z],[X(xa),Y(y0),z]],[U(n,xa,y1),U(n,xb,y1),U(n,xb,y0),U(n,xa,y0)],{at:1,e:0x202028})}Gfx.scene=H;q.poe();Gfx.scene=G;G.add(H);const g=H.children[0].geometry.attributes.position,b=Float32Array.from(g.array),x0=X(r[1]),w=r[3]*k,fa=hash(z+r[1],x)*6;mexe.push(t=>{for(let i=0;i<g.count;i++){const u=(b[i*3]-x0)/w,s=Math.sin(t*4.2-u*6+fa);g.array[i*3+1]=b[i*3+1]+s*u*w*.05;g.array[i*3+2]=b[i*3+2]+Math.sin(t*3.6-u*5.2+fa)*u*w*.17}g.needsUpdate=true})};
    this['nau_'+tipo]({P,k,m,X,Y,B,V,U,pl,rol,enx,cx3,vela,bandeira,plan,J,T_,G,mexe,o});
    m.poe();
    if(P.helice){const[hx,hy,n,r]=P.helice,H=new THREE.Group(),q=new Malha(),b=NAU_P[n],w=19*k;for(let i=0;i<3;i++){const a=i*2.0944,c=Math.cos(a),s=Math.sin(a),p=(e,d)=>[e*w,c*d*k,s*d*k];q.face(b[0],[p(-1,14),p(1,14),p(1,78),p(-1,78)],[U(n,b[1],b[2]+b[4]),U(n,b[1]+b[3],b[2]+b[4]),U(n,b[1]+b[3],b[2]),U(n,b[1],b[2])],T_)}Gfx.scene=H;q.poe();Gfx.scene=G;H.position.set(X(hx),Y(hy),0);G.add(H);mexe.push((t,dt)=>{H.rotation.x+=dt*11})}
    if(P.anel){const[ax,ay,ar]=P.anel;this.anel3(X(ax),Y(ay),0,ar*k,{yaw:o.anelYaw??P.anelYaw,em:[x,y,z,f],w:.03*l/8+.05})}
    Gfx.scene=s0;G.scale.x=f;if(o.giro)G.rotation.y=o.giro;G.position.set(x,y,z);s0.add(G);
    const ca=Math.cos(o.giro||0),sa=Math.sin(o.giro||0),mu=(px,py,pz)=>{const a=X(px)*f;return[x+a*ca+pz*sa,y+Y(py),z-a*sa+pz*ca]};
    for(const[px,py,c]of P.luz){const q=mu(px,py,(c?B:0)+.5);this.luzes.push({x:q[0],y:q[1],z:q[2],cor:0xffb060,f:o.apagada?.3:.7,r:4.2,pisca:1})}
    // no rio ele sobe e desce na agua, com a espuma em volta da linha d'agua; no ar, paira
    const fa=hash(x,z)*6.28,rio=P.agua,A=o.balanca??(rio?.035:.07);let E=null;if(rio){const q=[],i0=X(xa)-.02,i1=X(bx),K=22,ii=[];for(let s=0;s<2;s++)for(let i=0;i<=K;i++){const t=i/K,p=lerp(xa,bx+30,t);q.push([X(p),B*plan(p)*S(.5)*(s?-1:1)])}const lado=q.slice(0,K+1).concat(q.slice(K+1).reverse()),n=lado.length,ps=[],us=[];for(let i=0;i<n;i++){const a=lado[i],b=lado[(i+1)%n],e=(p,g)=>[p[0]*(1+g*.12),p[1]*(1+g*.4)+Math.sign(p[1])*g*.05];const a0=e(a,-.1),b0=e(b,-.1),a1=e(a,1),b1=e(b,1);for(const[p,v]of[[a0,0],[b0,0],[b1,1],[a0,0],[b1,1],[a1,1]]){ps.push(p[0],0,p[1]);us.push((p[0]+p[1])*1.6,v)}}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(us,2));E=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:{value:0},n:{value:Gfx.ruido}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t;uniform sampler2D n;void main(){vec2 p=floor(vec2(u.x*26.,u.y*14.))/vec2(26.,14.);float k=texture2D(n,vec2(p.x*.09+t*.012,p.y*.13-t*.03)).r,q=texture2D(n,vec2(p.x*.21-t*.02,p.y*.1+t*.02)).g;float a=step(p.y*1.25+.18,k*.75+q*.45+.12*sin(t*1.3+p.x*2.))*(1.-p.y);gl_FragColor=vec4(.7,.88,1.,a*.6);}'});const M=new THREE.Mesh(g,E);M.position.set(x,-.13,z);M.rotation.y=o.giro||0;M.scale.x=f;M.renderOrder=1;s0.add(M)}
    Gfx.anim.push((dt,t)=>{for(const g of mexe)g(t,dt);G.position.y=y+A*Math.sin(t*.9+fa);G.rotation.z=(rio?.012:.008)*Math.sin(t*.7+fa*1.7);G.rotation.x=(rio?.02:.01)*Math.sin(t*.8+fa*.6);if(E)E.uniforms.t.value=t%600});return G},
  nau_nau(q){const{P,k,m,X,Y,B,U,pl,rol,enx,cx3,vela,bandeira,J,T_}=q,D=B*.98,z1=D,yb=Y(505),ye=Y(272);
    // castelo de popa: fachada dos dois lados, ilhargas de azulejo e telhado de quatro aguas
    pl(m,'nF',z1,J,3,.03);{const r=NAU_P.nF,a=r[1],b=r[2],w=r[3],h=r[4],u=[U('nF',a,b+h),U('nF',a+w,b+h),U('nF',a+w,b),U('nF',a,b)];m.face(r[0],[[X(a),Y(b+h),-z1],[X(a+w),Y(b+h),-z1],[X(a+w),Y(b),-z1],[X(a),Y(b),-z1]],u,J)}
    // lampioes e canteiros saem da parede
    for(const b of[[150,308,50,92],[452,308,50,92],[196,388,96,116],[396,388,100,116]])pl(m,'nF',z1+.09,J,1,0,b);
    for(const[px,s]of[[152,-1],[529,1]]){const a=s>0?z1:-z1,e=-a;m.face('t_nave',[[X(px),yb,a],[X(px),yb,e],[X(px),ye,e],[X(px),ye,a]],[U('nF',205,500),U('nF',532,500),U('nF',532,276),U('nF',205,276)],J)}
    const tz=z1+.08,ry=Y(176),R=(p,u)=>m.face('t_telhav',p,u,{fd:1}),e0=X(120),e1=X(560),r0=X(250),r1=X(430),y0=Y(276),tw=1.1,L=e1-e0;for(const s of[1,-1]){const p=[[s*e0,y0,s*tz],[s*e1,y0,s*tz],[s>0?r1:r0,ry,0],[s>0?r0:r1,ry,0]];if(s<0){p[0]=[e1,y0,-tz];p[1]=[e0,y0,-tz]}R(p,[[0,0],[L/tw,0],[L*.7/tw,1.2],[L*.3/tw,1.2]])}
    R([[e0,y0,-tz],[e0,y0,tz],[r0,ry,0],[r0,ry,0]],[[0,0],[2*tz/tw,0],[tz/tw,1.2],[tz/tw,1.2]]);R([[e1,y0,tz],[e1,y0,-tz],[r1,ry,0],[r1,ry,0]],[[0,0],[2*tz/tw,0],[tz/tw,1.2],[tz/tw,1.2]]);
    rol('nH',394,120,444,206,0,'y');pl(m,'nH',0,T_);
    // eixo da helice, quilhas
    rol('nZ',188,642,232,696,0,'x');rol('nZ',228,646,284,690,0,'x');rol('nZ',134,655,190,680,0,'x');for(const s of[1,-1]){pl(m,'nQ1',s*B*.42,T_,2,.04);pl(m,'nQ2',s*B*.42,T_,2,.04)}
    // caldeira, canos, volante, corrimao do outro bordo
    pl(m,'nT',-B*.35,T_,3,.05);rol('nK',692,425,822,492,0,'x',J);rol('nK',704,340,742,430,0,'y');pl(m,'nK',.02,J,2,.05);pl(m,'nR',B*.35,T_,2,.04);pl(m,'nG',-B*.86,T_,2,.04);
    // mastros, velas, cordame e gurupes
    for(const[n,a,b,y0,y1,mx]of[['nM1',659,690,60,470,674],['nM2',1101,1128,130,470,1114]]){rol(n,a,y0,b,y1,0,'y');pl(m,n,0,T_)}
    vela('nV1',690,34);if(!q.o.semProa)vela('nV2',1130,-28);bandeira('nB1');bandeira('nB2');enx('nE1',.04,B*.86);enx('nE2',.04,B*.86);pl(m,'nP',0,T_,4,.03)},
  nau_lancha(q){const{P,k,m,X,Y,B,pl,rol,enx,cx3,vela,bandeira,J,T_}=q;
    rol('lK',262,1072,372,1132,0,'x',J);rol('lK',282,1000,318,1080,0,'y');pl(m,'lK',.02,J,2,.05);pl(m,'lL',-B*.2,J,3,.03);pl(m,'lS',B*.2,T_,4,.06);
    rol('lM',503,860,524,1166,0,'y');pl(m,'lM',0,T_);vela('lV',516,22);bandeira('lB');enx('lE',.03,B*.8);pl(m,'lW',B*.3,T_,4,.05);const s=70*k;cx3('lX',[640,1117,708,1163],X(674),Y(1163),-B*.1,s,s*.9,s);pl(m,'lG',-B*.86,T_);
    for(const s of[1,-1]){pl(m,'lQ1',s*B*.4,T_,2,.03);pl(m,'lQ2',s*B*.4,T_,2,.03)}},
  nau_veleiro(q){const{P,k,m,X,Y,B,U,pl,rol,enx,cx3,vela,bandeira,plan,J,T_}=q,z1=B*.86,xa=52,xb=396,ye=Y(532),yb=Y(742);
    // a casa do mestre: enxaimel nos quatro lados, telhado de quatro aguas
    pl(m,'vF',z1,J);{const r=NAU_P.vF,a=r[1],b=r[2],w=r[3],h=r[4],u=[U('vF',a,b+h),U('vF',a+w,b+h),U('vF',a+w,b),U('vF',a,b)];m.face(r[0],[[X(a),Y(b+h),-z1],[X(a+w),Y(b+h),-z1],[X(a+w),Y(b),-z1],[X(a),Y(b),-z1]],u,J)}
    for(const b of[[108,552,62,116],[190,654,152,86]])pl(m,'vF',z1+.09,J,1,0,b);pl(m,'vF',z1+.05,J,1,0,[172,556,178,104]);
    for(const[px,s]of[[xa,-1],[xb,1]]){const a=s*z1;m.face('t_barco',[[X(px),yb,a],[X(px),yb,-a],[X(px),ye,-a],[X(px),ye,a]],[U('vF',166,738),U('vF',394,738),U('vF',394,533),U('vF',166,533)],J)}
    const tz=z1+.16,yt=Y(404),y0=Y(536),t=NAU_P.vT[0],W=(e,r)=>U('vT',e,r);m.face(t,[[X(30),y0,tz],[X(432),y0,tz],[X(374),yt,0],[X(110),yt,0]],[W(30,536),W(432,536),W(374,404),W(110,404)],T_);m.face('t_telhav',[[X(432),y0,-tz],[X(30),y0,-tz],[X(110),yt,0],[X(374),yt,0]],[[0,0],[2,0],[1.6,1.1],[.4,1.1]],{});
    m.face('t_telhav',[[X(30),y0,-tz],[X(30),y0,tz],[X(110),yt,0],[X(110),yt,0]],[[0,0],[1.6,0],[.8,1.1],[.8,1.1]],{});m.face('t_telhav',[[X(432),y0,tz],[X(432),y0,-tz],[X(374),yt,0],[X(374),yt,0]],[[0,0],[1.6,0],[.8,1.1],[.8,1.1]],{});
    rol('vH',322,372,370,410,-.1,'y');pl(m,'vO',0,T_,3,.03);
    // carga: barris roliços, fardo, caixotes
    for(const[dx,z]of[[0,B*.42],[6,-B*.3],[72,B*.02]]){rol('vP',401,636,481,738,z,'y',T_,dx);const r=41*k,yt=Y(638),cx=X(441+dx),n=[];for(let i=0;i<8;i++){const a=i/8*6.2832,b=(i+1)/8*6.2832;m.face('t_tabua',[[cx+Math.cos(b)*r,yt,z+Math.sin(b)*r],[cx+Math.cos(a)*r,yt,z+Math.sin(a)*r],[cx,yt,z],[cx,yt,z]],[[0,0],[.2,0],[.1,.2],[.1,.2]],{cor:0xa07858})}}
    const s=70*k;for(const[px,z,h]of[[905,-B*.25,0],[838,-B*.42,0],[838,-B*.42,1],[905,B*.18,0]])cx3('vX',[876,640,940,698],X(px),Y(740)+h*s*1.02,z,s,s,s);pl(m,'vJ',B*.45,T_,5,.07);
    // mastro, vela com a verga, cordas que descem ate a borda
    rol('vM',681,110,723,700,0,'y');pl(m,'vM',.0,T_);vela('vV',702,46,-.14,.035);bandeira('vB');pl(m,'vE',-.05,T_);enx('vD',.18,B*.93);pl(m,'vL',0,J,3,.03)},
  nau_pesca(q){const{k,m,X,Y,B,pl,rol,enx,vela,J,T_}=q;pl(m,'pL',-B*.2,J,3,.04);rol('pK',1352,672,1472,726,B*.1,'y');pl(m,'pK',B*.1,T_,3,.08);rol('pM',1643,360,1675,770,0,'y');pl(m,'pM',0,T_);vela('pV',1660,14,.1,.03);pl(m,'pE',-.04,T_)},
  nau_bote(q){const{m,X,Y,B,pl,T_,k}=q;pl(m,'bR',-B*.1,T_,3,.03);for(const p of[730,900,1090]){const w=26*k;m.caixa('t_tabua',X(p),Y(1184),0,w*1.6,.05,B*1.9*q.plan(p),{s:.7,cor:0xc09070,costas:1})}},
  // quem usava o barco de caixas agora recebe um destes
  nave3(M,x,y,z,l=8,o={}){return this.nau(x,y,z,l,o.t||(l<7.7?'lancha':'nau'),o)},
  // anel de vento: a folha veste as duas faces; por dentro e por fora, latao. ele gira em torno do casco
  anel3(rx,ry,z,R,o={}){const w=o.w||.1,G=new THREE.Group(),K=32,B=new Malha(),r=NAU_P.anel,T=NAU_P._t_nave,C=[1627,926],e=R/284,U=(a,d)=>[(r[5]+(C[0]+Math.cos(a)*d-r[1])/2)/T[0],1-(r[6]+(C[1]-Math.sin(a)*d-r[2])/2)/T[1]],p=(a,d,x)=>[x,Math.sin(a)*d*e,Math.cos(a)*d*e];
    for(let i=0;i<K;i++){const a=i/K*6.2832,b=(i+1)/K*6.2832;for(const s of[-1,1]){const q=[p(a,206,s*w),p(b,206,s*w),p(b,338,s*w),p(a,338,s*w)],u=[U(a,206),U(b,206),U(b,338),U(a,338)];B.face(r[0],s>0?q:[q[1],q[0],q[3],q[2]],s>0?u:[u[1],u[0],u[3],u[2]],{at:1,e:0x282420})}
      for(const[d,s]of[[284,1],[210,-1]]){const q=[p(a,d,-w),p(a,d,w),p(b,d,w),p(b,d,-w)];B.face('t_latao',s>0?q:[q[3],q[2],q[1],q[0]],[[0,0],[.14,0],[.14,.4],[0,.4]],{})}}
    const s0=Gfx.scene;Gfx.scene=G;B.poe();Gfx.scene=s0;const E=new THREE.Group(),yw=o.yaw==null?.75:o.yaw,m=o.em||[0,0,0,1],cy=Math.cos(yw),sy=Math.sin(yw)*m[3];E.rotation.y=yw;E.add(G);E.position.set(rx,ry,z);s0.add(E);const wx=m[0]+rx*m[3],wy=m[1]+ry,wz=m[2]+z;let k=0;
    Gfx.anim.push(dt=>{G.rotation.x+=dt*.5;k+=dt;while(k>.05){k-=.05;const a=Math.random()*6.283,c=Math.cos(a)*R*.86;Gfx.p({x:wx+c*sy+rnd(-.1,.1),y:wy+Math.sin(a)*R*.86,z:wz+c*cy,vy:Math.cos(a)*3,vz:-Math.sin(a)*3*cy,vx:-Math.sin(a)*3*sy,s:rnd(.14,.34),s1:.05,cor:Math.random()<.4?0xe0fff8:0x80e0f0,a:.6,vida:.5,tipo:Math.random()<.3?'anel':'brilho'})}});return E},
});
// fora do mapa ninguem anda atras de nada: o furo em volta da heroina apaga
{const p0=Cena.palco;Cena.palco=function(...a){FD.value.w=0;return p0.apply(this,a)}}
