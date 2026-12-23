# Prática paralela de japonês

## Objetivo

Dar um lugar próprio para exercícios de kana, kanji, pronúncia, conversação guiada, escuta e produção escrita, complementando o progresso JLPT.

## Implementação

- `JapanesePracticePage.tsx` usa abas navegáveis por URL (`?activity=`) e adapta a navegação a desktop e mobile. O acesso iniciado na Unidade 1 preserva um retorno direto ao mapa N5 (`from=course`).
- O modo curricular `?activity=kana&mode=course&lesson=...` abre `KanaCoursePanel` dentro do AppShell e do mesmo visual da prática; ele avança junto às unidades N5 e volta ao próximo passo do currículo.
- `ActivityPanels.tsx` implementa reconhecimento e traçado de hiragana/katakana, kanji em contexto, gravação local de shadowing, roleplay guiado, ditado por áudio e produção escrita com autoavaliação.
- A atividade de escrita também oferece o `WritingGamePage`, que apresenta uma ilustração sem revelar a palavra, pede recordação e escrita em hiragana e só então mostra resposta, áudio e frase contextual. A sessão inicial usa 犬, 猫 e 水.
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
- O minigame mantém a resposta escondida até uma tentativa no quadro ou no papel. Depois da revelação, a pessoa pode comparar a escrita e autoavaliar a recordação, pois o app não faz reconhecimento de caligrafia.

## Limites atuais

O áudio é síntese de voz `ja-JP` do navegador. O reconhecimento de traços é prática livre, sem validação de ordem. O roleplay é um roteiro offline, e não existe serviço de IA/backend associado. N4–N1 ainda não têm currículo ou diagnóstico de kana; quando forem construídos, a proposta é recomendar revisão dos grupos fracos em vez de repetir as etapas introdutórias completas.
