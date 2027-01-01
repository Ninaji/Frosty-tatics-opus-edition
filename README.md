# Frost Tatics: opus 5.6 edition

JRPG da Frosty, em português e inglês. História completa, "O Segundo Congelado", mais o modo Ecos sem Fim.

O jogo está em português e em inglês. O botão fica no alto do título e em Opções, troca na hora, e na primeira visita vale a língua do navegador. As vozes são em japonês nas duas.

*Playable in English: use the button at the top of the title screen, or Options.*

## Rodar

Jogue em https://ninaji.github.io/Frosty-tatics-opus-edition/

Não tem etapa de build. Para rodar no seu computador, sirva a pasta por qualquer servidor estático e abra no navegador:

    python3 -m http.server 8000

## Controles

| | Teclado A | Teclado B | Mouse | Toque |
|---|---|---|---|---|
| Andar | WASD (Shift corre) | setas (X corre) | clique no chão | toque no chão |
| Agir, golpear, confirmar | Espaço | Z | clique | toque |
| Voltar | Esc | X | botão | botão |
| Menu no mapa, golpe máximo na luta | Esc / C | C | botão | botão |

Na luta, o que você escolhe entra na fila (X ou o botão Desfazer tira a última). Quando o inimigo vai agir, desenhe os símbolos em seguida: por cima da linha com mouse ou dedo, ou com setas e WASD na direção do traço. Depois os golpes saem na ordem e o inimigo revida: segure e siga a linha da guarda até o fim, corte a ponta do risco vermelho em cada marca, ou aperte Z na hora.

## Como está organizado

- `js/data.js`: heroínas, golpes, árvore de glifos, inimigos e lutas. É aqui que se mexe no balanço.
- `js/core.js`: regras do combate e a fila de ações, sem tela.
- `js/traco.js`: o golpe desenhado, a nota do traço, a defesa por corte e o rewind. O desenho de cada golpe está em `DESENHOS`.
- `js/kanji.js`: traços, leitura e significado de cada kanji, e o hiragana. 
- `js/pecas.js`, `js/pecas-dados.js`: personagens montadas em peças e animadas no pixel da arte.
- `js/capa.js`: tela de título em movimento.
- `js/abertura.js`: abertura em vídeo da jornada nova (`vid/abertura.mp4`).
- `js/ultimos.js`: o golpe máximo de cada uma.
- `js/vozes.js`: frases da luta e a lista de falas gravadas.
- `js/batalha.js`, `js/batui.js`: animação e interface da luta.
- `js/campo.js`, `js/mapas.js`: exploração e mapas em texto.
- `js/historia.js`: roteiro e final.
- `js/ingles.js`: o jogo em inglês. A chave é o texto em português, então um texto novo só precisa de uma linha ali; frases montadas com números ficam em `EN_R`.
- `js/telas.js`: diálogo, menus, árvore de glifos, título e Ecos sem Fim.
- `js/gfx.js`, `js/cena.js`: three.js, pós-processamento e cenários.
- `js/plat.js`: carregamento, entrada e som.

Para trocar uma voz, substitua o arquivo em `snd/voz/` pelo mesmo nome: `<heroína>_1.mp3` é a chamada e `<heroína>_2.mp3` é o grito do golpe.

## Créditos

- Universo, Frosty e Vorthrax: Ninaji.
- Claudia e Baleia: baseadas em Claude-chan e DeepSeek-chan, personagens criadas por [ZipZipPipe (胖次狐)](https://space.bilibili.com/4168597), licença [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Foram modificadas para este jogo: geradas por IA a partir do design, passadas para pixel art e animadas. As imagens e os vídeos em que elas aparecem seguem a mesma licença, sem uso comercial: veja [LICENCA-CLAUDIA-E-BALEIA.md](LICENCA-CLAUDIA-E-BALEIA.md).
- Arte da Frosty, do Conselho, do Rodapé, da Nyxariel, da capa e das ilustrações novas: geradas por IA a partir das folhas de personagem de Ninaji. As folhas de luta em pixel art foram corrigidas, cortadas e animadas por código.
- Demais inimigos, moradores e cenários: repositório Ninaji/Frosty-tatics-astra-art, recortados e tratados para este jogo.
- Vozes em japonês dos golpes máximos: ElevenLabs.
- Mundo de Cinéria: Bonfire Tales.
- Traços dos kanjis e do hiragana: adaptados do KanjiVG, © Ulrich Apel, licença CC BY-SA 3.0 (https://kanjivg.tagaini.net). O arquivo `js/kanji.js` segue a mesma licença.
- three.js r159, licença MIT (`js/THREE-LICENSE.txt`).
- Fontes Alegreya Sans e Grenze Gotisch, licença OFL (textos em `font/`). Letreiro do título com Cinzel Decorative, também OFL.
- Trilha e efeitos originais, tocados com o SoundFont FluidR3 GM, licença MIT.
