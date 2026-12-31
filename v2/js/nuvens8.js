// Nuvens do ceu das lutas no ar: volume de verdade (bolas somadas, luz de cima, sombra embaixo), no mesmo pixel do resto. Nada pago, tudo em codigo.
{const sq=Math.sqrt,mm=(a,b,c)=>Math.max(a,Math.min(b,c)),
// B: bolas [x,y,r]; T: tons do escuro ao claro; p: tamanho do pixel; base: altura em que ela se desfaz
nuvem=(X,W,H,B,T,p,base,sem,volta)=>{const w=Math.ceil(W/p),h=Math.ceil(H/p),n=T.length-1,c=Plat.makeCanvas(w,h),Y=c.getContext('2d'),I=Y.createImageData(w,h),TT=T.map(t=>[1,3,5].map(k=>parseInt(t.slice(k,k+2),16))),lx=-.46,ly=-.74,lz=.49;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)*p,y=(j+.5)*p;let sw=0,qd=0,qe=0,den=0;
    // as bolas se fundem: cada uma puxa a luz para o seu lado, com mais força perto do centro
    for(const b of B){for(const o of volta?[-W,0,W]:[0]){const dx=x-b[0]-o,dy=(y-b[1])*1.12,r=b[2],d=(dx*dx+dy*dy)/(r*r);if(d<1){const k=(1-d)*(1-d)*(1+(b[3]||0)*.22);sw+=k;qd+=k*dx/r;qe+=k*dy/r;den=Math.max(den,1-d)}}}
    if(!sw)continue;qd/=sw;qe/=sw;const ru=hash(i*3+j*131,sem)-.5,on=Math.sin(x*.11+Math.sin(y*.13+sem)*1.6)*Math.sin(y*.17+sem*2)*.12,nz=sq(Math.max(0,1-qd*qd-qe*qe)),sob=mm(0,1,(y-base+58)/70);
    // a barriga da nuvem some em fiapos
    const fim=(y-base)/26+.9*(hash(Math.floor(i/5)+j*7,sem+3)-.5);if(fim>.75)continue;
    let l=.62+.62*(qd*lx+qe*ly)*1.5-.42*sob+.09*ru+on;if(den<.3&&qe<-.15)l+=.22;const t=TT[Math.round(mm(0,1,l)*n)],o=(i+j*w)*4;I.data[o]=t[0];I.data[o+1]=t[1];I.data[o+2]=t[2];I.data[o+3]=255}Y.putImageData(I,0,0);X.imageSmoothingEnabled=false;X.drawImage(c,0,0,w*p,h*p)},
bolas=(s,W,base,k=1)=>{const B=[],n=9;for(let i=0;i<n;i++){const u=i/(n-1),m=Math.pow(Math.sin(u*3.14),.7),r=(13+25*m*(.7+.5*hash(i,s)))*k;B.push([W*.13+u*W*.74,base-r*.45,r,0]);if(m>.55){const q=r*(.72+.3*hash(i,s+1));B.push([W*.13+u*W*.74+(hash(i,s+2)-.5)*18,base-r*.9-q*.5,q,4]);if(m>.85&&hash(i,s+4)>.35)B.push([W*.13+u*W*.74+(hash(i,s+5)-.5)*26,base-r*1.35-q*.75,q*.72,8])}}return B},
TOM=[['#3f3a66','#575082','#7a719f','#a198c2','#c6bbdf','#e4daf2'],['#4a4274','#665b92','#8d81b5','#b8abd6','#dccff0','#f6eefc'],['#6c6294','#8478aa','#a598c6','#c6bade','#e4daf2','#ffffff']],p0=Ceu8.prototype.passo;
// cada desenho e feito uma vez so, e as lutas seguintes copiam
const G9={},feita=(k,W,H,f)=>G9[k]||(G9[k]=(c=>{f(c.getContext('2d'));return c})(Plat.makeCanvas(W,H))),ceu=i=>feita('c'+i,330,190,X=>nuvem(X,330,190,bolas(i*13+5,330,132,1.02),TOM[i%3],2,132,i));
Ceu8.prototype.passo=function(...a){if(!this.vol){this.vol=1;this.L.forEach((n,i)=>{const X=n.limpa();X.drawImage(ceu(i),0,0);n.m.opacity=[.96,.96,.22][i%3]})}return p0.apply(this,a)};
// adianta o desenho aos poucos, enquanto a pessoa esta no titulo
{let i=0;const vai=()=>{if(i<18){try{ceu(i++)}catch(e){return}setTimeout(vai,60)}};setTimeout(vai,2500)}
const f0=Banco8.prototype.f;Banco8.prototype.f=function(dt){if(!this.vz){this.vz=1;const R=UI.retrato,H=R?520:190;const fr=this.z>0;this.n.forEach((l,m)=>{l.limpa().drawImage(feita('b'+fr+m+H,1000,H,X=>{const s=fr?40:70,B=[];for(let i=0;i<24;i++){const x=(i+.5)*1000/24+(hash(i,s+m)-.5)*24,r=30+26*hash(i,s+m+7),y=78+10*Math.sin(i*1.7+s);B.push([x,y,r,0]);if(hash(i,s+3)>.45)B.push([x+14,y-r*.6,r*.6,5]);B.push([x+20,y+44,r*1.1,14])}nuvem(X,1000,150,B,TOM[fr?1:0],2,400,s+m,1);const T=TOM[fr?1:0];const G=X.createLinearGradient(0,118,0,H);G.addColorStop(0,T[3]);G.addColorStop(.2,T[2]);G.addColorStop(1,T[1]);X.globalCompositeOperation='destination-over';X.fillStyle=G;X.fillRect(0,116,1000,H-116);X.globalCompositeOperation='source-over';}),0,0)})}f0.call(this,dt)}}
