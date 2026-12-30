// Arte nova. js/novas.js traz a entrada de atlas de cada folha que chegou; enquanto a folha nao existe, Arte.s devolve um desenho antigo tingido.
Object.assign(ATLAS,NOVAS);
const NOVO=NOVO_IMG.map(k=>'img/'+k+'.webp');
const Arte={tem:n=>NOVO_IMG.includes(n),s(n,velha,tint){return this.tem(n)?{sprite:n}:{sprite:velha,tint}},ou:(n,v)=>NOVO_IMG.includes(n)?n:v};
