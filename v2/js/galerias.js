// Galerias de Velaryn: arcos de tijolo, gradil, limo, valetas e claraboias. A luz deixa de pintar tudo de verde; quem brilha verde é o acido.
// As casas onde se pisa e o que bloqueia continuam iguais.
Object.assign(LUZES.esgoto,{fundo:0x0c1620,neb:0x16283a,ceu:0xa8b8d8,chao:0x2c3440,sol:0xf0e8d8,solF:.44,tinta:[1,1.01,1],sombra:[0,.012,.026]});
Object.assign(Cena,{
  // parede alta voltada para o sul: arcos entre pilares, um respiro com grade, escorridos e limo
  galeria9(M,x0,x1,z,h,o={}){const w=x1-x0,f=z+.02,cx=(x0+x1)/2,pd={s:.5,cor:0xb8b0b4},n=Math.max(1,Math.round(w/3)),l=w/n,R=(x,k)=>hash(x*1.9+k,z*1.3+k*.6);M.caixa('t_pedrav',cx,0,f+.06,w,.34,.16,pd);M.caixa('t_calcada2',cx,h-.16,f+.07,w,.22,.2,pd);
    for(let i=0;i<=n;i++){const X=clamp(x0+i*l,x0+.2,x1-.2);M.caixa('t_pedrav',X,0,f+.1,.4,h-.1,.24,pd);M.caixa('t_calcada2',X,0,f+.14,.56,.44,.34,pd);M.caixa('t_calcada2',X,h-.42,f+.13,.52,.2,.32,pd)}
    for(let i=0;i<n;i++){const X=x0+(i+.5)*l,r=(l-.56)/2,q=R(x0+i,2),Y=h-.44-r*.62;
      // aduelas do arco
      const N=9;for(let k=0;k<N;k++){const a=Math.PI*(k+.5)/N,c=Math.cos(a),s=Math.sin(a),b=Math.PI*k/N,d=Math.PI*(k+1)/N,P=(t,g)=>[X-Math.cos(t)*(r+g),Y+Math.sin(t)*(r*.62+g),f+.13];M.face('t_pedrav',[P(b,-.02),P(d,-.02),P(d,.17),P(b,.17)],[[k*.2,0],[k*.2+.18,0],[k*.2+.18,.2],[k*.2,.2]],{cor:k%2?0xc8bcc0:0xa89ca4})}
      if(o.nada&&o.nada(X))continue;
      if(q<.36&&l>1.8){const m=.42,y=.62;M.caixa('t_pedrav',X,y-.1,f+.09,m*2+.24,.12,.2,pd);M.face('t_branco',[[X-m,y,f+.08],[X+m,y,f+.08],[X+m,y+.7,f+.08],[X-m,y+.7,f+.08]],[[0,0],[1,0],[1,1],[0,1]],{cor:0x0c1018});for(let k=0;k<5;k++)M.caixa('t_rocha',X-m+.08+k*(m*2-.16)/4,y,f+.12,.05,.7,.05,{s:.6,cor:0x70809a});M.caixa('t_rocha',X,y+.68,f+.1,m*2+.16,.09,.12,{s:.6,cor:0x70809a});
        const ac=q<.2,cf=ac?0x5a9a28:0x3a6a84,ce=ac?0x223c08:0x081a22;M.face('t_branco',[[X-.09,.03,f+.215],[X+.09,.03,f+.215],[X+.06,y,f+.2],[X-.06,y,f+.2]],[[0,0],[.12,0],[.12,.5],[0,.5]],{cor:cf,e:ce});Vel.cil(M,'t_branco',X,0,f+.34,.34,.3,.025,{N:10,o:{cor:cf,e:ce}});Vel.cil(M,'t_branco',X,.025,f+.34,.3,0,.002,{N:10,o:{cor:cf,e:ce}});{let k9=Math.random();const cx9=ac?0xc8ff70:0xa0dcf0;Gfx.anim.push(dt=>{k9+=dt;if(k9>.22){k9=0;Gfx.p({x:X+rnd(-.05,.05),y:y,z:f+.24,vy:-1.3,s:.09,s1:.05,cor:cx9,a:.8,vida:.42,tipo:'ponto'});if(Math.random()<.4)Gfx.p({x:X+rnd(-.15,.15),y:.06,z:f+.36,s:.1,s1:.34,cor:cx9,a:.5,vida:.5,tipo:'anel'})}})}if(ac)this.luzes.push({x:X,y:.7,z:f+.7,cor:0x9aff40,f:.35,r:2.6})}
      else if(q>.7)this.limo9(M,X,h-.5,f+.16,.5+q*.4,.8)}},
  // limo que desce da cornija
  limo9(M,x,y,z,w,h){for(let k=0;k<5;k++){const a=x-w/2+k*w/4,l=h*(.45+.55*hash(a*3,z,k));M.caixa('t_relva',a,y-l,z,.16,l,.05,{s:1.2,cor:0x7a9a5a})}},
  // valeta ao pe da parede
  claraboia9(x,z,o={}){const c=o.cor||0xcfe4ff,mt=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(c)},t:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform vec3 c;uniform float t;void main(){float x=abs(v.x-.5)*2.;float b=step(.12,abs(fract(v.x*4.)-.5)*2.-.0);float a=(1.-smoothstep(.55,1.,x))*(.25+.75*v.y)*smoothstep(0.,.18,v.y)*(.8+.2*sin(t*.7+v.x*5.));gl_FragColor=vec4(c*a*(.55+.45*b),a*.2);}'}),g=new THREE.PlaneGeometry(1,1),m=new THREE.Mesh(g,mt);m.scale.set(1.7,4.6,1);m.position.set(x,2.2,z);m.renderOrder=3;Gfx.scene.add(m);this.luzes.push({x,y:1.7,z:z+.2,cor:c,f:.42,r:4.2});
    let k=0;Gfx.anim.push((dt,t)=>{mt.uniforms.t.value=t%100;k+=dt;if(k>.5){k=0;Gfx.p({x:x+rnd(-.6,.6),y:rnd(.4,2.6),z:z+rnd(-.2,.3),vx:.05,vy:-.08,s:.05,s1:.05,cor:c,a:.5,vida:1.8,tipo:'ponto'})}})},
});
{const M=MAPAS.esgoto,L=M.g.map(r=>[...r]),H=L.length,W=L[0].length,t=(x,z)=>(L[z]&&L[z][x])||'#',P=[];
// lajes: caminho no meio dos saloes e na borda do que é fundo
for(let z=1;z<H-1;z++)for(let x=1;x<W-1;x++)if(t(x,z)==='.'){const b=[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>'wáéí'.includes(t(x+i,z+j)));if(b||z===6||(x===6||x===7)&&z>5&&z<20||(z===22||z===23)&&x>17||(x===24||x===25)&&z>6)P.push([x,z])}
for(const[x,z]of P)L[z][x]=',';M.g=L.map(r=>r.join(''));M.rcor=0xb0a0a0;M.agua=0x2f6a6a;M.rtopo='t_rocha';M.rtcor=0x54506a;M.chao=Object.assign({},M.chao,{b:'t_calcada2',cor:0xb4b0b4});
const mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',baixo=(x,z)=>[1,2,3].some(k=>!g(x,z-k)),h=M.rh;
  for(let z=0;z<C.h-1;z++){let a=null;for(let x=0;x<=C.w;x++){const ok=x<C.w&&g(x,z)&&!baixo(x,z)&&!g(x,z+1);if(ok&&a==null)a=x;if(!ok&&a!=null){if(x-a>=2)Cena.galeria9(m,a,x,z+1,h,{nada:X=>z<3&&Math.abs(X-5.5)<1.2});a=null}}}
  // pedras de cobertura na borda das muretas e das paredes
  for(let z=0;z<C.h;z++)for(let x=0;x<C.w;x++)if(g(x,z)){const y=baixo(x,z)?.36:h,c={s:.5,cor:0x9c98a8};if(!g(x,z+1))m.caixa('t_calcada2',x+.5,y-.02,z+.9,1,.09,.26,c);if(!g(x,z-1))m.caixa('t_calcada2',x+.5,y-.02,z+.1,1,.09,.26,c);if(!g(x-1,z))m.caixa('t_calcada2',x+.1,y-.02,z+.5,.26,.09,1,c);if(!g(x+1,z))m.caixa('t_calcada2',x+.9,y-.02,z+.5,.26,.09,1,c)}
  for(const[x,z]of[[9.5,5.6],[25,10.2],[41,6],[6,17],[22,24.6],[44,22.4]])Cena.claraboia9(x,z);
  // luz do acido, uma por poça
  const vi=new Set();for(let z=0;z<C.h;z++)for(let x=0;x<C.w;x++){const c=C.L[z][x];if(NIVEL_AC[c]&&!vi.has(c+(x>>2)+(z>>2))&&(Jogo.flags[fk('nv',C.id)]||0)<NIVEL_AC[c]){vi.add(c+(x>>2)+(z>>2));Cena.luzes.push({x:x+1,y:.7,z:z+.6,cor:0x9aff40,f:.5,r:3})}}
}}
// o ralo mais fundo: uma cisterna redonda, com a mesma alvenaria, bocas que despejam acido e o respiro la em cima
Object.assign(LUZES.toca,{fundo:0x0a1a1c,neb:0x16362e,ceu:0xb0c8c8,chao:0x2a3c38,sol:0xf0f0d0,tinta:[1,1.02,.99],sombra:[0,.02,.02]});
{const M=MAPAS.toca,L=M.g.map(r=>[...r]),t=(x,z)=>(L[z]&&L[z][x])||'#',P=[];M.reta=1;M.rocha='t_tijolo';M.rcor=0xb0a8a0;M.rtcor=0x4c5060;M.agua=0x6cc428;M.chao=Object.assign({},M.chao,{b:'t_calcada2',cor:0xb4b4b0});
for(let z=1;z<12;z++)for(let x=1;x<27;x++)if(t(x,z)==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>t(x+i,z+j)==='~'))P.push([x,z]);for(const[x,z]of P)L[z][x]=',';for(let x=10;x<22;x++)for(const z of[7,8])if(L[z][x]==='.'&&x<17)L[z][x]=',';M.g=L.map(r=>r.join(''));
const mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',h=M.rh;
  for(let z=0;z<9;z++){let a=null;for(let x=0;x<=C.w;x++){const ok=x<C.w&&g(x,z)&&!g(x,z+1);if(ok&&a==null)a=x;if(!ok&&a!=null){if(x-a>=1)Cena.galeria9(m,a,x,z+1,h,{});a=null}}}
  // duas bocas largas despejando no fosso
  for(const x of[10.5,15.5]){const f=2.16;m.caixa('t_calcada2',x,1.2,f,1.7,.2,.5,{s:.5,cor:0xb8b0b4});Vel.queda(Gfx.scene,x,1.62,-.14,f+.3,1.25,{labio:.35,px:14,tinta:[1.05,1.12,.2]});Cena.luzes.push({x,y:.9,z:f+1,cor:0x9aff40,f:.7,r:4});let k=0;Gfx.anim.push(dt=>{k+=dt;while(k>.05){k-=.05;Gfx.p({x:x+rnd(-.5,.5),y:1.3,z:f+.42,vy:-1.6,s:rnd(.1,.2),s1:.08,cor:0xd0ff80,a:.7,vida:.75,tipo:'ponto'});if(Math.random()<.35)Gfx.p({x:x+rnd(-.7,.7),y:.02,z:f+.6,vy:.5,s:.3,s1:.8,cor:0x9ae040,a:.22,vida:.9,tipo:'fumaca'})}})}
  Cena.claraboia9(13,6.2,{cor:0xd8f0d0});Cena.claraboia9(19.5,8.4,{cor:0xd8f0d0})}}
