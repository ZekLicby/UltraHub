# Prática paralela de japonês

## Objetivo

Dar um lugar próprio para exercícios de kana, kanji, pronúncia, conversação guiada, escuta e produção escrita, complementando o progresso JLPT.

## Implementação

- `JapanesePracticePage.tsx` usa abas navegáveis por URL (`?activity=`) e adapta a navegação a desktop e mobile. O acesso iniciado na Unidade 1 preserva um retorno direto ao mapa N5 (`from=course`).
- O modo curricular `?activity=kana&mode=course&lesson=...` abre `KanaCoursePanel` dentro do AppShell e do mesmo visual da prática; ele avança junto às unidades N5 e volta ao próximo passo do currículo.
- `ActivityPanels.tsx` implementa reconhecimento e traçado de hiragana/katakana, kanji em contexto, gravação local de shadowing, roleplay guiado, ditado por áudio e produção escrita com autoavaliação.
- A atividade de escrita abre o caderno em `/languages/japanese/practice/writing-game`. O modo guiado começa em Partes do corpo e demonstra os traços em um quadro por caractere. É possível alternar entre kana e kanji por palavra ou em todo o caderno. O seletor permite escolher um de 10 temas ou misturar 14 palavras do catálogo.
- `KanaCoursePanel.tsx` ensina kana em 16 etapas N5 curtas: apresenta grupos progressivos, usa áudio e uma pista temporária de leitura, oferece traçado livre e termina com até 12 perguntas de recuperação ativa. A etapa é registrada com pelo menos 80% de acerto.
- `KanaPanel` mantém o treino livre, com seleção de sistema e prática de grupos básicos, marcas sonoras, combinações e sons de empréstimos.
- O exercício de kana eleva a dificuldade de reconhecimento por alternativas para resposta digitada após três acertos consecutivos e retorna ao reconhecimento após erro.
- `ActivityPanels.module.css` e `JapanesePracticePage.module.css` organizam o conteúdo com os tokens atuais e layouts responsivos.
- As atividades registram tipo, habilidade, duração e, quando há gabarito determinístico, acerto em `ultrahub-japanese-progress`.
- O acesso ao microfone usa a permissão do navegador; gravações são mantidas em memória durante a tela e não são enviadas a um serviço.

## Decisões pedagógicas

- Kana e kanji juntam reconhecimento, áudio e prática de escrita, sem exibir romaji como legenda persistente. Vogais longas e pequeno っ são demonstrados em palavras, pois não são uma tabela de caracteres isolados equivalente às linhas básicas.
- Ditado pede recuperação da frase antes de revelar o modelo.
- Shadowing pede comparação própria de ritmo e entonação, sem alegar uma avaliação automática de pronúncia.
- A dificuldade do exercício de kana varia com o desempenho da sessão; essa adaptação local não altera as próximas revisões do SRS.
- A etapa guiada reduz o apoio de romaji ao usá-lo somente na apresentação dos grupos; a pergunta de recordação é respondida pelo som e pela forma japonesa. O critério de 80% libera a sequência, mas não é tratado como prova de retenção.
- Roleplay oferece respostas contextualizadas e feedback local; não se apresenta como conversa com IA.
- Escrita registra a prática e oferece critérios de autoavaliação; não atribui uma nota automática sem modelo de correção.
- Em **De memória**, a pessoa vê uma imagem, escreve à mão, digita ou pratica no papel. Pode pedir uma pista em português, revelar a resposta ou indicar que esqueceu. A comparação automática se limita à digitação. O aluno pode refazer só as palavras que marcou para revisar. Concluir uma sessão registra tempo de prática sem nota de caligrafia.

## Limites atuais

O áudio é síntese de voz `ja-JP` do navegador. O caderno demonstra a ordem dos traços, mas a escrita manual exige conferência visual. O roleplay usa um roteiro local. N4–N1 ainda não têm currículo ou diagnóstico de kana. A proposta para esses níveis é recomendar revisão dos grupos com maior dificuldade.
