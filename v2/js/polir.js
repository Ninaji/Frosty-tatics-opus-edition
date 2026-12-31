// O acabamento dos especiais: chao com luz e sombra de contato, gente que respira e reage, seta que nao tapa rosto,
// pancada diferente para cada uma sem encher a tela de branco, e a volta ao turno sem pulo.
{const P=Especial.prototype,L=lerp,sn=Math.sin,cs=Math.cos,ok3=k=>1-Math.pow(1-k,3);
// mancha redonda em degraus, no mesmo pixel duro do resto
const mancha=(()=>{const G={};return(n,c)=>{if(G[n])return G[n];const W=48,H=24,k=Plat.makeCanvas(W,H),X=k.getContext('2d'),I=X.createImageData(W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot((i+.5)/W*2-1,(j+.5)/H*2-1)+.07*(((i*7+j*13)%4)/4-.4),a=clamp(1-d,0,1),q=Math.ceil(a*c)/c,o=(i+j*W)*4;I.data[o]=I.data[o+1]=I.data[o+2]=255;I.data[o+3]=255*Math.min(1,q*(n==='s'?1.25:1))}X.putImageData(I,0,0);const t=new THREE.CanvasTexture(k);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;return G[n]=t}})();
const GE={};
const plano=(S,tex,cor,luz,ordem)=>{const m=new THREE.Mesh(GE.p||(GE.p=new THREE.PlaneGeometry(1,1)),new THREE.MeshBasicMaterial({map:tex,color:cor,transparent:true,opacity:0,depthWrite:false,fog:false,blending:luz?THREE.AdditiveBlending:THREE.NormalBlending}));m.rotation.x=-1.5708;m.renderOrder=ordem;m.frustumCulled=false;m.visible=false;Gfx.scene.add(m);S.lixo8.push(m);return m};
// nevoa baixa na linha em que o chao encontra o fundo, com a cor do lugar
const nevoa=(()=>{let T;return()=>{if(T)return T;const W=256,H=40,k=Plat.makeCanvas(W,H),X=k.getContext('2d'),I=X.createImageData(W,H);for(let i=0;i<W;i++){const u=i/W*6.2832,al=.52+.2*sn(u*3+1)+.13*sn(u*7+4)+.08*sn(u*17);for(let j=0;j<H;j++){const y=1-(j+.5)/H,a=clamp((al-Math.abs(y-.34)*1.5)*2,0,1),q=Math.ceil(a*5)/5,o=(i+j*W)*4;I.data[o]=I.data[o+1]=I.data[o+2]=255;I.data[o+3]=255*q*.8}}X.putImageData(I,0,0);T=new THREE.CanvasTexture(k);T.wrapS=THREE.RepeatWrapping;T.repeat.set(5,1);T.magFilter=THREE.NearestFilter;T.minFilter=THREE.LinearFilter;T.generateMipmaps=false;return T}})();
const degrade=(()=>{let T;return()=>{if(T)return T;const k=Plat.makeCanvas(1,256),X=k.getContext('2d');for(let j=0;j<256;j++){const z=j/256*80,v=L(1,.72,SM(clamp(z/6,0,1)));X.fillStyle=`rgba(255,255,255,${v})`;X.fillRect(0,j,1,1)}T=new THREE.CanvasTexture(k);T.generateMipmaps=false;T.minFilter=THREE.LinearFilter;return T}})();
Object.assign(P,{
  monta9(){const S=this,B=S.B;S.lixo8=[];{const v=S.vi,c=v.cor;v.cor=(r,g,b,a=1)=>c.call(v,r,g,b,a*.5)}S.sb={};for(const n of['frosty','claudia','baleia','chefe'])S.sb[n]=plano(S,mancha('s',4),0x02010a,0,0);S.lz=[0,1,2].map(()=>Object.assign(plano(S,mancha('l',7),0xffffff,1,1),{f:0}));S.lx=null;
    // a sombra do palco comeca onde a do fundo termina: sem a faixa escura entre as duas
    const n1=S.ne[1];n1.position.z=36.6;n1.material.alphaMap=null;n1.material.map=degrade();n1.material.color.set(0x03010a);n1.material.needsUpdate=true;
    const pl=PALCOS[B.op&&B.op.palco]||{};S.neve9=/neve|gelo/.test(JSON.stringify(pl.chao||''));const c=new THREE.Color(pl.luz&&pl.luz.neb||0x8090b0);c.lerp(new THREE.Color(1,1,1),.26);const nv=S.nv=new THREE.Mesh(new THREE.PlaneGeometry(90,2.7),new THREE.MeshBasicMaterial({map:nevoa(),color:c,transparent:true,opacity:0,depthWrite:false,fog:false}));nv.position.set(0,1.05,-3.2);nv.renderOrder=-1;nv.frustumCulled=false;Gfx.scene.add(nv)},
  tira9(){delete this.vi.cor;for(const m of this.lixo8||[]){Gfx.scene.remove(m);m.material.dispose()}this.lixo8=[];if(this.nv){Gfx.scene.remove(this.nv);this.nv.geometry.dispose();this.nv.material.dispose();this.nv=null}},
  // clarao da pancada no chao, embaixo de onde ela aconteceu
  luz9(x,cor,f=.8,r=5.5){if(this.neve9)f*=.4;const m=this.lz.reduce((a,b)=>a.f<b.f?a:b);m.f=f;m.r=r;m.position.set(x,.06,.5);m.material.color.set(cor)},
  // o clarao de tela inteira fica para a pancada que decide; as outras acendem o chao
  clar9(r,g,b,a){const t=this.B.relogio9=(this.r9||0),gr=this.gr9;this.gr9=0;if(this.lx!=null){this.luz9(this.lx,new THREE.Color(r,g,b).lerp(new THREE.Color(this.lc??0xffffff),this.lc!=null?.6:0),gr?1.1:.75,gr?9:5.5)}if(gr)return Math.min(a,.24);if(t-(this.uc9??-9)<.45)return 0;this.uc9=t;return Math.min(a*.4,.13)},
  // o que se ve quando cada uma segura um golpe
  parou9(v,q){const id=v.u.id,x=v.px-.5,y=v.cy+(YV>0?0:0),z=v.z+.7;this.lx=v.px;const S=this,w=id==='frosty'?S.F:id==='claudia'?S.el.CA:S.el.BA,X=w.x+(w.fl?.7:-.7),Y=YV+w.y+(id==='claudia'?1.2:.2);
    if(id==='frosty'){for(let i=0;i<10;i++){const a=rnd(-1.2,1.2)+(w.fl?0:3.14),s=rnd(2,6);Gfx.p({x:X,y:Y,z,vx:cs(a)*s,vy:sn(a)*s+1,g:7,s:rnd(.14,.34),s1:.04,cor:[0xdff6ff,0x8fd4ff,0xffffff][i%3],vida:rnd(.35,.7),tipo:'caco',vr:rnd(-9,9)})}S.lc=0x9fdcff}
    else if(id==='claudia'){for(let i=0;i<12;i++){const s=rnd(3,8);Gfx.p({x:X,y:Y+rnd(-.2,.2),z,vx:(w.fl?1:-1)*s*rnd(.2,1),vy:rnd(-1.5,3.5),g:9,s:rnd(.08,.22),s1:.02,cor:[0xffe8a8,0xffb040,0xfff8e0][i%3],vida:rnd(.25,.5),tipo:'risco',est:.05})}S.lc=0xffc060}
    else{for(let i=0;i<14;i++)Gfx.p({x:X+rnd(-.2,.2),y:Y+rnd(-.3,.3),z,vx:(w.fl?1:-1)*rnd(.5,4),vy:rnd(1,4.5),g:10,s:rnd(.1,.26),s1:.05,cor:[0xbfeaff,0x5fb4f4,0xffffff][i%3],vida:rnd(.35,.75),tipo:i%4?'ponto':'anel'});S.lc=0x7fc8ff}
    S.B.para(.05);Gfx.bate(.2)},
  // cada arma tem o seu som: gelo na espada, metal na lança, bandeja e agua
  som9(id,q){const f=q>1?1:.8;if(id==='claudia'){Som.toca('forja',{tom:1.5,vol:.55*f,varia:0});Som.toca('apara',{tom:.85,vol:f})}else if(id==='baleia'){Som.toca('bandeja',{tom:1,vol:f,varia:0});Som.toca('onda',{tom:1.7,vol:.35})}else{Som.toca('apara',{tom:1.12,vol:f});Som.toca('caco',{tom:1.25,vol:.5})}},
  // quem pousa levanta po e faz barulho do seu tamanho
  pouso9(n,h,x,z,g){const S=this,p=S.ho9||(S.ho9={}),q=p[n]||(p[n]={m:0,r:-9});q.m=Math.max(q.m*.995,h);if(h<.07){if(q.m>.5&&S.r9-q.r>.3){q.r=S.r9;Gfx.poeira(x,z,g?18:6,0xd0c8c0,g?2.4:1.1);if(g){Som.toca('pancada',{tom:.8,vol:.75});Gfx.bate(.45)}else Som.toca('passo',{tom:n==='claudia'?.7:1.1,vol:.8})}q.m=0}},
  // cada uma responde com o seu traço: lamina de gelo, estocada da lança, arco de agua
  arco9(id,x,y,u,q){const g=Math.atan2(u[1],u[0])*180/Math.PI;this.lx=x;if(id==='claudia'){Gfx.talho(x+u[0]*.7,YV+y+u[1]*.7,1,2.1,g,'ouro',{esp:.13,dur:.3,vai:.16});for(const d of[-1,1])Gfx.talho(x+u[0]*.3,YV+y+u[1]*.3+d*.34,1,1.1,g+d*9,'luz',{esp:.05,dur:.24,vai:.2})}
    else if(id==='baleia'){Gfx.anel(x,YV+y,1,.85,'agua',{esp:.26,dur:.36,cr:.7});Gfx.lua(x,YV+y,1,1.35,'agua',{vx:u[0]*2.2,dir:u[0]<0?-1:1,dur:.36,px:.016,a0:-46,a1:46,ordem:8})}
    else Gfx.lua(x,YV+y,1,1.9,q>1?'gelo':'luz',{vx:u[0]*3.4,dir:u[0]<0?-1:1,dur:.32,px:.016,ordem:8})},
  // ---- a seta procura um lugar livre em volta de quem defende: nao fica em cima de rosto nem de outra seta ----
  rostos9(){const E=this.el,F=this.F,A=[];const p=(id,x,y,r)=>{if(!this.viva(id))return;const a=this.tela(x,y,.6),b=this.tela(x+r,y,.6);A.push({id,x:a.x,y:a.y,r:Math.abs(b.x-a.x)})};p('frosty',F.x,F.y+.5,.72);p('claudia',E.CA.x+(E.CA.fl?-.1:.1),E.CA.y+1.75,.68);p('baleia',E.BA.x,E.BA.y+.55,.72);return A},
  livre9(l){const at0=l.at,S=this,id=l.id,h={x:0,y:0,n:-1},q=[[0,0,0],[.55,-.1,.04],[0,-.85,.06],[.3,-1.25,.1],[.5,.75,.2],[1.1,-.8,.14],[-.75,-1.5,.5],[-1.1,-1.7,.75]];l.ini9=1;l.at=()=>{const p=at0();if(l.q>=0||!S.el)return p;const R=S.R,r=R?96:135,u=[l.d[0]<0?-1:1,0],F=S.rostos9(),eu=F.find(f=>f.id===id),O=S.La.filter(o=>o!==l&&o.q<0&&o.p9&&o.b-S.b<o.W),lar=(R?58:70);
      let m=1e9,k=0;for(let i=0;i<q.length;i++){const x=clamp(p.x+u[0]*q[i][0]*r,90,UI.W-90),y=clamp(p.y+q[i][1]*r,UI.H*.2,UI.H*.8);let c=q[i][2]+(i===h.n?-.35:0);for(const f of F)c+=2.4*Math.max(0,1-Math.hypot(x-f.x,y-f.y)/(f.r+lar));for(const o of O)c+=2.6*Math.max(0,1-Math.hypot(x-o.p9.x,y-o.p9.y)/(lar*2.1));if(eu){const d=Math.hypot(x-eu.x,y-eu.y);c+=.0022*Math.max(0,d-eu.r-lar);for(const f of F)if(f!==eu&&Math.hypot(x-f.x,y-f.y)<d*.8)c+=.55}if(c<m){m=c;k=i}}
      const X=u[0]*q[k][0]*r,Y=q[k][1]*r,z=h.n<0?1:.16;h.n=k;h.x+=(X-h.x)*z;h.y+=(Y-h.y)*z;return l.p9={x:clamp(p.x+h.x,90,UI.W-90),y:clamp(p.y+h.y,UI.H*.2,UI.H*.8)}}},
  // lado a lado, cada uma com o seu espaço: ninguem segura o golpe escondida atras do cavalo
  abre9(X,Y){const g=this.R?.72:1,l=this.vi.x<(X[0]+X[1]+X[2])/3?1:-1,q=[0,1,2].sort((a,b)=>(X[a]-X[b])*l),Z=[...X],A=['frosty','claudia','baleia'];for(let i=1;i<3;i++){const a=q[i-1],b=q[i];if(!this.viva(A[a])||!this.viva(A[b])||Y&&Math.abs((Y[a]||0)-(Y[b]||0))>1.6)continue;const m=(a===1||b===1?2.5:2.1)*g;if((Z[b]-Z[a])*l<m)Z[b]=Z[a]+m*l}return Z},
  // ---- vida: quem espera respira, e a pancada perto empurra o corpo e faz cobrir o rosto ----
  susto9(f){if(f>=.55)this.rc9=Math.max(this.rc9||0,Math.min(1,f))},
  vida9(dt){const S=this,E=S.el,F=S.F,t=S.t,r=S.rc9=Math.max(0,(S.rc9||0)-dt*2.1),e=SM(clamp(r*1.6,0,1)),f=S.vi.x<F.x?1:-1;
    if(E.CA.oc){if(E.CA.pose==='parado')E.CA.pose=null}else{E.CA.pose='parado';E.CA.bal=1.1*sn(t*2.1)-1.5*e;E.CA.ang=-3.2*e*f;E.CA.lan=34+2.2*sn(t*2.1+.6)-9*e}
    if(!E.BA.oc){const p=r>.35?'defesa':'espera';E.BA.pose=p;E.BA.y+=.035*sn(t*2.4+1)*dt*8;E.BA.g=2.5*e*f}
    if(!F.oc&&F.ps==='pe'){F.g+=(4*e*f+.8*sn(t*2)-F.g)*Math.min(1,dt*8)}
    const o=.26*e*f;for(const w of[E.CA,E.BA,F])if(!w.oc){w.x+=o-(w.o9||0);w.o9=o}else w.o9=0},
  chao9(dt){const S=this,E=S.el,F=S.F,v=S.vi,p=(n,x,y,z,w,on)=>{const m=S.sb[n];m.visible=!!on;if(!on)return;const h=Math.max(0,y);S.pouso9(n,h,x,z,n==="chefe");const k=clamp(1-h/6,.25,1);m.position.set(x,.05,z);m.scale.set(w*(.55+.45*k),w*.42*(.55+.45*k),1);m.material.opacity=.62*k};
    p('frosty',S.fp()[0],YV+F.y-S.peF,F.z||.5,2.5,F.vis&&S.viva('frosty'));p('claudia',E.CA.x-.1,YV+E.CA.y,E.CA.z||.4,3.5,E.CA.vis&&S.viva('claudia'));p('baleia',E.BA.x,YV+E.BA.y-S.peB,E.BA.z||0,2.2,E.BA.vis&&S.viva('baleia'));p('chefe',v.px,v.y+(v.voa||0),v.z,Math.min(7,v.larg*.95),v.s.g.visible&&!S.D.vis);
    for(const m of S.lz){m.f*=Math.exp(-6.5*dt);m.visible=m.f>.02;if(m.visible){m.material.opacity=Math.min(1,m.f);const r=m.r*(1.25-.25*Math.min(1,m.f));m.scale.set(r*1.5,r*.62,1)}}
    if(S.nv){const k=.5+.35*clamp(S.esc||0,0,1);S.nv.material.opacity+=(k*S.entra9()-S.nv.material.opacity)*Math.min(1,dt*4);S.nv.material.map.offset.x+=dt*.004}},
  entra9(){return this.sai9?1-this.sai9:1},
});
const pa0=P.passo,so0=P.some,la0=P.lance,po0=P.posto,fe0=P.fecho,ca0=P.cacos,ap0=P.ap8,fi0=P.fim8;
P.passo=function(d0){if(!this.sb)this.monta9();this.r9=(this.r9||0)+d0;pa0.call(this,d0);if(this.de9){const w=this.H.find(q=>q.h.id==='claudia').w;w.s.g.visible=true;[w.x,w.y,w.z]=this.de9}this.chao9(d0)};
P.some=function(){this.tira9();so0.call(this)};
P.lance=function(b,k,d,at,o={}){const n=this.La.length;la0.call(this,b,k,d,at,o);if(k==='apara'||k==='puxa'||k==='onda')for(const l of this.La.slice(n))if(l.id&&!l.ini9)this.livre9(l)};
// nos ultimos instantes cada uma ja vai para o lugar do turno: a Claudia desmonta, o cavalo sai correndo
P.fim8=function(T){const S=this,Q=S.dir,E=S.el,F=S.F,d=.62;if(Q.t>=T-d&&!Q.fe.zz){const k=S.sai9=SM(clamp((Q.t-T+d)/(d-.04),0,1)),ce=S.ce9||(S.ce9={f:[F.x,F.y,F.z||.5,F.g],b:[E.BA.x,E.BA.y,E.BA.z||0],c:[E.CA.x,E.CA.y,E.CA.z||.4]}),H=['frosty','claudia','baleia'].map((id,i)=>{const q=S.H.find(q=>q.h.id===id);return q?q.w:{hx:[2.4,4.7,6.2][i],hz:0}});S.esc=(S.esc||0)*(1-k);
    if(!S.pf9){S.pf9=1;S.pe('espera',0,{vento:5})}F.oc=E.BA.oc=E.CA.oc=1;F.x=L(ce.f[0],H[0].hx,k);F.y=L(ce.f[1],-YV+S.peF,k);F.z=L(ce.f[2],H[0].hz,k);F.g=ce.f[3]*(1-k);E.BA.pose='espera';E.BA.x=L(ce.b[0],H[2].hx,k);E.BA.y=L(ce.b[1],-YV+S.peB,k);E.BA.z=L(ce.b[2],H[2].hz,k);
    E.CA.so=1;E.CA.pose=null;E.CA.fl=1;E.CA.pas=(E.CA.pas+.16)%400;E.CA.x=ce.c[0]+13*k*k;E.CA.y=ce.c[1];E.CA.z=L(ce.c[2],-1.2,k);if(S.viva('claudia'))S.de9=[L(ce.c[0],H[1].hx,k),1.15*(1-k)*(1-k)+1.1*sn(k*3.14),L(ce.c[2],H[1].hz,k)]}
  fi0.call(this,T)};
P.posto=function(dt){if(this.sai9)return;po0.call(this,dt);if(dt<1)this.vida9(dt)};
P.fecho=function(x,y,...z){this.lx=x;this.lc=null;this.gr9=1;fe0.call(this,x,y,...z);this.gr9=0};
P.cacos=function(x,y,n,cor,...z){if(n>12&&this.lz){this.lx=x;this.luz9(x,cor&&cor[0]!=null?cor[0]:0xffffff,.55,4.5)}ca0.call(this,x,y,n,cor,...z)};
// as cores separadas nas bordas ficam so como tempero, em toda luta filmada
const vp0=Voo8.prototype.passo;Voo8.prototype.passo=function(d0){vp0.call(this,d0);const C=Gfx.u.croma;if(C.value>.008)C.value=.008};
const cl0=Bat.clarao;Bat.clarao=function(r,g,b,a){const S=this.esp;if(S&&S.sb){a=S.clar9(r,g,b,a);if(a<=0)return}cl0.call(this,r,g,b,a)};
const ba0=Gfx.bate;Gfx.bate=function(f){const S=Bat.esp;if(S&&S.sb)S.susto9(f);ba0.call(this,f)};
}
