// O golpe desenhado: um traço aparece no ar, a pessoa desenha por cima e o desenho vira o ataque. Quanto melhor o traço, maior o dano.
// Mouse: segure e desenhe. Toque: de qualquer lugar da tela, o traço acompanha o dedo sem ficar escondido. Teclado: setas ou WASD na direcao do traço.
const COR_TRACO={frosty:'140,222,255',claudia:'255,184,112',baleia:'120,236,214',cha:'255,206,140',mal:'255,120,140',volta:'214,140,255'};
// cada golpe: variantes; cada variante: traços {i: qual pancada, p: pontos, c: curvo} ou {k: kanji, t: tamanho, i: pancada de cada traço}
const DESENHOS={
  // Frosty: cortes angulosos e runas
  geada:{T:[.42],v:[[{i:0,p:[[150,-118],[-20,-6],[46,40],[-150,122]]}],[{i:0,p:[[160,-70],[-120,-96],[70,30],[-160,104]]}],[{i:0,p:[[132,-128],[-128,0],[132,122]]}]]},
  negra:{T:[.92],v:[[{k:'刃',i:[0,0,0]}]]},
  rajada:{T:[.36,.66,1.08],v:[[{i:0,p:[[150,-86],[-150,30]]},{i:1,p:[[-150,-70],[150,64]]},{i:2,p:[[0,-140],[-86,10],[86,10],[0,140]]}]]},
  nevasca:{T:[.6,1.25],v:[[{k:'氷',i:[0,0,1,1,1]}]]},
  crepusculo:{T:[.4,.8,1.4],v:[[{i:0,p:[[150,-130],[-150,130]]},{i:1,p:[[-150,-130],[150,130]]},{i:2,p:[[0,-150],[104,0],[0,150],[-104,0],[0,-150]]}]]},
  // Claudia: retas longas e ziguezague de investida
  estocada:{T:[.36],v:[[{i:0,p:[[250,34],[-250,-26]]}],[{i:0,p:[[250,-58],[-250,40]]}]]},
  coice:{T:[.98],v:[[{k:'力',i:[0,0]}]]},
  conselho:{T:[.62,1.06,1.7],v:[[{i:0,p:[[300,70],[150,-70]]},{i:1,p:[[150,-70],[20,70],[-90,-60]]},{i:2,p:[[-90,-60],[-170,50],[-310,-10]]}]]},
  nota:{T:[.62],v:[[{i:0,c:1,p:[[70,-110],[-60,-96],[-120,0],[-60,96],[70,110]]}]]},
  veto:{T:[1.02],v:[[{k:'止',i:[0,0,0,0]}]]},
  // Baleia: curvas e espirais
  carga:{T:[.62,1.5],v:[[{k:'氷',x:-150,t:260,i:[0,0,0,0,0]},{k:'力',x:150,t:260,i:[1,1]}]]},
  gelado:{T:[.6,1.25],v:[[{k:'茶',x:-150,t:260,i:[0,0,0,0,0,0,0,0,0]},{k:'水',x:150,t:260,i:[1,1,1,1]}]]},
  servico:{T:[.5,.86,1.5],v:[[{i:0,p:[[250,-58],[-250,-20]]},{i:1,p:[[250,60],[-250,24]]},{k:'丸',t:280,i:[2,2,2]}]]},
  pano:{T:[.42],v:[[{i:0,c:1,p:[[180,-90],[20,-120],[-90,-40],[60,20],[120,80],[-40,124],[-190,70]]}],[{i:0,c:1,p:[[200,0],[120,-86],[30,0],[-50,86],[-130,0],[-200,-70]]}]]},
  rabada:{T:[.92],v:[[{i:0,c:1,p:[[160,-140],[-60,-150],[-170,-20],[-90,110],[60,104],[96,-4],[10,-60],[-60,0],[-10,46]]}]]},
  faxina:{T:[.5,1.16],v:[[{k:'水',i:[0,0,1,1]}]]},
  bule:{T:[.3],v:[[{i:0,c:1,p:[[-90,-120],[70,-96],[96,10],[-60,30],[-80,110],[80,124]]}]]},
  banquete:{T:[.4],v:[[{k:'丸',i:[0,0,0]}]]},
  rewind:{T:[.4],v:[[{k:'止',i:[0,0,0,0]}]]},
  ult:{T:[.3],v:[]},
};
const semente=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return mulberry(h>>>0)};
const Traco={
  P:5, // distancia entre amostras do caminho
  denso(p,curva){let Q=p;if(curva){Q=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<14;k++){const t=k/14,t2=t*t,t3=t2*t;Q.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}Q.push(p[p.length-1])}
    const R=[Q[0].slice()];let r=this.P,L=0;for(let i=1;i<Q.length;i++){let[ax,ay]=Q[i-1];const[bx,by]=Q[i];let d=Math.hypot(bx-ax,by-ay);L+=d;while(d>=r&&d>0){const k=r/d;ax+=(bx-ax)*k;ay+=(by-ay)*k;R.push([ax,ay]);d-=r;r=this.P}r-=d}
    const u=Q[Q.length-1],f=R[R.length-1];if(Math.hypot(u[0]-f[0],u[1]-f[1])>1)R.push(u.slice());return{P:R,L}},
  area(){const W=UI.W,H=UI.H;return UI.retrato?{x0:40,x1:W-40,y0:H*.25,y1:H*.74}:{x0:70,x1:W-290,y0:128,y1:H-96}},
  // desenho do golpe no lugar do inimigo, inteiro dentro da tela
  monta(g,pos,op={}){if(op.N){let y1=0,x1=0;for(const n of op.N)for(const[x,y]of n.p){y1=Math.max(y1,y);x1=Math.max(x1,x)}return{kan:null,lei:op.N.kan,jogo:!!op.N.kan,cx:op.cx,cy:op.cy,x1,y1,N:op.N.map(n=>this.novo(n.p,n.c,0,n.k))}}
    const V=DESENHOS[g].v,v=V[Math.random()*V.length|0],p0=pos(),p=Gfx.projeta(p0.x,p0.y,p0.z),e=UI.retrato?1.08:1.12;let N=[],kan=null;const fy=!v[0].k&&Math.random()<.5&&g!=='bule'?-1:1;
    for(const s of v){if(s.k){kan=s.k;const z=(s.t||(UI.retrato?330:320))/109;KANJI[s.k].s.forEach((q,j)=>N.push({i:s.i[j],p:q.map(([x,y])=>[x*z+(s.x||0)*(UI.retrato?.86:1),y*z]),k:1,kk:s.k,kj:j}))}else N.push({i:s.i,c:s.c,p:s.p.map(([x,y])=>[x*e,y*e*fy])})}
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const n of N)for(const[x,y]of n.p){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    const A=this.area(),k=Math.min(1,(A.x1-A.x0)/(x1-x0),(A.y1-A.y0)/(y1-y0)),cx=clamp(p.x,A.x0-x0*k,A.x1-x1*k),cy=clamp(p.y,A.y0-y0*k,A.y1-y1*k);
    return{kan,lei:kan,cx,cy,x0:cx+x0*k,y0:cy+y0*k,x1:cx+x1*k,y1:cy+y1*k,N:(op.inverso?N.reverse():N).map(n=>this.novo((op.inverso?n.p.slice().reverse():n.p).map(([x,y])=>[cx+x*k,cy+y*k]),n.c,n.i,n.k,n.kk,n.kj))}},
  novo(p,c,i,k,kk,kj){return Object.assign(this.denso(p,c),{i,k,kk,kj,u:0,cob:null,pts:[],err:0,sd:0,lev:0,tt:0,perd:0,nota:null,aux:0})},
  get tol(){return(UI.retrato?44:36)*(Jogo.cfg.tempo==='generoso'?1.4:1)},
  // leva a ponta do traço ate (x,y), medindo distancia e quanto do caminho foi coberto
  risca(S,x,y){const N=S.P.length,tol=this.tol;if(!S.cob)S.cob=new Uint8Array(N);const a=S.ult;S.ult=[x,y];if(!a||S.novo){S.pts.push([x,y,S.novo||!a?1:0]);S.novo=0;S.tocou=1;if(Math.hypot(x-S.P[0][0],y-S.P[0][1])<tol*1.7)S.cob[0]=1;return}
    const d=Math.hypot(x-a[0],y-a[1]);if(d<1.5){S.ult=a;return}const n=Math.ceil(d/6);
    for(let j=1;j<=n;j++){const px=lerp(a[0],x,j/n),py=lerp(a[1],y,j/n),st=d/n,ate=Math.min(N-1,S.u+14+(S.perd/this.P|0));let b=1e9,bi=S.u;for(let i=Math.max(0,S.u-8);i<=ate;i++){const q=Math.hypot(S.P[i][0]-px,S.P[i][1]-py);if(q<b||q<=b+.4&&i>bi){b=q;bi=i}}
      S.sd+=st;S.err+=Math.min(b,tol*1.7)*st;if(b<tol*1.7&&bi>S.u){for(let i=Math.max(S.u,bi-14);i<=bi;i++)S.cob[i]=1;S.u=bi;S.perd=0}else S.perd+=st}
    S.pts.push([x,y,0])},
  // teclado: a ponta anda no caminho enquanto a direcao apertada combina com a do traço
  tecla(S,dt){const D=In.dir,m=Math.hypot(D.x,D.y);if(!S.cob)S.cob=new Uint8Array(S.P.length);if(S.tocou)S.tt+=dt;if(m<.3)return;const N=S.P.length,tg=i=>{const a=S.P[Math.max(0,Math.min(N-2,i)-1)],b=S.P[Math.min(N-1,i+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return((b[0]-a[0])*D.x+(b[1]-a[1])*D.y)/l/m},i=S.u|0,c=Math.max(tg(i),tg(Math.min(N-1,i+6))),v=UI.retrato?640:740,tol=this.tol;S.tocou=1;
    const k=c>.6?1:c>.2?.55:0,st=v*dt*(k||.4);S.sd+=st;S.err+=(c>.6?.17:c>.2?.75:1.5)*tol*st;S.torto=k===1?0:(S.torto||0)+dt;if(k){const u2=Math.min(N-1,S.uf==null?i+st/this.P:S.uf+st/this.P);for(let q=i;q<=u2;q++)S.cob[q]=1;S.uf=u2;S.u=u2|0;const p=S.P[S.u],a=S.P[Math.max(0,S.u-1)],l=Math.hypot(p[0]-a[0],p[1]-a[1])||1,o=k===1?0:9*Math.sin(S.u);S.pts.push([p[0]-(p[1]-a[1])/l*o,p[1]+(p[0]-a[0])/l*o,S.pts.length?0:1])}},
  julga(S){if(!S.cob||!S.sd)return S.nota=0;let c=0;for(const q of S.cob)c+=q;c/=S.cob.length;const m=S.err/S.sd,t=this.tol,pr=1-clamp((m-.1*t)/(.68*t),0,1),fl=1-.22*S.lev-clamp((S.sd/S.L-1.12)*.9,0,.55)-clamp((S.tt/(.2+S.L/820)-1.7)*.12,0,.25);return S.nota=clamp(Math.pow(c,1.2)*(.2+.64*pr+.2*Math.max(0,fl)),0,1)},
  faixa:n=>n>=.9?['TRAÇO MESTRE','#fff']:n>=.78?['AFIADO',null]:n>=.42?['FIRME',null]:n>=.18?['TORTO','#c8cfe0']:['FALHOU','#ff8a96'],
  q:n=>n>=.78?2:n>=.38?1:0,
};
Object.assign(Bat,{
  // fase de desenho. devolve o plano da pancada: tempos, nota de cada uma e os traços feitos
  *traca(g,pos,v,op={}){
    if(this.plano){const D=this.plano;this.plano=null;Object.assign(D,{fase:'bate',daFila:1,pos,kn:9,kj:null,ve:0,k:0});for(const S of D.N){S.corre=null;S.kf=null}return this.desenho=D}
    yield* espera(op.N?.05:op.seq?.07:.2);const id=op.cor||v.u.id,D=Traco.monta(g,pos,op),gen=Jogo.cfg.tempo==='generoso',auto=Jogo.cfg.tempo==='auto'||!!this.robo,soma=D.N.reduce((s,n)=>s+.34+n.L/400,0);
    const st=this.desenho=Object.assign(D,{g,id,cor:COR_TRACO[op.inverso?'volta':id],t:0,vis:0,s:0,inv:op.inverso,lim:(op.lim||(soma+.9)*2/3)*(gen?1.7:1),T:DESENHOS[g].T.slice(),fase:'traca',k:0});In.come('ok');In.come('volta');In.ptr.click=false;In.risco.length=0;let baixo=false,off=[0,0],comecou=false;Som.toca('estrela',{vol:.4});
    const fecha=S=>{Traco.julga(S);S.kf=0;S.fim=st.vis;const q=Traco.q(S.nota);Som.toca(q===2?'perfeito':q?'bom':'erra',{vol:q===2?.8:.5,tom:1+st.s*.12,varia:0});st.s++;baixo=false;S.fechou=1};
    while(st.s<D.N.length){const dt=(yield)||0;st.vis+=dt;const S=D.N[st.s];S.aux+=dt;
      if(auto){const q=S.rq??(S.rq=this.robo?this.robo.q('at'):1),d=.12+S.L/(op.N?4200:1900),u=clamp(S.aux/d,0,1),i=u*(S.P.length-1)|0;S.tocou=1;for(let k=S.pts.length;k<=i;k+=2){const p=S.P[k],o=(2-q)*9*Math.sin(k*.35);S.pts.push([p[0]+o,p[1]-o,k?0:1]);if(k===0)k=-1}S.u=i;if(u>=1){S.nota=[.24,.64,.95][q];S.kf=0;S.fim=st.vis;st.s++;Som.toca(q===2?'perfeito':q?'bom':'erra',{vol:.5,tom:1+st.s*.12,varia:0})}continue}
      st.t+=dt*(comecou?1:.5);
      if(In.mao==='tecla'){Traco.tecla(S,dt);if(S.tocou)comecou=true}
      else{const R=In.risco.splice(0);if(In.ptr.down&&!R.length)R.push([In.ptr.x,In.ptr.y,In.ptr.click?1:0]);In.ptr.click=false;
        for(const r of R){if(st.s>=D.N.length||D.N[st.s]!==S)break;const p=S.P[S.u];if(r[2]||!baixo){const d=Math.hypot(r[0]-p[0],r[1]-p[1]),tq=In.mao==='toque';if(!r[2]&&d>Traco.tol*1.2)continue;off=tq&&d>Traco.tol*1.5?[p[0]-r[0],p[1]-r[1]]:[0,0];if(!tq&&d>Traco.tol*2.6){st.longe=.5;continue}if(S.tocou)S.lev++;baixo=true;comecou=true;S.novo=1}
          Traco.risca(S,r[0]+off[0],r[1]+off[1]);if((S.P.length-1-S.u)*Traco.P<=Traco.tol*.4){fecha(S);break}}
        if(!In.ptr.down&&baixo){baixo=false;if(S.u>S.P.length*.86||(S.P.length-1-S.u)*Traco.P<Traco.tol)fecha(S)}if(S.tocou)S.tt+=dt}
      if(D.N[st.s]===S&&S.tocou&&S.u>=S.P.length-2)fecha(S);
      if(st.t>st.lim){for(;st.s<D.N.length;)fecha(D.N[st.s])}
    }
    const nh=st.T.length;st.n=[];for(let h=0;h<nh;h++){const L=D.N.filter(n=>n.i===h),s=L.reduce((a,n)=>a+n.L,0)||1;st.n[h]=L.reduce((a,n)=>a+n.nota*n.L,0)/s}const Lt=D.N.reduce((a,n)=>a+n.L,0);st.total=D.N.reduce((a,n)=>a+n.nota*n.L,0)/Lt;st.fase='nota';st.kn=0;
    if(D.kan&&st.total>.38){Som.toca('sino',{vol:.6});st.kj=0;Gfx.bate(.15)}yield* espera(op.seq!=null?D.kan?.34:.2:D.kan?.5:.2);st.fase='bate';return st},
  // o desenho pronto vira golpe: cada traço brilha e corre na hora da pancada
  *bate(D,f,antes){let t=0,h=0,g=0;const ate=D.T;while(h<ate.length){const dt=(yield)||0;t+=dt;for(const S of D.N)if(S.i===h&&S.corre==null&&t>=ate[h]-.09){if(D.daFila&&!D.mv)this.muda(D);S.corre=0}while(antes&&g<ate.length&&t>=ate[g]-.1)antes(g++);while(h<ate.length&&t>=ate[h]){this.notaAt=D.n[h];f(h,Traco.q(D.n[h]),D.n[h]);h++}}this.notaAt=null;D.fase='some';return D},
  // o desenho guardado reaparece em cima do alvo, onde a camera estiver agora
  muda(D){D.mv=1;const q=D.pos(),p=Gfx.projeta(q.x,q.y,q.z),A=Traco.area(),dx=clamp(p.x,A.x0,A.x1)-D.cx,dy=clamp(p.y,A.y0,A.y1)-D.cy;for(const S of D.N){for(const a of S.pts){a[0]+=dx;a[1]+=dy}for(const a of S.P){a[0]+=dx;a[1]+=dy}}D.cx+=dx;D.cy+=dy;D.x1+=dx;D.y1+=dy;if(D.kan)D.kj=0},
  tracoUI(dt){const D=this.desenho;if(!D)return;const X=UI.x,cor=D.cor;if(D.fase==='guarda'&&(D.k+=dt)>.3){this.desenho=null;return}if(D.fase==='some'){D.k+=dt;if(D.k>.4&&D.N.every(s=>s.corre>.3)){this.desenho=null;return}}
    X.save();X.lineJoin='round';X.lineCap='round';const ent=clamp(D.vis/.22,0,1);
    const linha=(P,a,b)=>{X.beginPath();for(let i=a;i<=b;i++)i===a?X.moveTo(P[i][0],P[i][1]):X.lineTo(P[i][0],P[i][1])};
    // a cena escurece em volta do desenho, para o caminho claro aparecer sobre qualquer inimigo
    D.ve=D.fase==='traca'?ent:Math.max(0,(D.ve||0)-dt*3.2);if(D.ve>0){const rx=Math.max(210,D.x1-D.cx+130),ry=Math.max(190,D.y1-D.cy+130);X.save();X.globalAlpha=D.ve*(D.veu??1);X.translate(D.cx,D.cy);X.scale(rx,ry);const g=X.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(4,7,26,.74)');g.addColorStop(.62,'rgba(4,7,26,.64)');g.addColorStop(1,'rgba(4,7,26,0)');X.fillStyle=g;X.fillRect(-1,-1,2,2);X.restore()}
    if(D.fase==='traca'){X.globalAlpha=ent;
      D.N.forEach((S,j)=>{if(j<D.s)return;const at=j===D.s&&!D.corte,N=S.P.length,a=at?Math.max(0,S.u-1):0;linha(S.P,a,N-1);X.lineWidth=at?44:22;X.strokeStyle=`rgba(5,9,30,${at?.6:.34})`;X.stroke();
        if(!at){linha(S.P,0,N-1);X.lineWidth=6;X.strokeStyle='rgba(232,242,255,.88)';X.setLineDash([1,13]);X.stroke();X.setLineDash([]);return}
        linha(S.P,a,N-1);X.lineWidth=34;X.strokeStyle=`rgba(${cor},.26)`;X.stroke();linha(S.P,a,N-1);X.lineCap='butt';X.lineWidth=7;X.strokeStyle=`rgba(${cor},.95)`;X.setLineDash([11,13]);X.lineDashOffset=-D.vis*46;X.stroke();X.setLineDash([]);X.lineCap='round';
        if(D.inv&&!S.tocou&&S.P.length>3){const k=clamp((D.vis%1.1)/.9,0,1),b=Math.max(1,Math.round((N-1)*k));linha(S.P,0,b);X.lineWidth=13;X.strokeStyle='rgba(255,255,255,.55)';X.stroke()}
        // setas correndo no sentido do traço
        for(let k=0;k<Math.max(1,S.L/150|0)+1;k++){const u=(D.vis*46+k*30)%(N+18)|0;if(u<=S.u+4||u>=N-1)continue;const p=S.P[u],q=S.P[Math.max(0,u-2)],g=Math.atan2(p[1]-q[1],p[0]-q[0]);X.save();X.translate(p[0],p[1]);X.rotate(g);X.strokeStyle='#fff';X.lineWidth=4.5;X.beginPath();X.moveTo(-8,-11);X.lineTo(4,0);X.lineTo(-8,11);X.stroke();X.restore()}
        const f=S.P[N-1],q=S.P[Math.max(0,N-4)],g=Math.atan2(f[1]-q[1],f[0]-q[0]);X.save();X.translate(f[0],f[1]);X.rotate(g);X.fillStyle=`rgb(${cor})`;X.beginPath();X.moveTo(20,0);X.lineTo(-6,-13);X.lineTo(0,0);X.lineTo(-6,13);X.closePath();X.fill();X.restore();
        if(D.lei&&S.k&&!D.inv&&S.P.length>3){const p=S.P[0],q=S.P[Math.min(N-1,6)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=clamp(p[0]-(q[0]-p[0])/l*40,20,UI.W-20),ny=p[1]-(q[1]-p[1])/l*40;X.fillStyle='rgba(5,9,30,.86)';X.beginPath();X.arc(nx,ny,16,0,6.3);X.fill();X.lineWidth=2.5;X.strokeStyle=`rgb(${cor})`;X.stroke();UI.t(S.kk?S.kj+1:j+1,nx,ny+8,{s:23,p:800,al:'center',b:0,c:'#fff',a:ent})}
        if(!S.pts.length||In.mao!=='tecla'&&!In.ptr.down)this.estrela(S.P[S.u][0],S.P[S.u][1],26+Math.sin(D.vis*9)*4+(D.longe>0?14:0),cor,D.vis)});
      if(D.longe>0)D.longe-=dt;
      // tinta que resta
      const w=170,x=D.cx-w/2,y=Math.min(UI.H-60,D.y1+44),k=clamp(1-D.t/D.lim,0,1);X.beginPath();X.moveTo(x,y);X.lineTo(x+w,y);X.lineWidth=9;X.strokeStyle='rgba(5,9,30,.7)';X.stroke();if(k>0){X.beginPath();X.moveTo(D.cx-w/2*k,y);X.lineTo(D.cx+w/2*k,y);X.lineWidth=5;X.strokeStyle=k<.28?'#ff8a96':`rgb(${cor})`;X.stroke()}
      if(!D.dicaK&&D.s===0&&!D.N[0].tocou&&this.ajudaD('traco'))UI.t(In.mao==='tecla'?'SETAS na direção do traço':'DESENHE por cima, sem soltar',clamp(D.cx,210,UI.W-210),y+34,{s:23,p:800,al:'center',c:`rgb(${cor})`,a:ent})}
    X.globalAlpha=1;
    // a tinta de quem desenha
    for(const S of D.N){if(!S.pts.length||D.daFila&&S.corre==null||D.apaga&&D.N.indexOf(S)<D.apaga)continue;if(S.corre!=null){S.corre+=dt;this.lamina(S,cor);continue}const e=(S.nota==null?1:.55+.45*S.nota)*(D.fase==='guarda'?Math.max(0,1-D.k/.3):1);this.tinta(S.pts,cor,e,1)}
    D.N.forEach((S,i)=>{if(S.kf==null)return;S.kf+=dt;const k=S.kf/.75;if(k<1&&(D.N[i+1]||0).kf==null&&D.kn==null&&!D.kan&&!D.esc&&D.N.length>1){const p=S.P[S.P.length-1],[t,c]=Traco.faixa(S.nota);UI.t(t,clamp(p[0],110,UI.W-110),p[1]-34-k*20,{s:S.nota>=.9?30:24,p:800,al:'center',c:c||`rgb(${cor})`,a:1-k*k})}});
    if(D.kj!=null){D.kj+=dt;const k=D.kj/.85;if(k<1){const a=Math.sin(Math.min(1,k*1.6)*Math.PI*.5)*(1-k*k),z=1.06+k*.3;X.save();X.translate(D.cx,D.cy);X.scale(z,z);X.translate(-D.cx,-D.cy);for(const[w,c]of[[34,`rgba(${cor},${.5*a})`],[17,`rgba(255,255,255,${a})`]])for(const S of D.N){linha(S.P,0,S.P.length-1);X.lineWidth=w;X.strokeStyle=c;X.stroke()}X.restore();}}
    this.licao(D,cor,ent);
    if(D.kn!=null&&D.kn<1.1){D.kn+=dt;const k=D.kn/1.1,[t,c]=Traco.faixa(D.total),pl=D.lei&&D.kan,y=UI.retrato?UI.H*.835:UI.H-100,x=UI.retrato?UI.W*(pl?.25:.5):pl?300:150;UI.t(Math.round(D.total*100)+'%',x,y,{s:60+Math.max(0,.16-D.kn)*120,p:800,al:'center',c:c||'#fff',a:1-k*k*k});UI.t(t,x,y+30,{s:24,p:800,al:'center',c:c||`rgb(${cor})`,a:1-k*k*k})}
    X.restore()},
  // o que se aprende enquanto desenha: como se fala, como se escreve, o que quer dizer e qual traço é
  licao(D,cor,ent){let k=D.lei;if(!k||D.jogo&&D.s>=KANJI[k].s.length&&D.fase==='traca'||D.kn>1.1)return;const at=D.N[Math.min(D.s,D.N.length-1)];if(at&&at.kk)k=at.kk;else if(at&&D.kan&&!D.jogo&&D.fase==='traca')return;const K=KANJI[k],R=UI.retrato,n=K.s.length,a=D.kn==null?ent:D.kan?1-Math.pow(D.kn/1.1,4):Math.max(0,1-D.kn/.1),tr=D.inv?'de trás para a frente':D.fase==='traca'?`traço ${at&&at.kk&&!D.inv?at.kj+1:Math.min(n,D.s+1)} de ${n}`:'',ct=`rgb(${cor})`;
    const fio=(x,y,s,al)=>{let w=s*.95,x0=x;if(K.o){const t=w*(1+K.o.length*.86);x0=al==='center'?x-t/2:x}UI.escrita(K.s,x0+w/2,y,s,'#ffe2a0',a);[...K.o||''].forEach((c,i)=>UI.escrita(KANA[c],x0+w*(1.36+i*.8),y+s*.06,s*.8,'#ffe2a0',a));return x0};
    const placa=(x,y,w,h)=>{const X=UI.x;X.save();X.globalAlpha=a*.78;X.fillStyle='rgb(6,10,32)';UI.forma(x-w/2,y,w,h,12);X.fill();X.globalAlpha=a*.6;X.lineWidth=1.5;X.strokeStyle=ct;X.stroke();X.restore()};
    if(R){const y=D.jogo?Math.min(...D.N.filter(q=>q.k).map(q=>Math.min(...q.P.map(p=>p[1]))))-86:Math.min(UI.H-190,D.y1+124),x=clamp(D.cx,190,UI.W-190);if(D.kn!=null){const x=UI.W*.68,y=UI.H*.832;placa(x,y-40,Math.max(280,UI.larg(K.n,{s:26,p:700})+40),90);UI.t(K.r,x-14,y,{s:36,p:800,al:'right',c:'#ffe2a0',a});UI.kana(K.h,x+14+K.h.length*30*.56,y-11,30,'#fff',a);UI.t(K.n,x,y+36,{s:26,p:700,al:'center',c:ct,a});return}
      placa(x,y-40,Math.max(300,UI.larg(K.n+(tr?', '+tr:''),{s:26,p:700})+40),K.o?146:90);UI.t(K.r,x-14,y,{s:36,p:800,al:'right',c:'#ffe2a0',a});const h=K.h.length;UI.kana(K.h,x+14+h*30*.56,y-11,30,'#fff',a);UI.t(K.n+(tr?', '+tr:''),x,y+36,{s:26,p:700,al:'center',c:ct,a});if(K.o)fio(x,y+74,38,'center');return}
    const w=118,dir=D.x1+w*1.75<UI.W-230||D.cx<UI.W*.5;const x=D.lx=D.kan?dir?D.x1+w:Math.max(110,D.x0-w):D.cx+300,y=clamp(D.cy-(D.kan?84:10),190,UI.H-290)+(D.kan?84:-60);
    // depois do desenho, a etiqueta vai para o canto de baixo, fora do caminho de quem ataca
    if(D.kn!=null){const x=125,y=UI.H-166;placa(x,y-40,Math.max(150,UI.larg(K.n,{s:27,p:700})+30),138);UI.t(K.r,x,y,{s:38,p:800,al:'center',c:'#ffe2a0',a});UI.kana(K.h,x,y+30,33,'#fff',a);UI.t(K.n,x,y+82,{s:27,p:700,al:'center',c:'#fff',a});return}
    placa(x,y-40,Math.max(150,tr?UI.larg(tr,{s:23,p:800})+30:0),(K.o?224:tr?166:138));UI.t(K.r,x,y,{s:38,p:800,al:'center',c:'#ffe2a0',a});UI.kana(K.h,x,y+30,33,'#fff',a);UI.t(K.n,x,y+82,{s:27,p:700,al:'center',c:'#fff',a});if(tr)UI.t(tr,x,y+112,{s:23,p:800,al:'center',c:ct,a});if(K.o)fio(x,y+(tr?153:128),40,'center')},
  estrela(x,y,r,cor,t){const X=UI.x;X.save();X.translate(x,y);X.rotate(Math.sin(t*2)*.12);for(const[z,c]of[[1.35,'rgba(5,9,30,.75)'],[1,`rgb(${cor})`],[.5,'#fff']]){X.fillStyle=c;X.beginPath();for(let i=0;i<8;i++){const a=i*.7854-1.5708,q=(i%2?.3:1)*r*z;X.lineTo(Math.cos(a)*q,Math.sin(a)*q)}X.closePath();X.fill()}X.restore()},
  // pincel: mais fino onde a mao correu
  tinta(P,cor,a,e){const X=UI.x,n=P.length;for(const[b,c]of[[15,`rgba(${cor},${.32*a})`],[5,`rgba(${cor},${.95*a})`],[-3,`rgba(255,255,255,${a})`]]){X.strokeStyle=c;let lw=null;X.beginPath();for(let i=1;i<n;i++){if(P[i][2])continue;const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]),af=Math.min(1,(i+1)/5,(n-i+3)/7),w=Math.max(2.5,(clamp(17-d*.16,8,16)+b)*af*e),wq=Math.round(w/2)*2||2;if(wq!==lw){if(lw!=null)X.stroke();X.beginPath();X.lineWidth=wq;lw=wq;X.moveTo(P[i-1][0],P[i-1][1])}else if(P[i-1][2])X.moveTo(P[i-1][0],P[i-1][1]);X.lineTo(P[i][0],P[i][1])}X.stroke()}},
  // o traço vira fio de lamina: um clarao corre por ele e abre
  lamina(S,cor){const X=UI.x,k=S.corre,u=clamp(k/.1,0,1),f=clamp((k-.1)/.26,0,1),P=S.pts,n=P.length-1,b=Math.max(1,n*u|0);if(f>=1||n<1)return;const g=(.5+S.nota)*(1+f*.7);X.save();for(const[w,c]of[[46,`rgba(${cor},${.4*(1-f)})`],[20,`rgba(${cor},${.9*(1-f)})`],[9,`rgba(255,255,255,${1-f})`]]){X.strokeStyle=c;for(let i=1;i<=b;i++){if(P[i][2])continue;const m=Math.sin(Math.PI*clamp(i/n,.04,.96));X.lineWidth=Math.max(1,w*g*m*(1-f*.6));X.beginPath();X.moveTo(P[i-1][0],P[i-1][1]);X.lineTo(P[i][0],P[i][1]);X.stroke()}}X.restore()},
});
// ---- defesa: cada golpe do inimigo vem como um risco no ar e cruza um trecho do caminho da guarda. Os trechos sao emendados: o fim de um
// e o comeco do outro. Da para segurar e seguir a linha inteira, ou soltar e cortar de novo em cada marca ----
Object.assign(Traco,{
  V:640, // velocidade da ponta, em pixels por segundo
  jan(){const m=Jogo.cfg.tempo,J=m==='generoso'?{p0:.15,p1:.12,b0:.34,b1:.19}:{p0:.1,p1:.085,b0:.23,b1:.13};if(Jogo.aceso('asa')){J.p0*=1.2;J.p1*=1.2}return J},
  // cada golpe tem sempre o mesmo caminho, para dar para aprender; as vezes comeca de baixo. m: marca no meio do trecho; o risco chega de lado, vindo do inimigo.
  // S: um ataque, ou varios seguidos. Varios viram uma linha so: o fim de um e o comeco do outro
  defesa(S,pos){S=Array.isArray(S)?S:[S];const q0=pos(),p=Gfx.projeta(q0.x,q0.y,q0.z),R=UI.retrato,A=this.area(),T=[],pt=[],n=S.reduce((s,a)=>s+a.t.length,0),F=[],Le=[],G=[],FI=[];let lado=1,t0=0;
    S.forEach((a,j)=>{const r=semente(a.nome),m=a.t.length,L=(a.alvo==='todos'?186:n>4?150:166)*(R?.84:1),l0=r()<.5?-1:1;if(!j)lado=l0;
      // entre um ataque e outro sobra tempo para ler o proximo: o mesmo aviso de sempre, sem a parte parada
      const d=j?T[T.length-1]+Math.max(clamp(a.t[0]*.72,.56,.86),a.finta?a.t[0]-a.finta+.22:0)-a.t[0]:0;
      for(let i=0;i<m;i++){F.push(n>1?.46+r()*.32:(r()-.5)*1.1);Le.push(L*(.92+r()*.2));T.push(a.t[i]+d);pt.push(j);G.push(a.carga&&i===m-1?1.5:a.alvo==='todos'?1.3:1)}FI.push(a.finta?a.finta+d:0)});
    // muitos trechos: o ziguezague fecha para caber na tela sem encolher a altura de cada um
    const lar=F.reduce((s,f,i)=>s+Math.sin(Math.abs(f))*Le[i],0),max=(A.x1-A.x0-52)*.98,fe=n>1?Math.min(1,max/lar):1;let v=Math.random()<.5?-1:1;const C=[[0,0]];
    for(let i=0;i<n;i++){const f=n>1?Math.asin(Math.min(1,Math.sin(F[i])*fe)):F[i],u=C[i];C.push([u[0]+lado*Math.sin(f)*Le[i],u[1]+v*Math.cos(f)*Le[i]]);v=-v}
    const X=C.map(c=>c[0]),Y=C.map(c=>c[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),g=26,k=Math.min(1,(A.x1-A.x0-g*2)/(x1-x0||1),(A.y1-A.y0-g*2)/(y1-y0||1)),cx=clamp(p.x-26-(x0+x1)/2*k,A.x0+g-x0*k,A.x1-g-x1*k),cy=clamp(p.y-6-(y0+y1)/2*k,A.y0+g-y0*k,A.y1-g-y1*k),Q=C.map(c=>[cx+c[0]*k,cy+c[1]*k]);
    const N=T.map((t,i)=>{const q=this.trecho({i,T:t,pt:pt[i],p:Q[i],z:Q[i+1],g:G[i]},1);if(!i||pt[i-1]!==pt[i]){const f=FI[pt[i]];if(f)q.pulo=Math.max(.2,f)}return q});return{T,N}},
  // completa um trecho: marca, sentido da mao e angulo do risco (de: 1 vem do inimigo, -1 volta para ele)
  trecho(n,de){const dx=n.z[0]-n.p[0],dy=n.z[1]-n.p[1],l=Math.hypot(dx,dy)||1;n.l=l;n.dx=dx/l;n.dy=dy/l;n.x=(n.p[0]+n.z[0])/2;n.y=(n.p[1]+n.z[1])/2;const v=(n.dy<0?-1:1)*de;n.a=Math.atan2(-n.dx*v,n.dy*v);return n},
  // rewind: o mesmo caminho, do fim para o comeco, com a ponta voltando por onde veio
  volta(P,f=.8){const U=Math.max(...P.T),h=P.T.length-1,T=P.T.map((t,i)=>.72+(U-P.T[h-i])*f);return{T,N:P.N.map(n=>this.trecho({i:h-n.i,T:T[h-n.i],pt:n.pt,p:n.z,z:n.p,g:n.g,rew:1},-1)).sort((a,b)=>a.i-b.i)}},
  // onde a mao de quem segura deve estar em cada instante: na marca quando o risco chega, na emenda entre um e outro
  guia(N,t){const K=[[Math.max(.05,N[0].T-.42),N[0].p]];N.forEach((n,i)=>{K.push([n.T,[n.x,n.y]],[N[i+1]?(n.T+N[i+1].T)/2:n.T+.16,n.z])});if(t<K[0][0])return null;for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,p]=K[i-1],[b,q]=K[i],u=(t-a)/(b-a);return[lerp(p[0],q[0],u),lerp(p[1],q[1],u),Math.atan2(q[1]-p[1],q[0]-p[0]),Math.hypot(q[0]-p[0],q[1]-p[1])*u]}return null},
  ponta(n,t){const V=this.V,f=n.T-t;if(n.pulo!=null&&f>.34)return -V*(.34+Math.max(0,n.pulo-t)*1.1);return -V*f},
});
Object.assign(Bat,{
  *corta(P,f){const J=Traco.jan(),auto=Jogo.cfg.tempo==='auto'||!!this.robo,N=P.N;let t=0,h=0,ant=null,cor=0,baixo=false,preso=0;const st=this.riscos={N,t:0,mao:[],segue:P.T.length>1,esp:P.esp};for(const n of N){n.q=-1;n.k=0}In.come('ok');In.come('volta');for(const d of['cima','baixo','esq','dir'])In.come(d);In.ptr.click=false;In.risco.length=0;
    const fecha=(n,e)=>{n.err=e;n.tq=t;n.q=e==null?0:e>=-J.p1&&e<=J.p0?2:e>=-J.b1&&e<=J.b0?1:0;if(n.so){n.q=Math.min(1,n.q)}n.cedo=e!=null&&e>J.b0;n.n=n.q===2?1:n.q?1-clamp((Math.abs(e)-J.p1)/(J.b0-J.p1),0,1):0;Som.toca(n.q===2?'perfeito':n.q?'bom':'erra',{vol:n.q===2?.8:.5,varia:0,tom:1+n.i*.08})};
    while(h<P.T.length){const dt=(yield)||0;t+=dt;st.t=t;
      if(auto){for(const n of N)if(n.q<0&&t>=n.T){const q=this.robo?this.robo.q('df'):1;fecha(n,q===2?0:q?.16:null);n.ca=n.a+1.4}}
      else{// teclado: a direcao da linha branca, num sentido ou no outro, apara. Espaco, Z ou a direcao errada so bloqueiam
        let k=In.come('ok')||In.come('volta')?1:0,kx=0,ky=0;for(const[d,x,y]of[['cima',0,-1],['baixo',0,1],['esq',-1,0],['dir',1,0]])if(In.come(d)){k=2;kx+=x;ky+=y}
        if(k){const n=N.find(n=>n.q<0&&n.T-t<.5);if(n){if(k===2){const h=In.dir;if(h.x&&!kx)kx=h.x;if(h.y&&!ky)ky=h.y}const l=Math.hypot(kx,ky)||1,ok=k===2&&Math.abs(kx*n.dx*(P.esp?-1:1)+ky*n.dy)/l>.5;n.ca=ok?Math.atan2(n.dy,n.dx):n.a+1.35;n.so=!ok;fecha(n,n.T-t);Som.toca('corte',{vol:.45,tom:1.2})}}
        const R=In.risco.splice(0);if(In.ptr.down&&!R.length)R.push([In.ptr.x,In.ptr.y,In.ptr.click?1:0]);In.ptr.click=false;if(P.esp)for(const r of R)r[0]=2*P.esp-r[0];
        for(const r of R){if(r[2]||!ant||!baixo){ant=r;cor=0;baixo=true;preso=0;for(const n of N)n.cd=null;st.mao.push([r[0],r[1],1,0]);continue}
          const dx=r[0]-ant[0],dy=r[1]-ant[1],l=Math.hypot(dx,dy);if(l<1)continue;cor+=l;st.mao.push([r[0],r[1],0,0]);
          // so o proximo risco conta. Quem ja aparou sem soltar tem de vir no sentido da linha, passando pela marca
          const n=N.find(n=>n.q<0);if(n&&n.T-t<=.42){const c=Math.cos(n.a),s=Math.sin(n.a),d0=(ant[0]-n.x)*-s+(ant[1]-n.y)*c,d1=(r[0]-n.x)*-s+(r[1]-n.y)*c;if(d0*d1<=0&&d0!==d1&&(preso?(dx*n.dx+dy*n.dy)/l>.3:Math.abs(dx*-s+dy*c)/l>.36)){const u=d0/(d0-d1),sx=(ant[0]+dx*u-n.x)*c+(ant[1]+dy*u-n.y)*s;if(Math.abs(sx)<(preso?84:190))n.cd={e:(n.T-t)+sx/Traco.V,a:Math.atan2(dy,dx),t}}
            if(n.cd&&cor>=44&&t-n.cd.t<.14){n.ca=n.cd.a;const e=n.cd.e;n.cd=null;fecha(n,e);preso++;Som.toca('corte',{vol:.4,tom:1.25})}}
          ant=r}
        if(!In.ptr.down){baixo=false;ant=null}
        for(const n of N)if(n.q<0&&t>n.T+J.b1){fecha(n,null);if(baixo)preso++}}
      while(h<P.T.length){const n=N.find(n=>n.i===h);if(n.q<0||t<P.T[h])break;st.segue=h<P.T.length-1;if(f(h,n.q,n.n)===true){st.N=N.filter(m=>m.q>=0);st.segue=false;st.fim=1;return P}h++}
    }st.fim=1;return P},
  // a folha do espelho, e a mao de verdade como um fantasma do outro lado
  vidro(D){const X=UI.x,x=D.esp,a=clamp(D.t/.2,0,1);X.save();X.globalAlpha=a*.2;X.fillStyle='#b8b0ff';X.fillRect(x-300,90,600,UI.H-220);X.globalAlpha=a*.9;X.strokeStyle='#d8d0ff';X.lineWidth=3;X.setLineDash([18,12]);X.beginPath();X.moveTo(x,90);X.lineTo(x,UI.H-130);X.stroke();X.setLineDash([]);if(In.ptr.x>=0&&In.mao!=='tecla'){for(const[q,c]of[[In.ptr.x,'rgba(255,255,255,.35)'],[2*x-In.ptr.x,'#fff']]){X.fillStyle=c;X.beginPath();X.arc(q,In.ptr.y,11,0,7);X.fill()}}X.restore()},
  // o caminho da guarda: todos os trechos ja aparecem, o da vez mais forte; um brilho anda por ele no ritmo certo
  guarda(D,J){const X=UI.x,L=D.N.filter(n=>n.q<0);if(!L.length||D.fim)return;const n0=L[0],m=D.N.length>1,longe=n=>Math.pow(.6,Math.abs((n.pt||0)-(n0.pt||0))),ent=clamp(D.t/.16,0,1),cor=n0.rew?COR_TRACO.volta:'255,255,255',v=(p,q)=>{X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(q[0],q[1]);X.stroke()},gume=(x,y,g,r)=>{X.save();X.translate(x,y);X.rotate(g);X.beginPath();X.moveTo(r*1.5,0);X.lineTo(-r*.6,-r);X.lineTo(-r*.6,r);X.closePath();X.fill();X.restore()};X.save();X.lineJoin='round';
    X.strokeStyle='rgb(5,9,30)';X.lineWidth=26;for(const n of L){X.globalAlpha=ent*.66*longe(n);v(n.p,n.z)}
    for(let i=L.length-1;i>=0;i--){const n=L[i],vez=!i,f=n.T-D.t,on=vez&&f<J.p0&&f>-J.p1,g=Math.atan2(n.dy,n.dx),c=Math.cos(n.a),s=Math.sin(n.a),r=on?17:vez?13:8;X.globalAlpha=ent*(vez?1:Math.max(.46,.74-i*.1)*longe(n));X.strokeStyle=X.fillStyle=on?'#fff':`rgba(${cor},.85)`;X.lineWidth=on?9:vez?7:4.5;X.setLineDash([9,8]);v(n.p,n.z);X.setLineDash([]);
      gume(n.z[0]-n.dx*9,n.z[1]-n.dy*9,g,vez?8:6);if(!m)gume(n.p[0]+n.dx*9,n.p[1]+n.dy*9,g+Math.PI,8);
      // a marca: um losango no meio do trecho, onde o risco vai passar
      X.beginPath();X.moveTo(n.x+c*r*1.5,n.y+s*r*1.5);X.lineTo(n.x-s*r,n.y+c*r);X.lineTo(n.x-c*r*1.5,n.y-s*r*1.5);X.lineTo(n.x+s*r,n.y-c*r);X.closePath();X.fillStyle=on?'#fff':'rgb(8,14,44)';X.fill();X.lineWidth=vez?3.5:2.5;X.stroke()}
    // onde comeca a proxima acao do inimigo
    for(const n of L)if(n.i&&D.N[n.i-1]&&D.N[n.i-1].pt!==n.pt){const[x,y]=n.p;X.globalAlpha=ent*Math.max(.55,longe(n));X.fillStyle='rgb(8,14,44)';X.strokeStyle='#ffd070';X.lineWidth=3.5;X.beginPath();X.arc(x,y,11,0,7);X.fill();X.stroke()}
    const b=m&&Traco.guia(D.N,D.t);if(b){const l=Math.min(b[3],46);X.globalAlpha=ent;for(const[w,k]of[[17,'rgba(140,222,255,.45)'],[8,'#fff']]){X.lineWidth=w;X.strokeStyle=k;X.lineCap='round';v([b[0]-Math.cos(b[2])*l,b[1]-Math.sin(b[2])*l],b)}}X.restore()},
  riscosUI(dt){const D=this.riscos;if(!D)return;const X=UI.x,J=Traco.jan();X.save();X.lineCap='round';let vivo=0,prox=1;if(D.esp&&!D.fim)this.vidro(D);this.guarda(D,J);
    for(const n of D.N){const cor=n.rew?COR_TRACO.volta:COR_TRACO.mal,c=Math.cos(n.a),s=Math.sin(n.a),V=Traco.V,W=15*n.g;
      if(n.q<0){vivo=1;const f=n.T-D.t;if(f>.82)continue;const h=Traco.ponta(n,D.t),al=clamp((.82-f)*6,0,1),P=k=>[n.x+c*k,n.y+s*k],A=-V*.86;X.globalAlpha=al;
        if(prox&&!D.esp&&n.i===0&&this.ajudaD('apara'))UI.t(this.fraseD('apara'),UI.retrato?UI.W/2:UI.W*.5,UI.retrato?Math.min(UI.H*.8,Math.max(...D.N.map(q=>Math.max(q.p[1],q.z[1])))+64):UI.H-46,{s:26,p:800,al:'center',max:UI.W-30,c:`rgb(${cor})`});
        const fita=(a,b,w,k)=>{const p=P(a),q=P(b);X.fillStyle=k;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(q[0]-s*w,q[1]+c*w);X.lineTo(q[0]+c*w*2.6,q[1]+s*w*2.6);X.lineTo(q[0]+s*w,q[1]-c*w);X.closePath();X.fill()};
        if(n.rew){const b=P(V*.62),a=P(h);X.lineWidth=W*.9;X.strokeStyle=`rgba(${cor},.4)`;const z=P(h+V*.6);X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(z[0],z[1]);X.setLineDash([16,12]);X.stroke();X.setLineDash([])}
        fita(Math.max(A,h-330),h,W*1.6,`rgba(${cor},.3)`);fita(Math.max(A,h-280),h,W,`rgb(${cor})`);fita(Math.max(A,h-170),h,W*.45,'#fff');prox=0;continue}
      n.k+=dt;const k=n.k/.42;if(k>=1)continue;vivo=1;X.globalAlpha=1-k;
      if(n.q){ // partido em dois
        const o=(10+70*easeOut(k))*(n.q===2?1:.6);for(const q of[-1,1]){X.save();X.translate(n.x-s*o*q,n.y+c*o*q);X.rotate(n.a+q*k*.35);X.fillStyle=`rgb(${cor})`;X.beginPath();X.moveTo(-250,0);X.lineTo(20,q*W*.9);X.lineTo(44,0);X.closePath();X.fill();X.restore()}
        const ca=n.ca??n.a+1.5,l=(n.q===2?190:130)*(1+k*.3),gx=Math.cos(ca)*l,gy=Math.sin(ca)*l;for(const[w,cc]of[[26,'rgba(140,222,255,.5)'],[9,'#fff']]){X.fillStyle=cc;const w2=w*(1-k);X.beginPath();X.moveTo(n.x-gx,n.y-gy);X.lineTo(n.x-Math.sin(ca)*w2,n.y+Math.cos(ca)*w2);X.lineTo(n.x+gx,n.y+gy);X.lineTo(n.x+Math.sin(ca)*w2,n.y-Math.cos(ca)*w2);X.closePath();X.fill()}}
      else{X.strokeStyle='#ff6a7a';X.lineWidth=14*(1-k);X.beginPath();X.moveTo(n.x-c*60,n.y-s*60);X.lineTo(n.x+c*150,n.y+s*150);X.stroke()}
      if(!D.N.some(m=>m.i>n.i&&m.q>=0))UI.t(n.q===2?'APAROU':n.so&&n.q?'BLOQUEOU':n.q?'SEGUROU':n.cedo?'CEDO':'PASSOU',n.x,n.y-70-k*22,{s:n.q===2?30:24,p:800,al:'center',c:n.q===2?'#fff':n.q?'#9fe4ff':'#ff8a96',a:1-k*k})}
    X.globalAlpha=1;for(const m of D.mao)m[3]+=dt;while(D.mao.length&&D.mao[0][3]>.16)D.mao.shift();if(D.mao.length>1)this.tinta(D.mao,COR_TRACO.frosty,.9,.8);X.restore();if(D.fim&&!vivo)this.riscos=null},
});
// kanji pequeno, desenhado com os mesmos traços que a pessoa faz
UI.escrita=function(T,x,y,s,c,a){const X=this.x,z=s/82;X.save();if(a!=null)X.globalAlpha=a;X.translate(x,y);X.scale(z,z);X.lineCap=X.lineJoin='round';for(const[lw,co]of[[s<24?20:15,'rgba(6,10,30,.85)'],[s<24?8.6:7.5,c||'#fff']]){X.lineWidth=lw;X.strokeStyle=co;X.beginPath();for(const t of T)t.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke()}X.restore()};
UI.kanji=function(k,x,y,s,c){this.escrita(KANJI[k].s,x,y,s,c)};
// hiragana, tambem em traços: assim aparece igual em qualquer aparelho, com ou sem fonte japonesa. y e o meio da linha
UI.kana=function(t,x,y,s,c,a){const p=s*1.12,n=t.length;for(let i=0;i<n;i++)this.escrita(KANA[t[i]],x+(i-(n-1)/2)*p,y,s,c,a)};
// como se fala e como se escreve, embaixo do kanji: devolve onde termina
UI.leitura=function(k,x,y,s,o={}){const K=KANJI[k];this.t(K.r,x,y,{s,p:800,al:'center',c:o.c||'#ffe2a0',a:o.a,b:o.b});this.kana(K.h,x,y+s*(o.e||.72),s*(o.z||.86),o.c2||'#fff',o.a);return y+s*(o.e||.72)+s*.6};
