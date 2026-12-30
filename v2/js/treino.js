// Treino das defesas na fogueira: cada uma, quantas vezes quiser, sem perder vida, com o gesto sempre a mostra.
PADROES.apara={k:'止',n:'Apare',d:'O golpe vem como um risco vermelho. Segure o botão e risque por cima da linha branca quando a ponta chegar no losango. Vários golpes: não solte, siga a linha até o fim.',t:'seta ou WASD na direção da linha branca. Z ou Espaço só bloqueia.',c:'140,222,255'};
const TREINOS=[['apara','Aparar'],['rebate','Rebater'],['esquiva','Desviar'],['fios','Cortar os fios'],['silencio','Silêncio'],['contra','Escrever e aparar'],['espelho','Espelho']];
INIMIGOS.parceiro=Object.assign({},INIMIGOS.portao,{nome:'Parceiro de treino',hp:99999,atk:0,def:0,escudoC:0,gelo:0,xp:0,dica:null,at:[A('Golpe de treino',0,[1])]});
const GOLPE_T={apara:[A('Um golpe',0,[1]),A('Três seguidos',0,[.8,1.2,1.65]),A('Cinco seguidos',0,[.8,1.15,1.5,1.85,2.2])],rebate:[AP('rebate','Um tiro',0,[1.2]),AP('rebate','Dois tiros',0,[1.1,1.75])],esquiva:[AP('esquiva','Uma pancada',0,[1.25]),AP('esquiva','Duas pancadas',0,[1.2,1.95])],fios:[AP('fios','Três fios',0,[2.2],{n:3}),AP('fios','Cinco fios',0,[1.9],{n:5})],silencio:[AP('silencio','Uivo',0,[2.4])],contra:[AP('contra','Um corte entre os traços',0,[1],{k:'火',tema:'brasa'}),AP('contra','Escrita com pressa',0,[1],{k:'風',g:2,i:[1,2],tema:'petala'})],espelho:[AP('espelho','Atrás do vidro',0,[1.1]),AP('espelho','Dois no vidro',0,[1,1.6])]};
Object.assign(Hist,{
  *treinar(p){const M=Campo.id,P=[Campo.eu.x,Campo.eu.z],guarda=JSON.stringify([Jogo.membros,Jogo.itens,Jogo.branca,Jogo.negra]);yield* this.fade(1,.25);Campo.on=false;this.preto=0;
    yield* Bat.lutar({lista:[p==='rebate'?['parceiro','parceiro']:['parceiro'],1],palco:MAPAS[M].palco||'cais',musica:'vila',abre:function*(){},treino:function*(B){
      const T=B.treinoD={p,certo:0,seg:0,mais:0,n:0,fim:0};B.licaoSim=1;const L=GOLPE_T[p],b=B.b,e=b.inimigos[0],v=B.v(e);yield* espera(.4);
      if(p==='apara')yield* B.ensina('apara');
      while(!T.fim){const a=Object.assign({},L[T.n%L.length]),h=b.herois[0],d={a,alvos:[h]};b.herois.forEach(h=>{h.hp=h.hpMax;h.vivo=true});b.inimigos.forEach(q=>{q.hp=q.hpMax});B.ultD=0;const r0=b.recebe;b.recebe=function(e,a,h,q){return q===2?[{t:'aparou',u:h,de:e}]:[]};
        try{B.camBase();if(p==='apara'||p==='espelho'){if(p==='espelho')yield* B.ensina('espelho');yield* B.investe(e,v,[d],0,1)}else yield* B.padrao(e,v,d,0,1)}finally{b.recebe=r0}
        T.n++;if(B.ultD){T.certo++;T.seg++;T.mais=Math.max(T.mais,T.seg)}else T.seg=0;let t=0;B.camBase();while(t<.75&&!T.fim)t+=(yield)||0}
      B.treinoD=null;B.on=false;B.fecha();return'treino'}});
    const q=JSON.parse(guarda);Jogo.membros=q[0];Jogo.itens=q[1];Jogo.branca=q[2];Jogo.negra=q[3];Gfx.u.escuro.value=0;this.preto=1;Campo.abre(M,P);Campo.nomeT=9;yield* this.fade(0,.3)},
});
{const f0=Hist.fogueira;Hist.fogueira=function*(e){yield* f0.call(this,e);while(this.treinoP){const p=this.treinoP;this.treinoP=null;yield* this.treinar(p);const n=Campo.ents.filter(q=>q.t==='fogo').sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z))[0];if(!n)return;this.abaFogo='treino';yield* f0.call(this,n)}};
const s0=Bat.selosUI;Bat.selosUI=function(dt){s0.call(this,dt);const T=this.treinoD;if(!T||this.licaoP)return;const R=UI.retrato,w=R?150:180,x=UI.W-w-16,y=16,X=UI.x;UI.painel(x,y,w,46,{l:COR.ouro});UI.t('Parar o treino',x+w/2,y+31,{s:R?20:22,p:800,al:'center',max:w-14});UI.t(T.seg?`${T.seg} em seguida`:'Do começo',18,42,{s:30,p:800,c:T.seg>2?'#ffe2a0':'#fff'});UI.t(`Melhor: ${T.mais}   Certas: ${T.certo} de ${T.n}`,18,68,{s:20,p:700,c:COR.fraco});
  if(In.hit.esc||In.ptr.down&&In.ptr.x>x&&In.ptr.y<y+46){T.fim=1}}}
