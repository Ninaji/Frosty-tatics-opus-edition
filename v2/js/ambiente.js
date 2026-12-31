// Som de lugar, feito em codigo: vento, agua, queda, gotas, fogo e grilos, bem baixo e por baixo da musica. Segue o volume de Efeitos.
const Ambiente={
  // vento, agua (marola), queda (cachoeira), gota, grilo: de 0 a 1. fogo vem da distancia da fogueira ou tocha mais perto
  L:{velaryn:{agua:.45,queda:.55,grilo:.5},guilda:{fogo:.9},docas:{agua:.9,vento:.25,grilo:.25},armazem:{agua:.3,vento:.3},esgoto:{gota:1,queda:.22,vento:.12},toca:{gota:.7,queda:.7},garganta:{vento:1},marca:{vento:.8},vila:{vento:.55},bosque:{vento:.35,grilo:.5},sopro:{vento:.9},areia:{vento:.65},santuario:{vento:.22},trono4:{vento:.15},nexovar:{vento:.4,queda:.3,agua:.25},ceu:{vento:.75},palma:{vento:.75},vaurin:{gota:.6,vento:.2},camaras:{gota:.8,vento:.25},beira:{vento:.45},bordos:{agua:.4,grilo:.55,vento:.2},raizes:{gota:.5,agua:.4},xicara:{agua:.25,grilo:.4},jardim8:{vento:.25,queda:.3,grilo:.25},galeria8:{vento:.12}},
  no:null,alvo:null,
  liga(){const c=Som.ctx;if(this.no||!c)return;const n=c.sampleRate*4|0,m=c.sampleRate*.4|0,X=new Float32Array(n+m),B=c.createBuffer(1,n,c.sampleRate),d=B.getChannelData(0);let b=0;for(let i=0;i<n+m;i++){const w=Math.random()*2-1;b=(b+.03*w)/1.03;X[i]=b*2.4+w*.16}
    // emenda sem estalo: o que viria depois do fim se mistura com o comeco
    for(let i=0;i<n;i++)d[i]=i<m?X[i]*Math.sin(i/m*1.5708)+X[n+i]*Math.cos(i/m*1.5708):X[i];
    const G=c.createGain();G.gain.value=0;G.connect(Som.ge);const eco=c.createDelay(1);eco.delayTime.value=.31;const re=c.createGain();re.gain.value=.38;eco.connect(re).connect(eco);re.connect(G);
    const faixa=(tipo,f,q,rate)=>{const s=c.createBufferSource();s.buffer=B;s.loop=true;s.playbackRate.value=rate;const k=c.createBiquadFilter();k.type=tipo;k.frequency.value=f;k.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(k).connect(g).connect(G);s.start(0,Math.random()*3);return{k,g}};
    this.no={G,eco,B,vento:faixa('bandpass',420,1.1,.8),agua:faixa('bandpass',620,.7,.9),queda:faixa('lowpass',1500,.3,1),t:{r:0,gota:1,grilo:1.5,fogo:.4}}},
  poe(id){this.alvo=this.L[id]||{};this.id=id},
  // um pio curto, para gota, grilo e brasa
  pio(f0,f1,d,v,eco,tipo='sine'){const c=Som.ctx,N=this.no,t=c.currentTime+.01,o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(g);g.connect(N.G);if(eco)g.connect(N.eco);o.start(t);o.stop(t+d+.02)},
  estalo(v){const c=Som.ctx,N=this.no,t=c.currentTime+.01,s=c.createBufferSource(),k=c.createBiquadFilter(),g=c.createGain(),d=.012+Math.random()*.05;s.buffer=N.B;k.type='highpass';k.frequency.value=900+Math.random()*2400;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);s.connect(k).connect(g).connect(N.G);s.start(t,Math.random()*3.5,d+.02)},
  // perto do fogo ele estala
  fogo(){if(!Campo.on||!Campo.eu)return 0;let d=99;for(const e of Campo.ents||[])if(e.t==='fogo')d=Math.min(d,Math.hypot(e.x-Campo.eu.x,e.z-Campo.eu.z));return Math.max(0,1-d/6)},
  passo(dt){const c=Som.ctx;if(!c||c.state!=='running')return;this.liga();const N=this.no,t=c.currentTime,luta=typeof Bat!=='undefined'&&Bat.on,on=(Campo.on||luta)&&!(typeof Titulo!=='undefined'&&Titulo.on),A=on&&this.alvo||{};N.G.gain.setTargetAtTime(on?(luta?.45:1):0,t,.5);
    const T=N.t;T.r-=dt;if(T.r<=0){T.r=1.4+Math.random()*2.2;const s=Math.random();N.vento.g.gain.setTargetAtTime((A.vento||0)*(.1+.14*s),t,.9);N.vento.k.frequency.setTargetAtTime(300+s*420,t,1.1);const w=Math.random();N.agua.g.gain.setTargetAtTime((A.agua||0)*(.045+.1*w),t,.55);N.agua.k.frequency.setTargetAtTime(480+w*360,t,.7);N.queda.g.gain.setTargetAtTime((A.queda||0)*.1,t,.8)}
    if(A.gota&&(T.gota-=dt)<=0){T.gota=(.5+Math.random()*2.6)/A.gota;const f=900+Math.random()*900;this.pio(f,f*1.7,.07,.028+Math.random()*.03,1);if(Math.random()<.3)setTimeout(()=>this.no&&this.pio(f*.8,f*1.3,.05,.018,1),130)}
    if(A.grilo&&(T.grilo-=dt)<=0){T.grilo=(1.4+Math.random()*2.4)/A.grilo;const f=3900+Math.random()*500,n=3+Math.random()*3|0;for(let i=0;i<n;i++)setTimeout(()=>this.no&&this.pio(f,f*.98,.045,.0085,0),i*62)}
    const q=Math.max(on&&!luta?this.fogo():0,A.fogo||0);if(q>.02&&(T.fogo-=dt)<=0){T.fogo=.05+Math.random()*.34/q;this.estalo(q*(.05+Math.random()*.12))}},
};
{const a0=Campo.abre;Campo.abre=function(id,...r){const q=a0.call(this,id,...r);Ambiente.poe(id);return q};setInterval(()=>{try{Ambiente.passo(.12)}catch(e){}},120)}
