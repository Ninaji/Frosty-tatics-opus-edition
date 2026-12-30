// Ponte com o navegador: arquivos, entrada, som e gravacao.
// o que nao e novo mora na pasta do jogo anterior, um andar acima. novo: arquivos que so existem aqui
const Raiz={pai:'../',novo:new Set(typeof NOVO!=='undefined'?NOVO:[]),u(p){return this.novo.has(p)?p+(typeof VERSAO!=='undefined'&&VERSAO[p]?'?v='+VERSAO[p]:''):this.pai+p}};
const Plat={
  makeCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c},
  async blob(url){const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);return r.blob()},
  async image(url){
    let src=url,own=false;try{src=URL.createObjectURL(await this.blob(url));own=true}catch(e){}
    return new Promise((ok,no)=>{const i=new Image();if(!own)i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no(new Error('imagem '+url));i.src=src});
  },
  // video mudo, desenhado no canvas; so entrega quando ja da para tocar
  async video(url){const src=URL.createObjectURL(await this.blob(url));return new Promise((ok,no)=>{const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.oncanplaythrough=()=>{v.oncanplaythrough=null;ok(v)};v.onerror=()=>no(new Error('video'));setTimeout(()=>v.readyState>=2?ok(v):no(new Error('video')),9000);v.src=src;v.load()})},
  async font(fam,url,peso){try{const f=new FontFace(fam,await (await this.blob(url)).arrayBuffer(),{weight:peso});await f.load();document.fonts.add(f)}catch(e){}},
  get(k){try{return JSON.parse(localStorage.getItem('frosty-v2:'+k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem('frosty-v2:'+k,JSON.stringify(v))}catch(e){}},
};
// ---- entrada unificada: teclado, mouse, toque e controle ----
const In={
  dir:{x:0,y:0},hit:{},held:{},ptr:{x:-1,y:-1,down:false,click:false,up:false,ativo:false},toque:false,ultimo:'mouse',risco:[],
  map:{ArrowUp:'cima',KeyW:'cima',ArrowDown:'baixo',KeyS:'baixo',ArrowLeft:'esq',KeyA:'esq',ArrowRight:'dir',KeyD:'dir',Enter:'ok',Space:'ok',KeyZ:'ok',KeyJ:'ok',KeyE:'ok',Escape:'volta',KeyX:'volta',Backspace:'volta',KeyM:'menu',KeyI:'menu',Tab:'menu',KeyC:'c',KeyP:'c',ShiftLeft:'corre',ShiftRight:'corre',KeyQ:'menos',KeyR:'mais'},
  // dois jeitos de jogar: WASD com Espaco, ou setas com Z, X e C. No mapa, C abre o menu e X segurado corre; na luta, C solta a Penumbra
  zxc:false,cru:{},
  press(a){this.hit[a]=true;this.held[a]=true},solta(a){this.held[a]=false},
  liga(cv){
    addEventListener('keydown',e=>{const a=this.map[e.code];if(/^Arrow|^Key[ZXC]$/.test(e.code))this.zxc=true;else if(/^Key[WASD]$|^Space$/.test(e.code))this.zxc=false;if(!e.repeat)this.cru[e.code]=true;if(a){if(!e.repeat){this.press(a);if(e.code==='KeyX')this.held.x=true;if(e.code==='Escape')this.hit.esc=true}this.ultimo='tecla';e.preventDefault()}Som.acorda()});
    addEventListener('keyup',e=>{const a=this.map[e.code];if(e.code==='KeyX')this.held.x=false;if(a)this.solta(a)});
    const foca=()=>{try{window.focus();cv.focus({preventScroll:true})}catch(e){}};foca();addEventListener('pointerdown',foca,true);addEventListener('load',foca);this.semFoco=()=>{try{return!document.hasFocus()}catch(e){return false}};
    addEventListener('blur',()=>{this.held={}});
    const pos=e=>{const r=cv.getBoundingClientRect();this.ptr.x=(e.clientX-r.left)/r.width*UI.W;this.ptr.y=(e.clientY-r.top)/r.height*UI.H};
    cv.addEventListener('pointerdown',e=>{pos(e);this.ptr.down=true;this.ptr.click=true;this.risco=[[this.ptr.x,this.ptr.y,1]];this.ptr.bot=e.button;this.moveu=UI.T;this.ptr.x0=this.ptr.x;this.ptr.y0=this.ptr.y;this.toque=e.pointerType==='touch';this.ultimo=this.toque?'toque':'mouse';Som.acorda();try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
    cv.addEventListener('pointermove',e=>{pos(e);if(this.ptr.down&&this.risco.length<120){const L=e.getCoalescedEvents?e.getCoalescedEvents():[];if(L.length>1){const x=this.ptr.x,y=this.ptr.y;for(const c of L){pos(c);this.risco.push([this.ptr.x,this.ptr.y,0])}this.ptr.x=x;this.ptr.y=y}else this.risco.push([this.ptr.x,this.ptr.y,0])}if(e.pointerType!=='touch'&&Math.hypot(e.movementX,e.movementY)>0)this.moveu=UI.T;if(e.pointerType!=='touch'&&this.ultimo==='tecla'&&Math.hypot(e.movementX,e.movementY)>2)this.ultimo='mouse'});
    const sobe=e=>{pos(e);this.ptr.down=false;this.ptr.up=true};
    cv.addEventListener('pointerup',sobe);cv.addEventListener('pointercancel',sobe);cv.addEventListener('contextmenu',e=>e.preventDefault());
  },
  gp:{},
  controle(){let g;try{g=[...navigator.getGamepads()].find(x=>x&&x.connected)}catch(e){return}if(!g)return;const B={0:'ok',1:'volta',2:'ok',3:'c',9:'menu',12:'cima',13:'baixo',14:'esq',15:'dir',5:'corre'};
    for(const b in B){const d=g.buttons[b]&&g.buttons[b].pressed;if(d&&!this.gp[b])this.press(B[b]);if(!d&&this.gp[b])this.solta(B[b]);this.gp[b]=d}
    const x=g.axes[0]||0,y=g.axes[1]||0;this.eixo=Math.hypot(x,y)>.25?{x,y}:null;const n=this.eixo&&(Math.abs(x)>Math.abs(y)?(x>0?'dir':'esq'):(y>0?'baixo':'cima'));if(n!==this.gn){if(n)this.hit[n]=true;this.gn=n}},
  antes(){this.controle();const h=this.held;let x=(h.dir?1:0)-(h.esq?1:0),y=(h.baixo?1:0)-(h.cima?1:0);if(this.eixo){x=this.eixo.x;y=this.eixo.y}this.dir.x=x;this.dir.y=y},
  depois(){this.hit={};this.cru={};this.ptr.click=false;this.ptr.up=false},
  come(a){if(this.hit[a]){this.hit[a]=false;return true}return false},
};
// ---- som: arquivos prontos, com laco exato na musica ----
const Som={
  ctx:null,buf:{},cru:{},vol:{musica:.7,efeito:.9,voz:1},atual:null,nome:null,quer:null,
  acorda(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return}
    const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return;
    const c=this.ctx=new AC();this.gm=c.createGain();this.ge=c.createGain();this.gv=c.createGain();const cp=c.createDynamicsCompressor();cp.threshold.value=-10;cp.ratio.value=4;cp.release.value=.18;
    this.fil=c.createBiquadFilter();this.fil.type='lowpass';this.fil.frequency.value=20000;this.gm.connect(this.fil).connect(cp);this.ge.connect(cp);this.gv.connect(cp);cp.connect(c.destination);this.volumes();
    this.pacote();if(this.quer)this.musica(this.quer,.8,this.qo);c.resume&&c.resume().catch(()=>{})},
  volumes(){if(!this.ctx)return;this.gm.gain.setTargetAtTime(this.vol.musica*.8,this.ctx.currentTime,.05);this.ge.gain.setTargetAtTime(this.vol.efeito,this.ctx.currentTime,.05);if(this.gv)this.gv.gain.setTargetAtTime(this.vol.voz,this.ctx.currentTime,.05)},
  async carrega(n){if(this.buf[n])return this.buf[n];return this.buf[n]=(async()=>{const a=await this.baixa(n);delete this.cru[n];return this.ctx.decodeAudioData(a)})().catch(()=>null)},
  baixa(n){return this.cru[n]=this.cru[n]||Plat.blob(Raiz.u('snd/'+n+'.mp3')).then(b=>b.arrayBuffer())},
  // baixa tudo em segundo plano; so da para decodificar depois do primeiro toque da pessoa
  async antes(){for(const n of[...EFEITOS,...Object.keys(MUSICAS).map(k=>'m_'+k)])if(!this.buf[n])await this.baixa(n).catch(()=>{delete this.cru[n]})},
  pacote(){for(const n of EFEITOS)this.carrega(n)},
  // volta: depois da entrada, o laco recomeca dali. o.em: comeca nesse ponto. o.seco: entra e sai sem rampa
  async musica(n,fade=.8,o={}){this.quer=n;this.qo=o;if(!this.ctx||this.nome===n)return;this.nome=n;const c=this.ctx,v=this.atual;this.atual=null;
    if(v){v.g.gain.setTargetAtTime(0,c.currentTime,fade/3);setTimeout(()=>{try{v.s.stop()}catch(e){}},fade*2500)}
    if(!n)return;const b=await this.carrega('m_'+n);if(!b||this.nome!==n)return;const s=c.createBufferSource(),g=c.createGain(),M=MUSICAS[n];s.buffer=b;if(M.laco){s.loop=true;s.loopStart=M.ini+(M.volta||0);s.loopEnd=M.ini+M.dur}
    if(o.seco)g.gain.value=1;else{g.gain.value=0;g.gain.setTargetAtTime(1,c.currentTime,v?fade/3:.05)}s.connect(g).connect(this.gm);s.start(0,(M.laco?M.ini:0)+(o.em||0));this.atual={s,g,n,t0:c.currentTime-(o.em||0)}},
  // segundos desde que a musica n entrou; null se ela nao esta tocando
  tempo(n){const a=this.atual;return this.ctx&&a&&a.n===n&&this.ctx.state==='running'?this.ctx.currentTime-a.t0:null},
  // corta na hora, sem rampa
  cala(){const v=this.atual;this.atual=null;this.nome=this.quer=null;if(v)try{v.g.gain.setValueAtTime(0,this.ctx.currentTime);v.s.stop(this.ctx.currentTime+.02)}catch(e){}},
  // falas gravadas (js/vozes.js diz quais existem). sem arquivo, o jogo segue so com a legenda
  // fala gravada: abaixa a musica enquanto dura. so uma por vez. t0: segundo em que comeca
  temVoz(n){return !!this.ctx&&VOZES.includes(n)&&this.vol.voz>0},
  voz(n,t0){this.calaVoz();if(!this.temVoz(n))return;const id=this.vid=(this.vid||0)+1;this.gm.gain.setTargetAtTime(this.vol.musica*.32,this.ctx.currentTime,.06);this.bufV=this.bufV||{};(this.bufV[n]=this.bufV[n]||Plat.blob(Raiz.u('snd/voz/'+n+'.mp3')).then(b=>b.arrayBuffer()).then(a=>this.ctx.decodeAudioData(a))).then(b=>{if(id!==this.vid)return;const s=this.ctx.createBufferSource(),g=this.ctx.createGain();s.buffer=b;s.connect(g);g.connect(this.gv);s.start(0,t0||0);this.sv={s,g};s.onended=()=>{if(id===this.vid){this.sv=null;this.volumes()}}}).catch(()=>{delete this.bufV[n];this.volumes()})},
  calaVoz(){this.vid=(this.vid||0)+1;if(this.sv){const q=this.sv,t=this.ctx.currentTime;this.sv=null;q.g.gain.setTargetAtTime(0,t,.05);try{q.s.stop(t+.3)}catch(e){}}if(this.ctx)this.volumes()},
  abafa(on){if(this.ctx)this.fil.frequency.setTargetAtTime(on?420:20000,this.ctx.currentTime,.08)},
  async toca(n,op={}){if(!this.ctx)return;const t0=performance.now(),b=await this.carrega(n);if(!b||performance.now()-t0>250)return;const c=this.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=(op.tom||1)*(1+(Math.random()-.5)*(op.varia==null?.06:op.varia));g.gain.value=op.vol==null?1:op.vol;let o=g;s.connect(g);if(op.pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=op.pan;g.connect(p);o=p}o.connect(this.ge);s.start()},
};
