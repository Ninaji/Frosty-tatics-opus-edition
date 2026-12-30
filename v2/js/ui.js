// Interface desenhada em canvas: textos, paineis, botoes com teclado, mouse e toque.
const COR={noite:'#0a1024',painel:'rgba(10,16,38,.86)',linha:'#6f8fd0',ouro:'#f0c874',gelo:'#a8e4ff',txt:'#eef3ff',fraco:'#9fb0d8',luz:'#fff6dc',sombra:'#b48cff',mal:'#ff7a88',bem:'#8fe8a4'};
const UI={
  W:1280,H:720,x:null,retrato:false,foco:{},cam:[],camAnt:[],bots:[],botsAnt:[],T:0,dt:1/60,
  tam(w,h){const a=w/h;this.retrato=a<.9;if(this.retrato){this.W=600;this.H=600/a}else{this.H=720;this.W=Math.max(960,720*a);if(a<960/720)this.H=960/a}this.k=w/this.W},
  antes(){this.bots=[];this.cam=[]},
  depois(){this.botsAnt=this.bots;this.camAnt=this.cam},
  // camadas: so a ultima recebe entrada
  camada(n){this.cam.push(n)},
  get topo(){return this.camAnt[this.camAnt.length-1]||''},
  font(s,f,p){if(f==='g'&&s<34){f=null;p=p||800}return`${p||(f==='g'?600:500)} ${s}px "${f==='g'?'Grenze Gotisch':'Alegreya Sans'}", "Trebuchet MS", sans-serif`},
  // t: texto. o: s tamanho, c cor, f 'g' titulo, p peso, al alinhamento, b contorno
  // tudo o que aparece escrito passa por t, larg e linhas, e e aqui que trad troca a lingua. cru: pedaco de frase ja trocada
  t(s,x,y,o={}){if(!o.cru)s=trad(s);const X=this.x;X.font=this.font(o.s||22,o.f,o.p);X.textAlign=o.al||'left';X.textBaseline=o.bl||'alphabetic';if(o.a!=null)X.globalAlpha=o.a;if(o.b!==0){X.lineJoin='round';X.lineWidth=o.b||Math.max(3,(o.s||22)*.18);X.strokeStyle=o.bc||'rgba(6,9,26,.82)';X.strokeText(s,x,y,o.max)}X.fillStyle=o.c||COR.txt;X.fillText(s,x,y,o.max);X.globalAlpha=1},
  larg(s,o={}){if(!o.cru)s=trad(s);this.x.font=this.font(o.s||22,o.f,o.p);return this.x.measureText(s).width},
  linhas(s,w,o={}){s=trad(s);const r=[],c=Object.assign({},o,{cru:1});for(const par of String(s).split('\n')){let l='';for(const p of par.split(' ')){const n=l?l+' '+p:p;if(l&&this.larg(n,c)>w){r.push(l);l=p}else l=n}r.push(l)}if(Lingua.en)for(const l of r)Lingua.ja.add(l);return r},
  texto(s,x,y,w,o={}){const L=this.linhas(s,w,o),h=(o.s||22)*(o.lh||1.22);L.forEach((l,i)=>this.t(l,x,y+i*h,o));return L.length*h},
  forma(x,y,w,h,c=12){const X=this.x;X.beginPath();X.moveTo(x+c,y);X.lineTo(x+w,y);X.lineTo(x+w,y+h-c);X.lineTo(x+w-c,y+h);X.lineTo(x,y+h);X.lineTo(x,y+c);X.closePath()},
  painel(x,y,w,h,o={}){const X=this.x;X.save();if(o.a!=null)X.globalAlpha=o.a;this.forma(x,y,w,h,o.c==null?12:o.c);const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.c0||'rgba(24,34,74,.92)');g.addColorStop(1,o.c1||'rgba(8,12,32,.92)');X.fillStyle=g;X.fill();X.lineWidth=o.lw||1.5;X.strokeStyle=o.l||'rgba(140,170,235,.55)';X.stroke();if(o.fio!==0){X.beginPath();X.moveTo(x+18,y+4);X.lineTo(x+Math.min(w*.5,160),y+4);X.strokeStyle=o.lf||'rgba(240,200,116,.8)';X.lineWidth=1.5;X.stroke()}X.restore()},
  barra(x,y,w,h,v,cor,o={}){const X=this.x;v=clamp(v,0,1);X.fillStyle='rgba(4,6,18,.85)';X.beginPath();X.moveTo(x+h*.6,y);X.lineTo(x+w,y);X.lineTo(x+w-h*.6,y+h);X.lineTo(x,y+h);X.closePath();X.fill();X.save();X.clip();if(o.v2>v){X.fillStyle='#ffb0a0';X.fillRect(x,y,w*o.v2,h)}const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,cor[0]);g.addColorStop(1,cor[1]);X.fillStyle=g;X.fillRect(x,y,w*v,h);X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x,y,w*v,h*.32);if(o.esc){X.fillStyle='rgba(255,244,190,.9)';X.fillRect(x,y,w*Math.min(1,o.esc),h*.34)}X.restore();X.lineWidth=1.2;X.strokeStyle='rgba(200,216,255,.55)';X.beginPath();X.moveTo(x+h*.6,y);X.lineTo(x+w,y);X.lineTo(x+w-h*.6,y+h);X.lineTo(x,y+h);X.closePath();X.stroke()},
  glifinho(x,y,r,on){const X=this.x;X.save();X.translate(x,y);X.strokeStyle=on?'#ffd070':'rgba(150,170,220,.6)';X.lineWidth=r*.2;X.beginPath();X.arc(0,0,r*.62,0,7);X.moveTo(0,-r);X.lineTo(0,r);X.moveTo(-r,0);X.lineTo(r,0);X.stroke();X.restore()},
  // regiao clicavel com foco. devolve true quando acionada
  area(id,x,y,w,h,o={}){const L=this.cam[this.cam.length-1]||'';this.bots.push({id,x,y,w,h,L,off:o.off});const viva=L===this.topo;if(!viva)return false;const P=In.ptr,m=P.x>=x&&P.x<=x+w&&P.y>=y&&P.y<=y+h;if(m&&In.ultimo!=='tecla'&&!o.off&&(In.ultimo==='mouse'||P.down))this.foco[L]=id;
    if(this.foco[L]===id&&!o.off&&In.hit.ok){In.hit.ok=false;return true}if(m&&P.click&&!o.off){P.click=false;this.foco[L]=id;return true}if(m&&P.click&&o.off){P.click=false;Som.toca('nao')}return false},
  focado(id){return this.foco[this.cam[this.cam.length-1]||'']===id},
  navega(){ // move o foco com as setas
    const L=this.topo,B=this.botsAnt.filter(b=>b.L===L&&!b.off);if(!B.length)return;let a=B.find(b=>b.id===this.foco[L]);if(!a){this.foco[L]=B[0].id;return}
    for(const[k,dx,dy]of[['esq',-1,0],['dir',1,0],['cima',0,-1],['baixo',0,1]])if(In.hit[k]){In.hit[k]=false;const cx=a.x+a.w/2,cy=a.y+a.h/2;let m=null,mv=1e9;for(const b of B){if(b===a)continue;const ex=b.x+b.w/2-cx,ey=b.y+b.h/2-cy,f=ex*dx+ey*dy,l=Math.abs(ex*dy)+Math.abs(ey*dx);if(f<=4)continue;const v=f+l*2.4;if(v<mv){mv=v;m=b}}if(!m){for(const b of B){const f=-((b.x-a.x)*dx+(b.y-a.y)*dy),l=Math.abs((b.x-a.x)*dy)+Math.abs((b.y-a.y)*dx);if(f<=4)continue;const v=-f+l*2.4;if(v<mv){mv=v;m=b}}}if(m){this.foco[L]=m.id;Som.toca('mover',{vol:.5})}break}
  },
  botao(id,txt,x,y,w,h,o={}){const ok=this.area(id,x,y,w,h,o),f=this.focado(id)&&!o.off;this.painel(x,y,w,h,{c:o.cc||10,c0:f?'rgba(86,122,206,.96)':'rgba(26,36,78,.92)',c1:f?'rgba(34,52,120,.96)':'rgba(10,15,38,.92)',l:f?COR.ouro:'rgba(130,160,226,.5)',lw:f?2.2:1.4,fio:0,a:o.off?.5:1});if(f){this.x.fillStyle=COR.ouro;const p=4+Math.sin(this.T*7)*2;this.x.beginPath();this.x.moveTo(x-p-9,y+h/2-7);this.x.lineTo(x-p,y+h/2);this.x.lineTo(x-p-9,y+h/2+7);this.x.fill()}
    this.t(txt,o.al==='left'?x+18:x+w/2,y+h/2+(o.s||23)*.32,{s:o.s||23,p:700,al:o.al||'center',c:o.off?COR.fraco:f?'#fff':COR.txt,max:w-20});if(ok)Som.toca('ok',{vol:.7});return ok},
  floco(x,y,r,cheio,cor){const X=this.x;X.save();X.translate(x,y);X.lineCap='round';for(let k=0;k<2;k++){X.strokeStyle=k?(cheio?(cor||'#d8f6ff'):'rgba(150,175,220,.45)'):'rgba(4,8,26,.9)';X.lineWidth=k?r*.26:r*.62;X.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.sin(a),s=-Math.cos(a);X.moveTo(0,0);X.lineTo(c*r,s*r);const m=r*.58,b=r*.34;for(const d of[-.6,.6]){X.moveTo(c*m,s*m);X.lineTo(c*m+Math.sin(a+d)*b,s*m-Math.cos(a+d)*b)}}X.stroke()}X.restore()},
  martelo(x,y,r,c='#ffd890'){const X=this.x;X.save();X.translate(x,y);X.rotate(-.7);X.fillStyle='rgba(4,8,26,.9)';X.fillRect(-r*.24-1.5,-r*.2,r*.48+3,r*1.25);X.fillRect(-r*.85-1.5,-r*.85-1.5,r*1.7+3,r*.8+3);X.fillStyle=c;X.fillRect(-r*.14,-r*.1,r*.28,r*1.1);X.fillRect(-r*.85,-r*.85,r*1.7,r*.8);X.fillStyle='rgba(255,255,255,.5)';X.fillRect(-r*.85,-r*.85,r*1.7,r*.24);X.restore()},
  pena(x,y,r,rot,cheia,branca){const X=this.x;X.save();X.translate(x,y);X.rotate(rot);X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(r*.42,-r*.5,r*.08,-r*1.5);X.quadraticCurveTo(-r*.42,-r*.7,0,0);X.fillStyle=cheia?(branca===2?'rgba(255,196,80,.5)':branca?'#ffffff':'#221440'):'rgba(20,28,62,.55)';X.fill();X.lineWidth=1.6;X.strokeStyle=cheia?(branca===2?'#ffd070':branca?'#ffe9ae':'#b88cff'):'rgba(150,170,220,.4)';X.stroke();if(cheia){X.beginPath();X.moveTo(0,-r*.1);X.lineTo(r*.05,-r*1.25);X.lineWidth=1;X.strokeStyle=branca?'rgba(170,190,230,.8)':'rgba(190,150,255,.8)';X.stroke()}X.restore()},
  // rosto: recorte circular/anguloso das ilustracoes
  // retratos: [folha, colunas, linha base]; e: nome da expressao
  FACES:{frosty:{f:'f_frosty',e:{calma:0,seria:1,leve:2,triste:3}},claudia:{f:'f_claudia',e:{calma:0,sorriso:1,comovida:2,severa:3,bico:4,protesto:5,altiva:6,honesta:7}},baleia:{f:'f_baleia',e:{radiante:0,pensa:1,chora:2,brava:3,timida:4,bandeja:5,susto:6,sorriso:7}}},
  ROSTO:{vaelroot:['f_vael',40,30,280],vorthrax:['i_vorth3',405,165,250],nyxariel:['f_nyx',52,26,276],nyx1:['f_nyx',52,26,276],nyx2:['f_nyx',432,26,276],nyx3:['f_nyx',812,26,276],lia:['w_npc',3],abel:['w_npc',0],brasa:['w_npc',1],odalia:['w_npc',2],cavalo:['b_cavalo',4],rodape:['b_caranguejo',5]},
  // rosto dos chefes na folha: centro em largura de celula, topo e lado em altura de celula
  FOCO:{e_vorthrax:[.755,.12,.42],e_colosso:[.55,.19,.4],e_arauto:[.545,.01,.48],e_vael1:[.555,.1,.42],e_vael2:[.555,.1,.42],e_vael3:[.555,.1,.42]},
  padrao(id){return id==='baleia'?'radiante':'calma'},
  rosto(id,x,y,s,o={}){const X=this.x;X.save();this.forma(x,y,s,s,s*.18);X.fillStyle=o.fundo||'#1a2450';X.fill();X.clip();if(o.a)X.globalAlpha=o.a;const R=this.ROSTO[id],F=this.FACES[id];if(F){const n=F.e[o.e]??F.e[this.padrao(id)],l=id==='frosty'&&formaLuz()?1:0,q=l?n+4:n;X.drawImage(Gfx.imgs[F.f],(q%4)*380+(o.pe||18),(q/4|0)*380+(o.pe||18)*.6,380-(o.pe||18)*2,380-(o.pe||18)*2,x,y,s,s)}else if(id==='cavalo'||id==='rodape'){const A=ATLAS[R[0]],q=R[1],im=Gfx.imgs[R[0]],h=id==='cavalo',L=A.ch*(h?.5:.92);X.drawImage(im,(q%3)*A.cw+A.cw*(h?.06:.5)-(h?0:L/2),(q/3|0)*A.ch+A.ch*(h?0:.06),L,L,x,y,s,s)}else if(R&&R.length===4)X.drawImage(Gfx.imgs[R[0]],R[1],R[2],R[3],R[3],x,y,s,s);else{const D=INIMIGOS[id],sp=R?R[0]:D?D.sprite:'e_lobo',A=ATLAS[sp],q=R?R[1]:0,im=Gfx.imgs[sp];const Z=this.FOCO[sp];if(Z){const L=A.ch*Z[2];X.drawImage(im,A.cw*Z[0]-L/2,A.ch*Z[1],L,L,x,y,s,s)}else{const v=o.zoom||(R?.62:D&&D&&D.sprite==='e_vorthrax'?.5:.72),L=A.ch*v,cx=A.cw*(q+.5)+(R?-L*.02:({e_lobo:.18,e_besouro:.12,e_vorthrax:.22}[sp]||0)*A.ch),top=R?A.ch*.02:A.ch*({e_lobo:.2,e_fiandeira:.2,e_besouro:.22,e_raiz:.12,e_vorthrax:.05}[sp]||0);X.drawImage(im,cx-L/2,top,L,L,x,y,s,s)}}X.restore();this.forma(x,y,s,s,s*.18);X.lineWidth=o.lw||2;X.strokeStyle=o.l||'rgba(170,195,245,.8)';X.stroke()},
  // tecla desenhada; devolve a largura
  tampa(s,x,y,h=30,o={}){const X=this.x,w=Math.max(h,this.larg(s,{s:h*.62,p:800})+h*.55);X.save();if(o.a!=null)X.globalAlpha=o.a;X.fillStyle='rgba(4,7,22,.9)';this.forma(x,y+3,w,h,6);X.fill();X.fillStyle=o.on?'#ffe9b0':'#e8eeff';this.forma(x,y,w,h-2,6);X.fill();X.restore();this.t(s,x+w/2,y+h*.68,{s:h*.6,p:800,al:'center',c:'#16204a',b:0,a:o.a});return w},
  teclado(){return In.ultimo!=='toque'&&!In.toque},
  tecla(){return In.ultimo==='toque'?'Toque':In.ultimo==='tecla'?(In.zxc?'Z':'Espaço'):'Clique'},
  escurece(a,c='4,6,18'){this.x.fillStyle=`rgba(${c},${a})`;this.x.fillRect(0,0,this.W,this.H)},
};
// ---- rotinas por quadro ----
const Cor={L:[],roda(g){const c={g,fim:false,v:undefined};this.L.push(c);return c},passo(dt){for(const c of[...this.L]){const r=c.g.next(dt);if(r.done){c.fim=true;c.v=r.value}}this.L=this.L.filter(c=>!c.fim)}};
function* espera(s){let t=0;while(t<s)t+=(yield)||0}
function* anima(d,f,e=ease){let t=0;while(t<d){t+=(yield)||0;f(e(Math.min(1,t/d)),t)}f(1,d)}
function* ate(c){while(!c())yield}
function* junto(...g){const c=g.map(x=>Cor.roda(x));while(c.some(x=>!x.fim))yield}
