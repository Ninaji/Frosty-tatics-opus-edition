// Palco em movimento: a camera corre junto com quem esta em cena e o cenario passa em camadas. O fundo anda devagar e se repete espelhado,
// os objetos do lugar passam no meio e o chao corre inteiro.
// Fica longe do palco de verdade (DX); quem entra soma DX na posicao. Uso: const C=new Corrida(id); C.entra(); C.anda(d) a cada passo; C.sai(); C.some().
const PASSA={
  cais:(M,i,x)=>i%3===0?Cena.poste(M,x,-4.6,{flip:i%2}):i%3===1?Cena.mastro3(M,x,-7,5.8):(Cena.caixote(M,x,0,-4.9,1),Cena.caixote(M,x+1,0,-5.2,.84),Cena.barril(M,x-.9,-4.6,1)),
  esgoto:(M,i,x)=>i%4===3?Cena.barril(M,x,-4.4,1.1):Cena.pilar3(M,x,-5-(i%2)*1.6,5.2,{t:'t_tijolo',r:.5,cor:0xa8c0a0}),
  montanha:(M,i,x)=>i%5===4?Cena.planta(M,'r',x,0,-4.6,{e:1.3}):Cena.planta(M,i%3===2?'t':'T',x,0,-4.8-(i%3)*1.5,{e:1.3}),
  deserto:(M,i,x)=>i%3===0?Cena.planta(M,'y',x,0,-4.8,{e:1.25}):i%3===1?Cena.pilar3(M,x,-5.6,4,{q:i%2?.6:0,r:.42}):Cena.costela3(M,x,-5.4,3,1),
  nexovar:(M,i,x)=>i%2?Cena.poste(M,x,-4.6,{flip:i%4===1}):(Cena.pilar3(M,x,-6,5,{t:'t_latao',r:.4,anel:1}),Cena.barril(M,x+1.4,-4.8,1.1)),
  conves:(M,i,x)=>i%2?Cena.mastro3(M,x,-5.4,6.4):(Cena.caixote(M,x,0,-4.7,1.05),Cena.barril(M,x+1.2,-4.6,1.1)),
  tsunari:(M,i,x)=>i%4===1?Cena.torii3(M,x,-5.6,4.2):i%4===3?Cena.lanternaP(M,x,-4.3,2.1):Cena.planta(M,'M',x,0,-5-(i%2),{e:1.2}),
  tatame:(M,i,x)=>i%2?Cena.lanternaP(M,x,-4.4,2.1):Cena.pilar3(M,x,-5.4,5,{t:'t_tabua',r:.26}),
  bosque:(M,i,x)=>Cena.planta(M,i%4===3?'b':'M',x,0,-4.8-(i%3)*1.2,{e:1.25}),
  neve:(M,i,x)=>i%4===2?Cena.poste(M,x,-4.4,{neve:1}):Cena.planta(M,'T',x,0,-4.8-(i%3)*1.4,{e:1.25}),
  vaurin:(M,i,x)=>Cena.pilar3(M,x,-4.8-(i%2)*1.3,4.4,{t:'t_calcada',q:i%3===2?.5:0,cor:0x90c8c0,r:.42}),
};
class Corrida{
  constructor(id,o={}){const P=PALCOS[id],S=Gfx.scene,DX=this.DX=400,L=this.L=o.comp||230,n0=S.children.length,nA=Gfx.anim.length,nL=Cena.luzes.length,ml=Cena.ml,A=UI.retrato?52:34,x0=30-L;this.d=0;this.G=new THREE.Group();
    const f=PASSA[id]||((M,i,x)=>Cena.pilar3(M,x,-5-(i%2)*1.4,4.8,{t:P.chao.b,r:.4,cor:P.chao.cor})),M=new Malha();Cena.ml=null;const seco=Cena.seco;Cena.seco=!P.arv;
    Cena.chao(x0,-22,L,A,P.chao,(x,z)=>({b:Math.max(0,1-Math.abs(z-Math.sin(x*.35)*.8)/2.6)*.8,v:P.vazio?clamp(Math.max(z-4.5-hash(Math.round(x*.8),2)*1.1,-z-7.4-hash(Math.round(x*.7),4)*1.6)*2.5+.5,0,1):0}),P.vazio?2:1);if(P.vazio){const w=S.children.length;Cena.estrelas(x0,-24,L,60,-4);S.children.slice(w).forEach(m=>m.position.x+=0)}
    for(let i=0,x=20;x>x0+12;i++){f(M,i,x+hash(i,3)*1.6-.8);x-=5.4+hash(i,9)*1.8}M.poe();
    Cena.seco=seco;Cena.ml=ml;for(const m of S.children.slice(n0))this.G.add(m);S.add(this.G);Gfx.anim.length=nA;Cena.luzes.length=nL;
    const T=this.T=Gfx.tex(P.ceu).clone();T.wrapS=THREE.MirroredRepeatWrapping;T.repeat.set(2,1);T.needsUpdate=true;this.c=new THREE.Mesh(new THREE.PlaneGeometry(128,24),new THREE.MeshBasicMaterial({map:T,fog:false,depthWrite:false}));this.c.position.set(DX+(P.ceuX||0),P.ceuY||6.1,-27);this.c.renderOrder=-5;S.add(this.c);this.anda(0)}
  anda(d){this.d=d;this.G.position.x=this.DX+d;this.T.offset.x=-.5-d*.0021}
  entra(){Gfx.c.x+=this.DX;Gfx.g.x+=this.DX;this.dentro=1}
  sai(){if(!this.dentro)return;Gfx.c.x-=this.DX;Gfx.g.x-=this.DX;this.dentro=0}
  // a camera pedida em coordenadas do palco
  cam(){if(this.dentro)Gfx.g.x+=this.DX}
  // riscos de velocidade
  vento(n=3,v=26){const c=Gfx.c;for(let i=0;i<n;i++)Gfx.p({x:c.x+rnd(-8,4),y:rnd(.2,4.6),z:rnd(-2.4,2.6),vx:v,s:rnd(.4,.9),s1:.3,cor:0xffffff,a:.6,vida:.2,tipo:'risco',est:.06})}
  some(){this.sai();Gfx.scene.remove(this.G,this.c);const g=new Set();this.G.traverse(m=>{if(m.geometry&&!m.geometry.fixa&&m.geometry!==Cena.gS&&!g.has(m.geometry)){g.add(m.geometry);if(!(m.geometry instanceof THREE.LatheGeometry))m.geometry.dispose()}});this.c.geometry.dispose();this.c.material.dispose();this.T.dispose()}
}
