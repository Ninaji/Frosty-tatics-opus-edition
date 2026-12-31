// Ecos sem Fim: os oito lugares da jornada, um depois do outro. Duas lutas comuns, uma de tres, o elite e o chefe com o especial filmado.
const ECO9=[
  {l:'Docas de Velaryn',nv:2,p:['cais','cais','armazem'],F:['arpao','besta','portao'],E:'corrente',C:['garras','garras'],ar:['pei1','luv2','cap2','esp2']},
  {l:'Esgoto de Velaryn',nv:4,p:['esgoto','esgoto','toca'],F:['kobold','koboldR','frasco','cria'],E:'ralo',C:['dragaoB','dragaoB'],ar:['cap2','pei2','luv2','esp3']},
  {l:'Montes Dorskal',nv:6,p:['montanha','montanha','montanha'],F:['lobo','harpia','cinzelE','troll'],E:'yeti',C:['lobogB','colossoD'],ar:['cap3','pei3','luv3','esp4','ferradura']},
  {l:'Deserto das Nagas',nv:8,p:['deserto','templo','templo'],F:['naga','cascaviva','basilisco'],E:'idoloS',C:['gran2','gran2'],ar:['cap4','pei4','luv4','esp5','tiara']},
  {l:'Nexovar',nv:9,p:['nexovar','conves','conves'],F:['mosq','bomb','capitao'],E:'rex',C:['sera2','sera2'],ar:['cap5','pei5','luv5','esp6','laco']},
  {l:'Vaurin',nv:10,p:['vaurin','vaurin','vaurin'],F:['legionario','lamina','fada','olho'],E:'olhoE',C:['arautoN','vorthB'],ar:['cap6','pei6','luv6','oculos','capa']},
  {l:'Tsunari',nv:11,p:['tsunari','tatame','tatame'],F:['kappa','kensei','oni'],E:'gasha',C:['tamamo','aureli'],ar:['cap7','pei7','luv7','esp7','avental']},
  {l:'Castelo da Aurora',nv:12,p:['jardim','galeria','galeria'],F:['apagado','efigie','serafim'],E:'heroi',C:['nyxC','vaelC'],ar:['cap8','pei8','luv8','eterna']},
];
Object.assign(Ecos,{
  onde(n){const t=Math.floor((n-1)/5);return{T:ECO9[t%8],i:(n-1)%5,v:Math.floor(t/8)}},
  sorteia(n){const{T,i,v}=this.onde(n),nv=v?12+v*3:T.nv+(i>2?1:0),L=[],poe=(id,k)=>L.push(this.adj(Object.assign({},INIMIGOS[id]),k,id));
    if(i===4)poe(T.C[v%2],v?1:0);else if(i===3)poe(T.E,v?1:0);else{const q=i===2?3:2,F=T.F.slice();let a=v+(i>0?1:0);for(let j=0;j<q;j++){const k=j===0&&F.length>2?Math.random()*(F.length-1)|0:Math.random()*F.length|0,u=a>0?1:0;a-=u;poe(F[k],u);if(F.length>2)F.splice(k,1)}}
    // da segunda volta em diante todos chegam a forca do castelo, e um pouco mais a cada volta
    if(v)for(const d of L){const B=INIMIGOS[d.idBase],c=i===4?[31,1050]:i===3?[28,420]:[25,135];d.atk*=Math.max(1,c[0]/B.atk)*(1+.15*v+.06*v*v);d.hp*=Math.max(1,c[1]/B.hp)*(1+.3*v+.06*v*v)}
    return{L,nv,palco:T.p[i===4?2:i>1?1:0]}},
  *roda(){
    const grava=Jogo.grava;Jogo.novo();Jogo.grava=()=>{};Jogo.entra('claudia');Jogo.entra('baleia');Jogo.xp=NIVEL_XP[3];Jogo.flags.lutas=9;Jogo.flags.dicaGlifo=Jogo.flags.fB=1;Jogo.flags.dicaArma=1;if(Plat.get('zerou'))Jogo.flags.luz=1;else{Jogo.armas=['esp1'];Jogo.vesteTudo()}Jogo.auto();this.n=1;const rec=(Plat.get('ecos')||{}).rec||0;Hist.roda=true;
    yield* Hist.narra('Os oito lugares da jornada, um depois do outro.\nDepois de cada vitória, escolha um prêmio.',{d:4});
    while(1){const S=this.sorteia(this.n),W=this.onde(this.n),novo=W.i===0;Hist.preto=0;Gfx.u.escuro.value=0;Bat.sub='Eco '+this.n;
      const r=yield* Bat.lutar({luta:'eco',lista:[S.L,S.nv],nivel:S.nv,palco:S.palco,musica:W.i===4?'chefe':'luta',xp:22+Math.round(this.n*2.6),emboscada:false,abre:function*(B){B.titulo={t:novo?W.T.l:'Eco '+Ecos.n,k:0};B.camBase();yield* anima(novo?1.6:1.2,k=>{B.titulo.k=k},x=>x);B.titulo=null;const a=S.L.filter(d=>d.nome!==INIMIGOS[d.idBase].nome).map(d=>d.nome);if(a.length)B.aviso(a.join(', '),COR.sombra,2.4)}});Gfx.u.escuro.value=0;
      if(r==='derrota'){const m=this.n-1;Plat.set('ecos',{rec:Math.max(rec,m)});Gfx.limpa();Hist.preto=1;this.fim={m,rec:Math.max(rec,m),novo:m>rec};let k=0;while(1){k+=(yield)||0;if(Bat.robo&&!Bat.robo.mao||k>.8&&(In.come('ok')||In.ptr.click&&!(In.ptr.click=false)))break}this.fim=null;break}
      yield* this.premio();this.n++}
    Jogo.grava=grava;Hist.preto=0;Titulo.abre()},
  *encaixa(r){if(Bat.robo&&!Bat.robo.mao){Jogo.auto();return}Menu.ri=0;this.men=1;while(this.men)yield},
  // um glifo, uma peca do lugar e um cuidado; depois do chefe, so pecas
  *premio(){const W=this.onde(this.n),mis=L=>L.map(a=>[Math.random(),a]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),gl=mis(Object.keys(RUNAS).filter(r=>!Jogo.aceso(r))),ar=mis(W.T.ar.filter(a=>!Jogo.armas.includes(a)&&(ARMAS[a].preco||W.i===4||W.v)&&!(Jogo.flags.luz&&ARMAS[a].l==='arma'))),O=[];
    const glifo=()=>{const r=gl.pop();if(r)O.push({t:'Glifo: '+RUNAS[r].nome,d:RUNAS[r].desc,f:()=>{Jogo.runas.push(r)},r})},peca=()=>{const a=ar.pop();if(a)O.push({t:ARMAS[a].nome,d:'',arma:a,f:()=>{}})};
    const G=mis([{t:'Fio novo',d:'Forja +1 para o grupo todo.',f:()=>Jogo.membros.forEach(m=>m.forja++)},{t:'Descanso',d:'Vida cheia e frascos cheios.',f:()=>Jogo.descansa()},{t:'Bolsa maior',d:'+1 Frasco de Seiva e +1 Brasa, agora e sempre.',f:()=>{Jogo.max_.pocao++;Jogo.max_.brasa++;Jogo.itens.pocao++;Jogo.itens.brasa++}}]);
    if(W.i===4){peca();peca();peca();Jogo.descansa()}else{peca();glifo()}while(O.length<3)O.push(G.pop());
    this.op={O,r:null};UI.foco.premio='x0';if(Bat.robo&&!Bat.robo.mao)this.op.r=Math.random()*3|0;Gfx.limpa();Hist.preto=1;while(this.op.r==null)yield;const e=O[this.op.r];this.op=null;Som.toca('ganha');e.f();if(e.arma){this.ach=1;yield* Hist.achou(e.arma);this.ach=0}if(e.r||Jogo.podeAcender())yield* this.encaixa(e.r)},
});
{const u0=Ecos.ui;Ecos.ui=function(){if(this.ach){this.fundo();return}if(!this.op||this.men)return u0.call(this);const W=UI.W,H=UI.H,R=UI.retrato,D=this.onde(this.n+1);UI.camada('premio');this.fundo();UI.t('Escolha um prêmio',W/2,H*.2,{s:R?46:60,f:'g',al:'center',max:W-30});UI.t(trad('Próximo: eco '+(this.n+1))+', '+trad(D.i===4?'o chefe':D.T.l),W/2,H*.2+36,{s:23,al:'center',c:D.i===4?COR.ouro:COR.fraco,cru:1});
  const w=R?W-60:320,h=R?138:230,n=this.op.O.length;this.op.O.forEach((o,i)=>{const x=R?30:W/2-(n*w+(n-1)*22)/2+i*(w+22),y=R?H*.3+i*(h+16):H*.36,ac=UI.area('x'+i,x,y,w,h),f=UI.focado('x'+i);UI.painel(x,y-(f?8:0),w,h,{l:f?COR.ouro:undefined,lw:f?3:1.5,c0:f?'rgba(60,88,170,.95)':undefined});
    if(o.arma){const A=ARMAS[o.arma],s=R?72:84,xt=R?x+110:x+24;UI.arma(o.arma,R?x+22:x+w-s-20,R?y+30:y+h-s-18,s);UI.t(o.t,xt,y+44,{s:26,p:800,max:w-(xt-x)-20});UI.t(trad(LUG_F[A.l])+(A.so?', '+trad('só para '+HEROES[A.so].nome):''),xt,y+70,{s:18,c:COR.fraco,cru:1});somaTxt(A.b).forEach(([t,c],j)=>UI.t(t,R?xt+(j%2)*150:xt,R?y+98+(j/2|0)*26:y+104+j*28,{s:22,p:800,c,cru:1}))}
    else{UI.t(o.t,x+24,y+48,{s:28,p:800,max:w-44});UI.texto(o.d,x+24,y+84,w-48,{s:22,c:COR.fraco})}if(ac)this.op.r=i})}}
// depois do fim, o canto da tela diz o que ainda ha para fazer
{const resta=()=>{const L=['cg1a','cg1b','cg1c','cg2a','cg2b','cg2c',...CACADAS.map(q=>q.id)].some(k=>!Jogo.flags[k]);return L?'Jornada completa. O quadro da guilda ainda tem caçadas':'Jornada completa. Ecos sem Fim espera no título'};
for(const id of['guilda','velaryn']){const M=MAPAS[id],o0=M.obj;M.obj=function(){return Jogo.flags.fim?resta():o0?o0.call(this):null}}}
