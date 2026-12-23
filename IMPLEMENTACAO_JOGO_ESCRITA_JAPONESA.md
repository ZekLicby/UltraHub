# Implementação do minigame de escrita japonesa

## Objetivo

Transformar o vocabulário em uma atividade de recordação ativa, inspirada no vídeo enviado. A pessoa vê uma ilustração, tenta escrever a palavra em japonês e revela a resposta só depois. A atividade deve funcionar com mouse, toque e uma alternativa de prática no papel, mantendo o visual azul e os componentes já usados pelo UltraHub.

## Decisões de implementação

- Cada rodada começa com uma ilustração de cachorro, gato ou água, sem exibir a escrita japonesa.
- O quadro fica sem modelo até a pessoa tentar escrever em hiragana ou marcar a tentativa no papel. Assim, a atividade pede que a resposta seja recuperada antes de ser vista.
- Depois da tentativa, aparecem kana, kanji, significado, áudio e frase contextualizada. O modelo pode então servir para comparar e praticar os traços.
- A aplicação não lê a caligrafia. A pessoa marca se lembrou a palavra ou se precisa revisá-la, sem atribuir uma nota automática.
- Não há romaji na interface. O apoio vem da imagem, do áudio e do contexto da frase depois da tentativa.
- Ao terminar as seis formas, a sessão é registrada como prática de escrita no histórico local existente.

## O que foi implementado

- Nova rota imersiva para a sessão de escrita por imagem.
- Ilustrações de cachorro, gato e água como pistas de vocabulário, com descrições acessíveis.
- Quadro interativo vazio antes da tentativa, com traços por mouse ou toque e ação para limpar.
- Revelação posterior da resposta, do áudio e de uma frase contextualizada.
- Modelo de escrita disponível para comparação depois da revelação.
- Autoavaliação de recordação e indicador dos três desafios.
- Opção de tentar no papel sem usar o quadro.
- Estado final da sessão com ações para repetir ou voltar à prática.
- Entrada para o minigame dentro da atividade existente de produção escrita.
- Testes para as pistas visuais, respostas em kana e frases contextualizadas.

## Arquivos principais

- `src/modules/japanese/game/writingGame.ts` contém as pistas visuais e respostas.
- `src/pages/Japanese/WritingGamePage/WritingGamePage.tsx` implementa a sessão.
- `src/pages/Japanese/WritingGamePage/WritingGamePage.module.css` aplica os tokens e o layout responsivo.
- `src/navigation/pages.ts` e `src/pages/pageElements.tsx` registram a rota.
- `src/pages/Japanese/JapanesePracticePage/ActivityPanels.tsx` apresenta a entrada na atividade de escrita.
- `src/modules/japanese/game/writingGame.test.ts` cobre a sequência curricular do minigame.

## Limitações conhecidas

- As imagens são ícones ilustrados do Lucide, não fotografias.
- O traçado é livre e não tem análise automática, orientação de ordem dos traços ou comparação de caligrafia.
- O áudio é reproduzido pela síntese de voz `ja-JP` disponível no navegador.
- A sessão e as palavras são um primeiro minigame demonstrativo. Ainda não existe seleção de grupos, kanji por níveis ou geração de exercícios a partir do SRS.

## Verificação

- `npm run build` passou.
- `npm run lint` passou.
- `npm run test:unit` passou com 74 testes em 12 arquivos.
- `npm run test:stories` passou com 240 testes em 43 arquivos.
- A checagem visual confirmou que a ilustração é a pista inicial, que a resposta permanece escondida até a tentativa e que kana, significado, áudio e frase aparecem após a revelação.
- O build emitiu os avisos já existentes do projeto sobre `__dirname` no Vite e o bundle JavaScript acima de 500 kB.
