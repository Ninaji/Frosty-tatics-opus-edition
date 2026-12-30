// asas em pecas de recorte: o corpo fica na folha dele, cada asa e uma figura solta que gira e encolhe no ombro
// [coluna na folha das asas, ombro x, ombro y (em pixels da arte), lado (-1 esquerda), angulo de subida, de descida, frente ou tras]
const ASAS_={e_dragao:{img:'e_dragao_asas',q:{2:[[0,302,96,-1,17,27,-1],[1,370,90,1,15,25,-1]]}}};
const AS_M=new THREE.Matrix4(),AS_N=new THREE.Matrix4();
class Asas{
  constructor(rec,o){this.rec=rec;this.D=ASAS_[rec.nome];const n=Math.max(...Object.values(this.D.q).map(a=>a.length));this.L=[];
    for(let i=0;i<n;i++){const s=new Recorte(this.D.img,rec.hc,{mancha:0,sombra:o.sombra,duro:1,fog:o.fog});for(const k of['uF','uG','uD'])s.U[k]=rec.U[k];s.m.color=rec.m.color;s.m.emissive=rec.m.emissive;Gfx.scene.remove(s.g);rec.g.add(s.mesh);s.mesh.matrixAutoUpdate=false;s.mesh.visible=false;this.L.push(s)}
    this.f=()=>this.passo();Gfx.anim.push(this.f);this.passo()}
  passo(){const r=this.rec,P=this.D.q[r.q],A=r.A,b=r.os?r.os.bat||0:0,fl=r.flip?-1:1,W=A.cw/A.pix,H=A.ch/A.pix;
    if(r.mesh.matrixAutoUpdate)r.mesh.updateMatrix();
    this.L.forEach((s,i)=>{const p=P&&P[i];s.mesh.visible=!!p&&r.mesh.visible;if(!p)return;if(s.q!==p[0]||s.flip!==r.flip){s.flip=r.flip;s.quadro(p[0])}
      s.m.opacity=r.m.opacity;
      // a batida: sobe devagar, desce com forca. a asa parece mais curta no meio da descida, porque vira de quina
      const f=Math.sin(b)+.28*Math.sin(b*2+.5),v=Math.cos(b),up=f>0?f*p[4]:f*p[5],a=up*p[3]*fl*Math.PI/180,sy=1-.2*Math.max(0,-v)-.06*Math.abs(f),sx=1-.1*Math.max(0,v),x=(p[1]/W-.5)*fl*r.w,y=(1-p[2]/H)*r.h;
      const c=Math.cos(a),n=Math.sin(a);
      // parente * ombro * giro * encolhe * -ombro, em unidades do mundo antes da escala da figura
      AS_M.set(c*sx,-n*sy,0,x-c*sx*x+n*sy*y, n*sx,c*sy,0,y-n*sx*x-c*sy*y, 0,0,1,p[6]*.03, 0,0,0,1);
      AS_N.makeScale(1/r.w,1/r.h,1);s.mesh.matrix.copy(r.mesh.matrix).multiply(AS_N).multiply(AS_M).multiply(AS_N.makeScale(r.w,r.h,1));s.mesh.matrixWorldNeedsUpdate=true})}
  some(){const i=Gfx.anim.indexOf(this.f);if(i>=0)Gfx.anim[i]=()=>{};for(const s of this.L){s.m.dispose();s.t.dispose()}}
}
