// Defesas feitas para o mouse: cada jeito de se defender tem um gesto, uma cor, uma forma e um som.
//   aparar  = cruzar a linha na marca (losango, branco)     | rebater = segurar e riscar de volta no inimigo (alvo redondo, ambar)
//   desviar = segurar e puxar na direcao da seta (seta, verde)
// O cursor fantasma mostra o gesto nas primeiras vezes, e volta depois de dois erros seguidos.
const COR_DEF={rebate:'255,196,104',esquiva:'120,255,186',apara:'140,222,255'};
// In.mao: com que a pessoa se defende agora. So muda com tecla ou clique dado DENTRO de uma defesa ou desenho; andar no mapa com WASD nao conta
In.mao=(()=>{try{return matchMedia('(any-pointer: fine)').matches?'mouse':matchMedia('(any-pointer: coarse)').matches?'toque':'tecla'}catch(e){return'mouse'}})();
In.emDefesa=()=>Bat.on&&!!(Bat.jogo||Bat.riscos&&!Bat.riscos.fim||Bat.desenho&&Bat.desenho.fase==='traca');
addEventListener('keydown',e=>{const a=In.map[e.code];if(a&&a!=='menu'&&e.code!=='Escape'&&In.emDefesa())In.mao='tecla'},true);
addEventListener('pointerdown',e=>{In.mao=e.pointerType==='touch'?'toque':'mouse'},true);
// ---- o risco da mao, com tempo: diz para onde ela foi e a que velocidade ----
class Puxao{
  constructor(){this.t=0;this.P=[];this.g=null;this.arm=true;this.ink=[];In.risco.length=0;In.ptr.click=false}
  // devolve {ini: apertou agora, solta: soltou agora, dx, dy: quanto andou no ultimo instante, tx, ty: desde que apertou}
  le(dt){this.t+=dt;const r={ini:0,solta:0,d:0},R=In.risco.splice(0);if(In.ptr.down&&!R.length)R.push([In.ptr.x,In.ptr.y,this.g?0:1]);In.ptr.click=false;
    for(const p of R){if(p[2]||!this.g){this.g={x:p[0],y:p[1],t:this.t};this.P=[];r.ini=1;this.arm=true}this.P.push([p[0],p[1],this.t]);this.ink.push([p[0],p[1],p[2]||r.ini&&this.P.length===1?1:0,0])}
    for(const q of this.ink)q[3]+=dt;while(this.ink.length&&this.ink[0][3]>.22)this.ink.shift();
    if(this.g&&this.P.length){const u=this.P[this.P.length-1];while(this.P.length>1&&this.t-this.P[0][2]>.13)this.P.shift();const a=this.P[0];r.dx=u[0]-a[0];r.dy=u[1]-a[1];r.d=Math.hypot(r.dx,r.dy);r.tx=u[0]-this.g.x;r.ty=u[1]-this.g.y;r.x=u[0];r.y=u[1];if(r.d<16)this.arm=true}
    if(this.g&&!In.ptr.down){r.solta=1;r.g=this.g;this.g=null}
    return r}
  usou(){this.arm=false;const u=this.P[this.P.length-1];if(u)this.P=[[u[0],u[1],this.t]]}
}
// ---------- quando explicar: na primeira vez, ou depois de quatro erros seguidos. Um acerto e a explicacao some ----------
const Dica={
  viu(p){return!!(Jogo.flags['dv:'+p]||Jogo.flags['fv:'+p])},erros(p){return Jogo.flags['de:'+p]||0},
  mostra(p){return!this.viu(p)||this.erros(p)>=4},marca(p){Jogo.flags['dv:'+p]=1},
  conta(p,q){this.marca(p);if(q)delete Jogo.flags['de:'+p];else Jogo.flags['de:'+p]=this.erros(p)+1},
};
Object.assign(Bat,{
  selo(q,x,y,t){this.selos=(this.selos||[]).filter(s=>Math.hypot(s.x-x,s.y-y)>240);this.selos.push({q,x,y,k:0,t:t||(q===2?'PERFEITO':q?'SEGUROU':'PASSOU')})},
  // ---------- cursor fantasma ----------
  // on: botao apertado. rastro: pontos por onde ele passou
  fantasma(x,y,on,o={}){const X=UI.x,a=o.a==null?1:o.a,tq=In.mao==='toque'&&!o.mouse,c=o.c||'255,255,255',z=o.z||1;X.save();X.globalAlpha=a;
    if(o.de){X.lineCap='round';for(const[w,k]of[[13,.28],[5,.9]]){X.lineWidth=w*z;X.strokeStyle=`rgba(${c},${k})`;X.beginPath();X.moveTo(o.de[0],o.de[1]);X.lineTo(x,y);X.stroke()}}
    X.translate(x,y);X.scale(z,z);if(on){X.lineWidth=3;X.strokeStyle=`rgba(${c},.9)`;X.beginPath();X.arc(0,0,15,0,7);X.stroke()}
    if(tq){X.fillStyle=on?'rgba(255,255,255,.92)':'rgba(255,255,255,.45)';X.beginPath();X.arc(0,0,on?17:22,0,7);X.fill();X.restore();return}
    X.beginPath();X.moveTo(0,0);X.lineTo(0,31);X.lineTo(8,24);X.lineTo(14,37);X.lineTo(20,34);X.lineTo(14,22);X.lineTo(24,21);X.closePath();X.lineJoin='round';X.lineWidth=6;X.strokeStyle='rgba(5,9,30,.9)';X.stroke();X.fillStyle='#fff';X.fill();
    this.ratinho(41,22,on,c);X.restore()},
  // desenho do mouse com o botao esquerdo aceso quando esta apertado
  ratinho(x,y,on,c='255,196,104'){const X=UI.x;X.save();X.translate(x,y);X.lineWidth=2.5;X.fillStyle='rgba(8,14,44,.95)';X.strokeStyle='#fff';UI.forma(-11,-15,22,31,10);X.fill();if(on){X.save();UI.forma(-11,-15,22,31,10);X.clip();X.fillStyle=`rgb(${c})`;X.fillRect(-11,-15,11,14);X.restore()}UI.forma(-11,-15,22,31,10);X.stroke();X.beginPath();X.moveTo(0,-15);X.lineTo(0,-1);X.moveTo(-11,-1);X.lineTo(11,-1);X.stroke();X.restore()},
  teclinha(x,y,t,on){const X=UI.x,w=Math.max(38,UI.larg(t,{s:22,p:800})+20);X.save();X.translate(x,y+(on?3:0));X.fillStyle=on?'#ffe2a0':'rgba(8,14,44,.95)';UI.forma(-w/2,-19,w,38,8);X.fill();X.lineWidth=2.5;X.strokeStyle='#fff';X.stroke();X.restore();UI.t(t,x,y+8+(on?3:0),{s:22,p:800,al:'center',b:0,c:on?'#20143a':'#fff'})},
  // a explicacao aparece so na primeira vez de cada mecanica e volta depois de quatro erros seguidos (as contas moram em Dica)
  ajudaD(p){if(this.robo)return false;if(this.treinoD)return true;return Dica.mostra(p)},
  contaD(p,q){this.ultD=q;if(!this.robo&&!this.treinoD)Dica.conta(p,q)},
  fraseD(p){const m=In.mao,F={postura:{mouse:'O símbolo cortado devolve. Bata com outro tipo.',tecla:'O símbolo cortado devolve. Bata com outro tipo.'},apara:{mouse:'RISQUE a linha branca na hora',tecla:'SETA na direção da linha branca'},contra:{mouse:'Escreva e APARE entre os traços',tecla:'Escreva e APARE entre os traços'},rebate:{mouse:'RISQUE de volta no inimigo',tecla:'SETA para o lado do inimigo'},esquiva:{mouse:'PUXE na direção da seta',tecla:'APERTE a direção da seta'},fios:{mouse:'RISQUE todos os fios de uma vez',tecla:'APERTE a seta de cada fio'},espelho:{mouse:'Siga a linha AO CONTRÁRIO',tecla:'APERTE a direção da linha branca'},abre:{mouse:'RISQUE em cima do inimigo',tecla:'SETA para o lado do inimigo'}}[p]||{};return F[m==='toque'?'mouse':m]||F.mouse},
  dicaD(p,R,c){UI.t(this.fraseD(p),UI.W/2,R?UI.H*.27+62:160+62,{s:R?24:27,p:800,al:'center',max:UI.W-24,c:`rgb(${c})`})},
  // ---------- cartao da primeira vez: o gesto acontece dentro dele, em laço ----------
  licaoUI(R){const L=this.licaoP;if(!L)return;const a=easeOut(Math.min(1,L.k*4)),W=UI.W,H=UI.H,w=Math.min(W-24,R?520:820),h=R?560:366,x=W/2-w/2,y=Math.max(14,H*(R?.44:.47)-h/2)+(1-a)*24,P=L.P,K=L.K,c=COR_DEF[L.p]||P.c,X=UI.x;UI.escurece(.62*a);UI.painel(x,y,w,h,{a,l:`rgb(${c})`,lw:2.6});
    UI.kanji(P.k,x+70,y+66,84,'#ffe2a0');UI.t(K.r,x+70,y+130,{s:23,p:800,al:'center',c:'#ffe2a0',a});UI.kana(K.h+'',x+70,y+154,21,'#fff',a);UI.t(P.n,x+138,y+48,{s:40,f:'g',c:'#fff',a,max:w-160});this.treinoD?UI.texto(P.d,x+138,y+82,w-166,{s:R?22:23,c:COR.txt,a}):UI.texto(this.fraseD(L.p),x+138,y+96,w-166,{s:R?26:29,p:700,c:COR.txt,a});
    const dx=x+18,dy=y+(R?250:184),dw=w-36,dh=R?232:136;X.save();X.globalAlpha=a;X.fillStyle='rgba(5,9,30,.72)';UI.forma(dx,dy,dw,dh,12);X.fill();X.clip();this.demoD(L.p,dx,dy,dw,dh,Math.max(0,L.k-.25));X.restore();
    UI.t('No teclado: '+(P.t||''),x+20,y+h-16,{s:18,c:COR.fraco,a:P.t&&this.treinoD?a:0,max:w-240});if(L.k>.7)UI.t(UI.tecla()+' para continuar',x+w-20,y+h-16,{s:19,al:'right',c:'#ffe9b8',a:.65+.35*Math.sin(UI.T*5)})},
  // teatro do gesto: inimigo a esquerda, heroina a direita. O tempo t corre em laço
  demoD(p,x,y,w,h,t){const X=UI.x,D=2.5,k=t%D,ex=x+w*.17,hx=x+w*.76,cy=y+h*.5,c=COR_DEF[p]||'255,120,140',s=Math.min(84,h*.6),her=Bat.b&&Bat.b.herois.find(q=>q.vivo),ini=Bat.b&&Bat.b.inimigos.find(q=>q.vivo);X.save();X.lineCap='round';
    const cara=(u,cx,yy,o={})=>{if(u)UI.rosto(u.id,cx-s/2,yy-s/2,s,o)};
    if(p==='rebate'){const T=1.25,m=[hx-s*.95,cy],u=k/T;cara(ini,ex,cy);cara(her,hx,cy);X.lineWidth=4;X.strokeStyle=`rgb(${c})`;X.beginPath();X.arc(m[0],m[1],17,0,7);X.stroke();if(u<1){X.globalAlpha=.8;X.beginPath();X.arc(m[0],m[1],17+(1-u)*44,0,7);X.stroke();X.globalAlpha=1}
      const b=u<1?u:Math.max(0,1-(k-T)/.35);if(k<T+.35){X.fillStyle='#fff';X.beginPath();X.arc(lerp(ex+s*.5,m[0],b),cy-Math.sin(b*3.14)*(u<1?h*.3:4),10,0,7);X.fill()}else if(k<T+.8)UI.t('REBATEU',ex,cy-s*.5-6,{s:22,p:800,al:'center',c:`rgb(${c})`});
      const g=clamp((k-T+.08)/.16,0,1),on=k>.35&&k<T+.3;this.fantasma(m[0]-g*120+6,m[1]-g*6+4,on,{c,de:g>0&&k<T+.45?[m[0]+6,m[1]+4]:null})}
    else if(p==='esquiva'){const T=1.3,u=clamp(k/T,0,1),d=k>T-.16?easeOut(clamp((k-T+.16)/.14,0,1))*(k<T+.55?1:Math.max(0,1-(k-T-.55)/.25)):clamp((k-.6)/.5,0,1)*.12,X0=x+w*.45;X.save();X.translate(X0,cy+s*.42);X.scale(1,.34);X.fillStyle='rgba(255,90,100,.3)';X.beginPath();X.arc(0,0,s*.8,0,7);X.fill();X.fillStyle='rgba(255,90,100,.65)';X.beginPath();X.arc(0,0,s*.8*u,0,7);X.fill();X.restore();cara(her,X0+d*s*1.5,cy);this.setaD(X0+s*.95,cy-s*.2,'dir',.5,c);const on=k>.45&&k<T+.4,g=k>T-.16?easeOut(clamp((k-T+.16)/.14,0,1)):clamp((k-.6)/.5,0,1)*.15;this.fantasma(X0+10+g*130,cy+20,on,{c,de:g>.02&&on?[X0+10,cy+20]:null});if(k>T&&k<T+.6)UI.t('DESVIOU',X0,y+28,{s:22,p:800,al:'center',c:`rgb(${c})`})}
    else if(p==='fios'){const g=clamp((k-.7)/.5,0,1),X0=x+w*.5,q=[X0+50,y+14],r=[X0-30,y+h-26],yy=lerp(q[1],r[1],g);for(let i=0;i<3;i++){const ly=y+h*(.26+i*.24);const ct=g>0&&yy>ly;X.lineWidth=7;X.strokeStyle=`rgba(${PADROES.fios.c},${ct?.35:1})`;X.setLineDash([15,7]);if(ct){X.beginPath();X.moveTo(x+w*.12,ly);X.lineTo(X0-40,ly+22);X.moveTo(X0+60,ly+22);X.lineTo(x+w*.88,ly);X.stroke()}else{X.beginPath();X.moveTo(x+w*.12,ly);X.lineTo(x+w*.88,ly);X.stroke()}X.setLineDash([])}this.fantasma(lerp(q[0],r[0],g),yy,k>.5&&k<1.5,{c:PADROES.fios.c,de:g>0&&k<1.7?q:null})}
    else if(p==='postura'){this.demoPostura(x,y,w,h,t,cara,her,ini)}
    else if(p==='contra'){const S=KANJI['火'].s,q=h/112,P=i=>S[i].map(v=>[x+w*.5+v[0]*q*1.15,cy+v[1]*q]),U=[P(0),P(1)],A=U[0][U[0].length-1],B=U[1][0],m=[(A[0]+B[0])/2,(A[1]+B[1])/2],ln=(L,u,c,l)=>{const n=L.length-1,f=clamp(u,0,1)*n;X.lineWidth=l;X.strokeStyle=c;X.beginPath();X.moveTo(...L[0]);for(let i=1;i<=n;i++){if(i<=f)X.lineTo(...L[i]);else{const t=f-(i-1);if(t>0)X.lineTo(lerp(L[i-1][0],L[i][0],t),lerp(L[i-1][1],L[i][1],t));break}}X.stroke();const i=Math.min(n-1,f|0),t=f-i;return[lerp(L[i][0],L[i+1][0],t),lerp(L[i][1],L[i+1][1],t)]};
      for(let i=0;i<4;i++)ln(P(i),1,'rgba(232,242,255,.22)',9);const T=1.15,u0=clamp((k-.3)/.4,0,1),g=clamp((k-T+.12)/.24,0,1),u1=clamp((k-T-.22)/.45,0,1);let e=ln(U[0],u0,'#8cdeff',9);X.setLineDash([8,7]);X.lineWidth=5;X.strokeStyle='#fff';X.beginPath();X.moveTo(...A);X.lineTo(...B);X.stroke();X.setLineDash([]);X.fillStyle='#fff';X.save();X.translate(...m);X.rotate(.785);X.fillRect(-7,-7,14,14);X.restore();
      if(k>.5&&k<T+.03){const v=(T-k)*300;X.lineWidth=11;X.strokeStyle=`rgb(${COR_TRACO.mal})`;X.beginPath();X.moveTo(m[0],Math.max(y-60,m[1]-v-90));X.lineTo(m[0],m[1]-v);X.stroke()}else if(k>=T&&k<T+.6)UI.t('APAROU',m[0]+92,m[1]-16,{s:22,p:800,al:'center',c:'#fff'});if(g>0)e=[lerp(A[0],B[0],g),lerp(A[1],B[1],g)];if(u1>0)e=ln(U[1],u1,'#8cdeff',9);this.fantasma(e[0],e[1],k>.25&&k<T+.8,{c:'140,222,255',de:g>0&&u1<=0?A:null})}
    else{const T=1.2,esp=p==='espelho',mx=x+w*(esp?.7:.5),g=clamp((k-T+.14)/.26,0,1),l=h*.36,A=[mx+16,cy+l],B=[mx-16,cy-l],P=q=>[lerp(A[0],B[0],q),lerp(A[1],B[1],q)];X.setLineDash([9,8]);X.lineWidth=6;X.strokeStyle='#fff';X.beginPath();X.moveTo(...A);X.lineTo(...B);X.stroke();X.setLineDash([]);X.fillStyle='#fff';X.save();X.translate(mx,cy);X.rotate(.785);X.fillRect(-9,-9,18,18);X.restore();
      if(k<T+.04){const b=mx-(T-k)*330;X.lineWidth=13;X.strokeStyle=`rgb(${COR_TRACO.mal})`;X.beginPath();X.moveTo(Math.max(x-40,b-150),cy);X.lineTo(b,cy);X.stroke()}else if(k<T+.7)UI.t('APAROU',mx+90,cy-12,{s:22,p:800,al:'center',c:'#fff'});
      const q=P(g);if(esp){const v=x+w*.5;X.setLineDash([14,9]);X.lineWidth=3;X.strokeStyle='#d8d0ff';X.beginPath();X.moveTo(v,y);X.lineTo(v,y+h);X.stroke();X.setLineDash([]);X.fillStyle='rgba(255,255,255,.6)';X.beginPath();X.arc(q[0],q[1],10,0,7);X.fill();const a0=P(0);this.fantasma(2*v-q[0],q[1],k>.5&&k<T+.4,{c:'200,190,255',de:g>0&&k<T+.5?[2*v-a0[0],a0[1]]:null})}else this.fantasma(q[0],q[1],k>.5&&k<T+.4,{c:COR_DEF.apara,de:g>0&&k<T+.5?P(0):null})}
    X.restore()},
  setaD(x,y,d,z,c,on){const X=UI.x,g=SETA[d];X.save();X.translate(x,y);X.rotate(Math.atan2(g[1],g[0]));X.scale(z,z);X.beginPath();X.moveTo(62,0);X.lineTo(10,-46);X.lineTo(10,-19);X.lineTo(-54,-19);X.lineTo(-54,19);X.lineTo(10,19);X.lineTo(10,46);X.closePath();X.lineJoin='round';X.lineWidth=12;X.strokeStyle='rgba(5,9,30,.85)';X.stroke();X.fillStyle=on?'#fff':`rgb(${c})`;X.fill();X.restore()},
  *ensina(p){const f='pad:'+p;if(this.robo||Jogo.flags[f]&&!this.licaoSim)return;Jogo.flags[f]=1;this.licaoSim=0;if(p==='postura'){Dica.marca(p);Dica.marca('g:O símbolo cortado devolve.')}const P=PADROES[p],K=KANJI[P.k];Som.toca('sino',{vol:.6});this.licaoP={P,K,k:0,p};let t=0;Gesto.limpa();while(1){t+=(yield)||0;this.licaoP.k=t;if(t>.5&&(In.come('ok')||In.ptr.click&&!(In.ptr.click=false)))break;In.ptr.click=false}this.licaoP=null;while(In.ptr.down)yield;Gesto.limpa();yield* espera(.15)},
  // ---------- 返: segure na marca e risque de volta. A hora da a qualidade, o angulo escolhe para onde o tiro vai ----------
  *p_rebate(e,v,d,bateu){const a=d.a,T=a.t,auto=Jogo.cfg.tempo==='auto'||!!this.robo,V=.7,N=T.map((t,i)=>({t,i,q:-1,k:0,al:rnd(90,170)})),st={t:0},c=COR_DEF.rebate,ATR=.04;let parou=false,aj=this.ajudaD('rebate');Gesto.limpa();const M=new Puxao();
    const A=()=>Gfx.projeta(v.px+v.larg*.3,v.cy+v.alt*.12,v.z+.3),B=()=>{const p=this.alvoP(d);return Gfx.projeta(p.x-.75,p.y,p.z+.3)};
    // quem pode receber o tiro de volta, com o angulo visto da marca
    const mira=()=>{const q=B();return this.b.vivos('i').map(u=>{const w=this.v(u);if(!w)return null;const p=Gfx.projeta(w.px,w.cy,w.z),b=Gfx.projeta(w.px+w.larg*.5,w.cy,w.z),dx=p.x-q.x,dy=p.y-q.y,l=Math.hypot(dx,dy)||1;return{u,w,x:p.x,y:p.y,l,g:Math.atan2(dy,dx),tol:Math.max(u===e?.34:.2,Math.atan(Math.abs(b.x-p.x)*.8/l)+.07)}}).filter(Boolean)},dif=(x,y)=>Math.abs(Math.atan2(Math.sin(x-y),Math.cos(x-y)));
    const julga=g=>{const L=mira().sort((x,y)=>dif(g,x.g)-x.tol*.5-(dif(g,y.g)-y.tol*.5)),m=L[0];if(!m)return{r:'errado'};const f=dif(g,m.g);return f<=m.tol?{r:'alvo',m}:f<=1.05?{r:'fora',g}:{r:'errado'}};
    this.jogo={ui:R=>{const X=UI.x,q=B(),pr=N.find(n=>n.q<0);this.tituloP('rebate',R);X.save();X.lineCap='round';
      if(pr&&!parou){const f=pr.t-st.t,u=clamp(1-f/V,0,1),on=f<.13&&f>-.1;
        // leque da mira: um gomo para cada inimigo
        for(const m of mira()){const eu=m.u===e;X.globalAlpha=eu?.95:.55;X.lineWidth=eu?9:6;X.strokeStyle=`rgb(${c})`;X.beginPath();X.arc(q.x,q.y,92,m.g-m.tol,m.g+m.tol);X.stroke();X.globalAlpha=eu?.5:.25;X.lineWidth=3;X.setLineDash([4,12]);X.lineDashOffset=st.t*60;X.beginPath();X.moveTo(q.x+Math.cos(m.g)*100,q.y+Math.sin(m.g)*100);X.lineTo(q.x+Math.cos(m.g)*Math.min(230,m.l*.7),q.y+Math.sin(m.g)*Math.min(230,m.l*.7));X.stroke();X.setLineDash([]);if(eu){X.globalAlpha=.95;const px=q.x+Math.cos(m.g)*112,py=q.y+Math.sin(m.g)*112;X.save();X.translate(px,py);X.rotate(m.g);X.fillStyle=`rgb(${c})`;X.beginPath();X.moveTo(16,0);X.lineTo(-6,-12);X.lineTo(-6,12);X.closePath();X.fill();X.restore()}}
        X.globalAlpha=1;X.lineWidth=5;X.strokeStyle=on?'#fff':`rgb(${c})`;X.fillStyle=on?'rgba(255,255,255,.9)':'rgba(8,14,44,.85)';X.beginPath();X.arc(q.x,q.y,on?25:20,0,7);X.fill();X.stroke();
        // anel que fecha: quando encosta na marca, e a hora
        if(u>0&&f>0){X.lineWidth=4;X.globalAlpha=.4+.6*u;X.beginPath();X.arc(q.x,q.y,22+(1-u)*74,0,7);X.stroke()}
        // a mao da pessoa vira uma linha de mira, a partir da marca
        if(M.g&&M.P.length){const p=M.P[M.P.length-1],dx=p[0]-M.g.x,dy=p[1]-M.g.y,l=Math.hypot(dx,dy);if(l>14){const j=julga(Math.atan2(dy,dx));X.globalAlpha=.9;X.lineWidth=6;X.strokeStyle=j.r==='alvo'?'#fff':j.r==='fora'?`rgba(${c},.7)`:'#ff8a96';X.beginPath();X.moveTo(q.x,q.y);X.lineTo(q.x+dx/l*Math.min(86,l),q.y+dy/l*Math.min(86,l));X.stroke()}}}
      for(const n of N){let x,y,u;const rast=[];if(n.q<0){u=1-(n.t-st.t)/V;if(u<0)continue;const p=A();for(let j=0;j<8;j++){const w=u-j*.03;if(w<0)break;rast.push([lerp(p.x,q.x,w),lerp(p.y,q.y,w)-Math.sin(Math.min(1,w)*Math.PI)*n.al])}}else{n.k+=UI.dt;if(!n.vai)continue;const w=n.k/.26;if(w>=1)continue;for(let j=0;j<8;j++){const z=w-j*.05;if(z<0)break;rast.push([lerp(n.vai[0],n.vai[2],z),lerp(n.vai[1],n.vai[3],z)])}}
        rast.forEach((p,j)=>{X.globalAlpha=(1-j/8)*.85;X.fillStyle=j?n.vai?'rgba(255,236,190,.8)':`rgba(255,120,110,.7)`:'#fff';X.beginPath();X.arc(p[0],p[1],j?17-j*1.7:15,0,7);X.fill()})}
      X.restore();if(M.ink.length>1)this.tinta(M.ink,c,.95,.9);
      if(aj&&pr&&!parou){this.dicaD('rebate',R,c);const f=pr.t-st.t,m=mira().find(m=>m.u===e);if(m&&f<V+.3){const g=clamp((.07-f)/.16,0,1);if(In.mao==='tecla')this.teclinha(q.x,q.y+58,In.zxc?'←':'A',f<.1);else if(!M.g)this.fantasma(q.x+Math.cos(m.g)*g*150,q.y+Math.sin(m.g)*g*150,f<.45,{c,a:.92,de:g>0?[q.x,q.y]:null})}}}};
    this.jogo.info=()=>{const n=N.find(n=>n.q<0),q=B(),m=mira().find(m=>m.u===e);return n&&m&&{p:'rebate',f:n.t-st.t,x:q.x,y:q.y,g:m.g}};
    const fecha=(n,q,j)=>{n.q=q;const p=B(),V3_=this.alvoP(d);this.contaD('rebate',j&&j.r==='alvo'&&q===2||q&&!j?1:0);let txt='ACERTOU';
      if(!q){Som.toca('batida');if(n.cedo)txt='CEDO DEMAIS'}
      else if(j&&j.r==='alvo'&&q===2){txt='REBATEU';const m=j.m;n.vai=[p.x,p.y,m.x,m.y];Som.toca('bandeja',{tom:1.5,varia:0});Som.toca('flecha',{tom:1.5,vol:.7});Bat.para(.05);Gfx.lua(V3_.x-.6,V3_.y,.6,1.3,'ouro',{vx:-4,dur:.3,px:.014,ordem:8});const h=d.alvos.find(h=>h.vivo);if(h){this.v(h).reage(2,.3);Cor.roda((function*(){yield* espera(.24);if(m.u.vivo){m.w.ox=-.3;Bat.mostra(Bat.b.rebate(m.u,h));Gfx.bate(.25);Gfx.faisca(m.w.px,m.w.cy,m.w.z+.3,14,0xffd890)}})())}}
      else if(j&&j.r==='fora'){txt=q===2?'PARA FORA':'DE RASPÃO';n.vai=[p.x,p.y,p.x+Math.cos(j.g)*900,p.y+Math.sin(j.g)*900];Som.toca('bandeja',{tom:.95,vol:.7})}
      else if(j&&j.r==='alvo'){txt='QUASE NA HORA';n.vai=[p.x,p.y,lerp(p.x,j.m.x,.5),p.y-260];Som.toca('bandeja',{tom:.8,vol:.6})}
      else{q=1;txt='SÓ BLOQUEOU';Som.toca('bloqueio')}
      n.q=q;this.selo(q,p.x,p.y,txt);if(bateu(q,q===2?1:q?.5:0))parou=true;aj=aj||this.ajudaD('rebate')};
    v.q(2);let bloq=null;while(N.some(n=>n.q<0)&&!parou){const dt=(yield)||0,t0=st.t;st.t+=dt;for(const n of N)if(t0<n.t-V&&st.t>=n.t-V){v.q(3);Som.toca('flecha',{tom:.8+n.i*.08});Gfx.faisca(v.px+v.larg*.3,v.cy,v.z+.3,6);Cor.roda((function*(){yield* espera(.16);if(!parou)v.q(2)})())}
      const n=N.find(n=>n.q<0);if(!n)break;const f=n.t-st.t;
      if(auto){if(f<=0){const q=this.robo?this.robo.q('df'):1;fecha(n,q,q?{r:'alvo',m:mira().find(m=>m.u===e)}:null)}continue}
      // teclado: precisa da direcao do inimigo; cima ou baixo junto escolhe o alvo. Espaco so bloqueia
      if(In.come('esq')){for(const k of['ok','volta','cima','baixo','dir'])In.come(k);if(f<.42){const L=mira(),s=In.held.cima?-1:In.held.baixo?1:0,eu=L.find(m=>m.u===e)||L[0],o=s?L.filter(m=>(m.y-eu.y)*s>12).sort((a,b)=>Math.abs(a.y-eu.y)-Math.abs(b.y-eu.y))[0]:null;Som.toca('corte',{vol:.45,tom:1.2});const q=this.juiz(f);n.cedo=!q&&f>0;fecha(n,q,{r:'alvo',m:o||eu});continue}}
      else if(['ok','volta','cima','baixo','dir'].map(k=>In.come(k)).some(Boolean)&&f<.42){const q=Math.min(1,this.juiz(f));n.cedo=!q&&f>0;fecha(n,q,{r:'errado'});continue}
      const g=M.le(dt);
      if(g.d>=54&&M.arm&&f<.42){M.usou();bloq=null;Som.toca('corte',{vol:.5,tom:1.25});const q=this.juiz(f+ATR),j=julga(Math.atan2(g.dy,g.dx));n.cedo=!q&&f>0;fecha(n,j.r==='errado'?Math.min(1,q||(f<.3?1:0)):q,j);continue}
      // clique seco: so bloqueia
      if(g.solta&&M.arm&&M.t-g.g.t<.3&&f<.42){const q=Math.min(1,this.juiz(f+(M.t-g.g.t)));n.cedo=!q&&f>0;fecha(n,q,{r:'errado'});continue}
      if(f<-Traco.jan().b1-ATR)fecha(n,M.g&&M.t-M.g.t<.7?1:0,M.g?{r:'errado'}:null)}
    yield* espera(.34)},
  // ---------- 避: segure, incline e puxe. No ultimo instante o tempo para e abre uma brecha ----------
  *p_esquiva(e,v,d,bateu){const a=d.a,T=a.t,auto=Jogo.cfg.tempo==='auto'||!!this.robo,D=Object.keys(SETA),V=.95,N=T.map(t=>({t,q:-1,s:D[Math.random()*4|0],inv:a.inv&&Math.random()<.5}));for(let i=1;i<N.length;i++)if(N[i].s===N[i-1].s)N[i].s=D[(D.indexOf(N[i].s)+1)%4];const st={t:0},c=COR_DEF.esquiva;let parou=false,brecha=0,aj=this.ajudaD('esquiva');Gesto.limpa();const M=new Puxao();
    const op={cima:'baixo',baixo:'cima',esq:'dir',dir:'esq'},certo=n=>n.inv?op[n.s]:n.s,vivos=()=>d.alvos.filter(h=>h.vivo).map(h=>this.v(h));
    this.jogo={ui:R=>{const n=N.find(n=>n.q<0);this.tituloP('esquiva',R);const X=UI.x;if(n&&!parou){const f=n.t-st.t,u=clamp(1-f/V,0,1),on=f<.3;if(u>0){for(const w of vivos()){const p=Gfx.projeta(w.hx,.05,w.hz),r=R?92:120;X.save();X.translate(p.x,p.y);X.scale(1,.36);X.globalAlpha=.85;X.fillStyle='rgba(255,90,100,.22)';X.beginPath();X.arc(0,0,r,0,7);X.fill();X.fillStyle=`rgba(255,90,100,${on?.75:.5})`;X.beginPath();X.arc(0,0,r*u,0,7);X.fill();X.lineWidth=on?10:6;X.strokeStyle=on?'#fff':'rgb(255,110,120)';X.beginPath();X.arc(0,0,r,0,7);X.stroke();X.restore()}
          const p=this.alvoP(d),q=Gfx.projeta(p.x,p.y+.9,p.z),g=SETA[n.s],qx=clamp(q.x,130,UI.W-130),qy=Math.max(215,q.y),cc=n.inv?'200,130,255':c;this.setaD(qx+g[0]*22*u,qy+g[1]*22*u,n.s,(on?1.25:1)*(R?.9:1)*(1+.08*Math.sin(UI.T*16)),cc,on);if(n.inv)UI.t('AO CONTRÁRIO',qx,qy-78,{s:26,p:800,al:'center',c:'#e6c8ff'});
          if(aj){this.dicaD('esquiva',R,c);if(In.mao==='tecla')this.teclinha(qx,qy+72,{cima:In.zxc?'↑':'W',baixo:In.zxc?'↓':'S',esq:In.zxc?'←':'A',dir:In.zxc?'→':'D'}[certo(n)],f<.25);else if(!M.g){const o=SETA[certo(n)],z=f<.22?easeOut(clamp((.22-f)/.14,0,1)):clamp((.7-f)/.4,0,1)*.14,bx=qx-o[0]*70+8,by=qy+70-o[1]*50;this.fantasma(bx+o[0]*z*130,by+o[1]*z*130,f<.72,{c,a:.92,de:z>.02?[bx,by]:null})}}}}
        if(M.ink.length>1)this.tinta(M.ink,c,.95,.9)}};
    this.jogo.info=()=>{const n=N.find(n=>n.q<0);return n&&{p:'esquiva',f:n.t-st.t,s:certo(n)}};
    const fecha=(n,q,s,f)=>{n.q=q;const p=this.alvoP(d),z=Gfx.projeta(p.x,p.y,p.z),mestre=q===2&&f<=.3;this.contaD('esquiva',q===2?1:0);this.selo(q,z.x,z.y,mestre?'NO ÚLTIMO INSTANTE':q===2?'DESVIOU':q?'SAIU CEDO':s?'LADO ERRADO':'PEGOU');const g=s&&SETA[s];
      if(g&&q){Som.toca('vento',{tom:1.9,vol:.7,varia:0});Som.toca('passo');for(const w of vivos()){const x=w.x,zz=w.z;this.rastro(w);Cor.roda((function*(){yield* anima(.1,k=>{w.x=lerp(x,w.hx+g[0]*1.25,k);w.z=lerp(zz,w.hz+g[1]*1.35,k)},easeOut);yield* espera(mestre?.3:.16);const x1=w.x,z1=w.z;yield* anima(.18,k=>{w.x=lerp(x1,w.hx,k);w.z=lerp(z1,w.hz,k)});w.x=w.hx;w.z=w.hz})())}}
      if(mestre){brecha++;Som.toca('estrela',{tom:1.6,vol:.6});Bat.para(.09);Gfx.u.flash.value.set(.6,1,.85,.35);Cor.roda(anima(.3,k=>{Gfx.u.flash.value.w=.35*(1-k);Gfx.u.sat.value=lerp(.45,1.08,k)}))}
      Cor.roda((function*(){yield* espera(Math.max(0,f*.6));Gfx.onda(p.x,.1,p.z,{chao:1,r:3,cor:0xff7a6a,dur:.4});Gfx.bate(q?.2:.45);Som.toca(q?'impacto':'pancada',{vol:q?.4:.9});for(let i=0;i<16;i++)Gfx.p({x:p.x+rnd(-1,1),y:.1,z:p.z+rnd(-.4,.6),vx:rnd(-3,3),vy:rnd(1,5),g:9,s:rnd(.12,.3),cor:0xffa070,vida:.6})})());if(bateu(q,q===2?1:q?.5:0))parou=true;Cor.roda((function*(){yield* espera(.2);if(!parou&&N.some(m=>m.q<0))v.q(2)})())};
    let volta=1;while(N.some(n=>n.q<0)&&!parou){const dt=(yield)||0;st.t+=dt;const n=N.find(n=>n.q<0),f=n.t-st.t;if(f>.3&&f-dt<=.3)v.q(3);
      if(auto){if(f<=.1){const q=this.robo?this.robo.q('df'):1;fecha(n,q,certo(n),f<=.1&&q===2&&Math.random()<.4?.1:.5)}continue}
      let s=null;for(const k in SETA)if(In.come(k))s=k;In.come('ok');In.come('volta');const g=M.le(dt);
      // o corpo inclina junto com a mao
      if(M.g&&M.arm){const lx=clamp((g.tx||0)/150,-1,1)*.34,lz=clamp((g.ty||0)/150,-1,1)*.34;for(const w of vivos()){w.x=lerp(w.x,w.hx+lx,.4);w.z=lerp(w.z,w.hz+lz,.4)}volta=0}else if(!volta){let k=1;for(const w of vivos()){w.x=lerp(w.x,w.hx,.3);w.z=lerp(w.z,w.hz,.3);if(Math.abs(w.x-w.hx)>.01)k=0}volta=k}
      if(!s&&M.g&&M.arm&&(g.d>=50||Math.hypot(g.tx,g.ty)>=120)){const x=g.d>=50?g.dx:g.tx,y=g.d>=50?g.dy:g.ty;s=Math.abs(x)>Math.abs(y)?x>0?'dir':'esq':y>0?'baixo':'cima';if(f<V)M.usou();else s=null}
      if(s&&f<V){const ok=s===certo(n);fecha(n,ok?f<=.62?2:1:0,s,f)}else if(f<-.09)fecha(n,0,null,0)}
    if(brecha&&e.vivo&&!e.congelado&&!this.b.estado()){const h=d.alvos.find(h=>h.vivo);if(h)yield* this.brecha(e,v,h)}yield* espera(.3)},
  // brecha depois do desvio perfeito: um instante lento para riscar em cima do inimigo
  *brecha(e,v,h){const lim=1.15,auto=Jogo.cfg.tempo==='auto'||!!this.robo,st={t:0,ok:0},c=COR_DEF.esquiva,M=new Puxao();Gesto.limpa();Som.abafa(true);Som.toca('sino',{tom:1.7,vol:.6});v.q(4%v.s.A.cols||1);this.camEm(v,{d:12.2,k:.5});const w=this.v(h);this.banner=null;
    const ajB=this.ajudaD('abre');this.jogo={ui:R=>{const X=UI.x,p=Gfx.projeta(v.px,v.cy,v.z),u=clamp(st.t/lim,0,1),r=70+10*Math.sin(UI.T*12);UI.escurece(.22);UI.t('BRECHA!',UI.W/2,R?UI.H*.27+20:128,{s:54,f:'g',al:'center',c:`rgb(${c})`});if(ajB)UI.t(this.fraseD('abre'),UI.W/2,R?UI.H*.27+58:166,{s:R?23:26,p:800,al:'center',c:'#fff',max:UI.W-24});X.save();X.lineCap='round';X.lineWidth=7;X.strokeStyle=`rgb(${c})`;X.beginPath();X.arc(p.x,p.y,r,-1.57,-1.57+6.283*(1-u));X.stroke();X.lineWidth=5;X.setLineDash([12,10]);X.lineDashOffset=-st.t*90;X.beginPath();X.moveTo(p.x+90,p.y-56);X.lineTo(p.x-90,p.y+56);X.stroke();X.restore();if(this.ajudaD('abre')&&In.mao!=='tecla'&&!M.g){const g=clamp((st.t%.8)/.35,0,1);this.fantasma(p.x+90-180*g,p.y-56+112*g,true,{c,de:[p.x+90,p.y-56]})}if(M.ink.length>1)this.tinta(M.ink,c,1,1)}};
    this.jogo.info=()=>{const p=Gfx.projeta(v.px,v.cy,v.z);return{p:'brecha',t:st.t,x:p.x,y:p.y}};
    while(st.t<lim&&!st.ok){const dt=(yield)||0;st.t+=dt;Gfx.u.sat.value=.55;if(auto){if(st.t>.3)st.ok=1;continue}if(In.come('esq'))st.ok=1;for(const k of['ok','volta','cima','baixo','dir'])In.come(k);const g=M.le(dt);if(g.d>=70){const p=Gfx.projeta(v.px,v.cy,v.z);if(Math.hypot((g.x-g.dx/2)-p.x,(g.y-g.dy/2)-p.y)<Math.max(150,v.alt*60))st.ok=1}}
    this.jogo=null;Som.abafa(false);Gfx.u.sat.value=1.08;if(!st.ok&&!this.robo&&!this.treinoD)Dica.conta('abre',0);if(st.ok){this.contaD('abre',1);const x0=w.x;w.q(1);yield* anima(.12,k=>{w.x=lerp(x0,v.px+v.larg*.5+.7,k)},easeOut);w.q(2);Som.toca('corte');Som.toca('impacto',{vol:.6});Gfx.talho(v.px,v.cy,v.z+.4,2.6,-32,'gelo',{dur:.35,px:.015,esp:.12});Gfx.bate(.35);this.mostra(this.b.rebate(e,h));yield* espera(.22);yield* anima(.2,k=>{w.x=lerp(v.px+v.larg*.5+.7,w.hx,k)});w.x=w.hx;w.q(0)}this.camBase()},
});
// ---------- fantasma nas outras defesas e no desenho ----------
{const r0=Bat.riscosUI,t0=Bat.tracoUI,c0=Bat.corta,q0=Bat.traca;
  Bat.traca=function*(g,...r){const D=yield* q0.call(this,g,...r);if(D&&!this.robo&&!this.treinoD&&!D.dicaK&&GOLPES[g])Dica.conta('traco',D.total>=.35);return D};
  Bat.corta=function*(P,f){const p=P.esp?'espelho':'apara',st={h:[]};const r=yield* c0.call(this,P,(i,q,n)=>{st.h.push(q);return f(i,q,n)});if(st.h.length)this.contaD(p,this.treinoD?st.h.every(q=>q===2)?1:0:st.h.some(q=>q)?1:0);return r};
  Bat.riscosUI=function(dt){r0.call(this,dt);const D=this.riscos;if(!D||D.fim)return;const p=D.esp?'espelho':'apara';if(!this.ajudaD(p))return;const L=D.N.filter(n=>n.q<0),n=L[0];if(!n)return;const f=n.T-D.t,m=D.N.length>1,c=D.esp?'200,190,255':COR_DEF.apara;if(D.esp)this.dicaD('espelho',UI.retrato,c);if(In.mao==='tecla'){if(f<.8)this.teclinha(n.x+58,n.y,In.zxc?(n.dy<0?'↑':'↓'):n.dy<0?'W':'S',f<.08);return}if(In.ptr.down)return;let x,y,on=f<.55,de=null;const g=m&&Traco.guia(D.N,D.t);if(g){[x,y]=g;on=true;de=[x-Math.cos(g[2])*Math.min(g[3],70),y-Math.sin(g[2])*Math.min(g[3],70)]}else{const k=m?0:clamp((.12-f)/.24,0,1);x=lerp(n.p[0],n.z[0],k);y=lerp(n.p[1],n.z[1],k);if(k>0)de=[n.p[0],n.p[1]]}const M=q=>D.esp?2*D.esp-q:q;this.fantasma(M(x),y,on,{c,a:.92,de:de&&[M(de[0]),de[1]]})};
  Bat.tracoUI=function(dt){t0.call(this,dt);const D=this.desenho;if(!D||D.esc||D.fase!=='traca'||D.s||this.robo||In.mao==='tecla')return;const S=D.N[0];if(S.tocou||In.ptr.down||!this.ajudaD(D.dicaK||'traco'))return;const k=(D.vis%1.7)/1.7,N=S.P.length-1,i=Math.round(N*clamp((k-.2)/.6,0,1)),p=S.P[i],q=S.P[Math.max(0,i-9)];this.fantasma(p[0],p[1],k>.12&&k<.86,{c:D.cor,a:.92,de:i?q:null})};
  for(const p of['fios']){const f0=Bat['p_'+p];Bat['p_'+p]=function*(e,v,d,bateu){let Q=0;const aj=this.ajudaD(p),g=f0.call(this,e,v,d,(q,n,x)=>{Q=q;return bateu(q,n,x)});let r=g.next(),j=null;const t0=UI.T;while(!r.done){if(aj&&this.jogo&&this.jogo!==j){j=this.jogo;const u0=j.ui;j.ui=R=>{u0(R);if(this.desenho&&this.desenho.fase==='traca')return;this.dicaD(p,R,PADROES[p].c);if(j.fant&&In.mao!=='tecla')j.fant(R)}}const x=yield r.value;r=g.next(x)}this.contaD(p,Q);return r.value}}
}
