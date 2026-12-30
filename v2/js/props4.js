// Mais pecas em volume: pilar, palmeira, costela do leviata, jarro. Usam as texturas do chao e das plantas.
Object.assign(Cena,{
  // pilar com base, fuste e capitel. t: textura. q: quebrado a uma altura
  pilar3(M,x,z,h=2.6,o={}){M=esti(M);const t=o.t||'t_arenito',r=o.r||.3,c=o.cor,op={cor:c,s:.7},H=o.q?h*o.q:h;M.caixa(t,x,0,z,r*2.9,.2,r*2.9,op);M.caixa(t,x,.2,z,r*2.4,.14,r*2.4,op);P3.tubo(M,t,[x,.34,z],[x,H-.34,z],r,{r1:r*.86,N:10,rep:1,o:{fd:1,cor:c,e:0x24242c}});if(o.anel)for(const y of[.5,H-.5])P3.tubo(M,o.anel,[x,y-.06,z],[x,y+.06,z],r*1.12,{N:10,o:{fd:1}});
    if(!o.q){M.caixa(t,x,H-.36,z,r*2.4,.14,r*2.4,op);M.caixa(t,x,H-.22,z,r*3,.22,r*3,op)}else P3.massa(M,t,x,H-.36,z,r*.9,.22,r*.9,7,{s:.5,o:{cor:c}});this.sombraP(x,z,r*1.7)},
  // palmeira: tronco curvo em aneis e nove folhas em arco, cada metade com a borda recortada
  palma3(M,x,z,h=3.2,o={}){M=esti(M);const se=Math.floor(hash(x,z)*90),a0=hash(se,1)*6.28,vx=Math.cos(a0)*h*.16,vz=Math.sin(a0)*h*.1,P=q=>[x+vx*q*q,h*q,z+vz*q*q],n=5;for(let i=0;i<n;i++)P3.tubo(M,'t_tronco',P(i/n),P((i+1)/n),.17-.015*i,{r1:.13-.015*i,N:7,rep:.5,o:{fd:1,e:0x2c2c30,cor:0xffd8a8}});
    const C=P(1),im=P3.im('t_saia'),W=im.width,K=9,op={at:1,fd:1,e:0x30342c,cor:o.cor||0xe8f0a8};for(let i=0;i<K;i++){const a=i/K*6.283+hash(se,i)*.4,L=h*(.42+.14*hash(i,se)),dx=Math.sin(a),dz=Math.cos(a)*.85,su=hash(i,se,2),q=s=>{const r=L*s,y=C[1]+.12+Math.sin(s*2.2)*L*.3-s*s*L*.46;return[C[0]+dx*r,y,C[2]+dz*r]},w=s=>.34*h/3*Math.sin(Math.min(1,s*1.15+.16)*2.75);
      for(let k=0;k<4;k++){const s0=k/4,s1=(k+1)/4,A=q(s0),B=q(s1);for(const f of[-1,1]){const E=(p,s)=>[p[0]+dz*f*w(s),p[1]-w(s)*.42,p[2]-dx*f*w(s)],u0=su+s0*L*88/W,u1=su+s1*L*88/W,v=s=>Math.max(0,.95-w(s)*88/110*1.5);const pt=[E(A,s0),E(B,s1),B,A],uv=[[u0,0],[u1,0],[u1,.62],[u0,.62]];M.face('t_saia',f>0?pt:[pt[1],pt[0],pt[3],pt[2]],f>0?uv:[uv[1],uv[0],uv[3],uv[2]],op)}}}
    this.sombraP(x,z,.8)},
  // uma costela: arco de osso que sai da areia. d: para que lado ela dobra (-1 ou 1), h: altura
  costela3(M,x,z,h=3,d=1,o={}){M=esti(M);const n=7,P=i=>{const q=i/n;return[x+Math.sin(q*2)*.24*h*.3,Math.sin(q*1.75)*h,z+d*(1-Math.cos(q*1.75))*h*.62]};for(let i=0;i<n;i++)P3.tubo(M,'t_marmore',P(i),P(i+1),.2*(1-i/n*.75)*h/3,{r1:.2*(1-(i+1)/n*.75)*h/3,N:7,o:{fd:1,cor:0xfff0d4,e:0x28241c}});P3.massa(M,'t_areia',x,.02,z,.5,.2,.4,5,{chao:0,s:.6});this.sombraP(x,z+d*.3,.45)},
  jarro3(M,x,z,s=1,cor=0xc87848){M=esti(M);const R=[[.12,0],[.22,.1],[.27,.26],[.24,.42],[.13,.52],[.12,.58],[.17,.64]];for(let i=0;i<R.length-1;i++)P3.tubo(M,'t_arenito',[x,R[i][1]*s,z],[x,R[i+1][1]*s,z],R[i][0]*s,{r1:R[i+1][0]*s,N:9,o:{fd:1,cor}});P3.tubo(M,'t_tabua',[x,.6*s,z],[x,.61*s,z],.15*s,{r1:.001,N:9,o:{cor:0x201810}});this.sombraP(x,z,.3*s)},
});
