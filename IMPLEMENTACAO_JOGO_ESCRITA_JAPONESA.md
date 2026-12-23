# Implementação do minigame de escrita japonesa

## Objetivo

Transformar o traçado de hiragana em uma atividade curta e contextualizada, inspirada no vídeo enviado. O minigame deve funcionar com mouse, toque e uma alternativa de prática no papel, mantendo o visual azul e os componentes já usados pelo UltraHub.

## Decisões de implementação

- Cada rodada pratica um kana dentro de uma palavra familiar, em vez de apresentar caracteres sem contexto. A sessão usa あたま (頭, cabeça), かみ (髪, cabelo) e め (目, olho).
- O estudante vê a palavra, escuta o áudio e encontra uma frase curta antes de traçar um dos caracteres da leitura.
- O guia do caractere aparece com contraste reduzido no quadro quadriculado. É possível aumentar ou ocultar esse modelo durante a prática.
- O avanço depende da autoavaliação da pessoa. A aplicação não compara a imagem desenhada com um padrão nem afirma que a caligrafia está correta.
- Não há romaji na interface. O suporte vem da leitura em kana, do kanji, do significado em português, do áudio e da frase.
- Ao terminar as seis formas, a sessão é registrada como prática de escrita no histórico local existente.

## O que foi implementado

- Nova rota imersiva para a sessão de escrita guiada.
- Quadro interativo que aceita traços por mouse ou toque e pode ser limpo.
- Alternância de visibilidade do modelo para apoiar a comparação.
- Áudio para a palavra e para o exemplo contextual.
- Lista de palavras e indicador das seis formas da sessão.
- Confirmação manual da prática, com opção de repetir ou avançar.
- Opção acessível de praticar no papel sem usar o quadro.
- Estado final da sessão com ações para repetir ou voltar à prática.
- Entrada para o minigame dentro da atividade existente de produção escrita.
- Testes para a sequência de kana e sua relação com as palavras e frases.

## Arquivos principais

- `src/modules/japanese/game/writingGame.ts` contém as palavras e rodadas.
- `src/pages/Japanese/WritingGamePage/WritingGamePage.tsx` implementa a sessão.
- `src/pages/Japanese/WritingGamePage/WritingGamePage.module.css` aplica os tokens e o layout responsivo.
- `src/navigation/pages.ts` e `src/pages/pageElements.tsx` registram a rota.
- `src/pages/Japanese/JapanesePracticePage/ActivityPanels.tsx` apresenta a entrada na atividade de escrita.
- `src/modules/japanese/game/writingGame.test.ts` cobre a sequência curricular do minigame.

## Limitações conhecidas

- O traçado é livre e não tem análise automática, orientação de ordem dos traços ou comparação de caligrafia.
- O áudio é reproduzido pela síntese de voz `ja-JP` disponível no navegador.
- A sessão e as palavras são um primeiro minigame demonstrativo. Ainda não existe seleção de grupos, kanji por níveis ou geração de exercícios a partir do SRS.

## Verificação

- `npm run build` passou.
- `npm run lint` passou.
- `npm run test:unit` passou com 74 testes em 12 arquivos.
- `npm run test:stories` passou com 240 testes em 43 arquivos.
- A tela foi aberta localmente. O fluxo de autoavaliação avançou de あ para た, e um traço no quadro habilitou a ação de conferência.
- O build emitiu os avisos já existentes do projeto sobre `__dirname` no Vite e o bundle JavaScript acima de 500 kB.
