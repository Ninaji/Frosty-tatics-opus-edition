// A luta final, no ar: dois minutos sem menu e sem conversa. Decolagem, rasantes, as quatro asas, o fim dos tempos e a queda.
// Tudo e marcado no compasso da musica (final2, 174 batidas por minuto). Cada parte so inscreve o que acontece em que batida; o laco toca.
// Gestos, os mesmos do resto do jogo: linha branca = risque por cima; seta ambar = risque de volta nele; seta verde = puxe para fugir.
PALCOS.voo8={ceu:'c_jardim',chao:{a:'t_marmore',b:'t_estrelas',cor:0x8c84b4},luz:{fundo:0x241c48,neb:0x584c84,ceu:0xf0e4ff,chao:0x6a5a90,amb:.86,sol:0xffe2b8,solF:.62,dir:[-5,10,9],n0:60,n1:150,tinta:[1.02,1,1.03],sombra:[.02,.005,.06]},vazio:2};
let YV=60;const VB=60/174,COR_V={corta:'150,226,255',apara:'255,196,104',puxa:'120,255,186',onda:'96,190,255',eco:'206,150,255',traco:'255,238,200'};
// ---- o ceu que corre: o fundo do lugar, nuvens em camadas, pedras soltas ----
class Ceu8{
  constructor(){const G=this.G=new THREE.Group();G.position.set(0,YV,0);Gfx.scene.add(G);this.V=[0,0];this.v=[0,0];this.h=.62;this.L=[];this.cor=new THREE.Color(1,1,1);this.corA=new THREE.Color(1,1,1);
    const U=this.U={a:{value:null},b:{value:null},m:{value:0},oa:{value:new THREE.Vector2()},ob:{value:new THREE.Vector2()},ta:{value:new THREE.Color()},ba:{value:new THREE.Color()},tb:{value:new THREE.Color()},bb:{value:new THREE.Color()},k:{value:1}};
    const m=new THREE.ShaderMaterial({uniforms:U,depthWrite:false,vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 p;uniform sampler2D a,b;uniform float m,k;uniform vec2 oa,ob;uniform vec3 ta,ba,tb,bb;
vec3 c(sampler2D s,vec2 o,vec3 t,vec3 f){float v=p.y/38.+o.y,u=(p.x+o.x)/114.+.5;u=abs(mod(u,2.)-1.);u=1.-u;vec3 q=texture2D(s,vec2(u,clamp(v<.985?v:1.97-v,.02,.985))).rgb;q=mix(q,t,smoothstep(.84,1.03,v));return mix(f,q,smoothstep(.02,.2,v));}
void main(){vec3 q=m<=0.?c(a,oa,ta,ba):m>=1.?c(b,ob,tb,bb):mix(c(a,oa,ta,ba),c(b,ob,tb,bb),smoothstep(0.,1.,m*1.6-.3+.3*sin(p.x*.2+p.y*.4)));gl_FragColor=vec4(q*k,1.);}`});
    this.f=new THREE.Mesh(new THREE.PlaneGeometry(190,130),m);this.f.position.z=-27;this.f.renderOrder=-6;this.f.frustumCulled=false;G.add(this.f);
    const R=UI.retrato;for(let i=0;i<18;i++){const g=i%3,z=g===0?-19+hash(i,1)*5:g===1?-9+hash(i,2)*4:3.4+hash(i,3)*2.4,n=new Lam(330,190,165,110,.021*(g===0?2.3:g===1?1.7:1.5)*(.8+.6*hash(i,5)),{pai:G,ordem:g===2?9:g===1?-3:-4,at:.3,a:[.8,.8,.24][g]}),X=n.limpa(),q=[['#4a4470','#8c80b4','#c8bce0'],['#5a5080','#a898c8','#e8dcf4'],['#6c6294','#b4a6d4','#f0e8fa']][g];
      for(const[k,dy]of[[0,0],[1,-6],[2,-13]])for(const[dx,yy,r]of[[-78,10,16],[-60,4,22],[-34,-8,28],[-4,-18,32],[26,-14,30],[52,-4,24],[76,8,17]])Px.elo(X,165+dx*1.3,116+yy+dy+6*(hash(i,dx)-.5),r*1.4*(.8+.4*hash(i,dx+3)),r*.95,q[k]);X.clearRect(0,136,330,54);n.fz=[.42,.8,1.5][g];n.lx=13-z*.62+(g===2?4:0);n.ly=(R?17:10)-z*.5;n.px=(hash(i,7)*2-1)*n.lx;n.py=(hash(i,8)*2-1)*n.ly;n.z=z;n.vr=hash(i,9)>.5?1:-1;this.L.push(n)}
    this.dens=1}
  static media(n,y0,y1){const im=Gfx.imgs[n],q=Plat.makeCanvas(1,1),x=q.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(im,0,im.height*y0,im.width,im.height*(y1-y0),0,0,1,1);const d=x.getImageData(0,0,1,1).data;return[d[0]/255,d[1]/255,d[2]/255]}
  // troca o lugar do fundo; d segundos. of: deslocamento [x, y] do desenho
  lugar(n,d=0,of=0){const U=this.U,t=Gfx.tex(n),T=Ceu8.media(n,0,.06),B=Ceu8.media(n,.93,1),poe=(a,o,c,f)=>{U[a].value=t;U[o].value.set(of,this.h);U[c].value.setRGB(...T);U[f].value.setRGB(...B)};const P=PALCOS[Object.keys(PALCOS).find(k=>PALCOS[k].ceu===n)];this.luz=P&&P.luz;this.nome=n;
    const M=Ceu8.media(n,.1,.6),mx=Math.max(...M)||1;this.corA.setRGB(...M.map(v=>lerp(1,v/mx,.6)*(.5+.34*mx)));if(!d){poe('a','oa','ta','ba');U.m.value=0;this.tr=0;this.cor.copy(this.corA);return}
    if(this.tr){U.a.value=U.b.value;U.oa.value.copy(U.ob.value);U.ta.value.copy(U.tb.value);U.ba.value.copy(U.bb.value)}poe('b','ob','tb','bb');U.m.value=0;this.tr=d}
  passo(dt,cx,cy){const U=this.U,k=1-Math.exp(-3*dt);this.v[0]+=(this.V[0]-this.v[0])*k;this.v[1]+=(this.V[1]-this.v[1])*k;this.G.position.set(cx,YV+cy,0);const o=U[this.tr?'ob':'oa'].value;for(const q of[U.oa.value,U.ob.value]){q.x-=this.v[0]*dt*.07;q.y=this.h}
    if(this.tr){U.m.value+=dt/this.tr;if(U.m.value>=1){U.a.value=U.b.value;U.oa.value.copy(o);U.ta.value.copy(U.tb.value);U.ba.value.copy(U.bb.value);U.m.value=0;this.tr=0}}
    this.cor.lerp(this.corA,k);if(this.luz){const a=Gfx.u.tinta.value,b=Gfx.u.sombra.value,L=this.luz;a.set(...[a.x,a.y,a.z].map((v,i)=>lerp(v,L.tinta[i],k)));b.set(...[b.x,b.y,b.z].map((v,i)=>lerp(v,L.sombra[i],k)))}
    for(const n of this.L){n.px+=(this.v[0]*n.fz+.25*n.vr)*dt;n.py+=this.v[1]*n.fz*dt;if(n.px>n.lx)n.px-=2*n.lx;if(n.px<-n.lx)n.px+=2*n.lx;if(n.py>n.ly){n.py-=2*n.ly;n.px=(Math.random()*2-1)*n.lx}if(n.py<-n.ly){n.py+=2*n.ly;n.px=(Math.random()*2-1)*n.lx}n.poe(n.px,n.py,n.z);n.m.color.copy(this.cor);n.M.visible=this.dens>0}}
  some(){Gfx.scene.remove(this.G);for(const n of this.L)n.some();this.f.geometry.dispose();this.f.material.dispose()}
}
// pedras do castelo em volume: lascas, blocos e pedaços de coluna, sempre girando
class Pedra8{
  static lista=[];
  static faz(tipo,s){const g=Cena.nivel(0,(M,G)=>{const o={cor:0xd8d0f0,fd:0};if(tipo==='coluna'){P3.torno(M,'t_colp','colp',0,-1.15,0,.0068,{N:12,o:{e:0x34343c},topo:1,base:1})}else if(tipo==='bloco'){M.caixa('t_marmore',0,-.45,0,1.7,.9,1.1,{s:.6,costas:1,e:0x2c2a38});M.caixa('t_ouro',0,-.5,0,1.76,.14,1.16,{s:.5,costas:1})}else if(tipo==='laje'){M.caixa('t_marmore',0,-.24,0,4.6,.5,1.5,{s:.5,costas:1,e:0x2c2a38});for(const x of[-1.7,0,1.7])M.caixa('t_ouro',x,-.27,0,.16,.56,1.56,{s:.5,costas:1})}else P3.massa(M,s%2?'t_marmore':'t_penedo',0,0,0,.72,.58,.6,s*7+2,{A:7,B:5,j:.3,s:.7,o:{e:0x2c2a38,cor:s%2?0xffffff:0xb8b0d8}})},{semLuz:1});g.traverse(m=>{m.castShadow=m.receiveShadow=false});return g}
  constructor(tipo,s=1,e=1){this.g=Pedra8.faz(tipo,s);this.e=e;this.g.scale.setScalar(e);this.w=[rnd(-2,2),rnd(-2,2),rnd(-2,2)];this.x=this.y=0;this.z=0;this.vx=this.vy=0;this.g.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6))}
  passo(dt){this.x+=this.vx*dt;this.y+=this.vy*dt;this.g.position.set(this.x,YV+this.y,this.z);this.g.rotation.x+=this.w[0]*dt;this.g.rotation.y+=this.w[1]*dt;this.g.rotation.z+=this.w[2]*dt}
  some(){Gfx.scene.remove(this.g);this.g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)Gfx.larga(m.material)})}
}
class Voo8{
  constructor(){const R=this.R=UI.retrato,F=folhaLuta('frosty'),at=ATLAS[F],d=Jogo.cfg.dif;this.ef=CHIBI.frosty*(at.corpo?at.ch/at.corpo:1/(CORPO[F]||.84))/PECAS.frosty.h;this.ed=R?.0168:.0215;this.xk=R?.67:1;this.yk=R?1.55:1;this.d0=R?21.5:16.6;
    this.dif=d==='historia'||d===0?0:d==='dificil'||d===2?2:1;this.max=[9,6,5][this.dif];this.folga=[1.3,1,.84][this.dif];this.vida=this.max;this.F={x:4,y:-1,g:0,fl:0,s:1,incl:-58,esp:18,bat:9,pose:0,ex:0,ey:0,kx:0,ky:0,vis:1,cor:0};this.D={x:-4,y:1,g:0,fl:0,s:1,kx:0,ky:0,vis:1};this.C={x:0,y:0,d:this.d0,rolo:0};
    this.ceu=this.novoCeu();this.v=new Voador(this.ed);this.M=new Montagem(300,280,150,150,this.ef,0);this.mo=new Molas();this.fa=0;this.t=0;this.b=0;this.slo=1;this.Q=[];this.T=[];this.La=[];this.P=[];this.fora=[];this.fx=[];this.selos=[];this.inv=0;this.rs=0;this.on=true;this.fase=0;this.ind=0;this.gm=new Puxao();this.leg=null;this.auto=Jogo.cfg.tempo==='auto'||!!Bat.robo;this.tent={}}
  novoCeu(){return new Ceu8()}
  // ---- inscricao: em que batida acontece o que ----
  em(b,f){this.Q.push({b,f})}
  // leva os valores de o ate P entre as batidas b0 e b1
  vai(o,P,b0,b1,ez=ease){this.T.push({o,P,b0,b1:Math.max(b1,b0+.01),ez,ini:null})}
  // gesto. k: corta | apara | puxa | onda | traco; d: direcao na tela; at: onde, em pixels; ok(q), nao()
  lance(b,k,d,at,o={}){const l=Math.hypot(...d)||1;this.La.push(Object.assign({b,k,d:[d[0]/l,d[1]/l],at,q:-1,fk:0,cor:COR_V[o.eco?'eco':k]},o,{W:(o.W||3.6)*(this.dif?1:1.2)}))}
  jan(L){const J=Traco.jan(),f=this.folga*(1+.12*(this.tent[this.fase]||0));return L.k==='puxa'?[.52*f,.1*f]:L.k==='apara'?[J.b0*1.15*f,J.b1*1.1*f]:[.4*f,.2*f]}
  tela(x,y,z=.3){return Gfx.projeta(x,YV+y,z)}
  fp(){const F=this.F;return[F.x*this.xk+F.ex+F.kx,F.y*this.yk+F.ey+F.ky]}dp(){const D=this.D;return[D.x*this.xk+D.kx,D.y*this.yk+D.ky]}
  // ---- entrada: o mesmo risco do mouse, ou a seta do teclado ----
  entrada(dt){const M=this.gm;let g=null;for(const k in SETA)if(In.come(k)){g={d:SETA[k],k};In.mao='tecla'}In.come('ok');const r=M.le(dt);if(r.d>=54&&M.arm){g={d:[r.dx/r.d,r.dy/r.d],x:r.x,y:r.y,m:1};M.usou()}if(!g||this.auto)return;if(this.emp&&this.emp.gesto(g))return;
    const L=this.La.filter(l=>l.q<0&&(l.b-this.b)*VB<this.jan(l)[0]+.16).sort((a,b)=>a.b-b.b);let l=L.find(l=>this.casa(l,g));if(!l){l=L[0];if(l&&l.k!=='corta'&&l.k!=='traco'&&!l.err){l.err=1;Som.toca('nao',{vol:.4})}return}
    const f=(l.b-this.b)*VB,J=this.jan(l);if(f>J[0]){l.cedo=1;return}this.fecha(l,l.k==='puxa'?f<.3?2:1:l.k==='apara'?f<J[0]*.5&&f>-J[1]*.65?2:1:2)}
  casa(l,g){let c=g.d[0]*l.d[0]+g.d[1]*l.d[1];if(g.k){if(l.livre)c=Math.abs(c);return c>.38}if(l.livre)c=Math.abs(c);if(c<.62)return false;if(l.k==='corta'||l.k==='traco'){const p=l.at();return Math.hypot(g.x-g.d[0]*30-p.x,g.y-g.d[1]*30-p.y)<(l.r||230)}return true}
  fecha(l,q){l.q=q;l.fk=0;const p=l.at();l.px=p;this.conta(l.k,q);if(q){this.seg=(this.seg||0)+1;if(l.k!=='traco')this.selo(q,p.x,p.y-26,l.k==='puxa'?q===2?'PERFEITO':'DESVIOU':l.k==='apara'?q===2?'PERFEITO':'SEGUROU':'');l.ok&&l.ok(q)}else{this.seg=0;this.selo(0,p.x,p.y-26,l.k==='puxa'?'PEGOU':'PASSOU');if(l.nao)l.nao();if(l.dano!==0)this.dano(l.dano||1)}}
  conta(k,q){if(!Bat.robo)Dica.conta({corta:'voo:corta',apara:'voo:apara',puxa:'voo:puxa',onda:'voo:onda',traco:'voo:traco'}[k]||k,q)}
  selo(q,x,y,t){if(t)this.selos.push({q,x,y,t,k:0})}
  dano(n){if(this.inv>0||this.cai)return;this.vida-=n;this.inv=.9;Som.toca('batida');Gfx.bate(.7);Bat.clarao(1,.5,.55,.55);const[x,y]=this.fp();Gfx.faisca(x,YV+y,.6,18,0xff90b0);this.F.cor=1;this.mo.chute('gir',420);if(this.vida<=0)this.cai=1}
  // ---- robo dos testes e a opcao de tempo automatico ----
  automatico(){for(const l of this.La)if(l.q<0&&this.b>=l.b-(l.k==='puxa'?.5:l.k==='corta'||l.k==='traco'?.2:0))this.fecha(l,Bat.robo?Bat.robo.q('df'):2)}
  // ---- o quadro ----
  passo(d0){const s=Math.sin;let dt=d0*this.slo*(Bat.robo?Bat.robo.ve||2:1);
    // segue a batida da musica sem ninguem ver
    if(this.musT!=null){const m=Som.tempo('final2');if(m!=null){const e=((m-this.musT-this.b*VB)/VB%1+1.5)%1-.5;if(Math.abs(e)>.03)dt*=1+clamp(e*.35,-.07,.07)}}
    this.t+=dt;this.b+=dt/VB;const b=this.b;this.entrada(d0);if(this.auto)this.automatico();for(const l of this.La)if(l.q<0&&(b-l.b)*VB>this.jan(l)[1])this.fecha(l,0);
    this.Q.sort((a,c)=>a.b-c.b);while(this.Q.length&&this.Q[0].b<=b)this.Q.shift().f();
    for(const q of this.T){if(b<q.b0||q.fim)continue;if(!q.ini){q.ini={};for(const k in q.P)q.ini[k]=q.o[k]}const k=clamp((b-q.b0)/(q.b1-q.b0),0,1),e=q.ez(k);for(const n in q.P)q.o[n]=lerp(q.ini[n],q.P[n],e);if(k>=1)q.fim=1}this.T=this.T.filter(q=>!q.fim);
    if(this.emp)this.emp.passo(dt);
    // ---- ela ----
    const F=this.F,D=this.D,mo=this.mo;this.inv=Math.max(0,this.inv-dt);if(this.foge&&b>this.foge.b)this.foge=null;const al=this.foge?this.foge.v:[0,0];F.ex+=(al[0]-F.ex)*Math.min(1,dt*(this.foge?17:6));F.ey+=(al[1]-F.ey)*Math.min(1,dt*(this.foge?17:6));F.kx*=Math.exp(-5*dt);F.ky*=Math.exp(-5*dt);D.kx*=Math.exp(-4*dt);D.ky*=Math.exp(-4*dt);F.cor=Math.max(0,F.cor-dt*3);
    this.fa+=dt*F.bat;const[fx,fy]=this.fp(),gir=mo.q('gir',0,dt,90,9),bx=.1*s(this.t*2.3),by=.13*s(this.t*3.1),X=this.M.limpa(),cab=mo.q('cab',-clamp((fx-(this.ax??fx))/Math.max(dt,.004)*(F.fl?-1:1)*2.2,-26,26)+5*s(this.t*9),dt,70,7);this.ax=fx;
    this.ela(X,cab);
    const fz=F.z||.25;poeGira(this.M,fx+bx,YV+fy+by,fz,(F.g+gir)*Math.PI/180,F.fl,F.s);this.M.r.mesh.visible=!!F.vis&&!(this.inv>0&&Math.floor(this.inv*14)%2);this.M.r.flash(1,.5,.6,F.cor*.7);this.fw=[fx+bx,fy+by];
    if((this.rs-=dt)<0&&F.ras){this.rs=.045;this.rastro(this.M,F.ras)}
    // ---- ele ----
    const v=this.v,p=v.p,[dx,dy]=this.dp();v.t+=dt;v.fa+=dt*p.bat;v.molas(Math.min(dt,.033));v.des();v.poe(dx+.12*s(this.t*1.9),YV+dy+.18*s(this.t*2.4),D.z||0,D.g*Math.PI/180,D.fl,D.s);v.M.r.mesh.visible=!!D.vis;if(this.gelado&&!(D.cor>0))v.M.r.flash(.72,.93,1,.45);else v.M.r.flash(1,.96,1,D.cor||0);D.cor=Math.max(0,(D.cor||0)-dt*5);if((this.rd=(this.rd||0)-dt)<0&&D.ras){this.rd=.06;this.rastro(v.M,D.ras)}
    // ---- pedras, efeitos, ceu, camera ----
    this.P=this.P.filter(q=>{q.passo(dt);if(q.f)q.f(dt);if(q.y<-(this.R?24:15)||q.y>(this.R?24:15)&&q.vy>0||Math.abs(q.x)>22||q.fim){q.some();return false}return true});this.fx=this.fx.filter(f=>{f.t=(f.t||0)+dt;return f.f(dt,f.t)!==false});const C=this.C;this.ceu.passo(dt,C.x*this.xk,C.y*this.yk);
    const V=this.ceu.v,sp=Math.hypot(...V);if(sp>7&&Math.random()<dt*sp*2.2){const c=Gfx.c,R=this.R;Gfx.p({x:c.x+rnd(-9,9)*(R?.7:1)-V[0]*.12,y:c.y+rnd(-6,6)*(R?1.8:1)-V[1]*.12,z:rnd(-3,3),vx:V[0]*1.6,vy:V[1]*1.6,s:rnd(.3,.7),s1:.2,cor:0xffffff,a:.5,vida:.26,tipo:'risco',est:.06})}
    Gfx.foca({x:C.x*this.xk,y:YV+C.y*this.yk,z:0,d:C.d*(this.R?1.12:1),yaw:C.yaw||0,pitch:C.pitch||0,fov:30,rolo:C.rolo});for(const l of this.La)if(l.q>=0)l.fk+=d0;this.La=this.La.filter(l=>l.q<0||l.fk<.5);for(const q of this.selos)q.k+=d0;this.selos=this.selos.filter(q=>q.k<.6);if(this.fala_&&(this.fala_.k+=d0)>this.fala_.d)this.fala_=null;if(this.leg&&(this.leg.k+=d0)>this.leg.d)this.leg=null;Gfx.u.croma.value*=Math.exp(-5*dt)}
  // ela no ar, sempre de asas abertas: as da folha, no tamanho dela, uma atras da outra em leque
  ela(X,cab){const F=this.F,s=Math.sin;if(F.pose)this.corpo(X,F.pose,cab);else Rig.rasante(X,150,150,{incl:F.incl,esp:F.esp,fase:this.fa,leque:this.leque(F.incl),cab:-8+cab*.6,sai:5*s(this.t*10)+cab*.3,per:8*s(this.t*5)})}
  leque(i){const a=clamp(4+(i+58)*.35,-14,26);return[a-12,a+22]}
  corpo(X,p,cab){const g=this.F.pg||0,M=Rig.aff(g,[142,112],[150,150]),q=n=>{const a=Rig.peca('frosty',p,n);return Rig.ap(M,[a[7],a[8]])},a=q('asa_d'),t=this.t;Rig.asaV(X,[a[0]+3,a[1]-9],this.fa-.3,1,-4);Rig.des(X,'frosty',p,M,{so:['cabelo'],g:{cabelo:cab}});Rig.asaV(X,[a[0]+3,a[1]+3],this.fa,0,34);Rig.des(X,'frosty',p,M,{fora:['asa_e','asa_d','cabelo'],g:{saia_e:6*Math.sin(t*9),saia_d:-6*Math.sin(t*9+1),saia_centro:4*Math.sin(t*8)}})}
  rastro(M,cor){const c=Plat.makeCanvas(M.W,M.H);c.getContext('2d').drawImage(M.c,0,0);const t=new THREE.CanvasTexture(c);if(M.r.flip){t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;t.offset.x=1}const r=M.r,m=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.42,alphaTest:.05,fog:false,depthWrite:false,color:new THREE.Color(...cor),side:THREE.DoubleSide}),k=new THREE.Mesh(GEO_Q,m);k.position.copy(r.g.position);k.position.x+=r.mesh.position.x;k.position.y=r.mesh.position.y;k.position.z-=.05;k.rotation.z=r.mesh.rotation.z;k.scale.copy(r.mesh.scale);k.renderOrder=1;Gfx.scene.add(k);Gfx.fxs.push({M:k,t:0,d:.24,f:u=>{m.opacity=.42*(1-u)}})}
  pedra(tipo,s,e,o){const q=new Pedra8(tipo,s,e);Object.assign(q,o);this.P.push(q);q.passo(0);return q}
  caco(x,y,n,f=1,cor=[0xe8e0ff,0xa89cd0,0xffe0a0]){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=rnd(2,9)*f;Gfx.p({x:x+rnd(-.4,.4),y:YV+y+rnd(-.4,.4),z:.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:9,s:rnd(.12,.42),s1:.05,cor:cor[i%cor.length],vida:rnd(.4,1),tipo:i%3?'caco':'ponto',vr:rnd(-9,9),normal:1})}}
  fala(q,t,d=1.3){this.fala_={q,t,k:0,d}}
  legenda(t,d=2.6){this.leg={t,k:0,d}}
  foge_(v,bs=1.5){this.foge={v:[v[0]*(this.R?1.7:2.3),v[1]*(this.R?3:2.5)],b:this.b+bs};Som.toca('vento',{tom:1.7,vol:.6});this.F.ras=[.6,1,.85];const k=this.b+1.1;this.em(k,()=>{this.F.ras=null});this.mo.chute('gir',v[0]*-260)}
  // golpe dela no dragao: risco, faisca, tranco
  talha(x,y,g,f=1,cor='gelo'){Som.toca('corte');Som.toca('impacto',{vol:.55});Gfx.talho(x,YV+y,.7,2.6*f,g,cor,{esp:.13,dur:.4,px:.016});Gfx.talho(x,YV+y-.12,.72,2.2*f,g+7,'luz',{esp:.05,dur:.3,px:.014,atraso:.03});Gfx.faisca(x,YV+y,.8,16,0xc8f4ff);Gfx.bate(.35*f);Bat.para(.07);this.D.cor=.8}
  // ---- desenho por cima ----
  ui(){const X=UI.x,W=UI.W,H=UI.H,R=UI.retrato;X.save();X.lineCap='round';for(const l of this.La)this.marca(l,X);X.restore();if(this.emp)this.emp.ui(X,W,H,R);if(this.gm.ink.length>1&&In.mao!=='tecla')Bat.tinta(this.gm.ink,'255,255,255',.95,.9);
    if(this.kf&&!this.La.some(l=>l.k==='traco'&&l.q<0&&l.b-this.b<l.W)){X.save();X.translate(UI.W*(R?.5:.56),UI.H*(R?.42:.47));this.marcaT({kj:this.kf.k,i:this.kf.i,z:R?3.6:4.2,cor:COR_V.traco},X,1,0,-1);X.restore()}
    if(this.riscoG&&this.fase===3){const[a,b]=this.guarda(),p=this.tela(a,b),q=this.tela(a+.1,b),z=q.x-p.x;X.save();X.translate(p.x,p.y);X.rotate(2.05);for(const[w,c]of[[.3,'rgba(255,200,90,.5)'],[.13,'#fff6d8']]){X.lineWidth=z*w;X.lineCap='round';X.strokeStyle=c;X.beginPath();X.moveTo(-z*1.1,0);X.lineTo(z*1.1,0);X.stroke()}X.restore()}
    for(const q of this.selos)UI.t(q.t,q.x,q.y-20-q.k*46,{s:q.q===2?32:26,p:800,al:'center',c:q.q===2?'#fff':q.q?'#9fe4ff':'#ff8a96',a:1-Math.pow(q.k/.6,2)});
    if(this.tit&&this.fase===0&&this.b<6){const a=Math.min(1,this.b*1.2,(6-this.b)*1.4);UI.t('Vorthrax, sem coleira',R?W/2:W*.74,H*(R?.62:.66),{s:R?46:60,f:'g',al:'center',c:'#fff0ff',a,b:9,max:R?W-40:W*.46})}
    this.barra(X,W,H,R);if(this.fala_&&this.falaP){const f=this.fala_,p=this.falaP[f.q]&&this.falaP[f.q]();if(p){const l=UI.larg(trad(f.t),{s:25,p:800})+36,x=clamp(p.x-l/2,10,W-l-10),a=Math.min(1,f.k*8,(f.d-f.k)*5);X.save();X.globalAlpha=a;X.fillStyle='#fffaf0';UI.forma(x,p.y-44,l,44,10);X.fill();X.lineWidth=2.5;X.strokeStyle='#4a3a70';X.stroke();X.restore();UI.t(f.t,x+l/2,p.y-14,{s:25,p:800,al:'center',c:'#2a2050',b:0,a})}}
    if(this.leg){const l=this.leg,a=Math.min(1,l.k*4,(l.d-l.k)*3);UI.t(l.t,W/2,H*(R?.8:.88),{s:R?26:32,p:700,al:'center',c:'#fff',a,max:W-40,b:7})}
    const d=this.dica();if(d&&!this.leg)UI.t(d[0],W/2,H*(R?.86:.93),{s:R?26:30,p:800,al:'center',max:W-24,c:`rgb(${d[1]})`})}
  dica(){if(this.auto)return null;const l=this.La.filter(l=>l.q<0&&l.b-this.b<l.W).sort((a,b)=>a.b-b.b)[0];if(!l)return null;const k='voo:'+l.k;if(!(Dica.erros(k)>=4||(l.k==='onda'||l.k==='traco')&&Dica.mostra(k)&&l.t))return null;const m=In.mao==='tecla'?'tecla':'mouse',T={corta:{mouse:'RISQUE por cima da linha branca',tecla:'SETA na direção da linha branca'},apara:{mouse:'RISQUE de volta no inimigo',tecla:'SETA para o lado do inimigo'},puxa:{mouse:'PUXE na direção da seta',tecla:'APERTE a direção da seta'},onda:{mouse:'RISQUE na direção da seta',tecla:'APERTE a direção da seta'},traco:{mouse:'RISQUE cada traço do kanji',tecla:'APERTE a direção de cada traço'}}[l.k];return[T[m],l.cor]}
  // a marca de cada gesto. enche do rabo para a ponta; cheia, e a hora
  marca(l,X){const f=l.b-this.b,q=l.q;if(q<0&&f>l.W)return;const p=q>=0?l.px:l.at(),u=clamp(1-f/l.W,0,1),J=this.jan(l),hora=q<0&&f*VB<J[0]&&f*VB>-J[1],R=UI.retrato,c=l.cor,e=(R?.86:1)*(l.e||1),a=q>=0?Math.max(0,1-l.fk/.3):Math.min(1,(l.W-f)*2.4);if(a<=0)return;X.save();X.globalAlpha=a;X.translate(p.x,p.y);
    if(l.k==='traco'){this.marcaT(l,X,u,hora,q);X.restore();return}
    X.rotate(Math.atan2(l.d[1],l.d[0]));const s=e*(q>=0?q?1+l.fk*1.2:1:hora?1.12+.05*Math.sin(UI.T*22):1);X.scale(s,s);
    if(l.k==='corta'){const L=l.L||172;X.lineWidth=15;X.strokeStyle='rgba(5,9,30,.6)';X.beginPath();X.moveTo(-L,0);X.lineTo(L,0);X.stroke();X.lineWidth=7;X.setLineDash([20,15]);X.strokeStyle=`rgba(${c},.75)`;X.beginPath();X.moveTo(-L,0);X.lineTo(L,0);X.stroke();X.setLineDash([]);X.lineWidth=hora?12:9;X.strokeStyle=q===0?'#ff8a96':hora||q>0?'#fff':`rgb(${c})`;X.beginPath();X.moveTo(-L,0);X.lineTo(-L+2*L*(q>=0?1:u),0);X.stroke();X.fillStyle=hora||q>0?'#fff':`rgb(${c})`;for(const z of l.livre?[1,-1]:[1]){X.beginPath();X.moveTo(z*(L+30),0);X.lineTo(z*(L-6),-19);X.lineTo(z*(L-6),19);X.closePath();X.lineWidth=5;X.strokeStyle='rgba(5,9,30,.7)';X.stroke();X.fill()}}
    else{const S=l.k==='puxa'?1.12:1.04,pa=()=>{X.beginPath();X.moveTo(74,0);X.lineTo(16,-50);X.lineTo(16,-21);X.lineTo(-66,-21);X.lineTo(-66,21);X.lineTo(16,21);X.lineTo(16,50);X.closePath()};X.scale(S,S);pa();X.lineJoin='round';X.lineWidth=15;X.strokeStyle='rgba(5,9,30,.8)';X.stroke();X.fillStyle='rgba(8,14,44,.72)';X.fill();X.lineWidth=5;X.strokeStyle=q===0?'#ff8a96':hora||q>0?'#fff':`rgb(${c})`;X.stroke();X.save();pa();X.clip();X.fillStyle=q===0?'#ff8a96':hora||q>0?'#fff':`rgb(${c})`;X.fillRect(-70,-60,150*(q>=0?1:u),120);X.restore()}
    X.restore()}
  // ---- traços de kanji escritos no ar ----
  marcaT(l,X,u,hora,q){const K=KANJI[l.kj].s,z=l.z||3.4;X.scale(z*(1.12),z);K.forEach((P,i)=>{const feito=i<l.i||i===l.i&&q>0,ag=i===l.i&&q<=0,n=P.length-1,lin=(k,c,w)=>{X.lineWidth=w;X.strokeStyle=c;X.beginPath();X.moveTo(...P[0]);for(let j=1;j<=n;j++){const t=k*n-j+1;if(t>=1)X.lineTo(...P[j]);else{if(t>0)X.lineTo(lerp(P[j-1][0],P[j][0],t),lerp(P[j-1][1],P[j][1],t));break}}X.stroke()};X.lineJoin='round';
      if(ag){lin(1,'rgba(5,9,30,.7)',9);lin(1,`rgba(${l.cor},.35)`,6);lin(q===0?1:u,q===0?'#ff8a96':hora?'#fff':`rgb(${l.cor})`,hora?6.6:5);const a=P[n],b=P[n-1]||P[0],g=Math.atan2(a[1]-b[1],a[0]-b[0]);X.save();X.translate(...a);X.rotate(g);X.fillStyle=hora?'#fff':`rgb(${l.cor})`;X.beginPath();X.moveTo(11,0);X.lineTo(-2,-8);X.lineTo(-2,8);X.closePath();X.fill();X.restore()}else if(feito||i<l.i){lin(1,'rgba(70,170,255,.55)',9);lin(1,'#eafaff',4.6)}else if(l.prox)lin(1,'rgba(232,242,255,.16)',5)})}
  barra(X,W,H,R){const w=R?W-40:460,x=W/2-w/2,y=R?70:22;UI.painel(x,y,w,48,{fio:0});for(let i=0;i<this.max;i++){const cx=x+24+i*22;X.save();X.translate(cx,y+24);X.rotate(.7854);X.fillStyle=i<this.vida?'#8fe4ff':'rgba(30,30,70,.9)';X.strokeStyle='#e8f8ff';X.lineWidth=2;X.beginPath();X.rect(-6.5,-6.5,13,13);X.fill();X.stroke();X.restore()}
    const bx=x+30+this.max*22,bw=w-(bx-x)-20,k=clamp(1-(this.fase+Math.min(1,this.b/(this.dur||60)))/5,0,1);X.fillStyle='rgba(8,10,34,.9)';X.fillRect(bx,y+18,bw,12);X.fillStyle='#d08aff';X.fillRect(bx+bw*(1-k),y+18,bw*k,12);X.fillStyle='#fff';X.fillRect(bx+bw*(1-k)-2,y+15,4,18);for(let i=1;i<5;i++){X.fillStyle='rgba(255,255,255,.5)';X.fillRect(bx+bw*i/5-1,y+16,2,16)}}
  limpa(){this.Q=[];this.T=[];this.La=[];this.emp=null;this.foge=null;for(const q of this.P)q.some();this.P=[];for(const f of this.fx)if(f.some)f.some();this.fx=[];this.slo=1;this.fala_=this.leg=this.kf=null;this.riscoG=0;this.gelado=0;this.v.asa.fill(0);this.v.ga.fill(1);Object.assign(this.F,{ex:0,ey:0,kx:0,ky:0,pose:0,vis:1,ras:null,s:1,z:.25,pg:0});Object.assign(this.D,{kx:0,ky:0,ras:null,vis:1,s:1,z:0});Object.assign(this.v.p,{bat:10.5,amp:1,ab:0,pes:0,cab:0,boca:0,cau:0,cur:0,tr:16,tr2:22,fr:30,fr2:34});Object.assign(this.C,{x:0,y:0,d:this.d0,rolo:0,yaw:0,pitch:0})}
  some(){this.limpa();this.on=false;this.ceu.some();this.v.some();this.M.some()}
}
{const u0=Hist.ui;Hist.ui=function(){if(this.vo&&this.vo.on)this.vo.ui();u0.call(this)}}
