// O duelo de escrita: o kanji aparece e a pessoa escreve na hora, na ordem certa. Entre um traço e outro o inimigo interrompe:
// um risco para aparar ou coisas no ar para cortar de uma vez. O caminho do corte sai do fim de um traço e chega no começo do outro,
// entao da para fazer tudo sem soltar o botao. Pronto, o kanji voa no inimigo.
Object.assign(PADROES.contra,{k:'書',n:'Escreva e apare',d:'Segure o botão e escreva o kanji, traço por traço. Entre os traços ele ataca: risque a linha branca na hora, que ela já leva ao próximo traço. Pronto, o kanji estoura nele.',t:'setas ou WASD na direção do traço e da linha. Espaço só bloqueia.'});
// o que cada inimigo joga entre os traços. passa: cruza voando; sem isso, sobe e cai
const TEMAS={
  neve:{c:'190,232,255',z:25},petala:{c:'255,170,200',z:25},pena:{c:'255,236,190',z:33},brasa:{c:'255,150,80',z:23},
  areia:{c:'255,206,120',z:30,passa:1},lamina:{c:'226,206,255',z:33,passa:1},ofuda:{c:'255,246,222',z:29,passa:1},estrela:{c:'214,178,255',z:27,passa:1},tinta:{c:'150,120,220',z:25},
};
const Escrita={
  // corta um kanji em grupos de traços e desenha o caminho de cada interrupção
  // a: ataque {k, g: traços por vez, i: quantas interrupções em cada vão (em ciclo), tema}
  plano(a,D){const n=D.N.length,g=a.g||1,I=a.i||[1],r=semente(a.nome+a.k),V=[];let tp=r()<.5?0:1,c=0;for(let j=0;j<n-1;j++){if((j+1)%g)continue;const A=D.N[j].P,B=D.N[j+1].P,q=I[c++%I.length],rt=this.rota(A,B,q,D,r);
      V[j]={L:rt.map((s,k)=>{const m=Traco.trecho({i:k,T:0,pt:0,p:s[0],z:s[1],g:1},r()<.75?1:-1);m.a+=(r()-.5)*.7;m.tp=tp;tp=1-tp;return m}).slice(0,q),pts:[A[A.length-1],...rt.map(s=>s[1])]}}
    return V},
  // do fim do traço ao começo do outro. Perto demais, ou com duas interrupções, faz uma volta larga por fora
  rota(P,Q,n,D,r){const A=P[P.length-1],B=Q[0],d=Math.hypot(B[0]-A[0],B[1]-A[1]);if(n===1&&d>=130)return[[A,B]];const dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]},dA=dir(P[Math.max(0,P.length-8)],A),dB=dir(B,Q[Math.min(Q.length-1,8)]),R=UI.retrato,x0=Math.max(46,D.x0-(R?60:150)),x1=Math.min(UI.W-46,D.x1+(R?60:26)),y0=R?UI.H*.33:206,y1=Math.min(UI.H-(R?150:66),D.y1+60);
    let m=1e9,C=null;for(let x=x0;x<=x1;x+=22)for(let y=y0;y<=y1;y+=22){const c=[x,y],la=Math.hypot(x-A[0],y-A[1]),lb=Math.hypot(x-B[0],y-B[1]);if(la<118||lb<(n>1?118:70))continue;const u=dir(A,c),w=dir(c,B),f=u[0]*w[0]+u[1]*w[1];
        const v=Math.abs(la-165)/70+Math.abs(lb-(n>1?165:130))/80+(1-(u[0]*dA[0]+u[1]*dA[1]))*.8+(1-(w[0]*dB[0]+w[1]*dB[1]))*.7+(f<-.72?(-.72-f)*9:0)+r()*.5;if(v<m){m=v;C=c}}
    if(!C)C=[clamp((A[0]+B[0])/2+130,x0,x1),clamp((A[1]+B[1])/2,y0,y1)];return[[A,C],[C,B]]},
  // ritmo: quanto tempo da entre o fim do traço e a pancada, e entre duas pancadas
  tempo(a,c,gen){const k=a.chefe?.86:1;return[Math.max(.42,(.6-.02*c)*k)*gen,.48*k*gen]},
  lugar(o,h,t,T){const u=t-h.T,p=[lerp(h.p[0],h.z[0],o.u),lerp(h.p[1],h.z[1],o.u)],c=Math.cos(h.a),s=Math.sin(h.a),d=T.passa?u*560+o.d:-1050*u*u+o.d*.4;return[p[0]+c*d+(T.passa?0:s*u*o.v),p[1]+s*d+(T.passa?0:-c*u*o.v)]},
  coisa(X,k,z,c){X.lineJoin='round';const f=(l,s)=>{X.lineWidth=4;X.strokeStyle='rgba(5,9,30,.85)';X.stroke();X.fillStyle=s||`rgb(${c})`;X.fill()};X.beginPath();
    if(k==='petala'){X.moveTo(0,-z);X.bezierCurveTo(z*1.1,-z*.5,z*.8,z*.7,0,z);X.bezierCurveTo(-z*.8,z*.7,-z*1.1,-z*.5,0,-z);f();X.beginPath();X.moveTo(0,z*.8);X.quadraticCurveTo(z*.2,0,0,-z*.55);X.lineWidth=2.5;X.strokeStyle='rgba(255,255,255,.8)';X.stroke()}
    else if(k==='pena'){X.moveTo(0,-z*1.25);X.bezierCurveTo(z*.75,-z*.6,z*.6,z*.5,z*.08,z*.95);X.lineTo(0,z*1.35);X.lineTo(-z*.08,z*.95);X.bezierCurveTo(-z*.6,z*.5,-z*.6,-z*.7,0,-z*1.25);f();X.beginPath();X.moveTo(0,-z*.9);X.lineTo(0,z*1.2);for(const q of[-.3,.1,.5]){X.moveTo(0,z*q+6);X.lineTo(z*.38,z*q-6);X.moveTo(0,z*q+6);X.lineTo(-z*.38,z*q-6)}X.lineWidth=2;X.strokeStyle='rgba(120,80,30,.75)';X.stroke()}
    else if(k==='ofuda'){X.rect(-z*.55,-z*1.15,z*1.1,z*2.3);f();X.beginPath();X.rect(-z*.4,-z,z*.8,z*2);X.lineWidth=2;X.strokeStyle='#b03040';X.stroke();UI.kanji('止',0,-z*.1,z*.8,'#b03040')}
    else if(k==='lamina'||k==='areia'){X.moveTo(-z,-z*.75);X.quadraticCurveTo(z*1.5,0,-z,z*.75);X.quadraticCurveTo(z*.45,0,-z,-z*.75);f();X.beginPath();X.moveTo(-z*.6,-z*.5);X.quadraticCurveTo(z*1.05,0,-z*.6,z*.5);X.lineWidth=2.5;X.strokeStyle='#fff';X.stroke()}
    else if(k==='tinta'){X.moveTo(0,-z*1.3);X.bezierCurveTo(z*.4,-z*.4,z*.95,0,z*.75,z*.5);X.bezierCurveTo(z*.5,z*1.15,-z*.5,z*1.15,-z*.75,z*.5);X.bezierCurveTo(-z*.95,0,-z*.4,-z*.4,0,-z*1.3);f(0,'#1a1234');X.beginPath();X.ellipse(-z*.28,z*.25,z*.13,z*.3,.3,0,7);X.fillStyle='rgba(220,200,255,.85)';X.fill()}
    else{const n=k==='neve'?6:k==='brasa'?4:4,a=k==='neve'?.42:k==='brasa'?.55:.34;for(let i=0;i<n*2;i++){const g=i*Math.PI/n,q=(i%2?a:1)*z*1.12;X.lineTo(Math.sin(g)*q,-Math.cos(g)*q)}X.closePath();f();X.beginPath();for(let i=0;i<n*2;i++){const g=i*Math.PI/n,q=(i%2?a:1)*z*.5;X.lineTo(Math.sin(g)*q,-Math.cos(g)*q)}X.closePath();X.fillStyle='rgba(255,255,255,.9)';X.fill()}},
};
Object.assign(Bat,{
  *p_contra(e,v,d){
    const b=this.b,a=d.a,K=a.k||'火',T=TEMAS[a.tema]||TEMAS.neve,gen=Jogo.cfg.tempo==='generoso'?1.4:1,auto=Jogo.cfg.tempo==='auto'||!!this.robo,Rt=UI.retrato,J=Traco.jan(),aj=this.ajudaD('contra'),z=(Rt?330:358)/109,cx=UI.W*(Rt?.5:.45),cy=UI.H*(Rt?.52:.565),vivo=d.alvos.find(h=>h.vivo)||b.vivos('h')[0],id=vivo.id;
    const N=KANJI[K].s.map(s=>({k:1,p:s.map(([x,y])=>[cx+x*z,cy+y*z])}));N.kan=K;const D=Traco.monta(null,null,{N,cx,cy});D.x0=Math.min(...D.N.map(s=>Math.min(...s.P.map(p=>p[0]))));
    Object.assign(D,{g:'ult',id,cor:COR_TRACO[id],t:0,lim:1,vis:0,s:0,T:[.3],fase:'traca',k:0,esc:1,corte:0});this.desenho=D;
    const V=Escrita.plano(Object.assign({chefe:e.d.chefe},a,{k:K}),D),H=V.reduce((s,c)=>s+(c?c.L.length:0),0),dano=Object.assign({},a,{mult:a.mult*1.15/H}),P=[1,1.122,1.26,1.498,1.682,2,2.245,2.52,2.997],st=this.duelo={D,V,T,H,aj,c:null,ink:[],t:0,u:0,n:0,cg:0,ps:0,er:0,rit:[],pac:[],voa:null,cacos:[]};
    this.jogo={ui(){}};Gesto.limpa();for(const k of['cima','baixo','esq','dir'])In.come(k);Som.toca('estrela');v.q(2);let ant=null,baixo=false,cor=0,cd=null,acabou=false;
    const nota=(q,vol=.7)=>{if(q)st.ps++;else st.ps=0;Som.toca(q===2?'perfeito':q?'bom':'erra',{vol:q===2?vol:.5,varia:0,tom:q?P[Math.min(st.ps,P.length)-1]:1})};
    // ---- traços ----
    const abre=()=>{const S=D.N[D.s];D.corte=0;D.t=0;D.lim=(.75+S.L/330)*gen;S.on=0;st.u=0;cor=0;cd=null};
    const fecha=(S,f)=>{if(f!=null)S.nota=f;else Traco.julga(S);const par=.24+S.L/560;st.rit.push(clamp(1.35-(S.tt||9)/par*.35,0,1));S.kf=0;S.fim=D.vis;S.on=0;nota(Traco.q(S.nota));const c=V[D.s];D.s++;if(D.s>=D.N.length)return;if(c)entra(c);else abre()};
    // ---- interrupções ----
    const entra=c=>{D.corte=1;st.c=c;st.t=0;st.ii=0;cd=null;cor=0;const[t1,t2]=Escrita.tempo({chefe:e.d.chefe},st.cg++,gen);c.L.forEach((h,i)=>{h.T=t1+t2*i;h.q=-1;h.k=0;if(h.tp)h.O=(h.l<150?[.34,.72]:[.26,.52,.8]).map((u,j)=>({u,d:rnd(-9,9),v:rnd(-60,60),r:rnd(6.3),w:rnd(-4,4),q:-1,j}))});this.setasD();v.q(3);Som.toca('corda',{vol:.35,tom:c.L[0].tp?1.4:.8})};
    const resolve=(h,q,n)=>{h.q=q;h.n=n;h.k=0;st.ii++;if(q===1)st.qs=(st.qs||0)+1;cd=null;nota(q,.6);if(q)Som.toca('corte',{vol:.35,tom:1.2});this.selo(q,h.x,h.y-20,q===2?h.tp?'CORTOU':'APAROU':q?'QUASE':'PASSOU');if(q<2){let c=0;for(const o of d.alvos)if(o.vivo&&e.vivo)this.mostra(b.recebe(e,dano,o,q,0,c++>0,n));if(!q){st.er++;const S=D.N[D.s-1];S.racha=1;S.rk=0;S.nota*=.5;Gfx.bate(e.d.chefe?.34:.24);this.para(.05);Som.toca('impacto',{vol:.5})}}else Gfx.bate(.06);
      if(b.estado()||!d.alvos.some(o=>o.vivo)){acabou=true;return}if(st.ii>=st.c.L.length){st.c.some=0;st.c=null;abre()}};
    const vez=()=>st.c&&st.c.L[st.ii];
    const corta=(o,g)=>{o.q=1;o.k=0;o.a=g;o.p=Escrita.lugar(o,vez(),st.t,T);Som.toca('corte',{vol:.3,tom:1.2+o.j*.15})};
    const fatia=h=>{const n=h.O.filter(o=>o.q>0).length/h.O.length;resolve(h,n===1?2:n>=.5?1:0,n)};
    abre();D.lim+=.5*gen;
    while(D.s<D.N.length&&!acabou){const dt=(yield)||0;D.vis+=dt;st.vis=D.vis;
      if(D.corte){st.t+=dt;const h=vez();
        if(auto){if(st.t>=h.T){const q=this.robo?this.robo.q('df'):1;h.ca=h.a+1.4;if(h.O)h.O.slice(0,q===2?9:q?1:0).forEach(o=>corta(o,h.a+1.4));resolve(h,q,q===2?1:q?.55:0)}continue}
        const lado=this.setasD();if(lado){const er=h.T-st.t;if(er<.5){const ok=lado!=='so'&&Math.abs(lado[0]*h.dx+lado[1]*h.dy)>.5;h.ca=ok?Math.atan2(h.dy,h.dx):h.a+1.35;let q=er>=-J.p1&&er<=J.p0?2:er>=-J.b1&&er<=J.b0?1:0;if(!ok)q=Math.min(q,1);if(h.O)h.O.slice(0,q===2?9:q?1:0).forEach(o=>corta(o,h.ca));resolve(h,q,q===2?1:q?.5:0);continue}}}
      else{const S=D.N[D.s];S.aux+=dt;
        if(auto){const q=S.rq??(S.rq=this.robo?this.robo.q('at'):1),u=clamp(S.aux/(.1+S.L/1500),0,1),i=u*(S.P.length-1)|0;S.tocou=1;S.tt+=dt;for(let k=S.pts.length?S.ua:0;k<=i;k+=2){const p=S.P[k],o=(2-q)*9*Math.sin(k*.35);S.pts.push([p[0]+o,p[1]-o,k?0:1]);S.ua=k+2}S.u=i;if(u>=1)fecha(S,[.24,.64,.95][q]);continue}
        D.t+=dt*(S.tocou?1:.7);
        if(In.mao==='tecla'){const m=Math.hypot(In.dir.x,In.dir.y),p=S.P[0],q=S.P[Math.min(S.P.length-1,3)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;if(S.tocou||m&&((q[0]-p[0])*In.dir.x+(q[1]-p[1])*In.dir.y)/l/m>.35){Traco.tecla(S,dt)}if(S.u>=S.P.length-2){fecha(S);continue}}}
      // ---- a mao, ponto por ponto: serve ao traço e ao corte, sem soltar ----
      const R=In.risco.splice(0);if(In.ptr.down&&!R.length)R.push([In.ptr.x,In.ptr.y,In.ptr.click?1:0]);In.ptr.click=false;
      for(const r of R){if(D.s>=D.N.length||acabou)break;st.ink.push([r[0],r[1],r[2]||!baixo?1:0,0]);const novo=r[2]||!ant||!baixo;baixo=true;
        if(D.corte){const h=vez();if(novo){ant=r;cor=0;cd=null;continue}const dx=r[0]-ant[0],dy=r[1]-ant[1],l=Math.hypot(dx,dy);if(l<1)continue;cor+=l;
          if(h.O){if(st.t>h.T-.32&&l>=2)for(const o of h.O){if(o.q>0)continue;const p=Escrita.lugar(o,h,st.t,T),k=clamp(((p[0]-ant[0])*dx+(p[1]-ant[1])*dy)/(l*l),0,1);if(Math.hypot(ant[0]+dx*k-p[0],ant[1]+dy*k-p[1])<T.z+(In.mao==='toque'?26:17))corta(o,Math.atan2(dy,dx))}ant=r;if(h.O.every(o=>o.q>0)){h.ca=Math.atan2(dy,dx);fatia(h)}continue}
          if(h.T-st.t<=.42){const c=Math.cos(h.a),s=Math.sin(h.a),d0=(ant[0]-h.x)*-s+(ant[1]-h.y)*c,d1=(r[0]-h.x)*-s+(r[1]-h.y)*c;if(d0*d1<=0&&d0!==d1&&Math.abs(dx*-s+dy*c)/l>.3){const u=d0/(d0-d1),sx=(ant[0]+dx*u-h.x)*c+(ant[1]+dy*u-h.y)*s;if(Math.abs(sx)<120)cd={e:h.T-st.t+sx/Traco.V,a:Math.atan2(dy,dx),t:st.t}}
            if(cd&&cor>=40&&st.t-cd.t<.14){h.ca=cd.a;const er=cd.e,q=er>=-J.p1&&er<=J.p0?2:er>=-J.b1&&er<=J.b0?1:0;ant=r;if(q||er<J.b0){resolve(h,q,q===2?1:q?1-clamp((Math.abs(er)-J.p1)/(J.b0-J.p1),0,1):0);continue}cd=null}}
          ant=r;continue}
        const S=D.N[D.s],p=S.P[S.u];
        if(!S.on){const tq=In.mao==='toque';let x=r[0],y=r[1];if(!novo){const dx=x-ant[0],dy=y-ant[1],l=dx*dx+dy*dy,k=l?clamp(((p[0]-ant[0])*dx+(p[1]-ant[1])*dy)/l,0,1):0;if(Math.hypot(ant[0]+dx*k-p[0],ant[1]+dy*k-p[1])>Traco.tol*1.25){ant=r;continue}}else{const q=Math.hypot(x-p[0],y-p[1]);if(!tq&&q>Traco.tol*2.6){D.longe=.5;ant=r;continue}st.off=tq&&q>Traco.tol*1.5?[p[0]-x,p[1]-y]:[0,0]}if(novo&&S.tocou)S.lev++;S.on=1;S.novo=1}
        const o=st.off||[0,0];Traco.risca(S,r[0]+o[0],r[1]+o[1]);ant=r;if((S.P.length-1-S.u)*Traco.P<=Traco.tol*.4)fecha(S)}
      if(!In.ptr.down&&baixo){baixo=false;ant=null;st.off=null;if(!D.corte&&D.s<D.N.length){const S=D.N[D.s];S.on=0;if(S.tocou&&(S.u>S.P.length*.86||(S.P.length-1-S.u)*Traco.P<Traco.tol))fecha(S)}}
      if(D.s>=D.N.length||acabou)break;
      if(D.corte){const h=vez();if(h.O?st.t>h.T+.27:st.t>h.T+J.b1){if(h.O)fatia(h);else resolve(h,0,0)}}
      else{const S=D.N[D.s];if(S.tocou)S.tt+=dt;if(D.t>D.lim)fecha(S)}
    }
    // ---- o kanji pronto voa e estoura ----
    let q=0;if(!acabou){const Lt=D.N.reduce((s,n)=>s+n.L,0),m=D.N.reduce((s,n)=>s+(n.nota||0)*n.L,0)/Lt,r=auto?m:st.rit.reduce((s,n)=>s+n,0)/st.rit.length;D.total=clamp(m*.86+r*.14,0,1);q=Traco.q(D.total);D.fase='nota';D.kn=0;if(q){D.kj=0;Som.toca('sino',{vol:.6});Gfx.bate(.12)}yield* espera(q?.42:.3)}
    if(q&&e.vivo){const w=this.v(vivo),pe=Gfx.projeta(v.px,v.cy,v.z);st.voa={k:0,x:pe.x,y:pe.y};this.desenho=null;w.q(1);Som.toca('flecha',{vol:.8});yield* anima(.26,k=>{st.voa.k=k},k=>k*k);st.voa.k=1;st.voa.b=0;w.q(2);v.q(4%v.s.A.cols||1);const c=q===2?1:.5;Gfx.bate(q===2?.5:.25);this.para(q===2?.09:.04);Som.toca('impacto');Som.toca(q===2?'quebra':'gelo',{vol:.6});Gfx.faisca(v.px,v.cy,v.z+.4,q===2?26:12,0xbfeaff,1.3);Gfx.onda(v.px,v.cy,v.z+.3,{cor:0x8cdeff});this.mostra(b.revida(e,vivo,(.55+.6*D.total)*c,q===2&&!st.er&&(st.qs||0)*2<=H));yield* anima(.3,k=>{st.voa.b=k});w.q(0)}
    else{v.q(3);this.selo(0,cx,cy,acabou?'':'BORROU');yield* espera(.2)}
    this.desenho=null;this.duelo=null;this.contaD('contra',acabou?0:this.treinoD?(q===2&&!st.er?2:0):q);yield* espera(.25)},
  // setas e WASD de agora: vetor da direção, 'so' para espaço ou Z, null para nada
  setasD(){let k=In.come('ok')||In.come('volta')?1:0,x=0,y=0;for(const[d,a,b]of[['cima',0,-1],['baixo',0,1],['esq',-1,0],['dir',1,0]])if(In.come(d)){k=2;x+=a;y+=b}if(!k)return null;if(k===1)return In.mao==='tecla'?'so':null;const h=In.dir;if(h.x&&!x)x=h.x;if(h.y&&!y)y=h.y;const l=Math.hypot(x,y)||1;return[x/l,y/l]},
  // onde a mao perfeita estaria agora: no traço, na espera ou no corte
  maoD(){const st=this.duelo;if(!st||this.desenho!==st.D||st.D.fase!=='traca')return null;const D=st.D;
    if(D.corte){const L=st.c.L,p=st.c.pts,K=[[0,p[0]]];L.forEach((h,i)=>{K.push([Math.max(.01,h.T-.13),h.p],[h.T,[h.x,h.y]],[h.T+.12,h.z])});if(p.length>L.length+1)K.push([K[K.length-1][0]+.14,p[p.length-1]]);for(let i=1;i<K.length;i++)if(st.t<K[i][0]){const[a,q]=K[i-1],[b,w]=K[i],u=clamp((st.t-a)/(b-a||1),0,1);return[lerp(q[0],w[0],u),lerp(q[1],w[1],u),1]}return[...K[K.length-1][1],1]}
    const S=D.N[D.s],i=Math.min(S.P.length-1,Math.round(S.aux*760/Traco.P));return[...S.P[i],0]},
  dueloUI(dt){const st=this.duelo;if(!st)return;const X=UI.x,D=st.D,T=st.T,R=UI.retrato;
    X.save();X.lineCap='round';X.lineJoin='round';
    for(const q of st.ink)q[3]+=dt;while(st.ink.length&&st.ink[0][3]>.16)st.ink.shift();
    if(this.desenho===D){
      // traços rachados pelos golpes que passaram
      for(const S of D.N)if(S.racha){S.rk+=dt;const n=S.P.length,k=Math.max(0,1-S.rk/.3);X.lineWidth=5+k*8;X.strokeStyle=k>0?'#ff6a7a':'rgba(5,9,30,.95)';for(const u of[.24,.5,.76]){const i=Math.min(n-2,Math.max(1,u*n|0)),p=S.P[i],q=S.P[i-1],l=Math.hypot(p[0]-q[0],p[1]-q[1])||1,a=(p[0]-q[0])/l,b=(p[1]-q[1])/l;X.beginPath();X.moveTo(p[0]-b*20-a*9,p[1]+a*20-b*9);X.lineTo(p[0]-b*5+a*7,p[1]+a*5+b*7);X.lineTo(p[0]+b*5-a*7,p[1]-a*5-b*7);X.lineTo(p[0]+b*20+a*9,p[1]-a*20+b*9);X.stroke()}}
      if(D.fase==='traca'){const k=clamp(1-D.t/D.lim,0,1);this.tituloP('contra',R,D.corte?null:k);
        // o caminho que vem depois deste traço ja aparece apagado
        const c=D.corte?st.c:st.V[D.s];if(c){const at=D.corte?1:.34,vez=D.corte?st.ii:0;X.globalAlpha=at;
          for(const[w,cc,ds]of[[22,'rgba(5,9,30,.62)',[]],[D.corte?6:4,'#fff',[9,9]]]){X.lineWidth=w;X.strokeStyle=cc;X.setLineDash(ds);X.lineDashOffset=-UI.T*50;X.beginPath();for(let i=vez;i<c.pts.length;i++)i===vez?X.moveTo(...c.pts[i]):X.lineTo(...c.pts[i]);X.stroke()}X.setLineDash([]);
          for(let i=vez;i<c.pts.length-1;i++){const p=c.pts[i],q=c.pts[i+1],g=Math.atan2(q[1]-p[1],q[0]-p[0]),l=Math.hypot(q[0]-p[0],q[1]-p[1]);X.save();X.translate(p[0]+Math.cos(g)*l*.8,p[1]+Math.sin(g)*l*.8);X.rotate(g);X.fillStyle='#fff';X.beginPath();X.moveTo(13,0);X.lineTo(-6,-9);X.lineTo(-6,9);X.closePath();X.fill();X.restore()}
          c.L.forEach((h,i)=>{if(i<vez)return;if(h.tp&&D.corte)return;const J=Traco.jan(),f=h.T-st.t,on=D.corte&&i===vez&&f<J.p0&&f>-J.p1,r=on?17:13,co=Math.cos(h.a),s=Math.sin(h.a);X.globalAlpha=D.corte?i===vez?1:.6:.5;if(h.tp){X.save();X.translate(h.x,h.y);Escrita.coisa(X,Object.keys(TEMAS).find(k=>TEMAS[k]===T),T.z*.55,T.c);X.restore();return}
            X.beginPath();X.moveTo(h.x+co*r*1.5,h.y+s*r*1.5);X.lineTo(h.x-s*r,h.y+co*r);X.lineTo(h.x-co*r*1.5,h.y-s*r*1.5);X.lineTo(h.x+s*r,h.y-co*r);X.closePath();X.fillStyle=on?'#fff':'rgb(8,14,44)';X.fill();X.lineWidth=3.5;X.strokeStyle='#fff';X.stroke()});
          X.globalAlpha=1;if(D.corte){const B=D.N[D.s].P[0];this.estrela(B[0],B[1],20+Math.sin(UI.T*9)*3,D.cor,D.vis)}}
        if(D.corte)for(let i=st.ii;i<st.c.L.length;i++)this.ameaca(st.c.L[i],st,T,X)}}
    // pedaços do que ja foi resolvido
    for(const c of st.V)if(c)for(const h of c.L){if(!(h.q>=0))continue;h.k+=dt;const k=h.k/.4;if(k>=1)continue;
      if(!h.O){const co=Math.cos(h.a),s=Math.sin(h.a);X.globalAlpha=1-k;if(h.q){const o=(10+64*easeOut(k))*(h.q===2?1:.6);for(const q of[-1,1]){X.save();X.translate(h.x-s*o*q,h.y+co*o*q);X.rotate(h.a+q*k*.35);X.fillStyle=`rgb(${COR_TRACO.mal})`;X.beginPath();X.moveTo(-230,0);X.lineTo(20,q*13);X.lineTo(42,0);X.closePath();X.fill();X.restore()}}else{X.strokeStyle='#ff6a7a';X.lineWidth=14*(1-k);X.beginPath();X.moveTo(h.x-co*60,h.y-s*60);X.lineTo(h.x+co*150,h.y+s*150);X.stroke()}}
      if(h.q){const a=h.ca??h.a+1.5,l=(h.q===2?170:110)*(1+k*.3),gx=Math.cos(a)*l,gy=Math.sin(a)*l;X.globalAlpha=1-k;for(const[w,cc]of[[22,`rgba(${D.cor},.5)`],[8,'#fff']]){const w2=w*(1-k);X.fillStyle=cc;X.beginPath();X.moveTo(h.x-gx,h.y-gy);X.lineTo(h.x-Math.sin(a)*w2,h.y+Math.cos(a)*w2);X.lineTo(h.x+gx,h.y+gy);X.lineTo(h.x+Math.sin(a)*w2,h.y-Math.cos(a)*w2);X.closePath();X.fill()}}}
    X.globalAlpha=1;for(const c of st.V)if(c)for(const h of c.L)if(h.O)for(const o of h.O){if(o.q>0){o.k+=dt;const k=o.k/.5;if(k>=1)continue;this.metades(o,k,T,X)}}
    X.globalAlpha=1;if(this.desenho===D&&D.fase==='traca'&&D.corte&&st.ink.length>1&&In.mao!=='tecla')this.tinta(st.ink,'255,255,255',.8,.7);
    // o kanji pronto voando
    if(st.voa){const V=st.voa,k=V.k,s=V.b==null?lerp(1.05,.42,k):lerp(.42,1.7,easeOut(V.b)),al=V.b==null?1:1-V.b,x=lerp(D.cx,V.x,k),y=lerp(D.cy,V.y,k)-Math.sin(k*3.14)*50;X.globalAlpha=al;X.translate(x,y);X.scale(s,s);X.rotate((1-k)*0-.12*k);X.translate(-D.cx,-D.cy);for(const[w,c]of[[40,`rgba(${D.cor},.45)`],[24,`rgb(${D.cor})`],[11,'#fff']])for(const S of D.N){X.beginPath();S.P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.lineWidth=w*(S.racha?.6:1);X.strokeStyle=c;X.stroke()}}
    X.restore();X.globalAlpha=1;
    if(this.desenho===D&&D.fase==='traca'&&st.aj&&!this.robo){const h=D.corte&&st.c.L[st.ii],tc=In.mao==='tecla',t=h?h.tp?tc?'APERTE a direção da linha quando eles chegarem nela':'CORTE tudo num risco só, na linha branca':tc?'APERTE a direção da linha quando a ponta chegar no losango':'APARE: risque a linha branca quando a ponta chegar no losango':tc?'SETAS OU WASD na direção do traço':In.mao==='toque'?'DESENHE com o dedo, sem soltar':'SEGURE e escreva, sem soltar';UI.t(t,UI.W/2,R?UI.H*.27+62:UI.H-22,{s:R?24:27,p:800,al:'center',max:UI.W-24,c:h?'#ffd0d6':`rgb(${D.cor})`});
      if(tc){if(h&&h.T-st.t<.6){const g=Math.abs(h.dx)>Math.abs(h.dy)?h.dx>0?'→':'←':h.dy>0?'↓':'↑';this.teclinha(h.x+58,h.y-40,In.zxc?g:{'→':'D','←':'A','↓':'S','↑':'W'}[g],h.T-st.t<.08)}}
      else if(!In.ptr.down&&!st.semF){const p=this.maoD();if(p){const S=D.N[D.s];if(!D.corte&&!S.tocou&&S.aux>S.L/760+.5)S.aux=0;st.ra=st.ra||[];st.ra.push(p);if(st.ra.length>8)st.ra.shift();const q=st.ra[0];this.fantasma(p[0],p[1],true,{c:D.corte?'255,255,255':D.cor,a:.92,de:Math.hypot(q[0]-p[0],q[1]-p[1])<170?q:null})}}else st.ra=null}},
  // o que vem no ar: o risco vermelho, ou petalas, penas, talismãs e laminas
  ameaca(h,st,T,X){const f=h.T-st.t;if(f>.86)return;if(!h.O){const V=Traco.V,c=Math.cos(h.a),s=Math.sin(h.a),t=-V*f,A=-V*.86,cor=COR_TRACO.mal,P=k=>[h.x+c*k,h.y+s*k],fita=(a,b,w,k)=>{const p=P(a),q=P(b);X.fillStyle=k;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(q[0]-s*w,q[1]+c*w);X.lineTo(q[0]+c*w*2.6,q[1]+s*w*2.6);X.lineTo(q[0]+s*w,q[1]-c*w);X.closePath();X.fill()};X.globalAlpha=clamp((.86-f)*7,0,1);fita(Math.max(A,t-300),t,23,`rgba(${cor},.3)`);fita(Math.max(A,t-250),t,15,`rgb(${cor})`);fita(Math.max(A,t-150),t,7,'#fff');X.globalAlpha=1;return}
    const k=Object.keys(TEMAS).find(k=>TEMAS[k]===T);for(const o of h.O){if(o.q>0)continue;const p=Escrita.lugar(o,h,st.t,T),e=f<.12&&f>-.1;X.save();X.translate(p[0],p[1]);if(T.passa){X.save();X.rotate(h.a);X.globalAlpha=.4;const g=X.createLinearGradient(-110,0,0,0);g.addColorStop(0,`rgba(${T.c},0)`);g.addColorStop(1,`rgb(${T.c})`);X.fillStyle=g;X.beginPath();X.moveTo(-110,0);X.lineTo(0,-T.z*.5);X.lineTo(0,T.z*.5);X.closePath();X.fill();X.restore();X.rotate(k==='lamina'||k==='areia'?h.a:o.r+st.t*o.w)}else X.rotate(o.r+st.t*o.w);if(e){X.shadowColor='#fff';X.shadowBlur=16}Escrita.coisa(X,k,T.z,T.c);X.restore()}},
  metades(o,k,T,X){const n=Object.keys(TEMAS).find(k=>TEMAS[k]===T),z=T.z*1.5;for(const s of[-1,1]){X.save();X.globalAlpha=1-k*k;X.translate(o.p[0]-Math.sin(o.a)*s*(8+k*46),o.p[1]+Math.cos(o.a)*s*(8+k*46)+k*k*120);X.rotate(o.a+s*k*1.3);X.beginPath();X.rect(-z*1.2,s>0?0:-z*1.2,z*2.4,z*1.2);X.clip();X.rotate(o.r-o.a);Escrita.coisa(X,n,T.z,T.c);X.restore()}},
});
{const t0=Bat.tracoUI;Bat.tracoUI=function(dt){t0.call(this,dt);this.dueloUI(dt)}}
