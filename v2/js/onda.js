// Chá Gelado, o golpe em dupla da Frosty com a Baleia: o chá que não para de sair vira uma onda, a Baleia surfa na bandeja com o esfregão de remo,
// a Frosty voa na frente, corta a onda, ela congela e quebra em cima dos inimigos. A xicara volta inteira.
// A onda e um desenho chapado no pixel da arte, feito na placa de video: agua subindo pela parede, luz passando na crista, fios de luz, espuma e gelo.
const curvaB=(a,b,c,d,n=60)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])});
class OndaCha{
  // X de -170 a 450 e Y de 0 a 200, na medida da onda cheia (165 de altura)
  constructor(e,pal){this.e=e;const X0=-170,W=620,D=new Float32Array(W*4).fill(-9),poe=(P,c,f)=>{for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],x0=Math.round(Math.min(a[0],b[0])),x1=Math.round(Math.max(a[0],b[0]));for(let x=x0;x<=x1;x++){const k=b[0]===a[0]?0:clamp((x-a[0])/(b[0]-a[0]),0,1),y=lerp(a[1],b[1],k),j=(x-X0)*4+c;if(j>=0&&j<W*4)D[j]=D[j]===-9?y:f(D[j],y)}}};
    poe(curvaB([430,0],[240,22],[130,158],[10,166]),0,Math.max);poe(curvaB([10,166],[-50,176],[-114,150],[-114,96]),0,Math.max);poe(curvaB([-114,96],[-92,132],[-30,118],[-30,58]),1,Math.max);poe(curvaB([-30,58],[-34,30],[-76,7],[-160,0]),2,Math.max);
    const T=this.T=new THREE.DataTexture(D,W,1,THREE.RGBAFormat,THREE.FloatType);T.minFilter=T.magFilter=THREE.NearestFilter;T.needsUpdate=true;
    // os pedaços em que ela quebra: cada um e a mesma onda vista por uma celula
    this.S=[];for(let i=0;i<18;i++){const x=-90+i*27+(hash(i,3)-.5)*30,h=x>10?165*Math.pow(1-(x-10)/430,1.5):140;this.S.push(new THREE.Vector2(x,(i%3+.5)/3*h*(.7+.3*hash(i,5))))}
    const U=this.U={c:{value:T},n:{value:Gfx.ruido},t:{value:0},g:{value:0},r:{value:0},px:{value:1},S:{value:this.S},luz:{value:new THREE.Color(1,1,1)}};
    this.mk=cel=>new THREE.ShaderMaterial({transparent:true,depthWrite:true,side:THREE.DoubleSide,uniforms:Object.assign({cel:{value:cel}},U),vertexShader:'varying vec2 v;uniform float cel;uniform vec2 S[18];void main(){v=position.xy+(cel<-.5?vec2(0.):S[int(cel+.5)]);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 v;uniform sampler2D c,n;uniform float t,g,r,px,cel;uniform vec2 S[18];uniform vec3 luz;
float N(vec2 p){return texture2D(n,p).r;}
void main(){vec2 q=(floor(v/px)+.5)*px;float X=q.x,Y=q.y;if(X<-169.||X>449.)discard;
 float d1=0.,d2=1e9,id=0.;if(cel>-.5||g>0.)d1=1e9;if(d1>1.)for(int i=0;i<18;i++){vec2 w=q-S[i];w.y*=.8;float d=length(w+vec2(sin(q.y*.13+float(i))*3.,0.));if(d<d1){d2=d1;d1=d;id=float(i);}else if(d<d2)d2=d;}
 if(cel>-.5&&abs(id-cel)>.5)discard;
 vec4 k=texture2D(c,vec2((X+170.)/620.,.5));
 // o gelo nasce no corte e corre para tras, em dentes
 float fr=g*640.-(X+160.)-abs(Y-90.)*.35+(N(vec2(X*.013,Y*.013))-.5)*130.,ice=step(0.,fr),tt=t*(1.-ice);
 float bal=(1.-ice)*(2.6*sin(X*.045-t*7.)+1.4*sin(X*.11+t*9.)),T=k.r+bal*step(-100.,X);
 // espuma na crista: rolos que sobem e descem; no gelo, viram pontas
 float cr=smoothstep(330.,120.,X),b1=N(vec2(X*.021-tt*.32,tt*.21)),b2=N(vec2(X*.055-tt*.5,.3+tt*.3)),fo=cr*mix(3.+15.*smoothstep(.35,.75,b1)+6.*(b2-.4),2.+11.*max(0.,1.-abs(fract(X*.052+N(vec2(X*.01,.7)))-.5)*2.6),ice);
 bool labio=X<-30.;float teto=k.g+(1.-ice)*2.*sin(X*.13+t*8.)-ice*13.*max(0.,1.-abs(fract(X*.07)-.5)*3.)*step(X,-36.);
 bool corpo=k.r>-5.&&Y<T&&(!labio||Y>teto),crista=k.r>-5.&&Y>=T&&Y<T+fo;float pb=k.b+(1.-ice)*(5.*N(vec2(X*.03-t*.4,t*.5))+2.);bool pe=k.b>-5.&&Y<pb;
 if(!corpo&&!crista&&!pe)discard;
 float dt=T-Y,lb=smoothstep(30.,-90.,X)*step(Y,T+30.);
 // a agua sobe pela parede: listras finas no sentido da subida, que entortam para a crista
 float qy=clamp(Y/max(T,30.),0.,1.);vec2 f=vec2(X+(1.-qy)*(1.-qy)*-95.+(N(vec2(X*.006,Y*.006-tt*.2))-.5)*46.,Y);float a=N(vec2(f.x*.0085,f.y*.0042-tt*.38)),b=N(vec2(f.x*.024+.4,f.y*.0105-tt*.7)),cc=N(vec2(f.x*.016+N(vec2(X,Y)*.006+tt*.05)*.6,f.y*.012-tt*.3));
 float s=.24+.34*clamp(Y/max(T,1.),0.,1.)+(a-.5)*.62+(b-.5)*.42;
 s+=.30*(1.-ice)*smoothstep(.80,1.,sin((dt+10.*N(vec2(X*.012,tt*.25))+X*.05)*.21-t*2.6))*smoothstep(4.,18.,dt)*smoothstep(150.,60.,dt)*(.4+b);  // cristas pequenas que sobem pela parede
 s-=.42*smoothstep(46.,-34.,X)*smoothstep(T-22.,T-60.,Y);          // sombra dentro do tubo
 s+=.40*exp(-max(dt,0.)/16.)*cr;                                    // luz atravessando a crista
 s+=.22*lb*smoothstep(teto+26.,teto,Y);
 float ca=smoothstep(.055,.0,abs(cc-.5))*smoothstep(6.,40.,dt);s+=ca*.42*(1.-ice);          // fios de luz
 float dit=(mod(floor(v.x/px)+floor(v.y/px),2.)-.5)*.07;
 vec3 c0=mix(vec3(.23,.09,.05),vec3(.06,.16,.42),ice),c1=mix(vec3(.45,.20,.07),vec3(.13,.36,.72),ice),c2=mix(vec3(.70,.39,.13),vec3(.30,.62,.93),ice),c3=mix(vec3(.92,.66,.31),vec3(.62,.87,1.),ice),c4=mix(vec3(1.,.93,.78),vec3(.95,1.,1.),ice);
 if(ice>.5){s=.30+.34*clamp(Y/max(T,1.),0.,1.)+(a-.5)*.5+(fract(id*.37)-.5)*.34+.22*exp(-max(dt,0.)/12.);s+=.5*smoothstep(3.,0.,abs(fract((X*.6+Y)*.011+fract(id*.61))-.5)*60.)*.6;}
 float I=s+dit;vec3 o=I<.14?c0:I<.40?c1:I<.66?c2:I<.92?c3:c4;float al=1.;
 if(crista||(corpo&&dt<3.+5.*b1*cr)){float h=crista?(Y-T)/max(fo,.1):-.2;float z=N(vec2(X*.05-tt*.3,Y*.05+tt*.2));o=(z+h*.5)>.62?c4:(z+h*.5)>.40?mix(c4,c3,.55):c3;}
 if(pe&&!corpo){float h=Y/max(pb,1.);o=h>.55?c4:h>.25?c3:c2;}
 // contorno escuro por dentro e a borda molhada do tubo
 if(corpo&&labio&&Y<teto+2.2*px)o=mix(c1,c4,step(.5,N(vec2(X*.06+tt,.2)))*.7);
 if(ice<.5)al=mix(1.,.80,lb*smoothstep(60.,10.,dt)*step(3.,dt));
 // frente do gelo: uma linha branca que avança
 if(g>.001&&fr>0.&&fr<16.)o=vec3(1.);else if(g>.001&&fr<=0.&&fr>-9.)o=mix(o,vec3(.8,.95,1.),.6);
 // rachaduras: seguem os pedaços em que ela vai quebrar
 float ra=d2-d1,al2=r*560.-length(q-vec2(-60.,96.));if(ice>.5&&al2>0.){if(ra<1.5)o=vec3(.05,.13,.36);else if(ra<4.)o=vec3(1.);}
 if(cel>-.5&&ra<2.5)o=vec3(.9,.98,1.);
 gl_FragColor=vec4(o*luz,al);}`.replace(/vec3\(\.23,\.09,\.05\)|vec3\(\.45,\.20,\.07\)|vec3\(\.70,\.39,\.13\)|vec3\(\.92,\.66,\.31\)|vec3\(1\.,\.93,\.78\)/g,q=>pal?pal[q]||q:q)});
    const g=new THREE.PlaneGeometry(620,205);g.translate(X0+310,102,0);this.geo=g;this.M=new THREE.Mesh(g,this.mk(-1));this.M.frustumCulled=false;this.M.renderOrder=2;this.M.visible=false;Gfx.scene.add(this.M);this.P=null;
    const h=Gfx.hemi,s=Gfx.sol;if(h&&s){const c=new THREE.Color(h.color).multiplyScalar(h.intensity).add(new THREE.Color(s.color).multiplyScalar(s.intensity*.55)),m=Math.max(c.r,c.g,c.b)||1;this.U.luz.value.copy(c.multiplyScalar(1/m)).lerp(new THREE.Color(1,1,1),.35)}}
  // x: mundo; h: altura de 0 a 1; sq: achata (1 = normal)
  poe(x,z,h,sq=1){this.M.visible=h>.02;this.w=h;const s=this.e*h;this.M.position.set(x,0,z);this.M.scale.set(s,s*sq*ESTICA,1);this.U.px.value=1/Math.max(.25,h);this.x=x;this.z=z}
  anda(t){this.U.t.value=t}
  // ponto da crista em X (medida da onda), no mundo
  topo(X,h=this.w){const D=this.T.image.data,j=clamp(Math.round(X+170),0,619)*4;return[this.x+X*this.e*h,Math.max(0,D[j])*this.e*h*ESTICA*(this.sq||1)]}
  quebra(){this.M.visible=false;const B=this.S.map(()=>[1e9,1e9,-1e9,-1e9]);for(let x=-168;x<450;x+=5)for(let y=-2;y<200;y+=5){let m=1e9,k=0;this.S.forEach((q,i)=>{const d=Math.hypot(x-q.x+Math.sin(y*.13+i)*3,(y-q.y)*.8);if(d<m){m=d;k=i}});const b=B[k];b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}this.P=this.S.map((s,i)=>{const b=B[i],g=new THREE.PlaneGeometry(Math.max(1,b[2]-b[0]+14),Math.max(1,b[3]-b[1]+14));g.translate((b[0]+b[2])/2-s.x,(b[1]+b[3])/2-s.y,0);const m=this.mk(i);const M=new THREE.Mesh(g,m);M.frustumCulled=false;M.renderOrder=3;M.scale.copy(this.M.scale);M.position.set(this.x+s.x*this.e*this.w,s.y*this.e*this.w*ESTICA,this.z+.04+i*.004);Gfx.scene.add(M);const f=hash(i,9);
      return{M,vx:-(2.4+3.2*f)-(s.x>150?1.6:0),vy:2.2+4.6*hash(i,4)*(1-clamp(s.x/420,0,.7)),vr:(hash(i,7)-.5)*7,q:0,k:0}})}
  // pedaços: voam para cima dos inimigos, batem no chao, quicam e somem
  passo(dt){if(!this.P)return;for(const p of this.P){p.k+=dt;p.vy-=13*dt;p.M.position.x+=p.vx*dt;p.M.position.y+=p.vy*dt;p.M.rotation.z+=p.vr*dt;if(p.M.position.y<.1&&p.vy<0){p.M.position.y=.1;if(p.q<2){Gfx.caco(p.M.position.x,.3,this.z+.3,3,.6)}p.q++;p.vy*=-.32;p.vx*=.5;p.vr*=.4}const k=clamp((p.k-.75)/.5,0,1),s=1-k*k;p.M.scale.set(this.e*this.w*s,this.e*this.w*ESTICA*s,1);p.M.visible=k<1}}
  some(){Gfx.scene.remove(this.M);this.M.material.dispose();this.geo.dispose();this.T.dispose();if(this.P)for(const p of this.P){Gfx.scene.remove(p.M);p.M.geometry.dispose();p.M.material.dispose()}}
}
Object.assign(DESENHOS.gelado,{T:[.3]});GOLPES.gelado.cena='ondaDupla';
Object.assign(Bat,{
  *ondaDupla(u,g,AL,acerta,pos,cx){const b=this.b,p=b.par(u,g),v=this.v(u);if(!p){yield* this.bate(yield* this.traca(g,pos,v),acerta);return}
    const F=this.v(u.id==='frosty'?u:p),A=this.v(u.id==='baleia'?u:p),e=A.s.hc/PECAS.baleia.h,ky=e*ESTICA,Z=1.15,ap=this.apert,XB=2.0*ap,XF=XB+1.6,L=lerp,R=UI.retrato,curto=Jogo.cfg.rapido&&Jogo.flags.viuOnda,s=Math.sin,sm=k=>k*k*(3-2*k),inn=k=>k*k*k;Jogo.flags.viuOnda=1;
    const K0=new Corrida(this.op.palco||'cais'),O=new OndaCha(e);yield* this.marcas(A,XB,F,XF,Z);yield* espera(curto?.05:.2);
    const V=2.05,C=V+(curto?1.5:2.2),T={vira:.3,poca:.42,agacha:1.05,sobe:1.25,vai:V,corta:C,hit:C+.62,boom:C+1.05,pousa:C+2.15,volta:C+1.3,acaba:C+2.65};
    const f=new Filme(this,{v,g,QT:[.62,V+.45,C-.16],TX:['Sirva sem parar!','Surfe a crista!','Corte e congele!'],cores:['cha','baleia','frosty'],ve:(curto?1.5:1.08)*(this.robo?2:1),riscos:i=>Filme.area([[[-40,-150],[-96,-60],[-88,50],[0,118],[170,128]],[[320,70],[190,-40],[40,-120],[-120,-96],[-180,10],[-300,40]],[[250,-70],[-240,130]]][i],{y:[10,0,0][i],reto:i===2}),feito:i=>Som.toca(['xicara','onda','corte'][i])});f.fim=T.volta;
    const n=f.n,K=(a,c)=>f.K(a,c),faz=(k,t,q)=>f.faz(k,t,q),mo=new Molas(),M2=new Montagem(360,340,190,190,e,.7),M3=new Montagem(300,280,160,200,e,.6),VJ=AL.filter(q=>q.vivo).map(q=>this.v(q)),ver=(w,q)=>{w.s.g.visible=q};let d=0,vel=0,ult=0,esp=0,go=0,bx=XB,by=0,ba=0,jx=0,jy=0;
    const cam=(o,c)=>{this.camBase(o);if(c)Object.assign(Gfx.g,c);if(f.dx)K0.cam()},meio=()=>{const q=VJ.filter(w=>w.s.g.visible);return q.length?q.reduce((s,w)=>s+w.px,0)/q.length:cx};
    const gota=(x,y,q,o={})=>{for(let i=0;i<q;i++)Gfx.p({x:x+rnd(-.2,.2),y:y+rnd(-.15,.15),z:Z+.1,vx:(o.vx||0)+rnd(-1.4,1.4),vy:(o.vy||0)+rnd(-.4,1.6),g:8,s:rnd(.07,.22),s1:.03,cor:o.gelo?[0xdff6ff,0x9fe4ff,0xffffff][i%3]:[0xffefc8,0xe8a850,0xc07830][i%3],a:.95,vida:rnd(.3,.7),tipo:o.gelo?'caco':i%4?'ponto':'anel',solo:1})};
    // a poça: elipse chapada que cresce no chao, antes da onda
    const poca=new THREE.Mesh(Cena.gS||(Cena.gS=new THREE.CircleGeometry(1,14)),new THREE.MeshBasicMaterial({color:0xb06c28,transparent:true,opacity:.95})),pocb=new THREE.Mesh(poca.geometry,new THREE.MeshBasicMaterial({color:0xe0a050,transparent:true,opacity:.95}));const fio=[0xb06c28,0xf0c070].map((c,i)=>{const ge=new THREE.PlaneGeometry(1,1,1,6),P=ge.attributes.position;for(let j=0;j<P.count;j++){const h=.5-P.getY(j);P.setX(j,P.getX(j)*(.3+.7*Math.min(1,h*4))+(i?0:.0)-.35*Math.max(0,1-h*5)*-1)}const m=new THREE.Mesh(ge,new THREE.MeshBasicMaterial({color:c}));m.visible=false;Gfx.scene.add(m);return m});for(const m of[poca,pocb]){m.rotation.x=-Math.PI/2;m.visible=false;m.renderOrder=1;Gfx.scene.add(m)}
    try{yield* f.roda(T.acaba,(t,dt,d0)=>{const te=TERRA[this.op.palco]||0xe8f0ff,H=.62+.2*n[0];
        faz('i',0,()=>{A.q(3);f.fala(A,'Mais um pouquinho...');Gfx.vel=5;Gfx.foca({x:XB+.2,y:1.4,z:.3,d:R?10.6:8.8,yaw:.05,pitch:.14})});
        faz('vira',T.vira,()=>Som.toca('cha'));
        faz('ag',T.agacha,()=>{Som.toca('onda',{vol:.6});cam({x:.6,d:14.6,y:2.3});Gfx.vel=3.6});
        faz('sobe',T.sobe,()=>{Som.toca('onda');ver(A,false);ver(F,false);Gfx.bate(.3);this.para(.05);f.fala(A,'Onda do chá!');mo.chute('cab cau sai',220);gota(XB+.8,.6,26,{vy:4});Gfx.poeira(XF,Z,8,te,1.4)});
        faz('vai',T.vai,()=>{Som.toca('vento');Som.toca('onda',{tom:.85});f.dx=K0.DX;K0.entra();for(const w of VJ)w.x=w.hx+f.dx;Object.assign(Gfx.g,{x:.1*ap+f.dx,y:2.5,z:.3,d:R?15.4:14.2,yaw:.06,pitch:.13});Gfx.vel=2.4});
        const cor=t>=T.vai,ge=clamp((t-T.corta)/.5,0,1),cab=mo.q('cab',cor&&!ge?8+7*s(t*9):3*s(t*3),dt,70,6),cau=mo.q('cau',cor?-4+16*s(t*6.5):9*s(t*6),dt,60,5),sai=mo.q('sai',cor?4+4*s(t*11):2*s(t*3),dt,90,7),fc=mo.q('fc',cor?-8+7*s(t*10):0,dt,70,6),fs=mo.q('fs',cor?5*s(t*12):0,dt,90,7);
        // ---- serve: o chá escorre da xícara e vira poça ----
        if(t<T.sobe){const k=K(T.vira,T.vira+.14),q=K(T.poca,T.sobe),ag=K(T.agacha,T.sobe),kv=sm(K(T.vira-.2,T.vira+.05)),sv=kv*(1-sm(K(T.agacha,T.agacha+.15))),PX=Rig.serve(M3.limpa(),M3.ox,M3.oy,sv,{cab:4*s(t*4)+cab*.3,cau:9*s(t*7),sai:sai});M3.poe(XB,.02+.05*s(ag*3.14*3)*(ag>0),Z);ver(A,false);const xx=XB+(PX[0]+5-M3.ox)*e,yc=(M3.oy-PX[1]+8)*ky;if(k>0){const cai=yc*k,yb=yc-cai;fio.forEach((m,i)=>{m.visible=true;const g=(i?.055:.13)*(1+.18*s(t*40+i));m.scale.set(g,cai,1);m.position.set(xx-.02+i*.02+.012*s(t*31),yb+cai/2,Z+.1+i*.01)});if(k>=1)gota(xx,.08,f.tr?1:2,{vy:1.2});if(q>0&&Math.random()<.5)gota(xx-.18,.12,1,{vy:1.5})}
          const r=(.35+2.7*Math.pow(q,1.3))*(1-.35*ag*ag);poca.visible=pocb.visible=q>0;poca.position.set(xx+.9*q+1.2*ag*ag,.03,Z-.1);poca.scale.set(r*1.05,r*.26,1);pocb.position.set(poca.position.x+.03,.034,Z-.06);pocb.scale.set(r*.92,r*.2,1);A.y=0;if(ag>.3&&Math.random()<.6)gota(poca.position.x+rnd(-r,r),.1,1,{vy:2.4})}
        else{A.ro=0;poca.visible=pocb.visible=false;for(const m of fio)m.visible=false}
        // ---- a onda: agacha, sobe passando do ponto, e corre ----
        if(t>=T.agacha&&t<T.boom){const k=K(T.sobe,T.vai),q=K(T.agacha,T.sobe),h=t<T.sobe?.14+.12*q:H*L(.22,1,passaDo(k)),sq=t<T.sobe?.5-.2*sm(q):1+.16*s(k*3.1416)*(1-k)-.05*s(t*6)*(1-ge),x=t<T.vai?L(XB+2.6,XB-1.15,sm(k)):XB-1.15+.14*s(t*2.2)-1.1*sm(K(T.corta+.35,T.boom));O.sq=sq;O.poe(x+f.dx,Z-.12,h,sq);O.anda(t);O.U.g.value=ge;O.U.r.value=K(T.corta+.45,T.boom)}
        // ---- a corrida ----
        if(f.dx){const dx=f.dx,alvo=t<T.corta?21+7*n[1]:4;vel+=(alvo-vel)*Math.min(1,dt*(t<T.corta?4:6));d+=vel*dt;K0.anda(d);if(Gfx.vel<4)Gfx.vel+=d0*1.6;if(t-ult>.05&&t<T.corta){ult=t;if(!f.tr)K0.vento(3,24);const[tx,ty]=[O.x-113*e*O.w,96*ky*O.w];gota(tx,ty,f.tr?1:4,{vx:vel*.18,vy:-1.6});gota(O.x-120*e*O.w,.25,f.tr?1:4,{vx:vel*.25,vy:1.8});for(let i=0;i<2;i++){const[cx_,cy_]=O.topo(rnd(-90,200));gota(cx_,cy_+.1,1,{vx:vel*.3,vy:1})}}
          const en=K(T.corta-.1,T.corta+.32),so=inn(K(T.vai,T.vai+.4));for(const w of VJ)w.x=w.hx+dx-(t<T.corta-.2?so*16:(1-easeOut(en))*9);faz('ve',T.corta-.12,()=>{cam({x:-.7*ap,d:R?15.6:15.2,y:2.4});Gfx.vel=4.5})}
        // ---- a Baleia: sobe na bandeja, surfa, salta antes do gelo, cambalhota e pouso ----
        if(t>=T.sobe){const dx=f.dx;let p3='surfa',an=0;if(t<T.boom){const k=sm(K(T.sobe,T.vai-.1)),[tx,ty]=O.topo(L(150,52,k)+18*s(t*1.7)*n[1]),j=K(T.corta+.12,T.boom);bx=L(XB+dx,tx,k);by=ty+.05+.06*s(t*6);an=L(0,-13,k)+5*s(t*3.1)*(1-j)-6*s(t*1.7+1.2)*n[1];if(j>0){if(!jy){jx=bx;jy=by}bx=L(jx,jx-1.6*ap,sm(j));by=jy+1.1*s(j*2.3);an=-13-16*j}ba=an;go=[bx-dx,by]}
          else{const k=K(T.boom,T.pousa);bx=L(go[0],A.hx,sm(k));by=Math.max(0,L(go[1],0,k*k)+1.5*s(k*3.1416));an=ba+(360-ba)*passaDo(k);if(k>=1)p3=null}
          if(p3){Rig.surfa(M3.limpa(),M3.ox,M3.oy-8,an,{cab,cau,sai,rem:t<T.corta?9*s(t*4.4):-10});M3.poe(bx,by+8*ky,t<T.boom?Z+.08:L(Z+.08,A.hz,K(T.boom,T.pousa)));A.x=bx;A.y=Math.max(0,by);if(t>=T.boom&&t-esp>.06){esp=t;M3.rastro([.5,.95,.85])}}
          faz('pousa',T.pousa,()=>{M3.r.g.visible=false;ver(A,true);A.x=A.hx;A.z=A.hz;A.y=0;A.q(3);Gfx.poeira(A.hx,A.hz,9,te,1.4);Gfx.bate(.12);Som.toca('xicara');f.fala(A,'Nem derramou!');Gfx.p({x:A.hx-.5,y:1.5,z:A.hz+.2,s:.4,s1:.05,cor:0xffffff,vida:.5,tipo:'estrela'});Cor.roda((function*(){yield* anima(.16,k=>{A.y=-0+.16*s(k*3.14)},x=>x);A.y=0;yield* espera(.4);A.q(0)})())})}
        // ---- a Frosty: decola por tras, passa a frente, volta e corta ----
        if(t>=T.sobe){const dx=f.dx,k=K(T.sobe,T.vai+.5),q=K(T.corta-.3,T.corta),z=K(T.corta+.04,T.boom),w=K(T.volta-.35,T.volta+.55);let fx=L(XF,-2.3*ap,sm(k))+.2*s(t*2.6)*k,fy=.9+3.2*s(Math.min(1,k*1.15)*1.9)*(1-.45*k)+(.18*s(t*4)-.9*K(T.vai,T.vai+.8))*k,inc=L(-86,-60,k)+4*s(t*3),es=L(-26,6,k),fz=k<.8?Z-.75:L(Z-.75,Z+.34,(k-.8)/.2);
          if(t<T.boom+.1){fx=L(fx,O.x-dx-1.55*O.w,sm(q));fy=L(fy,1.75,sm(q));es=L(es,-64,sm(q));if(z>0){const y=passaDo(Math.min(1,z*1.6));fx=L(O.x-dx-1.55,-4.2*ap,easeOut(z));fy=L(1.75,3.5,easeOut(z));es=L(-64,58,y);inc=L(-60,-34,z)}go.f=[fx,fy]}
          else if(go.f){fx=L(go.f[0],F.hx-.1,passaDo(w));fy=L(go.f[1],1.05,sm(w))+.5*s(w*3.14);inc=L(-34,-4,sm(w));es=L(58,-26,sm(w));fz=L(Z+.34,F.hz+.05,w)}
          if(w<1){Rig.rasante(M2.limpa(),M2.ox,M2.oy,{incl:inc,esp:es,fase:f.asa(dt,k<1||q>0?12:0),cab:fc,sai:fs,per:5*s(t*6)});M2.poe(fx+dx,fy,fz);F.x=fx+dx;F.y=Math.max(0,fy-1);if(t-esp>.06&&t<T.boom){esp=t;M2.rastro([.45,.75,1])}
            if(dx&&t>T.vai+.5&&t<T.corta-.3&&!f.tr)for(let i=0;i<2;i++)Gfx.p({x:fx+dx+rnd(.6,1.6),y:fy+rnd(-.5,.3),z:Z+.3,vx:vel*.55,vy:rnd(-.6,.6),s:rnd(.1,.26),s1:.02,cor:i?0xffffff:0x9fe4ff,vida:.4,tipo:i?'estrela':'floco',vr:5})}
          else faz('chega',0,()=>{M2.r.g.visible=false;ver(F,true);F.x=F.hx;F.z=F.hz;F.y=0;F.q(3);Gfx.poeira(F.hx,F.hz,7,te,1.2);Som.toca('passo');Cor.roda((function*(){yield* espera(.35);F.q(0)})())})}
        // ---- corta: o gelo corre pela onda ----
        faz('corta',T.corta,()=>{const x=O.x-60*e*O.w,y=100*ky*O.w;Som.toca('corte');Som.toca('congela');Som.toca('gelo',{tom:.8});this.clarao(.85,.96,1,.55);Gfx.bate(.34);this.para(.08);Gfx.talho(x,y,Z+.5,2.5,-52,'gelo',{esp:.12+.06*n[2],dur:.5,px:.0145,des:.5});Gfx.talho(x,y,Z+.52,1.7,-52,'luz',{esp:.05,dur:.4});gota(x,y,26,{gelo:1,vy:2});mo.chute('cab cau',-200)});
        if(ge>0&&t<T.boom&&t-(f.gu||0)>.05){f.gu=t;const[x,y]=O.topo(clamp(ge*560-150,-100,300));gota(x,y,5,{gelo:1,vy:1.5});if(t>T.corta+.45)Gfx.p({x:O.x+rnd(-1.6,3)*O.w,y:rnd(.3,2.4),z:Z+.2,s:.3,s1:.04,cor:0xffffff,vida:.3,tipo:'estrela'})}
        faz('racha',T.corta+.5,()=>{Som.toca('caco');f.slo=.72});
        // o gelo chega aos pes dos inimigos
        faz('hit',T.hit,()=>{const xm=meio();this.notaAt=(n[0]+n[1])/2;Som.toca('gelo');for(let i=0;i<3;i++)Gfx.arco({modo:2,x:xm+(1-i)*2.2,y:1.1,z:Z+.2,r:1.25,a0:9,a1:.34+.3*n[0],cor:'gelo',dir:-1,dur:.9,vai:.12,des:.7,px:.014,ordem:6,atraso:i*.05});acerta(0,Traco.q(this.notaAt));this.notaAt=null});
        // ---- quebra em cima deles ----
        faz('boom',T.boom,()=>{f.slo=1;const dx=f.dx;O.quebra();for(const q of O.P)q.M.position.x-=dx;O.x-=dx;K0.sai();f.dx=0;for(const w of VJ)w.x=w.hx;cam({x:-.6*ap,d:R?15.4:15,y:2.35});Gfx.vel=4;this.clarao(1,1,1,.9);const x=meio();Som.abafa(true);Som.toca('quebra');Som.toca('impacto');Som.toca('caco');Gfx.bate(.6+.35*n[2]);this.para(.13);
          for(let q=0;q<7;q++)Gfx.talho(x,1.2,Z+.5,1.7+n[2]*1.3,q*25.7+4,q%3?'gelo':'cha',{esp:.045,dur:.4,cr:.7,atraso:.04});Gfx.anel(x,1.3,Z+.3,1.8,'gelo',{esp:.14,cr:1.3,dur:.45});Gfx.onda(x,.08,Z,{chao:1,r:5.4,cor:0x9fe4ff,dur:.6});Gfx.caco(x+1,1.6,Z,24+n[2]*30|0,1.5);gota(x+.6,1,24,{vy:4});for(let k=0;k<30;k++)Gfx.p({x:x+rnd(-3,3.4),y:rnd(.1,2),z:rnd(-1,1.6),vx:rnd(-6,4),vy:rnd(1,7),g:9,s:rnd(.12,.36),cor:k%5?0xbeecff:0xf0b060,vida:rnd(.4,1),tipo:k%3?'caco':'brilho',vr:9});
          this.notaAt=n[2];acerta(1,Traco.q(n[2]));this.notaAt=null;VJ.forEach((w,i)=>this.arremessa(w,i,n[2]*.8,.95))});
        faz('som',T.boom+.3,()=>Som.abafa(false));faz('cv',T.volta+.1,()=>{cam({x:.7,d:13.2,y:1.6});Gfx.vel=2.2});
        O.passo(dt)})}
    finally{K0.some();O.some();M2.some();M3.some();for(const m of[poca,pocb,...fio]){Gfx.scene.remove(m);m.material.dispose()}for(const m of fio)m.geometry.dispose();A.ro=0;this.fimDupla([F,A],VJ)}},
});
