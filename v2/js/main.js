// Carrega tudo e roda o laco principal.
function aplicaCfg(){const C=Jogo.cfg;Lingua.poe(C.lingua);Som.vol.musica=C.musica;Som.vol.efeito=C.efeito;Som.vol.voz=C.voz==null?1:C.voz;Som.volumes();Gfx.tremeOn=C.treme;const q=C.q;if(Gfx.q!==q){Gfx.q=q;Gfx.w=0;Jogo_.mede&&Jogo_.mede()}}
const Jogo_={
  imagens:typeof Teste!=='undefined'&&Teste.imagens||['t_ruido','t_neve','t_rocha','t_folhas','t_terra','t_gelo','t_vaurin','t_branco','t_estrelas','t_calcada','t_tabua','t_reboco','c_neve','c_bosque','c_vaurin','c_instante','c_trono','w_frosty','w_claudia','w_baleia','w_npc','w_luz','b_frosty','g_bfrosty','b_luz',...Object.keys(PECAS).map(k=>'q_'+k),'q_frosty_luz','q_frosty_g','q_espada','b_claudia','b_baleia','b_cavalo','b_caranguejo','e_nyx1','e_nyx2','e_nyx3','e_lobo','e_fiandeira','e_colosso','e_besouro','e_olho','e_arauto','e_legionario','e_vorthrax','e_raiz','c_poste','e_lamina','e_fada','e_cristal','p_pinho','p_torto','p_pinhinho','p_bordo','p_arbusto','p_pedra','p_placa','p_carroca','i_titulo','k_logo','k_logo_en','i_penumbra','i_investida','i_mare','i_skjoldrun','i_espada','i_luz','i_caixao','i_cha','i_vale','f_frosty','f_claudia','f_baleia','f_nyx','f_vael',...NOVO_IMG],
  // o primeiro capitulo nao usa estas; descem depois das outras e o jogo ja pode comecar
  tarde:typeof Teste!=='undefined'&&Teste.imagens?[]:['c_barraca','e_vael1','e_vael2','e_vael3','c_casa','c_cha','c_estalagem','c_torre','c_assento'],basta:false,
  // o titulo precisa so disto; o resto desce por tras enquanto a pessoa le o menu
  capa:['t_ruido','i_titulo','k_logo',...Lingua.l!=='pt'?['k_logo_en']:[]],pronto:false,falha:false,parte:0,
  async baixa(L,n,prog){const T=L.length;let k=0;L=L.slice();await Promise.all(Array.from({length:n},async()=>{while(L.length){const i=L.shift();for(let v=0;!Gfx.imgs[i];v++)try{Gfx.imgs[i]=await Plat.image(Raiz.u('img/'+i+'.webp'))}catch(e){if(v>1)throw e;await new Promise(r=>setTimeout(r,600*(v+1)))}prog&&prog(++k/T)}}))},
  async carrega(prog){this.falha=false;try{const T=this.imagens.length+this.tarde.length,n=L=>L.filter(i=>!Gfx.imgs[i]),p=()=>{this.parte=1-(n(this.imagens).length+n(this.tarde).length)/T;prog&&prog(this.parte)};await this.baixa(n(this.imagens),8,p);this.basta=true;await this.baixa(n(this.tarde),6,p);this.pronto=true}catch(e){this.falha=true;throw e}},
  // passagem de mapa antes de a segunda leva chegar: espera no escuro, tentando de novo se a rede cair
  *resto(){let k=0;while(!this.pronto){k+=(yield)||0;if(this.falha&&k>2){k=0;this.desce()}}},
  // o vitral dos glifos desce por ultimo; ate la a tela usa o corpo da Frosty
  vidro(){return this.vd=this.vd||this.baixa(['v_apagado','v_aceso'].filter(i=>!Gfx.imgs[i]),2).catch(()=>{this.vd=null})},
  // o da forma final so desce depois que ela acontece
  vidroLuz(){return this.vl=this.vl||this.baixa(['v_luz'].filter(i=>!Gfx.imgs[i]),1).catch(()=>{this.vl=null})},
  quadro(dt){ // logica e desenho de um quadro; dt em segundos
    dt=Math.min(dt,.05);UI.T+=dt;UI.dt=dt;In.antes();if(Abertura.on){Abertura.passo(dt);return}UI.navega();let k=1;if(Bat.trava>0){Bat.trava-=dt;if(!Bat.meio())k=.05}const s=dt*k;
    Cor.passo(s);if(Campo.on&&!Menu.on)Campo.passo(s);if(Bat.on)Bat.passo(s);Gfx.passo(s);
  },
  pinta(){if(Abertura.on){const X=UI.x;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,X.canvas.width,X.canvas.height);X.setTransform(UI.k,0,0,UI.k,0,0);UI.antes();Abertura.ui();UI.depois();In.depois();return}
    if(!Titulo.on&&!Ecos.op&&!Ecos.men)Gfx.desenha();const X=UI.x;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,X.canvas.width,X.canvas.height);X.setTransform(UI.k,0,0,UI.k,0,0);UI.antes();Titulo.ui();if(!Titulo.on){Campo.ui();Bat.ui();Ecos.ui()}Hist.ui();Menu.ui();UI.depois();In.depois()},
};
Hist.ui0=Hist.ui;Hist.ui=function(){if(Ecos.op||Ecos.men||Ecos.fim||Ecos.ach){const p=this.preto;this.preto=0;this.ui0();this.preto=p}else this.ui0()};
async function comeca(){
  const cg=document.getElementById('cena'),cu=document.getElementById('ui'),ba=document.getElementById('barra'),av=document.getElementById('aviso');
  Capa.prepara();Abertura.prepara();Jogo.abreCfg();Jogo.cfg.lingua=Lingua.acha();if(Plat.get('cfg')==null){const fraco=/Mobi|Android|iPhone|iPad/.test(navigator.userAgent);Jogo.cfg.q=fraco?1:2}
  Gfx.q=Jogo.cfg.q;let ok=true;
  try{await Promise.all([Jogo_.baixa(Jogo_.capa,3,p=>{ba.style.width=(p*100)+'%'}),Plat.font('Alegreya Sans',Raiz.u('font/as500.woff2'),'500'),Plat.font('Alegreya Sans',Raiz.u('font/as700.woff2'),'700'),Plat.font('Alegreya Sans',Raiz.u('font/as800.woff2'),'800'),...Lingua.l==='ja'?[Lingua.fonte()]:[],Plat.font('Frosty JP Nome',Raiz.u('font/jpn.woff2'),'700'),Plat.font('Pixel10',Raiz.u('font/pixel400.woff2'),'400'),Plat.font('Grenze Gotisch',Raiz.u('font/gg600.woff2'),'600')])}catch(e){av.textContent=trad('Não consegui baixar uma parte do jogo. Recarregue a página para tentar de novo.');return}
  try{Gfx.init({canvas:cg})}catch(e){av.textContent=trad('Este navegador está sem WebGL. Ative a aceleração gráfica nas configurações e recarregue a página.');return}
  UI.x=cu.getContext('2d');In.liga(cu);
  const mede=Jogo_.mede=()=>{const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2),e=[.7,.85,1][Gfx.q]*Math.min(d,Gfx.q>1?1.5:1.25),lim=Math.min(1,1920/(w*e));UI.tam(w,h);cu.width=Math.round(w*d);cu.height=Math.round(h*d);UI.k=cu.width/UI.W;Gfx.tam(w*e*lim,h*e*lim)};addEventListener('resize',mede);mede();aplicaCfg();
  document.getElementById('carga').remove();Titulo.abre();Jogo_.desce=()=>Jogo_.carrega().then(async()=>{await Jogo_.vidro();if(!Jogo.tem())Abertura.baixa();Som.antes()},()=>{});Jogo_.desce();
  let ant=performance.now(),lento=0;const laco=t=>{const dt=(t-ant)/1000;ant=t;if(!document.hidden){if(dt>.034&&dt<.3)lento++;else lento=Math.max(0,lento-.5);if(lento>150&&Gfx.q>0&&!Titulo.on){lento=0;Jogo.cfg.q=Gfx.q-1;aplicaCfg()}try{Jogo_.quadro(dt);Jogo_.pinta()}catch(e){console.error(e);if(!laco.e){laco.e=1}}}requestAnimationFrame(laco)};requestAnimationFrame(laco);
  document.addEventListener('visibilitychange',()=>{if(Som.ctx)document.hidden?Som.ctx.suspend():Som.ctx.resume();ant=performance.now()});
}
if(typeof document!=='undefined'&&document.getElementById)comeca();
