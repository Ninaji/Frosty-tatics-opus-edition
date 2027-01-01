// O nome dos golpes especiais: kanji grande em pixel, com o nome legivel embaixo. E a ilustracao de cada heroina, de volta no começo do golpe maximo, em meia tela.
const NOME10={
  // heroinas e duplas
  frosty:['永霜破砕','Everfrost Breaker'],claudia:['王騎突撃','Royal Cavalry Charge'],baleia:['茶之大渦','Gira-Gira Tea Maelstrom'],
  carga:['氷河突撃'],gelado:['氷結茶会'],servico:['協奏連撃'],
  // chefes, pela cena do golpe
  garras:['総決算'],acido:['強酸大潮'],nevasca:['真名'],fimdomundo:['終末一閃'],caldeira:['蒸気全開'],palma:['滅殺掌'],estrela:['黒星息吹'],vendaval:['車輪之嵐'],salva:['太陽斉射'],meteoros:['流星雨'],florada:['百花繚乱'],ventania:['終季之風'],desfaz:['散華'],avalanche:['大雪崩'],relogio:['不動之月'],veredito:['天命裁決'],caos:['終末混沌'],
};
// em japones, embaixo do kanji vai a leitura dele
const LE10={frosty:'えいそうはさい',claudia:'おうきとつげき',baleia:'ちゃのおおうず',carga:'ひょうがとつげき',gelado:'ひょうけつちゃかい',servico:'きょうそうれんげき',garras:'そうけっさん',acido:'きょうさんおおしお',nevasca:'まな',fimdomundo:'しゅうまついっせん',caldeira:'じょうきぜんかい',palma:'めっさつしょう',estrela:'こくせいのいぶき',vendaval:'しゃりんのあらし',salva:'たいようせいしゃ',meteoros:'りゅうせいう',florada:'ひゃっかりょうらん',ventania:'しゅうきのかぜ',desfaz:'さんげ',avalanche:'おおなだれ',relogio:'ふどうのつき',veredito:'てんめいさいけつ',caos:'しゅうまつこんとん'};
// letra em pixel de verdade: o texto vira um mapa de 16 pontos de altura, ganha contorno e luz ponto a ponto, e so entao cresce, sem borrar
const Pix10={
  M:new Map(),
  mapa(t){const q=4,c=Plat.makeCanvas(8,8),X=c.getContext('2d',{willReadFrequently:true}),F=`400 ${16*q}px "Pixel10", "Pixel10 JP", "MS Gothic", monospace`;X.font=F;const w=Math.max(1,Math.ceil(X.measureText(t).width/q)),h=20;c.width=(w+2)*q;c.height=h*q;X.font=F;X.fillStyle='#fff';X.textBaseline='alphabetic';X.fillText(t,q,16*q);const d=X.getImageData(0,0,c.width,c.height).data,W=w+2,b=new Uint8Array(W*h);for(let y=0;y<h;y++)for(let x=0;x<W;x++)b[y*W+x]=d[((y*q+q/2|0)*c.width+(x*q+q/2|0))*4+3]>110?1:0;return{W,h,b}},
  // cor: a do golpe. kan: traço de dois tons, mais forte
  pinta(t,cor,o={}){const id=[t,cor,o.gros?1:0].join('|');let r=this.M.get(id);if(r)return r;if(this.M.size>60)this.M.clear();const m=this.mapa(t),P=3,W=m.W+P*2,H=m.h+P*2,on=(x,y)=>{x-=P;y-=P;return x>=0&&y>=0&&x<m.W&&y<m.h&&(m.b[y*m.W+x]||o.gros&&x>0&&m.b[y*m.W+x-1])},perto=(x,y,n)=>{for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)if(Math.abs(i)+Math.abs(j)<=n+(n>1?1:0)&&on(x+i,y+j))return 1;return 0},c=Plat.makeCanvas(W,H),X=c.getContext('2d'),k=parseInt(cor.slice(1),16),rgb=[k>>16,k>>8&255,k&255],tom=(f,b=0)=>`rgb(${rgb.map(v=>Math.round(Math.min(255,v*f+b))).join(',')})`,fundo=tom(.42),claro=tom(.45,140);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let q=null;if(on(x,y))q=y-P<9?'#ffffff':y-P<13?claro:tom(.72,60);else if(perto(x,y,1))q=fundo;else if(perto(x,y,2))q='#080818';if(q){X.fillStyle=q;X.fillRect(x,y,1,1)}}
    r={c,W,H,P,w:m.W};this.M.set(id,r);return r},
  // desenha com o centro em x, y; e: quantos pontos da tela por ponto da letra, sempre casado com a grade da tela
  poe(t,x,y,e,cor,o={}){const X=UI.x,r=this.pinta(t,cor,o),k=UI.k||1,s=Math.max(1,Math.round(e*k))/k;X.save();if(o.a!=null)X.globalAlpha=clamp(o.a,0,1);X.imageSmoothingEnabled=false;X.translate(x,y);if(o.g)X.rotate(o.g);if(o.z&&o.z!==1)X.scale(o.z,o.z);const f=v=>o.g||o.z&&o.z!==1?v:Math.round(v*k)/k;X.drawImage(r.c,f(-r.W*s/2),f(-(r.P+9)*s),r.W*s,r.H*s);X.restore()},
  larg(t,e){return this.pinta(t,'#ffffff').w*e},
  cabe(t,e,w){t=String(t);while(e>1&&this.larg(t,e)>w)e-=.5;return e},
};
Object.assign(Bat,{
  // solta o nome na tela: um kanji de cada vez, o nome embaixo
  nome10(id,nome,cor,o={}){const N=NOME10[id];if(!N)return;this.nm10=Object.assign({K:[...N[0]],t:Lingua.l==='ja'&&LE10[id]||trad(N[1]||nome).toUpperCase(),c:cor,k:0,d:1.35},o)},
  nome10UI(R){const g=this.nm10,X=UI.x,W=UI.W,H=UI.H;g.k+=UI.dt;const k=g.k-(g.tg||0);if(k>g.d){this.nm10=null;return}
    if(k<0){if(g.pre)Pix10.poe(trad(g.pre),W/2,H*(R?.885:.93),R?2:2.5,g.c,{a:Math.min(1,g.k*7)});return}
    const n=g.K.length,cy=H*(g.cy??(R?.25:.215)),e=Math.min(R?5:7,W*(R?.94:.8)/(n*17)),p=17*e,x0=W/2-(n-1)*p/2,sai=clamp((k-g.d+.18)/.18,0,1),ab=easeOut(clamp(k/.12,0,1))*(1-sai),yn=cy+e*(R?14.5:13.2),en=Pix10.cabe(g.t,R?2:3,W*.94),y0=cy-e*10.5,y1=yn+en*11;
    // a faixa escura por tras, inclinada, com um fio da cor do golpe
    X.save();const m=(y0+y1)/2,h=(y1-y0)*ab,q=W*.03;X.beginPath();X.moveTo(0,m-h/2+q);X.lineTo(W,m-h/2-q);X.lineTo(W,m+h/2-q);X.lineTo(0,m+h/2+q);X.closePath();X.clip();const G=X.createLinearGradient(0,0,W,0);G.addColorStop(0,'rgba(8,8,26,0)');G.addColorStop(.2,'rgba(8,8,26,.78)');G.addColorStop(.8,'rgba(8,8,26,.78)');G.addColorStop(1,'rgba(8,8,26,0)');X.fillStyle=G;X.fillRect(0,0,W,H);X.fillStyle=g.c;for(let i=0;i<9;i++){const l=W*(.1+(i*37%10)/40),x=((i*271+k*W*2.6)%(W*1.5))-W*.25,y=y0+(i*83%100)/100*(y1-y0);X.globalAlpha=.35;X.fillRect(x,y,l,e*.5)}X.restore();
    g.K.forEach((t,i)=>{const u=k-i*.055;if(u<0)return;const z=1+1.5*Math.pow(1-clamp(u/.11,0,1),2),tr=u<.2?(1-u/.2)*e*.8:0,s=(i-(n-1)/2);Pix10.poe(t,x0+i*p+s*sai*p*1.6+rnd(-tr,tr),cy+rnd(-tr,tr),e,g.c,{z,a:Math.min(1,u*12)*(1-sai)})});
    const u=clamp((k-.055*n-.02)/.12,0,1);if(u>0)Pix10.poe(g.t,W/2+(1-easeOut(u))*60,yn,en,g.c,{a:u*(1-sai)})},
  // palavra solta da luta (Desenhe!, Perfeito!...), na mesma letra
  palavra10(R){const p=this.palavra,k=p.k,e=k<.12?easeBack(k/.12):1,t=trad(p.t),w=UI.W*(R?.86:.5);Pix10.poe(t,UI.W*(R?.5:.4),UI.H*(R?.34:.3),Pix10.cabe(t,R?5:7,w),p.mal?'#ff4a6a':'#3f8cff',{z:e*(1+Math.max(0,k-.6)*.5),a:k>.6?Math.max(0,(.9-k)/.3):1})},
  // ---- a ilustracao em meia tela, no lado dos inimigos; ela continua a vista na outra metade ----
  *arte10(u){const id=u.id,U=ULTIMOS[id],luz=id==='frosty'&&formaLuz(),C=ARTE10[luz?'luz':id],im=C&&Gfx.imgs[C.im];if(!im)return;const v=this.v(u),n=Jogo.cont['ult_'+id]||0,D=this.robo?.12:n>=3||Jogo.cfg.rapido?.62:1.25,jg={ui:()=>this.arte10UI(),info:()=>null},R=UI.retrato;
    this.ar10={C,im,k:0,d:D,c:U.c,K:NOME10[id][0]};this.jogo=jg;this.balao=[];Som.toca('vento',{tom:1.4,vol:.6});Som.toca('luz');v.q(3);Gfx.vel=11;Gfx.foca(R?{x:v.px-.1,y:3.1,z:v.z*.4,d:8.6,yaw:-.05,pitch:.17}:{x:v.px-1.75,y:1.6,z:v.z*.4,d:7.4,yaw:-.05,pitch:.12});In.come('ok');In.ptr.click=false;
    try{while(this.ar10.k<D){const a=this.ar10;a.k+=(yield)||0;Gfx.u.sat.value=lerp(1.08,.8,Math.min(1,a.k*5));if(a.k>.18&&a.k<D-.16&&(In.come('ok')||In.ptr.click&&!(In.ptr.click=false)))a.k=D-.16}}finally{this.ar10=null;if(this.jogo===jg)this.jogo=null;Gfx.u.sat.value=1.08}},
  arte10UI(){const a=this.ar10;if(!a)return;const X=UI.x,W=UI.W,H=UI.H,R=UI.retrato,C=a.C,im=a.im,k=a.k,en=easeOut(clamp(k/.16,0,1)),sa=clamp((k-a.d+.15)/.15,0,1),des=(1-en)+sa*sa,z0=1.06+.05*k;X.save();
    // corte em diagonal: deitado ocupa a metade esquerda; em pe, a metade de cima
    const L=R?[[0,0],[W,0],[W,H*.43],[0,H*.55]]:[[0,0],[W*.58,0],[W*.44,H],[0,H]];X.translate(R?0:-W*.62*des,R?-H*.6*des:0);
    const faixa=(d,c)=>{X.beginPath();if(R){X.moveTo(0,L[3][1]);X.lineTo(W,L[2][1]);X.lineTo(W,L[2][1]+d);X.lineTo(0,L[3][1]+d)}else{X.moveTo(L[1][0],0);X.lineTo(L[2][0],H);X.lineTo(L[2][0]+d,H);X.lineTo(L[1][0]+d,0)}X.closePath();X.fillStyle=c;X.fill()};faixa(R?16:26,'#0a0a22');faixa(R?11:18,a.c);
    X.beginPath();L.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath();X.save();X.clip();const bw=R?W:W*.58,bh=R?H*.55:H,z=Math.max(bw/im.width,bh/im.height)*(R?C.zr||1:C.z||1)*z0,iw=im.width*z,ih=im.height*z,fx=R?C.rx??C.fx:C.fx,fy=R?C.ry??C.fy:C.fy,cx=R?.5:.45,cyy=R?.42:.42,tr=k<.2?(1-k/.2)*7:0;
    X.imageSmoothingEnabled=true;X.drawImage(im,clamp(bw*cx-iw*fx-14*k,bw-iw,0)+rnd(-tr,tr),clamp(bh*cyy-ih*fy,bh-ih,0)+rnd(-tr,tr),iw,ih);X.restore();faixa(R?4:6,'#ffffff');X.restore();
    // o kanji do golpe escrito de cima a baixo, na beira do corte
    const n=[...a.K],e=R?3:5,p=17*e;n.forEach((t,i)=>{const u=k-.14-i*.05;if(u<=0)return;const f=i/(n.length-1||1),y=R?H*.075+i*p:H*.17+i*p,x=R?W-p*.7:lerp(W*.58,W*.44,y/H)+p*.62;Pix10.poe(t,x-(R?-1:1)*sa*0,y,e,a.c,{z:1+1.2*Math.pow(1-clamp(u/.1,0,1),2),a:Math.min(1,u*12)*(1-sa)})})},
});
// onde fica o rosto em cada ilustracao (fx, fy); rx, ry e zr: o mesmo para o celular em pe
const ARTE10={
  frosty:{im:'i_penumbra',fx:.47,fy:.42,z:1,rx:.5,ry:.34,zr:1},luz:{im:'i_luz',fx:.5,fy:.36,z:1.25,rx:.5,ry:.32,zr:1.25},
  claudia:{im:'i_investida',fx:.56,fy:.4,z:1,rx:.54,ry:.34,zr:1},baleia:{im:'i_mare',fx:.5,fy:.42,z:1,rx:.5,ry:.36,zr:1},
};
{ // ligacoes
  const u0=Bat.ultimo;Bat.ultimo=function*(u){yield* this.arte10(u);yield* u0.call(this,u)};
  // o grito do golpe maximo: mesma hora e mesmo lugar, letra nova
  Bat.gritoUI=function(R){const g=this.grito;if(!g.n10){g.n10=1;const id=g.n||this.sup&&this.sup.id||'frosty';this.nome10(id,GOLPES[id]?GOLPES[id].nome:'',g.c,{pre:g.pre,tg:g.tg,d:g.d-g.tg,cy:R?(g.cy||.24)+.01:(g.cy||.24)-.025});this.gr10=this.nm10}g.k+=UI.dt;if(g.k>g.d||!this.nm10)this.grito=null};
  // dupla: o nome do golpe no lugar do "em dupla"
  const m0=Bat.marcas;Bat.marcas=function*(...a){yield* m0.apply(this,a);if(this.palavra&&this.palavra.t==='EM DUPLA!')this.palavra=null};
  const g0=Bat.golpe;Bat.golpe=function*(u,g,alvo){const G=GOLPES[g];if(G.dupla&&NOME10[g])this.nome10(g,G.nome,{carga:'#6fb4ff',gelado:'#58c8ff',servico:'#ffb060'}[g],{d:1.25});yield* g0.call(this,u,g,alvo)};
  // chefe: o nome entra junto com o anuncio
  const e0=Bat.especial;Bat.especial=function*(e,v,d,i,n){if(NOME10[d.a.cena])this.nome10(d.a.cena,d.a.nome,'#e0486a',{d:1.2});yield* e0.call(this,e,v,d,i,n)};
}
