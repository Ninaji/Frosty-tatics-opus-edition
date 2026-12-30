// Colunas e arcos em volume, no lugar das chapas antigas. A pedra usa o proprio desenho (t_*: so a pedra, limpa por ferramentas/pedra.py)
// e as folhas, os cogumelos e o pano ficam em cartas 2D encostadas na frente (p_*), como as outras plantas.
Object.assign(PERFIS,{
  colr:[93,[[10,71],[38,71],[46,60],[52,52],[78,47],[82,46],[94,46],[97,40],[246,40],[248,50],[258,50],[263,45],[276,45],[279,56],[286,56],[291,60],[302,62]]],
  colq:[155,[[190,58],[205,60],[208,50],[222,52]]],
  colp:[71,[[3,64],[12,64],[17,56],[30,54],[52,40],[66,38],[74,38],[76,34],[282,34],[284,38],[300,38],[306,42],[307,50],[318,50]]],
  arcr:[145.5,[[155,26],[166,27],[176,22],[184,24],[187,20],[250,20.5]]],
  arcf:[105,[[24,18],[30,29],[41,29],[56,18],[88,17],[93,24],[108,24],[116,18]]],
  arct:[66,[[172,18],[189,20],[190,25],[224,26],[226,30],[284,31]]],
  arco8:[447,[[225,49],[238,49],[250,38],[284,38],[296,43]]],
});
const Pedra={
  // espelha a peca no eixo x sem virar as faces do avesso
  vira:(M,X)=>({face:(t,p,uv,o)=>{const q=p.map(q=>[2*X-q[0],q[1],q[2]]);(p[2]===p[3]||p[2][0]===p[3][0]&&p[2][1]===p[3][1]&&p[2][2]===p[3][2])?M.face(t,[q[1],q[0],q[2],q[2]],[uv[1],uv[0],uv[2],uv[2]],o):M.face(t,q.reverse(),uv.slice().reverse(),o)},caixa(...a){return Malha.prototype.caixa.apply(this,a)}}),
  // recorte 2D na frente da pedra; (cx,cy) do desenho cai em (x,y)
  carta(M,t,r,cx,cy,x,y,z,k,o){const im=Gfx.imgs[t],W=im.width,H=im.height,X=a=>x+(a-cx)*k,Y=b=>y+(cy-b)*k;M.face(t,[[X(r[0]),Y(r[3]),z],[X(r[2]),Y(r[3]),z],[X(r[2]),Y(r[1]),z],[X(r[0]),Y(r[1]),z]],[[r[0]/W,1-r[3]/H],[r[2]/W,1-r[3]/H],[r[2]/W,1-r[1]/H],[r[0]/W,1-r[1]/H]],Object.assign({at:1,fd:1,e:0x34343c},o))},
  // bloco com os quatro lados no mesmo tamanho de pixel; em cima, a pedra do lugar
  tijolo(M,t,r,x,y,z,w,h,d,k,o,L=1){const im=Gfx.imgs[t],W=im.width,H=im.height,a=x-w/2,b=x+w/2,c=z+d/2,e=z-d/2,Y=y+h,v0=1-r[3]/H,v1=1-r[1]/H,u=q=>(r[0]+(r[2]-r[0])*q)/W,n=Math.max(1,Math.round(d/((r[2]-r[0])*k))),f=(A,B,q0,q1)=>M.face(t,[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],Y,B[1]],[A[0],Y,A[1]]],[[q0,v0],[q1,v0],[q1,v1],[q0,v1]],o);
    f([a,c],[b,c],u(0),u(1));if(L)for(let i=0;i<n;i++){const p=lerp(c,e,i/n),q=lerp(c,e,(i+1)/n);if(L&1)f([b,p],[b,q],u(i%2),u(1-i%2));if(L&2)f([a,q],[a,p],u(1-i%2),u(i%2))}
    M.face(this.pd,[[a,Y,c],[b,Y,c],[b,Y,e],[a,Y,e]],[[a*.55,-c*.55],[b*.55,-c*.55],[b*.55,-e*.55],[a*.55,-e*.55]],Object.assign({},o,{cor:this.pc}))},
  pd:'t_vaurin',pc:0xb4bcaa,
  // fiada de blocos soltos, cada um com um pedaco do desenho e um recuo proprio
  fiada(M,t,R,a,b,y,h,z,d,k,o){let x=a,i=0;while(x<b-.02){const r=R[(hash(a*3+i,y*7)*R.length)|0],w0=(r[2]-r[0])*k*(.85+.4*hash(i,a,y)),w=b-x-w0<w0*.45?b-x:w0,q=hash(x,y,3);this.tijolo(M,t,r,x+w/2,y,z+(q-.5)*.03,w-.012,h*(.95+.08*hash(y,x,2)),d*(.93+.1*q),k,o,3);x+=w;i++}},
  // pedra do arco: fatia entre dois angulos, com frente, costas, por cima, por baixo e as juntas
  aduela(M,t,C,a0,a1,r0,r1,z0,z1,uv,o){const n=2,P=(a,r,z)=>[C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r,z],L=(i)=>lerp(a0,a1,i/n),[u0,v0,u1,v1]=uv,U=i=>lerp(u0,u1,i/n);for(let i=0;i<n;i++){const a=L(i),b=L(i+1),p=U(i),q=U(i+1);
      M.face(t,[P(b,r0,z1),P(a,r0,z1),P(a,r1,z1),P(b,r1,z1)],[[q,v0],[p,v0],[p,v1],[q,v1]],o);M.face(t,[P(a,r0,z0),P(b,r0,z0),P(b,r1,z0),P(a,r1,z0)],[[p,v0],[q,v0],[q,v1],[p,v1]],o);
      M.face(t,[P(b,r1,z1),P(a,r1,z1),P(a,r1,z0),P(b,r1,z0)],[[q,lerp(v0,v1,.62)],[p,lerp(v0,v1,.62)],[p,v1],[q,v1]],o);M.face(t,[P(a,r0,z1),P(b,r0,z1),P(b,r0,z0),P(a,r0,z0)],[[p,v0],[q,v0],[q,lerp(v0,v1,.4)],[p,lerp(v0,v1,.4)]],o)}
    const J=(a,s,u)=>{const p=[P(a,r0,z1),P(a,r0,z0),P(a,r1,z0),P(a,r1,z1)],w=[[u,v0],[u+(u1-u0)*.6*s,v0],[u+(u1-u0)*.6*s,v1],[u,v1]];M.face(t,s>0?p:p.reverse(),s>0?w:w.reverse(),o)};J(a0,1,u0);J(a1,-1,u1)},
  tampo(M,t,x,y,z,r,o,N=14){for(let i=0;i<N;i++){const a=i/N*6.28319,b=(i+1)/N*6.28319,P=(q,R)=>[x+Math.sin(q)*R,y,z+Math.cos(q)*R],U=p=>[p[0]*.45,-p[2]*.45],c=[x,y,z],p=P(a,r),q=P(b,r);M.face(t,[p,q,c,c],[U(p),U(q),U(c),U(c)],Object.assign({},o,{cor:this.pc}))}},
  topo:[12,10,8,5,4,3,2,2,2,4,6,8,10,14,18,22,26,26,26,28,30,37,44,48,52,54,56,56,56,55,54,54,54,53,52,55,58,61,64],
  solo(x,z,w,d){if(Cena.sol)Cena.sol.push([x-w/2,z-d/2,x+w/2,z+d/2])},
};
Object.assign(Cena,{
  sol:null,
  coluna(M0,x,z,h=2.6,o={}){const e=o.est||this.est,op={fd:1,e:0x34343c};if(o.tint)op.cor=o.tint;let M=esti(M0);if(o.flip)M=Pedra.vira(M,x);const s=hash(x,z,4);
    if(e==='p'&&!o.quebrada){const k=h/366;P3.torno(M,'t_colp','colp',x,48*k,z,k,{N:14,o:op,topo:0});Pedra.tampo(M,'t_branco',x,(366-3)*k,z,63*k,op);P3.bloco(M,'t_colp',[10,316,132,342],x,24*k,z,108*k,26*k,108*k,{o:op});P3.bloco(M,'t_colp',[8,342,134,366],x,0,z,126*k,24*k,126*k,{o:op});Pedra.carta(M,'p_colp',[0,86,150,280],71,366,x,0,z+36*k,k,op);this.sombraP(x,z,66*k);Pedra.solo(x,z,126*k,110*k);return}
    if(!o.quebrada){const k=h/332;P3.torno(M,'t_colr','colr',x,30*k,z,k,{N:14,o:op,topo:0});Pedra.tampo(M,'t_vaurin',x,(332-10)*k,z,70*k,op);
      Pedra.tijolo(M,'t_colr',[27,300,159,316],x,15*k,z,130*k,16*k,130*k,k,op,3);Pedra.fiada(M,'t_colr',[[18,316,58,332],[58,316,98,332],[98,316,134,332],[134,316,168,332]],x-77*k,x+77*k,0,15*k,z,150*k,k,op);
      Pedra.carta(M,'p_colr',[0,0,180,225],93,332,x,0,z+54*k,k);Pedra.carta(M,'p_colr',[0,225,180,332],93,332,x,0,z+80*k,k);this.sombraP(x,z,74*k);Pedra.solo(x,z,150*k,130*k);return}
    // quebrada: o topo segue o desenho na frente e desce torto atras, com o miolo de pedra a mostra
    const k=h/282,t='t_colq',im=Gfx.imgs[t],W=im.width,H=im.height,N=18,R=56*k,cx=155,A=i=>i/N*6.28319,Y=y=>(282-y)*k,cor=e==='p'?0xd0b8f0:o.tint;if(cor)op.cor=cor;
    const alt=i=>{i=(i+N)%N;const q=Math.sin(A(i)),f=Math.cos(A(i)),T=Pedra.topo,y=T[clamp(Math.round((q*.97+1)/2*(T.length-1)),0,T.length-1)];return Math.round((f<-.05?Math.min(120,y+14+hash(i,s*9)*24):y+6)/7)*7},p=(i,y,r=R)=>[x+Math.sin(A(i))*r,Y(y),z+Math.cos(A(i))*r],u=i=>(cx+Math.sin(A(i))*54)/W,pm={fd:1,e:0x2c3034,cor:0xa4aca0},pq={fd:1,e:0x2c3034,cor:0x7c867e},Um=q=>[q[0]*1.1,-q[2]*1.1+q[1]*.5],F=(l,o)=>M.face(Pedra.pd,l,l.map(Um),o);
    // cada lasca do topo tem altura propria, com degrau entre uma e outra, e a massa de pedra quebrada por dentro
    let mi=0;for(let i=0;i<N;i++)mi+=alt(i)/N;const meio=i=>mi*.45+alt(i)*.55+8+hash((i+N)%N,2,s)*12;
    for(let i=0;i<N;i++){const a=(alt(i)+alt(i+1))/2,n=(alt(i+1)+alt(i+2))/2,g=.62,c=(meio(i)+meio(i+1))/2,m=(meio(i+1)+meio(i+2))/2;M.face(t,[p(i,190),p(i+1,190),p(i+1,a),p(i,a)],[[u(i),1-190/H],[u(i+1),1-190/H],[u(i+1),1-(a+2)/H],[u(i),1-(a+2)/H]],op);
      F([p(i,a),p(i+1,a),p(i+1,c,R*g),p(i,c,R*g)],pm);F([p(i,c,R*g),p(i+1,c,R*g),[x,Y(mi+16),z],[x,Y(mi+16),z]],pm);
      if(Math.abs(a-n)>1){const l=a<n?[p(i+1,n),p(i+1,n,R*g),p(i+1,c,R*g),p(i+1,a)]:[p(i+1,a,R*g),p(i+1,a),p(i+1,n),p(i+1,m,R*g)];F(l,pq)}}
    P3.torno(M,t,'colq',x,58*k,z,k,{N:14,fim:224,o:op});Pedra.tijolo(M,t,[96,225,214,254],x,28*k,z,122*k,30*k,122*k,k,op,3);Pedra.fiada(M,t,[[90,254,122,282],[122,254,160,282],[160,254,190,282],[192,254,220,282]],x-70*k,x+70*k,0,28*k,z,140*k,k,op);
    const tv=e==='p'?'t_branco':'t_vaurin',po={fd:1,e:0x30343a,cor:e==='p'?0xc8b8e0:0xb8c4b8};for(const[a,b,r]of[[-88,44,26],[92,34,30],[60,78,17],[-62,80,14],[104,-10,20]])P3.massa(M,tv,x+a*k,r*.45*k,z+b*k,r*k,r*.8*k,r*k,s*50+a,{A:6,B:3,j:.2,chao:-.02,s:.7,o:po});
    Pedra.carta(M,'p_colq',[0,0,312,205],155,282,x,0,z+60*k,k);Pedra.carta(M,'p_colq',[0,205,312,282],155,282,x,0,z+76*k,k);
    const f=o.flip?-1:1;this.cristais([[x+f*78*k,-.04,z+30*k,54*k,-f*.35],[x-f*70*k,-.04,z-20*k,66*k,f*.3,0xd8fff6],[x+f*100*k,-.04,z+6*k,36*k,-f*.6]]);this.sombraP(x,z,78*k);Pedra.solo(x,z,150*k,130*k)},
  // da para passar por baixo: so os pes sao solidos
  arco(M0,x,z,larg=4,o={}){const e=o.est||this.est,t=e==='r'?'t_arcr':'t_colp',k=larg/(e==='r'?512:470),op={fd:1,e:0x34343c};if(o.tint)op.cor=o.tint;let M=esti(M0);if(o.flip)M=Pedra.vira(M,x);const X=a=>x+(a-253)*k,s=hash(x,z,6),B=328;
    const Ry=160,C=[x,(B-Ry)*k];
    if(e!=='r'){const q=k*1.02;for(const f of[-1,1]){P3.torno(M,t,'colp',x+f*108*k,20*k,z,q*.47,{N:12,o:op});P3.bloco(M,t,[8,342,134,366],x+f*108*k,0,z,74*k,20*k,74*k,{o:op});this.sombraP(x+f*108*k,z,36*k);Pedra.solo(x+f*108*k,z,74*k,64*k)}
      for(let i=0;i<13;i++){const a=(i+.02)/13*Math.PI,b=(i+.98)/13*Math.PI,m=i===6;Pedra.aduela(M,t,C,a,b,(m?76:80)*k,(m?136:122+(i%2)*2)*k,z-(m?25:20)*k,z+(m?25:20)*k,m?[.2,1-66/366,.75,1-20/366]:[.28,1-(140+i*9)/366,.66,1-(112+i*9)/366],op)}
      for(let i=0;i<14;i++)Pedra.aduela(M,t,C,i/14*Math.PI,(i+1)/14*Math.PI,122*k,132*k,z-24*k,z+24*k,[.2,1-298/366,.8,1-284/366],op);return}
    // pes: tres fiadas de blocos de cada lado, com o pilar redondo em cima do seu
    const tj=[[4,298,34,313],[34,298,66,313],[132,298,164,313],[4,314,40,328],[40,314,68,328],[134,313,168,328],[168,313,196,328]],te=[[14,284,42,298],[42,284,62,298],[136,284,164,298],[128,262,160,284]];
    for(const f of[-1,1]){const V=f<0?M:Pedra.vira(M,x);Pedra.fiada(V,t,tj,X(2),X(196),0,15*k,z,104*k,k,op);Pedra.fiada(V,t,tj,X(10),X(184),15*k,15*k,z,86*k,k,op);Pedra.fiada(V,t,te,X(116),X(175),30*k,16*k,z,58*k,k,op);Pedra.tijolo(V,t,[122,256,170,284],X(145.5),46*k,z,52*k,30*k,52*k,k,op,3);P3.torno(V,t,'arcr',X(145.5),76*k,z,k,{N:12,o:op});this.sombraP(x+f*(253-100)*k,z,96*k);Pedra.solo(x+f*154*k,z,194*k,100*k)}
    // pilares de tras, quebrados em alturas diferentes, e as torres dos lados
    const Vd=Pedra.vira(M,x);P3.torno(M,t,'arcr',X(100),30*k,z-24*k,k,{N:10,o:op,topo:0});P3.torno(M,t,'arcf',X(100),(30+95+88)*k,z-24*k,k,{N:10,o:op});P3.tubo(M,t,[X(100),(30+90)*k,z-24*k],[X(100),(30+130)*k+58*k,z-24*k],17*k,{N:10,uv:[126/516,190/328,166/516,250/328],o:op});
    P3.torno(Vd,t,'arcr',X(96),30*k,z-24*k,k*.92,{N:10,o:op,topo:0});P3.torno(Vd,t,'arcf',X(96),(30+86+48)*k,z-24*k,k*.92,{N:10,o:op});P3.tubo(Vd,t,[X(96),(30+80)*k,z-24*k],[X(96),(30+140)*k,z-24*k],15.6*k,{N:10,uv:[126/516,190/328,166/516,250/328],o:op});
    P3.torno(M,t,'arct',X(54),30*k,z+2*k,k,{N:9,fase:s,o:op,topo:0});Pedra.tampo(M,Pedra.pd,X(54),(30+112)*k,z+2*k,18*k,op,9);
    P3.torno(Vd,t,'arco8',X(50),30*k,z+2*k,k,{N:8,fase:.3927,o:op,topo:0});Pedra.tampo(Vd,Pedra.pd,X(50),101*k,z+2*k,48*k,op,8);Pedra.tijolo(Vd,t,[424,198,472,224],X(58),101*k,z-2*k,44*k,26*k,38*k,k,op,3);Pedra.tijolo(Vd,t,[432,190,462,208],X(52),127*k,z-6*k,26*k,14*k,28*k,k,op,3);
    // o arco: treze pedras de espessura e avanco diferentes, a do meio com a runa
    const S=Gfx.imgs.t_adu,su=a=>a/S.width,sv=b=>1-b/S.height,AD=[[0,37],[37,54],[54,72],[72,101]],n=13,Z=22*k;
    for(let i=0;i<n;i++){if(i===6)continue;const a=(i+.02)/n*Math.PI,b=(i+.98)/n*Math.PI,q=AD[(hash(i,s*31)*4)|0],r=hash(i,s*17,2),v=i%2?q:[q[1],q[0]];Pedra.aduela(M,'t_adu',C,a,b,(80+r*1.6)*k,(129+r*5)*k,z-Z*(.92+r*.12),z+Z*(.92+r*.12),[su(v[0]),sv(49.5),su(v[1]),sv(.5)],op)}
    for(const f of[1,-1]){const zz=z+f*Z*1.16,w=[[229,82],[277,82],[290,22],[216,22]],U=[[229,82],[277,82],[288,20],[218,20]].map(q=>[q[0]/516,1-q[1]/328]),Pn=(q,d)=>[X(q[0]),(B-q[1])*k,d];M.face(t,(f>0?w:w.slice().reverse()).map(q=>Pn(q,zz)),f>0?U:U.slice().reverse(),op);if(f>0)for(let j=0;j<4;j++){const p=w[j],q=w[(j+1)%4];M.face(t,[Pn(p,z-Z*1.16),Pn(q,z-Z*1.16),Pn(q,zz),Pn(p,zz)],[[.27,.3],[.31,.3],[.31,.4],[.27,.4]],op)}}
    // moldura de cima, com falhas
    for(let i=0;i<15;i++){const a=i/15*Math.PI,b=(i+.97)/15*Math.PI;if(i===1||i===4||(i===12&&s>.5)||i===7)continue;const r=hash(i,s*13,5);Pedra.aduela(M,'t_adu',C,a,b,(130+r*2)*k,(143+r*4)*k,z-Z*1.12,z+Z*1.12,[su(1),sv(77),su(38),sv(55)],op)}
    for(const f of[-1,1])Pedra.tijolo(M,t,[120,156,172,170],x+f*107*k,(B-172)*k,z,54*k,14*k,52*k,k,op,3);
    for(const[a,b,r]of[[327,44,16],[384,52,20],[186,50,13],[30,52,12]])P3.massa(M,'t_vaurin',X(a),r*.4*k,z+b*k,r*k,r*.8*k,r*k,s*40+a,{A:6,B:3,j:.2,chao:-.02,s:.7,o:{fd:1,e:0x30343a,cor:0xb8c4b8}});
    // plantas e cogumelos: em cima na frente do arco, embaixo na frente dos degraus
    Pedra.carta(M,'p_arcr',[60,0,220,215],253,328,x,0,z+30*k,k);Pedra.carta(M,'p_arcr',[320,0,440,200],253,328,x,0,z+30*k,k);Pedra.carta(M,'p_arcr',[40,215,200,328],253,328,x,0,z+56*k,k);Pedra.carta(M,'p_arcr',[330,200,460,328],253,328,x,0,z+56*k,k)},
});
