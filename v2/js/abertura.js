// Abertura em video: toca ao começar uma jornada nova, antes da historia. O video fica entre a cena e a interface, para o aviso de pular aparecer por cima.
// Baixa por partes enquanto toca. Se nao abrir, travar ou demorar, a historia começa do mesmo jeito.
const Abertura={
  URL:Raiz.u('vid/abertura.mp4')+'?v=2',on:false,v:null,est:'',t:0,
  prepara(){if(this.v||!Plat.video)return;const v=document.createElement('video'),u=document.getElementById('ui');if(!v.canPlayType||!u||!u.parentNode)return;
    v.playsInline=true;v.setAttribute('playsinline','');v.preload='none';v.disablePictureInPicture=true;v.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:none;pointer-events:none';v.src=this.URL;u.parentNode.insertBefore(v,u);this.v=v;
    // onde a pagina nao deixa tocar direto do endereço, baixa inteiro e toca da memoria
    v.addEventListener('error',()=>{if(this.blob){this.sem=true;return}this.blob=true;Plat.blob(this.URL).then(b=>{v.src=URL.createObjectURL(b);v.preload='auto';v.load();if(this.on)this.da()}).catch(()=>{this.sem=true})});
    // alguns celulares so deixam tocar com som a partir de um toque: o primeiro toque ja libera, e se ainda assim negar, o proximo começa
    const toque=()=>{if(this.on){if(this.est==='toque')this.da()}else if(!this.solto){this.solto=true;if(v.preload==='none')v.load()}};for(const e of['pointerup','keydown'])addEventListener(e,toque,true);
    document.addEventListener('visibilitychange',()=>{if(this.on&&this.est==='toca')document.hidden?v.pause():this.da()})},
  // começa a baixar antes da hora, depois do resto do jogo
  baixa(){if(this.v&&!this.sem&&!this.on&&this.v.preload!=='auto'){this.v.preload='auto';this.v.load()}},
  da(){try{const p=this.v.play();if(this.est==='toque'){this.est='espera';this.t=this.k=0}if(p&&p.catch)p.catch(e=>{if(this.on&&e&&e.name==='NotAllowedError'){this.est='toque';this.t=0}})}catch(e){this.sem=true}},
  toca(f){if(this.on)return;if(!this.v||this.sem){f();return}const v=this.v,m=Jogo.cfg.musica;this.on=true;this.fim=f;this.est='espera';this.t=this.k=this.trav=0;this.ult=-1;this.vol=clamp(m*.9,0,1);v.muted=!m;v.volume=this.vol;try{v.currentTime=0}catch(e){}v.style.opacity=1;v.style.display='block';Som.musica(null,.3);this.da()},
  passo(dt){const v=this.v;this.t+=dt;this.k+=dt;const pula=this.k>.5&&this.est!=='toque'&&(In.hit.ok||In.hit.volta||In.hit.c||In.hit.menu||In.hit.esc||In.ptr.click)||this.est==='toque'&&In.hit.volta;
    if(this.est!=='sai'){
      if(this.est==='espera'){if(v.currentTime>.03&&!v.paused){this.est='toca';this.t=0}else if(this.sem||this.t>8)this.sai()}
      else if(this.est==='toque'){if(this.t>15)this.sai()}
      else if(v.ended)this.sai();else if(v.currentTime===this.ult){if((this.trav+=dt)>5)this.sai()}else{this.trav=0;this.ult=v.currentTime}
      if(pula&&this.est!=='sai')this.sai()}
    else{const a=clamp(1-this.t/.45,0,1);v.style.opacity=a;try{v.volume=this.vol*a}catch(e){}if(a<=0){this.on=false;try{v.pause()}catch(e){}v.style.display='none';const f=this.fim;this.fim=null;f()}}},
  sai(){this.est='sai';this.t=0},
  ui(){const X=UI.x,W=UI.W,H=UI.H,e=this.est;if(e==='sai'){X.fillStyle=`rgba(0,0,0,${clamp(this.t/.4,0,1)})`;X.fillRect(0,0,W,H);return}
    if(e==='toque'||e==='espera'&&this.t>.9||this.trav>.8)UI.t(e==='toque'?UI.tecla()+' para ver a abertura':'Carregando a abertura',W/2,H/2,{s:28,p:800,al:'center',a:.7+.3*Math.sin(UI.T*4)});
    if(e!=='toque'&&this.k>.5)UI.t(UI.tecla()+' para pular',W-24,H-22,{s:22,p:700,al:'right',c:'#dbe8ff',a:Math.max(.42,Math.min(.95,(this.k-.5)*3,1.6-this.k*.2))})},
};
