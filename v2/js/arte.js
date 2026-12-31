// Arte nova. js/novas.js traz a entrada de atlas de cada folha que chegou; enquanto a folha nao existe, Arte.s devolve um desenho antigo tingido.
Object.assign(ATLAS,NOVAS);
const NOVO=NOVO_IMG.map(k=>'img/'+k+'.webp').concat('font/pixel400.woff2','font/jp500.woff2','font/jp800.woff2','font/jpt800.woff2','font/jpn.woff2','font/jpx.woff2','snd/m_tensao.mp3','snd/m_apice.mp3');
const Arte={tem:n=>NOVO_IMG.includes(n),s(n,velha,tint){return this.tem(n)?{sprite:n}:{sprite:velha,tint}},ou:(n,v)=>NOVO_IMG.includes(n)?n:v};
