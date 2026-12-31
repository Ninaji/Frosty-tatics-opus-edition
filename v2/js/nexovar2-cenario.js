// O cenario de Nexovar em degraus: o ceu do por do sol, o planalto com o Paco das Torres, os Baixos la embaixo, o Rio Amarelo saindo dos canos,
// a rocha que segura a rua e o cais, a Torre do Sino, a torre de atracacao, os bondes suspensos e os dirigiveis.
const Nex={
  PEDRA:0xf2dcc0,ROCHA:0xf6d0b0,
  // o Rio Amarelo: dois bracos, cada um nasce num cano do planalto
  RIOS:[[[29.5,-42.6],[30,-36],[26.4,-29],[27,-21],[30.4,-14],[34.6,-9],[35.4,-2],[33.4,5],[35.6,13],[36.6,22],[33,34]],[[43.5,-42.6],[44,-36],[48.5,-29],[47.5,-18],[52,-7],[60,2],[63,14],[61,34]]],
  // ---- texturas proprias, pintadas em pixel na primeira vez: fachadas dos Baixos e a cantaria das beiradas ----
  pinta(){if(Gfx.imgs.t_nxfach)return;const novo=(n,w,h,f)=>{const C=Plat.makeCanvas(w,h),X=C.getContext('2d');X.imageSmoothingEnabled=false;f(X,(c,x,y,a,b)=>{X.fillStyle=c;X.fillRect(x|0,y|0,a|0,b|0)});Gfx.imgs[n]=C},H=(i,k)=>hash(i,k);
    novo('t_nxfach',640,96,(X,Q)=>{
      const V=[['#d8b48c','#c49a74','#ecd0a8','#5a3426','#7a4a34'],['#c98a70','#b0735c','#e0a88c','#4c2c28','#6e4438'],['#b9a08c','#a08874','#d2bca6','#4a3230','#6c4c44'],['#a4584a','#8a4638','#bc7460','#d0b08c','#b0906c']];
      const cal=(x0,i,h=96)=>{const[a,b,c]=V[i];Q(a,x0,0,128,h);for(let k=0;k<150;k++){const x=x0+H(k,i+41)*122,y=H(k,i+42)*(h-4);Q(k%2?b:c,x,y,3+H(k,43)*7,2+k%2)}if(i===3)for(let y=0;y<h;y+=6)for(let x=(y/6%2)*6;x<128;x+=12)Q('#7a3c32',x0+x,y,1,6),Q('#7a3c32',x0+x,y,12,1)},
        viga=(i,x,y,w,h)=>{Q('#2e1a1a',x-1,y-1,w+2,h+2);Q(V[i][3],x,y,w,h);if(w>h)Q(V[i][4],x,y,w,2);else Q(V[i][4],x,y,2,h)},
        jan=(x,y,w,h,flor)=>{Q('#2e1a1a',x-4,y-4,w+8,h+8);Q('#8a5a3c',x-3,y-3,w+6,h+6);Q('#ffd45c',x,y,w,h);Q('#fff0a0',x+2,y+2,w/2-3,h/2-3);Q('#ffb83c',x,y+h-4,w,4);Q('#6a3c28',x+w/2-1,y,2,h);Q('#6a3c28',x,y+h/2-1,w,2);for(const s of[-1,1]){const q=s<0?x-12:x+w+4;Q('#2e1a1a',q-1,y-3,10,h+6);Q(flor?'#3e7a72':'#46588e',q,y-2,8,h+4);for(let k=0;k<h;k+=4)Q(flor?'#5c9c90':'#6478b0',q+1,y+k,6,1)}if(flor){Q('#5a3426',x-4,y+h+4,w+8,5);for(let k=0;k<w+6;k+=3)Q(['#d85848','#4e7a44','#f0c060','#4e7a44'][k/3%4],x-3+k,y+h+1+(k%2),3,4)}else Q('#c8a078',x-5,y+h+4,w+10,3)},
        porta=(x,y,w)=>{Q('#2e1a1a',x-4,y-4,w+8,96-y+4);Q('#a89080',x-3,y-3,w+6,96-y+3);Q('#6e3a28',x,y,w,96-y);for(let k=0;k<w;k+=5)Q('#4c2620',x+k,y,1,96-y);Q('#d8a850',x+w-5,y+20,3,3);Q('#8a4e34',x+2,y+4,w-4,2);Q('#ffd45c',x-11,y+4,5,7);Q('#5a3426',x-12,y+2,7,2)},
        base=x0=>{for(let y=84,q=0;y<96;y+=6,q++)for(let x=-(q%2)*7;x<128;x+=14){const c=['#8c7872','#7a6864','#9c8880'][(x*3+y)%3>>0]||'#8c7872',a=Math.max(0,x),b=Math.min(128,x+14);Q('#40302f',x0+a,y,b-a,6);Q(c,x0+a+1,y+1,b-a-1,5)}};
      // tres fachadas de moradia, uma oficina de tijolo e o oitao
      for(const i of[0,1,2,3]){const x=i*128;cal(x,i);if(i<3){viga(i,x+1,2,126,5);viga(i,x+1,46,126,4);for(const v of[1,61,121])viga(i,x+v,2,6,84);if(i===1)for(let k=0;k<20;k++){Q('#2e1a1a',x+8+k*2.6,8+k*1.9,5,5);Q(V[1][3],x+9+k*2.6,9+k*1.9,3,3)}}else{Q('#5a4a48',x,0,128,5);Q('#8c7872',x,1,128,3)}base(x)}
      jan(22,14,22,24,1);jan(84,14,22,24,1);porta(24,58,24);jan(86,58,20,18);
      jan(128+82,14,24,24,0);porta(128+82,56,26);jan(128+24,58,20,18,1);
      jan(256+22,14,22,24,0);jan(256+84,14,22,24,0);porta(256+52,56,24);
      {const x=384;for(const k of[14,54,94]){Q('#2e1a1a',x+k-3,12,26,26);Q('#c89058',x+k-2,13,24,24);Q('#ffc850',x+k,15,20,20);Q('#fff0a0',x+k+2,17,7,7);Q('#6a3c28',x+k+9,15,2,20);Q('#6a3c28',x+k,24,20,2)}Q('#2e1a1a',x+38,48,52,48);Q('#c89058',x+40,50,48,46);Q('#4a2a24',x+43,53,42,43);for(let k=0;k<42;k+=6)Q('#6a4030',x+43+k,53,1,43);Q('#b07848',x+43,66,42,3);Q('#b07848',x+43,82,42,3);Q('#c89058',x+8,44,4,50);Q('#e8b878',x+8,44,1,50);Q('#a06c40',x+6,60,8,4)}
      {const x=512;cal(x,0);viga(0,x+1,86,126,5);viga(0,x+61,2,6,84);for(const s of[-1,1])for(let k=0;k<26;k++){Q('#2e1a1a',x+62+s*k*1.7,40+k*1.7,6,6);Q(V[0][3],x+63+s*k*1.7,41+k*1.7,4,4)}Q('#2e1a1a',x+50,46,28,28);Q('#8a5a3c',x+52,48,24,24);Q('#ffd45c',x+54,50,20,20);Q('#6a3c28',x+63,50,2,20);Q('#6a3c28',x+54,59,20,2)}});
    // cantaria: blocos de pedra com chapas de ferro e musgo escorrido
    novo('t_nxpedra',192,192,(X,Q)=>{Q('#3a2c30',0,0,192,192);const L=[0,24,44,70,92,118,140,166,192];for(let j=0;j<8;j++){const y=L[j],h=L[j+1]-y;let x=-((j*23)%40);let k=0;while(x<192){const w=26+Math.floor(H(j,k+5)*22),c=[['#8f7a76','#a8928a','#6e5c5c'],['#84706e','#9c8680','#64545a'],['#9a8478','#b49c8c','#766260']][Math.floor(H(j,k+9)*3)];for(const d of[0,192]){const a=x-(d&&x+w<=192?1e4:d);if(a>192||a+w<0)continue;Q(c[0],a+1,y+1,w-2,h-2);Q(c[1],a+1,y+1,w-2,2);Q(c[1],a+1,y+1,2,h-3);Q(c[2],a+1,y+h-4,w-2,3);for(let q=0;q<5;q++)Q(q%2?c[2]:c[1],a+4+H(k,q+j)*(w-12),y+5+H(j,q+k)*(h-12),3+q%3,2)}x+=w;k++}}
      for(let i=0;i<16;i++){const x=H(i,61)*184,y=L[1+Math.floor(H(i,62)*7)],h=6+H(i,63)*22;Q('#5c6a44',x,y-2,6,3);Q('#4c5a40',x+1,y,3,h*.6);Q('#4c5a40',x+3,y,2,h)}});
    // ferro da ponte: painel rebitado com aro de latao e azulejo no meio
    novo('t_nxferro',160,128,(X,Q)=>{Q('#7a4a34',0,0,160,128);for(let k=0;k<90;k++)Q(k%2?'#6c402e':'#8a583c',H(k,71)*152,H(k,72)*120,4+H(k,73)*12,2);Q('#4a2a24',0,0,160,3);
      const reb=(x,y)=>{Q('#4a2a24',x-1,y-1,6,6);Q('#e0a868',x,y,4,4);Q('#ffe0a0',x,y,2,2)};Q('#b87848',0,4,160,14);Q('#e0a868',0,4,160,3);Q('#6a3c2a',0,17,160,2);Q('#b87848',0,106,160,16);Q('#e0a868',0,106,160,3);Q('#4a2a24',0,121,160,3);for(let x=6;x<160;x+=16){reb(x,9);reb(x,112)}
      Q('#b87848',0,18,12,90);Q('#e0a868',0,18,3,90);Q('#6a3c2a',11,18,2,90);for(let y=24;y<104;y+=16)reb(4,y);Q('#2e1c20',13,19,147,87);
      for(let k=0;k<74;k++){const x=16+k*1.86,y=20+k*1.14;Q('#4a2a24',x-1,y-1,10,8);Q('#a86c44',x,y,8,6);Q('#d09860',x,y,8,1);const u=20+83-k*1.14;Q('#4a2a24',x-1,u-1,10,8);Q('#a86c44',x,u,8,6);Q('#d09860',x,u,8,1)}
      const cx=86,cy=62;for(let y=-26;y<=26;y++)for(let x=-26;x<=26;x++){const d=Math.hypot(x,y);if(d>26)continue;let c='#e8b868';if(d>24.5)c='#4a2a24';else if(d<19){const a=Math.abs(x),b=Math.abs(y);c=d>17?'#4a2a24':a+b<7?'#3c5aa8':Math.abs(a-b)<2.4?'#4c6cc0':d>13&&d<15?'#6c8cd0':'#f0e8dc'}else if(d>22)c='#ffe0a0';X.fillStyle=c;X.fillRect(cx+x,cy+y,1,1)}})},
  // misulas de pedra que seguram a beirada
  misulas(M,x0,x1,y,z){for(let x=x0;x<=x1+.01;x+=1.6){M.caixa('t_castelo',x,y-.52,z+.12,.42,.3,.3,{s:.6,cor:0xc8b0a4});M.caixa('t_castelo',x,y-.8,z+.05,.34,.3,.18,{s:.6,cor:0xa89088})}},
  // pega so o que for pedra: a rocha daqui nao tem relva na borda
  SEM:{face(){}},
  tom(o,c){return Object.assign({},o,{cor:c})},
  // telhado em cone com a telha que a torre pedir, em dois lances
  cone(M,t,x,y,z,r,h,cor,o={}){const N=o.N||10,n=Math.max(1,Math.round(r*2.2)),f=1.15,Q=(i,k)=>{const a=i/N*6.28319,q=k?r*.5:r,yy=k?y+h*.44:y;return[x+Math.sin(a)*q,yy,z+Math.cos(a)*q]};for(let i=0;i<N;i++){const u=i/N*n*2,v=(i+1)/N*n*2;M.face(t,[Q(i,0),Q(i+1,0),Q(i+1,1),Q(i,1)],[[u,0],[v,0],[v,h*.44*f],[u,h*.44*f]],{cor});M.face(t,[Q(i,1),Q(i+1,1),[x,y+h,z],[x,y+h,z]],[[u,0],[v,0],[(u+v)/2,h*.6*f],[(u+v)/2,h*.6*f]],{cor})}Vel.arremate(M,x,y+h,z,r,o)},
  // cupula de latao, como as caldeiras do ceu da cidade
  cupula(M,x,y,z,r,h,o={}){const P=[[1,0],[1.06,.16],[.98,.38],[.76,.62],[.46,.82],[.16,.95],[.05,1]],g={N:o.N||8,s:.4,o:{cor:o.cor||0xe89868,e:o.e||0x2c1408}};for(let i=0;i<P.length-1;i++)Vel.cil(M,'t_latao',x,y+P[i][1]*h,z,P[i][0]*r,P[i+1][0]*r,(P[i+1][1]-P[i][1])*h,g);Vel.cil(M,'t_latao',x,y-.06*r,z,r*1.1,r*1.1,.14*r,{N:g.N,s:.4,o:{cor:0xffd890}});Vel.arremate(M,x,y+h,z,r*.9,o)},
  // torre redonda: corpo de pedra clara, faixa de azulejo e o telhado que ela pedir
  torre(M,x,y,z,r,h,tel,cor,o={}){const N=o.N||8,p={N,s:.4,o:{cor:o.pedra||this.PEDRA}},c=(a,b,r0,r1,t='t_castelo',q=p)=>Vel.cil(M,t,x,y+a,z,r0,r1,b-a,q);c(0,h*.1,r*1.14,r*1.02);c(h*.1,h,r*1.02,r*.95);if(o.azul!==0)c(h*.8,h*.8+r*.5,r*1.0,r*.99,'t_azulejo',{N,s:.7,o:{cor:0xe8e4f0}});c(h,h+r*.3,r*.95,r*1.22);c(h+r*.3,h+r*.66,r*1.22,r*1.22);const yt=y+h+r*.66;
    if(tel==='cupula')this.cupula(M,x,yt,z,r*1.16,r*1.5,o);else this.cone(M,tel,x,yt,z,r*1.42,(o.tel||2.5)*r,cor,{N,mastro:o.mastro});for(const[q,a=0]of o.jl||(h<4?[[h*.5]]:[[h*.36],[h*.62]]))Vel.janela(M,x+Math.sin(a)*(r+.03),y+q,z+Math.cos(a)*(r+.03),a,Math.min(.38,r*.5))},
  // casa de longe, leve: tres paredes, telhado e luz
  casa(M,x,y,z,w,tel,cor,o={}){const d=w*.9,h=w*(o.h||.66),rh=w*.5,b=w*.1,Y=y+h,x0=x-w/2,x1=x+w/2,z0=z-d,p={cor:o.parede||0xf4e0cc,e:o.e||0},t=o.t||'t_castelo',s=.5,fa=o.fach!=null,pf={cor:0xffffff,e:0x3a2c26,jan:1},
      F=(q,u,v,k)=>fa?M.face('t_nxfach',q,[[k*.2+.002,.01],[k*.2+.198,.01],[k*.2+.198,.99],[k*.2+.002,.99]],pf):M.face(t,q,[[0,0],[u*s,0],[u*s,v*s],[0,v*s]],p),O=(q,l)=>fa?M.face('t_nxfach',q,[[.802,.06],[.998,.06],[.9,.98],[.9,.98]],pf):M.face(t,q,[[0,0],[l*s,0],[l*s/2,rh*s],[l*s/2,rh*s]],p),T=(q,l)=>M.face(tel,q,[[0,0],[l*.8,0],[l*.8,rh*1.2],[0,rh*1.2]],{cor}),f=o.fach||0,l=(f+1)%3;
    F([[x0,y,z],[x1,y,z],[x1,Y,z],[x0,Y,z]],w,h,f);F([[x1,y,z],[x1,y,z0],[x1,Y,z0],[x1,Y,z]],d,h,l);F([[x0,y,z0],[x0,y,z],[x0,Y,z],[x0,Y,z0]],d,h,l);
    if(o.z){T([[x0-b,Y-.06,z0],[x0-b,Y-.06,z+b],[x,Y+rh,z+b],[x,Y+rh,z0]],d);T([[x1+b,Y-.06,z+b],[x1+b,Y-.06,z0],[x,Y+rh,z0],[x,Y+rh,z+b]],d);O([[x0,Y,z],[x1,Y,z],[x,Y+rh*.95,z],[x,Y+rh*.95,z]],w);if(fa&&z>-20){const c={s:.6,cor:0x9c6a50};P3.tubo(M,'t_tabua',[x0-b,Y-.06,z+b],[x,Y+rh,z+b],.05,{N:3,o:c});P3.tubo(M,'t_tabua',[x1+b,Y-.06,z+b],[x,Y+rh,z+b],.05,{N:3,o:c})}}
    else{const m=z-d/2;T([[x0-b,Y-.06,z+b],[x1+b,Y-.06,z+b],[x1+b,Y+rh,m],[x0-b,Y+rh,m]],w);for(const[q,a,c]of[[x0,z0,z],[x1,z,z0]])O([[q,Y,a],[q,Y,c],[q,Y+rh*.95,m],[q,Y+rh*.95,m]],d);
      if(fa&&z>-24){const X=x+w*.02,g=w*.2,zf=z-d*.1,ya=Y+rh*.16;M.face('t_nxfach',[[X-g,ya,zf],[X+g,ya,zf],[X+g,ya+g*1.5,zf],[X-g,ya+g*1.5,zf]],[[.03,.55],[.074,.55],[.074,.89],[.03,.89]],pf);for(const q of[-1,1])T([[X+q*g*1.2,ya+g*1.2,zf+.06],[X+q*g*1.2,ya+g*1.2,m],[X,ya+g*2,m],[X,ya+g*2,zf+.06]].map(v=>v),d*.5)}}
    if(fa){const X=x+w*(o.z?-.28:.3),Z=z-d*(o.z?.6:.42);M.caixa('t_tijolo',X,Y+rh*.1,Z,w*.15,rh*1.12,w*.15,{s:.7,cor:0xe8b0a0});if(z>-20)M.caixa('t_castelo',X,Y+rh*1.2,Z,w*.2,.1,w*.2,{s:.7,cor:this.PEDRA})}
    else for(const k of w>2?[-.26,.26]:[.0])Vel.janela(M,x+k*w,y+h*(o.jy||.32),z+.03,0,w*(w>2?.15:.2))},
  // chamine de tijolo com aro de latao, fumegando
  chamine(M,x,y,z,r,h,o={}){Vel.cil(M,'t_tijolo',x,y,z,r*1.25,r*1.1,h*.12,{N:6,s:.6,o:{cor:0xe8a890}});Vel.cil(M,'t_tijolo',x,y+h*.12,z,r,r*.72,h*.88,{N:6,s:.6,o:{cor:o.cor||0xe0a088}});for(const q of[.55,.96])Vel.cil(M,'t_latao',x,y+h*q,z,r*lerp(1.02,.8,q),r*lerp(1.02,.8,q),.16*r+.08,{N:6,s:.5,o:{cor:0xe0b080}});this.fumo(x,y+h+.1,z,r*1.5,o.n)},
  fumo(x,y,z,s=.5,n=3){let k=Math.random();Gfx.anim.push(dt=>{if(Math.abs(Gfx.c.x-x)>44)return;k+=dt*n;while(k>1){k-=1;Gfx.p({x:x+rnd(-.1,.1)*s,y,z,vx:rnd(.25,.6),vy:rnd(.7,1.1)*s*1.4,s:s*rnd(.8,1.1),s1:s*rnd(2.6,3.6),cor:Math.random()<.5?0xc8a8a8:0xa88c98,a:.34,vida:rnd(3,4.4),tipo:'fumaca',normal:1})}})},
  // ---- rio amarelo: fita com correnteza, mais clara no meio e com borra na margem ----
  matR:null,
  rioMat(){const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,uniforms:{t:{value:0},n:{value:Gfx.ruido},f0:{value:Gfx.scene.fog.color},f1:{value:Gfx.nebV}},vertexShader:'attribute float q;varying vec2 v;varying float z,Q;void main(){v=uv;Q=q;vec4 e=modelViewMatrix*vec4(position,1.);z=-e.z;gl_Position=projectionMatrix*e;}',
    // Q < 1: rio (0 calmo ate .99 so espuma). Q de 1 a 2: queda, do labio ao pe
    fragmentShader:`varying vec2 v;varying float z,Q;uniform float t;uniform sampler2D n;uniform vec3 f0;uniform vec2 f1;
vec3 pal(float k){vec3 c=mix(vec3(.47,.33,.09),vec3(.58,.42,.12),step(.3,k));c=mix(c,vec3(.68,.51,.16),step(.48,k));return mix(c,vec3(.79,.63,.24),step(.66,k));}
void main(){float px=mix(9.,14.,step(z,34.));vec2 q=vec2(floor(v.x*px*.6)/(px*.6),floor(v.y*px)/px);float e=abs(q.x/8.*2.-1.);vec3 c;float A=1.;
 if(Q<1.){float a=texture2D(n,vec2(q.x*.06,q.y*.07-t*.045)).r,b=texture2D(n,vec2(q.x*.12+.4,q.y*.11-t*.085)).g,k=clamp((a*.62+b*.55-.34)*1.9,0.,1.);c=pal(k*.86);
  float on=abs(a-b);c=mix(c,vec3(.86,.73,.36),step(on,.02)*step(.4,b));
  float mg=texture2D(n,vec2(q.x*.2,q.y*.3-t*.05)).r;c=mix(c,vec3(.84,.74,.46),step(.93+.14*(mg-.5),e)*step(.46,mg));c=mix(c,vec3(.3,.21,.1),step(.975,e));
  float s=texture2D(n,vec2(q.x*.16+t*.02,q.y*.34-t*.2)).r*.6+texture2D(n,vec2(q.x*.33-t*.03,q.y*.6-t*.12)).g*.4;c=mix(c,mix(vec3(.84,.72,.42),vec3(.93,.86,.64),step(.56,s)),step(1.04-Q*.66,s+.1)*step(.02,Q));
 }else{float p=Q-1.,a=texture2D(n,vec2(q.x*.21,q.y*.035-t*.42)).r,b=texture2D(n,vec2(q.x*.43+.3,q.y*.07-t*.62)).g,k=clamp((a*.6+b*.5-.28)*1.7,0.,1.);
  // a folha abre em fios, cada um cai por si, e as beiradas se desfazem
  A=step(smoothstep(.12,.9,p)*.36,k)*step(e,1.02-.26*p*b-.1*b);c=pal(k*.95);c=mix(c,vec3(.88,.76,.42),step(.74,k));
  c=mix(c,vec3(.9,.8,.5),step(p,.025+.03*a));c=mix(c,vec3(.94,.87,.64),step(1.14-.32*b,p+.12*a));}
 if(A<.5)discard;float N=smoothstep(f1.x,f1.y,z)*.85;gl_FragColor=vec4(mix(c,f0,N),1.);}`});Gfx.anim.push((dt,t)=>{m.uniforms.t.value=t%700});return m},
  // respingo no pe da queda: gotas que saltam e uma nevoa curta
  respingo(x,y,z,w,n=9,s=1){let k=0;Gfx.anim.push(dt=>{const c=Gfx.c;if(Math.abs(c.x-x)>34)return;k+=dt*n;while(k>1){k-=1;const px=x+rnd(-w/2,w/2);if(Math.random()<.62)Gfx.p({x:px,y:y+.05,z:z+rnd(0,.2),vx:rnd(-.7,.7)*s,vy:rnd(1.1,2.3)*s,vz:rnd(.1,.8)*s,g:6*s,s:rnd(.07,.13)*s,s1:.05*s,cor:Math.random()<.5?0xe8d490:0xc8a444,a:1,vida:rnd(.35,.6),normal:1});else Gfx.p({x:px,y:y+rnd(0,.15),z:z+rnd(0,.3),vx:rnd(-.25,.25),vy:rnd(.2,.5)*s,s:rnd(.3,.5)*s,s1:rnd(.8,1.2)*s,cor:0xf4dca0,a:.24,vida:rnd(.7,1.2),tipo:'fumaca',normal:1})}})},
  // cada fita: pontos [x,y,z], largura, queda (0 rio, 1 cachoeira). v.x corre de 0 a 8 na largura
  fitas(L){const p=[],u=[],Q=[];for(const{P,w,q,f}of L){let tt=0;for(let i=1;i<P.length;i++)tt+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);let an=0;let s=hash(P[0][0],P[0][2])*20;const nor=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz);return q||l<.01?[1,0]:[-dz/l,dx/l]};for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],na=nor(i),nb=nor(i+1),wa=(Array.isArray(w)?lerp(w[0],w[1],i/(P.length-1)):w)/2,wb=(Array.isArray(w)?lerp(w[0],w[1],(i+1)/(P.length-1)):w)/2,l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),c=[[a[0]-na[0]*wa,a[1],a[2]-na[1]*wa,0,s],[a[0]+na[0]*wa,a[1],a[2]+na[1]*wa,8,s],[b[0]+nb[0]*wb,b[1],b[2]+nb[1]*wb,8,s+l],[b[0]-nb[0]*wb,b[1],b[2]-nb[1]*wb,0,s+l]];for(const k of[0,1,2,0,2,3]){p.push(c[k][0],c[k][1],c[k][2]);u.push(c[k][3]*.999+.001,c[k][4]);Q.push(q?1+Math.min(1,(an+(k>1?l:0))/tt):f?(f[k>1?i+1:i]||0):0)}s+=l;an+=l}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('q',new THREE.Float32BufferAttribute(Q,1));const M=new THREE.Mesh(g,this.rioMat());M.renderOrder=-1;Gfx.scene.add(M);return M},
  suave(P,n=6){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}o.push(P[P.length-1]);return o},
  // ---- o chao dos Baixos: terra, ruas de barro e a margem do rio, pintados uma vez ----
  chaoB(){const x0=-34,z0=-54,w=140,d=94,K=8,A=w*K,B=d*K,C=Plat.makeCanvas(A,B),X=C.getContext('2d'),P=(x,z)=>[(x-x0)*K,(z-z0)*K];X.fillStyle='#68493f';X.fillRect(0,0,A,B);
    for(let i=0;i<900;i++){const a=hash(i,1)*A,b=hash(i,2)*B,r=8+hash(i,3)*46;X.fillStyle=['rgba(86,60,54,.4)','rgba(122,92,70,.3)','rgba(74,54,54,.35)','rgba(96,92,60,.35)'][i%4];X.beginPath();X.ellipse(a,b,r,r*.5,0,0,7);X.fill()}
    const linha=(L,l,c)=>{X.strokeStyle=c;X.lineWidth=l*K;X.lineCap=X.lineJoin='round';X.beginPath();L.forEach((p,i)=>X[i?'lineTo':'moveTo'](...P(...p)));X.stroke()};
    for(const R of this.RIOS){const S=this.suave(R);linha(S,5.6,'rgba(70,48,44,.55)');linha(S,4.4,'rgba(96,66,40,.9)');linha(S,3.7,'#a8842c')}
    for(let i=0;i<190;i++){const x=6+hash(i,31)*62,z=-40+hash(i,32)*72;if(this.perto(this.RIOS,x,z)<3.4||this.perto(this.RUAS,x,z)<1.4)continue;const[a,b]=P(x,z),w=(1+hash(i,33)*1.6)*K,h=(.8+hash(i,34)*1.2)*K;X.fillStyle=['#5c5a34','#6e6038','#4e5236'][i%3];X.fillRect(a|0,b|0,w|0,h|0);X.fillStyle=['#7c7a42','#8e7a44','#6a7044'][i%3];for(let q=1;q<h;q+=4)X.fillRect((a|0)+1,(b|0)+q,(w|0)-2,2)}
    for(const L of this.RUAS){const S=this.suave(L);linha(S,1.5,'rgba(92,66,58,.7)');linha(S,1.1,'#b0907a')}
    for(let i=0;i<2600;i++){const a=hash(i,7)*A,b=hash(i,8)*B;X.fillStyle=i%3?'rgba(70,48,48,.5)':'rgba(190,156,120,.4)';X.fillRect(a|0,b|0,2,1+i%2)}
    const T=Gfx.sua(new THREE.Texture(C));T.magFilter=THREE.LinearFilter;T.minFilter=THREE.LinearMipmapLinearFilter;T.generateMipmaps=true;T.anisotropy=4;T.needsUpdate=true;const M=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:T}));M.rotation.x=-Math.PI/2;M.position.set(x0+w/2,N2.VALE,z0+d/2);M.renderOrder=-3;Gfx.scene.add(M)},
  RUAS:[[[6,-34],[18,-32],[29,-33],[40,-31],[50,-34],[66,-31]],[[8,-25],[16,-23],[27,-24],[38,-22],[48,-25],[60,-22],[74,-24]],[[38,-33],[38.4,-22],[41,-14],[40,-6],[42,4],[41,16]],[[12,-12],[22,-13],[30,-12],[41,-14],[52,-12],[64,-14]],[[20,-30],[16,-23],[19,-13],[15,-4]],[[60,-31],[60,-22],[58,-13]],[[28,-3],[40,-6],[50,-3]]],
  // nevoa rala que corre pelo vale, com buracos: a cidade continua acima das nuvens
  nevoa(){const u={t:{value:0},n:{value:Gfx.ruido}};for(const[y,op,s]of[[-6.2,.5,0],[-3.2,.42,1]]){const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:Object.assign({op:{value:op},s:{value:s}},u),vertexShader:'varying vec2 p;varying float D;void main(){p=(modelMatrix*vec4(position,1.)).xz;vec4 e=modelViewMatrix*vec4(position,1.);D=-e.z;gl_Position=projectionMatrix*e;}',
      fragmentShader:'varying vec2 p;varying float D;uniform float t,op,s;uniform sampler2D n;void main(){vec2 q=floor(p*9.)/9.,v=q*vec2(.022,.034)+vec2(t*(.004+s*.004),s*.37);float k=texture2D(n,v).r*.55+texture2D(n,v*2.6+vec2(t*.003,0.)).g*.3+texture2D(n,v*6.).r*.15;k=floor(k*24.)/24.;float x=abs(p.x-35.)/30.,b=smoothstep(.35,1.1,x)*.16+smoothstep(6.,30.,p.y)*.14*(1.-s*.3);vec3 c=mix(vec3(.72,.5,.56),vec3(1.,.84,.72),smoothstep(.45,.7,k+b*.5));gl_FragColor=vec4(c,smoothstep(.55,.68,k+b)*op);}'});const M=new THREE.Mesh(new THREE.PlaneGeometry(190,96),m);M.rotation.x=-Math.PI/2;M.position.set(36,y,4);M.renderOrder=2;Gfx.scene.add(M)}Gfx.anim.push((dt,t)=>{u.t.value=t%4000})},
  // ---- monta tudo ----
  monta(m,C){const fu=Cena.fumo;let ny=0;Cena.fumo=function(x,y,z){return fu.call(this,x,y+ny,z)};this.partes=[];this.naves=[];const niv=(y,f,o)=>{ny=y;try{const G=Cena.nivel(y,f,o);this.partes.push(G);return G}finally{ny=0}};try{this.fundo(niv);this.cidade(m,C,niv)}finally{Cena.fumo=fu}},
  // depois do mapa montado: o que esta parado e usa a mesma textura vira uma malha so
  fecha(){const L=Gfx.scene.children.filter(q=>q.isMesh&&!q.position.lengthSq()&&!q.rotation.x&&!q.rotation.y);for(const G of this.partes.slice(1))for(const q of G.children)L.push(q);for(const q of Vel.junta(L,{corta:34}))Gfx.scene.add(q);
    for(const B of this.naves){const Q=[];B.traverse(q=>{if(!q.isMesh)return;q.castShadow=false;if(q.parent===B)Q.push(q)});for(const q of Vel.junta(Q,{raiz:B}))B.add(q)}},
  nave(...a){const S=Gfx.scene.children,n=S.length;Cena.nave3(...a);const G=S.slice(n).filter(q=>q.isGroup);this.naves.push(...G);return G[0]},
  fundo(niv){this.pinta();const S=Gfx.scene,Y=N2;
    // ceu pintado da cidade: so a faixa do por do sol, com os navios ao longe
    const ceu=Gfx.tex('c_nexovar').clone();ceu.repeat.set(.36,.52);ceu.offset.set(.44,.47);ceu.needsUpdate=true;const qd=(t,x,y,z,w,h,o={})=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(Object.assign({map:t,fog:false,depthWrite:false},o)));q.position.set(x,y,z);q.renderOrder=-6;S.add(q);return q};qd(ceu,34,17,-96,118,57);for(const f of[-1,1]){const q=qd(ceu,34+f*118,17,-96,118,57);q.scale.x=-1;q.material.side=THREE.DoubleSide}
    this.chaoB();
    const G=niv(0,M=>{const V=Y.VALE,T=3.2,R=(...a)=>Vel.penhasco(this.SEM,...a),o={cor:this.ROCHA};
      // o planalto da Nexovar Alta
      R([[-30,-38],[-14,-41],[0,-39.4],[10,-42],[20,-40.6],[26,-42.8],[33,-42.2],[40,-43],[47,-42],[56,-43.4],[66,-40.8],[78,-42],[92,-39],[104,-35]],T,V-.4,Object.assign({pr:1.3},o));
      const W=[[-30,-39.4],[-14,-42.4],[0,-40.8],[10,-43.4],[20,-42],[26,-44.2],[33,-43.6],[40,-44.4],[47,-43.4],[56,-44.8],[66,-42.2],[78,-43.4],[92,-40.4],[104,-36.4]],P={cor:this.PEDRA};
      M.face('t_calcada2',[[-40,T,-36],[110,T,-34],[110,T,-84],[-40,T,-84]],[[0,0],[30,0],[30,10],[0,10]],{cor:0xc8a890});
      for(let i=0;i<W.length-1;i++)Vel.muro(M,'t_castelo',...W[i],...W[i+1],T-.3,1.7,.7,{ameia:.4,s:.4,o:P});for(const[i,[x,z]]of W.entries())if(i%2)this.torre(M,x,T-.3,z,.85,3,'t_telhaa',0xffffff,{jl:[[1.9]],azul:0,N:7});
      // bocas de esgoto, com aro de latao
      for(const[x,z]of[[29.5,-41.4],[43.5,-41.4]]){Vel.muro(M,'t_tijolo',x-1.9,z,x+1.9,z,V+1.2,4.2,1.6,{s:.4,o:{cor:0xd8a088}});P3.roda(M,'t_latao',[10,10,120,50],x,V+3.4,z+.9,1.3,.26,{N:10});Vel.cil(M,'t_tijolo',x,V+3.4,z+.84,0,0,.01,{});for(let i=0;i<12;i++){const a=i/12*6.283,b=(i+1)/12*6.283;M.face('t_pedrav',[[x,V+3.4,z+.85],[x+Math.cos(a)*1.2,V+3.4+Math.sin(a)*1.2,z+.85],[x+Math.cos(b)*1.2,V+3.4+Math.sin(b)*1.2,z+.85],[x,V+3.4,z+.85]],[[0,0],[.1,0],[.1,.1],[0,.1]],{cor:0x241820})}}
      // Paco das Torres, em cima de um degrau proprio
      const cx=34.6,cz=-55,y0=T+1.6;Vel.muro(M,'t_castelo',cx-9,cz+5.6,cx+9,cz+5.6,T,1.7,1,{s:.4,o:P});M.face('t_calcada2',[[cx-9,y0,cz+6],[cx+9,y0,cz+6],[cx+9,y0,cz-8],[cx-9,y0,cz-8]],[[0,0],[5,0],[5,4],[0,4]],{cor:0xd8b8a0});
      const to=(x,z,r,h,...a)=>this.torre(M,cx+x,y0,cz+z,r,h,...a),I=0x7a78c8;
      Vel.sala(M,cx,y0,cz,7.4,4.2,4,2.2,'t_kawara',0x9aa0f0,{pedra:0xe8d0b8});Vel.sala(M,cx,y0,cz+1.6,2.6,4.6,2.6,1.6,'t_kawara',0x9aa0f0,{z:1,pedra:0xf6e4cc});Vel.janela(M,cx,y0+3.1,cz+2.93,0,.7);for(const x of[-2.5,2.5])Vel.janela(M,cx+x,y0+2.2,cz+2.03,0,.56);M.face('t_tabua',[[cx-.6,y0,cz+2.94],[cx+.6,y0,cz+2.94],[cx+.6,y0+1.7,cz+2.94],[cx-.6,y0+1.7,cz+2.94]],[[0,0],[.6,0],[.6,1],[0,1]],{cor:0xb08c78});
      to(-1.9,-3.2,1.25,11.2,'t_kawara',I,{jl:[[7.6],[9.4]],mastro:1.2,tel:2.9});to(2.6,-3.4,1.05,8.4,'t_telhaa',0xffffff,{jl:[[6.7]],mastro:1});to(-5.6,-1,1,7.4,'t_telhaa',0xffffff,{jl:[[3.4],[5.2]]});to(5.7,-.8,1.05,6.2,'cupula',0,{jl:[[2.8],[4.4]]});to(-3.9,3.4,.72,3.9,'cupula',0,{jl:[[2.4]]});to(3.9,3.4,.72,3.9,'t_telhav',0xffffff,{jl:[[2.4]]});
      // o bairro rico em volta: verde-azulado, anil e cobre
      const TE=[['t_telhaa',0xffffff],['t_kawara',0x9aa0f0],['t_telhaa',0xc8f0ff],['t_telhav',0xffd8c0],['t_kawara',0xb8a0e0]];for(let i=0;i<26;i++){const f=i%2?1:-1,x=f<0?25.5-hash(i,3)*34:44+hash(i,3)*40,z=-47.5-hash(i,4)*11;const t=TE[i%5];this.casa(M,x,T,z,2+hash(i,6)*1.1,t[0],t[1],{z:i%3===0,h:.9+.5*hash(i,8),jy:.58})}
      this.torre(M,14,T,-52,1.1,6.4,'t_telhav',0xffffff,{jl:[[3],[4.8]]});this.torre(M,55.5,T,-53,1.15,7.2,'t_telhaa',0xffffff,{jl:[[3.4],[5.4]],mastro:.9});this.torre(M,21,T,-57,.95,8,'t_kawara',I,{jl:[[6]]});this.torre(M,68,T,-52,1.1,5.4,'cupula',0,{jl:[[3.6]]});this.torre(M,4,T,-53,1.1,5.8,'cupula',0,{jl:[[3.6]]});
      // os Baixos: telha de barro remendada, oficinas e chamines
      const B=[];for(let i=0;i<220&&B.length<79;i++){const x=8+hash(i,23)*56,z=-38+hash(i,24)*38;if(this.perto(this.RIOS,x,z-1)<3.6||this.perto(this.RUAS,x,z-1)<1.5||B.some(b=>Math.hypot(b[0]-x,(b[1]-z))<2.3))continue;B.push([x,z]);const w=1.5+hash(i,25)*.8;this.casa(M,x,V,z,w,i%4?'t_telhav':'t_telhaa',i%3?0xe8b8a8:0xffffff,{z:i%2,h:.78,fach:i%7===3?3:i%3})}
      for(const[x,z,w,f]of[[30.6,1.6,1.9,1],[39.4,3.6,2,0],[38.6,8.4,1.8,1],[30.4,9.6,1.7,0],[41,11,1.9,1],[31.4,17.6,1.8,1],[40.6,17.4,2,0],[43.6,21,1.8,1],[29.4,23.4,1.8,0],[39.4,24.6,1.7,1]])this.casa(M,x,V,z,w,f?'t_telhav':'t_telhaa',f?0xe8b8a8:0xffffff,{z:f,h:.78,fach:f?(x>38?0:1):x>40?3:2});
      for(const[x,z,h,r]of[[22,-19,6,.5],[23.6,-20.4,7.4,.55],[53.6,-17.6,6.6,.55],[55.6,-18.8,8,.6],[40.6,-27,6,.5],[13,-34,6.6,.5],[33.4,-36,6.4,.55],[59,-34,7,.55]])this.chamine(M,x,V,z,r,h);
      // pontes de tabua sobre o rio
      for(const[x0,z0,x1,z1]of[[25.4,-20.4,30,-21],[31.4,-10.8,36.8,-11.4],[45.6,-19,51,-19.4]])for(const s of[-1,1]){P3.tubo(M,'t_tabua',[x0,V+.7,z0+s*.6],[x1,V+.7,z1+s*.6],.07,{N:4});if(s>0){const n=9;for(let i=0;i<n;i++){const k=(i+.5)/n;M.caixa('t_tabua',lerp(x0,x1,k),V+.3,lerp(z0,z1,k),(x1-x0)/n*.86,.08,1.3,{s:.6,cor:i%3?0xf0c8a0:0xb89080})}}}
    },{semLuz:1});
    // visto so de frente: fora da conta o que fica de costas, e sem sombra
    G.traverse(q=>{if(q.isMesh)q.castShadow=q.receiveShadow=false});{const O=[];for(const x of[-6,34,72])for(const y of[2,24])for(const z of[12,52])O.push(new V3(x,y,z));for(const q of Vel.junta(G.children.slice(),{olho:O}))G.add(q)}
    // o rio e as quedas, tudo numa malha
    const F=[];for(const[i,L]of this.RIOS.entries()){F.push({P:this.suave(L).map(([x,z])=>[x,Y.VALE+.05,z]),w:3.4,q:0,f:[.9,.9,.6,.35,.15,.05]});const[x,z]=L[0];F.push({P:[[x,-5.4,-40.7],[x,-5.5,-40.2],[x,-5.9,-39.9],[x,Y.VALE+.05,-39.7]],w:[1.9,2.5],q:1})}
    // o cano do Largo: cai no canal, atravessa a praca e despenca no vale
    F.push({P:[[24,1.5,17.6],[24,1.42,17.9],[24,1.1,18.15],[24,-.3,18.25]],w:[1.2,1.5],q:1},{P:[[24,-.32,17.1],[24,-.32,18.2],[24,-.32,19],[24,-.32,20.2],[24,-.32,23.6],[24,-.32,24.7]],w:1.94,q:0,f:[.5,.86,.5,.08,.02,.3]},{P:[[24,-.32,24.7],[24,-.42,25.1],[24,-1,25.35],[24,-7.6,25.7]],w:[1.9,2.3],q:1});this.fitas(F);this.respingo(24,-.3,18.3,1.2,12);for(const[x]of[this.RIOS[0][0],this.RIOS[1][0]])Vel.bruma(x,Y.VALE+.2,-39,2.4,4,1);
    this.nevoa();
    // dirigiveis que cruzam o vale devagar
    for(const[x,y,z,l,f,v,a]of[[24,3.4,-17,7,0,.32,34],[52,6.6,-29,9,1,-.24,40]]){const q=this.nave(this._m||(this._m=new Malha()),x,y,z,l,{flip:f});const b=x;let k=hash(x,z)*a;Gfx.anim.push(dt=>{k+=dt*Math.abs(v);const p=(k%(a*2))/(a*2);q.position.x=v>0?-6+p*84:78-p*84})}this._m=null},
  perto(LL,x,z){let d=1e9;for(const L of LL)for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);d=Math.min(d,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t))}return d},
};
Object.assign(Nex,{
  // ---- a Torre do Sino: azulejo embaixo, relogio e o sino da Ilda no alto ----
  torreSino(k,x,z){const w=2.7,P={s:.6,costas:1,cor:this.PEDRA},A={s:1,cor:0xf0ecf8},L={s:.6,costas:1,cor:0xf0c890};k.caixa('t_castelo',x,0,z,w+.3,.7,w+.3,P);k.caixa('t_azulejo',x,.7,z,w,3,w,A);for(const a of[-1,1])for(const b of[-1,1])k.caixa('t_castelo',x+a*w/2,.7,z+b*w/2,.34,6.5,.34,P);k.caixa('t_castelo',x,3.7,z,w+.3,.24,w+.3,P);k.caixa('t_castelo',x,3.94,z,w,3,w,{s:.6,cor:0xfff0dc});k.caixa('t_castelo',x,6.94,z,w+.5,.3,w+.5,P);
    k.caixa('t_tabua',x,.7,z+w/2+.02,.86,1.7,.08,{s:.8,cor:0xc09078});for(const s of[-1,1])k.caixa('t_castelo',x+s*.52,.7,z+w/2+.04,.16,1.8,.14,P);k.caixa('t_castelo',x,2.46,z+w/2+.04,1.24,.18,.18,P);
    // relogio
    const zc=z+w/2+.05,yc=5.44,r=.98;for(let i=0;i<16;i++){const a=i/16*6.2832,b=(i+1)/16*6.2832;k.face('t_marmore',[[x,yc,zc],[x+Math.cos(a)*r,yc+Math.sin(a)*r,zc],[x+Math.cos(b)*r,yc+Math.sin(b)*r,zc],[x,yc,zc]],[[.2,.2],[.3,.2],[.3,.3],[.2,.2]],{cor:0xfff4e0,e:0x5a4430})}P3.roda(k,'t_latao',[10,10,120,50],x,yc,zc,r+.04,.11,{N:18,o:{cor:0xffd890}});for(let i=0;i<12;i++){const a=i/12*6.2832;k.caixa('t_latao',x+Math.cos(a)*.78,yc+Math.sin(a)*.78-.05,zc+.03,.07,.1,.03,{s:.4,cor:0x6a4030})}
    for(const[a,l]of[[1.9,.5],[.5,.72]])P3.tubo(k,'t_latao',[x,yc,zc+.07],[x+Math.cos(a)*l,yc+Math.sin(a)*l,zc+.07],.04,{N:4,o:{cor:0x503028}});P3.tubo(k,'t_latao',[x,yc,zc],[x,yc,zc+.12],.1,{N:8});
    // campanario aberto, com o sino
    const y=7.24;for(const a of[-1,1])for(const b of[-1,1])k.caixa('t_castelo',x+a*(w/2-.2),y,z+b*(w/2-.2),.32,1.7,.32,P);k.caixa('t_castelo',x,y+1.7,z,w+.4,.26,w+.4,P);const S=[[.52,0],[.4,.2],[.3,.5],[.24,.72],[.05,.84]];for(let i=0;i<4;i++)Vel.cil(k,'t_latao',x,y+.62+S[i][1],z,S[i][0],S[i+1][0],S[i+1][1]-S[i][1],{N:10,s:.6,o:{cor:0xffc880,e:0x38200c}});P3.tubo(k,'t_tabua',[x-1,y+1.5,z],[x+1,y+1.5,z],.07,{N:5});this.cupula(k,x,y+1.96,z,1.34,1.7,{N:12})},
  // ---- torre de atracacao da Companhia: ferro trancado, com o anel no alto e um dirigivel preso ----
  mastroNavio(k,x,z,h){const L={fd:1,cor:0xd0a090},w0=1.15,w1=.5,P=(q,a,b)=>[x+a*lerp(w0,w1,q),q*h,z+b*lerp(w0,w1,q)],n=6;k.caixa('t_castelo',x,0,z,3,.5,3,{s:.5,costas:1,cor:0xa89488});for(const a of[-1,1])for(const b of[-1,1])P3.tubo(k,'t_latao',P(0,a,b),P(1,a,b),.1,{r1:.07,N:5,rep:1,o:L});for(let i=0;i<n;i++){const p=i/n+.02,q=(i+1)/n;for(const b of[1]){const s=i%2?1:-1;P3.tubo(k,'t_latao',P(p,-s,b),P(q,s,b),.05,{N:3,o:L});P3.tubo(k,'t_latao',P(q,-1,b),P(q,1,b),.05,{N:4,o:L})}for(const a of[-1,1]){P3.tubo(k,'t_latao',P(p,a,i%2?1:-1),P(q,a,i%2?-1:1),.05,{N:4,o:L})}}
    Vel.cil(k,'t_latao',x,h,z,1.1,1.25,.3,{N:10,s:.6,o:{cor:0xf0c890}});for(let i=0;i<8;i++){const a=i/8*6.283;k.caixa('t_latao',x+Math.sin(a)*1.15,h+.3,z+Math.cos(a)*1.15,.08,.5,.08,{s:.6,costas:1})}P3.roda(k,'t_latao',[10,10,120,50],x,h+1.9,z,1.1,.13,{N:16,tras:1,o:{cor:0xffd890}});P3.tubo(k,'t_latao',[x,h+.3,z],[x,h+.9,z],.12,{N:6})},
  // arcada na parede da rua: pilares de pedra, arco e o que ha dentro
  arcada(k,x0,x1,z,h,dentro){const w=x1-x0,c=(x0+x1)/2,r=w/2-.3,ya=h-.55-r*.7,zf=z+.72,P={cor:this.PEDRA},N=8;for(const x of[x0+.15,x1-.15])k.caixa('t_castelo',x,0,z+.36,.298,h-.3,.74,{s:.6,cor:this.PEDRA});
    // o arco: a parede de cima acompanha a curva
    for(let i=0;i<N;i++){const a=i/N*3.14159,b=(i+1)/N*3.14159,xa=c-Math.cos(a)*r,xb=c-Math.cos(b)*r,A=ya+Math.sin(a)*r*.7,B=ya+Math.sin(b)*r*.7;k.face('t_castelo',[[xa,A,zf],[xb,B,zf],[xb,h-.3,zf],[xa,h-.3,zf]],[[xa*.5,A*.5],[xb*.5,B*.5],[xb*.5,(h-.3)*.5],[xa*.5,(h-.3)*.5]],P);k.face('t_castelo',[[xa,A,z+.02],[xb,B,z+.02],[xb,B,zf],[xa,A,zf]].reverse(),[[0,0],[.3,0],[.3,.3],[0,.3]],{cor:0xb89c90});k.face('t_marmore',[[xa,A,zf+.03],[xb,B,zf+.03],[xb,B+.17,zf+.03],[xa,A+.17,zf+.03]],[[i*.1,0],[i*.1+.1,0],[i*.1+.1,.1],[i*.1,.1]],{cor:0xffe8d0})}
    k.face('t_tijolo',[[x0+.3,0,z+.03],[x1-.3,0,z+.03],[x1-.3,h-.4,z+.03],[x0+.3,h-.4,z+.03]],[[0,0],[w*.4,0],[w*.4,h*.4],[0,h*.4]],{cor:0x8c6460});if(dentro)dentro(c,z+.06,w-.7)},
  // cano de latao com aneis e joelhos
  cano(M,L,r=.16,o={}){for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);P3.tubo(M,'t_latao',a,b,r,{N:6,rep:1,o:Object.assign({fd:1,cor:0xf0c8a0},o)});const n=Math.max(1,Math.round(l/2.8));for(let k=0;k<=n;k++){const q=k/n,p=[0,1,2].map(j=>lerp(a[j],b[j],q)),d=[0,1,2].map(j=>(b[j]-a[j])/l*.09);P3.tubo(M,'t_latao',p.map((v,j)=>v-d[j]),p.map((v,j)=>v+d[j]),r*1.36,{N:5,o:{fd:1,cor:0xe0a878}})}}},
  cidade(m,C,niv){const S=Gfx.scene,Y=N2,oc=(...L)=>{for(const[x,z]of L)C.L[Math.floor(z)][Math.floor(x)]='H'};
    // a rocha que segura a rua, o largo e o cais
    const R=(P,a,b,o)=>{const n=S.children.length;Vel.penhasco(this.SEM,P,a,b,Object.assign({cor:this.ROCHA},o));for(const q of S.children.slice(n))q.castShadow=false};R([[27.7,17],[27.7,12],[27.7,3]],2,Y.VALE-.3,{pr:.8,u:.1});R([[4.2,15],[4.2,24.6],[14,24.7],[27.6,24.6],[27.6,15]],-1.3,Y.VALE-.3,{pr:.8,u:.35});R([[2.2,2],[2.2,16.8],[4.6,16.8]],2,Y.VALE-.3,{pr:.8,u:.6});R([[43,1],[43,13],[48,13.6],[55,13],[63,13.6],[63,1]],3.2,Y.VALE-.3,{pr:.9,u:.8});
    // vigas de ferro que seguram o cais e os dois bracos de embarque
    const F={fd:1,cor:0xb88c88};for(const[x,z,y,h]of[[46.5,20.6,Y.CAIS,11],[47.5,20.6,Y.CAIS,11],[58.5,20.6,Y.CAIS,11],[59.5,20.6,Y.CAIS,11]])P3.tubo(m,'t_latao',[x,y-.4,z],[x,y-h,z],.13,{N:5,rep:1,o:F});for(const x of[47,59])for(let i=0;i<5;i++)P3.tubo(m,'t_latao',[x-.5,Y.CAIS-.8-i*1.7,20.6],[x+.5,Y.CAIS-2.5-i*1.7,20.6],.06,{N:4,o:F});for(const x of[42.2,64])P3.tubo(m,'t_latao',[x,Y.CAIS-.6,14.4],[lerp(x,53,.16),Y.CAIS-5,13.6],.2,{N:6,rep:1,o:F});
    // ================= Rua dos Azulejos =================
    niv(Y.RUA,k=>{Cena.casa3d(k,8.8,7.75,8.2,'nexovar');Cena.casa3d(k,22.5,7.75,7.6,'nexovar',{flip:1,cor:0xffe8d0});for(const x of[8.8,22.5])lampada(x,9,{y:1.8});this.torreSino(k,16.1,6.3);
      for(const[x,z,f]of[[14.4,8.5,0],[18.4,15.4,1],[27.4,8.6,1],[2.6,15.4,1]]){Cena.poste(k,x,z,{flip:f});oc([x,z])}
      {const x=12.5,z=15.5,R=(t,r,y,q,c)=>{for(let i=0;i<20;i++){const a=i/20*6.2832,b=(i+1)/20*6.2832,P=(a,r)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];k.face(t,[P(b,r),P(a,r),[x,y,z],[x,y,z]],[[Math.cos(b)*r*q,Math.sin(b)*r*q],[Math.cos(a)*r*q,Math.sin(a)*r*q],[0,0],[0,0]],{cor:c})}};R('t_latao',1.36,.02,.5,0xe8b080);R('t_azulejo',1.24,.035,.5,0xf0e8f0);R('t_tijolo',.8,.05,.6,0xd0a090);
       for(const s of[-1,1]){k.caixa('t_tabua',x+s*1.95,.32,z,.44,.1,1.3,{s:.8,costas:1});for(const q of[-1,1])k.caixa('t_latao',x+s*1.95,0,z+q*.46,.36,.32,.12,{s:.8,costas:1});oc([x+s*1.95,z])}}
      Cena.banca3(k,24.4,8.5,1.7);oc([23.8,8.5],[24.8,8.5]);for(const[x,z,s]of[[2.6,8.5,1],[3.4,8.4,.9],[13.6,8.4,.95]]){Cena.barril(k,x,z,s);oc([x,z])}Cena.caixote(k,2.5,0,9.5);oc([2.5,9.5]);
      // canteiros na beira do vale
      for(const[x,z,e]of[[27.4,10.2,.85],[27.4,16.3,.8]]){Cena.planta(k,'b',x,0,z,{e});oc([x,z])}
      // caldeira no telhado e os canos que descem
      this.cano(k,[[13.2,0,7.95],[13.2,4.6,7.95],[14.7,4.6,7.4]],.13);this.cano(k,[[18.2,0,7.95],[18.2,3.6,7.95],[17.4,3.6,7.4]],.11)},{});
    // canos e engrenagens na parede da rua, por cima das arcadas
    niv(0,k=>{const h=Y.RUA;
      const forno=(c,z,w)=>{k.face('t_brasas',[[c-w*.34,.5,z+.02],[c+w*.34,.5,z+.02],[c+w*.34,1.2,z+.02],[c-w*.34,1.2,z+.02]],[[0,0],[1,0],[1,.6],[0,.6]],{e:0xff9040});k.caixa('t_tijolo',c,0,z+.14,w*.86,.5,.34,{s:.7,cor:0xe8a890});k.caixa('t_castelo',c,1.2,z+.1,w*.8,.14,.24,{s:.7,cor:this.PEDRA})},
        porta=(c,z,w)=>{k.caixa('t_tabua',c,0,z,w*.62,1.7,.1,{s:.8,cor:0xb88870});for(const y of[.4,1.2])k.caixa('t_latao',c,y,z+.05,w*.62,.1,.05,{s:.6})},
        jan=(c,z,w)=>{Vel.janela(k,c-w*.22,.8,z+.05,0,w*.34);Vel.janela(k,c+w*.22,.8,z+.05,0,w*.34);k.caixa('t_tabua',c,.5,z+.1,w*.9,.12,.24,{s:.8})};
      const A=[[4.1,7.1,jan],[7.1,10.1,porta],[10.1,13.1,forno],[13.1,16,jan],[16,18.9,porta]];for(const[a,b,f]of A)this.arcada(k,a,b,17,h,f);this.arcada(k,25.1,27.9,17,h,jan);Cena.luzes.push({x:11.6,y:.9,z:18.6,cor:0xff9040,f:.55,r:3.6,pisca:1});
      k.caixa('t_castelo',11.5,h-.32,17.44,15,.3,.88,{s:.5,cor:0xb09c94});k.caixa('t_castelo',26.5,h-.32,17.44,3,.3,.88,{s:.5,cor:0xb09c94});
      // boca do cano da praca
      k.caixa('t_castelo',24,-.3,17.2,2,h+.3,.5,{s:.5,cor:0xe0c4ac});P3.roda(k,'t_latao',[10,10,120,50],24,1.7,17.5,.78,.17,{N:12,o:{cor:0xf0c090}});for(let i=0;i<12;i++){const a=i/12*6.283,b=(i+1)/12*6.283;k.face('t_pedrav',[[24,1.7,17.49],[24+Math.cos(a)*.72,1.7+Math.sin(a)*.72,17.49],[24+Math.cos(b)*.72,1.7+Math.sin(b)*.72,17.49],[24,1.7,17.49]],[[0,0],[.1,0],[.1,.1],[0,.1]],{cor:0x2a1c24})}
      for(const s of[-1,1])k.caixa('t_castelo',24+s*1.04,-.7,21.1,.16,.78,8,{s:.5,cor:0xd8bca8});
      // praca: bancos, barris, lampioes e o forno do pao
      for(const[x,z,f]of[[5,24.3,1],[12.4,24.4,0]]){Cena.poste(k,x,z,{flip:f});oc([x,z])}for(const[x,z,s]of[[8.6,18.5,1],[9.5,18.4,.9],[27.4,24.3,1]]){Cena.barril(k,x,z,s);oc([x,z])}for(const[x,y,z]of[[17.5,0,18.6],[18.4,0,18.7],[18,.92,18.6]]){Cena.caixote(k,x,y,z);if(!y)oc([x,z])}
      Cena.barril(k,22.5,18.5,1);Cena.planta(k,'b',22.45,0,19.5,{e:.6});oc([22.5,18.5],[22.5,17.5],[22.5,19.5]);Cena.mesa(k,11.6,19.2,1.5,.6);oc([11,19.2],[12,19.2]);for(const[x,z]of[[9.4,23.6],[18.6,23.7]]){k.caixa('t_tabua',x,.32,z,1.5,.1,.42,{s:.8,costas:1});for(const s of[-1,1])k.caixa('t_latao',x+s*.56,0,z,.12,.32,.36,{s:.8,costas:1});oc([x-.5,z],[x+.4,z])}
      for(const[x,z]of[[4.5,18.5],[27.4,18.5]]){Cena.planta(k,'b',x,0,z,{e:.75});oc([x,z])}},{});
    // topo e lado da escada: o chao da rua fecha ate o primeiro degrau
    {const o={cor:0xe8e0e8},h=Y.RUA,q=(p,l)=>m.face('t_azulejo',p,[[0,0],[l,0],[l,.6],[0,.6]],o);q([[19,h-1.2,16.01],[22,h-1.2,16.01],[22,h-.005,16.01],[19,h-.005,16.01]],1.5);q([[21.99,h-1.6,17],[21.99,h-1.6,16],[21.99,h-.005,16],[21.99,h-.005,17]],.5);q([[19.01,h-1.6,16],[19.01,h-1.6,17],[19.01,h-.005,17],[19.01,h-.005,16]],.5);for(const x of[19,22])q([[x,0,x<20?19:21],[x,0,x<20?21:19],[x,x<20?.02:1.5,x<20?21:19],[x,x<20?1.5:.02,x<20?19:21]],1)}
    this.cano(m,[[4.6,2.7,18.06],[18.8,2.7,18.06]],.13);for(const[x,r,v]of[[7.1,.5,.6],[7.98,.36,-.84],[13.1,.52,-.6]]){Cena.engrenagem(x,2.66,18.22,r,{v})}
    this.misulas(m,4.8,22.6,-.02,25);this.misulas(m,25.6,27.4,-.02,25);this.misulas(m,41.6,45.6,Y.CAIS,15);this.misulas(m,48.8,57.4,Y.CAIS,15);this.misulas(m,60.8,64.6,Y.CAIS,15);
    for(const[a,b]of[[46,48],[58,60]]){const f=(p,q)=>m.face('t_nxferro',[[p[0],Y.CAIS-1.54,p[1]],[q[0],Y.CAIS-1.54,q[1]],[q[0],Y.CAIS-.12,q[1]],[p[0],Y.CAIS-.12,p[1]]],[[0,0],[1,0],[1,1],[0,1]],{cor:0xffffff}),L={s:.5,costas:1,cor:0xe8b48c};f([a,21.03],[b,21.03]);for(let i=0;i<3;i++){f([b+.03,21-i*2],[b+.03,19-i*2]);f([a-.03,15+i*2],[a-.03,17+i*2])}for(const x of[a,b])for(const z of[17,19,21])m.caixa('t_latao',x,Y.CAIS-1.66,z,.2,1.6,.2,L)}
    // ================= ponte do vale =================
    this.ponte(m,C);
    // ================= Cais da Companhia =================
    niv(Y.CAIS,k=>{Cena.casa3d(k,46.8,7.75,8.2,'nexovar',{cor:0xffe0e0});Cena.casa3d(k,58.8,7.75,8,'nexovar',{flip:1});for(const x of[46.8,58.8])lampada(x,9,{y:1.8});this.mastroNavio(k,52.9,5.8,9.4);
      for(const[x,z,f]of[[42.2,8.5,0],[63.6,8.5,1],[45.4,14.4,1],[48.6,14.4,0],[57.4,14.4,1],[60.6,14.4,0]]){Cena.poste(k,x,z,{flip:f});oc([x,z])}for(const[x,z,s]of[[43.2,8.6,1],[52,8.5,1.05],[64.4,12.6,1],[64.4,13.5,.9]]){Cena.barril(k,x,z,s);oc([x,z])}for(const[x,y,z]of[[49.5,0,8.6],[50.5,0,8.6],[50,.92,8.6],[63.4,0,11.6]]){Cena.caixote(k,x,y,z);if(!y)oc([x,z])}
      Cena.guindaste3(k,62.6,14,{});oc([62.6,14])},{});
    // bonde suspenso: cabo da torre ate o Paco, com duas cabines
    const A=[52.9,Y.CAIS+8.6,5],B=[39.5,11,-52];{const g=Cena.nivel(0,k=>P3.tubo(k,'t_latao',A,B,.05,{N:4}),{semLuz:1});for(const q of g.children)q.castShadow=false}for(let i=0;i<2;i++){const g=Cena.nivel(0,k=>{k.caixa('t_latao',0,-1.7,0,1.2,.9,.9,{s:.6,costas:1,cor:0xf0b080});k.caixa('t_telhav',0,-.8,0,1.4,.14,1.1,{s:.6,costas:1});k.caixa('t_latao',0,-.66,0,.06,.66,.06,{});Vel.janela(k,0,-1.5,.47,0,.36)},{semLuz:1});for(const q of g.children)q.castShadow=false;let t=i*.5;Gfx.anim.push(dt=>{t=(t+dt*.012)%1;const p=t<.5?t*2:2-t*2,s=i?1-p:p;g.position.set(lerp(A[0],B[0],s),lerp(A[1],B[1],s)-Math.sin(s*3.14)*.8,lerp(A[2],B[2],s))})}
    // os navios encostados: o que trouxe o grupo, o da Aureli e o cargueiro do fim do cais
    this.nave(m,-1.6,Y.RUA-.3,13.6,7);this.nave(m,53,Y.CAIS-1.5,18.4,7.6);this.nave(m,64.4,Y.CAIS-.6,19.4,7.2,{flip:1})},
  // ponte de ferro e madeira: dois arcos por baixo, guarda-corpo do mapa e o anel de vento no meio
  ponte(m,C){const F={fd:1,cor:0xd8a898},y=x=>C.alt(clamp(x,28.01,40.99),13.5);for(const z of[12.1,14.9]){const n=12,P=i=>{const x=lerp(28,41,i/n);return[x,y(x)-.5-2.7*Math.pow(Math.abs(i/n*2-1),2),z]};for(let i=0;i<n;i++){P3.tubo(m,'t_latao',P(i),P(i+1),.13,{N:4,rep:1,o:F});if(i){const p=P(i);P3.tubo(m,'t_latao',p,[p[0],y(p[0])-.2,z],.06,{N:4,o:F})}}}
    // lateral de ferro rebitado, com costelas de volume, corrimao de pedra e o arco por baixo
    const N=8,u=i=>28+13*i/N,pn=(M,a,b,ya,yb,h)=>M.face('t_nxferro',[[a[0],ya-h,a[1]],[b[0],yb-h,b[1]],[b[0],yb,b[1]],[a[0],ya,a[1]]],[[0,0],[1,0],[1,1],[0,1]],{cor:0xffffff}),L={s:.5,costas:1,cor:0xe8b48c};
    for(let i=0;i<N;i++)pn(m,[u(i),15.03],[u(i+1),15.03],y(u(i))-.12,y(u(i+1))-.12,1.4);for(let i=0;i<=N;i++){const x=u(i);m.caixa('t_latao',clamp(x,28.1,40.9),y(x)-1.62,15.12,.2,1.56,.18,L);m.caixa('t_latao',clamp(x,28.1,40.9),y(x)-1.74,15.14,.32,.2,.26,L)}
    for(const[h,rr,c]of[[-.02,.1,0xf0c8a8],[-1.54,.1,0xd8a080]])P3.tubo(m,'t_latao',[28,y(28)+h,15.1],[41,y(41)+h,15.1],rr,{N:5,rep:1,o:{cor:c}});
    for(const s of[-1,1])for(const b of[0,1])P3.tubo(m,'t_latao',[34.5+s*1.5,y(34.5)-1.2*b-.3,12.02],[34.5+s*1.75,y(34.5)-.3+b*.1,11.1],.11,{N:5,o:F});m.caixa('t_latao',34.5,y(34.5)-.34,11.3,4.6,.24,.9,{s:.5,costas:1,cor:0xd8a898});Cena.anel3(34.5,y(34.5)+1.5,11.3,2.9,{w:.18,yaw:1.35})},
});
