// Personagem montado em pecas. Tudo gira e se move dentro de uma textura pequena, no pixel da arte; so depois ela e ampliada, entao o pixel nunca gira na tela.
const PIXELS={};
function pixels(n){if(PIXELS[n])return PIXELS[n];const im=Gfx.imgs[n];if(!im)return null;const c=Plat.makeCanvas(im.width,im.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,im.width,im.height);return PIXELS[n]={w:im.width,h:im.height,p:new Uint32Array(d.data.buffer)}}
const mola=(s,alvo,k,c,dt)=>{s.v+=((alvo-s.x)*k-s.v*c)*dt;s.x+=s.v*dt};
// abertura da asa em cada pose (graus), quanto cada ombro sai para o lado, e altura
const ASA_PE=[[8,5,13,-1],[16,5,11,-1],[26,5,10,-1],[6,6,12,-1],[36,4,8,-1],[6,7,12,-1]];
const PERNA=/^(coxa|canela|perna|patas)/,CABECA=new Set(['cabelo','cabeca','rosto','orelha','chifre_e','chifre_d','franja','touca','olho_e','olho_d','fita']);
// folga em volta da celula para a arma girar e o corpo cair sem cortar: [lados, alto]; arco: centro, raio e giro da arma no golpe
const FOLGA={claudia:[56,24],baleia:[58,44],cavalo:[8,8],caranguejo:[14,16]},ARCO={baleia:{r:84,a0:-20,a1:-210,mao:[-12,60]}},GENTE=new Set(['frosty','claudia','baleia']);
class Boneco{
  constructor(id,o={}){
    const D=this.D=PECAS[id];this.id=id;const F=FOLGA[id]||[0,0];this.fx=F[0];this.fy=F[1];this.W=D.w+F[0]*2;this.fb=o.baixo||0;this.H=D.h+F[1]+this.fb;this.gente=GENTE.has(id);this.ritmo=this.gente?2.1:id==='cavalo'?3.4:3;this.arma={x:0,v:0};this.fase=Math.random()*6;this.at=pixels('q_'+id+(o.luz&&Gfx.imgs['q_'+id+'_luz']?'_luz':''));this.asaP=o.luz&&id==='frosty'?pixels('q_asap'):null;this.mk=o.glifo?pixels('q_'+id+'_g'):null;this.es=D.q[0].a!=null?pixels('q_espada'):null;this.empunha(o.espada??(id==='frosty'&&typeof Jogo!=='undefined'?Jogo.espada:7));
    const n=this.W*this.H,tx=b=>{const t=Gfx.sua(new THREE.DataTexture(new Uint8Array(b.buffer),this.W,this.H,THREE.RGBAFormat));t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=false;return t};
    this.b=new Uint32Array(n);this.t=tx(this.b);if(this.mk){this.bm=new Uint32Array(n);this.tm=tx(this.bm)}this.tmp=null;
    this.i=0;this.vis=0;this.tp=9;this.ta=Math.random()*6;this.ang=D.q[0].a||0;this.a0=this.a1=this.ang;this.du=0;this.asa={x:0,v:0};this.fio={x:0,v:0};this.saia={x:0,v:0};this.co={x:0,v:0};this.ac=1;this.tomba=0;this.gira=0;this.arco=null;this.monta()}
  // qual espada esta na mao: 0 a 6, ou 7 para a espadona
  empunha(q){this.qe=q;if(q<7){this.es2=pixels('q_espadas');if(!this.es2)this.qe=7}this.alc=this.qe<7?ALCANCE[this.qe]:99}
  // virada, a forma final usa a folha com as cores dos dois lados trocadas: o chifre de ouro e a asa escura ficam sempre do lado direito dela
  lado(v){if(!this.asaP||this.virada===v||!Gfx.imgs.q_frosty_luz_e)return;const antes=this.virada;this.virada=v;this.at=pixels(v?'q_frosty_luz_e':'q_frosty_luz');this.asaP=pixels(v?'q_asap_e':'q_asap');if(v||antes)this.monta()}
  static tem(id){return typeof PECAS!=='undefined'&&PECAS[id]&&!!Gfx.imgs['q_'+id]}
  // muda de pose: a espada faz o caminho ate o angulo novo e o resto acompanha com atraso
  pose(i){
    if(i===this.i)return;const de=this.i,D=this.D.q[i];this.i=i;this.tp=0;this.de=de;const golpe=this.gente&&de===1&&i===2;this.du=golpe?.15:.13;this.troca=golpe?.42:this.gente&&de===0&&i===1?.35:0;
    if(D.a!=null){this.a0=this.ang;let a=D.a+(i===1?-20:0);while(a-this.a0>180)a-=360;while(a-this.a0<-180)a+=360;if(golpe&&a>this.a0)a-=360;this.a1=a;if(golpe)this.arco={a0:this.a0,k:0,r:this.alc}}else if(golpe){const A=ARCO[this.id];if(A){this.arco={a0:A.a0,k:0,r:A.r};this.a1=A.a1}}
    this.golpe=golpe;if(!this.gente){this.fio.v+=i===5?120:40;this.ac=1;return}if(i===1)this.arma.v+=70;else if(i===4)this.arma.v-=110;else if(!golpe)this.arma.v+=24;
    if(golpe){this.asa.v-=260;this.fio.v-=190;this.saia.v+=120}else if(i===4){this.asa.v+=230;this.fio.v+=210;this.saia.v-=150;this.co.v+=60}else if(i===1){this.asa.v+=90;this.co.v+=26}else if(i===0)this.co.v+=30;
    this.ac=1}
  passo(dt,vx=0,parado=false){
    if(parado)return;this.ta+=dt;this.tp+=dt;const alvo=[0,12,-9,5,-6,7][this.i]||0,v=clamp(vx,-14,14);
    mola(this.asa,alvo-v*.9,120,12,dt);mola(this.fio,v*1.1+(this.i===1?3:0),70,8,dt);mola(this.saia,-v*.6,90,9,dt);mola(this.co,0,160,14,dt);mola(this.arma,0,130,13,dt);
    if(this.tp<=this.du+dt&&this.du){const u=clamp(this.tp/this.du,0,1),e=u*u*(3-2*u);if(this.at&&this.D.q[0].a!=null)this.ang=lerp(this.a0,this.a1,e);this.e=e;if(this.arco)this.arco.k=e}else{this.arco=null;this.golpe=false}
    this.ac+=dt;const rapido=this.tp<.5||Math.abs(this.asa.v)>30||this.tomba>0&&this.tomba<1;if(this.ac>=(rapido?1/24:1/12)){this.ac=0;this.monta()}}
  // peca a peca, do fundo para a frente
  monta(){
    if(this.gente&&this.tomba>.88)return this.deita();
    const W=this.W,H=this.H,tr=this.du&&this.tp<this.du*this.troca,q=this.D.q[tr?this.de:this.i],t=this.ta*this.ritmo+this.fase,s=Math.sin,fx=this.fx,fy=this.fy,at=this.at,mk=this.mk,gt=this.tomba||this.gira;let b=this.b,bm=this.bm;if(gt){if(!this.tmp){this.tmp=new Uint32Array(W*H);if(bm)this.tmpm=new Uint32Array(W*H)}b=this.tmp;bm=bm&&this.tmpm}b.fill(0);if(bm)bm.fill(0);
    // a cabeca so desce em relacao ao tronco: subindo, abriria um vao no pescoco
    const cy=Math.round(.75*s(t)+.2+clamp(this.co.x,-3,4)),hy=s(t-.7)>.7?1:0,A=this.ang-(this.tomba||0)*48,da=q.a!=null?((A-q.a+540)%360+360)%360-180:0;
    // a arma no golpe: a vassoura passa por cima da cabeca, a lanca recua e dispara
    let ga=this.arma.x,dxa=0;if(this.golpe){const e=this.e||0;if(this.id==='baleia')ga=tr?-190*e:190*(1-e);else if(this.id==='claudia')dxa=Math.round(tr?10*Math.min(1,e*3):10*(1-e)*(1-e))}
    // forma final: as duas asas inteiras, penduradas das costas como na folha dela, atras do cabelo e do corpo
    const ap=this.asaP;if(ap)for(const[n,l,X]of[['asa_e',1,56],['asa_d',0,16]]){const P=q.p.find(k=>k[0]===n);if(!P)continue;const d=ASA_PE[this.i],a=d[0]+(this.asa.x+3.5*s(t-.4))*.9+(l?0:8),f=clamp(Math.round((a+14)/6),0,15);this.cola(b,bm,ap,null,f*72,l*90,72,90,Math.round(P[7])+fx+(l?-d[1]:d[2])-X,Math.round(l?Math.min(P[8],q.p.find(k=>k[0]==='asa_d')[8]+3):P[8])+fy+cy+d[3]-38,0)}
    for(const[n,x0,y0,w,h,ax,ay,px0,py0]of q.p){
      if(ap&&(n==='asa_e'||n==='asa_d'))continue;let g=0,x=x0+fx,dy=(PERNA.test(n)?0:cy)+fy;const px=px0+fx,y=y0,py=py0;if(CABECA.has(n))dy+=hy;
      switch(n){
        case'asa_e':g=this.asa.x+4*s(t-.4);break;case'asa_d':g=-this.asa.x-4*s(t-.4);break;
        case'cabelo':g=this.fio.x+1.8*s(t-1.2);break;case'fita':g=this.fio.x*1.3+5*s(t-1.4);break;case'cauda':g=this.fio.x*.8+4*s(t-1.6);break;
        case'saia':g=this.saia.x*.6+.8*s(t-1.4);break;case'saia_e':case'saia_d':case'saia_centro':g=this.saia.x+1.5*s(t-1.5);break;
        case'pena':g=this.fio.x+4*s(t-1);break;case'garra_e':g=5*s(t-.3);break;case'garra_d':g=-5*s(t-.3);break;
        case'touca':{const k=Math.min(1,this.tp/.3);dy-=Math.round(Math.sin(k*3.14)*7);g=-24*(1-k);break}
        // arma e rigida: no repouso so sobe e desce em pixel inteiro, junto com a mao; giro pequeno quebraria a lamina em degraus
        case'lanca':case'item':g=Math.abs(ga)>2.5?ga:0;x+=dxa;break;
        case'espada':if(this.es&&(Math.abs(da)>3||this.qe<7)){const T=this.qe<7?ESPADAS[this.qe]:ESPADA,n=T.length,k=((Math.round(A*n/360)%n)+n)%n,E=T[k];this.cola(b,bm,this.qe<7?this.es2:this.es,null,E[0],E[1],E[2],E[3],Math.round(q.m[0])+fx+E[4],Math.round(q.m[1])+E[5]+dy,0);continue}g=0}
      this.cola(b,bm,at,mk,ax,ay,w,h,x,y+dy,g,px+(x-x0-fx),py+dy)}
    if(gt)this.vira(b,this.b,bm,this.bm);this.t.needsUpdate=true;if(this.tm)this.tm.needsUpdate=true}
  // a textura sobe de baixo para cima; por isso a linha invertida no destino
  cola(b,bm,A,M,ax,ay,w,h,x,y,g,px,py){
    const W=this.W,H=this.H,p=A.p,aw=A.w,m=M&&M.p;
    if(Math.abs(g)<.4||px==null){for(let j=0;j<h;j++){const Y=y+j;if(Y<0||Y>=H)continue;let s=(ay+j)*aw+ax,d=(H-1-Y)*W+x;for(let i=0;i<w;i++,s++,d++){const X=x+i;if(X<0||X>=W)continue;const c=p[s];if(c>>>24){b[d]=c;if(bm)bm[d]=m?m[s]:0}}}return}
    const r=g*Math.PI/180,c=Math.cos(r),s=Math.sin(r),f=Math.ceil(Math.max(Math.hypot(x-px,y-py),Math.hypot(x+w-px,y-py),Math.hypot(x-px,y+h-py),Math.hypot(x+w-px,y+h-py)));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[u,v]of[[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){const X=u-px,Y=v-py,a=c*X-s*Y+px,e=s*X+c*Y+py;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,e);y1=Math.max(y1,e)}
    x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(W-1,Math.ceil(x1));y1=Math.min(H-1,Math.ceil(y1));
    for(let Y=y0;Y<=y1;Y++){const dy=Y+.5-py;let d=(H-1-Y)*W+x0;for(let X=x0;X<=x1;X++,d++){const dx=X+.5-px,u=Math.floor(c*dx+s*dy+px)-x,v=Math.floor(-s*dx+c*dy+py)-y;if(u<0||v<0||u>=w||v>=h)continue;const k=(ay+v)*aw+ax+u,q=p[k];if(q>>>24){b[d]=q;if(bm)bm[d]=m?m[k]:0}}}}
  // queda e inclinacao do corpo inteiro, em volta dos pes, ainda no pixel da arte
  vira(a,b,am,bm){const W=this.W,H=this.H,g=this.gira-this.tomba*1.52*(this.id==='frosty'?-1:1),c=Math.cos(g),s=Math.sin(g),px=W/2,p0=this.eixo||3;let lx=0,ly=0;b.fill(0);if(bm)bm.fill(0);
    // caida, fica deitada inteira em cima do chao e no meio da celula
    if(this.tomba>0){let m=1e9,x0=1e9,x1=-1e9;const L=[];for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++)if(a[k]){const u=x+.5-px,v=y+.5-p0,X=c*u-s*v,Y=s*u+c*v;L.push(Y);if(X<x0)x0=X;if(X>x1)x1=X}if(L.length){L.sort((a,b)=>a-b);m=L[L.length*.05|0];ly=Math.max(0,1-p0-m)*this.tomba;lx=-(x0+x1)/2*this.tomba}}
    for(let y=0,d=0;y<H;y++)for(let x=0;x<W;x++,d++){const X=x+.5-px-lx,Y=y+.5-p0-ly,u=Math.floor(c*X+s*Y+px),v=Math.floor(-s*X+c*Y+p0);if(u<0||v<0||u>=W||v>=H)continue;const k=v*W+u;if(a[k]){b[d]=a[k];if(bm)bm[d]=am[k]}}}
  // ponto da mao na pose atual, em pixels a partir do meio dos pes
  mao(){const m=this.D.q[this.i].m,A=ARCO[this.id];return m?[m[0]+this.fx-this.W/2,this.D.h-m[1]]:A?A.mao:[0,this.D.h*.4]}
  some(){this.t.dispose();if(this.tm)this.tm.dispose()}
  // recorte animado sozinho: cavalo e caranguejo, na luta e no mapa
  static bicho(id,h,o={}){
    if(!Boneco.tem(id))return new Recorte('b_'+id,h,o);const bo=new Boneco(id),r=new Recorte('b_'+id,h,Object.assign({},o,{boneco:bo}));let x=null;
    const f=dt=>{if(!dt)return;const v=x==null?0:(r.x-x)/dt;x=r.x;bo.passo(dt,(r.flip?-1:1)*v)};Gfx.anim.push(f);const s=r.some.bind(r);r.some=()=>{const i=Gfx.anim.indexOf(f);if(i>=0)Gfx.anim[i]=()=>{};s()};
    r.gira=(g,eixo)=>{bo.eixo=eixo||3;bo.gira=g};return r}
  // copia parada, para o rastro de quem passa
  static foto(bo){const t=new THREE.DataTexture(new Uint8Array(bo.t.image.data),bo.W,bo.H,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;return{W:bo.W,H:bo.H,D:bo.D,t,tm:null,pose(){},some(){t.dispose()}}}
}
// quem cai fica deitado de verdade, peça por peça: [pose, peça, giro, x, y do pivo a partir do meio do chao, estica x, estica y]. asa: [perto ou longe, ponto]
const POSE_I={espera:0,preparar:1,golpe:2,pronta:3,dano:4,defesa:5};
const DEITADA={
frosty:[["asa",1,[-2.6885867608594367,-35.39749486770022]],["asa",0,[-0.6885867608594367,-33.39749486770022]],["espera","cabelo",-26,-14.1,-48.3,1,1],["dano","saia_fundo",-80,2,-17,1,1],["dano","canela_d",-88,24.1,-18.5,1,1],["dano","coxa_d",-84,3,-19,1,1],["dano","saia_d",-54,4,-23,1,1],["dano","canela_e",-112,24.7,-6.6,1,1],["dano","coxa_e",-104,4,-11,1,1],["dano","torso",-66,1.5,-10.0,1,1],["dano","saia_centro",-74,3,-17,1,1],["dano","saia_e",-122,5,-10,1,1],["dano","braco_d_baixo",-36,-7.0,-33.7,1,1],["dano","braco_d_cima",-36,-7.1,-42.3,1,1],["dano","rosto",-46,-16.1,-34.3,1,1],["dano","orelha",-46,-16.1,-34.3,1,1],["dano","chifre_e",-46,-16.1,-34.3,1,1],["dano","chifre_d",-46,-16.1,-34.3,1,1],["dano","franja",-46,-16.1,-34.3,1,1],["dano","braco_e_baixo",-16,-27.4,-10.3,1,1],["dano","braco_e_cima",-16,-18.1,-21.3,1,1]],
claudia:[["espera","cabelo",-58,39,-15,0.62,1.05],["dano","perna_d",72,-37,-20,1,1],["dano","perna_e",97,-39,-12,1,1],["espera","saia",84,2,-20,0.5,1.0],["dano","torso",80,0,-19,0.85,1],["dano","braco_d",24,20,-19,1,1],["dano","cabeca",62,16,-22,1,1],["dano","braco_e",-14,17,-23,1,1],["golpe","lanca",2,8,-4,1.1,1]],
baleia:[["dano","cabelo",-12,56,-18,0.8,0.55],["espera","cauda",-122,-24,-13,1,1],["dano","perna_d",74,-37,-20,1,1],["espera","perna_e",98,-39,-13,1,1],["espera","saia",84,2,-20,0.5,1.0],["dano","torso",84,0,-19,0.85,1],["dano","braco_d",36,26,-15,0.9,1],["dano","cabeca",56,24,-24,1,1],["dano","braco_e",-14,17,-24,1,1],["dano","touca",74,82,-14,0.9,0.9],["golpe","item",29,-12,-8,1,0.9]]};
Object.assign(Boneco.prototype,{
  deita(){const W=this.W,H=this.H,b=this.b,bm=this.bm,X=W/2,Y=H-this.fb-5,s=Math.sin(this.ta*1.5+this.fase),D=this.D;b.fill(0);if(bm)bm.fill(0);
    for(const[po,n,g,x,y,ex,ey]of DEITADA[this.id]){
      if(po==='asa'){const A=pixels('q_asa');if(A)this.cola(b,bm,A,null,18*80,((this.asaP?2:0)+(!n===!!this.virada?1:0))*77,80,77,Math.round(X+g[0]-23),Math.round(Y+g[1]-56),0);continue}
      const k=D.q[POSE_I[po]].p.find(q=>q[0]===n);if(!k)continue;const sobe=/^(torso|cabeca|rosto|orelha|chifre|franja|braco_d)/.test(n)?s*.6:0;this.colaM(b,bm,this.at,this.mk,k[5],k[6],k[3],k[4],k[7]-k[1],k[8]-k[2],g,X+x,Y+y-sobe,ex,ey)}
    if(this.es){const T=this.qe<7?ESPADAS[this.qe]:ESPADA,n=T.length,E=T[((Math.round(183*n/360)%n)+n)%n];this.cola(b,bm,this.qe<7?this.es2:this.es,null,E[0],E[1],E[2],E[3],Math.round(X-18)+E[4],Math.round(Y-2)+E[5],0)}
    this.t.needsUpdate=true;if(this.tm)this.tm.needsUpdate=true},
  // uma peça com giro e esticada em volta do pivo
  colaM(b,bm,A,M,ax,ay,w,h,lx,ly,g,tx,ty,ex,ey){const W=this.W,H=this.H,p=A.p,aw=A.w,m=M&&M.p,r=g*Math.PI/180,c=Math.cos(r),s=Math.sin(r);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[u,v]of[[0,0],[w,0],[0,h],[w,h]]){const X=(u-lx)*ex,Y=(v-ly)*ey,a=c*X-s*Y+tx,e=s*X+c*Y+ty;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,e);y1=Math.max(y1,e)}
    x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(W-1,Math.ceil(x1));y1=Math.min(H-1,Math.ceil(y1));for(let Y=y0;Y<=y1;Y++){const dy=Y+.5-ty;let d=(H-1-Y)*W+x0;for(let X=x0;X<=x1;X++,d++){const dx=X+.5-tx,u=Math.floor((c*dx+s*dy)/ex+lx),v=Math.floor((-s*dx+c*dy)/ey+ly);if(u<0||v<0||u>=w||v>=h)continue;const k=(ay+v)*aw+ax+u;if(p[k]>>>24){b[d]=p[k];if(bm)bm[d]=m?m[k]:0}}}},
});
