// Os raios dos inimigos comuns: saem da mao, do olho ou da boca de quem atira, o corpo inclina para o alvo, e quem defende corta a luz na linha da arma.
// ponto de onde sai o raio, na folha de cada um, no quadro do golpe (0 a 1, a partir do canto de cima)
const BOCA10={e_fada:[.87,.54],e_cristal:[.5,.48],e_olho:[.69,.61],e_vael1:[.96,.38],e_vael3:[.96,.38],e_arauto:[.97,.38],e_nyx1:[.88,.34],e_nyx3:[.98,.2],e_vorthrax:[.82,.55],e_vorthrax2:[.97,.64],e_serafim:[.98,.55],e_basilisco:[.96,.55]},COR10={e_nyx1:0xffc44c,e_nyx3:0xffb060,e_vorthrax:0xa878ff,e_vorthrax2:0xa878ff,e_cristal:0x6ac8ff,e_arauto:0x9a70ff,e_vael1:0xffa8d0,e_vael3:0xff70c0,e_serafim:0xffc44c,e_olho:0xc060ff},VOA10=new Set(['e_fada','e_cristal','e_olho','e_nyx1','e_nyx3','e_serafim']);
class Raio10{
  constructor(B,v,AL,o={}){this.B=B;this.v=v;this.t=0;this.k=0;this.fx=[];const g=o.grande?1:0,c=new THREE.Color(o.cor||COR10[v.s.nome]||0xff9050),m=(a,k)=>'#'+c.clone().lerp(new THREE.Color(a),k).getHexString();this.cores=[m(0x000020,.12),m(0xffffff,.28),m(0xffffff,.7),'#ffffff'];this.num=[c.getHex(),0xffffff,c.clone().lerp(new THREE.Color(0xffffff),.5).getHex()];
    this.A=AL.map((h,i)=>({h,y:B.v(h),F:new Feixe9(this,{e:.03,W:400,H:300,ox:200,oy:150,cor:this.cores,tom:[.93,.92,.9],ordem:8}),w:AL.length>1?.46:g?1:.72,q:null,some:0}));this.ro0=v.ro;this.corre=Cor.roda(this.passo())}
  lam(W,H,ox,oy,e,o={}){const l=new Lam(W,H,ox,oy,e,{at:.02,...o});l.m.depthWrite=false;this.fx.push(l);return l}
  // o ponto do disparo no mundo, ja com o corpo inclinado
  boca(){const v=this.v,M=v.s.mesh,p=BOCA10[v.s.nome]||[.8,.5],q=new V3(p[0]-.5,1-p[1],0);M.updateWorldMatrix(true,false);return M.localToWorld(q)}
  // visto da camera, o mesmo ponto no plano z
  plano(p,z){const c=Gfx.cam.position,k=(z-c.z)/(p.z-c.z);return[c.x+(p.x-c.x)*k,c.y+(p.y-c.y)*k]}
  // a linha da arma de quem defende
  linha(a,o){const y=a.y,bo=y.s.bo,dx=o[0]-y.px,dy=o[1]-y.cy,n=Math.hypot(dx,dy)||1,d=[dx/n,dy/n];
    if(a.q&&y.u.id==='frosty'&&bo&&bo.D.q[bo.i]&&bo.D.q[bo.i].m){const q=bo.D.q[bo.i],A=bo.ang*Math.PI/180,M=y.s.mesh,P=(x,z)=>{const r=M.localToWorld(new V3(x/bo.W-.5,1-z/bo.H,0));return[r.x,r.y]};M.updateWorldMatrix(true,false);const L=bo.alc||99,p0=P(q.m[0]+bo.fx+Math.cos(A)*L*.12,q.m[1]+bo.fy+Math.sin(A)*L*.12),p1=P(q.m[0]+bo.fx+Math.cos(A)*L*.95,q.m[1]+bo.fy+Math.sin(A)*L*.95),ux=p1[0]-p0[0],uy=p1[1]-p0[1],l=Math.hypot(ux,uy)||1;return{c:[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],b:[ux/l,uy/l],m:l/2}}
    const g=a.q?.36:0,b=[-d[1]*Math.cos(g)+d[0]*Math.sin(g),d[0]*Math.cos(g)+d[1]*Math.sin(g)],r=a.q?.62:.12;return{c:[y.px+d[0]*r,y.cy+d[1]*r*.6],b,m:a.q?.62:.34}}
  // a pancada: q 0 acerta o corpo, 1 e 2 param na arma
  fere(h,q){const a=this.A.find(a=>a.h===h);if(!a)return;a.q=q;a.t=this.t;this.k=1}
  *passo(){const v=this.v,fim=()=>this.A.every(a=>a.q!=null&&this.t-a.t>.46);let solto=0;
    try{while(!fim()&&this.t<1.6){const dt=Math.min(.05,(yield)||0);this.t+=dt;if(this.k<1)this.k=Math.min(1,this.k+dt/.1);if(!this.B.on)break;const z0=v.z,ids=this.A;
      // o corpo inclina para onde atira
      let g=0;for(const a of ids){const o=this.boca();g+=Math.atan2(a.y.cy-o.y,Math.max(1,a.y.px-o.x))/ids.length}g=VOA10.has(v.s.nome)?clamp(g,-.42,.42):clamp(g*.6,-.13,.13);const ult=Math.max(...ids.map(a=>a.q==null?-1:this.t-a.t)),volta=clamp((ult-.26)/.2,0,1);v.ro+=((this.ro0+g*(1-volta))-v.ro)*Math.min(1,dt*26);
      for(const a of ids){const z=a.y.z+.34,p=this.boca(),o=this.plano(p,z),u=a.q==null?0:this.t-a.t,l=this.linha(a,o),F=a.F;
        if(a.q==null&&this.k<1){ // a luz ainda viaja: a ponta corre da origem ao alvo
          const c=[lerp(o[0],l.c[0],this.k),lerp(o[1],l.c[1],this.k)],dx=o[0]-c[0],dy=o[1]-c[1],L=Math.hypot(dx,dy);if(L<.2)continue;F.des(dt,{c:[c[0],c[1]-YV],b:[-dy/L,dx/L],m:.3,d:[dx/L,dy/L],L,w:a.w,jato:0,fio:0,z,ponta:.9,orig:.5,mid:.5});continue}
        const dx=o[0]-l.c[0],dy=o[1]-l.c[1],L=Math.hypot(dx,dy)||1,d=[dx/L,dy/L],k=clamp((u-.17)/.24,0,1),some=k*k*L*1.05,forca=a.q==null?.5:Math.min(1,u/.05)*(1-clamp((u-.2)/.22,0,1)),par=a.q===2;let volta=null;
        if(par){const n=[-l.b[1],l.b[0]],e=-(d[0]*n[0]+d[1]*n[1]),r=[-d[0]-2*e*n[0],-d[1]-2*e*n[1]];volta=k<1?{d:r,L:2.6*OUT3(Math.min(1,u/.12))*(1-k),w:a.w*.7}:null}
        if(a.q!=null&&!a.sal){a.sal=1;F.salpica(par?22:a.q?14:18,{c:[l.c[0],l.c[1]-YV],b:l.b,m:l.m,d},this.num,par?.8:.55)}
        if(k>=1){F.apaga();continue}
        F.des(dt,{c:[l.c[0],l.c[1]-YV],b:l.b,m:l.m,d,L,w:a.w*(1+.16*Math.sin(this.t*60)*(1-k)),jato:forca*(a.q===0?1.5:1.7),some,volta,fio:a.q?forca:forca*.5,z,orig:.5,mid:.5,tras:a.q===0?1:0});F.f.M.position.z=z+.05}
      // a luz na boca do disparo
      if(this.t<.4||!solto){solto=1;const p=this.boca();if(ult<.2)for(let i=0;i<2;i++)Gfx.p({x:p.x+rnd(-.12,.12),y:p.y+rnd(-.12,.12),z:p.z+.4,vx:rnd(-1,1),vy:rnd(-1,1),s:rnd(.3,.6),s1:.05,cor:this.num[i],vida:.16,tipo:'brilho'})}}}
    finally{v.ro=this.ro0;for(const l of this.fx)l.some()}}
}
