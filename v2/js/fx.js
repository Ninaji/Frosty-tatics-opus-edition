// Efeitos dos golpes: arcos, talhos, aneis e cristais em pixel, todos no mesmo programa de placa de video.
// Tudo e desenho chapado: o rastro da arma fica no plano do boneco e o resto fica de frente para a camera. Nada deita no chao nem faz perspectiva.
const CORFX={ // miolo, corpo, sombra
  gelo:[0xf6ffff,0x74dcff,0x1f62e0],umbra:[0xffe9ff,0xa45cff,0x35108c],ouro:[0xfffbe2,0xffcf58,0xd4691a],fogo:[0xfff4d4,0xffa63c,0xd8452a],agua:[0xffffff,0x82e0ff,0x2f7fe6],cha:[0xfffbdc,0xffc466,0x8fb84a],carimbo:[0xffeee6,0xff7a62,0xa81e2e],siri:[0xffffe0,0xffe04a,0xd88a10],luz:[0xffffff,0xfff0b0,0xe0a840]};
Object.assign(Gfx,{
  // o: x,y,z, r raio, a0/a1 graus (0 = direita, 90 = cima), esp grossura, cauda (fracao do arco), lua (1 = fina nas duas pontas),
  //    modo 0 arco / 1 talho reto / 2 fileira de cristais (a0 quantos, a1 altura), cor (nome ou numero), px tamanho do pixel no mundo, dur, atraso, vx/vy deslocamento na tela, cr crescimento, dir
  arco(o){
    const c=CORFX[o.cor]||(typeof o.cor==='number'?CORFX[o.cor]=[new THREE.Color(o.cor).lerp(new THREE.Color(0xffffff),.75).getHex(),o.cor,new THREE.Color(o.cor).multiplyScalar(.5).getHex()]:CORFX.gelo),C=n=>new THREE.Color(n),r=o.r||1.5,gr=o.modo===2?1:Math.PI/180,a0=(o.a0==null?115:o.a0)*gr,a1=(o.a1==null?245:o.a1)*gr;
    const U={p:{value:0},f:{value:0},A:{value:new THREE.Vector4(a0,a1,o.esp||.4,o.cauda||1)},K:{value:new THREE.Vector4(1.16*r/(o.px||.0115),o.lua==null?1:o.lua,o.modo||0,Math.random()*9)},c1:{value:C(c[0])},c2:{value:C(c[1])},c3:{value:C(c[2])},n:{value:this.ruido},t:{value:0}};
    const m=new THREE.ShaderMaterial({transparent:true,premultipliedAlpha:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,uniforms:U,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 v;uniform float p,f,t;uniform vec4 A,K;uniform vec3 c1,c2,c3;uniform sampler2D n;
void main(){vec2 g=floor(v*K.x),q=(g+.5)/K.x*1.16;float e,d,k;
 if(K.z>1.5){float X=(q.x*.862+1.)*.5*A.x,Y=q.y*.862+1.,H=9.,z=0.;
  for(int j=-1;j<2;j++){float i=floor(X)+float(j);if(i<0.||i>=A.x)continue;float a=fract(sin((i+K.w)*12.99)*437.58),b=fract(a*57.3),s=clamp((p*1.4-i/A.x)*4.,0.,1.);s*=(2.-s)*(1.-f*f);
   float h=A.y*(.42+.58*a)*s,y=Y/max(h,.001);if(y>1.||h>H)continue;float w=(.34+.3*b)*min(1.,(1.-y)*2.1)*min(1.,.25+y*5.),u=X-i-.5-(b-.5)*.5-(a-.35)*y*.9;if(abs(u)<w){H=h;z=abs(u)>w-.07?3.:u<-w*.2?1.:u<w*.4?2.:3.;}}
  if(z<.5||(f>0.&&texture2D(n,q*.6+K.w).r<f*.8))discard;vec3 c=z<1.5?mix(c1,c2,.35):z<2.5?c2:c3;gl_FragColor=vec4(c,1.)*A.w;return;}
 if(K.z<.5){float r=length(q),a=atan(q.y,q.x),s=sign(A.y-A.x),L=abs(A.y-A.x);float h=mod(s*(a-A.x)+.02,6.28318)-.02;h/=L;d=(p-h)/A.w;if(d<0.||d>1.||h>1.001)discard;
  float w=A.z*mix(1.,smoothstep(0.,.42,d),K.y)*pow(1.-d,.75);e=(r-1.+w)/max(w,.001);if(e<0.||r>1.)discard;k=texture2D(n,vec2(h*L*.42-p*.5+K.w,r*2.4)).r;d=mix(d,abs(d-.45)*1.5,K.y);}
 else{float x=q.x,w=A.z*(1.-pow(abs(x),1.6))*(1.-f*.8);if(x>p*2.4-1.)discard;d=abs(x);e=1.-abs(q.y)/max(w,.001);if(e<0.)discard;k=texture2D(n,vec2(x*.7+K.w,q.y*3.)).r;}
 float I=e*.86+.26*(1.-d)+(k-.5)*.62-f*1.25+(mod(g.x+g.y,2.)-.5)*.07;if(I<.2)discard;
 vec3 c=I>.84?c1:I>.52?c2:c3;float al=I>.84?1.:I>.52?.9:.62;gl_FragColor=vec4(c*al*(I>.84?1.12:1.),al*.86);}`});
    const M=new THREE.Mesh(this.geoMancha,m);M.renderOrder=o.ordem||7;M.frustumCulled=false;this.scene.add(M);const dir=o.dir==null?1:o.dir,ini=o.ini;
    const gz=(o.giro||0)*Math.PI/180,cam=this.cam;if(o.plano)M.rotation.z=gz;
    const d=o.dur||.36,vai=o.vai||.3,des=o.des==null?.45:o.des,poe=u=>{const w=1-(1-u)*(1-u),R=r*1.16*(1+(o.cr||0)*w);if(o.segue)o.segue(o);M.position.set(o.x+(o.vx||0)*w,o.y+(o.vy||0)*w,o.z+(o.vz||0)*w);M.scale.set(R*dir*(o.achx||1),R*(o.ach||1),1)};
    if(o.fica){poe(1);return{M,U}}M.visible=!o.atraso;let nasceu=0;this.fxs.push({M,t:-(o.atraso||0),d,f:u=>{if(!nasceu){nasceu=1;if(ini)ini(o)}U.p.value=o.prog?o.prog(u):Math.min(1,u/vai);U.f.value=u<des?0:(u-des)/(1-des);if(!o.plano){M.quaternion.copy(cam.quaternion);M.rotateZ(gz+(o.voltas||0)*6.283*u)}poe(u)}});return M},
  // risco reto que atravessa o alvo
  talho(x,y,z,r,giro,cor,o={}){return this.arco(Object.assign({modo:1,x,y,z,r,giro,cor,esp:.12,dur:.3,vai:.22,des:.3,ordem:8},o))},
  // meia-lua que sai voando; dir -1 = para a esquerda de quem olha
  lua(x,y,z,r,cor,o={}){return this.arco(Object.assign({x,y,z,r,cor,a0:-72,a1:72,lua:1,esp:.42,dur:.42,vai:.16,des:.4,vx:-3.2,cr:.35,dir:-1},o))},
  // anel redondo, de frente, que abre em volta do ponto
  anel(x,y,z,r,cor,o={}){return this.arco(Object.assign({x,y,z,r,cor,a0:90,a1:450,lua:0,esp:.2,cauda:1,dur:.4,vai:.2,des:.3,cr:.5},o))},
  // risca rente ao chao, de lado: abre para os dois lados
  risca(x,r,cor,o={}){for(const d of[1,-1])this.arco(Object.assign({modo:1,x:x+d*r*.3,y:.14,z:.3,r:r*.62,cor,esp:.07,dur:.4,vai:.3,des:.35,vx:d*r*.35,dir:d,px:.0145,ordem:6},o))},
  // fileira de cristais desenhada de frente, que brota de um lado para o outro e some
  brota(x,z,n,dx,cor,o={}){const r=Math.abs(dx)*.5+.25,q=Math.max(3,Math.round(r*3.4)),s=o.s||.62;return this.arco(Object.assign({modo:2,x:x+dx*.5,y:r-.06,z:z+.35,r:r/1.16,a0:q,a1:Math.min(1.9,s*2.1/r),cor:cor==null||cor===0xbfeaff?'gelo':cor,dir:Math.sign(dx)||1,dur:.72,vai:.42,des:.6,px:.014,ordem:7},o.r?{r:o.r}:{}))},
  // poeira de energia ao longo de um arco, na direcao do giro
  fagulhas(x,y,z,r,a0,a1,n,cores,o={}){for(let i=0;i<n;i++){const a=lerp(a0,a1,Math.random())*Math.PI/180,q=r*rnd(.75,1.08),s=Math.sign(a1-a0),v=rnd(1.5,5)*(o.f||1);this.p({x:x+Math.cos(a)*q,y:y+Math.sin(a)*q,z:z+.05,vx:-Math.sin(a)*v*s+(o.vx||0),vy:Math.cos(a)*v*s,g:o.g||0,arr:2.6,s:rnd(.08,.24)*(o.s||1),s1:.02,cor:cores[i%cores.length],vida:rnd(.25,.6),tipo:o.tipo?o.tipo[i%o.tipo.length]:'brilho',vr:rnd(-5,5),atraso:rnd(0,o.at||.1)})}},
  bolhas(x,y,z,n,f=1){for(let i=0;i<n;i++){const a=Math.random()*6.3,v=rnd(.4,2.6)*f;this.p({x:x+rnd(-.4,.4),y:y+rnd(-.4,.5),z:z+.1,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v+.3,g:-.5,arr:1.8,ond:.7,s:rnd(.1,.3),s1:rnd(.12,.34),cor:[0xbdeeff,0xffffff,0xffc4ea][i%3],a:.9,vida:rnd(.6,1.3),tipo:i%4?'anel':'estrela'})}},
  // ---- o que sai da arma a cada golpe. v: quem bate na luta; bo: o boneco em pecas; o.d: 1 vira o golpe para a direita; o.g: skill ----
  arma(v,bo,o={}){
    const id=bo.id,g=o.g||'geada',s=o.d||-1,U=v.s.hc*(v.s.bo?1:1)/bo.D.h,mao=()=>{const h=bo.mao();return[v.px+h[0]*U*(s<0?1:-1),v.y+h[1]*U*ESTICA,v.z]},px=U,n=o.n||0;v.mao=mao;
    if(id==='claudia'){ // a lanca nao gira: fura o ar e empurra tres arcos no caminho
      const m=mao(),y=v.y+.92,x=v.px-1.5;this.talho(x-.5,y,v.z+.1,2.5,0,'fogo',{esp:.13,px,dur:.34,vx:-.9,atraso:.05,ach:1});this.talho(x-.7,y,v.z+.11,1.9,0,'ouro',{esp:.06,px,dur:.3,vx:-1.3,atraso:.05});
      for(let i=0;i<3;i++)this.arco({x:x+.75-i*.62,y,z:v.z+.12,r:.42+i*.16,cor:i%2?'ouro':'fogo',a0:-58,a1:58,dir:-1,lua:1,esp:.42,px,dur:.34,vai:.2,des:.3,cr:.4,vx:-.7,atraso:.06+i*.035});
      this.lua(x-.6,y,v.z+.13,.95,'fogo',{px,esp:.34,vx:-2.3,dur:.36,atraso:.08});this.fagulhas(x-.4,y,v.z+.2,.6,120,240,14,[0xffd070,0xff8a3a,0xffffff],{f:1.6,vx:-5,tipo:['risco','brilho'],at:.12});return}
    if(!bo.arco)return;
    const agua=id==='baleia',cor=agua?'agua':({negra:'umbra',rajada:'gelo',crepusculo:n===1?'umbra':'gelo'})[g]||'gelo',pes=g==='negra'||g==='rabada',a0=-(bo.arco.a0+4),a1=-(bo.a1-6),R=bo.arco.r*U*(pes?1.32:1.14),liv=bo.arco,D=s<0?1:-1;
    let m=mao();const seg=q=>{m=mao();q.x=m[0];q.y=m[1];q.z=v.z+.07},prog=(d,at=0)=>u=>{const t=u*d-at;return bo.arco===liv?clamp((liv.k||0)-at*2,0,1):clamp(t/.15,0,1)};
    // 1. o rastro grosso, preso a lamina
    this.arco({x:m[0],y:m[1],z:v.z+.07,r:R,a0,a1,plano:1,lua:0,esp:agua?.5:pes?.66:.56,cauda:.92,ach:ESTICA,dir:D,cor,px,dur:pes?.46:.38,des:.36,prog:prog(pes?.46:.38),segue:seg});
    this.fagulhas(m[0],m[1],v.z+.1,R,s<0?a0:180-a0,s<0?a1:180-a1,agua?22:20,agua?[0x90d8ff,0xffffff,0xffc4ea]:cor==='umbra'?[0xc080ff,0x6a30d0,0xffffff]:[0xcff4ff,0x7fd8ff,0xffffff],{tipo:agua?['ponto','anel','ponto']:cor==='umbra'?['pena','brilho','brilho']:['floco','brilho','caco'],g:agua?5:0,at:.16});
    // 2. a meia-lua que se solta da lamina e atravessa o alvo
    const ini=q=>{const h=mao();q.x=h[0]+s*(o.campo?.35:.7);q.y=Math.min(h[1],v.alt?v.alt*.62:9)+(pes?.45:.05);q.z=v.z+.14},giro={rajada:[16,-18,0],crepusculo:[22,-22,0]}[g];
    if(o.semLua)return;
    if(agua){this.lua(0,0,0,pes?1.75:1.2,'agua',{ini,px,esp:.46,vx:s*(pes?2.6:2.9),dir:s,atraso:.085,dur:.44});this.lua(0,0,0,pes?1.3:.85,'agua',{ini,px,esp:.4,vx:s*2,dir:s,atraso:.13,dur:.4});return}
    const F=(n===2?1.28:1)*(pes?1.45:1)*(.55+.45*(bo.alc||99)/99),gi=giro?giro[n]||0:0;
    this.lua(0,0,0,1.42*F,cor,{ini,px,esp:pes?.6:.46,vx:s*(pes?2.4:3.4),dir:s,giro:gi,atraso:.085,dur:pes?.5:.44});
    this.lua(0,0,0,1.08*F,cor==='gelo'?'umbra':'gelo',{ini,px,esp:.34,vx:s*(pes?1.7:2.5),dir:s,giro:gi*.6,atraso:.12,dur:.42,ordem:6});
    if(g==='crepusculo'&&n===2)this.lua(0,0,0,2.1,formaLuz()?'luz':'umbra',{ini,px,esp:.5,vx:s*2.6,dir:s,atraso:.1,dur:.56})},
  // onda do mar que corre para a esquerda: tres cristas, uma atras da outra
  mare(x,vx,r,cor='agua',o={}){for(let i=0;i<3;i++){const k=[.7,.84,1][i];this.arco({x:x+[1.5,.8,0][i],y:.02,z:.2+i*.02,r:r*k,a0:-8,a1:152,lua:1,esp:.62,cor,dir:-1,px:.0145,dur:o.dur||.62,vai:.14,des:.62,vx:vx*k,cr:.22,atraso:i*.04,ordem:7+(i>0)})}},
  // a frente de ar que o cavalo empurra; acompanha a corrida
  proa(c,dur,r=1.75){for(const[k,cor,e]of[[1,'ouro',.34],[.72,'fogo',.42]])this.arco({x:c.x,y:1.15,z:c.z+.2,r:r*k,a0:-78,a1:78,lua:1,esp:e,cor,dir:-1,px:.0135,dur,vai:.12,des:.72,segue:q=>{q.x=c.x-1.15+(1-k)*1.3}})},
  // rodamoinho atras de quem conjura: arcos que giram no plano da tela
  vento(x,z,cor,n=4){for(let i=0;i<n;i++)this.arco({x,y:1.05,z:z+.1,r:.85+i*.2,a0:0,a1:150,lua:1,esp:.24,cor,dur:.75,vai:.25,des:.55,cr:.25,giro:i*97,voltas:i%2?-.8:.9,atraso:i*.06,px:.0125})},
  // ---- a pancada no alvo ----
  pancada(x,y,z,G,g,i,q,px=.0115){const f=q===2?1.3:1,ult=i===G.mult.length-1;
    if(G.tipo==='gelo'){const a=[-38,42,4][i%3];this.talho(x,y,z,1.9*f,a,'gelo',{px,esp:.13});if(q===2)this.talho(x,y,z+.02,1.4*f,a+78,'gelo',{px,esp:.09,atraso:.05});this.neveFina(x,y,z,12+q*8);this.brota(x+.35,z-.3,g==='geada'?5:4,-1.5,0xbfeaff,{s:.5+q*.12})}
    else if(G.tipo==='sombra'){this.talho(x+.1,y+.75,z,2.25*f,76,'umbra',{px,esp:.19,dur:.38});this.talho(x,y+.1,z+.02,1.7*f,-12,'umbra',{px,esp:.1,atraso:.06});this.risca(x,1.7*f,'umbra');this.brota(x+.9,z-.2,11,-3.1,0x9a6af0,{s:.95,atraso:.2});this.penas(x,y,z,12,false,1.5);this.fagulhas(x,.2,z,.8,20,160,16,[0xb070ff,0x5a28c0,0xffffff],{f:2.2,tipo:['risco','brilho']})}
    else if(G.tipo==='penumbra'){this.talho(x,y,z,2.1*f,i?-40:40,i%2?'umbra':'gelo',{px,esp:.14});if(ult){this.talho(x,y,z+.02,2.9,38,'gelo',{px,esp:.12,atraso:.03,dur:.42});this.talho(x,y,z+.03,2.9,-38,'umbra',{px,esp:.12,atraso:.06,dur:.42});this.risca(x,2.2,'umbra');this.brota(x+.9,z-.2,12,-3,0xa89af8,{s:.9})}this.penas(x,y,z,6,i%2===0)}
    else if(G.tipo==='agua'){this.arco({x,y:y-.2,z,r:1.05*f,a0:-20,a1:150,cor:'agua',lua:1,esp:.5,px,dur:.36,cr:.3,vy:.3});this.arco({x,y:y-.2,z:z+.02,r:.95*f,a0:200,a1:30,cor:'agua',lua:1,esp:.45,px,dur:.36,cr:.35,vy:.35,atraso:.03});this.jorro(x,y-.3,z,16+q*7);this.bolhas(x,y,z,7+q*4)}
    else if(G.anim==='rabada'){this.lua(x+.2,y+.2,z,1.5*f,'agua',{px,vx:-.9,dur:.4});this.arco({x,y:.5,z,r:1.6*f,a0:10,a1:172,cor:'agua',lua:1,esp:.5,px,dur:.44,cr:.35,vy:.5});this.risca(x,2*f,'agua');this.jorro(x,.3,z,34,1.5);this.bolhas(x,y,z,10,1.4)}
    else if(G.anim==='coice'||G.anim==='investida'){this.lua(x+.3,y,z,1.25*f,'ouro',{px,vx:-1.6,dur:.36});this.lua(x+.5,y+.25,z+.01,.9*f,'fogo',{px,vx:-1.8,dur:.34,atraso:.04});this.talho(x,y,z+.02,1.7*f,58,'ouro',{px,esp:.13});this.talho(x,y,z+.03,1.7*f,-58,'ouro',{px,esp:.13,atraso:.03});this.risca(x,1.8*f,'fogo');this.faisca(x,y,z,14+q*8,0xffd070,1.2);this.poeira(x,z,8,0xeadcc8,1.6)}
    else if(G.anim==='nota'){for(const k of[0,1]){this.arco({x,y,z,r:.72*f,a0:k?-15:15,a1:k?-168:168,cor:'siri',lua:1,esp:.5,px,dur:.34,cr:-.22,atraso:k*.02})}this.faisca(x,y,z,8+q*5,0xffe070)}
    else if(G.anim==='veto'){this.talho(x,y,z,2*f,40,'carimbo',{px,esp:.14});this.talho(x,y,z+.02,2*f,-40,'carimbo',{px,esp:.14,atraso:.05});this.anel(x,y,z,1.2*f,'carimbo',{px});this.faisca(x,y,z,12,0xff9080)}
    else{this.talho(x,y,z,1.7*f,-4,'fogo',{px,esp:.13});this.lua(x+.35,y,z,.95*f,'ouro',{px,vx:-1.2,dur:.34});this.anel(x,y,z,.7*f,'fogo',{px,dur:.3,cr:.8});this.faisca(x,y,z,12+q*8)}},
  jorro(x,y,z,n,f=1){for(let i=0;i<n;i++){const a=rnd(.25,2.9),s=rnd(1.8,5.4)*f;this.p({x:x+rnd(-.2,.2),y,z:z+rnd(-.1,.2),vx:Math.cos(a)*s,vy:Math.sin(a)*s+.6,g:10,arr:1.1,s:rnd(.1,.28),s1:.05,cor:[0x90d8ff,0xffffff,0x4fa8f4][i%3],vida:rnd(.35,.8),tipo:'ponto',est:.06})}},
  // ---- magia de apoio: pares de arcos que sobem dos dois lados de quem recebe, e a asa de luz que o cobre ----
  bencao(x,y,z,h,cor,o={}){const px=.0125,n=o.n||3;this.risca(x,.95,cor,{z:z+.1,dur:.6});for(let i=0;i<n;i++)for(const d of[1,-1])this.arco({x,y:y+.3+i*h*.24,z:z+.12,r:.78-i*.07,a0:-46,a1:46,dir:d,cor,lua:1,esp:.24,px,dur:.7,vai:.3,des:.55,cr:.12,vy:h*.3,atraso:i*.09});if(o.asa)this.arco({x:x-.15,y:y+h*.5,z:z+.2,r:h*.62,a0:-64,a1:64,dir:-1,cor,lua:1,esp:.3,px,dur:.8,vai:.35,des:.6,vx:-.25,atraso:.12})},
});
