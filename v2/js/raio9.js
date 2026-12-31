// Feixes de luz que obedecem a quem os para: a energia termina na linha da lamina, na inclinacao dela, abre em jatos pelos dois lados,
// pode ser devolvida como em espelho, e quando acaba se desfaz da lamina ate a origem. Tudo em desenho 2D, no pixel da arte.
class Feixe9{
  // e: tamanho do pixel; cor: [halo, borda, corpo, miolo]
  constructor(S,o={}){this.S=S;this.e=o.e||.034;this.cor=o.cor||['#ffb440','#ffd070','#fff0be','#ffffff'];const W=this.W=o.W||470,H=this.H=o.H||440;this.ox=o.ox??W/2;this.oy=o.oy??H*.74;this.l=S.lam(W,H,this.ox,this.oy,this.e,{ordem:o.ordem??3,at:.02});this.l.m.color.setRGB(...(o.tom||[.86,.84,.82]));this.f=S.lam(150,44,75,22,this.e*.8,{luz:1,ordem:6});const X=this.f.limpa();for(const[a,b,c]of[[74,20,'rgba(255,200,110,.16)'],[70,11,'rgba(255,220,150,.3)'],[62,4.5,'rgba(255,250,230,.75)'],[52,2,'#fff']])Px.pol(X,[[75-a,22],[75-a*.5,22-b*.7],[75,22-b],[75+a*.5,22-b*.7],[75+a,22],[75+a*.5,22+b*.7],[75,22+b],[75-a*.5,22+b*.7]],c);this.t=0}
  apaga(){this.l.M.visible=this.f.M.visible=false}
  // c: onde a lamina esta (meio); b: direcao dela (vetor unitario); m: metade do comprimento; d: para onde fica a origem; L: distancia ate a origem;
  // w: largura; jato: forca dos jatos (0 a 1); some: quanto ja se desfez a partir da lamina; volta: {d, L, w} o feixe devolvido
  des(dt,{c,b,m=1,d=[0,1],L=12,w=4,jato=1,some=0,volta=null,z=-.3,a=1,fio=1,abre=1,mid=0,orig=0,tras=0,ponta=0}){this.t+=dt;const t=this.t,X=this.l.limpa(),e=this.e,C=this.cor,n=[-d[1],d[0]],sx=d[0]*L*mid,sy=d[1]*L*mid,q=(x,y)=>[this.ox+(x-sx)/e,this.oy-(y-sy)/(e*ESTICA)],P=(u,v)=>q(n[0]*v+d[0]*u,n[1]*v+d[1]*u),bv=b[0]*n[0]+b[1]*n[1],bu=b[0]*d[0]+b[1]*d[1],s=Math.sin,inc=Math.abs(bv)<.15?0:bu/bv,mb=Math.max(.12,m*Math.abs(bv));
    const N0=(-b[1])*d[0]+b[0]*d[1]<0?-1:1,fo=.07;this.l.poe(c[0]-b[1]*N0*fo+sx,YV+c[1]+b[0]*N0*fo+sy,z);this.l.m.opacity=a;
    // a base: encosta na lamina e, fora dela, a energia ja vem subindo de volta
    const rag=v=>some>0?(.5+.5*s(v*7.3+t*9)+.6*s(v*17+t*5))*Math.min(.9,some*.5):0,base=v=>v*inc+Math.max(0,Math.abs(v)-mb)*.62+some+rag(v)+(some>0?0:.05*s(v*5+t*13)),fino=some>0?Math.max(.12,1-some/L*1.05):1;
    const camada=(f,c,al,so)=>{const h=w/2*f*fino,A=[],N=14;for(let i=0;i<=N;i++){const v=h*(2*i/N-1)*(ponta?.05:1);A.push(P(Math.min(L,base(v)+(1-f)*(jato>0?.1:.3)),v))}for(const l of[1,-1])for(let i=0;i<=26;i++){const k=l>0?i/26:1-i/26,u0=Math.min(L,base(h*l)),u=u0+(L-u0)*k,v=h*l*(orig?Math.min(1,(L-u)/orig+.16):1)*(ponta?Math.min(1,Math.pow((u-u0)/ponta,.6)+.05):1)*(1+.05*s(u*2.3+t*17+l)+.03*s(u*5.1+t*29))*(1+.1*(1-Math.min(1,(u-u0)/1.4)));A.push(P(u,v))}if(so)return A;X.globalAlpha=al;Px.pol(X,A,c);X.globalAlpha=1;return A};
    if(some<L){camada(1.16,C[0],.3);camada(1,C[0],.75);camada(.86,C[1],1);const B=camada(.7,C[2],1);camada(.42,C[3],1);
      // riscos de luz correndo para a lamina
      X.save();X.beginPath();B.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.clip();for(let i=0;i<30;i++){const v=(hash(i,3)-.5)*w*.72*fino,l=.5+1.4*hash(i,5),u=L-(((t*(9+7*hash(i,7))+hash(i,9)*L)%L)+L)%L;Px.fio(X,[P(u,v),P(u+l,v)],i%3?C[3]:C[1],i%3?1.6:2.4)}X.restore();
      if(some>0&&some<L*.8){const h=w*.5*fino,A=[];for(let i=0;i<=16;i++){const v=h*(i/8-1);A.push(P(Math.min(L,base(v)),v))}Px.fio(X,A,C[3],4);Px.fio(X,A,C[1],1.5)}}
    // o normal da lamina do lado de onde vem a luz
    let N=[-b[1],b[0]];if(N[0]*d[0]+N[1]*d[1]<0)N=[-N[0],-N[1]];
    // o feixe devolvido: nasce da mesma borda, no angulo do espelho
    if(volta&&volta.L>.05){const D=volta.d,M=[-D[1],D[0]],k=b[0]*M[0]+b[1]*M[1],j=b[0]*D[0]+b[1]*D[1],Pv=(u,v)=>q(D[0]*u+M[0]*v,D[1]*u+M[1]*v),hb=m*Math.abs(k),ic=Math.abs(k)<.15?0:j/k;for(const[f,c,al]of[[1.2,C[0],.32],[1,C[0],.8],[.84,C[1],1],[.66,C[2],1],[.38,C[3],1]]){const A=[],h0=Math.min(hb,volta.w*.62)*f;for(let i=0;i<=8;i++){const v=h0*(i/4-1);A.push(Pv(v*ic,v))}for(const l of[1,-1])for(let i=0;i<=8;i++){const g=l>0?i/8:1-i/8,u=h0*l*ic+(volta.L-h0*l*ic)*g,pt=Math.min(1,(volta.L-u)/.9+.12),v=l*(h0+(volta.w/2*f-h0)*Math.min(1,g*2.2))*(1+.07*s(u*2.6-t*24+l))*pt;A.push(Pv(u,v))}X.globalAlpha=al;Px.pol(X,A,c);X.globalAlpha=1}for(let i=0;i<14;i++){const v=(hash(i,13)-.5)*volta.w*.6,u=((t*(12+8*hash(i,17))+hash(i,19)*volta.L)%volta.L),l=.4+hash(i,21);if(u+l<volta.L)Px.fio(X,[Pv(u,v),Pv(u+l,v)],i%3?C[3]:C[1],1.7)}}
    // jatos: saem das pontas da lamina, cada um no seu angulo, e a ponta atrasa
    if(jato>.02)for(const l of[1,-1]){const T=[b[0]*l,b[1]*l];for(let i=0;i<4;i++){const g=[.1,.36,.7,1.02][i]*(tras?-tras:abre)+.05*s(t*7+i*2+l),co=Math.cos(g),si=Math.sin(g),J=[T[0]*co+N[0]*si,T[1]*co+N[1]*si],I=[-J[1],J[0]],comp=jato*w*[.62,.56,.4,.28][i]*(.9+.12*s(t*11+i*1.7+l*2)),lg=jato*[.3,.34,.28,.22][i]*Math.min(1.3,w/3.4),r=m*[.98,.8,.55,.3][i],cur=[.5,.32,.18,.1][i];for(const[f,c,al]of[[1.5,C[0],.3],[1,C[0],.85],[.7,C[1],1],[.4,C[3],1]]){const A=[],B=[];for(let j=0;j<=7;j++){const k=j/7,u=comp*k*(f>1?1.06:f<.5?.8:1),wd=lg*f*Math.pow(1-k,.7)*(j?1:.8),ond=.09*s(k*6-t*18+i+l)*k*w*.3,x=T[0]*r+J[0]*u+N[0]*cur*k*k*comp*(tras?-.5:.5)+I[0]*ond,y=T[1]*r+J[1]*u+N[1]*cur*k*k*comp*(tras?-.5:.5)+I[1]*ond;A.push(q(x+I[0]*wd,y+I[1]*wd));B.unshift(q(x-I[0]*wd,y-I[1]*wd))}X.globalAlpha=al;Px.pol(X,A.concat(B),c);X.globalAlpha=1}}}
    // o brilho em cima do fio
    if(fio>.02){this.f.poe(c[0]+N[0]*.12,YV+c[1]+N[1]*.12,.9);this.f.M.rotation.z=Math.atan2(b[1],b[0]);this.f.M.scale.set(m*2.5/(150*e*.8)*(1+.04*s(t*31)),(.55+.08*s(t*23))*fio,1);this.f.m.opacity=.6*fio}else this.f.M.visible=false}
  // faiscas que saem do ponto de contato no angulo do espelho, para os dois lados
  salpica(n,{c,b,m=1,d=[0,1]},cor,f=1){let N=[-b[1],b[0]];if(N[0]*d[0]+N[1]*d[1]<0)N=[-N[0],-N[1]];for(let i=0;i<n;i++){const k=rnd(-1,1),l=k<0?-1:1,g=rnd(.05,1.1),v=rnd(5,13)*f,T=[b[0]*l,b[1]*l];Gfx.p({x:c[0]+b[0]*k*m,y:YV+c[1]+b[1]*k*m,z:.9,vx:(T[0]*Math.cos(g)+N[0]*Math.sin(g))*v,vy:(T[1]*Math.cos(g)+N[1]*Math.sin(g))*v,g:9,arr:.8,s:rnd(.14,.46),s1:.03,cor:cor[i%cor.length],vida:rnd(.25,.6),tipo:i%4?'risco':'brilho',est:.05})}}
}
{const P=Voo8.prototype,LB=[4,115],GB=[92,115],OM=[143,112],MA=[106,115];
Object.assign(P,{
  // o ponto p visto da camera, no plano z (para o feixe nascer onde a boca aparece)
  plano9(p,z){const c=Gfx.cam.position,k=(z-c.z)/((p[2]??-.3)-c.z);return[c.x+(p[0]-c.x)*k,c.y+(p[1]-c.y)*k-YV]},
  // um feixe para as cenas do ceu: some junto com a cena
  feixe9(o){const S=this,c=Object.create(S);c.lam=(W,H,ox,oy,e,q)=>{const l=new Lam(W,H,ox,oy,e,{at:.2,...q});S.fx.push({f(){},some(){l.some()}});return l};return new Feixe9(c,o)},
  // ela com a espada erguida por cima da cabeca, segurando o que vem do alto. a: braço (graus), t: inclinação da lamina no mundo (positivo ergue a ponta da mao), g: corpo
  matriz9(){const o=this.gd9,M=Rig.aff(o.g||0,[142,130],[142+8+(o.dx||0),130+38+(o.dy||0)]),A=Rig.mul(M,Rig.aff(o.a,OM,OM));return{M,A,B:Rig.mul(A,Rig.aff(-o.a-(o.g||0)-o.t,MA,MA))}},
  trava9(o){this.gd9=o;const BR=['braco_e_baixo','braco_d_baixo','braco_d_cima'],CB=['rosto','orelha','chifre_e','chifre_d','franja'];if(this.F.des&&this.F.des.g9)return;const f=this.F.des=(X,cab)=>{const p='golpe',{M,A,B}=this.matriz9(),t=this.t,s=Math.sin,g=this.gd9.g||0,a=Rig.peca('frosty',p,'asa_d'),r=Rig.ap(M,[a[7],a[8]]),d=(so,G,N)=>Rig.des(X,'frosty',p,N||M,{so,g:G});
      Rig.asaV(X,[r[0]+3,r[1]-9],this.fa-.3,1,-4+g);d(['cabelo'],{cabelo:cab-14});Rig.asaV(X,[r[0]+3,r[1]+3],this.fa,0,34+g);d(['saia_fundo','coxa_d','canela_d','coxa_e','canela_e','torso','saia_e','saia_d','saia_centro'],{saia_e:6*s(t*9)-6,saia_d:-6*s(t*9+1)-8,saia_centro:4*s(t*8)-6,coxa_d:3*s(t*3.1),coxa_e:3*s(t*3.1+2)});d(BR,null,A);d(CB);d(['espada'],null,B)};f.g9=1},
  // a estocada na cena filmada: u vai de 0 a 5
  estoca9(u,o={}){this.es9=u;this.F.pg=0;if(this.F.des&&this.F.des.e9)return;const f=this.F.des=(X,cab)=>Estoca9.des(X,this.es9,this.t,cab,this.fa,1);f.e9=1},
  // a ponta da espada na estocada, no mundo
  ponta9(){const B=Estoca9.ult;if(!B)return this.fp();const p=Rig.ap(B,LB),F=this.F,f=this.fp(),e=this.ef*(F.s||1);return[f[0]+(p[0]-150)*e*(F.fl?-1:1),f[1]-(p[1]-150)*e*ESTICA]},
  // a lamina no mundo: meio, direcao e metade do comprimento
  fio9(){const{B}=this.matriz9(),w=k=>{const p=Rig.ap(B,k),F=this.F,f=this.fp(),e=this.ef*(F.s||1);return[f[0]+(p[0]-150)*e*(F.fl?-1:1)+.1*Math.sin(this.t*2.3),f[1]-(p[1]-150)*e*ESTICA+.13*Math.sin(this.t*3.1)]},a=w(LB),b=w(GB),dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);return{p0:a,p1:b,c:[(a[0]+b[0])/2,(a[1]+b[1])/2],b:[dx/n,dy/n],m:n/2}},
});}
// ---- a estocada inteira, montada com as pecas dela: junta o corpo e puxa a espada para tras, dispara com as pernas atrasadas, estica alem do ponto, e volta a guarda ----
const Estoca9={
  // g: giro do corpo; rec: quanto a espada vem para tras; bai: agacha; per: pernas atras; esp: giro da espada na mao; bra: giro do braço; cab: cabelo; frente: passo
  Q:[{g:0,rec:0,bai:0,per:0,esp:20,bra:-14,cab:0,fre:0},{g:17,rec:46,bai:7,per:-6,esp:3,bra:4,cab:-4,fre:-9},{g:-30,rec:18,bai:4,per:50,esp:3,bra:6,cab:-34,fre:6},{g:-17,rec:-13,bai:3,per:24,esp:1,bra:3,cab:-24,fre:10},{g:-6,rec:-4,bai:4,per:4,esp:-3,bra:-2,cab:12,fre:4},{g:0,rec:0,bai:0,per:0,esp:20,bra:-14,cab:0,fre:0}],
  // u de 0 a 5: guarda, recuo, disparo, estica, assenta, guarda
  em(u){u=clamp(u,0,4.999);const i=u|0,k=u-i,f=i===0?1-Math.pow(1-k,2):i===1?k*k:1-Math.pow(1-k,3),A=this.Q[i],B=this.Q[i+1],o={};for(const n in A)o[n]=A[n]+(B[n]-A[n])*f;return o},
  des(X,u,t,cab=0,fa=0,asas=1,ce=[150,150]){const o=this.em(u),p='golpe',s=Math.sin,M=Rig.aff(o.g,[142,138],[ce[0]-1+o.fre*-1,ce[1]+26+o.bai*.75]),d=(so,g,N,D)=>Rig.des(X,'frosty',p,N||M,{so,g,d:D}),R=n=>{const a=Rig.peca('frosty',p,n);return[a[7],a[8]]},vol=v=>v*Math.PI/180,r=Rig.ap(M,R('asa_d'));
    // os pes ficam no chao: cada coxa gira ao contrario do corpo e a canela dobra o que sobra
    const pe=asas===2;if(pe){const e=Rig.ap(M,R('asa_e'));for(const[q,l]of[[e,1],[r,0]])Rig.asaPe(X,[q[0]+(l?-ASA_PE[2][1]:ASA_PE[2][2]),q[1]+(l?-3:0)],clamp((ASA_PE[2][0]+14+o.per*.6+(l?6:0))/6,0,15),l)}else if(asas){Rig.asaV(X,[r[0]+3,r[1]-9],fa-.3,1,-4+o.g+o.per*.4);}else d(['asa_e','asa_d'],{asa_e:o.per*.3,asa_d:o.per*.4});
    d(['cabelo'],{cabelo:cab+o.cab-o.g*.5});if(asas===1)Rig.asaV(X,[r[0]+3,r[1]+3],fa,0,34+o.g+o.per*.4);
    d(['saia_fundo'],{saia_fundo:-o.per*.4});
    for(const[c,k,gc,gk]of[['coxa_d','canela_d',-o.g-o.per*.75-o.bai*1.5,-o.per*.25+o.bai*1.4],['coxa_e','canela_e',-o.g+(o.per>25?-o.per*.5:o.bai*2),o.per>25?-o.per*.7:-o.bai*2]]){const pc=R(c),pk=R(k),N=Rig.mul(M,Rig.aff(gc,pc,pc));d([c],null,N);d([k],null,Rig.mul(N,Rig.aff(gk,pk,pk)))}
    d(['torso','saia_e','saia_d','saia_centro'],{saia_e:-o.per*.35+5*s(t*9),saia_d:-o.per*.5-5*s(t*9+1),saia_centro:-o.per*.4+4*s(t*8)});
    const om=R('braco_d_cima'),ma=R('espada'),A=Rig.mul(M,Rig.aff(o.bra-o.g,om,[om[0]+o.rec*.55,om[1]+o.rec*.05])),B=Rig.mul(A,Rig.aff(o.esp-o.bra,ma,[ma[0]+o.rec*.45,ma[1]]));this.ult=B;
    d(['espada'],null,B);d(['braco_e_baixo','braco_d_baixo'],null,Rig.mul(A,[1,0,o.rec*.4,0,1,0]));d(['braco_d_cima'],null,A);d(['rosto','orelha','chifre_e','chifre_d','franja'],Object.fromEntries(['rosto','orelha','chifre_e','chifre_d','franja'].map(k=>[k,-o.g*.75])))},
};
