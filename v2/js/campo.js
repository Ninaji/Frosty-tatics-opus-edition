// Exploracao: mapa em grade, heroina, seguidores, inimigos visiveis, interacoes.
const LUZES={
  sopro:{fundo:0x2a4274,neb:0x34508a,ceu:0xa4bcf4,chao:0x3a4678,amb:.72,sol:0xffdcb8,solF:.5,dir:[-6,12,5],n0:19,n1:34,tinta:[1,1,1.04],sombra:[.01,.015,.05]},
  vila:{fundo:0x2c2c5c,neb:0x3a3468,ceu:0xb0b0ec,chao:0x4a3c60,amb:.66,sol:0xffc89a,solF:.5,dir:[7,11,5],n0:20,n1:36,tinta:[1.03,1,1.02],sombra:[.02,.01,.05]},
  aurora:{fundo:0xe8a878,neb:0xf0b890,ceu:0xf4d0c4,chao:0x7a5c78,amb:.6,sol:0xffd0a0,solF:.42,dir:[-8,9,5],n0:22,n1:42,tinta:[1.03,1,.97],sombra:[.03,.01,.03]},
  bosque:{fundo:0x3a1f50,neb:0x4a2860,ceu:0xe0b8e0,chao:0x4a2a60,amb:.86,sol:0xffc890,solF:.7,dir:[-7,11,5],n0:18,n1:34,tinta:[1.02,1,1],sombra:[.03,0,.05]},
  vaurin:{fundo:0x0f3f4c,neb:0x16505c,ceu:0xa0e8dc,chao:0x20405c,amb:.74,sol:0xd8fff0,solF:.5,dir:[4,12,5],n0:18,n1:33,tinta:[.98,1.02,1.02],sombra:[0,.03,.05]},
  trono:{fundo:0x2a1c4c,neb:0x4a3468,ceu:0xffe6c0,chao:0x5a3c78,amb:.78,sol:0xffd890,solF:.66,dir:[-5,12,6],n0:20,n1:40,tinta:[1.03,1,1.01],sombra:[.03,.01,.06]},
  instante:{fundo:0x1c0e48,neb:0x2c1664,ceu:0xd0b4ff,chao:0x3a2080,amb:.8,sol:0xffe0b0,solF:.62,dir:[2,12,6],n0:20,n1:40,tinta:[1.02,.98,1.05],sombra:[.03,0,.08]},
};
const SOLIDO='#TtpMrscLHWw~foCA ',ARV='TtpMbrsc';
class Andante{
  constructor(folha,x,z,h,o={}){this.s=new Recorte(folha,h,{mancha:.42,glifo:o.glifo});this.gl=!!o.glifo;this.c3=ATLAS[folha].cols===3;this.folha=folha;this.h=h;this.x=x;this.z=z;this.y=0;this.dir=0;this.fl=false;this.f=0;this.anda=0;this.solo=o.solo;this.poe()}
  poe(){this.s.pos(this.x,this.y,this.z)}
  olha(dx,dz){const a=Math.abs(dx),b=Math.abs(dz);if(a<.05&&b<.05)return;this.fl=dx<-.05;this.dir=b<a*.42?2:a<b*.42?(dz>0?0:4):dz>0?1:3}
  passo(dt,v){if(this.gl)this.s.luz(this.luzF==null?Jogo.brilho:this.luzF);if(this.solo!=null){this.f+=dt;this.s.sy=1+Math.sin(this.f*2.2)*.012;this.s.esc();this.poe();return}this.anda=v>.2?this.anda+dt*(this.c3?Math.min(14,3+v*1.95):4+v*1.05):0;const q=v>.2?(this.c3?[1,0,2,0]:[1,0,3,2])[Math.floor(this.anda)%4]:0;if(this.s.flip!==this.fl){this.s.flip=this.fl}this.s.quadro(this.dir*(this.c3?3:4)+q);this.f+=dt;this.s.sy=v>.2?1+(.5-.5*Math.cos((this.anda-.5)*Math.PI))*.022:1+Math.sin(this.f*2.2)*.01;this.s.esc();this.poe()}
}
const ALTURA={frosty:1.86,claudia:1.7,baleia:1.72},folhaMapa=id=>id==='frosty'?(formaLuz()&&ATLAS.w_luz?'w_luz':'w_frosty'):'w_'+id;
const andante=(id,x,z,o={})=>{const um=id==='frosty'&&!formaLuz()&&Gfx.imgs.g_wfrosty,a=new Andante(folhaMapa(id),x,z,ALTURA[id],Object.assign({glifo:um?'g_wfrosty':null},o));a.id=id;return a};
const Campo={
  on:false,trava:0,
  abre(id,em){this.vaga=null;this.tpar=0;this.px0=this.pz0=undefined;
    const M=this.M=MAPAS[id];this.id=id;Jogo.mapa=id;if(formaLuz()&&typeof Jogo_!=='undefined')Jogo_.vidroLuz();Gfx.limpa();Cena.seco=!!M.seco;Cena.luzes=[];Gfx.luz(LUZES[M.luz&&M.luz()||id]);this.on=true;this.trava=0;this.ents=[];this.balao=null;this.dest=null;
    this.L=M.g.map(r=>[...r]);this.h=this.L.length;this.w=Math.max(...this.L.map(r=>r.length));this.L.forEach(r=>{while(r.length<this.w)r.push(M.fora||'#')});const E=[];
    for(let z=0;z<this.h;z++)for(let x=0;x<this.w;x++){const c=this.L[z][x];if(M.e&&M.e[c]){E.push([M.e[c],x+.5,z+.5,c]);this.L[z][x]=M.sob&&M.sob[c]||M.base||'.'}}
    this.constroi(M);const p=em||M.ini;let P=p;if(typeof p==='string'){const e=E.find(q=>q[3]===p);P=e?[e[1]+(e[0].dx||0),e[2]+(e[0].dz??1)]:[3,3]}
    this.her=[];Jogo.herois().forEach((m,i)=>{this.her.push(andante(m.id,P[0]-i*.01,P[1]-i*.02))});this.rastro=[];for(let i=0;i<60;i++)this.rastro.push([P[0],P[1]]);
    for(const[d,x,z,c]of E)this.poeEnt(d,x,z,c);this.limite=M.lim||[7.5,this.w-7.5,4.6,this.h-5];
    this.empunha();this.camera(1);Cena.ligaLuzes();Cena.clima(M.clima,13);Gfx.u.foco.value=.5;Gfx.u.faixa.value=.2;Gfx.u.desf.value=.95;this.nomeT=M.semnome?9:0;Som.musica(M.musica);
  },
  get eu(){return this.her[0]},
  t(x,z){const i=Math.floor(x),j=Math.floor(z);return j<0||i<0||j>=this.h||i>=this.w?'#':this.L[j][i]},
  constroi(M){
    this.arv=Cena.arv=[];this.sol=Cena.sol=[];Cena.est=this.id==='vaurin'?'r':M.est||'p';
    const G=Gfx,T=this,m=8,ml=new Malha(),L=this.L,W=this.w,H=this.h,at=(x,z)=>T.t(x,z),eh=(s)=>(x,z)=>s.includes(at(x,z)),md=(f,x,z)=>{let a=0;for(const[i,j]of[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]])a+=f(x+i,z+j)?1:0;return a/5};
    const dentro=(x,z)=>x>=0&&z>=0&&x<W&&z<H,ca0=eh(M.trilha||',L'),ca=(x,z)=>{if(ca0(x,z))return true;const c=at(x,z);return /[0-9A-Za-z.]/.test(c)&&!'TtpMbrscoLHfg'.includes(c)&&(ca0(x-1,z)&&ca0(x+1,z)||ca0(x,z-1)&&ca0(x,z+1))},vo=(x,z)=>dentro(x,z)?'o_'.includes(at(x,z)):!!M.vazioFora,ag=(x,z)=>{if(M.margem){const n=.3*Math.sin(z*1.9+x*.7)+.14*Math.sin(z*4.7-x*3.1),m=.3*Math.sin(x*2.1-z*.6)+.14*Math.sin(x*5.1+z*2.7);x+=n;z+=m}return'~fw='.includes(at(x,z))&&dentro(x,z)};
    if(M.piso){this.chaoM=null;Cena.piso(ml,this,M.piso)}else this.chaoM=Cena.chao(-m,-m,W+m*2,H+m*2,M.chao,(x,z)=>({b:md(ca,x,z)*.98,v:md(vo,x,z),a:md(ag,x,z)}),2.5);
    if(M.vazioFora||L.some(r=>r.includes('o')||r.includes('_')))Cena.estrelas(-m*2,-m*2,W+m*4,H+m*4);if(L.some(r=>/[~fw=]/.test(r.join(''))))Cena.agua(-m,-m,W+m*2,H+m*2,M.agua);
    const roc=(x,z)=>dentro(x,z)?L[z][x]==='#':!M.vazioFora&&!M.aberto&&z<H;Cena[M.reta?'muralha':'penhasco'](ml,roc,{x0:-4,x1:W+4,z0:-3,z1:H,t:M.rocha,topo:M.rtopo,topoB:M.rtopoB,tcor:M.rtcor,ptopo:M.ptopo,h:M.rh,cor:M.rcor,piso:(x,z)=>dentro(x,z)&&L[z][x]!=='#'});
    for(let z=0;z<H;z++)for(let x=0;x<W;x++){const c=L[z][x];if(ARV.includes(c)){Cena.planta(ml,c,x+.5+(hash(x,z,4)-.5)*.3,0,z+.55,{tint:M.tint})}if(c==='L')Cena.poste(ml,x+.5,z+.5,{neve:M.chao.a==='t_neve'});if(c==='A')Cena.coluna(ml,x+.5,z+.6,2+hash(x,z)*1.3,{quebrada:hash(z,x)>.5,flip:hash(x,z,6)>.5})}
    // arvores sobre a rocha e fora do mapa
    if(M.mata)for(let z=-3;z<H;z++)for(let x=-4;x<W+4;x++){const r=dentro(x,z)?L[z][x]==='#':z<H;if(!r||hash(x,z,11)>(M.mataD||.32))continue;let tapa=false;for(let k=1;k<6;k++)for(let d=-1;d<2;d++)if(dentro(x+d,z-k)&&L[z-k][x+d]!=='#')tapa=true;if(tapa)continue;const borda=z+1<H&&dentro(x,z+1)&&L[z+1][x]!=='#';if(borda)continue;Cena.planta(ml,M.mata[hash(x,z,12)*M.mata.length|0],x+.5,1.9,z+.5,{tint:M.tint,e:.95})}
    const cr=[];for(let z=-2;z<H;z++)for(let x=-3;x<W+3;x++){const c=dentro(x,z)?L[z][x]:'#';if(c==='C')for(let k=0;k<3;k++)cr.push([x+.2+hash(x,z,k)*.6,-.08,z+.3+hash(z,x,k)*.5,.35+hash(x,z,k+5)*.95,(hash(x,z,k+9)-.5)*.8,[0xffffff,0xc0ffe8,0xc8b8ff][k]]);else if(M.cristais&&c==='#'&&hash(x,z,21)<.3)cr.push([x+.5,1.7,z+.5,.5+hash(x,z,22)*1.2,(hash(x,z,23)-.5)*.6,0xb0f0e8])}if(cr.length)Cena.cristais(cr);
    Cena.ml=ml;if(M.margem)Cena.margem(ml,this);if(M.monta)M.monta(ml,this);Cena.ml=null;this.pecas(ml);ml.poe();for(const k of Jogo.flags['gelo:'+this.id]||[])this.congela(k[0],k[1],true);
  },
  // ---- entidades ----
  poeEnt(d,x,z,c){
    if(d.se&&!d.se())return;const e=Object.assign({x,z,c,r:.45,solido:true},d);if(e.auto)e.id='muro:'+this.id+':'+x+':'+z;if(e.id&&Jogo.flags[e.id]&&e.some!==false)return;
    if(d.t==='npc'){e.a=d.heroi?andante(d.heroi,x,z,{glifo:null}):new Andante(d.spr||'w_npc',x,z,d.h||1.62,{solo:d.q});if(d.dir!=null)e.a.dir=d.dir;if(d.heroi)e.a.passo(0,0);if(d.cavalo){e.a.s.some();e.a.s=Boneco.bicho('cavalo',2.358,{mancha:.7});e.a.poe();}if(d.q!=null)e.a.s.quadro(d.q);if(d.flip){e.a.s.flip=true;e.a.s.quadro(d.q||0)}if(d.eco){e.a.s.m.color.set(0xb898ff);e.a.s.m.opacity=.6;e.a.s.m.alphaTest=.1}}
    if(d.t==='luta'){const L=LUTAS[d.luta][0],D=INIMIGOS[d.rosto||L[0]];e.s=new Recorte(D.sprite,Math.min(3.2,D.h*(D.chefe?.9:1.02)),{tint:D.tint});e.D=D;e.ox=x;e.oz=z;e.r=.5;e.solido=false;e.k=Math.random()*9;e.est='ronda';e.s.pos(x,D.voa||0,z)}
    if(d.t==='bau'){const B=new Malha();B.caixa('t_tabua',0,0,0,.72,.42,.5,{s:1.2});B.caixa('t_tabua',0,.42,0,.76,.2,.54,{s:1.2,cor:0xffd8a0});e.m=this.solta(B,x,z);const t=new THREE.Mesh(new THREE.BoxGeometry(.14,.18,.04),new THREE.MeshBasicMaterial({color:0xffd070}));t.position.set(0,.4,.28);e.m.add(t);Cena.luzes.push({x,y:.7,z:z+.5,cor:0xffc860,f:.5,r:2.6})}
    if(d.t==='fogo'){if(d.ox)x=e.x+=d.ox;const B=new Malha();Cena.fogueira(B,x,z,this.M.chao.a==='t_neve');B.poe();e.r=.7;e.nome='Fogueira'}
    if(d.t==='muro'){const L=[];for(let i=0;i<8;i++)L.push([x+(hash(i,1)-.5)*.9,-.1,z+(hash(i,2)-.5)*.5,.5+hash(i,3)*.75,(hash(i,4)-.5)*.7,0xe0f8ff]);e.m=Cena.cristais(L);e.m.material=new THREE.MeshLambertMaterial({color:0xb0e6ff,emissive:0x2a78b8,flatShading:true,transparent:true,opacity:.85});e.r=.62;Cena.luzes.push({x,y:.7,z:z+.5,cor:0x70c8ff,f:.7,r:3})}
    if(d.t==='porta'){const L=[];for(let i=0;i<9;i++)L.push([x+(hash(i,1)-.5)*.7,-.1,z+(hash(i,2)-.5)*1,.9+hash(i,3)*.9,(hash(i,4)-.5)*.6,0xd8b8ff]);e.m=Cena.cristais(L);e.m.material=new THREE.MeshLambertMaterial({color:0xb48aff,emissive:0x4a1c98,flatShading:true,transparent:true,opacity:.9})}
    if(d.t==='sino'){e.m=Cena.cristais([[x,-.1,z,1.35,0,d.cor],[x-.3,-.1,z+.1,.6,.3,d.cor],[x+.32,-.1,z+.05,.7,-.3,d.cor]]);e.m.material=new THREE.MeshLambertMaterial({color:d.cor,emissive:d.cor,emissiveIntensity:.25,flatShading:true,transparent:true,opacity:.92});e.nome='Cristal'}
    if(d.t==='gatilho'||d.t==='saida')e.solido=false;
    if(d.t==='saida'&&!d.quieta){if(this.clarao)this.clarao(e);const y0=this.chao0(x,z);let k=0;Gfx.anim.push(dt=>{k+=dt;if(k>.12){k=0;Gfx.p({x:x+rnd(-.5,.5),y:y0+.1,z:z+rnd(-.5,.5),vy:rnd(.6,1.3),s:.14,cor:0xffe8a0,a:.8,vida:1.1,tipo:'brilho'})}})}
    if(d.t==='brilho'){e.solido=false;const y0=this.chao0(x,z);let k=0;Gfx.anim.push(dt=>{if(e.fora)return;k+=dt;if(k>.16){k=0;Gfx.p({x:x+rnd(-.25,.25),y:y0+rnd(.05,.5),z:z+rnd(-.2,.2),vy:.4,s:.2,cor:0xc8f0ff,vida:.8,tipo:'estrela'})}})}
    if(d.t==='obj'&&d.monta){const B=new Malha();d.monta(B,x,z,this);B.poe()}
    this.ents.push(e);return e},
  solta(B,x,z){const G=new THREE.Group(),S=Gfx.scene,n=S.children.length;B.poe();for(const m of S.children.slice(n)){G.add(m)}G.position.set(x,0,z);S.add(G);return G},
  tira(e){e.fora=true;if(e.poca){Gfx.scene.remove(e.poca);e.poca=null}if(e.lz)e.lz.f=0;if(e.a)e.a.s.some();if(e.s)e.s.some();if(e.m)Gfx.scene.remove(e.m);this.ents=this.ents.filter(q=>q!==e)},
  ent(c){return this.ents.find(e=>e.c===c)},
  // ---- gelo no mapa ----
  congela(x,z,quieto){const pil=[[x,z]],visto=new Set(),L=this.L;let n=0;while(pil.length){const[i,j]=pil.shift(),k=i+','+j;if(visto.has(k)||j<0||i<0||j>=this.h||i>=this.w||L[j][i]!=='f')continue;visto.add(k);L[j][i]='g';const d=n++*(quieto?0:.045);const g=new THREE.PlaneGeometry(1.16,1.16),m=new THREE.MeshLambertMaterial({map:Gfx.tex('t_gelo',1),color:0xe8f6ff});const u=g.attributes.uv;for(let q=0;q<4;q++)u.setXY(q,(i+u.getX(q)*1.16)*.3,(j-u.getY(q)*1.16)*.3);const M=new THREE.Mesh(g,m);M.rotation.x=-Math.PI/2;M.rotation.z=(hash(i,j)-.5)*.14;M.position.set(i+.5,-.05+hash(i,j)*.02,j+.5);M.receiveShadow=true;Gfx.scene.add(M);if(!quieto){M.scale.setScalar(.001);let t=-d;const f=dt=>{t+=dt;if(t>0){const s=easeBack(Math.min(1,t/.3));M.scale.setScalar(Math.max(.001,s));if(t-dt<=0){Gfx.neveFina(i+.5,.2,j+.5,7);Gfx.caco(i+.5,.1,j+.5,2,.35)}if(t>.32)Gfx.anim.splice(Gfx.anim.indexOf(f),1)}};Gfx.anim.push(f)}
      pil.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])}if(!quieto&&n){const K='gelo:'+this.id;(Jogo.flags[K]=Jogo.flags[K]||[]).push([x,z]);Som.toca('congela')}return n},
  // numa cena que abre parada, as outras duas ficam ao lado de quem anda na frente, em vez de no mesmo ponto
  // quando o grupo para, as duas saem de tras de quem anda na frente: cada uma acha um lugar livre ao lado
  abreVaga(){const u=this.eu,H=this.her.filter((a,i)=>i&&!a.livre);if(!H.length)return this.vaga=[];const O=[],usa=[];for(const s of[-1,1])for(const[x,z,p]of[[1.02,-.12,0],[.98,.3,.35],[.9,-.5,.3],[1.3,-.3,.4],[.78,-.72,.9],[.8,.62,1.1],[1.95,-.15,1.3],[1.7,.5,1.5]]){const X=u.x+s*x,Z=u.z+z;let ok=!this.bate(X,Z,.24);for(const k of[.35,.7])ok=ok&&!this.bate(lerp(u.x,X,k),lerp(u.z,Z,k),.12);if(ok)for(const e of this.ents)if(!e.fora&&(e.t==='saida'||e.t==='gatilho'||e.t==='placa'||e.t==='luta')&&Math.abs(X-e.x)<(e.w||1)/2+.1&&Math.abs(Z-e.z)<(e.h||1)/2+.1&&e.t==='placa')ok=false;if(ok)O.push({x:X,z:Z,p,s})}
    const V=new Map();for(const a of[...H].sort((p,q)=>Math.abs(q.x-u.x)-Math.abs(p.x-u.x))){let m=null,c=9e9;for(const o of O){if(usa.some(q=>Math.hypot(q.x-o.x,q.z-o.z)<.85))continue;const v=o.p+Math.hypot(a.x-o.x,a.z-o.z)*.45+(usa.some(q=>q.s===o.s)?1.5:0);if(v<c){c=v;m=o}}if(m){usa.push(m);V.set(a,[m.x,m.z])}}return this.vaga=V},
  lado(d){this.vaga=null;const u=this.eu;for(let i=1;i<this.her.length;i++){const h=this.her[i],x=u.x+d*i*1.02,z=u.z+(i%2?-.4:.35);h.x=x;h.z=z;for(let k=i*9-4;k<i*9+5;k++)this.rastro[k]=[x,z];h.olha(-d,0);h.poe()}},
  bate(x,z,r,quem){ // colisao com cenario e entidades
    for(const[i,j]of[[-r,-r],[r,-r],[-r,r],[r,r]])if(this.solT(this.t(x+i,z+j)))return true;for(const s of this.sol||[])if(x+r>s[0]&&x-r<s[2]&&z+r>s[1]&&z-r<s[3])return true;for(const e of this.ents)if(e.solido&&e!==quem&&(e.quad?Math.abs(e.x-x)<.5+r*.92&&Math.abs(e.z-z)<.5+r*.92:Math.hypot(e.x-x,e.z-z)<e.r+r*.8))return true;return false},
  move(o,dx,dz,r,q){ // desliza nas quinas: se so um eixo esta preso, contorna o canto
    let m=false;const L=(x,z)=>!this.bate(x,z,r,q);
    if(dx){if(L(o.x+dx,o.z)){o.x+=dx;m=true}else if(Math.abs(dz)<.01){const p=Math.abs(dx);for(const k of[.12,.25,.4,.55]){const s=L(o.x+dx,o.z+k)?1:L(o.x+dx,o.z-k)?-1:0;if(s&&L(o.x,o.z+s*p)){o.z+=s*p;m=true;break}}}}
    if(dz){if(L(o.x,o.z+dz)){o.z+=dz;m=true}else if(Math.abs(dx)<.01){const p=Math.abs(dz);for(const k of[.12,.25,.4,.55]){const s=L(o.x+k,o.z+dz)?1:L(o.x-k,o.z+dz)?-1:0;if(s&&L(o.x+s*p,o.z)){o.x+=s*p;m=true;break}}}}
    return m},
  camera(corta){const e=this.camO||{x:this.eu.x,z:this.eu.z},L=this.limite,l=UI.retrato?[Math.min(3,L[0]),Math.max(this.w-3,L[1]),L[2],L[3]]:L,D=UI.retrato?11:14.5,sb=this.M.sobe?this.M.sobe(e.x,e.z):this.M.casas?clamp((12.6-e.z)/2.4,0,1):0;Gfx.vel=corta?99:this.camO?2.2:4.5;const q=this.inclina?this.inclina(e,l,corta):{x:0,z:0,d:0};Gfx.foca(Object.assign({x:clamp(e.x,Math.min(l[0],this.w/2),Math.max(l[1],this.w/2))+q.x,y:.7,z:clamp(e.z,l[2],Math.max(l[2],l[3]))-.2-sb*(UI.retrato?.5:1)+q.z,d:D+sb*(UI.retrato?.6:1.1)+q.d,yaw:0,pitch:.64-sb*.07,fov:30,rolo:0},this.camO||{},this.camO?{x:this.camO.x,z:this.camO.z}:{},this.M.cam||{}),corta)},
  perto(){let m=null,d=1.45;const u=this.eu;for(const e of this.ents){if(e.mudo||(e.mec?!e.mec.rot:!['npc','bau','fogo','muro','sino','obj'].includes(e.t)))continue;const q=Math.hypot(e.x-u.x,(e.z-u.z))-(e.r-.4);if(q<(e.t==='npc'?1.6:d)&&(!m||q<m.q))m={e,q}}
    if(m)return m.e;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]]){const x=Math.floor(u.x+i),z=Math.floor(u.z+j);if(this.t(x,z)==='f')return{t:'agua',x:x+.5,z:z+.5,ix:x,iz:z}}return null},
  rotulo(e){if(e.mec&&e.mec.rot)return typeof e.mec.rot==='function'?e.mec.rot(e):e.mec.rot;return{npc:'Falar',bau:'Abrir',fogo:'Descansar',muro:'Quebrar',sino:'Tocar',agua:'Congelar',obj:e.acao||'Ver'}[e.t]},
  // ---- quadro ----
  passo(dt){
    if(!this.on)return;const u=this.eu,livre=!this.trava&&!Hist.roda;let vx=0,vz=0,cor=1;
    if(livre){vx=In.dir.x;vz=In.dir.y;const P=In.ptr;if(P.down&&P.campo){this.seg=(this.seg||0)+dt;if(this.seg>.13){const s=Gfx.projeta(u.x,.6,u.z),dx=P.x-s.x,dz=(P.y-s.y)*1.35,l=Math.hypot(dx,dz);if(l>26){vx=dx/l;vz=dz/l;cor=l>190?1.35:1;this.dest=null}}}
      if(P.up){if(P.campo&&this.seg<=.2){this.toque(P.x,P.y)}P.campo=false;this.seg=0}
      if(vx||vz)this.dest=null;else if(this.dest){const dx=this.dest.x-u.x,dz=this.dest.z-u.z,l=Math.hypot(dx,dz);if(l<(this.dest.e?1.1:.12)){const e=this.dest.e;this.dest=null;if(e)this.usa(e)}else{vx=dx/l;vz=dz/l;this.dest.t-=dt;if(this.dest.t<0)this.dest=null}}
      if(In.come('ok')){const e=this.perto();e?this.usa(e):this.golpeia()}if(In.come('menu')||In.come('c')||In.hit.esc)Menu.abre();if(In.come('volta'))this.dest=null;if(In.held.corre||In.held.x)cor=1.35}
    else if(this.manda){const m=this.manda,dx=m.x-u.x,dz=m.z-u.z,l=Math.hypot(dx,dz);if(l<.08||(m.t-=dt)<0)this.manda=null;else{vx=dx/l;vz=dz/l;cor=m.v||.8;if(l<4.4*cor*dt){u.x=m.x;u.z=m.z}else{u.x+=vx*4.4*cor*dt;u.z+=vz*4.4*cor*dt}u.olha(vx,vz);vx=vz=1e-9}}
    if(livre&&this.forca){const q=this.forca(vx,vz,cor,dt);vx=q[0];vz=q[1];cor=q[2]}let l=Math.hypot(vx,vz);const v=l>1e-6||this.manda?4.4*cor:0;if(this.bt>0){this.bt-=dt;vx*=.2;vz*=.2;l=0}if(l>1e-6){if(l>1){vx/=l;vz/=l}const x0=u.x,z0=u.z;u.olha(vx,vz);if(!this.move(u,vx*v*dt,vz*v*dt,.26)&&this.dest)this.dest=null;this.dist=(this.dist||0)+Math.hypot(u.x-x0,u.z-z0);if(this.dist>.62){this.dist=0;const c=this.t(u.x,u.z);Som.toca('passo_'+(c==='g'?'gelo':this.M.passo||'neve'),{vol:.22,varia:.2});if(this.M.passo!=='pedra')Gfx.poeira(u.x,u.z,2,this.M.po||0xdfe9f5,.5)}}
    const r=this.rastro,q=r[0];if(Math.hypot(u.x-q[0],u.z-q[1])>.09){r.unshift([u.x,u.z]);r.length=60}
    if(l>1e-6||Math.hypot(u.x-(this.px0??u.x),u.z-(this.pz0??u.z))>.004){this.vaga=null;this.tpar=0}else if(livre&&!this.manda){this.tpar=(this.tpar||0)+dt;if(this.tpar>.16&&!this.vaga)this.abreVaga()}this.px0=u.x;this.pz0=u.z;
    u.passo(dt,v);for(let i=1;i<this.her.length;i++){const a=this.her[i];if(a.livre){a.passo(dt,a.v||0);continue}const vg=this.vaga&&this.vaga.get&&this.vaga.get(a),p=vg||r[i*9],dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz),vv=d>.05?Math.min(7,d*7):0;if(d>.02){const k=Math.min(1,dt*7);a.x+=dx*k;a.z+=dz*k}if(vg&&vv<=.4){a.dir=u.dir;a.fl=u.fl}else if(vv>.4)a.olha(dx,dz);a.passo(dt,vv>.5?4.4:0)}
    this.brandePasso(dt);if(!this.camO||!this.camO.fixo)this.camera();
    for(const e of[...this.ents]){if(e.a)e.a.passo(dt,e.vel||0);if(e.t==='luta')this.ronda(e,dt,livre);if(e.eco&&e.a){e.a.s.m.opacity=.45+.2*Math.sin(Gfx.t*2+e.x)}if((e.t==='gatilho'||e.t==='saida'||e.t==='brilho')&&livre&&!e.fora){const w=e.w||1,h=e.h||1;if(Math.abs(u.x-e.x)<w/2+.2&&Math.abs(u.z-e.z)<h/2+.2){if(e.t==='saida')Hist.vai(e.f||(function*(){yield* Hist.troca(e.para,e.em)}));else if(e.t==='brilho'){this.tira(e);if(e.id)Jogo.flags[e.id]=1;Hist.vai(function*(){yield* Hist.ganha(e)})}else{if(e.id)Jogo.flags[e.id]=1;this.tira(e);Hist.vai(e.id?()=>Hist.encena(e):e.f)}}}}
    this.mecanismos(dt,livre);
    for(const s of this.arv){let t=false;for(const a of this.her){const dz=s.z-a.z;if(dz>0&&dz<3.4&&Math.abs(s.x-a.x)<s.w*.5)t=true}const o=t?.3:1;s.m.opacity+=(o-s.m.opacity)*Math.min(1,dt*8);s.m.alphaTest=s.m.opacity<.95?.12:.4}
    if(!Hist.pr)this.nomeT+=dt;Jogo.tempoT+=dt;
  },
  ronda(e,dt,livre){const u=this.eu,D=e.D;if(e.s.os&&D.voa)e.s.os.voo=1;const d=Math.hypot(e.x-u.x,e.z-u.z);e.k+=dt;const y=(D.voa||0)+(D.voa?Math.sin(e.k*2)*.1:0);let vx=0,vz=0,v=0;if(e.esp>0)e.esp-=dt;
    if(livre&&!e.parado){if(d<(e.vista||4.6)&&!(e.esp>0)){if(e.est!=='caca'){e.est='caca';e.alerta=.7;Som.toca('alerta')}v=e.alerta>0?0:3.15;vx=(u.x-e.x)/d;vz=(u.z-e.z)/d}else{e.est='ronda';const a=Math.sin(e.k*.45+e.ox)*2.2,tx=e.ox+a-e.x,tz=e.oz+Math.sin(e.k*.3)*.5-e.z,l=Math.hypot(tx,tz);if(l>.15){vx=tx/l;vz=tz/l;v=1.1}}}
    if(e.alerta>0)e.alerta-=dt;if(v){const o={x:e.x,z:e.z};this.move(o,vx*v*dt,vz*v*dt,.32,e);if(Math.abs(o.x-e.x)>.001){const f=o.x<e.x;if(e.s.flip!==f)e.s.flip=f}e.x=o.x;e.z=o.z}e.s.quadro(v?(Math.floor(e.k*(v>2?7:4))%2):0);e.s.sy=1+Math.sin(e.k*3)*.015;e.s.esc();e.s.pos(e.x,y,e.z);
    if(livre&&d<.85&&!e.fora&&!(e.esp>0)&&Math.abs(this.chao0(e.x,e.z)-this.chao0(u.x,u.z))<1)this.encontra(e,false)},
  encontra(e,emb){this.trava=1;Hist.vai(function*(){Campo.trava=0;const r=yield* Hist.luta(e.luta,{emboscada:emb,f:e.antes});if(r==='vitoria'){if(e.id)Jogo.flags[e.id]=1;const x=Campo.ents.find(q=>q.c===e.c);if(x)Campo.tira(x);if(e.depois)yield* e.depois()}})},
  // altura do chao embaixo de um ponto: 0 nos mapas planos
  chao0(x,z){return this.M&&this.M.alto&&this.alt?this.alt(x,z):0},
  golpeia(){if(this.bt>0)return;const u=this.eu,D=[[0,1],[.7,.7],[1,0],[.7,-.7],[0,-1]][u.dir],dx=D[0]*(u.fl?-1:1),dz=D[1],x=u.x+dx*.8,z=u.z+dz*.8;this.bt=.3;Som.toca('corte',{vol:.7});this.brande(dx,dz);
    const yu=this.chao0(u.x,u.z);for(const e of[...this.ents]){if(e.x==null||Math.abs(this.chao0(e.x,e.z)-yu)>1)continue;const d=Math.hypot(e.x-x,e.z-z);if(e.t==='luta'&&d<1.35){Gfx.bate(.2);this.encontra(e,true);return}if((e.t==='muro'||e.t==='sino')&&d<1.2){this.usa(e);return}}},
  // no golpe do mapa entra por um instante a Frosty montada em pecas, com a greatsword; o arco sai da lamina e corre para onde ela olha
  empunha(){this.bon=null;const u=this.eu;if(!u||u.id!=='frosty'||!Boneco.tem('frosty'))return;const l=formaLuz(),F=folhaLuta('frosty'),A=ATLAS[F],bo=new Boneco('frosty',{luz:l,glifo:!l,baixo:46}),s=new Recorte(F,1.74*A.ch/A.corpo,{boneco:bo,glifo:l?null:'g_bfrosty',mancha:.42});s.mesh.frustumCulled=false;s.pos(0,-60,0);this.bon={s,bo,k:9,q:0,v:{s,px:0,x:0,y:0,z:0}}},
  // a espada passa da celula para baixo: o boneco desce essa folga e chega perto da camera, para o chao nao cortar a ponta
  bonPoe(){const B=this.bon,u=this.eu,U=B.s.hc/B.bo.D.h,q=Gfx.cam.getWorldDirection(this._v||(this._v=new V3()));B.v.px=B.v.x=u.x;B.v.z=u.z;B.v.y=this.chao0(u.x,u.z);B.s.pos(u.x,0,u.z);B.s.mesh.position.set(-q.x,-B.bo.fb*U*ESTICA-q.y,-q.z)},
  brande(dx,dz){const B=this.bon,u=this.eu,g=-Math.atan2(dz,dx)*180/Math.PI,px=.0125,y0=this.chao0(u.x,u.z);if(B){B.v.y=y0;const bo=B.bo;B.k=0;B.fl=!u.fl;B.s.flip=B.fl;B.v.px=B.v.x=u.x;B.v.z=u.z;bo.pose(0);bo.pose(1);bo.ang=bo.a1;bo.tp=9;bo.pose(2);const gi=Math.abs(dz)>Math.abs(dx)?dz<0?90:-90:0;bo.a0+=gi;bo.a1+=gi;bo.ang=bo.a0;bo.arco.a0+=gi;bo.passo(.02);B.s.quadro(2);Gfx.arma(B.v,bo,{g:'geada',d:u.fl?-1:1,campo:1,semLua:1})}
    const mao=B&&B.v.mao,L=(r,cor,at,k,y)=>Gfx.lua(u.x+dx*.45,y-dz*.4,u.z+.12,r,cor,{ini:mao?q=>{const m=mao();q.x=m[0]+dx*.3;q.y=m[1]-dz*.3}:null,giro:g,dir:1,vx:dx*k,vy:-dz*k*.9,px,esp:.5,dur:.42,atraso:at,ordem:8});L(1.42,'gelo',.07,2.4,y0+.95);L(1.05,'umbra',.11,1.6,y0+.95);
    Gelo3.golpe(u.x,u.z,dx,dz);Gfx.neveFina(u.x+dx*1.1,y0+.9-dz*.9,u.z+.15,9)},
  brandePasso(dt){const B=this.bon,u=this.eu;if(!B)return;if(B.k>=.36){if(B.s.g.visible&&++B.q>3){B.s.g.visible=false;u.s.g.visible=!u.oculto}return}B.k+=dt;B.s.g.visible=true;u.s.g.visible=false;if(B.k>.27&&B.bo.i===2)B.s.quadro(0);B.bo.passo(dt,0);this.bonPoe()},
  usa(e){const u=this.eu;if(e.x!=null)u.olha(e.x-u.x,e.z-u.z);
    if(e.t==='agua'){this.bt=.5;{const l=Math.hypot(e.x-u.x,e.z-u.z)||1;this.brande((e.x-u.x)/l,(e.z-u.z)/l)}this.congela(e.ix,e.iz);Gfx.bate(.12);return}
    if(e.t==='muro'){this.bt=.3;{const l=Math.hypot(e.x-u.x,e.z-u.z)||1;this.brande((e.x-u.x)/l,(e.z-u.z)/l)}const y=this.chao0(e.x,e.z)+.8;Gfx.talho(e.x,y,e.z+.4,1.3,38,'gelo');Gfx.caco(e.x,y,e.z,34,.9);Gfx.neveFina(e.x,y,e.z,20);Gfx.onda(e.x,y,e.z+.3,{r:2,cor:0xc0f0ff});Gfx.bate(.4);Som.toca('quebra',{vol:.7});Jogo.conta('quebras');if(e.id)Jogo.flags[e.id]=1;this.tira(e);if(e.f)Hist.vai(e.f);return}
    if(e.mec&&e.mec.usa){Hist.vai(function*(){yield* e.mec.usa.call(Campo,e)});return}
    if(e.t==='bau'){Hist.vai(function*(){Som.toca('bau');yield* anima(.35,k=>{e.m.rotation.z=Math.sin(k*9)*.06;e.m.scale.y=1+Math.sin(k*3.14)*.18});for(let i=0;i<20;i++)Gfx.p({x:e.x,y:Campo.chao0(e.x,e.z)+.5,z:e.z+.2,vx:rnd(-1.4,1.4),vy:rnd(1.5,3.6),g:4,s:.16,cor:0xffdc80,vida:.9,tipo:'estrela'});Jogo.flags[e.id]=1;yield* Hist.ganha(e);Campo.tira(e)});return}
    if(e.t==='fogo'){Hist.vai(function*(){yield* Hist.fogueira(e)});return}
    if(e.f)Hist.vai(function*(){if(e.a&&e.solo==null&&!e.a.solo)e.a.olha(u.x-e.x,u.z-e.z);yield* e.f(e)})},
  toque(px,py){let m=null,d=70;for(const e of this.ents){if(!this.rotulo(e)&&e.t!=='luta')continue;const s=Gfx.projeta(e.x,.6,e.z),q=Math.hypot(s.x-px,s.y-py);if(q<d){d=q;m=e}}const u=this.eu;
    if(m&&Math.hypot(m.x-u.x,m.z-u.z)<1.7){if(m.t==='luta')this.golpeia();else this.usa(m);return}
    // ponto no chao
    const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(px/UI.W*2-1,1-py/UI.H*2),Gfx.cam);const p=new V3();if(r.ray.intersectPlane(new THREE.Plane(new V3(0,1,0),-(this.alt?this.alt(this.eu.x,this.eu.z):0)),p)){const a=this.perto();if(!m&&a&&Math.hypot(p.x-u.x,p.z-u.z)<.9){this.usa(a);return}this.dest={x:m?m.x:p.x,z:m?m.z:p.z,e:m&&m.t!=='luta'?m:null,t:5};Gfx.onda(p.x,this.chao0(p.x,p.z)+.05,p.z,{chao:1,r:.7,cor:0xffe8a0,dur:.4})}},
  // ---- interface ----
  ui(){
    if(!this.on)return;const X=UI.x,W=UI.W,H=UI.H,u=this.eu,livre=!Hist.roda&&!Menu.on;
    if(livre){UI.camada('campo');
      const toq=In.ultimo==='toque',kb=UI.teclado();if(UI.botao('m',kb?'Menu  '+(In.zxc?'C':'Esc'):'Menu',W-(kb?134:104),14,kb?120:90,42,{s:20}))Menu.abre();if(Jogo.podeAcender()&&Jogo.flags.dicaGlifo){const r=9+Math.sin(UI.T*4);UI.glifinho(W-18,18,r,1)}
      if(this.obj()){const o=this.obj(),w=Math.min(W-160,UI.larg(o,{s:21,p:700})+46);UI.painel(12,14,w,40,{fio:0,a:.92});UI.t(o,32,41,{s:21,p:700,c:'#ffeec8',max:w-34})}
      const e=this.perto();if(e){const p=Gfx.projeta(e.x,e.t==='npc'?1.9:1.25,e.z),r=this.rotulo(e),n=e.nome&&e.t==='npc'?e.nome:'';const s=r,tk=toq?'':In.zxc?'Z':'Espaço',tw=tk?Math.max(26,UI.larg(tk,{s:16,p:800})+15)+8:0,w=UI.larg(s,{s:21,p:800})+34+tw,y=clamp(p.y-40+Math.sin(UI.T*4)*3,70,H-60);UI.painel(p.x-w/2,y,w,36,{l:COR.ouro,fio:0,c:8});if(tk)UI.tampa(tk,p.x-w/2+14,y+4,26);UI.t(s,p.x+tw/2,y+25,{s:21,p:800,al:'center',c:'#fff'});if(n)UI.t(n,p.x,y-8,{s:20,p:700,al:'center',c:COR.ouro})}
      if(toq){const s=e?this.rotulo(e):'Golpear',bx=W-146,by=H-120;if(UI.botao('acao',s,bx,by,132,76,{s:23})){const q=this.perto();q?this.usa(q):this.golpeia()}}
      if(kb&&!Jogo.flags.teclas&&this.nomeT>.6){const d=this.tk=this.tk||{t:0,d:0};d.t+=UI.dt;if(In.dir.x||In.dir.y||In.ptr.down&&In.ptr.campo)d.d+=UI.dt;if(d.t>7&&d.d>2.6||d.t>45){Jogo.flags.teclas=1;this.tk=null}this.teclasUI(Math.min(1,d.t*3))}
      if(In.ptr.click){In.ptr.campo=true;In.ptr.click=false;this.seg=0}
    }
    for(const e of this.ents)if(e.t==='luta'&&e.alerta>0){const p=Gfx.projeta(e.x,e.s.h*1.15+(e.D.voa||0),e.z);UI.t('!',p.x,p.y,{s:52,f:'g',al:'center',c:'#ff8a80'})}
    if(this.nomeT<3.2&&!Hist.pr){const k=this.nomeT,a=Math.min(1,k*2,(3.2-k)*1.6),y=H*.3;X.save();X.globalAlpha=a*.7;const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(5,6,20,0)');g.addColorStop(.5,'rgba(5,6,20,.9)');g.addColorStop(1,'rgba(5,6,20,0)');X.fillStyle=g;X.fillRect(0,y-62,W,100);X.restore();UI.t(this.M.nome,W/2,y,{s:UI.retrato?46:66,f:'g',al:'center',c:'#fff3d8',a,max:W-30});UI.t(this.M.sub,W/2,y+28,{s:22,al:'center',c:COR.gelo,a})}
  },
  // os dois conjuntos de teclas, lado a lado
  teclasUI(a){const W=UI.W,w=Math.min(W-24,720),n=W<700,h=n?148:104,x=W/2-w/2,y=UI.H-h-18;UI.painel(x,y,w,h,{a:a*.94,l:COR.ouro});this.linhasTeclas(x+22,y+16,w-44,n?60:38,a)},
  linhasTeclas(x,y,w,dy,a=1,luta){const L=[[['W','A','S','D'],luta?'escolhe':'andar',['Espaço'],luta?'confirma':'interage',['Shift'],luta?'':'corre',['Esc'],luta?'volta':'menu'],[['↑','←','↓','→'],luta?'escolhe':'andar',['Z'],luta?'confirma':'interage',['X'],luta?'volta':'corre e volta',['C'],luta?'golpe máximo':'menu']],k=w<560?26:28,s=w<560?18:20;L.forEach((l,j)=>{let px=x,yy=y+j*dy;for(let i=0;i<l.length;i+=2){if(!l[i+1])continue;const tw=l[i].reduce((q,t)=>q+Math.max(k,UI.larg(t,{s:k*.62,p:800})+k*.55)+4,0)+UI.larg(l[i+1],{s,p:700})+20;if(px+tw>x+w+16&&px>x){px=x;yy+=k+3}for(const t of l[i])px+=UI.tampa(t,px,yy,k,{a})+4;UI.t(l[i+1],px+3,yy+k*.7,{s,p:700,a});px+=UI.larg(l[i+1],{s,p:700})+(w<560?12:22)}})},
  obj(){return this.M.obj?this.M.obj():''},
};
