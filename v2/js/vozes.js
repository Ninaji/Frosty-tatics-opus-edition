// Frases curtas da luta. ['texto','depois'] so aparece quando Baleia ja lembrou da Lia; ['texto','antes'], so ate la.
const BORDOES={
  frosty:{
    geada:['Não se mexe.','Mais uma camada de gelo.','Congela.'],negra:['Agora quebra!','Acabou.'],rajada:['Três cortes. Consigo.','Não vai desviar desta.'],branca:['Fiquem perto da luz.','Eu protejo vocês.'],
    nevasca:['Que venha a nevasca!','Ninguém sai daqui.'],crepusculo:['Luz e sombra, juntas!'],quebra:['Quebrou.','Menos um.','O próximo.'],apara:['Eu vi esse golpe.','Lento demais.'],
    curada:['Obrigada. Já tô melhor.','Esse chá é muito bom.'],fraca:['Ainda consigo lutar.','Só mais um pouco.'],caiu:['Aguenta! Eu tô indo!'],levanta:['Voltei. Desculpa a demora.'],vitoria:['Acabou. Podem respirar.','Alguém se machucou? Deixa eu ver.','Vocês lutaram bem.']},
  claudia:{
    estocada:['Toma isso!','Sai da frente!','Nem vi você aí!'],coice:['Coice, Chefe!','Boa, Chefe!','Vai, Chefe! Por favor!'],conselho:['Chefe, CARGA!','Ei, eu que dou as ordens!','Passa por cima deles!'],
    nota:['Vai, Pinça!','Belisca ele!','Não solta, Pinça!'],palavra:['É a sua vez! Vai!','N-não me olha assim! Vai logo!'],veto:['Nem vem!','Você não vai atacar ninguém!'],
    quebra:['É isso aí!','V-você viu? Fui eu!','Quebrou mesmo!'],apara:['Hmpf! Nem doeu!','Só isso?'],
    curada:['Eu não pedi ajuda! ...Mas obrigada.','N-nem tava doendo!','Guarda pra você, baka!'],fraca:['Eu tô ótima! Não olha pra mim!','I-isso não é nada!'],caiu:['Levanta! Não me assusta assim!','Chefe, ajuda ela!'],levanta:['Eu só escorreguei, tá?'],
    vitoria:['N-não é como se eu tivesse lutado por vocês!','O Chefe foi bem. Eu também fui, né?','Hmpf! Até que vocês lutam bem.','Alguém se machucou? S-só tô perguntando!']},
  baleia:{
    pano:['Lá vai o pano!','Vou limpar você!','Prontinho, limpinho!'],rabada:['Opa! Foi a cauda!','Desculpa, eu não vi você!','Doeu? Desculpa!'],bule:['Abre a boquinha!','Tá quentinho! Assopra antes!',['Fiz do jeitinho que você gosta!','depois']],faxina:['Levanta o pé, gente! Vai molhar!','Hora da faxina!'],
    licenca:['Fica atrás de mim!','Pode bater, eu aguento!',['Nos meus amigos, não!','depois']],banquete:['Tem comida pra todo mundo!',['Come bastante, tá?','depois']],quebra:['Quebrou! Deu certo!','Depois eu varro os caquinhos!'],apara:['Bandeja!','Peguei! Vocês viram?'],
    curada:['Pra mim? Obrigada, eu te adoro!','Que gostoso! Agora eu consigo!'],fraca:['Tá doendo, mas eu aguento!','Eu ainda consigo! Juro!'],caiu:['Não, não! Eu já tô indo!','Aguenta aí, eu te ajudo!'],levanta:['Eu sonhei com bolo!'],
    vitoria:['A gente ganhou! Abraço, Claudia-san!','Todo mundo tá bem? Então vamos lanchar!',['Eu adoro viajar com vocês!','depois'],['A gente ganhou! Eu fiquei com tanto medo!','antes']]},
};
// falas gravadas que existem em snd/voz/ (sem extensao). quem nao estiver aqui fica so na legenda
const VOZES=['frosty_1','frosty_2','claudia_1','claudia_2','baleia_1','baleia_2'];
