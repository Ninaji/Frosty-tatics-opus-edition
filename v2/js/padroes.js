// Jeitos novos de o inimigo atacar. Cada um pede uma resposta diferente da mao, e ensina a palavra em japones na primeira vez.
// O golpe vira { p:'rebate' | 'fios' | 'esquiva' | 'silencio' | 'contra' | 'espelho' } nos dados do inimigo.
// rebater, desviar e o cartao de licao moram em defesas.js
const PADROES={
  rebate:{k:'返',n:'Rebata',d:'O tiro vem em arco até a marca. Segure o botão e risque de volta, na direção do inimigo, na hora em que o anel fechar. O ângulo escolhe quem leva.',t:'direção do inimigo na hora certa. Espaço só bloqueia.',c:'255,190,110'},
  fios:{k:'切',n:'Corte os fios',d:'Segure o botão e risque de uma vez só, atravessando todos os fios antes que eles fechem.',t:'a seta de cada fio, na ordem.',c:'255,150,170'},
  esquiva:{k:'避',n:'Desvie',d:'O chão acende e a seta mostra a saída. Segure o botão: ela se inclina com você. Puxe para o lado da seta quando estiver quase cheio. No último instante, abre uma brecha.',t:'a direção da seta, quando estiver quase cheio.',c:'255,110,120'},
  silencio:{k:'静',n:'Silêncio',d:'Solte o botão do mouse e não clique em nada, nem nas iscas. Quem se mexe é ouvido.',t:'solte todas as teclas.',c:'190,215,255'},
  contra:{k:'鏡',n:'Responda o kanji',d:'Ele escreve um elemento. Escolha o que vence e desenhe: água apaga fogo, terra bebe água, montanha segura vento, luz abre escuridão.',t:'setas para escolher e para desenhar.',c:'220,170,255'},
  espelho:{k:'鏡',n:'Espelho',d:'A sua mão aparece do outro lado do vidro. Segure e risque ao contrário para apanhar a linha.',t:'aperte para cima ou para baixo quando a ponta chegar na marca. Espaço só bloqueia.',c:'200,190,255'},
};
const VENCE={'火':'水','水':'土','風':'山','闇':'光'};
const SETA={cima:[0,-1],baixo:[0,1],esq:[-1,0],dir:[1,0]};
// le a mao da pessoa, venha de onde vier: tecla, mouse ou dedo
const Gesto={
  a:null,limpa(){this.a=null;for(const k of['ok','volta','cima','baixo','esq','dir'])In.come(k);In.risco.length=0;In.ptr.click=false},
  le(){const r={k:0,dir:null,pts:[]};for(const d in SETA)if(In.come(d)){r.dir=d;r.k=1}if(In.come('ok')||In.come('volta'))r.k=1;
    const R=In.risco.splice(0);if(In.ptr.down&&!R.length)R.push([In.ptr.x,In.ptr.y,0]);In.ptr.click=false;
    for(const p of R){const q=[p[0],p[1],p[2]||!this.a?1:0];r.pts.push(q);if(q[2]){this.a=q;r.toque=1;continue}const dx=q[0]-this.a[0],dy=q[1]-this.a[1];if(Math.hypot(dx,dy)>=46){r.dir=Math.abs(dx)>Math.abs(dy)?dx>0?'dir':'esq':dy>0?'baixo':'cima';r.corte=1;this.a=q}}
    if(!In.ptr.down)this.a=null;return r},
};
Object.assign(Bat,{
  juiz(e){const J=Traco.jan();return e==null?0:e>=-J.p1&&e<=J.p0*1.15?2:e>=-J.b1&&e<=J.b0?1:0},
  *padrao(e,v,d,i,n){this.mudo=1;try{yield* this.padrao_(e,v,d,i,n)}finally{this.mudo=0}},
  *padrao_(e,v,d,i,n){
    const b=this.b,a=d.a,ox=v.x,oz=v.z,todos=a.alvo==='todos',AL=d.alvos,g=e.d.chefe,alto=g?Math.max(0,v.s.hc-3.6+v.voa*.7):0,P=PADROES[a.p];this.acaoI=n>1?{i,n}:null;this.banner={t:a.nome,c:COR.mal};
    Gfx.vel=4;Gfx.foca({x:(todos?.4:.9)-alto*.62,y:1.9+alto*.3,z:0,d:(g?14.6:13)+alto*2.1,yaw:-.06,pitch:.13});v.q(1);yield* espera(.2);yield* this.ensina(a.p);v.q(2);
    let m=0;const bateu=(q,nq,q2)=>{let c=0;for(const h of AL)if(h.vivo&&e.vivo)this.mostra(b.recebe(e,a,h,q,0,c++>0,nq));if(q===0){Gfx.bate(g?.5:.3);this.para(.05)}m++;return e.congelado||!e.vivo||!!b.estado()};
    yield* this['p_'+a.p](e,v,d,bateu);this.jogo=null;yield* espera(.22);v.q(0);const x1=v.x;if(x1!==ox)yield* anima(.25,k=>{v.x=lerp(x1,ox,k)});v.x=ox;v.z=oz;this.banner=null},
  alvoP(d){const V=d.alvos.map(h=>this.v(h)),x=V.reduce((s,w)=>s+w.px,0)/V.length,y=V.reduce((s,w)=>s+w.cy,0)/V.length,z=V.reduce((s,w)=>s+w.z,0)/V.length;return{x,y,z}},
  // etiqueta do padrao: kanji, nome e a tinta do tempo
  tituloP(p,R,k){const P=PADROES[p],y=R?UI.H*.27:160,w=UI.larg(P.n,{s:30,p:800})+62,x=UI.W/2-w/2;UI.painel(x-12,y-30,w+24,44,{fio:0,l:`rgb(${P.c})`,a:.9});UI.kanji(P.k,x+16,y-8,32,'#ffe2a0');UI.t(P.n,x+44,y+3,{s:30,p:800,c:'#fff'});if(k!=null){const X=UI.x;X.fillStyle='rgba(5,9,30,.7)';X.fillRect(x-12,y+17,w+24,7);X.fillStyle=k<.3?'#ff8a96':`rgb(${P.c})`;X.fillRect(x-12,y+17,(w+24)*clamp(k,0,1),7)}},
  marcaP(x,y,on,c){const X=UI.x,r=on?20:15;X.save();X.translate(x,y);X.beginPath();X.moveTo(r*1.4,0);X.lineTo(0,r*1.4);X.lineTo(-r*1.4,0);X.lineTo(0,-r*1.4);X.closePath();X.fillStyle=on?'#fff':'rgba(8,14,44,.85)';X.fill();X.lineWidth=4;X.strokeStyle=on?'#fff':`rgb(${c})`;X.stroke();X.restore()},
  selosUI(dt){if(!this.selos)return;for(const s of this.selos){s.k+=dt;const k=s.k/.6;if(k<1)UI.t(s.t,s.x,s.y-30-k*26,{s:s.q===2?34:26,p:800,al:'center',c:s.q===2?'#fff':s.q?'#9fe4ff':'#ff8a96',a:1-k*k})}this.selos=this.selos.filter(s=>s.k<.6)},
  // ---- 切: um risco so, atravessando todos ----
  *p_fios(e,v,d,bateu){const a=d.a,n=a.n||3,gen=Jogo.cfg.tempo==='generoso'?1.6:1,lim=(a.t[0]+.7)*gen,auto=Jogo.cfg.tempo==='auto'||!!this.robo,D=Object.keys(SETA),F=[];const R=UI.retrato,p=this.alvoP(d),c=Gfx.projeta(p.x-.4,p.y,p.z),o=Gfx.projeta(v.px,v.cy,v.z),cx=clamp((c.x+o.x)/2,R?200:330,UI.W-(R?200:420)),cy=clamp(c.y,220,UI.H-220);
    for(let i=0;i<n;i++){const y=(i-(n-1)/2)*(R?56:62),inc=rnd(-.22,.22);F.push({x0:cx-(R?230:330),y0:cy+y*.55-inc*160,x1:cx+(R?230:330),y1:cy+y*1.2+inc*160,k:0,cor:-1,s:D[Math.random()*4|0]})}
    const st={t:0,risco:[],riscos:0};Gesto.limpa();Som.toca('corda');v.q(3);
    this.jogo={ui:Rt=>{const X=UI.x,k=clamp(st.t/lim,0,1),cc=PADROES.fios.c;this.tituloP('fios',Rt,1-k);X.save();X.lineCap='round';F.forEach((f,i)=>{const en=clamp(st.t*7-i*.5,0,1);if(f.cor>=0){f.cor+=UI.dt;const u=f.cor/.4;if(u<1){X.globalAlpha=1-u;for(const s of[-1,1]){X.save();X.translate(f.mx,f.my+u*u*90);X.rotate(s*u*.8);X.strokeStyle=`rgb(${cc})`;X.lineWidth=6;X.beginPath();X.moveTo(0,0);X.lineTo(s*170,s*(f.y1-f.y0)*.25);X.stroke();X.restore()}}return}
        const tr=Math.sin(st.t*40+i)*k*4;X.globalAlpha=1;for(const[w,col]of[[15,'rgba(5,9,30,.7)'],[8,`rgb(${cc})`],[2.5,'#fff']]){X.lineWidth=w;X.strokeStyle=col;X.setLineDash(w===8?[16,7]:[]);X.beginPath();X.moveTo(f.x0,f.y0);X.lineTo(lerp(f.x0,f.x1,en),lerp(f.y0,f.y1,en)+tr);X.stroke()}X.setLineDash([]);
        if(UI.teclado()&&In.mao==='tecla'){const pr=F.findIndex(q=>q.cor<0)===i,mx=(f.x0+f.x1)/2,my=(f.y0+f.y1)/2,g=SETA[f.s];X.save();X.translate(mx,my);X.fillStyle=pr?'#fff':'rgba(8,14,44,.9)';X.strokeStyle=`rgb(${cc})`;X.lineWidth=3;X.beginPath();X.arc(0,0,pr?24:18,0,7);X.fill();X.stroke();X.rotate(Math.atan2(g[1],g[0]));X.fillStyle=pr?'#8a1230':'#fff';X.beginPath();X.moveTo(13,0);X.lineTo(-7,-10);X.lineTo(-7,10);X.closePath();X.fill();X.restore()}});
      if(!st.risco.length&&In.mao!=='tecla'&&k<.6){const u=(st.t%1)/1;X.globalAlpha=.75*(1-u);X.strokeStyle='#fff';X.lineWidth=7;X.beginPath();X.moveTo(cx+40,cy-n*42);X.lineTo(cx-20,lerp(cy-n*42,cy+n*42,u));X.stroke()}X.restore();if(st.risco.length>1)this.tinta(st.risco,COR_TRACO.frosty,1,1)}};
    this.jogo.info=()=>F.some(f=>f.cor<0)&&{p:'fios',t:st.t,x:cx,y0:Math.min(...F.map(f=>f.y0)),y1:Math.max(...F.map(f=>f.y1))};this.jogo.fant=()=>{if(st.risco.length||In.ptr.down)return;const u=clamp((st.t%1)/.6,0,1);this.fantasma(lerp(cx+40,cx-20,u),lerp(cy-n*42,cy+n*42,u),true,{c:PADROES.fios.c,de:[cx+40,cy-n*42]})};
    const corta=(f,x,y)=>{f.cor=0;f.mx=x;f.my=y;Som.toca('corda',{tom:1.3+F.filter(q=>q.cor>=0).length*.12});Som.toca('corte',{vol:.3})};
    while(st.t<lim&&F.some(f=>f.cor<0)){const dt=(yield)||0;st.t+=dt;if(auto){if(st.t>lim*.45){const q=this.robo?this.robo.q('df'):1;F.slice(0,q===2?n:q?Math.ceil(n*.6):0).forEach(f=>corta(f,cx,f.y0));break}continue}
      const g=Gesto.le();if(g.dir&&!g.corte){const f=F.find(f=>f.cor<0);if(f.s===g.dir)corta(f,(f.x0+f.x1)/2,(f.y0+f.y1)/2);else{Som.toca('erra',{vol:.5});st.t+=.22}}
      for(const q of g.pts){if(q[2]){st.riscos++;st.risco=[[q[0],q[1],1]];continue}const u=st.risco[st.risco.length-1];if(!u)continue;for(const f of F){if(f.cor>=0)continue;const s=(x,y)=>(f.x1-f.x0)*(y-f.y0)-(f.y1-f.y0)*(x-f.x0);if(s(u[0],u[1])*s(q[0],q[1])<=0&&q[0]>f.x0-20&&q[0]<f.x1+20&&(u[0]!==q[0]||u[1]!==q[1]))corta(f,q[0],q[1])}st.risco.push([q[0],q[1],0]);if(st.risco.length>60)st.risco.shift()}}
    const ok=F.filter(f=>f.cor>=0).length/n,q=ok===1?st.riscos>2?1:2:ok>=.5?1:0;yield* espera(.12);this.selo(q,cx,cy,q===2?'TUDO DE UMA VEZ':q?'QUASE':'AMARROU');v.q(3);if(q<2){Som.toca('corda',{tom:.7});Gfx.risca&&Gfx.risca(p.x,1.6,'fogo',{dur:.4})}bateu(q,ok);yield* espera(.25)},
  // ---- 静: quem se mexe e ouvido ----
  *p_silencio(e,v,d,bateu){const a=d.a,D=a.t[0]+.4,auto=Jogo.cfg.tempo==='auto'||!!this.robo,st={t:-.75,q:2},is=[rnd(.3,.5)*D,rnd(.62,.85)*D];Som.musica(null,.15);Gesto.limpa();const mexeu=()=>In.ptr.down||Object.keys(In.held).some(k=>In.held[k])||In.dir.x||In.dir.y;
    this.jogo={ui:R=>{const X=UI.x,k=clamp(st.t/D,0,1),W=UI.W,H=UI.H,o=Gfx.projeta(v.px+v.larg*.2,v.cy+v.alt*.2,v.z);X.save();UI.escurece(.38);for(let i=0;i<6;i++){const u=((st.t*.8+i/6)%1+1)%1;X.globalAlpha=(1-u)*.6;X.strokeStyle='#dbe8ff';X.lineWidth=10*(1-u)+1;X.beginPath();X.ellipse(o.x,o.y,u*W*.9,u*W*.42,0,0,7);X.stroke()}X.restore();this.tituloP('silencio',R,1-k);UI.kanji('静',W/2,H*.47,R?150:180,`rgba(255,255,255,${.75+.2*Math.sin(UI.T*2)})`);UI.t(st.t<0?'Solte tudo...':'NÃO SE MEXA',W/2,H*.47+(R?120:140),{s:R?34:42,p:800,al:'center',c:'#eaf2ff'});
      // iscas: marcas falsas que pedem um corte
      for(const t of is){const f=t-st.t;if(f>-.05&&f<.5){const x=W*.5+(t*977%1-.5)*W*.4;X.save();X.globalAlpha=.7;X.translate(x,H*.66);X.fillStyle='rgba(255,120,140,.9)';X.beginPath();X.moveTo(-f*620-160,-9);X.lineTo(-f*620,0);X.lineTo(-f*620-160,9);X.fill();X.restore();this.marcaP(x,H*.66,f<.1,'255,120,140')}}}};
    this.jogo.fant=()=>{const x=UI.W/2+190,y=UI.H*.47,X=UI.x;X.save();X.translate(x,y);X.scale(1.9,1.9);this.ratinho(0,0,0);X.restore();X.save();X.lineWidth=6;X.lineCap='round';X.strokeStyle='#ff8a96';X.beginPath();X.moveTo(x-30,y-30);X.lineTo(x+30,y+30);X.stroke();X.restore()};
    v.q(3);Som.toca('uivo');while(st.t<D){const dt=(yield)||0;st.t+=dt;if(st.t<0)continue;Gfx.bate(.03);if(auto){if(this.robo&&st.t>D*.5){st.q=this.robo.q('df');break}continue}if(mexeu()){st.q=st.t>D*.75?1:0;break}}
    Gesto.limpa();this.selo(st.q,UI.W/2,UI.H*.47,st.q===2?'NEM UM SOM':'OUVIU VOCÊ');if(st.q<2){Som.toca('alerta');v.q(3);yield* espera(.15)}bateu(st.q,st.q?.6:0);yield* espera(.3);Som.musica(this.mus||'luta',.4)},
  // ---- o inimigo escreve, voce responde ----
  *p_contra(e,v,d,bateu){const a=d.a,L=a.k||Object.keys(VENCE),E=L[Math.random()*L.length|0],R=VENCE[E],gen=Jogo.cfg.tempo==='generoso'?1.7:1,lim=(a.t[0]+2.4)*gen,O=[R];while(O.length<3){const k=['水','土','山','光','火'][Math.random()*5|0];if(!O.includes(k)&&k!==E)O.push(k)}O.sort(()=>Math.random()-.5);const st={t:0,s:1,r:null};Gesto.limpa();Som.toca('estrela');
    const cx=i=>UI.W/2+(i-1)*(UI.retrato?176:210),cy=()=>UI.H*(UI.retrato?.66:.72),bw=UI.retrato?160:184,bh=132;
    this.jogo={ui:Rt=>{const D=this.desenho;if(D&&D.fase==='traca')return;const X=UI.x,k=clamp(st.t/lim,0,1),K=KANJI[E],n=K.s.length,q=st.t/.09;this.tituloP('contra',Rt,1-k);UI.escurece(.3);const y=UI.H*(Rt?.42:.4),z=(Rt?170:190);UI.escrita(K.s.slice(0,Math.min(n,Math.ceil(q))),UI.W/2,y,z,'#ffb0c0');UI.t(K.n,UI.W/2,y+z*.72,{s:30,p:800,al:'center',c:'#ffb0c0'});O.forEach((o,i)=>{const x=cx(i)-bw/2,yy=cy()-bh/2,f=st.s===i;UI.painel(x,yy-(f?8:0),bw,bh,{fio:0,l:f?COR.ouro:'rgba(170,190,255,.7)',lw:f?3.4:1.6,c0:f?'rgba(70,94,176,.97)':undefined});UI.kanji(o,cx(i)-34,yy+58-(f?8:0),74,'#ffe2a0');UI.leitura(o,cx(i)+44,yy+48-(f?8:0),21);UI.t(KANJI[o].n,cx(i),yy+118-(f?8:0),{s:21,p:700,al:'center'})})}};
    this.jogo.info=()=>({p:'contra',t:st.t,x:cx(O.indexOf(R)),y:cy(),des:!!(this.desenho&&this.desenho.fase==='traca')||st.r!=null});this.jogo.fant=()=>{const i=O.indexOf(R),k=st.t%1.3,g=easeOut(clamp(k/.7,0,1));this.fantasma(lerp(UI.W*.5,cx(i),g)+10,lerp(UI.H*.5,cy(),g)+14,k>.8&&k<1.05,{c:PADROES.contra.c})};
    while(st.r==null&&st.t<lim){const dt=(yield)||0;st.t+=dt;if(Jogo.cfg.tempo==='auto'||this.robo){if(st.t>.6)st.r=R;continue}if(In.come('esq'))st.s=(st.s+2)%3;if(In.come('dir'))st.s=(st.s+1)%3;const P=In.ptr;if(P.x>=0&&In.mao!=='tecla')O.forEach((o,i)=>{if(Math.abs(P.x-cx(i))<bw/2&&Math.abs(P.y-cy())<bh/2){st.s=i;if(P.click){P.click=false;st.r=o}}});P.click=false;if(In.come('ok'))st.r=O[st.s]}
    let q=0,nt=0;if(st.r===R){Som.toca('bom');const z=(UI.retrato?330:320)/109,x=UI.W*(UI.retrato?.5:.44),y=UI.H*(UI.retrato?.48:.52),N=KANJI[R].s.map(s=>({k:1,p:s.map(([a,b])=>[x+a*z,y+b*z])}));N.kan=R;const h=d.alvos.find(h=>h.vivo)||this.b.herois[0],D=yield* this.traca('ult',()=>({x:0,y:1,z:0}),this.v(h),{N,cx:x,cy:y});D.fase='some';for(const s of D.N)s.corre=0;nt=D.total;q=Traco.q(nt);yield* espera(.25)}else Som.toca('nao');
    v.q(3);this.selo(q,UI.W/2,UI.H*.5,st.r===R?q===2?'RESPONDEU':'QUASE':st.r==null?'TARDE DEMAIS':'ELEMENTO ERRADO');bateu(q,nt);yield* espera(.35)},
});
