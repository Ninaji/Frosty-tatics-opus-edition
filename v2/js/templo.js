// Santuario das Escamas Falsas: colunas embutidas, faixa de azulejo, arcos em ponta com treliça acesa, serpentes de ouro no muro e areia que entrou pelas frestas.
// As casas onde se pisa e o que bloqueia continuam iguais.
Object.assign(LUZES.santuario,{ceu:0xb0b4f0,chao:0x4c3c50,sol:0xffe2bc,tinta:[1,1,1.01]});Object.assign(LUZES.trono4,{ceu:0xb8b8f0,chao:0x504058,sol:0xffe4c4});
Object.assign(Cena,{
  templo9(M,x0,x1,z,h,o={}){const w=x1-x0,f=z+.02,cx=(x0+x1)/2,A={s:.6,cor:0xf0dcc8},O={s:.8,cor:0xffd890,e:0x302008},n=Math.max(1,Math.round(w/2.9)),l=w/n,R=(x,k)=>hash(x*1.7+k,z*1.9+k*.4);
    M.caixa('t_marmore',cx,0,f+.07,w,.32,.18,{s:.6,cor:0xd8c8c0});M.caixa('t_ouro',cx,h-.52,f+.05,w,.05,.12,O);M.caixa('t_ouro',cx,h-.16,f+.05,w,.05,.12,O);M.face('t_azulejo',[[x0,h-.47,f+.05],[x1,h-.47,f+.05],[x1,h-.16,f+.05],[x0,h-.16,f+.05]],[[x0*1.6,0],[x1*1.6,0],[x1*1.6,.5],[x0*1.6,.5]],{cor:0xb8f0e8});M.caixa('t_arenito',cx,h-.11,f+.08,w,.14,.24,A);
    for(let i=0;i<=n;i++){const X=clamp(x0+i*l,x0+.2,x1-.2);M.caixa('t_arenito',X,0,f+.1,.38,h-.1,.24,A);M.caixa('t_marmore',X,0,f+.13,.54,.4,.32,{s:.6,cor:0xd8c8c0});M.caixa('t_ouro',X,h-.6,f+.13,.48,.12,.3,O)}
    for(let i=0;i<n;i++){const X=x0+(i+.5)*l,q=(i%2?.3:.7)+(R(x0+i,2)-.5)*.5;if(l<1.7||o.nada&&o.nada(X))continue;const r=Math.min(.62,(l-.7)/2),b=.42,t=h-1.15;
      if(q<.5){// arco em ponta com treliça
        const P=(k,g)=>{const s=k<0?-1:1,u=1-Math.abs(k);return[X+s*(r+g)*(1-u*u),t+u*(.55+g*.9),f+.12]};M.face('t_branco',[[X-r,b,f+.04],[X+r,b,f+.04],[X+r,t,f+.04],[X-r,t,f+.04]],[[0,0],[1,0],[1,1],[0,1]],{cor:0x402820,e:0x5a3010});M.face('t_branco',[[X-r,t,f+.04],[X+r,t,f+.04],[X,t+.52,f+.04],[X,t+.52,f+.04]],[[0,0],[1,0],[1,1],[0,1]],{cor:0x402820,e:0x5a3010});
        for(let k=1;k<5;k++)M.caixa('t_arenito',X-r+k*r*.4,b,f+.09,.05,t-b+.3*(1-Math.abs(k-2.5)/2.5),.05,A);for(let y=b+.22;y<t+.1;y+=.26)M.caixa('t_arenito',X,y,f+.09,r*2,.05,.05,A);for(const s of[-1,1])M.caixa('t_arenito',X+s*(r+.05),b-.08,f+.1,.13,t-b+.08,.16,A);M.caixa('t_marmore',X,b-.12,f+.12,r*2+.36,.12,.24,{s:.6});
        const N=10;for(let k=0;k<N;k++){const a=-1+2*k/N,c=-1+2*(k+1)/N;M.face('t_arenito',[P(a,-.03),P(c,-.03),P(c,.16),P(a,.16)],[[k*.2,0],[k*.2+.2,0],[k*.2+.2,.2],[k*.2,.2]],A)}
        this.luzes.push({x:X,y:1.3,z:z+.6,cor:0xffb868,f:.32,r:2.6})}
      else if(q<.82){// serpente de ouro em relevo
        const N=16,p=k=>{const u=k/N;return[X+(i%4<2?1:-1)*Math.sin(u*9.4)*r*.62*(1-u*.35),b+.1+u*(t-b+.42)]};for(let k=0;k<N;k++){const[a,c]=p(k),[d,e]=p(k+1),g=.05+.035*Math.sin(k/N*3.1),L=Math.hypot(d-a,e-c)||1,nx=-(e-c)/L*g,ny=(d-a)/L*g,F=f+.1;M.face('t_ouro',[[a-nx,c-ny,F],[a+nx,c+ny,F],[d+nx,e+ny,F],[d-nx,e-ny,F]].reverse(),[[k*.1,0],[k*.1,.1],[k*.1+.1,.1],[k*.1+.1,0]],{cor:0xffd880,e:0x3a280c,costas:1});M.face('t_ouro',[[a-nx,c-ny,F],[a+nx,c+ny,F],[d+nx,e+ny,F],[d-nx,e-ny,F]],[[k*.1,0],[k*.1,.1],[k*.1+.1,.1],[k*.1+.1,0]],{cor:0xffd880,e:0x3a280c})}
        const[a,c]=p(N);M.caixa('t_ouro',a,c-.04,f+.12,.2,.16,.1,{s:.8,cor:0xffe0a0,e:0x3a280c});for(const s of[-1,1])M.caixa('t_branco',a+s*.05,c+.03,f+.18,.035,.045,.02,{cor:0x60ffd8,e:0x30c0a0})}}},
  duna9(M,x,z,r,h=.3){const N=10,P=(i,k)=>{const a=i/N*6.28319;return[x+Math.cos(a)*r*k,h*(1-k)*(1-k*.2),z+Math.sin(a)*r*.7*k]};for(let i=0;i<N;i++){const U=p=>[p[0]*.5,-p[2]*.5];for(const[a,b]of[[1,.55],[.55,0]]){const q=[P(i+1,a),P(i,a),P(i,b),P(i+1,b)];if(a===1)q[0][1]=q[1][1]=.012;M.face('t_areia',q,q.map(U),{cor:0xe8d0b0})}}},
});
for(const[id,nd]of[['santuario',1],['trono4',0]]){const M=MAPAS[id],G=M.g,L=G.map(r=>[...r]),t=(x,z)=>(L[z]&&L[z][x])||'#',P=[];M.rtcor=0x6c5c68;M.rtopo='t_areia';
if(nd){for(let z=1;z<L.length-1;z++)for(let x=1;x<L[0].length-1;x++)if(t(x,z)==='.'&&[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].some(([i,j])=>t(x+i,z+j)==='#'))P.push([x,z]);for(const[x,z]of P)L[z][x]=',';M.g=L.map(r=>r.join(''))}
const mo0=M.monta;M.monta=function(m,C){mo0.call(this,m,C);const g=(x,z)=>z<0||z>=C.h||x<0||x>=C.w?true:C.L[z][x]==='#',baixo=(x,z)=>[1,2,3].some(k=>!g(x,z-k)),h=M.rh,ob=C.ents.filter(e=>['saida','grade'].includes(e.t));
  for(let z=0;z<C.h-1;z++){let a=null;for(let x=0;x<=C.w;x++){const ok=x<C.w&&g(x,z)&&!baixo(x,z)&&!g(x,z+1);if(ok&&a==null)a=x;if(!ok&&a!=null){if(x-a>=2)Cena.templo9(m,a,x,z+1,h,{nada:X=>ob.some(e=>Math.abs(e.x-X)<1.4&&Math.abs(e.z-z-1)<1.6)});a=null}}}
  for(let z=0;z<C.h;z++)for(let x=0;x<C.w;x++)if(g(x,z)){const y=baixo(x,z)?.36:h,c={s:.6,cor:0xe0c8b0};if(!g(x,z+1))m.caixa('t_arenito',x+.5,y-.02,z+.9,1,.1,.28,c);if(!g(x,z-1))m.caixa('t_arenito',x+.5,y-.02,z+.1,1,.1,.28,c);if(!g(x-1,z))m.caixa('t_arenito',x+.1,y-.02,z+.5,.28,.1,1,c);if(!g(x+1,z))m.caixa('t_arenito',x+.9,y-.02,z+.5,.28,.1,1,c);
    if(!g(x,z+1)&&hash(x,z,31)<.16)Cena.duna9(m,x+.5,z+1.12,.5+hash(x,z,32)*.7,.2+hash(x,z,33)*.2)}
}}
