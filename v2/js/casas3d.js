// Casas em 3D. A fachada e a folha desenhada; daqui sai o volume: paredes, telhado de duas aguas, empena, aguas-furtadas, chamine e o relevo.
// As medidas sao em pixels da folha (como ela aparece a 2000 de largura) e viram metros pela largura da base.
const PLANTAS={
  guilda:{t:'t_guilda',o:[190,8,694,576],base:[220,855],chao:580,beiral:288,cume:116,topo:[290,795],aba:[193,881],prof:3.7,telha:'t_telhav',lado:'t_parv',
    empena:{x:537,y:20,e:266,d:808,b:312},cham:[[688,758,30,'t_pedrav']],luz:[[424,480],[651,480]],porta:[537,1.0]},
  sobrado:{t:'t_sobrado',o:[1052,86,776,498],base:[1079,1797],chao:580,beiral:284,cume:112,topo:[1146,1736],aba:[1057,1824],prof:3.3,telha:'t_telhaa',lado:'t_parv',
    furtada:[[1265,1209,1322,126,186,246],[1617,1561,1675,126,186,246]],cham:[],luz:[[1352,430],[1529,430]],porta:[1441,.55]},
  forja:{t:'t_forja',o:[156,640,764,654],base:[192,886],chao:1288,beiral:884,cume:720,topo:[234,840],aba:[159,917],prof:3.9,telha:'t_telhav',lado:'t_parv',lado2:'t_parv2',andar:1044,
    furtada:[[366,272,460,698,800,872],[705,611,799,698,800,872]],cham:[[792,858,648,'t_telhav']],luz:[[230,1150],[593,1150],[372,1200]],porta:[410,1.6],fumo:1},
};
{const d=v=>Array.isArray(v)?v.map(d):Math.round(v*2000/1400),r=(a,b,c,e)=>[d(a),d(b),d(c)-d(a),d(e)-d(b)];Object.assign(PLANTAS,{
  naga:{t:'t_naga',o:r(84,88,614,458),base:d([98,600]),chao:d(453),beiral:d(112),cume:d(92),topo:d([98,600]),aba:d([98,600]),prof:3.8,telha:'t_arenito',lado:'t_nagal',lado2:'t_arenito',andar:d(296),rep:[2,1.4],jan:.25,plano:1,lona:{t:'t_nagalona',o:r(208,6,498,110),z:-1.1},luz:[[d(200),d(350)],[d(498),d(350)]],porta:[d(350),.5]},
  nexovar:{t:'t_nexo',o:r(752,4,1324,458),base:d([772,1302]),chao:d(455),beiral:d(150),cume:d(66),topo:d([872,1214]),aba:d([754,1322]),prof:3.6,telha:'t_telhav',lisa:1,lado:'t_nexol',lado2:'t_azul',andar:d(296),rep:[4,6],frontao:d([[937,156],[942,118],[985,88],[1004,40],[1044,6],[1084,40],[1103,88],[1146,118],[1152,156]]),cham:[[d(1178),d(1222),d(10),'t_latao']],luz:[[d(888),d(345)],[d(1200),d(345)]],porta:[d(1043),.5],fumo:1},
  tsunari:{t:'t_tsu',o:r(14,506,688,918),base:d([64,642]),chao:d(914),beiral:d(692),cume:d(540),topo:d([136,566]),aba:d([14,688]),prof:3.9,telha:'t_kawara',telhaCor:0xa8c0ff,curvo:1,lado:'t_tsul',empena:{x:d(350),y:d(506),e:d(176),d:d(524),b:d(694)},luz:[[d(168),d(800)],[d(350),d(820)],[d(548),d(800)]],porta:[d(350),1]},
  santuario:{t:'t_san',o:r(712,468,1386,918),base:d([768,1332]),chao:d(915),beiral:d(690),cume:d(536),topo:d([816,1278]),aba:d([714,1384]),prof:4.2,telha:'t_telhav',telhaCor:0xc8a890,curvo:1,lado:'t_sanl',empena:{x:d(1048),y:d(470),e:d(872),d:d(1226),b:d(694)},luz:[[d(818),d(800)],[d(1278),d(800)],[d(1048),d(810)]],porta:[d(1048),1]}})}
const VERT=1.14;
Object.assign(Cena,{
  casa3d(M,x,z,larg,tipo,o={}){
    const P=PLANTAS[tipo],[ox,oy,W,H]=P.o,k=larg/(P.base[1]-P.base[0]),cx=(P.base[0]+P.base[1])/2,f=o.flip?-1:1,X=p=>x+f*(p-cx)*k,Y=p=>(P.chao-p)*k*VERT,U=(px,py)=>[(px-ox)/W,1-(py-oy)/H],D=o.prof||P.prof,zf=z,zb=z-D,ab=.34,ze=zf+ab,zc=(zf+zb)/2,cor=o.cor,J={at:1,jan:o.apagada?0:P.jan==null?.9:P.jan,cor},T={cor:o.telha||P.telhaCor||cor},yb=Y(P.beiral),yc=Y(P.cume),D3=(P.base[1]-P.base[0])*.345;
    const q=(t,p,u,op)=>{if(f<0){p=[p[1],p[0],p[3],p[2]];u=[u[1],u[0],u[3],u[2]]}M.face(t,p,u,op)};
    // telha que repete: 272 pixels de folha por volta
    const tw=(P.telha==='t_telhaa'?444:272)*k,th=(P.telha==='t_telhaa'?150:126)*k*VERT,telha=(p,du,dv)=>q(P.telha,p,[[0,0],[du/tw,0],[du/tw,dv/th],[0,dv/th]],T);
    // paredes
    const [b0,b1]=P.base;q(P.t,[[X(b0),0,zf],[X(b1),0,zf],[X(b1),yb,zf],[X(b0),yb,zf]],[U(b0,P.chao),U(b1,P.chao),U(b1,P.beiral),U(b0,P.beiral)],J);
    const n=Math.max(1,Math.round(D/(206*k))),ya=P.andar?Y(P.andar):yb,L={jan:J.jan,cor:cor||0xe8e0ea};for(const[px,s]of[[b0,1],[b1,-1]]){const X0=X(px),a=s*f>0?zb:zf,b=s*f>0?zf:zb;M.face(P.lado,[[X0,0,a],[X0,0,b],[X0,ya,b],[X0,ya,a]],[[0,0],[n,0],[n,1],[0,1]],L);if(P.andar){const r=P.rep||[n+1,1];M.face(P.lado2,[[X0,ya,a],[X0,ya,b],[X0,yb,b],[X0,yb,a]],[[0,0],[r[0],0],[r[0],r[1]],[0,r[1]]],P.rep?{cor:cor||0xe8e0ea}:L)}}
    if(P.plano){const zt=zb,yt=yb-.28;M.face(P.telha,[[X(b0),yt,zf],[X(b1),yt,zf],[X(b1),yt,zt],[X(b0),yt,zt]],[[0,0],[larg*.4,0],[larg*.4,D*.4],[0,D*.4]],{cor:0xc8b090});q(P.t,[[X(b0+D3),yb,zf],[X(b1-D3),yb,zf],[X(b1-D3),yc,zf],[X(b0+D3),yc,zf]],[U(b0+D3,P.beiral),U(b1-D3,P.beiral),U(b1-D3,P.cume),U(b0+D3,P.cume)],J);
      if(P.lona){const l=P.lona,a=l.o,x0=X(a[0]),x1=X(a[0]+a[2]),y0=yb-.1;q(l.t,[[x0,y0,zf+l.z],[x1,y0,zf+l.z],[x1,y0+a[3]*k*VERT,zf+l.z],[x0,y0+a[3]*k*VERT,zf+l.z]],[[0,0],[1,0],[1,1],[0,1]],{at:1});q('t_nagalona',[[x0,y0+a[3]*k*.8,zf+l.z],[x1,y0+a[3]*k*.8,zf+l.z],[x1,y0+a[3]*k*.7,zf+l.z-1.3],[x0,y0+a[3]*k*.7,zf+l.z-1.3]],[[.1,.55],[.9,.55],[.9,.8],[.1,.8]],{at:1})}}
    // telhado: a agua da frente leva o desenho; as outras, telha
    const[a0,a1]=P.aba,[t0,t1]=P.topo;if(!P.plano){if(P.lisa){const cp=Math.hypot(yc-yb,ze-zc);q(P.telha,[[X(a0),yb,ze],[X(a1),yb,ze],[X(t1),yc,zc],[X(t0),yc,zc]],[[0,0],[larg/tw,0],[(larg-(t0-a0)*k)/tw,cp/th],[(t0-a0)*k/tw,cp/th]],T)}else q(P.t,[[X(a0),yb,ze],[X(a1),yb,ze],[X(t1),yc,zc],[X(t0),yc,zc]],[U(a0,P.beiral+2),U(a1,P.beiral+2),U(t1,P.cume),U(t0,P.cume)],J);const zt=zb-ab,cp=Math.hypot(yc-yb,ze-zc);
    for(let[a,t,s]of[[a0,t0,1],[a1,t1,-1]]){if(P.curvo){a+=s*42;t+=s*20}const A=[X(a),yb,s*f>0?zt:ze],B=[X(a),yb,s*f>0?ze:zt],C=[X(t),yc,zc];M.face(P.telha,[A,B,C,C],[[0,0],[(ze-zt)/tw,0],[(ze-zt)/2/tw,cp/th],[(ze-zt)/2/tw,cp/th]],T)}
    q(P.telha,[[X(a1),yb,zt],[X(a0),yb,zt],[X(t0),yc,zc],[X(t1),yc,zc]],[[0,0],[larg/tw,0],[larg/tw,cp/th],[0,cp/th]],T);
    M.caixa('t_tabua',(X(a0)+X(a1))/2,yb-.09,ze-.03,Math.abs(X(a1)-X(a0)),.1,.08,{s:.9,cor:0x9a7a66})}
    if(P.frontao){const F=P.frontao,zp=zf+.03,cx0=(F[0][0]+F[F.length-1][0])/2,cy0=F[0][1];for(let i=0;i<F.length-1;i++){const a=F[i],b=F[i+1];M.face(P.t,[[X(cx0),Y(cy0),zp],[X(b[0]),Y(b[1]),zp],[X(a[0]),Y(a[1]),zp],[X(a[0]),Y(a[1]),zp]],[U(cx0,cy0),U(...b),U(...a),U(...a)],J)}}
    // relevo da parede
    q(P.t+'_s',[[X(b0-30),0,zf+.1],[X(b1+30),0,zf+.1],[X(b1+30),yb,zf+.1],[X(b0-30),yb,zf+.1]],[U(b0-30,P.chao),U(b1+30,P.chao),U(b1+30,P.beiral),U(b0-30,P.beiral)],J);
    if(P.empena){const E=P.empena,y1=Y(E.y),y0=Y(E.b),zp=zf+.36,e=X(E.e),d=X(E.d),m=X(E.x);if(!P.curvo)q(P.t,[[e,y0,zp],[d,y0,zp],[m,y1,zp],[m,y1,zp]],[U(E.e,E.b),U(E.d,E.b),U(E.x,E.y),U(E.x,E.y)],J);
      // faixa de parede que desce ate a porta, para a empena nao flutuar
      const e2=P.empena.e+48,d2=P.empena.d-48;q(P.t,[[X(e2),0,zp-.02],[X(d2),0,zp-.02],[X(d2),y0,zp-.02],[X(e2),y0,zp-.02]],[U(e2,P.chao),U(d2,P.chao),U(d2,E.b),U(e2,E.b)],J);q(P.t+'_s',[[X(e2),0,zp+.08],[X(d2),0,zp+.08],[X(d2),y0,zp+.08],[X(e2),y0,zp+.08]],[U(e2,P.chao),U(d2,P.chao),U(d2,E.b),U(e2,E.b)],J);
      for(const[p,s]of[[e2,1],[d2,-1]]){const X0=X(p),a=s*f>0?zf:zp,b=s*f>0?zp:zf;M.face('t_tabua',[[X0,0,a],[X0,0,b],[X0,y0,b],[X0,y0,a]],[[0,0],[.3,0],[.3,2],[0,2]],{cor:0x8a6a58})}
      if(P.curvo){}else{const zr=zc,al=Math.hypot(m-e,y1-y0),pf=zp+.2-zr;for(const[p,s]of[[E.e-14,-1],[E.d+14,1]]){const X0=X(p),ypo=y0-.1;q(P.telha,s>0?[[X0,ypo,zp+.2],[X0,ypo,zr],[m,y1+.05,zr],[m,y1+.05,zp+.2]]:[[X0,ypo,zr],[X0,ypo,zp+.2],[m,y1+.05,zp+.2],[m,y1+.05,zr]],[[0,0],[pf/tw,0],[pf/tw,al/th],[0,al/th]],T)}}}
    for(const F of P.furtada||[]){const[m,e,d,ya,yo,yz]=F,t=(P.beiral-yz)/(P.beiral-P.cume),zw=lerp(ze,zc,t)+.05,e2=e+11,d2=d-11,tb=(P.beiral-ya)/(P.beiral-P.cume),zr=lerp(ze,zc,Math.min(1,tb));const uv=[U(e2,yz),U(d2,yz),U(d2,yo),U(e2,yo)];q(P.t,[[X(e2),Y(yz),zw],[X(d2),Y(yz),zw],[X(d2),Y(yo),zw],[X(e2),Y(yo),zw]],uv,J);q(P.t,[[X(e),Y(yo),zw],[X(d),Y(yo),zw],[X(m),Y(ya),zw],[X(m),Y(ya),zw]],[U(e,yo),U(d,yo),U(m,ya),U(m,ya)],J);
      for(const[p,s]of[[e-4,-1],[d+4,1]]){const X0=X(p),y0=Y(yo+4),y1=Y(ya)+.03,F_=zw+.12,l=Math.hypot(X(m)-X0,y1-y0);q(P.telha,s>0?[[X0,y0,F_],[X0,y0,zr],[X(m),y1,zr],[X(m),y1,F_]]:[[X0,y0,zr],[X0,y0,F_],[X(m),y1,F_],[X(m),y1,zr]],[[0,0],[(F_-zr)/tw,0],[(F_-zr)/tw,l/th],[0,l/th]],T)}
      for(const[p,s]of[[e2,1],[d2,-1]]){const X0=X(p),a=s*f>0?zr:zw,b=s*f>0?zw:zr;M.face('t_tabua',[[X0,Y(yz),a],[X0,Y(yz),b],[X0,Y(yo),b],[X0,Y(yo),a]],[[0,0],[.4,0],[.4,.5],[0,.5]],{cor:0xa08070})}}
    for(const[p,r,y,t]of P.cham||[]){const w=(r-p)*k,h=Y(y)-yb,zz=lerp(ze,zc,.72);M.caixa(t,X((p+r)/2),yb,zz,w*.9,h-.16,w*.9,{s:1/(w*1.1)});M.caixa('t_pedrav',X((p+r)/2),yb+h-.16,zz,w*1.12,.16,w*1.12,{s:.8});if(!o.apagada)this.fumo(X((p+r)/2),yb+h+.05,zz)}
    for(const[p,y]of P.luz)this.luzes.push({x:X(p),y:Y(y),z:zf+.7,cor:0xffb060,f:.62,r:4.2,pisca:1});
    // some quando alguem passa por tras: nunca acontece na vila, porque as casas encostam no fundo
    const b=new THREE.Mesh(Gfx.geoMancha,Gfx.matMancha);b.scale.set(larg*.62,.9,1);b.rotation.x=-Math.PI/2;b.position.set(x,.016,zf+.25);b.renderOrder=-1;Gfx.scene.add(b)},
  // torre redonda: a folha embrulha a frente do cilindro
  torre3d(M,x,z,larg=2.9,o={}){const t='t_torrev',ox=1282,oy=596,W=354,H=698,k=larg/(1572-1344),U=(px,py)=>[(px-ox)/W,1-(py-oy)/H],Y=p=>(1288-p)*k*VERT,cx=1458,N=14,J={at:1,jan:.9,cor:o.cor},A=i=>-Math.PI/2+Math.PI*i/N;
    const anel=(r0,r1,p0,p1,c)=>{for(let i=0;i<N;i++){const a=A(i),b=A(i+1),P=(q,r,y)=>[x+Math.sin(q)*r*k,Y(y),z-r1*k*0+(Math.cos(q)*r-150)*k],V=(q,r,y)=>U(cx+Math.sin(q)*r*c,y);M.face(t,[P(a,r0,p0),P(b,r0,p0),P(b,r1,p1),P(a,r1,p1)],[V(a,r0,p0),V(b,r0,p0),V(b,r1,p1),V(a,r1,p1)],J)}};
    anel(172,130,1288,1130,.99);anel(116,113,1130,860,.99);
    for(let i=0;i<N*2;i++){const a=i/(N*2)*6.283,b=(i+1)/(N*2)*6.283,P=q=>[x+Math.sin(q)*146*k,Y(842),z+(Math.cos(q)*146-150)*k],C=[x,Y(664),z-150*k],s=[Math.sin((a+b)/2)];M.face('t_telhaa',[P(a),P(b),C,C],[[i*.35,0],[i*.35+.35,0],[i*.35+.17,1.3],[i*.35+.17,1.3]],{cor:o.cor})}
    M.caixa('t_tabua',x,Y(664)-.05,z-150*k,.12,.5,.12,{cor:0xffd070});for(const p of[1380,1538])this.luzes.push({x:x+(p-cx)*k,y:Y(1180),z:z+.6,cor:0xffb060,f:.6,r:4,pisca:1})},
  // caixote: seis faces do mesmo desenho
  caixote(M,x,y,z,s=.92){const t='c_caixa',x0=x-s/2,x1=x+s/2,z0=z-s/2,z1=z+s/2,y1=y+s,u=[[.02,.02],[.98,.02],[.98,.98],[.02,.98]],o={at:1};M.face(t,[[x0,y,z1],[x1,y,z1],[x1,y1,z1],[x0,y1,z1]],u,o);M.face(t,[[x1,y,z1],[x1,y,z0],[x1,y1,z0],[x1,y1,z1]],u,{at:1,cor:0xc8b8b0});M.face(t,[[x0,y,z0],[x0,y,z1],[x0,y1,z1],[x0,y1,z0]],u,{at:1,cor:0xc8b8b0});M.face(t,[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],u,{at:1,cor:0xfff0e0})},
});
