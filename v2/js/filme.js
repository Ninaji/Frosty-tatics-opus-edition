// Montagem de personagens peca a peca em qualquer pose, molas, e o filme em que a pessoa desenha no meio da cena. Usado pelos golpes em dupla.
const Rig={
  aff(g,p,to,e=1){const a=g*Math.PI/180,c=Math.cos(a)*e,s=Math.sin(a)*e;return[c,-s,to[0]-c*p[0]+s*p[1],s,c,to[1]-s*p[0]-c*p[1]]},
  mul([a,b,c,d,e,f],[g,h,i,j,k,l]){return[a*g+b*j,a*h+b*k,a*i+b*l+c,d*g+e*j,d*h+e*k,d*i+e*l+f]},
  ap(M,p){return[M[0]*p[0]+M[1]*p[1]+M[2],M[3]*p[0]+M[4]*p[1]+M[5]]},
  P:{cavalo:{galope1:0,galope2:1,galope3:2,empinar:3,parado:4,coice:5}},pose(n,p){const i=this.P[n]?this.P[n][p]:{espera:0,preparar:1,golpe:2,pronta:3,dano:4,defesa:5}[p];return PECAS[n].q[i]},
  peca(n,p,q){return this.pose(n,p).p.find(k=>k[0]===q)},
  // desenha a pose p de n com a matriz M. o: g {peca: graus no pivo}, so, fora, d {peca: [dx,dy]}
  des(X,n,p,M,o={}){const im=Gfx.imgs['q_'+n+(n==='frosty'&&formaLuz()?X.M&&X.M.r.flip&&Gfx.imgs.q_frosty_luz_e?'_luz_e':'_luz':'')],Q=this.pose(n,p);
    for(const[q,x,y,w,h,ax,ay,px,py]of Q.p){if(o.so&&!o.so.includes(q)||o.fora&&o.fora.includes(q))continue;const g=o.g&&o.g[q]||0,d=o.d&&o.d[q]||[0,0],N=g||d[0]||d[1]?this.mul(M,this.aff(g,[px,py],[px+d[0],py+d[1]])):M;X.setTransform(N[0],N[3],N[1],N[4],N[2],N[5]);
      if(q==='espada'&&Jogo.espada<7&&!this.espada8&&Gfx.imgs.q_espadas){const T=ESPADAS[Jogo.espada],k=((Math.round(Q.a*T.length/360)%T.length)+T.length)%T.length,E=T[k];X.drawImage(Gfx.imgs.q_espadas,E[0],E[1],E[2],E[3],Math.round(Q.m[0])+E[4],Math.round(Q.m[1])+E[5],E[2],E[3]);continue}
      X.drawImage(im,ax,ay,w,h,x,y,w,h)}},
  CAB:['rosto','orelha','chifre_e','chifre_d','franja'],BR:['braco_e_baixo','braco_d_baixo','braco_d_cima'],H:1,
  // cavalo a galope, com as pernas andando entre um quadro e outro. fase: 0 a 4, sem fim. aga: o corpo desce esse tanto e as patas ficam
  GAL:[0,1,2,1],an(p){const a=Math.atan2(p[2]+p[4]/2-p[8],p[1]+p[3]/2-p[7])*180/Math.PI;return a},
  cavalo(X,q,C,so,aga=0){if(typeof q==='string'){const d={};if(aga)for(const p of this.pose('cavalo',q).p)if(!p[0].startsWith('perna'))d[p[0]]=[0,aga];return this.des(X,'cavalo',q,C,{so,d})}
    const N=['galope1','galope2','galope3'],i=Math.floor(q),f=q-i,a=N[this.GAL[((i%4)+4)%4]],b=N[this.GAL[((i+1)%4+4)%4]],u=f<.5?a:b,g={},d={};
    for(const p of this.pose('cavalo',u).p){const n=p[0],A=this.peca('cavalo',a,n),B=this.peca('cavalo',b,n),k=f<.5?f:f-1,pe=n.startsWith('perna');let D=(this.an(B)-this.an(A)+540)%360-180;if(pe||n==='cauda')g[n]=clamp(D,-55,55)*k;d[n]=[(B[7]-A[7])*k,(B[8]-A[8])*k+(pe?0:aga)]}
    this.des(X,'cavalo',u,C,{so,g,d})},
  // cavalo com a Claudia na sela. x, y: chao sob a barriga. lan: giro da lança. bal: sobe e desce na sela. cab, sai, fit: molas do cabelo, da saia e da fita
  monta(X,x,y,q,{lan=0,bal=0,ang=0,aga=0,cab=0,sai=0,fit=0}={}){const H=this.H,emp=q==='empinar',C=this.mul([1,0,x,0,1,y],this.aff(ang,emp?[88,128]:[74,128],emp?[14*H,0]:[0,0],H)),s=this.ap(C,emp?[88,72]:[82,66+aga]),ti=(emp?16:-14)+ang,M=this.aff(ti,[108,98],[s[0],s[1]+bal]),c=o=>this.cavalo(X,q,C,o,aga),k=(o,e={})=>this.des(X,'claudia','golpe',e.M||M,Object.assign({so:o},e));
    c(['cauda','perna_df','perna_tf']);k(['cabelo'],{g:{cabelo:-8+cab}});c(['corpo','perna_t','perna_d']);k(['perna_e'],{g:{perna_e:24-sai*.5},d:{perna_e:[18,8]}});k(['saia'],{g:{saia:4+sai}});c(['cabeca']);k(['torso','cabeca'],{g:{cabeca:-ti*.8-cab*.12}});
    const B=this.mul(M,this.aff(lan-ti,[95.7,67.3],[95.7,67.3]));k(['fita'],{M:B,g:{fita:20+fit}});k(['lanca'],{M:this.mul(B,[1.75,0,-48,0,1.45,-27.9])});k(['braco_e'],{M:B})},
  // a asa dela, do tamanho do desenho dela: gira no ombro, abre os dedos e a ponta atrasa (20 quadros por batida). fase 0 = aberta e reta, sobe ate meia volta
  asa(X,[x,y],fase,longe){const im=Gfx.imgs.q_asa;if(!im)return;const n=((Math.round(fase/6.2832*20)%20)+20)%20,l=(formaLuz()?2:0)+(!longe===!!(X.M&&X.M.r.flip&&formaLuz())?1:0);X.setTransform(1,0,0,1,0,0);X.drawImage(im,n*80,l*77,80,77,Math.round(x-23),Math.round(y-56),80,77)},
  // asas bem abertas para voo longo: mesmo desenho e tamanho; a de tras abre em leque (rot) e a batida demora mais em cima, para ler na silhueta
  asaV(X,[x,y],fase,longe,rot=0,flip=0){const im=Gfx.imgs.q_asa;if(!im)return;const u=((fase/6.2832)%1+1)%1,n=Math.round(u<.76?u/.76*12:12+(u-.76)/.24*8)%20,l=(formaLuz()?2:0)+(!longe===!!(X.M&&X.M.r.flip&&formaLuz())?1:0),r=rot*Math.PI/180,c=Math.cos(r),e=Math.sin(r),f=flip?-1:1;X.imageSmoothingEnabled=false;X.setTransform(c*f,e*f,-e,c,Math.round(x),Math.round(y));X.drawImage(im,n*80,l*77,80,77,-23,-56,80,77);X.setTransform(1,0,0,1,0,0)},
  // a asa pendurada de quando ela esta em pe na forma final. n: abertura de 0 (fechada) a 15 (toda erguida); e: a da esquerda, escura
  asaPe(X,[x,y],n,e){const im=X.M&&X.M.r.flip&&Gfx.imgs.q_asap_e||Gfx.imgs.q_asap;if(!im)return;n=clamp(Math.round(n),0,15);X.setTransform(1,0,0,1,0,0);X.drawImage(im,n*72,e?90:0,72,90,Math.round(x)-(e?56:16),Math.round(y)-38,72,90)},
  // Frosty deitada no ar, asas abertas e a espada na frente
  rasante(X,x,y,{incl=-58,esp=18,fase=0,cab=0,sai=0,per=0,leque=null}={}){const p='golpe',M=this.aff(incl,[140,125],[x,y]),f=(so,g,N)=>this.des(X,'frosty',p,N||M,{so,g}),ra=this.ap(M,[153,120]);leque?this.asaV(X,[ra[0]+1,ra[1]-7],fase-.3,1,leque[0]):this.asa(X,[ra[0]-9,ra[1]-1],fase-.3,1);
    f(['cabelo'],{cabelo:-18+cab},this.mul(M,this.aff(-incl*.72,[129.2,113.6],[129.2,113.6])));f(['saia_fundo']);const G={coxa_d:-34,coxa_e:-6,saia_e:-20+sai*.8,saia_d:-30+sai,saia_centro:-24+sai*1.2};f(['coxa_d','coxa_e'],G);
    for(const[c,k,g]of[['coxa_d','canela_d',-34],['coxa_e','canela_e',-6]]){const a=this.peca('frosty',p,c),b=this.peca('frosty',p,k),pc=[a[7],a[8]],pk=[b[7],b[8]];f([k],null,this.mul(M,this.aff(g+(k==='canela_d'?8+per:30-per),pk,this.ap(this.aff(g,pc,pc),pk))))}
    f(['torso','saia_e','saia_d','saia_centro'],G);leque?this.asaV(X,ra,fase,0,leque[1]):this.asa(X,ra,fase,0);f(['espada',...this.BR],null,this.mul(M,this.aff(esp-incl,[143,112],[143,112])));f(this.CAB,Object.fromEntries(this.CAB.map(k=>[k,-incl*.72])))},
  // Frosty no ar segurando a Claudia pela gola. x, y: a mao da Frosty
  agarra(X,x,y,{perna=0,gira=0,fase=0,solta=0,br=-52,incl=8,cab=0,sai=0,cc=0}={}){const o=[143,112],h=this.ap(this.aff(br,o,o),[106,115.5]),F=this.aff(incl,h,[x,y]);const ra=this.ap(F,[158,116]);this.asa(X,[ra[0]-12,ra[1]-2],fase-.25,1);this.asa(X,ra,fase,0);
    this.des(X,'frosty','golpe',F,{g:{coxa_d:-10,coxa_e:6,canela_d:-14-sai,canela_e:26+sai,cabelo:cab,saia_e:sai,saia_d:sai,saia_centro:sai*1.3},fora:['asa_e','asa_d','espada',...this.BR,...this.CAB]});
    if(!solta)this.des(X,'claudia','dano',this.aff(gira,[109,47],[x-1,y+4]),{g:{perna_e:38*perna,perna_d:-38*perna,cabelo:10*perna+cc,saia:5*perna+cc*.5,lanca:12*perna,braco_d:-30-20*perna}});
    this.des(X,'frosty','golpe',this.mul(F,this.aff(br,o,o)),{so:this.BR});this.des(X,'frosty','golpe',F,{so:this.CAB,g:Object.fromEntries(this.CAB.map(k=>[k,-incl*.6]))})},
  // Baleia na bandeja: ang inclina tudo; x, y e o ponto dos pes na prancha
  bandeja(X,x,y,ang){const M=this.aff(ang,[0,0],[x,y]);X.setTransform(M[0],M[3],M[1],M[4],M[2],M[5]);const q=(p,c)=>{X.fillStyle=c;X.beginPath();p.forEach((v,i)=>i?X.lineTo(v[0],v[1]):X.moveTo(v[0],v[1]));X.closePath();X.fill()};
    q([[-62,-8],[-56,-3],[44,-3],[52,-6],[53,-1],[46,6],[-46,6],[-58,1],[-65,-6]],'#1a2348');q([[-60,-7],[-55,-2],[44,-2],[51,-5],[51,-2],[45,3],[-46,3],[-57,-1]],'#c4d2ec');q([[-52,-1],[42,-1],[42,0],[-51,0]],'#ffffff');q([[-46,2],[45,2],[44,4],[-45,4]],'#7f92c4');q([[-62,-7],[-59,-7],[-55,-2],[-57,-1]],'#ffffff')},
  // Baleia servindo: a mao vira a xicara e o chá cai. devolve a ponta da xicara
  serve(X,x,y,k,{cab=0,cau=0,sai=0}={}){const M=this.aff(0,[73,122],[x,y]),q=this.peca('baleia','pronta','item'),g=-34*k,b=-8*k;this.des(X,'baleia','pronta',M,{g:{item:g,braco_e:b,cauda:cau,cabelo:cab,saia:sai}});return this.ap(this.mul(M,this.aff(g,[q[7],q[8]],[q[7],q[8]])),[q[1]+q[3]*.27,q[2]+q[4]*.2])},
  surfa(X,x,y,ang,{cab=0,cau=0,sai=0,rem=0,prancha=1}={}){if(prancha)this.bandeja(X,x,y,ang);const M=this.aff(ang,[80,121],[x,y]);this.des(X,'baleia','golpe',M,{g:{cabelo:6+cab,cauda:-10+cau,saia:sai,item:rem,braco_e:rem*.6,cabeca:-ang*.5}})},
};
// molas: cada nome guarda onde esta e a que velocidade vai. chute(n, v) da um tranco
class Molas{constructor(){this.m={}}q(n,alvo,dt,k=80,c=8){const s=this.m[n]||(this.m[n]={x:alvo,v:0});for(let i=Math.ceil(dt/.02);i>0;i--)mola(s,alvo,k,c,Math.min(.02,dt/Math.ceil(dt/.02)));return s.x}chute(n,v){for(const k of n.split(' ')){const s=this.m[k]||(this.m[k]={x:0,v:0});s.v+=v}}}
const passaDo=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2); // chega, passa um pouco e volta
// ---- filme: a cena em que a pessoa desenha no meio, com o tempo lento, e a cena responde ----
class Filme{
  // o: v quem bate, g golpe, QT quando cada traço comeca, TX o nome de cada um, riscos(i), cores, ve velocidade
  constructor(B,o){Object.assign(this,o);this.B=B;this.t=0;this.n=o.QT.map(()=>.6);this.fe={};this.bar=0;this.tI=-1;this.tr=null;this.dx=0;this.slo=1;this.fa=0;this.fim=99;this.dk='cena:'+(o.nome||o.g);this.aj=B.ajudaD(this.dk)}
  K(a,c){return clamp((this.t-a)/(c-a),0,1)}
  faz(k,t,f){if(!this.fe[k]&&this.t>=t){this.fe[k]=1;f()}}
  // batida da asa: com w, bate nessa velocidade; sem w, para aberta e so treme
  asa(dt,w){if(w)this.fa+=w*dt;else this.fa+=(Math.round(this.fa/6.2832)*6.2832-this.fa)*Math.min(1,7*dt);return w?this.fa:this.fa+.2*Math.sin(this.t*17)}
  fala(w,t){const B=this.B;B.balao=B.balao.filter(b=>b.u!==w.u);B.balao.push({u:w.u,t,k:0,d:1.15})}
  static area(P,o={}){const a=Traco.area(),k=Math.min(1.1,(a.x1-a.x0)/680,(a.y1-a.y0)/330),x=(a.x0+a.x1)/2+(UI.retrato?0:40)+(o.x||0)*k,y=(a.y0+a.y1)/2+(o.y||0)*k;return[{i:0,c:o.reto?0:1,p:P.map(([m,w])=>[x+m*k,y+w*k])}]}
  faixas(){const X=UI.x,W=UI.W,H=UI.H,h=H*(UI.retrato?.07:.088)*easeOut(this.bar);X.fillStyle='#000';X.fillRect(0,0,W,h);X.fillRect(0,H-h,W,h+1);UI.t(this.nome||GOLPES[this.g].nome,W/2,h*.68,{s:UI.retrato?26:28,p:800,al:'center',c:'#fff',a:this.bar});if(this.tr&&this.aj)UI.t(this.TX[this.tI],W/2,H-h*.32,{s:UI.retrato?26:30,p:800,al:'center',c:'#ffe2a0',max:W-30,a:this.bar})}
  *roda(acaba,passo){const B=this.B;B.banner=null;const jg={ui:()=>this.faixas(),info:()=>null};B.jogo=jg;
    try{while(this.t<acaba){const d0=(yield)||0;let k=this.ve;B.jogo=jg;
      if(!this.tr&&this.tI<this.QT.length-1&&this.t>=this.QT[this.tI+1]){this.tI++;Som.abafa(true);this.tr=B.traca(this.g,()=>({x:0,y:1.3,z:0}),this.v,{N:this.riscos(this.tI),cor:this.cores[this.tI]});this.tr.next();if(B.desenho)B.desenho.dicaK=this.dk}
      if(this.tr){k=.05;const r=this.tr.next(d0);Gfx.u.sat.value=.8;if(r.done){const D=r.value;this.n[this.tI]=D.total;D.fase='some';for(const q of D.N)q.corre=0;D.k=0;this.tr=null;Som.abafa(false);Gfx.u.sat.value=1.08;Gfx.bate(.1+.2*D.total);if(this.feito)this.feito(this.tI,D.total)}}
      let dt=d0*k*this.slo;if(this.tr&&this.ate)dt=Math.max(0,Math.min(dt,this.ate[this.tI]-this.t));this.t+=dt;this.bar=this.t<this.fim?clamp(this.bar+d0*3,0,1):Math.max(0,this.bar-d0*3);Gfx.u.faixa.value=lerp(.16,.42,this.bar);passo(this.t,dt,d0)}}
    finally{if(this.n.length&&!B.robo)Dica.conta(this.dk,this.n.reduce((a,c)=>a+c,0)/this.n.length>=.5);Gfx.u.faixa.value=.16;B.jogo=null;B.notaAt=null;Som.abafa(false);Gfx.u.sat.value=1.08}}
}
// cor da poeira de cada chao
const TERRA={cais:0xc8b8b0,esgoto:0x9fe0a0,montanha:0xf0f6ff,neve:0xf0f6ff,deserto:0xf0d8a8,nexovar:0xd8c0a8,conves:0xd8c0a8,bosque:0xd0a080,tsunari:0xe0b090};
Object.assign(Bat,{
  // quem a investida pega: os pequenos voam girando, caem e quicam; os grandes sao empurrados; quem esta congelado fica para quebrar no fim
  arremessa(w,i,f=1,D=1.05){const en=w.u,s=Math.sin;if(en.congelado||!en.vivo)return;w.q(3);if(en.d.chefe||w.alt>3.2||w.voa>.6){Cor.roda((function*(){const m=.6+.8*f;yield* anima(1.1,k=>{w.ox=-m*s(Math.min(1,k*3)*1.571)*(1-Math.max(0,k-.6)/.4)},x=>x);if(!en.congelado&&en.vivo)w.q(0)})());return}
    const h=1.5+f*1.6,gi=(i%2?1:-1)*6.283*(1+i%2),c0=w.alt*ESTICA*.5,poe=(r,y)=>{w.ro=r;w.y=Math.max(0,y+c0-Math.cos(r)*c0);w.ox=s(r)*c0};if(this.robo)D*=.5;Cor.roda((function*(){let k=0;while(k<1&&!en.congelado){k=Math.min(1,k+((yield)||0)/D);poe(gi*(1-Math.pow(1-k,1.5)),s(k*3.1416)*h)}w.ro=0;w.y=0;w.ox=0;Gfx.poeira(w.px,w.z,9,TERRA[Bat.op.palco]||0xdfe9f5,1.5);if(!en.congelado&&en.vivo){Som.toca('cai',{vol:.4});yield* anima(.22,k=>{w.y=.28*s(k*3.1416)*(1+f*.4)},x=>x);w.y=0;w.q(0)}})())},
  // as duas da dupla vao para as marcas da cena
  *marcas(A,xa,D,xb,z){Som.toca('luz');this.palavra={t:'EM DUPLA!',k:0};this.camBase({x:2.4,d:11.6,y:1.5,yaw:.06});const a=[A.x,A.z,D.x,D.z];A.q(3);D.q(3);yield* anima(.28,k=>{A.x=lerp(a[0],xa,k);A.z=lerp(a[1],z,k);D.x=lerp(a[2],xb,k);D.z=lerp(a[3],z+.1,k);A.y=D.y=.35*Math.sin(k*3.1416)},easeOut);A.y=D.y=0},
  fimDupla(L,VJ){for(const w of VJ){w.x=w.hx}for(const w of L){w.s.g.visible=true;w.x=w.hx;w.z=w.hz;w.y=0;if(w.u.vivo)w.q(0)}this.camBase()},
});

// um quadro solto onde se monta uma pose inteira; ox, oy: o ponto dele que fica no lugar pedido do mundo
class Montagem{
  constructor(W,H,ox,oy,esc,mancha){const c=this.c=Plat.makeCanvas(W,H);this.X=c.getContext('2d');this.X.imageSmoothingEnabled=false;this.X.M=this;this.W=W;this.H=H;this.ox=ox;this.oy=oy;this.e=esc;this.t=new THREE.CanvasTexture(c);this.r=new Recorte('montagem',H*esc,{boneco:{W,H,D:{h:H},t:this.t,tm:null,pose(){},some:()=>this.t.dispose()},mancha});this.r.g.visible=false}
  limpa(){this.X.setTransform(1,0,0,1,0,0);this.X.clearRect(0,0,this.W,this.H);return this.X}
  // x, y: mundo. o ponto (ox, oy) do quadro cai ali
  poe(x,y,z){this.t.needsUpdate=true;this.r.g.visible=true;this.r.pos(x+(this.W/2-this.ox)*this.e,y-(this.H-this.oy)*this.e*ESTICA,z);if(this.r.b)this.r.b.position.x=(this.ox-this.W/2)*this.e}
  rastro(cor){const c=Plat.makeCanvas(this.W,this.H);c.getContext('2d').drawImage(this.c,0,0);const t=new THREE.CanvasTexture(c),s=new Recorte('montagem',this.H*this.e,{boneco:{W:this.W,H:this.H,D:{h:this.H},t,tm:null,pose(){},some(){t.dispose()}},mancha:0,sombra:false});s.g.position.copy(this.r.g.position);s.g.position.z-=.03;s.sx=this.r.sx;s.esc();s.mesh.position.y=this.r.mesh.position.y;s.flash(...cor,.75);s.m.alphaTest=.1;s.m.opacity=.4;Gfx.fxs.push({M:s.g,t:0,d:.22,f:k=>{s.m.opacity=.4*(1-k)}});s.g.geometry=GEO_Q;s.g.material=s.m}
  some(){this.r.some()}
}
