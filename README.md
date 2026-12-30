# Frost Tatics: opus 5.6 edition

JRPG da Frosty em português. História completa, "O Segundo Congelado", mais o modo Ecos sem Fim.

## Rodar

Não tem etapa de build. Sirva a pasta por qualquer servidor estático e abra no navegador:

    python3 -m http.server 8000

Para o GitHub Pages, publique o conteúdo desta pasta na raiz do branch escolhido. O arquivo `.nojekyll` já está aqui.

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
- `js/kanji.js`: traços, leitura e significado de cada kanji, e o hiragana. Gerado por `tools/kanji.py`.
- `js/pecas.js`, `js/pecas-dados.js`: personagens montadas em peças e animadas no pixel da arte. Dados gerados por `tools/pecas.py`.
- `js/capa.js`: tela de título em movimento.
- `js/ultimos.js`: o golpe máximo de cada uma.
- `js/vozes.js`: frases da luta e a lista de falas gravadas.
- `js/batalha.js`, `js/batui.js`: animação e interface da luta.
- `js/campo.js`, `js/mapas.js`: exploração e mapas em texto.
- `js/historia.js`: roteiro e final.
- `js/telas.js`: diálogo, menus, árvore de glifos, título e Ecos sem Fim.
- `js/gfx.js`, `js/cena.js`: three.js, pós-processamento e cenários.
- `js/plat.js`: carregamento, entrada e som.
- `tools/`: gerador da trilha (`musica.py`), dos efeitos (`efeitos.py`), recorte das folhas (`atlas.py`, `heroinas.py`, `umbra.py`, `glifos.py`), pixel art (`pixel.py`, `mapa.py`, `luta_pixel.py`, `pecas.py`), espadas (`espadas.py`), simulador de balanço (`sim.js`) e os robôs que jogam o jogo inteiro (`passeio.js`, `maos.js`). Nada disso é preciso para jogar.

Para trocar uma voz, substitua o arquivo em `snd/voz/` pelo mesmo nome: `<heroína>_1.mp3` é a chamada e `<heroína>_2.mp3` é o grito do golpe.

## Créditos

- Universo, Frosty e Vorthrax: Ninaji.
- Arte da Frosty, da Claudia, da Baleia, do Conselho, do Rodapé, da Nyxariel, da capa e das ilustrações novas: geradas por IA a partir das folhas de personagem de Ninaji. As folhas de luta em pixel art foram corrigidas, cortadas e animadas por código.
- Demais inimigos, moradores e cenários: repositório Ninaji/Frosty-tatics-astra-art, recortados e tratados para este jogo.
- Vozes em japonês dos golpes máximos: ElevenLabs.
- Mundo de Cinéria: Bonfire Tales.
- Traços dos kanjis e do hiragana: adaptados do KanjiVG, © Ulrich Apel, licença CC BY-SA 3.0 (https://kanjivg.tagaini.net). O arquivo `js/kanji.js` segue a mesma licença.
- three.js r159, licença MIT (`js/THREE-LICENSE.txt`).
- Fontes Alegreya Sans e Grenze Gotisch, licença OFL (textos em `font/`). Letreiro do título com Cinzel Decorative, também OFL.
- Trilha e efeitos originais, tocados com o SoundFont FluidR3 GM, licença MIT.
