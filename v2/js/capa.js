// Tela de titulo: o fim da abertura toca uma vez e para no ultimo quadro. Sem video, ou com menos movimento pedido, fica so a imagem.
const Capa={
  est:'parado',t:0,f:0,visto:false,v:null,
  LW:1200/698, // largura / altura do letreiro
  calmo(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}},
  prepara(){if(this.ped)return;this.ped=true;if(this.calmo()||!Plat.video)return;Plat.video(Raiz.u('vid/titulo.mp4')).then(v=>{this.v=v}).catch(()=>{this.sem=true})},
  abre(){this.t=0;this.f=0;this.est=!this.visto&&this.ped&&!this.sem&&!this.calmo()&&Plat.video?'espera':'parado';this.visto=true;this.m0=this.est==='parado'?0:-1;this.ult=-1;this.trav=0},
  passo(dt){
    this.t+=dt;const v=this.v;
    if(this.est==='espera'){if(v){this.est='toca';this.m0=this.t;try{v.currentTime=0;const p=v.play();if(p&&p.catch)p.catch(()=>{this.para()})}catch(e){this.para()}}else if(this.sem||this.t>2.5)this.para()}
    else if(this.est==='toca'){if(v.currentTime===this.ult)this.trav+=dt;else{this.trav=0;this.ult=v.currentTime}if(v.ended||v.duration&&v.currentTime>v.duration-.06||this.trav>1.2){this.est='funde';this.f=0;try{v.pause()}catch(e){}}}
    else if(this.est==='funde'&&(this.f+=dt/.9)>=1){this.est='parado';this.parou=this.t}
  },
  para(){if(this.est==='espera')this.m0=this.t;this.est='parado';this.parou=this.t},
  // tempo desde que a cena apareceu; o letreiro entra antes do menu
  k(){return this.est==='espera'?-1:this.t-this.m0},
  pula(){if(this.est!=='espera')this.m0=Math.min(this.m0,this.t-3)},
  // em pe, o corte fica em volta da Frosty e da lua; deitado, os pes ficam logo acima do menu
  lugar(W,H,R){let z,x,y;if(R){z=W/912;x=-534*z;y=H*.105}else{z=Math.max(W/1920,H/1080);x=(W-1920*z)*(W<1100?.46:.5);y=clamp(H-132-857*z,H-1080*z,0)}return{z,x,y,p:(a,b)=>[x+a*z,y+b*z]}},
  desenha(W,H,R){
    const X=UI.x,L=this.lugar(W,H,R),w=1920*L.z,h=1080*L.z,im=Gfx.imgs.i_titulo,k=this.k();X.fillStyle='#020a26';X.fillRect(0,0,W,H);if(k<0)return;
    const q=(i,a)=>{X.globalAlpha=a;X.drawImage(i,L.x,L.y,w,h)},e=Math.min(1,k/.6);
    if(this.est==='toca')q(this.v,e);else if(this.est==='funde'){q(this.v,1);q(im,this.f*this.f*(3-2*this.f))}else q(im,e);X.globalAlpha=1;
    const vivo=this.est==='parado'?clamp((this.t-(this.parou||0))/1.2,0,1):0;if(vivo)this.brilhos(X,L,vivo);
    if(R){let g=X.createLinearGradient(0,L.y-1,0,L.y+110);g.addColorStop(0,'rgba(2,10,38,1)');g.addColorStop(1,'rgba(2,10,38,0)');X.fillStyle=g;X.fillRect(0,L.y-2,W,112);const b=L.y+h;g=X.createLinearGradient(0,b-h*.17,0,b-h*.02);g.addColorStop(0,'rgba(9,20,62,0)');g.addColorStop(1,'rgba(9,20,62,1)');X.fillStyle=g;X.fillRect(0,b-h*.17,W,h*.155);g=X.createLinearGradient(0,b-h*.02,0,H);g.addColorStop(0,'#09143e');g.addColorStop(1,'#050a24');X.fillStyle=g;X.fillRect(0,b-h*.02,W,H)}
    else{const g=X.createLinearGradient(0,H-130,0,H);g.addColorStop(0,'rgba(8,20,66,0)');g.addColorStop(1,'rgba(8,20,66,.55)');X.fillStyle=g;X.fillRect(0,H-130,W,130)}
    Titulo.neve(W,H,R)},
  // depois que a camera para: lua que respira, lamina acesa e estrelas piscando
  brilhos(X,L,a){
    const t=UI.T,luz=(x,y,r,c,f)=>{const[u,v]=L.p(x,y),q=r*L.z,g=X.createRadialGradient(u,v,0,u,v,q);g.addColorStop(0,`rgba(${c},${f*a})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(u-q,v-q,q*2,q*2)};X.save();X.globalCompositeOperation='lighter';
    luz(960,300,430,'120,180,255',.10+.06*Math.sin(t*.8));for(let i=0;i<4;i++)luz(1076,650+i*58,74,'60,150,255',.16+.09*Math.sin(t*1.7-i*.7));
    if(!this.es){let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647;this.es=[];while(this.es.length<34){const x=r()*1920,y=20+r()*560;if(Math.hypot(x-960,y-300)>330&&!(y>400&&x>200&&x<1460))this.es.push([x,y,.8+r()*1.9,r()*7,.6+r()*1.6])}}
    X.fillStyle='#dcecff';for(const[x,y,q,f,v]of this.es){const b=Math.max(0,Math.sin(t*v+f)),[u,w]=L.p(x,y),s=q*(1+b);if(b<.05)continue;X.globalAlpha=a*b*.85;X.beginPath();X.arc(u,w,s*.5,0,7);X.fill();if(q>1.9){X.fillRect(u-s*2.4,w-.5,s*4.8,1);X.fillRect(u-.5,w-s*2.4,1,s*4.8)}}X.restore()},
  // letreiro sobre a lua, sem encostar nos chifres. Devolve onde o menu comeca
  letreiro(W,H,R){
    const X=UI.x,im=Gfx.imgs.k_logo,L=this.lugar(W,H,R),chifre=L.p(960,412)[1],lh=R?Math.min(W*.93/this.LW,chifre-14):Math.min(chifre-16,H*.375),lw=lh*this.LW,x=R?(W-lw)/2:L.p(960,0)[0]-lw*.575,y=R?chifre-10-lh:Math.max(6,chifre-8-lh),k=this.est==='parado'&&this.m0===0?this.k()+.9:this.k(),e=easeOut(clamp((k-1)/.7,0,1));if(e<=0)return;
    const c=x+lw*.575,d=y+lh*.42,g=X.createRadialGradient(c,d,lh*.1,c,d,lh*.8);g.addColorStop(0,`rgba(6,16,58,${.5*e})`);g.addColorStop(.6,`rgba(6,16,58,${.3*e})`);g.addColorStop(1,'rgba(6,16,58,0)');X.fillStyle=g;X.fillRect(c-lh,d-lh,lh*2,lh*2);
    const z=1.14-.14*e;X.save();X.globalAlpha=e;X.translate(x+lw/2,y+lh/2);X.scale(z,z);X.drawImage(im,-lw/2,-lh/2,lw,lh);const en=Lingua.l!=='pt'&&Gfx.imgs.k_logo_en;if(en)X.drawImage(en,lw*(310/1200-.5),lh*(603/698-.5),lw*812/1200,lh*47/698);X.restore();
    // a lamina pega luz uma vez quando o letreiro assenta, e de novo a cada tanto
    const s=((k-1.7)%9)/.9;if(k>1.7&&s<1&&s>0){const u=x+lw*(.24+.74*s),v=y+lh*.405,r=lh*.17,q=X.createRadialGradient(u,v,0,u,v,r);q.addColorStop(0,'rgba(220,242,255,.75)');q.addColorStop(.25,'rgba(140,205,255,.35)');q.addColorStop(1,'rgba(90,160,255,0)');X.save();X.globalCompositeOperation='lighter';X.fillStyle=q;X.fillRect(u-r,v-r*.55,r*2,r*1.1);X.restore()}}
};
