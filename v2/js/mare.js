// A baleia da Baleia e o chao que ela rasga: fenda com agua, lajes levantadas, cortina que cai para tras e a poça onde ela fica no fim.
// Desenho chapado no plano dos bonecos, em meia resolucao para ficar com o mesmo grao dos sprites. Medidas em pixels da arte; y cresce para baixo.
const Mare={
  A:['#144696','#2878ce','#54b0f0','#b0e4ff'],N:['salto','voa','cabecada','mergulho','rabada','feliz'],
  // a baleia centrada em (x, y). s: 1 = tamanho do sprite; ang em graus, anti-horario; vira: olha para a direita
  des(X,n,x,y,s=2.6,ang=0,vira){const im=Gfx.imgs.q_mare;if(!im)return;const i=this.N.indexOf(n),k=s*.97/2.526,a=-ang*Math.PI/180;X.save();X.translate(Math.round(x),Math.round(y));X.rotate(a);if(vira)X.scale(-1,1);X.imageSmoothingEnabled=false;X.drawImage(im,i%3*384,(i/3|0)*304,384,304,-192*k,-152*k,384*k,304*k);X.restore()},
  // escolhe a pose pelo rumo do voo
  rumo(X,x,y,s,ang){let m=null;for(const q of[['salto',-42],['voa',0],['mergulho',42]])if(!m||Math.abs(q[1]-ang)<Math.abs(m[1]-ang))m=q;this.des(X,m[0],x,y,s,Math.round((ang-m[1])/3)*3)},
  // cor do chao do palco, para as lajes
  chao(palco){this.cc=this.cc||{};if(this.cc[palco])return this.cc[palco];const P=PALCOS[palco]||{},im=P.chao&&Gfx.imgs[P.chao.a];let c=[98,62,70];if(im)try{const q=Plat.makeCanvas(1,1),x=q.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(im,0,0,1,1);c=[...x.getImageData(0,0,1,1).data].slice(0,3);const k=new THREE.Color(P.chao.cor||0xffffff);c=[c[0]*k.r,c[1]*k.g,c[2]*k.b].map(v=>v*.78+12)}catch(_){}return this.cc[palco]=c},
  cor:(c,k,m=0)=>`rgb(${c.map(v=>Math.min(255,Math.round(v*k+m))).join(',')})`,
};
class Rasgo{
  // S: quem guarda as folhas (tem lam); e: mundo por pixel; esc: grossura; H: altura da agua; L: metade da largura coberta
  constructor(S,e,o={}){this.e=e;this.esc=o.esc||1;this.Hh=o.H||80;this.L=o.L||680;this.cx=o.cx||0;this.vida=o.vida||.9;this.lado=o.lado||1;this.ch=o.chao||[98,62,70];this.P=[];this.t=0;this.off=null;this.up=210;
    this.F=S.lam(this.L,130,this.L/2,this.up/2,e*2,{ordem:o.of??-1,at:.3});this.N=S.lam(this.L,130,this.L/2,this.up/2,e*2,{ordem:o.on??5,at:.3});for(const l of[this.F,this.N]){l.m.depthTest=false;l.m.depthWrite=false}}
  // chamado enquanto ela passa: x da ponta em pixels, d o quanto o chao ja correu
  passa(x,d){const q=this.P;if(q.length&&Math.abs(q[q.length-1].x-q[q.length-1].d-(x-d))<.6){q[q.length-1].x=x;q[q.length-1].d=d;return}q.push({x,d,t:this.t});if(q.length>400)q.shift()}
  linha(d){const P=this.P.map(p=>[p.x+d-p.d,p.x-p.d,this.t-p.t]).sort((a,b)=>a[0]-b[0]);if(P.length<2)return[];const R=[],lo=Math.max(-this.L+4,P[0][0]),hi=Math.min(this.L-4,P[P.length-1][0]);if(hi-lo<4)return[];let j=0;for(let x=Math.ceil(lo/4)*4;x<=hi;x+=4){while(j<P.length-2&&P[j+1][0]<x)j++;const a=P[j],b=P[j+1],k=clamp((x-a[0])/Math.max(.01,b[0]-a[0]),0,1);R.push([x,lerp(a[1],b[1],k),lerp(a[2],b[2],k)])}return R}
  static ru(i,s=0){const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)}
  static ruido(x,p,s=0){const i=Math.floor(x/p),f=x/p-i;return Rasgo.ru(i,s)*(1-f)+Rasgo.ru(i+1,s)*f}
  larg(m,a){const s=clamp((a-this.vida)/.55,0,1),o=1-Math.pow(1-clamp(a/.09,0,1),3);return this.esc*(4+9*Rasgo.ruido(m,17,1)+5*Rasgo.ruido(m,6,2))*o*(1-s*s*(3-2*s))}
  fenda(R,y,k){const c=m=>y+this.esc*7*(Rasgo.ruido(m,38,3)-.5),A=[],B=[];for(const[x,m,a]of R){const l=this.larg(m,a),g=l>.6?1:0;A.push([x,c(m)-k*l*.62-(k-1)*3*g]);B.push([x,c(m)+k*this.larg(m+90,a)*.8+(k-1)*4*g])}return[...A,...B.reverse()]}
  alt(m,a,H,t){if(a<0)return 0;const q=clamp(a/.13,0,1),b=q*q*(3-2*q)*Math.exp(-Math.max(0,a-.1)*3.6);return H*b*(.5+.35*Rasgo.ruido(m+t*50,34,4)+.25*Rasgo.ruido(m,13,6))*(.88+.12*Math.sin(m*.09+t*20))}
  cortina(X,R,y,H,cs){const t=this.t,T=R.map(([x,m,a],i)=>this.alt(m,a,H,t)*Math.min(1,(Math.min(i,R.length-1-i)+.5)/7));if(Math.max(...T)<2)return;for(const[c,k]of cs)Px.pol(X,[...R.map(([x],i)=>[x,y-T[i]*k]),...R.map(([x,,a])=>[x,y+3*clamp(a/.1,0,1)]).reverse()],c);for(let i=0;i<R.length;i+=2){const[x,m]=R[i],h=T[i];if(h>5){const q=1.5+3.5*Rasgo.ruido(m+t*60,9,11);X.fillStyle=Rasgo.ruido(m,8,12)>.35?'#fff':Mare.A[3];X.fillRect(x-q,y-h-q*.7,q*2,q*1.4)}}}
  // d: quanto o chao correu; ponta: x da baleia enquanto ela nada (null depois); (x0, z): lugar das folhas no mundo
  pinta(dt,d,ponta,x0,z,zf){this.t+=dt;const R=this.linha(d),A=Mare.A,C=Mare.cor,ch=this.ch,t=this.t,esc=this.esc,ru=Rasgo.ru,vivo=R.length>2&&R.some(r=>r[2]<this.vida+1.3);if(!vivo){this.F.M.visible=this.N.M.visible=false;return}const y=this.up;
    let X=this.F.limpa();X.setTransform(.5,0,0,.5,this.L/2,0);X.lineJoin='round';this.cortina(X,R,y,this.Hh,[[A[0],1],[A[1],.84],[A[2],.58],[A[3],.3]]);
    Px.pol(X,this.fenda(R,y,1.55),C(ch,.34));Px.pol(X,this.fenda(R,y,1.2),C(ch,.18));Px.pol(X,this.fenda(R,y+1,.98),A[0]);Px.pol(X,this.fenda(R,y+1,.66),A[1]);
    const pas=26*esc;let u=null,cla=C(ch,1.55,18),n=0;for(const[x,m,a]of R){const i=Math.floor(m/pas);if(i!==u&&m-i*pas<5){u=i;const q=clamp((a-this.vida)/.55,0,1),z=(1-Math.pow(1-clamp(a/.12,0,1),3))*(1-q*q*(3-2*q)),l=this.larg(m,a),s=esc*(9+8*ru(i,5))*z;if(s>2){for(const la of[-1,1]){const yy=y+la*l*.8+(la>0?3:-1),h=s*(la<0?.95:.7)*(1+.5*Math.exp(-a*7)),g=(ru(i,6+la)-.5)*s,T=[[x-s*.8,yy+2],[x-s*.45+g,yy-h],[x+s*.5+g,yy-h*.72],[x+s*.85,yy+2]];Px.pol(X,T,C(ch,.72));Px.pol(X,[T[1],T[2],[T[2][0]-s*.2,T[2][1]+4*esc],[T[1][0]+s*.1,T[1][1]+4*esc]],cla);X.strokeStyle=C(ch,.25);X.lineWidth=2;X.beginPath();T.forEach((p,k)=>k?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.stroke()}
          const g=(12+16*ru(i,9))*esc*z,sg=ru(i,8)>.5?1:-1;Px.fio(X,[[x,y+l*.8+3],[x+sg*g*.5,y+l+3+g*.28],[x+sg*g*1.3,y+l+4+g*.42]],C(ch,.3),2)}}
      if(++n%3===0&&a<this.vida+.2&&this.larg(m,a)>3){const f=Rasgo.ruido(m+t*40,7,7),q=1.5+3*f*Math.exp(-a*1.2),yy=y+1+(f-.5)*this.larg(m,a)*.9;X.fillStyle=f>.55?'#fff':A[3];X.fillRect(x-q,yy-1,q*2,2)}}
    this.F.poe(x0,0,zf);
    X=this.N.limpa();X.setTransform(.5,0,0,.5,this.L/2,0);this.cortina(X,R.map(([x,m,a])=>[x,m+40,a]),y+4,this.Hh*.4,[[A[1],1],[A[2],.75],[A[3],.4],['#fff',.12]]);const p2=11*esc,la=this.lado;u=null;
    for(const[x,m,a]of R){const i=Math.floor(m/p2);if(i===u||a>1.1)continue;u=i;for(let j=0;j<3;j++){const vx=la*(20+150*ru(i,20+j))*esc,vy=(150+230*ru(i,30+j))*Math.sqrt(esc),xx=x+vx*a,yy=y-vy*a+430*a*a,s=(1.4+2.6*Math.pow(ru(i,40+j),2))*esc*(1-a/1.1*.5);if(yy>y+6)continue;if(j===0&&i%2===0){const w=t*9+i,Q=[0,1.7,3.3,4.6].map(g=>[xx+s*1.5*Math.cos(w+g),yy+s*1.5*Math.sin(w+g)]);Px.pol(X,Q,C(ch,1.7,12),C(ch,.3))}else Px.elo(X,xx,yy,s,s*1.2,['#fff',A[3],A[2]][((i+j)%3+3)%3])}}
    if(ponta!=null){const xb=ponta;for(const[c,k]of[[A[1],1],[A[2],.78],[A[3],.5],['#fff',.26]]){const b=(30+4*Math.sin(t*31))*esc*k;Px.pol(X,[[xb-la*18*esc*k,y+4],[xb-la*12*esc*k,y-b*.35],[xb+la*4*esc,y-b*.9],[xb+la*30*esc,y-b*1.35],[xb+la*20*esc,y-b*.75],[xb+la*46*esc,y-b*.7],[xb+la*34*esc,y-b*.3],[xb+la*60*esc,y+4]],c)}for(let i=0;i<12;i++){const q=(t*3.1+i*.21)%1,s=(3.4*(1-q)+.8)*esc;Px.elo(X,xb+la*(4+70*q+9*Math.sin(i*5))*esc,y-(24+46*Math.sin(q*3.14)*(.6+.4*ru(i,3)))*esc,s,s,i%3?A[3]:'#fff')}}
    this.N.poe(x0,0,z)}
}
// a poça onde ela para no fim, com meio corpo para fora. X em pixels cheios; (x, y): meio da poça no chao; k 0 a 1: quanto ja subiu
Mare.mora=function(X,x,y,t,k,larg=104,ch=[98,62,70],s=1.3,vira=1){const o=1-Math.pow(1-clamp(k*1.6,0,1),3),w=larg*o,A=this.A,C=this.cor,ru=Rasgo.ru;if(w<4)return;const anel=(m,c)=>Px.pol(X,Array.from({length:34},(_,i)=>[x+w*m*Math.cos(i*6.283/34)*(1+.05*ru(i,2)),y+w*.15*m*Math.sin(i*6.283/34)*(1+.3*ru(i,3))]),c);anel(1.12,C(ch,.3));anel(1.04,C(ch,.18));anel(1,A[0]);anel(.9,A[1]);
  for(let i=0;i<11;i++){const a=-3+i*.286,xx=x+w*1.06*Math.cos(a),yy=y+w*.15*Math.sin(a),q=(8+7*ru(i,5))*Math.min(1,k*2),g=(ru(i,6)-.5)*q,T=[[xx-q*.8,yy+3],[xx-q*.4+g,yy-q*.9],[xx+q*.5+g,yy-q*.65],[xx+q*.85,yy+3]];Px.pol(X,T,C(ch,.72),C(ch,.25));Px.pol(X,[T[1],T[2],[T[2][0]-q*.2,T[2][1]+4],[T[1][0]+q*.1,T[1][1]+4]],C(ch,1.55,18))}
  X.save();X.beginPath();X.rect(x-400,y-400,800,402);X.clip();const h=s*72;this.des(X,'feliz',x,y-h*.66*k+h*.5+(1-k)*20+2.5*Math.sin(t*2.6),s,0,vira);X.restore();
  const Q=[[x-w*.86,y+2]];for(let i=0;i<25;i++)Q.push([x-w*.86+w*1.72*i/24,y-3-3*Math.sin(i*1.1+t*6)-7*(1-k)]);Q.push([x+w*.86,y+2]);Px.pol(X,[...Q,[x+w*.6,y+w*.12],[x,y+w*.145],[x-w*.6,y+w*.12]],A[1]);Px.pol(X,[...Q.map(q=>[q[0],q[1]+3]),[x+w*.5,y+w*.1],[x-w*.5,y+w*.1]],A[2]);for(let i=0;i<25;i++){const[a,c]=Q[i+1],r=1.5+2.5*Math.abs(Math.sin(i*2.3+t*4));X.fillStyle=i%3?'#fff':A[3];X.fillRect(a-r,c-r*.7,r*2,r*1.4)}
  X.strokeStyle=A[3];X.lineWidth=2;for(let i=0;i<3;i++){const z=(t*.7+i/3)%1;X.beginPath();X.ellipse(x,y+4,w*z*.95+.1,w*.12*z+.1,0,.17,2.97);X.stroke()}};
