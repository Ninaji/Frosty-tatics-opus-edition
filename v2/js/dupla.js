// Carga Glacial, o golpe em dupla da Frosty com a Claudia: a Frosty pega a Claudia pela gola, joga na sela, e as duas atravessam os inimigos,
// a lança na horizontal e a Frosty em voo rasante. Tudo montado com as pecas que ja existem, girando no pixel da arte.
Object.assign(DESENHOS.carga,{T:[.3]});
GOLPES.carga.cena='cargaDupla';
Object.assign(Bat,{
  *cargaDupla(u,g,AL,acerta,pos,cx){const b=this.b,p=b.par(u,g),v=this.v(u);if(!p){yield* this.bate(yield* this.traca(g,pos,v),acerta);return}
    const F=this.v(u.id==='frosty'?u:p),C=this.v(u.id==='claudia'?u:p),e=C.s.hc/PECAS.claudia.h,ky=e*ESTICA,Z=1.15,ap=this.apert,XC=2.15*ap,XF=XC+1.45,L=lerp,R=UI.retrato,curto=Jogo.cfg.rapido&&Jogo.flags.viuCarga,s=Math.sin,sm=k=>k*k*(3-2*k),inn=k=>k*k*k,te=TERRA[this.op.palco]||0xe8f0ff;Jogo.flags.viuCarga=1;Rig.H=2.358/PECAS.cavalo.h/e*1.18;
    const K0=new Corrida(this.op.palco||'cais');yield* this.marcas(C,XC,F,XF,Z);Som.toca('assobio');yield* espera(curto?.1:.3);
    const A=3.3,B=A+(curto?1.75:2.5),T={cav:.05,pega:.55,sobe:.9,arma:1.45,joga:1.78,senta:2.4,emp:2.82,vai:A,mer:A+.5,fim:B,boom:B+.85,volta:B+1.35,acaba:B+2.15};
    const f=new Filme(this,{v,g,QT:[1.68,A+.36,A+.82],TX:['Puxe e arremesse!','A lança, reta!','O voo rasante!'],cores:['frosty','claudia','frosty'],ve:(curto?1.5:1.1)*(this.robo?2:1),riscos:i=>Filme.area([[[150,130],[206,20],[150,-104],[20,-150],[-120,-112]],[[330,-4],[-330,-4]],[[320,-130],[190,30],[30,104],[-150,96],[-320,20]]][i],{y:[0,-20,30][i],reto:i===1}),feito:i=>Som.toca(['vento','corte','gelo'][i])});f.fim=T.volta;
    const n=f.n,K=(a,c)=>f.K(a,c),faz=(k,t,q)=>f.faz(k,t,q),mo=new Molas(),M1=new Montagem(400,300,220,284,e,1.2),M2=new Montagem(360,340,190,190,e,.7),VJ=AL.filter(q=>q.vivo).map(q=>this.v(q)),HX=XC-.95,HR=.95*ap,ver=(w,q)=>{w.s.g.visible=q};let d=0,vel=0,ult=0,gali=0,tri=0,fas=0,asa=0;
    const cavx=()=>L(HX+6.6,HX,easeOut(K(T.cav,T.pega+.55))),mao=()=>{const k=sm(K(T.sobe,T.arma)),w=easeOut(K(T.arma,T.arma+.2)),j=K(T.joga-.1,T.joga+.02);return[XF-1.05+.62*k+.34*w-1.05*passaDo(j)*(j>0)*(1-K(T.joga+.05,T.joga+.5)*.6),L(1.55,3.05,k)-.12*w+.3*s(j*3.14)+s(f.t*7)*.05]},cam=(o,c)=>{this.camBase(o);if(c)Object.assign(Gfx.g,c);if(f.dx)K0.cam()},meio=()=>{const q=VJ.filter(w=>w.s.g.visible);return q.length?q.reduce((s,w)=>s+w.px,0)/q.length:cx};
    const casco=(x,q,v=0)=>{for(let i=0;i<q;i++)Gfx.p({x:x+rnd(-.9,1.3),y:rnd(.03,.25),z:Z+rnd(-.5,.3),vx:v*rnd(.3,.75)+rnd(-.4,1),vy:rnd(.5,2.6),g:7,s:rnd(.1,.3),s1:.05,cor:i%4?te:0xffffff,a:.9,vida:rnd(.25,.55),tipo:i%3?'ponto':'fumaca',normal:1})};
    try{yield* f.roda(T.acaba,(t,dt,d0)=>{const cor=t>=T.vai;fas+=dt*(cor&&t<T.volta?13.5:10.5);
        faz('g',T.cav,()=>{Som.toca('galope');Gfx.vel=5});
        faz('pega',T.pega,()=>{ver(C,false);ver(F,false);Som.toca('passo');this.para(.05);f.fala(C,'Pela gola NÃO!');mo.chute('cab cc sai',160);Gfx.vel=7;Gfx.foca({x:XC-.1,y:1.75,z:.3,d:R?11:8.4,yaw:.05,pitch:.13})});
        faz('sobe',T.sobe,()=>{Som.toca('vento',{tom:1.2});Gfx.poeira(XF-.9,Z,10,te,1.5);Gfx.penas(XF,1.8,Z,8,formaLuz());mo.chute('cab sai',-150)});
        faz('arma',T.arma-.2,()=>{cam({x:.9,d:13.2,y:2.1});Gfx.vel=4});
        faz('joga',T.joga,()=>{Som.toca('vento');Som.toca('corte',{vol:.5});f.fala(F,'Voa!');Gfx.bate(.16);this.para(.05);mo.chute('cab',-260);mo.chute('sai',180);Gfx.lua(XF-1.2,2.7,Z+.2,1.1,'gelo',{vx:-2.6,esp:.3,dur:.4})});
        faz('senta',T.senta,()=>{Som.toca('pancada',{vol:.8});Gfx.bate(.24+.2*n[0]);this.para(.07);casco(HX,16);Gfx.poeira(HX,Z,14,te,2);Gfx.onda(HX,.2,Z,{chao:1,r:1.6+1.8*n[0],cor:0xffc070,dur:.45});mo.chute('ca2 sa2 fi2',230)});
        faz('emp',T.emp,()=>{Som.toca('relincho');f.fala(C,'Conselho, INVESTIDA!');mo.chute('ca2',140);mo.chute('sa2',-90)});
        faz('vai',T.vai,()=>{Som.toca('galope');Som.toca('vento',{tom:.8});f.dx=K0.DX;K0.entra();casco(HX+f.dx,22,6);for(const w of VJ)w.x=w.hx+f.dx;Object.assign(Gfx.g,{x:-.3*ap+f.dx,y:1.8,z:.3,d:R?12.4:10.4,yaw:.07,pitch:.15});Gfx.vel=2.6;mo.chute('ca2 fi2',200)});
        faz('mer',T.mer,()=>Som.toca('vento',{tom:1.1}));
        const x1=cavx(),dx=f.dx,cab=mo.q('cab',t<T.joga?6*s(t*6):-6,dt),sai=mo.q('sai',4*s(t*5+1),dt,90,7),cc=mo.q('cc',-10*K(T.sobe,T.sobe+.2)*(1-K(T.arma,T.joga)),dt,60,5),ca2=mo.q('ca2',cor?-10+7*s(t*13):3*s(t*4),dt,70,6),sa2=mo.q('sa2',cor?-6+4*s(t*15+1):0,dt,90,7),fi2=mo.q('fi2',cor?-14+12*s(t*17):0,dt,60,5);
        const BC=(X,q,aga=0)=>Rig.cavalo(X,q,Rig.aff(0,[74,128],[M1.ox,M1.oy],Rig.H),null,aga);
        // ---- agarra, sobe, toma impulso e arremessa ----
        if(t>T.cav&&t<T.joga){BC(M1.limpa(),fas,1.5*s(fas*3.14));M1.poe(x1,0,Z-.35);if(t-ult>.12&&t<T.pega+.5){ult=t;casco(x1,3,2)}}
        if(t<T.pega){const k=sm(K(.25,T.pega));F.x=L(XF,XF-.62,k);F.y=.62*s(k*3.14)+.15*k}
        else if(t<T.joga){const[hx,hy]=mao(),q=s(t*22),ss=K(T.pega,T.sobe),w=easeOut(K(T.arma,T.arma+.2)),j=K(T.joga-.1,T.joga),X=M2.limpa();C.x=hx;C.y=Math.max(0,hy-1.5);F.x=hx+.8;F.y=Math.max(0,hy-1);
          Rig.agarra(X,M2.ox,M2.oy,{perna:q*(.3+.7*ss)*(1-w*.6),gira:6*s(t*9)*(1-w)-30*w+84*j,fase:f.asa(dt,t<T.sobe?6:t<T.arma?13:9),incl:8+15*w-34*j,br:-52+16*w-34*j,cab,sai,cc});M2.poe(hx,t<T.sobe?1.42+.12*sm(ss):hy,Z+.05)}
        // ---- a Claudia gira no ar e cai na sela; o cavalo sente o peso, ela quica uma vez, e ele empina ----
        if(t>=T.joga&&t<T.vai){const X=M1.limpa(),q=t-T.senta;if(t<T.senta)BC(X,fas,1.5*s(fas*3.14));else if(t<T.emp){const am=Math.exp(-6*q);Rig.monta(X,M1.ox,M1.oy,fas,{lan:30+22*am*s(q*16),aga:13*am*Math.cos(q*15),bal:-15*s(clamp((q-.09)/.2,0,1)*3.1416),cab:ca2,sai:sa2,fit:fi2,ang:11*inn(K(T.emp-.12,T.emp))})}else{const z=t-T.emp,am=Math.exp(-7*z),k=K(T.emp+.24,T.vai);Rig.monta(X,M1.ox+14*k,M1.oy,'empinar',{lan:66-34*inn(k)+3*s(t*20),ang:-9*am*Math.cos(z*17)-14*inn(K(T.vai-.12,T.vai)),bal:3*am,cab:ca2,sai:sa2,fit:fi2})}M1.poe(x1,0,Z-.35);
          const Y=M2.limpa(),w=K(T.joga,T.senta),[hx,hy]=mao(),m=sm(K(T.joga+.15,T.vai-.05)),fx=hx+2.1*m,fy=hy+.55*m;
          if(t<T.senta){const x0=XF-1.35,y0=2.95,xs=HX+.1,ys=2.12,x=L(x0,xs,w),y=L(y0,ys,w)+(.6+1.1*n[0])*s(w*3.1416);Rig.des(Y,'claudia','dano',Rig.aff(28-400*(1-Math.pow(1-w,1.6)),[95,75],[M2.ox+(x-fx)/e,M2.oy-(y-fy)/ky]),{g:{perna_e:30*s(t*30),perna_d:-30*s(t*30),braco_d:-50,cabelo:-16,saia:-10}});C.x=x;C.y=Math.max(0,y-1)}else{C.x=x1;C.y=1.3}F.x=fx;F.y=Math.max(0,fy-1);
          Rig.agarra(Y,M2.ox,M2.oy,{solta:1,fase:f.asa(dt,10),incl:-11+25*m,br:-70+40*K(T.joga+.1,T.joga+.5),cab,sai});M2.poe(fx,fy,Z+.05);if(t<T.senta&&t-ult>.06){ult=t;M2.rastro([1,.75,.4])}}
        // ---- a corrida: a camera vai junto e o cenario passa ----
        if(dx){const alvo=t<T.fim?22+8*n[1]:5;vel+=(alvo-vel)*Math.min(1,dt*(t<T.fim?4.2:7));d+=vel*dt;K0.anda(d);if(Gfx.vel<4.2)Gfx.vel+=d0*2;
          const im=t>=T.fim,q=K(T.mer,T.mer+.8),z=K(T.fim,T.boom),xc=im?L(HR,-8.5*ap,(inn(.3+.7*z)-.027)/.973):L(HX,HR,sm(K(T.vai,T.vai+.7)))+.16*s(t*3),fx=im?xc-2.5+.5*z:L(XF+3.6,-1.85*ap,passaDo(q))+.12*s(t*2.3),fy=im?.8:L(4,.82+.06*s(t*5),passaDo(clamp(q*1.25,0,1))),an=2.5*s(fas*1.571);
          Rig.monta(M1.limpa(),M1.ox,M1.oy-2.5*Math.max(0,s(fas*1.571)),fas,{lan:t<T.vai+.25?L(32,0,passaDo(K(T.vai,T.vai+.25))):(1-n[1])*5*s(t*9)-an*.4,bal:2.5*s(fas*1.571+1),ang:an*.7,aga:1.6*s(fas*3.14),cab:ca2,sai:sa2,fit:fi2});M1.poe(xc+dx,0,Z-.35);C.x=xc+dx;C.y=1.3;F.x=fx+dx;F.y=Math.max(0,fy-1);
          if(t>T.mer){Rig.rasante(M2.limpa(),M2.ox,M2.oy,{incl:L(-92,-60,clamp(q*1.5,0,1))+2*s(t*4),esp:L(-34,3,passaDo(clamp(q*1.4,0,1)))+1.5*s(t*4+1),fase:f.asa(dt,q<.8?12:0),cab:cab*.6-6*s(t*11),sai:sai*.8+5*s(t*12),per:6*s(t*6)});M2.poe(fx+dx,fy,Z+.35)}else M2.r.g.visible=false;
          if(t-ult>.05){ult=t;M1.rastro([1,.72,.4]);if(t>T.mer)M2.rastro([.45,.75,1]);if(!f.tr)K0.vento(3);casco(xc+dx+.2,f.tr?1:4,vel*.5)}
          if(t-gali>.34){gali=t;Gfx.bate(.09);if(!f.tr)Som.toca('galope',{vol:.35})}
          if(t>T.mer+.5&&t-tri>.09){tri=t;const g0=d,xx=fx+dx+1.3,h=.3+.36*n[2];Gfx.arco({modo:2,x:xx,y:1.12,z:Z+.55,r:1.3,a0:9,a1:h,cor:'gelo',dir:1,dur:1.15,vai:.14,des:.75,px:.014,ordem:6,segue:o=>{o.x=xx+(f.dx?d-g0:-99)}});for(let i=0;i<2;i++)Gfx.p({x:xx+rnd(-.8,.8),y:rnd(.2,.8),z:Z+.6,vx:vel*.8,vy:rnd(.2,1),s:rnd(.12,.26),s1:.02,cor:i?0xffffff:0x9fe4ff,vida:.5,tipo:'estrela',vr:4})}
          // na largada os inimigos ficam para tras da camera; no fim entram de novo pela esquerda
          const sai_=inn(K(T.vai,T.vai+.4)),en=K(T.fim-.34,T.fim);for(const w of VJ)w.x=w.hx+dx-(t<T.fim-.4?sai_*16:(1-easeOut(en))*9);
          faz('ve',T.fim-.44,()=>{cam({x:-.8*ap,d:R?14.4:14.2,y:2.05});Gfx.vel=5});
          if(im){f.slo=.62;VJ.forEach((w,i)=>{if(!f.fe['v'+i]&&(xc-2.3<w.hx+.3||z>.8)){f.fe['v'+i]=1;faz('h0',0,()=>{this.notaAt=(n[0]+n[1])/2;Som.toca('batida');Som.toca('impacto',{vol:.7});acerta(0,Traco.q(this.notaAt));this.notaAt=null});Gfx.bate(.34);this.para(.075);for(let q=0;q<4;q++)Gfx.talho(w.px+.1,w.cy,w.z+.45,1.5,q*45+20,q%2?'ouro':'gelo',{esp:.05,dur:.26,cr:.5});Gfx.faisca(w.px,w.cy,w.z+.4,12,0xffe0a0,1.4);this.arremessa(w,i,n[1])}})}}
        // ---- os dois riscos estouram juntos, de volta ao palco ----
        faz('boom',T.boom,()=>{f.slo=1;this.clarao(1,1,1,.95);M1.r.g.visible=M2.r.g.visible=false;K0.sai();f.dx=0;for(const w of VJ)w.x=w.hx;Object.assign(Gfx.c,{x:-.8*ap});cam({x:-.6*ap,d:R?14.4:14.2,y:2.05});const x=meio(),r=3.2+n[1]*.9;Som.abafa(true);Som.toca('corte');Som.toca('impacto');Som.toca('quebra',{vol:.7});Gfx.talho(x,1.8,Z+.4,r,-2,'ouro',{esp:.13+.06*n[1],dur:.7,px:.0145,des:.5});Gfx.talho(x,1.1,Z+.45,r*1.05,9,'gelo',{esp:.15+.09*n[2],dur:.75,px:.0145,des:.5,atraso:.03});
          for(let q=0;q<7;q++)Gfx.talho(x,1.4,Z+.5,1.7+n[2]*1.4,q*25.7+8,q%3?'gelo':'ouro',{esp:.045,dur:.4,cr:.7,atraso:.05});Gfx.anel(x,1.4,Z+.3,1.7,'gelo',{esp:.14,cr:1.3,dur:.45,atraso:.04});Gfx.onda(x,.08,Z,{chao:1,r:5,cor:0x9fe4ff,dur:.6});
          Gfx.bate(.55+.35*n[2]);this.para(.13);Gfx.caco(x,1.4,Z,14+n[2]*26|0,1.3);for(let i=0;i<3;i++)Gfx.arco({modo:2,x:x+(i-1)*2.7,y:1.3,z:Z+.1,r:1.5,a0:10,a1:.45+.5*n[2],cor:'gelo',dir:-1,dur:.9,vai:.12,des:.5,px:.014,ordem:6});for(let k=0;k<24+n[2]*30;k++)Gfx.p({x:x+rnd(-3,3),y:rnd(.1,1.8),z:rnd(-1,1.6),vx:rnd(-6,6),vy:rnd(1,7),g:9,s:rnd(.12,.36),cor:k%4?0xbeecff:0xffc478,vida:rnd(.4,1),tipo:k%3?'caco':'brilho',vr:9});
          this.notaAt=n[2];acerta(1,Traco.q(n[2]));this.notaAt=null});
        faz('som',T.boom+.3,()=>Som.abafa(false));
        // ---- voltam para o lugar ----
        if(t>=T.volta){faz('cv',T.volta,()=>{cam({x:.6,d:13.4,y:1.6});Gfx.vel=2.4;Som.toca('galope',{vol:.6})});const q=K(T.volta,T.volta+.55),qo=passaDo(q);if(q<1){Rig.monta(M1.limpa(),M1.ox,M1.oy,fas,{lan:55*sm(q),ang:-7*s(q*3.14)*(q>.6),cab:ca2,sai:sa2,fit:fi2});M1.poe(L(9.5,C.hx+.2,qo),0,C.hz-.2);Rig.rasante(M2.limpa(),M2.ox,M2.oy,{incl:L(-60,-4,sm(q)),esp:L(0,-26,sm(q)),fase:f.asa(dt,12),cab,sai});M2.poe(L(8.6,F.hx-.1,qo),L(3.9,1.05,sm(q)),F.hz+.05);if(t-ult>.09){ult=t;casco(M1.r.x,2,-3)}}
          else faz('desce',0,()=>{M2.r.g.visible=false;for(const w of[F,C]){ver(w,true);w.x=w.hx;w.z=w.hz;w.y=0;w.q(3);Gfx.poeira(w.hx,w.hz,7,te,1.2)}Som.toca('passo');Cor.roda((function*(){yield* anima(.2,k=>{C.y=1.15*(1-k)*(1+1.2*k)},x=>x);C.y=0;Gfx.poeira(C.hx,C.hz,6,te,1.2);yield* espera(.2);C.q(0);F.q(0)})())});
          if(f.fe.desce){const k=K(T.volta+.55,T.acaba);M1.r.flip=true;M1.r.quadro(0);Rig.cavalo(M1.limpa(),fas,Rig.aff(0,[74,128],[M1.W-M1.ox,M1.oy],Rig.H));M1.poe(L(C.hx+.2,10,k*k),0,C.hz-.2)}}
      })}
    finally{K0.some();M1.some();M2.some();this.fimDupla([F,C],VJ)}},
});
