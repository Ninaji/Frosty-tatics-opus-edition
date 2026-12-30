// Frases curtas da luta. ['texto','depois'] so aparece quando Baleia ja lembrou da Lia; ['texto','antes'], so ate la.
const BORDOES={
  frosty:{
    geada:['Esfria.','Uma camada de cada vez.','Fica quieto um instante.'],negra:['Agora quebra.','Isso vai fazer barulho.'],rajada:['Três traços, um glifo.','Fonte: a minha espada.'],branca:['Segurem a luz.','Este aqui eu decorei.'],
    nevasca:['Inverno, capítulo um.','Todo mundo parado.'],crepusculo:['Escreve, escreve, risca.'],quebra:['Anotado.','Limpo.','Mais um para a contagem.'],apara:['Previsto.','Li esse antes.'],
    curada:['Obrigada. De verdade.','O chá ajuda em tudo.'],fraca:['Os óculos ainda estão inteiros.','Só mais uma página.'],caiu:['Aguenta. Já chego aí.'],levanta:['Voltei. Onde a gente estava?'],vitoria:['Fim do parágrafo.','Todo mundo inteiro? Contem os dedos.','Depois eu escrevo isso direito.']},
  claudia:{
    estocada:['Em linha reta, por favor.','Com sua licença. Ou sem.','Não é pessoal.'],coice:['Ele só queria cumprimentar.','Por trás também conta!','Conselho, se for possível...'],conselho:['Reunião extraordinária!','Eu ia pedir isso agora mesmo!','O Conselho decidiu!'],
    nota:['Rodapé, uma observação.','Ver nota.','Não chame ele de siri.'],palavra:['A palavra é sua. Aproveite.','N-não me olha assim. Vai logo.'],veto:['Indeferido.','Eu disse que ia dar nisso.'],
    quebra:['Eu avisei com educação.','Isso... foi ideia minha, viu?','Consta em ata.'],apara:['Hm! Nem amassou.','Previsível.'],
    curada:['Eu não pedi. ...Está bom. Obrigada.','Nem estava doendo!','Guarda isso para quem precisa. ...Mas obrigada.'],fraca:['Eu estou ótima. Não olha.','É só a armadura que está cansada.'],caiu:['Levanta! Isso é uma ordem! ...Por favor.','Conselho, faz alguma coisa!'],levanta:['Eu só estava descansando os olhos.'],
    vitoria:['Não foi por vocês. Foi pela ata.','O cavalo quer que eu diga que foi ele. Foi ele.','Hmpf. Trabalho aceitável. O de vocês também.','Alguém se machucou? É só curiosidade.']},
  baleia:{
    pano:['Lá vai o pano!','Estava sujinho aqui!','Limpei! ...Ele, não o chão.'],rabada:['Opa! Foi a cauda!','Eu nem estava olhando!','Desculpa! Funcionou?'],bule:['Abre a boquinha!','Quentinho! Assopra antes!',['Fiz do jeitinho que você gosta!','depois']],faxina:['Pés para cima, gente!','Faxina, faxina!'],
    licenca:['Atrás de mim! Eu sou grandona!','Pode bater, eu nem ligo!',['Nos meus amigos, NÃO!','depois']],banquete:['Tem para todo mundo!',['Contei as xícaras! Duas vezes! Deu número diferente!','depois']],quebra:['Quebrou! Que barulho bonito!','Eu varro! ...Depois!'],apara:['Bandeja!','Peguei! Vocês viram? Vocês viram?'],
    curada:['Para mim? Eu te amo!','Que delícia! Fui eu que fiz?'],fraca:['Está doendo, mas eu estou feliz!','Eu ainda dou! Olha como eu dou!'],caiu:['Não, não, não! Eu já vou!','Segura o chá que eu busco ela!'],levanta:['Eu sonhei com bolo!'],
    vitoria:['Ganhamos! Abraço em grupo! Vem, Claudia!','Todo mundo inteiro! Hora do lanche!',['Eu amo voltar para casa com vocês!','depois'],['A gente ganhou! ...Do que mesmo?','antes']]},
};
// falas gravadas que existem em snd/voz/ (sem extensao). quem nao estiver aqui fica so na legenda
const VOZES=['frosty_1','frosty_2','claudia_1','claudia_2','baleia_1','baleia_2'];
