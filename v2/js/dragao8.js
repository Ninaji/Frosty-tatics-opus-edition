// Vorthrax no ar, montado com as peças da folha dele: a cauda ondula, as pernas vao recolhidas, e as quatro asas de libelula batem cada uma no seu tempo.
// Coordenadas: as do corpo na folha (m_corpo); o meio do corpo e (190, 40). O dragao olha para a direita.
const VOO_P={corpo:[75,0,145,44,55,32],tras:[222,0,58,42,39,8],tras2:[0,54,42,40,22,5],frente:[0,0,73,52,17,12],cauda:[44,54,164,21,158,0]};
const ASAV=[ // peça, raiz na folha, raiz no corpo, angulo de repouso, tamanho, perto?
  {n:'m_asa2',r:[314,142],o:[238,22],a:16.6,e:1.02,p:1},{n:'n_asa1',r:[264,86],o:[260,21],a:25.3,e:1.06,p:1},{n:'m_asa3',r:[314,142],o:[242,19],a:8.7,e:1.02,p:0},{n:'m_asa1',r:[314,142],o:[263,18],a:25.8,e:1,p:0}];
class Voador{
  constructor(e,o={}){this.e=e;const W=this.W=500,H=this.H=380,ox=this.ox=260,oy=this.oy=232;this.M=new Montagem(W,H,ox,oy,e,0);this.M.r.g.visible=false;this.M.r.m.color.setRGB(1.3,1.36,1.24);this.asa=[0,0,0,0];this.ga=[1,1,1,1];this.t=0;this.fa=0;this.k={};
    this.p={bat:15,amp:1,ab:0,pes:0,cab:0,boca:0,cau:0,cur:0,tr:46,tr2:40,fr:30,fr2:34,on:1};this.tinta={}}
  // pescoço e cabeça levam o tranco dos golpes e voltam
  molas(dt){for(const n in this.k){const m=this.k[n];if(typeof m!=='object')continue;m[1]+=(-m[0]*150-m[1]*9)*dt;m[0]=clamp(m[0]+m[1]*dt,-40,40)}}
  mo(n){return this.k[n]?this.k[n][0]:0}
  // peça da folha antiga, ou das novas, pintada de uma cor uma vez so
  img(n,cor){const k=n+(cor||'');if(this.tinta[k])return this.tinta[k];const v=VOO_P[n],t=DRAG[n],[sx,sy,w,h]=v?v:[t[4],t[5],t[2],t[3]],c=Plat.makeCanvas(w,h),X=c.getContext('2d');X.imageSmoothingEnabled=false;X.drawImage(Gfx.imgs[v?'q_voo':'q_vorth'],sx,sy,w,h,0,0,w,h);if(cor){X.globalCompositeOperation='source-atop';X.fillStyle=cor;X.fillRect(0,0,w,h)}return this.tinta[k]=c}
  // desenha a peça com o pivo dela em (x, y) do corpo, girada g graus
  po(X,B,n,x,y,g=0,e=1,cor,piv){const v=VOO_P[n],t=DRAG[n],p=piv||(v?[v[4],v[5]]:[t[6]-t[0],t[7]-t[1]]),N=Rig.mul(B,Rig.aff(g,p,[x,y],e));X.setTransform(N[0],N[3],N[1],N[4],N[2],N[5]);X.drawImage(this.img(n,cor),0,0);return N}
  static COR=['','rgba(40,130,255,.42)','rgba(196,240,255,.78)','','rgba(120,40,255,.5)'];
  des(){const X=this.M.limpa(),P=this.p,s=Math.sin,t=this.t,B=Rig.aff(0,[190,40],[this.ox,this.oy]),fa=this.fa,esc='rgba(24,10,70,.34)';
    const asa=i=>{const A=ASAV[i],st=this.asa[i],pa=[0,1.9,.7,2.6][i],q=st===2?.25:s(fa-pa),b=[22,56,34,66][i]+P.ab*[.5,1,.5,1][i],g=b+q*[30,34,26,28][i]*P.amp*this.ga[i],T=DRAG[A.n],pv=[A.r[0]-T[0],A.r[1]-T[1]],cor=st?Voador.COR[st]:A.p?'':esc;
      if(st===3){X.save();const N=Rig.mul(B,Rig.aff(b-A.a,pv,A.o,A.e));X.setTransform(N[0],N[3],N[1],N[4],N[2],N[5]);X.beginPath();for(const[u,w]of[[4,-24],[-24,-26],[-15,-12],[-34,-7],[-19,2],[-30,12],[4,12]])X.lineTo(pv[0]+u,pv[1]+w);X.closePath();X.clip();X.drawImage(this.img(A.n,'rgba(196,240,255,.5)'),0,0);X.restore();return}
      if(st!==2&&P.amp>.3){X.globalAlpha=.32;this.po(X,B,A.n,...A.o,b+s(fa-pa-.75)*[30,34,26,28][i]*P.amp*this.ga[i]-A.a,A.e,cor,pv);X.globalAlpha=1}this.po(X,B,A.n,...A.o,g-A.a,A.e,cor,pv)};
    asa(2);asa(3);this.po(X,B,'m_pata',258,51,P.fr2+4*s(t*3+1),1,esc);this.po(X,B,'tras2',203,49,P.tr2+5*s(t*3.4));
    // cauda: fatias que vao virando aos poucos
    {const v=VOO_P.cauda,im=this.img('cauda'),n=20,w=v[2]/n;let x=128,y=48,a=-19.5+P.cau-this.mo('pes')*.5;for(let i=0;i<n;i++){const u=i/n,sx=v[2]-(i+1)*w,gx=w+1.2;a+=P.cur/n+s(t*4.2-i*.34)*(1.1+2.4*u);const r=a*Math.PI/180,c=Math.cos(r),d=Math.sin(r),N=Rig.mul(B,[c,-d,x,d,c,y]);X.setTransform(N[0],N[3],N[1],N[4],N[2],N[5]);X.drawImage(im,Math.max(0,sx-.6),0,gx,v[3],-w,-9,gx,v[3]);x-=c*w;y-=d*w}this.ponta=[x,y]}
    this.po(X,B,'tras',150,56,P.tr+5*s(t*3.4+1.4));this.po(X,B,'corpo',173,51);
    const N=Rig.mul(B,Rig.aff(P.pes+this.mo('pes'),[272,33],[272,33])),C=Rig.mul(N,Rig.aff(P.cab+this.mo('cab'),[328,17],[328,17]));if(P.boca>.02)this.po(X,C,'m_mand',356,17,-30*(1-P.boca));this.po(X,C,'m_cab',328,17,-10*P.boca);this.po(X,N,'m_pesc',272,33);this.Cb=C;
    this.po(X,B,'frente',254,50,P.fr+4*s(t*3));asa(0);asa(1);X.setTransform(1,0,0,1,0,0)}
  // ponto do corpo levado ao mundo, com giro e lado
  mundo(ax,ay,N){const P=N?Rig.ap(N,[ax,ay]):Rig.ap(Rig.aff(0,[190,40],[this.ox,this.oy]),[ax,ay]);let dx=(P[0]-this.ox)*this.e*this.s,dy=-(P[1]-this.oy)*this.e*ESTICA*this.s;if(this.fl)dx=-dx;const c=Math.cos(this.g),d=Math.sin(this.g);return[this.x+dx*c-dy*d,this.y+dx*d+dy*c,this.z]}
  boca(){return this.mundo(388,20,this.Cb)}
  garra(){return this.mundo(300,92)}
  asaP(i,u=.6){const A=ASAV[i],b=[22,56,34,66][i],r=(b)*Math.PI/180;return this.mundo(A.o[0]-Math.cos(r)*170*u,A.o[1]-Math.sin(r)*170*u)}
  poe(x,y,z,g=0,fl=0,s=1){Object.assign(this,{x,y,z,g,fl,s});poeGira(this.M,x,y,z,g,fl,s)}
  some(){this.M.some()}
}
// põe uma montagem com o ponto (ox, oy) dela em (x, y), girada em volta dele. g em radianos, para a esquerda
const poeGira=(M,x,y,z,g=0,fl=0,s=1)=>{const r=M.r;M.t.needsUpdate=true;r.g.visible=true;if(!!r.flip!==!!fl){r.flip=!!fl;r.quadro(0)}r.sx=r.sy=s;r.esc();const dx=(M.W/2-(fl?M.W-M.ox:M.ox))*M.e*s,dy=-(M.H-M.oy)*M.e*ESTICA*s,c=Math.cos(g),d=Math.sin(g);r.g.position.set(x,0,z);r.mesh.rotation.z=g;r.mesh.position.set(dx*c-dy*d,y+dx*d+dy*c,0)};
